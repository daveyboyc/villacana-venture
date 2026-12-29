const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-T5kzcaeM.js","./materials-DZcirYF4.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BVWFOnb9.js","./middle_pool-DmeLhQuB.js","./geom-nXPzhRTs.js","./materials-VpA2UMwu.js","./slice-buildings-DTZAl3TP.js","./main-pool-lawn-C2Gnudgn.js","./silvia-paving-DPrsZBep.js","./notes-tool-B4ztrcf_.js","./notes-export-BFSnyJ-K.js","./play-notes-store-C9-3gUoS.js","./notes-tool-C438SVc1.css","./catalog-ucerNvJl.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-BLeevnMX.js","./index-wjIhS8h5.js","./ground_plan_main_pool-DyoXeyyn.js","./dali_car_park_details-CRs_9_0B.js"])))=>i.map(i=>d[i]);
var Rd=Object.defineProperty;var Cd=(t,o,e)=>o in t?Rd(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var Se=(t,o,e)=>Cd(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as j1,c as ol,e as A0,f as c0,t as pt,h as ve,i as Do,w as D1,j as X2,s as Nd,p as B0,k as yn,l as bs,o as xo,g as Ja,q as Fd,u as ka,v as co,x as Q1,y as $r,z as Vd,A as Bd,B as nl,C as Bo,D as Xs,m as Ba,E as es,F as sl,n as ho,G as Z2,H as ro,I as M1,J as U0,K as $d,L as Ud,M as kt,N as za,O as gn,P as wo,Q as al,R as $c,S as q1,T as Ii,U as ls,V as K2,W as Yn,X as J2,Y as Od,Z as Q2,$ as _i,a0 as Hd,a1 as Yd,a2 as Ur,a3 as Xd,a4 as Ei,a5 as Or,a6 as rs}from"./middle_pool-DmeLhQuB.js";import{C as ue,V as fn,a as ct,D as Zd,R as rl,H as yc,B as mo,F as _0,O as Kd,S as cl,M as h0,b as il,W as th,L as U1,c as R0,d as H0,U as Gi,A as Jd,e as Qd,f as t3,N as e3,g as o3,P as n3,h as s3,i as a3,I as mn,j as r3,k as c3,l as i3,m as l3,n as Js,o as eh,p as oh,q as h3,r as d3,s as jo,G as So,t as tr,u as Ve,v as Ll,w as ll,x as Rn,Q as Tn,y as fs,z as f3,E as p3,J as hl,K as Ro,T as Ds,X as Hr,Y as Pn,Z as Yr,_ as Mc,$ as pa,a0 as u3,a1 as Rl,a2 as Xr,a3 as Ho,a4 as m3,a5 as nh,a6 as Cl,a7 as zs,a8 as Nl,a9 as gs,aa as sh,ab as g3,ac as v3,ad as w3,ae as x3,af as b3,ag as y3}from"./materials-DZcirYF4.js";import{a as ah}from"./asset-DmZE65Zp.js";import{c as ko,d as hs,a as on,b as kc,t as M3,e as wa,p as k3,f as Uc,g as Ns,l as Fl,h as z3,i as Dr,m as S3}from"./notes-tool-B4ztrcf_.js";import{b as P3}from"./play-notes-store-C9-3gUoS.js";import{m as A3,r as I3,b as Vl,a as _3}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-BFSnyJ-K.js";async function E3(){const[t,o,e]=await Promise.all([fetch(ah("/scorecard.json")).then(async r=>{if(!r.ok)throw new Error(r.statusText);return await r.json()}),j1(()=>import("./snapshot-B6mD4RsG.js"),[],import.meta.url),j1(()=>import("./status-BoG2QVul.js"),[],import.meta.url)]),s=t.grid;if(!(s!=null&&s.rows)||!s.areas||!(s.step>0))throw new Error("Missing area grid");if(!Array.isArray(o.areas))throw new Error("Missing coverage records");return{grid:s,areas:o.areas,status:e}}const Bl={orange:"! Passable with defect",lock:"🔒 Restricted",blue:"◆ Richer than Base",yellow:"● Base complete",unknown:"? Unverified"};function G3(t){const o=document.getElementById("area-status"),e=document.getElementById("area-name"),s=document.getElementById("area-evidence"),r=document.querySelector("#area-map"),n=document.querySelector("#area-access"),a=document.querySelector("#area-finish");document.getElementById("area-close").onclick=()=>r.close();for(const c of[n,a])c.onclick=f=>{if(!c.href||f.ctrlKey||f.metaKey||f.shiftKey||f.altKey)return;f.preventDefault();const g=t();if(!g)return;const p=document.createElement("iframe");p.title="Resort coverage map",p.src=c.href,r.append(p);const h=M=>{var w;M.origin===location.origin&&M.source===p.contentWindow&&((w=M.data)==null?void 0:w.type)==="coverage-close"&&r.close()};window.addEventListener("message",h),r.onclose=()=>{window.removeEventListener("message",h),p.remove(),g(),c.focus({preventScroll:!0})},r.showModal()};let d,l=!1,m=NaN,u=NaN,v;function i(c,f){const g=d==null?void 0:d.areas.find(M=>M.area===c);e.textContent=c?c.replaceAll("-"," ").replace(/\b\w/g,M=>M.toUpperCase()).replace("Dali","Dalí"):"Unknown area",s.textContent=f;const p=g&&d?d.status.accessStatus(g):"unknown",h=g&&d?d.status.finishStatus(g):"unknown";n.textContent="Access "+(p==="green"?"✓ Reached and returned":p==="red"?"× Blocked or disconnected":Bl[p]),a.textContent="Finish "+(h==="green"?"✓ Elena approved":h==="red"?"× Missing or incorrect":Bl[h]),g?(n.href="./coverage.html?layer=access#"+encodeURIComponent(c),a.href="./coverage.html?layer=finish#"+encodeURIComponent(c)):(n.removeAttribute("href"),a.removeAttribute("href"))}return(c,f,g)=>{var k;if(!c){o.hidden||(o.hidden=!0,m=u=NaN);return}if(o.hidden&&(o.hidden=!1,!d&&!l&&(l=!0,i("","Loading…"),E3().then(z=>{d=z}).catch(()=>i("","Data unavailable")).finally(()=>{l=!1}))),!d)return;const p=d.grid,h=f-p.x0,M=g-p.z0;if(h>=m*p.step-.25&&h<(m+1)*p.step+.25&&M>=u*p.step-.25&&M<(u+1)*p.step+.25)return;m=Math.floor(h/p.step),u=Math.floor(M/p.step);const w=m>=0&&m<p.nx&&u>=0&&u<p.nz?(k=p.rows[u])==null?void 0:k[m]:void 0,S=w&&w!=="."?p.areas[w.charCodeAt(0)-97]??"":"";S!==v&&(v=S,i(S,d.status.current?"":"Stale evidence"))}}const an={axis:ol.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},j0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:A0.end,stoneFrom:A0.across[0]}},$l={along:8*j0.ramp.pitch-j0.gate,across:2*j0.ramp.pitch-(j0.ramp.crossPhase+1.5*j0.ramp.pitch)},de=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Ul,apron:Oc,lane:Hc}=an,rh=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Ul.along.map(de)}));
  vec2 d = p - vec2(${Ul.origin.map(de)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${de(an.crossing)};
  pitch = apron ? ${de(Oc.pitch)} : ${de(Hc.pitch)};
  edge = (apron ? ${de(Oc.edge)} : ${de(Hc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${de(an.slot)} : ${de(an.crossing)}),
              w.y + (apron ? ${de(Oc.crossPhase)} : ${de(Hc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${de(an.slot)}) < ${de(an.slotHalfBand)}
      || abs(w.x-${de(an.crossing)}) < ${de(an.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Ol,ramp:T3,porch:Hl}=j0,j3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${de(Ol.phase)},0.);
  vec2 landing = (p + vec2(${de($l.along)},${de($l.across)}))
                  * (${de(Ol.pitch)}/${de(T3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${de(Hl.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${de(Hl.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,zc=`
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
`,$n=c0(an.axis.origin,an.axis.along),pn=(t,o)=>ve($n,t,o),P0=(t,o)=>pt($n,t,o),ch=30,D3=c0(ko.foot,[ko.toward[0]-ko.foot[0],ko.toward[1]-ko.foot[1]]),dl=t=>pt(D3,ch,-t),Sc=pn(...dl(0))[0],Qa=[[2,.85],[6.4,.95],[an.slot,.57],[an.crossing,.57],[Sc,.6]];function $a(t){for(let o=1;o<Qa.length;o++){const[e,s]=Qa[o-1],[r,n]=Qa[o];if(t<=r)return s+(n-s)*Math.max(0,(t-e)/(r-e))}return .6}function q3(t,o){const[e,s]=pn(t,o);return e>=2&&e<Sc&&Math.abs(s)<1.15?$a(e):void 0}function W3(t,o){const[e,s]=pn(t,o);return e>=2.2&&e<Sc+.35&&Math.abs(s)<(e<=11.45?.78:.69)}function Ti(t,o){const[e,s]=pn(t,o);return e<25.6&&Math.abs(s)<2.3}function L3(t,o){const[e,s]=pn(t,o);return e>14&&e<25.7&&s>0&&s<2.25}function R3(t,o){const[e,s]=pn(t,o);return s>0&&s<1.25&&(Math.abs(e-17.48)<.93&&s>.67||Math.abs(e-22.83)<.86&&s>.54)}function en(t){const o=t.map(e=>e.length);return()=>t.forEach((e,s)=>{e.length=o[s]})}const Fs={x:-170.47,z:63.99,turn:-45,soil:.6};function ih(){const t=ol.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const lh=-.54,xn=t=>t+lh,Co={x0:-125,x1:36,z0:-86,z1:103},C3={x0:-124,x1:-14,z0:-84,z1:52},N3={x0:-56,x1:36,z0:4,z1:104},[Zr,W1]=Do.wall.points,k1=Math.hypot(W1[0]-Zr[0],W1[1]-Zr[1]),dn=c0(W1,[W1[0]-Zr[0],W1[1]-Zr[1]]);function lo(t,o){return pt(dn,t,-o)}function O1(t,o){const[e,s]=ve(dn,t,o);return[e,-s]}const Yc=D1.frame.origin,Yl=D1.frame.toward,Zs=c0(Yc,[Yl[0]-Yc[0],Yl[1]-Yc[1]]);function vs(t,o){return pt(Zs,t,o)}function F3(t,o){return ve(Zs,t,o)}const Pc=t=>{const o=X2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},t1=X2.mainParkingRing,Kr=Pc("picasso"),H1=Pc("picasso-beach-lane"),$s=Pc("picasso-access"),Jr=Pc("bolivia"),L1=H1[0],Qr=H1[H1.length-1],Ua=Math.hypot(Qr[0]-L1[0],Qr[1]-L1[1]),Oa=c0(L1,[Qr[0]-L1[0],Qr[1]-L1[1]]);function Vn(t,o){return pt(Oa,t,-o)}function hh(t,o){const[e,s]=ve(Oa,t,o);return[e,-s]}const e1=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Zn=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],tc=Do.island.centre,dh=Do.island.radius,Xl=Math.atan2(-Zs.cz,-Zs.cx),Zl=Math.atan2(-dn.az,-dn.ax),[Xc,Kl]=Do.centreRow.points,ji=c0(Xc,[Kl[0]-Xc[0],Kl[1]-Xc[1]]),V3=Math.atan2(ji.az,ji.ax),[Zc,Jl]=Do.southRow.points,B3=c0(Zc,[Jl[0]-Zc[0],Jl[1]-Zc[1]]),fh=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,s]=vs(t,.35);return{id:`west-n-${o}`,x:e,z:s,angle:Xl,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,s]=vs(t,.35);return{id:`west-s-${o}`,x:e,z:s,angle:Xl,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[s,r]=pt(ji,t,e?-2.4:2.4);return{id:`centre-${o}`,x:s,z:r,angle:V3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Zl,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Zl,length:3.9,width:1.72,height:1.46,seed:.78}],Y1=hs.centreRowPalms.items.map(t=>t.at),$3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],U3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],O3=on.parterre.corners,Di=bs.mouth.bollard;function It(t,o){let e=Nd(t,o)+lh;const[s,r]=pn(t,o);if(s>=122&&s<=130&&Math.abs(r)<=4){const n=xo((128-s)/5,0,1);e=e+(-.27-e)*n*xo((4-Math.abs(r))/1.5,0,1)}return e}function H3(t,o){const[e,s]=pn(t,o);return!!(e>=123&&e<=143&&Math.abs(s)<=5.5||t>=Co.x0&&t<=Co.x1&&o>=Co.z0&&o<=Co.z1&&(B0(t,o,t1)||B0(t,o,e1)||B0(t,o,Zn)||yn(t,o,$s)<=5.5||yn(t,o,Kr)<=7.5||yn(t,o,H1)<=6.5||yn(t,o,Jr)<=6))}function Y3(t,o){if(!H3(t,o))return;let e=It(t,o);const[s,r]=O1(t,o);if(s>=-.8&&s<=27){const d=s>=2&&s<=10.2?-2.4:0,l=s>=14?2.6:1.65;r>=d&&r<=l&&(e+=.12*xo((27-s)/2.2,0,1))}const[n,a]=hh(t,o);if(n>=0&&n<=Ua&&a>=-2.95&&a<=-1.65&&(e+=.12),B0(t,o,Zn)){const[,d]=ve(B3,t,o);if(d>=1.95&&d<=3.25)e+=.28*xo((d-1.95)/1.3,0,1);else if(d>3.25){const l=xo((d-3.25)/2.4,0,1);e+=.28*(1-l)+.02*l}}return e}function ph(t,o){const e=t.pivot,s=t.restPost,r=c0(e,[s[0]-e[0],s[1]-e[1]]),n=.21,[a,d]=pt(r,0,n),l={...r,ox:a,oz:d},m=[s[0]+r.cx*n,s[1]+r.cz*n],u=It(...e),v=It(...s),i=Math.hypot(m[0]-a-r.ax*.07,m[1]-d-r.az*.07,v-u),c=o*Math.PI/180;return{pivot:e,frame:l,rest:m,pivY:u,restY:v,armLen:i,angle:c,start:-.04,halfWidth:.024}}const uh=ph(Do.barriers[0],0),mh=ph(Do.barriers[1],68);function Ql(t,o,e){if(e.angle>0)return!1;const[s,r]=ve(e.frame,t,o),n=.28;return s>=e.start-n&&s<=e.armLen+n&&Math.abs(r)<=e.halfWidth+n}function X3(t,o,e=.28){for(const s of fh){const r=t-s.x,n=o-s.z,a=Math.cos(s.angle),d=Math.sin(s.angle),l=r*a+n*d,m=-r*d+n*a;if(Math.abs(l)<s.length*.5+e&&Math.abs(m)<s.width*.5+e)return!0}return!1}function Z3(t,o){if(t<Co.x0||t>Co.x1||o<Co.z0||o>Co.z1)return!1;let e=!1;const[s,r]=pn(t,o);s>=122.3&&s<=141.5&&Math.abs(r)<(s<134?.68:1.55)&&(e=!0),!e&&yn(t,o,$s)<=.85&&(e=!0),!e&&(B0(t,o,t1)||B0(t,o,e1))&&(e=!0),!e&&B0(t,o,Zn)&&(e=!0),!e&&(yn(t,o,Jr)<=2.3||yn(t,o,Kr)<=2.75)&&(e=!0);const[n,a]=hh(t,o);if(!e&&n>=-1.5&&n<=Ua+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[d,l]=O1(t,o);if(d>=-k1-.25&&d<=.35&&Math.abs(l)<.45)return!1;const[m,u]=F3(t,o);if(!(m>=74.7&&m<=78.3)&&m>=.5&&m<=105.5&&Math.abs(u-3.2)<.42||Math.hypot(t-tc[0],o-tc[1])<dh+.35)return!1;for(const[i,c]of Y1)if(Math.hypot(t-i,o-c)<.85)return!1;if(B0(t,o,$3)||B0(t,o,U3)||Ql(t,o,uh)||Ql(t,o,mh)||B0(t,o,O3)||X3(t,o))return!1;for(const[i,c]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-i,g=o-c,p=f*dn.ax+g*dn.az,h=-f*dn.az+g*dn.ax;if(Math.abs(p)<.78+.28&&Math.abs(h)<.56+.28)return!1}return!(Math.hypot(t-Di[0],o-Di[1])<.48)}const R1=93.6,z1=R1-kc.end,S0=-.27,S1=-kc.across[0],da=kc.risers.map(t=>R1-t),Ha=71.7,o1=123;function Na(t,o){return o<S1?S0*da.filter(e=>t>e).length/da.length:S0*xo((t-z1)/kc.end,0,1)}function K3(t,o){const[e,s]=pn(t,o);return e>=Ha&&e<=o1&&Math.abs(s)<=.95?Na(e,s):e>=94.6&&e<=96.6&&s>=-2&&s<-.95?S0:Y3(t,o)}function J3(t,o){const[e,s]=pn(t,o);return e>=64&&e<=o1+.25&&Math.abs(s)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&s>-1.76&&s<0||Z3(t,o)}function Kc(t,o){const[e,s]=P0(t,o);return{x:e,z:s}}const Q3=[[26,-.45,1.5],[29.7,-.45,1.5]],qs=c0(Ja.center,Ja.forward),ws=(t,o)=>pt(qs,t,o),gh=(t,o)=>ve(qs,t,o),{beds:t5,openings:e5,doorway:Jc,paving:qi}=Fd,Wi=[...qi.sections,...Q3],n1=Wi.slice(1).flatMap(([t,o,e],s)=>{const[r,n,a]=Wi[s];return r<t?[{a:r,b:t,l:n,r:o,t:a,s:e}]:[]});function t2(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,s]=gh(t,o),r=.23;if(e<-7.6||e>Wi.at(-1)[0]-r)return!1;if(e<.35)return Math.abs(s)<Ja.opening/2-r;const n=n1.find(d=>e<=d.b),a=(e-n.a)/(n.b-n.a);return s>n.l+(n.r-n.l)*a+r&&s<n.t+(n.s-n.t)*a-r}const vh=e5.map(t=>{const[o,e]=t.facade,s=e[0]-o[0],r=e[1]-o[1],n=c0(o,[s,r]);return{...t,frame:n,mid:Math.hypot(s,r)*t.at}}),bo=c0([...j0.origin],[...j0.along]),po=j0.end,P1=[0,10,18,20.78,22.212226,23.61,29.5,po],tn=t=>-.88552083*Math.max(0,(t-29.5)/(po-29.5)),X1=-2.1,fr=t=>(X1+tn(t)-1.081)/2,os=(t,o=0)=>pt(bo,t,o+tn(t)),Qc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(j0.gate-j0.ramp.end)/13.2];function L0(t){const o=Math.max(1,P1.findIndex(e=>e>=t));return Qc[o-1]+(Qc[o]-Qc[o-1])*(t-P1[o-1])/(P1[o]-P1[o-1])}function Ac(t,o){const[e,s]=ve(bo,t,o);return[e,s-tn(e)]}function o5(t,o){const[e,s]=Ac(t,o);if(Math.abs(e-22.212226)<.77&&s>=-2.1&&s<-1)return .6;if(e>=-1e-7&&e<=po&&Math.abs(s)<=1)return L0(e)}function n5(t,o){const[e,s]=Ac(t,o);if(!(e<-.5||e>po||Math.abs(s)>1.5))return Math.abs(e-22.212226)<.77&&s<-.74?!0:e>=-1e-7&&Math.abs(s)<(e>po-.45?.61:.77)}const s5=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,s])=>[[t,e],[o,e],[o,s],[t,s]].map(([r,n])=>pt(bo,r,n)));function a5(t,o){const[e,s]=ve(bo,t,o);return e>11&&e<34.6&&s>-4.2&&s<5.4}const r5=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,s,r])=>{const[n,a]=os(Number(o));return{id:"W2-"+t,label:String(r),photo:"IMG_"+t,x:n,z:a,yaw:Number(e),pitch:Number(s),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),c5=[{s:11.45,c:-2.34,y:2.29,nx:-bo.ax,nz:-bo.az},{s:26.68,c:1.04,y:2.03,nx:-bo.cx,nz:-bo.cz}].map(({s:t,c:o,y:e,nx:s,nz:r})=>{const[n,a]=pt(bo,t,o);return{x:n,y:e,z:a,nx:s,nz:r,w:.69,text:"CALLE EVA"}}),A1={x0:-186,x1:-117,z0:10,z1:126},i5={x0:-250,x1:-100,z0:-20,z1:140},l5=36.4552,h5=-5.05,[d5,f5]=ws(-1.45,0),[p5,u5]=ws(12,.14),fl=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-153.77,z:38.905,yaw:325,pitch:-8,fov:67,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...r5,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Kc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Kc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Kc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:d5,z:f5,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:p5,z:u5,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function m5(t){if(!t)return null;const o=t.toUpperCase();return fl.find(e=>e.id===o)??null}const Cs={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},pr={grain:.019,halo:.032,fringe:0,distort:.103},e2={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,coverage:!1,grain:!0,tone:"filmic"};function g5(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),s=r=>{const n=t.get(r);return n?Number(n):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Cs?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:s("w"),h:s("h"),debug:t.get("debug")}}const g1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function ur(){const t=new Zd(new Uint16Array(4),1,1,1);return t.format=rl,t.type=yc,t.needsUpdate=!0,t}const u0={uTime:{value:0},uSunDir:{value:new ct(0,1,0)},uSunColor:{value:new ue(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ue(.8,.6,.4)},uSkyZenith:{value:new ue(.1,.2,.4)},uSkyMid:{value:new ue(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ue(1,.5,.2)},uSkyGround:{value:new ue(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:ur()},uProbeB:{value:ur()},uProbeC:{value:ur()},uProbeD:{value:ur()},uProbeOrigin:{value:new ct(0,0,0)},uProbeSize:{value:new ct(1,1,1)},uProbeOn:{value:0},uPcss:{value:new fn(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new fn(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new fn(0,0,-100,1))},uGroundBounce:{value:new ue(.25,.14,.08)},uSkyWarm:{value:0}},pl=new mo;pl.setAttribute("position",new _0([-1,-1,0,3,-1,0,-1,3,0],3));pl.setAttribute("uv",new _0([0,0,2,0,0,2],2));const v5="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",er=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,w5=new Kd(-1,1,1,-1,0,1),wh=new cl,ul=new h0(pl,void 0);ul.frustumCulled=!1;wh.add(ul);function On(t,o,e={}){return new il({vertexShader:v5,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Hn(t,o,e){ul.material=o,t.setRenderTarget(e),t.render(wh,w5)}function ns(t,o,e={}){return new th(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:yc,format:rl,minFilter:U1,magFilter:U1,depthBuffer:!1,generateMipmaps:!1,...e})}const x5=`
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
}`,b5=`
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
}`;class y5{constructor(o,e){Se(this,"rt");Se(this,"tmp");Se(this,"gtao");Se(this,"blur");Se(this,"frame",0);this.rt=ns(o,e,{type:Gi}),this.tmp=ns(o,e,{type:Gi}),this.gtao=On(x5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new H0},uProj:{value:new H0},uRes:{value:new R0(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=On(b5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new R0(1/o,1/e)},uProjInv:{value:new H0}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,s,r){const n=this.gtao.uniforms;n.tDepth.value=s,n.tG.value=r,n.uProjInv.value.copy(e.projectionMatrixInverse),n.uProj.value.copy(e.projectionMatrix),n.uFrame.value=this.frame++%16,Hn(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=s,a.uProjInv.value.copy(e.projectionMatrixInverse),Hn(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const M5=`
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
}`,k5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class z5{constructor(o,e){Se(this,"down",[]);Se(this,"up",[]);Se(this,"downMat");Se(this,"upMat");Se(this,"levels",5);this.downMat=On(M5,{tSrc:{value:null},uTexel:{value:new R0},uClamp:{value:40}}),this.upMat=On(k5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new R0},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const s of[...this.down,...this.up])s.dispose();this.down=[],this.up=[];for(let s=0;s<this.levels;s++){const r=Math.pow(2,s+1);this.down.push(ns(o/r,e/r)),this.up.push(ns(o/r,e/r))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,s,r){let n=e,a=s,d=r;for(let v=0;v<this.levels;v++)this.downMat.uniforms.tSrc.value=n,this.downMat.uniforms.uTexel.value.set(1/a,1/d),Hn(o,this.downMat,this.down[v]),n=this.down[v].texture,a=this.down[v].width,d=this.down[v].height;let l=this.down[this.levels-1].texture,m=this.down[this.levels-1].width,u=this.down[this.levels-1].height;for(let v=this.levels-1;v>=0;v--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[v].texture,this.upMat.uniforms.uTexel.value.set(1/m,1/u),this.upMat.uniforms.uMix.value=v===this.levels-1?0:.85,Hn(o,this.upMat,this.up[v]),l=this.up[v].texture,m=this.up[v].width,u=this.up[v].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const S5=`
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
}`,P5=`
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
}`,A5=`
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
}`;class I5{constructor(o,e){Se(this,"merged");Se(this,"ldr");Se(this,"fxaa");Se(this,"merge");Se(this,"comp");this.merged=ns(o,e,{generateMipmaps:!0,minFilter:Qd}),this.ldr=ns(o,e,{type:Gi}),this.fxaa=On(A5,{tSrc:{value:null},uRes:{value:new R0(o,e)}}),this.merge=On(S5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new H0},uShaftRes:{value:new R0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new fn(0,0,0,0)},uGRes:{value:new R0(o,e)}}),this.comp=On(P5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new R0(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:pr.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:pr.halo},uFringe:{value:pr.fringe},uDistort:{value:pr.distort},uAutoExp:{value:1},uSunUV:{value:new ct},uSunCol:{value:new ue},uFlare:{value:1},uGlare:{value:new ct},uWarm:u0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,s,r){this.merge.uniforms.uHazeCol.value.set(o,e,s,r)}mergeInputs(o,e,s,r,n,a,d,l,m,u=!1){const v=this.merge.uniforms;v.tDepth.value=d??null,v.uLocalDaylight.value=!!(u&&d&&(l!=null&&l.isPerspectiveCamera)&&!(l instanceof Jd)&&!o.xr.isPresenting),l&&v.uLocalDaylight.value&&v.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(l.matrixWorld).multiply(l.projectionMatrixInverse),l&&(v.uNear.value=l.near,v.uFar.value=l.far),m&&v.uShaftRes.value.copy(m),v.tColor.value=e,v.tG.value=s,v.tAO.value=r,v.tShaft.value=n,v.tSSR.value=a,v.uAO.value=r?1:0,v.uShaft.value=n?1:0,v.uSSR.value=a?1:0,Hn(o,this.merge,this.merged)}finish(o,e,s,r,n){const a=this.comp.uniforms;a.uSunUV.value.copy(n.sunUV),a.uSunCol.value.copy(n.sunCol),a.uFlare.value=n.flare,n.glare?a.uGlare.value.copy(n.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=s,a.tExp.value=r,a.tG.value=n.gbuf,a.uCourt.value=n.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=n.ev,a.uBodycam.value=n.bodycam,a.uSharp.value=n.sharp,a.uGrain.value=n.grain,a.uTime.value=n.time,a.uTone.value=n.tone,a.uAutoExp.value=n.auto?1:0,Hn(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Hn(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const _5=`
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
}`;class E5{constructor(){Se(this,"a",ns(1,1));Se(this,"b",ns(1,1));Se(this,"mat");Se(this,"first",1);this.mat=On(_5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new R0(1,1)}})}get texture(){return this.a.texture}render(o,e,s,r,n,a){const d=this.mat.uniforms;d.tColor.value=e,d.tG.value=a,d.tPrev.value=this.a.texture,d.uDt.value=Math.min(n,.1),d.uFirst.value=this.first,d.uSize.value.set(s,r),this.first=0,Hn(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const ao={segments:24,rectangles:8,mats:4,air:4};function s1(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function _a(t){return{value:Array.from({length:t},()=>new fn(0,0,0,0))}}function mr(t,o){const e=new Map;for(const s of t){if(!s.id||e.has(s.id))throw Error(`Invalid or duplicate ${o} ID: ${s.id}`);e.set(s.id,s)}return e}function G5(t){const o=mr(t,"section"),e=new Map;let s=0,r=0,n=0;for(const h of o.values()){e.set(h.id,mr(h.lanes,h.id+" lane")),mr(h.rectangles,h.id+" rectangle"),mr(h.mats,h.id+" mat");for(const M of h.lanes){if(M.pts.length<2)throw Error(`Empty lane ${h.id}/${M.id}`);s+=M.pts.length-1}r+=h.rectangles.length,n+=h.mats.length}s1("lane segments",s,ao.segments),s1("rectangles",r,ao.rectangles),s1("mats",n,ao.mats);const a=_a(ao.segments),d=_a(ao.segments),l=_a(ao.rectangles),m=_a(ao.rectangles),u=_a(ao.rectangles),v=_a(ao.mats),i={value:new fn(0,0,0,0)};let c=0,f=0,g=0;for(const h of o.values()){const M=e.get(h.id);for(const w of[...M.keys()].sort()){const S=M.get(w);let k=0;for(let z=1;z<S.pts.length;z++){const[x,b]=S.pts[z-1],[P,A]=S.pts[z],E=Math.hypot(P-x,A-b);if(!(E>0&&Number.isFinite(E)&&S.hw>0))throw Error(`Invalid segment ${h.id}/${w}/${z-1}`);a.value[c].set(x,b,P,A),d.value[c++].set(S.hw,S.front,k,S.kind),k+=E}}for(const w of h.rectangles)l.value[f].set(w.f.ox,w.f.oz,w.f.ax,w.f.az),m.value[f].set(w.a0,w.a1,w.c0,w.c1),u.value[f++].set(w.kind,w.y,0,0);for(const w of h.mats)v.value[g].set(w.x,w.z,w.along,w.angle),i.value.setComponent(g++,w.across)}function p(h,M,w){var k,z;const S=(z=(k=e.get(h))==null?void 0:k.get(M))==null?void 0:z.pts;if(!(S!=null&&S[w])||!S[w+1])throw Error(`Missing paving axis ${h}/${M}/${w}`);return{value:new fn(...S[w],...S[w+1])}}return{segment:p,uniforms:{uLaneA:a,uLaneB:d,uRectA:l,uRectB:m,uRectC:u,uMatA:v,uMatAcross:i}}}const T5=`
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
}`;class j5{constructor(o,e,s,r){Se(this,"rt");Se(this,"mat");Se(this,"frame",0);Se(this,"invVP",new H0);s1("shaft air boxes",r.length,ao.air),this.rt=ns(o,e);const n=Array.from({length:ao.air},()=>new fn),a=Array.from({length:ao.air},()=>new fn);r.forEach((d,l)=>{n[l].set(d.cx,d.cz,d.halfLen,d.halfWidth),a[l].set(d.ax,d.az,d.density,d.height)}),this.mat=On(T5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new H0},uCam:{value:new ct},uSunDir:{value:new ct},uSunColor:{value:new ue},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:n},uAirB:{value:a}},{STEPS:String(s)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,s,r,n,a){const d=r.shadow.map;if(!d)return!1;const l=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),l.tDepth.value=s,l.tShadow.value=d.texture,l.uShadowMat.value.copy(r.shadow.matrix),l.uCam.value.copy(e.position),l.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),l.uSunColor.value.copy(n),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=e.near,l.uFar.value=e.far,l.uGain.value=a,l.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Hn(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const D5=`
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
}`;class q5{constructor(o,e,s){Se(this,"rt");Se(this,"mat");Se(this,"frame",0);this.rt=ns(o,e),this.mat=On(D5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new H0},uProjInv:{value:new H0},uFrame:{value:0}},{SSR_STEPS:String(s)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,s,r,n){const a=this.mat.uniforms;a.tColor.value=s,a.tDepth.value=r,a.tG.value=n,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Hn(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const W5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class L5{constructor(o,e){Se(this,"renderer");Se(this,"sceneRT");Se(this,"width",2);Se(this,"height",2);Se(this,"preset",Cs.balanced);Se(this,"caps");Se(this,"ao",null);Se(this,"shafts",null);Se(this,"ssr",null);Se(this,"bloom");Se(this,"exposure",new E5);Se(this,"comp");Se(this,"debugMat",On(W5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Se(this,"airs",[]);Se(this,"sun",null);Se(this,"sunColor",new ue(1,1,1));Se(this,"shaftGain",1);Se(this,"flare",1);Se(this,"glareWorld",null);Se(this,"glareAmt",0);Se(this,"glareV",new ct);Se(this,"hazeDensity",.03);Se(this,"hazeScale",1.1);Se(this,"preRender",[]);Se(this,"debug",null);Se(this,"fixedExposure",null);Se(this,"viewEV",0);Se(this,"sunUV",new ct);Se(this,"sunTmp",new ct);Se(this,"camera",null);Se(this,"shaftResV",new R0(1,1));this.settings=e;const s=new t3({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=s,s.toneMapping=e3,s.outputColorSpace=o3,s.shadowMap.enabled=!0,s.shadowMap.type=n3,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.setClearColor(0,1);const r=s.getContext(),n=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:n,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:n?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const o=u0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,s,r=1){let n=o*s,a=e*s;const d=this.preset.maxPixels,l=Math.min(1,Math.sqrt(d/(n*a)))*r;n=Math.max(2,Math.round(n*l)),a=Math.max(2,Math.round(a*l)),!(n===this.width&&a===this.height&&this.sceneRT)&&(this.width=n,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(n,a,!1),this.build())}build(){var m,u,v,i;const o=this.width,e=this.height,s=this.preset,r=Math.min(s.msaa,this.caps.maxSamples);this.caps.msaa=r,(m=this.sceneRT)==null||m.dispose();const n=new s3(o,e);n.type=a3,this.sceneRT=new th(o,e,{type:yc,format:rl,count:2,samples:r,minFilter:U1,magFilter:U1,depthBuffer:!0,depthTexture:n,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((u=this.ao)==null||u.dispose(),this.ao=null,s.gtao!=="off"){const[c,f]=a(s.gtao==="half"?.5:1);this.ao=new y5(c,f)}(v=this.shafts)==null||v.dispose();const[d,l]=a(s.rayScale);if(this.shafts=new j5(d,l,s.steps,this.airs),(i=this.ssr)==null||i.dispose(),this.ssr=null,s.ssr!=="off"){const[c,f]=a(s.ssr==="half"?.5:1);this.ssr=new q5(c,f,s.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new z5(o,e),this.comp?this.comp.resize(o,e):this.comp=new I5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,s){const r=this.renderer,n=this.settings();for(const i of this.preRender)i(r,o,e);this.camera=e,u0.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(o,e);const a=this.sceneRT.depthTexture,d=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let m=null;this.ao&&n.ao&&(this.ao.render(r,e,a,l),m=this.ao.rt.texture);let u=null;this.shafts&&n.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let v=null;this.ssr&&n.reflections&&(this.ssr.render(r,e,d,a,l),v=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,d,l,m,u,v,a,e,this.shaftRes(),this.courtEnabled(n)),this.finishFrom(this.comp.merged.texture,s,n),r.setRenderTarget(null)}finishFrom(o,e,s){const r=this.renderer;if(this.bloom.render(r,o,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const n=this.debugMat.uniforms;let a=o;n.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,n.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,n.uMode.value=2,n.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],n.uMode.value=2,n.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,n.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,n.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,n.uMode.value=2,n.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],n.uMode.value=2,n.uScale.value=.3),n.tSrc.value=a,Hn(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const n=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=n.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new ct(0,0,-1).applyQuaternion(this.camera.quaternion).dot(n)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const n=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),d=new ct(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(d)>0&&Math.abs(n.x)<.95&&Math.abs(n.y)<.95&&this.glareV.set(n.x*.5+.5,n.y*.5+.5,this.glareAmt)}this.comp.finish(r,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(s),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:s.exposure+this.viewEV,bodycam:s.bodycam,sharp:s.sharpness,grain:s.grain?.019:0,time:e.time,tone:s.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const s=this.renderer,r=this.settings();for(const v of this.preRender)v(s,o,e);s.setRenderTarget(this.sceneRT),s.setClearColor(0,1),s.clear(!0,!0,!0),s.render(o,e);const n=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(s,e,n,d),l=this.ao.rt.texture);let m=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(s,e,n,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let u=null;return this.ssr&&r.reflections&&(this.ssr.render(s,e,a,n,d),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(s,a,d,l,m,u,n,e,this.shaftRes(),this.courtEnabled(r)),this.comp.merged.texture}}const Kn=Math.PI/180;function R5(t,o,e){const r=t.getTime()/864e5+24405875e-1-2451545,n=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*Kn,d=(n+1.915*Math.sin(a)+.02*Math.sin(2*a))*Kn,l=(23.439-4e-7*r)*Kn,m=Math.asin(Math.sin(l)*Math.sin(d)),u=Math.atan2(Math.cos(l)*Math.sin(d),Math.cos(d)),i=((280.46061837+360.98564736629*r)%360+e)*Kn-u,c=o*Kn,f=Math.sin(c)*Math.sin(m)+Math.cos(c)*Math.cos(m)*Math.cos(i),g=Math.asin(f),p=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(c)-Math.tan(m)*Math.cos(c))+Math.PI;return{elevation:g/Kn,azimuth:(p/Kn%360+360)%360}}function C5(t){const o=t.elevation*Kn,e=t.azimuth*Kn;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function N5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Kn)+.15*Math.pow(o+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),n=Math.max(...r);return[r[0]/n,r[1]/n,r[2]/n]}const F5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Ya={el:NaN,az:NaN},Vs={el:NaN,az:NaN};function o2(t){const o=F5[t],e=R5(new Date(o.when),l5,h5);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Vs.el)&&Number.isFinite(Vs.az)&&(e.elevation=Vs.el,e.azimuth=Vs.az),Number.isFinite(Ya.el)&&(e.elevation=Ya.el),Number.isFinite(Ya.az)&&(e.azimuth=Ya.az);const s=C5(e),r=new ct(s[0],s[1],s[2]).normalize(),n=N5(t==="golden"?Math.min(e.elevation,u0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new ue(n[0],n[1],n[2]);return u0.uSunDir.value.copy(r),u0.uSunColor.value.copy(a),u0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),u0.uSkyHorizon.value.setRGB(...o.horizon),u0.uSkyMid.value.setRGB(...o.mid),u0.uSkyZenith.value.setRGB(...o.zenith),u0.uSkyGlow.value.setRGB(...o.glow),u0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:r,colour:a}}const V5=`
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
}`,B5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,n2=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${V5}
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
}`;function s2(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const s=t?n2:n2.replace("layout(location = 1) out highp vec4 gNormal;","");return new il({vertexShader:B5,fragmentShader:s,defines:e,uniforms:{uSunDir:u0.uSunDir,uSunColor:u0.uSunColor,uSkyHorizon:u0.uSkyHorizon,uSkyMid:u0.uSkyMid,uSkyGain:t?u0.uSkyGain:{value:1},uExpTex:u0.uExpTex,uSkyZenith:u0.uSkyZenith,uSkyGlow:u0.uSkyGlow,uSkyGround:u0.uSkyGround,uSkyWarm:u0.uSkyWarm,uDisc:{value:60}},side:l3,depthWrite:!1,depthTest:!1,toneMapped:!1})}class $5{constructor(o){Se(this,"dome");Se(this,"cubeRT");Se(this,"cubeCam");Se(this,"capScene",new cl);Se(this,"pmrem");Se(this,"envRT",null);this.renderer=o;const e=new mn(1,3);this.dome=new h0(e,s2(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const s=new h0(e,s2(!1,!1));s.frustumCulled=!1,this.capScene.add(s),this.cubeRT=new r3(128,{type:yc,generateMipmaps:!1}),this.cubeCam=new c3(.1,10,this.cubeRT),this.pmrem=new i3(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ue{constructor(){Se(this,"pos",[]);Se(this,"nor",[]);Se(this,"uv",[]);Se(this,"idx",[]);Se(this,"seeds",[]);Se(this,"seed",0);Se(this,"extra",{});Se(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,s,r,n){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(s,r),this.seeds.push(this.seed);for(const d of Object.keys(this.extra)){const l=this.extraSize[d],m=n&&n[d]?n[d]:new Array(l).fill(0);for(let u=0;u<l;u++)this.extra[d].push(m[u])}return a}tri(o,e,s){this.idx.push(o,e,s)}quad(o,e,s,r,n=0,a=0,d){const l=r1(o,e,r),m=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),u=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]),v=this.vertex(o,l,n,a,d),i=this.vertex(e,l,n+m,a,d),c=this.vertex(s,l,n+m,a+u,d),f=this.vertex(r,l,n,a+u,d);this.tri(v,i,c),this.tri(v,c,f)}quadUV(o,e,s,r,n,a,d,l){const m=r1(o,e,r),u=this.vertex(o,m,n[0],n[1]),v=this.vertex(e,m,a[0],a[1]),i=this.vertex(s,m,d[0],d[1]),c=this.vertex(r,m,l[0],l[1]);this.tri(u,v,i),this.tri(u,i,c)}box(o,e,s,r,n,a){this.quad([o,e,a],[r,e,a],[r,n,a],[o,n,a],o,e),this.quad([r,e,s],[o,e,s],[o,n,s],[r,n,s],-r,e),this.quad([r,e,a],[r,e,s],[r,n,s],[r,n,a],a,e),this.quad([o,e,s],[o,e,a],[o,n,a],[o,n,s],-s,e),this.quad([o,n,a],[r,n,a],[r,n,s],[o,n,s],o,-a),this.quad([o,e,s],[r,e,s],[r,e,a],[o,e,a],o,s)}obox(o,e,s,r,n,a,d,l){const m=-r,u=s,v=n/2,i=a/2,c=(w,S)=>[o+s*w+m*S,e+r*w+u*S],f=c(-v,-i),g=c(v,-i),p=c(v,i),h=c(-v,i),M=(w,S)=>this.quad([w[0],d,w[1]],[S[0],d,S[1]],[S[0],l,S[1]],[w[0],l,w[1]],0,d);M(g,f),M(p,g),M(h,p),M(f,h),this.quad([f[0],l,f[1]],[h[0],l,h[1]],[p[0],l,p[1]],[g[0],l,g[1]],0,0)}horizontal(o,e,s=!0,r,n=[]){const a=[...o];for(const i of n)a.push(...i);const d=o.map(i=>new R0(i[0],i[1])),l=n.map(i=>i.map(c=>new R0(c[0],c[1]))),m=Js.triangulateShape(d,l),u=s?[0,1,0]:[0,-1,0],v=this.vertexCount;for(const i of a){const c=r?r(i[0],i[1]):[i[0],i[1]];this.vertex([i[0],e,i[1]],u,c[0],c[1])}for(const i of m){const c=a[i[0]],f=a[i[1]],g=a[i[2]];(f[0]-c[0])*(g[1]-c[1])-(f[1]-c[1])*(g[0]-c[0])<0===s?this.tri(v+i[0],v+i[1],v+i[2]):this.tri(v+i[0],v+i[2],v+i[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const s of o.idx)this.idx.push(s+e)}build(){const o=new mo;o.setAttribute("position",new _0(this.pos,3)),o.setAttribute("normal",new _0(this.nor,3)),o.setAttribute("uv",new _0(this.uv,2)),o.setAttribute("aSeed",new _0(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new _0(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new eh(this.idx,1):new oh(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function r1(t,o,e){const s=o[0]-t[0],r=o[1]-t[1],n=o[2]-t[2],a=e[0]-t[0],d=e[1]-t[1],l=e[2]-t[2];let m=r*l-n*d,u=n*a-s*l,v=s*d-r*a;const i=Math.hypot(m,u,v)||1;return m/=i,u/=i,v/=i,[m,u,v]}const U5=`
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
`,O5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function ml(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",s=co.awnings.find(c=>c.id===e),r=Q1.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[n,a]=t?[...s.wall].reverse():s.wall,d=a[0]-n[0],l=a[1]-n[1],m=Math.hypot(d,l),u=r+s.height+s.drop,v=t||o?s.depth:Math.min(1.85,s.depth),i=u-s.drop*v/s.depth;return{start:`vec2(${n.map(de).join(",")})`,along:`vec2(${de(d/m)},${de(l/m)})`,width:de(m),top:de(u),reach:de(v),lip:de(i)}}const Ea=ml(!0),Ga=ml(!1),Jn=ml(!1,!0),H5=`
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
  vec2 start = west ? ${Ea.start} : (porch ? ${Jn.start} : ${Ga.start});
  vec2 along = west ? ${Ea.along} : (porch ? ${Jn.along} : ${Ga.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${Ea.width} : (porch ? ${Jn.width} : ${Ga.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${Ea.top} : (porch ? ${Jn.top} : ${Ga.top});
  float lip = west ? ${Ea.lip} : (porch ? ${Jn.lip} : ${Ga.lip});
  float reach = west ? ${Ea.reach} : (porch ? ${Jn.reach} : ${Ga.reach});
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
`,Y5=`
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
      vec2 origin = vec2(${ka.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${ka.axis.along.join(",")}));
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
      vec2 axis = ${Jn.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${Jn.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${Jn.width},${Jn.width}+.10,along))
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
`;function Oe(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new h3({...o,clearcoat:1}):new d3(o);return e.shadowSide=jo,e.onBeforeCompile=s=>{if(s.uniforms.uTime=u0.uTime,s.uniforms.uWind=u0.uWind,s.uniforms.uSunDir=u0.uSunDir,s.uniforms.uSunColor=u0.uSunColor,s.uniforms.uBounce=u0.uBounce,s.uniforms.uProbeOn=u0.uProbeOn,s.uniforms.uProbeA=u0.uProbeA,s.uniforms.uProbeB=u0.uProbeB,s.uniforms.uProbeC=u0.uProbeC,s.uniforms.uProbeD=u0.uProbeD,s.uniforms.uProbeOrigin=u0.uProbeOrigin,s.uniforms.uProbeSize=u0.uProbeSize,s.uniforms.uPcss=u0.uPcss,s.uniforms.uFlash=u0.uFlash,s.uniforms.uCoverA=u0.uCoverA,s.uniforms.uCoverB=u0.uCoverB,s.uniforms.uGroundBounce=u0.uGroundBounce,s.uniforms.uSkyWarm=u0.uSkyWarm,t.uniforms)for(const u of Object.keys(t.uniforms))s.uniforms[u]=t.uniforms[u];s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${O5}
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
          }`));const r=t.key==="stucco"||t.key==="stuccoWarm",n=r||t.key==="painted"||t.key==="timberDark"?H5:"";let a=s.fragmentShader;a=a.replace("#include <common>",`#include <common>
${U5}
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
      #endif`);const d=t.key==="bark"?"ELENA_BARK":t.key==="brass"||t.key==="ironBlack"||t.key==="glass"?"ELENA_FITTING":t.key==="elena-grille-shutter"?"ELENA_SHUTTER":r?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="fronds"?"ELENA_YUCCA":t.key==="bracts"?"ELENA_FLOWER":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",m=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+Y5;a=a.replace("#include <lights_fragment_maps>",d?`#define ${d}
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),s.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Yt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ps(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function y(t,o,e){return o+(e-o)*t()}function d0(t,o,e){const[s,r]=P0(t,o);return new ct(s,e,r)}const N0=t=>[t.x,t.y,t.z];function Kt(t,o,e,s,r=s,n=6){const a=e.clone().sub(o).normalize(),d=a.clone().cross(Math.abs(a.y)>.9?new ct(1,0,0):new ct(0,1,0)).normalize(),l=a.clone().cross(d),m=u=>d.clone().multiplyScalar(Math.cos(u*2*Math.PI/n)).addScaledVector(l,Math.sin(u*2*Math.PI/n));for(let u=0;u<n;u++){const v=m(u),i=m(u+1);if(n>=6&&s>=.01)for(const[c,f,g]of[[o,s,-1],[e,r,1]]){const p=N0(a.clone().multiplyScalar(g)),h=t.vertex(N0(c),p,0,0),M=w=>t.vertex(N0(c.clone().addScaledVector(w,f)),p,w.dot(d)*f,w.dot(l)*f);t.tri(h,M(g>0?v:i),M(g>0?i:v))}t.quad(N0(o.clone().addScaledVector(v,s)),N0(o.clone().addScaledVector(i,s)),N0(e.clone().addScaledVector(i,r)),N0(e.clone().addScaledVector(v,r)))}}const As=(t,o,e)=>new ct(o*Math.cos(t),e,o*Math.sin(t));function Ic(t,o,e,s){function r(l,m,u){e(l,m,.005,.0015,3);const v=t()*.5;for(let i=0;i<11;i++){const c=i*2.4+m.x*.9,f=i%2===0||o>=.75,g=.06+t()*.085,p=.023+t()*.025,h=.035+t()*.086,M=.045+t()*.075,w=v+.18*t();f&&s(l.clone().lerp(m,i/10),c,g,p,h,M,w)}if(u&&t()<.34)for(let i=0;i<6;i++)s(m,i*1.047,.044,.03,.055+t()*.029,.025,u)}function n(l,m,u,v,i=0){for(let c=0;c<8;c++){const f=c*2.4+m,g=l.clone().add(As(f,v*.58,u*(.34+t()*.31)));e(l,g,.017,.006,5);for(let p=0;p<5;p++){const h=f+p*.91-1.82,M=g.clone().add(As(h,v*(.34+t()*.45),u*(.08+t()*.35)));r(g,M,i)}}}function a(l,m,u,v){e(l,m,.026,.017),e(m,u,.018,.009);for(let i=0;i<8;i++){const c=u.clone().lerp(m,t()**2),f=c.clone().add(As(2.4*i,.19+t()*.24,t()*.45-.12));e(c,f,.009,.004,4);for(let g=0;g<4;g++)r(f,f.clone().add(As(g*1.57,.12+t()*.15,t()*.43-.22)),v)}}function d(l,m,u){e(l,m,.133,.085,9);for(const v of u)e(m,v,.078,.051,9);for(let v=0;v<13;v++){const i=u[v%u.length],c=i.clone().add(As(v*2.4,.23+t()*.23,.04+t()*.2)),f=c.clone().add(As(v*2.4+.38,.39+t()*.64,.11+t()*.84));e(i,c,.042,.03),e(c,f,.03,.013);for(let g=0;g<12;g++){const p=f.clone().add(As(g*2.4,.52,t()*.83-.31));e(f,p,.014,.004,4);for(let h=0;h<6;h++)r(p,p.clone().add(As(h,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:n,tree:d}}const a2=new ct(0,1,0),gr=(t,o,e)=>new ct(o*Math.cos(t),e,o*Math.sin(t));function X5(t,o){const e=new So;e.name="W1-planting";let s=Yt(3090);const r=new Ue,n=new Ue,a=new Ue;function d(h){const[M,w]=pn(h.x,h.z);if(M<10.1){if(M<=8.5)return h;const z=M-8.5-.3*Math.tanh((M-8.5)/.3);return new ct(h.x-$n.ax*z,h.y,h.z-$n.az*z)}const S=-w-1.55;if(S<=0)return h;const k=S-.3*Math.tanh(S/.3);return new ct(h.x+$n.cx*k,h.y,h.z+$n.cz*k)}function l(h,M,w,S,k,z,x,b=2){const P=gr(M+Math.PI/2,1,0),A=gr(M,w,k);r.seed=x;const E=P.clone().multiplyScalar(8e-4);let j=[h.clone().sub(E),h,h.clone().add(E)];for(let I=1;I<=b;I++){const _=I/b,G=h.clone().addScaledVector(A,_).addScaledVector(a2,-z*_*_),T=S*(.035+.965*Math.sin(_*Math.PI)**.64),R=G.clone().addScaledVector(a2,-.24*T),D=[R.clone().addScaledVector(P,-T),G,R.clone().addScaledVector(P,T)];for(let W=0;W<2;W++)r.quadUV(N0(d(j[W])),N0(d(D[W])),N0(d(D[W+1])),N0(d(j[W+1])),[W/2,(I-1)/b],[W/2,_],[(W+1)/2,_],[(W+1)/2,(I-1)/b]);j=D}}const{climber:m,shrub:u,tree:v}=Ic(()=>s(),o,(h,M,w,S,k)=>{if(Kt(n,d(h),d(M),Math.max(w,.007),Math.max(S,.0035),k),k===5&&h.y<.69)for(let z=1;z<=6;z++)l(h.clone().lerp(M,z/7),z*2.4+M.z,.118,.052,.095,.064,.29)},(h,M,w,S,k,z,x)=>{const b=x>.7?.93:h.y>1.55?1.57:1.17;l(h,M,w*b,S*b,k,z*b,x)});for(let h=11.82;h<25.6;h+=.245+s()*.1)u(d0(h,-1.31,.678),h,.59+.19*s(),.22);s=Yt(4094428816);for(const[h,M,w]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const S=d0(h,-1.76,.67);for(let k=-2;k<=2;k++){const z=S.clone().lerp(d0(h+k*.38,-1.68,.69+M),.62),x=d0(h+k*.43,-1.73+s()*.14,.67+M+s()*.37);m(S,z,x,w)}}s=Yt(3092);for(let h=-3;h<=3;h++)m(d0(28.25,-1.76,.68),d0(28.25+h*.18,-1.8,1.46),d0(28.25+h*.41,-1.69,1.87+.17*s()),.91);s=Yt(3685289768);for(const h of[19.13,23.93,24.33]){const M=d0(h,-1.4,1.43+s()*.35);Kt(n,d0(h+.09,-1.39,.67),M,.038,.023);for(let w=0;w<23;w++)l(M,w*2.4,.3+s()*.25,.078,.26+s()*.48,.14+w*.04,.735,8)}s=Yt(687629809);const i=d0(7.5,-2.03,2.36);Kt(a,d0(7.26,-1.85,1.37),i,.165,.121,9);for(let h=0;h<17;h++){const M=h*2.4,w=i.clone().add(gr(M,.48,.71-h*.056));Kt(n,i,w,.026,.015);for(let S=-8;S<=8;S++)l(w,M+S*.123,.69-.003*S*S,.047,.75-h*.044,.25+s()*.31,.33+s()*.29,4)}s=Yt(2770714907);for(let h=6.57;h<8.82;h+=.31)u(d0(h,-1.3,1.38),h,.19,.24,.81);s=Yt(724199201);const c=d0(11.84,-1.65,1.31);Kt(a,d0(11.82,-1.54,.684),d(c),.14,.109,9);for(let h=0;h<19;h++){const M=h*2.4,w=.63+.15*s(),S=.95-.032*h;let k=c;for(let z=1;z<=20;z++){const x=z/20,b=c.clone().add(gr(M,w*x,S*x-.38*x*x));if(Kt(n,d(k),d(b),.009,.007,3),z>=3)for(const P of[-1,1])l(b,M+P*1.12,.176*Math.sin(x*2.99),.011,.088,.045,.24);k=b}}s=Yt(1164211280);for(const h of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])u(d0(h,-1.53,.68),h,(h<14?1.51:.91)+.39*s(),.35,h<13?.81:.91);s=Yt(3090);for(const h of[12.03,12.57,13.07,13.62,14.07])u(d0(h,-1.43,.68),h,1.39+s()*.38,.29);s=Yt(1925033327);const f=d0(13.43,2.26,2.57);v(d0(13.75,2.33,0),f,[d0(13.04,2.37,3.15),d0(13.79,2.13,2.96),d0(13.39,1.76,3.34)]);const g=Oe({key:"W1-garden",translucency:!0,surface:`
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
}`});g.side=jo;const p=new h0(r.build(),g);p.name="W1-garden",p.castShadow=p.receiveShadow=!0,e.add(p);for(const[h,M,w]of[["W1-bark",n,t.bark],["W1-palmBark",a,t.palmBark]]){const S=new h0(M.build(),w);S.name=h,S.castShadow=S.receiveShadow=!0,e.add(S)}return e.userData.dispose=()=>{e.removeFromParent();for(const h of e.children)h instanceof h0&&h.geometry.dispose();g.dispose()},e}const ec=c0(P0(0,0),[22.77,45.73]),ua=(t,o=0)=>pt(ec,t,-o);function Ws(t,o){const[e,s]=ve(ec,t,o);return[e,-s]}const Ls=t=>.85-.04*xo((t-2)/42,0,1),Ss=[1.35,2.8],c1=Ss[0]-.38,oc=t=>{const o=xo((1.56-t)/.56,0,1);return Ss[0]-(Ss[0]-c1)*o*o},xh=(t,o)=>L0(t)-.39*xo((o-1)/4.3,0,1);function Z5(t,o){const[e,s]=Ws(t,o);if(!(e<-2||e>53||s<-2.4||s>10.5)){if(e>44){const[r,n]=Ac(t,o);if(r>=oc(n)&&r<=Ss[1]&&n>=1&&n<=5.3)return xh(r,n);if(r<=0&&Math.abs(n)<=1)return Ls(e)}if(s<=1.85||pn(t,o)[0]<=2&&e<2)return Ls(e)}}function K5(t,o){const[e,s]=Ws(t,o);if(e<-1.45||e>53||s<-1.83||s>10.5)return!1;if(e<47.75&&s<1.72)return!0;if(e<2){const[a,d]=pn(t,o);return a<2.35&&Math.abs(d)<.77}if(e<44)return!1;const[r,n]=Ac(t,o);return r<=.05&&Math.abs(n)<.76||r>oc(n)+.2&&r<Ss[1]-.2&&n>.65&&n<5.05}const ys=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],J5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],gl=t=>Bd.find(o=>o.id===t),O0=gl("north-pool-gateway-patio"),us=gl("north-pool-gateway-planter"),Us=gl("north-pool-gateway-west-bed"),yo=O0.rise,r2=O0.face.thickness,ti=t=>(t.face.height??t.rise)+t.face.coping.height,or=$r.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,I1=t=>Bo(t.outline)>0?1:-1,nr=(t,o)=>nl(t,o),rn=Vd(O0)[0],To=c0(rn.foot,rn.up),En={r:.14,across:rn.width/2+.14,front:-.06,back:rn.run+.05},C1=O0.insetSteps[0],_s=nr(O0,C1.edge),Bn={...C1,run:(C1.risers-1)*C1.tread,width:_s.length},qr=c0([(_s.a[0]+_s.b[0])/2-_s.n[0]*Bn.run,(_s.a[1]+_s.b[1])/2-_s.n[1]*Bn.run],_s.n);function bh(t){const o=[];let e=-2;for(const s of[...t.planting.edges].sort((r,n)=>r-n)){const r=nr(t,s);s!==e+1&&o.push([r.a]),o[o.length-1].push(r.b),e=s}return o}function N1(t,o){const e=s=>{const[r,n]=t[s],[a,d]=t[s+1],l=Math.hypot(a-r,d-n);return[-(d-n)/l,(a-r)/l]};return t.map(([s,r],n)=>{const a=e(Math.max(0,n-1)),d=e(Math.min(t.length-2,n)),l=[a[0]+d[0],a[1]+d[1]],m=o*2/Math.max(l[0]**2+l[1]**2,.8);return[s+l[0]*m,r+l[1]*m]})}const Q5=bh(O0).map(t=>{const{inset:o,depth:e}=O0.planting,s=I1(O0),r=.1,n=(m,u)=>{const v=Math.hypot(u[0]-m[0],u[1]-m[1]);return[m[0]+(u[0]-m[0])*r/v,m[1]+(u[1]-m[1])*r/v]},a=t[t.length-1];Math.hypot(a[0]-Us.outline[0][0],a[1]-Us.outline[0][1])<.002&&(t=[...t,Us.outline[1]]);const d=t.length,l=[n(t[0],t[1]),...t.slice(1,-1),n(t[d-1],t[d-2])];return[...N1(l,s*(o-e/2)),...N1(l,s*(o+e/2)).reverse()]}),Li=co.furniture.filter(t=>t.id.startsWith("station-"));co.climbers.find(t=>t.id==="gateway-patio-climber");const nc=.14,Xa={length:1.8,width:.9},tf=co.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),Ri=M3.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=ys.find(a=>a.id===t.building).ring,e=o[t.edge],s=o[(t.edge+1)%o.length],r=c0(e,[s[0]-e[0],s[1]-e[1]]),n=Math.hypot(s[0]-e[0],s[1]-e[1]);return{p:e,q:s,frame:r,length:n,windows:t.parts.map(a=>({at:a.along,width:a.width??.95})),door:tf.find(a=>{const[d,l]=ve(r,...a.at);return Math.abs(l)<.1&&d>0&&d<n})}}),Ci=ys.find(t=>t.id==="6265201UF1366N_part1").ring,[,F1,Z1]=Ci,vr=c0(F1,[Z1[0]-F1[0],Z1[1]-F1[1]]),ef={frame:vr,width:ve(vr,...Z1)[0],depth:(ve(vr,...Ci[5])[1]+ve(vr,...Ci[6])[1])/2},yh=(t,o)=>Math.hypot(t[0]-F1[0],t[1]-F1[1])<.001&&Math.hypot(o[0]-Z1[0],o[1]-Z1[1])<.001,of=O0.edges.flatMap((t,o)=>t.kind==="house"?[nr(O0,o)]:[]),Mh=(t,o)=>yh(t,o)||of.some(e=>Xs(...t,...e.a,...e.b)<.05&&Xs(...o,...e.a,...e.b)<.05),wr=[...O0.outline,...us.outline,...Us.outline,...or].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),vl=(t,o)=>t>wr[0]-.5&&t<wr[2]+.5&&o>wr[1]-.5&&o<wr[3]+.5,c2=Math.min(...or.map(t=>t[0]))-.3,nf=(t,o)=>vl(t,o)&&(B0(t,o,O0.outline)||B0(t,o,us.outline)||B0(t,o,Us.outline)||B0(t,o,or)),kh=(t,o)=>{const[e,s]=ve(qr,t,o);return e>=0&&e<Bn.run&&Math.abs(s)<=Bn.width/2?e:void 0};function sf(t,o){if(!vl(t,o))return;const e=kh(t,o);if(e!==void 0)return yo*(Math.floor(e/Bn.tread)+1)/Bn.risers;if(!B0(t,o,O0.outline))return;const[s,r]=ve(To,t,o);if(s>=0&&s<rn.run&&Math.abs(r)<=rn.width/2)return rn.riser*(Math.floor(s/rn.stair.tread+1e-9)+1);for(const{frame:n,door:a}of Ri)if(a!=null&&a.step){const[d,l]=ve(n,t,o),[m]=ve(n,...a.at);if(l>-.36-nc&&Math.abs(d-m)<a.width/2+.1)return yo+a.step}return yo}const Rs=.2,af=O0.edges.flatMap((t,o)=>{if(t.open||o===O0.openings[0].edge||o===C1.edge)return[];const{a:e,b:s,n:r}=nr(O0,o),n=t.kind==="house"?0:r2/2;return[{a:[e[0]+r[0]*n,e[1]+r[1]*n],b:[s[0]+r[0]*n,s[1]+r[1]*n],r:(t.kind==="house"?.14+nc:r2/2)+Rs}]}),rf={a:pt(To,En.front+En.r,En.across),b:pt(To,En.back,En.across),r:En.r+Rs},cf=[...af,rf],ei=(t,o,e,s)=>B0(t,o,e)||e.some((r,n)=>Xs(t,o,...r,...e[(n+1)%e.length])<s);function lf(t,o){if(!vl(t,o))return;const e=B0(t,o,O0.outline)||kh(t,o)!==void 0;if(ei(t,o,Us.outline,Rs)||ei(t,o,us.outline,Rs)||cf.some(s=>Xs(t,o,...s.a,...s.b)<s.r))return!1;if(!e)return hf(t,o)?!0:void 0;if(Q5.some(s=>ei(t,o,s,Rs-.05)))return!1;for(const s of Li){const[r,n]=ve(c0(s.at,zh(s.turn??0)),t,o);if(s.kind==="dining-set"){if(Math.abs(r)<Xa.length/2+.1+Rs&&Math.abs(n)<Xa.width/2+.6+Rs)return!1}else if(Math.hypot(r,n)<.28+Rs)return!1}return!0}const zh=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],i2=nr(us,35),hf=(t,o)=>B0(t,o,or)&&Xs(t,o,...i2.a,...i2.b)>1.2,ds=.5,ia=6.19;function df(t,o){const e=[],s=([G,T],R)=>[G,R,T],r=(G,T,R)=>s(pt(t,G,T),R),n=(G,T,R)=>s(pt(o,G,T),R),a=es.steps.width/2,d=es.steps.risers[0],l=es.steps.end,m=Ba.planter.ring,u=m.reduce((G,T,R)=>T[1]>m[G][1]?R:G,0),v=m.slice(u+1).map(G=>s(G,0)),i=v[0],c=v[v.length-1],f=r(d,-a,0),g=r(l,-a,ds),p=r(ia,-a,ds),h=r(ia,a,ds),M=n(A0.end,A0.across[1],ds),w=n(A0.end,1.05,ds),S=[-139.4,ds,99.8],k=[-141.1,0,99.8],z=r(ia+1.6,-a,0),x=(G,T,R,D)=>e.push([G,T,R],[G,R,D]);x(f,g,S,c);for(let G=1;G<v.length;G++)e.push([v[G],S,v[G-1]]);e.push([i,S,w]),x(g,p,k,S),e.push([p,z,k],[k,w,S]);const b=s(os(po,-1),L0(po)),P=34.18,A=s(os(P,-1),L0(P)),E=s(os(P,-1.45),0);e.push([k,b,w],[k,E,b],[b,E,A]),x(i,w,M,n(.62,A0.across[1],0));const j=r(l,a,ds),I=r(ia,1.6,0);x(g,j,h,p),x(p,h,r(ia+1.6,a,0),z),x(j,h,I,r(d,a,0)),e.push([h,I,r(ia+1.6,a,0)]);const _=e.map(([G,T,R])=>{const D=T[0]-G[0],W=T[2]-G[2],C=R[0]-G[0],F=R[2]-G[2],V=D*F-W*C,$=T[1]-G[1],N=R[1]-G[1],K=(W*N-$*F)/V,tt=($*C-D*N)/V,ft=Math.hypot(K,1,tt),bt=[K/ft,1/ft,tt/ft];return{a:G,b:T,c:R,dx:D,dz:W,ex:C,ez:F,det:V,normal:bt}});return{height(G,T){if(!(G<-146||G>-135||T<87||T>102))for(const{a:R,b:D,c:W,dx:C,dz:F,ex:V,ez:$,det:N}of _){const K=((G-R[0])*$-(T-R[2])*V)/N,tt=((T-R[2])*C-(G-R[0])*F)/N;if(K>=-1e-8&&tt>=-1e-8&&K+tt<=1+1e-8)return(1-K-tt)*R[1]+K*D[1]+tt*W[1]}},draw(G){for(const{a:T,b:R,c:D,det:W,normal:C}of _){const F=V=>G.vertex(V,C,V[0],V[2]);G.tri(F(T),F(W<0?R:D),F(W<0?D:R))}}}}const ff=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],pf=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],wl=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],uf=J5;function l2(t){const[o,e,s,r]=sl(t);return(n,a,d=0)=>{if(n<o-d||n>s+d||a<e-d||a>r+d)return!1;if(B0(n,a,t))return!0;if(d>0){for(let l=0,m=t.length-1;l<t.length;m=l++)if(Xs(n,a,...t[m],...t[l])<d)return!0}return!1}}function Sh(t){const o=t.water,e=Js.area(o.map(([r,n])=>new R0(r,n)));if(!Number.isFinite(e)||!e||o.some(([r,n],a)=>{const[d,l]=o[(a+1)%o.length],[m,u]=o[(a+2)%o.length];return d===r&&l===n||m===r&&u===n}))throw Error("Invalid water outline: "+t.id);const s=e<0?[...o].reverse():o;return{...t,water:s,wet:l2(s),apron:l2(t.deck)}}const Ms=Sh({id:"north",centre:[-176.66,20.09],water:uf,deck:ff,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),_c=Sh({id:"middle",centre:[-128.57,91.95],water:pf,deck:wl,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),mf=Ms.wet,gf=_c.wet;function sc(t,o){return Ms.apron(t,o)||_c.apron(t,o)}function Ph(t){function o(s,r){t.beginPath();for(const[n,a]of s)t.lineTo(n,a);t.closePath(),t.fillStyle=r,t.fill()}function e(s,r){t.strokeStyle=r,t.lineWidth=s,t.stroke()}return{draw:o,edge:e}}function vf(t,{deck:o,water:e}){t.save();const{draw:s,edge:r}=Ph(t);s(o,"#00ff00"),r(.08,"rgba(0,255,115,0.29)"),s(e,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let n=0;n<8;n++)r(.72+n*.03,"#00000e");t.restore()}let oi;const Ah=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Ih(){if(oi)return oi;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:s,edge:r}=Ph(o);for(const[a,d,l,m]of[[0,-189,8,Ms],[1024,-141,80,_c]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-d*e,-l*e),o.lineJoin="round",!a){const u=$r.surfaces.find(v=>v.id==="north-pool-lawn");s(u.outline,"#004000");for(const v of $r.surfaces)if(v.finish==="crazy-paving"){v.outline&&s(v.outline,"#400000");for(const i of v.lines??[]){o.beginPath();for(const[c,f]of i)o.lineTo(c,f);r(v.width,"#400000")}}}vf(o,m),o.restore()}const n=new tr(t);return n.flipY=!1,n.generateMipmaps=!1,n.minFilter=U1,oi=n,n}const[ni,h2]=ho.gateway.points,_1=c0(ho.lane.from,[ho.lane.to[0]-ho.lane.from[0],ho.lane.to[1]-ho.lane.from[1]]),V1=c0(ni,[h2[0]-ni[0],h2[1]-ni[1]]),_h=-ve(V1,_1.ox,_1.oz)[1]/(V1.cx*_1.ax+V1.cz*_1.az),De=c0(pt(_1,_h,0),[V1.cx,V1.cz]),v0=c0(ko.foot,[ko.toward[0]-ko.foot[0],ko.toward[1]-ko.foot[1]]),y0=.6,Fo=ko.end,Zo=ko.risers,{foot:si,toward:d2}=es.steps,sr=c0(si,[d2[0]-si[0],d2[1]-si[1]]),vo=c0(ka.axis.origin,ka.axis.along),xa={id:"elena-south",name:"Calle Elena (south)",pts:Z2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},Mn=c0(A0.foot,[A0.toward[0]-A0.foot[0],A0.toward[1]-A0.foot[1]]),Eh=df(sr,Mn),xl=15.8,a1=[-154.45,99.4],ac=pt(Mn,xl,0),to=c0(a1,[ac[0]-a1[0],ac[1]-a1[1]]),cn=Math.hypot(ac[0]-a1[0],ac[1]-a1[1]),Gh={id:"eva-west",name:"Calle Eva",pts:[xa.pts[xa.pts.length-1],A0.foot,pt(Mn,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},Th={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],a1],hw:.85,front:2.3,walk:[0,99],kind:2},hn=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[ho.lane.from,ho.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},xa,Th,Gh],Me=c0(ro.frame.origin,ro.frame.along),vn=ro.frame.length,l0=ro.frame.halfWidth,Ye=ro.level.rise,xs=Ye+2.65,_n=.087,K1=.94,Sa=.94,i1=ro.doors.map(t=>{const o=Math.max(t.along,ro.level.rampLength+Sa+.26+t.width/2),e=t.width/2+.26+Sa/2;return{...t,along:o,bays:[o-e,o+e]}});function Ni(t,o,e=0){return Math.abs(o)<=l0+K1-e&&i1.some(s=>s.side*o>0&&s.bays.some(r=>Math.abs(r-t)<Sa/2-e))}const xr=M1.points.map(([t,o])=>ve(Me,t,o)),eo={a0:vn,a1:(xr[0][0]+xr[1][0])/2,hw:Math.abs(xr[0][1]-xr[1][1])/2},wf={a0:-1.6},zo={a0:eo.a1,a1:eo.a1+5,hw:1.7,path:.95},uo=c0([-170.75,68.45],[.3,.954]),In=1.15,ln=7.4,F0=1.45,Wn=y0+2.85,Fi=[-176.66,20.09],Vi=[-128.57,91.95],xf=-.16,x0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Xo=[{id:"walk-apron",f:Me,a0:wf.a0,a1:.02,c0:-l0,c1:l0,kind:1,y:0},{id:"walkway",f:Me,a0:0,a1:vn,c0:-l0,c1:l0,kind:2,y:Ye},{id:"walk-court",f:Me,a0:eo.a0,a1:eo.a1,c0:-eo.hw,c1:eo.hw,kind:2,y:Ye},{id:"miguel",f:uo,a0:0,a1:ln,c0:-F0,c1:F0,kind:2,y:y0},{id:"junction",f:c0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Me,a0:zo.a0,a1:zo.a1-.5,c0:-.95,c1:zo.path,kind:1,y:Ye},{id:"miguel-return",f:to,a0:-.25,a1:cn,c0:-1.27,c1:1.27,kind:2,y:y0}];function bf(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:s,risers:r}=ro.level;return o>e[0]?Math.min(1,t/s)*Ye:Ye*r.filter(n=>t>=n).length/r.length}function yf(t,o){return t<0?0:t>=A0.end?.5+(y0-.5)*Math.min(1,(t-A0.end)/(xl-A0.end)):o>=A0.across[0]&&o<=A0.across[1]?.5*A0.risers.filter(e=>t>=e).length/A0.risers.length:.5*t/A0.end}function bl(t,o){const e=sf(t,o);if(e!==void 0)return e;const s=K3(t,o);if(s!==void 0)return s;const r=q3(t,o);if(r!==void 0)return r;const n=o5(t,o);if(n!==void 0)return n;const a=Z5(t,o);if(a!==void 0)return a;const[d,l]=ve(Me,t,o);if(d>=0&&d<=vn&&Math.abs(l)<=l0)return bf(d,l);if(Ni(d,l))return Ye+_n;if(d>vn&&d<=eo.a1&&Math.abs(l)<=eo.hw||d>eo.a1&&d<=zo.a1+.3&&Math.abs(l)<=zo.hw+.3)return Ye;const[m,u]=ve(sr,t,o);if(m>=0&&m<=es.steps.end&&Math.abs(u)<=es.steps.width/2)return ds*es.steps.risers.filter(S=>m>=S).length/es.steps.count;const v=Eh.height(t,o);if(v!==void 0)return v;const[i,c]=ve(v0,t,o);if(i>0&&Math.abs(c)<2.2)return i>=Fo?y0:c>=ko.across[0]?y0*Zo.filter(S=>i>=S).length/Zo.length:y0*i/Fo;const[f,g]=ve(Mn,t,o);if(f>=0&&f<xl+1.1&&Math.abs(g)<1.1)return yf(f,g);const[p,h]=ve(to,t,o);if(p>-.5&&p<=cn&&Math.abs(h)<1.4)return y0;const[M,w]=ve(uo,t,o);return M>-1&&M<ln+1&&Math.abs(w)<2||ks(Th,t,o).d<2?y0:0}function ks(t,o,e){let s={d:1/0,s:0,side:0},r=0;for(let n=0;n+1<t.pts.length;n++){const a=t.pts[n],d=t.pts[n+1],l=d[0]-a[0],m=d[1]-a[1],u=Math.hypot(l,m);let v=((o-a[0])*l+(e-a[1])*m)/(u*u);v=Math.max(0,Math.min(1,v));const i=a[0]+l*v,c=a[1]+m*v,f=Math.hypot(o-i,e-c);f<s.d&&(s={d:f,s:r+v*u,side:Math.sign(l*(e-a[1])-m*(o-a[0]))}),r+=u}return s}function nn(t,o,e,s=0){const[r,n]=ve(t.f,o,e);return r>=t.a0-s&&r<=t.a1+s&&n>=t.c0-s&&n<=t.c1+s}function T0(t,o,e,s,r){return[pt(t,o,s),pt(t,e,s),pt(t,e,r),pt(t,o,r)]}function Mf(t,o){const e=[];for(let s=0;s+1<t.pts.length;s++){const r=t.pts[s],n=t.pts[s+1],a=n[0]-r[0],d=n[1]-r[1],l=Math.hypot(a,d),m=a/l,u=d/l,v=-u*o,i=m*o,c=.02;if(e.push([[r[0]-m*c+v,r[1]-u*c+i],[n[0]+m*c+v,n[1]+u*c+i],[n[0]+m*c-v,n[1]+u*c-i],[r[0]-m*c-v,r[1]-u*c-i]]),s>0){const f=[];for(let g=0;g<16;g++){const p=g/16*Math.PI*2;f.push([r[0]+Math.cos(p)*o,r[1]+Math.sin(p)*o])}e.push(f)}}return e}function Vo(t,o,e,s){const r=o.map(([n,a,d])=>[n,s??a-e,d]);if(r.some((n,a)=>!(n[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(r[3],r[2],r[1],r[0]);for(let n=0;n<4;n++){const a=(n+1)%4;t.quad(r[n],r[a],o[a],o[n])}}function l1(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let v=1;v<=e;v++){const i=o[v-1],c=o[v];for(let f=0;f<4;f++){const g=(f+1)%4;t.quad(i[f],i[g],c[g],c[f])}}const[s,r,n,a]=o[0];t.quad(a,n,r,s);const[d,l,m,u]=o[e];t.quad(d,l,m,u)}function Pa(t,o){l1(t,o.map(({left:e,right:s,base:r,top:n})=>{if(!(n>r)||e[0]===s[0]&&e[1]===s[1])throw Error("Wall needs positive height and width");return[[e[0],r,e[1]],[e[0],n,e[1]],[s[0],n,s[1]],[s[0],r,s[1]]]}))}function no(t,o,e,s,r,n=[]){if(!(s>e))throw Error("Wall needs positive thickness");const a=[r,...n].map((v,i)=>{const c=v[0],f=v.at(-1);f&&c[0]===f[0]&&c[1]===f[1]&&(v=v.slice(0,-1));const g=Bo(v);if(!g)throw Error("Empty wall contour");return g>0==(i===0)?v:[...v].reverse()}),d=([v,i],c)=>{const[f,g]=pt(o,v,c);return[f,i,g]},l=a.map(v=>v.map(([i,c])=>new R0(i,c))),m=Js.triangulateShape(l[0],l.slice(1)),u=a.flat();for(const v of[-1,1]){const i=t.vertexCount,c=[o.cx*v,0,o.cz*v];for(const f of u)t.vertex(d(f,v<0?e:s),c,...f);for(const[f,g,p]of m)v>0?t.tri(i+f,i+g,i+p):t.tri(i+f,i+p,i+g)}for(const v of a)v.forEach((i,c)=>{const f=v[(c+1)%v.length];t.quad(d(i,e),d(f,e),d(f,s),d(i,s))})}const kf=()=>Oe({key:"eva-mat",surface:`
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
}`}),zf=()=>Oe({key:"eva-cover",surface:`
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
}`});function jh(t,o,e){const s=Yt(2708),r=t(Oe({key:"eva-leaf",params:{side:jo},translucency:!0,surface:`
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
}`})),n=t(o.bark),a=new ct(0,1,0),d=b=>b.toArray();function l(b,P,A,E=A*.65){E=Math.max(E,.0035);const j=P.clone().sub(b).normalize(),I=j.clone().cross(Math.abs(j.y)>.96?new ct(1,0,0):a).normalize(),_=j.clone().cross(I),G=A>.036?8:3;let T=b.clone().addScaledVector(I,A),R=P.clone().addScaledVector(I,E);for(let D=1;D<=G;D++){const W=Math.PI*2*D/G,C=I.clone().multiplyScalar(Math.cos(W)).addScaledVector(_,Math.sin(W)),F=b.clone().addScaledVector(C,A),V=P.clone().addScaledVector(C,E);n.quad(d(T),d(F),d(V),d(R)),A>.024&&(n.quad(d(b),d(F),d(F),d(T)),n.quad(d(P),d(R),d(R),d(V))),T=F,R=V}}function m(b,P,A,E,j,I=0,_=s,G=1){if(A<.001)return;const T=Math.cos(P),R=Math.sin(P),D=b.clone().add(new ct(T*A,E,R*A*G)),W=b.clone().lerp(D,.49);W.y+=A*.21,r.seed=I+_();for(const C of[-1,1]){const F=W.clone().add(new ct(R*j*C,-j*.38,-T*j*C*G)),V=b.clone().lerp(D,.81).add(new ct(R*j*C*.66,A*.08,-T*j*C*G*.66));r.quadUV(d(b),d(F),d(V),d(D),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function u(b,P,A,E=0,j=1){const I=s()*6;for(let _=0;_<A;_++){const G=P*(.51+.6*s());m(b,I+_*2.4,G,G*(s()*1.9-.96),G*(E?.43:.24),E,s,j)}}function v(b,P,A,E,j=0,I=1){const _=n.idx.length,G=r.idx.length;for(let T=0;T<E*(.55+e*.45);T++){const R=T*2.4,D=A*Math.sqrt(s()),W=b.clone().add(new ct(Math.cos(R)*D,P*(.5+s()*.51),Math.sin(R)*D*I));l(b,W,.009,.003);for(let C=1;C<=3;C++)u(b.clone().lerp(W,C/3),.089+A*.13,6,0,I);j&&s()<.23&&u(W,.048,7,j,I)}b.x>c1-A-.12&&b.x<Ss[1]+A+.12&&b.z>1&&(n.idx.length=_,r.idx.length=G)}for(const[b,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=b;A<P;A+=.14)v(new ct(A,L0(A)+.05,1.31),.35+s()*.059,.137,9);for(let A=b+.51;A<P;A+=1.26+s()*.75)v(new ct(A,L0(A)+.05,2.1+s()*.49),.4+s()*.48,.31,18,1)}for(const[b,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=b;A<P;A+=.26){const E=b>32?b+(A-b)*.9:Math.max(b+.15,Math.min(A,P-.22));v(new ct(E,b>32?L0(E)+.17:L0(b)+.26,b>32?fr(E):-1.26),.46+s()*.36,.17,14,s()<.5?2:1,b>32?(fr(E)-X1)/.32:.72)}function i(b,P,A,E,j){const I=b.clone().add(new ct(Math.cos(P)*A,A*(.31+s()),Math.sin(P)*A));if(b.x<22?(E===3&&(I.y+=.76*A),I.z=Math.max(-1.24,Math.min(I.y<2.98?-.99:.72,I.z))):(I.x=Math.min(I.x,31.75),I.z=Math.max(-3.19,Math.min(-2.28,I.z))),j>.035){const _=b.clone().lerp(I,.43);_.y-=.09*A,_.x+=.11*A*Math.sin(P),l(b,_,j,j*.83),l(_,I,j*.83,j*.64)}else l(b,I,j,j*.64);if(E)for(let _=0;_<3;_++)i(I,P+_*2.1+s(),A*.66,E-1,j*.56);else{const _=b.x<22?.315:.263;for(let G=0;G<4;G++)u(b.clone().lerp(I,.25*(G+1)),_,9)}}const c=new ct(31.47,.82,-3.05),f=t(o.pot);for(let b=0;b<20;b++){const P=(A,E,j)=>[c.x+Math.cos(A*Math.PI/10)*E,j,c.z+Math.sin(A*Math.PI/10)*E];f.quad(P(b,.18,.82),P(b,.265,1.24),P(b+1,.265,1.24),P(b+1,.18,.82)),f.quad(P(b,.27,1.19),P(b,.27,1.26),P(b+1,.27,1.26),P(b+1,.27,1.19)),t(o.soil).quad(P(b,0,1.24),P(b+1,.27,1.24),P(b+1,.27,1.24),P(b,.27,1.24))}const g=new ct(31.31,2.14,-2.91);l(c,g,.042);for(let b=0;b<8;b++)i(g,b*2.4,.23+.03*b,1,.018);v(new ct(31.47,1.21,-3.05),.32,.21,14);const p=new ct(17.34,.87,-1.31),h=new ct(17.04,2.73,-1.03),M=new ct(17.37,1.63,-1.26),w=[[p,.135],[p.clone().lerp(M,.68),.111],[M,.11],[M.clone().lerp(h,.22),.099],[h,.078]];for(let b=0;b<12;b++){let P=function(A,E){const[j,I]=w[A],_=E*Math.PI/6;return d(j.clone().add(new ct(Math.cos(_)*I,0,Math.sin(_)*I)))};for(let A=1;A<w.length;A++)n.quad(P(A-1,b),P(A,b),P(A,b+1),P(A-1,b+1));n.quad(d(h),P(4,b+1),P(4,b+1),P(4,b))}for(const b of[-1,1]){const P=M.clone().lerp(h,b<0?.39:.68),A=P.clone().add(new ct(b*.24,.32,.055)),E=A.clone().add(new ct(b*.46,.43,.19));l(P,A,.069,.054),l(A,E,.057,.039),i(E,b<0?2.7:.31,.58,2,.039)}for(let b=0;b<12;b++)i(h,b*2.4,.32+s()*.2,2,.028);for(let b=0;b<6;b++)i(h,b*1.04,.73+s()*.36,3,.081);for(let b=0;b<5;b++){const P=new ct(8.97+s()*.77,.83,-2.98+s()*.5),A=P.clone().add(new ct(s()*.48-.24,1.1+s(),s()*.54-.27));l(P,A,.094,.063);for(let E=0;E<9;E++){const j=.5+b*.82+E*Math.PI+.24*s(),I=A.clone().add(new ct(Math.cos(j)*s()*.83,.32+s()*.76,Math.sin(j)*s()*.87));l(A,I,.03,.015);const _=.29+s()*.73,G=.53+s()*.91,T=.213+s()*.14;r.seed=.18+s()*.77;const R=Math.cos(j),D=Math.sin(j);for(const W of[-1,1]){let C=I,F=I.clone().add(new ct(D*.005*W,0,-R*.005*W));for(let V=1;V<=9;V++){const $=V/9,N=T*Math.pow(Math.sin(Math.PI*$),.56),K=.24*Math.sin($*Math.PI),tt=I.clone().add(new ct(R*_*$,G*$+K,D*_*$)),ft=tt.clone().add(new ct(D*N*W,-N*(.35+.27*Math.sin($*11+b)),-R*N*W)),bt=(V-1)/9;if(V===1||V===9||(E+3*b+V*2+W)%13!==0)r.quadUV(d(C),d(tt),d(ft),d(F),[.5,bt],[.5,$],[.5+.5*W,$],[.5+.5*W,bt]);else{const Wt=F.clone().lerp(ft,.8);r.quadUV(d(C),d(tt),d(Wt),d(F),[.5,bt],[.5,$],[.5+.5*W,$],[.5+.5*W,bt])}C=tt,F=ft}}}}const S=Yt(2706);function k(b){let P=b;const A=3+Math.floor(S()*5);for(let E=0;E<A;E++){const j=P.clone().add(new ct(S()*.13-.065,-.108,-.027));l(P,j,.008,.006);for(let I=0;I<6;I++){const _=.086+S()*.105;m(j,I*2.4+E,_,_*(S()-.72),_*.32,0,S)}P=j}}function z(b,P,A,E,j=1){const I=(G,T,R,D=0)=>u(G,T,R,D,j),_=b.clone().lerp(P,.68);b.x>33&&_.set(34.25,2.98,-1.68),_.x-=.16,l(b,_,.032),l(_,P,.024);for(let G=0;G<6;G++){const T=.28+.12*G,R=b.clone().lerp(_,T),D=G%2?1:-1,W=R.clone().add(new ct((.09+s()*.21)*D,.21+s()*.19,(b.z>0?-.06:.06)*j));for(let C=1;C<=3;C++){const F=R.clone().lerp(W,C/4),V=F.clone().add(new ct(D*(.06+.17*s()),s()*.29-.095,(b.z>0?-1:1)*.085*j));l(F,V,.005,.002),I(V,.165,6),E&&G>2&&s()<.42&&I(V,.065,6,E)}l(R,W,.009),I(W,.177,9),I(R,.126,6)}for(const G of[-1,1]){let T=P;for(let R=1;R<=12;R++){const D=P.clone().addScaledVector(A,R*G/12);D.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+b.x)-.095*s(),l(T,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&R%2===0&&k(D);for(let W=0;W<6;W++){const C=D.clone().add(new ct(s()*.38-.19,s()*.66-.36,(s()*.36-.18)*j));l(D,C,.004),I(C,.194,8),I(D.clone().lerp(C,.49),.154,5),E&&s()<.71&&I(C,.099,9,E)}T=D}}}for(const[b,P,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])z(new ct(b,L0(b),P),new ct(b,L0(b)+2.06,P-.04),new ct(b===16.63?1.34:b===22?1.02:1.81,0,0),A);z(new ct(27.6,.94,.94),new ct(27.6,2.78,.935),new ct(.78,0,0),1,.165),z(new ct(28.87,.86,-1.22),new ct(28.68,3.68,-1.19),new ct(1.49,0,0),1),z(new ct(33.73,L0(33.73)+.17,fr(33.73)),new ct(34.33,3.38,-.89),new ct(0,0,.96),1,.52),z(new ct(11.27,.77,-5.43),new ct(11.24,2.67,-4.58),new ct(0,0,1.68),1),z(new ct(24.05,.63,1.69),new ct(24.09,2.74,2.16),new ct(0,0,.94),1);for(let b=0;b<15;b++){const P=32.2+b*.108,A=new ct(P,L0(P)+.185,fr(P));for(let E=0;E<13;E++)m(A,E*2.4,.18+s()*.21,.08+s()*.36,.019,0,s,(A.z-X1)/.4)}for(let b=16.58;b<20.63;b+=.3){const P=new ct(b,L0(16.3)+.295,-1.13);for(let A=0;A<9;A++)m(P,A*2.4,.088+s()*.15,.15+s()*.21,.012)}for(const b of[18.52,20.86]){const P=new ct(b,.65,4.1);l(P,P.clone().addScaledVector(a,2.54),.048);for(let A=0;A<10;A++)v(P.clone().addScaledVector(a,.236*A),.36,A>7?.12:.23,13)}const x=new ct(17.86,3.17,3.82);l(new ct(18,.65,3.82),x,.103,.082);for(let b=0;b<14;b++){const P=b*2.4,A=Math.cos(P),E=Math.sin(P);let j=x;for(let I=1;I<=17;I++){const _=I/17,G=x.clone().add(new ct(A*_*1.43,2.37*_-(1.1+b*.128)*_*_,E*_*1.43));l(j,G,.013*(1-_*.8));for(const T of[-1,1])m(G,P+T*1.24,.38*Math.sin(Math.PI*_)+.04,-.215*_,.032);j=G}}for(const b of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])v(new ct(b,L0(16.3)+.28,-1.25),.57+s()*.32,.146,18);for(const b of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)v(new ct(b,L0(b)+.05,1.47+P*.125),.25+s()*.13,.092,7)}const Sf=`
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
`,[Pf,br]=n1,Af=`
  vec2 offsetMP=wp.xz-vec2(${de(qs.ox)},${de(qs.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${de(qs.ax)},${de(qs.az)})),
               dot(offsetMP,vec2(${de(qs.cx)},${de(qs.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${de(Ja.paving.along[0])} && mp.x<${de(n1[0].a)} &&
       mp.y>=${de(Ja.paving.across[0])} && mp.y<=${de(Ja.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${n1.map(({a:t,b:o,l:e,r:s,t:r,s:n})=>`
    if(mp.x>=${de(t)} && mp.x<${de(o)}) bounds=mix(vec2(${de(e)},${de(r)}),vec2(${de(s)},${de(n)}),(mp.x-${de(t)})/${de(o-t)});`).join("")}
    bool apron=mp.x>=${de(Jc.along[0])} && mp.x<${de(Jc.along[1])} && mp.y<${de(Jc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${de(qi.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${de(br.a)} && mp.x<${de(br.b)})
        right=mix(${de(Pf.s)},right,smoothstep(${de(br.a)},${de(br.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${de(qi.columns)}*pitch/(right-bounds.x),mp.x-${de(n1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`,f2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],ai=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],If=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:f2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:f2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:ai},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:ai},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:ai}],_f=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function Dh(t,o,e=If){const s=(r,[n,a])=>{const d=r.to[0]-r.from[0],l=r.to[1]-r.from[1],m=Math.hypot(d,l),u=((n-r.from[0])*d+(a-r.from[1])*l)/m;return u>-.05&&u<m+.05&&Math.abs((n-r.from[0])*l-(a-r.from[1])*d)/m<.12};return e.find(r=>s(r,t)&&s(r,o))}const Wr=["IMG_3168.jpg","IMG_3167.jpg"],ri={id:"north-pool-east-front-balcony",from:[-156.05,16.44],to:[-153.87,19.79],openings:[{u:1.1,width:.75,y:.06,top:2.15,kind:"shutters"},{u:2.9,width:.78,y:.06,top:2.15,kind:"shutters"},{u:.75,width:.7,y:2.78,top:4.95,kind:"shutters"},{u:2,width:.75,y:2.78,top:4.95,kind:"shutters"},{u:3.2,width:.72,y:2.78,top:4.95,kind:"shutters"}],balcony:{from:.05,to:3.95,floor:2.75,depth:.95},lamps:[],confidence:"estimated",evidence:Wr},Ef=[{id:"north-pool-east-front-bays",from:[-160.67,8.75],to:[-156.05,16.44],openings:[{u:2.1,width:1.55,y:.06,top:2.5,kind:"shutters"},{u:2.3,width:.95,y:4.46,top:5.5,kind:"shutters"},{u:6.65,width:1.78,y:.06,top:2.35,kind:"shutters",hood:!0},{u:6.05,width:.85,y:4,top:5.35,kind:"shutters"},{u:7.3,width:.85,y:4,top:5.35,kind:"shutters"}],porch:{from:.35,to:4.1,beam:3.2,top:4.35,depth:.7},strips:[[4.6,4.85,0,0,.07],[6.6,6.75,3.95,5.25,.09]],lamps:[[5.2,1.9],[8.2,1.85]],confidence:"estimated",evidence:Wr},{id:"north-pool-east-front-end",from:[-153.87,19.79],to:[-151.61,23.59],openings:[{u:1.85,width:.85,y:2.75,top:4.95,kind:"shutters",rail:!0},{u:1.8,width:1.45,y:.9,top:2.1,kind:"shutters",hood:!0}],lamps:[[.45,1.75]],confidence:"estimated",evidence:Wr},{id:"north-pool-east-side-wall",from:[-151.46,23.88],to:[-155.95,26.52],openings:[{u:1.85,width:.5,y:4.2,top:4.8,kind:"shutters"},{u:3.4,width:.95,y:.7,top:1.95,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:Wr},{id:"north-pool-west-front",from:[-194.47,24.95],to:[-189.97,32.55],openings:[{u:.95,width:1.4,y:.06,top:2.2,kind:"shutters"},{u:3.27,width:.85,y:1.1,top:2.1,kind:"shutters"},{u:6.1,width:.85,y:.06,top:2.15,kind:"shutters"},{u:.95,width:.9,y:3.15,top:5.1,kind:"shutters",rail:!0},{u:6.3,width:.85,y:3.15,top:5.1,kind:"shutters",rail:!0}],strips:[[0,.22,0,0,.06],[2.25,2.5,0,0,.06],[8.58,8.82,0,0,.06]],lamps:[[2,1.75],[4.35,1.75]],confidence:"estimated",evidence:["IMG_2206.jpg"]}],Gf=t=>t.some((o,e)=>{const s=qh(o,t[(e+1)%t.length]);return s&&s!=="open"&&s.front.id==="north-pool-west-front"}),p2=[[-156.05,16.44],[-156.79,16.88],[-154.74,20.31],[-153.87,19.79]],u2=(t,o)=>Math.hypot(t[0]-o[0],t[1]-o[1])<.05;function qh(t,o){const e=p2.findIndex(n=>u2(n,t)),s=p2.findIndex(n=>u2(n,o));if(e>=0&&s>=0&&Math.abs(e-s)===1){if(Math.min(e,s)!==1)return"open";const n=[ri.from,ri.to];return{front:ri,wall:e<s?n:[n[1],n[0]]}}const r=Dh(t,o,Ef);return r&&{front:r}}const h1=[-160.67,8.75],rc=[-151.61,23.59],Wh=Math.hypot(rc[0]-h1[0],rc[1]-h1[1]),cc=(rc[0]-h1[0])/Wh,ic=(rc[1]-h1[1])/Wh,bn=([t,o])=>[h1[0]+cc*t-ic*o,h1[1]+ic*t+cc*o],v1=Math.atan2(ic,cc),Tf=[[.4,-.1],[17.2,-.1],[17.2,2.4],[15.6,3],[9.8,2.95],[4.2,2.95],[.4,2.75]].map(bn),jf=[[.4,2.6],[17.2,2.2],[17.2,5.2],[.4,4.3]].map(bn),Df=[[-183.3,30.08],[-180.4,34.3],[-183.22,36.04],[-187,38.3],[-187,29.75],[-184,29.8]],qf=[{from:[-187,38.25],to:[-187,29.75],gate:co.gates.find(t=>t.id==="west-patio-gate-1")},{from:[-187,29.75],to:[-184,29.8],gate:void 0},{from:[-184,29.8],to:[-183.3,30.08],gate:void 0},{from:[-183.3,30.08],to:[-180.5,34.15],gate:co.gates.find(t=>t.id==="west-patio-gate-2")}],Wf=[{stone:!1,ring:jf},{stone:!1,ring:[[-190.8,25],[-186.6,25.2],[-184,28],[-181,29.3],[-177.6,29.3],[-177.6,33],[-180.35,34.2],[-183.3,30.1],[-184,29.85],[-187,29.8],[-187.1,32.3],[-189,32.3]]},{stone:!0,ring:Tf},{stone:!0,ring:[[-194.4,25.05],[-190,32.5],[-187,32.4],[-187,29.8],[-188.6,28.6],[-190.7,25.05]]},{stone:!0,ring:[[-182.72,30.75],[-181.2,30.2],[-179.7,29.9],[-179.7,31.2],[-181,31.35],[-182.1,31.75]]}],Lf=co.furniture.find(t=>t.id==="west-patio-parasol"),Rf=[{kind:"parasol",at:Lf.at,angle:0,color:"lilac"},{kind:"bistro",at:[-190.7,27.2],angle:.5,dark:!0},{kind:"parasol",at:[-191.9,26.3],angle:0,closed:!0,color:"white"},{kind:"table",at:bn([2.3,1.75]),angle:v1+.2,chairs:6,dark:!0},{kind:"lounger",at:bn([.95,2.1]),angle:v1+1.3,dark:!0},{kind:"lounger",at:bn([6.2,1.25]),angle:v1+1.4,dark:!0},{kind:"lounger",at:bn([7.1,1.2]),angle:v1+1.4,dark:!0},{kind:"table",at:bn([14.9,1.35]),angle:v1,chairs:4,dark:!0}],Cf=[...[[3.35,5.6],[7.75,9.95],[10.75,13.8]].map(([t,o])=>({from:bn([t,2.15]),to:bn([o,2.15]),height:1.5,depth:.85})),{from:[-190,25.75],to:[-187.65,29.2],height:1.15,depth:.7}],Nf=[{at:[[-182,33.8,.85,.75,2.3],[-182.8,34.5,.75,.7,2.6],[-181.35,33,.55,.5,1.5]]},{bloom:{colour:[.6,.03,.29],share:.6},at:[[-183.6,30,.9,.5,2.25],[-184.5,29.85,.6,.4,2]]},{bloom:{colour:[.36,.45,.84],share:.13},at:[[-182.85,30.15,.36,.34,1.05],[-181.4,32.35,.42,.42,1.35]]}],Ff=[{at:bn([5.2,2.85]),height:4.2,crown:1.7,pollard:!0},{at:bn([15.9,2.75]),height:4.2,crown:1.7,pollard:!0}],Vf=(t,o)=>t>-188&&t<-180&&o>29&&o<38,Bi=[-ic,cc],yr=(t,o,e,s,r,n,a)=>({path:[0,.35,.7,1].map((d,l)=>{const m=l%2?.16:-.08;return[t[0]+o[0]*.08-o[1]*m,e+(s-e)*d,t[1]+o[1]*.08+o[0]*m]}),out:o,spread:r,leaves:n,pink:a,stem:1.3}),m2=(t,o,e)=>({path:t.map(([s,r,n])=>{const[a,d]=bn([s,r]);return[a,n,d]}),out:Bi,spread:o,leaves:e,pink:0,stem:2}),Bf=[yr([-193.36,26.84],[.86,-.51],.1,3,.42,1100,0),yr([-191.9,29.3],[.86,-.51],.1,3.3,.42,1100,0),m2([[.95,.75,0],[.8,.8,.9],[.95,.8,1.9],[1.35,.8,2.7],[2.2,.8,3.05],[3.1,.8,2.85]],.34,1500),m2([[3.6,.75,0],[3.75,.8,1],[3.6,.8,1.9],[3.7,.8,2.7],[3.2,.8,3]],.3,900),yr(bn([8.6,0]),Bi,.1,2.9,.42,1100,.04),yr(bn([15.9,0]),Bi,.1,2.6,.42,900,0)];function ci(t){return t.slice(1).reduce((o,[e,s],r)=>{const[n,a]=t[r];return`(${o} + ${de(+(e-n).toFixed(4))} * westRamp(${de(a)},${de(s)},p.y))`},de(t[0][0]))}const B1=Q1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),Lh=$r.surfaces.find(t=>t.id==="north-pool-lawn-path"),$f=Lh.lines[0].slice(7,17),ii=B1.slice(1).map(([t,o],e)=>{const s=t-B1[e][0],r=o-B1[e][1],n=Math.hypot(s,r);return[-r/n,s/n]}),Uf=B1.map(([t,o],e)=>{const[s,r]=ii[Math.max(0,e-1)],[n,a]=ii[Math.min(e,ii.length-1)],d=Lh.width/(1+s*n+r*a);return[t+d*(s+n),o+d*(r+a)]}),Of=new fn(Me.ox,Me.oz,Me.ax,Me.az),Rh=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function g2(t=new ue(1,1,1),o="stucco"){return Oe({key:o,uniforms:{uTint:{value:t},uWalkF:{value:Of}},surface:Rh+`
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
`;function Hf(){const{risers:t,stepAcross:o}=ro.level;return Oe({key:"painted",surface:Rh+Ch+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${de(v0.ax)},${de(v0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${de(v0.ox)},${de(v0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${de(Zo[0])} : (course < 1.5 ? ${de(Zo[1])} : ${de(Zo[2])});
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

  vec2 axis = vec2(${de(Me.ax)},${de(Me.az)});
  vec2 rel = wp.xz - vec2(${de(Me.ox)},${de(Me.oz)});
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
  float pitch = ${de(t[1]-t[0])};
  float rise = ${de(Ye/t.length)};
  float indexStep = floor((along - ${de(t[0])}) / pitch + .5);
  float lip = along - (${de(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${de(t.length)}
      && across > ${de(o[0])} && across < ${de(o[1])}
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
    vec2 lo = vec2(${de(ro.pebbleMat.along[0])},${de(ro.pebbleMat.across[0])});
    vec2 hi = vec2(${de(ro.pebbleMat.along[1])},${de(ro.pebbleMat.across[1])});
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
      if (cell.x >= floor(${de(ro.frame.length)}/.06)) {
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
`;function Yf(t){const o=co.hatches.find(n=>n.id==="np-east-deck-hatch"),s=Ms.ladders.flatMap(([n,a])=>[n,a]).map(n=>`vec2(${n.map(de).join(",")})`).join(","),r=Ve.degToRad(o.turn);return Oe({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:Ih()}},surface:Nh+rh+zc+`
uniform vec4 uLaneA[${ao.segments}]; uniform vec4 uLaneB[${ao.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${ao.rectangles}]; uniform vec4 uRectB[${ao.rectangles}]; uniform vec4 uRectC[${ao.rectangles}];
uniform vec4 uMatA[${ao.mats}];
${Ah}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${de(Me.ox)},${de(Me.oz)})) < 0.01;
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
  // North pool, east side and south-west corner (areas/NP2/plan.ts).
  bool sideTurf = false;
  if (abs(wp.y) < .001 && p.y > 7. && p.y < 35. && (p.x < -177.5 || p.x > -163.5) && p.x < -149. && p.x > -195.) {
${Wf.map(({ring:n,stone:a})=>`    { bool inside = false;
${n.map(([d,l],m)=>{const[u,v]=n[(m+n.length-1)%n.length];return`      if ((${de(l)} > p.y) != (${de(v)} > p.y) && p.x < ${de(+((u-d)/(v-l||1e-6)).toFixed(5))}*(p.y-${de(l)})+${de(d)}) inside = !inside;`}).join(`
`)}
      if (inside && kind < 4.5 && kind != 3.) { kind = ${a?"5.":"4."}; ${a?"edgeD = .3;":"sideTurf = true;"} } }`).join(`
`)}
  }
  float westDistance = 10.;
  float westWear = 0.;
  // IMG_2206. Retain the recorded 1.30 m path width perpendicular
  // to the wall. Blend its grass edge back to the atlas at both ends.
  // Only the local finish is estimated, never the navigation surface.
  if (p.x < -179. && p.x > -191. && p.y >= 11.25 && p.y <= 24.6 && abs(wp.y)<.001) {
    float wallX = ${ci(B1)};
    float pathX = ${ci($f)};
    float vergeX = ${ci(Uf)};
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
    kind=eva.x<${de(j0.ramp.end)} && eva.y>=${de(j0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${de(j0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${de(an.miguelInset)};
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
    float pitch = upperEva ? ${de(j0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${de(an.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${de(an.aggregate)} : 0.115;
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
    if (sideTurf) gardenTurf = 1.;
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
      vec2 q = p-vec2(${o.at.map(de).join(",")});
      vec2 cs = vec2(${de(Math.cos(r))},${de(Math.sin(r))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(de).join(",")});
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
  ${Sf}
  ${Af}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function Xf(t="terracotta"){const o=U0.steps.map(({front:e,back:s,width:r,top:n})=>`vec4(${[e,s,r,n].map(de).join(",")})`);return Oe({key:t,surface:Nh+`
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
    vec2 d = wp.xz-vec2(${U0.origin.map(de).join(",")});
    vec2 along = vec2(${U0.along.map(de).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${de(U0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${de(U0.tile)}+.5);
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
}`})}function Zf(){return Oe({key:"rubber",surface:`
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
  if (local.x>=-.001 && local.x<${de(ro.level.rampLength)}+.001 &&
      local.y>=${de(ro.level.rampAcross[0])}-.001 && local.y<=${de(l0)}+.001) {
    vec2 ramp=vec2(local.x*1.029,local.y-${de(ro.level.rampAcross[0])});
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
}`})}function Kf(){return Oe({key:"roof",surface:`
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
}`})}function Mr(t=new ue(.28,.14,.07),o="timber"){return Oe({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${de(Ye+_n)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${de(Ye+_n)};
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
    float bottom = ${de(Ye+_n)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function $i(t,o){return Oe({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function Jf(){return Oe({key:"glass",physical:!0,surface:`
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
}`})}function Qf(){const t=Oe({key:"awning",surface:`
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
}`});return t.side=jo,t}function li(t="leaves",o=.55){const e=Oe({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=jo,e}function lc(t=new ue(.2,.15,.11),o="bark"){return Oe({key:o,uniforms:{uBark:{value:t}},surface:`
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
}`})}function tp(){return Oe({key:"pot",surface:`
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
}`})}function hc(t=null,o=new ue(.78,.78,.74),e="ceramic"){return Oe({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function ep(){return Oe({key:"coping",surface:`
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
}`})}function op(){return Oe({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function np(){return Oe({key:"foliagecore",surface:`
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
}`})}function sp(){return Oe({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function ap({id:t,centre:o,depths:e,steps:s}){function r(d,l,m){const[u,v,i]=Ms.ladders[d],c=(f,g)=>`vec2(${f.toFixed(5)},${g.toFixed(5)})`;return{centre:c(i[0]+l,i[1]+m),halfSpan:c((v[0]-u[0])/2,(v[1]-u[1])/2)}}const n=r(0,-.00127,-.05865),a=r(1,-.02705,-.05985);return Oe({key:"water",uniforms:{uNorthPool:{value:t==="north"?1:0},uBasin:{value:new fn(...o,...e)},uFlight:{value:s?new fn(...s.start,...s.forward):new fn},uBend:{value:new ct(...(s==null?void 0:s.bend)??[0,0],s!=null&&s.bend?2:s?1:0)}},physical:!0,surface:`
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
}`})}function rp(){return Oe({key:"pooltile",physical:!0,surface:`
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
}`})}function v2(t=6){return Oe({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function cp(){const t=Oe({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=jo,t}function Ta(t,o){return Oe({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function ip(){return Oe({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${de(Me.ox)},${de(Me.oz)});
  vec2 axis = vec2(${de(Me.ax)},${de(Me.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${de(i1.find(t=>t.side>0).bays[1])}
                          : ${de(i1.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${de(l0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${de(Ye+_n+.019)}) < .002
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
}`})}function lp(){return Oe({key:"soilmound",surface:`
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
}`})}function hp(t,o,e){const s=t.painted,r=t.ironBlack,n=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),l1(o(s),Array.from({length:25},(u,v)=>{const i=-5.22+v*.052,c=2.98-.4*(i+4.6)**2;return[[11.72,2.69,i],[11.72,c,i],[11.36,c,i],[11.36,2.69,i]]}));for(let u=0;u<12;u++){const v=-5.074+u*.079;e(n,11.51,11.55,v,v+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const u of[-5.66,-3.39]){e(s,11.65,11.78,u-.63,u+.63,4,5.92),e(n,11.63,11.66,u-.5,u+.5,4.1,5.72);for(let v=0;v<24;v++)e(n,11.592,11.633,u-.48,u+.48,4.11+v*.066,4.161+v*.066);e(s,11.55,11.79,u-.66,u+.66,5.73,5.85)}function a(u,v,i,c,f,g,p){const h=u-i/2,M=u+i/2,w=(z,x,b,P,A,E,j)=>e(z,x,b,v+(g>0?P:-A),v+(g>0?A:-P),c+E,c+j),S=p==="gate";S||w(t.glass,h,M,0,.035,0,f);for(const z of[h-.06,M])w(s,z,z+.06,-.012,S?.11:.122,-.04,f+.065);if(w(s,h-.09,M+.09,0,.11,f,f+.085),w(t.terracotta,h-.08,M+.08,0,.14,-.04,0),p==="grille"){for(let z=h;z<=M;z+=.106)w(r,z,z+.016,.118,.134,0,f);for(const z of[0,.19,f*.53,f-.18,f-.025])w(r,h,M,.104,.126,z,z+.024);for(const z of[h,M-.032])w(r,z,z+.032,.035,.14,0,f);w(n,u-.024,u+.024,.034,.06,0,f);return}const k=Math.ceil(i/.088);for(let z=0;z<k;z++){const x=h+z*i/k;w(z%5===1?t.timberBench:n,x,x+i/k-.003,.034,.063,.01,f)}for(const z of[h,u-.024,M-.048])w(n,z,z+.048,.06,.081,0,f);if(S){for(const z of[.01,f-.13])w(n,h,M,.064,.085,z,z+.112);w(t.brass,M-.14,M-.084,.064,.108,.89,1.04),w(t.steel,M-.22,M-.085,.106,.135,.96,.985)}else for(let z=.07;z<f-.06;z+=.06)w(n,h+.04,M-.04,.061,.09,z,z+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[u,v,i]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(u,v,i,1.58,1.55,1,"grille");for(const[u,v,i]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(u,v,i,4.19,1.56,1,"shutter");for(const[u,v]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(u,v,1.38,4.05,1.63,-1,"shutter");for(const[u,v,i]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.1,-2.27]])e(s,u,v,i-.22,i+.108,6.18,6.36),e(s,u,v,i-.16,i+.045,6.36,6.47);e(s,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const u of[11.87,12.91])e(n,u,u+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const u of[29.55,31.97]){const v=u<31;e(s,v?u-.03:32,v?29.68:32.18,-1.9,-1.635,.32,1.15),e(s,v?u:32,v?29.68:u+.17,-1.86,-1.67,1.15,3.2),e(s,u-.03,u+.2,-1.9,-1.64,1.57,1.606)}l1(o(s),Array.from({length:43},(u,v)=>{const i=Math.cos(Math.PI*(1-v/42)),c=30.845+1.155*i,f=3.12-.63*(1-Math.sqrt(1-i*i));return[[c,f,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(s,27.19,28,.832,.875,.42,.998);for(const u of[27.19,27.94])e(s,u,u+.06,.875,1.035,.42,.998);for(const[u,v]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(s,u,v,.947,1.08,.41,.91),e(s,u,v,.932,1.08,.91,.938);e(s,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const u of[31.86,32.056])for(const v of[-1.44,-1.226])e(r,u,u+.02,v,v+.02,2.58,2.89);const d=$i(new ue(.19,.082,.054),"eva-oxide");d.name="oxidised-iron";const l=zf();l.name="cast-lid";const m=o(l);for(let u=0;u<48;u++){let v=function(f,g){const p=29.99+Math.cos(f)*.192;return[p,L0(p)+g,-.63+Math.sin(f)*.192]};const i=u*Math.PI/24,c=(u+1)*Math.PI/24;for(const f of[1,-1]){const g=f>0?.004:-.01,p=[0,f,0],h=m.vertex([29.99,L0(29.99)+g,-.63],p,0,0),M=w=>m.vertex(v(w,g),p,.192*Math.cos(w),.192*Math.sin(w));m.tri(h,M(f>0?c:i),M(f>0?i:c))}m.quad(v(i,-.01),v(i,.004),v(c,.004),v(c,-.01))}for(const[u,v,i]of[[0,9.79,-1.06],[0,c1,1.06],[Ss[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=u;c<v;c+=.54){const f=Math.min(v,c+.54);e(s,c,f,i-.06,i+.06,.21,L0(c)+.114),e(s,c,f,i-.049,i+.049,L0(c)+.112,L0(c)+.124)}for(const u of[.45,26.08]){const v=L0(u);for(let i=0;i<57;i++)e(d,u-.055,u+.055,-1+i*.035,-.982+i*.035,v-.004,v+.007);for(const i of[u-.066,u+.055])e(d,i,i+.011,-1,1,v-.008,v+.008)}for(const[u,v,i]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=L0(u)+(u<4?.075:.007);e(d,u-i/2,u+i/2,v-i*.42,v+i*.42,c-.03,c),e(d,u-i*.46,u+i*.46,v-i*.38,v+i*.38,c,c+.004);for(let f=-5;f<=5;f++){const g=u+f*i*.075;e(d,g-.004,g+.004,v-i*.34,v+i*.34,c+.004,c+.006)}}for(const[u,v]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const i=L0(u),c=u===1.8?2.83:.61;if(e(t.ironGreen,u-.065,u+.065,v-.065,v+.065,i,i+c),e(t.lanternPane,u-.11,u+.11,v-.11,v+.11,i+c-.16,i+c+.042),e(r,u-.133,u+.133,v-.133,v+.133,i+c+.04,i+c+.086),c>1){for(let f=0;f<9;f++){const g=.18-.017*f;e(r,u-g,u+g,v-g,v+g,i+c+.086+f*.02,i+c+.106+f*.02)}e(t.steel,u-.16,u+.16,v-.02,v+.086,i+2.28,i+2.39)}}}const Fh=()=>Oe({key:"eva-pressed-clay",surface:j3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${de(j0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${de(j0.face.porch)};
  bool tread=face==${de(j0.face.tread)};
  float approach=smoothstep(${de(j0.blendStart)},${de(j0.end)},uv.x);
  float pitch=(porch||tread)?${de(j0.porch.pitch)}:${de(j0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${de(j0.porch.halfJoint)}:mix(${de(j0.clay.halfJoint)},${de(j0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${de(j0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),Vh=()=>Oe({key:"eva-lime",surface:`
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
}`}),yl=()=>Oe({key:"eva-earth",surface:`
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
}`});function dp(t,o=1,e=!0){const s=new So;s.name="W2",s.position.set(bo.ox,0,bo.oz),s.rotation.y=Math.atan2(-bo.az,bo.ax);const r=Fh(),n=Vh(),a=yl(),d=new Map;function l(x){return d.has(x)||d.set(x,new Ue),d.get(x)}function m(x,b,P,A,E,j,I){l(x).box(b,j,A,P,I,E)}function u(x,b,P,A,E,j=0,I=!1){const _=[b,...P1.filter(T=>T>b&&T<P),P];function G(T,R){return[T,L0(T)+j,R+(I?tn(T):0)]}for(let T=1;T<_.length;T++){const R=_[T-1],D=_[T];l(x).quadUV(G(R,A),G(R,E),G(D,E),G(D,A),[R,A],[R,E],[D,E],[D,A])}}let v=0;for(const x of j0.drains)u(r,v,x-j0.drainHalfWidth,-1,1),u(t.ironBlack,x-j0.drainHalfWidth,x+j0.drainHalfWidth,-1,1),v=x+j0.drainHalfWidth;u(r,v,po,-1,1,0,!0);const i=x=>{const[b,P]=ve(bo,...pt(Mn,j0.ramp.end,-x));return[b,.5,P]};l(r).quadUV([po,L0(po),tn(po)-1],[po,L0(po),tn(po)+1],i(1.05),i(-1.05),[po,-1],[po,1],[po+j0.gate-j0.ramp.end,1.05],[po+j0.gate-j0.ramp.end,-1.05]),u(t.lawn,0,9.9,-6,-1,.07);for(const[x,b,P]of[[0,c1,3.6],[Ss[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])u(a,x,b,1,P,.06);for(const[x,b,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){u(r,x,b,1,P);for(const A of[x-.11,b])m(n,A,A+.11,1.1,P,.25,L0(A)+.115)}u(r,20.78,23.61,-1.5,-1),u(r,11.45,16.3,-1.82,-1),u(r,9.9,11.45,-5.15,-1),m(n,9.79,9.9,-6,-1,.26,L0(9.9)+.12),u(a,9.9,11.45,-6,-5.15,.06),m(n,9.9,11.45,-5.25,-5.15,.26,.918),u(r,24.24,29.5,1,1.24),m(n,24.32,28.55,1.21,3.24,.3,.67);function c(x,b,P,A,E=2){m(n,x,b,P,A,0,L0((x+b)/2)+E)}c(2.9,3.12,3.6,10.1);for(const x of[6.5,10.84,15.19])c(x,x+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),m(t.timber,6.025,6.975,3.58,3.67,.73,2.69),m(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),m(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),m(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),m(n,11.92,12.94,-3.52,-1.8,2.91,6.45),m(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),m(n,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[x,b]of[[16.3,20.78],[23.61,29.54]]){m(t.painted,x,b,-1.5,-1,0,L0(x)+.29);const A=L0(x)+.29;m(a,x+.066,b-.066,-1.5+.01,-1.078,A,A+.022),m(n,x,b,-1.078,-.992,A,A+.067);for(const E of[x,b-.066])m(n,E,E+.066,-1.5,-1.078,A,A+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.1,-3.51,-2.27,5.77),m(n,29.68,32,-3.51,-1.8,3.13,6.31);function f(x,b,P,A,E,j,I=j0.face.tread){const _=l(t.terracotta),G=[[x,j,P],[x,j,A],[b,j,A],[b,j,P]],T=G.map(([D,,W])=>[D,E,W]);_.quad(T[3],T[2],T[1],T[0]);for(let D=0;D<4;D++){const W=(D+1)%4;_.quad(T[D],T[W],G[W],G[D])}const R=l(r);R.seed=I,R.quadUV([x,j,P],[x,j,A],[b,j,A],[b,j,P],[x,P],[x,A],[b,A],[b,P]),R.seed=j0.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,j0.face.porch),m(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),m(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const g=(x,b)=>[x,L0(x)+b,tn(x)-1],p=(x,b)=>[[30.82,b,-1.8],g(30.82,x),g(32,x),[32,b,-1.8]];Vo(l(t.painted),p(0,.805),0,.32);const h=kf();h.name="porch-mat",Vo(l(h),p(.015,.82),.015);for(const[x,b,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(j,I)=>[j,L0(j),I],E=j=>tn(j)-1;l(r).quadUV(A(x,P),A(x,E(x)),A(b,E(b)),A(b,P),[x,P-tn(x)],[x,-1],[b,-1],[b,P-tn(b)])}function M(x,b,P,A,E,j){const I=(_,G)=>[_,L0(_)+E,G];Vo(l(j),[I(x,A),I(x,tn(x)-1-P),I(b,tn(b)-1-P),I(b,A)],0,.25)}const w=34.18,S=(x,b)=>[x,L0(x)+.19,b];M(32.08,w-.08,0,-2.27,.17,n),Vo(l(a),[S(32.08,X1),S(32.08,tn(32.08)-1.081),S(w-.08,tn(w-.08)-1.081),S(w-.08,X1)],.02);for(const x of[32,w-.08])M(x,x+.08,0,-2.27,.24,n);const k=(x,b)=>[x,L0(x)+.24,tn(x)-1-b];Vo(l(n),[k(32.08,.081),k(32.08,0),k(w-.08,0),k(w-.08,.081)],.07),M(w,po,0,-1.96,.17,n),c(34.18,po,-2.32,-1.91,2.27);const z=po-32.94;l(n).obox(32.94+z/2,.85,.985,-.1724,z*1.024,1,0,2.78),u(r,29.5,po,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),m(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),l1(l(t.painted),Array.from({length:31},(x,b)=>{const P=24.82+b*.047,A=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,A,.98],[P,A,1.32],[P,2.66,1.32]]}));for(const x of[24.9,26.02])m(n,x,x+.11,.986,1.31,.32,2.69);for(const[x,b]of[[24.24,24.9],[26.13,28.42]])m(n,x,b,1.006,1.262,2.61,2.716);m(n,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),m(n,28.65,29.84,1.04,3.42,3.01,6.26),m(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),m(t.painted,28.65,29.84,.93,1.96,.45,.71),m(t.painted,28.65,29.84,1.22,1.96,.71,.87),m(n,28.42,28.65,1.04,3.43,.42,6.26),m(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),m(n,32.04,32.94,.46,3.42,2.7,6.26),m(t.terracotta,32.04,32.94,.43,.66,.4,.57),m(n,31.91,32.04,.46,1.02,.31,6.26),m(n,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),hp(t,l,m),e&&jh(l,t,o);for(const[x,b]of d){const P=new h0(b.build(),x);P.name=x===r?"W2-clay":x===n?"W2-lime":x===a?"W2-earth":"W2-"+(Object.keys(t).find(A=>t[A]===x)??(x.name||"leaves")),P.castShadow=P.receiveShadow=!0,s.add(P)}return s}function fp(t,o){const e=new So;e.name="W2-planting",e.position.set(bo.ox,0,bo.oz),e.rotation.y=Math.atan2(-bo.az,bo.ax);const s=new Map;jh(a=>(s.has(a)||s.set(a,new Ue),s.get(a)),t,o);const r=new Set(Object.values(t)),n=Array.from(s,([a,d])=>{const l=new h0(d.build(),a);return l.name="W2-"+(Object.keys(t).find(m=>t[m]===a)??"leaves"),l.castShadow=l.receiveShadow=!0,e.add(l),l});return s.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of n)a.geometry.dispose(),r.has(a.material)||a.material.dispose()},e}function hi(t,o,e,s,r,n=r*.86){const[a,d]=pt(o,e,s);return{id:t,x:a,z:d,angle:Math.atan2(o.az,o.ax),along:r,across:n}}const{along:kr,across:zr}=ro.pebbleMat,Bh={id:"B0",lanes:hn,rectangles:Xo,mats:[hi("walkway",Me,(kr[0]+kr[1])/2,(zr[0]+zr[1])/2,(kr[1]-kr[0])/2,(zr[1]-zr[0])/2),hi("inner",to,4.85,0,.76),hi("miguel",uo,4.9,0,.8)]};function di(t){return{value:new fn(t.ox,t.oz,t.ax,t.az)}}function pp(t){const o=G5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:di(Mn),uSouth:di(vo),uGateway:di(De),uDeck:{value:new fn(x0.x0,x0.x1,x0.z0,x0.z1)}}}function fa(t,o){const e=t.map(r=>r[0]),s=t.map(r=>r[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...s)-o,z1:Math.max(...s)+o}}function $h(t){return fa(t.flatMap(({x0:o,x1:e,z0:s,z1:r})=>[[o,s],[e,r]]),0)}const Es={cervantes:dl(0),west:P0(2,0),eva:os(0),east:os(po),south:ws(0,0),alberto:P0(Ha,0)},ma=[{id:"B0",bounds:A1,joins:["cervantes","east","south","alberto"],surface:Bh},{id:"E1",bounds:fa([Es.alberto,P0(o1,0)],6),joins:["alberto"]},{id:"W1",bounds:fa([Es.west,Es.cervantes,P0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:fa([ua(-2,-2),ua(-2,10.5),ua(53,-2),ua(53,10.5),Es.west,Es.eva],3),joins:["west","eva"]},{id:"W2",bounds:fa([Es.eva,Es.east],4),joins:["eva","east"]},{id:"MP2",bounds:fa(n1.flatMap(({a:t,b:o,l:e,r:s,t:r,s:n})=>[ws(t,e),ws(t,r),ws(o,s),ws(o,n)]),4),joins:["south"]}],E1=$h(ma.map(t=>t.bounds)),up={x0:-245,x1:-75,z0:-35,z1:135},Uh=$h([up,i5,fa([[E1.x0,E1.z0],[E1.x1,E1.z1]],12)]),mp=ma.flatMap(t=>t.surface?[t.surface]:[]);function gp(t,o,e){const s=[{id:"W1",build:()=>X5(o,e)},{id:"W2",build:()=>fp(o,e)}],r=new Set(ma.map(a=>a.id));if(r.size!==ma.length)throw Error("Duplicate section ID");for(const[a,[d,l]]of Object.entries(Es)){const m=ma.filter(u=>u.joins.includes(a));if(m.length!==2||m.some(({bounds:u})=>d<u.x0||d>u.x1||l<u.z0||l>u.z1))throw Error("Unpaired or uncovered join "+a)}const n=s.map(({id:a,build:d})=>{if(!r.delete(a))throw Error("Unknown or duplicate garden "+a);const l=ma.find(i=>i.id===a).bounds;let m;function u(){m==null||m.userData.dispose(),m=void 0}function v(i,c,f){const g=Math.hypot(Math.max(0,l.x0-i,i-l.x1),Math.max(0,l.z0-c,c-l.z1));if(!m&&g<=26)m=d(),t.add(m),m.updateWorldMatrix(!0,!0);else if(m&&g>(f?26:32))u();else return!1;return!0}return{update:v,release:u}});return{update(a,d,l=!1){let m=!1;for(const u of n)u.update(a,d,l)&&(m=!0);return m},dispose(){for(const a of n)a.release()}}}function vp(){const t=Ll.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;Ll.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function wp(t,o,e,s){const r=s??E1,n=s??Uh,a=new ct((r.x0+r.x1)/2,2,(r.z0+r.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const d=a.clone().addScaledVector(o,200);t.position.copy(d),t.updateMatrixWorld();const l=t.shadow.camera;l.position.copy(d),l.lookAt(a),l.updateMatrixWorld(!0);const m=l.matrixWorldInverse.copy(l.matrixWorld).invert(),u=s?[s]:ma.map(P=>P.bounds);let v=1/0,i=-1/0,c=1/0,f=-1/0;const g=new ct;for(const P of u)for(const A of[P.x0-3,P.x1+3])for(const E of[P.z0-3,P.z1+3])for(const j of[s?-4:-.5,8])g.set(A,j,E).applyMatrix4(m),v=Math.min(v,g.x),i=Math.max(i,g.x),c=Math.min(c,g.y),f=Math.max(f,g.y);let p=1/0,h=-1/0;for(const P of[n.x0,n.x1])for(const A of[n.z0,n.z1])for(const E of[s?-4:-1,14])g.set(P,E,A).applyMatrix4(m),p=Math.min(p,-g.z),h=Math.max(h,-g.z);l.left=v,l.right=i,l.bottom=c,l.top=f,l.near=Math.max(.5,p-5),l.far=h+5,l.updateProjectionMatrix();const M=i-v,w=f-c,S=e/Math.max(M,w),k=Math.min(e,Math.max(256,Math.ceil(M*S/64)*64)),z=Math.min(e,Math.max(256,Math.ceil(w*S/64)*64));t.shadow.mapSize.set(k,z),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const x=l.far-l.near,b=Math.max(M,w)/e;return t.shadow.bias=-.05/x,t.shadow.normalBias=b*2.6,t.shadow.radius=1,u0.uPcss.value.set(x,b,2*Math.tan(.265*Math.PI/180),14),{range:x,texelM:b}}const w2="villacana-pilot-settings-v2";class x2{constructor(o={}){Se(this,"value");Se(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(w2)??"{}")}catch{}this.value={...e2,...e,...o},this.value.quality in Cs||(this.value.quality=e2.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(w2,JSON.stringify(this.value))}catch{}for(const s of this.listeners)s(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function xp(){const{scene:t}=await new $d().loadAsync(ah("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Fs.x,Fs.soil-.012,Fs.z),t.rotation.y=Fs.turn*Math.PI/180,t.traverse(o=>{var r;if(!(o instanceof h0))return;const e=o.material,s=e.name==="banana-leaf";o.material=Oe({key:e.name,params:{side:jo,map:e.map,alphaTest:e.alphaTest},translucency:s,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(r=e.normalMap)==null||r.dispose(),o.material.addEventListener("dispose",()=>{var n;return(n=e.emissiveMap)==null?void 0:n.dispose()}),e.dispose()}),t}const Ec=Q1.terraces.find(t=>t.id==="north-pool-north-patios"),ar=Q1.terraces.find(t=>t.id==="north-pool-west-terrace"),Po=ar.rise,b2=ar.outline,Sr=ar.planting,Ks=Ec.rise,bp=Ec.planting;function Oh({outline:t,openings:o,rise:e,edges:s}){return s.map(({kind:r},n)=>{const a=t[n],d=t[(n+1)%t.length],l=Math.hypot(d[0]-a[0],d[1]-a[1]),m=(d[0]-a[0])/l,u=(d[1]-a[1])/l,v=(f,g=0)=>[a[0]+m*f+u*g,a[1]+u*f-m*g],i=o.find(f=>f.edge===n),c=i?[[0,i.at],[i.at+i.width,l]]:[[0,l]];return{kind:r,point:v,dx:m,dz:u,len:l,solid:c,cut:i,rise:e}})}const Hh=Oh(Ec),Xn=Oh(ar);function yp(t,o){const e=[],{thickness:s,coping:r}=ar.face;for(const{point:n,kind:a,dx:d,dz:l,len:m,cut:u,rise:v}of Xn){const i=(E,j,I,_,G,T,R)=>{const[D,W]=n((j+I)/2,(_+G)/2);E.obox(D,W,d,l,I-j,G-_,T,R)};if(!u){if(e.push(n(0)),a==="house")continue;i(t.stucco,-.04,m+.04,0,s,-.06,v-.005),a==="face"&&i(t.painted,-.04,m+.04,-r.overhang,s,v-.005,v+r.height);continue}const{stair:c,width:f}=u,g=v/c.risers,p=(c.risers-1)*c.tread;e.push(n(0),n(0,p),n(f,p),n(f));for(const E of[-s,f])i(t.stucco,E,E+s,0,p,-.06,v-.005),i(t.painted,E,E+s,0,p,v-.005,v+r.height);const h=(E,j,I)=>{const[_,G]=n(E,j);return[_,I,G]};for(let E=0;E<c.risers;E++){const j=E*c.tread,I=E*g,_=E===c.risers-1;i(t.terra,0,f,j,_?j+.04:p,I,I+g-(_?.004:0));const G=Math.round(f/(g*.8));o.quadUV(h(0,j-.002,I),h(f,j-.002,I),h(f,j-.002,I+g),h(0,j-.002,I+g),[0,0],[G,0],[G,1],[0,1])}const M=f-.08,w=.12,S=p+.35,k=E=>g+.9+(v-g)*(E-w)/(S-w);for(const E of[w,p/2,S]){const j=g*Math.min(c.risers,1+Math.floor(E/c.tread));i(t.ironB,M-.02,M+.02,E-.02,E+.02,j-.004,k(E)),i(t.ironB,M-.049,M+.049,E-.05,E+.05,j-.003,j+.012),i(t.ironB,M-.031,M+.031,E-.031,E+.031,j+.011,j+.037),i(t.ironB,M-.025,M+.025,E-.025,E+.025,k(E)-.067,k(E)-.036)}const z=t.ironB,x=.0225,b=E=>[h(M-x,E,k(E)-x),h(M+x,E,k(E)-x),h(M+x,E,k(E)+x),h(M-x,E,k(E)+x)],P=b(w-x),A=b(S+x);z.quad(...P),z.quad(A[3],A[2],A[1],A[0]);for(let E=0;E<4;E++){const j=(E+1)%4;z.quad(P[E],A[E],A[j],P[j])}}o.horizontal(e,Po),zp(t,Po,o)}function Mp(t){const o=new Ue,e=[],{thickness:s,coping:r}=Ec.face,n=Ks;for(const{kind:a,point:d,dx:l,dz:m,solid:u,cut:v}of Hh){const i=(w,S,k,z,x,b,P)=>{const[A,E]=d((S+k)/2,(z+x)/2);w.obox(A,E,l,m,k-S,x-z,b,P)};if(e.push(d(0)),a==="house")continue;for(const[w,S]of u){const k=w===0?w-.02:w,z=v&&w===0?S:S+.02;i(t.stucco,k,z,0,s,-.06,n-.005),a==="face"&&i(t.painted,k,z,-r.overhang,s,n-.005,n+r.height)}if(!v)continue;const{at:c,width:f,stair:g}=v,p=c+f,h=g.tread,M=n/g.risers;e.push(d(c),d(c,h),d(p,h),d(p)),i(t.stucco,c,p,0,h,-.06,M-.004),i(t.stucco,c,p,h,h+.04,M-.006,n-.004),o.horizontal([d(c),d(c,h),d(p,h),d(p)],M);for(const w of[0,h]){const S=w===0?M:n;i(t.painted,c,p,w-.004,w+.052,S-.018,S+.006)}for(const w of[c-s,p])i(t.stucco,w,w+s,s-.002,h,-.06,n-.005),i(t.painted,w,w+s,s,h,n-.005,n+r.height)}return o.horizontal(e,n),yp(t,o),o}const Yh=[0,.2,.7,.7],Xh=[.86,.2,1,.9],Zh=[0,0,.7,.7];function fi(t,o,e){const{at:s,turn:r=0}=co.furniture.find(c=>c.id===t),n=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=r*Math.PI/180,d=Math.cos(a),l=Math.sin(a),[m,u,v,i]=o;return`{
    vec2 q=mat2(${d},${l},${-l},${d})*(wp.xz-vec2(${s.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${m},${u}),vec2(${v/2-.048},${i/2-.048}),.0205,.755);
      ${e.map(([c,f])=>`contact*=footprint(q-vec2(${c},${f}),vec2(${n}),.015,.455);`).join(`
`)}
    }
  }`}function pi(t,o){const{at:e,turn:s=0}=co.furniture.find(d=>d.id===t),r=s*Math.PI/180,n=Math.cos(r),a=Math.sin(r);return`{
    vec2 q=mat2(${n},${a},${-a},${n})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function kp(){return Oe({key:"north-patio-stone",surface:zc+`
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
  if(wn.y>.99 && abs(wp.y-${Ks.toFixed(3)})<.001) {
    float root=length(wp.xz-vec2(-175.35,7.));
    float contact=.38+.62*smoothstep(.19,.38,root);
    ${pi("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${pi("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${pi("np-patio-dining-a",`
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
    ${fi("nw-terrace-table",Yh,[[0,-.42]])}
    ${fi("nw-terrace-dining",Xh,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${fi("nw-terrace-bistro",Zh,[[-.62,0],[.62,0]])}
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
}`})}function zp(t,o,e){const s=t.painted;function r(f){const{at:g,turn:p=0}=co.furniture.find(x=>x.id===f),h=p*Math.PI/180,M=Math.cos(h),w=Math.sin(h);function S(x,b,P,A,E,j){const I=g[0]+M*x+w*b,_=g[1]-w*x+M*b;if(s.obox(I,_,M,-w,P,A,o+E,o+j),E>0){const G=(T,R)=>[I+(T*M*P+R*w*A)/2,o+E,_+(R*M*A-T*w*P)/2];s.quad(G(-1,-1),G(1,-1),G(1,1),G(-1,1))}}function k(x,b,P,A){for(const I of[-1,1]){for(const _ of[-1,1])S(x+I*(P/2-.048),b+_*(A/2-.048),.041,.041,0,.728);S(x,b+I*(A/2-.048),P-.112,.032,.667,.725),S(x+I*(P/2-.048),b,.032,A-.112,.667,.725)}const E=8,j=(P-.06)/E;for(const I of[-1,1])S(x+I*(P/2-.015),b,.03,A,.725,.755),S(x,b+I*(A/2-.015),P-.06,.03,.725,.755);for(let I=0;I<E;I++)S(x+(I-3.5)*j,b,j-.004,A-.06,.726,.754)}function z(x,b,P,A=!1){const E=(j,I,_,G,T,R)=>A?S(x+I*P,b+j,G,_,T,R):S(x+j,b+I*P,_,G,T,R);for(const j of[-1,1])E(j*.205,-.2,.03,.03,0,.42),E(j*.205,.2,.03,.03,0,.865);E(0,0,.46,.46,.42,.455);for(let j=0;j<5;j++){const I=.485+j*.08;E(0,.2,.397,.022,I,I+.057)}}return{table:k,chair:z}}const n=r("nw-terrace-table");n.table(...Yh),n.chair(0,-.42,-1);const[a,d]=co.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;s.obox(a,d,1,0,.43,.43,o,o+.075),s.obox(a,d,1,0,.042,.042,o+.075,o+2.54),s.obox(a,d,1,0,.076,.076,o+2.51,o+2.56);const l=(f,g,p)=>{const h=f*Math.PI/8;return[a+p*Math.cos(h),o+g,d+p*Math.sin(h)]},m=f=>l(f,f%2?1.17:1.08,f%2?.117:.169),u=f=>l(f,2.2,f%2?.054:.08),v=f=>l(f,2.52,.032);for(let f=0;f<16;f++)e.quad(m(f),m(f+1),l(f+1,1.26,.02),l(f,1.26,.02)),e.quad(m(f),u(f),u(f+1),m(f+1)),e.quad(u(f),v(f),v(f+1),u(f+1));const i=r("nw-terrace-dining");i.table(...Xh);for(const f of[-1,1])for(const g of[-.25,.25])i.chair(.86+g,.2+f*.75,f);const c=r("nw-terrace-bistro");c.table(...Zh);for(const f of[-1,1])c.chair(.62*f,0,f,!0)}const{grilleStation:Kh,lantern:Sp,shoulderStations:Za}=Ud,Jh=-.36,Qh=[{centre:Za[0],shift:Jh},{centre:Za[1],shift:0},{centre:Kh,shift:0}],dc=[1.3,2.2,4.7,5.6,6.5,7.4];function td(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,s=t*(ho.gateway.opening[1]-.022),r=Math.cos(o),n=-t*Math.sin(o);return{a:e-.75*r,c:s-.75*n,da:r,dc:n}}function Pp(t,o){if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(s,r,n,a)=>{const d=Math.max(s-t,0,t-r),l=Math.max(n-o,0,o-a);return d*d+l*l<.2*.2};if(t<-.1){const{a:s,c:r,da:n,dc:a}=td(o<0?-1:1),d=Math.max(0,Math.min(.75,(t-s)*n+(o-r)*a));return Math.hypot(t-s-d*n,o-r-d*a)<.216}if(o<0)return!1;for(const s of dc)if(e(s-.4,s+.4,.79,1.36))return!0;return!1}const ba=c0(ho.lane.to,[ho.lane.to[0]-ho.lane.from[0],ho.lane.to[1]-ho.lane.from[1]]),ed=.0101,Fn=.742,Ap=(t,o)=>pt(ba,-t+ed*o,o);function Ip(t,o){if(Math.abs(t-ba.ox)>2.1||Math.abs(o-ba.oz)>2.1)return!1;const[e,s]=ve(ba,t,o),r=-e+ed*s;return Math.abs(s)>=1.43||Math.abs(r)>=1.43?!1:r<-.705||r>.705&&Math.abs(s)>.705}function _p(t){const o=(e,s,r,n)=>{const a=n.map(([d,l])=>Ap(d,s*l));s<0&&a.reverse(),e.horizontal(a,r);for(let d=0;d<a.length;d++){const[l,m]=a[d],[u,v]=a[(d+1)%a.length];e.quad([l,-.012,m],[u,-.012,v],[u,r,v],[l,r,m])}};for(const e of[1,-1]){const s=e>0,r=s?5.91:1.67,n=s?7.34:1.81,a=Fn,d=.886,l=d-.006;o(t.painted,e,s?.5:.208,[[a,a],[r,a],[r,d],[d,d],[d,n],[a,n]]),s?o(t.coir,e,.385,[[l,l],[r,l],[r,2.09],[1.93,2.09],[1.93,n],[l,n]]):o(t.coir,e,.138,[[l,l],[r,l],[r,n],[l,n]])}}function Ep(t){const[,o,e]=hn.find(d=>d.id==="cervantes").pts,s=c0(o,[e[0]-o[0],e[1]-o[1]]),r=(d,l,m,u,v,i,c)=>{const[f,g,p,h]=T0(s,l,m,-v,-u),M=([w,S],k)=>[w,k,S];d.quad(M(h,i),M(p,i),M(p,c),M(h,c)),d.quad(M(g,i),M(f,i),M(f,c),M(g,c)),d.horizontal([f,g,p,h],c)};r(t.stucco,.9,6,1.9,2.16,-.02,1.85),r(t.painted,.91,5.99,1.87,2.19,1.85,1.91),kn(t.painted,s,1.85,.91,5.99,-1.9,-1.87),kn(t.painted,s,1.85,.91,5.99,-2.19,-2.16),r(t.painted,.9,6,1.93,2.13,1.91,1.97),r(t.painted,1.8,5.1,.75,.87,0,.2);const[n,a]=pt(s,3.45,-1.385);t.coir.obox(n,a,s.ax,s.az,4.55,1.045,-.01,.138)}function Gp(t){const o=new Ue,e=(n,a,d,l,m,u)=>{const[v,i]=pt(ba,-(n+a)/2,(d+l)/2);o.obox(v,i,ba.ax,ba.az,a-n,l-d,m,u)};o.seed=-1,e(.768,1.205,-Fn,Fn,-.006,.0015),o.seed=0,e(.9,1.06,-Fn,Fn,.0015,.003),o.seed=1,e(.9,.914,-Fn,Fn,.003,.006),e(1.046,1.06,-Fn,Fn,.003,.006);for(let n=0;n<=49;n++){const a=(n-24.5)*.03;e(.914,1.046,Math.max(-Fn,a-.008),Math.min(Fn,a+.008),.003,.006)}const s=Oe({key:"elena-corner-drain",surface:`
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
}`}),r=new h0(o.build(),s);r.name="elena-corner-drain",r.receiveShadow=!0,t.add(r)}function kn(t,o,e,s,r,n,a){t.horizontal(T0(o,s,r,n,a),e,!1)}function od(t){const o=(s,r,n,a,d,l,m)=>{const[u,v]=pt(t,(r+n)/2,(a+d)/2);s.obox(u,v,t.ax,t.az,n-r,d-a,l,m)};return{box:o,cap:(s,r,n,[a,d,l,m],[u,v,i,c])=>{o(s,a,d,l,m,r,n),a<u&&kn(s,t,r,a,u,l,m),v<d&&kn(s,t,r,v,d,l,m),l<i&&kn(s,t,r,u,v,l,i),c<m&&kn(s,t,r,u,v,c,m)}}}function Tp(t){const{from:o,to:e}=ho.lane,s=c0(o,[e[0]-o[0],e[1]-o[1]]),{box:r,cap:n}=od(s);r(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),n(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:d,width:l}=ho.gardenWindow,m=-1.5-l/2,u=-1.5+l/2,v=a+d;r(t.timberDark,19.675,19.715,m,u,a,v);for(let x=0;x<24;x++){const b=a+x*d/24;r(t.timberDark,19.713,19.73,m+.025,u-.025,b,b+d/24-.007),x>0&&kn(t.timberDark,s,b,19.715,19.73,m+.025,u-.025)}r(t.painted,19.66,19.84,m-.045,u+.045,a-.075,a-.021),kn(t.painted,s,a-.075,19.68,19.84,m-.045,u+.045),n(t.terra,a-.021,a+.005,[19.66,19.855,m-.053,u+.053],[19.66,19.84,m-.045,u+.045]);for(let x=0;x<=6;x++){const b=m+.02+x*(l-.04)/6;r(t.ironG,19.782,19.802,b-.009,b+.009,a,v)}for(const x of[a+.05,v-.055]){r(t.ironG,19.798,19.822,m,u,x,x+.023);for(const b of[m+.02,u-.02])r(t.ironG,19.672,19.8,b-.012,b+.012,x,x+.023)}const i=pt(s,18.55,1.16),c=pt(s,19.55,.819),f=c[0]-i[0],g=c[1]-i[1],p=Math.hypot(f,g);t.painted.obox((i[0]+c[0])/2,(i[1]+c[1])/2,f/p,g/p,p,.119,0,.202),r(t.painted,19.985,20.099,.826,1.11,0,.201);for(const x of[-1,1]){const b=x*(l0+.125),P=(A,E,j,I,_)=>{const[G,T]=pt(Me,(A+E)/2,b);t.painted.obox(G,T,Me.ax,Me.az,E-A,2*j,I,_),kn(t.painted,Me,I,A,E,b-j,b+j)};P(-.325,-.29,.153,.776,1.633),P(-.339,.014,.182,1.633,1.67),P(-.357,.043,.201,1.67,1.75),P(-.367,.049,.206,1.75,1.768)}const{station:h,offset:M}=Sp,w=(x,b,P,A,E,j)=>{r(t.ironB,x,b,P,A,E,j),kn(t.ironB,s,E,x,b,P,A)};w(h-.044,h+.044,1.333,1.373,1.816,2.112);for(const x of[1.86,2.046])w(h-.018,20.076,1.35,1.389,x,x+.032);w(h-.016,h+.016,M-.016,1.35,1.971,2.001),w(h-.021,h+.021,M-.021,M+.021,1.95,2.04);const S=(x,b)=>{const P=x/28,A=P*Math.PI*1.7,E=.128-.105*P+(b<2?.009:-.009),[j,I]=pt(s,h+(b===0||b===3?.011:-.011),1.208+E*Math.cos(A));return[j,1.93-E*Math.sin(A),I]};for(let x=0;x<28;x++)for(let b=0;b<4;b++){const P=(b+1)%4;t.ironB.quad(S(x,b),S(x,P),S(x+1,P),S(x+1,b))}t.ironB.quad(S(28,0),S(28,1),S(28,2),S(28,3));const k=(x,b,P)=>w(h-x,h+x,M-x,M+x,b,P);k(.047,2.021,2.04),k(.081,2.04,2.066),k(.129,2.292,2.316),k(.032,2.36,2.381),k(.015,2.381,2.431);const z=(x,b,P,A,E,j)=>{const I=(_,G,T,R=0)=>{const D=_%4<2?1:-1,W=(_+1)%4<2?1:-1,[C,F]=pt(s,h+D*G-W*R,M+W*G+D*R);return[C,T,F]};for(let _=0;_<4;_++)if(x.quad(I(_,P,b),I(_+1,P,b),I(_+1,E,A),I(_,E,A)),j)for(const G of[_,_+1]){const T=G===_?j:-j,R=I(G,P+.002,b),D=I(G,P+.002,b,T),W=I(G,E+.002,A,T),C=I(G,E+.002,A);T>0?t.ironB.quad(R,D,W,C):t.ironB.quad(D,R,C,W)}};z(t.ceramic,2.065,.072,2.294,.112,.012),z(t.ironB,2.315,.121,2.369,.03,0),z(t.ironB,2.384,.014,2.404,.027,0),z(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((i[0]+c[0])/2+.15*s.cx,(i[1]+c[1])/2+.15*s.cz,f/p,g/p,p,.18,0,.174),r(t.coir,19.51,19.994,.864,1.34,0,.175),r(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),n(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:x,shift:b}of Qh){const[P,A]=pt(s,0,b);jp(t,{...s,ox:P,oz:A},x,b?2.24:2.04)}_p(t),Ep(t),r(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),r(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),r(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),r(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),r(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),r(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function jp(t,o,e,s){const{box:r,cap:n}=od(o),a=(l,m,u,v,i,c,f)=>r(l,e+m,e+u,v,i,c,f);a(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),a(t.painted,-.565,.565,1.925,s,.34,1.82),a(t.painted,-.63,.63,1.57,2.02,.055,.37),kn(t.painted,o,.055,e-.63,e+.63,1.57,2.02),n(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),a(t.terra,-.475,.475,1.805,1.95,1.365,1.404),kn(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),kn(t.stucco,o,1.81,e-.565,e+.565,s,2.415),n(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),n(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const l of[.46,1.14,1.98,2.39]){a(t.ironG,-.557,.557,1.606,1.629,l,l+.018);for(const m of[-.548,.548])a(t.ironG,m-.01,m+.01,1.615,1.932,l,l+.018)}const d=(l,m,u)=>{const[v,i]=pt(o,e+l,m);return[v,u,i]};for(let l=0;l<11;l++){const m=(l-5)*.109,u=l%2===1,v=(c,f)=>{const g=u?20:1,p=(h,M)=>{const w=Math.PI*(4*h/g+M/2+.25);return d(m+.013*Math.cos(w),1.608+.013*Math.sin(w),c+(f-c)*h/g)};for(let h=0;h<g;h++)for(let M=0;M<4;M++)t.ironG.quad(p(h,M),p(h+1,M),p(h+1,M+1),p(h,M+1))};if(!u){v(.4,2.409);continue}v(.4,1.526),v(1.654,2.409);const i=(c,f,g)=>{const p=Math.PI*c/8;return d(m+(.045+f)*Math.cos(p),g,1.59+(.069+f)*Math.sin(p))};for(let c=0;c<16;c++){for(const f of[1.598,1.618]){const g=f===1.618?c:c+1,p=2*c+1-g;t.ironG.quad(i(g,.008,f),i(p,.008,f),i(p,-.008,f),i(g,-.008,f))}for(const f of[-.008,.008]){const g=f<0?c:c+1,p=2*c+1-g;t.ironG.quad(i(g,f,1.618),i(p,f,1.618),i(p,f,1.598),i(g,f,1.598))}}}}function Dp(t,o){const e=new Ue;for(const{centre:n,shift:a}of Qh){const[d,l]=pt(o,0,a),m={...o,ox:d,oz:l},u=(v,i,c,f,g,p)=>{const[h,M]=pt(m,n+v,(c+f)/2);e.obox(h,M,m.ax,m.az,i,f-c,g,p)};e.seed=-1,u(0,.88,1.896,1.95,1.4,2.425);for(const v of[-.22,.22]){e.seed=0;for(const i of[v-.194,v+.194])u(i,.044,1.853,1.904,1.403,2.43);for(const i of[1.403,1.889,2.377]){u(v,.35,1.852,1.905,i,i+.052);const c=n+v;i>1.404&&kn(e,m,i,c-.172,c+.172,1.852,1.896)}for(let i=0;i<22;i++){e.seed=1+i+(v>0?22:0);const c=1.456+.039*i+(i>=11?.052:0),f=(p,h,M)=>{const[w,S]=pt(m,n+v+p*.174,1.852+h);return[w,c+M,S]},g=(p,h,M,w)=>e.quad(f(1,p,h),f(-1,p,h),f(-1,M,w),f(1,M,w));g(0,0,0,.007),g(0,.007,.003,.0115),g(.003,.0115,.048,.034),g(.048,.024,0,0)}}}const s=Oe({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${Za[0]}) < 1.;
  float u = gate ? station - ${Za[0]} :
    (abs(station - ${Za[1]}) < 1. ? station - ${Za[1]} : station - ${Kh});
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
}`}),r=new h0(e.build(),s);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function qp(t,o){const{from:e,to:s}=ho.lane,r=c0(e,[s[0]-e[0],s[1]-e[1]]);Dp(t,r),Gp(t);const n=(P,A,E)=>{const[j,I]=pt(r,P,A);return new ct(j,E,I)},a=Yt(2461),d=new Ue,l=[],m=[],u=new ct(0,1,0),v=(P,A,E,j)=>{const I=A.clone().sub(P).normalize(),_=new ct(-r.cx,0,-r.cz).cross(I).normalize(),G=I.clone().cross(_),T=(W,C,F)=>{const V=F*Math.PI/3;return W.clone().addScaledVector(_,C*Math.cos(V)).addScaledVector(G,C*Math.sin(V)).toArray()},R=P.clone().addScaledVector(I,-E*.55),D=A.clone().addScaledVector(I,j*.55);for(let W=0;W<6;W++)d.quad(T(R,E,W),T(R,E,W+1),T(D,j,W+1),T(D,j,W))},i=(P,A)=>{v(P,A,.007,.002);for(let E=0;E<9;E++){const j=P.clone().lerp(A,.2+.1*E),I=E*2.4+a()*.5,_=new ct(Math.cos(I),a()-.53,Math.sin(I)).normalize(),G=new Tn().setFromUnitVectors(u,_);G.multiply(new Tn().setFromAxisAngle(u,a()*Math.PI));const T=.061+.047*a();l.push(new H0().compose(j,G,new ct(T,T,T))),m.push(new ue(.066,.147,.031).multiplyScalar(.58+a()*.83))}},c=(P,A,E)=>{const j=new Rn(P),I=6*(P.length-1),_=j.getPoints(I),G=new ct(-r.cx,0,-r.cz),T=_.map((R,D)=>{const W=j.getTangent(D/I),C=G.clone().cross(W).normalize(),F=W.clone().cross(C),V=Ve.lerp(A,E,D/I)*(1+.06*Math.cos(1.2*D));return Array.from({length:10},($,N)=>{const K=N*Math.PI/5+.016*D,tt=V*(1+.09*Math.cos(3*K+.13*D));return R.clone().addScaledVector(C,tt*Math.cos(K)).addScaledVector(F,tt*Math.sin(K)).toArray()})});for(let R=1;R<T.length;R++){const D=T[R-1],W=T[R];for(let C=0;C<10;C++)d.quad(D[C],D[(C+1)%10],W[(C+1)%10],W[C])}return _},f=n(28.33,1.875,1.015),g=c([n(28.28,1.83,0),n(28.29,1.87,.48),n(28.31,1.89,.82),f,n(28.43,1.84,1.19),n(28.47,1.79,1.36),n(28.46,1.81,1.58),n(28.41,1.84,1.74),n(28.34,1.87,1.88)],.064,.026),p=[c([f,n(28.27,1.89,1.14),n(28.2,1.87,1.23),n(28.03,1.85,1.26),n(27.79,1.82,1.39)],.044,.019),c([g[24],n(28.49,1.77,1.24),n(28.53,1.73,1.37)],.022,.006),c([g[48],n(28.23,1.86,1.93),n(28.06,1.85,2.04),n(27.94,1.82,2.18),n(27.81,1.81,2.42)],.029,.012),c([g[43],n(28.43,1.78,1.96),n(28.39,1.76,2.11),n(28.32,1.79,2.32)],.019,.005),c([g[17],n(28.33,1.78,.99),n(28.24,1.77,1.15)],.015,.005)];for(const P of p)for(let A=0;A<7;A++){const E=P[Math.round((P.length-1)*(.13+.14*A))],j=new ct((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);i(E,E.clone().add(j).addScaledVector(new ct(r.cx,0,r.cz),-.105))}for(let P=0;P<13;P++){const A=18.65+.1*P,E=Math.max(1.04,1.32-.341*(A-18.55)),j=n(A,E,.15),I=n(A,E,.35+a()*.09);v(j,I,.016,.011);for(let _=0;_<11;_++){const G=_*2.4+a()*.3,T=n(A+.105*Math.cos(G),E+.15*Math.sin(G),.43+a()*.21);i(j.clone().lerp(I,.35+.065*_),T)}}const h=[c([p[0][12],n(28.16,1.83,1.36),n(28.22,1.81,1.51)],.024,.008),c([p[0][20],n(27.87,1.83,1.48),n(27.91,1.85,1.67),n(27.86,1.84,1.83),p[2][15]],.028,.008),c([p[2][7],n(28.15,1.82,2.08),n(28.21,1.81,2.32),n(28.16,1.8,2.53)],.015,.004)],M=new ct(-r.cx,0,-r.cz),w=new ct(r.ax,0,r.az),S=(P,A,E,j,I)=>{const _=new Tn().setFromUnitVectors(u,A.normalize());_.multiply(new Tn().setFromAxisAngle(u,a()*Math.PI)),l.push(new H0().compose(P,_,new ct(E*j,E,E))),m.push(I)};for(const P of[...h,p[0],p[2],p[3],g.slice(15)])for(let A=2;A<P.length;A+=3){const E=P[A],j=a()*.18+.055,I=E.clone().addScaledVector(w,(a()-.5)*.3).addScaledVector(M,.045+a()*.105).addScaledVector(u,j);v(E,I,.005,.0018);for(let _=0;_<8;_++){const G=_*2.4+A,T=w.clone().multiplyScalar(Math.cos(G)).addScaledVector(M,.4+.65*Math.sin(G)).addScaledVector(u,a()-.9),R=new ue(.042,.087,.027).lerp(new ue(.145,.182,.044),a()**3);S(E.clone().lerp(I,.16+.12*_),T,.078+.046*a(),1.24,R)}}const k=(P,A,E,j)=>{const I=n(P,1.45,A);for(let _=0;_<212;_++){const G=.5+.5*Math.cos(_*2.39996),T=a()*Math.PI*1.26-.63*Math.PI,R=1.36*G-.36,D=Math.sqrt(1-R*R),W=w.clone().multiplyScalar(D*Math.sin(T)).addScaledVector(M,D*Math.cos(T)).addScaledVector(u,.85*R),C=I.clone().addScaledVector(W,E*.87),F=I.clone().addScaledVector(W,E*(.96+.12*a())).addScaledVector(u,.015+a()*.032);v(C,F,.003,.0016);const $=j&&a()<.29?new ue(.32,.35,.076):new ue(.059,.126,.038);for(let N=0;N<5;N++){const K=2.4*N+_,tt=W.clone().multiplyScalar(.6).addScaledVector(u,.24+a()*.56).addScaledVector(M,.85*Math.cos(K)).addScaledVector(w,.85*Math.sin(K)),ft=$.clone().multiplyScalar((.54+a()*.82)*(.82+.38*G));S(C.clone().lerp(F,.32+.17*N),tt,.071+a()*.043,1.08,ft)}}};k(28.05,.45,.395,!0),k(29.85,.45,.395,!1);const z=new mo;z.setAttribute("position",new _0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),z.setAttribute("uv",new _0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),z.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),z.computeVertexNormals();const x=new ll(z,o.leaves,l.length);l.forEach((P,A)=>{x.setMatrixAt(A,P),x.setColorAt(A,m[A])});const b=new h0(d.build(),o.bark);b.name="elena-grille-cane",x.name="elena-grille-leaves";for(const P of[b,x])P.castShadow=P.receiveShadow=!0,t.add(P)}const Wp=new Set(ys.map(t=>t.id)),Lp=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),Ze=(t,o,e)=>[t,o,e],e0=(t,o,e)=>new ct(t,o,e);function Rp(){const t=Oe({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function jn(t){const o=[];for(const e of t){const s=o[o.length-1];(!s||Math.hypot(e[0]-s[0],e[1]-s[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],s=o[o.length-1];if(Math.hypot(e[0]-s[0],e[1]-s[1])<=.02)o.pop();else break}return o}function Cn(t,o){return Bo(t)>0===o?t:[...t].reverse()}function Cp(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const s=t[e],r=t[(e+1)%t.length],n=t[(e+2)%t.length],a=(r[0]-s[0])*(n[1]-r[1])-(r[1]-s[1])*(n[0]-r[0]);if(Math.abs(a)<1e-4)continue;const d=a>0?1:-1;if(o===0)o=d;else if(o!==d)return!1}return o!==0}function Un(t){let o=1/0;for(const[e,s]of t)o=Math.min(o,It(e,s));return Number.isFinite(o)?o:-1}function Vt(t,o,e,s,r,n,a,d,l,m=d){if(n<=1e-4||a<=1e-4||l<=d)return;const u=-r,v=s,i=n*.5,c=a*.5,f=(k,z)=>[o+s*k+u*z,e+r*k+v*z],g=f(-i,-c),p=f(i,-c),h=f(i,c),M=f(-i,c),w=d-m,S=(k,z)=>t.quad(Ze(k[0],d,k[1]),Ze(z[0],d,z[1]),Ze(z[0],l,z[1]),Ze(k[0],l,k[1]),0,w);S(p,g),S(h,p),S(M,h),S(g,M),t.quad(Ze(g[0],l,g[1]),Ze(M[0],l,M[1]),Ze(h[0],l,h[1]),Ze(p[0],l,p[1])),t.quad(Ze(p[0],d,p[1]),Ze(h[0],d,h[1]),Ze(M[0],d,M[1]),Ze(g[0],d,g[1]))}function I0(t,o,e,s,r,n,a=r,d=n,l=Math.min(r,a),m=t,u=t){const v=e[0]-o[0],i=e[1]-o[1],c=Math.hypot(v,i);if(c<.01||n<=r||d<=a)return;const f=v/c,p=-(i/c)*s*.5,h=f*s*.5,M=[o[0]-p,o[1]-h],w=[o[0]+p,o[1]+h],S=[e[0]-p,e[1]-h],k=[e[0]+p,e[1]+h],z=r-l,x=a-l;m.quadUV(Ze(S[0],a,S[1]),Ze(M[0],r,M[1]),Ze(M[0],n,M[1]),Ze(S[0],d,S[1]),[0,x],[c,z],[c,n-l],[0,d-l]),u.quadUV(Ze(w[0],r,w[1]),Ze(k[0],a,k[1]),Ze(k[0],d,k[1]),Ze(w[0],n,w[1]),[0,z],[c,x],[c,d-l],[0,n-l]),t.quadUV(Ze(M[0],r,M[1]),Ze(w[0],r,w[1]),Ze(w[0],n,w[1]),Ze(M[0],n,M[1]),[0,z],[s,z],[s,n-l],[0,n-l]),t.quadUV(Ze(k[0],a,k[1]),Ze(S[0],a,S[1]),Ze(S[0],d,S[1]),Ze(k[0],d,k[1]),[0,x],[s,x],[s,d-l],[0,d-l]),t.quad(Ze(M[0],n,M[1]),Ze(w[0],n,w[1]),Ze(k[0],d,k[1]),Ze(S[0],d,S[1])),t.quad(Ze(S[0],a,S[1]),Ze(k[0],a,k[1]),Ze(w[0],r,w[1]),Ze(M[0],r,M[1]))}function $0(t,o,e,s,r,n=r,a=.08){const d=e[0]-o[0],l=e[1]-o[1],m=Math.hypot(d,l);if(m<.01)return;const u=d/m,v=l/m,i=-v,c=u,f=.02,g=[o[0]-u*f,o[1]-v*f],p=[e[0]+u*f,e[1]+v*f],h=s*.5,M=s*.34,w=a*.42;l1(t,[[Ze(g[0]-i*h,r,g[1]-c*h),Ze(g[0]-i*h,r+w,g[1]-c*h),Ze(g[0]+i*h,r+w,g[1]+c*h),Ze(g[0]+i*h,r,g[1]+c*h)],[Ze(p[0]-i*h,n,p[1]-c*h),Ze(p[0]-i*h,n+w,p[1]-c*h),Ze(p[0]+i*h,n+w,p[1]+c*h),Ze(p[0]+i*h,n,p[1]+c*h)]]),l1(t,[[Ze(g[0]-i*h,r+w,g[1]-c*h),Ze(g[0]-i*M,r+a,g[1]-c*M),Ze(g[0]+i*M,r+a,g[1]+c*M),Ze(g[0]+i*h,r+w,g[1]+c*h)],[Ze(p[0]-i*h,n+w,p[1]-c*h),Ze(p[0]-i*M,n+a,p[1]-c*M),Ze(p[0]+i*M,n+a,p[1]+c*M),Ze(p[0]+i*h,n+w,p[1]+c*h)]])}function Ko(t,o,e,s,r,n=[],a=s){const d=jn(e),l=Bo(d);if(d.length<3||Math.abs(l)<.1||r<=s)return;const m=l>0?d:[...d].reverse(),u=n.map(jn).filter(c=>c.length>=3&&Math.abs(Bo(c))>.05).map(c=>Bo(c)<0?c:[...c].reverse());o.horizontal(m,r,!0,void 0,u),t.horizontal(m,s,!1,void 0,u);const v=s-a,i=(c,f)=>{const p=Bo(c)>0===f?c:[...c].reverse();for(let h=0;h<p.length;h++){const M=p[h],w=p[(h+1)%p.length];Math.hypot(w[0]-M[0],w[1]-M[1])<1e-4||t.quad(Ze(w[0],s,w[1]),Ze(M[0],s,M[1]),Ze(M[0],r,M[1]),Ze(w[0],r,w[1]),0,v)}};i(m,!0);for(const c of u)i(c,!1)}function Np(t,o,e,s,r=[]){const n=jn(e);if(n.length<3||Math.abs(Bo(n))<.25)return;const a=Cn(n,!0),d=r.map(jn).filter(l=>l.length>=3&&Math.abs(Bo(l))>.1).map(l=>Cn(l,!1));for(let l=0;l<a.length;l++){const m=a[l],u=a[(l+1)%a.length],v=u[0]-m[0],i=u[1]-m[1],c=Math.hypot(v,i);if(c<.1)continue;const f=i/c,g=-v/c,p=(m[0]+u[0])*.5+f*.06,h=(m[1]+u[1])*.5+g*.06;Vt(o,p,h,v/c,i/c,c+.16,.24,s-.06,s+.14)}if(d.length===0&&Cp(a)){const[l,m]=za(a),u=s+.12,v=s+.72,i=a.map(([f,g])=>[kt(f,l,.34),kt(g,m,.34)]),c=a.map(([f,g])=>{const p=f-l,h=g-m,M=Math.hypot(p,h)||1;return[f+p/M*.14,g+h/M*.14]});for(let f=0;f<a.length;f++){const g=(f+1)%a.length;t.quad(Ze(c[g][0],u,c[g][1]),Ze(c[f][0],u,c[f][1]),Ze(i[f][0],v,i[f][1]),Ze(i[g][0],v,i[g][1]))}t.horizontal(i,v,!0)}else Ko(t,t,a,s+.02,s+.24,d)}function y2(t,o,e,s,r,n,a,d,l,m,u,v=!0){const i=o(t.base.glass),c=o(t.base.timberDark),f=o(t.plaster);Vt(i,e+a*.02,s+d*.02,r,n,m,.04,l+.04,l+u-.04),Vt(c,e+a*.032,s+d*.032,r,n,m+.06,.05,l,l+.05),Vt(c,e+a*.032,s+d*.032,r,n,m+.06,.05,l+u-.05,l+u);for(const g of[-.5,0,.5])Vt(c,e+r*(g*m)+a*.035,s+n*(g*m)+d*.035,r,n,.045,.05,l+.04,l+u-.04);if(Vt(f,e+a*.055,s+d*.055,r,n,m+.14,.11,l-.05,l+.01),v){const g=m*.44;for(const p of[-1,1]){const h=p*(m*.5+g*.5+.03);Vt(c,e+r*h+a*.04,s+n*h+d*.04,r,n,g,.04,l+.02,l+u-.02)}}}function ya(t,o,e,s,r,n,a,d,l,m,u,v,i=.035){Vt(e(t),s+d*(i*.5),r+l*(i*.5),n,a,u+.05,i,m-v*.5-.025,m+v*.5+.025),Vt(e(o),s+d*(i+.012),r+l*(i+.012),n,a,u,.024,m-v*.5,m+v*.5)}function Mo(t,o,e,s,r,n,a=r,d=n){const l=e[0]-o[0],m=e[1]-o[1],u=Math.hypot(l,m);if(u<.16)return;const v=n-.08,i=d-.08;if(v<=r+.05||i<=a+.05)return;const c=Math.min(.06,u*.15),f=l/u,g=m/u,p=[o[0]+f*c,o[1]+g*c],h=[e[0]-f*c,e[1]-g*c],M=Math.max(.02,s-.22);I0(t,p,h,M,r,v,a,i)}function M2(t,o){const e=jn(t),s=Math.abs(Bo(e));if(e.length<3||s<1)return null;const r=Cn(e,!0),n=r.length,a=[];for(let l=0;l<n;l++){const m=r[(l-1+n)%n],u=r[l],v=r[(l+1)%n],i=u[0]-m[0],c=u[1]-m[1],f=Math.hypot(i,c),g=v[0]-u[0],p=v[1]-u[1],h=Math.hypot(g,p);if(f<1e-4||h<1e-4)return null;const M=-c/f,w=i/f,S=-p/h,k=g/h,z=M+S,x=w+k,b=Math.hypot(z,x);if(b<.001)a.push([u[0]+M*o,u[1]+w*o]);else{const P=z/b,A=x/b,E=P*M+A*w,j=xo(o/Math.max(.35,E),o*.5,o*2.4);a.push([u[0]+P*j,u[1]+A*j])}}if(Bo(a)<Math.max(.25,s*.2))return null;for(const l of a)if(!B0(l[0],l[1],r))return null;return a}function Ma(t,o,e,s,r=.14){const n=s-.08;if(n<=e+.1)return;const a=M2(o,r)??M2(o,r*.65);if(a){Ko(t,t,a,e,n);return}const d=Cn(jn(o),!0);for(let l=0;l<d.length;l++){const m=d[l],u=d[(l+1)%d.length],v=u[0]-m[0],i=u[1]-m[1],c=Math.hypot(v,i);if(c<.6)continue;const f=-i/c,g=v/c,p=v/c,h=i/c,M=[m[0]+p*.2+f*r,m[1]+h*.2+g*r],w=[u[0]-p*.2+f*r,u[1]-h*.2+g*r];B0((M[0]+w[0])*.5,(M[1]+w[1])*.5,d)&&I0(t,M,w,.04,e,n)}}function Fp(t,o,e,s,r,n,a,d){const l=Math.hypot(s,r)||1,m=s/l,v=r/l,i=-m,c=a*.5,f=d*.5,g=Ze(o-v*c,n-f,e-i*c),p=Ze(o+v*c,n-f,e+i*c),h=Ze(o+v*c,n+f,e+i*c),M=Ze(o-v*c,n+f,e-i*c);t.quadUV(g,p,h,M,[0,0],[1,0],[1,1],[0,1])}function Os(t,o,e,s,r,n,a,d,l,m,u=.024,v,i=.025){const c=Math.hypot(n,a)||1,f=n/c,g=a/c,p=g,h=-f;if(v){const M=Math.max(.014,u-.004);Vt(o(v),s+f*(M*.5+.002),r+g*(M*.5+.002),p,h,l+i*2,M,d-m*.5-i,d+m*.5+i)}Fp(o(t.sign(e)),s+f*u,r+g*u,f,g,d,l,m)}function Vp(t,o,e,s,r,n,a){const d=Math.hypot(r,n)||1,l=r/d,m=n/d,u=-m,v=l,i=o(t.base.ironBlack),c=o(t.base.timberDark),f=1.65;for(const g of[-.72,.72]){const p=e+u*g,h=s+v*g;Vt(i,p+l*.2,h+m*.2,u,v,.055,.06,a-.06,a+.44),Vt(i,p-l*.22,h-m*.22,u,v,.055,.06,a-.06,a+.44),Vt(i,p-l*.01,h-m*.01,u,v,.05,.48,a+.41,a+.46),Vt(i,p+l*.02,h+m*.02,u,v,.045,.42,a+.61,a+.65),Vt(i,p+l*.2,h+m*.2,u,v,.045,.045,a+.44,a+.63),Kt(i,e0(p-l*.22,a+.42,h-m*.22),e0(p-l*.31,a+.86,h-m*.31),.022,.018,6)}Vt(i,e,s,u,v,f-.16,.04,a+.38,a+.42);for(const g of[.18,.06,-.06,-.18])Vt(c,e+l*g,s+m*g,u,v,f,.085,a+.44,a+.475);for(const[g,p]of[[-.24,.56],[-.27,.69],[-.3,.82]])Vt(c,e+l*g,s+m*g,u,v,f,.045,a+p-.04,a+p+.04)}function k2(t,o,e,s,r,n,a=1.36,d=1.02,l=1.32){const m=o(t.greyBin),u=o(t.base.ironBlack),v=o(t.base.steel),i=It(e,s),c=-n,f=r,g=.1;for(const M of[-a*.38,a*.38])for(const w of[-d*.36,d*.36]){const S=e+r*M+c*w,k=s+n*M+f*w;Vt(u,S,k,r,n,.18,.08,i-.01,i+g*2)}const p=i+g*1.8,h=i+l-.14;Vt(m,e,s,r,n,a,d,p,h,i),Vt(m,e,s,r,n,a+.08,d+.08,h-.08,h+.02,i);for(const M of[-a*.28,0,a*.28])Vt(m,e+r*M,s+n*M,r,n,.06,d+.05,p+.08,h-.08,i);Vt(u,e,s,r,n,a+.04,d+.04,h+.02,h+.12),Vt(u,e,s,r,n,a-.08,d-.14,h+.12,i+l);for(const M of[-1,1])Vt(v,e+r*(M*(a*.5+.05)),s+n*(M*(a*.5+.05)),r,n,.08,.08,h-.24,h-.16)}function Bp(t,o,e,s,r,n,a,d,l,m,u){const v=o(t.plaster),i=o(t.base.glass),c=o(t.base.timberDark),f=o(t.base.ironGreen),g=m*.5,p=l+u-g,h=10;for(let w=0;w<h;w++){const S=-g+m*w/h,k=-g+m*(w+1)/h,z=(S+k)*.5,x=Math.sqrt(Math.max(0,g*g-z*z)),b=k-S+.004;Vt(i,e+r*z+a*.02,s+n*z+d*.02,r,n,b,.04,l+.03,p+x);const P=g+.07,A=Math.sqrt(Math.max(0,P*P-z*z));Vt(v,e+r*z+a*.04,s+n*z+d*.04,r,n,b+.01,.06,p+x,p+A)}Vt(v,e+a*.06,s+d*.06,r,n,m+.2,.12,l-.07,l+.02);for(const w of[-1,1])Vt(c,e+r*(w*(g+.02))+a*.03,s+n*(w*(g+.02))+d*.03,r,n,.05,.05,l,p);const M=.065;for(const w of[-.72,-.36,0,.36,.72]){const S=w*g,k=p+Math.sqrt(Math.max(0,g*g-S*S))-.02;Kt(f,e0(e+r*S+a*M,l+.01,s+n*S+d*M),e0(e+r*S+a*M,k,s+n*S+d*M),.012,.012,6)}for(const w of[l+.35,p])Kt(f,e0(e-r*g+a*M,w,s-n*g+d*M),e0(e+r*g+a*M,w,s+n*g+d*M),.012,.012,6)}function Fa(t,o,e,s,r,n,a,d,l,m,u,v=.22){const i=o(t.plaster),c=o(t.base.glass),f=o(t.base.ironBlack),g=o(t.base.timberDark),p=m*.5,h=Math.min(p,u*v),M=l+u-h,w=10;for(let S=0;S<w;S++){const k=-p+m*S/w,z=-p+m*(S+1)/w,x=(k+z)*.5,b=z-k+.004,P=x/p,A=M+h*Math.sqrt(Math.max(0,1-P*P));Vt(f,e+r*x+a*.018,s+n*x+d*.018,r,n,b,.036,l+.02,A),Vt(c,e+r*x+a*.032,s+n*x+d*.032,r,n,b,.022,l+.05,A-.03);const E=p+.08,j=x/E,I=M+(h+.08)*Math.sqrt(Math.max(0,1-j*j));Vt(i,e+r*x+a*.048,s+n*x+d*.048,r,n,b+.012,.08,A,I)}for(const S of[-1,1])Vt(i,e+r*(S*(p+.045))+a*.042,s+n*(S*(p+.045))+d*.042,r,n,.09,.075,l,M+.02),Vt(g,e+r*(S*(p-.02))+a*.038,s+n*(S*(p-.02))+d*.038,r,n,.036,.035,l+.03,M);Vt(g,e+a*.04,s+d*.04,r,n,.036,.035,l+.03,l+u-.04),Vt(i,e+a*.06,s+d*.06,r,n,m+.2,.12,l-.055,l+.015),Vt(f,e+a*.04,s+d*.04,r,n,m+.14,.04,l-.075,l-.055)}function $p(t,o){const e=ih(),s=o(t.plaster),r=o(t.base.soil),[n,a]=e.s,d=e.wall*.5,l=e.o[0]-d,m=e.o[1]+d,u=(l+m)*.5,v=(i,c,f,g,p)=>{const h=P0(i[0],i[1]),M=P0(c[0],c[1]),w=It(h[0],h[1]),S=It(M[0],M[1]);I0(f,h,M,g,w-.3,w+p,S-.3,S+p)};v([n,l],[a,l],s,e.wall,e.height),v([n,m],[a,m],s,e.wall,e.height),v([n+d,l-d],[n+d,m+d],s,e.wall,e.height),v([a-d,l-d],[a-d,m+d],s,e.wall,e.height),v([n+d,u],[a-d,u],r,Math.abs(l-m)-e.wall,e.height-.06)}function Up(t,o,e){const s=o(t.base.ironBlack),r=o(t.base.steel),[n,a]=Do.wall.points,d=xn(Do.wall.top),l=.26,m=Math.max(1,Math.round(k1/12)),u=(a[0]-n[0])/k1,v=(a[1]-n[1])/k1,i=Array.from({length:m+1},(k,z)=>{const x=z/m,b=kt(n[0],a[0],x),P=kt(n[1],a[1],x),A=l*.5;return{u:x*k1,g:It(b,P),left:[b+v*A,P-u*A],right:[b-v*A,P+u*A]}}),c=(k,z,x,b,P,A)=>e.quadUV(Ze(k[0],z-.3,k[1]),Ze(b[0],P-.3,b[1]),Ze(b[0],d,b[1]),Ze(k[0],d,k[1]),[x,-.3],[A,-.3],[A,d-P],[x,d-z]);for(let k=0;k<m;k++){const z=i[k],x=i[k+1];c(x.left,x.g,x.u,z.left,z.g,z.u),c(z.right,z.g,z.u,x.right,x.g,x.u)}const f=i[0],g=i[m];c(f.left,f.g,0,f.right,f.g,l),c(g.right,g.g,0,g.left,g.g,l),$0(e,n,a,l+.08,d,d,.09);const p=Math.min(...i.map(k=>k.g))-.3;Mo(o(t.plaster),n,a,l,p,d);const h=dn.ax,M=dn.az,w=-dn.cx,S=-dn.cz;for(const k of[-2.5,-3.25,-4,-4.75,-5.5]){const[z,x]=lo(k,l*.5),P=It(z,x)+.16,A=.24;Vt(e,z+w*.01,x+S*.01,h,M,A+.07,.03,P-.035,P+A+.035),Vt(s,z+w*.022,x+S*.022,h,M,A,.024,P,P+A);for(const E of[.33,.67])Vt(r,z+w*.034,x+S*.034,h,M,A-.02,.014,P+A*E-.01,P+A*E+.01)}}function Op(t,o,e){const s=o(t.plaster),r=o(t.base.terracotta),n=Do.gatehouse.ring,[a,d]=za(n),l=It(a,d),m=Un(n),u=l+Do.gatehouse.height;Ko(e,e,n,m-.3,u,[],l),Ma(s,n,m-.3,u,.14);const v=Cn(jn(n),!0);for(let i=0;i<v.length;i++){const c=v[i],f=v[(i+1)%v.length],g=f[0]-c[0],p=f[1]-c[1],h=Math.hypot(g,p),M=p/h,w=-g/h;Vt(r,(c[0]+f[0])*.5+M*.05,(c[1]+f[1])*.5+w*.05,g/h,p/h,h+.16,.16,u-.14,u-.03),$0(e,c,f,.3,u,u,.1)}for(const i of gn.windows){const c=n[i.face[0]],f=n[i.face[1]],g=f[0]-c[0],p=f[1]-c[1],h=Math.hypot(g,p),M=g/h,w=p/h;let S=p/h,k=-g/h;const z=kt(c[0],f[0],i.along),x=kt(c[1],f[1],i.along);(z-a)*S+(x-d)*k<0&&(S=-S,k=-k),Bp(t,o,z,x,M,w,S,k,l+i.sill,i.width,i.height)}{const i=gn.plaque,c=n[i.face[0]],f=n[i.face[1]],g=f[0]-c[0],p=f[1]-c[1],h=Math.hypot(g,p),M=g/h,w=p/h;let S=p/h,k=-g/h;const z=kt(c[0],f[0],i.along),x=kt(c[1],f[1],i.along);(z-a)*S+(x-d)*k<0&&(S=-S,k=-k),ya(t.base.ceramicWhite,t.base.ceramicBlue,o,z,x,M,w,S,k,l+i.y,i.width,i.height)}for(const i of gn.wings){const c=i.from,f=i.to,g=It(c[0],c[1]),p=It(f[0],f[1]);I0(e,c,f,i.thickness,g-.3,g+i.heights[0],p-.3,p+i.heights[1],Math.min(g,p)),$0(e,c,f,i.thickness+.06,g+i.heights[0],p+i.heights[1],.07),Mo(s,c,f,i.thickness,g-.3,g+i.heights[0],p-.3,p+i.heights[1])}{const[i,c]=gn.plinth.at,[f,g]=gn.plinth.face,p=Math.hypot(f,g)||1,h=f/p,M=g/p,w=-M,S=h,k=It(i,c),z=gn.plinth.width,x=gn.plinth.height,b=gn.plinth.depth;Vt(e,i,c,w,S,z,b,k-.3,k+x,k),Vt(s,i,c,w,S,z-.16,b-.16,k-.3,k+x-.06,k),Vt(e,i,c,w,S,z+.08,b+.08,k+x,k+x+.06,k),Os(t,o,"picasso",i+h*(b*.5),c+M*(b*.5),h,M,k+x-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const i=gn.pillar,[c,f]=[-111.8,-64.1],[g,p]=i.face,h=Math.hypot(g,p)||1,M=g/h,w=p/h,S=-w,k=M,z=It(c,f)+.22,x=.38,b=1.55;Vt(s,c,f,S,k,x,x,z-.5,z+b,z),Vt(s,c,f,S,k,x+.07,x+.07,z+b,z+b+.055,z);const P=c+M*(x*.5),A=f+w*(x*.5);ya(t.base.ironBlack,t.base.ceramicWhite,o,P,A,S,k,M,w,z+b*.68,x*.72,.22,.018),ya(t.base.ceramicWhite,t.disabledBlue,o,P,A,S,k,M,w,z+b*.48,x*.66,.13,.018)}{const i=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let j=0;j+1<i.length;j++){const I=i[j],_=i[j+1],G=It(I[0],I[1]),T=It(_[0],_[1]),R=G+2.05,D=T+2.05;I0(e,I,_,.26,G-.35,R,T-.35,D,Math.min(G,T)),$0(e,I,_,.32,R,D,.07),Mo(s,I,_,.26,G-.35,R,T-.35,D)}const c=gn.juanGrisMouth,[f,g]=c.plaque.face,p=-g,h=f,[M,w]=c.plaque.at,S=It(M,w);Os(t,o,"juangris",M+f*.13,w+g*.13,f,g,S+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[k,z]=c.planter.at,x=It(k,z);Vt(e,k,z,p,h,c.planter.width,c.planter.depth,x-.25,x+c.planter.height,x),Vt(o(t.base.soil),k,z,p,h,c.planter.width-.14,c.planter.depth-.14,x+c.planter.height-.04,x+c.planter.height+.02);const[b,P]=c.cctv.at,A=It(b,P),E=o(t.base.steel);Kt(E,e0(b,A-.2,P),e0(b,A+c.cctv.poleHeight+.6,P),.025,.022,8),Vt(o(t.base.painted),b+f*.1,P+g*.1,p,h,.14,.16,A+c.cctv.poleHeight+.48,A+c.cctv.poleHeight+.6)}{const i=o(t.base.ironBlack),c=o(t.base.glass),f=[-108.34,-73.47],g=.918,p=-.397,h=-.397,M=-.918,w=-h,S=-M,k=(tt,ft)=>[f[0]+g*tt+h*ft,f[1]+p*tt+M*ft],z=k(4,4.4),x=k(30.5,4.4),b=It(z[0],z[1]),P=It(x[0],x[1]);I0(e,z,x,.26,b-.7,b+1.25,P-.7,P+1.25,Math.min(b,P)),$0(e,z,x,.32,b+1.25,P+1.25,.06),Mo(s,z,x,.26,b-.7,b+1.25,P-.7,P+1.25);const A=k(17.5,11.05),E=It(A[0],A[1]),j=24,I=8.5,_=7.4;Vt(e,A[0],A[1],g,p,j,I,E-1,E+_,E),Vt(s,A[0],A[1],g,p,j-.32,I-.32,E-1,E+_-.1,E);const G=k(17.5-j*.5,6.8),T=k(17.5+j*.5,6.8),R=k(17.5-j*.5,15.3),D=k(17.5+j*.5,15.3),W=E+_+.42;for(const[tt,ft]of[[G,T],[T,D],[D,R],[R,G]])I0(e,tt,ft,.3,E+_-.05,W),$0(e,tt,ft,.38,W,W,.07);const C=k(25.2,11.4),F=_+1.35;Vt(e,C[0],C[1],g,p,7.2,7.6,E+_-.2,E+F,E),Vt(e,C[0],C[1],g,p,7.46,7.86,E+F,E+F+.08,E);const V=k(22.6,6.8),$=It(V[0],V[1]);Vt(i,V[0]+w*.03,V[1]+S*.03,g,p,2.35,.08,$-.05,$+2.55),Vt(e,V[0]+w*.08,V[1]+S*.08,g,p,2.65,.14,$+2.55,$+2.75),Vt(i,V[0]+w*.03,V[1]+S*.03,g,p,1.85,.08,$+3.45,$+5.75),Vt(c,V[0]+w*.05,V[1]+S*.05,g,p,1.68,.04,$+3.5,$+5.68),Vt(e,V[0]+w*.34,V[1]+S*.34,g,p,2.25,.68,$+3.28,$+3.45);const N=[V[0]-g*1.05+w*.62,V[1]-p*1.05+S*.62],K=[V[0]+g*1.05+w*.62,V[1]+p*1.05+S*.62];Kt(i,e0(N[0],$+4.42,N[1]),e0(K[0],$+4.42,K[1]),.022,.022,6);for(let tt=0;tt<=6;tt++){const ft=tt/6,bt=kt(N[0],K[0],ft),Wt=kt(N[1],K[1],ft);Kt(i,e0(bt,$+3.45,Wt),e0(bt,$+4.42,Wt),.012,.012,5)}for(const tt of[10.5,16.5]){const ft=k(tt,6.8);Fa(t,o,ft[0],ft[1],g,p,w,S,E+4.15,1.25,1.35,.16)}}}function Hp(t,o,e){const s=o(t.plaster),r=o(t.binDado),n=o(t.concrete),a=o(t.base.timberGreen),d=o(t.base.ironGreen),l=o(t.base.ironBlack),m=o(t.base.steel),u=o(t.base.lifeRing),v=o(t.base.glass),i=o(t.base.painted),c=wo.binYard,f=c.front[0],g=c.front[1],p=c.northEnd[1],h=c.southEnd[1],M=c.roadFace[0],w=c.roadFace[1],S=It((f[0]+g[0])*.5,(f[1]+g[1])*.5),k=S+2.65,z=c.thickness;Ko(n,n,[f,g,p,M,w],S-.3,S+.02,[],S);{const[P,A]=lo(-11,-1.6),[E,j]=lo(-3,-1.6);I0(l,[P,A],[E,j],.12,S-.02,S+.03)}const b=(P,A,E)=>{const j=Math.hypot(A[0]-P[0],A[1]-P[1])||1;return[P[0]+(A[0]-P[0])*E/j,P[1]+(A[1]-P[1])*E/j]};{const P=Math.hypot(g[0]-f[0],g[1]-f[1]),A=(g[0]-f[0])/P,E=(g[1]-f[1])/P,j=E,I=-A,_=c.doorway.at-c.doorway.width*.5,G=c.doorway.at+c.doorway.width*.5,T=S+c.doorway.height,R=b(f,g,_),D=b(f,g,G);I0(e,f,R,z,S-.3,k,S-.3,k,S,e,r),I0(e,D,g,z,S-.3,k,S-.3,k,S,e,r),I0(e,R,D,z,T,k,T,k,S,e,r),$0(e,f,g,z+.06,k,k,.07),Mo(s,f,R,z,S-.3,k),Mo(s,D,g,z,S-.3,k),Mo(s,R,D,z,T,k);const W=b(f,g,c.doorway.at);Vt(l,W[0],W[1],A,E,c.doorway.width,.08,S-.05,T);for(const F of[-1,1]){const V=F*(c.doorway.width*.25);Vt(a,W[0]+A*V+j*.03,W[1]+E*V+I*.03,A,E,c.doorway.width*.48,.05,S+.02,T-.02),Vt(m,W[0]+A*(F*.08)+j*.065,W[1]+E*(F*.08)+I*.065,A,E,.025,.035,S+.95,S+1.15)}const C=(F,V)=>{const[$,N]=b(f,g,F);return[$+j*(z*.5),N+I*(z*.5),S+V]};{const[F,V,$]=C(5.5,1.93);Os(t,o,"rubbish",F,V,j,I,$,.72,.92,.026,t.base.steel,.018)}{const[F,V,$]=C(7.6,1.69);Os(t,o,"moto-p",F,V,j,I,$,.54,.54,.022,t.base.ceramicWhite,.008)}{const[F,V,$]=C(8.9,1.28);Vt(u,F+j*.09,V+I*.09,A,E,.37,.18,$-.38,$+.38),Vt(v,F+j*.185,V+I*.185,A,E,.16,.02,$+.04,$+.24);const[N,K,tt]=C(8.95,2.06);Os(t,o,"extintor",N,K,j,I,tt,.26,.34,.022,t.base.ceramicWhite,.008)}for(const F of[6.3,7.35,8.4]){const[V,$]=b(f,g,F),N=It(V,$),K=.76,tt=.16,ft=V+j*(z*.5),bt=$+I*(z*.5);Vt(l,ft+j*.009,bt+I*.009,A,E,K,.02,N+.005,N+tt),Vt(e,ft+j*.02,bt+I*.02,A,E,K+.16,.032,N+tt,N+tt+.04);for(const Wt of[-1,1])Vt(e,ft+A*(Wt*(K*.5+.045))+j*.02,bt+E*(Wt*(K*.5+.045))+I*.02,A,E,.09,.032,N-.02,N+tt+.04)}{const[F,V,$]=C(3.24,1.97);Vt(i,F+j*.06,V+I*.06,A,E,.3,.12,$-.23,$+.23),Vt(u,F+j*.115,V+I*.115,A,E,.2,.02,$-.15,$+.15)}{const[F,V]=b(f,g,9.1);Vt(e,F+j*(z*.5+.25),V+I*(z*.5+.25),A,E,1,.5,S-.25,S+.45,S),Vt(o(t.base.soil),F+j*(z*.5+.25),V+I*(z*.5+.25),A,E,.86,.36,S+.41,S+.46)}}{const P=Math.min(It(g[0],g[1]),It(p[0],p[1]));I0(e,g,p,z,P-.3,k,P-.3,k,S,e,r),$0(e,g,p,z+.06,k,k,.07),Mo(s,g,p,z,P-.3,k)}{const P=It(f[0],f[1]),A=It(h[0],h[1]);I0(e,f,h,z,P-.3,k,A-.3,k,S,r,e),$0(e,f,h,z+.06,k,k,.07),Mo(s,f,h,z,P-.3,k,A-.3,k)}{const P=M[0]-p[0],A=M[1]-p[1],E=Math.hypot(P,A),j=P/E,I=A/E,_=-I,G=j,T=[p[0]+_*.16,p[1]+G*.16],R=[M[0]+_*.16,M[1]+G*.16];I0(r,T,R,.06,S-.05,Math.min(k,xn(Do.wall.top)),S-.05,Math.min(k,xn(Do.wall.top)),S,r,r);const[D,W]=lo(-.75,-.2);ya(t.base.ironBlack,t.base.ceramicWhite,o,D,W,j,I,_,G,S+1.45,.7,.68)}{const P=Math.hypot(w[0]-M[0],w[1]-M[1]),A=(w[0]-M[0])/P,E=(w[1]-M[1])/P,j=E,I=-A,_=Math.min(It(M[0],M[1]),It(w[0],w[1])),G=c.streetDoor,T=Math.max(.02,G.at-G.width*.5),R=Math.min(P-.02,G.at+G.width*.5),D=b(M,w,T),W=b(M,w,R),C=_+G.height;T>.05&&(I0(e,M,D,z,_-.3,k,_-.3,k,S,e,r),Mo(s,M,D,z,_-.3,k)),P-R>.05&&(I0(e,W,w,z,_-.3,k,_-.3,k,S,e,r),Mo(s,W,w,z,_-.3,k)),I0(e,D,W,z,C,k,C,k,S,e,r),$0(e,M,w,z+.06,k,k,.07),Mo(s,D,W,z,C,k);const F=b(M,w,G.at);Vt(l,F[0],F[1],A,E,G.width,.08,_-.05,C),Vt(a,F[0]+j*(z*.5+.04),F[1]+I*(z*.5+.04),A,E,G.width+.1,.06,_+.02,C+.02);for(let K=-3;K<=3;K++){const tt=K*(G.width/7);Vt(d,F[0]+A*tt+j*(z*.5+.075),F[1]+E*tt+I*(z*.5+.075),A,E,.03,.018,_+.04,C)}const V=[M[0]-A*1.65+j*(z*.5+.09),M[1]-E*1.65+I*(z*.5+.09)],$=[w[0]-A*.35+j*(z*.5+.09),w[1]-E*.35+I*(z*.5+.09)];I0(l,V,$,.14,C+.02,C+.14);for(const K of[-.52,.52])Vt(m,F[0]+A*K+j*(z*.5+.08),F[1]+E*K+I*(z*.5+.08),A,E,.09,.08,C-.04,C+.09);const N=b(M,w,1.9);Vt(i,N[0]+j*(z*.5+.04),N[1]+I*(z*.5+.04),A,E,.14,.08,_+1.15,_+1.38),Vt(l,N[0]+j*(z*.5+.07),N[1]+I*(z*.5+.07),A,E,.16,.14,_+2.38,_+2.52)}{const P=f,A=[-41.6,30.35],E=It(P[0],P[1]),j=It(A[0],A[1]),I=2.05,_=1.55;I0(e,P,A,.24,E-.3,E+I,j-.3,j+_,Math.min(E,j)),$0(e,P,A,.3,E+I,j+_,.07),Mo(s,P,A,.24,E-.3,E+I,j-.3,j+_);const G=A[0]-P[0],T=A[1]-P[1],R=Math.hypot(G,T),D=G/R,W=T/R,C=-W,F=D,V=o(t.base.pot),$=o(t.base.soil),N=o(t.leaf);N.seed=.65;for(let K=0;K<5;K++){const tt=.14+K*.18,ft=kt(P[0],A[0],tt)+C*.2,bt=kt(P[1],A[1],tt)+F*.2,Tt=It(ft,bt)+1.05+K%2*.26;Vt(V,ft,bt,D,W,.2,.16,Tt-.16,Tt-.04),Vt(V,ft,bt,D,W,.26,.2,Tt-.04,Tt+.06),Vt($,ft,bt,D,W,.21,.15,Tt+.04,Tt+.08),Vt(N,ft+C*.02,bt+F*.02,D,W,.24,.18,Tt+.07,Tt+.24)}}}function Yp(t,o,e){const s=o(t.plaster),r=o(t.base.roof),n=o(t.maroonMetal),a=o(t.base.ironBlack),d=o(t.base.ironGreen),l=o(t.greyBin),m=o(t.base.steel),u=o(t.base.timberDark),v=o(t.base.timberBench),i=o(t.base.painted),c=wo.recess.points,f=xn(wo.recess.top);for(let g=0;g+1<c.length;g++){const p=c[g],h=c[g+1],M=It(p[0],p[1]),w=It(h[0],h[1]);I0(e,p,h,wo.recess.thickness,M-.3,f,w-.3,f,Math.min(M,w)),$0(e,p,h,wo.recess.thickness+.06,f,f,.07)}{const g=c[0],p=c[1],h=p[0]-g[0],M=p[1]-g[1],w=Math.hypot(h,M),S=h/w,k=M/w,z=k,x=-S,b=[g[0]+S*.65+z*.34,g[1]+k*.65+x*.34],P=[p[0]-S*.75+z*.34,p[1]-k*.75+x*.34],A=It(b[0],b[1])+.12,E=It(P[0],P[1])+.12,j=.44;I0(e,b,P,.42,A-.3,A+j,E-.3,E+j,Math.min(A,E)),$0(e,b,P,.5,A+j,E+j,.07),Mo(s,b,P,.42,A-.3,A+j,E-.3,E+j);for(const I of[.16,.22]){const _=g[0]+S*.155+z*I,G=g[1]+k*.155+x*I;Kt(i,e0(_,A-.1,G),e0(_,f-.04,G),.02,.02,8)}}{const g=wo.buildings[0],p=g.ring,h=xn(g.top),M=Un(p),[w,S]=za(p),k=It(w,S)+.12;Ko(s,s,p,M-.3,h,[],k);const z=Cn(jn(p),!0),x=z.map(([tt,ft])=>{const bt=tt-w,Wt=ft-S,Tt=Math.hypot(bt,Wt)||1;return[tt+bt/Tt*.18,ft+Wt/Tt*.18]}),b=z.map(([tt,ft])=>[kt(tt,w,.32),kt(ft,S,.32)]);Ko(r,r,x,h-.06,h+.05);for(let tt=0;tt<x.length;tt++){const ft=(tt+1)%x.length;r.quad(Ze(x[ft][0],h+.05,x[ft][1]),Ze(x[tt][0],h+.05,x[tt][1]),Ze(b[tt][0],h+.24,b[tt][1]),Ze(b[ft][0],h+.24,b[ft][1]))}r.horizontal(b,h+.24,!0);const P=p[3],A=p[2],E=A[0]-P[0],j=A[1]-P[1],I=Math.hypot(E,j),_=E/I,G=j/I,T=G,R=-_,D=Math.min(It(P[0],P[1]),It(A[0],A[1]))+.12,W=(tt,ft,bt,Wt)=>{const Tt=P[0]+_*tt,Ct=P[1]+G*tt,jt=Math.min(D+bt,h-.16);Vt(a,Tt+T*.02,Ct+R*.02,_,G,ft+.08,.05,D,jt+.04,D),Vt(n,Tt+T*.036,Ct+R*.036,_,G,ft,.04,D+.02,jt,D),Wt&&Vt(a,Tt+T*.058,Ct+R*.058,_,G,.03,.02,D+.02,jt),ya(t.base.ironBlack,t.yellowBin,o,Tt+_*(ft*.26)+T*.055,Ct+G*(ft*.26)+R*.055,_,G,T,R,(D+jt)*.56,.18,.22,.018)};W(1.42,1.78,2.04,!0),W(3.38,.94,1.88,!1);const C=p[0],F=p[1],V=1.15,$=8,N=[.06,.35,.65,.94],K=[];for(const tt of N){const ft=[kt(P[0],A[0],tt),kt(P[1],A[1],tt)],bt=[kt(C[0],F[0],tt),kt(C[1],F[1],tt)],Wt=[];for(let Tt=0;Tt<=$;Tt++){const Ct=Tt/$,jt=h+.1+Math.sin(Ct*Math.PI)*V;Wt.push(e0(kt(ft[0],bt[0],Ct),jt,kt(ft[1],bt[1],Ct)))}K.push(Wt);for(let Tt=0;Tt<$;Tt++)Kt(d,Wt[Tt],Wt[Tt+1],.018,.018,6)}for(let tt=1;tt<$;tt++)for(let ft=0;ft+1<K.length;ft++)Kt(d,K[ft][tt],K[ft+1][tt],.01,.01,5)}{const[g,p]=wo.serviceGate.points,h=Math.min(It(g[0],g[1]),It(p[0],p[1]))+.12,M=h+wo.serviceGate.height,w=p[0]-g[0],S=p[1]-g[1],k=Math.hypot(w,S),z=w/k,x=S/k,b=x,P=-z,A=(g[0]+p[0])*.5,E=(g[1]+p[1])*.5;Vt(l,A,E,z,x,k,.08,h-.2,M),Vt(a,A+b*.045,E+P*.045,z,x,.035,.025,h,M),Vt(m,A+b*.045,E+P*.045,z,x,k+.06,.03,M-.05,M+.02)}{const g=wo.buildings[1],p=g.ring,h=xn(g.top),M=Un(p),[w,S]=za(p),k=It(w,S)+.12;Ko(s,s,p,M-.3,h,[],k);const z=Cn(jn(p),!0);for(let D=0;D<z.length;D++)$0(s,z[D],z[(D+1)%z.length],.24,h,h,.06);const x=p[3],b=p[2],P=b[0]-x[0],A=b[1]-x[1],E=Math.hypot(P,A),j=P/E,I=A/E,_=I,G=-j,T=(x[0]+b[0])*.5,R=(x[1]+b[1])*.5;Vt(a,T+_*.02,R+G*.02,j,I,.86,.04,k+.4,h-.25),Vt(l,T+_*.036,R+G*.036,j,I,.78,.03,k+.44,h-.29)}{const[g,p]=wo.slattedGate.points,h=It(g[0],g[1]),M=It(p[0],p[1]),w=wo.slattedGate.height,S=p[0]-g[0],k=p[1]-g[1],z=Math.hypot(S,k),x=S/z,b=k/z,P=b,A=-x;I0(u,g,p,.08,h-.3,h+w,M-.3,M+w);const E=4;for(let I=0;I<=E;I++){const _=I/E,G=kt(g[0],p[0],_),T=kt(g[1],p[1],_),R=kt(h,M,_);Vt(a,G,T,x,b,.09,.14,R-.3,R+w+.04)}const j=15;for(let I=0;I<j;I++){const _=.12+I/j*(w-.2),G=[g[0]+P*.055,g[1]+A*.055],T=[p[0]+P*.055,p[1]+A*.055];I0(v,G,T,.03,h+_,h+_+.09,M+_,M+_+.09)}}}function Xp(t,o,e){const s=o(t.plaster),r=o(t.base.roof),n=o(t.base.terracotta),a=o(t.sandstone),d=o(t.concrete),l=o(t.base.ironBlack),m=o(t.base.ironGreen),u=o(t.base.steel),v=o(t.base.glass),i=o(t.base.timberDark),c=o(t.breezeBlock),f=al.buildings,g=k=>f.find(z=>z.id===k),p=wo.hotelWing.ring,h=xn(wo.hotelWing.top),M=Un(p);Ko(e,r,p,M-.35,h,[],M),Ma(s,p,M-.35,h,.14);{const k=p[2],z=p[1],x=z[0]-k[0],b=z[1]-k[1],P=Math.hypot(x,b),A=x/P,E=b/P,j=-E,I=A;Vt(n,(k[0]+z[0])*.5+j*.08,(k[1]+z[1])*.5+I*.08,A,E,P+.2,.24,h-.14,h+.08);{const R=[k[0]+A*6+j*.14,k[1]+E*6+I*.14],D=[k[0]+A*27+j*.14,k[1]+E*27+I*.14],W=It(R[0],R[1]),C=It(D[0],D[1]);I0(a,R,D,.26,W-.3,W+.72,C-.3,C+.72,Math.min(W,C)),$0(d,R,D,.32,W+.72,C+.72,.05)}const _=$c.features.find(R=>R.id==="picasso-stone-plinth");if(_){const[R,D]=_.points,W=It(R[0],R[1]),C=It(D[0],D[1]);I0(a,R,D,.24,W-.3,W+_.height,C-.3,C+_.height,Math.min(W,C)),$0(d,R,D,.3,W+_.height,C+_.height,.05)}{const R=$c.ramp.ring,D=Un(R),W=D+$c.ramp.rise,C=R[0],F=R[1],V=R[3],$=4;for(let tt=0;tt<$;tt++){const ft=tt/$,bt=(tt+1)/$,Wt=kt(D+.16,W,bt),Tt=[kt(C[0],F[0],ft),kt(C[1],F[1],ft)],Ct=[kt(C[0],F[0],bt),kt(C[1],F[1],bt)],jt=[kt(V[0],R[2][0],bt),kt(V[1],R[2][1],bt)],Ot=[kt(V[0],R[2][0],ft),kt(V[1],R[2][1],ft)];Vo(d,[Ze(Tt[0],Wt,Tt[1]),Ze(Ot[0],Wt,Ot[1]),Ze(jt[0],Wt,jt[1]),Ze(Ct[0],Wt,Ct[1])],0,D-.25)}const N=e0(C[0],D+.96,C[1]),K=e0(F[0],W+.96,F[1]);Kt(l,N,K,.02,.02,8),Kt(l,e0(C[0],D+.52,C[1]),e0(F[0],W+.52,F[1]),.014,.014,6);for(let tt=0;tt<=3;tt++){const ft=tt/3,bt=kt(C[0],F[0],ft),Wt=kt(C[1],F[1],ft),Tt=kt(D,W,ft);Kt(l,e0(bt,Tt-.1,Wt),e0(bt,Tt+.96,Wt),.018,.018,6)}}const G=I,T=-j;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=k[0]+A*R,W=k[1]+E*R,C=h-1.06,F=1.65,V=1.1,$=F*.5,N=V*.5;Vt(e,D+j*.032,W+I*.032,A,E,F+.14,.06,C+N,C+N+.055),Vt(e,D+j*.032,W+I*.032,A,E,F+.14,.06,C-N-.055,C-N);for(const ft of[-1,1])Vt(e,D+A*(ft*($+.035))+j*.032,W+E*(ft*($+.035))+I*.032,A,E,.07,.06,C-N,C+N);const K=D+j*.024,tt=W+I*.024;c.quadUV(Ze(K-G*$,C-N,tt-T*$),Ze(K+G*$,C-N,tt+T*$),Ze(K+G*$,C+N,tt+T*$),Ze(K-G*$,C+N,tt-T*$),[0,0],[F,0],[F,V],[0,V])}{const W=It(-18.6,36.2),C=5.25;Vt(d,-18.6,36.2,A,E,.34,.34,W-.2,W+.18),Kt(m,e0(-18.6,W+.14,36.2),e0(-18.6,W+1.4,36.2),.07,.056,8),Kt(u,e0(-18.6,W+1.38,36.2),e0(-18.6,W+C,36.2),.054,.038,8);const F=e0(-18.6+j*.85,W+C+.24,36.2+I*.85);Kt(u,e0(-18.6,W+C-.06,36.2),F,.024,.018,6),Vt(l,F.x+j*.14,F.z+I*.14,A,E,.22,.36,F.y-.04,F.y+.06),Vt(o(t.base.ceramicWhite),F.x+j*.14,F.z+I*.14,A,E,.16,.26,F.y-.06,F.y-.035)}}const w=g("6465301UF1366N_part2");if(w){const k=w.ring,z=Un(k),x=xn(3.15);Ko(e,e,k,z-.35,x,[],z),Ma(s,k,z-.35,x,.14);const b=Cn(jn(k),!0),[P,A]=za(b),E=b.map(([_,G])=>{const T=_-P,R=G-A,D=Math.hypot(T,R)||1;return[_+T/D*.34,G+R/D*.34]});Ko(e,d,E,x-.18,x+.06);const j=k[7],I=k[0];Kt(u,e0(j[0],x+.95,j[1]),e0(I[0],x+.95,I[1]),.02,.02,6);for(let _=0;_<=5;_++){const G=_/5,T=kt(j[0],I[0],G),R=kt(j[1],I[1],G);Kt(u,e0(T,x,R),e0(T,x+.95,R),.016,.016,6)}if(b.length>=4){const _=b[2],G=b[3],T=G[0]-_[0],R=G[1]-_[1],D=Math.hypot(T,R)||1,W=T/D,C=R/D,F=R/D,V=-T/D;{const $=kt(_[0],G[0],.35),N=kt(_[1],G[1],.35),K=It($,N),tt=1.56,ft=2.08;Vt(l,$+F*.018,N+V*.018,W,C,tt+.08,.036,K-.05,K+ft+.04),Vt(u,$+F*.032,N+V*.032,W,C,tt,.032,K+.01,K+ft-.01);const bt=11;for(let Wt=0;Wt<bt;Wt++){const Tt=kt(-tt*.46,tt*.46,Wt/(bt-1));Vt(Wt%2===0?o(t.base.painted):u,$+W*Tt+F*.052,N+C*Tt+V*.052,W,C,.045,.016,K+.03,K+ft-.03)}Vt(l,$+F*.058,N+V*.058,W,C,.024,.016,K+.02,K+ft-.02),Vt(l,$+W*.08+F*.068,N+C*.08+V*.068,W,C,.035,.03,K+.96,K+1.12)}{const $=kt(_[0],G[0],.78),N=kt(_[1],G[1],.78),K=It($,N),tt=.72,ft=.86,bt=K+.52;Vt(l,$+F*.018,N+V*.018,W,C,tt+.05,.034,bt-.025,bt+ft+.025);for(let Wt=0;Wt<9;Wt++){const Tt=kt(bt+.05,bt+ft-.05,Wt/8);Vt(u,$+F*.038,N+V*.038,W,C,tt-.02,.022,Tt-.018,Tt+.018)}}}{const _=dn.ax,G=dn.az;k2(t,o,-10.1,49.2,_,G,1.38,1.04,1.34),k2(t,o,-9.1,50.6,_,G,1.38,1.04,1.34)}}const S=g("6465301UF1366N_part4");if(S){const k=S.ring,z=Un(k),x=xn(12.8);Ko(e,d,k,z-.4,x,[],z),Ma(s,k,z-.4,x,.16);const b=Cn(jn(k),!0);for(let T=0;T<b.length;T++){const R=b[T],D=b[(T+1)%b.length];I0(e,R,D,.32,x-.05,x+.55),$0(n,R,D,.4,x+.55,x+.55,.08)}const P=(T,R,D,W,C,F)=>{const V=R[0]-T[0],$=R[1]-T[1],N=Math.hypot(V,$),K=V/N,tt=$/N,ft=[xn(4.1),xn(6.95),xn(9.8)],bt=(N-1.6)/C;for(const Ct of ft){const jt=(T[0]+R[0])*.5+D*(F*.5),Ot=(T[1]+R[1])*.5+W*(F*.5);Vt(e,jt,Ot,K,tt,N-.25,F,Ct-.24,Ct),Vt(d,jt,Ot,K,tt,N-.4,F-.08,Ct-.27,Ct-.235);const pe=Ct+.09,Gt=Ct+1.04,se=T[0]+K*.3+D*(F-.06),xe=T[1]+tt*.3+W*(F-.06),ee=R[0]-K*.3+D*(F-.06),Ht=R[1]-tt*.3+W*(F-.06);Kt(u,e0(se,Gt,xe),e0(ee,Gt,Ht),.024,.024,6),Kt(u,e0(se,pe,xe),e0(ee,pe,Ht),.016,.016,6);const Ae=Math.floor((N-.6)/.28);for(let $t=0;$t<=Ae;$t++){const oe=$t/Ae,qe=kt(se,ee,oe),Fe=kt(xe,Ht,oe),Le=$t%12===0?.02:.01;Kt(u,e0(qe,Ct,Fe),e0(qe,Gt,Fe),Le,Le,4)}for(let $t=0;$t<=C;$t++){const oe=.8+$t*bt,qe=T[0]+K*oe+D*(F*.48),Fe=T[1]+tt*oe+W*(F*.48);if(Vt(e,qe,Fe,K,tt,.2,F*.94,Ct,Ct+2.68),Vt(s,qe,Fe,K,tt,.05,F*.75,Ct+.06,Ct+2.55),$t<C){const Le=.8+($t+.5)*bt,Qt=T[0]+K*Le,Ut=T[1]+tt*Le,it=bt*.74;Vt(d,Qt+D*.018,Ut+W*.018,K,tt,bt-.22,.035,Ct,Ct+2.64),Vt(l,Qt+D*.032,Ut+W*.032,K,tt,it+.04,.04,Ct+.01,Ct+2.24),Vt(v,Qt+D*.056,Ut+W*.056,K,tt,it-.04,.025,Ct+.04,Ct+2.19),Vt(i,Qt+D*.072,Ut+W*.072,K,tt,it+.06,.055,Ct+2.18,Ct+2.25),Vt(i,Qt+D*.072,Ut+W*.072,K,tt,it+.06,.055,Ct,Ct+.05);for(const Mt of[-.5,-.16,.16,.5])Vt(i,Qt+K*(Mt*it)+D*.074,Ut+tt*(Mt*it)+W*.074,K,tt,.052,.055,Ct+.04,Ct+2.2)}}}const Wt=(T[0]+R[0])*.5+D*(F*.52),Tt=(T[1]+R[1])*.5+W*(F*.52);Vt(e,Wt,Tt,K,tt,N-.15,F+.12,x-.26,x),Vt(d,Wt,Tt,K,tt,N-.3,F,x-.29,x-.255)},A=[-20.86,10.89],E=[11.55,48.76],j=Math.hypot(E[0]-A[0],E[1]-A[1]);P(A,E,-37.87/j,(E[0]-A[0])/j,11,1.65);const I=[-20,10.16],_=[-9.34,1.2],G=Math.hypot(_[0]-I[0],_[1]-I[1]);P(I,_,(_[1]-I[1])/G,-10.66/G,3,1.35)}}function Zp(t,o,e){const s=o(t.plaster),r=o(t.base.terracotta),n=o(t.base.ironBlack),a=o(t.base.steel),d=o(t.base.painted),l=o(t.base.timberDark),m=o(t.base.awning);{const[u,v]=bs.tower.centre,i=bs.tower.turn*Math.PI/180,c=Math.cos(i),f=Math.sin(i),g=xn(bs.tower.top),p=It(u,v),h=p-.55,M=2.7*.5,w=2.15*.5,S=(G,T,R)=>[u+G*c-T*f,R,v+G*f+T*c],k=[[-1,-1],[1,-1],[1,1],[-1,1]],z=k.map(([G,T])=>S(G*M,T*M,h)),x=k.map(([G,T])=>S(G*w,T*w,g));for(let G=0;G<4;G++){const T=(G+1)%4;e.quadUV(z[T],z[G],x[G],x[T],[0,h-p],[2.7,h-p],[2.42,g-p],[.28,g-p])}e.quad(x[0],x[3],x[2],x[1]),e.quad(z[0],z[1],z[2],z[3]),Vt(s,u,v,c,f,1.85,1.85,h,g-.12,p),Vt(e,u,v,c,f,2.3,2.3,g-.16,g+.06);const b=g-1.56,P=g-.34,A=((b+P)*.5-h)/(g-h),E=kt(M,w,A),j=[{nx:f,nz:-c,tx:c,tz:f},{nx:c,nz:f,tx:-f,tz:c},{nx:-f,nz:c,tx:-c,tz:-f},{nx:-c,nz:-f,tx:f,tz:-c}];for(const G of j)for(const T of[-.36,0,.36]){const R=u+G.nx*(E+.012)+G.tx*T,D=v+G.nz*(E+.012)+G.tz*T;Vt(n,R+G.nx*.008,D+G.nz*.008,G.tx,G.tz,.13,.036,b,P);for(const W of[-1,1])Vt(e,R+G.tx*(W*.088)+G.nx*.032,D+G.tz*(W*.088)+G.nz*.032,G.tx,G.tz,.048,.075,b-.04,P+.04);Vt(e,R+G.nx*.034,D+G.nz*.034,G.tx,G.tz,.224,.078,P,P+.05),Vt(e,R+G.nx*.034,D+G.nz*.034,G.tx,G.tz,.224,.078,b-.05,b)}const I=g+2.85;Vt(a,u,v,c,f,.24,.24,g+.04,g+.12),Kt(a,e0(u,g+.06,v),e0(u,I,v),.032,.018,8);const _=(G,T,R,D,W)=>{const C=-R,F=T;Kt(a,e0(u-T*D*.4,G,v-R*D*.4),e0(u+T*D*.6,G,v+R*D*.6),.014,.012,6);for(let V=0;V<W;V++){const $=V/(W-1),N=u+T*kt(-D*.38,D*.56,$),K=v+R*kt(-D*.38,D*.56,$),tt=kt(.44,.19,$);Kt(a,e0(N-C*tt,G,K-F*tt),e0(N+C*tt,G,K+F*tt),.009,.009,5)}};_(g+1.88,c,f,1.35,6),_(g+2.58,-f,c,1.05,5)}{const u=q1.ninetyMiles,v=u.ring,i=xn(u.top),c=Un(v);Ko(e,e,v,c-.55,i,[],c),Ma(s,v,c-.55,i,.14);const f=Cn(jn(v),!0);for(let G=0;G<f.length;G++){const T=f[G],R=f[(G+1)%f.length];$0(e,T,R,.28,i,i,.08)}const g=v[0],p=v[1],h=p[0]-g[0],M=p[1]-g[1],w=Math.hypot(h,M),S=h/w,k=M/w,[z,x]=za(v);let b=M/w,P=-h/w;((g[0]+p[0])*.5-z)*b+((g[1]+p[1])*.5-x)*P<0&&(b=-b,P=-P);const A=q1.sign,E=g[0]+S*A.along,j=g[1]+k*A.along;Os(t,o,"90miles",E,j,b,P,i-A.below-A.height*.5,A.width,A.height,.032,t.base.ironBlack,.02);const I=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],_=[2.45,2.2,2];for(let G=0;G+1<I.length;G++){const T=I[G],R=I[G+1],D=It(T[0],T[1]),W=It(R[0],R[1]),C=_[G];I0(e,T,R,.26,D-.55,D+C,W-.55,W+C,Math.min(D,W)),$0(e,T,R,.32,D+C,W+C,.07),Mo(s,T,R,.26,D-.55,D+C,W-.55,W+C);const F=R[0]-T[0],V=R[1]-T[1],$=Math.hypot(F,V),N=F/$,K=V/$,tt=K,ft=-N,bt=(T[0]+R[0])*.5,Wt=(T[1]+R[1])*.5,Tt=(D+W)*.5;if(G===0){Vt(n,bt+tt*.132,Wt+ft*.132,N,K,1.42,.045,Tt-.08,Tt+2.1);for(const xe of[-1,1])Vt(d,bt+N*(xe*.33)+tt*.15,Wt+K*(xe*.33)+ft*.15,N,K,.62,.036,Tt-.02,Tt+2.04);Vt(e,bt+tt*.165,Wt+ft*.165,N,K,1.56,.075,Tt+2.1,Tt+2.2);const Ct=1.45,jt=.98,Ot=[bt-N*Ct+tt*.14,Wt-K*Ct+ft*.14],pe=[bt+N*Ct+tt*.14,Wt+K*Ct+ft*.14],Gt=[pe[0]+tt*jt,pe[1]+ft*jt],se=[Ot[0]+tt*jt,Ot[1]+ft*jt];Vo(m,[Ze(Ot[0],Tt+2.38,Ot[1]),Ze(pe[0],Tt+2.38,pe[1]),Ze(Gt[0],Tt+2.04,Gt[1]),Ze(se[0],Tt+2.04,se[1])],.055),I0(m,se,Gt,.035,Tt+1.88,Tt+2.04),Kt(n,e0(se[0],Tt+2,se[1]),e0(Gt[0],Tt+2,Gt[1]),.018,.018,6);for(const[xe,ee]of[[Ot,se],[pe,Gt]])Kt(n,e0(xe[0],Tt+2.06,xe[1]),e0(ee[0],Tt+2,ee[1]),.014,.014,6),Kt(n,e0(xe[0],Tt+1.72,xe[1]),e0(ee[0],Tt+2,ee[1]),.012,.012,6)}else G===1&&(Vt(n,bt+tt*.132,Wt+ft*.132,N,K,1.08,.05,Tt-.08,Tt+1.92),Vt(l,bt+tt*.15,Wt+ft*.15,N,K,.98,.04,Tt-.02,Tt+1.88))}}{const u=q1.gardenWall,v=u.points;for(let i=0;i+1<v.length;i++){const c=v[i],f=v[i+1],g=It(c[0],c[1]),p=It(f[0],f[1]);I0(e,c,f,u.thickness,g-.45,g+u.height,p-.45,p+u.height,Math.min(g,p)),$0(e,c,f,u.thickness+.06,g+u.height,p+u.height,.07),Mo(s,c,f,u.thickness,g-.45,g+u.height,p-.45,p+u.height)}for(const i of[v[0],v[v.length-1]]){const c=It(i[0],i[1]);Vt(e,i[0],i[1],1,0,.34,.34,c-.45,c+u.height+.12,c),Vt(r,i[0],i[1],1,0,.4,.4,c+u.height+.12,c+u.height+.18)}}}function Kp(t,o,e){const s=o(t.plaster),r=o(t.base.terracotta),n=o(t.concrete),a=o(t.sandstone),d=o(t.base.ironGreen),l=o(t.base.ironBlack),m=o(t.base.painted);{const v=bs.eastTerrace,i=v.ring,c=[i[2],i[1],i[0]];for(let D=0;D+1<c.length;D++){const W=c[D],C=c[D+1],F=Math.hypot(C[0]-W[0],C[1]-W[1]),V=Math.max(1,Math.round(F/5));for(let $=0;$<V;$++){const N=[kt(W[0],C[0],$/V),kt(W[1],C[1],$/V)],K=[kt(W[0],C[0],($+1)/V),kt(W[1],C[1],($+1)/V)],tt=It(N[0],N[1]),ft=It(K[0],K[1]);I0(e,N,K,v.wallThickness,tt-.35,tt+v.wallHeight,ft-.35,ft+v.wallHeight,Math.min(tt,ft)),$0(r,N,K,v.wallThickness+.08,tt+v.wallHeight,ft+v.wallHeight,.07),Mo(s,N,K,v.wallThickness,tt-.35,tt+v.wallHeight,ft-.35,ft+v.wallHeight)}}const f=Un(i);Ko(n,n,i,f-.3,f+.14);const g=al.buildings.find(D=>D.id==="6465801UF1366N_part3"),p=i[3],h=i[4],w=(It(p[0],p[1])+It(h[0],h[1]))*.5+3.6;if(g){const D=Un(g.ring);Ko(e,e,g.ring,D-.35,w,[],D),Ma(s,g.ring,D-.35,w,.14)}const S=h[0]-p[0],k=h[1]-p[1],z=Math.hypot(S,k),x=S/z,b=k/z,P=-b,A=x,E=1.8,j=.2,I=[p[0]-x*.2,p[1]-b*.2],_=[h[0]+x*.2,h[1]+b*.2],G=[_[0]+P*E,_[1]+A*E],T=[I[0]+P*E,I[1]+A*E];Vo(s,[Ze(I[0],w,I[1]),Ze(T[0],w,T[1]),Ze(G[0],w,G[1]),Ze(_[0],w,_[1])],j);const R=w-j;for(let D=.9;D<=z-.5;D+=2.6){const W=[p[0]+x*D-P*.08,p[1]+b*D-A*.08],C=[p[0]+x*D+P*(E-.14),p[1]+b*D+A*(E-.14)];I0(s,W,C,.22,R-.34,R+.02,R-.22,R+.02)}}const u=Vn(34.65,-2.78);{const v=Ii.points,i=[v[0],v[1],u],c=Ii.thickness,f=(g,p,h,M,w,S,k)=>{const z=It(g[0],g[1])+.12,x=g[0]+M*(c*.5),b=g[1]+w*(c*.5);Vt(l,x+M*.012,b+w*.012,p,h,S+.08,.03,z-.04,z+k+.04),Vt(e,x+M*.04,b+w*.04,p,h,S+.22,.075,z+k+.03,z+k+.13);for(const P of[-1,1]){Vt(e,x+p*(P*(S*.5+.065))+M*.038,b+h*(P*(S*.5+.065))+w*.038,p,h,.09,.07,z-.04,z+k+.06);const A=x+p*(P*S*.25)+M*.025,E=b+h*(P*S*.25)+w*.025;Vt(m,A,E,p,h,S*.47,.035,z,z+k);for(const[j,I]of[[.14,k*.44],[k*.52,k-.14]])Vt(l,A+M*.018,E+w*.018,p,h,S*.34,.012,z+j,z+I),Vt(m,A+M*.022,E+w*.022,p,h,S*.3,.014,z+j+.025,z+I-.025)}Vt(l,x+M*.044,b+w*.044,p,h,.018,.012,z,z+k)};for(let g=0;g+1<i.length;g++){const p=i[g],h=i[g+1],M=h[0]-p[0],w=h[1]-p[1],S=Math.hypot(M,w),k=M/S,z=w/S,x=z,b=-k,P=Math.max(2,Math.round(S/4.2));for(let A=0;A<P;A++){const E=[kt(p[0],h[0],A/P),kt(p[1],h[1],A/P)],j=[kt(p[0],h[0],(A+1)/P),kt(p[1],h[1],(A+1)/P)],I=It((E[0]+j[0])*.5,(E[1]+j[1])*.5),_=g===1&&A===P-1?2.38:g===1?2.22:2.12,G=I+_,T=Math.min(It(E[0],E[1]),It(j[0],j[1]));I0(e,E,j,c,T-.45,G,T-.45,G,T),$0(e,E,j,c+.08,G,G,.08),Mo(s,E,j,c,T-.45,G);const R=It(E[0],E[1]);Vt(e,E[0]+x*.09,E[1]+b*.09,k,z,.38,c+.2,R-.45,G+.1,R),Vt(e,E[0]+x*.09,E[1]+b*.09,k,z,.44,c+.26,G+.1,G+.16)}if(g===i.length-2){const A=It(h[0],h[1]),E=2.46;Vt(e,h[0]+x*.08,h[1]+b*.08,k,z,.46,c+.24,A-.45,A+E,A),Vt(e,h[0]+x*.08,h[1]+b*.08,k,z,.52,c+.3,A+E,A+E+.08,A);const j=[h[0]-x*4.2,h[1]-b*4.2],I=It(j[0],j[1]);I0(e,h,j,.28,A-.45,A+2.25,I-.45,I+2.25,Math.min(A,I)),$0(e,h,j,.34,A+2.25,I+2.25,.07),Mo(s,h,j,.28,A-.45,A+2.25,I-.45,I+2.25)}g===1&&(f([kt(p[0],h[0],.72),kt(p[1],h[1],.72)],k,z,x,b,1.62,1.98),f([kt(p[0],h[0],.28),kt(p[1],h[1],.28)],k,z,x,b,1.5,1.88))}}{const v=Vn(35.65,-2.92),i=[u,v,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,f=1.38;for(let g=0;g+1<i.length;g++){const p=i[g],h=i[g+1],M=It(p[0],p[1]),w=It(h[0],h[1]),S=Math.min(M,w);I0(a,p,h,.34,M-.4,M+c,w-.4,w+c,S),$0(n,p,h,.4,M+c,w+c,.06);const k=Math.hypot(h[0]-p[0],h[1]-p[1]),z=M+c+.06+f,x=w+c+.06+f,b=M+c+.14,P=w+c+.14;Kt(d,e0(p[0],z,p[1]),e0(h[0],x,h[1]),.022,.022,6),Kt(d,e0(p[0],b,p[1]),e0(h[0],P,h[1]),.018,.018,6);const A=Math.max(1,Math.round(k/2.2));for(let j=0;j<=A;j++){const I=j/A,_=kt(p[0],h[0],I),G=kt(p[1],h[1],I),T=kt(M+c+.04,w+c+.04,I),R=kt(z+.04,x+.04,I);Vt(d,_,G,1,0,.055,.055,T,R)}const E=Math.max(2,Math.floor(k/.15));for(let j=1;j<E;j++){const I=j/E,_=kt(p[0],h[0],I),G=kt(p[1],h[1],I),T=kt(b,P,I),R=kt(z,x,I);Kt(d,e0(_,T,G),e0(_,R,G),.01,.01,4)}}}}function Jp(t,o,e){const s=o(t.plaster),r=o(t.base.roof),n=o(t.base.terracotta),a=o(t.concrete),d=o(t.greyBin),l=o(t.base.glass),m=o(t.base.timberDark),u=o(t.base.timber),v=o(t.azulejo),i=o(t.base.ironBlack),c=o(t.base.ironGreen),f=o(t.base.steel),g=o(t.base.lawn),p=al.buildings;for(const h of p){if(!h.floors||h.floors<=0||!h.ring||h.ring.length<3||Wp.has(h.id)||Lp.has(h.id))continue;const M=jn(h.ring);if(M.length<3||Math.abs(Bo(M))<1)continue;const[w,S,k,z]=sl(M),[x,b]=za(M),P=x>=-118&&k>=-118,A=x>=-136&&b<=-25;if(!P&&!A||w>44||z<-85||S>106)continue;const E=Un(M),j=It(x,b),I=h.floors>=5,_=h.id==="6364501UF1366S_part5",G=h.id==="6365201UF1366N_part2",T=h.id==="6265501UF1366N_part4",R=h.id==="6265501UF1366N_part5",D=I?xo(h.floors,5,11)*3.05:T?3.45:h.floors===1?3.25:6.15,W=j+D,C=_||T||R,F=T||R||_||G||I,V=F?e:s;if(Ko(V,I?a:C?V:r,M,E-.45,W,h.holes??[],E),F&&Ma(s,M,E-.45,W,.14),I){const $=Cn(M,!0);for(let N=0;N<$.length;N++){const K=$[N],tt=$[(N+1)%$.length];I0(e,K,tt,.34,W-.05,W+.7),$0(e,K,tt,.4,W+.7,W+.7,.07);const ft=tt[0]-K[0],bt=tt[1]-K[1],Wt=Math.hypot(ft,bt);if(Wt<4.5)continue;const Tt=ft/Wt,Ct=bt/Wt,jt=bt/Wt,Ot=-ft/Wt,pe=Math.min(h.floors,10),Gt=1.25,se=Math.max(2,Math.floor((Wt-1.2)/3.8)),xe=(Wt-1.2)/se;for(let ee=1;ee<pe;ee++){const Ht=j+ee*3.05;Vt(e,(K[0]+tt[0])*.5+jt*(Gt*.5),(K[1]+tt[1])*.5+Ot*(Gt*.5),Tt,Ct,Wt-.5,Gt,Ht-.2,Ht+.04),Vt(a,(K[0]+tt[0])*.5+jt*(Gt*.5),(K[1]+tt[1])*.5+Ot*(Gt*.5),Tt,Ct,Wt-.65,Gt-.08,Ht-.23,Ht-.195);const Ae=K[0]+Tt*.45+jt*(Gt-.06),$t=K[1]+Ct*.45+Ot*(Gt-.06),oe=tt[0]-Tt*.45+jt*(Gt-.06),qe=tt[1]-Ct*.45+Ot*(Gt-.06);Kt(f,e0(Ae,Ht+1.04,$t),e0(oe,Ht+1.04,qe),.022,.022,5),Kt(f,e0(Ae,Ht+.12,$t),e0(oe,Ht+.12,qe),.015,.015,5);const Fe=Math.max(4,Math.floor((Wt-.9)/.55));for(let Le=0;Le<=Fe;Le++){const Qt=Le/Fe,Ut=kt(Ae,oe,Qt),it=kt($t,qe,Qt);Kt(f,e0(Ut,Ht+.04,it),e0(Ut,Ht+1.04,it),.011,.011,4)}for(let Le=0;Le<=se;Le++){const Qt=.6+Le*xe;if(Vt(e,K[0]+Tt*Qt+jt*(Gt*.48),K[1]+Ct*Qt+Ot*(Gt*.48),Tt,Ct,.18,Gt*.92,Ht+.04,Ht+2.86),Le<se){const Ut=.6+(Le+.5)*xe,it=K[0]+Tt*Ut,Mt=K[1]+Ct*Ut,wt=xe*.72;Vt(a,it+jt*.016,Mt+Ot*.016,Tt,Ct,xe-.2,.032,Ht+.04,Ht+2.8),Vt(i,it+jt*.03,Mt+Ot*.03,Tt,Ct,wt,.036,Ht+.06,Ht+2.26),Vt(l,it+jt*.052,Mt+Ot*.052,Tt,Ct,wt-.08,.024,Ht+.1,Ht+2.22),Vt(m,it+jt*.066,Mt+Ot*.066,Tt,Ct,wt+.04,.045,Ht+2.2,Ht+2.27);for(const Et of[-.5,0,.5])Vt(m,it+Tt*(Et*wt)+jt*.066,Mt+Ct*(Et*wt)+Ot*.066,Tt,Ct,.05,.045,Ht+.08,Ht+2.22)}}}}}else{const $=Cn(M,!0);if(C)for(let N=0;N<$.length;N++){const K=$[N],tt=$[(N+1)%$.length];I0(e,K,tt,.28,W-.05,W+.34),$0(e,K,tt,.34,W+.34,W+.34,.07)}else Np(r,n,M,W,h.holes??[]);for(let N=0;N<$.length;N++){if(_&&(N===4||N===8||N===19)||G&&(N===0||N===6)||T||R)continue;const K=$[N],tt=$[(N+1)%$.length],ft=tt[0]-K[0],bt=tt[1]-K[1],Wt=Math.hypot(ft,bt);if(Wt<3.6)continue;const Tt=(K[0]+tt[0])*.5,Ct=(K[1]+tt[1])*.5;if(Tt<-122||Tt>34||Ct<-75||Ct>92)continue;const jt=ft/Wt,Ot=bt/Wt,pe=bt/Wt,Gt=-ft/Wt,se=It(Tt,Ct),xe=Math.min(3,Math.max(1,Math.floor((Wt-1.2)/3.4)));for(let ee=0;ee<xe;ee++){const Ht=(ee+.5)/xe,Ae=kt(K[0],tt[0],Ht),$t=kt(K[1],tt[1],Ht),oe=It(Ae,$t);y2(t,o,Ae,$t,jt,Ot,pe,Gt,oe+1.05,1.05,1.2,!0),h.floors>=2&&y2(t,o,Ae,$t,jt,Ot,pe,Gt,oe+3.95,1.05,1.2,!0)}Wt>5&&N===0&&ya(t.base.timberDark,t.base.ceramicWhite,o,K[0]+jt*.75,K[1]+Ot*.75,jt,Ot,pe,Gt,se+1.55,.24,.18,.025)}if(T){const N=$[0],K=$[1],tt=K[0]-N[0],ft=K[1]-N[1],bt=Math.hypot(tt,ft)||1,Wt=tt/bt,Tt=ft/bt,Ct=ft/bt,jt=-tt/bt;{const Ot=kt(N[0],K[0],.84),pe=kt(N[1],K[1],.84),Gt=It(Ot,pe),se=1.02,xe=2.08;Vt(i,Ot+Ct*.02,pe+jt*.02,Wt,Tt,se+.08,.04,Gt-.05,Gt+xe+.04),Vt(u,Ot+Ct*.036,pe+jt*.036,Wt,Tt,se,.04,Gt,Gt+xe);for(const ee of[-.46,0,.46])Vt(m,Ot+Wt*(ee*se)+Ct*.056,pe+Tt*(ee*se)+jt*.056,Wt,Tt,.045,.018,Gt+.02,Gt+xe-.02);Vt(f,Ot-Wt*.36+Ct*.068,pe-Tt*.36+jt*.068,Wt,Tt,.03,.035,Gt+.98,Gt+1.12),ya(t.base.ironBlack,t.base.ceramicWhite,o,Ot-Wt*.72,pe-Tt*.72,Wt,Tt,Ct,jt,Gt+1.56,.22,.16,.02),Vt(i,Ot-Wt*.72+Ct*.08,pe-Tt*.72+jt*.08,Wt,Tt,.14,.14,Gt+1.78,Gt+2.04)}{const Ot=kt(N[0],K[0],.48),pe=kt(N[1],K[1],.48);Fa(t,o,Ot,pe,Wt,Tt,Ct,jt,It(Ot,pe)+1.02,1.56,1.16,.16);const Gt=kt(N[0],K[0],.16),se=kt(N[1],K[1],.16);Fa(t,o,Gt,se,Wt,Tt,Ct,jt,It(Gt,se)+1.04,.9,1.08,.24)}{const Ot=kt(N[0],K[0],.52)-Ct*1.4,pe=kt(N[1],K[1],.52)-jt*1.4,Gt=2.45;Vt(e,Ot,pe,Wt,Tt,3.6,3.2,W-.1,W+Gt,j),Vt(s,Ot,pe,Wt,Tt,3.3,2.9,W-.1,W+Gt-.08,j),Vt(e,Ot,pe,Wt,Tt,3.74,3.34,W+Gt,W+Gt+.07,j),Fa(t,o,Ot+Ct*1.6,pe+jt*1.6,Wt,Tt,Ct,jt,W+.72,.78,1.02,.32)}if($.length>=8){const Ot=$[7],pe=$[0],Gt=pe[0]-Ot[0],se=pe[1]-Ot[1],xe=Math.hypot(Gt,se)||1,ee=Gt/xe,Ht=se/xe,Ae=se/xe,$t=-Gt/xe,oe=(Ot[0]+pe[0])*.5,qe=(Ot[1]+pe[1])*.5;Fa(t,o,oe,qe,ee,Ht,Ae,$t,It(oe,qe)+1.05,1.15,1.12,.22)}}if(R)for(let N=0;N<$.length;N++){const K=$[N],tt=$[(N+1)%$.length],ft=tt[0]-K[0],bt=tt[1]-K[1],Wt=Math.hypot(ft,bt);if(Wt<3)continue;const Tt=ft/Wt,Ct=bt/Wt,jt=bt/Wt,Ot=-ft/Wt;if(jt<.25&&Ot>-.25)continue;const pe=(K[0]+tt[0])*.5,Gt=(K[1]+tt[1])*.5,se=It(pe,Gt);Fa(t,o,pe,Gt,Tt,Ct,jt,Ot,se+3.85,1.05,1.18,.24)}if(G){const N=wa.southGableWall,[K,tt]=N.wallStart,[ft,bt]=N.wallEnd,Wt=ft-K,Tt=bt-tt,Ct=Math.hypot(Wt,Tt)||1,jt=Wt/Ct,Ot=Tt/Ct,pe=Tt/Ct,Gt=-Wt/Ct,se=-pe,xe=-Gt,ee=o(t.base.painted),Ht=N.window,Ae=kt(K,ft,Ht.t),$t=kt(tt,bt,Ht.t),oe=It(Ae,$t),qe=Ht.width*.5,Fe=oe+Ht.sillHeight,Le=oe+Ht.springHeight,Qt=Ht.archTopHeight-Ht.springHeight,Ut=10;for(let wt=0;wt<Ut;wt++){const Et=-qe+Ht.width*wt/Ut,Nt=-qe+Ht.width*(wt+1)/Ut,Rt=(Et+Nt)*.5,Ft=Nt-Et+.004,ne=Rt/qe,te=Le+Qt*Math.sqrt(Math.max(0,1-ne*ne));Vt(l,Ae+jt*Rt+pe*.015,$t+Ot*Rt+Gt*.015,jt,Ot,Ft,.03,Fe+.01,te);const re=qe+.07,me=Rt/re,le=Le+(Qt+.08)*Math.sqrt(Math.max(0,1-me*me));Vt(e,Ae+jt*Rt+pe*.025,$t+Ot*Rt+Gt*.025,jt,Ot,Ft+.012,.05,te,le)}Vt(e,Ae+pe*.045,$t+Gt*.045,jt,Ot,Ht.width+.14,.09,Fe-.05,Fe+.01);const it=Ht.grilleDepth,Mt=Le+.04;for(let wt=0;wt<Ht.verticalBars;wt++){const Et=kt(-qe,qe,wt/(Ht.verticalBars-1)),Nt=Ae+jt*Et+pe*it,Rt=$t+Ot*Et+Gt*it;Kt(i,e0(Nt,Fe+.01,Rt),e0(Nt,Mt,Rt),.01,.01,6)}for(let wt=0;wt<Ht.horizontalBars;wt++){const Et=kt(Fe+.06,Mt-.06,wt/(Ht.horizontalBars-1));Kt(i,e0(Ae-jt*(qe+.015)+pe*it,Et,$t-Ot*(qe+.015)+Gt*it),e0(Ae+jt*(qe+.015)+pe*it,Et,$t+Ot*(qe+.015)+Gt*it),.011,.011,6)}for(const wt of[-1,1])for(const Et of[Fe+.12,Mt-.1]){const Nt=Ae+jt*(wt*qe),Rt=$t+Ot*(wt*qe);Kt(i,e0(Nt,Et,Rt),e0(Nt+pe*it,Et,Rt+Gt*it),.009,.009,5)}{const wt=kt(K,ft,.91),Et=kt(tt,bt,.91),Nt=It(wt,Et),Rt=Nt+.44,Ft=Nt+1.04;Vt(ee,wt+pe*.011,Et+Gt*.011,jt,Ot,.44,.022,Rt-.01,Ft+.01),Vt(i,wt+pe*.014,Et+Gt*.014,jt,Ot,.38,.024,Rt+.025,Ft-.025),Vt(ee,wt+pe*.018,Et+Gt*.018,jt,Ot,.35,.028,Rt+.038,Ft-.038),Vt(f,wt-jt*.12+pe*.033,Et-Ot*.12+Gt*.033,jt,Ot,.03,.01,(Rt+Ft)*.5-.028,(Rt+Ft)*.5+.028)}{const wt=N.downpipe,Et=kt(K,ft,wt.t)+pe*wt.offsetFromWall,Nt=kt(tt,bt,wt.t)+Gt*wt.offsetFromWall,Rt=It(Et,Nt);Kt(ee,e0(Et,Rt+wt.bottomHeight,Nt),e0(Et,Rt+wt.topHeight,Nt),wt.radius,wt.radius,10),Kt(ee,e0(Et,Rt+wt.topHeight-.1,Nt),e0(Et,Rt+wt.topHeight+.02,Nt),wt.radius*1.15,wt.radius*1.55,10);for(const Ft of[.14,.52,.88]){const ne=Rt+kt(wt.bottomHeight,wt.topHeight,Ft);Kt(ee,e0(Et,ne-.015,Nt),e0(Et,ne+.015,Nt),wt.radius*1.18,wt.radius*1.18,10)}}for(let Et=0;Et<6;Et++){const Nt=[kt(K,ft,Et/6)+pe*.015,kt(tt,bt,Et/6)+Gt*.015],Rt=[kt(K,ft,(Et+1)/6)+pe*.015,kt(tt,bt,(Et+1)/6)+Gt*.015],Ft=It(Nt[0],Nt[1]),ne=It(Rt[0],Rt[1]);I0(d,Nt,Rt,.03,Ft-.06,Ft+.14,ne-.06,ne+.14,Math.min(Ft,ne))}{const wt=[K+se*.14,tt+xe*.14],Et=[ft+se*.14,bt+xe*.14];$0(e,wt,Et,.34,W+.06,W+.06,.14);const Nt=Math.floor((Ct-.6)/.22);for(let Rt=0;Rt<=Nt;Rt++){const Ft=.04+.92*(Rt/Math.max(1,Nt)),ne=kt(K,ft,Ft),te=kt(tt,bt,Ft);Kt(n,e0(ne+se*.24,W+.14,te+xe*.24),e0(ne+se*.95,W+.34,te+xe*.95),.085,.08,6)}}{const wt=kt(K,ft,.56)+se*1.15,Et=kt(tt,bt,.56)+xe*1.15,Nt=W-.05,Rt=W+1.08;Vt(e,wt,Et,jt,Ot,1.18,.64,Nt,Rt,j),Vt(s,wt,Et,jt,Ot,.9,.36,Nt,Rt-.08,j),Vt(e,wt,Et,jt,Ot,1.24,.7,Rt-.08,Rt+.04,j);const Ft=Rt+.04,ne=Ft+.36,te=.44,re=.52;Vt(i,wt,Et,jt,Ot,te*.62,re*.78,Ft,Ft+.22);const me=6;for(let le=0;le<me;le++){const he=le/me,Re=(le+1)/me,We=(he+Re)*.5,Zt=te*(1-We*.85),we=kt(Ft,ne,he),o0=kt(Ft,ne,Re)+.015;for(const s0 of[-1,1]){const m0=s0*(Zt*.5);Vt(n,wt+jt*m0,Et+Ot*m0,jt,Ot,.075,re,we,o0)}}Kt(n,e0(wt-se*(re*.52),ne+.02,Et-xe*(re*.52)),e0(wt+se*(re*.52),ne+.02,Et+xe*(re*.52)),.055,.055,6)}{const wt=P0(136.15,-1.9),Et=P0(139.55,-1.9),Nt=P0(136.15,-4.1),Rt=P0(139.55,-4.1),Ft=.44,ne=It(wt[0],wt[1]),te=It(Et[0],Et[1]),re=It(Nt[0],Nt[1]);I0(e,wt,Et,.28,ne-.35,ne+Ft,te-.35,te+Ft,Math.min(ne,te)),$0(e,wt,Et,.34,ne+Ft,te+Ft,.055),Mo(s,wt,Et,.28,ne-.35,ne+Ft,te-.35,te+Ft),I0(e,wt,Nt,.28,ne-.35,ne+Ft,re-.35,re+Ft,Math.min(ne,re)),$0(e,wt,Nt,.34,ne+Ft,re+Ft,.055),Mo(s,wt,Nt,.28,ne-.35,ne+Ft,re-.35,re+Ft);const me=Math.min(ne,te,re)+Ft-.04;Ko(g,g,[wt,Et,Rt,Nt],me-.35,me);const[le,he]=wa.junctionLantern.at,Re=It(le,he);Vt(e,le,he,jt,Ot,.54,.54,Re-.3,Re+Ft+.02,Re),Vt(c,le,he,jt,Ot,.28,.28,Re+Ft+.01,Re+Ft+.06);for(const We of[-.1,.1])for(const Zt of[-.1,.1]){const we=le+jt*We-Ot*Zt,o0=he+Ot*We+jt*Zt;Kt(f,e0(we,Re+Ft+.05,o0),e0(we,Re+Ft+.085,o0),.013,.013,6)}}}}}{const h=[-62.95,53.61],M=[-49.77,45.71],w=M[0]-h[0],S=M[1]-h[1],k=Math.hypot(w,S),z=w/k,x=S/k,b=x,P=-z,A=kt(h[0],M[0],.72),E=kt(h[1],M[1],.72),j=It(A,E),I=2.6,_=.55,G=j+2.05,T=.98;for(const Gt of[-1,1]){const se=A+z*(Gt*(T+.24))+b*(_*.5),xe=E+x*(Gt*(T+.24))+P*(_*.5);Vt(e,se,xe,z,x,.48,_,j-.3,j+3.2,j)}const R=10;for(let Gt=0;Gt<R;Gt++){const se=kt(-T,T,Gt/R),xe=kt(-T,T,(Gt+1)/R),ee=(se+xe)*.5,Ht=G+Math.sqrt(Math.max(0,T*T-ee*ee));Vt(e,A+z*ee+b*(_*.5),E+x*ee+P*(_*.5),z,x,xe-se+.02,_,Ht,j+3.2,j)}Vt(e,A+b*(_*.52),E+P*(_*.52),z,x,I+.14,_+.1,j+3.18,j+3.3,j),Vt(l,A+b*.06,E+P*.06,z,x,1.72,.05,j+.04,j+2.38),Vt(m,A+b*.09,E+P*.09,z,x,.07,.06,j+.04,j+2.38),Vt(m,A+b*.09,E+P*.09,z,x,1.8,.06,j+2.36,j+2.44);for(const Gt of[-1,1])Vt(m,A+z*(Gt*.88)+b*.09,E+x*(Gt*.88)+P*.09,z,x,.07,.06,j+.04,j+2.38);const D=kt(h[0],M[0],.48),W=kt(h[1],M[1],.48),C=It(D,W);Os(t,o,"oficinas-board",D,W,b,P,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[Gt,se,xe,ee]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Ht=kt(h[0],M[0],Gt),Ae=kt(h[1],M[1],Gt),$t=It(Ht,Ae);Vt(l,Ht+b*.03,Ae+P*.03,z,x,se-.14,.04,$t+xe+.06,$t+ee-.06),Vt(m,Ht+b*.05,Ae+P*.05,z,x,se,.06,$t+ee-.08,$t+ee),Vt(m,Ht+b*.05,Ae+P*.05,z,x,se,.06,$t+xe,$t+xe+.08);for(const oe of[-1,1])Vt(m,Ht+z*(oe*(se*.5-.04))+b*.05,Ae+x*(oe*(se*.5-.04))+P*.05,z,x,.08,.06,$t+xe,$t+ee);Vt(e,Ht+b*.16,Ae+P*.16,z,x,se+.36,.26,$t+ee+.04,$t+ee+.16,$t)}const F=[-49.37,46.04],V=[-45.29,43.53],$=V[0]-F[0],N=V[1]-F[1],K=Math.hypot($,N),tt=$/K,ft=N/K,bt=ft,Wt=-tt,Tt=kt(F[0],V[0],.5),Ct=kt(F[1],V[1],.5),jt=It(Tt,Ct);Vt(l,Tt+bt*.04,Ct+Wt*.04,tt,ft,1.45,.05,jt+.05,jt+2.25),Vt(m,Tt+bt*.06,Ct+Wt*.06,tt,ft,1.55,.06,jt+2.22,jt+2.3),Vt(m,Tt+bt*.06,Ct+Wt*.06,tt,ft,.07,.06,jt+.05,jt+2.25),Os(t,o,"comunidad",Tt,Ct,bt,Wt,jt+2.86,2.45,.56,.03,t.base.timberDark,.02);const Ot=-47.6,pe=35.8;Vp(t,o,Ot,pe,-.45,-.89,It(Ot,pe)+.04)}{const h=ls.frame.origin,M=ls.frame.toward,w=c0(h,[M[0]-h[0],M[1]-h[1]]),S=(I,_)=>pt(w,I,-_),k=w.ax,z=w.az,x=.62,b=1.05,P=ls.wall.thickness,A=ls.wall.pierWidth,E=(I,_)=>{const[G,T]=S(I,_),R=It(G,T);Vt(s,G,T,k,z,A,A,R-.28,R+b,R),Vt(s,G,T,k,z,A+.06,A+.06,R+b,R+b+.05)},j=(I,_,G,T,R,D)=>{const W=S(I,_),C=S(G,T);if(Math.hypot(C[0]-W[0],C[1]-W[1])<.15)return;const F=It(W[0],W[1]),V=It(C[0],C[1]);I0(s,W,C,D,F-.28,F+R,V-.28,V+R,Math.min(F,V)),$0(s,W,C,D+.05,F+R,V+R,.05)};for(const I of ls.patios){const _=I.kind==="verge",G=_?ls.wall.vergeHeight:x,T=_?ls.wall.vergeThickness:P,R="gate"in I&&Array.isArray(I.gate)?I.gate:null;if(R){const[D,W]=R;D-I.s0>.35&&j(I.s0,I.oFront,D-A*.4,I.oFront,G,T),I.s1-W>.35&&j(W+A*.4,I.oFront,I.s1,I.oFront,G,T),E(D,I.oFront),E(W,I.oFront);const C=S(D+A*.45,I.oFront),F=S(W-A*.45,I.oFront),V=Math.min(It(C[0],C[1]),It(F[0],F[1]));if(Math.hypot(F[0]-C[0],F[1]-C[1])>.3){I0(m,C,F,.045,V+.22,V+.29),I0(m,C,F,.045,V+.78,V+.85);const N=7;for(let K=0;K<N;K++){const tt=(K+.5)/N,ft=kt(C[0],F[0],tt),bt=kt(C[1],F[1],tt);Vt(u,ft,bt,k,z,.065,.032,V+.06,V+.96)}}}else j(I.s0,I.oFront,I.s1,I.oFront,G,T);if(_||(E(I.s0,I.oFront),E(I.s1,I.oFront)),I.northWall&&j(I.s0,I.oFront,I.s0,I.oBack,x+.25,P),I.southWall&&j(I.s1,I.oFront,I.s1,I.oBack,x+.25,P),I.bench&&R){const D=R[0]>(I.s0+I.s1)*.5?I.s0+1.35:I.s1-1.35,[W,C]=S(D,I.oFront-.55),F=It(W,C);Vt(s,W,C,k,z,1.15,.42,F-.22,F+.46,F),Vt(v,W,C,k,z,1.18,.44,F+.46,F+.5)}}}}function Qp(t,o){const e=o(Rp());Up(t,o,e),$p(t,o),Op(t,o,e),Hp(t,o,e),Yp(t,o,e),Xp(t,o,e),Zp(t,o,e),Kp(t,o,e),Jp(t,o,e)}const nd=()=>Oe({key:"e1-clay",surface:rh+`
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
}`});function Is(t,o,e,s,r){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quad(o,e,s,r):t.quad(o,r,s,e)}function fc(t,o,e,s,r,n,a,d,l){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quadUV(o,e,s,r,n,a,d,l):t.quadUV(o,r,s,e,n,l,d,a)}function ga(t,o,e,s,r,n,a,d,l,m){const u=r1(o,e,r);u[0]*m[0]+u[1]*m[1]+u[2]*m[2]>=0?t.quadUV(o,e,s,r,n,a,d,l):t.quadUV(o,r,s,e,n,l,d,a)}function Z0(t,o,e,s){const[r,n,a,d]=o,m=(n[2]-r[2])*(d[0]-r[0])-(n[0]-r[0])*(d[2]-r[2])>=0?[r,n,a,d]:[r,d,a,n],u=Math.min(m[0][1],m[1][1],m[2][1],m[3][1]),v=s!==void 0?Math.min(s,u-.02):void 0;Vo(t,m,Math.max(.02,e),v)}function Ui(t,o,e,s,r,n,a){const d=(e[2]-o[2])*(s[0]-o[0])-(e[0]-o[0])*(s[2]-o[2]);if(Math.abs(d)<1e-8)return;const[l,m,u,v,i,c]=d>0?[o,e,s,r,n,a]:[o,s,e,r,a,n],f=r1(l,m,u),g=t.vertex(l,f,v[0],v[1]),p=t.vertex(m,f,i[0],i[1]),h=t.vertex(u,f,c[0],c[1]);t.tri(g,p,h)}function Pr(t,o,e,s){if(t.length<3)return[];const r=[],n=a=>s?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const d=t[a],l=t[(a+t.length-1)%t.length],m=n(d),u=n(l);if(m!==u){const v=d[o]-l[o],i=Math.abs(v)>1e-12?(e-l[o])/v:0,c=o===0?1:0,f=[0,0];f[o]=e,f[c]=l[c]+i*(d[c]-l[c]),r.push(f)}m&&r.push(d)}return r}function _o(t,o,e,s,r=[],n=(a,d)=>[a,d]){const a=g=>g.length>1&&g[0][0]===g[g.length-1][0]&&g[0][1]===g[g.length-1][1]?g.slice(0,-1):[...g],d=a(o);if(d.length<3)return;const l=r.map(a).filter(g=>g.length>=3),m=[...d,...l.flat()],u=Js.triangulateShape(d.map(([g,p])=>new R0(g,p)),l.map(g=>g.map(([p,h])=>new R0(p,h)))),[v,i]=sl(d),c=Math.floor(v/e)*e,f=Math.floor(i/e)*e;for(const[g,p,h]of u){const M=[m[g],m[p],m[h]],w=Math.min(M[0][0],M[1][0],M[2][0]),S=Math.max(M[0][0],M[1][0],M[2][0]),k=Math.min(M[0][1],M[1][1],M[2][1]),z=Math.max(M[0][1],M[1][1],M[2][1]),x=Math.floor((w-c)/e),b=Math.floor((S-c)/e),P=Math.floor((k-f)/e),A=Math.floor((z-f)/e);for(let E=x;E<=b;E++){const j=c+E*e,I=j+e;let _=Pr(M,0,j,!0);if(_=Pr(_,0,I,!1),!(_.length<3))for(let G=P;G<=A;G++){const T=f+G*e,R=T+e;let D=Pr(_,1,T,!0);if(D=Pr(D,1,R,!1),D.length<3)continue;const W=[D[0][0],s(D[0][0],D[0][1]),D[0][1]],C=n(D[0][0],D[0][1]);for(let F=1;F+1<D.length;F++){const V=D[F],$=D[F+1],N=[V[0],s(V[0],V[1]),V[1]],K=[$[0],s($[0],$[1]),$[1]];Ui(t,W,N,K,C,n(V[0],V[1]),n($[0],$[1]))}}}}}function Eo(t,o,e,s,r,n,a,d,l,m){const u=Math.max(1,Math.ceil(Math.abs(s-e)/a)),v=Math.max(1,Math.ceil(Math.abs(n-r)/d));for(let i=0;i<u;i++){const c=kt(e,s,i/u),f=kt(e,s,(i+1)/u);for(let g=0;g<v;g++){const p=kt(r,n,g/v),h=kt(r,n,(g+1)/v),[M,w]=pt(o,c,p),[S,k]=pt(o,c,h),[z,x]=pt(o,f,h),[b,P]=pt(o,f,p),A=[M,l(M,w),w],E=[S,l(S,k),k],j=[z,l(z,x),x],I=[b,l(b,P),P],_=m?m(c,p,M,w):[c,p],G=m?m(c,h,S,k):[c,h],T=m?m(f,h,z,x):[f,h],R=m?m(f,p,b,P):[f,p];fc(t,A,E,j,I,_,G,T,R)}}}function J1(t,o,e=!1){const s=[],r=e?t.length:t.length-1;let n=0;for(let a=0;a<r;a++){const d=t[a],l=t[(a+1)%t.length],m=Math.hypot(l[0]-d[0],l[1]-d[1]);if(m<1e-5)continue;const u=Math.max(1,Math.ceil(m/o));for(let v=0;v<u;v++){const i=v/u;s.push({p:[kt(d[0],l[0],i),kt(d[1],l[1],i)],s:n+m*i})}n+=m}return!e&&t.length>0&&s.push({p:t[t.length-1],s:n}),s}function Gc(t,o){const e=t.length,s=[];for(let r=0;r<e;r++){const n=t[o?(r-1+e)%e:Math.max(0,r-1)],a=t[r],d=t[o?(r+1)%e:Math.min(e-1,r+1)];let l=a[0]-n[0],m=a[1]-n[1];const u=Math.hypot(l,m);u>1e-6&&(l/=u,m/=u);let v=d[0]-a[0],i=d[1]-a[1];const c=Math.hypot(v,i);c>1e-6&&(v/=c,i/=c);let f=u>1e-6&&c>1e-6?l+v:c>1e-6?v:l,g=u>1e-6&&c>1e-6?m+i:c>1e-6?i:m;const p=Math.hypot(f,g)||1;f/=p,g/=p;const h=-g,M=f;let w=1;if(u>1e-6&&c>1e-6){const S=-m,k=l,z=h*S+M*k;w=z>.35?xo(1/z,1,1.4):1.4}s.push({nx:h,nz:M,scale:w})}return s}function z2(t,o,e,s,r,n,a,d=0,l){const m=J1(o,r,!1);if(m.length<2)return;const u=Gc(m.map(c=>c.p),!1),v=[];for(let c=0;c<=n;c++)v.push(kt(-e,s,c/n));const i=m.map((c,f)=>{const g=u[f];return v.map(p=>{const h=c.p[0]+g.nx*p*g.scale,M=c.p[1]+g.nz*p*g.scale;return[h,a(h,M),M]})});for(let c=0;c+1<i.length;c++){const f=m[c].s,g=m[c+1].s;for(let p=0;p<n;p++){const h=v[p],M=v[p+1];fc(t,i[c][p],i[c][p+1],i[c+1][p+1],i[c+1][p],[f,h],[f,M],[g,M],[g,h])}if(d>0){const p=l??t,h=i[c][0],M=i[c+1][0],w=u[c],S=[-w.nx,0,-w.nz];ga(p,[h[0],h[1]-d,h[2]],[M[0],M[1]-d,M[2]],M,h,[f,0],[g,0],[g,d],[f,d],S);const k=i[c][n],z=i[c+1][n],x=[w.nx,0,w.nz];ga(p,[k[0],k[1]-d,k[2]],[z[0],z[1]-d,z[2]],z,k,[f,0],[g,0],[g,d],[f,d],x)}}}function sd(t,o){const e=o.length;if(e<3)return;const s=o.map(({left:r,right:n,base:a,top:d})=>{const l=Math.max(d,a+.04);return[[r[0],a,r[1]],[r[0],l,r[1]],[n[0],l,n[1]],[n[0],a,n[1]]]});for(let r=0;r<e;r++){const n=s[r],a=s[(r+1)%e];for(let d=0;d<4;d++){const l=(d+1)%4;t.quad(n[d],n[l],a[l],a[d])}}}function Sn(t,o,e,s,r,n,a,d=.85){const l=J1(o,d,a);if(l.length<(a?3:2))return;const m=l.map(c=>c.p),u=Gc(m,a),v=e*.5,i=m.map((c,f)=>{const g=u[f],p=g.nx*v*g.scale,h=g.nz*v*g.scale,M=[c[0]-p,c[1]-h],w=[c[0]+p,c[1]+h],S=n(M[0],M[1]),k=n(w[0],w[1]),z=Math.min(S,k)-r,x=Math.max(Math.max(S,k)+s,z+.04);return{left:M,right:w,base:z,top:x}});a?sd(t,i):Pa(t,i)}function S2(t,o,e,s,r,n){for(let a=0;a<n;a++){const d=a/n*Math.PI*2,l=(a+1)/n*Math.PI*2,m=Math.cos(d),u=Math.sin(d),v=Math.cos(l),i=Math.sin(l);for(let c=0;c+1<r.length;c++){const[f,g]=r[c],[p,h]=r[c+1];if(Math.hypot(p-f,h-g)<1e-5)continue;const M=[o+f*m,e+g,s+f*u],w=[o+p*m,e+h,s+p*u],S=[o+p*v,e+h,s+p*i],k=[o+f*v,e+g,s+f*i];if(f<1e-5&&p>1e-5){const z=r1(M,S,w),x=t.vertex(M,z,0,g),b=t.vertex(S,z,l*p,h),P=t.vertex(w,z,d*p,h);t.tri(x,b,P)}else if(p<1e-5&&f>1e-5){const z=r1(M,w,k),x=t.vertex(M,z,d*f,g),b=t.vertex(w,z,0,h),P=t.vertex(k,z,l*f,g);t.tri(x,b,P)}else t.quadUV(M,w,S,k,[d*f,g],[d*p,h],[l*p,h],[l*f,g])}}}function P2(t,o,e,s,r,n){const a=[0,1,0],d=t.vertex([o,e,s],a,o,s),l=t.vertexCount;for(let m=0;m<n;m++){const u=m/n*Math.PI*2,v=o+Math.cos(u)*r,i=s+Math.sin(u)*r;t.vertex([v,e,i],a,v,i)}for(let m=0;m<n;m++){const u=(m+1)%n;t.tri(d,l+u,l+m)}}function Wo(t){const o=K2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function ui(t,o){const e=Bo(t)<0,s=Gc(t,!0),r=e?-1:1;return t.map((n,a)=>[n[0]+s[a].nx*o*r*s[a].scale,n[1]+s[a].nz*o*r*s[a].scale])}function Nn(t,o,e,s,r){const n=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(n.length<3)return;const a=Bo(n)<0,d=J1(n,e,!0),l=d.length;for(let m=0;m<l;m++){const u=d[m].p,v=d[(m+1)%l].p,i=v[0]-u[0],c=v[1]-u[1],f=Math.hypot(i,c);if(f<1e-5)continue;const g=a?1:-1,p=[-c/f*g,0,i/f*g],h=s(u[0],u[1]),M=s(v[0],v[1]),w=d[m].s,S=m+1<l?d[m+1].s:w+f;ga(t,[u[0],h-r,u[1]],[v[0],M-r,v[1]],[v[0],M,v[1]],[u[0],h,u[1]],[w,0],[S,0],[S,r],[w,r],p)}}function tu(t,o,e){if(B0(t,o,e))return 0;let s=1/0;const r=e.length;for(let n=0;n<r;n++){const a=e[n],d=e[(n+1)%r];s=Math.min(s,Xs(t,o,a[0],a[1],d[0],d[1]))}return s}function eu(t){const[o,e]=vs(t,0),s=Zs.cx,r=Zs.cz;for(let n=0;n+1<$s.length;n++){const[a,d]=$s[n],[l,m]=$s[n+1],u=l-a,v=m-d,i=s*v-r*u;if(Math.abs(i)<1e-9)continue;const c=((a-o)*v-(d-e)*u)/i,f=((a-o)*r-(d-e)*s)/i;if(f>=-1e-4&&f<=1+1e-4)return c}return 8}function ou(t,o,e){const s=nd(),r=Y1.every(([n,a])=>Number.isFinite(n)&&Number.isFinite(a))?Y1:hs.centreRowPalms.items.map(n=>n.at);{const n=o(s),a=o(t.base.junctionStone),d=o(t.base.ironBlack),l=o(t.concrete),m=o(t.base.lawn),u=w=>w<=134.58?-.95:w<=135.8?kt(-.95,-2.18,Yn(134.58,135.8,w)):w<=140.1?-2.18:kt(-2.18,-2.02,Yn(140.1,140.5,w)),v=w=>w<=134?.95:w<=135.8?kt(.95,2.02,Yn(134,135.8,w)):w<=140.1?2.02:kt(2.02,1.9,Yn(140.1,140.5,w)),i=w=>kt(0,.006,Yn(123,124.2,w)),c=(w,S,k=0)=>{const[z,x]=P0(w,S);return[z,It(z,x)+k,x]},f=[],g=(w,S,k)=>{const z=Math.max(1,Math.ceil((S-w)/k));for(let x=0;x<z;x++)f.push(kt(w,S,x/z))};g(123,134,.5),g(134,134.58,.3),g(134.58,135.8,.3),g(135.8,140.1,.45),g(140.1,140.5,.25),f.push(140.5);for(let w=0;w+1<f.length;w++){const S=f[w],k=f[w+1],z=u(S),x=v(S),b=u(k),P=v(k),A=i(S),E=i(k),j=[z,z*.5,0,x*.5,x],I=[b,b*.5,0,P*.5,P];for(let D=0;D<4;D++)Is(n,c(S,j[D],A),c(S,j[D+1],A),c(k,I[D+1],E),c(k,I[D],E));const _=c(S,z,A),G=c(k,b,E),T=c(S,x,A),R=c(k,P,E);n.quad([G[0],G[1]-.45,G[2]],[_[0],_[1]-.45,_[2]],_,G),n.quad([T[0],T[1]-.45,T[2]],[R[0],R[1]-.45,R[2]],R,T)}{const S=i(140.5),k=c(140.5,u(140.5),S),z=c(140.5,v(140.5),S);n.quad([z[0],z[1]-.45,z[2]],[k[0],k[1]-.45,k[2]],k,z)}const p=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const w of p)for(let S=0;S<w.segs;S++){const k=kt(w.o0,w.o1,S/w.segs),z=kt(w.o0,w.o1,(S+1)/w.segs);Z0(a,[c(w.s0,k,.011),c(w.s0,z,.011),c(w.s1,z,.011),c(w.s1,k,.011)],.04)}const h=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const w of h){const S=w.ls*.5,k=w.lo*.5;Z0(d,[c(w.s-S,w.o-k,.012),c(w.s-S,w.o+k,.012),c(w.s+S,w.o+k,.012),c(w.s+S,w.o-k,.012)],.03);const z=S-.035,x=k-.035,b=w.kind==="concrete"?l:d,P=w.kind==="concrete"?.015:.014;Z0(b,[c(w.s-z,w.o-x,P),c(w.s-z,w.o+x,P),c(w.s+z,w.o+x,P),c(w.s+z,w.o-x,P)],.025)}const M=(w,S,k,z,x,b)=>{for(let P=0;P<x;P++){const A=kt(w,S,P/x),E=kt(w,S,(P+1)/x);for(let j=0;j<b;j++){const I=kt(k,z,j/b),_=kt(k,z,(j+1)/b);Is(m,c(A,I,.004),c(A,_,.004),c(E,_,.004),c(E,I,.004))}}};M(123,125.95,-4.85,-.95,4,4),M(125.95,134.58,-11.45,-.95,10,10)}{const n=o(s),a=o(t.base.painted),d=o(t.base.junctionStone),l=o(t.base.lawn),m=o(t.plaster);z2(n,$s,.95,.95,1,2,(M,w)=>It(M,w)+.003,.45,m);for(const M of k3.flights){if(M.id==="picasso-path-cervantes-steps")continue;const w=M.foot,S=M.toward,k=c0(w,[S[0]-w[0],S[1]-w[1]]),z=0,x=M.risers,[b,P]=pt(k,z,0),[A,E]=pt(k,M.end,0),j=It(b,P),I=It(A,E),_=Math.max(.05,I-j),G=Math.min(j,I)-.25,T=-.95,R=M.across[1],D=(N,K,tt)=>{const[ft,bt]=pt(k,N,K);return[ft,tt,bt]};if(x[0]>z+.02){const N=j+.006;Z0(n,[D(z,T,N),D(z,R,N),D(x[0],R,N),D(x[0],T,N)],.032,N-.032),Z0(a,[D(z,T,N-.032),D(z,R,N-.032),D(x[0],R,N-.032),D(x[0],T,N-.032)],.1,G)}x.forEach((N,K)=>{const tt=K+1<x.length?x[K+1]:M.end,[ft,bt]=pt(k,tt,(T+R)*.5),Wt=j+_*(K+1)/x.length+.008,Tt=K+1===x.length?I+.008:Math.max(Wt,It(ft,bt)+.008),Ct=Tt-.032;Z0(a,[D(N,T,Ct),D(N,R,Ct),D(tt,R,Ct),D(tt,T,Ct)],.1,G);const jt=Math.min(N+.085,tt);Z0(d,[D(N,T,Tt),D(N,R,Tt),D(jt,R,Tt),D(jt,T,Tt)],.032,Ct),tt>jt+.005&&Z0(n,[D(jt,T,Tt),D(jt,R,Tt),D(tt,R,Tt),D(tt,T,Tt)],.032,Ct)});const W=R,C=.95,F=8,V=Math.max(.1,M.end-z),$=N=>{const K=xo((N-z)/V,0,1),[tt,ft]=pt(k,N,(W+C)*.5),bt=kt(j,I,K);return K<=.001||K>=.999?bt+.006:Math.max(bt,It(tt,ft))+.008};for(let N=0;N<F;N++){const K=kt(z,M.end,N/F),tt=kt(z,M.end,(N+1)/F),ft=$(K),bt=$(tt);Z0(n,[D(K,W,ft),D(K,C,ft),D(tt,C,bt),D(tt,W,bt)],.038),Z0(a,[D(K,W,ft-.038),D(K,C,ft-.038),D(tt,C,bt-.038),D(tt,W,bt-.038)],.1,G)}}const{offset:u,thickness:v,coping:i,below:c}=D1.wall,f=D1.lawnBelowPath;for(const[M,w]of D1.spans){const S=Math.max(2,Math.ceil((w-M)/1)),k=Array.from({length:S+1},(z,x)=>{const b=kt(M,w,x/S),P=eu(b),A=vs(b,P),E=vs(b,u),j=vs(b,u+v),I=vs(b,Math.max(u+v+.3,P-.95)),_=It(A[0],A[1])-f,G=It(E[0],E[1]),T=Math.min(G,_)-c,R=Math.max(_,G+.08)+i;return{outer:E,inner:j,edge:I,lawnY:_,footY:T,wallTopY:R}});Pa(m,k.map(z=>({left:z.outer,right:z.inner,base:z.footY,top:z.wallTopY})));for(let z=0;z+1<k.length;z++){const x=k[z],b=k[z+1],P=[(x.inner[0]+x.edge[0])*.5,(x.inner[1]+x.edge[1])*.5],A=[(b.inner[0]+b.edge[0])*.5,(b.inner[1]+b.edge[1])*.5];Is(l,[x.inner[0],x.lawnY,x.inner[1]],[P[0],x.lawnY,P[1]],[A[0],b.lawnY,A[1]],[b.inner[0],b.lawnY,b.inner[1]]),Is(l,[P[0],x.lawnY,P[1]],[x.edge[0],x.lawnY,x.edge[1]],[b.edge[0],b.lawnY,b.edge[1]],[A[0],b.lawnY,A[1]])}for(const z of[k[0],k[k.length-1]]){const x=J1([z.inner,z.edge],1,!1).map(P=>P.p),b=Gc(x,!1);Pa(m,x.map((P,A)=>{const E=b[A].nx*.09,j=b[A].nz*.09,I=Math.min(It(P[0],P[1]),z.lawnY)-c;return{left:[P[0]-E,P[1]-j],right:[P[0]+E,P[1]+j],base:I,top:Math.max(z.lawnY+i,I+.08)}}))}}const g=Wo("picasso-west-lawn-strip");_o(l,g,1.5,(M,w)=>It(M,w)+.04),Sn(m,g,.12,.06,.45,It,!0,1);const p=Wo("picasso-west-brick-path"),h=o(t.base.terracotta);_o(h,p,1.5,(M,w)=>It(M,w)+.012),Nn(h,p,1.5,(M,w)=>It(M,w)+.012,.45);{const M=[p[1],p[2],p[3]],w=o(t.concrete),S=o(t.base.pot);Sn(w,M,.18,.018,.22,It,!1,.8);const k=.09,z=.11,x=.094;for(let b=0;b+1<M.length;b++){const P=M[b],A=M[b+1],E=Math.hypot(A[0]-P[0],A[1]-P[1]);if(E<.05)continue;const j=c0(P,[A[0]-P[0],A[1]-P[1]]),I=Math.max(1,Math.floor(E/z));for(let _=0;_<I;_++){const G=(_+.5)*(E/I)-x*.5,T=G+x,R=(D,W)=>{const[C,F]=pt(j,D,W);return[C,It(C,F)+.03,F]};Z0(S,[R(G,-k),R(G,k),R(T,k),R(T,-k)],.06)}}}}{const n=o(t.asphalt),a=o(t.asphaltStripe),d=o(t.disabledBlue),l=o(t.concrete),m=o(t.plaster),u=o(t.base.soil),v=o(t.base.lawn),i=o(t.base.terracotta);_o(n,t1,2,(E,j)=>It(E,j)),Nn(n,t1,2,(E,j)=>It(E,j),.45),_o(n,e1,2,(E,j)=>It(E,j)-.002),Nn(n,e1,2,(E,j)=>It(E,j)-.002,.45);const c=(E,j)=>It(E,j)+.016,f=.11;for(const[E,j]of[[2,74],[79,97.5]]){Eo(a,Zs,E,j,2.95-f*.5,2.95+f*.5,1.2,.2,c);const I=Math.round((j-E)/2.5);for(let _=0;_<=I;_++){const G=_===I?j:E+_*2.5;Eo(a,Zs,G-f*.5,G+f*.5,2.95-4.8,2.95,.2,1.2,c)}}const[g,p]=Do.centreRow.points,h=Math.hypot(p[0]-g[0],p[1]-g[1]),M=c0(g,[p[0]-g[0],p[1]-g[1]]),w=r.map(([E,j])=>ve(M,E,j)[0]),S=(E,j)=>w.some(I=>Math.abs(E-I)<j),k=Math.ceil(h/1);for(let E=0;E<k;E++){const j=kt(0,h,E/k),I=kt(0,h,(E+1)/k);S((j+I)*.5,.65)||Eo(a,M,j,I,-.06,.06,1,.2,c)}const z=Math.floor(h/2.5);for(let E=0;E<=z;E++){const j=Math.min(h,E*2.5);S(j,.85)||(Eo(a,M,j-f*.5,j+f*.5,-4.8,0,.2,1.2,c),Eo(a,M,j-f*.5,j+f*.5,0,4.8,.2,1.2,c))}const[x,b]=Do.southRow.points,P=c0(x,[b[0]-x[0],b[1]-x[1]]),A=[0,3.2,6.4,8.9,11.4,14];Eo(a,P,0,14,2.2-f*.5,2.2+f*.5,1,.2,c);for(const E of A)Eo(a,P,E-f*.5,E+f*.5,-2.5,2.2,.2,1.2,c);for(const[E,j]of[[0,3.2],[3.2,6.4]]){const I=(E+j)*.5,_=-.25,G=.68;Eo(d,P,I-G,I+G,_-G,_+G,G,G,c);const T=(C,F)=>It(C,F)+.02,R=.09;Eo(a,P,I-G-R,I+G+R,_-G-R,_-G,G,.1,T),Eo(a,P,I-G-R,I+G+R,_+G,_+G+R,G,.1,T),Eo(a,P,I-G-R,I-G,_-G,_+G,.1,G,T),Eo(a,P,I+G,I+G+R,_-G,_+G,.1,G,T);const D=(C,F)=>{const[V,$]=pt(P,I-C,_+F);return[V,T(V,$),$]},W=(C,F,V,$)=>{Is(a,D(C,V),D(F,V),D(F,$),D(C,$))};{const N=D(-.1,.34);for(let K=0;K<8;K++){const tt=K/8*Math.PI*2,ft=(K+1)/8*Math.PI*2,bt=D(-.1+Math.cos(tt)*.075,.34+Math.sin(tt)*.075),Wt=D(-.1+Math.cos(ft)*.075,.34+Math.sin(ft)*.075);Ui(a,N,bt,Wt,[N[0],N[2]],[bt[0],bt[2]],[Wt[0],Wt[2]])}}W(-.14,-.055,-.04,.23),W(-.08,.16,.07,.145),W(-.14,.21,-.06,.02),Is(a,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),W(.26,.4,-.34,-.265);{const N=115*Math.PI/180,K=348*Math.PI/180,tt=12;for(let ft=0;ft<tt;ft++){const bt=kt(N,K,ft/tt),Wt=kt(N,K,(ft+1)/tt),Tt=Math.cos(bt),Ct=Math.sin(bt),jt=Math.cos(Wt),Ot=Math.sin(Wt);Is(a,D(-.1+Tt*.14,-.17+Ct*.14),D(-.1+Tt*.22,-.17+Ct*.22),D(-.1+jt*.22,-.17+Ot*.22),D(-.1+jt*.14,-.17+Ot*.14))}}}{const G=V=>-.32*Math.sin(xo((V-1.5)/7,0,1)*Math.PI),T=V=>{const[$,N]=pt(P,V,1.95),K=It($,N)+.008,tt=2.38+G(V),ft=Math.max(tt+.92,3.28),[bt,Wt]=pt(P,V,tt),[Tt,Ct]=pt(P,V,ft),jt=Math.max(It(bt,Wt)+.28,It(Tt,Ct)+.16);return{yFoot:K,yTop:jt}},R=T(2.452),D=T(3.948),W=Math.min(R.yFoot,D.yFoot)-.14,C=(V,$,N,K)=>{const[tt,ft]=pt(P,V,$);return[tt,kt(K.yFoot,K.yTop,N),ft]},F=4;for(let V=0;V<F;V++){const $=V/F,N=(V+1)/F,K=kt(1.95,3.25,$),tt=kt(1.95,3.25,N);Z0(l,[C(2.452,K,$,R),C(2.452,tt,N,R),C(3.948,tt,N,D),C(3.948,K,$,D)],.14,W)}}{const[E,j]=wo.binYard.front,I=c0(E,[j[0]-E[0],j[1]-E[1]]);Eo(a,I,5.2,7.3,-2.35,-2.25,1,.1,c),Eo(a,I,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const j=dh,_=j-.24,[G,T]=tc,R=Array.from({length:36},(F,V)=>{const $=V/36*Math.PI*2,N=Math.cos($),K=Math.sin($),tt=[G+N*j,T+K*j],ft=[G+N*_,T+K*_],bt=It(tt[0],tt[1]),Wt=It(ft[0],ft[1]);return{left:tt,right:ft,base:Math.min(bt,Wt)-.12,top:Math.max(bt,Wt)+.18}});sd(m,R);const D=3,W=(F,V)=>{const $=V/36*Math.PI*2,N=G+Math.cos($)*F,K=T+Math.sin($)*F;return[N,It(N,K)+.14,K]},C=[G,It(G,T)+.14,T];for(let F=0;F<36;F++){const V=(F+1)%36,$=(_+.02)/D,N=W($,F),K=W($,V);Ui(u,C,K,N,[G,T],[K[0],K[2]],[N[0],N[2]]);for(let tt=1;tt<D;tt++){const ft=(_+.02)*tt/D,bt=(_+.02)*(tt+1)/D;Is(u,W(ft,F),W(bt,F),W(bt,V),W(ft,V))}}}for(const[E,j]of r){const I={ox:E,oz:j,ax:M.ax,az:M.az,cx:M.cx,cz:M.cz},_=.44,G=[pt(I,-_,-_),pt(I,_,-_),pt(I,_,_),pt(I,-_,_)];Sn(m,G,.12,.16,.1,It,!0,.5);const T=.4,R=It(E,j)+.13,D=(W,C)=>{const[F,V]=pt(I,W,C);return[F,R,V]};Z0(u,[D(-T,-T),D(-T,T),D(T,T),D(T,-T)],.14)}{const E=Wo("picasso-gatehouse-island"),j=Wo("picasso-gatehouse-lawn");_o(i,E,1.5,(_,G)=>It(_,G)+.15),Sn(m,E,.18,.165,.12,It,!0,.8),_o(v,j,1.2,(_,G)=>It(_,G)+.195),Sn(m,j,.14,.215,.08,It,!0,.8);const I=Wo("picasso-entry-planter");_o(u,I,1,(_,G)=>It(_,G)+.22),Sn(m,I,.18,.25,.12,It,!0,.7)}}{const n=o(t.azulejo),a=o(t.base.terracotta),d=o(t.plaster),l=o(t.base.soil),m=o(t.gravel),u=o(t.base.coping),v=o(t.base.poolTile),[i,c]=Do.southRow.points,f=c0(i,[c[0]-i[0],c[1]-i[1]]),g=[-f.cx,0,-f.cz],p=-1.2,h=2.45,M=3.95,w=13.4,S=G=>{const T=xo((G-1.5)/7,0,1);return-.32*Math.sin(T*Math.PI)},k=G=>{const T=2.38+S(G),R=T+.44,D=Math.max(R+.48,3.28),[W,C]=pt(f,G,T),[F,V]=pt(f,G,R),[$,N]=pt(f,G,D),K=It(W,C),tt=Math.max(K+.28,It($,N)+.16),ft=(K+tt)*.5;return{c1:T,c2:R,c3:D,x1:W,z1:C,x2:F,z2:V,x3:$,z3:N,y0:K,y1:ft,y2:tt}},z=[[p,h,8],[M,w,20]];for(const[G,T,R]of z){for(let D=0;D<R;D++){const W=kt(G,T,D/R),C=kt(G,T,(D+1)/R),F=k(W),V=k(C);ga(n,[F.x1,F.y0-.02,F.z1],[V.x1,V.y0-.02,V.z1],[V.x1,V.y1-.025,V.z1],[F.x1,F.y1-.025,F.z1],[W,0],[C,0],[C,.154],[W,.154],g);const[$,N]=pt(f,W,F.c1-.02),[K,tt]=pt(f,C,V.c1-.02);Z0(a,[[$,F.y1,N],[F.x2,F.y1,F.z2],[V.x2,V.y1,V.z2],[K,V.y1,tt]],.032),ga(n,[F.x2,F.y1,F.z2],[V.x2,V.y1,V.z2],[V.x2,V.y2-.025,V.z2],[F.x2,F.y2-.025,F.z2],[W,0],[C,0],[C,.154],[W,.154],g);const[ft,bt]=pt(f,W,F.c2-.02),[Wt,Tt]=pt(f,C,V.c2-.02);Z0(a,[[ft,F.y2,bt],[F.x3,F.y2,F.z3],[V.x3,V.y2,V.z3],[Wt,V.y2,Tt]],.035)}for(const[D,W]of[[G,G+.06],[T-.06,T]]){const C=k(D),F=k(W),V=Math.min(C.y0,F.y0)-.14,$=(N,K,tt)=>{const[ft,bt]=pt(f,N,K);return[ft,tt,bt]};Z0(d,[$(D,C.c1+.004,C.y1-.025),$(D,C.c2+.004,C.y1-.025),$(W,F.c2+.004,F.y1-.025),$(W,F.c1+.004,F.y1-.025)],.12,V),Z0(d,[$(D,C.c2+.004,C.y2-.025),$(D,C.c3,C.y2-.025),$(W,F.c3,F.y2-.025),$(W,F.c2+.004,F.y2-.025)],.14,V)}}const x=on.parterre.corners,b=Wo("picasso-formal-garden-courtyard"),[P]=ve(f,Zn[0][0],Zn[0][1]),[A]=ve(f,Zn[1][0],Zn[1][1]),E=[pt(f,P,3.25),pt(f,A,3.25),b[1],b[0],b[10],b[9],Zn[3],Zn[4]],j=(G,T)=>{const[R,D]=ve(f,G,T),W=It(G,T);if(R>=p-.5&&R<=w+.5&&D<5.65){const C=k(xo(R,p,w)),F=Math.max(.02,C.y2-It(C.x3,C.z3));return W+kt(F,.02,Yn(3.25,5.65,D))}return W+.02};_o(a,E,1.8,j),Nn(a,E,1.8,j,.45),_o(a,b,1.8,(G,T)=>It(G,T)+.02,[x]),Nn(a,b,1.8,(G,T)=>It(G,T)+.02,.45);const I=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Sn(d,I,.2,.24,.12,It,!0,.7),_o(l,ui(I,.08),1,(G,T)=>It(G,T)+.18);const _=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Sn(d,_,.2,.24,.12,It,!0,.7),_o(l,ui(_,.08),1,(G,T)=>It(G,T)+.18),Sn(d,x,on.parterre.kerb.width,on.parterre.kerb.height,.14,It,!0,.9),_o(m,ui(x,on.parterre.kerb.width*.45),1.5,(G,T)=>It(G,T)+.04);{const{centre:G,outerRadius:T,rimHeight:R,tierHeight:D}=on.parterre.fountain,[W,C]=G,F=It(W,C)+.04,V=T-.2,$=[[T+.04,-.1],[T,R-.06],[T+.05,R-.05],[T+.05,R],[V-.02,R],[V-.02,R-.06],[V,R-.06],[V,.08]];S2(u,W,F,C,$,32),P2(v,W,F+R-.08,C,V-.01,32),S2(u,W,F,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),P2(v,W,F+.92,C,.56,24)}}{const n=o(t.asphalt),a=o(t.concrete),d=o(t.laneConcrete),l=o(t.base.junctionStone),m=o(t.base.ironBlack),u=o(t.castIronGrate),v=o(t.base.terracotta),i=[Jr[0],...Kr];z2(n,i,3.2,3.2,1.5,4,It,.45),Eo(n,dn,0,24,-12,-3,2,2.25,(w,S)=>It(w,S)-.005,(w,S,k,z)=>[k,z]);const c=Wo("picasso-hotel-apron");_o(n,c,2,(w,S)=>It(w,S)-.004),Nn(n,c,2,(w,S)=>It(w,S)-.004,.45);const f=Wo("picasso-beach-road-forecourt");_o(n,f,2,(w,S)=>It(w,S)-.004),Nn(n,f,2,(w,S)=>It(w,S)-.004,.45);{const w=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],S=(k,z)=>{const[x]=O1(k,z),[b,P]=lo(xo(x,24,68),7.2);return Math.min(It(k,z),It(b,P)+.08)-.007};_o(n,w,1.5,S),Nn(n,w,1.5,S,.55)}const g=Wo("picasso-service-pavement");_o(a,g,1.2,(w,S)=>It(w,S)+.12),Nn(a,g,1.2,(w,S)=>It(w,S)+.12,.48);const p=[g[0],g[14],g[13],g[12]];Sn(l,p,.14,.125,.45,It,!1,.8);{const w=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],S=[];for(let x=0;x+1<w.length;x++){const[b,P,A,E]=w[x],[j,I,_,G]=w[x+1],T=Math.max(2,Math.ceil((j-b)/1.4));for(let R=0;R<T;R++){const D=R/T,W=(R+1)/T,C=kt(b,j,D),F=kt(b,j,W),V=kt(P,I,D),$=kt(P,I,W),N=kt(A,_,D),K=kt(A,_,W),tt=It(...lo(C,V))+kt(E,G,D),ft=It(...lo(F,$))+kt(E,G,W),[bt,Wt]=lo(C,V),[Tt,Ct]=lo(F,$),[jt,Ot]=lo(C,N),[pe,Gt]=lo(F,K);x===0&&R===0&&S.push([bt,Wt]),S.push([Tt,Ct]),Z0(a,[[jt,tt,Ot],[bt,tt,Wt],[Tt,ft,Ct],[pe,ft,Gt]],.52)}}Sn(l,S,.14,.09,.48,It,!1,.8);const k=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],z=[];for(let x=0;x+1<k.length;x++){const b=k[x],P=k[x+1],A=Math.hypot(P[0]-b[0],P[1]-b[1]);if(A<.05)continue;const E=c0(b,[P[0]-b[0],P[1]-b[1]]),j=Math.max(2,Math.ceil(A/1.4));for(let I=0;I<j;I++){const _=kt(0,A,I/j),G=kt(0,A,(I+1)/j),[T,R]=pt(E,_,-.78),[D,W]=pt(E,G,-.78),[C,F]=pt(E,_,.3),[V,$]=pt(E,G,.3),N=It(T,R)+.06,K=It(D,W)+.06;I===0&&z.push([T,R]),z.push([D,W]),Z0(a,[[C,N,F],[T,N,R],[D,K,W],[V,K,$]],.52)}}Sn(l,z,.14,.07,.48,It,!1,.8)}{const w=wo.binStoreDetails.street.ramp,S=.13,k=S+w.width,z=4,x=(b,P,A)=>{const[E,j]=lo(b,P);return[E,It(E,j)+A,j]};for(let b=0;b<z;b++){const P=kt(w.to,w.from,b/z),A=kt(w.to,w.from,(b+1)/z),E=kt(.01,w.rise,b/z),j=kt(.01,w.rise,(b+1)/z);Z0(a,[x(P,k,E),x(P,S,E),x(A,S,j),x(A,k,j)],.14)}Z0(a,[x(0,k,w.rise),x(0,S,w.rise),x(1.55,S,w.rise),x(1.55,k,w.rise)],.14)}const h=Wo("picasso-beach-lane-concrete");_o(a,h,1.6,(w,S)=>It(w,S)-.008),Nn(a,h,1.6,(w,S)=>It(w,S)-.008,.45),Eo(d,Oa,0,Ua,-1.7,1.7,1,.85,(w,S)=>It(w,S)+.004,(w,S)=>[w,-S]);{const w=Ua-.55,S=Math.ceil(w/1),k=(z,x,b)=>{const[P,A]=Vn(z,x);return[P,It(P,A)+b,A]};for(let z=0;z<S;z++){const x=kt(0,w,z/S),b=kt(0,w,(z+1)/S);Z0(a,[k(x,-1.65,.12),k(x,-2.95,.12),k(b,-2.95,.12),k(b,-1.65,.12)],.48)}Sn(l,[Vn(0,-1.65),Vn(w,-1.65)],.14,.125,.45,It,!1,1)}const M=(w,S,k,z)=>{const x=k*.5,b=z*.5,P=S-x,A=S+x,E=w-b,j=w+b,I=(K,tt)=>It(...Vn(K,tt)),[_,G,T,R]=[I(E,P),I(E,A),I(j,P),I(j,A)],D=(K,tt,ft)=>{const[bt,Wt]=Vn(K,tt),Tt=(tt-P)/(A-P);return[bt,kt(kt(_,G,Tt),kt(T,R,Tt),(K-E)/(j-E))+ft,Wt]},W=.035,C=Math.max(4,Math.round(k/.5));Z0(m,[D(E,A,.008),D(E,P,.008),D(j,P,.008),D(j,A,.008)],.045),Z0(m,[D(E,A,.015),D(E,P,.015),D(E+W,P,.015),D(E+W,A,.015)],.04),Z0(m,[D(j-W,A,.015),D(j-W,P,.015),D(j,P,.015),D(j,A,.015)],.04),Z0(m,[D(E,P+W,.015),D(E,P,.015),D(j,P,.015),D(j,P+W,.015)],.04),Z0(m,[D(E,A,.015),D(E,A-W,.015),D(j,A-W,.015),D(j,A,.015)],.04);const F=P+W,V=A-W,$=E+W,N=j-W;for(let K=0;K<C;K++){const tt=kt(F,V,K/C),ft=kt(F,V,(K+1)/C),bt=K/C*k,Wt=(K+1)/C*k;fc(u,D($,tt,.016),D($,ft,.016),D(N,ft,.016),D(N,tt,.016),[bt,0],[Wt,0],[Wt,.5],[bt,.5])}};M(16,0,3.3,.38);{const[w,S]=bs.mouth.grate.centre,[k,z]=ve(Oa,w,S);M(k,-z,bs.mouth.grate.length,bs.mouth.grate.width)}Eo(v,Oa,34.95,Ua,-5.5,6.5,.55,.85,(w,S)=>It(w,S)-.02,(w,S,k,z)=>[k,z]),Eo(v,Oa,Ua,40,-5.5,6.5,.85,.85,(w,S)=>It(w,S)+.003,(w,S,k,z)=>[k,z]),Nn(v,[Vn(34.95,5.5),Vn(34.95,-6.5),Vn(40,-6.5),Vn(40,5.5)],1.5,(w,S)=>It(w,S)-.02,.45)}{const n=o(e),a=[Jr[0],...Kr],d=[P0(123,0),P0(140.5,0)],l=Wo("picasso-service-pavement"),m=[t1,e1,Zn,Wo("picasso-formal-garden-courtyard"),l,Wo("picasso-hotel-apron"),Wo("picasso-beach-road-forecourt"),Wo("picasso-beach-lane-concrete"),Wo("picasso-west-lawn-strip"),Wo("picasso-west-brick-path")],u=(S,k)=>{let z=Math.min(Math.max(0,yn(S,k,a)-3.2),Math.max(0,yn(S,k,$s)-1),Math.max(0,yn(S,k,H1)-3),Math.max(0,yn(S,k,d)-2.2));if(z>0){for(const T of m)if(z=Math.min(z,tu(S,k,T)),z===0)break}const x=Yn(-112,-118,S)*Yn(-32,-38,k),b=kt(.1,.12,x);let P=z<=4?.35:kt(.35,b,Yn(4,8,z)),A=It(S,k);const[E,j]=O1(S,k),I=S>=-15&&S<=12&&k>=45&&k<=78,_=E>=20&&E<=78&&j>=-4&&j<=8;if((I||_)&&(P=Math.max(P,.45),_||j<=9.5)){const[T,R]=lo(xo(E,20,74),7.5);A=Math.min(A,It(T,R))}let G=A-P;return k>=100&&S>=10?G=Math.min(G,-2.65):k>=102.5&&S>=-60&&(G=Math.min(G,-2.05)),G},v=P0(123,-6),i=P0(123,3),c=Math.max(-75,P0(123,0)[0]+18),f=[v,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Co.z0],[Co.x1,Co.z0],[Co.x1,Co.z1],[-84,Co.z1],[-84,34],i];_o(n,f,2,u,[l]);const g=(S,k,z)=>{const x=J1(S,k,!1),b=(P,A,E,j,I,_,G,T,R)=>{const D=Math.max(I,G),W=Math.max(_,T),C=Math.min(I,G)-.04,F=Math.min(_,T)-.04,$=I+_>=G+T?R:[-R[0],0,-R[2]];ga(n,[P[0],C,P[1]],[A[0],F,A[1]],[A[0],W,A[1]],[P[0],D,P[1]],[E,C],[j,F],[j,W],[E,D],$)};for(let P=0;P+1<x.length;P++){const A=x[P].p,E=x[P+1].p,j=x[P].s,I=x[P+1].s,_=E[0]-A[0],G=E[1]-A[1],T=Math.hypot(_,G);if(T<1e-5)continue;const R=[-G/T,0,_/T],D=u(A[0],A[1]),W=u(E[0],E[1]),C=z(A[0],A[1]),F=z(E[0],E[1]),V=D-C,$=W-F;if(V*$<-1e-6){const N=-V/($-V),K=[kt(A[0],E[0],N),kt(A[1],E[1],N)],tt=kt(j,I,N),ft=kt(D,W,N);b(A,K,j,tt,D,ft,C,ft,R),b(K,E,tt,I,ft,W,ft,F,R)}else b(A,E,j,I,D,W,C,F,R)}};g([[-145,-35],[-118,-35],v],1,()=>0),g([i,[-84,34],[-84,Co.z1],[c,Co.z1]],1,()=>0);const p=-.27-.014,h=[-6,-5,-4,-3,-2,-1,0,1,2,3],M=h.map(S=>P0(123,S)),w=S=>S<=-5?kt(0,p,xo(S+6,0,1)):S>=2?kt(p,0,xo(S-2,0,1)):p;for(let S=0;S+1<h.length;S++){const k=h[S],z=h[S+1],x=M[S],b=M[S+1],P=b[0]-x[0],A=b[1]-x[1],E=Math.hypot(P,A);if(E<1e-5)continue;const j=[-A/E,0,P/E],I=u(x[0],x[1]),_=u(b[0],b[1]),G=w(k),T=w(z),R=I-G,D=_-T,W=(C,F,V,$,N,K,tt,ft)=>{const bt=Math.max(N,tt),Wt=Math.max(K,ft),Tt=Math.min(N,tt)-.04,Ct=Math.min(K,ft)-.04,jt=N+K>=tt+ft?j:[-j[0],0,-j[2]];ga(n,[C[0],Tt,C[1]],[F[0],Ct,F[1]],[F[0],Wt,F[1]],[C[0],bt,C[1]],[V,Tt],[$,Ct],[$,Wt],[V,bt],jt)};if(R*D<-1e-6){const C=-R/(D-R),F=[kt(x[0],b[0],C),kt(x[1],b[1],C)],V=kt(k,z,C),$=kt(I,_,C);W(x,F,k,V,I,$,G,$),W(F,b,V,z,$,_,$,T)}else W(x,b,k,z,I,_,G,T)}}{const n=o(t.sea),a=-120,d=220,l=106,m=330,u=-2.6,v=1.2,i=12,c=8;for(let f=0;f<i;f++){const g=kt(a,d,f/i),p=kt(a,d,(f+1)/i);for(let h=0;h<c;h++){const M=kt(l,m,h/c),w=kt(l,m,(h+1)/c),S=kt(u,v,h/c),k=kt(u,v,(h+1)/c);fc(n,[g,S,M],[p,S,M],[p,k,w],[g,k,w],[g,M],[p,M],[p,w],[g,w])}}}}const go=`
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
`;function nu(t){if(typeof document>"u")return Oe({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const s=o.getContext("2d");if(s)if(t==="picasso"||t==="juangris"){s.fillStyle="#f2efe8",s.fillRect(0,0,o.width,o.height),s.strokeStyle="#222938",s.lineWidth=6,s.strokeRect(6,6,o.width-12,o.height-12),s.fillStyle="#172235",s.font="bold 46px Georgia, serif",s.textAlign="center",s.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";s.fillText(a,o.width/2,o.height/2+2,o.width-36),s.strokeStyle="rgba(80,80,75,0.22)",s.lineWidth=2;for(let d=64;d<o.width;d+=64)s.beginPath(),s.moveTo(d,8),s.lineTo(d,o.height-8),s.stroke()}else t==="moto-p"?(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.font="bold 150px Arial, sans-serif",s.textAlign="left",s.textBaseline="middle",s.fillText("P",32,118),s.strokeStyle="#ffffff",s.lineWidth=9,s.beginPath(),s.arc(146,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(212,198,22,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(146,198),s.lineTo(170,168),s.lineTo(202,168),s.lineTo(212,198),s.moveTo(192,150),s.lineTo(210,150),s.stroke()):t==="extintor"?(s.fillStyle="#c11818",s.fillRect(0,0,256,256),s.strokeStyle="#f5f5f5",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#ffffff",s.fillRect(102,76,52,98),s.fillRect(114,56,28,22),s.beginPath(),s.moveTo(142,62),s.lineTo(180,48),s.lineTo(184,62),s.lineTo(144,72),s.fill(),s.font="bold 36px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText("EXTINTOR",128,214)):t==="rubbish"?(s.fillStyle="#f4f2ec",s.fillRect(0,0,256,256),s.strokeStyle="#8a8a85",s.lineWidth=8,s.strokeRect(4,4,248,248),s.fillStyle="#1c1f24",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Arial, sans-serif",s.fillText("RUBBISH",128,56),s.font="bold 30px Arial, sans-serif",s.fillText("COLLECTION",128,96),s.fillStyle="#4a4e54",s.fillRect(36,128,184,3),s.fillStyle="#1c1f24",s.font="bold 32px Arial, sans-serif",s.fillText("DEPOSITO",128,168),s.fillText("BASURA",128,208)):t==="comunidad"?(s.fillStyle="#efeae0",s.fillRect(0,0,512,128),s.fillStyle="#1d2833",s.textAlign="center",s.textBaseline="middle",s.font="bold 34px Georgia, serif",s.fillText("COMUNIDAD VILLACANA",256,46),s.font="bold 30px Georgia, serif",s.fillText("OFICINAS",256,92)):t==="oficinas-board"?(s.fillStyle="#f2efe7",s.fillRect(0,0,256,256),s.strokeStyle="#3a424a",s.lineWidth=8,s.strokeRect(8,8,240,240),s.fillStyle="#22303c",s.textAlign="center",s.font="bold 24px Georgia, serif",s.fillText("OFICINAS",128,62),s.fillText("VILLACANA",128,96),s.fillStyle="#5c6770",s.fillRect(42,120,172,3),s.fillRect(52,146,152,8),s.fillRect(62,172,132,8),s.fillRect(58,198,140,8)):t==="90miles"?(s.fillStyle="#141618",s.fillRect(0,0,512,128),s.strokeStyle="#d8d4ca",s.lineWidth=4,s.strokeRect(6,6,500,116),s.fillStyle="#f4f2ec",s.textAlign="center",s.textBaseline="middle",s.font="italic bold 66px Georgia, serif",s.fillText("90 miles",256,66)):t==="wheelchair"&&(s.fillStyle="#0e4ea3",s.fillRect(0,0,256,256),s.strokeStyle="#f4f6f9",s.lineWidth=10,s.strokeRect(10,10,236,236),s.fillStyle="#ffffff",s.strokeStyle="#ffffff",s.lineWidth=16,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.arc(114,62,16,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(114,86),s.lineTo(116,148),s.lineTo(172,148),s.lineTo(192,196),s.moveTo(116,118),s.lineTo(158,118),s.stroke(),s.beginPath(),s.arc(114,166,44,.25*Math.PI,1.38*Math.PI),s.stroke());const r=new tr(o);r.anisotropy=4,r.needsUpdate=!0;const n=Oe({key:`x3-sign-${t}`,uniforms:{uSign:{value:r}},surface:go+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return n.name=`x3-sign-${t}`,n}function su(t){const o=new Map,e=A=>{let E=o.get(A);return E||(E=nu(A),o.set(A,E)),E},s=Oe({key:"x3-asphalt",surface:go+`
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
}`}),r=Oe({key:"x3-stripe",surface:go+`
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
}`}),n=Oe({key:"x3-blue-paint",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=Oe({key:"x3-concrete",surface:go+`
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
}`}),d=Oe({key:"x3-lane-concrete",surface:go+`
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
}`}),l=Oe({key:"x3-azulejo",surface:go+`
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
}`}),m=Oe({key:"x3-gravel",surface:go+`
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
}`}),u=Oe({key:"x3-bin-dado",surface:go+`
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
}`}),v=Oe({key:"x3-plaster",surface:go+`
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
}`}),i=Oe({key:"x3-sandstone",surface:go+`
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
}`}),c=Oe({key:"x3-red-stripe",surface:go+`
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
}`}),f=Oe({key:"x3-blue-bollard",surface:go+`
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
}`}),g=Oe({key:"x3-car-paint",surface:go+`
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
}`}),p=Oe({key:"x3-car-glass",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),h=Oe({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),M=Oe({key:"x3-yellow-bin",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),w=Oe({key:"x3-green-igloo",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),S=Oe({key:"x3-grey-bin",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),k=Oe({key:"x3-maroon-metal",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),z=Oe({key:"x3-foliage",params:{side:jo},translucency:!0,surface:go+`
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
}`}),x=Oe({key:"x3-sea",surface:`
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
}`}),b=Oe({key:"x3-breeze-block",surface:go+`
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
}`}),P=Oe({key:"x3-cast-grate",surface:go+`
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
}`});return{base:t,asphalt:s,asphaltStripe:r,disabledBlue:n,concrete:a,laneConcrete:d,azulejo:l,gravel:m,binDado:u,plaster:v,sandstone:i,redStripe:c,blueBollard:f,carPaint:g,carGlass:p,tyre:h,yellowBin:M,greenIgloo:w,greyBin:S,maroonMetal:k,leaf:z,sea:x,breezeBlock:b,castIronGrate:P,sign:e}}const _t=(t,o,e)=>new ct(t,o,e);function au(t,o,e){let s=e[0],r=1/0;for(let n=0;n+1<e.length;n++){const[a,d]=e[n],[l,m]=e[n+1],u=l-a,v=m-d,i=u*u+v*v,c=i>1e-9?Math.max(0,Math.min(1,((t-a)*u+(o-d)*v)/i)):0,f=a+u*c,g=d+v*c,p=(t-f)*(t-f)+(o-g)*(o-g);p<r&&(r=p,s=[f,g])}return s}function mi(t,o){const[e,s]=au(t,o,$s);return It(e,s)-.03}function Y0(t,o,e,s,r,n,a,d,l,m,u){const v=-r,i=s,c=(f,g,p)=>[o+s*f+v*p,g,e+r*f+i*p];t.quad(c(n,m,l),c(a,m,l),c(a,u,l),c(n,u,l)),t.quad(c(a,m,d),c(n,m,d),c(n,u,d),c(a,u,d)),t.quad(c(a,m,l),c(a,m,d),c(a,u,d),c(a,u,l)),t.quad(c(n,m,d),c(n,m,l),c(n,u,l),c(n,u,d)),t.quad(c(n,u,l),c(a,u,l),c(a,u,d),c(n,u,d)),t.quad(c(n,m,d),c(a,m,d),c(a,m,l),c(n,m,l))}function sn(t,o,e){const[s,r,n,a]=o,[d,l,m,u]=e;t.quad(a,n,m,u),t.quad(r,s,d,l),t.quad(n,r,l,m),t.quad(s,a,u,d),t.quad(u,m,l,d),t.quad(s,r,n,a)}function Tc(t,o,e,s,r,n,a,d){const l=new ct(-Math.sin(e),0,Math.cos(e)).multiplyScalar(r*.5),m=o.clone().add(new ct(Math.cos(e)*s,n-a,Math.sin(e)*s)),u=o.clone().lerp(m,.48);u.y+=a*.28,t.seed=d,t.quad(N0(o),N0(u.clone().add(l)),N0(m),N0(u.sub(l)))}function so(t,o,e,s,r,n,a,d){const l=e.clone().normalize(),m=Math.abs(l.y)>.92?_t(1,0,0):_t(0,1,0),u=l.clone().cross(m).normalize(),v=u.clone().cross(l).normalize(),i=Math.cos(n),c=Math.sin(n),f=u.clone().multiplyScalar(i).addScaledVector(v,c).multiplyScalar(r*.5),g=v.clone().multiplyScalar(i).addScaledVector(u,-c),p=o.clone().addScaledVector(l,s),h=o.clone().addScaledVector(l,s*.48).addScaledVector(g,a);t.seed=d,t.quad(N0(o),N0(h.clone().add(f)),N0(p),N0(h.clone().sub(f)))}function pc(t,o,e,s,r,n,a,d,l,m,u){const v=s.clone().addScaledVector(r,n);Kt(t,s,v,.011,.004,4);for(let i=0;i<l;i++){const c=.25+.75*i/Math.max(1,l-1),f=s.clone().lerp(v,c),g=i*2.39996+e()*.55,p=a*y(e,.78,1.22),h=d*y(e,.8,1.2),M=p*y(e,.22,.65),w=p*y(e,.16,.44);Tc(o,f,g,p,h,M,w,y(e,m,u))}}function cs(t,o,e,s,r,n,a,d=18,l){const m=l??It(r,n),u=s()*Math.PI*2,v=y(s,.18,.52),i=11;let c=_t(r,m-.18,n);for(let p=1;p<=i;p++){const h=p/i,M=Math.sin(h*Math.PI*.78)*v,w=_t(r+Math.cos(u)*M,m-.18+(a+.18)*h,n+Math.sin(u)*M),S=kt(.29,.145,(p-1)/i)*(p===1?1.12:1),k=kt(.29,.145,h)*(1+.05*(p%2*2-1));Kt(t,c,w,S,k,7),c=w}const f=c.clone().add(_t(0,.34,0));Kt(t,c.clone().add(_t(0,-.18,0)),f,.21,.16,7);for(let p=0;p<6;p++){const h=p/6*Math.PI*2+s()*.3,M=c.clone().add(_t(Math.cos(h)*.14,-.08,Math.sin(h)*.14)),w=c.clone().add(_t(Math.cos(h)*.44,-.68-s()*.28,Math.sin(h)*.44));Kt(t,M,w,.036,.012,4)}const g=c.clone().add(_t(0,.18,0));for(let p=0;p<d;p++){const h=p<5?0:p<12?1:2,M=p*2.39996+s()*.28,w=Math.cos(M),S=Math.sin(M),k=-S,z=w,x=(h===0?1.85:h===1?2.55:2.35)*y(s,.88,1.14),b=h===0?1.35:h===1?.72:.12,P=h===0?-.15:h===1?-.85:-1.55,A=5;let E=g.clone();for(let j=1;j<=A;j++){const I=j/A,_=Math.sin(I*Math.PI*.85)*b+I*I*P,G=g.clone().add(_t(w*x*I,_,S*x*I));Kt(o,E,G,kt(.028,.008,(j-1)/A),kt(.028,.005,I),4);const T=j===1?1:2;for(let R=0;R<T;R++){const D=(R+.5)/T,W=(j-1+D)/A;if(W<.16)continue;const C=E.clone().lerp(G,D),F=Math.sin(Math.min(1,(W-.12)/.88)*Math.PI),V=(.36+.44*F)*y(s,.88,1.12),$=.055+.03*F,N=y(s,.55,.88);for(const K of[-1,1]){const tt=_t(k*K*.76+w*.48,.24-.55*W,z*K*.76+S*.48).normalize(),ft=C.clone().addScaledVector(tt,V*.52);ft.y+=.05;const bt=C.clone().addScaledVector(tt,V);bt.y-=V*.36;const Wt=_t(w*$*.5,.02,S*$*.5);e.seed=N,e.quad(N0(C),N0(ft.clone().add(Wt)),N0(bt),N0(ft.clone().sub(Wt)))}}E=G}}}function ja(t,o,e,s,r,n,a,d=0){const l=It(r,n)+d,m=1.05*a,u=_t(r,l-.16-d,n),v=_t(r+y(s,-.06,.06),l+m,n+y(s,-.06,.06));Kt(t,u,v,.19*a,.15*a,7);const i=13;for(let c=0;c<i;c++){const f=c*2.39996+s()*.25,g=c<4?.88:c<9?.52:.16,p=(.72+s()*.28)*a,h=Math.cos(f),M=Math.sin(f),w=v.clone().add(_t(h*p*Math.cos(g),Math.sin(g)*p,M*p*Math.cos(g)));Kt(o,v,w,.022*a,.014*a,4);const S=(.62+s()*.16)*a;for(let k=-3;k<=3;k++){const z=f+k*.26,x=S*(1-Math.abs(k)*.07),b=(.24-Math.abs(k)*.04)*a,P=(.28+Math.abs(k)*.05)*a;Tc(e,w,z,x,.095*a,b,P,y(s,.42,.78))}}}function ru(t,o,e,s,r,n,a=.16){const d=It(s,r),l=d+a,m=_t(s,l+.68,r);Kt(t,_t(s,d-.15,r),m,.19,.135,8);const u=_t(s,l+n,r);Kt(o,m.clone().add(_t(0,-.06,0)),u,.115,.062,6);for(let v=0;v<18;v++){const i=v*2.39996+y(e,-.18,.18),c=v/18,f=_t(s+Math.cos(i)*.05,l+.56+c*.55,r+Math.sin(i)*.05),g=.28+y(e,.14,.62),p=s+Math.cos(i)*g,h=r+Math.sin(i)*g,M=_t(p,f.y+y(e,.16,.34),h),w=l+n*y(e,.62,.98),S=_t(p+Math.cos(i)*.05,w,h+Math.sin(i)*.05);if(Kt(o,f,M,.088,.072,6),Kt(o,M,S,.074,.042,6),v%2===0){const k=M.clone().lerp(S,.38),z=k.x+Math.cos(i+.35)*.22,x=k.z+Math.sin(i+.35)*.22,b=_t(z,k.y+.16,x),P=_t(z,w-y(e,.12,.36),x);Kt(o,k,b,.058,.048,6),Kt(o,b,P,.05,.03,6)}}}function gi(t,o,e,s,r,n,a=0){const d=It(s,r),l=_t(s,d+a+.42*n,r);Kt(t,_t(s,d-.14,r),l,.085*n,.065*n,6);for(let m=0;m<20;m++){const u=m/20,v=m*2.39996+e()*.2,i=(.58+.26*(1-Math.abs(u-.5)))*n,c=(.58*u-.06)*n,f=.07*n,g=l.clone().add(_t(0,(u-.5)*.14*n,0));Tc(o,g,v,i,.075*n,c,f,y(e,.32,.65))}}function uc(t,o,e,s,r,n=20,a=1,d=1){const l=r.length;if(l<2)return;const m=[];for(let i=0;i<l;i++){const c=r[Math.max(0,i-1)],f=r[Math.min(l-1,i+1)],g=f[0]-c[0],p=f[1]-c[1],h=Math.hypot(g,p)||1;m.push([p/h,-g/h])}const u=n+1,v=t.vertexCount;for(let i=0;i<l;i++){const[c,f]=r[i],[g,p]=m[i],h=d>1e-6?Math.max(0,Math.min(1,f/d)):0;for(let M=0;M<=n;M++){const w=M/n*Math.PI*2,S=Math.cos(w),k=Math.sin(w),z=M/n*a;t.vertex([o+S*c,e+f,s+k*c],c<1e-5?[0,p>=0?1:-1,0]:[S*g,p,k*g],z,h)}}for(let i=0;i+1<l;i++)for(let c=0;c<n;c++){const f=v+i*u+c,g=v+i*u+c+1,p=v+(i+1)*u+c,h=v+(i+1)*u+c+1;t.tri(g,f,p),t.tri(g,p,h)}}function Da(t,o,e,s,r,n,a,d=10,l=6){const m=d+1,u=t.vertexCount;for(let v=0;v<=l;v++){const i=-Math.PI*.5+v/l*Math.PI,c=Math.cos(i),f=Math.sin(i);for(let g=0;g<=d;g++){const p=g/d*Math.PI*2,h=Math.cos(p),M=Math.sin(p),w=h*c,S=f,k=M*c;t.vertex([o+w*r,e+S*n,s+k*a],[w,S,k],g/d,v/l)}}for(let v=0;v<l;v++)for(let i=0;i<d;i++){const c=u+v*m+i,f=u+v*m+i+1,g=u+(v+1)*m+i,p=u+(v+1)*m+i+1;t.tri(f,c,g),t.tri(f,g,p)}}function cu(t,o,e=2){let s=t.map(r=>[r[0],r[1]]);for(let r=0;r<e&&!(s.length<3);r++){const n=[];o||n.push(s[0]);const a=o?s.length:s.length-1;for(let d=0;d<a;d++){const l=s[d],m=s[(d+1)%s.length];n.push([l[0]*.75+m[0]*.25,l[1]*.75+m[1]*.25]),n.push([l[0]*.25+m[0]*.75,l[1]*.25+m[1]*.75])}o||n.push(s[s.length-1]),s=n}return s}function Ka(t,o,e,s,r,n,a,d=0,l=.12,m=.38,u=2,v){const i=u>0?cu(s,a,u):[...s],c=i.length;if(c<(a?3:2))return;const g=r*.82*.5,p=n*.93,h=Math.min(.1,p*.2),M=Math.min(.075,g*.28),w=[];for(let x=0;x<c;x++){const b=i[a?(x-1+c)%c:Math.max(0,x-1)],P=i[x],A=i[a?(x+1)%c:Math.min(c-1,x+1)];let E=P[0]-b[0],j=P[1]-b[1];const I=Math.hypot(E,j);I>1e-6&&(E/=I,j/=I);let _=A[0]-P[0],G=A[1]-P[1];const T=Math.hypot(_,G);T>1e-6&&(_/=T,G/=T);let R=I>1e-6&&T>1e-6?E+_:T>1e-6?_:E,D=I>1e-6&&T>1e-6?j+G:T>1e-6?G:j;const W=Math.hypot(R,D)||1;R/=W,D/=W;const C=-D,F=R;let V=1;if(I>1e-6&&T>1e-6){const $=C*-j+F*E;V=$>.4?Math.min(1.35,1/$):1.35}w.push({rx:C,rz:F,scale:V})}const S=i.map(([x,b])=>It(x,b)),k=(x,b,P)=>[i[x][0]+w[x].rx*b*w[x].scale,P,i[x][1]+w[x].rz*b*w[x].scale],z=a?c:c-1;for(let x=0;x<z;x++){const b=(x+1)%c,P=S[x]-.14,A=S[b]-.14,E=S[x]+d+p,j=S[b]+d+p,I=E-h,_=j-h;t.quad(k(x,g,P),k(b,g,A),k(b,g*.96,_),k(x,g*.96,I)),t.quad(k(x,g*.96,I),k(b,g*.96,_),k(b,g-M,j),k(x,g-M,E)),t.quad(k(b,-g,A),k(x,-g,P),k(x,-g*.96,I),k(b,-g*.96,_)),t.quad(k(b,-g*.96,_),k(x,-g*.96,I),k(x,-(g-M),E),k(b,-(g-M),j)),t.quad(k(x,-(g-M),E),k(x,g-M,E),k(b,g-M,j),k(b,-(g-M),j)),t.quad(k(x,g,P),k(x,-g,P),k(b,-g,A),k(b,g,A))}if(!a)for(const x of[0,c-1]){const b=x===0?g:-g,P=S[x]-.14,A=S[x]+d+p,E=A-h,j=Math.sign(b)*(g-M);t.quad(k(x,-b,P),k(x,b,P),k(x,b*.96,E),k(x,-b*.96,E)),t.quad(k(x,-b*.96,E),k(x,b*.96,E),k(x,j,A),k(x,-j,A))}for(let x=0;x<z;x++){const b=i[x],P=i[(x+1)%c],A=P[0]-b[0],E=P[1]-b[1],j=Math.hypot(A,E);if(j<.04)continue;const I=A/j,_=E/j,G=-_,T=I,R=(v==null?void 0:v.columns[x])??Math.max(1,Math.round(j/.19)),D=(v==null?void 0:v.leafScale)??1;for(let W=0;W<R;W++){const C=(W+.5+y(e,-.22,.22))/R,F=b[0]+A*C,V=b[1]+E*C,$=It(F,V)+d,N=n>.9?4:3;for(const K of[-1,1])for(let tt=0;tt<N;tt++){const ft=(tt+.5+y(e,-.2,.2))/N,bt=$+n*(.08+.84*ft),Wt=K*g*(tt===N-1?.88:.98),Tt=_t(F+G*Wt,bt,V+T*Wt),Ct=_t(G*K*y(e,.45,.95)+I*y(e,-.75,.75),y(e,-.22,.62),T*K*y(e,.45,.95)+_*y(e,-.75,.75));so(o,Tt,Ct,y(e,.12,.19)*D,y(e,.08,.13)*D,y(e,-1.1,1.1),.02,y(e,l,m))}for(const K of[-.6,0,.6]){const tt=K*g+y(e,-.04,.04),ft=_t(F+G*tt,$+n*y(e,.88,.97),V+T*tt),bt=_t(G*y(e,-.65,.65)+I*y(e,-.75,.75),y(e,.28,.8),T*y(e,-.65,.65)+_*y(e,-.75,.75));so(o,ft,bt,y(e,.13,.2)*D,y(e,.09,.14)*D,y(e,-1.2,1.2),.022,y(e,l,m))}}}}function iu(t,o,e){const s=ih(),[r,n]=s.s,[a,d]=s.o,l=(a+d)/2,m=(a-d)/2,u=n-m,v=(a-d)*.8,i=s.height-.04;Ka(t,o,e,[P0(r+s.wall,l),P0((r+n)/2,l),P0(n-s.wall,l)],v,1.24,!1,i,.16,.44,0,{columns:[17,16],leafScale:.7}),Ka(t,o,e,[P0(u,l),P0(u,-3.1),P0(u,-4.85)],v,.94,!1,i,.1,.34,0,{columns:[9,9],leafScale:.7})}function qa(t,o,e,s,r,n,a=0){const d=It(s,r)+a,l=_t(s,d-.14,r),m=16;for(let u=0;u<m;u++){const v=u<6?0:u<12?1:2,i=u*2.39996+y(e,-.22,.22),c=(v===0?.22:v===1?.52:.76)*n*y(e,.82,1.18),f=(v===0?1.42:v===1?1.12:.78)*n*y(e,.86,1.14),g=Math.cos(i),p=Math.sin(i),h=_t(s+g*c,d+f,r+p*c);Kt(t,l,h,.026*n,.015*n,5);const M=(v===0?.78:v===1?.88:.74)*n*y(e,.88,1.14),w=(.28+.08*(1-v*.2))*n*y(e,.88,1.14),S=_t(g*.82,v===0?.72:v===1?.42:.16,p*.82).normalize(),k=h.clone().addScaledVector(S,M*.54),z=_t(g*.94,v===0?.24:v===1?-.14:-.36,p*.94).normalize(),x=y(e,.44,.82);so(o,h,S,M*.62,w,y(e,-.35,.35),.045*n,x),so(o,k,z,M*.58,w*.86,y(e,-.45,.45),.035*n,x+.04)}}function Ar(t,o,e,s,r,n,a,d,l=0,m=.14,u=.38,v=It,i){const c=d?r.length:r.length-1,f=n*.76,g=a*.9;for(let p=0;p<c;p++){const h=r[p],M=r[(p+1)%r.length],w=M[0]-h[0],S=M[1]-h[1],k=Math.hypot(w,S);if(k<.05)continue;const z=w/k,b=-(S/k),P=z,A=Math.max(1,Math.ceil(k/1.2));for(let I=0;I<A;I++){const _=I/A,G=(I+1)/A,T=h[0]+w*_,R=h[1]+S*_,D=h[0]+w*G,W=h[1]+S*G,C=v(T,R),F=v(D,W),V=f*.5,$=[[T-b*V,C-.12,R-P*V],[D-b*V,F-.12,W-P*V],[D+b*V,F-.12,W+P*V],[T+b*V,C-.12,R+P*V]],N=[[T-b*V*.94,C+l+g,R-P*V*.94],[D-b*V*.94,F+l+g,W-P*V*.94],[D+b*V*.94,F+l+g,W+P*V*.94],[T+b*V*.94,C+l+g,R+P*V*.94]];sn(t,$,N)}const j=Math.max(1,Math.round(((i==null?void 0:i[p])??k)/.42));for(let I=0;I<j;I++){const _=(I+.5)/j,G=h[0]+w*_+(s()-.5)*.06,T=h[1]+S*_+(s()-.5)*.06,R=v(G,T),D=R+l,W=_t(G,R-.12,T),C=_t(G,D+a*y(s,.78,.88),T);Kt(o,W,C,.018,.008,4),pc(o,e,s,C.clone(),_t((s()-.5)*.4,.92,(s()-.5)*.4).normalize(),.1,.22,.12,5,m,u);for(const F of[-1,1]){const V=D+a*y(s,.36,.72),$=_t(G,V,T),N=_t(b*F,y(s,.08,.45),P*F).normalize();pc(o,e,s,$,N,n*.44,.21,.11,4,m,u)}}}}function A2(t,o,e,s,r,n,a,d,l=36,m=0,u=.14,v=.4){const c=a*.84*.5,f=d*.94,g=Math.min(.11,f*.18),p=Math.min(.085,c*.24),h=[],M=[],w=[];for(let I=0;I<l;I++){const _=I/l*Math.PI*2,G=Math.cos(_),T=Math.sin(_);h.push(G),M.push(T),w.push(It(s+G*n,r+T*n))}const S=(I,_,G)=>[s+h[I]*_,G,r+M[I]*_],k=n+c,z=n+c*.98,x=n+c-p,b=Math.max(.2,n-c),P=Math.max(.2,n-c*.98),A=Math.max(.2,n-c+p);for(let I=0;I<l;I++){const _=(I+1)%l,G=w[I]-.12,T=w[_]-.12,R=w[I]+m+f,D=w[_]+m+f,W=R-g,C=D-g;t.quad(S(_,k,T),S(I,k,G),S(I,z,W),S(_,z,C)),t.quad(S(_,z,C),S(I,z,W),S(I,x,R),S(_,x,D)),t.quad(S(I,b,G),S(_,b,T),S(_,P,C),S(I,P,W)),t.quad(S(I,P,W),S(_,P,C),S(_,A,D),S(I,A,R)),t.quad(S(I,A,R),S(_,A,D),S(_,x,D),S(I,x,R)),t.quad(S(_,b,T),S(I,b,G),S(I,k,G),S(_,k,T))}const E=2*Math.PI*n,j=Math.max(l*2,Math.round(E/.21));for(let I=0;I<j;I++){const _=(I+y(e,-.25,.25))/j*Math.PI*2,G=Math.cos(_),T=Math.sin(_),R=-T,D=G,W=It(s+G*n,r+T*n)+m;for(let C=0;C<3;C++){const F=(C+.5+y(e,-.18,.18))/3,V=W+d*(.14+.78*F),$=n+c*(C===2?.88:.96),N=_t(s+G*$,V,r+T*$);for(let K=0;K<2;K++){const tt=y(e,-.85,.85),ft=_t(G*y(e,.45,.95)+R*tt,y(e,-.25,.65),T*y(e,.45,.95)+D*tt);so(o,N,ft,y(e,.16,.24),y(e,.11,.16),y(e,-1.1,1.1),y(e,.015,.035),y(e,u,v))}}for(let C=0;C<2;C++){const F=W+d*(.34+.42*C+y(e,-.06,.06)),V=Math.max(.2,n-c*.94),$=_t(s+G*V,F,r+T*V),N=y(e,-.75,.75),K=_t(-G*y(e,.45,.9)+R*N,y(e,-.15,.55),-T*y(e,.45,.9)+D*N);so(o,$,K,y(e,.16,.23),y(e,.11,.16),y(e,-1,1),.025,y(e,u,v))}for(const C of[-c*.62,0,c*.62]){const F=n+C+y(e,-.05,.05),V=_t(s+G*F,W+d*y(e,.88,.96),r+T*F),$=_t(G*y(e,-.65,.65)+R*y(e,-.75,.75),y(e,.28,.78),T*y(e,-.65,.65)+D*y(e,-.75,.75));so(o,V,$,y(e,.17,.25),y(e,.12,.17),y(e,-1.2,1.2),.025,y(e,u,v))}}}function is(t,o,e,s,r,n,a,d,l,m=.24,u=5,v){const i=v??It(s,r),c=n*y(e,.34,.42),f=_t(s,i-.18,r),g=_t(s+y(e,-.14,.14),i+c*.55,r+y(e,-.14,.14)),p=_t(s+y(e,-.22,.22),i+c,r+y(e,-.22,.22));Kt(t,f,g,m*1.15,m*.92,8),Kt(t,g,p,m*.92,m*.74,8);for(let h=0;h<u;h++){const M=h/u*Math.PI*2+y(e,-.35,.35),w=a*y(e,.35,.56),S=(n-c)*y(e,.44,.65),k=p.clone().add(_t(Math.cos(M)*w,S,Math.sin(M)*w));Kt(t,p,k,m*.52,m*.32,7);for(let z=0;z<3;z++){const x=M+(z-1)*.65+y(e,-.22,.22),b=a*y(e,.32,.55),P=(n-c)*y(e,.18,.46),A=k.clone().add(_t(Math.cos(x)*b,P,Math.sin(x)*b));Kt(t,k,A,m*.28,m*.11,5);for(let E=0;E<4;E++){const j=x+(E-1.5)*.85+e()*.3,I=_t(Math.cos(j),y(e,-.15,.58),Math.sin(j)).normalize(),_=k.clone().lerp(A,.55+.45*(E/3));pc(t,o,e,_,I,y(e,.65,1.15),y(e,.42,.68),y(e,.24,.38),7,d,l)}}}}function lu(t,o,e,s,r,n,a,d=.34){const l=It(s,r),m=n*y(e,.33,.39),u=_t(s,l-.22,r),v=_t(s+y(e,-.12,.12),l+m*.54,r+y(e,-.12,.12)),i=_t(s+y(e,-.18,.18),l+m,r+y(e,-.18,.18));Kt(t,u,v,d*1.18,d*.94,8),Kt(t,v,i,d*.94,d*.78,8);const c=(p,h,M)=>{for(let w=0;w<M;w++){const S=w*2.39996+e()*.65,k=y(e,-.45,.72),z=h*y(e,.08,.68),x=Math.cos(k),b=_t(Math.cos(S)*x,Math.sin(k),Math.sin(S)*x),P=p.clone().addScaledVector(b,z),A=b.clone().add(_t(y(e,-.35,.35),y(e,-.25,.42),y(e,-.35,.35))),E=y(e,.45,.75),j=E*y(e,.68,.86);so(o,P,A,E,j,y(e,-1.25,1.25),E*y(e,.08,.18),y(e,1.55,1.98))}},f=7;for(let p=0;p<f;p++){const h=p/f*Math.PI*2+y(e,-.24,.24),M=p%3===0,w=a*y(e,M?.3:.42,M?.5:.64),S=(n-m)*y(e,M?.48:.28,M?.68:.52),k=i.clone().add(_t(Math.cos(h)*w,S,Math.sin(h)*w));Kt(t,i,k,d*.54,d*.32,7);for(let z=0;z<4;z++){const x=h+(z-1.5)*.54+y(e,-.18,.18),b=a*y(e,.32,.56),P=(n-m)*y(e,M?.16:.04,M?.44:.34),A=k.clone().add(_t(Math.cos(x)*b,P,Math.sin(x)*b));A.y=Math.max(l+4.35,A.y),Kt(t,k,A,d*.28,d*.11,5);const E=k.clone().lerp(A,.58);c(E,.95,10);for(let j=0;j<3;j++){const I=x+(j-1)*.72+y(e,-.22,.22),_=y(e,.85,1.45),G=y(e,-.18,.78),T=k.clone().lerp(A,.7+.3*(j/2)),R=T.clone().add(_t(Math.cos(I)*_,G,Math.sin(I)*_));R.y=Math.max(l+4.15,R.y),Kt(t,T,R,.036,.012,4),c(R,1.05,14)}}}const g=l+n*.76;for(let p=0;p<18;p++){const h=p*2.39996+e()*.4,M=a*y(e,.14,.72),w=g+(1-M/(a*.85)*.55)*n*.19+y(e,-.4,.45);c(_t(s+Math.cos(h)*M,w,r+Math.sin(h)*M),1.15,10)}}function No(t,o,e,s,r=3,n=0,a=0){if(o.length<2)return;const d=[],l=[],m=o.length;for(let x=0;x+1<m;x++){const b=o[Math.max(0,x-1)],P=o[x],A=o[x+1],E=o[Math.min(m-1,x+2)],j=e[Math.max(0,x-1)],I=e[x],_=e[x+1],G=e[Math.min(m-1,x+2)],T=x===m-2?r+1:r;for(let R=0;R<T;R++){const D=R/r,W=D*D,C=W*D,F=(V,$,N,K)=>.5*(2*$+(-V+N)*D+(2*V-5*$+4*N-K)*W+(-V+3*$-3*N+K)*C);d.push(_t(F(b.x,P.x,A.x,E.x),F(b.y,P.y,A.y,E.y),F(b.z,P.z,A.z,E.z))),l.push(Math.max(.004,F(j,I,_,G)))}}const u=d.length,v=s+1,i=[];for(let x=0;x<u;x++){const b=d[Math.max(0,x-1)],P=d[Math.min(u-1,x+1)];i.push(P.clone().sub(b).normalize())}const c=[],f=[],g=i[0],p=Math.abs(g.y)>.92?_t(1,0,0):_t(0,1,0);let h=g.clone().cross(p).normalize();for(let x=0;x<u;x++){const b=i[x],P=h.clone().addScaledVector(b,-h.dot(b));h=P.lengthSq()>1e-8?P.normalize():b.clone().cross(Math.abs(b.y)>.9?_t(1,0,0):_t(0,1,0)).normalize();const A=b.clone().cross(h).normalize();c.push(h.clone()),f.push(A)}const M=[],w=[],S=[0];for(let x=1;x<u;x++)S.push(S[x-1]+d[x].distanceTo(d[x-1]));for(let x=0;x<u;x++){const b=x/Math.max(1,u-1),P=x===0?l[1]-l[0]:x===u-1?l[u-1]-l[u-2]:(l[x+1]-l[x-1])*.5,A=x===0?Math.max(1e-4,S[1]-S[0]):x===u-1?Math.max(1e-4,S[u-1]-S[u-2]):Math.max(1e-4,(S[x+1]-S[x-1])*.5),E=P/A,j=[],I=[];for(let _=0;_<=s;_++){const G=_/s*Math.PI*2,T=Math.cos(G),R=Math.sin(G),D=c[x].clone().multiplyScalar(T).addScaledVector(f[x],R),W=n>0?1+n*(.62*Math.sin(G*5+a+b*4.2)+.38*Math.cos(G*3-a*1.3+b*6.5)):1,C=l[x]*W,F=d[x].clone().addScaledVector(D,C),V=D.clone().addScaledVector(i[x],-E).normalize();j.push(N0(F)),I.push(N0(V))}M.push(j),w.push(I)}const k=t.vertexCount;for(let x=0;x<u;x++){const b=S[x];for(let P=0;P<=s;P++)t.vertex(M[x][P],w[x][P],P/s*(2*Math.PI*l[x]),b)}for(let x=0;x+1<u;x++)for(let b=0;b<s;b++){const P=k+x*v+b,A=k+x*v+b+1,E=k+(x+1)*v+b,j=k+(x+1)*v+b+1;t.tri(P,A,j),t.tri(P,j,E)}const z=(x,b)=>{const P=b?i[x]:i[x].clone().negate(),A=N0(P),E=d[x].clone().addScaledVector(P,b?l[x]*.25:0),j=t.vertex(N0(E),A,0,0),I=t.vertexCount;for(let _=0;_<s;_++)t.vertex(M[x][_],A,0,0);for(let _=0;_<s;_++){const G=(_+1)%s;b?t.tri(j,I+_,I+G):t.tri(j,I+G,I+_)}};z(0,!1),z(u-1,!0)}function w1(t,o,e,s,r,n,a){const d=s.clone().normalize(),l=e.clone(),m=e.clone().addScaledVector(d,.1),u=e.clone().addScaledVector(d,.23),v=e.clone().addScaledVector(d,.34),i=e.clone().addScaledVector(d,.41);No(t,[l,m,u,v,i],[r,n*.96,n*1.12,n*.88,n*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const f=c/5*Math.PI*2+y(o,-.28,.28),g=u.clone().add(_t(Math.cos(f)*n*.32,-.03,Math.sin(f)*n*.32)),p=g.clone().add(_t(Math.cos(f)*n*.56,y(o,.02,.09),Math.sin(f)*n*.56)),h=p.clone().add(_t(Math.cos(f)*n*.22,.05,Math.sin(f)*n*.22));No(t,[g,p,h],[n*.46,n*.4,n*.14],10,2,.08,c)}for(let c=0;c<a;c++){const f=c/a*Math.PI*2+y(o,-.32,.32),g=n*y(o,.22,.68),p=v.clone().add(_t(Math.cos(f)*g,y(o,-.05,.04),Math.sin(f)*g)),h=y(o,.22,.42),M=y(o,.06,.18),w=p.clone().add(_t(Math.cos(f)*M*.68,h*.52,Math.sin(f)*M*.68)),S=w.clone().add(_t(Math.cos(f+y(o,-.3,.3))*M*.36,h*.48,Math.sin(f+y(o,-.3,.3))*M*.36)),k=y(o,.02,.03);if(No(t,[p,w,S],[k,k*.58,.007],8,2),c%2===0){const z=f+(c%4===0?.65:-.65),x=y(o,.14,.24),b=w.clone().add(_t(Math.cos(z)*x*.55,x*.84,Math.sin(z)*x*.55));No(t,[w,w.clone().lerp(b,.55),b],[k*.55,k*.35,.006],6,1)}}}function hu(t,o,e,s){const r=It(e,s),n=(f,g,p)=>_t(e+f,r+g,s+p),a=[n(0,-.2,0),n(.014,.16,-.01),n(.044,.66,-.026),n(.056,1.24,-.016),n(.02,1.76,.016),n(-.02,2.18,.028)];No(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const g=f/5*Math.PI*2+y(o,-.22,.22),p=n(Math.cos(g)*.26,-.18,Math.sin(g)*.26),h=n(Math.cos(g)*.18,.12,Math.sin(g)*.18),M=n(Math.cos(g)*.09,.48,Math.sin(g)*.09);No(t,[p,h,M],[.105,.078,.032],10,2)}const l=a[a.length-1];No(t,[n(-.08,1.84,.05),n(-.22,1.96,.1),n(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const m=[l.clone().add(_t(.04,-.04,-.02)),n(.24,2.66,-.15),n(.42,3.2,-.27),n(.48,3.68,-.34),n(.46,4.04,-.34)];No(t,m,[.158,.136,.122,.114,.124],12,3,.05,.9),w1(t,o,m[4],_t(.06,1,-.05),.124,.182,8);const u=[m[2].clone(),n(.64,3.38,-.18),n(.79,3.68,-.09)];No(t,u,[.106,.092,.1],12,2,.06,2.1),w1(t,o,u[2],_t(.26,.95,.14),.1,.154,7);const v=[l.clone().add(_t(-.04,-.04,.02)),n(-.24,2.62,.14),n(-.38,3.16,.25),n(-.44,3.64,.3),n(-.4,3.98,.29)];No(t,v,[.152,.132,.118,.11,.12],12,3,.05,1.7),w1(t,o,v[4],_t(-.08,1,.06),.12,.176,8);const i=[l.clone().add(_t(-.1,.08,.06)),n(-.46,2.64,.28),n(-.76,3,.45),n(-.84,3.44,.49)];No(t,i,[.122,.102,.092,.1],12,3,.06,2.8),w1(t,o,i[3],_t(-.18,.98,.12),.1,.152,7);const c=[l.clone().add(_t(-.02,0,-.04)),n(-.08,2.74,-.34),n(-.14,3.28,-.56),n(-.12,3.72,-.62)];No(t,c,[.132,.112,.1,.108],12,3,.05,3.6),w1(t,o,c[3],_t(-.04,.98,-.18),.108,.156,7)}function du(t,o,e,s,r,n,a){const d=It(r,n),l=[_t(r,d-.2,n),_t(r,d+a*.35,n),_t(r,d+a*.72,n),_t(r,d+a,n)];No(t,l,[.3,.22,.12,.028],12,3);const m=19;for(let v=0;v<m;v++){const i=v/(m-1),c=d+kt(2.4,a-.18,i),f=kt(3.45,.38,Math.pow(i,.9)),g=v<7?8:v<14?7:6,p=v*.68;for(let h=0;h<6;h++){const M=p+h/6*Math.PI*2+y(s,-.18,.18),w=_t(r+Math.cos(M)*.14,c-.04,n+Math.sin(M)*.14),S=_t(Math.cos(M)*.85,.52,Math.sin(M)*.85);so(e,w,S,kt(.64,.28,i),kt(.24,.13,i),y(s,-.45,.45),.035,y(s,.08,.24))}for(let h=0;h<g;h++){const M=p+h/g*Math.PI*2+y(s,-.07,.07),w=Math.cos(M),S=Math.sin(M),k=-S,z=w,x=_t(r,c,n),b=_t(r+w*f*.56,c-f*.06,n+S*f*.56),P=_t(r+w*f,c+f*.19,n+S*f);Kt(t,x,b,kt(.052,.02,i),kt(.032,.012,i),5),Kt(o,x.clone().lerp(b,.18),b.clone().add(_t(0,.03,0)),kt(.14,.06,i),kt(.11,.045,i),6),Kt(o,b.clone().add(_t(0,.03,0)),P.clone().add(_t(0,.04,0)),kt(.11,.045,i),kt(.042,.018,i),6);const A=Math.max(5,Math.round(f*4.2));for(let E=1;E<=A;E++){const j=E/A,I=j<.56?x.clone().lerp(b,j/.56):b.clone().lerp(P,(j-.56)/.44),_=kt(1,.58,j*.72)*kt(1,.48,i);for(const G of[-1,1]){const T=_t(w*.64+k*G*.74,y(s,.24,.58),S*.64+z*G*.74);so(e,I,T,y(s,.34,.48)*_,y(s,.14,.2)*_,y(s,-.55,.55),.03,y(s,.08,.3));const R=_t(w*.42+k*G*.46,y(s,.72,1.08),S*.42+z*G*.46);so(e,I.clone().add(_t(0,.03,0)),R,y(s,.24,.36)*_,y(s,.11,.16)*_,y(s,-.7,.7),.025,y(s,.1,.34))}}for(let E=0;E<4;E++){const j=_t(w*.78+k*(E-1.5)*.36,y(s,.55,.98),S*.78+z*(E-1.5)*.36);so(e,P,j,kt(.38,.2,i),kt(.15,.09,i),y(s,-.45,.45),.025,y(s,.1,.32))}}}const u=_t(r,d+a-.22,n);Kt(o,u,u.clone().add(_t(0,.65,0)),.075,.014,6);for(let v=0;v<10;v++){const i=v*2.39996+s()*.22,c=u.clone().add(_t(Math.cos(i)*.05,v*.06,Math.sin(i)*.05)),f=_t(Math.cos(i)*.32,1,Math.sin(i)*.32);so(e,c,f,y(s,.26,.38),y(s,.1,.15),y(s,-.45,.45),.02,y(s,.08,.28))}}function fu(t,o,e,s,r,n,a,d,l){const m=It(s,r),u=y(e,-.07,.07),v=y(e,-.07,.07),i=e()*Math.PI*2,c=10,f=[0,.16,.38,.58,.75,.87,.94],g=[.94,.98,.94,.82,.64,.38,.18],p=[];for(let x=0;x<f.length;x++){const b=f[x],P=x===0?m-.22:m+n*b,A=s+u*b,E=r+v*b,j=a*g[x],I=[];for(let _=0;_<c;_++){const G=_/c*Math.PI*2+i*.25,T=1+.08*Math.sin(G*2+i+b*3.1)+.05*Math.cos(G*3-i*1.4+b*4.5),R=j*T;I.push([A+Math.cos(G)*R,P,E+Math.sin(G)*R])}p.push(I)}for(let x=0;x+1<p.length;x++){const b=p[x],P=p[x+1];for(let A=0;A<c;A++){const E=(A+1)%c;t.quad(b[E],b[A],P[A],P[E])}}const h=[s+u*.97,m+n*.97,r+v*.97],M=p[p.length-1],w=[0,1,0],S=t.vertex(h,w,0,0);for(let x=0;x<c;x++){const b=(x+1)%c,P=t.vertex(M[b],w,0,0),A=t.vertex(M[x],w,0,0);t.tri(S,P,A)}const k=12;for(let x=0;x<k;x++){const b=.06+x/(k-1)*.88,P=m+n*b,A=s+u*b,E=r+v*b,j=b<.36?kt(.95,.98,b/.36):kt(.98,.22,Math.pow((b-.36)/.64,1.25)),I=a*j,_=8;for(let G=0;G<_;G++){const T=i+x*.48+G/_*Math.PI*2+y(e,-.18,.18),R=Math.cos(T),D=Math.sin(T),C=R*d+D*l>-.15?4:1,F=_t(A+R*I*.9,P,E+D*I*.9),V=-D,$=R;for(let N=0;N<C;N++){const K=F.clone().add(_t(V*y(e,-.16,.16)+R*y(e,-.04,.05),y(e,-.2,.22),$*y(e,-.16,.16)+D*y(e,-.04,.05))),tt=_t(R*y(e,.36,.72)+V*y(e,-.34,.34),y(e,.65,1.08),D*y(e,.36,.72)+$*y(e,-.34,.34)),ft=kt(.37,.23,b)*y(e,.84,1.18),bt=ft*y(e,.44,.58);so(o,K,tt,ft,bt,y(e,-.75,.75),ft*.09,y(e,.1,.46))}}}const z=_t(s+u*.94,m+n*.92,r+v*.94);for(let x=0;x<12;x++){const b=x*2.39996+e()*.35,P=a*y(e,.06,.24),A=z.clone().add(_t(Math.cos(b)*P,y(e,-.14,.16),Math.sin(b)*P)),E=_t(Math.cos(b)*y(e,.28,.55),y(e,.75,1.05),Math.sin(b)*y(e,.28,.55)),j=y(e,.23,.33);so(o,A,E,j,j*y(e,.46,.6),y(e,-.8,.8),j*.09,y(e,.12,.44))}}function I2(t,o,e,s,r,n=0){const a=o(t.base.ironGreen),d=o(t.base.steel),l=o(t.base.ceramicWhite),m=It(e,s)+n;Kt(a,_t(e,m-.18-n,s),_t(e,m+.04,s),.075,.075,8),Y0(a,e,s,1,0,-.14,.14,-.14,.14,m-.02,m+.035);for(const f of[-.1,.1])for(const g of[-.1,.1])Kt(d,_t(e+f,m+.03,s+g),_t(e+f,m+.055,s+g),.012,.012,6);const u=m+r-.56;Kt(a,_t(e,m+.035,s),_t(e,m+.52,s),.095,.068,10),Kt(a,_t(e,m+.52,s),_t(e,u,s),.056,.038,10),Kt(a,_t(e,m+.49,s),_t(e,m+.55,s),.088,.078,10);const v=u+.09,i=v+.28,c=i+.19;Kt(a,_t(e,u,s),_t(e,v,s),.065,.14,6),Kt(l,_t(e,v,s),_t(e,i,s),.135,.195,6);for(let f=0;f<6;f++){const g=f/6*Math.PI*2;Kt(a,_t(e+Math.cos(g)*.142,v,s+Math.sin(g)*.142),_t(e+Math.cos(g)*.202,i,s+Math.sin(g)*.202),.011,.011,4)}Kt(a,_t(e,i,s),_t(e,c,s),.25,.025,6),Kt(a,_t(e,c,s),_t(e,c+.08,s),.024,.008,6)}function _2(t,o,e,s,r=.87){const n=o(t.redStripe),a=o(t.base.ironBlack),d=It(e,s);uc(a,e,d,s,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const l=.074;uc(n,e,d,s,[[l,.01],[l,r*.34],[l,r*.69],[l,r-.042],[l*.94,r-.022],[l*.72,r-.007],[l*.36,r],[0,r+.004]],20,1,r)}function E2(t,o,e){const s=o(t.base.painted),r=o(t.base.lifeRing),n=o(t.redStripe),a=o(t.base.ironBlack),d=o(t.base.steel),{pivot:l,frame:m,rest:u,pivY:v,restY:i,armLen:c,angle:f,start:g,halfWidth:p}=e,{ax:h,az:M,cx:w,cz:S,ox:k,oz:z}=m;Y0(a,l[0],l[1],h,M,-.21,.21,-.19,.19,v-.12,v+.08),Y0(s,l[0],l[1],h,M,-.19,.19,-.17,.17,v+.08,v+1.04),Y0(r,l[0],l[1],h,M,-.2,.2,-.18,.18,v+1.04,v+1.12),Kt(d,_t(l[0]-M*.17,v+.95,l[1]+h*.17),_t(l[0]-M*.25,v+.95,l[1]+h*.25),.075,.068,12);const x=v+.95,b=Math.cos(f),P=Math.sin(f),A=f>0?0:(i-v)/Math.max(.1,c),E=(K,tt,ft)=>[k+h*(K*b-tt*P)+w*ft,x+K*P+tt*b+K*A,z+M*(K*b-tt*P)+S*ft],j=2,I=2+c-g,_=E(g,-.045,-p),G=E(c,-.045,-p),T=E(c,-.045,p),R=E(g,-.045,p),D=E(g,.045,-p),W=E(c,.045,-p),C=E(c,.045,p),F=E(g,.045,p);n.quadUV(R,T,C,F,[j,0],[I,0],[I,.09],[j,.09]),n.quadUV(G,_,D,W,[I,0],[j,0],[j,.09],[I,.09]),n.quadUV(F,C,W,D,[j,0],[I,0],[I,.05],[j,.05]),n.quadUV(_,G,T,R,[j,0],[I,0],[I,.05],[j,.05]),n.quadUV(T,G,W,C,[I,0],[I+.05,0],[I+.05,.09],[I,.09]),n.quadUV(_,R,F,D,[j,0],[j+.05,0],[j+.05,.09],[j,.09]);const[V,$]=u,N=It(V,$);Y0(d,V,$,h,M,-.11,.11,-.11,.11,N-.1,N+.025),Y0(r,V,$,h,M,-.04,.04,-.04,.04,N+.025,N+.91),Kt(r,_t(V,N+.9,$),_t(V+w*.075,N+1.03,$+S*.075),.018,.014,6),Kt(r,_t(V,N+.9,$),_t(V-w*.075,N+1.03,$-S*.075),.018,.014,6),Y0(a,V,$,h,M,-.09,-.04,-.04,.04,N+.52,N+.64)}function pu(t,o,e){const s=o(t.carPaint),r=o(t.carGlass),n=o(t.tyre),a=o(t.base.steel),d=o(t.base.ironBlack),l=o(t.base.ceramicWhite),m=o(t.base.lifeRing),u=e.length,v=e.width,i=e.height,c=Math.cos(e.angle),f=Math.sin(e.angle),g=-f,p=c,h=u*.31,M=It(e.x-c*h,e.z-f*h),w=It(e.x+c*h,e.z+f*h),S=ee=>kt(M,w,ee/(2*h)+.5),k=(ee,Ht,Ae)=>[e.x+c*ee+g*Ae,S(ee)+Ht,e.z+f*ee+p*Ae],z=(ee,Ht,Ae,$t,oe)=>[k(ee,oe,Ae),k(Ht,oe,Ae),k(Ht,oe,$t),k(ee,oe,$t)],x=(ee,Ht,Ae=!0)=>{const $t=Ht.length,oe=Ht[0].length,qe=Array.from({length:$t},()=>Array.from({length:oe},()=>[0,0,0])),Fe=(Ut,it,Mt)=>{const wt=Ht[Ut+1][it],Et=Ht[Ut][it],Nt=Ht[Ut+1][Mt],Rt=Et[0]-wt[0],Ft=Et[1]-wt[1],ne=Et[2]-wt[2],te=Nt[0]-wt[0],re=Nt[1]-wt[1],me=Nt[2]-wt[2],le=Ft*me-ne*re,he=ne*te-Rt*me,Re=Rt*re-Ft*te;for(const[We,Zt]of[[Ut+1,it],[Ut,it],[Ut,Mt],[Ut+1,Mt]])qe[We][Zt][0]+=le,qe[We][Zt][1]+=he,qe[We][Zt][2]+=Re};for(let Ut=0;Ut+1<$t;Ut++)for(let it=0;it+1<oe;it++)Fe(Ut,it,it+1);const Le=ee.vertexCount;for(let Ut=0;Ut<$t;Ut++)for(let it=0;it<oe;it++){const Mt=qe[Ut][it],wt=Math.hypot(Mt[0],Mt[1],Mt[2])||1;ee.vertex(Ht[Ut][it],[Mt[0]/wt,Mt[1]/wt,Mt[2]/wt],Ut/Math.max(1,$t-1),it/Math.max(1,oe-1))}for(let Ut=0;Ut+1<$t;Ut++)for(let it=0;it+1<oe;it++){const Mt=Le+(Ut+1)*oe+it,wt=Le+Ut*oe+it,Et=Le+Ut*oe+(it+1),Nt=Le+(Ut+1)*oe+(it+1);ee.tri(Mt,wt,Et),ee.tri(Mt,Et,Nt)}if(Ae)for(let Ut=0;Ut+1<$t;Ut++)ee.quad(Ht[Ut+1][oe-1],Ht[Ut][oe-1],Ht[Ut][0],Ht[Ut+1][0]);const Qt=(Ut,it)=>{let Mt=0,wt=0,Et=0;for(const te of Ut)Mt+=te[0],wt+=te[1],Et+=te[2];const Nt=[Mt/oe,wt/oe,Et/oe],Rt=it?[c,0,f]:[-c,0,-f],Ft=ee.vertex(Nt,Rt,0,0),ne=ee.vertexCount;for(let te=0;te<oe;te++){const re=it?$t-1:0,me=qe[re][te],le=Math.hypot(me[0],me[1],me[2])||1;let he=Rt[0]*.65+me[0]/le*.35,Re=Rt[1]*.65+me[1]/le*.35,We=Rt[2]*.65+me[2]/le*.35;const Zt=Math.hypot(he,Re,We)||1;ee.vertex(Ut[te],[he/Zt,Re/Zt,We/Zt],0,0)}for(let te=0;te<oe;te++){const re=(te+1)%oe;it?ee.tri(Ft,ne+te,ne+re):ee.tri(Ft,ne+re,ne+te)}};Qt(Ht[0],!1),Qt(Ht[$t-1],!0)},b=(ee,Ht,Ae,$t,oe,qe,Fe,Le,Qt,Ut,it,Mt,wt)=>[k(ee,Ht,-Ae),k(ee,$t,-oe),k(ee,qe,-Fe),k(ee,Le,-Qt),k(ee,Ut,-it),k(ee,Mt,-wt),k(ee,Mt,wt),k(ee,Ut,it),k(ee,Le,Qt),k(ee,qe,Fe),k(ee,$t,oe),k(ee,Ht,Ae)],P=i>1.53,A=i<=1.47,E=P?.325:.295,j=.2,I=v*.5,_=u*.5,G=P?.24:.2,T=P?.92:.83,R=P?.86:.76,D=P?.66:.57,W=P?.92:A?.86:.81;for(const ee of[-1,1]){const Ht=ee*h,Ae=S(Ht)+E;for(const $t of[-1,1]){const oe=$t*(I-.018),qe=oe-$t*j,Fe=_t(e.x+c*Ht+g*qe,Ae,e.z+f*Ht+p*qe),Le=_t(e.x+c*Ht+g*oe,Ae,e.z+f*Ht+p*oe);Kt(n,Fe,Le,E,E,18);const Qt=oe+$t*.016,Ut=qe-$t*.035;Kt(d,_t(e.x+c*Ht+g*Ut,Ae+.022,e.z+f*Ht+p*Ut),_t(e.x+c*Ht+g*Qt,Ae+.022,e.z+f*Ht+p*Qt),E*1.13,E*1.09,16);const it=_t(e.x+c*Ht+g*(oe-$t*.006),Ae,e.z+f*Ht+p*(oe-$t*.006)),Mt=_t(e.x+c*Ht+g*(oe+$t*.015),Ae,e.z+f*Ht+p*(oe+$t*.015));Kt(a,it,Mt,E*.68,E*.6,16);const wt=_t(e.x+c*Ht+g*(oe+$t*.022),Ae,e.z+f*Ht+p*(oe+$t*.022));Kt(d,Mt,wt,E*.22,E*.16,10)}}sn(d,z(-_+.14,_-.14,-I+.16,I-.16,G-.04),z(-_+.1,_-.1,-I+.1,I-.1,G+.08)),s.seed=e.seed;const C=_*.43,F=A||P?-_+.28:-_*.64,V=kt(C,_-.22,.38),$=kt(C,_-.16,.74),N=[b(-_,G+.1,I*.64,G+.17,I*.76,.52,I*.81,W-.16,I*.78,W-.06,I*.7,W-.03,I*.48),b(-_+.13,G+.03,I*.82,G+.09,I*.93,.55,I*.97,W-.09,I*.94,W-.01,I*.86,W+.02,I*.66),b(F,G,I*.89,G+.06,I*.97,.56,I,T-.08,I*.98,T,I*.91,T+.03,I*.72),b(kt(F,C,.34),G,I*.9,G+.06,I*.98,.55,I,T-.08,I*.98,T,I*.91,T+.025,I*.74),b(kt(F,C,.72),G,I*.9,G+.06,I*.98,.55,I,T-.08,I*.97,T-.01,I*.9,T+.02,I*.72),b(C,G,I*.89,G+.06,I*.97,.54,I,R-.06,I*.96,R+.01,I*.88,R+.055,I*.62),b(V,G+.01,I*.88,G+.07,I*.96,.51,I*.98,kt(R,D,.3)-.05,I*.93,kt(R,D,.28),I*.84,kt(R,D,.24)+.048,I*.56),b($,G+.02,I*.84,G+.08,I*.92,.47,I*.94,kt(R,D,.74)-.04,I*.88,kt(R,D,.74)+.01,I*.78,kt(R,D,.72)+.045,I*.5),b(_-.13,G+.04,I*.76,G+.1,I*.86,.44,I*.89,D-.02,I*.82,D+.025,I*.72,D+.04,I*.44),b(_,G+.09,I*.58,G+.15,I*.69,.41,I*.74,D-.07,I*.68,D-.03,I*.58,D-.015,I*.34)];x(s,N,!0);const K=_*.06,tt=P?-_+.34:A?-_+.42:-_*.44,ft=kt(tt,K,.52),bt=P?-_+.14:A?-_+.16:-_*.64,Wt=C-.01,Tt=I*.88,Ct=I*.69,jt=I*.5,Ot=i-.06,pe=(ee,Ht,Ae,$t,oe,qe,Fe)=>[k(ee,Ht,-oe),k(ee,Ae,-qe),k(ee,$t,-Fe),k(ee,$t,Fe),k(ee,Ae,qe),k(ee,Ht,oe)],Gt=kt(T,Ot,.54),se=kt(Tt,Ct,.46)+.025;x(r,[pe(bt,T-.02,T+.04,T+.08,Tt*.82,Tt*.78,Tt*.7),pe(kt(bt,tt,.65),T-.02,kt(T,Ot,.48),kt(T,Ot,.82),Tt*.94,se*.94,Ct*.96),pe(tt+.06,T-.02,Gt,Ot-.008,Tt,se,Ct),pe(ft,T-.02,Gt+.01,Ot+.006,Tt,se+.01,Ct+.008),pe(K-.04,T-.02,Gt,Ot-.01,Tt*.98,se*.98,Ct*.98),pe(kt(K,Wt,.58),T-.02,kt(T,Ot,.36),kt(T,Ot,.56),Tt*.94,Tt*.86,Ct*.95),pe(Wt,T-.02,T+.03,T+.06,Tt*.84,Tt*.78,Tt*.68)],!1);const xe=(ee,Ht,Ae,$t,oe)=>[k(ee,Ht-.018,-$t),k(ee,Ht,-$t*.94),k(ee,kt(Ht,Ae,.68),-kt($t,oe,.55)),k(ee,Ae,-oe),k(ee,Ae,oe),k(ee,kt(Ht,Ae,.68),kt($t,oe,.55)),k(ee,Ht,$t*.94),k(ee,Ht-.018,$t)];x(s,[xe(tt-.04,Ot-.018,i-.038,Ct*.98,jt*.92),xe(tt+.18,Ot+.002,i-.006,Ct+.014,jt+.02),xe(ft,Ot+.012,i+.008,Ct+.018,jt+.025),xe(K-.16,Ot+.004,i-.008,Ct+.012,jt+.015),xe(K+.04,Ot-.02,i-.044,Ct*.97,jt*.9)],!0);for(const ee of[-1,1]){const Ht=ee*(Tt*.85),Ae=ee*(Ct*.96),$t=ee*(Tt*.96),oe=ee*(Ct*.98);Kt(s,_t(...k(Wt,T-.01,Ht)),_t(...k(K,Ot,Ae)),.032,.026,8);const qe=kt(tt,K,.5);Kt(d,_t(...k(qe,T-.01,$t)),_t(...k(qe,Ot,oe)),.03,.026,8),Kt(s,_t(...k(bt+.05,T-.01,$t)),_t(...k(tt+.04,Ot,oe)),.052,.042,8);const Fe=C-.16,Le=_t(...k(Fe,T+.01,ee*(I*.91))),Qt=_t(...k(Fe-.03,T+.048,ee*(I+.1)));Kt(d,Le,Qt,.016,.014,6);const Ut=Math.min(ee*(I+.03),ee*(I+.14)),it=Math.max(ee*(I+.03),ee*(I+.14)),Mt=Math.min(ee*(I+.045),ee*(I+.125)),wt=Math.max(ee*(I+.045),ee*(I+.125));sn(s,z(Fe-.08,Fe+.02,Ut,it,T+.018),z(Fe-.06,Fe+.01,Mt,wt,T+.095))}sn(d,z(_-.09,_-.002,-.44,.44,G+.08),z(_-.1,_+.004,-.4,.4,G+.18)),sn(d,z(_-.09,_+.005,-.33,.33,D-.155),z(_-.11,_-.008,-.3,.3,D-.055));for(const ee of[-1,1]){const Ht=ee*.33,Ae=ee*(I*.77),$t=ee*(I*.95),oe=Math.min(Ht,Ae),qe=Math.max(Ht,Ae),Fe=D-.135,Le=D-.048;sn(d,z(_-.11,_+.002,oe,qe,Fe-.014),z(_-.13,_-.012,oe,qe,Le+.014));const Qt=ee>0?[k(_+.008,Fe,Ht),k(_-.045,Fe+.01,Ae)]:[k(_-.045,Fe+.01,Ae),k(_+.008,Fe,Ht)],Ut=ee>0?[k(_-.012,Le,Ht),k(_-.07,Le+.015,Ae)]:[k(_-.07,Le+.015,Ae),k(_-.012,Le,Ht)];l.quad(Qt[1],Qt[0],Ut[0],Ut[1]);const it=k(_-.045,Fe+.01,Ae),Mt=k(_-.23,Fe+.042,$t),wt=k(_-.07,Le+.015,Ae),Et=k(_-.26,Le+.048,$t);ee>0?l.quad(Mt,it,wt,Et):l.quad(it,Mt,Et,wt);const Nt=ee*(I*.81),Rt=ee*(I*.965),Ft=W-.21,ne=W-.09,te=Math.min(Ht,Nt),re=Math.max(Ht,Nt);sn(d,z(-_-.006,-_+.08,te,re,Ft-.012),z(-_+.006,-_+.095,te,re,ne+.012));const me=k(-_-.01,Ft,Ht),le=k(-_+.042,Ft+.01,Nt),he=k(-_+.01,ne,Ht),Re=k(-_+.064,ne+.01,Nt);ee>0?m.quad(me,le,Re,he):m.quad(le,me,he,Re);const We=k(-_+.23,Ft+.025,Rt),Zt=k(-_+.24,ne+.025,Rt);ee>0?m.quad(le,We,Zt,Re):m.quad(We,le,Re,Zt)}sn(d,z(-_-.002,-_+.09,-I*.6,I*.6,G+.08),z(-_+.008,-_+.1,-I*.64,I*.64,G+.17)),sn(l,z(_-.025,_+.01,-.23,.23,G+.16),z(_-.03,_+.008,-.23,.23,G+.255)),sn(l,z(-_-.01,-_+.025,-.23,.23,G+.2),z(-_-.008,-_+.03,-.23,.23,G+.295))}function Ir(t,o,e,s,r,n,a,d,l,m,u){const v=e(t),i=e(o.base.ironBlack),c=e(o.tyre),f=-a,g=n,p=u??It(s,r),h=d*.5,M=l*.5;for(const S of[-1,1])for(const k of[-1,1]){const z=s+n*S*(h-.16)+f*k*(M-.16),x=r+a*S*(h-.16)+g*k*(M-.16);Kt(c,_t(z-n*.03,p+.1,x-a*.03),_t(z+n*.03,p+.1,x+a*.03),.1,.1,8)}const w=(S,k,z)=>[s+n*S+f*z,p+k,r+a*S+g*z];sn(v,[w(-h+.07,.18,-M+.07),w(h-.07,.18,-M+.07),w(h-.07,.18,M-.07),w(-h+.07,.18,M-.07)],[w(-h+.02,m-.16,-M+.02),w(h-.02,m-.16,-M+.02),w(h-.02,m-.16,M-.02),w(-h+.02,m-.16,M-.02)]),Y0(v,s,r,n,a,-h-.02,h+.02,-M-.02,M+.02,p+m-.16,p+m-.08),sn(v,[w(-h,m-.08,-M),w(h,m-.08,-M),w(h,m-.08,M),w(-h,m-.08,M)],[w(-h+.1,m,-M+.08),w(h-.1,m,-M+.08),w(h-.1,m,M-.08),w(-h+.1,m,M-.08)]);for(const S of[-1,1])Kt(i,_t(s+n*S*(h-.02),p+m*.56,r+a*S*(h-.02)),_t(s+n*S*(h+.07),p+m*.56,r+a*S*(h+.07)),.032,.028,6);Y0(i,s,r,n,a,-h*.6,h*.6,M+.01,M+.05,p+m-.14,p+m-.1)}function uu(t,o,e,s,r,n){const a=o(t.greenIgloo),d=o(t.base.ironBlack),l=o(t.base.steel),m=It(e,s);Kt(d,_t(e,m-.08,s),_t(e,m+.1,s),.74,.72,12);const u=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<u.length;f++)Kt(a,_t(e,m+u[f][0],s),_t(e,m+u[f+1][0],s),u[f][1],u[f+1][1],12);Kt(l,_t(e,m+1.63,s),_t(e,m+1.78,s),.06,.04,8);const v=Math.hypot(r,n)||1,i=r/v,c=n/v;Kt(d,_t(e+i*.56,m+1.16,s+c*.56),_t(e+i*.69,m+1.2,s+c*.69),.14,.13,10)}function mu(t,o,e,s,r,n){const a=o(t.base.timberBench),d=o(t.base.ironBlack),l=It(e,s),m=Math.hypot(r,n)||1,u=r/m,i=n/m,c=-u,f=1.55;for(let g=0;g<4;g++){const p=-.15+g*.105;Y0(a,e,s,i,c,-f*.5,f*.5,p-.044,p+.044,l+.425,l+.458)}for(let g=0;g<3;g++){const p=-.22-g*.025,h=l+.54+g*.115;Y0(a,e,s,i,c,-f*.5,f*.5,p-.016,p+.016,h,h+.088)}for(const g of[-f*.5+.14,f*.5-.14])Y0(d,e,s,i,c,g-.024,g+.024,.15,.2,l-.08,l+.44),Y0(d,e,s,i,c,g-.024,g+.024,-.25,-.2,l-.08,l+.86),Y0(d,e,s,i,c,g-.02,g+.02,-.22,.19,l+.39,l+.43),Y0(d,e,s,i,c,g-.022,g+.022,-.22,.18,l+.61,l+.645),Y0(d,e,s,i,c,g-.018,g+.018,.14,.18,l+.43,l+.62)}function gu(t,o,e,s,r,n){const a=o(t.base.steel),d=o(t.base.ceramicWhite),l=o(t.base.ironBlack),m=o(t.carGlass),u=It(e,s),v=Math.hypot(r,n)||1,i=r/v,c=n/v,f=c,g=-i,p=3.25;Kt(a,_t(e,u-.15,s),_t(e,u+p,s),.042,.036,10);const h=u+.84,M=u+2.28;Y0(a,e,s,f,g,-.37,.37,.04,.072,h-.02,M+.02),Y0(d,e,s,f,g,-.34,.34,.072,.08,h,M),Y0(d,e,s,f,g,-.34,.34,.032,.04,h,M),Y0(l,e,s,f,g,-.055,.055,.02,.14,u+2.7,u+2.79);const w=u+p;Kt(l,_t(e,w-.02,s),_t(e+i*.42,w+.13,s+c*.42),.034,.028,6);const S=e+i*.44,k=s+c*.44,z=w+.14,x=(b,P,A)=>[S+f*b+i*A,z+P+A*.3,k+g*b+c*A];sn(l,[x(-.14,-.025,-.34),x(.14,-.025,-.34),x(.14,-.025,.34),x(-.14,-.025,.34)],[x(-.14,.025,-.34),x(.14,.025,-.34),x(.14,.025,.34),x(-.14,.025,.34)]),sn(m,[x(-.12,.025,-.31),x(.12,.025,-.31),x(.12,.025,.31),x(-.12,.025,.31)],[x(-.12,.034,-.31),x(.12,.034,-.31),x(.12,.034,.31),x(-.12,.034,.31)]),sn(d,[x(-.1,-.034,.02),x(.1,-.034,.02),x(.1,-.034,.3),x(-.1,-.034,.3)],[x(-.1,-.024,.02),x(.1,-.024,.02),x(.1,-.024,.3),x(-.1,-.024,.3)])}function vu(t,o,e,s,r,n){const a=o(t.base.steel),d=o(t.disabledBlue),l=o(t.sign("wheelchair")),m=It(e,s),u=Math.hypot(r,n)||1,v=r/u,i=n/u,c=i,f=-v,g=2.15;Kt(a,_t(e,m-.14,s),_t(e,m+g,s),.032,.03,12);const p=.25,h=m+g-.5,M=m+g;Y0(a,e,s,c,f,-p,p,.024,.042,h,M),Y0(d,e,s,c,f,-.242,p-.008,.042,.05,h+.008,M-.008);const w=(k,z,x)=>[e+c*k+v*x,z,s+f*k+i*x],S=p-.008;l.quadUV(w(-S,h+.008,.052),w(S,h+.008,.052),w(S,M-.008,.052),w(-S,M-.008,.052),[0,0],[1,0],[1,1],[0,1])}function wu(t,o){var m;const e=Yt(39601),s=o(t.base.bark),r=o(t.base.palmBark),n=o(t.base.timberGreen),a=o(t.base.foliageCore),d=o(t.leaf),l=Ic(e,.55,(u,v,i,c,f)=>Kt(s,u,v,i,c,f),(u,v,i,c,f,g,p)=>Tc(d,u,v,i,c,f,g,p));{const[u,v]=tc,i=.16;A2(a,d,e,u,v,4.45,.85,.78,36,i,.14,.4);const c=hs.island.tallPalm;cs(r,n,d,e,c.x,c.z,c.height,18);const f=hs.island.euphorbia;ru(s,n,e,f.x,f.z,f.height,i);for(const g of hs.island.plants){const[p,h]=g.at;ja(r,n,d,e,p,h,g.scale,i)}for(const[g,p,h]of[[u+1.55,v-1.25,.95],[u-1.35,v+1.85,.85],[u+2,v+.15,.8]])gi(s,d,e,g,p,h,i)}{const u=hs.centreRowPalms.items,v=[9.6,10.6,9.1,11,8.6,10.1];for(let z=0;z<Y1.length;z++){const[x,b]=Y1[z],P=(m=u[z])==null?void 0:m.at,A=Number.isFinite(x)?x:P?P[0]:-80,E=Number.isFinite(b)?b:P?P[1]:-30;cs(r,n,d,e,A,E,v[z%v.length],16)}iu(a,d,e);const i=wa.junctionLawn,[c,f]=P0(i.pollardedTree.s,i.pollardedTree.o);hu(s,e,c,f);{const[z,x]=P0(129.6,-6.4),b=It(z,x),P=(_,G,T)=>_t(z+_,b+G,x+T);No(s,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=P(.02,1.85,-.06),E=[.2,1.85,3.45,5.05];for(const _ of E){const G=y(e,.95,1.35),T=A.clone().add(_t(Math.cos(_)*G*.55,y(e,.45,.72),Math.sin(_)*G*.55)),R=A.clone().add(_t(Math.cos(_)*G,y(e,.95,1.32),Math.sin(_)*G));No(s,[A,T,R],[.095,.062,.028],8,2),Da(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const W=D*2.39996+e()*.4,C=y(e,-.25,.85),F=Math.cos(C),V=_t(Math.cos(W)*F,Math.sin(C),Math.sin(W)*F),$=R.clone().addScaledVector(V,y(e,.12,.58)),N=y(e,.24,.36);so(d,$,V,N,N*.58,y(e,-1,1),.03,y(e,.38,.78))}}Da(a,z,b+3.2,x,.92,.42,.92,10,6);for(let _=0;_<26;_++){const G=_*2.39996+e()*.35,T=y(e,.15,1.45),R=_t(z+Math.cos(G)*T,b+y(e,2.85,3.68),x+Math.sin(G)*T),D=_t(Math.cos(G)*.75,y(e,.1,.85),Math.sin(G)*.75),W=y(e,.24,.38);so(d,R,D,W,W*.56,y(e,-1.1,1.1),.03,y(e,.4,.8))}const[j,I]=P0(129.1,-7.2);qa(n,d,e,j,I,.52)}const[g,p]=P0(i.featheryTree.s,i.featheryTree.o);is(s,d,e,g,p,4.6,2.1,.34,.74,.18,5);const[h,M]=P0(i.birdOfParadise.s,i.birdOfParadise.o);qa(n,d,e,h,M,.8);const[w,S]=wa.junctionLantern.at,k=Math.max(.14,mi(w,S)+.055-It(w,S));I2(t,o,w,S,wa.junctionLantern.height,k);for(const z of hs.westStripTrees.items){const[x,b]=z.at,P=mi(x,b);z.kind==="palm"?cs(r,n,d,e,x,b,9.4*z.scale,16,P):is(s,d,e,x,b,5.8*z.scale,2.5*z.scale,.26,.64,.19,4,P)}for(const[z,x]of[[10,24],[32,46],[54,68],[82,95]])Ar(a,s,d,e,[vs(z,3.65),vs(x,3.65)],.55,.65,!1,0,.16,.38,mi)}{const u=o(t.plaster),v=o(t.base.timberDark),i=o(t.base.ironBlack),c=-42.75,f=-41.25,g=7.75,[p,h]=lo(0,0),[M,w]=lo(0,-1),S=Math.hypot(M-p,w-h)||1,k=(M-p)/S,z=(w-h)/S,x=(G,T)=>{const R=Math.abs(T-G),D=[],W=Math.max(2,Math.round(R/4));for(let N=0;N<=W;N++)D.push(lo(kt(G,T,N/W),g));Ka(a,d,e,D,1.04,3.65,!1,0,.1,.42,0);const C=G+.4,F=T-.4;if(F<=C)return;const $=Math.max(2,Math.round((F-C)/1.18)+1);for(let N=0;N<$;N++){const K=$>1?N/($-1):.5,tt=kt(C,F,K),ft=N===0||N===$-1,bt=ft?.04:y(e,0,.16),[Wt,Tt]=lo(tt,g+bt),Ct=5.1+.55*Math.sin(tt*.14+.5)+.32*Math.cos(tt*.33)+y(e,-.28,.34),jt=Math.max(4.35,Math.min(6.1,Ct)),Ot=ft?.6:y(e,.6,.7);fu(a,d,e,Wt,Tt,jt,Ot,k,z)}};x(-98,c-.38),x(f+.38,-11.2);{const G=lo(c,g),T=lo(f,g),R=T[0]-G[0],D=T[1]-G[1],W=Math.hypot(R,D)||1,C=R/W,F=D/W,V=lo((c+f)*.5,g),$=It(V[0],V[1]);for(const K of[c-.18,f+.18]){const[tt,ft]=lo(K,g-.1),bt=It(tt,ft);Y0(u,tt,ft,C,F,-.18,.18,-.2,.2,bt-.16,bt+2.28),Y0(u,tt,ft,C,F,-.22,.22,-.24,.24,bt+2.28,bt+2.36)}const N=9;for(let K=0;K<N;K++){const tt=kt(-W*.48,W*.48,K/N),ft=kt(-W*.48,W*.48,(K+.86)/N);Y0(v,V[0],V[1],C,F,tt,ft,-.028,.028,$+.05,$+2.02)}Y0(v,V[0],V[1],C,F,-W*.49,W*.49,-.045,.045,$+.35,$+.47),Y0(v,V[0],V[1],C,F,-W*.49,W*.49,-.045,.045,$+1.56,$+1.68),Y0(i,V[0],V[1],C,F,W*.34,W*.46,-.06,.06,$+1.02,$+1.12)}const b=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[G,T,R,D]of b)lu(s,d,e,G,T,R,D,.34);for(const G of hs.eastRoadTrees.items.slice(0,4)){const[T,R]=G.at;is(s,d,e,T,R,9.2*G.scale,3.1*G.scale,.22,.52,.24,5)}const[P,A]=[-100.4,-70.6];cs(r,n,d,e,P,A,11.2,18,It(P,A)+.195);const[E,j]=lo(3.45,-5.6),[I,_]=lo(8.2,-4.4);cs(r,n,d,e,E,j,11.8,18),cs(r,n,d,e,I,_,10.6,16)}{const u=on.parterre.corners,[v,i,c,f]=u,g=(v[0]+i[0]+c[0]+f[0])/4,p=(v[1]+i[1]+c[1]+f[1])/4,h=i[0]-v[0],M=i[1]-v[1],w=Math.hypot(h,M)||1,S=h/w,k=M/w,z=f[0]-v[0],x=f[1]-v[1],b=Math.hypot(z,x)||1,P=z/b,A=x/b,E=w*.5,j=b*.5,I=(Qt,Ut)=>[g+S*Qt+P*Ut,p+k*Qt+A*Ut],_=on.parterre.hedge.inset,G=E-_,T=j-_,R=-j+1.2;Ar(a,s,d,e,[I(-G,R),I(G,R),I(G,T),I(-G,T)],.55,.65,!0,.04,.14,.36,It,[2*G,2*T,2*G,2*T]);const[D,W]=on.parterre.fountain.centre;A2(a,d,e,D,W,on.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const Qt of[-1,1])for(const Ut of[-1,1]){const it=[I(Qt*(G-1.15),Ut*(T-1.25)),I(Qt*.9,Ut*(T-1.25)),I(Qt*.9,Ut*3.8),I(Qt*(G-1.15),Ut*1.6)];Ar(a,s,d,e,it,.32,.44,!0,.04,.14,.38);const[Mt,wt]=I(Qt*(G-2),Ut*(T-2.3));l.shrub(_t(Mt,It(Mt,wt)-.1,wt),Qt*2+Ut,.52,.55,1.68)}const[C,F]=on.parterre.nwCorner.topiaryAt,V=It(C,F);Kt(s,_t(C,V-.14,F),_t(C,V+.55,F),.13,.1,8),Kt(a,_t(C,V+.42,F),_t(C,V+1.38,F),.56,.54,12);for(let Qt=0;Qt<18;Qt++){const Ut=Qt/18*Math.PI*2,it=V+.48+Qt%3*.32;pc(s,d,e,_t(C,it,F),_t(Math.cos(Ut),.25,Math.sin(Ut)).normalize(),.52,.22,.12,4,.12,.34)}const[$,N]=on.parterre.nwCorner.yuccaAt;gi(s,d,e,$,N,.72);const K=.18;Ka(a,d,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,K,.12,.38,2),Ka(a,d,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,K,.12,.38,2);for(const Qt of hs.southEnd.plants){const[Ut,it]=Qt.at;Qt.kind==="norfolk_pine"?du(s,a,d,e,Ut,it,13.5):Qt.kind==="fan_palm"?ja(r,n,d,e,Ut,it,Qt.scale,K):Qt.kind==="bird_of_paradise"?qa(n,d,e,Ut,it,Qt.scale*1.12,K):cs(r,n,d,e,Ut,it,9.2*Qt.scale,16,It(Ut,it)+K)}qa(n,d,e,-47.4,32.2,1.18,K),qa(n,d,e,-48.6,33.3,1.05,K),ja(r,n,d,e,-49.7,33.6,.88,K),ja(r,n,d,e,-55.4,34.6,.86,K),gi(s,d,e,-47,32.5,.78,K);const bt=on.courtyard;is(s,d,e,bt.shadeTree.at[0],bt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),cs(r,n,d,e,bt.officePalm.at[0],bt.officePalm.at[1],10.6,16);for(const Qt of bt.southPalms)ja(r,n,d,e,Qt.at[0],Qt.at[1],Qt.scale);const[Wt,Tt]=wo.binYard.front,Ct=Tt[0]-Wt[0],jt=Tt[1]-Wt[1],Ot=Math.hypot(Ct,jt)||1,pe=Ct/Ot,Gt=jt/Ot,se=-.8547,xe=.5191,ee=(Qt,Ut)=>[Wt[0]+pe*Qt+se*Ut,Wt[1]+Gt*Qt+xe*Ut],Ht=It((Wt[0]+Tt[0])*.5,(Wt[1]+Tt[1])*.5),Ae=Ht+2.72;for(const[Qt,Ut]of[[3.75,.34],[10.4,-.32]]){const[it,Mt]=ee(Qt,Ut),[wt,Et]=ee(Qt+.15,Ut*.6),[Nt,Rt]=ee(Qt+.3,.02),Ft=_t(it,It(it,Mt)-.16,Mt),ne=_t(wt,Ht+1.35,Et),te=_t(Nt,Ae+.12,Rt);No(s,[Ft,ne,te],[.09,.068,.05],10,2)}{const[Ut,it]=ee(.25,.04);let Mt=_t(Ut,Ae+.12,it);for(let wt=1;wt<=12;wt++){const Et=kt(.25,13.85,wt/12),[Nt,Rt]=ee(Et,.05+.08*Math.sin(Et*1.1)),Ft=_t(Nt,Ae+.12+.07*Math.cos(Et*1.4),Rt);Kt(s,Mt,Ft,.042,.034,6),Mt=Ft}}const $t=36;for(let Qt=0;Qt<$t;Qt++){const Ut=Qt/($t-1),it=kt(.28,13.82,Ut),[Mt,wt]=ee(it,.1+.07*Math.sin(it*1.35)),Et=Math.exp(-Math.pow((it-4.8)/2.6,2))*.14,Nt=.8+.15*Math.sin(it*.85+.3)+.1*Math.cos(it*1.95-.6)+Et+y(e,-.05,.05),Rt=Math.max(.62,Math.min(1.12,Nt)),Ft=y(e,.44,.62);Da(a,Mt+se*.06,Ae+Rt*.36,wt+xe*.06,.34,Rt*.42,.34,8,5);for(let te=0;te<32;te++){const re=te*2.39996+e()*.45,me=y(e,-.12,.96),le=Math.cos(me),he=_t(Math.cos(re)*le,Math.sin(me),Math.sin(re)*le),Re=y(e,-.34,.34),We=y(e,-.32,Ft*.82),Zt=y(e,.02,Rt*.92),we=_t(Mt+pe*Re+se*We,Ae+Zt,wt+Gt*Re+xe*We),o0=te%6===0,s0=o0?y(e,.12,.17):y(e,.14,.2);so(d,we,he,s0,s0*y(e,.62,.78),y(e,-1.3,1.3),s0*.13,o0?y(e,1.06,1.44):y(e,.22,.62))}const ne=.44+.08*Math.sin(it*1.4+.9)+y(e,-.05,.06);for(let te=0;te<16;te++){const re=(te+y(e,.05,.95))/16,me=-re*ne,le=kt(.4,.16,re)+y(e,-.05,.07),he=y(e,-.26,.26),Re=_t(Mt+pe*he+se*le,Ae+.14+me,wt+Gt*he+xe*le),We=_t(se*y(e,.32,.78)+pe*y(e,-.45,.45),y(e,-.96,-.22),xe*y(e,.32,.78)+Gt*y(e,-.45,.45)),Zt=te%6===1,we=Zt?y(e,.11,.16):y(e,.13,.19);so(d,Re,We,we,we*y(e,.6,.76),y(e,-1.1,1.1),we*.13,Zt?y(e,1.06,1.44):y(e,.22,.6))}for(let te=0;te<7;te++){const re=(te+.5)/7,me=_t(Mt-se*y(e,.18,.36)+pe*y(e,-.22,.22),Ae+.14-re*.36,wt-xe*y(e,.18,.36)+Gt*y(e,-.22,.22)),le=_t(-se*.55+pe*y(e,-.35,.35),y(e,-.75,.15),-xe*.55+Gt*y(e,-.35,.35)),he=te===0,Re=y(e,.13,.19);so(d,me,le,Re,Re*.68,y(e,-1,1),Re*.12,he?y(e,1.08,1.42):y(e,.24,.56))}}const oe=wo.binStoreDetails.front.shrub;Ar(a,s,d,e,[ee(oe.from,.48),ee(oe.to,.48)],oe.depth,oe.height,!1,0,.12,.34);const qe=wo.binStoreDetails.front.planter,[Fe,Le]=ee(qe.t,.375);l.shrub(_t(Fe,Ht+.42,Le),9.1,qe.plantHeight,.42,1.24)}{const[u]=Do.barriers;E2(t,o,uh),u.bollard&&_2(t,o,u.bollard[0],u.bollard[1],.87),E2(t,o,mh);const[v,i]=gn.lantern.at;I2(t,o,v,i,3.55,.05);{const $t=ls.frame.origin,oe=ls.frame.toward,qe=c0($t,[oe[0]-$t[0],oe[1]-$t[1]]),Fe=(Le,Qt)=>pt(qe,Le,1.25);Ka(a,d,e,[Fe(.85),Fe(3.55),Fe(6.2)],.54,.72,!1,.58,.14,.38,0)}{const $t=gn.juanGrisMouth.planter,[oe,qe]=$t.at,Fe=It(oe,qe);l.climber(_t(oe,Fe+$t.height-.12,qe),_t(oe-.15,Fe+1.05,qe-.1),_t(oe-.42,Fe+1.78,qe-.2),1.26);for(let Le=0;Le<26;Le++){const Qt=Le/26,Ut=_t(oe-Qt*.48+y(e,-.18,.18),Fe+$t.height+.16+Qt*1.18,qe-Qt*.22+y(e,-.12,.18)),it=_t(y(e,-.6,.6),y(e,-.35,.75),y(e,.2,.9)),Mt=Le%4===0,wt=Mt?y(e,.11,.16):y(e,.12,.18);so(d,Ut,it,wt,wt*.68,y(e,-1.1,1.1),.02,Mt?y(e,1.06,1.44):y(e,.24,.58))}}{is(s,d,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const $t=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[oe,qe]=gn.juanGrisMouth.plaque.face;for(let Le=0;Le+1<$t.length;Le++){const Qt=$t[Le],Ut=$t[Le+1],it=4;for(let Mt=0;Mt<it;Mt++){const wt=(Mt+.5)/it,Et=kt(Qt[0],Ut[0],wt)-oe*.14,Nt=kt(Qt[1],Ut[1],wt)-qe*.14,Rt=It(Et,Nt)+1.96;Da(a,Et,Rt+.18,Nt,.28,.22,.28,7,4);for(let Ft=0;Ft<19;Ft++){const ne=Ft%4===0,te=_t(Et+y(e,-.35,.35)+oe*y(e,-.22,.28),Rt+y(e,-.22,.52),Nt+y(e,-.35,.35)+qe*y(e,-.22,.28)),re=_t(oe*y(e,-.2,.85)+y(e,-.4,.4),y(e,-.45,.85),qe*y(e,-.2,.85)+y(e,-.4,.4)),me=ne?y(e,.12,.17):y(e,.13,.2);so(d,te,re,me,me*.7,y(e,-1.2,1.2),me*.12,ne?y(e,1.06,1.44):y(e,.22,.6))}}}const Fe=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[Le,Qt,Ut]of Fe)cs(r,n,d,e,Le,Qt,Ut,16);is(s,d,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),is(s,d,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const c=.195,f=.22;for(const $t of gn.planting){const[oe,qe]=$t.at;$t.kind==="bird_of_paradise"?qa(n,d,e,oe,qe,$t.scale,c):$t.kind==="cycad"?ja(r,n,d,e,oe,qe,$t.scale*.65,c):$t.kind==="feathery_tree"?is(s,d,e,oe,qe,5.4*$t.scale,2.3*$t.scale,.32,.68,.17,4,It(oe,qe)+c):$t.kind==="bougainvillea"&&l.shrub(_t(oe,It(oe,qe)+f-.04,qe),oe,1.2*$t.scale,.85*$t.scale,1.28)}{const $t=K2.surfaces.find(Le=>Le.id==="picasso-entry-planter"),oe=($t==null?void 0:$t.outline)??[],qe=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],Fe=o(t.base.bark);for(const[Le,Qt,Ut]of qe){const it=It(Le,Qt)+f;Da(Fe,Le,it+.02,Qt,Ut*.92,.075,Ut*.92,8,4),Da(a,Le,it+Ut*.32,Qt,Ut*.72,Ut*.42,Ut*.72,8,5);for(let Mt=0;Mt<22;Mt++){const wt=Mt*2.39996+e()*.5,Et=Ut*y(e,.1,.95),Nt=it+y(e,.05,Ut*.88),Rt=_t(Le+Math.cos(wt)*Et,Nt,Qt+Math.sin(wt)*Et),Ft=_t(Math.cos(wt)*y(e,.35,.95),y(e,.25,.95),Math.sin(wt)*y(e,.35,.95)),ne=Mt%5===0,te=ne?y(e,.09,.14):y(e,.11,.18);so(d,Rt,Ft,te,te*.72,y(e,-1.1,1.1),.02,ne?y(e,1.08,1.44):y(e,.16,.56))}}for(const[Le,Qt]of oe){const Ut=kt(Le,-112,.28),it=kt(Qt,-64.3,.28);if(Math.hypot(Ut- -111.8,it- -64.1)<.42)continue;const Mt=It(Ut,it)+f;for(let wt=0;wt<8;wt++){const Et=wt*2.39996+e()*.4,Nt=_t(Ut+Math.cos(Et)*.14,Mt+y(e,.04,.18),it+Math.sin(Et)*.14),Rt=_t(Math.cos(Et)*.7,y(e,.3,.9),Math.sin(Et)*.7),Ft=y(e,.1,.16);so(d,Nt,Rt,Ft,Ft*.7,y(e,-1,1),.018,wt===0?y(e,1.1,1.42):y(e,.18,.54))}}}for(const $t of fh)pu(t,o,$t);const[g,p]=Do.southRow.points,h=c0(g,[p[0]-g[0],p[1]-g[1]]),[M,w]=pt(h,6.35,2.05);vu(t,o,M,w,-h.cx,-h.cz);const[S,k]=pt(h,-1.55,1.85);_2(t,o,S,k,.87);const[z,x]=on.parterre.nwCorner.benchAt;mu(t,o,z,x,-.85,.52);const[b,P]=on.parterre.nwCorner.signAt;gu(t,o,b,P,-.52,-.85);const[A,E]=wo.binYard.front,j=E[0]-A[0],I=E[1]-A[1],_=Math.hypot(j,I)||1,G=j/_,T=I/_,R=wo.frame.east,D=It((A[0]+E[0])*.5,(A[1]+E[1])*.5)+.02,W=wo.binStoreDetails.containers,[C,F,V]=W.size;for(let $t=0;$t<W.count;$t++){const oe=kt(W.from,W.to,$t/Math.max(1,W.count-1)),qe=A[0]+G*oe+R[0]*W.inward,Fe=A[1]+T*oe+R[1]*W.inward;Ir(t.yellowBin,t,o,qe,Fe,G,T,C,F,V,D)}{const $t=o(t.base.ironBlack),oe=o(t.base.ceramicWhite),qe=wo.binStoreDetails.inside.lantern,Fe=-11.5+qe.fromNorthWall,[Le,Qt]=lo(Fe,-.14),[Ut,it]=lo(Fe,-.14-qe.out),Mt=Math.min(D+qe.y,D+2.35);Y0($t,Le,Qt,G,T,-.05,.05,-.02,.02,Mt-.34,Mt+.08),Kt($t,_t(Le,Mt,Qt),_t(Ut,Mt,it),.018,.016,6),Kt($t,_t(Le,Mt-.3,Qt),_t(kt(Le,Ut,.72),Mt,kt(Qt,it,.72)),.013,.012,5),Kt($t,_t(Ut,Mt,it),_t(Ut,Mt+.08,it),.04,.1,6),Kt(oe,_t(Ut,Mt+.08,it),_t(Ut,Mt+.32,it),.1,.15,6),Kt($t,_t(Ut,Mt+.32,it),_t(Ut,Mt+.48,it),.19,.02,6)}const $=[-34.24,9.81],N=[-5.33,43.75],K=Math.hypot(N[0]-$[0],N[1]-$[1])||1,tt=(N[0]-$[0])/K,ft=(N[1]-$[1])/K,bt=-ft,Wt=tt,Tt=($t,oe)=>[$[0]+tt*$t+bt*oe,$[1]+ft*$t+Wt*oe];for(const $t of[17.4,19.3]){const[oe,qe]=Tt($t,1.05);uu(t,o,oe,qe,bt,Wt)}const[Ct,jt]=Tt(21.4,1);Ir(t.disabledBlue,t,o,Ct,jt,tt,ft,1.32,1.04,1.44);const[Ot,pe]=Tt(23.1,1);Ir(t.yellowBin,t,o,Ot,pe,tt,ft,1.32,1.04,1.44);const[Gt,se,xe]=q1.containers.size,ee=Math.atan2(49.6-48.9,-6.6- -8),Ht=Math.cos(ee),Ae=Math.sin(ee);for(const[$t,oe]of q1.containers.centres)Ir(t.greyBin,t,o,$t,oe,Ht,Ae,Gt,se,xe);{const[$t,oe]=Di,qe=It($t,oe),Fe=o(t.blueBollard),Le=o(t.base.ironBlack);uc(Le,$t,qe,oe,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Qt=.78,Ut=.136;uc(Fe,$t,qe,oe,[[Ut,.015],[Ut,Qt*.36],[Ut,Qt*.52],[Ut,Qt*.64],[Ut,Qt*.8],[Ut,Qt-.048],[Ut*.94,Qt-.024],[Ut*.72,Qt-.008],[Ut*.36,Qt],[0,Qt+.004]],20,1,Qt);const it=bs.eastTerrace.ring,Mt=it[3],wt=it[4],Et=wt[0]-Mt[0],Nt=wt[1]-Mt[1],Rt=Math.hypot(Et,Nt)||1,Ft=Et/Rt,ne=Nt/Rt,te=-ne,re=Ft,me=(It(Mt[0],Mt[1])+It(wt[0],wt[1]))*.5,le=me+3.6,he=[.81,.84,.87,.9,.93,.955,.98];for(let Ge=0;Ge<he.length;Ge++){const _e=he[Ge],Te=Mt[0]+Et*_e+te*1.45,Ce=Mt[1]+Nt*_e+re*1.45,He=_t(Te,le+y(e,.05,.28),Ce),Ne=y(e,.85,1.55),Qe=y(e,.25,.82),Pt=y(e,-.4,.4),Jt=_t(Te+te*Ne*.52+Ft*Pt*.5,He.y-Qe*.32,Ce+re*Ne*.52+ne*Pt*.5),ye=_t(Te+te*Ne+Ft*Pt,Math.max(me+2.65,He.y-Qe),Ce+re*Ne+ne*Pt);No(s,[He,Jt,ye],[.016,.01,.005],6,2);for(let Ie=0;Ie<18;Ie++){const ge=.16+.84*(Ie/17),ke=ge<.5?He.clone().lerp(Jt,ge*2):Jt.clone().lerp(ye,(ge-.5)*2),Xe=Ie%2===0?1:-1,g0=_t(te*y(e,.45,.9)+Ft*Xe*y(e,.25,.72),y(e,-.75,.15),re*y(e,.45,.9)+ne*Xe*y(e,.25,.72)),n0=y(e,.12,.19);so(d,ke,g0,n0,n0*y(e,.24,.34),y(e,-.9,.9),.014,y(e,.34,.68))}}{const Ge=Mt[0]+Et*.68-te*2.8,_e=Mt[1]+Nt*.68-re*2.8;is(s,d,e,Ge,_e,7.6,2.5,.1,.34,.24,5)}const Re=Ii.points,We=Re[1],Zt=Re[2],we=Zt[0]-We[0],o0=Zt[1]-We[1],s0=Math.hypot(we,o0)||1,m0=we/s0,ae=o0/s0,fe=ae,Ee=-m0,Pe=1.95;for(let Ge=0;Ge<12;Ge++){const _e=kt(.42,.94,Ge/11),Te=We[0]+we*_e-fe*.48,Ce=We[1]+o0*_e-Ee*.48,Ne=It(Te,Ce)+Pe,Qe=y(e,.32,.86),Pt=_t(Te+fe*.26,Ne+Qe*.55,Ce+Ee*.26);Kt(s,_t(Te,Ne-.5,Ce),Pt,.022,.01,5);for(let Jt=0;Jt<14;Jt++){const ye=Jt*2.39996+e()*.5,Ie=_t(Te+m0*y(e,-.35,.35)+fe*y(e,-.05,.42),Ne+y(e,-.04,Qe),Ce+ae*y(e,-.35,.35)+Ee*y(e,-.05,.42)),ge=_t(fe*y(e,.2,.85)+m0*Math.cos(ye)*.55,y(e,.15,.95),Ee*y(e,.2,.85)+ae*Math.cos(ye)*.55),ke=Jt===0&&Ge%2===0,Xe=y(e,.11,.18);so(d,Ie,ge,Xe,Xe*y(e,.42,.64),y(e,-1,1),.018,ke?y(e,1.08,1.42):y(e,.18,.58))}}}}}function xu(t,o){const e=new So;e.name="X3";const s=su(t),r=new Map;function n(a){let d=r.get(a);return d||(d=new Ue,r.set(a,d)),d}ou(s,n,o),Qp(s,n),wu(s,n);for(const[a,d]of r){if(d.vertexCount===0)continue;const l=new h0(d.build(),a);l.receiveShadow=!0,l.castShadow=a!==o&&a!==s.asphalt&&a!==s.asphaltStripe&&a!==s.disabledBlue&&a!==s.laneConcrete&&a!==s.gravel&&a!==s.sea&&a!==s.castIronGrate&&a.name!=="x3-plaster-clean",l.name="X3-"+(a.name||"mesh"),e.add(l)}return e}function bu(t,o){const e=Yt(2446),s=o(t.bark),r=o(Oe({key:"e1-garden",params:{side:jo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),n=Ic(e,.65,(i,c,f,g,p)=>Kt(s,i,c,f,g,p),(i,c,f,g,p,h,M)=>{const w=new ct(-Math.sin(c),0,Math.cos(c)).multiplyScalar(g*.5),S=i.clone().add(new ct(Math.cos(c)*f,p-h,Math.sin(c)*f)),k=i.clone().lerp(S,.48);k.y+=h*.26,r.seed=M,r.quad(N0(i),N0(k.clone().add(w)),N0(S),N0(k.sub(w)))}),{pollardedTree:a,floweringShrub:d,lantern:l}=wa.furtherNorthLawn,m=d0(a.s,a.o,S0+1.78);Kt(s,d0(a.s,a.o,S0),m,.21,.16,9);for(let i=0;i<7;i++){const c=d0(a.s+.48*Math.cos(i*2.4),a.o+.46*Math.sin(i*2.4),S0+2.25+e()*.44);Kt(s,m,c,.11,.064,8),n.shrub(c,i,.42,.21)}n.shrub(d0(d.s,d.o,S0),d.s,d.height,d.radius,1.2);for(const i of[-1,1])n.climber(d0(104.2+i*.83,-4.35,S0),d0(104.2+i*.76,-4.38,1.43),d0(104.2+i*1.63,-4.39,1.83),1.25);const u=o(t.ironGreen);Kt(u,d0(l.s,l.o,S0),d0(l.s,l.o,l.height+S0),.048,.033,10),Kt(u,d0(l.s,l.o,l.height+S0),d0(l.s,l.o,l.height+S0+.08),.09,.2,8),Kt(o(t.ceramicWhite),d0(l.s,l.o,l.height+S0+.08),d0(l.s,l.o,l.height+S0+.35),.15,.21,8),Kt(u,d0(l.s,l.o,l.height+S0+.35),d0(l.s,l.o,l.height+S0+.55),.26,.017,8);const v=o(t.timberGreen);for(const i of wa.candelabraCacti.items){const c=d0(i.s,i.o,.88);Kt(s,d0(i.s,i.o,-.36),c,i.trunkRadius,i.trunkRadius*.68,9);for(let f=0;f<22;f++){const g=f*2.4,p=(.12+.32*e())*i.spread,h=i.s+Math.cos(g)*p,M=i.o+Math.sin(g)*p*.68,w=d0(h,M,1.5+e()*.61),S=d0(h,M,i.height-.9*e());Kt(v,c,w,.105,.086,6),Kt(v,w,S,.091,.045,6);const k=d0(h+.19*Math.cos(g),M+.19*Math.sin(g),w.y+.35);Kt(v,w,k,.071,.056,6),Kt(v,k,d0(h+.19*Math.cos(g),M+.19*Math.sin(g),S.y-.26),.055,.027,6)}}return n}function yu(t,o){const e=new So;e.name="E1";const s=new Map;function r(f){return s.has(f)||s.set(f,new Ue),s.get(f)}function n(f,g,p){const[h,M]=P0(f,g);return[h,p,M]}function a(f,g,p,h,M,w,S,k=S){Vo(r(f),[n(g,h,S),n(g,M,S),n(p,M,k),n(p,h,k)],0,w)}const d=r(o),l=[[Ha,0],[Ha+.5,-.012],[90.8,-.012],[93.1,S0-.014],[o1,S0-.014]];for(let f=1;f<l.length;f++){const[g,p]=l[f-1],[h,M]=l[f];d.quad(n(g,-6,0),n(g,-5,p),n(h,-5,M),n(h,-6,0)),d.quad(n(g,-5,p),n(g,2,p),n(h,2,M),n(h,-5,M)),d.quad(n(g,2,p),n(g,3,0),n(h,3,0),n(h,2,M))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const m=nd();a(m,Ha,z1,-.95,.95,-.4,0),a(m,z1,R1,S1,.95,-.4,0,S0);for(const[f,g]of[z1,da[1],da[0]].entries()){const p=[da[1],da[0],R1][f],h=Na((g+p)/2,-.4);a(t.stucco,g,p,-.95,S1,-.4,h-.032);const M=f===2?p:p-.085;a(m,g,M,-.95,S1,h-.032,h),M<p&&a(t.junctionStone,M,p,-.95,S1,h-.032,h)}a(m,R1,96.6,-.95,.95,-.4,S0),a(m,94.6,96.6,-2,-.95,-.4,S0),a(m,96.6,o1,-.95,.95,-.4,S0),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,S0);const u=Uc.gardenWall;a(t.stucco,...Wa(u.s),-4.76,-4.54,-.4,S0+u.heightStart,S0+u.heightEnd),a(t.stucco,...Wa(u.s),-4.23,-4.07,-.4,S0+.15,S0+.38),a(t.stucco,Ha,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Na(93,.6));for(const f of[83.5,90]){a(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let g=0;g<8;g++)a(t.timber,f-.45+g*.114,f-.344+g*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const g=u.door.s-.575+f*.048,p=h=>Math.sqrt(Math.max(0,h*h-(g+.024-u.door.s)**2));a(t.painted,g,g+.048,-4.55,-4.46,S0,S0+1.58+p(.58)),Math.abs(g+.024-u.door.s)<.46&&a(t.timberDark,g,g+.047,-4.47,-4.44,S0,S0+1.49+p(.46))}const v=bu(t,r);for(const f of ol.planters){const[g,p]=f.s;if(g<71||p>o1)continue;const[h,M]=[...f.o].sort((k,z)=>k-z),w=k=>Math.max(Na(k,h),Na(k,M),Na(k,.5))+f.height,S=[g,z1,...da.slice().reverse(),p].filter(k=>k>=g&&k<=p);for(let k=1;k<S.length;k++){const z=S[k-1],x=S[k];a(t.painted,z,x,h,M,-.4,w(z),w(x));const b=Math.min(.055,(M-h)*.2);a(t.soil,z+.025,x-.025,h+b,M-b,-.38,w(z)+.006,w(x)+.006);const P=f.height>.3||f.id==="cervantes-alberto-corner-bed";P&&f.coping!=="brick"&&a(t.foliageCore,z+.008,x-.008,h+.074,M-.074,Math.min(w(z),w(x)),w(z)+.89,w(x)+.89);const A=Math.ceil((x-z)/.5);for(let E=0;E<A;E++){const j=(E+.5)/A,I=z+(x-z)*j,_=d0(I,(h+M)/2,w(z)*(1-j)+w(x)*j);v.shrub(_,I,f.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(M-h)*.4),P?0:1.25)}}f.coping==="brick"&&a(t.terracotta,g,p,h-.015,h+.135,w(g),w(g)+.038)}const i=Uc.seatPillar;a(t.stucco,...Wa(i.s),-1.8,-.95,-.4,S0+i.seatHeight),a(t.stucco,...Wa(i.s),-1.8,-1.37,S0+i.seatHeight,S0+i.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,S0+i.pillarHeight,S0+i.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,S0+.54,S0+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,S0+.57,S0+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,S0+1.15,S0+1.36);const c=Uc.brickSteps;for(let f=0;f<c.risers;f++){const g=-.95-f*.28,p=S0+c.totalRise*(f+1)/c.risers;a(t.painted,...Wa(c.s),g-.28,g,-.4,p-.036);for(let h=0;h<6;h++){const M=c.s[0]+h*.126;a(t.terracotta,M,M+.124,g-.28,g+.015,p-.036,p)}}a(t.terracotta,...Wa(c.s),-2.18,-1.79,-.4,S0+c.totalRise);for(const[f,g]of s){const p=new h0(g.build(),f);p.receiveShadow=!0,p.castShadow=f!==o,p.name="E1-"+f.name,e.add(p)}return e.add(xu(t,o)),e}function Wa(t){return[t[0],t[1]]}function Mu({x0:t,x1:o,z0:e,z1:s}){const[r,n]=P0(71.7,-6),[a,d]=P0(123,-6),[l,m]=P0(123,3),[u,v]=P0(71.7,3),i=Math.min(s,Co.z1),c=new fs([[t,-s],[t,-e],[-118,-e],[a,-d],[r,-n],[u,-v],[l,-m],[-84,-34],[-84,-i],[o,-i],[o,-s]].map(([f,g])=>new R0(f,g)));return new f3(c).rotateX(-Math.PI/2)}function ku(t){const o=new So;o.name="D2";const e=Oe({key:"dali-asphalt",surface:`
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
}`}),s=new Map;function r(M){return s.has(M)||s.set(M,new Ue),s.get(M)}function n(M,w,S=Ls(M)){const[k,z]=ua(M,w);return[k,S,z]}const a=[[-70,2],[-2,2],[...Ws(...P0(2,-1.03))],[...Ws(...P0(2,1.03))],[2,6.49],[44,6.49],[...Ws(...os(0,-1))],[...Ws(...os(0,1))],[...Ws(...os(0,3.6))],[51,2],[105,2]];for(let M=1;M<a.length;M++){const[w,S]=a[M-1],[k,z]=a[M];r(e).quadUV(n(w,-2.4),n(k,-2.4),n(k,z),n(w,S),[w,-2.4],[k,-2.4],[k,z],[w,S]),r(t.stucco).quad(n(w,S),n(k,z),n(k,z,0),n(w,S,0))}function d(M,w,S,k,z,x,b){const[P,A]=ua((w+S)/2,(k+z)/2);r(M).obox(P,A,ec.ax,ec.az,S-w,z-k,x,b)}for(let M=-70;M<105;M++){const w=Ls(M);d(t.painted,M,M+1,-2.46,-2.19,0,w+.12),d(t.stucco,M,M+1,-2.65,-2.4,w+.1,w+.42),d(t.foliageCore,M,M+1,-3.8,-2.36+.035*Math.sin(M*2),w+.4,w+1.96+.05*Math.sin(M))}const l=Yt(2269),m=new ll(new mn(1,1),t.foliageCore,352),u=new p3;for(let M=0;M<16;M++){const w=-64+M*11+l()*3,S=6+l()*5;d(t.bark,w-.17,w+.17,-5.78,-5.44,0,S);for(let k=0;k<22;k++){const z=k*2.4,[x,b]=ua(w+Math.min(2.4,k*.23)*Math.sin(z),-5.6+Math.min(2.4,k*.23)*Math.cos(z));u.position.set(x,S-1.6+l()*3.6,b),u.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),u.rotation.set(.22*l(),z,.33*l()),u.updateMatrix(),m.setMatrixAt(M*22+k,u.matrix)}}m.name="D2-west-screen",m.castShadow=m.receiveShadow=!0,o.add(m);for(const[M,w]of[[-160,-24],[50,180]])r(t.lawn).quad(n(M,-35,-.12),n(w,-35,-.12),n(w,48,-.12),n(M,48,-.12));for(const[M,w]of[[-70,-2],[51,105]])r(t.lawn).quad(n(M,2),n(w,2),n(w,6.5),n(M,6.5));for(const M of[-69,103])d(t.lawn,M-1,M+1,2,14,0,.78),d(t.foliageCore,M-1,M+1,2,14,.79,2.55);for(let M=2;M<44;M++){const w=Ls(M);if(d(t.painted,M,M+1,6.46,6.58,0,w+.1),M>=3&&M<40){const S=k=>Ls(k)-.23*xo((35.5-k)/16,0,1);Vo(r(t.lawn),[n(M,6.58,w+.04),n(M+1,6.58,Ls(M+1)+.04),n(M+1,9.1,S(M+1)),n(M,9.1,S(M))],0,0)}}for(const[M,w]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=Ws(M,w),k=6.78,z=Ls(S);d(t.stucco,S-.14,S+.14,k-.14,k+.14,z-.04,z+.052);const x=(b,P,A,E)=>d(b,S-P,S+P,k-P,k+P,z+A,z+E);x(t.ironBlack,.1,0,.29),x(t.ironBlack,.049,.27,2.65),x(t.ironBlack,.17,2.65,2.72),x(t.lanternPane,.135,2.72,3.09);for(const b of[-.14,.14])for(const P of[-.14,.14])d(t.ironBlack,S+b-.013,S+b+.013,k+P-.013,k+P+.013,z+2.72,z+3.09);x(t.ironBlack,.2,3.09,3.15),x(t.ironBlack,.13,3.15,3.2)}for(const M of[-1,1]){const w=(P,A,E)=>{const[j,I]=P0(P,A*M);return[j,E,I]},S=M<0?-2:2,k=w(2,1.08,.87),z=w(6.4,1.1,.94),x=n(S,6.49,.89),b=n(S,2,.87);if(M>0){const P=w(6.4,2.22,.938);Vo(r(t.lawn),[k,x,P,z],0,0)}else Vo(r(t.lawn),[b,k,z,x],0,0)}const[v,i]=Ss,c=r(Fh());function f(M,w,S=xh(M,w)){const[k,z]=os(M,w);return[k,S,z]}const g=r(t.painted),p=r(yl()),h=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let M=1;M<h.length;M++){const w=h[M-1],S=h[M],k=oc(w),z=oc(S);if(c.quadUV(f(k,w),f(z,S),f(i,S),f(i,w),[k,w],[z,S],[i,S],[i,w]),S<=3.6){const x=(b,P)=>f(b,P,.88-.001*b);p.quad(x(c1,w),x(c1,S),x(z,S),M===1?x(z,S):x(k,w))}for(const[x,b]of[[k-.1,z-.1],[i,i]]){const P=(A,E)=>f(A,E,.93);g.quad(P(x,w),P(b,S),P(b+.1,S),P(x+.1,w)),g.quad(f(x,w,0),f(b,S,0),P(b,S),P(x,w)),g.quad(P(x+.1,w),P(b+.1,S),f(b+.1,S,0),f(x+.1,w,0)),M===1&&g.quad(f(x,w,0),P(x,w),P(x+.1,w),f(x+.1,w,0)),M===h.length-1&&g.quad(P(b,S),f(b,S,0),f(b+.1,S,0),P(b+.1,S))}}Vo(r(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),Vo(r(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(v-.1,5.3,.83),f(v-.1,3.6,.83)],0,0),r(t.stucco).quad(f(v,5.3),f(v,5.3,0),f(i,5.3,0),f(i,5.3)),p.quad(f(0,3.6,.88),f(0,3.6,0),f(v-.1,3.6,0),f(v-.1,3.6,.88)),p.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[M,w]of s){const S=new h0(w.build(),M);S.name="D2-"+M.name,S.receiveShadow=!0,S.castShadow=M!==e&&w!==c,o.add(S)}return o}function zu(t,o,e,s){const r=t.outline,n=r.length;function a(M,w){return r.map(([S,k],z)=>{const x=r[(z+n-1)%n],b=r[(z+1)%n],[P,A]=ws(S-M*Math.sign(b[1]-x[1]),k+M*Math.sign(b[0]-x[0]));return[P,w,A]})}const d=t.height,l=t.wall,m=d-.052,u=a(.012,0),v=a(.012,d-.04),i=a(0,d-.04),c=a(0,d),f=a(l,d),g=a(l,m);function p(M,w,S){for(let k=0;k<n;k++){const z=(k+1)%n;M.quad(w[k],S[k],S[z],w[z])}}p(o,u,v),p(e,v,i),p(e,i,c),p(e,c,f),p(o,f,g);function h(M,w,S){const k=w.map(z=>M.vertex(z,[0,S,0],z[0],z[2]));for(const[z,x,b]of Js.triangulateShape(w.map(([P,,A])=>new R0(P,A)),[]))M.tri(k[z],k[S>0?b:x],k[S>0?x:b])}return h(s,g,1),h(o,u,-1),m}function Su(t,o,e,s){const{width:r,bottom:n,height:a,projection:d,bars:l,mid:m,frame:u}=t;function v(g,p,h,M,w,S,k){const z=(x,b)=>{const[P,A]=pt(u,m+x,-b);return[P,k,A]};Vo(g,[z(p,w),z(p,M),z(h,M),z(h,w)],k-S)}const i=r/2,c=d,f=n+a;v(s,-i-.07,i+.07,0,c+.035,n-.055,n),v(o,-i,i,0,.038,n,f);for(const g of[-i,0,i])v(o,g-.025,g+.025,.038,.073,n,f);for(let g=n+.045;g<f-.05;g+=.088)for(const p of[-1,1]){const h=p*i/2;v(o,h-i/2+.028,h+i/2-.028,.038,.06,g,g+.078)}for(let g=0;g<l;g++){const p=-i+g*r/(l-1);v(e,p-.012,p+.012,c-.012,c+.012,n,f)}for(const g of[-1,1]){const p=g*i;v(e,p-.012,p+.012,c/2-.012,c/2+.012,n,f);for(const h of[n+.04,n+.48,f-.1])v(e,p-.016,p+.016,.065,c-.012,h,h+.03)}for(const g of[n+.04,n+.48,f-.1])v(e,-i-.025,i+.025,c+.012,c+.04,g,g+.03)}function Pu(t,o){const e=new So;e.name="MP2";const s=new Map;function r(u){return s.has(u)||s.set(u,new Ue),s.get(u)}const n=new Ue,a=r("bark");function d(u,v,i,c,f,g,p){const h=new ct(Math.cos(v),0,Math.sin(v)),M=new ct(-h.z,0,h.x);n.seed=p;const w=(S,k)=>N0(u.clone().addScaledVector(h,i*S).addScaledVector(M,c*k).add(new ct(0,f*S-g*S*S-.26*c*Math.abs(k),0)));for(const S of[-1,1])n.quad(w(0,0),w(.48,0),w(.48,S),w(0,S*.03)),n.quad(w(.48,0),w(1,0),w(1,S*.035),w(.48,S))}for(const u of t5){const v=zu(u,r("stucco"),r("coping"),r("soilMound")),i=u.planting;for(let c=0,f=i.along[0];f<=i.along[1]+1e-6;f+=i.spacing,c++){const g=Yt(ps(u.id+"-"+c)),[p,h]=ws(f,i.across),M=new ct(p,v-.009,h);if(i.kind==="mixed"&&c%2)for(let w=0;w<30;w++)d(M,w*2.4,.09+.16*g(),.012+.015*g(),.34+.37*g(),.075+.22*g(),.35+.35*g());else{const w=Ic(g,o,(k,z,x,b,P)=>Kt(a,k,z,x,b,P),d),S=i.scale*(u.id==="south-lane-right-far-bed"&&c===0?.42:.68);w.shrub(M,g()*6.28,i.scale*i.heightScale*(.93+.16*g()),S)}}}for(const u of vh)Su(u,r("timberDark"),r("ironBlack"),r("terracotta"));const l=Oe({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=jo;function m(u,v,i){const c=new h0(v.build(),i);c.name="MP2-"+u,c.castShadow=c.receiveShadow=!0,e.add(c)}m("leaves",n,l);for(const[u,v]of s)m(u,v,t[u]);return e.userData.dispose=()=>{e.removeFromParent();for(const u of e.children)u instanceof h0&&u.geometry.dispose();l.dispose()},e}const ad=t=>{const o=Hd.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},Ml=t=>{const o=ad(t),e=o.outline;return o.hard?e:Yd(e,!0,o.corners??.3,o.corners??.3)},G2=t=>[...t,t[0]],jc=ad("middle-pool-north-path"),kl=jc.lines.map(t=>J2(t)),zl=jc.width/2,Au=Od(kl.map(t=>Q2(t,zl)),jc.joins,.2),Iu=_i.difference([G2(Ml("middle-pool-north-lawn"))],[G2(wl)]).map(t=>t.map(o=>o.slice(0,-1))),_u=Ml("middle-pool-north-garden"),Eu=Ml("middle-pool-north-front-patio"),Gu=(t,o)=>kl.some(e=>yn(t,o,e)<zl-.12),la=Q1.terraces.find(t=>t.id==="middle-pool-north-terrace"),Ln={ring:la.outline,level:la.rise,wall:la.outline.slice(0,la.planting.edges.length+1),wallHeight:la.face.height,wallThickness:la.face.thickness};function Tu(t,o,e){const s=[];let r=0;return t.forEach((n,a)=>{a&&(r+=Math.hypot(n[0]-t[a-1][0],n[1]-t[a-1][1])),r>=o&&r<=e&&s.push(n)}),s}function rd(t,o){const e=Ur(t,o),s=Ur(t,-o);return e[e.length>>1][1]<s[s.length>>1][1]?e:s}const ju=jc.edges.filter(t=>t.kind==="hedge").map(t=>({line:rd(Tu(kl[t.line],t.span[0],t.span[1]),zl+t.width/2),height:t.height,depth:t.width})),Du={line:rd(Ln.wall,la.planting.inset),height:Ln.wallHeight+.45,depth:.8},qu=[...ju,Du].flatMap(({line:t,height:o,depth:e})=>{const s=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),r=t.filter((n,a)=>a%s===0||a===t.length-1);return r.slice(1).map((n,a)=>{const d=r[a],l=Math.hypot(n[0]-d[0],n[1]-d[1]),m=(n[0]-d[0])/l*.15,u=(n[1]-d[1])/l*.15,v=a===0?0:1,i=a===r.length-2?0:1;return{from:[d[0]-m*v,d[1]-u*v],to:[n[0]+m*i,n[1]+u*i],height:o,depth:e}})}),Dc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function qc(t){const[[o,e],[s,r]]=t.front,n=Math.hypot(s-o,r-e),a=(s-o)/n,d=(r-e)/n,l="mirror"in t&&t.mirror?-1:1;return([m,u])=>[o+a*m-d*u*l,e+d*m+a*u*l]}const Wu=[...qu,...Dc.sides.flatMap(t=>{const o=qc(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],Lu=Dc.sides.flatMap(t=>{const o=qc(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),Ru=Dc.sides.flatMap(t=>{const o=qc(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function Oi({cloth:t,frame:o,wood:e,white:s,tiles:r}){return(n,a,d,l,m)=>{const u=Math.cos(m),v=Math.sin(m),i=(g,p)=>[a+u*g-v*p,l+v*g+u*p],c=(g,p,h)=>{const[M,w]=i(g,p);return new ct(M,d+h,w)},f=(g,p,h,M,w,S,k,z=0)=>g.obox(...i(p,h),Math.cos(m+z),Math.sin(m+z),M,w,d+S,d+k);if(n.kind==="table"){const g=(n.chairs??4)>4?1.95:1.3,p=g/2-.08;f(e,0,0,g,.8,.71,.745);for(const M of[-p,p])for(const w of[-.33,.33])f(o,M,w,.05,.05,0,.71);(g>1.5?[-.62,0,.62].flatMap(M=>[[M,-.72,0],[M,.72,Math.PI]]):[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]]).slice(0,n.chairs).forEach(([M,w,S])=>{const k=Math.cos(S);f(e,M,w,.45,.42,.42,.45);for(const z of[-.21,.21])f(o,M+z,w+.19*k,.035,.035,0,.42),f(o,M+z,w-.2*k,.035,.035,0,.88),f(o,M+z,w,.045,.42,.62,.65);for(const z of[.58,.7,.8])f(e,M,w-.2*k,.4,.022,z,z+.075)})}else if(n.kind==="bistro"){f(e,0,0,.8,.8,.71,.74),f(o,0,0,.06,.06,0,.71),f(o,0,0,.45,.45,0,.03);for(const g of[-1,1]){f(e,g*.72,0,.42,.44,.42,.45),f(e,g*.92,0,.025,.42,.55,.88);for(const p of[-.2,.2])f(o,g*.53,p,.03,.03,0,.42),f(o,g*.92,p,.03,.03,0,.88)}}else if(n.kind==="armchair"){t.seed=.55,f(o,0,0,.72,.7,.24,.3),f(t,0,.03,.58,.58,.3,.43),f(t,0,-.28,.58,.12,.43,.8),f(o,0,-.36,.72,.04,.3,.82);for(const g of[-.35,.35]){f(o,g,0,.05,.7,.56,.61);for(const p of[-.32,.32])f(o,g,p,.05,.05,0,.58)}}else if(n.kind==="lounger"){t.seed=o===s?.6:.1;const g=p=>{const h=p.map(M=>[M.x,M.y,M.z]);t.quad(h[0],h[1],h[2],h[3]),t.quad(h[3],h[2],h[1],h[0])};for(const[p,h,M,w]of[[-.95,.34,.35,.36],[.35,.36,.92,.8]]){g([c(p,-.29,h),c(M,-.29,w),c(M,.29,w),c(p,.29,h)]);for(const S of[-.31,.31])Kt(o,c(p,S,h),c(M,S,w),.02)}for(const p of[-.8,.45])for(const h of[-.31,.31])Kt(o,c(p,h,0),c(p,h,.35),.018)}else if(n.kind==="side-table"){f(e,0,0,.45,.45,.42,.45);for(const g of[-.18,.18])for(const p of[-.18,.18])f(o,g,p,.03,.03,0,.42)}else if(n.kind==="recliner"){t.seed=.3;const g=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let p=1;p<g.length;p++){const[h,M]=g[p-1],[w,S]=g[p],k=[c(h,-.24,M),c(h,.24,M),c(w,.24,S),c(w,-.24,S)].map(z=>[z.x,z.y,z.z]);t.quad(k[0],k[1],k[2],k[3]),t.quad(k[3],k[2],k[1],k[0]);for(const z of[-.26,.26])Kt(o,c(h,z,M),c(w,z,S),.014)}for(const p of[-.28,.28])Kt(o,c(-.42,p,.01),c(.3,p,.62),.014),Kt(o,c(.4,p,.01),c(-.4,p,.62),.014),Kt(o,c(-.42,p,.63),c(.32,p,.63),.02)}else if(n.kind==="covered"){const[g,p,h]=n.size,M=t;M.seed=n.color==="green"?2:.3;const w=(z,x)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,P])=>{const A=c(b*g*z/2,P*p*z/2,x);return[A.x,A.y,A.z]}),S=[w(.97,.02),w(1.03,h*.45),w(1,h-.04),w(.9,h)],k=z=>{M.quad(z[0],z[1],z[2],z[3]),M.quad(z[3],z[2],z[1],z[0])};for(let z=1;z<S.length;z++)for(let x=0;x<4;x++)k([S[z-1][x],S[z-1][(x+1)%4],S[z][(x+1)%4],S[z][x]]);k(S[3])}else if(n.kind==="mat")for(let g=0;g<12;g++)t.seed=g%2?1:0,f(t,-.55+g*.1,0,.1,.85,.004,.016);else if(n.kind==="light")f(o,0,0,.11,.11,0,.3),f(s,0,0,.13,.13,.3,.44),f(o,0,0,.17,.17,.44,.475);else if(n.kind==="meter-box")f(s,0,0,.95,.42,0,.98),f(r,0,0,1.05,.52,.98,1.03),f(o,0,.215,.4,.012,.5,.72);else if(n.kind==="parasol"){t.seed=n.color==="orange"?3:n.color==="dark"?0:n.color==="cream"?.7:n.color==="grey"?.55:n.color==="lilac"?4:1;const g=8,p=2.62;f(o,0,0,.42,.42,0,.07),Kt(e,c(0,0,.05),c(0,0,p+.06),.021);const h=(w,S)=>Array.from({length:g+1},(k,z)=>{const x=c(Math.cos(z*2*Math.PI/g)*w,Math.sin(z*2*Math.PI/g)*w,S);return[x.x,x.y,x.z]}),M=n.closed?[h(.03,p),h(.1,2.2),h(.14,1.45),h(.07,1.3)]:[h(.03,p),h(1.4,2.12),h(1.4,1.98)];for(let w=1;w<M.length;w++)for(let S=0;S<g;S++){const[k,z,x,b]=[M[w-1][S],M[w-1][S+1],M[w][S+1],M[w][S]];t.quad(k,z,x,b),t.quad(b,x,z,k)}if(!n.closed)for(let w=0;w<g;w++){const[S,k,z]=M[1][w];Kt(e,c(0,0,1.95),new ct(S,k-.02,z).lerp(c(0,0,p-.04),.45),.009)}}}}const Cu=()=>Oe({key:"patio-stone",surface:`${zc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),cd=()=>Oe({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>4.5 ? vec3(.03,.08,.24) : vPSeed>3.5 ? vec3(.46,.42,.58) : vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`});function Nu(t){const o=new So;o.name="MP1-patios";const e=new Ue,s=new Ue,r=new Ue,n=new Ue,a=new Ue,d=new Ue,l=new Ue,m=new Ue;for(const[p,...h]of Iu)r.horizontal(p,.012,!0,void 0,h);r.horizontal(_u,.012),e.horizontal(Eu,.022);for(const[p,...h]of Au)s.horizontal(p,.022,!0,void 0,h);n.horizontal(Ln.ring,Ln.level),Ln.ring.forEach(([p,h],M)=>{const[w,S]=Ln.ring[(M+1)%Ln.ring.length],k=Ln.level;a.quad([p,0,h],[p,k,h],[w,k,S],[w,0,S]),a.quad([w,0,S],[w,k,S],[p,k,h],[p,0,h])});const u=Ln.wall,v=Ur(u,Ln.wallThickness),i=Ur(u,-Ln.wallThickness),c=v[2][1]<i[2][1]?v:i;Pa(a,u.map((p,h)=>({left:c===v?c[h]:p,right:c===v?p:c[h],base:0,top:Ln.wallHeight})));const f=Oi({cloth:d,frame:l,wood:m,white:a,tiles:e});for(const p of Dc.sides){const h=qc(p),M=p.level;for(const w of p.patios){const S=w.ring.map(h);(w.paving==="stone"?s:e).horizontal(S,M),M>.1&&S.forEach(([k,z],x)=>{const[b,P]=S[(x+1)%S.length];a.quad([k,0,z],[k,M,z],[b,M,P],[b,0,P]),a.quad([b,0,P],[b,M,P],[k,M,z],[k,0,z])})}for(const w of p.lawns)r.horizontal(w.map(h),M-.008);"path"in p&&s.horizontal(Q2(J2(p.path),p.pathWidth/2),M+.004);for(const w of p.walls){const S=w.points.map(h),k=w.thickness/2;Pa(a,S.map(([z,x],b)=>{const[P,A]=S[Math.max(0,b-1)],[E,j]=S[Math.min(S.length-1,b+1)],I=Math.hypot(E-P,j-A),_=-(j-A)/I*k,G=(E-P)/I*k;return{left:[z-_,x-G],right:[z+_,x+G],base:0,top:w.height}}))}for(const w of p.furniture){const[S,k]=h(w.at),[z,x]=h([w.at[0]+1,w.at[1]]);f(w,S,M,k,Math.atan2(x-k,z-S)+(w.turn??0))}}const g=(p,h,M,w=!0)=>{if(!h.idx.length)return;const S=new h0(h.build(),M);S.name="MP1-patio-"+p,S.castShadow=w,S.receiveShadow=!0,o.add(S)};return g("tiles",e,t.terracotta,!1),g("stone",s,Cu(),!1),g("lawns",r,t.lawn,!1),g("walls",a,t.painted),g("soil",n,yl(),!1),g("cloth",d,cd()),g("frames",l,t.lounger),g("wood",m,t.timber),o}const Fu="6265801UF1366N_part5",Vu=.515,Bu=.17,$u=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Uu=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],Ou={u:[.35,1.85],top:7.5,over:{y:6}},Hu={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},Yu=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Qn={building:Fu,patio:Vu,recess:Bu,fronts:$u,steps:Uu,corner:Ou,balcony:Hu,vines:Yu},Xu=Qn.fronts,Zu=ys.find(t=>t.id===Qn.building).ring,mc=t=>Zu[t];function G1([t,o]){const[e,s]=mc(t),[r,n]=mc(o),a=Math.hypot(r-e,n-s),d=(r-e)/a,l=(n-s)/a,m=t<o?1:-1;return{len:a,at:(u,v,i)=>[e+d*u+l*m*i,v,s+l*u-d*m*i]}}const _r=(t,o,e)=>{const[s,r]=mc(o),[n,a]=mc(e),d=(n-s)**2+(a-r)**2,l=((t[0]-s)*(n-s)+(t[1]-r)*(a-r))/d;return l>-.02&&l<1.02&&Math.hypot(t[0]-s-l*(n-s),t[1]-r-l*(a-r))<.06},Ku=[...Qn.fronts,...Qn.steps].map(t=>t.corners),Ju=[[44,45],[53,55]];function id(t,o){const e=s=>_r(t,s[0],s[1])&&_r(o,s[0],s[1]);return Ku.some(e)?"traced":Ju.some(e)||_r(t,54,52)&&!_r(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const Qu=Qn.vines.map(t=>{const o=G1(t.corners),[e,,s]=o.at(0,0,0),[r,,n]=o.at(0,0,1);return{...t,path:t.path.map(([a,d])=>o.at(a,d,.06)),out:[r-e,n-s]}});function t4([t,o,,e],s,r=0){const a=(t+o)/2,d=(o-t)/2;return Array.from({length:15},(l,m)=>{const u=1-2*m/14;return[a+(d-r)*u,e-r-s*u*u]})}function e4(t){var z;const o=new So;o.name="MP1-west-fronts";const e=new Ue,s=new Ue,r=new Ue,n=new Ue,a=new Ue,d=new Ue,l=new Ue,m=new Ue,u=new Ue,v=(x,b,P,A,E,j,I,_)=>{const[G,,T]=b.at((P+A)/2,0,(E+j)/2),[R,,D]=b.at(0,0,0),[W,,C]=b.at(1,0,0);x.obox(G,T,W-R,C-D,A-P,Math.abs(j-E),I,_);const F=[[P,E],[A,E],[A,j],[P,j]].map(([tt,ft])=>b.at(tt,I,ft)),[V,$,,N]=F;($[2]-V[2])*(N[0]-V[0])-($[0]-V[0])*(N[2]-V[2])<0||F.reverse(),x.quad(F[0],F[1],F[2],F[3])},i=(x,b,P,A,E=[])=>{const j=[P,...E].flat(),I=D=>D.map(([W,C])=>new R0(W,C)),_=b.at(0,0,0),G=b.at(0,0,1),T=[G[0]-_[0],0,G[2]-_[2]],R=j.map(([D,W])=>x.vertex(b.at(D,W,A),T,D,W));for(const[D,W,C]of Js.triangulateShape(I(P),E.map(I))){const[F,V,$]=[D,W,C].map(K=>new ct(...b.at(j[K][0],j[K][1],A))),N=V.sub(F).cross($.sub(F)).dot(new ct(...T))>0;x.tri(R[D],R[N?W:C],R[N?C:W])}},c=(x,b,P)=>{for(let A=1;A<b.length;A++)x.quad(b[A-1],b[A],P[A],P[A-1]),x.quad(P[A-1],P[A],b[A],b[A-1])},f=x=>{const[b,P,A]=x.opening;return[[b,A],[P,A],...t4(x.opening,x.sag)]},g=(x,b,P)=>{const[A,E,j,I]=b.opening,_=(A+E)/2,G=(E-A)/2,T=W=>I-b.sag*((W-_)/G)**2;if(i(n,x,f(b),-P+.005),b.kind==="window"){for(const W of[A,E-.045])v(r,x,W,W+.045,-P,-P+.05,j,T(W+.02));v(r,x,A,E,-P,-P+.05,j,j+.05),v(r,x,A,E,-P,-P+.05,I-b.sag-.02,I-.01),v(l,x,A-.03,E+.03,-P,.03,j-.045,j);return}const R=b.leaves??2,D=(E-A)/R;for(let W=0;W<R;W++){if(b.ajar&&W>0&&W<R-1||b.ajar&&R===2&&W===0)continue;const C=A+W*D+.008,F=C+D-.016,V=-P+.02,$=.04,N=Math.min(T(C),T(F));for(const bt of[C,F-.06])v(r,x,bt,bt+.06,V,V+$,j+.01,Math.min(T(bt),T(bt+.06)));const K=Array.from({length:7},(bt,Wt)=>C+(F-C)*Wt/6);i(r,x,[[C,N-.1],[F,N-.1],...K.slice().reverse().map(bt=>[bt,T(bt)])],V+$);const tt=N-j,ft=tt>1.6?[.01,tt*.42,tt-.12]:[.01,tt*.5,tt-.12];for(const bt of ft)v(r,x,C,F,V,V+$,j+bt,j+bt+.08);for(let bt=j+.12;bt<N-.1;bt+=.055)v(r,x,C+.05,F-.05,V+.004,V+$-.01,bt,bt+.037)}},p=(x,b,P,A)=>{const E=(j,I,_)=>Array.from({length:17},(G,T)=>{const R=2*T/16-1;return x.at((b[0]+b[1])/2+R*((b[1]-b[0])/2+_),P+j+A*(1-R*R),I)});for(const[j,I,_]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(s,E(j,_,_),E(I,_,_)),c(s,E(j,0,_),E(j,_,_)),c(s,E(I,0,_),E(I,_,_))},h=(x,b,P,A)=>{const E=(I,_,G)=>new ct(...x.at(I,G,_));v(s,x,b[0],b[1],0,A+.03,P[0]-.09,P[0]),v(l,x,b[0]-.01,b[1]+.01,0,A+.04,P[0],P[0]+.02);for(const I of[P[0]+.08,P[1]]){Kt(a,E(b[0],A,I),E(b[1],A,I),.011);for(const _ of b)Kt(a,E(_,0,I),E(_,A,I),.011)}const j=Math.round((b[1]-b[0])/.1);for(let I=0;I<=j;I++){const _=b[0]+(b[1]-b[0])*I/j;Kt(a,E(_,A,P[0]+.02),E(_,A,P[1]),.007)}},M=(x,b,P)=>{v(s,x,b-.055,b+.055,0,.03,P-.05,P+.42),v(u,x,b-.06,b+.06,.06,.18,P+.04,P+.28);for(const A of[-.065,.05])for(const E of[.055,.17])v(s,x,b+A,b+A+.015,E,E+.015,P+.02,P+.3);v(s,x,b-.08,b+.08,.03,.2,P+.28,P+.32),v(s,x,b-.045,b+.045,.07,.165,P+.32,P+.38),v(s,x,b-.075,b+.075,.03,.195,P,P+.035)};for(const x of Xu){const b=G1(x.corners),P=x.from??0,A=(z=x.panels)==null?void 0:z[0],E=I=>A&&I.opening[3]<A.y[1]?A.out:0,j=x.openings.filter(I=>!E(I));if(e.seed=.4,i(e,b,[[P,-.02],[b.len,-.02],[b.len,x.top],[P,x.top]],0,j.map(f)),v(e,b,P,b.len,-.28,-.005,Math.max(5.6,...x.openings.map(I=>I.opening[3]+.04)),x.top-.001),A){const I=x.openings.filter(T=>E(T)>0),[_,G]=A.u;i(e,b,[[_,A.y[0]],[G,A.y[0]],[G,A.y[1]],[_,A.y[1]]],A.out,I.map(f)),c(e,[b.at(G,A.y[0],0),b.at(G,A.y[1],0),b.at(_,A.y[1],0),b.at(_,A.y[0],0)],[b.at(G,A.y[0],A.out),b.at(G,A.y[1],A.out),b.at(_,A.y[1],A.out),b.at(_,A.y[0],A.out)]);for(const T of A.bands)v(s,b,_,G+.05,0,A.out+.05,T,T+.05),v(s,b,_,G+.03,0,A.out+.025,T-.035,T)}for(const I of x.openings){const _=E(I),G=Qn.recess,T=[...f(I),f(I)[0]],R=_?_-.012:G;c(e,T.map(([D,W])=>b.at(D,W,_)),T.map(([D,W])=>b.at(D,W,_-R))),g({len:b.len,at:(D,W,C)=>b.at(D,W,C+_)},I,R)}if(x.windowHood){const{u:[I,_],y:G,cornice:T,top:R}=x.windowHood,D=x.openings[0].opening;for(const[F,V]of[[I,D[0]-.03],[D[1]+.03,_]])v(s,b,F,V,0,.06,G[0],G[1]);v(s,b,I,_,0,.06,D[3]+.05,G[1]),v(s,b,I-.04,_+.04,0,.1,G[1],G[1]+.05),v(s,b,I-.03,_+.03,0,.05,G[1]+.05,T),v(s,b,I-.17,_+.17,0,.22,T,T+.05);const W=(F,V)=>b.at(F,T+.05,V),C=(F,V)=>b.at(F,R,V);c(s,[W(I-.13,0),W(I-.13,.18),W(_+.13,.18),W(_+.13,0)],[C(I,0),C(I,.05),C(_,.05),C(_,0)]),v(s,b,I-.02,_+.02,0,.08,R,R+.04)}if(x.awning){const{u:[I,_],y:G,drop:T,out:R}=x.awning,D=(A==null?void 0:A.out)??0;v(s,b,I,_,D,D+.12,G-.02,G+.08);const W=(F,V,$)=>b.at(F,$,V);c(m,[W(I,D+.04,G),W(_,D+.04,G)],[W(I,D+R,G-T*.5),W(_,D+R,G-T*.5)]);const C=Array.from({length:57},(F,V)=>I+(_-I)*V/56);c(m,C.map(F=>W(F,D+R,G-T*.5)),C.map((F,V)=>W(F,D+R,G-T*.82-.07*Math.abs(Math.sin(V*Math.PI/8)))))}if(x.column){const{u:I,y:[_,G]}=x.column,T=R=>new ct(...b.at(I,R,.02));Kt(s,T(_),T(G-.1),.085,.075,14);for(const[R,D]of[[0,.1],[G-_-.16,.095],[G-_-.08,.115]])Kt(s,T(_+R),T(_+R+.05),D,D,14)}x.sill&&v(l,b,x.sill.u[0],x.sill.u[1],-.1,.05,x.sill.y-.05,x.sill.y);for(const I of x.doorHoods??[]){p(b,I.u,I.y,I.rise);const _=x.openings[x.openings.length-1].opening;for(const[G,T]of[[I.u[0]+.06,_[0]-.04],[_[1]+.04,I.u[1]-.06]])v(s,b,G,T,0,.045,Qn.patio,I.y+.02)}for(const I of x.railings??[])h(b,I.u,I.y,I.out);if(x.cornice){const{u:[I,_],y:G,out:T}=x.cornice;for(const[R,D]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])v(s,b,I,_,0,T+D-.06,G+R,G+R+.06)}for(const[I,_]of x.lanterns??[])M({len:b.len,at:(G,T,R)=>b.at(G,T,R+((A==null?void 0:A.out)??0))},I,_)}for(const x of Qn.steps){const b=G1(x.corners);i(e,b,[[0,-.02],[b.len,-.02],[b.len,x.top],[0,x.top]],0);const P=x.corners[0]===50?[0,2.6]:x.corners[0]===48?[-1.9,b.len]:[0,1.2];v(e,b,P[0],P[1],-.26,-.002,5.6,x.top-.002)}{const{u:[x,b],top:P,over:A}=Qn.corner,E=G1([54,52]);v(e,E,x,b,-2.1,-.004,-.02,P-.002),v(e,E,x,b,-4.2,-2.1,A.y,P-.002)}{const x=Qn.balcony,b=G1(x.corners),[P,A]=x.u,E=(N,K,tt)=>new ct(...b.at(N,K,tt)),j=-.68;v(s,b,P,A,j,x.out+.06,x.deck[0],x.deck[1]),v(s,b,P-.02,A+.02,.02,x.out+.1,x.deck[1]-.06,x.deck[1]-.005);for(const N of x.posts)v(r,b,N-.05,N+.05,x.out-.1,x.out,x.deck[1],x.beam),v(r,b,N-.18,N+.18,x.out-.095,x.out-.005,x.beam-.09,x.beam),v(r,b,N-.11,N+.11,x.out-.095,x.out-.005,x.beam-.17,x.beam-.09);v(r,b,P-.05,A+.05,x.out-.12,x.out+.02,x.beam,x.beam+.13),v(r,b,P,A,x.out-.09,x.out-.01,x.rail-.06,x.rail),v(r,b,P,A,x.out-.08,x.out-.02,x.deck[1]+.07,x.deck[1]+.12);for(let N=P+.13;N<A-.05;N+=.135)v(r,b,N-.02,N+.02,x.out-.07,x.out-.03,x.deck[1]+.1,x.rail-.04);for(const N of[P+.03,A-.03]){v(r,b,N-.03,N+.03,0,x.out-.05,x.rail-.06,x.rail),v(r,b,N-.05,N+.05,j,x.out,x.beam,x.beam+.13);for(let K=.1;K<x.out-.12;K+=.135)v(r,b,N-.02,N+.02,K,K+.04,x.deck[1],x.rail-.04)}for(const N of x.braces)Kt(r,E(N,x.braceFoot,j+.03),E(N,x.deck[0]+.02,.1),.05,.05,6);const I=x.roof,[_,G]=I.u,[T,R]=I.eave,D=j-.02,W=Math.hypot(T-D,I.ridge-R),C=(N,K,tt)=>b.at(N,tt,K),F=.21,V=Math.round((G-_)/F),$=7;for(let N=0;N<V;N++){const K=_+(N+.5)*(G-_)/V;for(let tt=0;tt<$;tt++){const ft=tt/$,bt=(tt+1.12)/$,Wt=(Tt,Ct)=>E(K,R+(I.ridge-R)*Tt+Ct,T+(D-T)*Tt);d.seed=(N*7+tt*13)%17/17,Kt(d,Wt(ft,.05),Wt(Math.min(1,bt),.02),.088,.07,10)}}d.quadUV(C(_,T,R),C(G,T,R),C(G,D,I.ridge),C(_,D,I.ridge),[0,0],[G-_,0],[G-_,W],[0,W]),d.quadUV(C(G,T,R),C(_,T,R),C(_,D,I.ridge),C(G,D,I.ridge),[0,0],[G-_,0],[G-_,W],[0,W]),c(s,[C(_,T-.04,R-.03),C(G,T-.04,R-.03)],[C(_,j,x.beam+.1),C(G,j,x.beam+.1)]),v(s,b,_,G,T-.08,T-.02,R-.09,R);for(const N of[_,G])c(s,[C(N,T-.02,R-.09),C(N,D,R-.09)],[C(N,T-.02,R),C(N,D,I.ridge)]);Kt(d,E(_,I.ridge+.03,D+.04),E(G,I.ridge+.03,D+.04),.1,.1,10)}const w=Oe({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});w.side=jo;const S=Oe({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),k=(x,b,P,A=!0)=>{if(!b.idx.length)return;const E=new h0(b.build(),P);E.name="MP1-west-"+x,E.castShadow=A,E.receiveShadow=!0,o.add(E)};return k("walls",e,t.stucco),k("mouldings",s,t.painted),k("shutters",r,t.timber),k("glass",n,t.glass,!1),k("iron",a,t.ironBlack),k("tiles",d,S),k("sills",l,t.terracotta),k("awning",m,w),k("lanterns",u,t.glass,!1),o}const T2=new ct,j2=new ct,D2=new ct;function Hs(t,o,e,s){const r=(a,d)=>d.set(t.pos[a*3],t.pos[a*3+1],t.pos[a*3+2]),n=r(o,new ct);r(e,T2).sub(n),r(s,j2).sub(n),D2.set(t.nor[o*3]+t.nor[e*3]+t.nor[s*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[s*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[s*3+2]),T2.cross(j2).dot(D2)<0?t.tri(o,s,e):t.tri(o,e,s)}function Er(t,[o,e],s,r,n=14,a=0,d=Math.PI*2){const l=t.vertexCount;let m=0;r.forEach(([v,i],c)=>{const[f,g]=r[Math.max(0,c-1)],[p,h]=r[Math.min(r.length-1,c+1)],M=Math.hypot(p-f,h-g)||1,w=(h-g)/M,S=-(p-f)/M;c&&(m+=Math.hypot(v-f,i-g));for(let k=0;k<=n;k++){const z=a+(d-a)*k/n;t.vertex([o+Math.cos(z)*v,s+i,e+Math.sin(z)*v],[Math.cos(z)*w,S,Math.sin(z)*w],(v||.01)*z,m)}});const u=n+1;for(let v=1;v<r.length;v++)for(let i=0;i<n;i++){const c=l+(v-1)*u+i,f=l+v*u+i;r[v-1][0]>0&&Hs(t,c,c+1,f),r[v][0]>0&&Hs(t,c+1,f+1,f)}}function q2(t,o,e,s,r,n){const d=[0,1,2,3].map(c=>{const f=c*Math.PI/6;return[.03-Math.cos(f)*.03,r-.03+Math.sin(f)*.03]}),l=[[0,s],...d,...d.map(([c,f])=>[e-c,f]).reverse(),[e,s]],m=o.slice(1).map((c,f)=>{const g=o[f],p=Math.hypot(c[0]-g[0],c[1]-g[1]);return[(c[0]-g[0])/p,(c[1]-g[1])/p]}),u=([c,f])=>[-f*n,c*n];let v=0;const i=[];m.forEach((c,f)=>{const g=Math.hypot(o[f+1][0]-o[f][0],o[f+1][1]-o[f][1]),p=[f,f+1].map((h,M)=>{const w=M?m[f+1]:m[f-1],S=u(c),k=w?u(w):S,z=w&&c[0]*w[0]+c[1]*w[1]>.8,x=[S[0]+k[0],S[1]+k[1]],b=2/Math.max(x[0]**2+x[1]**2,.8),P=[x[0]*b,x[1]*b],A=Math.hypot(...x),E=z?[x[0]/A,x[1]/A]:S;return l.map(([j,I],_)=>{const[G,T]=l[Math.max(0,_-1)],[R,D]=l[Math.min(l.length-1,_+1)],W=Math.hypot(R-G,D-T),C=-(D-T)/W,F=(R-G)/W,V=[o[h][0]+P[0]*j,I,o[h][1]+P[1]*j];return{at:V,id:t.vertex(V,[E[0]*C,F,E[1]*C],v+M*g,I)}})});f||i.push(p[0].map(h=>h.at)),f===m.length-1&&i.push(p[1].map(h=>h.at));for(let h=1;h<l.length;h++){const[M,w,S,k]=[p[0][h-1].id,p[1][h-1].id,p[1][h].id,p[0][h].id];Hs(t,M,w,S),Hs(t,M,S,k)}v+=g}),i.forEach((c,f)=>{const g=f?m[m.length-1]:[-m[0][0],-m[0][1]],p=c.map(h=>t.vertex(h,[g[0],0,g[1]],0,h[1]));for(let h=1;h<p.length-1;h++)Hs(t,p[0],p[h],p[h+1])})}function o4(t,o,e,s){const r=o.reduce((v,i)=>v+i[0],0)/o.length,n=o.reduce((v,i)=>v+i[1],0)/o.length,a=[[0,e,0],[0,s-.04,0],[.012,s-.012,.7],[.04,s,1]],d=t.vertexCount;for(const[v,i,c]of a)o.forEach(([f,g],p)=>{const[h,M]=o[(p+o.length-1)%o.length],[w,S]=o[(p+1)%o.length];let k=S-M,z=-(w-h);const x=Math.hypot(k,z);k*(f-r)+z*(g-n)<0&&(k=-k,z=-z);const b=Math.sqrt(1-c*c);t.vertex([f-k/x*v,i,g-z/x*v],[k/x*b,c,z/x*b],p*.03,i)});const l=o.length;for(let v=1;v<a.length;v++)for(let i=0;i<l;i++){const c=(i+1)%l,f=d+(v-1)*l,g=d+v*l;Hs(t,f+i,f+c,g+i),Hs(t,f+c,g+c,g+i)}const m=t.vertex([r,s,n],[0,1,0],0,0),u=d+(a.length-1)*l;for(let v=0;v<l;v++)Hs(t,m,u+v,u+(v+1)%l)}function fo(t,o,e,s,r,n,a,d){t.obox(...pt(o,(e+s)/2,(r+n)/2),o.ax,o.az,s-e,n-r,a,d)}function An(t,o,e,s,r,n=0){const a=e/2+n,d=o+s+n,l=(a*a+r*r)/(2*r),m=Math.asin(a/l);return[[t-a,o],...Array.from({length:15},(u,v)=>{const i=-m+2*m*v/14;return[t+Math.sin(i)*l,d-l+Math.cos(i)*l]}),[t+a,o]]}function n4(t,o,e,s,r){const n=e/2,a=(n*n+s*s)/(2*s),d=Math.asin(n/a),l=m=>Array.from({length:17},(u,v)=>{const i=-d+2*d*v/16;return[t+Math.sin(i)*m,o-a+Math.cos(i)*m]});return[...l(a),...l(a+r).reverse()]}function Lr(t,o,e,s,r,n,a,d){const m=[[r,r+.1],...d?[[d-.045,d+.045]]:[],[n-.06,n]];for(const[v,i]of[[e,e+.055],[s-.055,s]])fo(t,o,v,i,a,a+.035,r,n);for(const[v,i]of m)fo(t,o,e+.055,s-.055,a+.003,a+.035,v,i);const u=(v,i,c)=>{const[f,g]=pt(o,v,i);return[f,c,g]};for(let v=1;v<m.length;v++){const i=m[v-1][1],c=m[v][0],f=Math.round((c-i)/.046),g=(c-i)/f;for(let p=0;p<f;p++){const h=i+p*g,M=e+.055,w=s-.055;t.quad(u(w,a+.006,h),u(M,a+.006,h),u(M,a+.03,h+g*1.05),u(w,a+.03,h+g*1.05)),t.quad(u(w,a+.016,h-.011),u(M,a+.016,h-.011),u(M,a+.006,h),u(w,a+.006,h))}}}function s4(t,o,e,s){const{frame:r,width:n,depth:a}=ef,d=yo+2.72,l=.27,m=k=>6.09+.56*k,u=(k,z,x,b)=>[[k,x],[z,x],[z,b],[k,b]],v=(k,z,x)=>{const[b,P]=pt(r,k,z);return[b,x,P]};function i(k,z,x,b,P,A){const I=Array.from({length:k},(G,T)=>n*(T+.5)/k),_=I.map(G=>An(G,P,.91,A,.14));no(t,r,z,z+.26,u(0,n,x,b),_);for(const G of I){no(o,r,z+.14,z+.19,An(G,P,.91,A,.14,.01));for(const[T,R]of[[G-.91/2,G-.005],[G+.005,G+.91/2]])Lr(o,r,T,R,P+.01,P+A-.14,z+.1,P+A*.52)}}i(2,0,-.02,d-.18,yo,2.14),i(3,l,d-.02,m(l)-.035,d+.035,2.6),no(t,r,-.22,a+.12,u(-.025,n+.025,d-.21,d)),no(t,r,-.265,-.205,u(-.06,n+.06,d-.11,d-.035));const c=c0(pt(r,n,0),[r.cx,r.cz]);for(const k of[0,n-.105])no(t,c,k,k+.105,[[.02,d],[l+.02,d],[l+.02,m(l)],[.02,m(.02)]]);no(t,c,-.08,.06,u(l,1.05,d-.02,m(l)-.055));for(const k of[.11,n/2,n-.11])no(o,c,k-.035,k+.035,[[-.2,d-.21],[0,d-.77],[0,d-.21]]);const f=-.105;for(const k of[d+.09,d+1.01]){no(o,r,f-.038,f+.038,u(.055,n-.055,k,k+.055));for(const z of[.09,n-.09])fo(o,r,z-.032,z+.032,f,.06,k,k+.055)}for(let k=0;k<=24;k++){const z=.09+(n-.18)*k/24,x=k%8===0,b=x?.043:.022;fo(o,r,z-b,z+b,f-b,f+b,x?d:d+.13,x?m(f)-.12:d+1.02)}const g=-.34,p=(k,z,x,b,P,A)=>no(o,c,x,b,[[k,m(k)+A-P],[z,m(z)+A-P],[z,m(z)+A],[k,m(k)+A]]);p(g,l+.035,-.09,n+.09,.085,0),p(f-.065,f+.065,.015,n-.015,.12,-.08),no(t,r,g-.025,g+.02,u(-.1,n+.1,m(g)-.09,m(g)+.01));const h=e.seed;e.seed=s;const M=16,w=2,S=(l-g)/w;for(let k=0;k<M;k++){const z=(n+.18)*(k+.5)/M-.09;for(let x=0;x<w;x++){const b=(P,A,E)=>{const j=Math.PI*A/8,I=(P?.088:.111)-E,_=g+x*S+(P?S+.012:-.053);return v(z-I*Math.cos(j),_,m(_)+.003+I*Math.sin(j))};for(let P=0;P<8;P++)e.quad(b(!1,P,0),b(!0,P,0),b(!0,P+1,0),b(!1,P+1,0)),e.quad(b(!1,P,0),b(!1,P+1,0),b(!1,P+1,.016),b(!1,P,.016)),x===0&&e.quad(b(!1,P,.016),b(!1,P+1,.016),b(!0,P+1,.016),b(!0,P,.016))}}e.seed=h}const a4=0,vi=1,r4=2,c4=3,wi=4,xi=5,W2=6,Rr=[];function i4(t,o,e){return Mh(t,o)?(Rr.push({p:t,q:o,height:e}),!0):!1}function bi(t,o,e,s){const r=a=>s*ve(o,...a)[1]-e-.02,n=[];for(let a=0;a<t.length;a++){const d=t[a],l=t[(a+1)%t.length],m=r(d),u=r(l);if(m>=0&&n.push(d),m*u<0){const v=m/(m-u);n.push([d[0]+(l[0]-d[0])*v,d[1]+(l[1]-d[1])*v])}}return n}function l4(t){const o=new So;o.name="NP1-gateway-patio";const e=new Ue,s=new Ue,r=new Ue,n=new Ue,a=new Ue,d=new Ue,l=new Ue;s.horizontal(or,.012);for(const k of[O0,us])s.horizontal(k.outline,.008);s.horizontal(Xd(O0),yo);const m=r.seed;r.seed=3172,r.horizontal(bi(us.outline,To,rn.width/2,-1),us.rise+.012),r.seed=m;for(const k of bh(O0)){const z=I1(O0),x=O0.face.thickness,b=[...N1(k,z*(x-.02)),...N1(k,z*1.12).reverse()],P=bi(b,To,En.across,1),A=Math.sign(ve(qr,...k[0])[1]);r.horizontal(bi(P,qr,Bn.width/2,A),yo+.012)}const u=.055;e.seed=3171,v(To,rn.stair.risers,rn.stair.tread,rn.width,0),v(qr,Bn.risers,Bn.tread,Bn.width,.01),e.seed=3170;for(const k of[O0,us])for(const z of yi(k))k===O0&&Math.hypot(z[0][0]-k.outline[1][0],z[0][1]-k.outline[1][1])<.001&&(z[0]=pt(To,.025,En.across)),q2(e,z,k.face.thickness,-.03,ti(k),I1(k));{const{r:k,across:z,front:x,back:b}=En,P=x+k,A=ti(O0),E=(_,G)=>pt(To,_,z+G),j=e.vertexCount,I=Array.from({length:17},(_,G)=>E(P-k*Math.sin(G*Math.PI/16),-k*Math.cos(G*Math.PI/16)));o4(e,[...I,E(b,k),E(b,-k)],-.03,A);for(let _=3*j;_<e.pos.length;_+=3){const G=ve(To,e.pos[_],e.pos[_+2])[0];if(G>=P||e.pos[_+1]<0)continue;const T=Math.min(1,(P-G)/k),R=Math.sqrt(1-T*T);e.pos[_+1]-=k*(1-R);const D=new ct(e.nor[_],e.nor[_+1],e.nor[_+2]),W=T/Math.max(R,.01);D.set(D.x-W*D.y*To.ax,D.y,D.z-W*D.y*To.az).normalize(),e.nor[_]=D.x,e.nor[_+1]=D.y,e.nor[_+2]=D.z}}{const k=Us,[z,x,b,P]=k.outline,A=k.face.thickness;q2(e,[z,x],A,-.03,ti(k),I1(k));const E=N1([z,x],I1(k)*(A-.02)),j=k.rise+.012;r.horizontal([...E,b,P],j);for(const[I,_]of[[E[1],b],[b,P],[P,E[0]]])e.quad([I[0],-.03,I[1]],[_[0],-.03,_[1]],[_[0],j,_[1]],[I[0],j,I[1]])}O0.edges.forEach((k,z)=>{if(k.kind!=="end"||k.open||z===Bn.edge)return;const{a:x,b,n:P}=nl(O0,z),A=O0.face.thickness;e.obox((x[0]+b[0])/2+P[0]*A/2,(x[1]+b[1])/2+P[1]*A/2,(b[0]-x[0])/Math.hypot(b[0]-x[0],b[1]-x[1]),(b[1]-x[1])/Math.hypot(b[0]-x[0],b[1]-x[1]),Math.hypot(b[0]-x[0],b[1]-x[1]),A,-.03,yo-.004)}),e.seed=0;for(const{p:k,q:z,height:x}of Rr)!yh(k,z)&&!Ri.some(b=>La(b,k)&&La(b,z))&&no(e,c0(k,[z[0]-k[0],z[1]-k[1]]),0,.2,ra(0,Math.hypot(z[0]-k[0],z[1]-k[1])+.15,-.02,x));Ri.forEach(i),s4(e,n,l,vi);for(const k of Li)f(k);function v(k,z,x,b,P){const A=b/2-P,E=yo/z,j=(z-1)*x;for(let I=0;I<z;I++){const _=I*x,G=E*(I+1),T=I===z-1,R=k===To&&I===0,D=T?j+.001:_+x+.02,W=Array.from({length:9},(F,V)=>[_-.022-.012*Math.sin(V*2.7+I*1.9)-(V%8?0:-.014),-A+2*A*V/8]);if(R){const F=[[D,-A],[.21,-A-.055],[.105,-A-.12]];for(let $=0;$<=6;$++){const N=Math.PI*$/12;F.push([.068-.085*Math.sin(N),-A-.065-.085*Math.cos(N)])}W.unshift(...F);const V=[...W,[D,A]].map(([$,N])=>pt(k,$+.012,N));for(let $=1;$<V.length;$++){const[N,K]=V[$-1],[tt,ft]=V[$];e.quad([N,-.03,K],[tt,-.03,ft],[tt,G-u,ft],[N,G-u,K])}s.horizontal([[.22,-A],[-.11,-A],[-.11,-A-.28],[.22,-A-.28]].map(([$,N])=>pt(k,$,N)),.014)}else fo(e,k,_,T?j+.05:j,-A,A,I?E*I-.01:-.03,G-u);const C=[...W,[D,A],...R?[]:[[D,-A]]].map(([F,V])=>pt(k,F,V));s.horizontal(C,G),R&&s.horizontal(C,G-u,!1);for(let F=0;F<(R?W.length:W.length-1);F++){const[V,$]=[C[F],C[F+1]];s.quad([V[0],G-u,V[1]],[$[0],G-u,$[1]],[$[0],G,$[1]],[V[0],G,V[1]]),s.quad([$[0],G-u,$[1]],[V[0],G-u,V[1]],[V[0],G,V[1]],[$[0],G,$[1]])}}}function i(k,z){const{length:x,door:b}=k,{ax:P,az:A,cx:E,cz:j,ox:I,oz:_}=k.frame,G=c0([I-E*nc,_-j*nc],[P,A]),T=Rr.find(jt=>La(k,jt.p)&&La(k,jt.q)),R=Math.max(((T==null?void 0:T.height)??6)+1.45,7.4),D=.34,W=Math.min(0,...Rr.filter(jt=>La(k,jt.p)&&La(k,jt.q)).map(jt=>ve(G,...jt.p)[0])),C=yo+3.88,F=k.windows.map(jt=>({...jt,height:1.36,rise:.17})),V=F.map(jt=>An(jt.at,C,jt.width,jt.height,jt.rise));let $=yo,N=0;b&&(N=ve(G,...b.at)[0],$=yo+(b.step??0),V.push(An(N,$,b.width,b.height,b.rise))),no(e,G,0,D,ra(W,x,-.02,R),V),fo(e,G,W,x,-.03,D+.02,R,R+.05);for(const jt of F){const[Ot,pe,Gt]=[jt.at-jt.width/2,jt.at+jt.width/2,C+jt.height-jt.rise];no(n,G,.11,.16,An(jt.at,C,jt.width,jt.height,jt.rise,.01));for(const[se,xe]of[[Ot,jt.at-.004],[jt.at+.004,pe]])Lr(n,G,se,xe,C+.01,Gt+.02,.07,C+.6);l.seed=vi,fo(l,G,Ot-.06,pe+.06,-.03,.1,C-.025,C)}if(F.length===2){const jt=(F[0].at+F[1].at)/2,Ot=pt(G,jt,.015);Er(e,Ot,C,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),fo(e,G,jt-.085,jt+.085,-.075,.03,C+1.05,C+1.11)}if(!b)return;const K=F.length===1,tt=K?-.12:0,ft=b.lanterns.map(jt=>N-jt);if(K){const jt=Math.min(...ft)-.2,Ot=Math.max(...ft)+.2,pe=F[0];no(e,G,tt,0,ra(jt,Ot,-.02,C-.1),[An(N,$,b.width,b.height,b.rise)]);for(const[xe,ee,Ht]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])no(e,G,tt-Ht,.004,ra(jt-Ht,Ot+Ht,C+xe,C+ee));const Gt=pe.width/2,se=C+pe.height;no(e,G,-.045,0,ra(pe.at-Gt-.13,pe.at+Gt+.13,C-.04,se+.52),[An(pe.at,C,pe.width,pe.height,pe.rise)]);for(const[xe,ee,Ht]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])no(e,G,-.045-Ht,.004,ra(pe.at-Gt-.13-Ht,pe.at+Gt+.13+Ht,se+xe,se+ee))}b.surround&&no(e,G,-.04,0,An(N,yo,b.width,b.height,b.rise,b.surround),[An(N,$,b.width,b.height,b.rise)]),b.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([jt,Ot],pe)=>no(e,G,-.04-jt,0,n4(N,$+b.height+(b.surround??0)+.1+Ot,b.hood+pe*.05,b.rise,pe===2?.045:.052)));const bt=N-b.width/2,Wt=N+b.width/2,Tt=$+b.height-b.rise,Ct=.2;if(b.leaves==="louvred"){no(n,G,Ct,Ct+.05,An(N,$,b.width,b.height,b.rise,.01));for(let jt=0;jt<4;jt++)Lr(n,G,bt+b.width*jt/4+.003,bt+b.width*(jt+1)/4-.003,$+.015,Tt+.02,Ct-.04,$+.96);fo(n,G,bt,Wt,Ct-.045,Ct,Tt+.02,Tt+.06)}else{no(d,G,Ct+.06,Ct+.1,An(N,$,b.width,b.height,b.rise,.01)),no(a,G,Ct,Ct+.055,An(N,$,b.width,b.height,b.rise,.01),[ra(bt+.08,Wt-.08,$+.005,Tt-.05)]);for(const[jt,Ot]of[[bt+.08,N-.004],[N+.004,Wt-.08]]){for(const[pe,Gt]of[[jt,jt+.085],[Ot-.085,Ot]])fo(a,G,pe,Gt,Ct+.012,Ct+.06,$+.02,Tt-.05);for(const[pe,Gt]of[[$+.02,$+.3],[$+.95,$+1.01],[Tt-.14,Tt-.05]])fo(a,G,jt,Ot,Ct+.016,Ct+.06,pe,Gt)}l.seed=xi;for(const jt of[N-.05,N+.05])fo(l,G,jt-.012,jt+.012,Ct-.03,Ct+.012,$+.98,$+1.1);for(const jt of[-1,1]){const Ot=pt(G,jt<0?bt+.045:Wt-.045,Ct-.02),pe=pt(G,jt<0?bt+.19:Wt-.19,tt-.16),Gt=c0(jt<0?Ot:pe,jt<0?[pe[0]-Ot[0],pe[1]-Ot[1]]:[Ot[0]-pe[0],Ot[1]-pe[1]]),se=Math.hypot(pe[0]-Ot[0],pe[1]-Ot[1]),xe=c0(pt(Gt,se,0),[-Gt.ax,-Gt.az]);for(const ee of[Gt,xe])Lr(a,ee,0,se,$+.015,Tt-.04,-.04,$+.86);fo(a,Gt,.01,se-.01,-.005,.005,$+.015,Tt-.04)}}if(b.step){const jt=b.width/2+.08;fo(e,G,N-jt,N+jt,-.34,.02,yo-.01,$-.03),l.seed=a4,fo(l,G,N-jt-.01,N+jt+.01,-.36,Ct+.05,$-.03,$+.006)}for(const jt of ft)c(G,jt,K&&jt>Math.min(...ft)-.2?tt:0,yo+1.62);z===0&&Er(e,pt(G,x-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function c(k,z,x,b){const P=pt(k,z,x-.115);fo(e,k,z-.03,z+.03,x-.08,x,b+.06,b+.12),fo(e,k,z-.045,z+.045,x-.015,x,b-.12,b+.2),Er(e,P,b,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),l.seed=xi;for(let A=0;A<8;A++){const E=(A+.5)*Math.PI/4;l.obox(P[0]+Math.cos(E)*.0705,P[1]+Math.sin(E)*.0705,-Math.sin(E),Math.cos(E),.024,.008,b-.12,b+.1)}}function f(k){const z=c0(k.at,zh(k.turn??0)),x=yo,b=(A,E,j)=>{const[I,_]=pt(z,A,E);return new ct(I,x+j,_)},P=(A,E,j,I)=>{const[_,G,T,R]=[A,E,j,I].map(D=>[D.x,D.y,D.z]);l.quad(_,G,T,R),l.quad(R,T,G,_)};if(k.kind==="dining-set"){const A=Xa.length/2,E=Xa.width/2;for(let I=0;I<7;I++){const _=-E+Xa.width*I/7+.0025,G=-E+Xa.width*(I+1)/7-.0025;l.seed=c4+I*.05,fo(l,z,-A,A,_,G,x+.713,x+.74);const T=(R,D)=>b(R,D,.713).toArray();l.quad(T(-A,_),T(A,_),T(A,G),T(-A,G))}l.seed=wi;for(const I of[-E+.09,E-.09])fo(l,z,-A+.05,A-.05,I-.02,I+.02,x+.66,x+.714);for(const I of[-A+.08,A-.08]){fo(l,z,I-.02,I+.02,-E+.09,E-.09,x+.66,x+.714);for(const _ of[-E+.09,E-.09])fo(l,z,I-.025,I+.025,_-.025,_+.025,x,x+.714)}const j=(k.seats??6)/2;for(const I of[-1,1])for(let _=0;_<j;_++){const G=(_-(j-1)/2)*.6,T=W=>I*(E+.06+W),R=.24,D=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let W=1;W<D.length;W++){const[C,F]=D[W-1],[V,$]=D[W];l.seed=W2,P(b(G-R+.02,T(C),F),b(G+R-.02,T(C),F),b(G+R-.02,T(V),$),b(G-R+.02,T(V),$)),l.seed=wi;for(const N of[-R,R])Kt(l,b(G+N,T(C),F),b(G+N,T(V),$),.013)}l.seed=wi,Kt(l,b(G-R,T(.56),.95),b(G+R,T(.56),.95),.013);for(const W of[-R,R])Kt(l,b(G+W,T(.02),0),b(G+W,T(.03),.64),.014),Kt(l,b(G+W,T(.5),0),b(G+W,T(.4),.42),.014),Kt(l,b(G+W,T(0),.64),b(G+W,T(.5),.66),.018)}}else if(k.kind==="wrapped-parasol"){l.seed=r4,fo(l,z,-.25,.25,-.25,.25,x,x+.09),fo(l,z,-.21,.21,-.21,.21,x+.09,x+.14),l.seed=W2;const A=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],E=18,j=([I,_],G)=>Array.from({length:E+1},(T,R)=>{const D=R*2*Math.PI/E,W=_*(1+.1*Math.sin(D*5+G*.5)+.05*Math.sin(D*3-G));return b(Math.cos(D)*W,Math.sin(D)*W,I)});for(let I=1;I<A.length;I++){const _=j(A[I-1],I-1),G=j(A[I],I);for(let T=0;T<E;T++)P(_[T+1],_[T],G[T],G[T+1])}}else if(k.kind==="chiminea"){const A=k.at;l.seed=vi,Er(l,A,x,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),l.seed=xi;for(let G=0;G<3;G++){const T=G*2*Math.PI/3+.4;Kt(l,b(Math.cos(T)*.12,Math.sin(T)*.12,.25),b(Math.cos(T)*.24,Math.sin(T)*.24,0),.016)}const E=Li.find(G=>G.kind==="dining-set").at,j=Math.hypot(E[0]-A[0],E[1]-A[1]),I=[(E[0]-A[0])/j,(E[1]-A[1])/j],_=c0([A[0]+I[0]*.205,A[1]+I[1]*.205],[-I[1],I[0]]);no(l,_,-.03,.03,An(0,x+.3,.2,.22,.09))}}function g(k){const z=k[0],x=k[k.length-1],b=k.map(A=>Xs(...A,...z,...x)),P=Math.max(...b);if(P>.015){const A=b.indexOf(P);return g(k.slice(0,A+1))+g(k.slice(A))}return`{
      vec2 a=vec2(${z.join(",")}), d=vec2(${x.join(",")})-a;
      vec2 q=wp.xz-a;
      toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)));
    }
`}const p=yo/rn.stair.risers,h=Oe({key:"gateway-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float facePixel=max(length(dFdx(wp)),length(dFdy(wp)));
  // IMG_3170. Continuous world-space limewash across the short
  // facets of the curved planter, with ochre splash at the foot.
  bool riser=abs(vPSeed-3171.)<.01;
  if (abs(vPSeed-3170.)<.01 || riser) {
    float foot=riser ? mod(wp.y+.006,${p})-.006 : wp.y-.012;
    float wash=vnoise(wp*8.);
    float dash=vnoise(wp*42.)-.5;
    float grit=(vnoise(wp*137.)-.5)*(1.-smoothstep(.004,.015,facePixel));
    float under=riser ? 1.-smoothstep(0.,.032,${p-u}-foot) : 0.;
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
}`}),M=Oe({key:"gateway-stone",surface:`${zc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  // The apron overlaps the path mid-slab. Use identical world space,
  // filtering and mineral pattern there, with warmer stone on the terrace.
  float pixel=max(length(dFdx(wp)),length(dFdy(wp)));
  float level=${p}*floor(wp.y/${p}+.5);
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
    float edge=${u}-down;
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
    float toe=length(vec2(flight.x-${rn.stair.tread}*level/${p},max(abs(flight.y)-${rn.width/2},0.)));
    float pier=length(vec2(min(0.,flight.x-${En.front+En.r}),flight.y-${En.across}))-${En.r};
    toe=min(toe,pier);
    if(flight.y<0.) {
      ${yi(us).map(g).join("")}
    } else {
      ${yi(O0).map(g).join("")}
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
}`}),w=Oe({key:"gateway-pieces",surface:`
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
}`}),S=(k,z,x,b=!0)=>{if(!z.idx.length)return;const P=new h0(z.build(),x);P.name="NP1-"+k,P.castShadow=b,P.receiveShadow=!0,o.add(P)};return S("paving",s,M,!1),S("soil",r,t.soilMound,!1),S("white",e,h),S("shutters",n,t.timberDark),S("doors",a,t.timberDark),S("glass",d,t.glass,!1),S("pieces",l,w),o}const ra=(t,o,e,s)=>[[t,e],[o,e],[o,s],[t,s]],La=(t,o)=>{const[e,s]=ve(t.frame,...o);return Math.abs(s)<.05&&e>-.4&&e<t.length+.05};function yi(t){const o=[],e=t.edges.map((a,d)=>a.kind==="face"&&!t.openings.some(l=>l.edge===d)),s=e.length,r=e.findIndex((a,d)=>a&&!e[(d+s-1)%s]);let n=!1;for(let a=0;a<s;a++){const d=(r+a)%s;if(!e[d]){n=!1;continue}const{a:l,b:m}=nl(t,d);n||o.push([l]),o[o.length-1].push(m),n=!0}return o}function h4(t){const o=new So;o.name="NP2-patios";const e=new Ue,s=new Ue,r=new Ue,n=new Ue,a=new Ue;e.horizontal(Df,.022);for(const{from:u,to:v,gate:i}of qf){const c=Math.hypot(v[0]-u[0],v[1]-u[1]),f=(v[0]-u[0])/c,g=(v[1]-u[1])/c,p=(j,I,_)=>[u[0]+f*j-g*I,_,u[1]+g*j+f*I],h=(j,I,_,G,T,R)=>{j.obox(u[0]+f*(I+_)/2,u[1]+g*(I+_)/2,f,g,_-I,G*2,T,R),T>0&&j.horizontal([[I,-G],[_,-G],[_,G],[I,G]].map(([D,W])=>{const C=p(D,W,0);return[C[0],C[2]]}),T,!1)},M=(j,I,_,[G,T],[R,D])=>{const W=(...C)=>{s.quad(C[0],C[1],C[2],C[3]),s.quad(C[3],C[2],C[1],C[0])};for(const C of[-_,_])W(p(j,C,G),p(I,C,T),p(I,C,D),p(j,C,R));for(const[C,F]of[[G,T],[R,D]])W(p(j,-_,C),p(I,-_,F),p(I,_,F),p(j,_,C))};if(!i){h(s,-.1,c+.1,.1,0,1.7),h(s,-.13,c+.13,.13,1.7,1.76);continue}const w=i.wall,S=w+i.rise,k=i.width/2,z=(i.at[0]-u[0])*f+(i.at[1]-u[1])*g;h(s,-.1,z-k,.1,0,w),h(s,z+k,c,.1,0,w);const x=.45,b=k+x;h(s,-.13,z-b,.13,w,w+.06),h(s,z+b,c+.03,.13,w,w+.06);const P=j=>{const I=Math.min(1,Math.max(0,(b-Math.abs(j))/(x+.1)));return w+(S-w)*I*I*(3-2*I)},A=24;for(let j=0;j<A;j++){const I=-b+2*b*j/A,_=-b+2*b*(j+1)/A,G=[P(I),P(_)],T=Math.abs((I+_)/2)<k?i.height:w-.02;M(z+I,z+_,.1,[T,T],G),M(z+I,z+_,.16,G,G.map(R=>R+.07))}const E=i.width/6;for(let j=0;j<6;j++)h(r,z-k+E*j+.006,z-k+E*(j+1)-.006,.025,.05,i.height);for(const j of[.3,i.height-.3])h(r,z-k,z+k,.045,j,j+.1)}const d=Oi({cloth:n,tiles:e,white:s,frame:s,wood:s}),l=Oi({cloth:n,tiles:e,white:s,frame:a,wood:a});for(const u of Rf)(u.dark?l:d)(u,u.at[0],.022,u.at[1],u.angle);const m=(u,v,i,c=!0)=>{const f=new h0(v.build(),i);f.name="NP2-patio-"+u,f.castShadow=c,f.receiveShadow=!0,o.add(f)};return m("tiles",e,t.terracotta,!1),m("white",s,t.painted),m("gates",r,t.timberDark),m("cloth",n,cd()),m("iron",a,t.ironBlack),o}const Hi=.026,ld=46,Bs=ld*Hi/2;function d4(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const s=e.getContext("2d");s.fillStyle="#151814",s.fillRect(0,0,1536,192),s.fillStyle="#fff4db",s.textAlign="center",s.font="156px serif";const r=new tr(e);r.colorSpace=hl;const n=hc(r,new ue(.95,.94,.89),"W1-letters"),a=[],d=[],l=[];let m=13.21,u=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){m-=.09;continue}s.fillText(c,(u+.5)*116,149,88),o("ironBlack",m-.04,m+.04,.97,.991,1.976,2.15);for(const[g,p]of[[0,1],[1,1],[0,0],[1,0]])a.push(...N0(d0(m+(.5-g)*.079,.968,2.063+(p-.5)*.167))),d.push((u+g)*116/1536,p);const f=u*4;l.push(f,f+2,f+1,f+2,f+3,f+1),m-=.085,u++}const v=new mo;v.setAttribute("position",new _0(a,3)),v.setAttribute("uv",new _0(d,2)),v.setAttribute("aSeed",new _0(new Array(a.length/3).fill(0),1)),v.setIndex(l),v.computeVertexNormals(),n.side=jo;const i=new h0(v,n);i.name="W1-sign",i.receiveShadow=!0,t.add(i)}function f4(t,o,e,s){const r=e("ironBlack"),n=e("ironGreen");function a(m,u,v,i){const c=i/2;o("lanternPane",m-c*.82,m+c*.82,u-c*.82,u+c*.82,v,v+i*1.32);for(const g of[-1,1])for(const p of[-1,1]){const h=d0(m+g*c*.78,u+p*c*.78,v),M=d0(m+g*c,u+p*c,v+i*1.35);Kt(r,h,M,.01),Kt(r,M,d0(m,u,v+i*1.87),.018)}o("ironBlack",m-c*.86,m+c*.86,u-c*.86,u+c*.86,v-.014,v+.014),o("ironBlack",m-c*1.15,m+c*1.15,u-c*1.15,u+c*1.15,v+i*1.31,v+i*1.36);const f=(g,p,h)=>N0(d0(m+(g===0||g===3?-p:p),u+(g<2?-p:p),v+i*h));for(let g=0;g<4;g++){const p=(g+1)%4;r.quad(f(p,c*1.15,1.36),f(g,c*1.15,1.36),f(g,.018,1.86),f(p,.018,1.86))}Kt(r,d0(m,u,v+i*1.72),d0(m,u,v+i*2.07),.035,.012)}function d(m,u,v,i,c){const f=m-v/2,g=m+v/2;o("painted",f-.055,g+.055,u-.19,u+.08,i-.19,i),o("terracotta",f-.05,g+.05,u-.205,u+.12,i,i+.032),o("painted",f-.07,g+.07,u-.18,u+.08,c,c+.085),o("painted",f-.105,g+.105,u-.21,u+.04,c+.085,c+.14);const p=Math.round(v/.109);for(let h=0;h<=p;h++){const M=f+h*v/p;o("ironGreen",M-.009,M+.009,u-.169,u-.15,i+.03,c)}for(const h of[i+.08,i+.48,i+.56,c-.55,c-.47,c-.04]){o("ironGreen",f-.012,g+.012,u-.178,u-.153,h,h+.021);for(const M of[f,g])o("ironGreen",M-.011,M+.011,u-.16,u+.06,h,h+.021)}}s.forEach(({s:m,face:u,width:v,sill:i,head:c},f)=>{if(f)for(const p of[-1,1]){const h=m+p*v*.25;o("timberBench",h-v*.245,h+v*.245,u+.077,u+.122,i,c);for(const M of[-1,1]){const w=h+M*(v*.25-.032);o("timberDark",w-.029,w+.029,u+.047,u+.079,i,c)}for(let M=i+.09;M<c-.05;M+=.055)o("timberDark",h-v*.25+.061,h+v*.25-.061,u+.064,u+.08,M,M+.043)}if(!f){o("timberBench",m-.405,m+.405,u+.092,u+.122,i,c),o("timber",m-.322,m+.322,u+.07,u+.092,i+.092,c-.1),o("timberBench",m-.295,m+.295,u+.062,u+.07,i+.123,c-.128);for(const h of[-1,1]){const M=m+h*.37;o("timberDark",M-.036,M+.036,u+.035,u+.1,i,c)}for(let h=0;h<48;h++){const M=m-.48+h*.02;o("painted",M,M+.02,u-.064,u+.014,i-.15-.045*Math.sin(Math.PI*(h%12)/12),i)}o("terracotta",m-.5,m+.5,u-.052,u+.119,i-.044,i+.011);for(const h of[-1,1]){const M=m+h*(v/2+.055);o("painted",M-.055,M+.055,u-.047,u+.02,i-.14,c+.043)}const p=[[m-Bs,c]];for(let h=0;h<ld;h++){const M=h*Hi-Bs,w=m+((h+1)*Hi-Bs),S=2.59+.122*Math.cos(5.1*M);p.push([m+M,S],[w,S]),o("painted",m+M,w,.804,1.32,S-.006,S+.065),o("coping",m+M,w,.846,.99,S-.043,S-.005)}p.push([m+Bs,c]),no(e("stucco"),$n,.985,1.26,p);return}o("stucco",m-v/2,m+v/2,u,u+.047,i,i+.49),o("stucco",m-v/2,m+v/2,u,u+.047,c-.23,c),o("terracotta",m-v/2,m+v/2,u-.02,u+.06,i+.49,i+.515),o("stucco",m-v/2-.035,m+v/2+.035,u-.148,u+.005,0,i-.19),o("painted",m-v/2-.05,m+v/2+.05,u-.175,u-.14,0,.756),d(m,u,v,i,c),o("timberDark",m-.48,m+.48,u-.011,u+.025,4.18,5.54),d(m,u,.96,4.18,5.54);const g=m+.99;o("ironBlack",g-.05,g+.05,u-.045,u+.02,2.42,2.86),Kt(r,d0(g,u,2.56),d0(g,u-.45,2.56),.017);for(let p=0;p<22;p++){const h=M=>d0(g,u-.22+.17*Math.cos(M),2.44+.12*Math.sin(M));Kt(r,h(p*.237),h((p+1)*.237),.008)}for(const p of[.093,.303]){const h=M=>d0(g,u-p+.072*Math.cos(M)*(1-M/10),2.485+.067*Math.sin(M)*(1-M/10));for(let M=0;M<20;M++)Kt(r,h(.3*M),h(.3*(M+1)),.006)}a(g,u-.44,2.565,.225)}),d4(t,o);for(const[m,u,v]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",m,u,v-.032,v,3.52,3.6),o("stucco",m,u,v-.12,1.93,6.23,6.36),o("coping",m,u,v-.19,v-.12,6.29,6.36);const i=Math.ceil((u-m)/.166);for(let c=0;c<i;c++){const f=m+(c+.5)*(u-m)/i;Kt(e("roof"),d0(f,v-.2,6.39),d0(f,1.95,6.54),.083,.071,10)}}Kt(e("painted"),d0(19.63,1.046,.59),d0(19.63,1.046,6.28),.044);for(const m of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,m,m+.029),Kt(n,d0(19.63,1.046,m),d0(19.63,1.046,m+.029),.05,.05,10);for(let m=0;m<30;m++){const u=-1.93+m*.031,v=2.02+.14*Math.sin(m*Math.PI/30);o("stucco",8.84,9.16,u,u+.031,1.97,v),o("painted",8.8,9.2,u,u+.031,v-.01,v+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Kt(n,d0(9.58,-1.88,1.05),d0(9.58,-1.88,3.58),.057,.034,10),Kt(n,d0(9.58,-1.88,1.05),d0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let m=0;m<=30;m++){const u=-.905+m*.0314;o("steel",10.046,10.152,u,u+.006,.577,.581)}for(let m=0;m<3;m++)for(let u=0;u<2;u++)o("ironBlack",10.11+m*.06,10.14+m*.06,-1.26+.11*u,-1.17+.11*u,.578,.581);function l(m,u,v,i,c,f){const g=(M,w)=>N0(d0(M,w,$a(M)+f)),p=[g(u,i),g(u,c),g(v,c),g(v,i)];e(m).quad(p[0],p[1],p[2],p[3]);const h=f<=.005?f+.001:f-.0049;for(let M=0;M<4;M++){const w=p[M],S=p[(M+1)%4];e(m).quad([w[0],w[1]-h,w[2]],[S[0],S[1]-h,S[2]],S,w)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let m=0;m<19;m++)l("terracotta",8.535+.018*m,8.539+.018*m,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[m,u,v,i]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=u-i/2,f=u+i/2,g=m-v/2,p=m+v/2;if(l("ironBlack",g,p,c,f,.003),l(m<15?"coping":"ironGreen",g+.012,p-.012,c+.012,f-.012,.005),m>15){for(let h=c+.025;h<f-.018;h+=.016)l("ironBlack",g+.018,p-.018,h,h+.005,.0065);if(m<29)for(let h=g+.025;h<p-.018;h+=.022)l("ironBlack",h,h+.004,c+.018,f-.018,.0075);for(const h of[-.019,.019])l("ironBlack",m-.01,m+.01,u+h-.015,u+h+.015,.009)}else l("ironBlack",m-.013,m+.013,u-.011,u+.011,.007)}}const L2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function p4(t,o){const e=new So;e.name="W1";const s=new Map;function r(f){return s.has(f)||s.set(f,new Ue),s.get(f)}const n=(f,g,p)=>{const[h,M]=f===Sc?dl(g):P0(f,g);return[h,p,M]},a=(f,g,p,h,M,w,S)=>{if(f==="coping"){Vo(r(f),[n(g,h,S),n(g,M,S),n(p,M,S),n(p,h,S)],S-w);return}const[k,z]=P0((g+p)/2,(h+M)/2);w>0&&r(f).quad(n(g,h,w),n(p,h,w),n(p,M,w),n(g,M,w)),r(f).obox(k,z,$n.ax,$n.az,p-g,M-h,w,S)};function d(f,g,p,h=!0){const M=new h0(g.build(),p);M.name=f,M.receiveShadow=!0,M.castShadow=h,e.add(M)}const l=new Ue;for(let f=1;f<Qa.length;f++){const[g,p]=Qa[f-1],[h,M]=Qa[f],w=f===4?1.12:1.03;l.quad(n(g,-w,p),n(g,w,p),n(h,w,M),n(h,-w,M));for(const S of[-1,1]){if(S<0&&g===10.1)continue;const k=w*S,z=[n(g,k,0),n(h,k,0),n(h,k,M),n(g,k,p)];S<0&&z.reverse(),r("stucco").quad(z[0],z[1],z[2],z[3])}}const m=r("stucco");l.quad(n(10.1,-1.5,.57),n(10.1,-1.03,.57),n(11.5,-1.03,.57),n(11.5,-1.5,.57)),m.quad(n(11.5,-1.5,0),n(10.1,-1.5,0),n(10.1,-1.5,.57),n(11.5,-1.5,.57));function u(f,g,p,h){m.quad(n(f,g,0),n(f,p,0),n(f,p,h),n(f,g,h))}u(2,-1.03,1.03,.85),u(11.5,-1.12,-1.5,.57),u(11.5,1.03,1.12,.57),d("W1-paving",l,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const g=f<0?-1.08:.99,p=g+.09,h=r("painted"),M=$a(2)+.023,w=$a(6.4)+.023;h.quad(n(2,g,M),n(2,p,M),n(6.4,p,w),n(6.4,g,w));for(const[S,k,z]of[[2,6.4,p],[6.4,2,g]])h.quad(n(S,z,0),n(k,z,0),n(k,z,$a(k)+.023),n(S,z,$a(S)+.023));h.quad(n(2,g,0),n(2,p,0),n(2,p,M),n(2,g,M)),h.quad(n(6.4,p,0),n(6.4,g,0),n(6.4,g,w),n(6.4,p,w))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const v=(f,g,p,h)=>({left:P0(f,g),right:P0(f,p),base:0,top:h});Pa(r("painted"),[v(11.5,-.99,-.91,.707),v(24.95,-.99,-.91,.707),v(25.78,-.878,-.758,.8)]),Pa(r("soil"),[v(11.5,-1.9,-.94,.69),v(24.95,-1.9,-.94,.69),v(25.78,-1.9,-.82,.69),v(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function i(f,g,p,h){const{s:M,face:w,width:S,sill:k,head:z}=L2[f],x=M-S/2,b=M+S/2,P=f===0?1.26:1.91;f===0?no(r("stucco"),$n,w,P,[[g,0],[p,0],[p,h],[M+Bs,h],[M+Bs,z],[b,z],[b,k],[x,k],[x,z],[M-Bs,z],[M-Bs,h],[g,h]]):no(r("stucco"),$n,w,P,[[g,0],[p,0],[p,h],[g,h]],[[[x,k],[b,k],[b,z],[x,z]]]),a("timberDark",x,b,w+.12,w+.18,k,z),f&&a("painted",g,p,w-.05,w,0,.81)}i(0,11.52,15.42,2.49),i(1,15.42,19.72,6.26),i(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new h0(new Ro(.48,1.05,Fs.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(Fs.x,Fs.soil/2,Fs.z),c.receiveShadow=!0,e.add(c),f4(e,a,r,L2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var g;f instanceof h0&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((g=f.material.map)==null||g.dispose(),f.material.dispose()))})};for(const[f,g]of s)d("W1-"+f,g,t[f]);return e}const ha=.051;function u4(t){const o=new So;o.name="Eva-steps",o.position.set(Mn.ox,0,Mn.oz),o.rotation.y=Math.atan2(-Mn.az,Mn.ax);const e=new Ue,s=new Ue,[r,n]=A0.across;A0.risers.forEach((l,m)=>{const u=A0.risers[m+1]??A0.end,v=.5*(m+1)/A0.risers.length,i=v-ha;e.box(l,0,r,u,i,n),s.box(l,i,r,l+ha,v,n),s.quad([l+ha,i,r],[l+ha,v,r],[u,v,r],[u,i,r]),s.quad([u,i,n],[u,v,n],[l+ha,v,n],[l+ha,i,n]),s.quad([u,i,r],[u,v,r],[u,v,n],[u,i,n])});function a(l,m,u){const v=(g,p)=>e.vertex([g,p,l],[0,0,u],g,p),i=v(0,0),c=v(m,0),f=v(m,.5*m/A0.end);e.tri(i,u>0?c:f,u>0?f:c)}a(-.64,A0.end,-1),a(r,A0.risers[0],1);for(const[l,m]of[[-1.05,-.64],[n,1.05]])e.quad([A0.end,0,l],[A0.end,0,m],[A0.end,.5,m],[A0.end,.5,l]);const d=Oe({key:"eva-stone",surface:`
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
}`});for(const l of[new h0(e.build(),t.painted),new h0(s.build(),d)])l.name=l.material===d?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,o.add(l);return o}const gc=Ei.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),m4="elena-south-lawn-west-wall",Gs=(t,o)=>c0(t,[o[0]-t[0],o[1]-t[1]]),Cr=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function Ts(t){return(o,e,s,r,n,a,d)=>{const[l,m]=pt(t,(e+s)/2,(r+n)/2);o.obox(l,m,t.ax,t.az,Math.abs(s-e),Math.abs(n-r),a,d)}}function Mi(t,o,e,s){for(let r=1;r<o.length;r++){const n=o[r-1],a=o[r];Ts(Gs(n,a))(t,-.012,Cr(n,a)+.012,-e/2,e/2,0,s)}}function Gr(t,o,e,s,r=!1,n=!1,a,d){const l=e/2,m=Math.min(.02,l*.68),u=o.map(([f,g])=>new R0(f,g)),v=[],i=(f,g,p=0,h=0)=>{const M=kt(l,.06,h),w=kt(m,.001,h),S=[];a!==void 0&&(p=Math.max(p,a-s));const k=(z,x,b,P)=>S.push(t.vertex([f.x-g.y*z,x>0?x+p:0,f.y+g.x*z],[-g.y*b,P,g.x*b],z,x));k(-M,0,-1,0);for(const z of[-1,1])for(let x=0;x<=5;x++){const b=(z<0?x:5-x)*Math.PI/10;k(z*(M-w+w*Math.cos(b)),s-w+w*Math.sin(b),z*Math.cos(b),Math.sin(b))}k(M,0,1,0),v.push(S)},c=u.length;if(u.forEach((f,g)=>{const p=f.clone().sub(u[(g+c-1)%c]).normalize(),h=u[(g+1)%c].clone().sub(f).normalize();if(!r&&(g===0||g===c-1)){if(i(f,g===0?h:p,n&&g===0?y0:0),n&&g===0){const z=ve(v0,f.x,f.y)[0],x=h.x*v0.ax+h.y*v0.az;i(f.clone().addScaledVector(h,(Fo-z)/x),h,y0)}return}const M=Math.atan2(p.cross(h),p.dot(h));if(Math.abs(M)<.001){i(f,h);return}const w=l+.006,S=f.clone().addScaledVector(p,-w*Math.tan(Math.abs(M)/2)),k=S.clone().addScaledVector(new R0(-p.y,p.x),Math.sign(M)*w);for(let z=0;z<=10;z++){const x=M*z/10,b=S.clone().rotateAround(k,x),P=n&&g===1?y0*ve(v0,b.x,b.y)[0]/Fo:0;i(b,new R0(Math.cos(p.angle()+x),Math.sin(p.angle()+x)),P)}}),d){const f=new R0(...d),g=u[c-1],p=g.clone().sub(u[c-2]).normalize(),h=f.clone().sub(g).dot(p),M=f.clone().sub(g).addScaledVector(p,-h);for(let w=1;w<=12;w++){const S=w/12,k=Yn(0,1,S);i(g.clone().addScaledVector(p,h*S).addScaledVector(M,k),p,(.2-s)*k,k)}}r&&v.push(v[0]);for(let f=1;f<v.length;f++){const g=v[f-1],p=v[f];for(let h=1;h<g.length;h++)t.tri(g[h-1],g[h],p[h]),t.tri(g[h-1],p[h],p[h-1])}if(!r){const f=[v[0].slice().reverse()];d||f.push(v[v.length-1]);for(const g of f){const p=g.map(w=>t.pos.slice(w*3,w*3+3)),h=new ct().subVectors(new ct(...p[1]),new ct(...p[0])).cross(new ct().subVectors(new ct(...p[p.length-1]),new ct(...p[0]))).normalize(),M=p.map(w=>t.vertex(w,[h.x,h.y,h.z],0,w[1]));for(let w=2;w<M.length;w++)t.tri(M[0],M[w-1],M[w])}}}function g4(t){const{s:o,o:e}=Ns.lamp,s=(n,a)=>pt(vo,o+n,e+a),r=(n,a,d=16,l=[0,0])=>{const m=a.map(([v,i])=>Array.from({length:d},(c,f)=>{const g=.081+(v-2.802)*.045/.333,p=(f+.5)*2*Math.PI/d,h=d===4?Math.SQRT2:1,[M,w]=s(i*h*Math.cos(p)+l[0]*g,i*h*Math.sin(p)+l[1]*g);return[M,v,w]})),u=(v,i)=>n.horizontal(m[v].map(([c,,f])=>[c,f]),a[v][0],i);u(0,!1);for(let v=1;v<m.length;v++)for(let i=0;i<d;i++){const c=(i+1)%d;n.quad(m[v-1][i],m[v][i],m[v][c],m[v-1][c])}u(m.length-1,!0)};r(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),r(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),r(t.glass,[[2.802,.081],[3.135,.126]],4);for(const n of[-1,1])for(const a of[-1,1])r(t.ironB,[[2.797,.008],[3.14,.009]],4,[n,a]);r(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),r(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function v4(t,o,e,s,r){const n=new Ue;for(const Gt of gc)n.horizontal(Gt,.098);const a=new h0(n.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const d=new Ue;for(const Gt of Ei.borders){const se=Gt.id==="cervantes-elena-lawn-1-curb",xe=se?[gc[0][3],...Gt.points]:Gt.points;Gr(d,xe,.106,.145,!1,se)}const l=Ei.regions.find(Gt=>Gt.id==="cervantes-lawn-door-path");t.terra.horizontal(l.ring,.006);for(const Gt of ka.planters){if(Gt.id!=="elena-south-east-bed-house"){Gr(d,Gt.ring,Gt.wall,Gt.height,!0);continue}const se=Gs(xa.pts[0],xa.pts[1]),xe=-(xa.hw+.06),ee=pt(se,9.9,xe),Ht=[pt(se,Gt.s[1],xe),Gt.ring[2],Gt.ring[3],Gt.ring[0],pt(se,9.2,Gt.o[0])];Gr(d,Ht,Gt.wall,Gt.height,!1,!1,void 0,ee)}const m=c0(U0.origin,U0.along),u=U0.steps[0],[v,i]=ve(v0,...pt(m,u.width/2+.07,u.back)),c=.235,f=(U0.bed.height-c)*Fo/y0;Gr(d,[[5.02,.85],[f,.85],[v,.85],[v,i]].map(([Gt,se])=>pt(v0,Gt,se)),.14,c,!1,!0,U0.bed.height);const p=new h0(d.build(),o.lawnLime);p.name="elena-lawn-lime",p.receiveShadow=p.castShadow=!0,e.add(p);const h=(Gt,se,xe,ee,Ht)=>{const Ae=Ts(Gt),$t=se-xe/2,oe=se+xe/2,qe=Math.sign(Ht);for(let Fe=0;Fe<10;Fe++){const Le=$t+xe*Fe/10;Ae(t.timberDark,Le,Le+xe/10-.004,Ht,Ht+qe*.033,.07,ee)}for(const Fe of[$t-.09,oe])Ae(t.painted,Fe,Fe+.09,Ht,Ht+qe*.085,0,ee+.12);Ae(t.painted,$t-.1,oe+.1,Ht,Ht+qe*.12,ee,ee+.12),Ae(t.terra,$t-.04,oe+.04,Ht,Ht+qe*.2,0,.1),Ae(t.ironB,oe-.17,oe-.08,Ht+qe*.03,Ht+qe*.094,1,1.046)};for(const Gt of Or.walls.filter(se=>se.id.startsWith("elena-south-")))for(let se=1;se<Gt.points.length;se++){const xe=Gt.points[se-1],ee=Gt.points[se],Ht=Gs(xe,ee),Ae=Cr(xe,ee),$t=Gt.thickness/2,oe=Ts(Ht),qe=Gt.id==="elena-south-mouth-patio-wall"&&se===1,Fe=qe?.765:0,Le=qe?.142:0;if(qe&&oe(t.painted,0,Ae,-$t,$t,0,Le),oe(t.painted,Fe,Ae,-$t,$t,Le,Gt.height),oe(t.painted,Fe-.025,Ae+.025,-$t-.03,$t+.03,Gt.height,Gt.height+.065),qe){const Qt=$t+.03;t.painted.horizontal([pt(Ht,Fe-.025,-Qt),pt(Ht,Ae+.025,-Qt),pt(Ht,Ae+.025,Qt),pt(Ht,Fe-.025,Qt)],Gt.height,!1)}for(const Qt of Gt.doors){const[Ut]=ve(Ht,Qt.at[0],Qt.at[1]);Ut>0&&Ut<Ae&&h(Ht,Ut,Qt.width,Qt.height,-$t)}for(const Qt of Ns.climbers.filter(Ut=>Ut.wall===Gt.id&&Ut.segment===se-1)){const Ut=Qt.side==="west"?1:-1;r.push({p:pt(Ht,Qt.from,Ut*$t),q:pt(Ht,Qt.to,Ut*$t),n:[Ut*Ht.cx,Ut*Ht.cz],top:Qt.height+.24,base:Qt.height*.46})}if(Gt.id===m4&&se===1){const Qt=Ns.sign;[...Qt.plaques].reverse().forEach((Ut,it)=>{const[Mt,wt]=pt(Ht,Qt.from+Qt.plaqueWidth/2+it*(Qt.plaqueWidth+Qt.gap),-$t);s.push({x:Mt,z:wt,y:Qt.y,nx:-Ht.cx,nz:-Ht.cz,text:Ut,w:Qt.plaqueWidth,h:Qt.plaqueHeight,darkTiles:!0})})}}for(const Gt of Ns.facade){const se=Ts(Gs(Gt.face[0],Gt.face[1]));for(const xe of Gt.boxes)se(t.painted,xe.along[0],xe.along[1],-xe.out[1],-xe.out[0],xe.y[0],xe.y[1])}const M=ka.planters.find(Gt=>Gt.id==="elena-south-east-bed-mouth");t.coir.horizontal(M.ring,.108),g4(t);const{wall:w,pergola:S,steps:k}=es,[z,x]=w.points,b=Gs(z,x);Mi(t.painted,w.points,w.thickness,w.height),Mi(t.painted,w.points,w.thickness+.05,.14),h(b,w.door.along,w.door.width,w.door.height,w.thickness/2);const[P,A]=S.points,E=Gs(P,A),j=Cr(P,A),I=Ts(E),_=S.depth/2,G=S.width/2;for(const Gt of[0,j])I(t.ironG,Gt-G/2,Gt+G/2,-.05,.05,0,S.height),I(t.ironG,Gt-G,Gt+G,-.08,.08,0,.18),I(t.painted,Gt-G,Gt+G,-_,_,S.height-.1,S.height+.04);const T=new fs;T.moveTo(-.1,0),T.quadraticCurveTo(j/2,.36,j+.1,0),T.lineTo(j+.1,.13),T.quadraticCurveTo(j/2,.49,-.1,.13),T.closePath();const R=new Ds(T,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(E.az,E.ax));for(const Gt of[-_,0,_-.094]){const se=new h0(R,o.painted),[xe,ee]=pt(E,0,Gt);se.position.set(xe,S.height,ee),se.castShadow=se.receiveShadow=!0,e.add(se)}for(let Gt=0;Gt<=12;Gt++){const se=Gt/12,xe=S.height+.105+.18*(1-(2*se-1)**2);I(t.timberDark,se*j-.022,se*j+.022,-_-.06,_+.06,xe,xe+.05)}const D=Ba.planter,W=Yi;Mi(t.painted,[...W,W[0]],D.wall,D.height),t.coir.horizontal(W,D.height-.025);const C=Ts(sr);C(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((Gt,se)=>{const xe=k.risers[se+1]??k.end,ee=ds*(se+1)/k.count;C(t.painted,Gt,xe,-.41,.41,0,ee),C(t.terra,Gt+.065,xe,-.39,.39,ee,ee+.004)});const F=Ts(Mn),V=rs.gatewayAlong,$=rs.opening/2,N=.51+rs.height;for(const Gt of[-1,1]){F(t.painted,V-.15,V+.15,Gt*$,Gt*($+rs.pierWidth),0,N);for(let se=0;se<=9;se++){const xe=V-.95+se*.09;F(t.ironG,xe-.01,xe+.01,Gt*.816,Gt*.842,.54,N-.08)}for(const se of[.54,.73,1.52,N-.3,N-.1])F(t.ironG,V-.97,V-.12,Gt*.807,Gt*.85,se,se+.03)}F(t.painted,V-.15,V+.15,-$-rs.pierWidth,$+rs.pierWidth,N,N+rs.headHeight),F(t.painted,V-.2,V+.2,-$-.33,$+.33,N+rs.headHeight,N+rs.headHeight+.07);const K=Ba.gateway,[tt,ft]=K.points,bt=Gs(tt,ft),Wt=Ts(bt),Tt=Gs(Ba.lane.from,Ba.lane.to),Ct=-ve(Tt,...tt)[1]/(bt.ax*Tt.cx+bt.az*Tt.cz),[jt,Ot]=K.opening.map(Gt=>Ct+Gt),pe=K.pier;Wt(t.painted,0,jt,-.125,.125,0,K.height),Wt(t.painted,Ot,Cr(tt,ft),-.125,.125,0,K.height);for(const Gt of[jt-pe.width,Ot])Wt(t.painted,Gt,Gt+pe.width,-.37/2,pe.depth/2,0,pe.height);Wt(t.painted,jt,Ot,-.125,.125,K.height,pe.height),Wt(t.painted,jt-.46,Ot+.46,-.23,.23,pe.height,pe.height+.1);for(let Gt=0;Gt<14;Gt++)Wt(t.ironB,Ot-.042,Ot,.11+Gt*.106,.126+Gt*.106,.05,1.95);for(const Gt of[.05,.88,1.92])Wt(t.ironB,Ot-.046,Ot,.11,1.51,Gt,Gt+.04)}const Yi=[...Ba.planter.ring,...es.cap.ring.slice(1,-1).reverse()];function w4(t){const o=l0+.3,e=l0+K1+.12,s=Sa/2+.04;for(const{side:m,bays:u}of i1){const v=(i,c,f,g,p,h,M)=>{const[w,S]=pt(Me,(c+f)/2,m*(g+p)/2);i.obox(w,S,Me.ax,Me.az,f-c,p-g,h,M),h>0&&i.horizontal(T0(Me,c,f,m*g,m*p),h,!1)};for(const i of u)v(t.stucco,i-s-.005,i+s+.005,o-.005,e+.005,xs-.005,5.8),v(t.stucco,i-s-.005,i+s+.005,e-.06,e+.005,0,xs);v(t.stucco,.003,1.02,o-.005,l0+1.005,xs-.005,5.76),v(t.painted,-.32,.035,l0-.115,o+.018,0,.74),v(t.painted,-.33,.048,l0-.126,o+.028,.74,.776)}const[r,n]=hn.find(m=>m.id==="elena-north").pts,a=c0(r,[n[0]-r[0],n[1]-r[1]]),[d,l]=pt(a,23.7+.06,(.87+1.12)/2);t.painted.obox(d,l,a.ax,a.az,.12,1.12-.87,0,.2)}function R2(t,o,e,s){const r=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),n=[(e.to[0]-e.from[0])/r,(e.to[1]-e.from[1])/r],a=n[0]*o.d[0]+n[1]*o.d[1]>0,d=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],l=h=>d+(a?h:-h),m=(h,M,w)=>[o.p[0]+o.d[0]*h+o.n[0]*M,w,o.p[1]+o.d[1]*h+o.n[1]*M],u=(h,M,w,S,k,z,x)=>{const[b,,P]=m((M+w)/2,(S+k)/2,0);h.obox(b,P,o.d[0],o.d[1],Math.abs(w-M),Math.abs(k-S),z,x)},v=(h,M,w,S,k,z)=>h.horizontal([[M,S],[w,S],[w,k],[M,k]].map(([x,b])=>{const[P,,A]=m(x,b,0);return[P,A]}),z,!1),i=(h,M,w,S=[])=>{const k=h.vertexCount,z=[M,...S].flat(),x=[o.n[0],0,o.n[1]];for(const[P,A]of z)h.vertex(m(P,w,A),x,P,A);const b=P=>P.map(([A,E])=>new R0(A,E));for(const[P,A,E]of Js.triangulateShape(b(M),S.map(b))){const[j,I,_]=[z[P],z[A],z[E]];(I[0]-j[0])*(_[1]-j[1])-(I[1]-j[1])*(_[0]-j[0])>0?h.tri(k+P,k+E,k+A):h.tri(k+P,k+A,k+E)}},c=h=>Math.min(.24,h*.16),f=(h,M=0)=>{const w=l(h.u),S=h.width/2+M,k=c(h.width),z=[[w-S,h.y],[w+S,h.y]];for(let x=0;x<=14;x++){const b=1-x/7;z.push([w+b*S,h.top+M-k*b*b])}return z},g=h=>l(h)>=0&&l(h)<o.len,p=e.openings.filter(h=>l(h.u)-h.width/2>0&&l(h.u)+h.width/2<o.len);i(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,p.map(h=>f(h)));for(const h of p){const M=f(h),w=l(h.u),S=h.width/2,k=c(h.width);M.forEach(([b,P],A)=>{const[E,j]=M[(A+1)%M.length],I=[m(b,0,P),m(E,0,j),m(E,-.17,j),m(b,-.17,P)];t.painted.quad(I[0],I[1],I[2],I[3]),t.painted.quad(I[3],I[2],I[1],I[0])}),i(h.kind==="window"?t.glass:t.timberDark,M,-.17+.01);const z=b=>h.top-k*((b-w)/S)**2,x=-.17+.02;if(h.kind==="window"){u(t.timberDark,w-.03,w+.03,x,x+.03,h.y,h.top-.01);for(const b of[.28,.54,.8])u(t.timberDark,w-S,w+S,x,x+.025,h.y+(h.top-h.y)*b,h.y+(h.top-h.y)*b+.03);for(const b of[-1,1])u(t.timberDark,w+b*(S+.02)-.02,w+b*(S+.02)+.02,0,.42,h.y+.02,h.top-k),u(t.timberDark,w+b*(S-.03)-.03,w+b*(S-.03)+.03,x,x+.04,h.y,h.top-k);u(t.timberDark,w-S-.05,w+S+.05,0,.09,h.y-.06,h.y)}else{const b=h.width>1.4?4:2,P=h.width/b;for(let A=0;A<b;A++){const E=w-S+A*P+.012,j=E+P-.024,I=Math.min(z(E),z(j))-.03;for(const[_,G]of[[E,E+.055],[j-.055,j]])u(t.timber,_,G,x,x+.04,h.y+.02,I);for(const _ of[h.y+.02,h.y+(I-h.y)*.46,I-.08])u(t.timber,E,j,x,x+.038,_,_+.08);if(h.kind==="door")for(const[_,G]of[[.12,.44],[.55,.94]])u(t.timber,E+.1,j-.1,x,x+.03,h.y+(I-h.y)*_,h.y+(I-h.y)*G);else for(let _=h.y+.13;_<I-.09;_+=.058)u(t.timber,E+.05,j-.05,x+.004,x+.03,_,_+.036)}h.y<.3&&u(t.timberDark,w+.03,w+.06,x+.04,x+.08,1.02,1.12),h.y<.3?u(t.terra,w-S,w+S,-.17,.02,0,h.y+.005):u(t.painted,w-S-.08,w+S+.08,0,.09,h.y-.07,h.y)}if(h.hood){const P=S+.3,A=Array.from({length:17},(E,j)=>{const I=2*j/16-1;return[w+I*P,h.top+.36-k*1.1*I*I]});for(let E=0;E<16;E++)for(const[j,I,_]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[G,T]=A[E],[R,D]=A[E+1],W=C=>{t.painted.quad(C[0],C[1],C[2],C[3]),t.painted.quad(C[3],C[2],C[1],C[0])};W([m(G,j,T+I),m(R,j,D+I),m(R,j,D+_),m(G,j,T+_)]),W([m(G,0,T+_),m(R,0,D+_),m(R,j,D+_),m(G,j,T+_)]),W([m(G,0,T+I),m(R,0,D+I),m(R,j,D+I),m(G,j,T+I)])}}if(h.rail){const b=h.y,P=S+.12;u(t.painted,w-P,w+P,0,.24,b-.09,b),u(t.ironB,w-P,w+P,.2,.23,b+.93,b+.96);for(let A=w-P;A<=w+P+.01;A+=.115)u(t.ironB,A-.007,A+.007,.208,.222,b,b+.93);for(const A of[-1,1])u(t.ironB,w+A*P-.01,w+A*P+.01,0,.23,b+.93,b+.96)}}if(e.bay&&g((e.bay.from+e.bay.to)/2)){const{from:h,to:M,top:w}=e.bay,[S,k]=[l(h),l(M)].sort((P,A)=>P-A),z=e.openings.find(P=>P.y<.3&&P.u>h&&P.u<M),x=[[S,0],[S,w],[k,w],[k,0]],b=f(z,.02).slice(2);i(t.stucco,[...x,[l(z.u)+z.width/2+.02,0],...b,[l(z.u)-z.width/2-.02,0]],.09);for(const P of[S,k])for(const A of[!1,!0]){const E=[m(P,0,0),m(P,.09,0),m(P,.09,w),m(P,0,w)];A&&E.reverse(),t.stucco.quad(E[0],E[1],E[2],E[3])}for(const[P,A,E]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])u(t.painted,S-P+.09,k+P-.09,0,P,w+A,w+E)}for(const[h,M,w,S,k]of e.strips??[])u(t.stucco,l(h),l(M),0,k,w,S||o.H);if(e.porch&&g((e.porch.from+e.porch.to)/2)){const{from:h,to:M,beam:w,top:S,depth:k}=e.porch,[z,x]=[l(h),l(M)].sort((b,P)=>b-P);for(const b of[z+.24,x-.24]){const P=k-.24;u(t.painted,b-.24,b+.24,P-.24,P+.24,0,.42),u(t.painted,b-.2,b+.2,P-.2,P+.2,.42,.5);const A=16,E=(_,G)=>Array.from({length:A+1},(T,R)=>{const D=R/A*Math.PI*2;return m(b+Math.cos(D)*_,P+Math.sin(D)*_,G)}),j=E(.17,.5),I=E(.15,w);for(let _=0;_<A;_++)t.painted.quad(j[_+1],j[_],I[_],I[_+1]);for(let _=0;_<A;_++)t.painted.quad(j[_],j[_+1],I[_+1],I[_]);u(t.painted,b-.22,b+.22,P-.22,P+.22,w-.12,w),v(t.painted,b-.22,b+.22,P-.22,P+.22,w-.12)}u(t.painted,z,x,0,k,w,S),v(t.painted,z,x,0,k,w);for(const[b,P,A]of[[w+.1,w+.17,.05],[w+.42,w+.5,.07],[S-.2,S-.1,.07],[S-.1,S,.14]])u(t.painted,z-A,x+A,0,k+A,b,P),v(t.painted,z-A,x+A,0,k+A,b)}if(e.balcony&&g((e.balcony.from+e.balcony.to)/2)){const{from:h,to:M,floor:w,depth:S}=e.balcony,[k,z]=[l(h),l(M)].sort((T,R)=>T-R);u(t.timberDark,k,z,0,S,w-.1,w),u(t.painted,k-.04,z+.04,0,S+.05,w-.2,w-.1),v(t.painted,k-.04,z+.04,0,S+.05,w-.2);const x=o.H-.42;for(const T of[k+.07,z-.07]){u(t.timberDark,T-.055,T+.055,S-.13,S-.02,w,x),Kt(t.timberDark,new ct(...m(T,.01,w-.95)),new ct(...m(T,S*.62,w-.15)),.05),u(t.timberDark,T-.03,T+.03,0,S-.1,w+.88,w+.94);for(let R=.1;R<S-.15;R+=.125)u(t.timberDark,T-.016,T+.016,R,R+.032,w,w+.88)}u(t.timberDark,k,z,S-.11,S-.04,w+.88,w+.94);for(let T=k+.17;T<z-.12;T+=.125)u(t.timberDark,T-.016,T+.016,S-.09,S-.058,w,w+.88);u(t.timberDark,k,z,S-.14,S,x,x+.14);const b=S+.3,P=x+.16,A=o.H+.02,E=Math.hypot(b,A-P),j=z-k+.3,I=[m(k-.15,b,P),m(z+.15,b,P)],_=[m(z+.15,0,A),m(k-.15,0,A)];t.roof.quadUV(I[1],I[0],_[1],_[0],[j,0],[0,0],[0,E],[j,E]),t.roof.quadUV(I[0],I[1],_[0],_[1],[0,0],[j,0],[j,E],[0,E]);const G=T=>[T[0],T[1]-.05,T[2]];t.soffit.quad(G(I[0]),G(I[1]),G(_[0]),G(_[1])),t.soffit.quad(G(_[1]),G(_[0]),G(I[1]),G(I[0])),u(t.eaveClay,k-.15,z+.15,b-.05,b+.03,P-.07,P+.05)}for(const[h,M]of e.lamps){if(!g(h))continue;const w=l(h);u(t.painted,w-.07,w+.07,0,.03,M-.02,M+.34),u(t.lantern,w-.055,w+.055,.04,.15,M+.03,M+.27);for(const z of[-1,1])for(const x of[.035,.145])u(t.painted,w+z*.06-.01,w+z*.06+.01,x,x+.018,M,M+.3);u(t.painted,w-.085,w+.085,.02,.18,M+.29,M+.33),u(t.painted,w-.075,w+.075,.025,.17,M-.02,M+.02);const[S,,k]=m(w,.1,0);s.push({x:S,y:M+.15,z:k,hanging:!1})}}function x4(t,o,e,s){const r=Math.min(1,o),n=new H0,a=new ct,d=new Hr,l=new Tn,m=new ct,u=new ue;function v(D,W,C,F,V,$){const N=$();for(let K=0;K<5;K++){const tt=K%2?-1:1,ft=C+(K<2?.38:K<4?.02:-.46),bt=W+tt*(K<2?1.25:K<4?.59:.13);d.set(ft,bt,tt*y($,.12,.56),"YXZ");const Wt=F*y($,.82,1.12)*(K===4?.78:1);n.compose(D,l.setFromEuler(d),a.set(1.16*Wt,Wt,Wt)),u.setRGB(.044+N*.048,.116+N*.056,.027+N*.01),t.add(n,u.multiplyScalar(V*(.74+.13*K)*y($,.84,1.14)))}}const i=Yt(2459);for(const D of e.slice(-6,-4)){const W=D.getAttribute("position");for(let C=0;C<240*r;C++){m.fromBufferAttribute(W,Math.floor(i()*W.count));const[F,V]=ve(Me,m.x,m.z),$=m.y-Ye;if(F>8.43||$<.62||Math.abs(V)<.57||Math.abs(V)>1.48)continue;const N=Ve.smoothstep($,.73,1.26),K=Math.atan2(m.x-Me.ox-Me.ax*8.25-Me.cx*Math.sign(V),m.z-Me.oz-Me.az*8.25-Me.cz*Math.sign(V));v(m,K,1.45-.77*N,y(i,.058,.093),.46+.84*N,i)}}const{from:c,to:f}=ho.lane,g=c0(c,[f[0]-c[0],f[1]-c[1]]),p=Yt(2974),h=Math.atan2(-g.cx,-g.cz);for(let D=0;D<13;D++){const W=18.65+.1*D,C=Math.max(1.04,1.32-.341*(W-18.55)),[F,V]=pt(g,W,C);for(let $=0;$<9*r;$++){const N=.29+.345*(($*.618+p()*.23)%1),K=y(p,.105,.177)*(N>.56?.67:1),[tt,ft]=pt(g,W+y(p,-.065,.065),C-K);s(F,Math.min(.32,N-.024),V,tt,N,ft,.004,.0015);const bt=h+y(p,-.54,.54);v(m.set(tt,N,ft),bt,1.88-1.78*N,y(p,.061,.087),.22+1.52*N,p),v(m.lerp(new ct(F,Math.min(.32,N-.024),V),.25),bt+.68,1.34,.074,.23+.88*N,p)}}const M=Yt(297419),[w,S]=pt(g,19.85,1.04),k=Math.atan2(g.ax,g.az),z=new ct(w,.265,S);for(let D=0;D<Math.ceil(32*Math.sqrt(r));D++){const W=(D*.618+M()*.14)%1,C=.255+.338*W,F=y(M,.89,1.005),V=y(M,19.936,19.98)-.045*W*W,[$,N]=pt(g,V,F);s(w,z.y,S,$,C,N,.005,.0017),v(m.set($,C,N),k,1.46-.81*W,y(M,.071,.087),.67+.67*W,M),v(m.lerp(z,.32),h,1.26,.079,.53+.41*W,M)}const x=ho.walls.find(D=>D.id==="elena-north-patio-east"),b=x.doors[0],P=c0([De.ox,De.oz],[g.ax,g.az]),A=ve(P,b.at[0],b.at[1])[0],E=(D,W,C)=>{const[F,V]=pt(P,A+D,-W);return new ct(F,x.height+C,V)},j=(D,W,C)=>s(D.x,D.y,D.z,W.x,W.y,W.z,C,.65*C),I=Yt(297418),_=Yt(297436),G=[E(-.68,1.18,.43),E(-.21,1.13,.5),E(.27,1.17,.433),E(.65,1.15,.435),E(1.14,1.13,.245),E(1.58,1.14,.35),E(1.97,1.15,.23),E(2.41,1.13,.37)];j(E(1.27,1.17,-.19),G[4],.034);for(let D=1;D<G.length;D++){j(G[D-1],G[D],.022);for(let W=0;W<7;W++){const C=G[D-1].clone().lerp(G[D],(W+I())/7),F=D<=4,V=C.clone().addScaledVector(new ct(g.ax,0,g.az),y(I,-.12,.12));V.y+=y(I,.035,.18);const $=V.clone().addScaledVector(new ct(g.cx,0,g.cz),y(I,.08,.245));$.y=Math.max(x.height+(F?.435:.19),V.y+y(I,-.27,.18)),j(C,V,.009),j(V,$,.006);for(let N=0;N<Math.ceil(7*Math.sqrt(r));N++){m.copy(V).lerp($,_());const K=Ve.smoothstep(m.y-x.height,.24,.69);v(m,h+Math.PI+y(_,-1.54,1.54),y(_,.78,1.99),y(_,.085,.118),.72+.9*K,_)}}}const T=Yt(297419),R=[E(-1.7,1.04,.391),E(-1.13,1.01,.46),E(-.73,1.04,.405),E(-.22,1.06,.42),E(.29,1.015,.401),E(.796,1.02,.39),E(.87,.98,.16),E(1.18,.96,.111),E(1.51,1.035,.189),E(1.94,.955,.12),E(2.22,.96,.192),E(2.53,1.028,.117)];j(G[4],R[7],.029);for(let D=1;D<R.length;D++){const W=R[D-1],C=R[D];j(W,C,.015);for(let F=0;F<7;F++){const V=W.clone().lerp(C,(F+.5)/7),[$]=ve(P,V.x,V.z),N=$<A+.795,K=N?.38:.123,tt=E($-A+y(T,-.039,.039),y(T,.912,1.22),K+y(T,0,N?.125:.207));j(V,tt,.007);for(let ft=0;ft<Math.ceil(5*Math.sqrt(r));ft++){m.copy(V).lerp(tt,(ft+1)/5);const bt=Math.min(.093,(m.y-x.height-(N?.3:.055))*.8);v(m,h+Math.PI+y(T,-1.25,1.25),y(T,.61,2.21),bt,y(T,.75,1.4),T)}}}}function b4(t){const o=t.place,{trunk:e}=t,s=Math.sqrt(t.density),[r,n,a]=t.deckRow,d=[[r,a-.29],[r,a+.29],[n,a+.29],[n,a-.29]];l(k4(d,2),.09,.82,Yt(31671),0,!0);function l(m,u,v,i,c,f=!1){const g=z4(m,.17),p=g.length,h=9,M=.13,w=N=>{if(N>h-4){const tt=(N-h+4)*Math.PI/6;return[v-M+Math.sin(tt)*M,(1-Math.cos(tt))*M]}const K=N/(h-3);return[u+(v-M-u)*K,.13*(1-Ve.smoothstep(K,0,.45))]},S=(N,K)=>{const[tt,ft]=w(N),[bt,Wt]=g[K%p],[Tt,Ct]=Fr(g,K%p),jt=.024*Math.sin(bt*4.1+tt*3.4)+.02*Math.sin(Wt*6.3-tt*5)+.012*Math.sin((bt+Wt)*13+tt*9);return new ct(bt-Tt*(ft+jt),tt+(N?jt*.8:0),Wt-Ct*(ft+jt))},k=[],z=(N,K,tt)=>k.push(...N.toArray(),...K.toArray(),...tt.toArray()),x=Nr(g)>0;for(let N=0;N<h-1;N++)for(let K=0;K<p;K++){const[tt,ft,bt,Wt]=[S(N,K),S(N,K+1),S(N+1,K+1),S(N+1,K)];x?(z(tt,bt,ft),z(tt,Wt,bt)):(z(tt,ft,bt),z(tt,bt,Wt))}const b=g.map((N,K)=>S(h-1,K));for(const[N,K,tt]of Js.triangulateShape(b.map(ft=>new R0(ft.x,ft.z)),[]))(b[K].z-b[N].z)*(b[tt].x-b[N].x)-(b[K].x-b[N].x)*(b[tt].z-b[N].z)>0?z(b[N],b[K],b[tt]):z(b[N],b[tt],b[K]);const P=new mo;P.setAttribute("position",new _0(k,3)),P.computeVertexNormals();const A=P.clone(),E=A.getAttribute("position"),j=A.getAttribute("normal");for(let N=0;N<E.count;N++)E.setXYZ(N,E.getX(N)-j.getX(N)*.03,E.getY(N)-j.getY(N)*.03,E.getZ(N)-j.getZ(N)*.03);t.cores.push(A);const I=new Pn,_=new ct,G=new ct,T=new ct,R=new ct,D=new ct,W=new ct,C=new H0,F=new ue;for(let N=0;N<k.length;N+=9){I.a.fromArray(k,N),I.b.fromArray(k,N+3),I.c.fromArray(k,N+6),I.getNormal(_);const K=Math.floor(I.getArea()*(f?180:720)*s+i());for(let tt=0;tt<K;tt++){G.lerpVectors(I.a,I.b,i()).lerp(I.c,1-Math.sqrt(i())),T.set(0,1,0),Math.abs(_.y)>.9&&T.set(1,0,0),T.cross(_).normalize().applyAxisAngle(_,i()*Math.PI);const ft=Ve.smoothstep(G.y,u+.15,v),bt=i()<.1+.3*ft*(.4+_.y);F.setRGB(y(i,.045,.085),y(i,.13,.215),y(i,.03,.055)).multiplyScalar((.42+.42*ft+.12*c)*(.75+.5*y4(G))),bt&&F.multiply(new ue(1.75,1.4,.95));for(const Wt of[-1,1]){R.copy(T).multiplyScalar(Wt).addScaledVector(_,y(i,.18,.75)),R.y+=y(i,-.45,.2)*(1-Math.abs(_.y)),R.normalize(),D.crossVectors(R,_).normalize().applyAxisAngle(R,y(i,-.6,.6)),C.makeBasis(D,R,W.crossVectors(D,R));const Tt=y(i,.045,.074)+y(i,.008,.032)*c;C.scale(W.set(Tt*1.15,Tt,Tt)).setPosition(G),t.hedge.add(C,F.clone().multiplyScalar(y(i,.8,1.2)))}}}for(let N=0;N<Math.abs(Nr(g))*26*s;N++){const K=Math.floor(i()*p),tt=S(h-1,K),[ft,bt]=Fr(g,K),Wt=y(i,-.05,.5),Tt=y(i,.03,.11);for(let Ct=0;Ct<5;Ct++)o(t.hedge,tt.x-ft*Wt,tt.y+Tt*Ct/5,tt.z-bt*Wt,y(i,-.9,.9),Ct*2.4+N,y(i,-.7,.7),y(i,.035,.06),new ue(.1,.2,.05).multiplyScalar(y(i,.6,1.1)))}const V=M4(g,-.22);for(let N=0;N<p;N+=2){const[K,tt]=V[N],[ft,bt]=g[(N+1)%p];e(K+y(i,-.04,.04),u-.12,tt+y(i,-.04,.04),(K+ft)/2,u+y(i,.1,.24),(tt+bt)/2,y(i,.008,.017),.005)}if(f)return;const $=Math.round(Nr(g)*(x?1:-1)*1.6);for(let N=0;N<$;N++){const K=Math.floor(i()*p),tt=i()<.6,ft=S(tt?h-1:h-4,K),[bt,Wt]=Fr(g,K),Tt=tt?y(i,0,.35):-.03;for(let Ct=0;Ct<2;Ct++)o(t.flower,ft.x-bt*Tt,ft.y+(tt?.035:0),ft.z-Wt*Tt,y(i,-.5,.5)+(tt?-1.2:0),Math.atan2(bt,Wt),i()*6,y(i,.045,.062),new ue(.68,.018,.022))}}}const y4=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),Nr=t=>t.reduce((o,[e,s],r)=>{const[n,a]=t[(r+1)%t.length];return o+e*a-n*s},0)/2;function Fr(t,o){const[e,s]=t[(o+t.length-1)%t.length],[r,n]=t[(o+1)%t.length],a=Math.hypot(r-e,n-s)||1,d=Nr(t)>0?1:-1;return[(n-s)/a*d,-(r-e)/a*d]}const M4=(t,o)=>t.map(([e,s],r)=>{const[n,a]=Fr(t,r);return[e+n*o,s+a*o]});function k4(t,o){for(let e=0;e<o;e++)t=t.flatMap(([s,r],n)=>{const[a,d]=t[(n+1)%t.length],l=Math.min(.25,.14/Math.hypot(a-s,d-r));return[[s+(a-s)*l,r+(d-r)*l],[a+(s-a)*l,d+(r-d)*l]]});return t}function z4(t,o){const e=t.map(([l,m],u)=>{const[v,i]=t[(u+1)%t.length];return Math.hypot(v-l,i-m)}),s=e.reduce((l,m)=>l+m,0),r=Math.round(s/o),n=[];let a=0,d=0;for(let l=0;l<r;l++){const m=l*s/r;for(;d+e[a]<m;)d+=e[a++];const u=(m-d)/e[a],[v,i]=t[a],[c,f]=t[(a+1)%t.length];n.push([v+(c-v)*u,i+(f-i)*u])}return n}const S4=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.15,14.3]]].map(t=>t.map(([o,e])=>pt(De,o,e))),hd=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function P4(t,o,e=!1){const r=Math.max(96,Math.round(512/o*.22)),n=document.createElement("canvas");n.width=512,n.height=r;const a=n.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,r);const d=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let m=1;m<d;m++)a.beginPath(),a.moveTo(m/d*512,0),a.lineTo(m/d*512,r),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=r*.06,a.strokeRect(r*.07,r*.07,512-r*.14,r-r*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(r*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,r*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,r);let m=0;for(const u of t.split(" ")){const v=u.length*34;a.fillStyle="#14181e",a.fillRect(m,15,v,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(u,m+v/2,50,v-6),m+=v+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const m=512/t.length;a.clearRect(0,0,512,r),a.font="bold "+Math.round(r*.81)+"px Georgia, serif",[...t].forEach((u,v)=>{u!==" "&&(a.fillStyle="#181923",a.fillRect(v*m+1,0,m-2,r),a.fillStyle="#fffced",a.fillText(u,(v+.5)*m,r*.54,m-5))})}const l=new tr(n);return l.colorSpace=hl,l.anisotropy=4,l}function ms(t,o=18){return new Mc(t.map(([e,s])=>new R0(e,s)),o)}const vc=[-.57,-.834];function A4(t,o,e){const s=(i,c,f,g,...p)=>{const h=new So;h.name=i,h.position.set(c,bl(c,f),f);for(const M of p)M.castShadow=M.receiveShadow=!0,h.add(M);o.add(h),e.push({x:c,z:f,r:g})},r=co.bollards.find(i=>i.id==="np-bollard-east"),n=ms([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),a=ms([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);s(r.id,r.at[0]+.191,r.at[1],.12,new h0(n,t.ironGreen),new h0(a,t.ceramicWhite));const l=hd.find(i=>i.id==="o13"),m=new Ue;for(let i=0;i<27;i++){const c=i*2*Math.PI/27,f=Math.sin(c),g=-Math.cos(c);m.seed=i/27,m.obox(.22*f,.22*g,-g,f,.039,.028,i%9===0?-.015:.16,.747)}const u=ms([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),v=ms([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);s("o13-bin",l.x+vc[0],l.z+vc[1],.24,new h0(m.build(),t.timberBench),new h0(u,t.ironBlack),new h0(v,t.steel))}function I4(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Ue,e=64,s=o.vertex([0,-.008,0],[0,-1,0],0,0),r=o.vertex([0,.009,0],[0,1,0],0,0);let n=[];for(const[l,m,u]of t){const v=u*Math.PI/180,i=Array.from({length:e},(c,f)=>{const g=2*Math.PI*f/e,p=Math.cos(g),h=Math.sin(g),M=p*l/1e3,w=h*l/1e3;return o.vertex([M,m/1e3,w],[p*Math.sin(v),Math.cos(v),h*Math.sin(v)],M,w)});for(let c=0;c<e;c++){const f=(c+1)%e;n.length?(o.tri(n[c],i[c],i[f]),o.tri(n[c],i[f],n[f])):o.tri(s,i[c],i[f])}n=i}for(let l=0;l<e;l++)o.tri(r,n[(l+1)%e],n[l]);const a=Oe({key:"elena-lawn-cover",surface:`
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
}`}),d=new h0(o.build(),a);return d.name="elena-lawn-cover",d.position.set(-154.68,.098,61.42),d.receiveShadow=!0,d}function _4(t,o){const e=(u,v,i=t.painted)=>{const c=co.furniture.find(g=>g.id===u),f=new h0(v.build(),i);f.name=u+(i===t.painted?"":"-canopy"),f.rotation.y=(c.turn??0)*Math.PI/180,f.position.set(c.at[0],Ks,c.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function s(u,v,i,c,f=!1){const g=i+c*.21;for(const p of[v-.21,v+.21]){for(const h of[g,i-c*.21])u.box(p-.015,0,h-.015,p+.015,h===g?.85:f?.62:.42,h+.015);f&&u.box(p-.02,.62,i-.23,p+.02,.66,i+.23)}u.box(v-.23,.42,i-.23,v+.23,.46,i+.23);for(let p=0;p<4;p++){const h=.515+.097*p;u.box(v-.225,h,g-.016,v+.225,h+.072,g+.016)}}const r=new Ue,n=new Ue;r.box(-.9,.725,-.45,.9,.755,.45);for(const u of[-1,1]){for(const v of[-.84,.84])r.box(v-.02,0,u*.39-.02,v+.02,.725,u*.39+.02);for(const v of[-.55,0,.55])s(r,v,u*.75,u)}s(n,0,0,1,!0),e("np-patio-dining-a",r),e("np-patio-armchair",n);const a=new Ue,d=new Ue;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const l=.79;for(let u=0;u<4;u++){const v=u*Math.PI/2,i=Math.cos(v),c=Math.sin(v),f=(g,p,h)=>[g*i-h*c,p,g*c+h*i];d.quad(f(-l,2.33,l),f(l,2.33,l),f(.03,2.77,.03),f(-.03,2.77,.03)),d.quad(f(-l,2.24,l),f(l,2.24,l),f(l,2.33,l),f(-l,2.33,l))}e("np-patio-parasol",a);const m=Oe({key:"np-patio-canvas",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",d,m)}function E4(t,o){const e=new So;e.name="props";const s=[],r=[];for(const w of o.signs){const S=w.h??(w.text.length<=3?.18:.22),k=new Yr(w.w,S),z=hc(P4(w.text,w.w,w.darkTiles),new ue(.8,.8,.76),"sign-"+w.text.replace(/\s/g,"")),x=new h0(k,z);x.position.set(w.x+w.nx*.012,w.y,w.z+w.nz*.012),x.lookAt(w.x+w.nx,w.y,w.z+w.nz),e.add(x)}const n=ms([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=ms([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),d=ms([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=ms([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),m=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],u=ms(m,32),v=u.getIndex().array,i=(m.length-1)*6,c=[],f=[];for(let w=0;w<v.length;w+=i){const S=w+i;c.push(...v.subarray(w,S-6)),f.push(...v.subarray(S-6,S))}u.setIndex(c.concat(f)),u.clearGroups(),u.addGroup(0,c.length,0),u.addGroup(c.length,f.length,1);const g=Oe({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Ye.toFixed(4)};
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
    }`}),p=(w,S,k,z,x="none",b=!1,P=0)=>{const A=P?new h0(u,[g,t.soil]):new h0(b?d:z?n:a,b?t.ceramicBlue:t.pot);P&&!z&&A.scale.set(.66,.64,.66),A.position.set(w,S+(P?.012*(z?1:.7):.03),k);const E=new h0(l,P?g:t.pot);E.position.set(w,S,k),E.scale.setScalar(z?1:.7),E.receiveShadow=!0,e.add(E),A.rotation.y=w*3.1,A.castShadow=!0,A.receiveShadow=!0,e.add(A);const j=z?.5:b?.55:.31;s.push({x:w,y:S+j+(P&&z?.47-P*.055:z?.45:.26),z:k,r:P&&z?.46:z?.48:.28,n:z?520:180,flower:x,hall:!!P}),r.push({x:w,z:k,r:z?.38:.25})};for(const w of[-1,1]){const[S,k]=pt(Me,8.25,w);p(S,Ye,k,!0,"none",!1,w)}const h=new Ue,M=new Ue;for(const[w,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,z]=pt(Me,w,S),x=(b,P,A,E,j,I,_)=>{const[G,T]=pt(Me,w+P,S+A);b.obox(G,T,Me.ax,Me.az,E,j,Ye+I,Ye+_)};x(h,0,0,.677,.395,0,.255),x(M,0,0,.636,.357,.255,.292);for(const b of[-1,1])x(h,b*.33,0,.04,.42,.255,.314),x(h,0,b*.19,.62,.04,.255,.314);r.push({x:k,z,r:.25}),s.push({x:k,y:Ye+.57,z,r:.28,n:180,flower:"none",hall:!0});for(let b=0;b<3;b++){const[P,A]=pt(Me,w+.24*b,S);s.push({x:P,y:Ye+.81+b*.23+(S>0?.12:0),z:A,r:.34+.03*b,n:235,hall:!0})}}for(const w of[new h0(h.build(),t.painted),new h0(M.build(),t.soil)])w.castShadow=w.receiveShadow=!0,w.name="elena-hedge-bed",e.add(w);for(const[w,S,k]of[[1.78,-F0+.35,!0],[1.68,F0-.35,!0],[5.6,-F0+.3,!1]]){const[z,x]=pt(uo,w,S);p(z,y0,x,k,"none",!k)}for(const w of[-1,1]){const[S,k]=pt(to,cn-1.72,w*.86);p(S,y0,k,!1,"red")}p(-150.6,0,46.7,!1,"red"),s.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),p(-146,0,47.6,!1,"red");{const w=new Ue,[S,k]=pt(uo,5.75,F0-.28),z=uo.ax,x=uo.az;for(let P=-2;P<=2;P++)w.obox(S+uo.cx*P*.082,k+uo.cz*P*.082,z,x,1.5,.074,.42,.46);for(const P of[.55,.67,.79])w.obox(S+uo.cx*.17,k+uo.cz*.17,z,x,1.5,.045,P,P+.105);for(const P of[-.65,.65])w.obox(S+z*P,k+x*P,z,x,.06,.4,0,.42),w.obox(S+z*P+uo.cx*.17,k+x*P+uo.cz*.17,z,x,.05,.05,.42,.9);const b=new h0(w.build().translate(0,y0,0),t.timberBench);b.castShadow=!0,b.receiveShadow=!0,e.add(b),r.push({x:S+z*.5,z:k+x*.5,r:.35},{x:S-z*.5,z:k-x*.5,r:.35})}return _4(t,e),e.add(I4()),A4(t,e,r),{group:e,balls:s,obstacles:r}}const Xi=.45;function G4(t){const o=t.lane==="cervantes"&&t.s>34.5&&t.s<46;if(!o&&t.width>=2*Xi)return;const e=new H0().makeBasis(new ct(t.nz,0,-t.nx),new ct(0,1,0),new ct(t.nx,0,t.nz)).setPosition(t.x,0,t.z),s=e.clone().invert();if(o){const l=t.nx>0&&t.s>39;l&&e.setPosition(t.x-.12*t.nx,0,t.z-.12*t.nz);const m=u=>e.clone().scale(new ct(1,1,(l?.38:.455)/u)).multiply(s);return{cover:m(.8),fan:m(1.1)}}const r=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-27.37)<.05?.16:0,n=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-10.05)<.05,a=n?.14:0;e.setPosition(t.x-t.nx*r/2-t.nz*a,0,t.z-t.nz*r/2+t.nx*a);const d=l=>e.clone().scale(new ct(n?.62:1,1,(t.width-r)/(2*l))).multiply(s);return{cover:d(Xi),fan:d(1.02)}}function T4(t,o,e,s){const r=s?-.005:.08,n=new pa(1,12,6,0,Math.PI*2,0,Math.PI/2);return n.scale(Math.min(.6,t.width*.6),e,Xi),n.rotateY(Math.atan2(t.nx,t.nz)),n.translate(t.x,o+r,t.z),s?n.applyMatrix4(s.cover):n}class oo{constructor(o,e,s=!0){Se(this,"mats",[]);Se(this,"cols",[]);this.geo=o,this.mat=e,this.cast=s}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new ll(this.geo,this.mat,this.mats.length);for(let s=0;s<this.mats.length;s++)e.setMatrixAt(s,this.mats[s]),e.setColorAt(s,this.cols[s]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,s){const r=[];if(e){const n=new Map;for(let a=0;a<this.mats.length;a++){const d=this.mats[a].elements,l=Math.floor(d[12]/e)+","+Math.floor(d[14]/e);let m=n.get(l);m||n.set(l,m=[]),m.push(a)}for(const a of n.values()){const d=this.geo.clone();d.setAttribute("aSeed",new nh(Float32Array.from(a,u=>u+1),1));const l=new oo(d,this.mat,this.cast);for(const u of a)l.mats.push(this.mats[u]),l.cols.push(this.cols[u]);d.computeBoundingSphere(),d.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const m=l.build(o);s&&j4(m,s),r.push(m)}}else{const n=this.build(o);n&&r.push(n)}return r}}const d1=new H0,Ys=new u3;function j4(t,o){const e=t.geometry,s=e.index.count;e.setIndex([...e.index.array,...o]);const r=()=>e.setDrawRange(0,s);r(),t.onBeforeShadow=r,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const n=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const d=new ct;t.onBeforeRender=(l,m,u)=>{if(d1.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),Ys.setFromProjectionMatrix(d1),!Ys.intersectsBox(n)){t.count=0;return}const v=t.boundingSphere;d.setFromMatrixPosition(u.matrixWorld),d.distanceToSquared(v.center)>(v.radius+4.5)**2?e.setDrawRange(s,o.length):r()}}function D4(t){const o=new Map,e=new Nl,s=new ct;for(const n of t){e.setFromBufferAttribute(n.getAttribute("position")),e.getCenter(s);const a=Math.floor(s.x/4),d=Math.floor(s.z/4),m=4*(Math.floor(a/2)*1024+Math.floor(d/2))+2*(a&1)+(d&1);let u=o.get(m);u||(u={box:new Nl,pieces:[]},o.set(m,u)),u.box.union(e),u.pieces.push(n)}t.length=0;let r=0;return[...o.keys()].sort((n,a)=>n-a).map(n=>{const{box:a,pieces:d}=o.get(n),l=r;for(const m of d)t.push(m),r+=(m.index??m.getAttribute("position")).count;return{start:l,end:r,box:a.expandByScalar(.001)}})}function q4(t,o){const e=t.geometry,s=()=>e.setDrawRange(0,e.index.count);s(),t.onBeforeShadow=s,t.onAfterRender=s,t.onBeforeRender=(r,n,a)=>{d1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(t.matrixWorld),Ys.setFromProjectionMatrix(d1);let d=0,l=o.length-1;for(;d<=l&&!Ys.intersectsBox(o[d].box);)d++;if(d>l){e.setDrawRange(0,0);return}for(;l>d&&!Ys.intersectsBox(o[l].box);)l--;const m=o[d].start;e.setDrawRange(m,o[l].end-m)}}function W4(t,o,e){const s=t.geometry,r=s.index.count,n=s.getAttribute("position").array,a=(u,v)=>{const i=new mo;return i.setAttribute("position",new Xr(n.subarray(u,v),3)),i.computeBoundingSphere(),i.boundingSphere},d=a(0,o*3),l=a(o*3,n.length),m=()=>s.setDrawRange(0,r);m(),t.onBeforeShadow=m,t.onAfterRender=m,t.onBeforeRender=(u,v,i)=>{d1.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(t.matrixWorld),Ys.setFromProjectionMatrix(d1);const c=Ys.intersectsSphere(d)?0:e,f=Ys.intersectsSphere(l)?r:e;s.setDrawRange(c,f-c)}}function Tr(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],s=[],r=[];for(const[d,l]of o)e.push(d,l,-Math.abs(d)*.35),s.push(d/t+.5,l),r.push(0,0,1);const n=[];for(let d=1;d<o.length-1;d++)n.push(0,d,d+1);const a=new mo;return a.setAttribute("position",new _0(e,3)),a.setAttribute("normal",new _0(r,3)),a.setAttribute("uv",new _0(s,2)),a.setIndex(n),a.computeVertexNormals(),a}function ki(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],s=[],r=[];for(const[d,l]of e)s.push(d,l,-Math.abs(d)*o-l*l*.12),r.push(d/t+.5,l);const n=[];for(let d=1;d<e.length-1;d++)n.push(0,d,d+1);const a=new mo;return a.setAttribute("position",new _0(s,3)),a.setAttribute("uv",new _0(r,2)),a.setIndex(n),a.computeVertexNormals(),a}function L4(){const t=[],o=[],e=[],s=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[n,[a,d,l]]of s.entries())for(let m=0;m<=6;m++){const u=m/3-1,v=d*u+a*.19,i=a*(1-.15*u*u*a+.019*Math.sin(8*u)*a),c=l+a*(.066*u+.085*u*u+.033*Math.cos(9*u)*a);if(t.push(Math.cos(v)*i,c,Math.sin(v)*i),o.push(m/6,a),n&&m){const f=n*7+m;e.push(f-8,f-7,f,f-8,f,f-1)}}const r=new mo;return r.setAttribute("position",new _0(t,3)),r.setAttribute("uv",new _0(o,2)),r.setIndex(e),r.computeVertexNormals(),r}function zi(t=3){const o=[],e=[],s=[];for(let n=0;n<t;n++){const a=n/t*Math.PI*2,d=o.length/3,l=[[0,0,0]];for(let m=0;m<=6;m++){const u=(m/6-.5)*1.6,v=1-Math.abs(u)*.3,i=a+u*.55;l.push([Math.cos(i)*v,Math.sin(i)*v,.25+Math.abs(u)*.1])}for(const m of l)o.push(m[0],m[2],m[1]),e.push(.5+m[0]*.5,.5+m[1]*.5);for(let m=1;m<l.length-1;m++)s.push(d,d+m,d+m+1)}const r=new mo;return r.setAttribute("position",new _0(o,3)),r.setAttribute("uv",new _0(e,2)),r.setIndex(s),r.computeVertexNormals(),r}function R4(t=22,o=.75){const e=[],s=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),s.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let l=0;l<t;l++){const m=(l/(t-1)-.5)*Math.PI*1.25,u=Math.sin(m),v=Math.cos(m),i=o*(.94+.06*Math.cos(8.4*l)),c=e.length/3,f=p=>-p*p*(.14+.04*Math.sin(4*l))*(.6+Math.abs(m)),g=4;for(let p=0;p<=g;p++){const h=p/g,M=h*i,w=[.003,.021,.018,.014,.004][p],S=u*M,k=.55+v*M,z=f(h)+Math.abs(u)*.05*h;e.push(S-v*w,k+u*w,z,S,k,z+w*.52,S+v*w,k-u*w,z-w*.15),s.push(0,h,.5,h,1,h)}for(let p=0;p<g;p++)for(let h=0;h<2;h++){const M=c+p*3+h;r.push(M,M+1,M+4,M,M+4,M+3)}}const d=new mo;return d.setAttribute("position",new _0(e,3)),d.setAttribute("uv",new _0(s,2)),d.setIndex(r),d.computeVertexNormals(),d}function C4(t=2.6,o=34){const e=[],s=[],r=[],n=m=>new ct(0,t*(.42*Math.sin(m*Math.PI*.62)-.3*m*m),-m*t),a=m=>n(Math.min(1,m+.01)).sub(n(Math.max(0,m-.01))).normalize();{const u=e.length/3;for(let v=0;v<=14;v++){const i=v/14,c=n(i),f=.035*(1-i*.8);e.push(c.x-f,c.y+.01,c.z,c.x+f,c.y+.01,c.z),s.push(.45,i,.55,i)}for(let v=0;v<14;v++){const i=u+v*2;r.push(i,i+1,i+3,i,i+3,i+2)}}const d=new ct(0,1,0);for(let m=0;m<o;m++){const u=.1+m/o*.88,v=n(u),i=a(u);for(const c of[-1,1]){const f=(.7*Math.sin(Math.min(1,u*1.05+.08)*Math.PI)+.14)*(.9+.2*((m*7+(c>0?3:0))%5)/5),g=new ct(c*.78,.3-u*.35,0).addScaledVector(i,.5).normalize(),p=e.length/3,h=3;for(let M=0;M<=h;M++){const w=M/h,S=v.clone().addScaledVector(g,f*w).addScaledVector(d,-.22*f*w*w),k=.042*(1-w*.75);e.push(S.x-i.x*k,S.y-i.y*k,S.z-i.z*k,S.x+i.x*k,S.y+i.y*k+.004,S.z+i.z*k),s.push(0,w,1,w)}for(let M=0;M<h;M++){const w=p+M*2;r.push(w,w+1,w+3,w,w+3,w+2)}}}const l=new mo;return l.setAttribute("position",new _0(e,3)),l.setAttribute("uv",new _0(s,2)),l.setIndex(r),l.computeVertexNormals(),l}function N4(){const t=[],o=[],e=[],s=a=>new ct(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),r=new ct(0,1,0);for(let a=0;a<6;a++){const d=a===5?.12:a%2?1:-1,l=s(.12+a*.176),m=new ct(d*.85,.12,a===5?-1:-.55).normalize(),u=.3-.012*a,v=new ct().crossVectors(m,r).normalize();for(let i=0;i<6;i++){const c=(i+1)/6,f=l.clone().addScaledVector(m,u*c).addScaledVector(r,-.17*c*c),g=.098*(1-.45*Math.abs(c-.45));for(const p of[-1,1]){const h=v.clone().multiplyScalar(p).addScaledVector(m,.35).addScaledVector(r,-.22).normalize(),M=m.clone().multiplyScalar(g*.24),w=t.length/3,S=f.clone().addScaledVector(h,g*.5),k=f.clone().addScaledVector(h,g);for(const z of[f,S.clone().add(M),k,S.clone().sub(M)])t.push(z.x,z.y,z.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(w,w+1,w+2,w,w+2,w+3)}}}const n=new mo;return n.setAttribute("position",new _0(t,3)),n.setAttribute("uv",new _0(o,2)),n.setIndex(e),n.computeVertexNormals(),n}const K0=new H0,Qo=new Tn,Oo=new Hr,Go=new ct,J0=new ct;function be(t,o,e,s,r,n,a,d,l){Oo.set(r,n,a,"YXZ"),Qo.setFromEuler(Oo),Go.set(o,e,s),J0.set(d,d,d),K0.compose(Go,Qo,J0),t.add(K0,l)}function Je(t,o=0){return o===1?new ue(y(t,.04,.075),y(t,.12,.2),y(t,.03,.055)):o===2?new ue(y(t,.09,.15),y(t,.18,.27),y(t,.045,.08)):new ue(y(t,.05,.11),y(t,.15,.27),y(t,.03,.065))}function Lo(t){return new ue(y(t,.55,.78),y(t,.015,.05),y(t,.2,.36))}function F4(t,o,e,s,r=[]){var ql;const n=new So;n.name="foliage";const a=Yt(20261212),d=new oo(Tr(),t.leaves),l=new oo(Tr(.55),t.leaves),m=new oo(Tr(.7),t.leaves),u=new oo(zi(3),t.bracts),v=new oo(zi(5),t.bracts,!1),i=new oo(R4(),t.fronds),c=new oo(C4(),t.fronds),f=new oo(ki(.16),t.fronds),g=new oo(N4(),t.leaves),p=new oo(ki(.05,.2),t.leaves,!1),h=[],M=[],w=new oo(zi(3),t.bracts,!1),S=new oo(Tr(.5),t.bark,!1),k=new oo(ki(.035,.15),t.leaves,!0),z=Yt(4242),x=new Ue,b=[],P=[],A=[],E=[],j=[],I=[],_=Math.max(.3,e),G=_===.5;if(G)for(const q of[t.fronds,t.bark])q.defines={...q.defines,GATE_PLANT_AO:1};const T=(q,L,H,X,Z,nt,B,O,J=b)=>{const Y=Math.hypot(X-q,Z-L,nt-H),at=new Ro(O,B,Y,7,1,!0);at.translate(0,Y/2,0);const ht=new ct(X-q,Z-L,nt-H).normalize();at.applyQuaternion(new Tn().setFromUnitVectors(new ct(0,1,0),ht)),at.translate(q,L,H),J.push(at)},R=(q,L)=>.055*Math.sin(18*q.x+13*q.y+22*q.z+L),D=(q,L,H,X,Z)=>{const nt=new mn(X,X>.3?2:1),B=nt.getAttribute("position");for(let O=0;O<B.count;O++){const J=new ct().fromBufferAttribute(B,O),Y=1+R(J,q);B.setXYZ(O,J.x*Y,J.y*Y*Z,J.z*Y)}nt.translate(q,L,H),h.push(nt)},W=(q,L,H,X,Z,nt,B=d,O=.09,J,Y=a)=>{D(q,L,H,X*.94,.85);const at=Math.round(Z*_);for(let ht=0;ht<at;ht++){const rt=Y()*2-1,et=Y()*Math.PI*2,U=X*(.79+.14*Math.cbrt(Y())),Q=Math.sqrt(1-rt*rt)*Math.cos(et),lt=Math.sqrt(1-rt*rt)*Math.sin(et),ot=q+Q*U,st=L+rt*U*.85,dt=H+lt*U;if(!(st<.02))if(J&&Y()<J.frac)be(J.sc,ot,st,dt,Y()*6,Y()*6,Y()*6,J.size*y(Y,.7,1.3),J.col());else{const ut=Math.atan2(Q,lt);be(B,ot,st,dt,Math.acos(Math.max(-1,Math.min(1,rt)))+y(Y,-.5,.5),ut+y(Y,-.6,.6),y(Y,-.6,.6),O*y(Y,.75,1.25),Je(Y,nt))}}};for(const q of r){const L=q.hall||q.retired?en([d.mats,d.cols,v.mats,v.cols,h]):void 0;W(q.x,q.y,q.z,q.r,Math.round(q.n*1.6),1,d,.092,q.flower==="red"?{col:()=>new ue(.72,y(a,.01,.05),.03),frac:.14,sc:v,size:.032}:void 0),L==null||L()}const C=Yt(2520),F=(q,L,H,X,Z,nt,B,O)=>{const J=Ye+(X+H)/2,[Y,at]=pt(Me,q,L),ht=Ye+H+.04;T(Y,Ye+(q===8.25?.43:.28),at,Y,ht,at,.029,.019);for(const ot of[-1,1]){const[st,dt]=pt(Me,q+Z*ot*.45,L+nt*ot*.4);T(Y,ht,at,st,J,dt,.017,.007)}const rt=new mn(1,4),et=rt.getAttribute("position"),U=ot=>Math.sign(ot)*Math.pow(Math.abs(ot),q===8.25?.72:.51);for(let ot=0;ot<et.count;ot++){const st=et.getX(ot),dt=et.getY(ot),ut=et.getZ(ot),mt=Math.sin(st*7+dt*6+ut*5+q*L),xt=q===8.25?1+.095*mt+.075*Math.cos(10*ut-5*st+L)+.08*dt:1+.047*mt,[At,yt]=pt(Me,q+U(st)*Z*xt,L+B*dt+U(ut)*nt*xt*(.94+.1*dt));et.setXYZ(ot,At,J+(U(dt)*xt+B*ut*2)*(X-H)/2,yt)}rt.computeVertexNormals(),h.push(rt);const Q=new ct,lt=new ct;for(let ot=0;ot<O*_;ot++){const st=Math.floor(C()*et.count/3)*3;Q.fromBufferAttribute(et,st).lerp(lt.fromBufferAttribute(et,st+1),C()),Q.lerp(lt.fromBufferAttribute(et,st+2),C()**2);const dt=Math.atan2(Q.x-Y,Q.z-at)+y(C,-.85,.85),ut=Math.PI/2-(Q.y-J)*1.8+y(C,-.7,.7),mt=Ve.smoothstep((Q.y-J)/(X-H),.11,.46),xt=Je(C,1).multiplyScalar(y(C,.55,1.22)+(Q.y-J)*.45);q===8.25&&xt.multiplyScalar(.57+.23*mt),xt.multiply(new ue(.71+1.85*mt,.77+1.21*mt,.78+.24*mt)),be(d,Q.x,Q.y,Q.z,ut,dt,C()*6.28,y(C,.055,ot%9===0?.19:.12),xt)}};F(8.25,-1,.49,1.36,.41,.42,-.065,1450),F(8.25,1,.47,1.16,.42,.47,.087,1450),F(9.55,-.91,.34,1.22,.72,.31,-.02,1300),F(10.08,.92,.35,1.37,.73,.37,.02,1550),F(11.15,-.93,.35,1.36,.73,.3,.015,1300),F(11.55,.94,.35,1.48,.68,.36,-.03,1500),x4(l,_,h,T);const V=Yt(2202),[$,N]=pt(Me,9.66,-.94),K=Ye+1.99,[tt,ft]=pt(Me,9.636,-.93);T(tt,Ye+.28,ft,$,K,N,.055,.034);const bt=new Yr(1,1,1,9),Wt=bt.getAttribute("position");for(let q=0;q<Wt.count;q++){const L=Math.floor(q/2)/9;Wt.setXYZ(q,Wt.getX(q)*.043*(1-L**3),.26*L-1.06*L*L,.45*(1-(1-L)**2))}bt.computeVertexNormals();const Tt=new oo(bt,t.fronds),Ct=Yt(2519);for(let q=0;q<86;q++){const L=q%5===0,H=L?y(Ct,-1.65,-1.16):y(Ct,-.41,.18),X=q*2.4,Z=y(Ct,-.42,.42),nt=L?y(Ct,.39,.69):y(Ct,.7,1.14),O=-(Me.cx*Math.sin(X)+Me.cz*Math.cos(X))*(.45*Math.cos(H)-.8*Math.sin(H)),J=(eo.hw-.97)/Math.max(.01,O);be(Tt,$,K,N,H,X,Z,Math.min(nt,J),Je(Ct,2).multiplyScalar(y(Ct,.32,1.02)))}for(let q=0;q<290;q++)V();for(const q of[-1,1]){const[L,H]=pt(Me,q<0?11.15:11.55,q*.94),X=Ye+2.44;T(L,Ye+.25,H,L,X,H,.046,.025);for(let Z=0;Z<8;Z++){const nt=Z===0,B=y(V,10,12.8),O=q*y(V,.23,1),J=y(V,3.24,3.61),[Y,at]=nt?pt(Me,q<0?10.48:11.06,q<0?-.17:.09):pt(Me,B,O),ht=nt?q<0?3.5:3.38:J;T(L,X,H,Y,ht,at,.021,.006),W(Y,ht,at,y(V,.24,.43),240,2,d,.12,{col:()=>Lo(V),frac:.027,sc:u,size:.054},V)}}const jt=Yt(2521);for(const q of[-1,1]){const[L,H]=pt(Me,q<0?11.15:11.55,q*.94),[X,Z]=pt(Me,q<0?10.35:10.83,q*.17),nt=Ye+2.75;T(L,Ye+2.44,H,X,nt,Z,.018,.009);for(let B=0;B<7;B++){const O=.22+.13*B,J=[L+(X-L)*O,nt-.31*(1-O),H+(Z-H)*O],Y=q<0?10.5:11,[at,ht]=pt(Me,Y+y(jt,-.32,.32),q*(.64-.79*O+y(jt,-.14,.14))),rt=y(jt,2.82,3.13);T(...J,at,rt,ht,.008,.002);for(let et=0;et<56*_;et++){const U=y(jt,.18,1);be(d,J[0]+U*(at-J[0]),J[1]+U*(rt-J[1]),J[2]+U*(ht-J[2]),y(jt,.3,2.95),et*2.4,jt()*6.28,y(jt,.068,.145),Je(jt,2).multiplyScalar(y(jt,.7,1.65)))}}}for(const q of[-1,1]){const L=zo.a0+(q<0?1.7:1.1),[H,X]=pt(Me,L,q*(zo.path+.14)),Z=Ye+.49;T(H,Ye,X,H,Z,X,.032,.019);for(let nt=0;nt<5;nt++){const[B,O]=pt(Me,L+y(V,-.35,.35),q*y(V,.5,1.02)),J=Z+y(V,.08,q<0?.86:.49);T(H,Z,X,B,J,O,.014,.005),W(B,J,O,y(V,.18,.32),118,2,d,.115,void 0,V)}}const Ot=Yt(3164),{from:pe,to:Gt}=ho.lane,se=c0(Gt,[Gt[0]-pe[0],Gt[1]-pe[1]]),xe=c0(pe,[Gt[0]-pe[0],Gt[1]-pe[1]]),ee=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Ht=[];for(const[q,[L,H,X,Z]]of ee.entries()){const[nt,B]=pt(se,-L,H),O=X+y(Ot,-.04,.04);T(nt,0,B,nt,O,B,.078,.055);const J=q===1||q===3;if(J){Ht.push(new ct(nt,O,B));const Y=new Rl(.055,7,-Math.PI/2);b.push(Y.rotateX(-Math.PI/2).translate(nt,O,B))}for(let Y=0;Y<19;Y++){const at=(Y<6?.15:.66)+Ot()*.61,ht=Z*y(Ot,.64,1.04),rt=Je(Ot,2);J&&rt.multiplyScalar(Y<6?.71:.52),be(i,nt,O,B,-at,2.4*Y+q,.19*Math.sin(3*q+Y),ht,rt)}}const Ae=Yt(28002967);for(const{x:q,y:L,z:H}of Ht){const X=Ae()*Math.PI*2;for(let Z=0;Z<24;Z++){const nt=Z/23,B=1.07+1.43*nt+y(Ae,-.18,.18),O=X+2.4*Z+y(Ae,-.24,.24),J=y(Ae,-.5,.5),Y=y(Ae,.33,.435),at=Je(Ae,2).multiplyScalar(y(Ae,.37,.65));at.r*=1+.37*nt,be(i,q,L,H,-B,O,J,Y,at)}}const $t=2*dc.length*3*32;for(let q=0;q<$t*5;q++)Ot();const oe=new Float32Array(f.geo.getAttribute("position").count);f.geo.setAttribute("aSeed",new Xr(oe.fill(384),1));const qe=Fl.trees[0],[Fe,Le]=qe.point,Qt=en([d.mats,d.cols,h]);W(Fe,1.65,Le,.65,820,1,d,.08),Qt(),j.push({x:Fe,z:Le,r:.14});const Ut=(q=!1)=>en([...[d,l,m,u,v,i,c,f,p,w,S,k].flatMap(L=>[L.mats,L.cols]),...q?[]:[j,I],h,M,b,A,E,x.idx]),it=c0(U0.origin,U0.along),Mt=o.beds;let wt=!1,Et=!1;for(let q=0;q<Mt.length;q++){const L=Mt[q];if(L.width<.3)continue;const[H,X]=ve(vo,L.x,L.z),Z=H>.7&&H<2.2&&X<0&&X>-1.55,[nt,B]=ve(Me,L.x,L.z),O=L.lane==="elena-north"&&(Math.abs(nt+2.86)<.12&&Math.abs(B)<2.42||L.nx<0&&Math.abs(L.s-23.85)<.1),[J,Y]=ve(it,L.x,L.z),at=L.lane==="cervantes"&&Math.abs(J-.72)<.1&&Math.abs(Y+.6)<.1,ht=L.lane==="cervantes"&&Math.abs(J+1.08)<.1&&Math.abs(Y+.6)<.1,rt=Math.abs(X+1.643)<.04,et=L.lane==="cervantes"&&Math.abs(H-1.44)<.04&&(rt||Math.abs(X+2.243)<.04),[U,Q]=ve(v0,L.x,L.z),lt=L.lane==="cervantes"&&U>-6.71&&U<-4.59&&Math.abs(Q-1.397)<.01;lt&&(wt=!0);const ot=L.lane==="cervantes"&&U>-7.31&&U<-3.98&&Math.abs(Q+1.403)<.01;ot&&(Et=!0);const st=lt||ot?en([h,d.mats,d.cols,m.mats,m.cols,v.mats,v.cols,f.mats,f.cols]):et?en([h,d.mats,d.cols,v.mats,v.cols]):at||ht?en([h,M,d.mats,d.cols,v.mats,v.cols]):O?Ut(!0):L.lane==="cervantes"&&(Z||Ti(L.x,L.z))?Ut():void 0,ut=L.lane==="cervantes"&&Math.abs(Y+.6)<.1&&J>-1.8&&J<-1.4?en([h,M,d.mats,d.cols,v.mats,v.cols]):void 0,mt=L.lane==="elena-north"&&L.nx<0&&L.s>=19.6&&L.s<30,xt=G4(L),At=mt||xt?{cores:h.length,soil:M.length,batches:[d,l,m,f,v,k].map(vt=>({batch:vt,first:vt.mats.length}))}:void 0,yt=Mt[q-1];yt&&yt.lane===L.lane&&Math.hypot(yt.x-L.x,yt.z-L.z)<.9;const gt=Math.floor(L.s/6.5)+(L.nx>0?100:0),Dt=Yt(gt*7919+L.lane.length*31)(),qt=L.width;{const vt=Math.min(.42,qt*.55),St=[new ue(.85,.8,.72),new ue(.75,.22,.42),new ue(.45,.3,.75),new ue(.9,.55,.08)][Math.floor(Yt(gt*31+7)()*4)];qt>.8&&q%3===1&&W(L.x,.45,L.z,Math.min(.5,qt*.4),180,0,d,.08),W(L.x,.18,L.z,vt,150,0,d,.07,{col:()=>St.clone().multiplyScalar(y(a,.8,1.1)),frac:.16,sc:v,size:.026})}{const vt=L.lane==="garden"?Ye:0,St=-L.nz,zt=L.nx;if(q%2===0&&qt>.35){M.push(T4(L,vt,.2+.06*z(),xt));const Lt=Yt(q*977+gt)();if(Lt<.5){const Xt=Math.min(.62,qt*.5)*y(z,.85,1.15);if(W(L.x,vt+.14+Xt*.75,L.z,Xt,560,0,d,.095,z()<.35?{col:()=>new ue(.9,.86,.8),frac:.06,sc:v,size:.02}:void 0,z),L.lane==="elena-north"&&L.nx<0&&Math.abs(L.s-29.25)<.1){const ie=Yt(2461),ce=new ct(0,1,0);for(let je=0;je<Math.round(560*Math.sqrt(_));je++){const Be=y(ie,-.63,1),Ke=ie()*Math.PI*2,ze=Math.sqrt(1-Be*Be),$e=new ct(ze*Math.cos(Ke),Be,ze*Math.sin(Ke)),a0=$e.clone().multiplyScalar(.94*Xt);a0.multiplyScalar(.94+R(a0,L.x));const f0=new ct(L.x+a0.x,vt+.14+Xt*.75+.85*a0.y,L.z+a0.z);for(let i0=0;i0<4;i0++){const p0=Ke+2.4*i0,w0=$e.clone().add(new ct(.71*Math.cos(p0),y(ie,-.28,.68),.71*Math.sin(p0))).normalize();Qo.setFromUnitVectors(ce,w0).multiply(new Tn().setFromAxisAngle(ce,ie()*Math.PI)),J0.setScalar(y(ie,.082,.132)),l.add(K0.compose(f0,Qo,J0),Je(ie,1).multiplyScalar(y(ie,.72,1.62)))}}}}else if(Lt<.72){const Xt=Lt>.56,ie=Math.round(120*_);for(let ce=0;ce<ie;ce++){const je=z()*Math.PI*2,Be=Math.sqrt(z())*Math.min(.32,qt*.4);let Ke=L.x+Math.cos(je)*Be,ze=L.z+Math.sin(je)*Be;if(L.lane==="elena-north"&&Math.abs(nt)<.3&&B>1.95&&B<2.6){const f0=Math.max(0,2.18-ve(Me,Ke,ze)[1]);Ke+=f0*Me.cx,ze+=f0*Me.cz}const $e=y(z,.5,.9)*(1-Be*.8),a0=new ue(y(z,.12,.2),y(z,.2,.28),y(z,.12,.18));be(k,Ke,vt+.1,ze,y(z,-.35,.35)+(Be>.2?.2:0),z()*6.3,y(z,-.3,.3),$e,a0),Xt&&z()<.45&&be(v,Ke+y(z,-.03,.03),vt+.1+$e*.95,ze+y(z,-.03,.03),z()*6,z()*6,z()*6,.022,new ue(y(z,.32,.42),y(z,.2,.26),y(z,.62,.78)))}}else{const Xt=L.lane==="miguel-inner"&&L.s<9.5,ie=16;for(let ce=0;ce<ie;ce++){const je=ce/ie*Math.PI*2+z()*.3,Be=ce<5?y(z,.15,.4):y(z,.6,1.15),Ke=new ue(y(z,.17,.22),y(z,.26,.32),y(z,.22,.27));be(f,L.x,vt+.16,L.z,Xt?-Be*.44:-Be,je,0,y(z,.75,1),Ke)}j.push({x:L.x,z:L.z,r:.3})}}const Bt=Math.round(y(z,2,6)*_);for(let Lt=0;Lt<Bt;Lt++){const Xt=qt/2+.16+Math.pow(z(),2)*.4,ie=y(z,-.35,.35),ce=L.x-L.nx*Xt+St*ie,je=L.z-L.nz*Xt+zt*ie;z()<.7?be(w,ce,vt+.004,je,-Math.PI/2+y(z,-.2,.2),z()*6.3,0,y(z,.025,.04),Lo(z)):be(S,ce,vt+.006,je,-Math.PI/2+y(z,-.25,.25),z()*6.3,0,y(z,.05,.08),new ue(y(z,.45,.6),y(z,.3,.4),y(z,.12,.18)))}}if(Dt<.2){const vt=.75+.35*Yt(gt*13)(),St=new Ho(.62,vt,Math.min(qt,.95)*.9);St.lookAt(new ct(L.nx,0,L.nz)),St.translate(L.x,vt/2,L.z),h.push(St);const zt=340;for(let Bt=0;Bt<zt*_;Bt++){const Lt=a(),Xt=y(a,-.3,.3),ie=Math.min(qt,.95)*.45,ce=Lt<.35?y(a,-ie,ie):(Lt<.7?-1:1)*(ie-.002),je=L.x-L.nz*Xt+L.nx*ce,Be=L.z+L.nx*Xt+L.nz*ce,Ke=Lt<.35?vt-.002:y(a,.05,vt);be(l,je,Ke,Be,y(a,-1.5,1.5),a()*6.3,y(a,-1,1),.065*y(a,.8,1.2),Je(a,1))}}else if(Dt<.62){if(q%2===0){const vt=Math.min(.55,qt*.55),St=Dt<.52;W(L.x,vt*.95,L.z,vt,160,0,d,.07,St?{col:()=>new ue(y(a,.3,.4),y(a,.45,.55),y(a,.75,.9)),frac:.22,sc:v,size:.018}:{col:()=>new ue(.75,y(a,.02,.06),.04),frac:.08,sc:v,size:.025})}}else if(Dt<.8){if(q%2===0){const vt=Math.round(16*_);for(let St=0;St<vt;St++){const zt=a()*Math.PI*2,Bt=y(a,.3,1.1);be(m,L.x+y(a,-.2,.2),y(a,.05,.3),L.z+y(a,-.2,.2),-Bt,zt,0,y(a,.22,.38),Je(a,0))}}}else if(Dt<.88&&q%6===0&&qt>.6){for(let vt=0;vt<3;vt++){const St=vt/3*Math.PI*2+a(),zt=y(a,.38,.5);W(L.x+Math.cos(St)*.22,zt*.95+y(a,0,.25),L.z+Math.sin(St)*.22,zt,200,0,d,.075,{col:()=>new ue(.9,.86,.78),frac:.05,sc:v,size:.02})}j.push({x:L.x,z:L.z,r:.35})}else W(L.x,.18,L.z,.3,90,0,d,.07);if(At){const{cover:vt,fan:St}=xt??(()=>{const zt=new H0().makeBasis(new ct(xe.ax,0,xe.az),new ct(0,1,0),new ct(xe.cx,0,xe.cz)),Bt=zt.clone().setPosition(L.x,0,L.z).invert(),Lt=L.s<25,Xt=L.s<20?-1:L.s<24?1:0,[ie,ce]=pt(xe,L.s+Xt*.41,Lt?1.13:1.2),je=Be=>zt.clone().setPosition(ie,0,ce).scale(new ct(Xt?.52:Lt?.82:1,1,Be)).multiply(Bt);return{cover:je(Lt?.3:.4),fan:je(Lt?.21:.28)}})();for(const{batch:zt,first:Bt}of At.batches)for(let Lt=Bt;Lt<zt.mats.length;Lt++)zt.mats[Lt].premultiply(zt===f?St:vt);for(let zt=At.cores;zt<h.length;zt++)h[zt].applyMatrix4(vt);if(mt)for(let zt=At.soil;zt<M.length;zt++)M[zt].applyMatrix4(vt)}if(ut){ut();const vt=Yt(25392463),St=Yt(24632539),zt=(Ke,ze,$e)=>{const[a0,f0]=pt(it,Ke,ze);return new ct(a0,$e,f0)},Bt=new Ho(2,2,2,12,9,6).toNonIndexed(),Lt=Bt.getAttribute("position"),Xt=new ct,ie=new ct;for(let Ke=0;Ke<Lt.count;Ke++){Xt.fromBufferAttribute(Lt,Ke),ie.copy(Xt).clampScalar(-.73,.73),Xt.sub(ie).setLength(.27).add(ie);const{x:ze,y:$e,z:a0}=Xt,i0=.356+(1.125-.071*ze+.029*Math.sin(6*ze+2*a0)+.015*Math.sin(13*ze-4*a0)-.356)*(.5+.5*$e),p0=Ve.smoothstep(i0,.51,.67),w0=-.872+.153*a0+p0*(.061*a0-.055+.013*Math.sin(8*ze+5*$e)),W0=zt(-2.074+.49*ze+.008*Math.sin(5*$e+3*a0),w0,i0);Lt.setXYZ(Ke,W0.x,W0.y,W0.z)}Bt.computeVertexNormals(),h.push(Bt);const ce=new Pn,je=new ct,Be=new ct;for(let Ke=0;Ke<Lt.count;Ke+=3){ce.setFromAttributeAndIndices(Lt,Ke,Ke+1,Ke+2).getNormal(je);const $e=-(je.x*it.cx+je.z*it.cz)<-.65?530:2450,a0=Math.floor(ce.getArea()*$e*Math.sqrt(_)+vt());for(let f0=0;f0<a0;f0++){if(Be.lerpVectors(ce.a,ce.b,vt()).lerp(ce.c,1-Math.sqrt(vt())),Be.y<.54)continue;const i0=Je(vt,1).multiplyScalar(y(vt,.78,1.52)+.43*je.y);i0.r*=1.45,i0.b*=.78;const p0=y(vt,.038,.067)*Ve.smoothstep(Be.y,.53,.613);be(l,Be.x,Be.y,Be.z,y(vt,.25,2.7),vt()*6.28,vt()*6.28,p0,i0)}}for(const Ke of[-1.76,-1.974,-2.21,-2.406]){const ze=zt(Ke,-.473,.369),$e=zt(Ke-.03,-.527,.908);T(ze.x,ze.y,ze.z,$e.x,$e.y,$e.z,.014,.008);for(let a0=0;a0<5;a0++){const f0=zt(Ke+y(St,-.114,.106),y(St,-.639,-.412),y(St,1.102,1.316));T($e.x,$e.y,$e.z,f0.x,f0.y,f0.z,.006,.002);for(let i0=0;i0<40*_;i0++)Be.lerpVectors($e,f0,Math.sqrt(St())),be(d,Be.x,Be.y,Be.z,y(St,.18,2.4),i0*2.4,St()*6.28,y(St,.045,.083),Je(St,2).multiplyScalar(y(St,.73,1.37)));if(a0%2===0)for(let i0=0;i0<5;i0++)Be.lerpVectors($e,f0,y(St,.91,1)),be(v,Be.x,Be.y,Be.z,St()*3,i0*2.4,St()*6.28,y(St,.016,.026),new ue(.39,.51,.92))}}}if(st==null||st(),et){const vt=Yt(rt?22652539:25392265),St=new mn(1,3),zt=St.getAttribute("position"),Bt=ze=>Math.sign(ze)*Math.pow(Math.abs(ze),.69);for(let ze=0;ze<zt.count;ze++){const $e=Bt(zt.getX(ze)),a0=Bt(zt.getY(ze)),f0=Bt(zt.getZ(ze)),i0=.013*Math.sin(10*f0+4*$e)+.009*Math.cos(9*$e-3*f0),p0=(rt?.248-.094*f0:.435-.047*f0)+i0,w0=rt?-.122+f0*.198:f0*.368,W0=rt?-.012:.096,[X0,io]=pt(vo,H+$e*((rt?.327:.389)+i0),X+w0);zt.setXYZ(ze,X0,W0+(.5+.5*a0)*(p0-W0),io)}St.computeVertexNormals(),h.push(St);const Lt=new Pn,Xt=new ct,ie=new ct,ce=new ct,je=new ct,Be=new ct,Ke=new H0;for(let ze=0;ze<zt.count;ze+=3){Lt.setFromAttributeAndIndices(zt,ze,ze+1,ze+2).getNormal(Xt);const $e=-Xt.x*vo.ax-Xt.z*vo.az,a0=Math.floor(2350*Math.sqrt(_)*Lt.getArea()*Math.max(.12,$e,.88*Xt.y)+vt());for(let f0=0;f0<a0;f0++){if(ie.lerpVectors(Lt.a,Lt.b,vt()).lerp(Lt.c,1-Math.sqrt(vt())),ie.y<(rt?.124:.185))continue;ce.set(0,1,0),Math.abs(Xt.y)>.94&&ce.set(1,0,0),ce.cross(Xt).normalize().applyAxisAngle(Xt,vt()*6.28).addScaledVector(Xt,y(vt,.31,1.03)).normalize(),je.crossVectors(ce,Xt).normalize().applyAxisAngle(ce,y(vt,-.68,.68)),Ke.makeBasis(je,ce,Be.crossVectors(je,ce));const i0=Je(vt,2).multiplyScalar(y(vt,1.05,1.93)+.55*Math.max(0,Xt.y));i0.r*=1.38,i0.b*=.71;const[,p0]=ve(vo,ie.x,ie.z),w0=Math.min(y(vt,.048,.076),.82*(-1.53-p0));l.add(Ke.scale(Be.set(1.18*w0,w0,w0)).setPosition(ie),i0)}}}}if(wt){const q=Yt(24632539),L=new Ho(2,2,2,22,8,6).toNonIndexed(),H=L.getAttribute("position"),X=new ct,Z=new ct;for(let Y=0;Y<H.count;Y++){X.fromBufferAttribute(H,Y),Z.copy(X).clampScalar(-.73,.73),X.sub(Z).setLength(.27).add(Z);const{x:at,y:ht,z:rt}=X,U=.36+(1.22-.032*at+.047*Math.sin(6*at+1.8*rt)+.026*Math.sin(14*at-3*rt)-.36)*(.5+.5*ht),Q=Ve.smoothstep(U,.515,.695),lt=1.172+.202*rt+Q*(.043*rt-.036+.018*Math.sin(9*at+4*ht)),[ot,st]=pt(v0,-5.55+1.285*at,lt);H.setXYZ(Y,ot,U,st)}L.computeVertexNormals(),h.push(L);const nt=new Pn,B=new ct;for(let Y=0;Y<H.count;Y+=3){nt.setFromAttributeAndIndices(H,Y,Y+1,Y+2).getNormal(B);const ht=-B.x*v0.cx-B.z*v0.cz<-.6?320:1900,rt=Math.floor(ht*nt.getArea()*Math.sqrt(_)+q());for(let et=0;et<rt;et++){if(X.lerpVectors(nt.a,nt.b,q()).lerp(nt.c,1-Math.sqrt(q())),X.y<.528)continue;const U=Je(q,2).multiplyScalar(y(q,.63,1.31)+.26*B.y);U.b*=.76;const Q=y(q,.042,.074)*Ve.smoothstep(X.y,.52,.61);be(l,X.x,X.y,X.z,y(q,.24,2.58),q()*6.28,q()*6.28,Q,U)}}const O=Yt(28002463),J=Yt(24552463);for(const Y of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[at,ht]=pt(v0,Y,1.56),[rt,et]=pt(v0,Y+.026,1.48);T(at,.364,ht,rt,1.018,et,.016,.009);for(let U=0;U<5;U++){const[Q,lt]=pt(v0,Y+y(O,-.145,.114),y(O,1.34,1.56)),ot=y(O,1.23,1.446);T(rt,1.018,et,Q,ot,lt,.006,.002);for(let st=0;st<Math.round(31*_);st++){const dt=Math.sqrt(J());be(d,rt+dt*(Q-rt),1.018+dt*(ot-1.018),et+dt*(lt-et),y(J,.2,2.41),st*2.4,J()*6,y(J,.041,.079),Je(J,2))}if(U===1||U===4)for(let st=0;st<4;st++)be(v,Q,ot,lt,O()*6,st*2.4,O()*6,y(O,.014,.024),new ue(.37,.49,.85))}}}if(Et){const q=Yt(24642265),L=Yt(25392464),H=new Ho(2,2,2,30,7,6).toNonIndexed(),X=H.getAttribute("position"),Z=new ct,nt=new ct,B=U=>.438+.43*Math.exp(-(((U+6.07)/.684)**2))+.391*Math.exp(-(((U+4.61)/.505)**2))+.078*Math.sin(5*U-1.58);for(let U=0;U<X.count;U++){Z.fromBufferAttribute(X,U),nt.copy(Z).clampScalar(-.62,.62),Z.sub(nt).setLength(.38).add(nt);const{x:Q,y:lt,z:ot}=Z,st=-5.635+1.96*Q,dt=B(st)+.041*Math.sin(8*st+3*ot)+.019*Math.cos(13*st-7*ot),ut=-.013+(.5+.5*lt)*(dt+.013),mt=-1.363+.294*ot+.048*Math.sin(4*st+lt)+.023*Math.sin(10*st+4*lt)-.04*lt*lt,[xt,At]=pt(v0,st,mt);X.setXYZ(U,xt,ut,At)}H.computeVertexNormals(),h.push(H);const O=new Pn,J=new ct,Y=new ct,at=new ct,ht=new ct,rt=new H0;for(let U=0;U<X.count;U+=3){O.setFromAttributeAndIndices(X,U,U+1,U+2).getNormal(J);const Q=J.x*v0.cx+J.z*v0.cz,lt=1730*Math.max(.125,Q,.86*J.y),ot=Math.floor(O.getArea()*lt*Math.sqrt(_)+L());for(let st=0;st<ot;st++){if(Z.lerpVectors(O.a,O.b,L()).lerp(O.c,1-Math.sqrt(L())),Z.y<.128)continue;Y.set(0,1,0),Math.abs(J.y)>.94&&Y.set(1,0,0),Y.cross(J).normalize().applyAxisAngle(J,L()*6.28).addScaledVector(J,y(L,.29,1.19)).normalize(),at.crossVectors(Y,J).normalize().applyAxisAngle(Y,y(L,-.68,.68)),rt.makeBasis(at,Y,ht.crossVectors(at,Y));const dt=y(L,.056,.092),ut=Je(L,2).multiplyScalar(y(L,.85,1.57)+.43*J.y);ut.b*=.81,l.add(rt.scale(ht.set(1.18*dt,dt,dt)).setPosition(Z),ut)}}const et=Yt(22652464);for(const U of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[Q,lt]=pt(v0,U,-1.402),[ot,st]=pt(v0,U+.023,-1.264),dt=.67*B(U);T(Q,-.012,lt,ot,dt,st,.014,.008);for(let ut=0;ut<5;ut++){const mt=U+y(q,-.17,.16),[xt,At]=pt(v0,mt,y(q,-1.325,-1.018)),yt=B(mt)+y(q,.02,.168);T(ot,dt,st,xt,yt,At,.006,.002);for(let gt=0;gt<Math.round(24*_);gt++){const Dt=Math.sqrt(et());be(d,ot+Dt*(xt-ot),dt+Dt*(yt-dt),st+Dt*(At-st),y(et,.18,2.24),gt*2.4,et()*6,y(et,.046,.085),Je(et,2).multiplyScalar(y(et,.91,1.57)))}if(ut===1||ut===4)for(let gt=0;gt<5;gt++)be(v,xt,yt,At,q()*6,gt*2.4,q()*6,y(q,.014,.025),new ue(.75,y(q,.059,.153),.034))}}}const Nt=(q,L=P,H=!1)=>{const X=new Rn(q.map(([ht,rt,et])=>{const[U,Q]=pt(Me,ht,rt);return new ct(U,et,Q)})),Z=X.getLength(),nt=q.length*(H?6:3),B=H?32:10,O=new zs(X,nt,1,B),J=O.getAttribute("position"),Y=O.getAttribute("normal"),at=new ct;for(let ht=0;ht<=nt;ht++){const rt=ht/nt;X.getPointAt(rt,at);const et=X.getUtoTmapping(rt,rt*Z)*(q.length-1),U=Math.min(q.length-2,Math.floor(et)),Q=Ve.lerp(q[U][3],q[U+1][3],et-U);for(let lt=0;lt<=B;lt++){const ot=ht*(B+1)+lt,st=2*Math.PI*lt/B,dt=H?.04*Math.sin(7*st+4*rt+.32*Math.sin(18*rt))+.022*Math.cos(13*st-5*rt)+.013*Math.sin(8*st+61*rt):0,ut=Q*(1+.075*Math.sin(6*Math.PI*lt/B+3*rt)+dt);J.setXYZ(ot,at.x+ut*Y.getX(ot),at.y+ut*Y.getY(ot),at.z+ut*Y.getZ(ot))}}if(H){O.computeVertexNormals();for(let ht=0;ht<=nt;ht++){const rt=ht*(B+1);at.fromBufferAttribute(Y,rt).add(new ct().fromBufferAttribute(Y,rt+B)).normalize();for(const et of[rt,rt+B])Y.setXYZ(et,at.x,at.y,at.z)}}return L.push(O),X},Rt=[],Ft=q=>Nt(q.map(([L,H,X,Z])=>{const[nt,B]=ve(Me,Fe+L,Le+H);return[nt,B,X,Z]}),Rt);Ft([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const ne=[],te=(q,L,H,X)=>{const Z=new mn(1,1),nt=Z.getAttribute("position");for(let B=0;B<nt.count;B++){const O=nt.getX(B),J=nt.getZ(B),Y=nt.getY(B),at=X*(1+.08*Math.sin(5*O+3*J+12*q)+.06*Math.cos(6*J-4*Y));nt.setXYZ(B,Fe+q+O*at,H+Y*at*1.25,Le+L+J*at)}ne.push(Z),h.push(Z)};te(.013,.014,1.83,.175);const re=Yt(23422540);for(let q=0;q<7;q++){const L=q*2.4,H=Math.sin(L),X=Math.cos(L);q<3&&Ft([[0,.006,.228,.028],[H*.075,X*.075,.119,.026],[H*.125,X*.125,.067,.009]]);const Z=y(re,1.42,1.68);Ft([[.014,.01,1.01+q*.018,.033],[H*.148,X*.148,1.18+q*.024,.021],[H*.32,X*.32,Z,.008]]),te(H*.302,X*.302,Z+.106,.127+.01*Math.cos(3*L))}const me=new mn(1,5).getAttribute("position");for(let q=0;q<me.count;q++){const L=me.getX(q),H=me.getY(q),X=me.getZ(q),Z=.475+.024*Math.sin(10*L+4*X)+.017*Math.cos(13*X-7*H)+.03*H;me.setXYZ(q,Fe+L*Z,1.71+H*Z*.91,Le+X*Z)}const le=new Pn,he=new ct,Re=new ct,We=Math.min(1,Math.sqrt(.5/_)),Zt=new ct,we=new ct;for(let q=0;q<Math.round(650*_);q++){const L=3*Math.floor(re()*me.count/3);Zt.fromBufferAttribute(me,L).lerp(we.fromBufferAttribute(me,L+1),re()),Zt.lerp(we.fromBufferAttribute(me,L+2),1-Math.sqrt(re()));const H=Math.atan2(Zt.x-Fe,Zt.z-Le),X=Math.acos(Ve.clamp((Zt.y-1.71)/.48,-1,1)),Z=Zt.clone().add(new ct(Zt.x-Fe,Zt.y-1.71,Zt.z-Le).normalize().multiplyScalar(y(re,.044,.103)));let nt=1/0;for(const B of ne){const O=B.getAttribute("position");for(let J=0;J<O.count;J+=3){le.setFromAttributeAndIndices(O,J,J+1,J+2).closestPointToPoint(Z,he);const Y=he.distanceToSquared(Z);Y<nt&&(nt=Y,Re.copy(he))}}Z.sub(Re).clampLength(0,.142).add(Re),T(Re.x,Re.y,Re.z,Z.x,Z.y,Z.z,.0035,.0016,Rt);for(let B=0;B<4;B++){we.lerpVectors(Re,Z,(B+1)/4);const O=Je(re,2).multiplyScalar(y(re,.61,1.44));O.r*=1.38,be(d,we.x,we.y,we.z,X*.4+y(re,-1.02,1.02),H+y(re,-1.1,1.1),re()*6.28,y(re,.056,.091)*We,O)}}const o0=Yt(268623);for(const[q,L,H,X]of[[24.11,1.095,.33,.155],[24.26,1.16,.4,.186],[24.42,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[Z,nt]=pt(xe,q,L);T(Z,0,nt,Z,H,nt,.018,.008,P),W(Z,H,nt,X,155,1,l,.071,void 0,o0)}const s0=Yt(268625);for(let q=0;q<12;q++){const[L,H]=pt(xe,24.83+.2*q,y(s0,-1.24,-1.19));for(let X=0;X<24;X++){const Z=2.4*X+q,nt=y(s0,-2.39,-1.68),B=Math.sin(Z)*xe.cx+Math.cos(Z)*xe.cz,O=y(s0,.39,.53)*(1-.29*Math.max(0,B)),J=new ue(.24,.31,.088).multiplyScalar(y(s0,.65,1.36));be(Tt,L,.01,H,nt,Z,y(s0,-.2,.2),O,J)}}{const q=Yt(2538),L=Yt(2456),H=Yt(24581),X=Yt(24582),Z=(J,Y,at)=>{const ht=J+y(H,-.026,.026),rt=Y?-2.522+y(L,-.01,.01):(Math.abs(ht)<.62?-3.207:-3.155)+y(H,-.009,.011),[et,U]=pt(Me,rt+.009*ht,ht),Q=Y?y(q,.158,.177):y(q,.135,.235),lt=Y?Q*at:.053+.086*at;T(et,0,U,et,lt,U,.012,.006,P);const ot=Y?l:d,st=ot.mats.length,dt=Y?.58:.4,ut=Y?.89:.84;W(et,Q,U,Y?y(L,.146,.162):.17,Y?91:48,1,ot,.048,void 0,q);const mt=Math.atan2(Me.az,Me.ax);h[h.length-1].translate(-et,-Q,-U).rotateY(mt).scale(dt,Y?at*.87:.34,ut).rotateY(-mt).translate(et,lt,U);const xt=[];for(const yt of[-1,1]){const gt=new ct(et,lt*y(H,.54,.81),U),Dt=Math.min(y(H,.131,.178),2.48-yt*ht),qt=(zt,Bt,Lt)=>new ct(et+zt*Me.ax+yt*Bt*Me.cx,Lt,U+zt*Me.az+yt*Bt*Me.cz),vt=qt(Y?.058+yt*.015:yt*.023,Dt*.53,lt*y(H,1.02,1.35)),St=qt(Y?.046:yt*.017,Dt,lt*y(H,1.14,1.52));for(const zt of[new Cl(gt,vt),new Cl(vt,St)]){const{start:Bt,end:Lt}=zt;T(Bt.x,Bt.y,Bt.z,Lt.x,Lt.y,Lt.z,Bt===gt?.005:.003,Bt===gt?.003:.0013,P),xt.push(zt)}}const At=new ct;for(let yt=st;yt<ot.mats.length;yt++){const gt=ot.mats[yt],Dt=yt-st;Dt%9===8?At.set(et,lt*y(X,.76,1),U):xt[Dt%4].at(y(X,.08,1),At),gt.setPosition(At);const qt=Math.min(Y?1.03:1.2,At.y/.066);gt.scale(At.setScalar(qt));const vt=Ve.smoothstep(gt.elements[13],lt*.65,lt*1.28);ot.cols[yt].multiplyScalar(.57+.82*vt),ot.cols[yt].r*=1.21+.55*vt}};for(let J=0;J<22;J++){const Y=2.39-J*.226+y(L,-.016,.016),at=Ve.smoothstep(Math.abs(Y),.54,1.64);Z(Y,!0,y(L,.15,.34)+.42*at),Z(Y,!1,y(L,.28,.62))}const nt=Yt(22032),B=Yt(25381),O=new ct;for(const[J,Y,at]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[ht,rt]=pt(Me,y(nt,-2.955,-2.84),.36+(Y-.36)*.36),[et,U]=pt(Me,J,Y);T(ht,0,rt,et,at,U,.014,.003,P);for(let Q=0;Q<6;Q++){const lt=.38+Q*.101,ot=new ct(ht+(et-ht)*lt,at*lt,rt+(U-rt)*lt),st=y(nt,-.115,.095),dt=(Q%2?-1:1)*y(nt,.085,.19),ut=ot.clone().add(new ct(st*Me.ax+dt*Me.cx,y(nt,.075,.185),st*Me.az+dt*Me.cz));T(ot.x,ot.y,ot.z,ut.x,ut.y,ut.z,.004,.0015,P);for(let mt=0;mt<Math.round(52*_);mt++){O.lerpVectors(ot,ut,y(B,.17,1));const xt=Je(B,2).multiplyScalar(y(B,.53,1.14));xt.b*=1.29,be(d,O.x,O.y,O.z,y(B,.35,2.18),mt*2.4+Q,y(B,-.65,.65),y(B,.046,.093),xt)}}}}{((X,Z,nt,B,O)=>{for(let J=0;J<O*_;J++){const Y=z()*Z,ht=(z()<.5?-1:1)*(nt-.03-Math.pow(z(),3)*.4),rt=X.ox+X.ax*Y+X.cx*ht,et=X.oz+X.az*Y+X.cz*ht;z()<.62?be(w,rt,B+.006,et,-Math.PI/2+y(z,-.45,.45),z()*6.3,y(z,-.3,.3),y(z,.04,.065),Lo(z).multiplyScalar(y(z,.85,1.25))):be(S,rt,B+.012,et,-Math.PI/2+y(z,-.6,.6),z()*6.3,y(z,-.6,.6),y(z,.07,.11),new ue(y(z,.42,.58),y(z,.28,.38),y(z,.1,.16)))}})(uo,ln,F0,y0,64);const L=Yt(60613);((X,Z,nt,B,O,J)=>{for(let Y=0;Y<J;Y++){const at=y(L,Z,nt),rt=(Y%2===0?-1:1)*(B-y(L,.28,.8)),et=Math.round(y(L,7,15));for(let U=0;U<et;U++){const Q=Math.pow(L(),.7)*y(L,.16,.32),lt=L()*Math.PI*2,ot=at+Math.cos(lt)*Q*1.6,st=Math.max(-B+.22,Math.min(B-.22,rt+Math.sin(lt)*Q)),dt=X.ox+X.ax*ot+X.cx*st,ut=X.oz+X.az*ot+X.cz*st;if(L()<.72)be(w,dt,O+.006+U*4e-4,ut,-Math.PI/2+y(L,-.3,.3),L()*6.3,y(L,-.25,.25),y(L,.075,.11),Lo(L).multiplyScalar(y(L,1,1.3)));else{const xt=L()<.5?new ue(y(L,.5,.62),y(L,.33,.42),y(L,.1,.15)):new ue(y(L,.32,.42),y(L,.2,.26),y(L,.08,.12));be(S,dt,O+.02,ut,-Math.PI/2+y(L,-.7,.7),L()*6.3,y(L,-.9,.9),y(L,.11,.16),xt)}}}})(uo,1,ln-.3,F0,y0,3)}const m0=[],ae=()=>{if(!m0.length)return;const q=Yt(31702974),L=new ct,H=Math.atan2(-De.ax,-De.az);for(let X=0;X<Math.round(1888*_);X++){const[Z,nt]=m0[X%m0.length];L.lerpVectors(Z,nt,y(q,.06,1));const[B,O]=ve(De,L.x,L.z),J=Math.min(.79+B,-.18-B,-O-.97),Y=Math.min(y(q,.122,.202),.83*J),at=(q()<.21?new ue(.117,.17,.072):new ue(.057,.094,.053)).multiplyScalar(y(q,.72,1.56)),ht=H+y(q,-1.3,1.3);Oo.set(y(q,.92,2.97),ht,y(q,-1.06,1.06),"YXZ"),J0.set(Y*y(q,1.46,1.87),Y,Y),d.add(K0.compose(L,Qo.setFromEuler(Oo),J0),at)}},fe=(q,L,H)=>{const X=q<0,Z=Yt(X?2363:2974),nt=Yt(X?29742363:23632974),B=(at,ht,rt)=>{const[et,U]=pt(De,at,q*ht);return new ct(et,rt,U)},O=[],J=(at,ht,rt,et=0)=>{T(at.x,at.y,at.z,ht.x,ht.y,ht.z,rt,rt*.72);for(let U=0;U<et;U++){const Q=at.clone().lerp(ht,(U+y(Z,.27,.99))/et),[lt,ot]=ve(De,Q.x,Q.z),st=lt>.301,dt=ot*q<1.048,ut=ot*q+y(Z,dt?-.185:-.121,.132),mt=!X&&Q.y<2.64&&!dt?Math.max(1.159,ut):ut,xt=lt+y(Z,-.087,.104),At=st?Q.y-y(Z,.05,.151):dt?Math.max(ho.gateway.top+.155-.145*(mt/.98)**2,Q.y+y(Z,.036,.104)+.065*Math.sin(8*ot)**4):Q.y+y(Z,-.108,.143),yt=B(st?y(Z,.32,.383):!X&&mt>1.19?Math.min(xt,-.03):xt,mt,At);T(Q.x,Q.y,Q.z,yt.x,yt.y,yt.z,.0034,.0014),O.push([Q,yt,Z()<.4&&yt.y>2.25])}return ht};if(X){const at=J(B(-.198,1.74,0),B(-.202,1.81,.52),.043),ht=J(at,B(-.216,1.762,.937),.031),rt=J(ht,B(-.213,1.32,1.32),.021),et=J(rt,B(-.223,1.22,1.87),.013),U=J(et,B(-.152,1.31,2.285),.011),Q=J(ht,B(-.224,1.914,1.56),.022),lt=J(Q,B(-.205,1.745,2.285),.013),ot=Yt(31702363),st=(gt,Dt,qt)=>{const vt=J(gt,B(y(ot,-.509,-.431),Dt,qt),.011);for(let St=0;St<8;St++){const zt=St*2.4+ot(),Bt=B(y(ot,-.611,-.376),Math.max(1.089,Dt+y(ot,.184,.342)*Math.cos(zt)),qt+y(ot,.174,.331)*Math.sin(zt)),Lt=gt.clone().lerp(vt,y(ot,.71,1));m0.push([Lt,J(Lt,Bt,.005)])}};st(rt,1.41,1.597),st(et,1.306,1.911),st(U,1.772,2.134),st(lt,2.254,2.112),st(Q,1.858,1.711),st(Q,2.276,1.473),st(Q,2.649,1.884),st(ht,2.115,1.034);const dt=J(at,B(-.291,2.11,.753),.023),ut=J(dt,B(-.32,2.387,1.052),.015),mt=J(ut,B(-.244,2.566,1.665),.011);st(ut,2.37,1.085),st(mt,2.535,1.637),st(lt,2.034,1.927),st(rt,1.706,1.551),J(lt,B(.05,1.376,2.37),.009,8),J(lt,B(.13,2.153,2.28),.008,7);const xt=J(U,B(.064,1.128,2.62),.01,6),At=J(xt,B(.241,1.462,2.435),.008,6);J(At,B(.277,1.124,2.205),.006,7),J(xt,B(-.021,1.345,2.712),.007,5);let yt=xt;for(const gt of[.932,.745,.556,.367,.178,-.011,-.2]){const Dt=ho.gateway.top+.08-.145*(gt/.98)**2;yt=J(yt,B(.187+.012*Math.sin(gt*6),gt,Dt+.009),.009,3),gt===.745&&J(yt,B(.383,.619,2.629),.004,3)}}else{const at=J(B(-.191,1.43,0),B(-.192,1.356,.72),.023),ht=J(at,B(-.193,1.536,1.53),.018),rt=J(ht,B(-.22,1.295,2.231),.013),et=J(rt,B(.005,1.16,2.555),.011,8);J(et,B(.091,1.167,2.353),.008,5),J(et,B(.015,1.576,2.68),.009,6);const U=J(et,B(.176,.924,2.516),.007,2),Q=J(U,B(.197,.705,2.567),.006,3);J(Q,B(.337,.34,2.65),.005,2),J(rt,B(-.122,1.77,2.448),.008,6),J(rt,B(.025,1.181,2.289),.007,6)}const Y=new ct;for(let at=0;at<L;at++){const[ht,rt]=O[at%O.length];Y.lerpVectors(ht,rt,y(nt,.195,1));const et=Je(nt,at%5?1:2).multiplyScalar(y(nt,.62,1.28)),[U,Q]=ve(De,Y.x,Y.z),lt=Math.abs(Q)<1.106&&U<.329,ot=lt?y(nt,.66,1.257):y(nt,.45,2.67);be(d,Y.x,Y.y,Y.z,ot,at*2.4,y(nt,-.39,.39),y(nt,.059,lt?.105:.128),et)}for(let at=0;at<H;at++){const[ht,rt,et]=O[at%O.length],U=et&&nt()<(X?.67:.48);Y.lerpVectors(ht,rt,y(nt,U?.78:.68,1));const Q=U?new ue(y(nt,.26,.55),y(nt,.012,.04),y(nt,.17,.38)):Je(nt,1).multiplyScalar(y(nt,.44,1));be(u,Y.x,Y.y,Y.z,nt()*6,nt()*6,nt()*6,y(nt,.021,U?.043:.05),Q)}},Ee=[];for(const q of o.climbers){const L=q.q[0]-q.p[0],H=q.q[1]-q.p[1],X=Math.hypot(L,H);if(X<1)continue;const Z=L/X,nt=H/X,[B,O]=pn(...q.p),J=B>29&&B<29.6&&O<-1.7&&O>-2.1,Y=q.p[0]===-184.28&&q.p[1]===9.32&&q.q[0]===-187.71&&q.q[1]===11.38;if(q.shadeHost){const st=co.climbers.find(St=>St.id==="np-bougainvillea-3"),[dt,ut]=st.at,mt=(St,zt,Bt)=>new ct(dt+Z*St+q.n[0]*Bt,zt,ut+nt*St+q.n[1]*Bt),xt=(St,zt,Bt)=>T(St.x,St.y,St.z,zt.x,zt.y,zt.z,Bt,.8*Bt),At=Yt(42205),yt=Yt(42204);let gt=mt(0,Ks-.05,.08);const Dt=mt(-.04,1.04,.41);xt(gt,Dt,.039),gt=Dt;const qt=st.from,vt=19;for(let St=0;St<=vt;St++){const zt=St/vt,Bt=qt+zt*(st.height-qt-.19),Lt=mt(.102*Math.sin(9*zt),Bt,.425+.028*Math.sin(19*zt));xt(gt,Lt,.037-.027*zt),gt=Lt;for(const Xt of[-1,1]){const ie=Ve.smoothstep(Bt,3.69,4.15),ce=Xt<0?.52:.58,je=Ve.lerp(ce,st.spread*.5-.11,ie),Be=y(At,-.12,.18),Ke=mt(Xt*y(At,.04,je*.57),Bt+Be,.49);xt(Lt,Ke,.012);const ze=Bt>3.7?.63:.23;for(let $e=0;$e<7;$e++){const a0=Math.min(.14+ie*.15,st.height-Bt-.03),f0=mt(Xt*y(At,.02,je),Bt+y(At,-.21,a0),y(At,.49,.8));xt(Ke,f0,.005);const i0=At()<ze;for(let p0=0;p0<Math.ceil(14*_);p0++){const w0=p0%4===0?Lt.clone().lerp(Ke,yt()):Ke.clone().lerp(f0,yt());be(d,w0.x,w0.y,w0.z,yt()*6,p0*2.4,yt()*6,y(yt,.082,.152),Je(yt,1)),i0&&p0%2===0&&(w0.lerp(f0,y(yt,.72,.97)),be(u,w0.x,w0.y,w0.z,yt()*6,p0*2.4,yt()*6,y(yt,.041,.069),Lo(yt)))}}}}}const at=q.shadeHost||Y||B>8&&B<26.1&&Math.abs(O)<2.3||J||q.hidden||Mh(q.p,q.q)||id(q.p,q.q)==="traced"?Ut():void 0,[ht,rt]=ve(Me,...q.p),et=Math.hypot(ht+3.384,rt-2.459)<.05&&Math.abs(X-17.1)<.05&&Math.abs(q.top-1.95)<.01,[U,Q]=ve(vo,...q.p),lt=Math.abs(U-1.205)<.02&&Math.abs(Q+1.261)<.02,ot=Math.max(1,Math.floor(X/3.2));for(let st=0;st<ot;st++){if(a()>.8&&q.base===void 0)continue;const dt=(st+.5)*(X/ot)+(q.base===void 0?y(a,-.6,.6):0),ut=q.base===void 0?y(a,1.4,2.6):X,mt=q.p[0]+Z*(q.stemAt??dt)+q.n[0]*.12,xt=q.p[1]+nt*(q.stemAt??dt)+q.n[1]*.12;if(s(mt,xt,.05))continue;const At=et&&st===0?Ut():void 0,yt=q.top===2.42&&q.base===1.65&&Math.abs(ve(De,...q.p)[0]-.16)<.001,gt=d.mats.length,Dt=u.mats.length,qt=yt?en([b,d.mats,d.cols,u.mats,u.cols]):void 0,vt=0;T(mt-q.n[0]*.06,vt,xt-q.n[1]*.06,mt-q.n[0]*.04,q.top*.7,xt-q.n[1]*.04,.045,.028);for(let zt=0;zt<2;zt++){const Bt=y(a,-.5,.5);a(),T(mt-q.n[0]*.04,q.top*.45,xt-q.n[1]*.04,mt+Z*Bt-q.n[0]*.03,q.top-y(a,.3,.6),xt+nt*Bt-q.n[1]*.03,.018,.01)}const St=Math.round(ut*62*_);for(let zt=0;zt<St;zt++){const Bt=y(a,-.5,.5)*ut,Lt=Math.pow(a(),.7),Xt=q.top+.2-Lt*(q.base===void 0?Math.min(2.4,q.top*.85):q.top-q.base)*(.55+.45*Math.cos(Bt*1.4));if(Xt<.25)continue;const ie=.08+y(a,0,.3)*(1-Lt*.6)+(Xt>q.top-.25?y(a,-.35,.05):0),ce=y(a,.14,.26),je=a(),Be=Math.round(y(a,14,26)),Ke=Lo(a);je<.25&&Ke.setRGB(y(a,.42,.55),y(a,.01,.03),y(a,.08,.14));for(let ze=0;ze<Be+14;ze++){const $e=y(a,-1,1)*ce,a0=y(a,-1,.6)*ce,f0=y(a,-.4,1)*ce;let i0=q.p[0]+Z*(dt+Bt+$e)+q.n[0]*(ie+f0);const p0=Xt+a0;let w0=q.p[1]+nt*(dt+Bt+$e)+q.n[1]*(ie+f0);if(p0<.15||s(i0,w0,-.05)&&p0<2)continue;if(q.copingTop!==void 0&&p0<q.copingTop+.13){const X0=ie+f0-.15,io=(Math.hypot(X0,.05)-X0)/2;i0+=q.n[0]*io,w0+=q.n[1]*io}const W0=lt&&ve(vo,i0,w0)[0]<1.99?en([d.mats,d.cols,u.mats,u.cols]):void 0;if(ze<Be){const X0=Ke.clone().multiplyScalar(y(a,.8,1.15));be(u,i0,p0,w0,a()*6,a()*6,a()*6,y(a,.045,.07),X0)}else be(d,i0,p0,w0,a()*6,a()*6,a()*6,y(a,.08,.12),Je(a,1));W0==null||W0()}}if(qt){const zt=d.mats.length-gt,Bt=u.mats.length-Dt;qt(),fe(Math.sign(ve(De,...q.p)[1]),zt,Bt)}for(const zt of[1.2,2,2.8]){if(q.base!==void 0||zt>q.top-.15||zt<vt+.3)continue;const Bt=q.p[0]+Z*dt+q.n[0]*.035,Lt=q.p[1]+nt*dt+q.n[1]*.035,[Xt,ie]=ve(xe,Bt,Lt),ce=Math.abs(Z*xe.ax+nt*xe.az)*(ut/2+.2);ie>1.5&&ie<2.6&&Xt+ce>26.8&&Xt-ce<31.1||x.obox(Bt,Lt,Z,nt,ut+.4,.008,zt-.004,zt+.004)}At==null||At(),I.push({x:mt,z:xt,kind:"cicada"})}if(et){const st=Yt(2203),dt=Yt(22033),ut=Math.atan2(q.n[0],q.n[1]),mt=(xt,At,yt,gt=!1)=>{const Dt=Nt(xt.map(([vt,St],zt)=>{const[Bt,Lt]=ve(Me,q.p[0]+Z*vt+q.n[0]*.094,q.p[1]+nt*vt+q.n[1]*.094);return[Bt,Lt,St,At*.79**zt]})),qt=xt[0][0]>2.5;for(let vt=yt;vt<xt.length;vt++)for(let St=0;St<4;St++){const zt=Dt.getPoint((vt-1+(St+.85)/4)/(xt.length-1)),Bt=(St%2?-1:1)*y(dt,.041,.133),Lt=y(dt,.014,.06),Xt=zt.clone().add(new ct(Z*Bt+q.n[0]*Lt,y(dt,-.17,.08),nt*Bt+q.n[1]*Lt));T(zt.x,zt.y,zt.z,Xt.x,Xt.y,Xt.z,.005,.0018,P);for(let ie=0;ie<Math.round(17*_);ie++){const{x:ce,y:je,z:Be}=zt.clone().lerp(Xt,st());gt&&ie%5===0&&be(u,ce,je,Be,st()*6,st()*6,st()*6,.051,Lo(st));const Ke=ie%3?2.68:.42;be(d,ce,je,Be,Ke+y(st,-.24,.24),ut+y(st,-.42,.42),y(st,-1.18,1.18),y(st,.094,qt?.188:.158),Je(st,1).multiplyScalar(y(st,.21,qt?.57:.76)))}}};mt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),mt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),mt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),mt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),mt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),mt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),mt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),mt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),mt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),mt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),mt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),mt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(at==null||at(),Y)for(const st of[1,-1]){const dt=st<0,ut=dt?"np-bougainvillea-1":"np-bougainvillea-2",mt=co.climbers.find(zt=>zt.id===ut),[xt,At]=mt.at,yt=Yt(ps(ut)),gt=Yt(ps(ut+"-leaves")),Dt=(zt,Bt,Lt)=>new ct(xt+Z*st*zt+q.n[0]*Lt,Bt,At+nt*st*zt+q.n[1]*Lt),qt=(zt,Bt,Lt)=>T(zt.x,zt.y,zt.z,Bt.x,Bt.y,Bt.z,Lt,.78*Lt);let vt=Dt(0,Po-.04,.108);const St=22;for(let zt=0;zt<St;zt++){const Bt=.58+(mt.height-.72)*zt/(St-1);if(Bt<Po+.32)continue;const Lt=Bt>2.67&&Bt<3.98,Xt=Lt?(dt?.024:-.114)+.018*Math.sin(zt*1.44):.095+.05*Math.sin(zt*.81),ie=Dt(Xt,Bt,.12+.02*Math.cos(zt));if(qt(vt,ie,.038-.025*zt/St),vt=ie,Lt){Ee.push({joint:ie,side:st,node:Dt});continue}const ce=Bt>3.98,je=ce?dt?.98:.85:.52,Be=Dt(y(yt,.08,je*.67),Bt+.05,ce?.35:.28);qt(ie,Be,.011);const Ke=Bt>(dt?3.9:3.1)||Bt>1.7&&yt()<.19;for(let ze=0;ze<(ce?28:14);ze++){const $e=Dt(y(yt,.03,je),Bt+y(yt,-.17,ce?.23:.14),ce?y(yt,.46,.82):y(yt,.32,.67));qt(Be,$e,.004);for(let a0=0;a0<Math.ceil(10*_);a0++){const f0=Be.clone().lerp($e,gt());if(be(d,f0.x,f0.y,f0.z,gt()*6,gt()*6,gt()*6,y(gt,.075,.124),Je(gt,1)),Ke&&a0%2===0){const i0=Be.clone().lerp($e,y(gt,.72,1));be(u,i0.x,i0.y,i0.z,gt()*6,gt()*6,gt()*6,y(gt,.044,.061),Lo(gt))}}}}}}const Pe=(q,L,H,X,Z)=>{const nt=q===-168.46&&L===11.7&&!sc(q,L);if(!nt&&s(q,L,.3))return;const B=Yt(Math.round(q*1009+L*1709)),O=Yt(Math.round(L*1777+q*379)),J=new ct(q+y(B,-.14,.14),H*.49,L+y(B,-.14,.14)),Y=q===-193.2&&L===20.6?Po-.04:nt?-.02:0;T(q,Y,L,J.x,J.y,J.z,.16,.11);const at=Z?6:5;for(let ht=0;ht<=at;ht++){const rt=ht*2*Math.PI/at+y(B,-.25,.25),et=ht===at?0:X*y(B,.36,.52),U=new ct(q+Math.cos(rt)*et,H*(ht===at?.87:y(B,.65,.78)),L+Math.sin(rt)*et);nt&&(U.y=4.56+.42*(U.y-4.56)),T(J.x,J.y,J.z,U.x,U.y,U.z,.084,.043);for(let Q=0;Q<6;Q++){const lt=rt+Q*2.4,ot=X*y(B,.11,.27),st=U.clone().add(new ct(ot*Math.cos(lt),X*y(B,-.025,.21),ot*Math.sin(lt)));T(U.x,U.y,U.z,st.x,st.y,st.z,.034,.012);const dt=X*y(B,.14,.21);D(st.x,st.y,st.z,dt*(nt?.68:.82),nt?.71:.84);for(let ut=0;ut<18;ut++){const mt=ut*2.4+lt,xt=(ut+.5)/9-1,At=Math.sqrt(1-xt*xt),yt=new ct(Math.cos(mt)*At,xt*.84,Math.sin(mt)*At).multiplyScalar(dt),gt=st.clone().addScaledVector(yt,.53),Dt=st.clone().add(yt);nt&&(Dt.y-=.19*At*At),T(st.x,st.y,st.z,Dt.x,Dt.y,Dt.z,.011,.004);for(let qt=0;qt<Math.ceil(6+6*_);qt++){const vt=Dt.clone().lerp(gt,O()*.42);be(d,vt.x,vt.y,vt.z,y(O,.55,2.25),Math.PI/2-mt+y(O,-1.35,1.35),y(O,-.75,.75),y(O,.1,.18),nt?Je(O,2).multiplyScalar(1.28):Je(O,Q%3===0?2:0))}}}}j.push({x:q,z:L,r:.3}),I.push({x:q,z:L,kind:"cicada"})},Ge=(q,L,H,X,Z)=>{const nt=Yt(Math.round(q*1009+L*1709)),B=Yt(Math.round(L*1777+q*379)),O=(et,U,Q,lt)=>T(et.x,et.y,et.z,U.x,U.y,U.z,Q,lt,P),J=new ct(q,0,L),Y=new ct(q+Z[0],H*.4,L+Z[1]),at=J.clone().lerp(Y,.5).add(new ct(-Z[0]*.12,0,-Z[1]*.12));O(J,at,.17,.145),O(at,Y,.145,.125);const ht=(et,U,Q,lt,ot)=>{const st=Je(B,ot?0:2).multiplyScalar(1.4);be(g,et.x,et.y,et.z,Q,U,y(B,-.45,.45),lt*y(B,.85,1.25),st)},rt=7;for(let et=0;et<rt;et++){const U=et===rt-1,Q=et*2*Math.PI/(rt-1)+y(nt,-.25,.25),lt=(dt,ut,mt=Q)=>new ct(Y.x+Math.cos(mt)*dt*X,ut*H,Y.z+Math.sin(mt)*dt*X),ot=lt(U?.05:.2,y(nt,.56,.61)),st=lt(U?.1:y(nt,.42,.5),y(nt,.72,.8));O(Y,ot,.082,.056),O(ot,st,.056,.032);for(let dt=0;dt<7;dt++){const ut=Q+(U?dt*.9:(dt-3)*.23)+y(nt,-.1,.1),mt=U?y(nt,.12,.4):dt%2?y(nt,.52,.72):y(nt,.74,.93),xt=lt(mt,.97-.4*mt*mt+y(nt,-.07,.06),ut),At=ot.clone().lerp(st,y(nt,.45,1)),yt=At.clone().lerp(xt,.55).add(new ct(0,.05*H,0));O(At,yt,.024,.015),O(yt,xt,.015,.006);const gt=Math.ceil(10+8*_);for(let Dt=0;Dt<gt;Dt++){const qt=Math.sqrt((Dt+.5)/gt),vt=qt<.5?At.clone().lerp(yt,qt*2):yt.clone().lerp(xt,qt*2-1);ht(vt,-Math.PI/2-ut+y(B,-1.5,1.5)*(1.25-.6*qt),y(B,-.55,.3)-.4*qt,1.55,Dt%3===0)}}}j.push({x:q,z:L,r:.3}),I.push({x:q,z:L,kind:"cicada"})},_e=(q,L,H)=>{const X=q+y(a,-.4,.4),Z=L+y(a,-.4,.4);T(q,0,L,X,H,Z,.26,.2,A),T(X,H-.6,Z,X,H+.15,Z,.3,.34,A);const nt=26;for(let B=0;B<nt;B++){const O=B%3===0,J=O?y(a,.35,.75):y(a,-.45,.1),Y=B*2.399+a()*.25;be(c,X,H+(O?.12:0),Z,J,Y,y(a,-.15,.15),(O?.75:1)*y(a,.9,1.15),Je(a,2))}j.push({x:q,z:L,r:.35})},Te=(q,L,H)=>{T(q,0,L,q,H*.3,L,.12,.1);const X=new Ro(.06,.5,H-.7,10,6),Z=X.getAttribute("position");for(let B=0;B<Z.count;B++){const O=Z.getY(B)/(H-.7)+.5,J=Math.sin(Math.min(1,(1-O)*1.25)*Math.PI*.5)*.5+.04,Y=Math.atan2(Z.getZ(B),Z.getX(B)),at=J*(.9+.15*Math.sin(Y*5+O*9));Z.setXYZ(B,Math.cos(Y)*at,Z.getY(B),Math.sin(Y)*at)}X.computeVertexNormals(),X.translate(q,.7+(H-.7)/2,L),h.push(X);const nt=Math.round(1700*_);for(let B=0;B<nt;B++){const O=a(),J=.6+O*(H-.6),Y=.55*Math.sin(Math.min(1,(1-O)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,at=a()*Math.PI*2;be(l,q+Math.cos(at)*Y,J,L+Math.sin(at)*Y,y(a,-1.2,0),at+Math.PI/2,y(a,-.5,.5),y(a,.13,.18),Je(a,1))}},[Ce,He]=pt(Me,-2.93,-.24);if(!s(Ce,He,.3)){const q=Yt(22031),L=Y=>{const at=Nt(Y),ht=P[P.length-1],{radialSegments:rt,tubularSegments:et}=ht.parameters,U=ht.getAttribute("position"),Q=U.count-rt-1,lt=new mo,ot=[];for(let st=1;st<rt-1;st++)ot.push(0,st+1,st);return lt.setFromPoints(Array.from({length:rt},(st,dt)=>new ct().fromBufferAttribute(U,Q+dt))),lt.setIndex(ot),lt.computeVertexNormals(),P.push(lt),{limb:at,steps:et,tube:ht}},{tube:H}=L([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),X=H.getAttribute("position"),Z=H.getAttribute("normal"),nt=H.getAttribute("uv");for(let Y=0;Y<X.count;Y++){const at=X.getY(Y),ht=Z.getX(Y),rt=Z.getZ(Y),et=ht*Me.cx+rt*Me.cz,U=ht*Me.ax+rt*Me.az;if(nt.setXY(Y,-2+.112*U,.112*et),at<=.01||at>=1.95)continue;const Q=(st,dt)=>1-Ve.smoothstep(Math.abs(at-st),0,dt),lt=.025*Q(.68,.66)-.017*Q(1.42,.49),ot=.021*Q(.11,.21)+.009*Q(.79,.17)+(.009+.021*Math.max(0,U+.35*et))*Q(1.26,.24)+.012*Q(1.8,.15);X.setXYZ(Y,X.getX(Y)+ht*ot+Me.cx*lt,at,X.getZ(Y)+rt*ot+Me.cz*lt)}L([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),L([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),L([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),L([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const B=Yt(22034),O=new ct,J=(Y,at,ht)=>{const{limb:rt,steps:et}=L([Y,at,ht]),U=[];for(let lt=0;lt<11;lt++){const ot=rt.getPointAt(1-Math.floor((10-lt)/2)/et),st=lt*2.4+q(),dt=y(q,.083,.235),ut=ot.clone().add(new ct(dt*Math.sin(st),y(q,-.08,.2),dt*Math.cos(st)));T(ot.x,ot.y,ot.z,ut.x,ut.y,ut.z,.009,.003,P),U.push([ot,ut])}const Q=Math.round(162*_)+Math.round(59*_);for(let lt=0;lt<Q;lt++){const[ot,st]=U[lt%U.length];O.lerpVectors(ot,st,y(B,.56,1));const dt=Math.atan2(st.x-ot.x,st.z-ot.z)+2.4*Math.floor(lt/U.length),ut=Ve.smoothstep(O.y,2.58,3.32),mt=Je(B,1).multiplyScalar(y(B,.24,.55)+.19*ut);mt.r*=1.1,mt.b*=1.94,be(d,O.x,O.y,O.z,y(B,.9,2.67),dt,y(B,-.72,.72),y(B,.13,.222),mt)}};J([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),J([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),J([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),J([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),J([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),J([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),J([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),J([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),J([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),J([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}Pe(-149.3,37,4.6,2.6,!0),Pe(-147.2,42.8,4.2,2.4,!0),Pe(-168.46,11.7,6,3.4,!1),Pe(-163,15.9,5.2,3,!1);{const H=25*Math.PI/180,X=(B,O,J)=>new ct(-175.35+B*Math.cos(H)+J*Math.sin(H),Ks+O,7-B*Math.sin(H)+J*Math.cos(H)),Z=(B,O=!1)=>{const J=B.map(([mt,xt,At])=>X(mt,xt,At)),Y=J.length-1,at=24,ht=[],rt=[],et=new ct,U=new ct(0,1,0),Q=(mt,xt,At,yt,gt=!1)=>{const Dt=new ct(1,0,0).cross(xt).normalize(),qt=xt.clone().cross(Dt),vt=ht.length;for(let St=0;St<at;St++){const zt=2*Math.PI*St/at,Bt=zt+.24*yt+.09*Math.sin(3*yt);et.copy(qt).multiplyScalar(Math.cos(zt)).addScaledVector(Dt,Math.sin(zt));const Lt=Math.pow(.5+.5*Math.cos(7*Bt+Math.sin(3*zt)),4),Xt=Math.hypot(2.65*Math.sin(.5*(zt-1.25-.42*Math.sin(yt))),4.3*(yt-Y*.62)),ie=.16*(1-Ve.smoothstep(Xt,.05,.59)),ce=.037*Math.sin(3*Bt)+.023*Math.sin(5*Bt+.8),je=O?(1-Ve.smoothstep(yt,.12,.97))*(.14+.105*Math.cos(5*Bt)):0,Be=O?0:Ve.smoothstep(yt,Y-.95,Y-.1)*(1-Ve.smoothstep(yt,Y+.22,Y+.75))*(.36+.115*Math.sin(4*zt+J[Y].x)+.08*Math.cos(7*Bt))*Math.max(0,1+Math.min(0,et.z)*3),Ke=At*((gt?1:.935+ce-.128*Lt-ie)+je+Be);if(ht.push(mt.clone().addScaledVector(et,Ke)),!vt)continue;const ze=vt+St,$e=vt+(St+1)%at;rt.push(ze-at,ze,$e,ze-at,$e,$e-at)}};for(let mt=0;mt<=Y*6;mt++){const xt=mt/6,At=Math.min(Y-1,Math.floor(xt)),yt=J[At].clone().lerp(J[At+1],xt-At),gt=J[At+1].clone().sub(J[At]).normalize();mt===Y*6?gt.copy(U):At>0&&mt%6===0&&gt.add(J[At].clone().sub(J[At-1]).normalize()).normalize();const Dt=Ve.lerp(B[At][3],B[At+1][3],xt-At);Q(yt,gt,Dt,xt)}const lt=J[Y],ot=B[Y][3],st=(mt,xt)=>Q(lt.clone().addScaledVector(U,mt*ot),U,xt*ot,Y+mt,!0);O?(st(.45,.835),st(.86,.49)):(st(.38,.9),st(.7,.71),st(.77,.59),st(.69,.49));const dt=new mo().setFromPoints(ht);dt.setIndex(rt),dt.computeVertexNormals(),b.push(dt);const ut=(mt,xt)=>{const At=new mo().setFromPoints(mt),yt=[];for(let gt=1;gt<at-1;gt++)yt.push(0,xt?gt:gt+1,xt?gt+1:gt);return At.setIndex(yt),At.computeVertexNormals(),At};if(b.push(ut(ht.slice(0,at),!0)),(O?b:Rt).push(ut(ht.slice(-at),!1)),!O&&ot>.12){const mt=lt.x<-175.35,xt=new ct(mt?-.62:.37,mt?.04:.21,1).normalize(),At=lt.clone().lerp(J[Y-1],mt?.28:.13),yt=At.clone().addScaledVector(xt,1.59*ot),gt=yt.clone().addScaledVector(xt,.13*ot);T(At.x,At.y,At.z,yt.x,yt.y,yt.z,.86*ot,.61*ot),T(yt.x,yt.y,yt.z,gt.x,gt.y,gt.z,.61*ot,.44*ot);const Dt=new Rl(.53*ot,14);Dt.applyQuaternion(new Tn().setFromUnitVectors(new ct(0,0,1),xt));const qt=yt.clone().addScaledVector(xt,.09*ot);Rt.push(Dt.translate(qt.x,qt.y,qt.z))}};Z([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),Z([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),Z([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),Z([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),Z([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const nt=Yt(122205);for(const[B,O,J,Y]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const at=X(B,O,J);for(let ht=0;ht<16;ht++){const rt=ht*2.4;be(d,at.x+Y*.68*Math.cos(rt),at.y+Y*.68,at.z+Y*.68*Math.sin(rt),y(nt,.2,1.4),rt,0,y(nt,.07,.14),Je(nt,2))}}j.push({x:-175.35,z:7,r:.3}),I.push({x:-175.35,z:7,kind:"cicada"})}Pe(-158.37,62.56,4,2.2,!0),Pe(-139,47,5,3,!1),Pe(-166.5,79.7,4.2,2.4,!0);const Ne=Ut();_e(-188.4,75.6,9),Ne();for(const[q,L,H]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171.4,92.24,10.5],[-152,90,12]]){const X=Vf(q,L)?Ut():void 0;_e(q,L,H),X==null||X()}const Qe=Ut();_e(-190,12,10),Te(-187.5,22,9),Te(-187,18,8.5),Qe(),Pe(-193.2,20.6,5.7,3.6,!1);for(const[q,L,H]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Te(q,L,H);const Pt=(q,L,H)=>{for(let Z=0;Z<34;Z++){const nt=Z/34,B=.15+nt*1.15,O=new ue(y(a,.1,.14),y(a,.2,.25),y(a,.15,.19));be(f,q,.04,L,-B,Z*2.399+a()*.2,0,H*(1.05-nt*.45)*y(a,.9,1.1),O)}j.push({x:q,z:L,r:.35*H+.2})},Jt=new mo;{const q=[],L=[],H=[],X=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],Z=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const nt of[-1,1]){let B=-1;for(let O=0;O<X.length;O++){const J=X[O],Y=nt<0?O===4||O===8:O===6||O===9;for(const at of Y?[-1,1]:[0]){const ht=q.length/3;for(const rt of[0,.48,1]){const et=nt*rt,U=et*Z[O],Q=J*(1-J),lt=J+Q*rt*.18+at*rt*rt*.014,ot=.39*J*J*J+Q*(.23*rt*rt+.07*et*Math.sin(19*J))+.014*at*rt*rt+.007*(1-rt)*J;q.push(U,lt,ot),L.push(2.5+.5*et,J)}if(B>=0&&at!==1)for(let rt=0;rt<2;rt++){const et=B+rt,U=ht+rt;nt>0?H.push(et,et+1,U,U,et+1,U+1):H.push(et,U,et+1,U,U+1,et+1)}B=ht}}}Jt.setAttribute("position",new _0(q,3)),Jt.setAttribute("uv",new _0(L,2)),Jt.setIndex(H),Jt.computeVertexNormals(),Jt.computeBoundingSphere(),Jt.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const ye=new oo(Jt,t.leaves),Ie=[],ge=(q,L,H=1,X=!1)=>{X&&Ie.push([q,L]);for(let Z=0;Z<12;Z++){const nt=a()*6.3,B=y(a,.1,.6);if(X){const O=y(a,-.3,.3),J=y(a,.5,.75)*H,Y=Je(a,0),at=Z/11,ht=.29*B+.42*at,rt=(.73-.45*at+.19*O)*H*(q===-178.87?1:.77),et=Math.sin(ht)*rt,U=q+Math.sin(nt)*et,Q=Math.cos(ht)*rt,lt=L+Math.cos(nt)*et;if(T(q,0,L,U,Q,lt,.012*H,.005*H),be(f,q,.01,L,ht+.11,nt,0,rt*.75,Y.clone().lerp(new ue(.18,.13,.045),at).multiplyScalar(.68)),Z===7||Z===10)continue;Oo.set(ht+.65*at*at,nt+1.5*O,O,"YXZ"),J0.set(.49+.16*at,.69-.33*at,.19+.58*at).multiplyScalar(J);const ot=new ue(.37,.43,.23).lerp(new ue(.51,.45,.16),at);ye.add(K0.compose(Go.set(U,Q,lt),Qo.setFromEuler(Oo),J0),Y.lerp(ot,.81).multiplyScalar(.87+O));continue}T(q,0,L,q+Math.sin(nt)*Math.sin(B)*.5*H,Math.cos(B)*.5*H,L+Math.cos(nt)*Math.sin(B)*.5*H,.012*H,.01*H),be(f,q+Math.sin(nt)*Math.sin(B)*.5*H,Math.cos(B)*.5*H,L+Math.cos(nt)*Math.sin(B)*.5*H,-B-.2,nt,y(a,-.3,.3),y(a,.5,.75)*H,Je(a,0))}for(let Z=0;Z<4;Z++){const nt=q+y(a,-.25,.25),B=y(a,.85,1.1)*H,O=L+y(a,-.25,.25);T(q,0,L,nt,B,O,.009*H,.005*H),be(v,nt,B,O,0,a()*6,1.4,.06,new ue(.8,.28,.03))}j.push({x:q,z:L,r:.4})},ke=Ut();_e(-169.9,11.6,5.4),ke();const Xe=Ut();_e(-169.7,28.4,4.3),Xe(),ge(-178.87,26.5,2.4,!0),ge(-178.15,26.19,2.1,!0);const g0=Ut();ge(-172.2,28.4),g0(),Pt(-178,28.1,.75);const n0=Ut();Pt(-183.1,12.5,.9),n0(),Pt(-169.4,12.2,.7);const b0=(q,L)=>.75*Math.max(0,Math.abs(q)-.27)+.625*Math.max(0,L-1.28),t0=(q,L,H,X,Z,nt,B=0,O=0,J=!1)=>{const Y=Math.hypot(H-q,X-L),at=(H-q)/Y,ht=(X-L)/Y,rt=new Ho(Y-B,Z-.08,nt-.1,1,J?2:1,J?3:1);if(J){const U=rt.getAttribute("position");for(let Q=0;Q<U.count;Q++){const lt=Math.abs(U.getZ(Q));U.getY(Q)===0&&U.setY(Q,.6),lt<.3&&U.setZ(Q,Math.sign(U.getZ(Q))*.27),U.getX(Q)<0&&U.setX(Q,-Y/2+b0(U.getZ(Q),U.getY(Q)+(Z-.08)/2))}rt.computeVertexNormals()}if(O>0){const U=rt.getAttribute("position");for(let Q=0;Q<U.count;Q++)U.getX(Q)<0&&U.setX(Q,U.getX(Q)+O)}rt.rotateY(-Math.atan2(ht,at)),rt.translate((q+H-B*at)/2,(Z-.08)/2,(L+X-B*ht)/2),h.push(rt);const et=Math.round(Y*nt*260*_);for(let U=0;U<et;U++){const Q=y(a,0,Y-B),lt=a();let ot=y(a,-.5,.5)*nt,st=y(a,.05,Z);lt<.4?st=Z+y(a,-.04,.02):ot=(lt<.7?-.5:.5)*nt+y(a,-.03,.03);let dt=Q;J&&Q<.45&&(dt=.115+Q*(.45-.115)/.45,st=Math.min(st,Z-.083),ot=Ve.clamp(ot,-.347,.347));const ut=Q<O?en([l.mats,l.cols]):void 0;be(l,q+at*dt-ht*ot,st,L+ht*dt+at*ot,y(a,-1.5,1.5),a()*6.3,y(a,-1,1),.07*y(a,.8,1.2),Je(a,1)),ut==null||ut()}for(let U=.3;U<Y-B;U+=.6)j.push({x:q+at*U,z:L+ht*U,r:nt*.5+.05})};for(const[q,L,H]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const X=q<=.2?Ut(!0):void 0,Z=q===3.1?4.75-q:0;t0(...pt(v0,q,1.23),...pt(v0,L,1.23),H,.59,0,Z);for(let nt=q+.28;nt<L;nt+=.47){const[B,O]=pt(v0,nt,1.11),J=nt<q+Z?Ut(!0):void 0;W(B,H-.1,O,.24,95,0,d,.072,{col:()=>new ue(.36,.45,.84),frac:.24,sc:v,size:.043}),J==null||J()}X==null||X()}{const q=Yt(22862540),L=new Ho(2,2,2,27,9,6).toNonIndexed(),H=L.getAttribute("position");for(let ut=0;ut<H.count;ut++){const mt=H.getX(ut),xt=H.getY(ut),At=H.getZ(ut),yt=Ve.smoothstep(xt,.35,1),gt=1-Ve.smoothstep(mt,-1,-.74),Dt=1.63+1.49*mt+gt*(.093*At*At+.06*yt),qt=Ve.smoothstep(Dt,2.02,3.1),vt=1.29-.15*gt+.044*Math.sin(Dt*5+At)+.024*Math.cos(13*Dt-At)-.047*At*At,St=Ve.lerp(vt,1.46,qt),zt=xt===-1?-.01:.24+(St-.24)*(.5+.5*xt),Bt=Ve.clamp(.235+.2*Dt,.425,.835),Lt=1-Ve.smoothstep(zt-Bt,.03,.35),Xt=1.284+At*(.235-.042*yt-.046*gt)+.013*Math.sin(9*Dt+xt),ie=Ve.lerp(Xt,1.23+.245*At,qt),ce=Ve.lerp(ie,.984+.009*Math.sin(13*Dt),Lt*Math.max(0,-At)),[je,Be]=pt(v0,Dt,ce);H.setXYZ(ut,je,zt,Be)}L.computeVertexNormals(),h.push(L);const X=new ct,Z=new ct,nt=new ct,B=new ct,O=new ct,J=new ct,Y=new ct,at=new H0,ht=new ct,rt=new ct,et=Yt(25402286),U=Yt(22862541),Q=new Pn(X,Z,nt);for(let ut=0;ut<H.count;ut+=3){X.fromBufferAttribute(H,ut),Z.fromBufferAttribute(H,ut+1),nt.fromBufferAttribute(H,ut+2),Q.getNormal(B);const mt=-B.x*v0.cx-B.z*v0.cz,xt=-B.x*v0.ax-B.z*v0.az,At=Math.max(.08,mt,xt*1.52,B.y*.55),yt=Math.floor(685*Math.sqrt(_)*Q.getArea()*At+q());for(let gt=0;gt<yt;gt++){Y.lerpVectors(X,Z,q()).lerp(nt,1-Math.sqrt(q()));const[Dt,qt]=ve(v0,Y.x,Y.z);if(Y.y<Math.min(.87,Math.max(.45,.26+.2*Dt)))continue;J.set(0,1,0),Math.abs(B.y)>.94&&J.set(1,0,0),J.cross(B).normalize().applyAxisAngle(B,et()*Math.PI);const vt=Ve.smoothstep(Y.y,.58,1.37),St=Ve.smoothstep(Dt,2.16,3.1),zt=Ve.smoothstep(Dt,.31,2.95)*(.36+.64*vt),Bt=Je(et,et()<.26+.55*zt?2:1).multiplyScalar((y(et,.86,1.51)+.28*vt)*(1+.19*zt));Bt.r*=1+.28*vt+.21*zt,Bt.b*=1-.14*vt-.17*zt;for(const Lt of[-1,1]){O.copy(J).multiplyScalar(Lt).addScaledVector(B,y(et,.27,.83)),O.y+=y(et,-.21,.16)+.25*vt,O.normalize(),ht.crossVectors(O,B).normalize().applyAxisAngle(O,y(et,-.62,.62)),at.makeBasis(ht,O,rt.crossVectors(ht,O));const Xt=.89*(qt-.921);at.scale(rt.setScalar(Math.min(Xt,y(et,.049-.01*St,.09-.025*St)))).setPosition(Y),l.add(at,Bt.clone().multiplyScalar(y(et,.79,1.18)))}if(Y.y>1.01&&qt<1.26&&U()<.031){const Lt=new ue(.35,.48,.91).multiplyScalar(y(U,.81,1.13));for(let Xt=0;Xt<4;Xt++)be(v,Y.x,Y.y,Y.z,U()*6,Xt*2.4,U()*6,y(U,.024,.043),Lt)}}}const lt=new Ho(2,2,2,20,9,5).toNonIndexed(),ot=lt.getAttribute("position");for(let ut=0;ut<ot.count;ut++){const mt=ot.getX(ut),xt=ot.getY(ut),At=ot.getZ(ut),yt=4.033+.941*mt,gt=Ve.smoothstep(yt,3.1,3.44),Dt=Ve.smoothstep(yt,3.77,4.38),qt=Dt*Math.sin(Math.PI*Ve.clamp((yt-3.77)/1.31,0,1)),vt=At*At*Ve.smoothstep(xt,.48,1),zt=.588+(1.46+gt*(.029+.019*Math.sin(yt*9+At)-.043*vt)+qt*(.21-.109*vt+.016*Math.cos(21*yt))-.588)*(.5+.5*xt),Bt=Ve.smoothstep(zt,.845,1.22),Xt=1.23+(.245+gt*(.009*Math.sin(yt*11+xt)-.046*vt)+qt*(.02-.08*xt*xt))*At+gt*(.042-.018*Dt)*(1-Bt),[ie,ce]=pt(v0,yt,Xt);ot.setXYZ(ut,ie,zt,ce)}lt.computeVertexNormals(),h.push(lt);const st=Yt(22862544),dt=Yt(22862555);for(let ut=0;ut<ot.count;ut+=3){Q.setFromAttributeAndIndices(ot,ut,ut+1,ut+2),Q.getNormal(B);const mt=-B.x*v0.cx-B.z*v0.cz,xt=Math.max(0,mt,B.y*.36),At=Math.floor(1990*Math.sqrt(_)*Q.getArea()*xt+st());for(let yt=0;yt<At;yt++){Y.lerpVectors(X,Z,st()).lerp(nt,1-Math.sqrt(st()));const[gt,Dt]=ve(v0,Y.x,Y.z);if(Y.y<.865)continue;const qt=Ve.smoothstep(gt,3.82,4.49),vt=y(st,.042,.067)+qt*y(st,.009,.032),St=Math.min(vt,.88*(5.02-gt),.88*(Dt-.922));if(St<.029)continue;J.set(0,1,0),Math.abs(B.y)>.94&&J.set(1,0,0),J.cross(B).normalize().applyAxisAngle(B,st()*6.28),O.copy(J).addScaledVector(B,y(st,.36,1.12)),O.y+=y(st,-.17,.56),O.normalize(),ht.crossVectors(O,B).normalize().applyAxisAngle(O,y(st,-.58,.58)),at.makeBasis(ht,O,rt.crossVectors(ht,O)),at.scale(rt.setScalar(St)).setPosition(Y);const zt=Ve.smoothstep(Y.y,.86,1.45),Bt=Ve.smoothstep(gt+.055*Math.sin(18*Y.y),4.13,4.97),Lt=Je(st,st()<.81-.19*qt?2:0);Lt.r*=1.31+.19*zt-.09*qt,Lt.b*=.78-.09*zt+.12*qt,Lt.multiplyScalar((y(st,.94,1.82)+zt*.42)*(.8+.2*zt)*(1-.35*Bt)),l.add(at,Lt),mt>.55&&dt()<qt*(.13+.32*Bt)*zt&&(O.applyAxisAngle(B,y(dt,1.45,3.17)),ht.crossVectors(O,B).normalize(),at.makeBasis(ht,O,rt.crossVectors(ht,O)),at.scale(rt.setScalar(St*y(dt,.72,.98))).setPosition(Y),l.add(at,Lt.multiplyScalar(y(dt,1.15,1.45))))}}}const M0=q=>.091+.51*Ve.smoothstep(q,2.02,4.04),z0=Yt(31702363),V0=[],E0=new oo(new mo,t.leaves),G0=new oo(E0.geo,t.leaves),$o=(q,L,H,X,Z)=>{const nt=Math.sin(17*q.x+11*q.y-6*q.z)*Math.cos(9*q.z+13*q.y),B=Ve.smoothstep(.54*H-.46*nt,.31,.91),O=X?new ue(.083,.117,.068):new ue(.068,.093,.045);if(L?O.lerp(X?new ue(.222,.272,.108):new ue(.184,.213,.076),.49+.34*H+.15*nt):(O.lerp(X?new ue(.135,.147,.071):new ue(.099,.102,.048),B),H<.17&&O.multiplyScalar(.66)),Z!==void 0){const J=Ve.smoothstep(Z,.012,.059),Y=(L?.79:.51)+(L?.38:.71)*J;O.r*=Y*(.88+.12*J),O.g*=Y,O.b*=Y*(1.17-.17*J)}return O.multiplyScalar(.61+.74*H+.15*nt)},Io=q=>Ve.smoothstep(Math.sin(13*q.x-8*q.z+9*q.y)*Math.cos(12*q.y+7*q.z)+.41*Math.cos(24*q.z-15*q.x-17*q.y)+.24*Math.sin(38*q.y+27*q.x),.24,1.06),D0=Yt(317016),k0=Yt(316716),q0=Yt(317018),Dn=new oo(E0.geo,t.leaves),Uo=(q,L,H,X,Z=1)=>{const nt=(ht,rt,et,U)=>{T(ht.x,ht.y,ht.z,rt.x,rt.y,rt.z,et,U,P);const Q=P[P.length-1].getAttribute("uv");for(let lt=0;lt<Q.count;lt++)Q.setX(lt,Q.getX(lt)+2)},B=new ct(0,1,0).projectOnPlane(L).normalize().applyAxisAngle(L,y(X,-1.42,1.42)),O=q.clone().addScaledVector(B,Z*y(X,.023,.057)).addScaledVector(L,Z*y(X,.026,.043)),J=Z*y(D0,.48,1.06),Y=q.clone().lerp(O,y(D0,.29,.73)).addScaledVector(L,Z*y(D0,-.007,.012));nt(q,Y,.0048*J,.0037*J),nt(Y,O,.0037*J,.0029*J);const at=X()<.5?-1:1;for(const ht of[at,-at]){const rt=B.clone().applyAxisAngle(L,ht*y(X,.25,1.2)),et=O.clone().addScaledVector(rt,Z*y(X,.022,.052)).addScaledVector(L,Z*y(X,.001,.014)),U=ht===at?O:Y.clone().lerp(O,y(D0,0,1));nt(U,et,.00275*J,.0011*J);const Q=rt.applyAxisAngle(L,ht*y(X,-.68,.92)).addScaledVector(L,y(X,.18,.66)).normalize(),lt=new ct().crossVectors(Q,L).normalize().applyAxisAngle(Q,y(X,-.61,.61)),ot=Z*y(X,.032,.064);if(K0.makeBasis(lt,Q,lt.clone().cross(Q)).scale(J0.set(ot*y(X,.78,1.19),ot,ot)).setPosition(et),G0.add(K0,$o(et,X()<.31,X(),H)),D0()<.74){const st=U.clone().lerp(et,y(D0,.14,.74)),dt=Q.clone().applyAxisAngle(L,ht*y(D0,.92,2.46)),ut=st.clone().addScaledVector(dt,Z*y(D0,.004,.016));nt(st,ut,.00155*J,84e-5*J),lt.crossVectors(dt,L).normalize().applyAxisAngle(dt,y(D0,-1,1));const mt=Z*y(D0,.026,.056);K0.makeBasis(lt,dt,lt.clone().cross(dt)).scale(J0.set(mt*y(D0,.79,1.35),mt,mt)).setPosition(ut),G0.add(K0,$o(ut,D0()<.23,D0(),H).multiplyScalar(.83))}}};{const q=E0.geo,L=[0,0,0],H=[-.008,.361,.061],X=[.009,.696,.013],Z=[.023,1,-.174],nt=[L,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],Z],B=[L,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],Z],O=[],J=[],Y=[];for(const yt of[nt,B]){const gt=O.length/3;for(const vt of[...yt,H,X]){const St=vt===L||vt===H||vt===X||vt===Z;O.push(...vt),J.push(St?2.5:yt===nt?2:3,vt[1])}const Dt=gt+yt.length;for(const[vt,St,zt]of[[Dt,gt,gt+3],[Dt,gt+3,gt+7],[Dt,gt+7,Dt+1],[Dt+1,gt+7,gt+10]])yt===nt?V0.push(vt,zt,St):V0.push(vt,St,zt);const qt=(vt,St,zt)=>{yt===nt?Y.push(vt,zt,St):Y.push(vt,St,zt)};for(let vt=gt;vt<Dt-1;vt++){const St=yt[vt-gt][1]<.5;qt(St?Dt:Dt+1,vt,vt+1),St&&yt[vt-gt+1][1]>=.5&&qt(Dt,vt+1,Dt+1)}}q.setAttribute("position",new _0(O,3)),q.setAttribute("uv",new _0(J,2)),q.setIndex(Y),q.computeVertexNormals();const at=Ut();t0(...pt(De,-.3,-1.6),...pt(De,-3.7,-1.6),.74,.68),at();const[ht,rt]=pt(De,-.44,-1.79);j.push({x:ht,z:rt,r:.31});const et=l.mats.length;t0(...pt(De,-.3,1.6),...pt(De,-3.7,1.6),1.1,.68),(ql=h.pop())==null||ql.dispose();const U=new Ho(2,2,2,32,7,8).toNonIndexed(),Q=U.getAttribute("position");for(let yt=0;yt<Q.count;yt++){const gt=Q.getX(yt),Dt=Q.getY(yt),qt=Q.getZ(yt),vt=.5+.5*Dt,St=Ve.smoothstep(gt,.76,1),Bt=(.292+.08*Ve.smoothstep(vt,.03,.21)+.021*Math.sin(31*gt+7*qt-6*Dt)*Math.cos(15*Dt+9*qt))*(1-.19*vt**7),Lt=(.375-.156*Ve.smoothstep(vt,.07,.27))*(1-gt)/2+1.8*(1+gt)+St*Bt*Math.sqrt(Math.max(0,1-qt*qt)),Xt=1.84-.047*Lt-.074*qt*qt+.042*Math.sin(5*Lt+qt)-.038*St,ie=.572+.043*Math.cos(6*Lt+2*qt)+.066*St+.02*Math.sin(17*Lt+3*qt),ce=Ve.lerp(ie,Xt,vt),[je,Be]=pt(De,-Lt,1.775+M0(Lt)-qt*Bt+.008*Math.sin(11*Lt+Dt));Q.setXYZ(yt,je,ce,Be)}U.computeVertexNormals(),h.push(U);const lt=new Pn,ot=new ct,st=new ct,dt=new ct,ut=new ct,mt=new ct(0,1,0),xt=Yt(3170024);let At=et;for(let yt=0;yt<Q.count;yt+=3){if(lt.a.fromBufferAttribute(Q,yt),lt.b.fromBufferAttribute(Q,yt+1),lt.c.fromBufferAttribute(Q,yt+2),lt.getNormal(ot),ot.y<-.6)continue;const gt=-(ot.x*De.cx+ot.z*De.cz),Dt=-(ot.x*De.ax+ot.z*De.az),qt=Math.max(.28,gt,Dt,ot.y*.73),vt=Math.floor(1080*Math.sqrt(_)*qt*lt.getArea()+z0());for(let St=0;St<vt;St++){if(st.lerpVectors(lt.a,lt.b,z0()).lerp(lt.c,1-Math.sqrt(z0())),st.y<.542)continue;const[zt,Bt]=ve(De,st.x,st.z),Lt=Bt-M0(-zt);if(zt>-.32)continue;const Xt=Math.sin(12*zt+7*Lt-9*st.y)*Math.cos(14*st.y+7*zt)+.46*Math.sin(25*zt+18*Lt+13*st.y),ie=z0()<.145+.095*Xt;ut.copy(Math.abs(ot.y)>.95?new ct(1,0,0):mt).cross(ot).normalize().applyAxisAngle(ot,Xt*2.1+y(z0,-1.46,1.46)),dt.copy(ut).addScaledVector(ot,y(z0,.45,1.35)),dt.y+=ie?.68:y(z0,-.89,.07),dt.normalize(),ut.crossVectors(dt,ot).normalize().applyAxisAngle(dt,y(z0,-.58,.58));const ce=Math.min(.14,Lt-1.26,2.32-Lt),je=Io(st),Be=Math.min((ie?y(z0,.023,.061):y(z0,.038,.1))*(1-.48*je),Math.max(0,ce)/1.1,(st.y-.508)/1.1),Ke=new H0().makeBasis(ut,dt,ut.clone().cross(dt)).scale(new ct(Be*y(z0,.71,1.32),Be,Be*y(z0,.59,1.36))).setPosition(st),ze=$o(st,ie,z0(),!1,Be*dt.dot(ot)),$e=Ve.smoothstep(Lt,1.66,2.04)*(1-Math.max(0,ot.y));if(ze.multiplyScalar((.86+.27*Xt+.19*(st.y-1))*(1-.33*$e)*(1-.42*je)),gt>.52&&st.y>.65&&st.y<1.58&&q0()<.48+.38*je){const a0=dt.clone().projectOnPlane(ot).normalize(),f0=Math.min(.068,ce*.85);for(let i0=0;i0<2;i0++){a0.applyAxisAngle(ot,y(q0,1.76,3.52));const p0=a0.clone().addScaledVector(ot,y(q0,.14,.42)).normalize(),w0=p0.clone().cross(ot).normalize().applyAxisAngle(p0,y(q0,-.66,.66)),W0=f0*y(q0,.54,1);K0.makeBasis(w0,p0,w0.clone().cross(p0)).scale(J0.set(W0*y(q0,.56,.97),W0,W0*.65)).setPosition(st),Dn.add(K0,$o(st,!1,q0(),!1).multiplyScalar(y(q0,.31,.73)))}}At<l.mats.length?(G0.add(Ke,ze),l.mats[At]=Ke.scale(J0.set(.54,.46,.54)).setPosition(st.clone().addScaledVector(ot,-.013)),l.cols[At++]=ze.multiplyScalar(.36)):E0.add(Ke,ze),(gt>.66||Dt>.66)&&st.y>.71&&st.y<1.48&&zt<-.54&&Lt>1.34&&Lt<2.15&&xt()<.027+.16*je&&Uo(st,ot,!1,xt,Math.min(1,(Lt-1.26)/.2,(2.32-Lt)/.2))}}}const Ps=Ut(!0);t0(x0.x0+.6,x0.z1-.55,x0.x1-2.2,x0.z1-.55,.85,.7,x0.x1-2.2-c2),Ps();const f1=Ut();t0(x0.x0+.5,x0.z0+.8,x0.x0+.5,x0.z1-2.6,.95,.7),f1();const kd=Ut();t0(x0.x0+1.2,x0.z0+.5,x0.x1-3,x0.z0+.5,.8,.6),kd();const zd=(q,L,H)=>{const{point:X,rise:Z,dx:nt,dz:B}=Xn[q],{inset:O,depth:J=.7,height:Y=.9}=Sr,at=H-L,ht=2.31*q,rt=dt=>{const ut=dt+ht;return Y+.047*Math.sin(4.1*ut)+.039*Math.sin(7.6*ut+ht)+.024*Math.sin(15.1*ut)+(q>=4?.047:0)},et=(dt,ut)=>J*.41+Math.sin(Math.PI*ut)*(.072+.044*Math.sin(5.1*dt+ht)+.021*Math.cos(12*dt+3*ut))-.072*ut**6,U=new Ho(at,1,1,Math.ceil(at/.14),5,4),Q=U.getAttribute("position");for(let dt=0;dt<Q.count;dt++){const ut=Q.getX(dt)+at/2+L,mt=Q.getY(dt)+.5,xt=Q.getZ(dt)*2,At=xt>0?et(ut,mt):J*.41-.039*mt**5;Q.setY(dt,mt*(rt(ut)-.044-.072*xt**4)),Q.setZ(dt,xt*At)}U.computeVertexNormals(),U.rotateY(-Math.atan2(B,nt));const[lt,ot]=X((L+H)/2,O);h.push(U.translate(lt,Z,ot));const st=Yt(2206e3+q);for(let dt=0;dt<at*650*_;dt++){const ut=y(st,L,H),mt=st(),xt=mt<.32,At=xt?1:y(st,.14,.98),yt=xt?y(st,-1,1):mt<.86?1:-1,gt=yt*(yt>0?et(ut,At):J*.41-.039*At**5),[Dt,qt]=X(ut,O-gt-y(st,-.012,.049)),vt=At*(rt(ut)-.072*yt**4)+y(st,-.032,.021),St=.5+.3*Math.sin(3.8*ut+ht)+.2*Math.sin(10.9*ut+ht),zt=Je(st,st()<.13+.52*St?2:1);zt.r*=1.23+.32*St,zt.g*=.68+.21*St,zt.multiplyScalar((.54+.68*At)*(.68+.69*St)),be(l,Dt,Z+vt,qt,st()*6,dt*2.4,st()*6,y(st,.064,.11),zt)}};for(const[q,L]of[[bp,Hh],[Sr,Xn]]){const H=L===Xn,X=Yt(H?22062204:22052204),{inset:Z,depth:nt=.7,height:B=.9}=q;for(const O of q.edges){const{solid:J,len:Y,dx:at,dz:ht,rise:rt,point:et}=L[O];for(const[U,Q]of J){const lt=U+(H&&O===4?.48:U>0?.12:O===0?.15:-.08),ot=Q-(H?O===2?.48:O===8?.84:-.08:Q<Y||O===1?.12:O===6?.15:-.08);if(H){zd(O,lt,ot);continue}const[st,dt]=et((lt+ot)/2,Z),ut=new Ho(ot-lt,B-.075,nt-.12);ut.rotateY(-Math.atan2(ht,at)),h.push(ut.translate(st,rt+(B-.075)/2,dt));for(let mt=0;mt<(ot-lt)*650*_;mt++){const xt=y(X,lt,ot),At=X(),yt=B+.025*Math.sin(xt*6)+.013*Math.sin(xt*11),gt=At<.38?yt+y(X,-.036,.02):y(X,.09,yt),Dt=At<.38?y(X,-.5,.5):At<.82?-.46:.46,[qt,vt]=et(xt,Z+nt*Dt+y(X,-.025,.025)),St=Je(X,X()<.22?2:1).multiplyScalar(.64+.52*gt);be(l,qt,rt+gt,vt,X()*6,mt*2.4,X()*6,y(X,.052,.092),St)}}}}{const q=(gt,Dt,qt)=>{const[vt,St]=pt(De,gt,Dt);return new ct(vt,qt,St)},L=(gt,Dt,qt)=>{const vt=new Rn(gt),St=Math.max(48,3*qt),zt=[{p:gt[0],radius:Dt[0]}];for(let ze=1;ze<gt.length;ze++){const $e=Math.max(1,Math.ceil(gt[ze].distanceTo(gt[ze-1])/.076));for(let a0=1;a0<=$e;a0++)zt.push({p:vt.getPoint((ze-1+a0/$e)/(gt.length-1)),radius:Ve.lerp(Dt[ze-1],Dt[ze],a0/$e)})}const Bt=zt.length-1,Lt=[],Xt=[],ie=[],ce=(Dt[0]+Dt[Dt.length-1])*.5;for(let ze=0;ze<=Bt;ze++){const{p:$e,radius:a0}=zt[ze],f0=ze===0||ze===Bt?0:Math.max(0,Math.min(.008,.22*($e.y-zt[ze-1].p.y),.22*(zt[ze+1].p.y-$e.y)));for(let i0=0;i0<St;i0++){const p0=i0*2*Math.PI/St,w0=$e.y+f0*Math.sin(3*p0+ze*.5),W0=.047*Math.sin(5*p0+w0*1.1)+.034*Math.cos(9*p0-w0*1.2),X0=Math.max(0,Math.sin(16*w0+2*p0))**3,io=12*p0+1.24*Math.sin(4*p0+w0*1.61)+.63*Math.cos(7*p0-w0*2.4),Jo=Ve.smoothstep(Math.cos(io),-.22,.95),sa=Math.sin(6*p0+31*w0+1.25*Math.sin(9*p0-w0*4.3)),hr=Math.min(.011,.082*a0)*Jo*(.8+.2*Math.sin(5*p0+3*w0)),dr=a0*(1+W0+.064*X0-.018)-hr-.0035*Math.max(0,sa)**4;if(ie.push(-2+ce*Math.cos(p0),ce*Math.sin(p0)),Lt.push($e.x+dr*Math.cos(p0),w0,$e.z+dr*Math.sin(p0)),ze===Bt)continue;const aa=ze*St+i0,as=ze*St+(i0+1)%St;Xt.push(aa,aa+St,as,as,aa+St,as+St)}}const je=Bt*St,Be=je+St;Lt.push(...gt[0].toArray(),...gt[gt.length-1].toArray());for(let ze=0;ze<St;ze++){const $e=(ze+1)%St;Xt.push(Be,ze,$e,Be+1,je+$e,je+ze)}const Ke=new mo;Ke.setAttribute("position",new _0(Lt,3)),ie.push(-2,0,-2,0),Ke.setAttribute("uv",new _0(ie,2)),Ke.setIndex(Xt),Ke.computeVertexNormals(),b.push(Ke)},H=q(-6.022,1.554,2.236),X=q(-5.93,1.078,2.84),Z=q(-5.75,.55,3.5),nt=q(-5.88,.046,4.39),B=q(-5.49,1.26,3.946);L([q(-7.567,1.724,-.051),q(-7.28,1.66,.6),q(-6.78,1.619,1.25),q(-6.36,1.58,1.75),H,X,Z],[.202,.177,.161,.146,.142,.123,.109],20),L([X,q(-5.993,.71,3.491),nt],[.086,.072,.054],12),L([H,q(-5.711,1.624,2.903),q(-5.638,1.463,3.268),B],[.107,.092,.074,.056],12);const O=q(-7.55,1.96,1.67),J=q(-7.37,2.73,3.28),Y=q(-7.95,2.06,4.07),at=q(-7.97,1.13,3.37),ht=q(-7.82,1.97,1.56),rt=q(-7.88,2.49,2.997);L([q(-7.57,1.84,-.046),q(-7.52,1.89,.71),O,q(-7.53,2.35,2.49),J],[.156,.126,.109,.093,.074],16),L([O,q(-7.72,2.02,2.72),Y],[.088,.074,.053],12),L([q(-7.64,1.72,-.03),q(-7.79,1.61,1.03),q(-7.86,1.53,2.13),at],[.131,.102,.081,.067],14),L([q(-7.59,1.75,.17),q(-7.77,1.84,.73),ht,q(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),L([q(-7.56,1.83,.36),q(-7.46,1.74,.92),q(-7.42,1.77,1.49)],[.132,.102,.087],10),L([q(-7.13,1.65,.791),q(-6.995,1.74,1.018),q(-6.956,1.799,1.294)],[.125,.097,.082],10),L([O,q(-7.749,2.224,2.215),rt],[.097,.085,.057],12);const et=[],U=[],Q=[],lt=[.016,.031,.038,.03,.014,5e-4],ot=lt.length-1,st=(ot+1)*3;for(let gt=0;gt<=ot;gt++){const Dt=gt/ot,qt=Dt*1.06,vt=lt[gt],St=Math.sin(qt)/1.06,zt=(1-Math.cos(qt))/1.06,Bt=.56*Math.sin(5.65*Dt-.84)-.11*Math.sin(11.8*Dt);for(const ce of[-1,0,1]){const je=vt*((.84-.61*Dt)*Math.abs(ce)+ce*Bt),Be=vt*(1-.22*Math.max(0,ce*Bt)+.085*ce*Math.sin(9.5*Dt));et.push(ce*Be,St+je*Math.sin(qt),zt-je*Math.cos(qt)),U.push(2.5+ce*.5,Dt)}if(gt===ot)continue;const Lt=gt*3,Xt=Lt+2,ie=st+gt;Q.push(Lt,Lt+1,Lt+4,Lt,Lt+4,Lt+3,ie,Xt,Xt+3,ie,Xt+3,ie+1)}for(let gt=0;gt<=ot;gt++){const Dt=gt*9+3;et.push(et[Dt],et[Dt+1],et[Dt+2]),U.push(2.5,gt/ot)}const dt=new mo;dt.setAttribute("position",new _0(et,3)),dt.setAttribute("uv",new _0(U,2)),dt.setIndex(Q),dt.computeVertexNormals();const ut=new oo(dt,t.fronds),mt=Yt(31702974),xt=Yt(31690317),At=Math.max(.8,_),yt=(gt,Dt,qt,vt)=>{const St=mt()*6.28;qt=Math.ceil(qt*(1.22+.26*At));for(let zt=0;zt<qt;zt++){const Bt=zt/(qt-1),Lt=Ve.smoothstep(Bt,.45,.83),Xt=St+zt*2.39996+y(mt,-.095,.095),ie=y(mt,-.19,.19)+.079+1.96*Bt+.63*Lt,ce=.18+.82*Ve.smoothstep(Bt,.06,.54)-.43*Lt,je=Math.min(1,vt*1.18)*y(mt,.74,1.16),Be=Ve.smoothstep(Bt+y(xt,-.119,.119),.3,.96),ze=Bt>.94&&mt()<.17?new ue(.092,.061,.034):new ue(.14,.205,.053).lerp(new ue(.03,.045,.026),Be);ze.multiplyScalar(y(mt,.57,1.55)*(1-.28*Bt));const $e=.022*je;Go.lerpVectors(gt,Dt,.18*Bt*Bt*je/gt.distanceTo(Dt)),Go.x+=Math.sin(Xt)*$e,Go.z+=Math.cos(Xt)*$e;let a0=vt*y(mt,.83,1.12)*(1-.25*(1-Bt)**5+.28*Lt);if(Oo.set(ie,Xt,y(mt,-.28,.28),"YXZ"),Qo.setFromEuler(Oo),gt!==ht&&Go.y-a0<2.09&&Lt>.35){const f0=new ct;for(let i0=0;i0<=ot;i0++){f0.fromArray(et,i0*9+3).multiply(J0.set(je,a0,a0*ce)).applyQuaternion(Qo).add(Go);const[p0,w0]=ve(De,f0.x,f0.z);if(p0>-6.64-.75*Math.max(0,w0-2.4)||p0<-8.58||w0<2.05||w0>3.23){a0=Go.y-2.09;break}}}K0.compose(Go,Qo,J0.set(je,a0,a0*ce)),ut.add(K0,ze)}};yt(Z,X,159,1.16),yt(nt,q(-5.993,.71,3.491),154,1.19),yt(B,q(-5.638,1.463,3.268),131,1.06),yt(J,q(-7.53,2.35,2.49),165,1.17),yt(Y,q(-7.72,2.02,2.72),148,1.19),yt(at,q(-7.86,1.53,2.13),146,1.079),yt(rt,q(-7.749,2.224,2.215),104,.846),yt(ht,q(-7.77,1.84,.73),30,.46),n.add(ut.build("north-garden-yucca"))}const rr=[];let Lc=0;{const q=20*Math.PI/180,L=Math.cos(q),H=Math.sin(q),X=hn.find(nt=>nt.id==="pool-link"),Z=Math.round(9e3*_);for(let nt=0;nt<Z;nt++){const B=y(a,x0.x0+.9,x0.x1-.3),O=y(a,x0.z0+.9,x0.z1-1);if(sc(B,O))continue;const J=new ue(y(a,.05,.1),y(a,.12,.2),y(a,.025,.045)),Y=y(a,-.35,.35),at=a()*6.3,ht=y(a,-.3,.3),rt=y(a,.06,.11);if(nf(B,O))continue;const et=B+169.65,U=O-18.1;if(Math.abs(L*et-H*U)<.59+.06&&Math.abs(H*et+L*U)<.42+.06)continue;const Q=Ve.smoothstep(Math.hypot(B+169,O-20),1.6,3.4),[lt,ot]=ve(De,B,O),st=Ve.smoothstep(Math.max(lt+6.4,-lt-10.7,ot-15.9,1.7-ot),0,1.7),dt=rt*Math.min(.36+.64*Q,.13+.87*st);Lc++,!(ks(X,B,O).d<X.hw+.36+.7*dt)&&(rr.push(Lc),be(p,B,0,O,Y,at,ht,dt,J))}}for(const q of Fl.trees.slice(1)){const[L,H]=q.point;T(L,0,H,L,q.trunk+.54,H,.065,.04),W(L,q.trunk+q.crownHeight/2,H,q.crown/2,960,1,d,.076),j.push({x:L,z:H,r:.15})}for(const q of Ns.cypresses)Te(q.at[0],q.at[1],q.height);for(const q of ka.planters){const L=q.id===Ns.lamp.bed?Ut(!0):void 0,H=(q.o[0]+q.o[1])/2;t0(...pt(vo,q.s[0],H),...pt(vo,q.s[1],H),q.planting.height,.34);for(let X=q.s[0]+.2;X<q.s[1];X+=.37){const[Z,nt]=pt(vo,X,H),B=q.id==="elena-south-east-bed-mouth"&&X<1.8,O=y(Ot,1.14,1.38);W(Z,B?O-.075:O,nt,B?.159:.245,126,0,d,.068,{col:()=>new ue(.85,.15,.025),frac:.12,sc:v,size:.044})}L==null||L()}{const q=Yt(23302358),L=Yt(23302367),H=new Ho(2,2,2,32,10,4).toNonIndexed(),X=H.getAttribute("position");for(let yt=0;yt<X.count;yt++){const gt=X.getX(yt),Dt=X.getY(yt),qt=X.getZ(yt),vt=1-Ve.smoothstep(gt,-1,-.72),St=Ve.smoothstep(Dt,.38,1),zt=3.51+1.64*gt+vt*.07*qt*qt-.035*(1-vt)*St,Lt=.097+(1.28-.94*vt+.042*Math.cos(6*zt+qt)+.026*Math.sin(15*zt)-.042*qt*qt-.097)*(.5+.5*Dt),Xt=Ve.smoothstep(Lt,.16,.39),ie=.012*Math.sin(11*zt+5*Dt),ce=-1.125+.072*qt+Xt*(.041-.014*St+ie+qt*(.047-.021*St-.021*vt)),[je,Be]=pt(vo,zt,ce);X.setXYZ(yt,je,Lt,Be)}H.computeVertexNormals(),h.push(H);const Z=new Pn,nt=new ct,B=new ct;for(let yt=0;yt<X.count;yt+=3){Z.setFromAttributeAndIndices(X,yt,yt+1,yt+2),Z.getNormal(nt);const gt=nt.x*vo.cx+nt.z*vo.cz,Dt=Math.max(gt,Math.abs(nt.x*vo.ax+nt.z*vo.az),nt.y,0),qt=Math.floor(Z.getArea()*Dt*2130*Math.sqrt(_)+q());for(let vt=0;vt<qt;vt++){B.lerpVectors(Z.a,Z.b,q()).lerp(Z.c,1-Math.sqrt(q()));const[,St]=ve(vo,B.x,B.z),zt=Math.min(y(q,.052,.085),.87*(St+1.222),.87*(B.y-.153));if(zt<.036)continue;const Bt=Je(q,q()<.24?2:0).multiplyScalar(y(q,.86,1.53)+.32*B.y);if(be(l,B.x,B.y,B.z,y(q,.34,2.57),q()*6.28,q()*6.28,zt,Bt),B.y>1.13&&gt>.2&&L()<.012)for(let Lt=0;Lt<4;Lt++)be(v,B.x,B.y,B.z,L()*6,Lt*2.4,L()*6,.036,new ue(.87,.081,.018))}}const O=Yt(23302196),J=Ns.lamp,Y=f.geo.getAttribute("position");for(const[yt,gt,Dt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let qt=0;qt<46;qt++){const[vt,St]=pt(vo,yt+y(O,-.036,.036),gt+y(O,-.018,.018)),zt=y(O,.54,1.18)*Dt;Oo.set(-y(O,.16,1.08),2.4*qt,y(O,-.3,.3),"YXZ"),K0.compose(Go.set(vt,.104,St),Qo.setFromEuler(Oo),J0.setScalar(zt));let Bt=!0;for(let Lt=0;Lt<Y.count;Lt++){B.fromBufferAttribute(Y,Lt).applyMatrix4(K0);const[Xt,ie]=ve(vo,B.x,B.z),ce=.094*zt*Math.abs(Y.getY(Lt));if(ie-ce<-1.239||ie+ce>-.856||Math.hypot(Xt-J.s,ie-J.o)<.096+ce||B.y-ce<.168&&(Xt-ce<.982||ie-ce<-1.218||ie+ce>-1.032)){Bt=!1;break}}Bt&&f.add(K0,Je(O,2).multiplyScalar(y(O,.71,1.85)))}const at=Yt(2265067);for(let yt=0;yt<24;yt++){const[gt,Dt]=pt(vo,1.143+y(at,-.012,.012),-1.541+y(at,-.012,.012)),qt=y(at,.19,1.03);be(f,gt,-.001,Dt,-qt,.55+y(at,-.23,.305),y(at,-.09,.09),y(at,.073,.114)+.033*qt,Je(at,2).multiplyScalar(y(at,.82,1.68)))}const ht=(yt,gt,Dt)=>{const[qt,vt]=pt(vo,yt,gt);return new ct(qt,Dt,vt)},rt=Yt(22872330),et=new ct,U=(yt,gt,Dt,qt)=>T(yt.x,yt.y,yt.z,gt.x,gt.y,gt.z,Dt,qt),Q=[1.848,-1.073,1.288];let lt=ht(1.88,-1.146,.096);for(const[yt,gt,Dt,qt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...Q,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const vt=ht(yt,gt,Dt);U(lt,vt,.015,.011),lt=vt;for(let St=0;St<4;St++){const zt=yt-qt*(1-.45*St),Bt=St===0?-.963:y(rt,-1.09,-.976),Lt=ht(zt,Bt,Dt+y(rt,-.075,.156));U(vt,Lt,.007,.003);for(let Xt=0;Xt<Math.round(48*_);Xt++)et.lerpVectors(vt,Lt,rt()),be(d,et.x,et.y,et.z,rt()*3,2.4*Xt,rt()*6,y(rt,.038,.081),Je(rt).multiplyScalar(y(rt,.92,1.64)));if(St===0&&(Dt<.4||Dt>1.2))for(let Xt=0;Xt<9;Xt++)et.lerpVectors(vt,Lt,y(rt,.7,1)),be(v,et.x,et.y,et.z,2.4*Xt,rt()*6,rt()*6,y(rt,.023,.043),new ue(.92,y(rt,.035,.14),.012))}}const ot=Yt(22872358),st=(yt,gt,Dt,qt=1)=>{const vt=new ct,St=new ct,zt=new ct,Bt=new ct,Lt=new ct,Xt=new H0;let ie=ot()*Math.PI;for(const[ce,je,Be]of gt){const Ke=ht(ce,je,Be);U(yt,Ke,Dt,.76*Dt),Dt*=.76,vt.subVectors(Ke,yt).normalize();const ze=.011/(_*yt.distanceTo(Ke));for(let $e=ze*ot();$e<1;$e+=ze*y(ot,.49,1.69)){et.lerpVectors(yt,Ke,$e),ie+=y(ot,.88,2.18),St.set(0,1,0),Math.abs(vt.y)>.93&&St.set(1,0,0),St.cross(vt).normalize().applyAxisAngle(vt,ie);const a0=qt*y(ot,.039,.067)*(.83+Math.min(.25,55*Dt));for(const f0 of[-1,1]){zt.copy(St).multiplyScalar(f0).applyAxisAngle(vt,y(ot,-.35,.35)),zt.addScaledVector(vt,y(ot,.16,.85)),zt.y+=y(ot,-.24,.42),zt.normalize(),Bt.crossVectors(zt,vt).normalize().applyAxisAngle(zt,y(ot,-.89,.89)),Xt.makeBasis(Bt,zt,Lt.crossVectors(Bt,zt)),Xt.scale(Lt.setScalar(a0*y(ot,.72,1.07))).setPosition(et);const i0=Je(ot,ot()<.3?2:0).multiplyScalar(y(ot,.79,1.53));d.add(Xt,i0)}}yt=Ke}return yt},dt=st(ht(...Q),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),ut=st(dt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),mt=st(dt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);st(ut,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),st(ut,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const xt=st(ht(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),At=st(xt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);st(xt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),st(xt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),st(At,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),st(At,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),st(At,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),st(mt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),st(mt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const q of gc){const[L,H,X,Z]=q;for(let nt=0;nt<3800*_;nt++){const B=a(),O=a(),J=Q=>(1-O)*(L[Q]+(H[Q]-L[Q])*B)+O*(Z[Q]+(X[Q]-Z[Q])*B),Y=J(0),at=J(1),ht=y(a,-.38,.38),rt=a()*6.28,et=y(a,.035,.076),U=Je(a,2);Math.hypot(Y+154.68,at-61.42)<.445||be(p,Y,.098,at,ht,rt,0,et,U)}}{const q=Yt(23422539);for(let L=0;L<3;L++){const H=L*2.4;for(let X=0;X<5;X++){const Z=H+y(q,-.35,.39),nt=.094+.016*X+y(q,-.007,.007),B=new mn(1,0);B.scale(y(q,.013,.027),y(q,.007,.014),y(q,.021,.043)),B.rotateY(Z+y(q,-.82,.82)),B.translate(Fe+nt*Math.sin(Z),.095,Le+nt*Math.cos(Z)),M.push(B)}}for(let L=0;L<37;L++){const H=q()*Math.PI*2,X=y(q,.137,.257),Z=Fe+X*Math.sin(H),nt=Le+X*Math.cos(H),B=q()<.39,O=Math.floor(y(q,3,8));for(let J=0;J<O;J++){const Y=B?new ue(.29,.19,.058):Je(q,2),at=y(q,.022,.047);Oo.set(y(q,.43,1.26),H+J*2.4,y(q,-.21,.21),"YXZ"),Go.set(Z+y(q,-.009,.009),.097,nt+y(q,-.009,.009)),J0.set(at*y(q,1.55,2.65),at,at),p.add(K0.compose(Go,Qo.setFromEuler(Oo),J0),Y.multiplyScalar(y(q,.61,1.32)))}}}for(const q of[-1,1]){const[L,H]=pt(to,-1.55,q*1.34);for(let nt=0;nt<24;nt++)be(m,L,y0+.08,H,-y(Ot,.14,.83),nt*2.4,0,y(Ot,.65,1.42),Je(Ot,0));const[X,Z]=pt(to,cn-1.65,q*.83);x.obox(X,Z,1,0,.013,.013,2.82,3.46),W(X,2.78,Z,.36,325,1,d,.075);for(let nt=0;nt<6;nt++){const B=nt*2.39;for(let O=0;O<11;O++)be(d,X+Math.cos(B)*.22,2.73-O*.05,Z+Math.sin(B)*.22,2.1,B+O,0,.135,Je(Ot,0))}}_e(-122.57,81.95,7.1),Pe(-138.07,82.45,4.3,2.2,!0),Pe(-142.07,86.45,5.7,3.4,!1),Pe(-139.07,98.45,5.5,2.6,!1);for(const[q,L]of[[-138.05,90.98],[-138,92.04],[-137.45,93.42]])ge(q,L,2.6);t0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let q=0;q<32;q++){const L=q/32,H=-138.39+L*3.68,X=90.36+L*8.22;W(H,y(Ot,1.27,1.48),X,y(Ot,.21,.32),90,1,d,.085,{col:()=>new ue(.71,.024,.04),frac:.085,sc:v,size:.057})}t0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let q=0;q<9;q++)W(-134.95-q*.2,1.37,98.66+q*.12,.235,80,1,d,.08,{col:()=>new ue(.71,.024,.04),frac:.09,sc:v,size:.055});const Sd=Ut();t0(-135.95,83.3,-125,82.1,1.15,.65),t0(-124.9,82.1,-118.3,83.5,1.14,.69),Sd(),t0(-118.2,86.22,-117.1,93.57,1.04,.85);const Pd=Ut();t0(-118.6,94.7,-127.7,100.67,.87,.62,.74),Pd();for(const[q,L]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])ge(q,L,2.38);const Ad=Ut();Pe(-112.4,84.9,5.7,3.3,!1),_e(-111.8,89.3,8.7),Te(-115.2,86.8,5.4),Ad();const zn=Yt(23612202);for(const q of[-1,1]){const L=(B,O,J)=>{const[Y,at]=pt(Me,zo.a0+B,q*O);return[Y,Ye+J,at]},H=L(.58,1.18,0),X=L(.26,1.09,1.19),Z=L(.205,.99,2.28);T(...H,...X,.031,.019),T(...X,...Z,.019,.013);const nt=q>0?6:3;for(let B=0;B<nt;B++){const O=.24+.77*B/(nt-1),J=q>0&&(B===2||B===4||B===5),Y=L(.095,O+.08,2.47+zn()*.055),at=L(-.21,O,J?2.74+zn()*.26:2.45+zn()*.12);T(...Z,...Y,.01,.007),T(...Y,...at,.007,.004);const ht=L(-.25,O-.08,at[1]-Ye-.16);T(...at,...ht,.004,.002);for(const[rt,et]of[[Y,at],[at,ht]])for(let U=0;U<29*_;U++){const Q=zn(),lt=rt[0]+Q*(et[0]-rt[0]),ot=rt[1]+Q*(et[1]-rt[1]),st=rt[2]+Q*(et[2]-rt[2]);be(d,lt,ot,st,zn()*3,U*2.4,zn()*6,y(zn,.064,.125),Je(zn,1).multiplyScalar(y(zn,.78,1.68))),J&&U%4===0&&be(u,lt,ot,st,zn()*6,zn()*6,zn()*6,.078,Lo(zn))}}}const Qs=Yt(2361),p1=(q,L,H=.065)=>{const[X,Z]=pt(Me,zo.a1-H,q);return[X,Ye+L,Z]},Sl=p1(-.74,.65),Pl=p1(-.49,1.06);T(...p1(-1.09,0,.2),...Sl,.026,.018),T(...Sl,...Pl,.018,.012);for(const q of[-.96,-.69,-.38,-.16,.31,.72,.94]){const L=p1(q*.78-.13,y(Qs,1.43,1.89)),H=p1(q,y(Qs,1.94,2.24),.1);T(...Pl,...L,.008,.005),T(...L,...H,.005,.002);for(let X=0;X<42*_;X++){const Z=Qs(),nt=L[0]+Z*(H[0]-L[0]),B=L[1]+Z*(H[1]-L[1]),O=L[2]+Z*(H[2]-L[2]);be(d,nt,B,O,Qs()*3,X*2.4,Qs()*6,y(Qs,.055,.098),Je(Qs,1))}}const Aa=(q,L,H,X,Z,nt,B)=>{const O=L<0||q<0,J=O?.138:.385,Y=Yt(B),at=new mn(1,3),ht=at.getAttribute("position"),rt=lt=>Math.sign(lt)*Math.pow(Math.abs(lt),O?.47:.86),et=J+Z*.42;for(let lt=0;lt<ht.count;lt++){const ot=ht.getX(lt),st=ht.getY(lt),dt=ht.getZ(lt),ut=Math.sin(8*ot+4*st+12*dt+B),mt=L+X*rt(dt),[xt,At]=pt(se,-q+H*rt(ot)+.0101*mt,mt);ht.setXYZ(lt,xt,et+Z*rt(st)*(.58+.045*ut),At)}at.computeVertexNormals(),h.push(at);const U=new ct,Q=new ct;for(let lt=0;lt<nt*_;lt++){const ot=3*Math.floor(Y()*ht.count/3);if(U.fromBufferAttribute(ht,ot).lerp(Q.fromBufferAttribute(ht,ot+1),Y()),U.lerp(Q.fromBufferAttribute(ht,ot+2),1-Math.sqrt(Y())),U.y<(O?.198:J+.004))continue;const st=Ve.smoothstep(U.y,et,J+Z),dt=Je(Y,1).multiplyScalar(y(Y,.65,1.28)+.46*st);O||dt.multiplyScalar(.68),dt.r*=1.18+.3*st,be(l,U.x,U.y,U.z,y(Y,.25,1.82),lt*2.4,Y()*6.28,y(Y,.036,O?.063:.074),dt)}};Aa(1.128,-1.347,.162,.382,.235,2950,28001),Aa(1.38,-1.128,.205,.161,.224,1820,28002),Aa(1.17,1.27,.16,.22,.13,400,29671),Aa(1.46,1.55,.21,.18,.16,460,29672),Aa(1.23,1.91,.19,.22,.19,510,29673);for(const[q,[L,H,X,Z]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Aa(-1.15,L,X,H,Z,610,21970+q);const ss=Yt(2197),ta=Yt(2799),ea=[],oa=(q,L,H)=>{const[X,Z]=pt(se,q+.0101*L,L);return new ct(X,H,Z)},cr=(q,L,H)=>{T(q.x,q.y,q.z,L.x,L.y,L.z,H?.005:.009,.002,H?b:ea);const X=new ct,Z=Math.round((H?16:24)*_);for(let nt=0;nt<Z;nt++){X.lerpVectors(q,L,.09+.91*(nt+1)/Z);const B=H?y(ta,.22,1.44):y(ta,1.32,2.68),O=H?y(ta,.031,.068):y(ta,.075,.148),J=Je(ta,1).multiplyScalar(y(ta,.54,1.26));H?J.multiply(new ue(1.74,1.11,1.44)):J.multiply(new ue(1.48,1.23,1.06)),be(H?l:d,X.x,X.y,X.z,B,2.4*nt,ta()*6.28,O,J)}};for(let q=0;q<28;q++){const L=-1.53+q*.112,H=oa(1.15,L,.115),X=oa(y(ss,1.1,1.19),L,y(ss,.19,.28));T(H.x,H.y,H.z,X.x,X.y,X.z,.014,.009);for(let Z=0;Z<6;Z++){const nt=oa(y(ss,1.01,1.3),L+y(ss,-.096,.096),y(ss,.34,.43)+.027*Math.cos(q*.45));cr(X,nt,!0)}}const Ia=q=>Nt(q.map(([L,H,X,Z])=>{const nt=oa(L,H,X),[B,O]=ve(Me,nt.x,nt.z);return[B,O,X,Z]}),ea),Id=[Ia([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Ia([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Ia([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Ia([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Ia([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Ia([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const u1=Yt(21972799);for(const[q,L]of Id.entries()){const H=q===0?11:31;for(let X=0;X<H;X++){const Z=L.getPointAt((q===0?.59:.38)+(q===0?.41:.62)*X/(H-1)),[nt,B]=ve(se,Z.x,Z.z),O=oa(y(ss,1.38,1.66),B+y(ss,-.13,.13),Z.y+y(ss,-.33,.26));cr(Z,O,!1);const J=Z.clone().lerp(O,.64);cr(J,oa(nt-.0101*B-.12,B+y(ss,-.16,.16),O.y+.14),!1);const Y=2+Math.floor(4*u1());for(let at=0;at<Y;at++){const ht=Z.clone().lerp(O,y(u1,.22,.98)),rt=oa(y(u1,1.26,1.62),B+y(u1,-.12,.12),ht.y+y(u1,-.23,.09));cr(ht,rt,!1)}}}{const q=Or.walls.find(et=>et.id===Ns.sign.wall),[L,H]=q.points,X=c0(L,[H[0]-L[0],H[1]-L[1]]),Z=(et,U,Q)=>{const[lt,ot]=pt(X,et,-q.thickness/2-Q);return new ct(lt,U,ot)},nt=Yt(23422286),B=Yt(22862342),O=(et,U,Q,lt,ot)=>{T(et.x,et.y,et.z,U.x,U.y,U.z,Q,lt);const st=new ct;for(let dt=0;dt<Math.round(ot*_);dt++){st.lerpVectors(et,U,nt());const ut=Je(nt,1).multiplyScalar(y(nt,.85,1.72));be(d,st.x,st.y,st.z,y(nt,.44,2.62),dt*2.4,y(nt,-.8,.8),y(nt,.041,.083),ut)}},J=Z(1.76,.064,.29),Y=Z(1.65,.52,.139),at=Z(1.71,.93,.115),ht=Z(1.44,1.34,.136);O(J,Y,.026,.019,8),O(Y,at,.019,.014,16),O(at,ht,.014,.009,25);const rt=[[ht,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ht,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[at,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[Y,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[et,U]of rt){let Q=et;for(const[lt,[ot,st]]of U.entries()){const dt=Z(ot,st,y(nt,.11,.195));O(Q,dt,.009-.0014*lt,.006-.001*lt,lt===0?19:10);const ut=Z(ot+.04,st+y(nt,-.07,.054),y(nt,.2,.26));O(dt,ut,.003,.001,12);const mt=st>1?5:3;for(let xt=0;xt<mt;xt++){const At=Q.clone().lerp(dt,(xt+.5)/mt),[yt]=ve(X,At.x,At.z),gt=Z(yt+y(B,-.035,.075),Math.min(1.51,At.y+y(B,-.108,.072)),y(B,.206,.312));O(At,gt,.003,.001,29)}Q=dt}}for(let et=0;et<52;et++){const U=Z(y(nt,1.42,1.95),.07,y(nt,.255,.36)),Q=Z(y(nt,1.16,2.17),y(nt,.24,.56),y(nt,.15,.56));O(U,Q,.007,.002,23)}}{const q=Yt(228719),L=Yt(228759),H=new mn(1,2),X=H.getAttribute("position"),Z=et=>Math.sign(et)*Math.pow(Math.abs(et),.65);for(let et=0;et<X.count;et++){const U=Z(X.getX(et)),Q=Z(X.getY(et)),lt=Z(X.getZ(et)),[ot,st]=pt(it,-1.014+.29*U,-.952+.052*lt),dt=.348-.045*U+.014*Math.sin(7*U+3*lt);X.setXYZ(et,ot,.052+(.5+.5*Q)*(dt-.052),st)}H.computeVertexNormals(),h.push(H);for(const[et,U]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let Q=0;Q<9;Q++){const[lt,ot]=pt(it,et+y(q,-.021,.021),y(q,-.974,-.935)),st=Q%3-1,[dt,ut]=pt(it,et+y(q,-.038,.043),-.948+st*.047+y(q,-.013,.013)),mt=U+y(q,-.032,.023)-.022*Math.abs(st);T(lt,0,ot,dt,mt,ut,.003,.001);for(let xt=0;xt<3;xt++)be(d,dt,mt,ut,y(q,.46,1.37),Q*1.84+xt*2.14,y(q,-.49,.49),y(q,.029,.048),Je(q,2))}const nt=new Pn,B=new ct,O=new ct,J=new ct,Y=new ct,at=new ct,ht=new H0,rt=Yt(228764);for(let et=0;et<X.count;et+=3){nt.setFromAttributeAndIndices(X,et,et+1,et+2).getNormal(O);const U=-O.x*it.cx-O.z*it.cz,Q=O.x*it.ax+O.z*it.az,lt=Math.max(.09,U,-Q,.87*O.y),ot=Math.floor(5400*Math.sqrt(_)*nt.getArea()*lt+L());for(let st=0;st<ot;st++){B.lerpVectors(nt.a,nt.b,L()).lerp(nt.c,1-Math.sqrt(L()));const dt=B.y<.177;if(dt&&(B.y<.074||U<.15))continue;const ut=dt?rt:L;J.set(0,1,0),Math.abs(O.y)>.95&&J.set(1,0,0),J.cross(O).normalize().applyAxisAngle(O,ut()*6.28).addScaledVector(O,y(ut,.29,.96)).normalize(),Y.crossVectors(J,O).normalize().applyAxisAngle(J,y(ut,-.64,.64)),ht.makeBasis(Y,J,at.crossVectors(Y,J));const[mt,xt]=ve(it,B.x,B.z),At=Math.min(y(ut,.037,.059),.88*(mt+1.356),.88*(-.818-xt)),yt=Je(ut,2).multiplyScalar(y(ut,.65,1.31)+.48*Ve.smoothstep(B.y,.21,.39));yt.r*=1.23,yt.b*=.63,d.add(ht.scale(at.setScalar(At)).setPosition(B),yt)}}}{const q=Yt(23582367),L=Yt(21962245),H=(U,Q,lt)=>{const[ot,st]=pt(it,U,Q);return new ct(ot,lt,st)},X=U=>{Nt(U.map(([st,dt,ut,mt])=>{const[xt,At]=ve(Me,...pt(it,st,dt));return[xt,At,ut,mt]}),ea);const[Q,lt,ot]=U[U.length-1];return H(Q,lt,ot)},Z=(U,Q,lt,ot)=>T(U.x,U.y,U.z,Q.x,Q.y,Q.z,lt,ot,ea);X([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const nt=X([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),B=X([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),O=X([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),J=[[nt,-.862,.51,2.72],[nt,-.96,.73,2.98],[nt,-1.18,.64,3.18],[nt,-1.29,.91,2.92],[nt,-1.33,.37,3.14],[O,-1.13,1.09,3.22],[O,-1.39,.82,3.435],[O,-1.63,.51,3.43],[O,-1.71,1.1,3.16],[O,-1.89,.81,3.448],[B,-1.66,.56,2.81],[B,-1.93,.42,3.15],[B,-2.18,.59,3.01],[B,-2.12,.88,3.31],[B,-2.02,1.09,2.94],[B,-1.99,.56,2.76],[nt,-1.21,.65,2.635],[O,-1.66,.69,3.2],[B,-1.99,.59,3.3]],Y=new ct;for(const[U,Q,lt,ot]of J){const st=H(Q,lt,ot);Z(U,st,y(q,.009,.015),.006);for(let dt=0;dt<12;dt++){const ut=dt*2.4+y(q,-.44,.44),mt=y(q,.072,.213),xt=U.clone().lerp(st,y(q,.26,.98)),At=ot+y(q,-.12,.186),yt=Math.max(Math.min(At,xt.y)<2.98?.444:.22,lt+mt*Math.cos(ut)),gt=H(Q+mt*Math.sin(ut),yt,At);Z(xt,gt,.004,.002);const Dt=Ve.smoothstep(At,2.68,3.49),qt=Math.round(42*_);for(let vt=0;vt<qt;vt++){const St=Math.sqrt((vt+L())/qt);Y.lerpVectors(xt,gt,St);const zt=Dt*St,Bt=Je(L,L()<.39+.61*zt?2:1).multiplyScalar(y(L,.73,1.48)+zt*1.17);Bt.r*=1.05+.51*zt,be(d,Y.x,Y.y,Y.z,y(L,.38,2.65)-.29*zt,ut+2.4*vt,L()*6.28,y(L,.05,.091),Bt)}}}const at=H(-1.64,.36,3.124),ht=H(-1.48,-.05,3.018),rt=H(-1.454,-.247,2.862);Z(O,at,.014,.011),Z(at,ht,.011,.009),Z(ht,rt,.009,.008);const et=Yt(21962248);for(const[U,Q,lt,ot]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const st=H(U,Q,lt);Z(rt,st,.007,.004);for(let dt=0;dt<7;dt++){const ut=2.4*dt,mt=rt.clone().lerp(st,y(et,.31,.98)),xt=H(U+ot*Math.cos(ut),Q+.038*Math.sin(ut),lt+y(et,-.107,.073));Z(mt,xt,.003,.0015);const At=Math.round(34*_);for(let yt=0;yt<At;yt++){Y.lerpVectors(mt,xt,Math.sqrt((yt+et())/At));const gt=Je(et,et()<.39?2:1).multiplyScalar(y(et,.73,1.48));be(d,Y.x,Y.y,Y.z,y(et,.87,2.73),ut+yt*2.4,et()*6.28,y(et,.043,.079),gt)}}}}{const q=Yt(21962287),L=Yt(22872197),H=(rt,et,U)=>{const[Q,lt]=pt(it,rt,-U);return new ct(Q,et,lt)},X=(rt,et,U,Q)=>T(rt.x,rt.y,rt.z,et.x,et.y,et.z,U,Q),Z=H(1.13,.31,.34),nt=H(1.19,1.39,.27),B=H(1.04,1.67,.236),O=H(.82,2.08,.268);X(Z,nt,.032,.022),X(nt,B,.022,.016),X(B,O,.016,.011);const J=[[O,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[O,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[B,[[.81,1.92],[.69,1.86],[.65,1.61]]],[nt,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[O,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[O,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[B,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[rt,et]of J){let U=rt;for(const[Q,[lt,ot]]of et.entries()){const st=H(lt,ot,y(q,.295,.359));X(U,st,.011-.0015*Q,.009-.0014*Q);const dt=ot>2.3?10:4;for(let ut=0;ut<dt;ut++){const mt=U.clone().lerp(st,(ut+.5)/dt),xt=H(lt+y(q,-.018,.098),ot+y(q,Math.abs(lt)<.46?-.01:-.075,.132),y(q,.326,.459));X(mt,xt,.004,.0018);const At=new ct;for(let gt=0;gt<Math.round(9*_);gt++)At.lerpVectors(mt,xt,L()),be(d,At.x,At.y,At.z,y(L,.42,2.41),gt*2.4,L()*6.28,y(L,.048,.103),Je(L,1));if(ut%4===0)continue;const yt=Lo(L);for(let gt=0;gt<Math.round(13*_);gt++)At.lerpVectors(mt,xt,y(L,.42,1)),be(u,At.x,At.y,At.z,L()*6,L()*6,L()*6,y(L,.027,.059),yt.clone().multiplyScalar(y(L,.65,1.34)))}U=st}}const Y=Yt(228741),at=Yt(219641),ht=[[O,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[O,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[B,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[B,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[O,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[O,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[O,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[rt,et]of ht){let U=rt;for(const[Q,lt]of et){const ot=H(Q,lt,y(Y,.355,.452));X(U,ot,U===rt?.016:.01,.007);for(let st=0;st<8;st++){const dt=U.clone().lerp(ot,(st+.5)/8),[ut]=ve(it,dt.x,dt.z),mt=y(Y,-.132,.205),xt=H(ut+y(Y,-.094,.094),Math.max(Math.abs(ut)<.6?2.56:0,dt.y+mt),y(Y,.367,.592));X(dt,xt,.004,.0015);const At=new ct;for(let yt=0;yt<Math.round(24*_);yt++)At.lerpVectors(dt,xt,at()),be(d,At.x,At.y,At.z,y(at,.32,2.7),yt*2.4,at()*6,y(at,.046,.091),Je(at).multiplyScalar(y(at,.86,1.72)));if(Y()<.17)for(let yt=0;yt<6;yt++)At.lerpVectors(dt,xt,y(at,.7,1)),be(u,At.x,At.y,At.z,at()*6,at()*6,at()*6,y(at,.026,.051),Lo(at))}U=ot}}}{const q=Yt(22872196),L=new mn(1,7),H=L.getAttribute("position"),X=U=>Math.sign(U)*Math.pow(Math.abs(U),.58);for(let U=0;U<H.count;U++){const Q=H.getX(U),lt=H.getY(U),ot=H.getZ(U),st=.014*Math.sin(13*Q+9*ot+8*lt),dt=X(lt),ut=.068*Math.sin(5*Q+1.7*ot)+.044*Math.cos(8*ot-3*Q),mt=.86+.545*dt+(.5+.5*dt)*ut,xt=Ve.smoothstep(dt,-.96,-.08),At=Ve.smoothstep(mt,.427,.62),yt=At*Ve.smoothstep(Q,-.14,.75),gt=1.145+.125*xt+X(Q)*(.47+.111*xt+st-.055*dt*dt)+yt*(.269-.062*dt+.026*Math.cos(8*ot+4*lt)),Dt=-.56-.04*xt+X(ot)*(.291+.024*xt+st-.052*dt*dt)-At*(.042+.029*Math.max(0,-ot))-.026*yt,[qt,vt]=pt(it,gt,Dt);H.setXYZ(U,qt,mt,vt)}L.computeVertexNormals(),h.push(L);const Z=new ct,nt=new ct,B=U=>{const Q=3*Math.floor(U()*H.count/3);Z.fromBufferAttribute(H,Q).lerp(nt.fromBufferAttribute(H,Q+1),U()),Z.lerp(nt.fromBufferAttribute(H,Q+2),1-Math.sqrt(U()))};for(let U=0;U<Math.round(4900*_);U++){if(B(q),Z.y<.522)continue;const Q=Ve.smoothstep(Z.y,.34,1.4),lt=Je(q,2).multiplyScalar(y(q,.75,1.46)+Q*.69);be(d,Z.x,Z.y,Z.z,y(q,.12,2.36),U*2.4,q()*6.28,y(q,.052,.082),lt)}const O=Yt(22872143);for(let U=0;U<38;U++){const Q=.783+.835*(U+O())/38,lt=.303*Ve.smoothstep(Q,1.4,1.61),[ot,st]=pt(it,Q,y(O,-.909,-.849)),[dt,ut]=pt(it,Q+lt+y(O,-.07,.117),y(O,-.995,-.944)),mt=y(O,.524,.736),xt=.471;T(ot,.349,st,ot,xt,st,.006,.004),T(ot,xt,st,dt,mt,ut,.004,.002);for(let At=0;At<Math.round(37*_);At++){const yt=O(),gt=Je(O,O()<.44?2:0).multiplyScalar(y(O,.82,1.51));be(l,ot+yt*(dt-ot),xt+yt*(mt-xt),st+yt*(ut-st),y(O,.31,2.24),At*2.4,O()*6,Math.min(.82*(xt+yt*(mt-xt)-.425),y(O,.043,.079)),gt)}}const J=Yt(25402196),Y=Yt(21962286);for(let U=0;U<340;U++){B(Y);const[Q,lt]=ve(it,Z.x,Z.z);if(Z.y<.76||Q>.89||lt>-.51)continue;const[ot,st]=pt(it,Math.max(.592,Q-y(Y,.08,.175)),lt-.066),dt=Z.y+y(Y,-.018,.131);T(Z.x,Z.y,Z.z,ot,dt,st,.005,.002);for(let ut=0;ut<Math.round(15*_);ut++){const mt=Y();be(l,Z.x+(ot-Z.x)*mt,Z.y+(dt-Z.y)*mt,Z.z+(st-Z.z)*mt,y(Y,.27,2.1),ut*2.4,Y()*6,y(Y,.045,.073),Je(Y,2))}if(U%2)for(let ut=0;ut<5;ut++)be(l,ot,dt,st,Y()*6,ut*2.4,Y()*6,y(Y,.023,.045),Je(J,2))}const at=Yt(21962327);for(let U=0;U<192;U++){B(at);const[Q,lt]=ve(it,Z.x,Z.z);if(Z.y<.55||lt>-.77&&Z.y<1.25)continue;const[ot,st]=pt(it,Q+y(at,-.024,.024),Math.max(-1.023,lt-(lt<-.77?.044:.016))),dt=Z.y+y(at,.012,.061);T(Z.x,Z.y,Z.z,ot,dt,st,.004,.002);const ut=3+Math.floor(at()*4),mt=lt<-.83&&Q>.89&&dt>.77&&dt<1.24&&(Q>1.58||U%2===0),xt=Math.abs(Q-.85)<.035&&dt>1.3&&dt<1.4&&lt>-.86&&lt<-.68||Math.abs(Q-1.71)<.08&&dt>1.37&&lt>-.8&&lt<-.71;for(let At=0;At<ut;At++){const yt=y(at,.68,1.25),gt=mt?new ue(.49*yt,.63*yt,.99*yt):Je(J,2).multiplyScalar(yt);xt&&gt.setRGB(.42*yt,.56*yt,.95*yt),be(mt?v:l,ot,dt,st,y(at,.15,2.45),At*2.4+U,at()*6.28,y(at,.021,.044),gt)}}const ht=Yt(22872146),rt=new m3,et=new Pn;rt.direction.set(it.cx,0,it.cz);for(const[U,Q]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[lt,ot]=pt(it,U+y(ht,-.036,.051),-1.12);rt.origin.set(lt,Q-.052,ot);let st=1/0;for(let xt=0;xt<H.count;xt+=3)et.setFromAttributeAndIndices(H,xt,xt+1,xt+2),rt.intersectTriangle(et.a,et.b,et.c,!1,nt)&&(st=Math.min(st,nt.distanceTo(rt.origin)));if(!Number.isFinite(st))continue;rt.at(st,Z);const[dt,ut]=pt(it,U,y(ht,-1.026,-1.011));T(Z.x,Z.y,Z.z,dt,Q,ut,.0038,.002);for(let xt=0;xt<8;xt++){const At=(xt+ht())*.096,yt=Je(ht,2).multiplyScalar(y(ht,.83,1.38));be(l,Z.x+At*(dt-Z.x),Z.y+At*(Q-Z.y),Z.z+At*(ut-Z.z),y(ht,.33,2.18),xt*2.4,ht()*6,y(ht,.029,.046),yt)}const mt=4+Math.floor(4*ht());for(let xt=0;xt<mt;xt++){const At=2.4*xt,yt=.025*Math.sqrt(xt/mt),[gt,Dt]=pt(it,U+yt*Math.cos(At),-1.036),qt=Q+yt*Math.sin(At);T(dt,Q,ut,gt,qt,Dt,.0016,.001);const vt=y(ht,.89,1.38);be(v,gt,qt,Dt,y(ht,.69,1.84),y(ht,-.43,1.44),At,y(ht,.016,.027),new ue(.46*vt,.61*vt,1.04*vt))}}}{const q=it,L=Yt(21962287),H=Yt(2287591),X=new mn(1,4),Z=X.getAttribute("position"),nt=Q=>Math.sign(Q)*Math.pow(Math.abs(Q),.66);for(let Q=0;Q<Z.count;Q++){const lt=Z.getX(Q),ot=Z.getY(Q),st=Z.getZ(Q),dt=.018*Math.sin(7*lt+9*st+5*ot),ut=1-.24*Ve.smoothstep(ot,-.36,.91),[mt,xt]=pt(q,-1-.035*ot+nt(lt)*(.251+dt)*ut,-.43+nt(st)*(.134+dt)*ut);Z.setXYZ(Q,mt,.815+nt(ot)*(.462+dt)-.044*lt+.028*st,xt)}X.computeVertexNormals(),h.push(X);const B=X.getAttribute("normal"),O=new ct,J=new ct,Y=new ct,at=new ct,ht=new ct,rt=new ct,et=new H0,U=new Pn;for(let Q=0;Q<Z.count;Q+=3){U.setFromAttributeAndIndices(Z,Q,Q+1,Q+2),Y.fromBufferAttribute(B,Q);const lt=-Y.x*q.cx-Y.z*q.cz,ot=.18+.82*Ve.smoothstep(lt,-.45,.68),st=Math.floor(U.getArea()*ot*2950*Math.sqrt(_)+L());for(let dt=0;dt<st;dt++){if(O.lerpVectors(U.a,U.b,L()).lerp(U.c,1-Math.sqrt(L())),O.y<.458)continue;at.set(0,1,0),Math.abs(Y.y)>.94&&at.set(1,0,0),at.cross(Y).normalize().applyAxisAngle(Y,L()*Math.PI);const ut=Ve.smoothstep(O.y+y(L,-.108,.108),.68,1.32),mt=Ve.smoothstep(.55*Y.y+.36*lt+y(H,-.42,.42),-.25,.93),xt=Je(L,2).multiplyScalar(y(L,.58,1.12)+.72*mt+.19*ut);xt.r*=1.08+.34*mt,xt.b*=.61,O.y>1.17&&L()<.1&&xt.setRGB(.37,.13,.036);for(const At of[-1,1]){ht.copy(at).multiplyScalar(At).applyAxisAngle(Y,y(H,-.51,.51)).addScaledVector(Y,y(L,.26,1.08)),ht.y+=y(L,-.27,.31)+.54*ut,ht.normalize(),rt.crossVectors(ht,Y).normalize().applyAxisAngle(ht,y(L,-.78,.78)),et.makeBasis(rt,ht,J.crossVectors(rt,ht));const yt=y(L,.03,.051+.007*ut)*(.93+.18*mt)*Ve.smoothstep(O.y,.39,.49);et.scale(J.set(yt*y(H,.68,1.05),yt,yt)).setPosition(O),l.add(et,xt.clone().multiplyScalar(y(L,.64,1.26)))}}}}const m1=[-138.08,90.62],Rc=[-137.92,92.25];t0(...m1,...Rc,1.44,.8,0,0,!0);for(const q of Wu)t0(...q.from,...q.to,q.height,q.depth);for(const{at:[q,L],radius:H,height:X}of Ru){const Z=Math.max(2,Math.round((X-H)/(H*.4)));for(let nt=0;nt<Z;nt++)W(q,H*.8+(X-H*1.65)*nt/(Z-1),L,H*(.88+.12*Math.sin(Math.PI*(nt+.6)/Z)),230,0,d,.085);j.push({x:q,z:L,r:H*.8})}for(const q of Lu)q.pollard?Pe(...q.at,q.height,q.crown,!0):Ge(...q.at,q.height,q.crown,q.lean);const Al=(q,L)=>{for(const H of q){const X=new Rn(H.path.map(B=>new ct(...B)));for(let B=0;B<12;B++){const O=X.getPoint(B/12),J=X.getPoint((B+1)/12),Y=H.stem??1;T(O.x,O.y,O.z,J.x,J.y,J.z,(.03-B*.0018)*Y,(.0282-B*.0018)*Y)}const[Z,nt]=H.out;for(let B=0;B<H.leaves*_;B++){const O=Math.pow(L(),.75),J=X.getPoint(O),Y=L()*Math.PI*2,at=H.spread*Math.sqrt(L())*(.65+.35*Math.sin(O*23)),ht=Math.cos(Y)*at,rt=L()*Math.min(.42,H.spread*.7),et=J.x-nt*ht+Z*rt,U=J.y+Math.sin(Y)*at,Q=J.z+Z*ht+nt*rt;U<.55||(L()<H.pink?be(u,et,U,Q,L()*6,L()*6,L()*6,y(L,.05,.08),Lo(L)):be(d,et,U,Q,L()*6,L()*6,L()*6,y(L,.1,.16),Je(L)))}}};Al(Qu,Yt(2680));{const q=Yt(220654),L=Yt(220454),H=(O,J,Y)=>(T(O.x,O.y,O.z,J.x,J.y,J.z,Y,Y*.5),J),X=new ct,Z=(O,J,Y=!1,at=1)=>{H(O,J,.004);const ht=L()*Math.PI*2,rt=Math.ceil(5*Math.sqrt(_));for(let et=0;et<rt;et++){X.lerpVectors(O,J,(et+.55)/rt);for(let U=0;U<3;U++){const Q=Je(L,2).multiplyScalar(at*y(L,.86,1.48));Q.r*=1.18,be(d,X.x,X.y,X.z,y(L,.51,1.83),ht+2.094*U+1.04*et,y(L,-.54,.54),y(L,.075,.138),Q)}}if(Y){const et=new ue(.85,.046,.068);for(let U=0;U<4;U++)X.lerpVectors(O,J,1-.053*U),be(v,X.x,X.y,X.z,y(L,.4,1.6),ht+2.4*U,.18,y(L,.023,.035),et.clone().multiplyScalar(y(L,.81,1.25)))}},{inset:nt,height:B=.9}=Sr;for(const O of Sr.edges){const{len:J,point:Y}=Xn[O],at=J-(O===2?.7:O===8?1.06:.18);for(let ht=O===4?.7:.25;ht<at;ht+=y(q,.12,.28)){const[rt,et]=Y(ht,nt+y(q,-.16,.16)),U=new ct(rt,Po+B-.17,et),Q=O===6?J-ht:O===7?ht:2,lt=.27+.73*Ve.smoothstep(Q,.17,.98),ot=(O===2&&ht>.52?.26:.15)*q(),st=H(U,U.clone().add(new ct(.03,(.16+ot)*lt,.01)),.009);for(let dt=0;dt<6;dt++){const ut=dt*2.4+ht,mt=dt%2===0,xt=mt?U.clone().lerp(st,.26+.1*dt):st,At=xt.clone().add(new ct(.13*Math.cos(ut),(y(q,.04,.19)+(mt?.06:0))*lt,.13*Math.sin(ut)));Z(xt,At,!1,mt?.66:.93)}}}for(const O of co.shrubs){if(O.kind!=="oleander")continue;const[J,Y]=O.at,at=O.scale,ht=new ct(J,Po-.02,Y);for(let rt=0;rt<11;rt++){const et=rt*2.4,U=at*y(q,.06,.36),Q=H(ht,new ct(J+U*Math.cos(et),Po+at*y(q,.89,1.33),Y+U*Math.sin(et)),.017);D(Q.x,Q.y,Q.z,.16*at,1.15);for(let lt=0;lt<12;lt++){const ot=et+lt*2.4,st=at*y(q,.09,.27),dt=Q.clone().add(new ct(st*Math.cos(ot),at*y(q,.05,.3),st*Math.sin(ot)));Z(Q,dt,q()<.14)}}}for(const O of[2,4]){const{point:J,len:Y}=Xn[O],at=Yt(220600+O),ht=(rt,et,U)=>{const[Q,lt]=J(O===2?Y-rt:rt,nt+et);return new ct(Q,Po+U,lt)};for(let rt=0;rt<15;rt++){const et=rt*2.4,U=.2+.046*rt,Q=H(ht(.62,0,U-.09),ht(.5,.14*Math.sin(et),U+.052),.008);for(let lt=0;lt<6;lt++){const ot=U+y(at,.08,.23);Z(Q,ht(y(at,.43,.55),y(at,-.21,.21),ot))}}}}{const q=Yt(22060409),L=Yt(22060410),H=(gt,Dt,qt,vt)=>{const[St,zt]=Xn[gt].point(Dt,qt);return new ct(St,Po+vt,zt)},X=(gt,Dt,qt)=>(T(gt.x,gt.y,gt.z,Dt.x,Dt.y,Dt.z,qt,qt*.65),Dt),Z=new ue(.75,.031,.038),nt=new ue(.51,.57,.96),B=(gt,Dt,qt,vt,St)=>{X(gt,Dt,.0045);const zt=Math.ceil(5*Math.sqrt(_)),Bt=new ct,Lt=Je(L,L()<.55?2:1).multiplyScalar(y(L,.79,1.46));Lt.r*=1.31,Lt.g*=.77;for(let Xt=0;Xt<zt;Xt++){Bt.lerpVectors(gt,Dt,(Xt+.7)/zt);for(const ie of[-1,1])be(l,Bt.x,Bt.y,Bt.z,vt+y(L,-.46,.46),qt+ie*y(L,.31,1.22),y(L,-.55,.55),y(L,.068,.099),Lt.clone().multiplyScalar(y(L,.83,1.32)));St&&Xt>=zt-3&&be(v,Bt.x,Bt.y,Bt.z,y(L,.64,1.66),qt+y(L,-1.3,1.3),Xt*1.4,y(L,.025,.046),St)}};for(const[gt,Dt,qt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:vt,dz:St}=Xn[gt],zt=Math.atan2(-St,vt),Bt=H(gt,Dt,.43,y(q,.27,.51)),Lt=X(Bt,H(gt,Dt,.075,y(q,.213,.285)),.011),Xt=y(q,-.074,.074),ie=X(Lt,H(gt,Dt+Xt,-.104,.182),.008);for(const ce of[-1,0,1]){const je=Dt+Xt+ce*y(q,.062,.126),Be=.06+qt+(ce===0?0:y(q,.015,.074));B(ie,H(gt,je,-.15,Be),zt+ce*.75,y(q,1.43,2.46)+(.075-qt)*4)}}const O=co.shrubs.find(gt=>gt.id==="np-terrace-oleander-1"),[J,Y]=O.at,at=Yt(22061125),ht=new ct(J,Po-.02,Y);for(let gt=0;gt<11;gt++){const Dt=gt*2.4,qt=y(at,.1,.355),vt=y(at,1.31,1.87),St=(Xt,ie)=>new ct(J+Xt*Math.cos(Dt),Po+ie,Y+Xt*Math.sin(Dt)),zt=X(ht,St(qt*.45,.79),.023),Bt=X(zt,St(qt,vt-.3),.015),Lt=X(Bt,St(qt*.91,vt),.009);for(let Xt=0;Xt<12;Xt++){const ie=Bt.clone().lerp(Lt,Xt/11),ce=Dt+Xt*2.4,je=y(at,.1,.207),Be=ie.clone().add(new ct(je*Math.cos(ce),y(at,.033,.208),je*Math.sin(ce)));B(ie,Be,Math.PI/2-ce,y(at,.46,1.53),Xt>5&&at()<.26?Z:void 0)}}const rt=Xn[16],et=Math.atan2(rt.dz,-rt.dx),U=(gt,Dt,qt=.32)=>H(16,rt.len+gt,qt,Dt);let Q=U(.37,-.02);const lt=Yt(22060438);for(let gt=1;gt<=11;gt++){const Dt=1.91*(gt+y(lt,-.23,.16))/11,qt=Q;Q=X(qt,U(.37+.063*Math.sin(gt*1.6),Dt),.026-.0014*gt);for(let vt=0;vt<5;vt++){const St=(gt*5+vt)*2.4,zt=y(lt,.68,1),Bt=qt.clone().lerp(Q,y(lt,.08,.97)),Lt=.37+.215*zt*Math.cos(St),Xt=.39+.133*zt*Math.sin(St),ie=Math.min(1.95,Bt.y-Po+y(lt,.06,.26)),ce=U(Lt,ie,Xt);B(Bt,ce,et+St,.81);for(const je of[-1,1]){const Be=U(Lt+je*y(lt,.036,.084),Math.min(2.04,ie+y(lt,-.075,.174)),Xt+y(lt,-.035,.047));B(ce,Be,et+St+je*.83,y(lt,.48,1.88),gt>3&&lt()<.44?nt:void 0)}}}for(let gt=1;gt<=9;gt++){const Dt=.37-.16*gt;Q=X(Q,U(Dt,2.025+.024*Math.sin(gt)),.011);for(let qt=0;qt<5;qt++){const vt=U(Dt+y(q,-.11,.08),y(q,1.78,2.04),y(q,.285,.47));B(Q,vt,et+y(q,-1.51,1.51),2.16,q()<.24?nt:void 0)}}const ot=Yt(22060960),st=Yt(22060961),dt=U(.54,-.025,.59),ut=new ue(.93,.92,.92);for(const[gt,Dt,qt,vt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const St=X(dt,U(gt,Dt,qt),.012+.018*vt);D(St.x,St.y,St.z,vt*.72,1.23);const zt=y(ot,-.087,.085);for(let Bt=0;Bt<17;Bt++){const Lt=Bt*2.4+Dt*7,Xt=y(ot,-.6,1),ie=vt*Math.sqrt(1-Xt*Xt)*y(ot,1.04,1.38),ce=U(gt+ie*Math.cos(Lt)+zt*Xt,Dt+vt*Xt*1.38,qt+ie*Math.sin(Lt)),je=Dt>.36&&ot()<(Dt>1?.64:.29);if(B(St,ce,et+Lt,y(ot,.48,1.54),je?ot()<.35?ut:nt:void 0),je&&Xt>-.35){const Be=ce.clone().sub(St).normalize(),Ke=st()<.42?4:2;for(let ze=0;ze<Ke;ze++){const $e=Lt+ze*2.4,a0=ce.clone().addScaledVector(Be,y(st,.024,.041));a0.x+=.021*Math.cos($e),a0.z+=.021*Math.sin($e),a0.y+=y(st,-.012,.012),X(ce,a0,.0018),be(v,a0.x,a0.y,a0.z,y(st,.62,1.63),$e,y(st,-.55,.55),y(st,.028,.042),st()<.49?ut:nt)}}}}const mt=Yt(22040670);for(const{joint:gt,side:Dt,node:qt}of Ee){const vt=gt.y>3.81,St=gt.y<2.87,zt=Dt<0?.024:-.114,Bt=X(gt,qt(zt,gt.y+.063,.28),.013);if(vt||St){const Lt=X(Bt,qt(.16,gt.y+.034,.47),.009),Xt=vt?.134:.107;D(Lt.x,Lt.y,Lt.z,Xt,.92);for(let ie=0;ie<19;ie++){const ce=ie*2.4,je=qt(.21+.162*Math.cos(ce),gt.y+y(mt,-.034,.144),.52+.172*Math.sin(ce));B(Lt,je,ce,y(mt,.5,1.79))}}for(let Lt=0;Lt<12;Lt++){const Xt=y(mt,-.052,.207),ie=vt||St?y(mt,.064,.42):zt+y(mt,-.032,.022),ce=qt(ie,gt.y+Xt,y(mt,.35,.62));X(Bt,ce,.005);const je=Math.ceil(8*Math.sqrt(_)),Be=(vt||gt.y>3.46||St)&&mt()<(vt?.72:.28),Ke=Lt*2.4;for(let ze=0;ze<je;ze++){const $e=Bt.clone().lerp(ce,(ze+.72)/je);be(l,$e.x,$e.y,$e.z,y(L,.48,1.91),Ke+2.4*ze,y(L,-.63,.63),y(L,.058,.088),Je(L,1)),ze%2===0&&be(l,$e.x,$e.y,$e.z,y(L,.9,2.19),Ke+2.4*ze+Math.PI,y(L,-.55,.55),y(L,.059,.087),Je(L,2)),Be&&ze>=je-3&&be(u,$e.x,$e.y,$e.z,L()*6,Ke+2.4*ze,L()*6,y(L,.04,.059),Lo(L))}}}const xt=Yt(22060755),At=H(0,.47,.48,-.025),yt=X(At,H(0,.38,.44,.31),.024);for(const[gt,Dt,qt,vt]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const St=X(yt,H(0,Math.max(.09,gt*.82),.22,Math.max(.3,qt*.83)),.014),zt=X(St,H(0,gt,Dt,.27+Math.max(0,qt*.66)),.009),Bt=X(zt,H(0,gt,Dt,qt),.007);for(let Lt=0;Lt<12;Lt++){const Xt=Lt<4?St.clone().lerp(zt,(Lt+1)/4):zt.clone().lerp(Bt,(Lt-3)/8),ie=Lt*2.4+gt*3,ce=y(xt,.086,.164),je=Xt.clone().add(new ct(ce*Math.cos(ie),y(xt,-.095,.17),ce*Math.sin(ie)));if(je.y<Po+.17&&(Dt<0?je.x=Math.max(je.x,H(0,gt,-.085,0).x):je.z=Math.max(je.z,H(0,-.09,Dt,0).z)),B(Xt,je,ie,y(xt,.46,2.43)),xt()<vt){const Be=Lo(xt);for(let Ke=0;Ke<5;Ke++){const ze=Xt.clone().lerp(je,.6+.1*Ke);be(u,ze.x,ze.y,ze.z,xt()*6,Ke*2.4,xt()*6,y(xt,.038,.064),Be)}}}}}const Cc=new Yr(1,1,2,6),Nc=Cc.getAttribute("position");for(let q=0;q<Nc.count;q++){const L=Math.floor(q/3)/6,H=Nc.getX(q)*(.54+.65*Math.sin(Math.PI*L))*(1-.98*L**5);Nc.setXYZ(q,H,L,-.19*L*L+.018*Math.abs(H))}Cc.computeVertexNormals();{const q=Yt(29742363),L=Yt(22012972),H=(lt,ot,st)=>{const[dt,ut]=pt(De,lt,ot);return new ct(dt,st,ut)},X=(lt,ot)=>lt+ot>2.45&&lt-ot<4.27||lt+ot>6.31&&lt-ot<8.11,Z=new ct,nt=Math.round(6+7*_);for(const lt of dc){const ot=lt>6?.713:lt<3?.69:.644;for(const st of[-.3,0,.3]){const dt=lt+st,ut=X(dt,.32)?.968:1.015,mt=H(dt,ut,.316),xt=H(dt,ut,y(q,.363,.384)),At=H(dt+y(q,-.033,.033),ut,y(q,.495,.527));T(mt.x,mt.y,mt.z,xt.x,xt.y,xt.z,.015,.012),T(xt.x,xt.y,xt.z,At.x,At.y,At.z,.012,.007);const yt=y(q,.83,1.27),gt=ot+y(q,-.018,.023)+(dt>7.59?.084:0);for(const[Dt,qt,vt]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[gt,.975,2]]){const St=Dt<.48?xt:At;for(const zt of[-.154,-.052,.052,.154]){const Bt=dt+zt+y(q,-.022,.022),Lt=H(Bt,qt+y(q,-.014,.014),Dt+y(q,-1,1)*(vt?.031:.008));T(St.x,St.y,St.z,Lt.x,Lt.y,Lt.z,.0045,.0017);const Xt=L()*Math.PI*2;for(let ie=0;ie<nt;ie++){Z.lerpVectors(St,Lt,y(L,.59,1));const[ce,je]=ve(De,Z.x,Z.z),Ke=X(ce,.17)?qt>1.1?.498-Z.y:1.111-je:1.34-je,ze=.89*Math.min(je-.797,Ke),$e=y(L,.095,.133)*Math.pow(.5/_,.27),a0=Je(L,2).multiplyScalar(yt*(.77+.21*vt)*y(L,.78,1.33));a0.r*=1.27;const f0=vt?y(L,.61,1.98)-.14*vt:y(L,.62,1.69);be(l,Z.x,Z.y,Z.z,f0,Xt+ie*2.4,y(L,-.44,.44),Math.min($e,ze,(Z.y-.322)*(vt?2.35:4.45)),a0)}}}}}const B=(lt,ot,st,dt,ut)=>{const mt=H(ot,st,dt);return T(lt.x,lt.y,lt.z,mt.x,mt.y,mt.z,ut,ut*.72),mt},O=Yt(31722974),J=Yt(31712363),Y=(lt,ot,st,dt,ut)=>{const mt=B(lt,ot,st,dt,.014);for(let xt=0;xt<10;xt++){const At=lt.clone().lerp(mt,y(O,.44,1)),[yt,gt]=ve(De,At.x,At.z),Dt=xt*2.4+y(O,-.4,.4),qt=B(At,yt+Math.cos(Dt)*ut,Ve.clamp(gt+Math.sin(Dt)*.096,.948,X(yt,.32)?.961:1.159),At.y+y(O,-.09,.155),.004),vt=qt.y>1.41&&J()<.33,St=y(J,.109,.151)*(vt?.82:1),zt=y(J,.69,1.22),Bt=7+Math.round(2*_);for(let Lt=0;Lt<Bt;Lt++){const Xt=Dt+(Lt+y(J,-.17,.17))*Math.PI*2/Bt,ie=vt?Je(J,2).multiplyScalar(1.63):new ue(.039,.095,.058);ie.multiplyScalar(zt*y(J,.78,1.25));const ce=y(J,1.05,2.07)-(vt?.54:0);be(m,qt.x,qt.y,qt.z,ce,Xt,y(J,-.19,.19),St*y(J,.81,1),ie)}}},at=B(H(5.773,1.144,.316),5.773,1.144,.64,.047),ht=B(at,6.045,.942,.918,.037),rt=B(ht,5.893,1.104,1.18,.028),et=B(rt,5.985,1.077,1.57,.022),U=B(ht,6.264,.96,1.21,.025),Q=B(U,6.372,.951,1.568,.019);Y(at,5.59,1.079,.844,.134),Y(ht,5.648,1.04,.939,.121),Y(rt,5.664,1.096,1.369,.134),Y(et,5.728,1.109,1.765,.134),Y(et,6.111,1.026,1.685,.143),Y(Q,6.243,.954,1.831,.132),Y(Q,6.521,.958,1.725,.135),Y(U,6.495,.948,1.324,.127),Y(U,6.124,1.022,1.323,.141)}ae();const ir=hd.find(q=>q.id==="o13");j.push({x:ir.x,z:ir.z,r:.3});const[_d,Ed]=ve(De,ir.x+vc[0],ir.z+vc[1]),Il=(q,L)=>Math.hypot(q+_d,L-Ed)-.28,Fc=(q,L)=>q-6.46-.75*Math.max(0,L-2.4);(()=>{const q=Yt(3170755),L=Yt(3170756),H=(J,Y,at)=>{const[ht,rt]=pt(De,-J,Y);return new ct(ht,at,rt)},X=(J,Y,at)=>(T(J.x,J.y,J.z,Y.x,Y.y,Y.z,at,at*.43),Y),Z=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],nt=Yt(3170180),B=Yt(3169075),O=new ct;for(const[J,Y,at]of Z){const ht=Y>2.2,rt=X(H(J,Y,-.009),H(J,Y,at*.21),.008),et=q()*Math.PI*2,U=q()>.45,Q=(lt,ot)=>Math.min(ot-1.185-.038*lt,Fc(lt,ot)*.8,Il(lt,ot),3.36-ot,8.78-lt,ht?ot-2.09:Math.hypot(7.28-lt,Math.max(0,1.66-ot))-.255);for(let lt=0;lt<12;lt++){const ot=et+lt*2.4,st=y(B,.145,.224),dt=J+Math.cos(ot)*st,ut=Y+Math.sin(ot)*st;if(Q(dt,ut)<.044)continue;const mt=X(rt,H(.38*J+.62*dt,.38*Y+.62*ut,at*y(B,.28,.56)),.005),xt=X(mt,H(dt,ut,y(B,.016,.082)),.003),At=Math.ceil(12*Math.sqrt(_));for(let yt=0;yt<At;yt++){O.lerpVectors(mt,xt,(yt+B())/At);const[gt,Dt]=ve(De,O.x,O.z),qt=Math.min(.85*Q(-gt,Dt),O.y+.024,y(B,.072,.127));if(qt<.023)continue;const vt=Je(B,2).multiplyScalar(y(B,.36,.73));vt.g*=.79,be(m,O.x,O.y,O.z,y(B,.75,2.61),ot+yt*2.4,B()-.5,qt,vt)}}for(let lt=0;lt<10;lt++){const ot=et+lt*2.4,st=J<7&&Y<1.68&&lt%3===1,dt=y(q,.128,.215)+(st?.058:0),ut=J+dt*Math.cos(ot),mt=Math.max(6.53,ht?ut:Math.min(st?7.012:6.964,ut)),xt=Math.max(ht?2.17:1.221+.038*mt,Y+dt*Math.sin(ot));if(Il(mt,xt)<.087||Fc(mt,xt)<.095)continue;const At=lt%3!==0,yt=at*y(q,At?.84:.34,At?1.09:.71)+(At?.031:0),gt=X(rt,H(mt,xt,yt),.0036);for(let Dt=0;Dt<13;Dt++){O.lerpVectors(rt,gt,y(L,.19,At?.93:.99));const[qt,vt]=ve(De,O.x,O.z),St=Math.min(Q(-qt,vt),O.y);if(St<=.018)continue;const zt=Je(L,1).multiplyScalar(y(L,.81,1.54));zt.r*=1.61,zt.g*=.81,zt.b*=1.22,be(m,O.x,O.y,O.z,y(L,.51,2.13),ot+Dt*2.4,y(L,-.65,.65),Math.min(.86*St,y(L,.082,.143)),zt)}if(L()<(At?U?.97:.82:.45)){const Dt=(U?new ue(1.35,.238,1.34):new ue(.89,.104,.91)).multiplyScalar(y(L,.78,1.04)),qt=y(L,.024,.037);be(v,gt.x,gt.y,gt.z,y(L,.12,.66),ot,y(L,-.46,.46),qt,Dt.clone().multiplyScalar(.31));for(let vt=0;vt<4;vt++){const St=ot+1.57*vt,zt=qt*.44,Bt=Ve.smoothstep(Math.cos(St+3*mt-2*xt),.12,.92),Lt=Dt.clone().lerp(new ue(1.92,.94,1.72),.86*Bt);be(v,gt.x+zt*Math.sin(St),gt.y+.011,gt.z+zt*Math.cos(St),y(nt,.41,1.19),St,.25,qt*.66,Lt.multiplyScalar(y(nt,.76,1.35)))}(st||lt%4===1)&&nt()>.29&&(O.lerpVectors(rt,gt,y(nt,.68,.83)),be(v,O.x,O.y,O.z,y(nt,.21,.73),ot,.35,y(nt,.022,.034),Dt.clone().multiplyScalar(.68)))}}}})();{const q=Yt(31692207);for(const[L,H,X]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[Z,nt]=pt(De,-L,H);T(Z,-.018,nt,Z,.11,nt,.083,.062);for(let B=0;B<33;B++){const O=B/32,J=O*1.42+y(q,.12,.24),Y=B*2.4,at=De.cx*Math.sin(Y)+De.cz*Math.cos(Y),ht=-De.ax*Math.sin(Y)-De.az*Math.cos(Y),rt=Math.min(at<0?(H-2.13)/-at:1,ht<.75*Math.max(at,0)?Fc(L,H)/(.75*Math.max(at,0)-ht):1),et=Math.min(X*y(q,.81,1.06),rt*.81);Oo.set(J,Y,y(q,-.24,.24),"YXZ"),K0.compose(Go.set(Z,.104-.06*O,nt),Qo.setFromEuler(Oo),J0.set(et*1.94,et,et));const U=new ue(.126,.227,.181).lerp(new ue(.095,.12,.048),O**3);f.add(K0,U.multiplyScalar(y(q,.68,1.34)))}}}const _l=new oo(E0.geo,t.leaves),El=new oo(E0.geo,t.leaves),Gl=new oo(L4(),t.bracts,!1),lr=new oo(new mn(1),t.bracts,!1),Gd=(q,L,H,X)=>{const Z=new Tn().setFromEuler(new Hr(L,H,0,"YXZ")),nt=q.x*11+q.z*7,B=(O,J,Y,at,ht,rt,et,U,Q)=>{Go.set(J,Y,at).multiplyScalar(X).applyQuaternion(Z).add(q),Qo.setFromAxisAngle(J0.set(0,1,0),ht).premultiply(Z),O.add(K0.compose(Go,Qo,J0.set(rt,et,U).multiplyScalar(X)),Q)};B(v,0,.11,0,nt,.29,.2,.29,new ue(.187,.004,.018));for(let O=0;O<5;O++){const J=nt+O*Math.PI*2/5,Y=Math.sin(3*J);B(Gl,0,0,0,J,.953+.047*Y,.95+.21*Math.cos(J),.98+.063*Y,new ue(.8,.017,.032).multiplyScalar(.93+.21*Y))}B(lr,0,.016,0,0,.143,.097,.143,new ue(.18,.003,.012)),B(lr,0,.397,0,0,.046,.47,.046,new ue(.97,.12,.043));for(let O=0;O<12;O++){const J=nt+O*2.4;B(lr,.053*Math.sin(J),.52+O*.021,.053*Math.cos(J),J,.042,.049,.055,O>9?new ue(1.26,.13,.034):new ue(1.42,.77,.088))}};for(const[q,L]of S4.entries()){const H=G?.8:_,X=Yt(31692017+q),Z=St=>.29+.71*Ve.smoothstep(St,.55,1.13),nt=Yt(31692207+q),B=Yt(22073169+q),O=Yt(31691701+q),J=Yt(3169123+q),Y=new ct,at=new ct,ht=new ct,rt=L.map(([St,zt])=>new R0(St,zt)),et=rt.slice(1).map((St,zt)=>St.clone().sub(rt[zt]).normalize()),U=rt.map((St,zt)=>{const Bt=et[Math.max(zt-1,0)],Lt=et[Math.min(zt,et.length-1)],Xt=1/(1+Bt.dot(Lt));return new R0(-Bt.y-Lt.y,Bt.x+Lt.x).multiplyScalar(Xt)}),Q=[{p:rt[0],offset:U[0],s:0}];let lt=0;for(let St=0;St<et.length;St++){const zt=rt[St].distanceTo(rt[St+1]),Bt=Math.ceil(zt/.094);for(let Lt=1;Lt<=Bt;Lt++)Q.push({p:rt[St].clone().lerp(rt[St+1],Lt/Bt),offset:U[St].clone().lerp(U[St+1],Lt/Bt),s:lt+zt*Lt/Bt});lt+=zt}const ot=Yt(31690344+q),st=Array.from({length:Math.ceil(lt/.54)+2},()=>ot()),dt=Q.map(({s:St})=>{const zt=St/.54,Bt=Math.floor(zt),Lt=Ve.lerp(st[Bt],st[Bt+1],Ve.smoothstep(zt-Bt,0,1));return{open:Lt,height:.491+Lt**3*(q?.104:.152)+y(ot,-.014,.024),lean:y(ot,-.025,.025)}}),ut=Yt(31690917+q),mt=Yt(31690918+q),xt=(St,zt,Bt,Lt)=>T(St.x,St.y,St.z,zt.x,zt.y,zt.z,Bt,Lt,P);for(let St=1;St<Q.length;St+=2+Math.floor(3*ut())){const{p:zt,offset:Bt,s:Lt}=Q[St],Xt=Bt.clone().normalize(),ie=($e,a0,f0)=>{const i0=Ve.clamp($e,-Lt-.038,lt-Lt+.038);return new ct(zt.x+i0*Xt.y+a0*Xt.x,f0,zt.y-i0*Xt.x+a0*Xt.y)},ce=ie(0,y(ut,-.072,.072),.442),je=ie(y(ut,-.057,.057),y(ut,-.082,.082),y(ut,.5,.6)),Be=y(ut,.025,.041);xt(ce,je,Be,Be*.84);const{open:Ke,height:ze}=dt[St];for(let $e=0;$e<5;$e++){const a0=$e*2.4+Lt+y(ut,-.52,.52),f0=Math.sin(a0),i0=Math.cos(a0),p0=ie(f0*.146,i0*.138,y(ut,.558,.711)),w0=ie(f0*.251,i0*.164,y(ut,.946,1.075));xt(je,p0,Be*.53,.011),xt(p0,w0,.011,.006);const W0=ie(f0*.32-i0*.091,i0*.22+f0*.063,Math.max(.539,ze+y(mt,-.04,.226)));xt(p0,W0,.009,.004);for(let X0=0;X0<2;X0++){const io=p0.clone().lerp(W0,y(mt,.48,1)),Jo=y(mt,.155,.262)*(X0===0||i0>0?1:-1),sa=f0*.287+y(mt,-.19,.18),hr=ie(sa,Jo,Math.max(.515,W0.y+y(mt,-.166,.123)));if(xt(io,hr,.005,.002),mt()<Ke*.37)continue;const dr=Math.ceil((16-5*Ke)*Math.sqrt(H));for(let aa=0;aa<dr;aa++){const as=io.clone().lerp(hr,y(mt,.29,1)),Dd=Math.min(as.y-.468,y(mt,.061,.103)),qd=y(mt,.48,2.79),Wd=mt()-.5,Wl=Je(mt,2).multiplyScalar(y(mt,.18,.47)).lerp(new ue(.036,.039,.027),.41);if(G){const Ld=-(Xt.x*De.ax+Xt.y*De.az)*Jo;if(X()>(Ld>.02?1:.61))continue;Wl.multiplyScalar(Z(as.y))}be(l,as.x,as.y,as.z,qd,a0+aa*2.4,Wd,Dd,Wl)}}}}const At=new Ho(2,2,2,Q.length-1,8,8).toNonIndexed(),yt=At.getAttribute("position"),gt=new Float32Array(yt.count);for(let St=0;St<yt.count;St++){const zt=Math.round((yt.getX(St)+1)*.5*(Q.length-1)),{p:Bt,offset:Lt,s:Xt}=Q[zt],ie=.5*(yt.getY(St)+1),ce=yt.getZ(St),je=Math.min(Xt,lt-Xt);gt[St]=je;const Be=1-Ve.smoothstep(je,0,.32),Ke=Ve.smoothstep(ie,0,.28),{height:ze,lean:$e,open:a0}=dt[zt],f0=ze+.042*ce*ce+ce*($e+.034*a0),i0=.134+$e*(1-ie)+Ke*(.109+.015*Math.sin(8*Xt+2*ce)+.012*Math.sin(25*Xt+9*ie)-.029*ie**7),p0=i0*Math.sqrt(Math.max(0,1-ce*ce))*Be,w0=(q===0&&Xt<lt*.5?.098:.153)*(1-Ve.smoothstep(je,0,.68)),W0=Xt<lt*.5?w0-p0:p0-w0,X0=Xt<lt*.5?et[0]:et[et.length-1],io=1.382+.031*Math.sin(3.42*Xt+q)+.022*Math.cos(10*Xt+ce)-.054*ce**6-.046*Be;yt.setXYZ(St,Bt.x+X0.x*W0+Lt.x*ce*i0,f0+(io-f0)*ie,Bt.y+X0.y*W0+Lt.y*ce*i0)}At.computeVertexNormals(),h.push(At);const Dt=new Pn,qt=new ct,vt=new ct;for(let St=0;St<yt.count;St+=3){Dt.setFromAttributeAndIndices(yt,St,St+1,St+2),Dt.getNormal(qt);const zt=-(qt.x*De.ax+qt.z*De.az),Bt=zt>.63&&Math.abs(qt.y)<.69&&Math.min(gt[St],gt[St+1],gt[St+2])>.28,Lt=Math.floor(Dt.getArea()*(qt.y<-.6||zt<-.33?154:694)*H+nt());for(let Xt=0;Xt<Lt;Xt++){vt.lerpVectors(Dt.a,Dt.b,nt()).lerp(Dt.c,1-Math.sqrt(nt()));const ie=.5+.3*Math.sin(4*vt.x+6*vt.z)+.2*Math.cos(10*vt.z+7*vt.x),ce=Math.sin(14*vt.x+7*vt.z-13*vt.y),je=nt()<.067+.12*ie+.163*Math.max(0,qt.y),Be=$o(vt,je,nt(),!0),Ke=Bt?Io(vt):0;Be.multiplyScalar((.27+.47*vt.y)*(.52+.86*ie)*(.92+.15*ce)*(1-.44*Ke));const ze=Bt?Math.cos(8*vt.x-10*vt.z+5*vt.y)*Math.sin(14*vt.y+6*vt.z):0,$e=(je?.84:1.79)+.44*ce+y(nt,-.61,.61)+ze*.45,a0=Math.atan2(qt.x,qt.z)+.78*ce+y(nt,-.89,.89),f0=Math.min(vt.y-.47,(je?y(nt,.028,.066):y(nt,.039,.087))*(1-.39*Ke)),i0=y(nt,-.93,.93);if(G&&Be.multiplyScalar(Z(vt.y)),(!G||je||zt>.43||qt.y>.46||X()<.36)&&be(zt>.43||je?E0:l,vt.x,vt.y,vt.z,$e,a0,i0,f0,Be),Bt&&vt.y>.604&&vt.y<1.34){vt.y>.68&&vt.y<1.23&&J()<.048+.19*Ke&&Uo(vt,qt,!0,J);const p0=O()<.5?-1:1,w0=O()<.41?2:1;for(let W0=0;W0<w0;W0++){const X0=p0*(W0?-1:1)*y(O,1.08,2.77);Y.set(0,1,0).projectOnPlane(qt).normalize().applyAxisAngle(qt,X0).addScaledVector(qt,y(O,.44,.91)).normalize(),at.crossVectors(Y,qt).normalize().applyAxisAngle(Y,y(O,-.52,.52)),ht.crossVectors(at,Y);const io=y(O,.044,.093)*(1-.47*Ke)*(1+.21*ze);K0.makeBasis(at,Y,ht).scale(J0.set(io*y(O,.76,1.34),io,io*(1+.38*ce))).setPosition(vt);const Jo=$o(vt,O()<.11,O(),!0);if(G){if(W0&&io<.079)continue;Jo.multiplyScalar(Z(vt.y))}_l.add(K0,Jo.multiplyScalar((.38+.4*vt.y)*(.61+.67*ie)*(1-.37*Ke)))}}if(Bt&&vt.y>.68&&vt.y<.87&&k0()<.12+.23*ze){const p0=new ct(qt.x*.47,-1,qt.z*.47).addScaledVector(new ct(qt.z,0,-qt.x),y(k0,-.69,.69)).normalize(),w0=vt.clone().addScaledVector(p0,y(k0,.068,.139));xt(vt,w0,.0033,.0012);for(let W0=0;W0<6;W0++){const X0=vt.clone().lerp(w0,(W0+1)/6),io=p0.clone().applyAxisAngle(qt,(W0%2?1:-1)*y(k0,.24,1.36)),Jo=io.clone().cross(qt).normalize().applyAxisAngle(io,y(k0,-.67,.67)),sa=Math.min(y(k0,.042,.086),(X0.y-.478)*.88);K0.makeBasis(Jo,io,Jo.clone().cross(io)).scale(J0.set(sa*y(k0,.84,1.18),sa,sa)).setPosition(X0),Dn.add(K0,$o(X0,!1,k0(),!0).multiplyScalar(G?.78*Z(X0.y):.78))}}if(!q&&vt.y>1.09&&qt.y>.26&&B()<.008){const p0=vt.clone().addScaledVector(qt,.065),w0=Math.atan2(qt.x,qt.z),W0=new ct(Math.cos(w0),0,-Math.sin(w0)),X0=vt.clone().lerp(p0,.48).addScaledVector(W0,.009);xt(vt,X0,.005,.004),xt(X0,p0,.004,.003);for(const io of[-1,1]){const Jo=X0.clone().addScaledVector(W0,.023*io).addScaledVector(qt,.011);xt(X0,Jo,.0027,.0014),be(El,Jo.x,Jo.y,Jo.z,1.29,w0+io*1.24,.18*io,.043,new ue(.092,.137,.046))}Gd(p0,y(B,.48,1.37),w0,y(B,.044,.062))}}}}{const q=c0([-165.46,31.77],[3.83,-2.46]),L=(at,ht,rt,et)=>[...ve(Me,...pt(q,at,-rt)),ht,et],H=Nt([L(3.49,yo-.01,.289,.052),L(3.63,.91,.291,.045),L(3.71,1.31,.248,.039),L(3.96,1.77,.24,.046),L(3.86,2.11,.225,.037),L(3.73,2.48,.254,.043),L(3.38,2.68,.29,.031),L(3.11,2.77,.291,.027),L(2.86,2.79,.281,.023),L(2.72,2.96,.274,.019),L(2.23,3.04,.28,.015),L(1.9,3.18,.31,.009),L(1.47,2.95,.27,.004)]),X=Yt(31673169),Z=Yt(31673170),nt=(at,ht,rt)=>T(at.x,at.y,at.z,ht.x,ht.y,ht.z,rt,rt*.48,P),B=H.getPoint(.25),O=Nt([[...ve(Me,B.x,B.z),B.y,.034],L(4.11,1.98,.182,.029),L(4.16,2.26,.192,.026),L(4.01,2.53,.243,.022),L(3.86,2.81,.269,.019),L(3.49,3.01,.291,.016),L(3.16,3.24,.312,.012),L(2.64,3.14,.29,.008),L(2.01,3.28,.32,.005)]),J=Yt(31672207),Y=Yt(3167391);for(const[at,ht]of[[H.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[H.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[O.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[H.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const rt=Nt([[...ve(Me,at.x,at.z),at.y,.019],...ht.map(([et,U,Q],lt)=>L(et,U,Q,.016-.003*lt))]);for(let et=0;et<13;et++){const U=rt.getPoint((et+.6)/13),[Q,lt]=ve(q,U.x,U.z),[ot,st]=pt(q,Math.max(1.31,Q+y(Y,-.225,.17)),lt-y(Y,.01,.178)),dt=new ct(ot,U.y+y(Y,-.1,.236),st);if(nt(U,dt,.005),!(et<3||Y()<.23))for(let ut=0;ut<Math.ceil(23*_);ut++){const mt=U.clone().lerp(dt,y(Y,.23,1));be(m,mt.x,mt.y,mt.z,y(Y,.55,2.6),ut*2.4+et,Y()-.5,y(Y,.056,.108),Je(Y,1).multiplyScalar(y(Y,.58,1.16)))}}}Nt([L(3.57,yo-.01,.329,.029),L(3.81,.91,.297,.023),L(3.92,1.24,.318,.02),L(3.9,1.58,.295,.026),[...ve(Me,B.x,B.z),B.y,.027]]);for(const[at,ht]of[[B,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[B,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[H.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[O.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[H.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[H.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[H.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const rt=at.y>2.4,et=Nt([[...ve(Me,at.x,at.z),at.y,rt?.019:.008],...ht.map(([U,Q],lt)=>L(U,Q,Q>3.3?.448:.312,.004+(rt?.014:.004)*(1-(lt+1)/ht.length)))]);for(let U=0;U<ht.length*2;U++){const Q=et.getPoint((U+1)/(2*ht.length)),[lt,ot]=ve(q,Q.x,Q.z),[st,dt]=pt(q,Math.min(4.47,Math.max(rt?1.27:3.58,lt+(U%2?1:-1)*y(J,.095,.273))),ot-y(J,.043,.109)),ut=new ct(st,Math.min(4.02,Q.y+y(J,-.084,.23)),dt);if(nt(Q,ut,rt?.006:.003),!rt)continue;const mt=Math.ceil(14*_);for(let xt=0;xt<mt;xt++){const At=Q.clone().lerp(ut,(xt+.5)/mt);be(l,At.x,At.y,At.z,y(J,.43,2.5),U+xt*2.4,J()*6,y(J,.054,.104),Je(J,1).multiplyScalar(.73)),lt<1.72&&xt>=mt-4&&be(u,At.x,At.y,At.z,J()*6,xt*2.4,J()*6,y(J,.039,.064),Lo(J).multiplyScalar(.68))}}}for(const[at,ht,rt]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const et=O.getPoint(at),[U,Q]=ve(q,et.x,et.z),lt=(st,dt,ut)=>{const[mt,xt]=pt(q,U+st,Q-ut);return new ct(mt,Math.min(3.34,et.y+dt),xt)},ot=lt(.66*ht,.45*rt,.044);nt(et,ot,.005);for(let st=0;st<6;st++){const dt=lt(ht+y(J,-.11,.11),rt+y(J,-.13,.09),y(J,.05,.17));nt(ot,dt,.003);for(let ut=0;ut<Math.ceil(9*_);ut++){const mt=ot.clone().lerp(dt,J());be(d,mt.x,mt.y,mt.z,y(J,.78,2.4),ut*2.4+st,J()*6.28,y(J,.067,.106),Je(J,1))}if(at>.84)for(let ut=0;ut<5;ut++){const mt=dt.clone().lerp(ot,y(J,0,.29));be(u,mt.x,mt.y,mt.z,J()*6,2.4*ut,J()*6,y(J,.041,.063),new ue(.58,.038,.171).multiplyScalar(y(J,.74,1.29)))}}}for(let at=0;at<22;at++){const ht=H.getPoint(.46+.54*at/22),[rt,et]=ve(q,ht.x,ht.z),U=(dt,ut,mt)=>{const[xt,At]=pt(q,Math.min(4.24,rt+dt),et-mt);return new ct(xt,Math.min(3.36,ht.y+ut),At)},Q=at%3===0?1:-1,lt=rt>3.72?.21:.45,ot=U(Q*y(X,.04,.18),y(X,.055,.27),y(X,.025,.075));nt(ht,ot,.006);const st=at>7&&X()<.35;for(let dt=0;dt<4;dt++){const ut=U(Q*y(X,.13,lt),y(X,rt>3?.15:-.14,.52),y(X,.045,.171));nt(ot,ut,.003);const mt=Math.ceil(10*_);for(let xt=0;xt<mt;xt++){const At=ot.clone().lerp(ut,(xt+.72)/mt);be(d,At.x,At.y,At.z,y(Z,.45,2.57),xt*2.4+at,Z()*6.28,y(Z,.064,.105),Je(Z,1)),st&&xt>=mt-2&&be(u,At.x,At.y,At.z,Z()*6,xt*2.4,Z()*6,y(Z,.033,.054),Lo(Z))}}}}{const q=Yt(317029740),L=(rt,et,U)=>{const[Q,lt]=pt(De,rt,et);return new ct(Q,U,lt)},H=(rt,et,U)=>(T(rt.x,rt.y,rt.z,et.x,et.y,et.z,U,U*.57),et),X=(rt,et,U)=>{const Q=q()*Math.PI*2;for(let lt=0;lt<5;lt++){const ot=U?new ue(.145,.196,.057):new ue(.04,.086,.041);be(m,rt.x,rt.y,rt.z,y(q,.68,2.19),Q+lt*2.4,y(q,-.68,.68),et*y(q,.67,1.19),ot.multiplyScalar(y(q,.68,1.43)))}},Z=(rt,et,U)=>{const Q=rt.clone().lerp(et,.58);Q.y+=.082,H(rt,Q,.009),H(Q,et,.006);for(let lt=0;lt<9;lt++){const ot=lt<4?rt.clone().lerp(Q,.19+.2*lt):Q.clone().lerp(et,(lt-4)*.25),st=lt*2.4+q(),dt=ot.clone().add(new ct(U*Math.cos(st),y(q,-.105,.146),U*Math.sin(st)));if(H(ot,dt,.003),X(dt,.125,lt>6),X(dt.clone().lerp(ot,.52),.103,!1),lt<3||q()<.2)continue;const ut=new ue(y(q,.42,.78),.021,y(q,.3,.62));for(let mt=0;mt<Math.ceil(6*Math.sqrt(_));mt++){const xt=dt.clone().lerp(ot,y(q,0,.46));xt.x+=y(q,-.033,.033),xt.z+=y(q,-.032,.032),be(u,xt.x,xt.y,xt.z,y(q,.33,2.66),mt*2.4,q()*6,y(q,.029,.055),ut.clone().multiplyScalar(y(q,.66,1.34)))}}},nt=L(-.152,-1.31,2.285),B=L(.064,-1.128,2.62),O=L(-.205,-1.745,2.285);for(const[rt,et,U]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])Z(et<-1.69?O:nt,L(rt,et,U),.139);for(const[rt,et,U]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])Z(B,L(rt,et,U),.115);Z(L(.005,1.16,2.555),L(-.15,1.49,2.83),.15);for(let rt=0;rt<17;rt++){const et=2.4*rt,U=L(-.38,-1.79,.013),Q=H(U,L(-.44-.173*Math.cos(et),-1.79+.27*Math.sin(et),y(q,.119,.314)),.007);X(Q,.112,!0),X(Q.clone().lerp(U,.36),.1,!1)}const J=(rt,et,U,Q,lt)=>{const ot=L(rt,et,U),st=H(ot,L(rt+.019,et-.035,U+.36*lt),.023);for(let dt=0;dt<23;dt++){const ut=dt*2.4,mt=Q*y(q,.36,1),xt=L(rt+mt*Math.sin(ut),et+mt*Math.cos(ut),U+lt*y(q,.45,1));H(st,xt,.006);for(let At=0;At<4;At++)X(xt.clone().lerp(st,.19*At),.105,dt%4===0)}};J(-.49,-3.975,0,.276,.397),J(-.55,-4.53,0,.33,.534),J(-.43,-1.78,.015,.213,.295),J(1.255,1.077,.318,.138,.805),J(1.835,1.073,.318,.127,1.08),J(2.186,1.081,.318,.13,.916),Z(O,L(-.345,-2.351,2.139),.123),Z(O,L(-.426,-1.958,2.43),.154),Z(B,L(.224,-.465,2.736),.099);const Y=(rt,et,U)=>L(rt,et+M0(-rt),U),at=Yt(3170175),ht=(rt,et,U)=>{const Q=rt.clone().lerp(et,.61);Q.y+=y(at,.024,.079),H(rt,Q,.009),H(Q,et,.005);const lt=Math.ceil(19*Math.sqrt(_));for(let ot=0;ot<lt;ot++){const st=Q.clone().lerp(et,at()),dt=Math.min(st.y-.51,y(at,.043,.082)),ut=new ue(.058,.078,.043).multiplyScalar(y(at,.27,.94));be(E0,st.x,st.y,st.z,y(at,1.37,2.66),U+y(at,-1.25,1.25),at()-.5,dt,ut)}};for(let rt=0;rt<9;rt++){const et=-.52-.371*rt,U=1.77+y(q,-.045,.045),Q=H(Y(et,U,.455),Y(et+.05,U-.026,.637),y(q,.021,.038));for(let lt=0;lt<(rt===5?1:4);lt++){const ot=Y(et+y(at,-.16,.1),y(at,1.368,1.465),y(at,.558,.686));ht(Q,ot,Math.atan2(-De.cx,-De.cz))}for(let lt=0;lt<5;lt++){const ot=Y(et+y(q,-.2,.2),U+y(q,-.22,.24),y(q,.73,.88));H(Q,ot,.014),lt%2===0&&X(ot,.078,!1)}}for(let rt=0;rt<5;rt++){const et=1.57+rt*.099,U=Y(-3.55-.107*Math.sin(rt*.79),et,.45),Q=H(U,Y(-3.671,et+y(q,-.074,.074),y(q,.53,.608)),.028);for(let lt=0;lt<4;lt++){const ot=H(Q,Y(y(q,-3.88,-3.61),et+y(q,-.122,.122),y(q,.69,.79)),.016);lt%2&&X(ot,.084,!1);const st=(rt+q())*Math.PI/5,dt=Y(-3.6-.318*Math.sin(st),1.775-.315*Math.cos(st),y(q,.55,.68));H(Q,dt,.007),rt!==2&&lt%2&&ht(Q,dt,Math.atan2(-De.ax,-De.az));const ut=Math.ceil((rt===2?5:16)*Math.sqrt(_));for(let mt=0;mt<ut;mt++){const xt=dt.clone().lerp(Q,y(q,0,.56));be(E0,xt.x,xt.y,xt.z,y(q,.32,2.46),mt*2.4,q()-.5,Math.min(y(q,.056,.09),xt.y-.51),Je(q,1).multiplyScalar(y(q,.37,.83)))}}}}for(const q of[_l,El,G0,Dn])for(let L=0;L<q.mats.length;L++)E0.mats.push(q.mats[L]),E0.cols.push(q.cols[L]);b4({deckRow:[x0.x0+.6,c2,x0.z1-.55],hedge:l,flower:v,cores:h,density:_,place:be,trunk:T});const Tl=new oo(Cc,t.fronds);{const q=Yt(22040816),L=(Z,nt,B,O,J)=>{const Y=Xn[10],at=Nt([0,.43,1].map(ht=>{const[rt,et]=Y.point(Z+J*ht*ht,nt+.065*ht),[U,Q]=ve(Me,rt,et);return[U,Q,Po-.04+(B+.04)*ht,.049-.022*ht]}),b);for(let ht=0;ht<102;ht++){const rt=ht/102,et=O*y(q,.74,1.05)*(.77+.23*Math.sin(rt*Math.PI)),U=new H0().makeRotationFromEuler(new Hr(-rt*2.68+y(q,-.13,.09),2.4*ht+q()*.19,y(q,-.18,.18),"YXZ"));U.scale(new ct(et*.082,et,et)),U.setPosition(at.getPointAt(1-.18*rt/B));const Q=new ue(.27,.32,.085).multiplyScalar(y(q,.71,1.26)*(1-.48*rt));Tl.add(U,Q)}};L(3.48,1.66,1.86,.46,.08),L(3.48,1.96,1.27,.51,-.05),L(-.11,1.81,2.2,.51,-.1);const H=Yt(22060625),X=Yt(22040813);for(const Z of[-1,1]){const nt=Ee.filter(U=>U.side===Z).pop();if(!nt)continue;const{joint:B,node:O}=nt,J=Z<0,Y=(U,Q,lt)=>(T(U.x,U.y,U.z,Q.x,Q.y,Q.z,lt,lt*.66),Q),at=Y(B,O(-.08,4.03,.54),.021),ht=new ct,rt=(U,Q,lt)=>{let ot=U;for(const[st,dt,ut]of Q){const mt=Y(ot,O(st,dt,ut),lt);lt*=.76;const xt=8+Math.floor(H()*5);for(let At=0;At<xt;At++){const yt=ot.clone().lerp(mt,(At+H())/xt),gt=(At%2?1:-1)*y(H,.11,.26),Dt=H()<.35,qt=dt+y(H,-.17,.17),vt=y(H,.61,.96),St=Y(yt,O(st+gt*.42,Math.max(3.92,qt),vt),.005),zt=Y(St,O(Ve.clamp(st+gt,J?-1.1:-.74,.65),Math.max(3.85,qt+(Dt?-.2:.13)),vt+y(H,-.13,.14)),.003),Bt=H()<(J?.73:.49),Lt=Math.ceil(9*Math.sqrt(_));for(let Xt=0;Xt<Lt;Xt++){const ie=(Xt+.83)/Lt;ie<.5?ht.lerpVectors(yt,St,ie*2):ht.lerpVectors(St,zt,ie*2-1);const ce=2.4*Xt+At;for(const je of[ce,ce+Math.PI])be(d,ht.x,ht.y,ht.z,y(X,.72,2.36),je,y(X,-.61,.61),y(X,.082,.138),Je(X,Xt<Lt/2?1:0));Bt&&Xt>=Lt-3&&be(u,ht.x,ht.y,ht.z,X()*6,ce,X()*6,y(X,.054,.083),Lo(X))}}ot=mt}return ot},et=rt(at,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(J){const U=rt(et,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);rt(U,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),rt(U,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),rt(et,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),rt(at,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else rt(et,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),rt(et,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),rt(et,[[-.08,4.54,.77],[.03,4.79,.68]],.009),rt(at,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const jl=[0,2,3,0,3,4,0,4,5,0,5,6],Dl=q=>{const L=[];for(let H=0;H<8*q;H+=8)L.push(H,H+1,H+3,H,H+3,H+5,H,H+5,H+7);return L};n.add(ye.build("pool-strelitzia")),n.add(...E0.leafBatches("elena-gate-hedge",G?2:0,V0));const Td=M.reduce((q,L)=>q+L.getAttribute("position").count,0),Vc=M.reduce((q,L)=>q+(L.index??L.getAttribute("position")).count,0);{const q=Yt(22042206);for(const[L,H]of Ie){const X=L===-178.87?1:-1,Z=new pa(1,12,3,0,Math.PI*2,0,Math.PI/2),nt=Z.getAttribute("position");for(let B=0;B<nt.count;B++){const O=nt.getX(B),J=nt.getZ(B),Y=nt.getY(B),at=.1*Math.sin(9*O+5*J+L)+.06*Math.cos(11*J-4*O),ht=(O*X>0?.335:.224)*O*(1+at),rt=(J<0?.157:.216)*J*(1-at),et=.023*Y*Y-.005+.035*at*(1-Y);nt.setXYZ(B,.919*ht+.395*rt,et,-.395*ht+.919*rt)}Z.computeVertexNormals(),Z.translate(L,0,H),M.push(Z),T(L,-.012,H,L+.018,.24,H+.013,.119,.058);for(let B=0;B<18;B++){const O=2.4*B+y(q,-.18,.18),J=B/17,Y=.045+.061*J,at=new ue(.16,.21,.071).lerp(new ue(.58,.36,.18),J);Go.set(L+Y*Math.sin(O),.005,H+Y*Math.cos(O));const ht=.06+J*J*(.93+.37*Math.sin(3*O));Oo.set(ht,O,y(q,-.42,.42),"YXZ"),J0.set(y(q,.32,.6),(.49-.35*J)*y(q,.79,1.18),.24),X<0&&J0.multiplyScalar(1+.39*Math.min(0,Math.cos(O))),f.add(K0.compose(Go,Qo.setFromEuler(Oo),J0),at.multiplyScalar(y(q,.62,1.23)))}}}{const q=Yt(22452679),L=new ct(Rc[0]-m1[0],0,Rc[1]-m1[1]).normalize(),H=new ct(-L.z,0,L.x),X=new ct,Z=new ct,nt=new ct,B=Math.round(17*Math.sqrt(_));for(let O=0;O<B;O++)for(let J=0;J<B;J++){const Y=.656*((J+y(q,.08,.92))/B-.5),at=.67+.67*(O+y(q,.08,.92))/B,ht=.003+b0(Y,at);X.set(m1[0],at,m1[1]).addScaledVector(H,Y).addScaledVector(L,ht);const rt=q()*Math.PI*2,et=Je(q,1).multiplyScalar(.75+.58*(at-.67));for(let U=0;U<3;U++){const Q=rt+U*2.094;Z.copy(H).multiplyScalar(Math.cos(Q)).addScaledVector(L,-y(q,.34,.97)),Z.y=Math.sin(Q)+.22,at<.74&&(Z.y=Math.abs(Z.y)),Z.normalize(),nt.crossVectors(L,Z).normalize().applyAxisAngle(Z,y(q,-.54,.54));const lt=y(q,.068,.107);K0.makeBasis(nt,Z,J0.crossVectors(nt,Z)).scale(J0.setScalar(lt)).setPosition(X),l.add(K0,et.clone().multiplyScalar(y(q,.72,1.46)))}}}const un=Yt(2208);{const q=Yt(31681);for(const{from:L,to:H,height:X,depth:Z}of Cf){const nt=Math.hypot(H[0]-L[0],H[1]-L[1]),B=(H[0]-L[0])/nt,O=(H[1]-L[1])/nt,[J,Y]=[(L[0]+H[0])/2,(L[1]+H[1])/2],at=new ct(nt/2,X/2,Z/2),ht=.2,rt=(ot,st)=>{const dt=new ct(Math.max(-at.x+ht,Math.min(at.x-ht,ot.x)),Math.min(at.y-ht,ot.y),Math.max(-at.z+ht,Math.min(at.z-ht,ot.z))),ut=ot.clone().sub(dt),mt=ut.lengthSq()>1e-8?ut.normalize():new ct(0,1,0),xt=.035*Math.sin(ot.x*5.1+ot.y*2.3)+.025*Math.sin(ot.y*7.7+ot.z*4+ot.x*1.7);return{at:dt.addScaledVector(mt,ht+xt+st),n:mt}},et=new Ho(nt,X,Z,Math.ceil(nt/.2),7,5),U=et.getAttribute("position");for(let ot=0;ot<U.count;ot++){const{at:st}=rt(new ct().fromBufferAttribute(U,ot),-.07);U.setXYZ(ot,st.x,st.y,st.z)}et.computeVertexNormals(),et.rotateY(-Math.atan2(O,B)),et.translate(J,X/2,Y),h.push(et);const Q=[nt*Z,nt*X,nt*X,Z*X,Z*X],lt=Q.reduce((ot,st)=>ot+st);for(let ot=0;ot<lt*230*_;ot++){let st=q()*lt,dt=0;for(;st>Q[dt]&&dt<4;)st-=Q[dt++];const[ut,mt]=[q()*2-1,q()*2-1],xt=dt===0?new ct(ut*at.x,at.y,mt*at.z):dt<3?new ct(ut*at.x,mt*at.y,(dt===1?1:-1)*at.z):new ct((dt===3?1:-1)*at.x,ut*at.y,mt*at.z),{at:At,n:yt}=rt(xt,y(q,-.05,.03)),gt=At.y+X/2;if(gt<.05)continue;const Dt=B*yt.x-O*yt.z,qt=O*yt.x+B*yt.z;be(d,J+B*At.x-O*At.z,gt,Y+O*At.x+B*At.z,Math.acos(Math.max(-1,Math.min(1,yt.y)))+y(q,-.55,.55),Math.atan2(Dt,qt)+y(q,-.6,.6),y(q,-.6,.6),y(q,.07,.115),Je(q,1))}for(let ot=.3;ot<nt;ot+=.6)j.push({x:L[0]+B*ot,z:L[1]+O*ot,r:Z/2+.05})}}for(const{at:q,bloom:L}of Nf)for(const[H,X,Z,nt,B]of q){const O=new mn(1,3),J=O.getAttribute("position"),Y=(et,U,Q)=>1+.13*Math.sin(et*5+U*3+H)+.1*Math.sin(Q*6-U*5+X),at=et=>et<0?.92/Math.max(.3,Math.sqrt(1-et*et)):1;for(let et=0;et<J.count;et++){const[U,Q,lt]=[J.getX(et),J.getY(et),J.getZ(et)],ot=.36*Y(U,Q,lt)*at(Q);J.setXYZ(et,H+U*ot*Z,Math.max(0,B*(.38+.36*Q)),X+lt*ot*nt)}O.computeVertexNormals(),h.push(O);const ht=Math.max(_,.8),rt=1500*(Z+nt)*B*ht;for(let et=0;et<rt;et++){const U=un()*2-1,Q=un()*Math.PI*2,lt=Math.sqrt(1-U*U),[ot,st,dt]=[lt*Math.cos(Q),U,lt*Math.sin(Q)],ut=Math.pow(un(),.6),mt=Y(ot,st,dt)*(.3+.7*ut)*at(st),xt=B*(.44+.52*st*(.6+.4*ut)*Y(ot,st,dt));if(xt<.04)continue;const At=H+ot*mt*Z,yt=X+dt*mt*nt;if(L&&ut>.35&&st>-.45&&un()<L.share*(.6+.8*Math.max(0,Math.sin(ot*7+dt*5+st*6)))){const gt=new ue(...L.colour).multiplyScalar(y(un,.7,1.35));be(L.share>.3?u:v,At,xt,yt,un()*6,un()*6,un()*6,y(un,.05,.075),gt)}else be(d,At,xt,yt,Math.acos(U)+y(un,-.9,.9),Math.atan2(ot,dt)+y(un,-.9,.9),y(un,-.9,.9),y(un,.08,.135),Je(un,0))}j.push({x:H,z:X,r:Math.min(Z,nt)*.8})}for(const q of Ff)Pe(...q.at,q.height,q.crown,q.pollard);for(Al(Bf,Yt(3168));rr.length<p.mats.length;)rr.push(++Lc);p.geo.setAttribute("aSeed",new nh(Uint16Array.from(rr),1));const jd=[Gl.build("patio-hibiscus-petals"),lr.build("patio-hibiscus-stamens"),...d.leafBatches("leaves",G?20:0,jl),...l.leafBatches("hedge-leaves",G?16:0,jl),m.build("big-leaves"),...u.leafBatches("bougainvillea",G?20:0,Dl(3)),...v.leafBatches("flowers",G?24:0,Dl(5)),i.build("fan-palms"),c.build("feather-palms"),g.build("feathery-trees"),f.build("blades"),p.build("lawn-tufts"),w.build("fallen-petals"),S.build("dry-leaves"),k.build("herbs"),Tt.build("elena-straps"),Tl.build("north-terrace-yuccas")];if(x.vertexCount){const q=new h0(x.build(),t.ironBlack);q.castShadow=!0,q.receiveShadow=!0,n.add(q)}for(const q of jd)q&&n.add(q);const na=(q,L,H)=>{if(!q.length)return;const Z=G&&(q===b||q===h||q===P||q===ea)?D4(q):void 0,nt=ts(q),B=new h0(nt,L);return Z&&q4(B,Z),B.castShadow=!0,B.receiveShadow=!0,B.name=H,n.add(B),B};na(b,t.bark,"trunks"),P.length&&na(P,lc(new ue(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ea.push(...Rt),na(ea,lc(new ue(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),na(A,t.palmBark,"palm-trunks"),na(E,t.foliageCore,"hedge-cores"),na(h,t.foliageCore,"foliage-cores");const Bc=na(M,t.soilMound,"soil-mounds");return Bc&&Vc&&Vc<Bc.geometry.index.count&&W4(Bc,Td,Vc),{group:n,obstacles:j,emitters:I}}function ts(t){const o=[],e=[],s=[],r=[];for(const a of t){const d=(a.index,a),l=o.length/3,m=d.getAttribute("position"),u=d.getAttribute("normal"),v=d.getAttribute("uv");for(let i=0;i<m.count;i++)o.push(m.getX(i),m.getY(i),m.getZ(i)),u?e.push(u.getX(i),u.getY(i),u.getZ(i)):e.push(0,1,0),v?s.push(v.getX(i),v.getY(i)):s.push(0,0);if(d.index)for(let i=0;i<d.index.count;i++)r.push(d.index.getX(i)+l);else for(let i=0;i<m.count;i++)r.push(l+i);a.dispose()}const n=new mo;return n.setAttribute("position",new _0(o,3)),n.setAttribute("normal",new _0(e,3)),n.setAttribute("uv",new _0(s,2)),n.setIndex(o.length/3>65535?new eh(r,1):new oh(r,1)),n.computeBoundingSphere(),n}let Q0=[],Va=[];function Gn(t,o,e,s,r=28){const n=new Mc(t.map(([a,d])=>new R0(a,d)),r);return n.translate(o,e,s),n}function Zi(t,o,e=0){for(const s of hn)if(ks(s,t,o).d<=s.hw+e)return!0;for(const s of Xo)if(nn(s,t,o,e))return!0;return t>x0.x0-e&&t<x0.x1+e&&o>x0.z0-e&&o<x0.z1+e}function V4(){const t=[];for(const e of hn)for(const s of Mf(e,e.front))t.push([Yo(s)]);t.push([Yo(T0(Me,-2.6,vn+.01,-l0-.3,l0+.3))]);for(const{side:e,bays:s}of i1)for(const r of s)t.push([Yo(T0(Me,r-Sa/2-.04,r+Sa/2+.04,e*(l0+.25),e*(l0+K1+.12)))]);t.push([Yo(T0(Me,eo.a0,eo.a1,-eo.hw,eo.hw))]),t.push([Yo(T0(Me,zo.a0-.01,zo.a1+.3,-1.7-.32,zo.hw+.32))]),t.push([Yo(T0(uo,-1,ln+1.05,-F0-.3,F0+.3))]),t.push([Yo([[x0.x0,x0.z0],[x0.x1,x0.z0],[x0.x1,x0.z1],[x0.x0,x0.z1]])]);for(const e of gc)t.push([Yo(e)]);t.push([Yo(wl)]),t.push([Yo(T0(sr,-.4,4.55,-.6,.6))]),t.push([Yo(T0(to,-1.2,cn+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([Yo(o)]),t}function Yo(t){const o=t.map(r=>[r[0],r[1]]),e=o[0],s=o[o.length-1];return(e[0]!==s[0]||e[1]!==s[1])&&o.push([e[0],e[1]]),o}function C2(t,o,e){for(const s of t){if(!B0(o,e,s[0]))continue;let r=!1;for(let n=1;n<s.length;n++)B0(o,e,s[n])&&(r=!0);if(!r)return!0}return!1}function qo(t){return(o,e,s,r,n,a,d)=>{const l=(e+s)/2,m=(r+n)/2,u=t.p[0]+t.d[0]*l+t.n[0]*m,v=t.p[1]+t.d[1]*l+t.n[1]*m;o.obox(u,v,t.d[0],t.d[1],Math.abs(s-e),Math.abs(n-r),a,d)}}function B4(t){const o=co.roofFixtures.find(i=>i.id==="np-nw-roof-water-tanks"),[e,s]=o.at,r=o.turn*Math.PI/180,n=Math.cos(r),a=Math.sin(r),d=o.height+.963-.82;t.painted.obox(e,s,n,-a,1.98,.96,6.19,d+.14);const l=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],m=(i,c)=>new ct(e+n*i+a*c,d+.3,s-a*i+n*c),u=18;for(const i of[-.48,.48]){const c=m(i,0),f=Gn(l,c.x,d,c.z,u),{position:g,normal:p,uv:h}=f.attributes,M=t.painted.vertexCount;for(let S=0;S<g.count;S++)t.painted.vertex([g.getX(S),g.getY(S),g.getZ(S)],[p.getX(S),p.getY(S),p.getZ(S)],h.getX(S),h.getY(S));const w=f.index;for(let S=0;S<w.count;S+=3)t.painted.tri(M+w.getX(S),M+w.getX(S+1),M+w.getX(S+2));f.dispose();for(const[S,k,z]of[[.41,.14,!1],[.15,1.29,!0]]){const x=Array.from({length:u},(b,P)=>{const A=2*Math.PI*P/u;return[c.x+S*Math.sin(A),c.z+S*Math.cos(A)]});t.painted.horizontal(x,d+k,z)}}const v=[m(-.48,.41),m(-.48,.5),m(.48,.5),m(.48,.41)];for(const i of v.slice(1,3))Q0.push(new pa(.025,8,6).translate(i.x,i.y,i.z));for(let i=1;i<v.length;i++)Q0.push(new zs(new sh(v[i-1],v[i]),1,.022,8,!1))}function $4(t,o,e,s,r,n){const a=(c,f)=>[o.p[0]+o.d[0]*c+o.n[0]*f,o.p[1]+o.d[1]*c+o.n[1]*f],d=a(e,.02),l=a(s,.02),m=a(s,n),u=a(e,n),v=r-n*.38;t.awning.quad([d[0],r,d[1]],[u[0],v,u[1]],[m[0],v,m[1]],[l[0],r,l[1]]),t.awning.quad([u[0],v,u[1]],[u[0],v-.2,u[1]],[m[0],v-.2,m[1]],[m[0],v,m[1]]);const i=qo(o);for(const c of[e+.05,s-.05])i(t.ironB,c-.01,c+.01,0,n,v-.02,v)}function U4(t,o,e,s,r){const n=qo(o),a=r/2;wn(t,n,e,.85,s+.1,s+2.15),n(t.timberDark,e-a,e+a,0,.95,s-.12,s);for(const f of[e-a+.1,e,e+a-.1])n(t.timberDark,f-.05,f+.05,0,.85,s-.3,s-.12);n(t.timber,e-a,e+a,.88,.95,s+.95,s+1);for(let f=e-a+.04;f<=e+a-.03;f+=.12)n(t.ironB,f-.009,f+.009,.9,.92,s,s+.95);for(const f of[-1,1]){n(t.timber,e+f*a-.035,e+f*a+.035,0,.95,s+.95,s+1);for(let g=.08;g<.9;g+=.12)n(t.ironB,e+f*a-.009,e+f*a+.009,g-.009,g+.009,s,s+.95)}if(Wc(o))return;const d=(f,g)=>[o.p[0]+o.d[0]*f+o.n[0]*g,o.p[1]+o.d[1]*f+o.n[1]*g],l=s+2.55,m=d(e-a-.15,0),u=d(e+a+.15,0),v=d(e+a+.15,1.15),i=d(e-a-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([i[0],l-.42,i[1]],[v[0],l-.42,v[1]],[u[0],l,u[1]],[m[0],l,m[1]],[0,0],[r+.3,0],[r+.3,c],[0,c]),t.soffit.quad([m[0],l-.05,m[1]],[u[0],l-.05,u[1]],[v[0],l-.46,v[1]],[i[0],l-.46,i[1]]),n(t.terra,e-a-.15,e+a+.15,1.08,1.15,l-.5,l-.42);for(const f of[-1,1])n(t.timberDark,e+f*(a+.05)-.05,e+f*(a+.05)+.05,0,1.05,l-.5,l-.42),n(t.timberDark,e+f*(a+.05)-.04,e+f*(a+.05)+.04,0,.08,l-1.1,l-.42)}function O4(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let s=0;s<4;s++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new tr(t);return e.colorSpace=hl,e.anisotropy=4,Oe({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function Si(t,o,e,s,r=t.pane){const n=s-.51,[a,d]=pt(o,e,0);for(const l of[-.077,.077])for(const m of[-.077,.077])r0(t.ironB,o,e+l-.006,e+l+.006,m-.006,m+.006,n,n+.245);if(o===Me){Q0.push(Gn([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,n+.202,d));for(const[v,i]of[[.252,.132],[.28,.084],[.345,.019]])Q0.push(new gs(i,.004,6,24).rotateX(Math.PI/2).translate(a,n+v,d));const l=T0(o,e-.074,e+.074,-.074,.074);for(let v=0;v<l.length;v++){const[i,c]=l[v],[f,g]=l[(v+1)%l.length];r.quad([i,n,c],[f,n,g],[f,n+.244,g],[i,n+.244,c])}t.ironB.horizontal(T0(o,e-.083,e+.083,-.083,.083),n+.244,!1);let m=T0(o,e-.09,e+.09,-.09,.09),u=n-.012;for(const[v,i]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=T0(o,e-v,e+v,-v,v);for(let f=0;f<4;++f){const g=(f+1)%4;t.ironB.quad([m[f][0],u,m[f][1]],[m[g][0],u,m[g][1]],[c[g][0],n-i,c[g][1]],[c[f][0],n-i,c[f][1]])}m=c,u=n-i}t.ironB.horizontal(m,u,!1)}else r0(t.pane,o,e-.074,e+.074,-.074,.074,n,n+.245);r0(t.ironB,o,e-.09,e+.09,-.09,.09,n-.012,n+.01),Q0.push(Gn([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,n+.245,d)),o===Me?Q0.push(Gn([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,n-.07,d)):Q0.push(Gn([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,n-.07,d))}function N2(t,o,e,s,r,n,a,d){const l=[o.d[0]*Math.cos(a)*d+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*d+o.n[1]*Math.sin(a)],m=o.p[0]+o.d[0]*e+o.n[0]*.03,u=o.p[1]+o.d[1]*e+o.n[1]*.03,v=m+l[0]*(s/2),i=u+l[1]*(s/2),c=[l[0]*d,l[1]*d];t.timber.obox(v,i,c[0],c[1],s,.035,r,r+.06),t.timber.obox(v,i,c[0],c[1],s,.035,n-.06,n);for(const f of[-1,1])t.timber.obox(v+l[0]*f*(s/2-.025),i+l[1]*f*(s/2-.025),c[0],c[1],.05,.035,r,n);for(let f=r+.08;f<n-.08;f+=.055)t.timber.obox(v,i,c[0],c[1],s-.08,.026,f,f+.035)}function Ao(t,o,e,s,r,n,a,d=t.timber){o(d,e,e+.05,a,a+.035,r,n),o(d,s-.05,s,a,a+.035,r,n),o(d,e,s,a,a+.035,r,r+.06),o(d,e,s,a,a+.035,n-.06,n);for(let m=r+.08;m<n-.08;m+=.055)o(d,e+.04,s-.04,a+.005,a+.035-.004,m,m+.035)}function wc(t,o,e,s,r,n,a,d=!1){const l=s/2+.06,m=.016,u=d?-.005:.01;for(let v=e-l+.05;v<=e+l-.04;v+=.105)o(t.ironG,v-m/2,v+m/2,a-m,a,r-.02,n+.02);for(const v of[r+.05,(r+n)/2,n-.05])o(t.ironG,e-l,e+l,a-m*1.4,a+.004,v-.012,v+.012),o(t.ironG,e-l-.01,e-l+.01,u,a,v-.01,v+.01),o(t.ironG,e+l-.01,e+l+.01,u,a,v-.01,v+.01);if(d)for(const v of[e-l,e+l])o(t.ironG,v-.008,v+.008,a-m,a,r-.02,n+.02);else for(let v=r+.2;v<n-.1;v+=.3)o(t.ironG,e-l-.008,e-l+.008,.02,a,v-.008,v+.008),o(t.ironG,e+l-.008,e+l+.008,.02,a,v-.008,v+.008);o(t.painted,e-l-.08,e+l+.08,0,a+.07,n+.03,n+.1),o(t.painted,e-l-.04,e+l+.04,0,a+.04,n+.1,n+.15),o(t.terra,e-l-.05,e+l+.05,0,a+.05,r-.1,r-.03)}function wn(t,o,e,s,r,n){const a=s/2,d=.17;o(t.glass,e-a,e+a,-.02,.006,r,n),o(t.painted,e-a-.12,e-a,0,d,r-.02,n+.12),o(t.painted,e+a,e+a+.12,0,d,r-.02,n+.12),o(t.painted,e-a-.12,e+a+.12,0,d,n,n+.12),o(t.painted,e-a-.17,e+a+.17,0,d-.03,n+.12,n+.17),o(t.timberDark,e-.02,e+.02,0,.02,r,n),o(t.timberDark,e-a,e+a,0,.02,r+(n-r)*.62,r+(n-r)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,d+.07,r-.06,r),o(t.painted,e-a-.1,e+a+.1,0,d-.02,r-.11,r-.06)}function H4(t,o,e,s,r){const n=s/2,a=2.12,d=r()<.7?t.timber:t.timberDark;o(d,e-n,e+n,-.04,0,0,a);const l=s>1.15?2:1,m=s/l;for(let u=0;u<l;u++){const v=e-n+u*m;for(let i=0;i<3;i++){const c=.18+i*.64;o(d,v+.09,v+m-.09,0,.022,c,c+.52)}o(t.ironB,v+m*(u===0?.85:.15)-.015,v+m*(u===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-n-.09,e-n,-.04,.1,0,a+.09),o(t.timberDark,e+n,e+n+.09,-.04,.1,0,a+.09),o(t.timberDark,e-n-.09,e+n+.09,-.04,.1,a,a+.09),o(t.painted,e-n-.24,e-n-.09,0,.2,0,a+.24),o(t.painted,e+n+.09,e+n+.24,0,.2,0,a+.24),o(t.painted,e-n-.24,e+n+.24,0,.2,a+.09,a+.24),o(t.terra,e-n-.05,e+n+.05,0,.34,0,.11),o(t.ceramic,e+n+.32,e+n+.54,0,.015,1.55,1.72),o(t.coir,e-n+.08,e+n-.08,.36,.86,0,.018),o(t.timberDark,e-n+.06,e+n-.06,.34,.36,0,.02),o(t.painted,e-n-.4,e-n-.32,0,.025,1.18,1.28),o(t.painted,e-n-.385,e-n-.335,0,.012,1.28,2.2),r()<.55&&(o(t.ironG,e+n+.3,e+n+.58,0,.1,1,1.32),o(t.ironB,e+n+.34,e+n+.54,.1,.106,1.24,1.26))}function dd(t,o,e,s){o(t.painted,e-.13,e+.13,0,.03,s-.08,s+.08);for(let r=-2;r<=2;r++)o(t.ironB,e-.1,e+.1,0,.035,s+r*.028-.006,s+r*.028+.006)}function Ki(t,o,e,s){o(t.painted,e-.045,e+.045,.04,.13,.12,s-.15);for(let r=.6;r<s-.3;r+=1.2)o(t.ironB,e-.06,e+.06,0,.05,r,r+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,s-.22,s-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function fd(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Y4(t,o,e){const s=qo(o),r=(c,f,g=0)=>[o.p[0]+c*o.d[0]+g*o.n[0],f,o.p[1]+c*o.d[1]+g*o.n[1]],n=e?3.01:3.45,a=e?5.035:4.62,d=.1,l=-.17,m=e?.84:.76,u=e?.11:.98,v=u+m+(e?.3:.18),i=(c,f,g,p=g,h=o.H)=>{t.stucco.quadUV(r(f,p),r(c,g),r(c,h),r(f,h),[o.len-f,p],[o.len-c,g],[o.len-c,h],[o.len-f,h])};i(0,o.len,-.02,-.02,n),i(0,u,n),i(u+m,v,n),i(v+m,o.len,n);for(const c of[u,v]){const f=c+m;t.stucco.quad(r(c,n,l),r(c,n),r(c,a),r(c,a,l)),t.stucco.quad(r(f,n),r(f,n,l),r(f,a,l),r(f,a)),s(t.painted,c,f,l,.018,n-.036,n),t.painted.quad(r(c,n-.036),r(c,n-.036,.018),r(f,n-.036,.018),r(f,n-.036));const g=w=>a+4*d*w*(1-w);for(let w=0;w<12;w++){const S=c+m*w/12,k=c+m*(w+1)/12,z=g(w/12),x=g((w+1)/12);i(S,k,z,x),t.stucco.quad(r(S,z,l),r(S,z),r(k,x),r(k,x,l)),t.timberDark.quad(r(k,a-.04,l),r(S,a-.04,l),r(S,z,l),r(k,x,l))}t.glass.quad(r(f,n,l),r(c,n,l),r(c,a-.04,l),r(f,a-.04,l)),s(t.timberDark,c,f,l,-.08,a-.055,a-.024),t.timberDark.quad(r(c,a-.055,l),r(c,a-.055,-.08),r(f,a-.055,-.08),r(f,a-.055,l));for(const w of[c,f-.032])s(t.timberDark,w,w+.032,l,-.08,n,a-.055);const p=e?.385:.345,h=n+.014,M=a-.059;for(const w of[!1,!0]){const S=!e&&w&&c===u?80*Math.PI/180:0,k=Math.cos(S),z=Math.sin(S),x=w?f-.033-p*k:c+.033,b=-.073+p*z,P=(D,W,C)=>r(x+D*k+C*z,W,b-D*z+C*k),[A,,E]=P(0,0,0),j=qo({p:[A,E],d:[o.d[0]*k-o.n[0]*z,o.d[1]*k-o.n[1]*z],n:[o.n[0]*k+o.d[0]*z,o.n[1]*k+o.d[1]*z]}),I=w?f-.033:c+.033;for(const D of[h+.12,M-.17])s(t.ironB,I-.011,I+.011,-.092,-.052,D,D+.05);const _=.036,G=(D,W,C,F)=>{j(t.timber,D,W,-.019,.019,C,F),t.timber.quad(P(D,C,-.019),P(D,C,.019),P(W,C,.019),P(W,C,-.019))};G(0,_,h,M),G(p-_,p,h,M);const T=(h+M)/2,R=e?21:11;for(const[D,W]of[[h,h+.05],[T-.03,T+.03],[M-.05,M]])G(_,p-_,D,W);for(const D of[h+.05,T+.03])for(let W=0;W<R;W++){const C=D+.003+W*(e?.0425:.041),F=_,V=p-_;t.timber.quad(P(V,C,.015),P(F,C,.015),P(F,C+.032,-.014),P(V,C+.032,-.014)),t.timberDark.quad(P(F,C,.015),P(V,C,.015),P(V,C+.026,-.014),P(F,C+.026,-.014)),t.timberDark.quad(P(F,C+.026,-.014),P(V,C+.026,-.014),P(V,C+.032,-.014),P(F,C+.032,-.014))}}}}function X4(t,o){const e=qo(o),s=(M,w,S)=>[o.p[0]+M*o.d[0]+S*o.n[0],w,o.p[1]+M*o.d[1]+S*o.n[1]],r=(M,w,S,k,z,x,b)=>{e(M,w,S,k,z,x,b),M.quad(s(w,x,k),s(w,x,z),s(S,x,z),s(S,x,k))},n=2.96,a=5.16,d=o.len-.095,l=M=>o.len-.126*M,m=(M,w,S)=>{const k=_=>[s(0,_,0),s(o.len,_,0),s(l(.945),_,.945),s(0,_,.945)],[z,x,b,P]=k(w),[A,E,j,I]=k(S);M.quad(z,P,b,x),M.quad(A,E,j,I),M.quad(b,P,I,j),M.quad(P,z,A,I),M.quad(x,b,j,E)};m(t.painted,n-.17,n-.025),m(t.terra,n-.025,n),r(t.timberDark,0,d,.77,.895,a,a+.105),r(t.painted,0,d,.79,.946,a+.105,a+.21),r(t.painted,0,d,.93,.967,a+.116,a+.139);const u=[.19,1.31,2.52,d-.19];for(const M of u){r(t.timber,M-.05,M+.05,.78,.88,n,a-.068);for(const[w,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])r(t.timberDark,M-S,M+S,.763,.895,a+w,a+Math.min(0,w+.025))}const v=(M,w)=>{r(t.timber,M,w,.803,.863,n+.845,n+.89),r(t.timber,M,w,.807,.859,n+.055,n+.09);const S=Math.ceil((w-M)/.115);for(let k=1;k<S;k++){const z=M+(w-M)*k/S;e(t.timberDark,z-.012,z+.012,.818,.848,n+.09,n+.845)}};let i=0;for(const M of u)v(i,M-.05),i=M+.05;v(i,d);const c=.99,f=o.H-.09,g=a+.21,p=M=>s(M*o.len/l(c),f-.085,0),h=M=>s(M,g-.085,c);t.soffit.quad(p(0),h(0),h(l(c)),p(l(c)));for(let M=0;M<17;M++){const w=l(c)/17,S=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const z=(M+k/6)*w,x=(M+(k+1)/6)*w,b=S(k),P=S(k+1),A=s(z*o.len/l(c),f+b,0),E=s(x*o.len/l(c),f+P,0),j=s(x,g+P,c),I=s(z,g+b,c);t.eaveClay.quad(A,E,j,I);const _=s(z,g+b-.032,c),G=s(x,g+P-.032,c);t.eaveClay.quad(G,_,I,j),t.painted.quad(h(x),h(z),_,G),!M&&!k&&t.painted.quad(h(z),p(z),A,I),M===16&&k===5&&t.painted.quad(p(x),h(x),j,E)}}}function Z4(t,o,e){const s=qo(o),r=o.len;if(r<2.4)return;const n=Math.max(1,Math.floor((r-.6)/2.7)),a=r/n,d=vh.some(({facade:m})=>[o.p,o.q].every(([u,v])=>m.some(([i,c])=>Math.hypot(u-i,v-c)<.001))),l=o.H>4.5;for(let m=0;m<n;m++){const u=a*(m+.5),v=e(),i=v<.62&&e()<.55;if(!d&&v<.62?(wn(t,s,u,.8,1,2),i?(Ao(t,s,u-.41,u-.01,1.01,1.99,.03,t.shutterG),Ao(t,s,u+.01,u+.41,1.01,1.99,.03,t.shutterG)):(Ao(t,s,u-.98,u-.56,1.01,1.99,0,t.shutterG),Ao(t,s,u+.56,u+.98,1.01,1.99,0,t.shutterG))):!d&&v<.8&&(wn(t,s,u,.5,1.45,1.95),wc(t,s,u,.5,1.45,1.95,.1)),l&&e()<.85){const c=e()<.5;fd(o.p,o.q)||(wn(t,s,u,.8,3.55,4.75),c?(Ao(t,s,u-.98,u-.56,3.56,4.74,0,t.shutterG),Ao(t,s,u+.56,u+.98,3.56,4.74,0,t.shutterG)):(Ao(t,s,u-.41,u-.01,3.56,4.74,.03,t.timber),Ao(t,s,u+.01,u+.41,3.56,4.74,.03,t.timber)))}e()<.3&&dd(t,s,u+.9,.3)}r>3&&e()<.6&&Ki(t,s,r-.25,o.H)}function K4(t,o,e,s,r){t.stucco.obox(o,e,1,0,.6,.48,s,s+r),t.painted.obox(o,e,1,0,.7,.58,s+r,s+r+.06);for(const n of[-1,1])t.painted.obox(o+n*.24,e,1,0,.1,.4,s+r+.06,s+r+.3);t.terra.obox(o,e,1,0,.8,.66,s+r+.3,s+r+.36),t.roof.obox(o,e,1,0,.74,.6,s+r+.36,s+r+.44)}function J4(t,o,e,s){wn(t,o,e,.85,s+.1,s+2.15),o(t.painted,e-.85,e+.85,0,.55,s-.1,s),o(t.ironB,e-.85,e+.85,.5,.54,s+.92,s+.96);for(let r=e-.82;r<=e+.83;r+=.11)o(t.ironB,r-.007,r+.007,.515,.53,s,s+.93);o(t.ironB,e-.86,e-.84,0,.54,s+.92,s+.96),o(t.ironB,e+.84,e+.86,0,.54,s+.92,s+.96)}function Q4(t,o,e,s,r,n){o(t.ironB,e-.015,e+.015,0,.26,s+.33,s+.36),o(t.ironB,e-.04,e+.04,0,.02,s+.2,s+.42),o(t.lantern,e-.07,e+.07,.17,.31,s,s+.28),o(t.ironB,e-.095,e+.095,.145,.335,s+.28,s+.33),o(t.ironB,e-.05,e+.05,.19,.29,s+.33,s+.38),o(t.ironB,e-.08,e+.08,.16,.32,s-.04,s);const a=n.p[0]+n.d[0]*e+n.n[0]*.24,d=n.p[1]+n.d[1]*e+n.n[1]*.24;r.push({x:a,y:s+.14,z:d,hanging:!1})}function t6(t,o,e,s,r,n){const{at:a,y:d}=Dr.lamp,l=d-.12,m=d+.27,u=qo(o),v=(x,b,P)=>[o.p[0]+o.d[0]*(a+x)+o.n[0]*b,P,o.p[1]+o.d[1]*(a+x)+o.n[1]*b],[i,,c]=v(0,n,l);u(t.ironB,a-.05,a+.05,0,.025,l-.32,l-.035),u(t.ironB,a-.014,a+.014,.022,n+.012,l-.109,l-.085);const f=[[.018,-.29],[n-.16,-.2],[n-.04,-.13],[n,-.16],[n-.025,-.22],[n-.076,-.2],[n-.056,-.17]].map(([x,b])=>new ct(...v(0,x,l+b)));Q0.push(new zs(new Rn(f),24,.011,6,!1)),Q0.push(Gn([[.016,0],[.025,.015],[.025,.057],[.044,.079]],i,l-.104,c));const g=new Ue,p=(x,b)=>[v(-x,n-x,b),v(x,n-x,b),v(x,n+x,b),v(-x,n+x,b)],h=p(.079,l),M=p(.142,m),w=p(.167,m+.03),S=p(.063,m+.164);for(let x=0;x<4;x++){const b=(x+1)%4;g.quad(h[x],h[b],M[b],M[x]),t.ironB.quad(w[x],w[b],S[b],S[x]);const P=new sh(new ct(...h[x]),new ct(...M[x]));Q0.push(new zs(P,1,.012,6,!1))}for(const[x,b,P]of[[.092,l-.026,l],[.17,m,m+.03],[.066,m+.164,m+.195]])u(t.ironB,a-x,a+x,n-x,n+x,b,P);Q0.push(Gn([[.035,0],[.034,.01],[.013,.026],[0,.04]],i,m+.195,c));const k=new h0(g.build(),Oe({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const z=new h0(Gn([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],i,l,c,12),s.ceramicWhite);z.name="elena-corner-unlit-globe",e.add(k,z),r.push({x:i,y:l+.11,z:c,hanging:!1})}const e6=z3.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Ji({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function o6(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function pd(t,o,e,s){const r=(n,a)=>new ct(t.p[0]+t.d[0]*(o+n)+t.n[0]*s,e+a,t.p[1]+t.d[1]*(o+n)+t.n[1]*s);for(const n of[-1,1]){const a=r(.049*n,0),d=new Rn([r(0,-.094),a,r(0,.094)]);Q0.push(new zs(d,2,.008,6,!1))}}function n6(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function s6(t,o,e){const s=Po,r=s+2.035,n=.6,a=.495,d=.58,l=(v,i,c)=>[o.p[0]+v*o.d[0]+i*o.n[0],c,o.p[1]+v*o.d[1]+i*o.n[1]],m=(v,i,c,f,g)=>t.painted.quad(l(v,c,g),l(v,f,g),l(i,f,g),l(i,c,g)),u=t.timberDark.seed;for(const v of[.4,2.3]){const i=Math.min(Math.max(v,n),o.len-n);t.timberDark.seed=11,e(t.timberDark,i-a,i+a,-.006,.028,s,r),t.timberDark.seed=10;for(const f of[-1,1]){const g=i+f*a*.5;Ao(t,e,g-a*.5+.004,g+a*.5-.004,s+.024,r-.018,.026,t.timberDark),e(t.timberDark,g-.242,g+.242,.058,.069,s+.87,s+.928);const p=i+f*(a+d)*.5;e(t.painted,p-.0425,p+.0425,-.006,.11,s,r+.075)}e(t.painted,i-d,i+d,-.006,.132,s,s+.025);const c=f=>r-.105*((f-i)/a)**2;for(let f=0;f<16;f++){const g=i-a+f*a/8,p=g+a/8,h=c(g),M=c(p);t.painted.quad(l(p,.11,M),l(g,.11,h),l(g,.11,r+.075),l(p,.11,r+.075)),t.painted.quad(l(p,.11,M),l(p,0,M),l(g,0,h),l(g,.11,h))}e(t.painted,i-d,i+d,-.006,.145,r+.075,r+.115),m(i-d,i+d,.11,.145,r+.075)}t.timberDark.seed=u}const Qi=ys.find(t=>t.id==="6165501UF1366N_part5").ring,Vr=Qi.slice(38,42),va=ys.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),xc=(t,o)=>t[0]===o[0]&&t[1]===o[1];function a6(t){for(let o=32;o<=36;o++)if(xc(t.p,Qi[o])&&xc(t.q,Qi[o+1]))return!0;return!1}const ud=3.26;function r6(t,o){const e=ud,s=e+.14,r=(p,h)=>{const M=Math.hypot(h[0]-p[0],h[1]-p[1]),w=[(h[0]-p[0])/M,(h[1]-p[1])/M],S=[w[1],-w[0]];return{p,q:h,d:w,n:S,len:M,H:o,kind:"pool"}},[n,a,d,l]=Vr;for(const p of[r(n,a),r(a,d),r(d,l)])t.stucco.quad([p.q[0],e,p.q[1]],[p.p[0],e,p.p[1]],[p.p[0],o,p.p[1]],[p.q[0],o,p.q[1]]),Br(t,p);const m=r(a,d),u=qo(m),v=(p,h)=>[a[0]+p*m.d[0]+h*m.n[0],a[1]+p*m.d[1]+h*m.n[1]],i=(p,h,M)=>{const[w,S]=v(p,h);return[w,M,S]},c=(p,h,M,w,S,k)=>p.quad(i(h,w,k),i(h,S,k),i(M,S,k),i(M,w,k)),f=[n,a,d,l,v(4.18,1.94),v(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,s);for(let p=3;p<f.length;p++){const[h,M]=f[p],[w,S]=f[(p+1)%f.length];t.painted.quad([h,e,M],[w,e,S],[w,s,S],[h,s,M])}const g=(p,h,M,w,S)=>{const k=(A,E,j,I)=>[[A-.036,j],[A+.036,j],[A+.036,I],[A-.036,I]].map(([_,G])=>[p.p[0]+_*p.d[0]+G*p.n[0],E,p.p[1]+_*p.d[1]+G*p.n[1]]),z=k(h,e-.72,w+.021,w+.067),x=k(M,e,S-.021,S),b=t.timberDark,P=k(h,e-.774,w,w+.067);qo(p)(b,h-.036,h+.036,w,w+.067,e-.774,e-.72),b.quad(P[0],P[3],P[2],P[1]),b.quad(z[0],z[3],z[2],z[1]),b.quad(x[0],x[1],x[2],x[3]);for(let A=0;A<4;A++){const E=(A+1)%4;b.quad(z[A],z[E],x[E],x[A])}};g(r(va[1],va[2]),.0625,.306,.11,.173),g(r(va[2],va[3]),1.24,1.046,0,.203),u(t.eaveClay,.045,4.18,1.936,1.965,s-.024,s+.021),c(t.eaveClay,.045,4.18,1.936,1.965,s-.024);for(const p of[1,2.8]){const h=s+2.04;u(t.timberDark,p-.47,p+.47,-.003,.027,s,h);for(const M of[-1,1]){const w=p+.235*M;Ao(t,u,w-.231,w+.231,s+.015,h-.012,.026,t.timberDark),u(t.timberDark,w-.23,w+.23,.059,.072,s+.86,s+.919);const S=p+M*.5;u(t.painted,S-.03,S+.03,0,.081,s,h+.06)}u(t.painted,p-.47,p+.47,0,.081,h,h+.06),c(t.painted,p-.47,p+.47,.027,.081,h)}md(t,m,s,1.82,.18,[.3,2,3.81])}function md(t,o,e,s,r,n){const a=qo(o),d=(S,k,z)=>[o.p[0]+S*o.d[0]+k*o.n[0],z,o.p[1]+S*o.d[1]+k*o.n[1]],l=(S,k,z,x,b,P)=>S.quad(d(k,x,P),d(k,b,P),d(z,b,P),d(z,x,P)),m=e+2.08,u=e+2.7,v=e+2.22,i=s+.24,c=S=>u+(v-u)*S/i,f=e+.055,g=e+.83;for(const S of n)a(t.timberDark,S-.053,S+.053,s-.053,s+.053,e,m);const p=(S,k,z,x)=>{for(const b of[f,g])a(t.timberDark,S,k,z,x,b,b+.053),l(t.timberDark,S,k,z,x,b);for(let b=1;b<=9;b++){const P=x-z>k-S?(S+k)/2:S+(k-S)*b/10,A=x-z>k-S?z+(x-z)*b/10:(z+x)/2;a(t.timberDark,P-.019,P+.019,A-.019,A+.019,f+.053,g)}};for(let S=1;S<n.length;S++)p(n[S-1]+.053,n[S]-.053,s-.032,s+.032);for(const S of[n[0],n[2]])p(S-.032,S+.032,0,s-.053);const h=r+18*.21,M=S=>c(S)-.08,w=(S,k,z,x,b,P,A)=>{const E=[[k,x],[z,x],[z,b],[k,b]],j=E.map(([G,T])=>d(G,T,P(T))),I=E.map(([G,T])=>d(G,T,A(T)));S===t.roof&&t.roof.quad(j[0],j[1],j[2],j[3]);const _=S===t.roof?t.painted:S;_.quad(I[0],I[3],I[2],I[1]);for(let G=0;G<4;G++){const T=(G+1)%4;_.quad(I[G],I[T],j[T],j[G])}};w(t.roof,r,h,0,i,c,M),w(t.timberDark,r,h,s-.07,s+.07,M,()=>m);for(let S=0;S<7;S++){const k=n[0]+(n[2]-n[0])*S/6,z=x=>M(x)-.082;w(t.timber,k-.043,k+.043,0,s-.07,M,z),w(t.timber,k-.043,k+.043,s+.07,i-.018,M,z)}for(let S=0;S<18;S++){const k=r+(S+.5)*.21,z=i+.096+.008*Math.sin(4.1*S),x=(b,P,A=0)=>{const E=Math.PI*b/8;return d(k-(.098-A)*Math.cos(E),P,c(P)-.012+(.089-A)*Math.sin(E))};for(let b=0;b<8;b++){const P=x(b,z),A=x(b+1,z),E=x(b,z,.021),j=x(b+1,z,.021),I=i-.25;t.eaveClay.quad(x(b,I),x(b+1,I),A,P),t.eaveClay.quad(E,j,x(b+1,I,.021),x(b,I,.021)),t.eaveClay.quad(P,A,j,E),t.eaveClay.quad(x(b,I,.021),x(b+1,I,.021),x(b+1,I),x(b,I))}for(const b of[0,8]){const P=x(b,z),A=x(b,z,.021),E=x(b,i),j=x(b,i,.021);b===0?t.eaveClay.quad(E,P,A,j):t.eaveClay.quad(j,A,P,E)}}}function Pi(t){const[,o]=co.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function c6(t,o){const e=qo(o),s=3.35,r=1.18,n=(o.len-18*.21)/2,a=o.len-n;e(t.painted,n,a,-.01,r,s-.15,s);const d=(l,m)=>[o.p[0]+l*o.d[0]+m*o.n[0],s-.15,o.p[1]+l*o.d[1]+m*o.n[1]];t.painted.quad(d(n,0),d(n,r),d(a,r),d(a,0)),e(t.eaveClay,n,a,r-.01,r+.022,s-.025,s+.018);for(const l of[o.len/2-1.16,o.len/2,o.len/2+1.16]){wn(t,e,l,.79,s,s+2.05);for(const m of[-1,1]){const u=l+m*.39;e(t.timberDark,u-.032,u+.032,0,.089,s,s+2.06)}e(t.timberDark,l-.02,l+.02,.025,.083,s,s+2.03),e(t.timberDark,l-.38,l+.38,.025,.083,s+.94,s+.98)}md(t,o,s,r-.1,n,[n+.12,o.len/2,a-.12])}function Wc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function i6(t,o,e,s){const r=Po,n=2.91,a=.715,d=.935,l=(i,c,f)=>[o.p[0]+o.d[0]*(s+i)+o.n[0]*c,f,o.p[1]+o.d[1]*(s+i)+o.n[1]*c],m=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,s-a,s+a,-.006,.028,r,n),t.timberDark.seed=10;for(let i=0;i<4;i++){const c=s-a+i*a/2;Ao(t,e,c+.004,c+a/2-.004,r+.018,n-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+a/2-.004,.059,.069,r+.86,r+.917)}t.timberDark.seed=m;for(const i of[-1,1]){const c=s+i*a,f=s+i*d;e(t.painted,Math.min(c,f),Math.max(c,f),-.006,.345,r,3)}const u=i=>n-.1*(i/a)**2;for(let i=0;i<16;i++){const c=a*(i/8-1),f=a*((i+1)/8-1),g=u(c),p=u(f);t.painted.quad(l(f,.345,p),l(c,.345,g),l(c,.345,3),l(f,.345,3)),t.painted.quad(l(f,.345,p),l(f,0,p),l(c,0,g),l(c,.345,g))}const v=(i,c,f,g)=>{e(t.painted,s-i,s+i,0,c,f,g),t.painted.quad(l(-i,0,f),l(-i,c,f),l(i,c,f),l(i,0,f))};v(1.04,.915,3,3.105),v(1.165,1.018,3.105,3.18)}function l6(t,o,e,s){if(!Wc(o))return;const r=3.4,n=5.45;e(t.timberDark,s-.424,s+.424,.016,.039,r,n);for(const i of[-1,1]){const c=s+i*.212;Ao(t,e,c-.206,c+.206,r+.008,n-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,r+1.29,r+1.35)}const a=(i,c,f)=>[o.p[0]+o.d[0]*(s+i)+o.n[0]*f,c,o.p[1]+o.d[1]*(s+i)+o.n[1]*f],d=i=>n-.092*(i/.425)**2;for(let i=0;i<13;i++){const c=.85*(i/13-.5),f=.85*((i+1)/13-.5),g=d(c),p=d(f);t.painted.quad(a(f,p,.17),a(c,g,.17),a(c,n,.17),a(f,n,.17)),t.painted.quad(a(f,p,.17),a(f,p,0),a(c,g,0),a(c,g,.17))}const l=(i,c,f,g)=>{e(t.painted,s-i,s+i,0,c,f,g),t.painted.quad(a(-i,f,0),a(-i,f,c),a(i,f,c),a(i,f,0))};l(.61,.25,n+.17,n+.228),l(.533,.182,n+.228,n+.352),l(.688,.32,n+.352,n+.422);const m=(i,c,f)=>[a(-i,f,0),a(i,f,0),a(i,f,c),a(-i,f,c)],u=m(.56,.226,n+.422),v=m(.406,.136,n+.623);for(let i=1;i<4;i++){const c=(i+1)%4;t.painted.quad(u[i],u[c],v[c],v[i])}t.painted.quad(v[0],v[1],v[2],v[3]),e(t.painted,s-.95,s+.95,.938,.982,3.18,3.276);for(let i=1;i<=13;i+=2)pd(o,s-.91+i*.12,3.755,.91)}function h6(t,o){const e=co.awnings.find(i=>i.id==="np-awning-blue-stripes"),s=qo(o),r=o.len/2,n=o.len*75/328,a=(i,c,f)=>[o.p[0]+o.d[0]*i+o.n[0]*c,f,o.p[1]+o.d[1]*i+o.n[1]*c],d=Po,l=d+e.height+e.drop,m=l+.17,u=Math.min(o.H-.35,5.54);for(const[i,c]of[[d,l-.44],[m,u]]){s(t.timberDark,r-n,r+n,-.01,.024,i,c+.105);for(let M=0;M<4;M++){const w=r-n+M*n/2;Ao(t,s,w+.005,w+n/2-.005,i,c,.022)}for(const M of[-1,1]){const w=r+M*(n+.105);s(t.painted,w-.105,w+.105,-.01,.155,i,c+.12)}const f=n+.21,g=M=>c+.095*(1-((M-r)/f)**2),p=i===m?.32:.21,h=i===m?.224:.2;for(let M=0;M<16;M++){const w=r-f+M*f/8,S=w+f/8,k=g(w),z=g(S),x=t.painted;x.quad(a(S,.16,z),a(w,.16,k),a(w,.16,k+.15),a(S,.16,z+.15)),x.quad(a(S,.16,z),a(S,0,z),a(w,0,k),a(w,.16,k)),x.quad(a(S,p,z+.15),a(w,p,k+.15),a(w,p,k+h),a(S,p,z+h)),x.quad(a(S,p,z+h),a(w,p,k+h),a(w,0,k+h),a(S,0,z+h)),x.quad(a(S,p,z+.15),a(S,.16,z+.15),a(w,.16,k+.15),a(w,p,k+.15))}for(const M of[-1,1]){const w=r+M*f;if(i===m){const S=(k,z,x)=>{const[b,P]=M>0?[0,k]:[k,0];t.painted.quad(a(w,b,z),a(w,P,z),a(w,P,x),a(w,b,x))};S(.16,c,c+.15),S(p,c+.15,c+h)}else s(t.painted,w-.006,w+.006,0,.21,c,c+.2)}}const v=(i,c,f,g,p,h,M)=>{s(i,c-f,c+f,g,p,h,M),i.quad(a(c-f,g,h),a(c-f,p,h),a(c+f,p,h),a(c+f,g,h))};for(const i of[-1,1]){const c=r+i*(n+.105),f=d+1.69;v(t.painted,c,.045,.15,.182,f-.02,f+.22),v(t.painted,c,.017,.18,.3,f+.18,f+.21),v(t.painted,c,.018,.271,.303,f+.14,f+.19),v(t.painted,c,.087,.202,.372,f+.112,f+.15),v(t.pane,c,.062,.225,.349,f-.107,f+.112);for(const g of[-1,1])for(const p of[-1,1]){const h=.287+p*.063;v(t.painted,c+g*.063,.009,h-.009,h+.009,f-.107,f+.112)}v(t.painted,c,.078,.21,.364,f-.14,f-.107),v(t.painted,c,.024,.263,.311,f-.19,f-.14)}v(t.painted,r,n+.26,-.01,.275,m-.1,m);for(const i of[m+.06,m+.76]){s(t.ironB,r-n-.08,r+n+.08,.215,.242,i,i+.026);for(const c of[-1,1]){const f=r+c*(n+.07);s(t.ironB,f-.012,f+.012,.14,.24,i,i+.026)}}for(let i=-8;i<=8;i++){const c=r+i*n/8;s(t.ironB,c-.009,c+.009,.219,.237,m,m+.78),i%2===0&&Math.abs(i)<8&&pd(o,c,m+.39,.228)}}function d6(t){const o=co.arches.find(S=>S.id==="np-alley-arch"),[e,s]=o.from,[r,n]=o.to,a=Math.hypot(r-e,n-s),d=a/2,l=o.depth/2,m=(r-e)/a,u=(n-s)/a,v=(d*d+o.rise*o.rise)/(2*o.rise),i=S=>o.height+o.rise-v+Math.sqrt(v*v-S*S),c=(m*(-184.11-r)+u*(4.2-n))/(-u*(-184.11-r)+m*(4.2-n)),f=S=>Math.max(-l,(S-d+.002)/c),g=(S,k,z)=>[e+m*(S+d)-u*k,z,s+u*(S+d)+m*k],p=t.painted,h=S=>[g(S,f(S),i(S)),g(S,l,i(S)),g(S,l,i(S)-.04),g(S,f(S),i(S)-.04)],M=Array.from({length:33},(S,k)=>a*k/32-d);M.push(d-.002-l*c),M.sort((S,k)=>S-k);let w=h(-d);p.quad(w[3],w[2],w[1],w[0]);for(const S of M.slice(1)){const k=h(S);for(let z=0;z<4;z++){const x=(z+1)%4;p.quad(w[z],w[x],k[x],k[z])}w=k}p.quad(w[0],w[1],w[2],w[3]);for(const S of[-1,1]){const k=S*(d-.05),z=.037,x=[[-z,-z],[-z,z],[z,z],[z,-z]],b=x.map(([A,E])=>g(k+A,E,-.03)),P=x.map(([A,E])=>g(k+A,E,i(k+A)-.035));for(let A=0;A<4;A++){const E=(A+1)%4;p.quad(b[A],b[E],P[E],P[A])}p.quad(P[0],P[1],P[2],P[3])}}function Ai(t,o=!1,e=!1){const s=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",r=co.awnings.find(M=>M.id===s),[n,a]=r.wall,d=Math.hypot(a[0]-n[0],a[1]-n[1]),l=[(a[0]-n[0])/d,(a[1]-n[1])/d],m=r.out,u=qo({p:n,d:l,n:m}),v=o||e?r.depth:Math.min(1.85,r.depth),i=(o?Po:1.22-.82)+r.height+r.drop,c=i-r.drop*v/r.depth,f=new Ue,g=(M,w,S)=>[n[0]+l[0]*M+m[0]*w,S,n[1]+l[1]*M+m[1]*w],p=g(0,v,c),h=g(d,v,c);if(f.quad(p,h,g(d,0,i),g(0,0,i)),o){const w=S=>.205-.015*Math.cos(S*Math.PI/4);for(let S=0;S<120;S++){const k=d*S/120,z=d*(S+1)/120;f.quadUV(g(k,v,c-w(S)),g(z,v,c-w(S+1)),g(z,v,c),g(k,v,c),[k,-w(S)],[z,-w(S+1)],[z,0],[k,0])}}else f.quad(g(0,v,c-.22),g(d,v,c-.22),h,p);u(t.painted,0,d,-.018,.065,i-.055,i+.028),u(t.painted,0,d,v-.072,v+.008,c-.04,c+.02);for(const M of[.06,d-.06])u(t.ironB,M-.014,M+.014,-.01,.046,c-.04,i),u(t.ironB,M-.014,M+.014,.045,v-.06,c-.035,c-.008);return f}function gd(t,o,e,s,r,n,a,d){for(const f of[e,s-.05])o(d,f,f+.05,a,a+.035,r,n);for(const f of[r,n-.06])o(d,e+.05,s-.05,a,a+.035,f,f+.06);const l=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,m=e+.046,u=s-.046,v=(f,g,p)=>[t.p[0]+f*t.d[0]+(a+g)*t.n[0],p,t.p[1]+f*t.d[1]+(a+g)*t.n[1]],i=Math.round((n-r-.12)/.055),c=(n-r-.12)/i;for(let f=0;f<i;f++){const g=r+.06+f*c,p=[[.033,g],[.011,g+c],[.002,g+c],[.024,g]];for(let h=0;h<4;h++){const[M,w]=p[h],[S,k]=p[(h+1)%4],z=l?m:u,x=l?u:m;d.quad(v(z,M,w),v(x,M,w),v(x,S,k),v(z,S,k))}}}function f6(t,o,e){const[s,r]=co.awnings.find(m=>m.id==="np-awning-grey").wall,n=((s[0]+r[0])*.5-o.p[0])*o.d[0]+((s[1]+r[1])*.5-o.p[1])*o.d[1],a=Math.hypot(s[0]-r[0],s[1]-r[1])*.3,d=Ks,l=d+2.21;e(t.glass,n-a,n+a,-.01,.012,d,l),e(t.timberDark,n-.028,n+.028,.008,.052,d,l),e(t.timberDark,n-a,n+a,.008,.05,d,d+.095),e(t.timberDark,n-a,n+a,.008,.05,l-.074,l),e(t.painted,n-a-.08,n+a+.08,-.008,.135,d,d+.031),e(t.painted,n-a-.08,n+a+.08,-.008,.118,l,l+.093);for(const m of[-1,1]){const u=n+m*a;e(t.timberDark,u-.04,u+.04,-.008,.077,d+.03,l);const v=u-m*.05;e(t.timber,v-.012,v+.012,.01,.038,d+.095,l-.074),e(t.timberDark,v-.009,v+.009,.037,.048,d+.095,l-.074);const i=u+m*.23;e(t.timberDark,i-.184,i+.184,-.008,.023,d+.05,l-.02),gd(o,e,i-.184,i+.184,d+.05,l-.02,.022,t.timber);for(const c of[d+.26,l-.26])e(t.ironB,u-.054,u+.054,.036,.086,c,c+.047)}}function p6(t,o,e,s,r){const n=a=>{const d=a.map(([c,f,g])=>{const p=(h,M)=>[o.p[0]+o.d[0]*(e+h)+o.n[0]*M,c,o.p[1]+o.d[1]*(e+h)+o.n[1]*M];return[p(f,g),p(-f,g),p(-f,-.008),p(f,-.008)]}),l=t.painted,[m,u,v,i]=d[0];l.quad(i,v,u,m);for(let c=1;c<d.length;c++){const f=d[c-1],g=d[c];for(let p=0;p<3;p++)l.quad(f[p],f[p+1],g[p+1],g[p])}l.quad(...d[d.length-1])};n([[s-.45,1.18,.29],[s-.405,1.18,.29],[s-.37,1.105,.18],[s-.27,1.105,.18],[s-.24,1.18,.295],[s-.19,1.18,.295],[s-.16,1.105,.18],[s-.095,1.105,.18],[s-.035,1.21,.335],[s+.009,1.21,.335]]),n([[r+.17,.59,.108],[r+.29,.59,.108],[r+.34,.71,.285],[r+.39,.71,.285],[r+.42,.6,.165],[r+.6,.43,.085]])}function u6(t,o,e,s){const r=qo(o),n=o.len;if(n<1.4)return;const a=(o.p[0]+o.q[0])/2,d=(o.p[1]+o.q[1])/2,l=e6.some(({box:[i,c,f,g],facing:p})=>a>=i&&a<=f&&d>=c&&d<=g&&p[0]*o.n[0]+p[1]*o.n[1]>.5),m=Math.max(1,Math.floor((n-.6)/2.5)),u=n/m,v=o.H>4.5;for(let i=0;i<m;i++){const c=u*(i+.5),f=Ji(o),g=i===0&&f?3.62:3.4,p=n6(o),h=o.kind==="pool"&&Wc(o),M=f&&i===0||p||h?en([...Object.values(t).map(k=>k.idx),Q0]):void 0,w=e();if(w<.42?(wn(t,r,c,.95,.85,1.95),e()<.6&&(Ao(t,r,c-.46,c-.01,.86,1.94,.008),Ao(t,r,c+.01,c+.46,.86,1.94,.008)),wc(t,r,c,.95,.85,1.95,.26),e()<.5&&dd(t,r,c+.85,.32)):w<.62?H4(t,r,c,e()<.5?1:1.4,e):w<.78&&(wn(t,r,c,.6,1.25,1.85),wc(t,r,c,.6,1.25,1.85,.12)),o.kind==="pool"&&w<.78&&e()<.6&&!l&&!p){const k=Math.min(1,u*.42);$4(t,o,c-k,c+k,2.45,1.15)}M&&(M(),h?i6(t,o,r,c):p?s6(t,o,r):f6(t,o,r));const S=f||p?en([...Object.values(t).map(k=>k.idx),Q0]):void 0;if(v&&o.kind==="pool"&&e()<.5)l?wn(t,r,c,.85,g,5.45):U4(t,o,c,3.3,Math.min(1.9,u*.8));else if(v){const k=e();if(k<.55){wn(t,r,c,.9,3.55,4.85);const z=F2(e)*1.3+.15,x=F2(e)*1.3+.15;N2(t,o,c-.58,.46,3.55,4.85,Math.PI-z,1),N2(t,o,c+.58,.46,3.55,4.85,x,1)}else k<.75?l?wn(t,r,c,.85,g,5.45):J4(t,r,c,3.3):k<.85&&(wn(t,r,c,.9,3.55,4.85),Ao(t,r,c-.46,c-.01,3.56,4.84,.06),Ao(t,r,c+.01,c+.46,3.56,4.84,.06))}if(S==null||S(),v&&f&&i!==1){const k=i===0?n*39/355:.75,z=g+1.24;wn(t,r,c,k*2,g,z);for(const x of[-1,1])if(i===0){for(const P of[0,1]){const A=c+x*(P*k/2+.006),E=c+x*((P+1)*k/2-.006);gd(o,r,Math.min(A,E),Math.max(A,E),g+.012,z-.005,.026,t.timberDark)}const b=c+x*k;r(t.timberDark,Math.min(c,b),Math.max(c,b),.056,.071,g+.58,g+.64)}else{const b=c+x*(k+.12),P=b+x*.32;r(t.timberDark,Math.min(b,P),Math.max(b,P),-.005,.012,g,z),Ao(t,r,Math.min(b,P),Math.max(b,P),g,z,.012,t.timberDark)}i===2&&p6(t,o,c,g,z)}v&&o.kind==="pool"&&l6(t,o,r,c),i%3===1&&e()<.7&&Q4(t,r,Math.min(n-.3,c+u*.5),2.25,s,o)}n>3&&e()<.75&&Ki(t,r,.25,o.H),n>7&&e()<.5&&Ki(t,r,n-.25,o.H)}function F2(t){return t()}function Br(t,o){const e=qo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H-.02,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62);const s=(r,n)=>[o.p[0]+o.d[0]*r+o.n[0]*n,o.p[1]+o.d[1]*r+o.n[1]*n];t.painted.horizontal([s(-.04,-.25),s(o.len+.04,-.25),s(o.len+.04,.04),s(-.04,.04)],o.H+.55,!1)}function x1(t,o,e=1){const r=Math.max(.7,Math.min(2.2,e)),n=(.55+r)*.4,a=o.H-.06,d=(f,g)=>[o.p[0]+o.d[0]*f+o.n[0]*g,o.p[1]+o.d[1]*f+o.n[1]*g],l=d(-.05,.55),m=d(o.len+.05,.55),u=d(o.len+.05,-r),v=d(-.05,-r),i=Math.hypot(.55+r,n);t.roof.quadUV([l[0],a,l[1]],[m[0],a,m[1]],[u[0],a+n,u[1]],[v[0],a+n,v[1]],[0,0],[o.len+.1,0],[o.len+.1,i],[0,i]),t.soffit.quad([m[0],a-.05,m[1]],[l[0],a-.05,l[1]],[v[0],a+n-.05,v[1]],[u[0],a+n-.05,u[1]]),t.soffit.quad([l[0],a-.05,l[1]],[m[0],a-.05,m[1]],[u[0],a+n-.05,u[1]],[v[0],a+n-.05,v[1]]);const c=qo(o);for(let f=.18;f<o.len-.1;f+=.5)c(t.timberDark,f-.04,f+.04,0,.55-.12,a-.13,a-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[f,g]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let p=.1;p<0;p+=.21){const h=new Ro(.036,.04,.05,12,1,!1);h.rotateX(Math.PI/2),h.rotateY(Math.atan2(o.n[0],o.n[1])),h.translate(f+o.d[0]*p-o.n[0]*.028,a+.018,g+o.d[1]*p-o.n[1]*.028),Va.push(h)}}c(t.stucco,-.05,o.len+.05,-r-.14,-r+.02,o.H-.1,a+n),c(t.terra,-.06,o.len+.06,-r-.12,-r+.1,a+n-.02,a+n+.07),c(t.terra,-.06,o.len+.06,-r-.08,-r+.06,a+n+.07,a+n+.12);for(const f of[-.05,o.len+.05]){const g=d(f,.55),p=d(f,-r);t.stucco.quad([g[0],a-.05,g[1]],[p[0],a-.05,p[1]],[p[0],a+n-.03,p[1]],[g[0],a-.03,g[1]]),t.stucco.quad([g[0],a-.03,g[1]],[p[0],a+n-.03,p[1]],[p[0],a-.05,p[1]],[g[0],a-.05,g[1]])}}function ca(t,o,e,s,r,n,a,d){const l=new fs;l.moveTo(-e,s),l.lineTo(-n,s),l.lineTo(-n,a),l.absarc(0,a,n,Math.PI,0,!0),l.lineTo(n,s),l.lineTo(e,s),l.lineTo(e,r),l.lineTo(-e,r),l.lineTo(-e,s);const m=new Ds(l,{depth:d,bevelEnabled:!1,curveSegments:28}),[u,v]=pt(t,o,0),i=new H0().makeBasis(new ct(t.az,0,-t.ax),new ct(0,1,0),new ct(t.ax,0,t.az));return i.setPosition(u,0,v),m.applyMatrix4(i),m}function r0(t,o,e,s,r,n,a,d){const[l,m]=pt(o,(e+s)/2,(r+n)/2);t.obox(l,m,o.ax,o.az,s-e,n-r,a,d)}function m6(t){const e=new Ue,s=new So;s.name="architecture";const r=new Ue,n={stucco:new Ue,painted:new Ue,glass:new Ue,timber:new Ue,timberDark:new Ue,ironG:new Ue,ironB:new Ue,terra:new Ue,eaveClay:new Ue,roof:new Ue,lantern:new Ue,ceramic:new Ue,rubber:new Ue,soffit:new Ue,pane:new Ue,awning:new Ue,shutterG:new Ue,coir:new Ue,hose:new Ue},a=[],d=[],l=[],m=[],u=c0(U0.origin,U0.along),v=[];Q0=[],Va=[];const i=V4();for(const it of s5)i.push([Yo(it)]);i.push([Yo(_f)]);const c=ys.filter(it=>!it.passage||it.passage==="Calle Elena covered walkway").map(it=>[Yo(it.ring),...it.holes.map(Yo)]);let f=[];try{f=_i.difference(_i.union(c[0],...c.slice(1)),...i)}catch(it){console.warn("pilot: clipping failed",it),f=c.map(Mt=>Mt)}const g=(it,Mt)=>{for(const wt of ys)if(B0(it,Mt,wt.ring)){const Et=ps(wt.id)/4294967296;return wt.floors>=2?5.75+Et*.5:wt.floors===1?3.15+Et*.3:2.6}return 5.9};for(const it of f){const Mt=it[0];if(Math.abs(Bo(Mt))<1.5)continue;let wt=0,Et=0;for(const le of Mt)wt+=le[0],Et+=le[1];wt/=Mt.length,Et/=Mt.length;let Nt=g(wt,Et);if(!B0(wt,Et,Mt)){const le=Mt[0],he=Mt[1];Nt=g((le[0]+he[0])/2+.01,(le[1]+he[1])/2+.01)}n.stucco.seed=ps(String(wt.toFixed(1)))%997/997;const Rt=Gf(it[0].slice(0,-1)),Ft=!Rt&&Yt(ps(wt.toFixed(1)+"/"+Et.toFixed(1)))()<.62,ne=it.map((le,he)=>{const Re=le.slice(0,-1),We=Bo(Re);return(he===0?We>0:We<0)?Re:Re.slice().reverse()}),te=ne[0],re=te.findIndex(le=>xc(le,Vr[0])),me=re>=0&&[...va,Vr[3]].every((le,he)=>xc(le,te[(re+he)%te.length]));me&&r6(n,Nt);for(const le of ne)for(let he=0;he<le.length;he++){const Re=me&&le===te&&(he-re+le.length)%le.length<va.length,We=Re?ud:Nt,Zt=le[he],we=le[(he+1)%le.length],o0=we[0]-Zt[0],s0=we[1]-Zt[1],m0=Math.hypot(o0,s0);if(m0<.05)continue;const ae=[o0/m0,s0/m0],fe=[ae[1],-ae[0]],[Ee,Pe]=ve(bo,(Zt[0]+we[0])/2,(Zt[1]+we[1])/2),Ge=Ee>-2&&Ee<32&&Math.abs(Pe)<12?r:n.stucco,_e=fd(Zt,we),Te=i4(Zt,we,Nt),Ce=id(Zt,we),He=qh(Zt,we),Ne=He!=="open"?He==null?void 0:He.wall:void 0,Qe=Dh(Zt,we)??(He!=="open"?He==null?void 0:He.front:void 0);if(Ne){const[n0,b0]=Ne,t0=Math.hypot(b0[0]-n0[0],b0[1]-n0[1]),M0=[(b0[0]-n0[0])/t0,(b0[1]-n0[1])/t0],z0={p:n0,d:M0,n:[M0[1],-M0[0]],len:t0,H:Nt};R2(n,z0,Qe,d),Br(n,z0)}else He==="open"||(Qe?R2(n,{p:Zt,d:ae,n:fe,len:m0,H:Nt},Qe,d):_e?Y4(n,{p:Zt,d:ae,n:fe,len:m0,H:Nt},_e==="loggia"):!Te&&Ce!=="traced"&&Ge.quad([we[0],-.02,we[1]],[Zt[0],-.02,Zt[1]],[Zt[0],We,Zt[1]],[we[0],We,we[1]],0,-.02));const Pt=(Zt[0]+we[0])/2+fe[0]*.5,Jt=(Zt[1]+we[1])/2+fe[1]*.5;if(a5(Pt,Jt))continue;let ye="back";for(const n0 of hn)ks(n0,Pt,Jt).d<n0.front+.6&&(ye="lane");Pt>x0.x0&&Pt<x0.x1&&Jt>x0.z0&&Jt<x0.z1&&(ye="pool");{const n0=Jt>68?Vi:Fi,b0=n0[0]-Pt,t0=n0[1]-Jt,M0=Math.hypot(b0,t0);ye==="back"&&M0<30&&(b0*fe[0]+t0*fe[1])/M0>.55&&m0>2.5&&(ye="pool")}const Ie=nn(Xo[0],Pt,Jt,.6)||nn(Xo[1],Pt,Jt,.8)||nn(Xo[3],Pt,Jt,.8);Ie&&(ye="back");const ke=L3(Pt,Jt)||Te||Ce==="traced"||Ne||He==="open"?en([...Object.values(n).map(n0=>n0.idx),Q0,Va,d]):void 0,Xe={p:Zt,q:we,d:ae,n:fe,len:m0,H:Nt,kind:ye};let g0=.2;{const n0=(Zt[0]+we[0])/2,b0=(Zt[1]+we[1])/2;for(;g0<8&&B0(n0-fe[0]*g0,b0-fe[1]*g0,Mt);)g0+=.2}if(ye==="back"&&!Ie&&le===ne[0]&&m0>2.4){const n0=(Zt[0]+we[0])/2+fe[0]*1.6,b0=(Zt[1]+we[1])/2+fe[1]*1.6;let M0=n0>A1.x0-12&&n0<A1.x1+12&&b0>A1.z0-12&&b0<A1.z1+12&&!C2(f,n0,b0);for(const z0 of Xo)nn(z0,n0,b0,.6)&&(M0=!1);M0&&Z4(n,Xe,Yt(ps("b"+Zt[0].toFixed(2)+","+Zt[1].toFixed(2))))}if(o6(Xe))h6(n,Xe),l.push({p:Zt,q:we,n:fe,top:Math.min(Nt,3.2)});else if(ye==="lane"||ye==="pool"){const n0=Yt(ps(Zt[0].toFixed(2)+","+Zt[1].toFixed(2))),b0=Qe||Pi(Xe)?en([...Object.values(n).map(t0=>t0.idx),Q0,d]):void 0;u6(n,Xe,n0,d),b0==null||b0(),Pi(Xe)&&(wn(n,qo(Xe),Xe.len/2,1.7,Ks,Ks+2.19),c6(n,Xe)),n0()<.35&&m0>2&&l.push({p:Zt,q:we,n:fe,top:Math.min(Nt,3.2),hidden:!!Qe||!!He,shadeHost:Ji(Xe)})}Re||le!==ne[0]||(Ce||He||Rt||Pi(Xe)||Ji(Xe)||a6(Xe)||Wc(Xe)?Br(n,Xe):Ft||ye==="lane"||ye==="pool"?m0>.8&&x1(n,Xe,g0/2-.05):_e==="loggia"?X4(n,Xe):m0>.3&&Br(n,Xe)),ke==null||ke()}if(Ft&&Math.abs(Bo(Mt))>28&&B0(wt,Et,Mt)){const le=Yt(ps("ch"+wt.toFixed(1))),he=wt+(le()-.5)*1.5,Re=Et+(le()-.5)*1.5;B0(he,Re,Mt)&&K4(n,he,Re,Nt-.1,1.7+le()*.5)}try{const le=me?Vr.slice(0,3).concat([...te.slice(re),...te.slice(0,re)].slice(va.length)):te;n.painted.horizontal(le,Nt,!0,void 0,ne.slice(1))}catch{}}const p=Me,h=6.15,M=vn;n.painted.horizontal(T0(p,0,M,-l0-.26,l0+.26),xs,!1),r0(n.stucco,p,0,M,-l0-.3,l0+.3,xs,h);const{risers:w,rampLength:S,rampAcross:k}=ro.level,z=(it,Mt,wt,Et)=>{const Nt=T0(p,it,Mt,wt,Et);for(let Rt=0;Rt<4;Rt++){const[Ft,ne]=Nt[Rt],[te,re]=Nt[(Rt+1)%4];n.terra.quad([Ft,0,ne],[Ft,Ye,ne],[te,Ye,re],[te,0,re])}n.terra.horizontal(Nt,0,!1)};z(w[2]+.04,M,-l0,k[0]),z(ro.level.rampLength,M,k[0],l0),z(eo.a0,eo.a1,-eo.hw,eo.hw);const x=Ye/w.length;for(let it=0;it<2;it++){const Mt=w[it];r0(n.painted,p,Mt,w[it+1],-l0,k[0],0,(it+1)*x-.03),r0(n.terra,p,Mt+.04,w[it+1],-l0,k[0],(it+1)*x-.03,(it+1)*x),r0(n.painted,p,Mt,Mt+.04,-l0,k[0],(it+1)*x-.03,(it+1)*x+.004)}r0(n.painted,p,w[2],w[2]+.04,-l0,k[0],0,Ye+.004);{const it=k[0],Mt=l0,wt=pt(p,0,it),Et=pt(p,0,Mt),Nt=pt(p,S,it),Rt=pt(p,S,Mt);n.rubber.quad([wt[0],.005,wt[1]],[Et[0],.005,Et[1]],[Rt[0],Ye,Rt[1]],[Nt[0],Ye,Nt[1]]),n.painted.quad([wt[0],0,wt[1]],[Nt[0],0,Nt[1]],[Nt[0],Ye,Nt[1]],[wt[0],.005,wt[1]])}const b=new Set,P=[];P.push(ca(p,-.3,l0+.3,0,h,l0-.05,1.72,.3)),P.push(ca(p,M-.3,l0+.3,Ye-.01,h,1.15,Ye+1.42,.32));for(const[it,Mt]of[[M-.36,M-.3],[M+.02,M+.08]])for(const wt of[-1,1]){const Et=wt<0?-l0:1.15,Nt=wt<0?-1.15:l0;r0(n.painted,p,it,Mt,Et,Nt,Ye+1.37,Ye+1.45),n.painted.horizontal(T0(p,it,Mt,Et,Nt),Ye+1.37,!1)}for(const it of[-1,1])r0(n.painted,p,M-.36,M+.08,it*1.15-.04,it*1.15+.04,Ye+1.37,Ye+1.45);for(const it of[-1,1])r0(n.painted,p,-.36,-.28,it*(l0-.05),it*(l0+.3),1.67,1.75);const A=eo;r0(n.stucco,p,A.a0,A.a1+.3,-A.hw-.3,-A.hw,0,3.4);const E=(it,Mt,wt,Et,Nt,Rt,Ft)=>{const ne=Nt>0?Math.min(wt,A.a1-.205):wt;r0(it,p,Mt,ne,A.hw-Nt,A.hw-Et,Rt,Ft),Rt>0&&it.horizontal(T0(p,Mt,ne,A.hw-Nt,A.hw-Et),Rt,!1)},j=.165;E(n.stucco,A.a0,A.a1+.3,-.3,-j,0,3.4);let I=A.a0;for(const[it,Mt,wt,Et]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Nt=it-Mt,Rt=it+Mt;E(n.stucco,I,Nt,-j,0,0,3.4),E(n.terra,Nt,Rt,-j,0,0,Ye+.04);const Ft=new fs;Ft.moveTo(-Mt,wt),Ft.quadraticCurveTo(0,wt+2*Et,Mt,wt),Ft.lineTo(Mt,3.4),Ft.lineTo(-Mt,3.4),Ft.closePath();const ne=new Ds(Ft,{depth:j,bevelEnabled:!1,curveSegments:16}),[te,re]=pt(p,it,A.hw);ne.applyMatrix4(new H0().makeBasis(new ct(p.ax,0,p.az),new ct(0,1,0),new ct(p.cx,0,p.cz)).setPosition(te,0,re)),P.push(ne);for(let me=0;me<8;me++){const le=1.38+.084*me;E(n.ceramic,it-.04,it+.04,-j,-j+.012,le,le+.081)}I=Rt}E(n.painted,11.4,12.16,0,.07,2.52,2.63),E(n.painted,11.36,12.17,0,.1,2.63,2.68),E(n.stucco,I,12.33,-j,0,0,3.4),E(n.stucco,12.71,A.a1+.3,-j,0,0,3.4),E(n.stucco,12.33,12.71,-j,0,0,.82),E(n.stucco,12.33,12.71,-j,0,2.46,3.4),E(n.timberDark,12.33,12.71,-j,-.12,.82,2.46),wc(n,E,12.52,.38,.85,2.43,.095,!0);const _=M1.opening/2+M1.pierWidth/2,G=.075,T=_-M1.pierWidth/2,R=(T+G)/2,D=Ye+2,W=D-Ye-.06,C=W/2,F=A.a1;for(const it of[-_,0,_]){const Mt=it===0?G:M1.pierWidth/2;r0(n.painted,p,F-.13,F+.13,it-Mt,it+Mt,Ye,D),r0(n.painted,p,F-.17,F+.17,it-Mt-.04,it+Mt+.04,D-.055,D)}const V=(it,Mt,wt,Et,Nt,Rt,Ft=p)=>{const ne=te=>{const re=Math.abs(te),me=re<Et?re/Et:1+(re-Et)/(wt-Et);return Nt+Rt*(.74-.26*Math.cos(me*Math.PI))};for(const te of[!1,!0]){const re=new fs,me=te?.36:.28;re.moveTo(-wt,te?ne(-wt)-.044:Nt);for(let We=1;We<=24;We++){const Zt=wt*(We/12-1);re.lineTo(Zt,te?ne(Zt)-.044:Nt)}for(let We=24;We>=0;We--){const Zt=wt*(We/12-1);re.lineTo(Zt,ne(Zt)-(te?0:.044))}re.closePath();const le=new Ds(re,{depth:me,bevelEnabled:!1}),[he,Re]=pt(Ft,it-me/2,Mt);le.applyMatrix4(new H0().makeBasis(new ct(-Ft.cx,0,-Ft.cz),new ct(0,1,0),new ct(Ft.ax,0,Ft.az)).setPosition(he,0,Re)),P.push(le)}};V(F,0,A.hw,R,D,.16);for(const it of[-1,1]){const Mt=it*R,wt=(T-G)/2,Et=Mt-.0425,Nt=Mt+.0425,Rt=D+.014;r0(n.ironB,p,F-.151,F-.138,Et,Nt,Rt,Rt+.08),n.ironB.horizontal(T0(p,F-.151,F-.138,Et,Nt),Rt,!1);const Ft=(re,me,le,he)=>r0(n.ironB,p,F-me,F+me,Mt+re-me,Mt+re+me,Ye+le,Ye+he);for(const re of[-1,1]){Ft(re*(wt-.02),.019,.05,W);const me=re*(wt-.02)*.63;Ft(me,.011,.05,C-.042),Ft(me,.011,C+.042,W);const[le,he]=pt(p,F,Mt+me),Re=new gs(.045,.01,6,16);Re.rotateY(Math.atan2(-p.cz,p.cx)).translate(le,Ye+C,he),Q0.push(Re),Ft(re*(wt-.02)*.31,.009,.05,W);for(const We of[-1,1]){const Zt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([we,o0])=>{const[s0,m0]=pt(p,F,Mt+re*we);return new ct(s0,Ye+C+We*o0,m0)});Q0.push(new zs(new Rn(Zt),14,.007,5,!1))}}Ft(0,.01,.05,W);const ne=Mt+it*(wt-.02),te=Mt-it*(wt-.055);r0(n.ironB,p,F-.041,F+.029,te-.05,te+.05,Ye+C-.15,Ye+C+.025);for(const re of[.17,W-.405]){r0(n.ironB,p,F-.031,F+.031,ne-.049,ne+.049,Ye+re,Ye+re+.045);const[me,le]=pt(p,F-.028,ne);Q0.push(Gn([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],me,Ye+re-.02,le,10))}for(const re of[.05,W-.045])r0(n.ironB,p,F-.034,F+.034,Mt-wt,Mt+wt,Ye+re,Ye+re+.045)}const $=zo,N=Ye+2.25;for(const it of[-1,1]){const Mt=(Nt,Rt,Ft,ne,te,re,me)=>r0(Nt,p,Rt,Ft,it>0?ne:-te,it>0?te:-ne,re,me);Mt(n.stucco,$.a0,$.a1+.3,$.hw,$.hw+.3,0,N),Mt(n.painted,$.a0,$.a1+.3,$.hw-.04,$.hw+.34,N,N+.07),Mt(n.painted,$.a0+.3,$.a1-.3,$.path,$.path+.1,Ye,Ye+.16);const wt=pt(p,it>0?$.a0+.4:$.a1-.4,it*$.hw),Et=pt(p,it>0?$.a1-.4:$.a0+.4,it*$.hw);l.push({p:wt,q:Et,n:[-p.cx*it,-p.cz*it],top:N+.05});for(let Nt=$.a0+.6;Nt<$.a1-.4;Nt+=.6){const[Rt,Ft]=pt(p,Nt,it*($.path+$.hw)/2+it*.05);m.push({x:Rt,z:Ft,nx:p.cx*it,nz:p.cz*it,width:$.hw-$.path-.12,lane:"garden",s:Nt})}}for(const it of[-1,1]){const Mt=(Nt,Rt,Ft,ne,te,re,me)=>r0(Nt,p,Rt,Ft,it>0?ne:-te,it>0?te:-ne,re,me);Mt(n.stucco,A.a0,A.a1+.3,A.hw,A.hw+.3,3.4,6.14),Mt(n.painted,A.a0,A.a1+.32,A.hw-.025,A.hw+.32,6.14,6.22),Mt(n.stucco,A.a1+.1,A.a1+.3,A.hw+.3,$.hw,0,6.14),Mt(n.painted,A.a1+.08,A.a1+.32,A.hw+.32,$.hw,6.14,6.22),Mt(n.stucco,$.a0,$.a1+.3,$.hw,$.hw+.3,N+.07,6.14),Mt(n.painted,$.a0,$.a1+.3,$.hw-.025,$.hw+.32,6.14,6.22);const wt=A.a1-(it>0?.98:1.38),Et=it>0?3.63:3.82;Mt(n.timberDark,wt-.44,wt+.44,A.hw-.055,A.hw,Et,5.25);for(let Nt=0;Nt<2;Nt++){const Rt=wt-.395+.405*Nt;Mt(n.shutterG,Rt,Rt+.385,A.hw-.071,A.hw-.055,Et+.04,5.21)}Mt(n.terra,wt-.5,wt+.5,A.hw-.2,A.hw,Et-.065,Et),n.painted.horizontal(T0(p,wt-.5,wt+.5,it*A.hw,it*(A.hw-.2)),Et-.065,!1);for(let Nt=-4;Nt<=4;Nt++)Mt(n.ironB,wt+Nt*.11-.009,wt+Nt*.11+.009,A.hw-.168,A.hw-.15,Et,Et+.88);Mt(n.ironB,wt-.46,wt+.46,A.hw-.18,A.hw-.14,Et+.88,Et+.915);for(const Nt of[wt-.46,wt+.44])Mt(n.ironB,Nt,Nt+.02,A.hw-.14,A.hw,Et+.88,Et+.915)}{const wt=(Et,Nt,Rt,Ft,ne,te)=>r0(Et,p,27.85-Ft,27.85+Ft,-.52+Nt,-.52+Rt,ne,te);for(const Et of[-1,1]){const Nt=Et*.575;wt(n.painted,Math.min(.99*Et,1.54*Et),Math.max(.99*Et,1.54*Et),.14,0,2.56);for(let Rt=-3;Rt<=3;Rt++){const Ft=Nt+Rt*.135;wt(n.ironB,Ft-.013,Ft+.013,.017,.04,2.3)}for(const Rt of[.04,2.26])wt(n.ironB,Nt-.415,Nt+.415,.021,Rt,Rt+.04);if(Et<0)for(let Rt=0;Rt<6;Rt++){const Ft=Nt-.405+Rt*.135;r0(n.timber,p,27.85+.028,27.85+.075,-.52+Ft,-.52+Ft+.133,0,2.3)}}wt(n.painted,-.16,.16,.14,0,2.3),wt(n.painted,-.99,.99,.14,2.3,2.56),V(27.85,-.52,1.27,.575,2.56,.16),r0(n.painted,p,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),r0(n.stucco,p,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const K=ys.find(it=>it.id==="6265201UF1366N_part2");if(K){const[it,Mt]=[...K.ring].sort((We,Zt)=>ve(p,...We)[0]-ve(p,...Zt)[0]).slice(0,2).sort((We,Zt)=>ve(p,...We)[1]-ve(p,...Zt)[1]),wt=Mt[0]-it[0],Et=Mt[1]-it[1],Nt=Math.hypot(wt,Et),Rt=Nt/2,Ft=c0([(it[0]+Mt[0])/2,(it[1]+Mt[1])/2],[Et,-wt]),ne=(We,Zt,we,o0,s0,m0,ae)=>r0(We,Ft,Zt,we,o0,s0,m0,ae),te=2.17,re=1.08,me=4.22,le=5.7,he=6.06,Re=2.2;P.push(ca(Ft,0,Rt,0,me,re,te,.32)),ne(n.stucco,.32,Re,-Rt,Rt,te+re,he),n.soffit.horizontal(T0(Ft,.32,Re,-re,re),te+re,!1),ne(n.painted,0,.32,-Rt,Rt,le,he),ne(n.painted,-.035,.32,-.083,.083,me,le),ne(n.painted,-.055,0,-Rt,Rt,le,le+.07),ne(n.painted,-.052,0,-Rt,Rt,me-.1,me),ne(n.ironB,-.065,0,-.054,.054,3.55,3.92),ne(n.ironB,-.265,-.065,-.02,.02,3.83,3.87),ne(n.pane,-.342,-.158,-.092,.092,3.51,3.83),ne(n.ironB,-.38,-.12,-.13,.13,3.83,3.89),ne(n.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const We of[-.092,.092])ne(n.ironB,-.353,-.329,We-.012,We+.012,3.51,3.83);for(const We of[-1,1]){const Zt=(we,o0,s0,m0,ae,fe,Ee)=>ne(we,o0,s0,We>0?m0:-ae,We>0?ae:-m0,fe,Ee);Zt(n.stucco,.32,Re,re,Rt,0,te+re),Zt(n.painted,0,.32,Rt-.16,Rt,me,le),Zt(n.timberDark,.12,.32,.083,Rt-.16,me,le);for(let we=0;we<3;we++){const o0=(Rt-.3)/3,s0=.12+we*o0;if(we===2){Zt(n.timberDark,.065,.12,s0,s0+o0-.035,me+.06,le-.065);for(let m0=0;m0<18;m0++){const ae=me+.092+.074*m0;Zt(n.timber,.043,.065,s0+.023,s0+o0-.058,ae,ae+.042)}}else Zt(n.glass,.1,.12,s0,s0+o0-.035,me+.06,le-.065);we<2&&Zt(n.timberDark,.085,.1,s0,s0+o0-.035,me+.67,me+.703)}}for(const We of[-1,1]){const Zt=We<0?-Rt+.16:.083,we=We<0?-.083:Rt-.16;ne(n.painted,-.075,.12,Zt,we,me,me+.045),n.painted.horizontal(T0(Ft,-.075,0,Zt,we),me,!1)}for(let We=0;We<16;We++){const[Zt,we]=pt(Ft,-.589,(We-7.5)*Nt/16),o0=new gs(.074,.012,5,9,Math.PI);o0.rotateY(Math.atan2(-Ft.cz,Ft.cx)).translate(Zt,he-.081,we),Va.push(o0)}x1(n,{p:Mt,d:[-Ft.cx,-Ft.cz],n:[-Ft.ax,-Ft.az],len:Nt,H:he},1.7)}r0(n.painted,p,$.a1-.032,$.a1+.232,-1.7,$.hw,N,N+.055),z($.a0,$.a1+.3,-1.7,$.hw),r0(n.painted,p,$.a1,$.a1+.2,-1.7,$.hw,Ye,N),l.push({p:pt(p,A.a0+.2,A.hw),q:pt(p,A.a1-.2,A.hw),n:[-p.cx,-p.cz],top:3.4}),l.push({p:pt(p,A.a1-.2,-A.hw),q:pt(p,A.a0+.2,-A.hw),n:[p.cx,p.cz],top:3.4});const tt=[],ft=[],bt=new Ue,Wt=new Ue,Tt=(it,Mt,wt,Et)=>{const[Nt,Rt]=pt(p,it,Mt),Ft=new ct(-Math.sign(Mt)*p.cx,0,-Math.sign(Mt)*p.cz),ne=new Tn().setFromUnitVectors(new ct(0,1,0),Ft),te=Gn([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);tt.push(te.applyQuaternion(ne).translate(Nt,Ye+wt,Rt)),tt.push(new pa(Et,14,10).translate(Nt+.045*Ft.x,Ye+wt,Rt+.045*Ft.z))};for(const{side:it,along:Mt,width:wt,height:Et,bays:Nt}of i1){const Rt=(he,Re,We,Zt,we,o0,s0)=>r0(he,p,Re,We,it*l0-Math.max(it*Zt,it*we),it*l0-Math.min(it*Zt,it*we),Ye+o0,Ye+s0),Ft=Mt-wt/2,ne=Mt+wt/2,te=6.55,re=Sa/2,me=Nt[0]-re,le=Nt[1]+re;for(const[he,Re]of[[0,me],[Nt[0]+re,Ft-.1],[ne+.1,Nt[1]-re],[le,te-.44],[te+.44,M]])Rt(n.painted,he,Re,-K1-.06,0,-Ye,2.65);Rt(bt,me,le,-.025,.016,-.04,_n),Rt(n.painted,Ft-.1,ne+.1,-.3,0,Et+.08,2.65),n.painted.horizontal(T0(p,Ft-.1,ne+.1,it*l0,it*(l0+.27)),Ye+Et+.08,!1),Rt(n.terra,Ft-.1,ne+.1,-.26,-.025,0,_n);for(const he of Nt){const Re=he-re,We=he+re,Zt=K1,we=_n;Rt(n.terra,Re,We,-Zt-.04,-.025,0,we);const o0=new fs;o0.moveTo(-re,2.1),o0.quadraticCurveTo(0,2.32,re,2.1),o0.lineTo(re,2.65),o0.lineTo(-re,2.65),o0.closePath();const s0=new Ds(o0,{depth:Zt+.05,bevelEnabled:!1,curveSegments:18}),[m0,ae]=pt(p,he,it*l0+Math.min(it,0)*(Zt+.05));s0.applyMatrix4(new H0().makeBasis(new ct(p.ax,0,p.az),new ct(0,1,0),new ct(p.cx,0,p.cz)).setPosition(m0,Ye,ae));const fe=new h0(s0,t.painted);fe.castShadow=fe.receiveShadow=!0,s.add(fe);const Ee=it>0&&he===Nt[1],Pe=Ee?n.timberDark:n.timber,Ge=(_e,Te,Ce,He,Ne,Qe,Pt)=>Rt(_e,he+Te,he+Ce,He-Zt,Ne-Zt,we+Qe,we+Pt);Ge(n.timberDark,-re,re,-.07,-.015,0,2.14),Ge(n.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const _e of[-1,1])Ge(n.timberDark,_e*.438-.023,_e*.438+.023,-.016,.036,0,2.045),Ge(Pe,_e*.373-.036,_e*.373+.036,.007,.026,.02,1.98);for(const _e of[.02,.82,1.9])Ge(Pe,-.34,.34,.007,.026,_e,_e+.08);for(let _e=0;_e<6;_e++){const Te=-.33+_e*.11,Ce=Pe.seed;for(const[He,Ne]of[[.1,.82],[.9,1.9]])Ee&&(Pe.seed=-(Ne-He)),Ge(Pe,Te,Te+.106,.008,.017,He,Ne);Pe.seed=Ce}Ge(n.glass,-.117,.117,.017,.02,1.23,1.49);for(const _e of[-.11,0,.11]){const[Te,Ce]=pt(p,he+_e,it*(l0+Zt-.034));ft.push(new Ro(.011,.011,.36,10).translate(Te,Ye+we+1.36,Ce));for(const Pt of[1.19,1.53]){const[Jt,ye]=pt(p,he+_e,it*(l0+Zt-.023));Q0.push(new pa(.017,10,6).translate(Jt,Ye+we+Pt,ye))}const[He,Ne]=pt(p,he,it*(l0+Zt-.051)),Qe=new Tn().setFromUnitVectors(new ct(0,1,0),new ct(p.ax,0,p.az));ft.push(new Ro(.01,.01,.36,10).applyQuaternion(Qe).translate(He,Ye+we+1.36+_e,Ne))}if(Tt(he-.32,it*(l0+Zt-.025),we+.86,.03),Ee)Rt(n.terra,he-.307,he+.307,-.82,-.203,we,we+.004);else{Rt(n.painted,he-.37,he+.37,-.82,-.14,we,we+.004);const _e=(Te,Ce)=>{const He=it*(l0+Ce);Wt.horizontal(T0(p,Te-.035,Te+.035,He-.035,He+.035),Ye+we+.006,!0,(Ne,Qe)=>{const[Pt,Jt]=ve(p,Ne,Qe);return[.5-it*(Pt-Te)/.07,.5+it*(Jt-He)/.07]})};for(let Te=0;Te<10;Te++)_e(he+(Te-4.5)*.073,.18);for(const Te of[-1,1])for(let Ce=1;Ce<=8;Ce++)_e(he+Te*.3285,.18+Ce*.073)}Rt(n.coir,he-.29,he+.29,-.81,-.22,we+.004,we+.019),Rt(n.painted,Re,Re+.022,-.46,-.38,1.16,1.25)}Rt(n.timberDark,Ft-.1,ne+.1,-.25,-.19,_n,Et+.08);for(const he of[Ft-.1,ne])Rt(n.timberDark,he,he+.1,-.19,-.135,_n,Et),Rt(n.timber,he+.016,he+.084,-.135,-.128,_n,Et);Rt(n.timberDark,Ft-.1,ne+.1,-.19,-.135,Et,Et+.08),Rt(n.timber,Ft-.084,ne+.084,-.135,-.128,Et,Et+.064);for(const he of[Ft,Mt]){const Re=he+wt/2;Rt(n.timberDark,he+.004,Re-.004,-.19,-.16,_n+.004,Et);for(const[We,Zt]of[[.12,.79],[.9,Et-.1]]){const we=(s0,m0)=>{const ae=he+.06+s0,fe=Re-.06-s0,Ee=We+s0,Pe=Zt-s0,Ge=(Te,Ce)=>{const[He,Ne]=pt(p,Te,it*(l0+m0));return[He,Ye+Ce,Ne]},_e=[Ge(ae,Ee),Ge(fe,Ee),Ge(fe,Pe),Ge(ae,Pe)];return it===1?_e.reverse():_e};let o0=we(0,.16);for(const[s0,m0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const ae=we(s0,m0);for(let fe=0;fe<4;++fe){const Ee=(fe+1)%4;(s0===.028||s0===.037?n.timber:n.timberDark).quad(o0[fe],o0[Ee],ae[Ee],ae[fe])}o0=ae}n.timber.quad(o0[0],o0[1],o0[2],o0[3],he,We)}}for(const he of[-.042,.042])for(const Re of[.24,.85,1.81]){const[We,Zt]=pt(p,Mt+he,it*(l0+.154));tt.push(Gn([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],We,Ye+Re-.03,Zt,10))}Tt(Mt+it*(wt/2-.042),it*(l0+.16),.85,.021),Rt(n.painted,te-.44,te+.44,-.3,0,0,.97),Rt(n.painted,te-.44,te+.44,-.3,0,2.08,2.65),n.painted.horizontal(T0(p,te-.44,te+.44,it*l0,it*(l0+.17)),Ye+2.08,!1),Rt(n.terra,te-.46,te+.46,-.25,.065,.96,1),n.terra.horizontal(T0(p,te-.46,te+.46,it*l0,it*(l0-.065)),Ye+.96,!1),Rt(n.timberDark,te-.44,te+.44,-.25,-.17,1,2.08),Ao(n,Rt,te-.44,te,1,2.08,-.16,n.timberDark),Ao(n,Rt,te,te+.44,1,2.08,-.16,n.timberDark),Rt(n.ironB,5.6,5.88,.001,.004,.196,.426);for(const he of[5.575,5.876])Rt(n.painted,he,he+.029,0,.019,.17,.45);for(const he of[.17,.422])Rt(n.painted,5.604,5.876,0,.019,he,he+.028);for(let he=0;he<10;he++){const Re=.198+.0224*he;Rt(n.painted,5.604,5.876,.004,.014,Re,Re+.019)}}const Ct=new h0(ts(ft),t.ironGreen);Ct.name="elena-door-grilles",Ct.castShadow=Ct.receiveShadow=!0,s.add(Ct);const jt=new h0(ts(tt),t.brass);jt.name="elena-brass-knobs",s.add(jt);const Ot=ro.signs[0],[pe,Gt]=pt(p,Math.min(Ot.along,S-Ot.width/2-.05),l0);v.push({x:pe,z:Gt,y:Ye+Ot.up,nx:-p.cx,nz:-p.cz,text:Ot.text.join(" "),w:Ot.width});const se=ro.hatch;r0(n.painted,p,se.along-se.width/2,se.along+se.width/2,l0-.025,l0,se.up-se.height/2,se.up+se.height/2);const xe=new Ue;Si(n,p,ro.lantern.along,xs,xe);const[ee,Ht]=pt(p,ro.lantern.along,0),Ae=new h0(Gn([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],ee,xs-.386,Ht,16),t.ceramicWhite);Ae.name="elena-unlit-globe",s.add(Ae);{const it=pt(p,-.3,l0+.3),Mt=pt(p,-.3,-l0-.3),wt=Mt[0]-it[0],Et=Mt[1]-it[1],Nt=Math.hypot(wt,Et),Rt=[wt/Nt,Et/Nt];x1(n,{p:it,d:Rt,n:[Rt[1],-Rt[0]],len:Nt,H:h})}{const it=ho.gateway,Mt=it.opening[1],wt=it.thickness/2,Et=new fs;Et.moveTo(-Mt-.16,0),Et.lineTo(-Mt,0);const Nt=it.archCrown+.033;Et.lineTo(-Mt,Nt),Et.lineTo(Mt,Nt),Et.lineTo(Mt,0),Et.lineTo(Mt+.16,0),Et.lineTo(Mt+.16,it.top-.13),Et.quadraticCurveTo(0,it.top+.13,-Mt-.16,it.top-.13);const Rt=new Ds(Et,{depth:it.thickness,bevelEnabled:!1,curveSegments:24});Rt.rotateY(Math.atan2(De.ax,De.az));const[Ft,ne]=pt(De,-wt,0);Rt.translate(Ft,0,ne),b.add(Rt),P.push(Rt);const te=(ae,fe,Ee,Pe)=>{const Ge=new fs,_e=.145*(ae/.98)**2,Te=it.top-.005-_e-Ee;Ge.moveTo(-ae,Te),Ge.quadraticCurveTo(0,Te+2*_e,ae,Te),Ge.lineTo(ae,Te+Pe),Ge.quadraticCurveTo(0,Te+Pe+2*_e,-ae,Te+Pe);const Ce=new Ds(Ge,{depth:2*fe,bevelEnabled:!1,curveSegments:24}),[He,Ne]=pt(De,-fe,0);return Ce.rotateY(Math.atan2(De.ax,De.az)).translate(He,0,Ne)},re=ts([te(.98,.21,0,.085),te(.94,.178,.059,.063)]);b.add(re),P.push(re),r0(n.ironB,De,-.141,.01,-Mt,Mt,it.archCrown,Nt+.002),n.ironB.horizontal(T0(De,-.141,.01,-Mt,Mt),it.archCrown,!1);const me=n.ironB.seed;for(const[ae,fe,Ee,Pe]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Ge=Pe/2,_e=Ge-Ee;r0(n.ironB,De,ae-Ge,ae+Ge,fe-Ge,fe+Ge,-.004,.002),n.ironB.seed=-3170,r0(n.ironB,De,ae-_e,ae+_e,fe-_e,fe+_e,.002,.004),n.ironB.seed=me;for(const Te of[-1,1]){const Ce=ae+Te*(_e-.045);r0(n.ironB,De,Ce-.018,Ce+.018,fe-.006,fe+.006,.004,.005)}}r0(n.ironB,De,-3.45,-3.19,-.39,-.15,-.004,.002),n.ironB.seed=-3171;for(const ae of[-.39,-.164])r0(n.ironB,De,-3.45,-3.19,ae,ae+.014,.002,.005);for(let ae=0;ae<9;ae++){const fe=-3.45+.03*ae;r0(n.ironB,De,fe,fe+.02,-.376,-.164,.002,.005)}n.ironB.seed=me;{const ae=Mt+.146,fe=wt+.005;r0(n.ceramic,De,wt-.001,fe,ae-.11,ae+.11,1.575,1.935);const Ee=(Pe,Ge,_e)=>{const[Te,Ce]=pt(De,fe+.002,ae+.081),[He,Ne]=pt(De,fe+.002,ae+.081-Ge);n.glass.quad([Te,Pe,Ce],[He,Pe,Ne],[He,Pe+_e,Ne],[Te,Pe+_e,Ce])};Ee(1.892,.157,.014);for(const[Pe,Ge]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])Ee(Pe,Ge,.009),Ee(Pe-.019,Ge*.81,.008);Ee(1.611,.169,.009)}for(const ae of it.points){const fe=ve(De,ae[0],ae[1])[1],Ee=Math.sign(fe),Pe=(ge,ke,Xe,g0,n0,b0,t0)=>r0(ge,De,ke,Xe,Math.min(g0*Ee,n0*Ee),Math.max(g0*Ee,n0*Ee),b0,t0);Pe(n.painted,-wt,wt,Mt+.16,Math.abs(fe),0,it.height),Pe(n.painted,-wt-.025,wt+.025,Mt+.14,Math.abs(fe),1.99,2.06);for(const ge of[-wt-.025,wt])n.painted.horizontal(T0(De,ge,ge+.025,Ee*(Mt+.14),fe),1.99,!1);const Ge=td(Ee),_e=pt(De,Ge.a,Ge.c),Te=c0(_e,[Ge.da*De.ax+Ge.dc*De.cx,Ge.da*De.az+Ge.dc*De.cz]),Ce=(ge,ke,Xe,g0,n0)=>{r0(n.ironB,Te,ge,ke,-Xe,Xe,g0,n0),n.ironB.horizontal(T0(Te,ge,ke,-Xe,Xe),g0,!1)},He=.72/6,Ne=1.085;Ce(0,.75,.014,.045,.076),Ce(0,.75,.014,2.094,2.125);for(const ge of[.015,.735])Ce(ge-.014,ge+.014,.015,.073,2.097);for(const ge of[Ne-.335,Ne+.335])Ce(.026,.724,.009,ge-.006,ge+.006);for(let ge=1;ge<=5;ge++){const ke=.015+He*ge;if(ge===1||ge===5){Ce(ke-.007,ke+.007,.0055,.074,Ne-.041),Ce(ke-.007,ke+.007,.0055,Ne+.041,2.096);const[Xe,g0]=pt(Te,ke,0);Q0.push(new gs(.041,.007,6,16).rotateY(-Math.atan2(Te.az,Te.ax)).translate(Xe,Ne,g0))}else Ce(ke-.006,ke+.006,.005,.074,2.096)}for(const ge of[-1,1])for(const ke of[-1,1]){const Xe=g0=>{const n0=g0.map(([b0,t0])=>{const[M0,z0]=pt(Te,.375+ge*b0,0);return new ct(M0,Ne+ke*t0,z0)});Q0.push(new zs(new Rn(n0),20,.0045,5,!1))};Xe([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),Xe([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const ge of[-1,1])Ce(.363,.387,.009,Ne+ge*.244-.017,Ne+ge*.244+.017);Pe(n.ironB,-.14,-.101,Mt-.026,Mt+.002,0,it.archCrown+.003);for(const ge of[.23,1.54])Pe(n.ironB,-.22,-.112,Mt-.037,Mt+.04,ge,ge+.07),n.ironB.horizontal(T0(De,-.22,-.112,Ee*(Mt-.037),Ee*(Mt+.04)),ge,!1);const[Qe,Pt]=pt(De,.16,Ee*1.01),[Jt,ye]=pt(De,.16,Ee*2.38);if(l.push({p:[Qe,Pt],q:[Jt,ye],n:[-De.ax,-De.az],top:2.42,base:1.65}),Ee<0){const ge=ho.walls.find(D0=>D0.id==="elena-north-patio-east"),ke=ge.doors[0],{from:Xe,to:g0}=ho.lane,n0=c0([De.ox,De.oz],[g0[0]-Xe[0],g0[1]-Xe[1]]),b0=ve(n0,ke.at[0],ke.at[1])[0],t0=.87,M0=t0+ge.thickness,z0=8.75,V0=ke.width+.18,E0=b0-V0/2,G0=(D0,k0,q0,Dn,Uo,Ps,f1)=>r0(D0,n0,k0,q0,-Uo,-Dn,Ps,f1);G0(n.stucco,.12,z0,t0,M0,-.012,ge.height),G0(n.painted,.12,z0,t0-.012,M0+.014,ge.height,ge.height+.045),n.painted.horizontal(T0(n0,.12,z0,-t0,.012-t0),ge.height,!1),G0(e,.14,z0,.748,t0+.01,-.005,.003);for(const D0 of[b0-V0,b0]){const k0=D0-ke.width/2,q0=D0+ke.width/2;G0(n.timberDark,k0,q0,t0-.014,t0+.012,0,ke.height);for(let Uo=0;Uo<9;Uo++){const Ps=k0+Uo*ke.width/9;G0(n.timberDark,Ps+.002,Ps+ke.width/9-.002,t0-.023,t0-.014,.018,ke.height)}for(const Uo of[k0,q0-.055])G0(n.timberDark,Uo,Uo+.055,t0-.036,t0-.023,.008,ke.height);for(const Uo of[.015,.74,ke.height-.065])G0(n.timberDark,k0+.055,q0-.055,t0-.036,t0-.023,Uo,Uo+.058);const Dn=D0<E0?k0+.08:q0-.08;G0(n.ironB,Dn-.015,Dn+.015,t0-.068,t0-.022,.916,.95),G0(n.ironB,Dn-.028,Dn+.028,t0-.095,t0-.066,.905,.961)}for(const D0 of[E0-V0,E0,E0+V0])G0(n.painted,D0-.09,D0+.09,t0-.082,t0+.02,0,ge.height+.065);G0(n.painted,E0-V0-.09,E0+V0+.09,t0-.079,t0+.03,ke.height,ge.height+.065),n.painted.horizontal(T0(n0,E0-V0-.09,E0+V0+.09,-t0,.079-t0),ke.height,!1);const $o=c0(pt(n0,E0,-.915),[n0.cx,n0.cz]);V(0,0,V0+.14,V0/2,ge.height+.045,.25,$o);const Io=E0+V0+.27;for(const[D0,k0,q0]of[[1.64,.105,.16],[1.38,.22,.113]])G0(n.ironB,Io-k0/2,Io+k0/2,t0-.014,t0+.003,D0-q0/2,D0+q0/2),G0(n.painted,Io-k0/2+.012,Io+k0/2-.012,t0-.018,t0-.014,D0-q0/2+.012,D0+q0/2-.012);G0(n.painted,Io-.034,Io+.034,t0-.025,t0+.002,1.035,1.145),G0(n.ironB,Io-.014,Io+.014,t0-.034,t0-.025,1.076,1.104);continue}const Ie=1.36;Pe(n.painted,.13,8.75,Ie,Ie+.18,0,2.78),Pe(n.painted,.13,8.75,Ie-.025,Ie+.205,1.87,1.94);for(const ge of[Ie-.025,Ie+.18])n.painted.horizontal(T0(De,.13,8.75,ge,ge+.025),1.87,!1);{const n0=(k0,q0,Dn,Uo,Ps,f1)=>k0.horizontal(T0(De,q0,Dn,Uo,Ps),f1,!1);Pe(n.timberDark,2.55,4.17,Ie-.03,Ie,.62,2.02);const b0=Math.round((2.02-.65)/.049),t0=(2.02-.65)/b0;for(let k0=0;k0<b0;k0++){const q0=.635+k0*t0;Pe(n.timber,2.55,4.17,Ie-.045,Ie-.03,q0,q0+t0-.009),n0(n.timber,2.55,4.17,Ie-.045,Ie-.03,q0)}const M0=2.55-.065,z0=4.17+.065;Pe(n.painted,M0,z0,Ie-.22,Ie,.51,.6),Pe(n.terra,2.55-.08,4.17+.08,Ie-.24,Ie,.6,.635),n0(n.painted,M0,z0,Ie-.22,Ie,.51),n0(n.terra,M0,z0,Ie-.24,Ie-.22,.6);for(const[k0,q0]of[[2.55-.08,M0],[z0,4.17+.08]])n0(n.terra,k0,q0,Ie-.24,Ie,.6);const V0=12,E0=.011,G0=n.ironG,$o=2.02+.05;for(let k0=0;k0<=V0;k0++){const q0=2.55+1.62*k0/V0;Pe(G0,q0-E0,q0+E0,Ie-.212,Ie-.19,.63,$o)}const Io=[.7,1.46,2.04],D0=.028;for(const k0 of Io){Pe(G0,2.55,4.17,Ie-.22,Ie-.185,k0,k0+D0),n0(G0,2.55,4.17,Ie-.22,Ie-.185,k0);for(const q0 of[2.55,4.17])Pe(G0,q0-.01,q0+.01,Ie-.185,Ie,k0,k0+D0),n0(G0,q0-.01,q0+.01,Ie-.185,Ie,k0)}}for(const ge of dc)Pe(n.painted,ge-.4,ge+.4,.79,Ie,0,.31),Pe(n.coir,ge-.36,ge+.36,.84,Ie-.05,.31,.32)}{const fe=(_e,Te,Ce,He,Ne,Qe,Pt)=>r0(_e,De,-Ne,-He,-3.182+Te,-3.182+Ce,Qe,Pt);fe(n.painted,-.503,.503,.146,.204,0,2.035),fe(n.ironB,-.405,.405,.201,.21,.025,1.967);const Ee=n.timberDark.seed;n.timberDark.seed=15,fe(n.timberDark,-.381,.381,.208,.231,.05,1.928);for(const _e of[-1,1]){const Te=_e*.346;fe(n.timberDark,Te-.034,Te+.034,.227,.249,.05,1.93);const Ce=_e*.447;fe(n.painted,Ce-.043,Ce+.043,.202,.276,0,2.012)}for(const[_e,Te]of[[.05,.149],[.699,.788],[1.826,1.93]])fe(n.timberDark,-.313,.313,.228,.249,_e,Te);n.timberDark.seed=Ee,fe(n.terra,-.429,.429,.188,.359,.004,.041),fe(n.ironB,-.344,-.309,.244,.257,.883,1.014);const[Pe,Ge]=pt(De,-.278,-3.182-.327);Q0.push(new pa(.031,10,8).translate(Pe,.969,Ge));for(const[_e,Te,Ce,He]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const Ne=new fs;Ne.moveTo(-_e,Ce),Ne.quadraticCurveTo(0,Ce+.154,_e,Ce),Ne.lineTo(_e,Ce+He),Ne.quadraticCurveTo(0,Ce+He+.154,-_e,Ce+He),Ne.closePath();const Qe=new Ds(Ne,{depth:Te+.164,bevelEnabled:!1,curveSegments:18}),[Pt,Jt]=pt(De,-Te,-3.182);Qe.rotateY(Math.atan2(De.ax,De.az)).translate(Pt,0,Jt),b.add(Qe),P.push(Qe)}fe(n.painted,-.452,.452,.152,.24,1.97,2.084)}const le=Or.walls.find(ae=>ae.id==="elena-north-corner-patio-wall");for(let ae=0;ae<2;ae++){const fe=le.points[ae],Ee=le.points[ae+1],Pe=Math.hypot(Ee[0]-fe[0],Ee[1]-fe[1]),Ge=[(Ee[0]-fe[0])/Pe,(Ee[1]-fe[1])/Pe],_e=[Ge[1],-Ge[0]],Te={p:fe,d:Ge,n:_e,H:le.height},Ce=qo(Te);Ce(n.stucco,ae===1?.012:-.12,Pe,-le.thickness,0,0,le.height),Ce(n.painted,-.14,Pe+.14,-le.thickness-.03,.04,le.height,le.height+.065);const He=(Ne,Qe=0)=>[fe[0]+Ne*Ge[0]+Qe*_e[0],fe[1]+Ne*Ge[1]+Qe*_e[1]];if(ae)t6(n,Te,s,t,d,Dr.lamp.out+le.thickness/2);else{const{centre:Ne,y:Qe,tileW:Pt,words:Jt,gap:ye}=Dr.sign,[Ie,ge]=He(Ne-.04);v.push({x:Ie,z:ge,y:Qe,nx:_e[0],nz:_e[1],text:Jt.join(" "),w:Jt.join("").length*Pt+2*ye});const ke=le.doors[0],Xe=Math.hypot(ke.at[0]-fe[0],ke.at[1]-fe[1]);for(let g0=0;g0<10;g0++){const n0=Xe+ke.width*(g0/10-.5);Ce(n.timberDark,n0,n0+ke.width/10-.003,0,.046,0,ke.height)}Ce(n.ironB,Xe-.07,Xe-.035,.04,.1,1.07,1.14)}for(const Ne of Dr.climbers.filter(Qe=>Qe.segment===ae))l.push({p:He(Ne.from),q:He(Ne.to),n:_e,top:Ne.base+Ne.height-.17,base:Ne.base,stemAt:ae===0?.36:void 0})}const he=U0.doorWidth/2;r0(n.painted,u,-2.5/2,U0.wallWidth/2,-.09,.09,0,U0.wallHeight+U0.rise);const Re=n.painted.seed,We=n.terra.seed;n.painted.seed=n.terra.seed=-1;for(const ae of U0.steps){r0(n.painted,u,-ae.width/2,ae.width/2,ae.front,ae.back,0,ae.top-.02),r0(n.painted,u,-ae.width/2+.001,ae.width/2-.001,ae.front+.002,ae.back-.001,ae.top-.02,ae.top-.003);for(let fe=0;fe<6;fe++){const Ee=ae.width*(fe/6-.5);r0(n.terra,u,Ee,Ee+ae.width/6-.004,ae.front,ae.back-.004,ae.top-.02,ae.top)}}n.painted.seed=Re,n.terra.seed=We;{const{height:ae,ring:fe}=U0.bed,[Ee,Pe]=U0.steps,[Ge,_e]=ve(u,fe[0][0],fe[0][1]),[Te,Ce]=ve(u,...pt(v0,0,.92)),He=Pe.width/2,Ne=Ee.width/2+.14,Qe=-.18/2,Pt=(ke,Xe)=>pt(u,ke,Xe),Jt=[Pt(He,Qe),Pt(He,Pe.back),Pt(He,Ee.back),Pt(Ne-.003,Ee.back),Pt(Ne-.003,Ce-.003),Pt(Te,Ce-.003),Pt(Te,Qe)],ye=(ke,Xe,g0)=>n.painted.quad([Xe[0],g0,Xe[1]],[ke[0],g0,ke[1]],[ke[0],ae,ke[1]],[Xe[0],ae,Xe[1]]);ye(Jt[1],Jt[2],Pe.top-.02);for(let ke=2;ke<Jt.length-1;ke++)ye(Jt[ke],Jt[ke+1],ke===2?Ee.top-.02:-.012);const Ie=ae-.06,ge=[Pt(Ne+.035,_e+.105),Pt(Ne+.035,Ee.back+.035),Pt(Ge+.014,Ee.back+.035),Pt(Ge+.014,Qe-.11),Pt(Te-.06,Qe-.11),Pt(Te-.06,_e+.105)];n.painted.horizontal(Jt,ae,!0,void 0,[ge]);for(let ke=0;ke<ge.length;ke++)ye(ge[ke],ge[(ke+1)%ge.length],Ie);n.coir.horizontal(ge,Ie)}{const{ring:ae,height:fe}=U0.eastPlanter,[,,[Ee],[,Pe],[Ge]]=ae.map(([ke,Xe])=>ve(u,ke,Xe)),[_e,Te,Ce]=U0.steps,He=-Te.width/2,Ne=-.18/2,Qe=(ke,Xe)=>pt(u,ke,Xe),Pt=Ge+.12,Jt=[Qe(He,Ne),Qe(He,Ce.front),Qe(He,Te.back-.004),Qe(He,_e.back),Qe(-_e.width/2,_e.back),Qe(Ee,_e.back),Qe(Ee,Pe+.03),Qe(Ee-.009,Pe+.009),Qe(Ee-.03,Pe),Qe(Pt,Pe),Qe(Pt,-1.119),Qe(Ge-.018,-1.119),Qe(Ge-.018,Ne),Qe(-2.5/2,Ne)],ye=(ke,Xe,g0)=>{for(let n0=0;n0<g0;n0++){const[b0,t0]=ke[n0],[M0,z0]=ke[(n0+1)%ke.length],V0=Xe[n0]??-.012;V0>=fe||n.painted.quad([b0,V0,t0],[M0,V0,z0],[M0,fe,z0],[b0,fe,t0])}};ye(Jt,[Ce.top,Te.top-.02,Te.top,_e.top-.02],Jt.length-1);const Ie=[Qe(Ge+.1,Pe+.12),Qe(Ee,Pe+.12),Qe(Ee,Ne-.09),Qe(Ge+.1,Ne-.09)];n.painted.horizontal(Jt,fe,!0,void 0,[Ie]);const ge=fe-.065;ye(Ie,Ie.map(()=>ge),Ie.length),n.coir.horizontal(Ie,ge)}{const ae=U0.rise,fe=ae+U0.doorHeight,Ee=he-.054,Pe=Ee-.077,Ge=n.timberDark,_e=Ge.seed,Te=(ke,Xe,g0)=>{const[n0,b0]=pt(u,ke,Xe);return[n0,g0,b0]},Ce=[[ae+.009,ae+.124],[ae+.67,ae+.819],[fe-.168,fe-.079]];r0(Ge,u,-he,he,-.098,-.086,ae,fe);for(const[ke,Xe]of[[Ce[0][1],Ce[1][0]],[Ce[1][1],Ce[2][0]]]){const g0=Xe-ke,n0=Ye+_n+.1;Ge.seed=-g0;for(let b0=0;b0<4;b0++){const t0=Pe*(b0*.5-1),M0=t0+Pe*.5,z0=(E0,G0)=>[b0%2?.106-E0:E0,n0+(b0<2?G0:g0-G0)],V0=(E0,G0,$o,Io,D0,k0)=>Ge.quadUV(Te(E0,G0,ke),Te(E0,G0,Xe),Te(Io,D0,Xe),Te(Io,D0,ke),z0($o,0),z0($o,g0),z0(k0,g0),z0(k0,0));V0(t0,-.098,0,t0+.005,-.108,.003),V0(t0+.005,-.108,.003,M0-.005,-.108,.103),V0(M0-.005,-.108,.103,M0,-.098,.106)}}Ge.seed=_e;for(const ke of[-1,1]){const Xe=(g0,n0,b0,t0)=>r0(Ge,u,ke>0?g0:-n0,ke>0?n0:-g0,b0,-.097,ae,t0);Xe(Pe,Ee,-.13,fe-.079),Xe(Ee+.009,he,-.125,fe-.046),Xe(Ee+.017,Ee+.032,-.142,fe-.061)}r0(Ge,u,-he,he,-.125,-.097,fe-.046,fe),r0(Ge,u,-Ee-.032,Ee+.032,-.142,-.097,fe-.061,fe-.046),Ge.horizontal(T0(u,-Ee-.032,Ee+.032,-.142,-.098),fe-.061,!1);for(const[ke,Xe]of Ce){const g0=(n0,b0,t0,M0)=>Ge.quadUV(Te(-Pe,b0,n0),Te(-Pe,M0,t0),Te(Pe,M0,t0),Te(Pe,b0,n0),[n0,0],[t0,0],[t0,2*Pe],[n0,2*Pe]);g0(ke,-.098,ke,-.124),g0(ke,-.124,ke+.007,-.13),g0(ke+.007,-.13,Xe-.007,-.13),g0(Xe-.007,-.13,Xe,-.124),g0(Xe,-.124,Xe,-.098)}const He=-Ee+.041,Ne=ae+.81;r0(n.ironB,u,He-.017,He+.017,-.141,-.128,Ne-.126,Ne+.058),r0(n.ironB,u,He-.009,He+.009,-.18,-.139,Ne-.009,Ne+.009),r0(n.ironB,u,He-.012,He+.079,-.184,-.17,Ne-.009,Ne+.009);const[Qe,Pt]=pt(u,He+.049,-.129),Jt=new ct(-u.cx,0,-u.cz),ye=new Tn().setFromUnitVectors(new ct(0,1,0),Jt),Ie=Gn([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Q0.push(Ie.applyQuaternion(ye).translate(Qe,Ne-.091,Pt));for(const ke of[-he-U0.frame.width,he])r0(n.painted,u,ke,ke+U0.frame.width,-.15,.1,0,2.36);r0(n.painted,u,-he,he,-.15,.1,fe,2.36),n.painted.horizontal(T0(u,-he,he,-.15,-.125),fe,!1);const ge=(ke,Xe,g0,n0,b0)=>{const t0=z0=>{const V0=ke*(z0/8-1),E0=.0275*(1+Math.cos(Math.PI*V0/ke)),G0=($o,Io)=>{const[D0,k0]=pt(u,V0,$o);return[D0,Io+E0,k0]};return[G0(Xe-.06,n0),G0(-Xe,n0),G0(-Xe,g0),G0(Xe-.06,g0)]};let M0=t0(0);n.painted.quad(M0[0],M0[1],M0[2],M0[3]);for(let z0=1;z0<=16;z0++){const V0=t0(z0);for(let E0=b0?0:1;E0<4;E0++){const G0=(E0+1)%4;n.painted.quad(M0[E0],V0[E0],V0[G0],M0[G0])}M0=V0}n.painted.quad(M0[3],M0[2],M0[1],M0[0])};ge(U0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),ge(U0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Zt=Or.walls.find(ae=>ae.id==="cervantes-north-garden-wall-west"),[we,o0]=Zt.points,s0=c0(o0,[we[0]-o0[0],we[1]-o0[1]]),m0=Math.hypot(we[0]-o0[0],we[1]-o0[1]);r0(n.painted,s0,0,m0,-.11,.11,0,Zt.height+y0),r0(n.painted,s0,0,m0,-.14,.14,Zt.height+y0,Zt.height+y0+.065);for(const ae of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:pt(s0,ae,-.13),q:pt(s0,ae+2.12,-.13),n:[-s0.cx,-s0.cz],top:2.75,base:1.25,copingTop:Zt.height+y0+.065});for(const ae of[-.535,-.175])r0(n.ironB,v0,-1.015,-.665,ae-.175,ae+.175,0,.004),r0(e,v0,-1.004,-.676,ae-.164,ae+.164,.004,.006);Zo.forEach((ae,fe)=>{const Ee=y0*(fe+1)/Zo.length,[Pe,Ge,_e,Te]=T0(v0,ae,Zo[fe+1]??Fo,.02,.78),Ce=(He,Ne,Qe=0)=>n.painted.quad([He[0],Qe,He[1]],[Ne[0],Qe,Ne[1]],[Ne[0],Ee,Ne[1]],[He[0],Ee,He[1]],0,Qe);Ce(Ge,Pe),Ce(Te,_e),Ce(Pe,Te,y0*fe/Zo.length),fe===Zo.length-1&&Ce(_e,Ge),r0(e,v0,ae-.016,ae+.095,.01,.78,Ee-.043,Ee+.004)})}v4(n,t,s,v,l);const $t=uo,oe=6.05;r0(n.stucco,$t,In,ln,-F0-.3,-F0,0,oe),r0(n.stucco,$t,In,ln,F0,F0+.3,0,oe),r0(n.painted,$t,In,ln,-F0,F0,Wn,Wn+.25),r0(n.stucco,$t,In,ln,-F0-.3,F0+.3,oe-.2,oe),n.soffit.horizontal(T0($t,In,ln,-F0,F0),Wn,!1),P.push(ca($t,In-.3,F0+.3,0,oe,F0-.1,y0+1.48,.3)),P.push(ca($t,ln-.3,F0+.3,0,oe,1.1,y0+1.73,.3));{const[it,Mt]=pt($t,3.4,0);Si(n,$t,3.4,Wn),a.push({x:it,y:Wn-.39,z:Mt}),d.push({x:it,y:Wn-.39,z:Mt,hanging:!0});const wt=pt($t,In-.3,-F0-.3),Et=pt($t,In-.3,F0+.3),Nt=Et[0]-wt[0],Rt=Et[1]-wt[1],Ft=Math.hypot(Nt,Rt),ne=[Nt/Ft,Rt/Ft];x1(n,{p:wt,d:ne,n:[-$t.ax,-$t.az],len:Ft,H:oe});const te=pt($t,1.68,F0-.01);v.push({x:te[0],y:y0+1.74,z:te[1],nx:-$t.cx,nz:-$t.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const re of[-1,1]){const me=(le,he,Re,We,Zt,we,o0)=>r0(le,$t,he,Re,re*F0-Math.max(re*We,re*Zt),re*F0-Math.min(re*We,re*Zt),y0+we,y0+o0);me(n.painted,In,7.1,0,.045,0,.14),me(n.timberDark,2.24,3.96,0,.084,0,2.3),me(n.painted,2.18,4.02,0,.26,0,.095),me(n.terra,2.23,3.97,.08,.24,.095,.11);for(const le of[2.33,3.11]){me(n.timber,le,le+.76,.084,.11,.11,2.22);for(const[he,Re]of[[.2,.86],[.97,2.13]])me(n.timberDark,le+.08,le+.68,.11,.132,he,Re),me(n.timber,le+.11,le+.65,.132,.145,he+.035,Re-.035)}for(const le of[3.02,3.16])me(n.ironB,le,le+.034,.11,.19,.92,.98);me(n.timberDark,5.13,5.91,0,.035,1,2.08);for(let le=0;le<18;le++)me(n.timber,5.16,5.88,.035,.056,1.04+.055*le,1.08+.055*le);me(n.terra,5.08,5.96,0,.13,.96,1)}}{const it=hn.find(le=>le.id==="miguel-inner"),Mt=it.pts[it.pts.length-2],wt=it.pts[it.pts.length-1],Et=c0(Mt,[wt[0]-Mt[0],wt[1]-Mt[1]]),Nt=Math.hypot(wt[0]-Mt[0],wt[1]-Mt[1]);P.push(ca(Et,Nt-.6,2.6,0,3.6,.85,y0+2,.35));for(const le of[-1,1]){const he=(Zt,we,o0,s0,m0,ae,fe)=>r0(Zt,to,we,o0,le>0?s0:-m0,le>0?m0:-s0,y0+ae,y0+fe);he(n.painted,-.36,cn-.94,1.27,1.55,0,3.4),he(n.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Zt of[1.14,1.85]){for(const[we,o0]of[[.12,.84],[.95,2.15]])he(n.timber,Zt,Zt+.65,1.18,1.2,we,o0);he(n.ironB,Zt+.53,Zt+.58,1.13,1.19,.89,.95)}he(n.painted,1.03,2.63,1.03,1.265,0,.08);const Re=pt(to,cn-1,le*.54),We=pt(to,cn-1,le*1.7);l.push({p:Re,q:We,n:[-to.ax,-to.az],top:3.28,base:2.48})}n.soffit.horizontal(T0(to,-.35,cn,-1.27,1.27),Wn,!1),r0(n.painted,to,-.35,cn,-1.4,1.4,Wn,Wn+.24);for(const le of[2.55,7.35])Si(n,to,le,Wn);for(const le of[-1,1]){const he=1.27*le,Re=Math.min(he,he-le*.05),We=Math.max(he,he-le*.05);r0(n.timberDark,to,6.35,7.26,Re,We,y0,y0+2.14);for(let Zt=0;Zt<3;Zt++)r0(n.timber,to,6.43,7.18,Re-.02,We+.02,y0+.16+Zt*.63,y0+.71+Zt*.63)}P.push(ca(to,cn-1.18,1.55,0,4,1.05,y0+1.68,.24));const Rt=pt(Et,Nt-.6,2.6),Ft=pt(Et,Nt-.6,-2.6),ne=Ft[0]-Rt[0],te=Ft[1]-Rt[1],re=Math.hypot(ne,te),me=[ne/re,te/re];x1(n,{p:Rt,d:me,n:[me[1],-me[0]],len:re,H:3.6})}const qe=(it,Mt)=>{const[wt,Et]=ve(v0,it,Mt);return wt>-.95&&wt<4.3&&Et<0},Fe=(it,Mt)=>C2(f,it,Mt),Le=(it,Mt)=>nn(Xo[1],it,Mt,.35)||nn(Xo[2],it,Mt,.35)||nn(Xo[3],it,Mt,.35)||nn(Xo[0],it,Mt,.1);for(const it of hn){let Mt=0;for(let wt=0;wt+1<it.pts.length;wt++){const Et=it.pts[wt],Nt=it.pts[wt+1],Rt=Math.hypot(Nt[0]-Et[0],Nt[1]-Et[1]),Ft=[(Nt[0]-Et[0])/Rt,(Nt[1]-Et[1])/Rt];for(const ne of[-1,1]){const te=[-Ft[1]*ne,Ft[0]*ne],re=.3;let me=null,le=null;const he=We=>{if(me===null)return;const Zt=me,we=We,o0=Et[0]+Ft[0]*((Zt+we)/2)+te[0]*(it.hw+.06),s0=Et[1]+Ft[1]*((Zt+we)/2)+te[1]*(it.hw+.06),m0=bl(o0,s0);if(it.id==="cervantes"&&ne>0&&(wt===2||wt===1&&Zt>Rt-1.3)){me=null;return}if(it.id==="cervantes"&&wt===1&&ne<0&&Math.abs(we-12.6)<.01&&Zt<11.28){const ae=(Qe,Pt,Jt)=>[Et[0]+Ft[0]*Qe+te[0]*Pt,Jt,Et[1]+Ft[1]*Qe+te[1]*Pt],fe=[[Zt,.75,.87,m0+.2],[11.28,.75,.87,m0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Qe,Pt,Jt,ye])=>[ae(Qe,Pt,0),ae(Qe,Jt,0),ae(Qe,Pt,ye),ae(Qe,Jt,ye)]),[Ee,Pe,Ge,_e]=fe[0];n.painted.quad(Pe,Ee,Ge,_e);for(let Qe=1;Qe<fe.length;Qe++){const[Pt,Jt,ye,Ie]=fe[Qe-1],[ge,ke,Xe,g0]=fe[Qe];n.painted.quad(Pt,ge,Xe,ye),n.painted.quad(ke,Jt,Ie,g0),n.painted.quad(Ie,ye,Xe,g0)}const[Te,Ce,He,Ne]=fe[fe.length-1];n.painted.quad(Te,Ce,Ne,He),me=null;return}if(it.id==="cervantes"&&wt===2){const ae=(Ee,Pe,Ge)=>[Et[0]+Ft[0]*Ee+te[0]*Pe,Ge,Et[1]+Ft[1]*Ee+te[1]*Pe],fe=[Zt,...Zt<Fo&&we>Fo?[Fo]:[],we];for(let Ee=1;Ee<fe.length;Ee++){const Pe=fe[Ee-1],Ge=fe[Ee],_e=.18+y0*Math.min(1,Pe/Fo),Te=.18+y0*Math.min(1,Ge/Fo),Ce=ne>0?.75:.87,He=1.62-Ce;n.painted.quad(ae(Pe,Ce,_e),ae(Pe,He,_e),ae(Ge,He,Te),ae(Ge,Ce,Te)),n.painted.quad(ae(Pe,Ce,0),ae(Pe,Ce,_e),ae(Ge,Ce,Te),ae(Ge,Ce,0)),n.painted.quad(ae(Ge,He,0),ae(Ge,He,Te),ae(Pe,He,_e),ae(Pe,He,0))}me=null;return}n.painted.obox(o0,s0,Ft[0],Ft[1],we-Zt,.12,0,m0+.2),me=null},Re=We=>{if(le===null)return;const Zt=le,we=We;if(we-Zt>.5){const o0=it.front+.13,s0=Et[0]+Ft[0]*((Zt+we)/2)+te[0]*o0,m0=Et[1]+Ft[1]*((Zt+we)/2)+te[1]*o0,ae=wt===2&&ne<0&&Math.abs(Zt-4.2)<.01&&we===Rt,fe=it.id==="cervantes"&&(ae||Ti(s0,m0))?en([n.stucco.idx,n.painted.idx]):void 0,Ee=1.85;n.stucco.obox(s0,m0,Ft[0],Ft[1],we-Zt,.26,-.02,Ee),n.painted.obox(s0,m0,Ft[0],Ft[1],we-Zt+.02,.32,Ee,Ee+.06),n.painted.obox(s0,m0,Ft[0],Ft[1],we-Zt,.2,Ee+.06,Ee+.12),fe==null||fe();const Pe=[Et[0]+Ft[0]*Zt+te[0]*it.front,Et[1]+Ft[1]*Zt+te[1]*it.front],Ge=[Et[0]+Ft[0]*we+te[0]*it.front,Et[1]+Ft[1]*we+te[1]*it.front];l.push({p:Pe,q:Ge,n:[-te[0],-te[1]],top:Ee+.1})}le=null};for(let We=0;We<Rt;We+=re){const Zt=We+re/2,we=Et[0]+Ft[0]*Zt+te[0]*(it.hw+.06),o0=Et[1]+Ft[1]*Zt+te[1]*(it.hw+.06);let s0=!Fe(we,o0)&&!Le(we,o0);for(const ye of hn)ye!==it&&ks(ye,we,o0).d<ye.hw+.1&&(s0=!1);for(const ye of Xo)nn(ye,we,o0,.05)&&(s0=!1);we>x0.x0&&we<x0.x1&&o0>x0.z0&&o0<x0.z1&&(s0=!1);const m0=it.id==="pool-link"||it.id==="elena-north"&&Zt<_h+8.8,ae=it.id==="cervantes"&&ne>0&&Math.abs(ve(u,we,o0)[0])<.72,fe=it===Gh||it===xa&&(Mt+Zt>27.4||Mt+Zt<(ne>0?18.6:10)),Ee=it.id==="cervantes"&&ne<0&&qe(we,o0);(ae||m0||fe||Ee)&&(s0=!1);const Pe=it.id==="cervantes"&&Ti(we,o0);s0&&!Pe&&me===null&&(me=We),(!s0||Pe)&&he(We);const Ge=Et[0]+Ft[0]*Zt+te[0]*(it.front+.15),_e=Et[1]+Ft[1]*Zt+te[1]*(it.front+.15);let Te=!Fe(Ge,_e)&&!Le(Ge,_e)&&!Zi(Ge,_e,.3);for(const ye of hn)ye!==it&&ks(ye,Ge,_e).d<ye.front+.05&&(Te=!1);Math.hypot(Ge+145.08,_e-52.69)<3.3&&(Te=!1),(fe||Ee||m0||it.id==="elena-north"&&ne>0&&Zt>33||it.id==="cervantes"&&ne>0&&Mt+Zt>12.5)&&(Te=!1),Te&&le===null&&(le=We),Te||Re(We);const Ce=(it.hw+.15+it.front)/2,He=Et[0]+Ft[0]*Zt+te[0]*Ce,Ne=Et[1]+Ft[1]*Zt+te[1]*Ce,[Qe,Pt]=ve(v0,He,Ne);!(Qe>-.8&&Qe<4.2&&Pt<-.7&&Pt>-3)&&s0&&!Fe(He,Ne)&&!Zi(He,Ne,.1)&&Math.round(Zt/re)%2===0&&m.push({x:He,z:Ne,nx:te[0],nz:te[1],width:it.front-it.hw-.2,lane:it.id,s:Mt+Zt})}he(Rt),Re(Rt)}Mt+=Rt}}{const[it,Mt]=Us.outline,wt=Ft=>it[0]+(Ft-it[1])*(Mt[0]-it[0])/(Mt[1]-it[1]),Et=x0.z1,Nt=Et+.2,Rt=[[x0.x0,Et],[x0.x0,Nt],[wt(Nt),Nt],[wt(Et),Et]];n.painted.horizontal(Rt,.5),Rt.forEach(([Ft,ne],te)=>{const[re,me]=Rt[(te+1)%Rt.length];n.painted.quad([Ft,0,ne],[re,0,me],[re,.5,me],[Ft,.5,ne])})}w4(n),Tp(n),qp(s,t);const Qt=(it,Mt,wt=!0,Et="")=>{if(!it.vertexCount)return;const Nt=new h0(it.build(),Mt);Nt.castShadow=wt,Nt.receiveShadow=!0,Nt.name=Et,s.add(Nt)};Qt(bt,Oe({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Qt(xe,Oe({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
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
}`}),!1,"elena-pendant-glass"),Qt(r,Vh(),!0,"eva-whitewash"),B4(n),d6(n);const Ut=Mp(n);Ut.seed=3170;for(const[it,Mt,wt]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const Et=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];Ut.horizontal(Et.map(([Nt,Rt])=>pt(De,-it-Rt*wt,-3.182+Nt*Mt)),.005)}Qt(Ut,kp(),!0,"north-pool-north-patios"),Qt(Ai(n,!0),Oe({key:"np-awning-blue-stripes",params:{side:jo},surface:`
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
}`}),!0,"np-awning-blue-stripes"),Qt(Ai(n),Oe({key:"np-awning-grey",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Qt(Ai(n,!1,!0),Oe({key:"np-awning-white",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),Qt(n.stucco,t.stucco,!0,"stucco"),Qt(n.painted,t.painted,!0,"painted"),Qt(n.glass,t.glass,!1,"glass"),Qt(n.timber,t.timber,!0,"timber"),Qt(n.timberDark,t.timberDark,!0,"timberDark"),Qt(n.ironG,t.ironGreen,!0,"ironG"),Qt(n.ironB,t.ironBlack,!0,"ironB"),Qt(n.terra,t.terracotta,!0,"terra"),Qt(n.eaveClay,t.pot,!0,"eave-course"),Qt(n.roof,t.roof,!0,"roof"),Qt(n.soffit,t.painted,!1,"soffit"),Qt(n.lantern,t.lanternPane,!1,"lantern"),Qt(n.pane,t.lanternPane,!1,"lantern-panes");{const it=new pa(.032,12,8);for(const Mt of a){const wt=new h0(it,t.bulb);wt.position.set(Mt.x,Mt.y,Mt.z),wt.scale.set(1,1.35,1),s.add(wt)}}if(Q0.length){const it=new h0(ts(Q0),t.ironBlack);it.castShadow=!0,it.receiveShadow=!0,it.name="lantern-iron",s.add(it)}if(Va.length){const it=new h0(ts(Va),t.terracotta);it.castShadow=!0,it.receiveShadow=!0,it.name="tile-mouths",s.add(it)}Qt(e,t.junctionStone,!0,"elena-inserts"),Qt(Wt,O4(),!1,"elena-lion-border"),Qt(n.ceramic,t.ceramicBlue,!1,"ceramic"),Qt(n.awning,t.awning,!0,"awnings"),Qt(n.shutterG,t.timberGreen,!0,"shutters-green"),Qt(n.coir,t.coir,!1,"doormats"),Qt(n.hose,t.hose,!0,"hose"),Qt(n.rubber,t.rubber,!1,"rubber");for(const[it,Mt]of P.entries()){const wt=new h0(Mt,it<2||b.has(Mt)?t.painted:t.stucco);wt.castShadow=!0,wt.receiveShadow=!0,s.add(wt)}return{group:s,masses:f,lanterns:d,climbers:l,beds:m,signs:v,bulbs:a}}function g6(){return{stucco:g2(),stuccoWarm:g2(new ue(1,.97,.92),"stuccoWarm"),painted:Hf(),glass:Jf(),timber:Mr(new ue(.3,.15,.07),"timber"),timberDark:Mr(new ue(.16,.085,.045),"timberDark"),timberBench:Mr(new ue(.11,.07,.045),"timberBench"),ironGreen:$i(new ue(.035,.085,.055),"ironGreen"),ironBlack:$i(new ue(.018,.018,.02),"ironBlack"),terracotta:Xf(),rubber:Zf(),roof:Kf(),leaves:li("leaves",.72),bracts:li("bracts",.6),fronds:li("fronds",.5),bark:lc(),palmBark:lc(new ue(.24,.19,.13),"palmbark"),pot:tp(),ceramicBlue:hc(null,new ue(.55,.62,.78),"ceramicBlue"),ceramicWhite:hc(null,new ue(.8,.8,.76),"ceramicWhite"),coping:ep(),steel:sp(),poolTile:rp(),awning:Qf(),lantern:v2(7),lanternPane:cp(),bulb:v2(55),foliageCore:np(),brass:op(),lawnLime:Oe({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:Oe({key:"elena-aggregate",surface:Ch+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${v0.ox},${v0.oz});
  vec2 axis = vec2(${v0.ax},${v0.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${Zo[0]} : (course < 2.5 ? ${Zo[1]} : ${Zo[2]});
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
}`}),lawn:Oe({key:"elena-turf",uniforms:{uPoolPlan:{value:Ih()}},surface:`
${Ah}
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
}`}),cushion:Ta(new ue(.72,.68,.6),"cushion"),lounger:Ta(new ue(.75,.74,.72),"loungerframe"),lifeRing:Ta(new ue(.75,.12,.06),"lifering"),lifeRingWhite:Ta(new ue(.8,.8,.78),"liferingw"),soil:Ta(new ue(.12,.08,.05),"soil"),timberGreen:Mr(new ue(.035,.11,.06),"timberGreen"),coir:ip(),hose:Ta(new ue(.03,.22,.06),"hose"),soilMound:lp()}}const tl=.104,$1=.287,vd=.066;function v6(){return Oe({key:"north-pool-coping",surface:`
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
}`})}function w6(t,o,e){const{water:s,id:r}=o,n=new Ue,a=new Ue,d=new Ue;d.horizontal(s,xf);const l=s.map(([u,v],i)=>{const[c,f]=s[(i+s.length-1)%s.length],[g,p]=s[(i+1)%s.length],h=Math.hypot(p-f,g-c);return(M,w)=>[u+(p-f)*M/h,w,v-(g-c)*M/h]});let m=0;for(let u=0;u<s.length;u++){const v=(u+1)%s.length,i=l[u],c=l[v],f=m+Math.hypot(s[u][0]-s[v][0],s[u][1]-s[v][1]);a.quadUV(i(0,-.4),c(0,-.4),c(0,0),i(0,0),[m,-.4],[f,-.4],[f,0],[m,0]);const g=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let p=1;p<g.length;p++){const h=g[p-1],M=g[p];n.quadUV(i(...h),c(...h),c(...M),i(...M),[m,0],[f,0],[f,.03],[m,.03])}m=f}for(const[u,v,i]of[[a,e.poolTile,"mosaic"],[n,r==="north"?v6():e.coping,"coping"],[d,ap(o),"water"]]){const c=new h0(u.build(),v);c.name=r+"-"+i,c.receiveShadow=!0,c.castShadow=i==="coping",t.add(c)}}function x6(){const t=Oe({key:"north-pool-steel",uniforms:{uCourtSkyGain:u0.uSkyGain,uCourtSun:u0.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}const V2=[0,1,3.79,4.77,5.46,5.91,6.37,6.87,7.66,8.64,9.78,10.95,12,13,14.08,15.14,16.11,17,17.83,18.56,19.29,19.94,20.75,21.79,23.15,25];class b6 extends Rn{getUtoTmapping(o,e){const s=o*35,r=Math.floor(s);return s>1&&s<25&&(o=Ve.lerp(V2[r],V2[r+1],s-r)/35),super.getUtoTmapping(o,e)}}function y6(t,o,e=t.steel){const s=new So;s.name="pool-gardens";const r=[];for(const g of o)w6(s,g,t);const n=[],a=[],d=g=>g.id==="north"?a:n,l=(g,p,h=.022,M=Rn)=>{const w=new M(p.map(k=>new ct(...k))),S=new zs(w,p.length*7,h,10,!1);return g.push(S),S},m=(g,p,h)=>{if(g===a){const M=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];g.push(new Mc(M.map(([w,S])=>new R0(w,S)),24).translate(p,0,h));return}g.push(new Ro(.055,.07,.028,16).translate(p,.014,h))};function u(g,p,h,M){const[w,S]=M,k=h[0]-p[0],z=h[1]-p[1],x=Math.hypot(k,z);let b=[];for(const A of[-1,1]){const[E,j]=A<0?p:h,I=w+k*A/2,_=S+z*A/2;m(g,E,j);const G=g===a?b6:Rn,T=l(g,[[E,0,j],[E,.59,j],[(E+I)/2,.79,(j+_)/2],[I,.56,_],[I,-.96,_]],.022,G);g===a&&A<0&&(b=T.parameters.path.getSpacedPoints(T.parameters.tubularSegments)),r.push({x:E,z:j,r:.09})}const P=g===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const A of P){let E=w,j=S;if(g===a){const I=b.findIndex(R=>R.y<=A),_=b[I-1],G=b[I],T=_.clone().lerp(G,(A-_.y)/(G.y-_.y));E=T.x+k/2,j=T.z+z/2}g.push(new Ho(x,.028,.1).rotateY(-Math.atan2(z,k)).translate(E,A,j))}}for(const g of o)for(const p of g.ladders??[])u(d(g),...p);for(const g of o){const{steps:p}=g;if(!p)continue;const{start:[h,M],forward:[w,S]}=p;for(const k of[-.35,.35]){const z=(b,P)=>[h+b*w-k*S,P,M+b*S+k*w],x=z(-.35,0);m(d(g),x[0],x[2]),l(d(g),[x,z(-.35,.68),z(-.21,.86),z(.12,.8),z(.95,.39),z(1.11,.21),z(1.11,-.74)]),r.push({x:x[0],z:x[2],r:.08})}}for(const[g,p]of o.flatMap(h=>h.showers??[]))m(n,g,p),l(n,[[g,0,p],[g,1.8,p],[g-.03,1.99,p],[g-.19,2.13,p],[g-.33,2.13,p],[g-.36,2.09,p]],.024),n.push(new Ro(.031,.068,.046,20).translate(g-.36,2.07,p)),n.push(new Ro(.027,.03,.07,16).rotateZ(Math.PI/2).translate(g-.041,1.04,p)),r.push({x:g,z:p,r:.07});const v=[],i=[];for(const[g,p]of o.flatMap(h=>h.covers??[]))v.push(new Ro(.14,.14,.008,48).translate(g,.004,p)),i.push(new Ro(.012,.012,.003,12).translate(g+.08,.009,p));for(const[g,p]of o.flatMap(h=>h.drains??[])){const h=new Ue;h.box(g-.19,0,p-.19,g+.19,.006,p+.19),v.push(h.build()),i.push(new Ro(.15,.15,.006,48).translate(g,.009,p));for(const M of[.054,.079,.104,.129])n.push(new gs(M,.004,6,48).rotateX(Math.PI/2).translate(g,.013,p));for(let M=0;M<4;M++)n.push(new Ho(.27,.005,.008).rotateY(M*Math.PI/4).translate(g,.014,p));n.push(new Ro(.042,.042,.01,24).translate(g,.015,p))}for(const[g,p]of[[v,t.coping],[i,t.ironBlack]]){if(!g.length)continue;const h=new h0(ts(g),p);h.receiveShadow=!0,s.add(h)}const c=[],f=[];for(const g of o)for(const[p,h]of g.rings??[]){const{centre:M}=g,w=d(g),S=Math.atan2(M[0]-p,M[1]-h);m(w,p,h),w.push(new Ro(.025,.031,1.23,12).translate(p,.615,h));const k=z=>z.translate(0,0,tl).rotateY(S).translate(p,.92,h);w.push(new Ho(.042,.04,.21).rotateY(S).translate(p+.08*Math.sin(S),1.135,h+.08*Math.cos(S))),c.push(k(new gs($1,.064,14,56)));for(let z=0;z<4;z++)f.push(k(new gs($1,vd,14,6,.32).rotateZ(z*Math.PI/2-.16))),f.push(k(new gs(.351,.006,6,16,Math.PI/2).rotateZ(z*Math.PI/2)));r.push({x:p,z:h,r:.13})}for(const[g,p]of[[n,t.steel],[a,e],[c,t.lifeRing],[f,t.lifeRingWhite]]){if(!g.length)continue;const h=new h0(ts(g),p);h.castShadow=h.receiveShadow=!0,s.add(h)}return{group:s,obstacles:r}}const M6=(Ms.rings??[]).map(([t,o])=>{const e=Math.atan2(Ms.centre[0]-t,Ms.centre[1]-o),s=Math.sin(e),r=Math.cos(e);return{x:t+tl*s,z:o+tl*r,ax:r,az:-s}});function B2(t,o){const e=vd+.2;for(const s of M6){const r=t-s.x,n=o-s.z;if(Math.max(Math.abs(r),Math.abs(n))>=$1+e)continue;const a=xo(r*s.ax+n*s.az,-$1,$1),d=r-a*s.ax,l=n-a*s.az,m=Math.hypot(d,l);if(m>=e)continue;if(m===0)return[t,o];const u=(e+1e-6)/m-1;return[t+d*u,o+l*u]}}function k6(t){const o=x6(),{group:e,obstacles:s}=y6(t,[Ms,_c],o);z6({group:e,obstacles:s},t,o);const r=new Ue;r.box(-.535,0,-.435,.535,.046,.435),r.box(-.55,.046,-.45,.55,.51,.402),r.box(-.55,.046,.402,.55,.14,.45),r.box(-.55,.482,.402,.55,.51,.45);for(const u of[-.55,.48])r.box(u,.14,.402,u+.07,.482,.45);r.box(-.575,.51,-.475,.575,.555,.475),r.box(-.56,.555,-.46,.56,.57,.46);const n=Math.cos(.42),a=Math.sin(.42);for(let u=0;u<9;u++){const v=.159+.038*u,i=g=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([p,h])=>[g,v+n*p-a*h,.4275+a*p+n*h]),c=i(-.481),f=i(.481);for(let g=0;g<4;g++){const p=(g+1)%4;r.quad(c[g],f[g],f[p],c[p])}}const d=Oe({key:"north-pump",uniforms:{uApronSun:u0.uSunIntensity},surface:`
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
}`}),l=d.onBeforeCompile;d.onBeforeCompile=function(u,v){l.call(this,u,v),u.fragmentShader=u.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const m=new h0(r.build(),d);return m.position.set(-171.28,0,19.6),m.rotation.y=Ve.degToRad(40.1),m.castShadow=m.receiveShadow=!0,e.add(m),s.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:s}}function z6(t,o,e){const s=[],r=(f,g,p,h=0)=>new Ro(f,f,p-g,16).translate(0,(g+p)/2,h);s.push(new Ro(.075,.085,.018,16).translate(0,.009,0),r(.032,1.04,1.12),new Ro(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new zs(new Rn([new ct(0,.36,.02),new ct(0,.36,.1),new ct(0,.35,.118),new ct(0,.31,.13)]),10,.012,10,!1));const n=new gs(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),a=new Mc([new R0(.05,1.9),new R0(.058,1.9),new R0(.048,1.94),new R0(.026,1.98),new R0(.024,1.98)],20).translate(0,0,.38),d=ts([r(.024,.015,2.02),n,r(.024,1.97,2.02,.38),a]),l=r(.052,1.895,1.901,.38);for(const f of co.showers.filter(g=>g.id.startsWith("np-shower-north-"))){const[g,p]=f.at,h=new So,M=Ve.degToRad(f.id==="np-shower-north-w"?-27:27),w=new h0(ts([...s,d.clone().rotateY(M)]),e),S=new h0(l.clone().rotateY(M),o.ironBlack);for(const k of[w,S])k.castShadow=k.receiveShadow=!0,h.add(k);h.name=f.id,h.position.set(g,0,p),h.rotation.y=Ve.degToRad(f.turn),t.group.add(h),t.obstacles.push({x:g,z:p,r:.085})}const m=co.hatches.find(f=>f.id==="np-east-deck-hatch"),[u,v]=m.size,i=Oe({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${u},${v});
  vec2 edge = vec2(${u},${v})*.5-abs(q);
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
}`}),c=new h0(new Yr(u,v).rotateX(-Math.PI/2),i);c.name=m.id,c.rotation.y=Ve.degToRad(m.turn),c.position.set(m.at[0],0,m.at[1]),c.receiveShadow=!0,t.group.add(c)}const S6=`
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
}`,P6=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function A6(t){const o=new So;o.name="motes";const e=[];for(const r of t){const n=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let f=0;f<r.n;f++)a[f*4]=Math.random(),a[f*4+1]=Math.random(),a[f*4+2]=Math.random(),a[f*4+3]=Math.random();const d=new mo;d.setAttribute("position",new Xr(n,3)),d.setAttribute("aSeed",new Xr(a,4));const l=r.a1-r.a0,m=r.c1-r.c0,u=new il({vertexShader:S6,fragmentShader:P6,uniforms:{uTime:u0.uTime,uSunColor:u0.uSunColor,tShadow:{value:null},uShadowMat:{value:new H0},uBoxMin:{value:new ct(0,r.y0,0)},uBoxSize:{value:new ct(l,r.y1-r.y0,m)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:g3,depthWrite:!1,transparent:!0}),v=new v3(d,u);v.frustumCulled=!1;const[i,c]=pt(r.f,r.a0,r.c0);v.matrixAutoUpdate=!1,v.matrix.makeBasis(new ct(r.f.ax,0,r.f.az),new ct(0,1,0),new ct(r.f.cx,0,r.f.cz)),v.matrix.setPosition(i,0,c),v.renderOrder=20,o.add(v),e.push(u)}return{group:o,bind:(r,n)=>{const a=r.shadow.map;for(const d of e)d.uniforms.tShadow.value=a?a.texture:null,d.uniforms.uShadowMat.value.copy(r.shadow.matrix),d.uniforms.uPx.value=n,d.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,d.visible=!!a}}}async function I6(t,o,e){const s=new So;s.name="world";const r=g6(),n=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const a=Yf(pp(mp)),d=new h0(Mu(Uh),a);d.receiveShadow=!0,d.name="ground",s.add(d);{const D=new mo,W=[[1,vn,-l0,.12],[ro.level.rampLength,vn,.12,l0],[vn,eo.a1,-eo.hw,eo.hw],[zo.a0,zo.a1+.3,-1.7,zo.hw]],C=[],F=[];for(const[N,K,tt,ft]of W){const bt=C.length/3;for(const[Wt,Tt]of[[N,tt],[K,tt],[K,ft],[N,ft]]){const[Ct,jt]=pt(Me,Wt,Tt);C.push(Ct,Ye,jt)}F.push(bt,bt+2,bt+1,bt,bt+3,bt+2)}if(D.setAttribute("position",new _0(C,3)),D.setAttribute("normal",new _0(C.map((N,K)=>K%3===1?1:0),3)),D.setAttribute("uv",new _0(new Array(C.length/3*2).fill(0),2)),D.setIndex(F),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let N=0;N<F.length;N+=3)[F[N+1],F[N+2]]=[F[N+2],F[N+1]];D.setIndex(F),D.computeVertexNormals()}const $=new h0(D,a);$.receiveShadow=!0,s.add($)}await n();const l=new Ue,m=(D,W,C,F,V,$,N=$)=>{const K=(tt,ft,bt)=>{const[Wt,Tt]=pt(D,tt,ft);return[Wt,bt,Tt]};l.quad(K(W,F,$),K(W,V,$),K(C,V,N),K(C,F,N))},u=-1.075;m(v0,0,Fo,u,.02,0,y0);const[v,i]=pt(v0,0,u),[c,f]=pt(v0,Fo,u),g=[-v0.cx,0,-v0.cz];l.tri(l.vertex([v,0,i],g,0,0),l.vertex([c,y0,f],g,Fo,y0),l.vertex([c,0,f],g,Fo,0)),Zo.forEach((D,W)=>m(v0,D,Zo[W+1]??Fo,.02,.78,y0*(W+1)/Zo.length)),s.add(p4(r,a)),s.add(ku(r)),s.add(yu(r,a)),s.add(Pu(r,e.foliageDensity)),s.add(Nu(r)),s.add(h4(r)),s.add(e4(r)),m(v0,Fo,ch,-1.12,1.12,y0);const p=(D,W=!1)=>{const C=N=>ve(v0,...pt(uo,N,D))[1],F=W?ln:(-1.12-C(0))/(C(1)-C(0)),[V,$]=pt(uo,F,D);return[V,y0+(W?.001:0),$]};l.quad(p(-F0),p(F0),p(F0,!0),p(-F0,!0)),m(Mn,0,A0.end,-.64,A0.across[0],0,.5),A0.risers.forEach((D,W)=>m(Mn,D+ha,A0.risers[W+1]??A0.end,A0.across[0],A0.across[1],.5*(W+1)/A0.risers.length)),s.add(u4(r));const h=hn.find(D=>D.id==="miguel-inner");for(let D=1;D<h.pts.length;D++){const[W,C]=h.pts[D-1],[F,V]=h.pts[D],$=c0([W,C],[F-W,V-C]);m($,-.07,Math.hypot(F-W,V-C)+.07,-1.15,1.15,y0+5e-4*D)}const M=(D,W)=>{const[C,F]=pt(to,-.35,D);if(W)return[C,y0+.002,F];const $=(-1.5-ve(bo,C,F)[1])/(to.ax*bo.cx+to.az*bo.cz);return[C+to.ax*$,y0,F+to.az*$]};l.quad(M(-1.27,!0),M(1.27,!0),M(1.27,!1),M(-1.27,!1)),Eh.draw(l);const w=new h0(l.build(),a);w.receiveShadow=!0,w.name="cervantes-upper-lane",s.add(w),o(.2,"Raising the walls");const S=m6(r);S.signs.push(...c5),s.add(S.group),s.add(l4(r)),s.add(dp(r,e.foliageDensity,!1)),await n(),o(.45,"Filling the pools");const k=k6(r);s.add(k.group);const z=E4(r,S);s.add(z.group),await n();const x=[...k.obstacles,...z.obstacles],b=(D,W)=>{if(Ip(D,W))return!1;const C=lf(D,W);if(C!==void 0)return C;const[F,V]=ve(Me,D,W);if(F>=eo.a1-.34&&F<=zo.a1&&Math.abs(V)<zo.hw)return!1;const $=F>vn-.55?1.15:l0;let N=F>=-1.38&&F<eo.a1-.34&&Math.abs(V)<$-.22;if(Ni(F,V,.22)&&(N=!0),F>=0&&F<eo.a1&&Math.abs(V)<l0&&!N)return!1;for(const Gt of hn){const se=ks(Gt,D,W);se.d<=Gt.hw-.05&&se.s>=Gt.walk[0]&&se.s<=Gt.walk[1]&&(N=!0)}if(!N)for(const Gt of Xo)nn(Gt,D,W,-.22)&&(N=!0);!N&&D>x0.x0+.25&&D<x0.x1&&W>x0.z0+.25&&W<x0.z1-.25&&(N=!0),!N&&D>-137.65&&D<-119.7&&W>85.8&&W<99.3&&(N=sc(D,W)||D>-137.58+Math.max(0,W-89.43)*.45&&D<-121&&W>86.3&&W<98),Gu(D,W)&&(N=!0);const[K,tt]=ve(sr,D,W);K>=-.56&&K<ia-.22&&Math.abs(tt)<.31&&(N=!0);const[ft,bt]=ve(Mn,D,W);if(ft>=0&&ft<A0.end&&(bt<-.6||bt>A0.across[1])&&Math.abs(bt)<1.4||ft>2.4&&ft<3.7&&Math.abs(bt)>.61&&Math.abs(bt)<1.4||(N=J3(D,W)||K5(D,W)||t2(D,W)||(n5(D,W)??N),R3(D,W)||!N&&!W3(D,W))||D<-181&&W>9&&W<25.3&&(B0(D,W,b2)||yn(D,W,b2)<.25)||W>89&&W<101&&D<-134&&D>-140&&(B0(D,W,Yi)||yn(D,W,Yi)<.22))return!1;const[Wt,Tt]=ve(to,D,W);if(Wt>cn-1.39&&Wt<cn-.78&&Math.abs(Tt)>.8&&Math.abs(Tt)<1.8||Wt>-.78&&Wt<.1&&Math.abs(Tt)>.63&&Math.abs(Tt)<1.9)return!1;const[Ct,jt]=ve(De,D,W);if(Pp(Ct,jt)||Ct>-1&&Ct<.4&&Math.abs(jt)>.51&&Math.abs(jt)<3.9)return!1;const[Ot,pe]=ve(uo,D,W);if(Math.abs(Ot-ln+.15)<.36&&Math.abs(pe)>.9&&Math.abs(pe)<F0+.3||Ot>In-.48&&Ot<In+.15&&Math.abs(pe)>1.14&&Math.abs(pe)<1.94||gf(D,W,.38)||mf(D,W,.38)||B2(D,W))return!1;for(const Gt of x)if(Math.hypot(D-Gt.x,W-Gt.z)<Gt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=F4(r,S,e.foliageDensity,(D,W,C)=>Zi(D,W,C),z.balls);s.add(P.group);const A=gp(P.group,r,e.foliageDensity);for(const D of P.obstacles)x.push(D);await n();const E=[];for(const D of S.lanterns.filter(W=>W.hanging)){const W=new w3(16761993,1.3,6.5,2);W.position.set(D.x,D.y-.9,D.z),W.castShadow=!1,s.add(W),E.push(W)}const j=[];{const[D,W]=pt(Me,vn/2,0);j.push([D,W,Me.ax,Me.az,vn/2,l0,xs,2.4]);const[C,F]=pt(uo,(ln+In)/2,0),[V,$]=pt(to,cn/2,0);j.push([V,$,to.ax,to.az,cn/2,1.27,Wn,1.5]),j.push([C,F,uo.ax,uo.az,(ln-In)/2,F0,Wn,2.2])}s1("covered passages",j.length,u0.uCoverA.value.length),j.forEach((D,W)=>{u0.uCoverA.value[W].set(D[0],D[1],D[2],D[3]),u0.uCoverB.value[W].set(D[4],D[5],D[6],D[7])});const I=j.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=eo.a0,W=zo.a1,[C,F]=pt(Me,(D+W)/2,0);I.push({cx:C,cz:F,ax:Me.ax,az:Me.az,halfLen:(W-D)/2,halfWidth:eo.hw+.2,height:3.6,density:.18})}s1("shaft air boxes",I.length,ao.air);const _=(D,W)=>{for(const C of j){const F=D-C[0],V=W-C[1],$=F*C[2]+V*C[3],N=-F*C[3]+V*C[2];if(Math.abs($)<C[4]&&Math.abs(N)<C[5]+.1)return Math.min(1,(C[4]-Math.abs($))/2)}return 0},G=(D,W)=>{for(const V of Bh.mats){const $=D-V.x,N=W-V.z,K=Math.cos(V.angle),tt=Math.sin(V.angle);if(Math.abs(K*$+tt*N)<V.along&&Math.abs(-tt*$+K*N)<V.across)return"pebble"}const[C,F]=ve(Me,D,W);if(Ni(C,F)&&Math.abs(F)>l0)return"tile";if(C>0&&C<1.65&&F>.12&&F<l0)return"rubber";for(const V of Xo)if(nn(V,D,W)&&V.kind===2)return"glaze";if(t2(D,W)&&gh(D,W)[0]>=.15)return"tile";if(sc(D,W)||W>85&&D>-139)return"deck";for(const V of hn)if(ks(V,D,W).d<V.hw&&V.kind===2)return"glaze";return"tile"},T=A6([{f:Me,a0:.2,a1:vn,c0:-l0+.05,c1:l0-.05,y0:Ye+.1,y1:xs-.1,n:1400},{f:Me,a0:vn,a1:zo.a1,c0:-1.7,c1:zo.hw,y0:Ye+.1,y1:3.3,n:1600}]);s.add(T.group),t.add(s),o(1,"Ready");const R=[...P.emitters,{x:Vi[0],z:Vi[1],kind:"pool"},{x:Fi[0],z:Fi[1],kind:"pool"}];return{group:s,sections:A,mats:r,arch:S,walkable:b,slide:B2,groundY:bl,surfaceAt:G,coverAt:_,airs:I,lights:E,emitters:R,motes:T}}const _6=2.1,$2=3.8,E6=.75;class G6{constructor(o){Se(this,"x",0);Se(this,"z",0);Se(this,"yaw",0);Se(this,"pitch",0);Se(this,"eye",1.62);Se(this,"y",0);Se(this,"vx",0);Se(this,"vz",0);Se(this,"phase",0);Se(this,"crouchT",0);Se(this,"yawVel",0);Se(this,"dip",0);Se(this,"lastGround",0);Se(this,"onStep",null);Se(this,"speed",0);this.env=o}teleport(o,e,s,r,n){this.x=o,this.z=e,this.yaw=s*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=n!==void 0?n-this.eye:this.lastGround}update(o,e,s){var z,x,b;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,o*8);const n=e.crouch?E6:e.run?$2:_6,a=Math.sin(this.yaw),d=-Math.cos(this.yaw),l=Math.cos(this.yaw),m=Math.sin(this.yaw);let u=a*e.move.y+l*e.move.x,v=d*e.move.y+m*e.move.x;const i=Math.hypot(u,v);i>1&&(u/=i,v/=i);const c=u*n,f=v*n,g=i>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*g),this.vz+=(f-this.vz)*Math.min(1,o*g);const p=this.x,h=this.z,M=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<M;P++){const A=this.vx*o/M,E=this.vz*o/M,j=this.x+A,I=this.z+E;if(this.env.walkable(j,I)){this.x=j,this.z=I;continue}const _=(x=(z=this.env).slide)==null?void 0:x.call(z,j,I);_&&this.env.walkable(..._)?[this.x,this.z]=_:this.env.walkable(j,this.z)?(this.x=j,this.vz*=.5):this.env.walkable(this.x,I)?(this.z=I,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const w=Math.hypot(this.x-p,this.z-h);this.speed=o>0?w/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=w*(e.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((b=this.onStep)==null||b.call(this,this.speed))}apply(o,e,s){const r=this.eye-(this.eye-1.05)*this.crouchT,n=e,a=Math.min(1,this.speed/$2),d=Math.abs(Math.sin(this.phase))*(.022+.03*a)*n*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*n*Math.min(1,this.speed/.6),m=Math.sin(s*1.6)*.004*n,u=Math.cos(this.yaw),v=Math.sin(this.yaw);o.position.set(this.x+u*l,this.y+r+d+m-this.dip*n,this.z+v*l),o.rotation.order="YXZ";const i=Ve.clamp(-this.yawVel*.012,-.05,.05)*n+Math.sin(this.phase*.5)*.004*n*a;o.rotation.set(this.pitch+Math.sin(s*.9)*.002*n,-this.yaw,i)}}function U2(t,o,e=!1){const s=Math.floor(t.sampleRate*o),r=t.createBuffer(2,s,t.sampleRate);for(let n=0;n<2;n++){const a=r.getChannelData(n);let d=0,l=0,m=0;for(let u=0;u<s;u++){const v=Math.random()*2-1;e?(d=.99765*d+v*.099,l=.963*l+v*.2965,m=.57*m+v*1.0526,a[u]=(d+l+m+v*.1848)*.18):a[u]=v}}return r}function T6(t,o,e){const s=t.sampleRate,r=t.createBuffer(1,Math.ceil(s*.19),s),n=r.getChannelData(0),a=o.getChannelData(0),d=Math.floor(e*s*.25),l=.96+.08*Math.random(),m=.038+.023*Math.random();function u(M,w,S){const k=Math.floor(M*s),z=[[S?125:175,.019,.085],[335,.011,.054],[820,.009,.046],[1540,.006,.034],[2780,.004,.022]];for(const[x,b,P]of z){const A=Math.random()*Math.PI*2,E=2*Math.PI*x*l/s,j=Math.exp(-1/(s*b)),I=2*j*Math.cos(E);let _=w*P*Math.sin(A-E)/j,G=w*P*Math.sin(A);const T=Math.min(n.length,k+8*b*s);for(let R=k;R<T;R++){n[R]+=G*Math.min(1,(R-k)/(.001*s));const D=I*G-j*j*_;_=G,G=D}}}u(0,1,!0),u(m,.48+.15*Math.random(),!1);let v=0;const i=1-Math.exp(-2*Math.PI*2300/s),c=Math.exp(-1/(s*.009)),f=Math.exp(-1/(s*.018)),g=Math.round((m-.012)*s);let p=.16,h=.092;for(let M=0;M<n.length;M++)v+=i*(a[d+M]-v),n[M]+=v*p*Math.min(1,M/(.0015*s)),p*=c,M>=g&&(n[M]+=v*h*(M-g)/(.018*s),h*=f);return r}function O2(t,o,e){const s=Math.floor(t.sampleRate*o),r=t.createBuffer(2,s,t.sampleRate);for(let n=0;n<2;n++){const a=r.getChannelData(n);for(let d=0;d<s;d++){const l=d/t.sampleRate;a[d]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const d of e){const l=Math.floor((d+n*.0031)*t.sampleRate);l<s&&(a[l]+=.6*(1-d/o))}}return r}class j6{constructor(o){Se(this,"ctx",null);Se(this,"master");Se(this,"dry");Se(this,"wetIn");Se(this,"wetOut");Se(this,"passageSend");Se(this,"courtSend");Se(this,"noise");Se(this,"pink");Se(this,"tiles",[]);Se(this,"lastTile",0);Se(this,"cicadas",[]);Se(this,"pools");Se(this,"poolGain");Se(this,"poolPanner");Se(this,"outside");Se(this,"nextSong",0);Se(this,"nextVoice",0);Se(this,"birds");Se(this,"whistle");Se(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=U2(e,3),this.pink=U2(e,6,!0),this.tiles=Array.from({length:6},(d,l)=>T6(e,this.noise,l));const s=e.createBiquadFilter();s.type="highpass",s.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(s).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const n=e.createConvolver();n.buffer=O2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=O2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(n).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const s=this.ctx.createBufferSource();return s.buffer=o,s.loop=!0,s.playbackRate.value=e,s.loopStart=Math.random()*.5,s.start(0,Math.random()*o.duration),s}panner(o,e,s,r=3,n=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=n,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=s,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=1400,s.Q.value=.4;const r=o.createGain();r.gain.value=.016;const n=o.createOscillator();n.frequency.value=.07;const a=o.createGain();a.gain.value=.009,n.connect(a).connect(r.gain),n.start(),e.connect(s).connect(r).connect(this.outside)}for(const[e,s,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const n=o.createBiquadFilter();n.type="lowpass",n.frequency.value=750,n.Q.value=-3;const a=o.createGain();a.gain.value=.037;const d=o.createOscillator();d.frequency.value=1/s;const l=o.createGain();l.gain.value=.022,d.connect(l).connect(a.gain);const m=o.createGain();m.gain.value=420,d.connect(m).connect(n.frequency),d.start(),this.loop(this.pink,r).connect(n).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),s=o.createBiquadFilter();s.type="bandpass",s.frequency.value=600,s.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const n=o.createGain();n.gain.value=300,r.connect(n).connect(s.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(s).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,s=[];for(const r of o)s.every(n=>Math.hypot(n.x-r.x,n.z-r.z)>12)&&s.push(r);for(const r of s.slice(0,7)){const n=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const d=e.createGain();d.gain.value=0;const l=e.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const m=e.createGain();m.gain.value=.5,l.connect(m).connect(d.gain),l.start();const u=e.createGain();u.gain.value=0;const v=this.panner(r.x,3.5,r.z,2.5,1.4);n.connect(a).connect(d).connect(u).connect(v),v.connect(this.dry),v.connect(this.wetIn),this.cicadas.push({g:u,p:v,x:r.x,z:r.z})}}add(o){const e=o.filter(s=>s.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(s=>s.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const s=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const n=this.birds.filter(v=>{const i=Math.hypot(o-v.x,e-v.z);return i>5&&i<17}),a=n[Math.floor(Math.random()*n.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const d=this.panner(a.x,4.4,a.z,8,.65);d.connect(this.outside);const l=.91+Math.random()*.18;let m=s.currentTime+.04;const u=(v,i,c,f,g)=>{const p=s.createOscillator();p.setPeriodicWave(this.whistle);const h=v*(.9+Math.random()*.2);p.frequency.setValueAtTime(i*l,m),p.frequency.exponentialRampToValueAtTime(c*l,m+h*.32),p.frequency.exponentialRampToValueAtTime(f*l,m+h*.86),p.frequency.exponentialRampToValueAtTime(f*l*.92,m+h);const M=s.createGain();M.gain.setValueAtTime(0,m);const w=g*(2+Math.random()*.5);M.gain.linearRampToValueAtTime(w,m+.012),M.gain.exponentialRampToValueAtTime(w*.65,m+h*.62),M.gain.linearRampToValueAtTime(0,m+h),p.connect(M).connect(d),p.start(m),p.stop(m+h),m+=h+.008+Math.random()*.014};if(!r)u(.19,1740,2310,2100,.021),u(.1,2040,1790,1590,.016),m+=.08+Math.random()*.12,u(.13,1470,1690,2590,.019),Math.random()<.7&&u(.15,2610,2490,1780,.014);else{u(.095,2980,3550,2460,.012),m+=.1;const v=3+Math.floor(Math.random()*4);for(let i=0;i<v;i++){const c=3420-i*95;u(.062,c,c*1.15,c*.75,.012-i*.001)}}this.nextSong=m+2.2+Math.random()*4.8}step(o,e,s){if(!this.ctx||!this.enabled)return;const r=this.ctx,n=r.currentTime,a=r.createBufferSource(),d=r.createGain(),l=(s?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);if(o==="tile"){const i=1+Math.floor(Math.random()*(this.tiles.length-1));this.lastTile=(this.lastTile+i)%this.tiles.length,a.buffer=this.tiles[this.lastTile],a.playbackRate.value=.97+Math.random()*.06,d.gain.value=.54*l,a.connect(d).connect(this.dry),d.connect(this.wetIn),a.start(n);return}a.buffer=this.noise;const m=r.createBiquadFilter(),u=r.createBiquadFilter();let v=.06;switch(o){case"glaze":m.type="bandpass",m.frequency.value=3200,m.Q.value=1.5,v=.09;break;case"pebble":m.type="bandpass",m.frequency.value=2200,m.Q.value=.6,v=.12;break;case"rubber":m.type="lowpass",m.frequency.value=320,m.Q.value=.7,v=.08;break;case"deck":m.type="bandpass",m.frequency.value=1500,m.Q.value=1,v=.05;break;default:m.type="bandpass",m.frequency.value=2400,m.Q.value=1.1,v=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,d.gain.setValueAtTime(0,n),d.gain.linearRampToValueAtTime(.32*l,n+.004),d.gain.exponentialRampToValueAtTime(.001,n+v),a.playbackRate.value=.94+Math.random()*.12,a.connect(m).connect(u).connect(d),d.connect(this.dry),d.connect(this.wetIn),a.start(n,Math.random()*2,v+.02),o==="pebble")for(let i=1;i<3;i++){const c=r.createBufferSource();c.buffer=this.noise;const f=r.createGain();f.gain.setValueAtTime(0,n+i*.025),f.gain.linearRampToValueAtTime(.12*l,n+i*.025+.003),f.gain.exponentialRampToValueAtTime(.001,n+i*.025+.04),c.connect(m),c.connect(f).connect(this.dry),c.start(n+i*.025,Math.random()*2,.05)}}update(o,e,s,r,n,a){if(!this.ctx)return;const d=this.ctx,l=d.listener,m=d.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,m,.05),l.positionY.setTargetAtTime(e,m,.05),l.positionZ.setTargetAtTime(s,m,.05),l.forwardX.setTargetAtTime(Math.sin(r),m,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(r),m,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*n,m,.3),this.courtSend.gain.setTargetAtTime(.25*(1-n),m,.3),this.cicadas.forEach((i,c)=>{const f=Math.max(0,Math.sin(a*(.09+c*.013)+c*2.1));i.g.gain.setTargetAtTime(.019*f*f*(1-.6*n),m,.5)});let u=1/0,v;for(const i of this.pools){const c=Math.hypot(o-i.x,s-i.z);c<u&&(u=c,v=i)}v&&(this.poolPanner.positionX.value=v.x,this.poolPanner.positionZ.value=v.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-u/14),m,.4),this.outside.gain.setTargetAtTime(1-n*.59,m,.32),this.enabled&&m>=this.nextSong&&this.song(o,s)}}const wd=c0([-100.46,74.56],[45.08,-26.42]),js=(t,o)=>pt(wd,t,o),s8=(t,o)=>ve(wd,t,o),D6={x0:-125,x1:-46,z0:38,z1:154};function Ra(t,o,e,s,r,n,a){const[d,l]=js(s,r);return{id:t,label:o,photo:"IMG_"+e,x:d,z:l,yaw:n,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const xd=[Ra("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Ra("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Ra("E2B","Eva · bench",2727,38.4,0,235,-20),Ra("E2C","Teodoro · inland",2493,0,40,329.6,-15),Ra("E2D","Eva · paving",2732,18.8,0,218,-45),Ra("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[jr,H2]=Z2.find(t=>t.id==="jorge").points,q6=c0([jr[0],jr[1]],[H2[0]-jr[0],H2[1]-jr[1]]),T1=(t,o)=>pt(q6,t,o),W6={x0:-140,x1:-15,z0:100,z1:198};function Ca(t,o,e,s,r,n,a,d){const[l,m]=T1(s,r);return{id:t,label:o,photo:"IMG_"+e,x:l,z:m,yaw:n,pitch:a,fov:62,note:d}}const bd=[Ca("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ca("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ca("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ca("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ca("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ca("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],L6=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),R6=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],C6={x0:-130,x1:49,z0:90,z1:245},yd=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...R6,...L6],bc=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:It(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function N6(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?bc[0]:bc.find(e=>e.id===o)??null}function b1(t,o,e,s,r,n,a=n+.3){const d=c0(o,[s[0]-o[0],s[1]-o[1]]);return{a:t,b:e,frame:d,strip:n,mouth:a,length:ve(d,...s)[0],cross:ve(d,...r)[0]}}const Md=[b1("elena",js(-24.5,0),"eva",js(-13,0),js(-16.9,0),.5),b1("elena",js(56,0),"eva",js(47,0),js(51.4,0),.36),b1("eva",js(0,76),"jorge",T1(93.415,-2),[-60.1,142.8],.34),b1("jorge",T1(39,0),"coast",T1(39,6),T1(39,2.4),4),b1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],Y2=.7,F6=.4;function V6(t,o,e){return Md.some(s=>{if(t!==s.a&&t!==s.b)return!1;const[r,n]=ve(s.frame,o,e);return Math.abs(n)>s.strip?!1:t===s.a?r>=0&&r<=s.cross+Y2:r>=s.cross-Y2&&r<=s.length})}function B6(t,o,e){for(const s of Md){if(t!==s.a&&t!==s.b)continue;const[r,n]=ve(s.frame,o,e);if(r<0||r>s.length||Math.abs(n)>s.mouth)continue;const a=t===s.a?1:-1;if((r-s.cross)*a<F6)continue;const d=Math.max(-s.strip+.05,Math.min(s.strip-.05,n));return{to:a>0?s.b:s.a,spot:pt(s.frame,r,d),back:pt(s.frame,s.cross-a*.8,d)}}return null}const C0=t=>document.getElementById(t);function y1(t,o){C0("loader-bar").style.width=Math.round(t*100)+"%",C0("loader-text").textContent=o}function el(t){const o=C0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",C0("loader").hidden=!0}const $6=()=>new Promise(t=>requestAnimationFrame(()=>t()));function U6(t,o){if(nn(Xo[1],t,o)||nn(Xo[2],t,o))return"Calle Elena · covered walkway";if(nn(Xo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>x0.x0&&t<x0.x1&&o>x0.z0&&o<x0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(B0(t,o,t1)||B0(t,o,e1))return"Main car park · provisional";if(t>-92&&O1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",s=9;for(const r of hn){const n=ks(r,t,o).d;n<s&&(s=n,e=r.name)}return e}const qn={elena:{views:[...fl,...bc],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:xd,bounds:D6,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:bd,bounds:W6,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:yd,bounds:C6,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function O6(){var Qe;P3(),A3();const t=g5(),o=(Qe=t.cam)==null?void 0:Qe.toUpperCase();let e=["eva","jorge","coast"].find(Pt=>qn[Pt].views.some(Jt=>Jt.id===o))??"elena";const s=()=>qn[e].views[0];vp();{const Pt=new URLSearchParams(location.search);Pt.get("el")&&(Ya.el=Number(Pt.get("el"))),Pt.get("az")&&(Ya.az=Number(Pt.get("az")))}g1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=C0("view"),n=new x2(t.time?{time:t.time}:{});t.quality?n.value.quality=t.quality:g1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(n.value.quality=x2.defaultQuality(!0)),(t.cam||!t.hud)&&(n.value.flashlight=!1);let a;try{a=new L5(r,()=>n.value)}catch(Pt){el("WebGL 2 is required. "+Pt.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){el("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const d=a.renderer,l=new cl,m=new x3(62,16/9,.05,400);l.add(m),y1(.05,"Lighting the sky");const u=new $5(d);l.add(u.dome);const v=new b3(16777215,1);v.castShadow=!0,l.add(v,v.target),a.sun=v;const i=new y3(16773596,0,22,.42,.55,1.6);i.position.set(.12,-.18,0),i.target.position.set(0,-.3,-4),m.add(i,i.target);let c=s().shafts??1,f=s().warm??0;const g={x0:-203,x1:-137,z0:-4,z1:47};let p=!1,h=0;a.viewEV=s().ev??0;let M=o2(n.value.time);const w=()=>qn[e].bounds??(p?g:[void 0,C3,N3][h]),S=()=>{wp(v,M.dir,Cs[n.value.quality].shadowSize,w()),d.shadowMap.needsUpdate=!0},k=()=>h>0&&n.value.time==="golden"?.85:f,z=()=>{u0.uSkyWarm.value=k(),M=o2(n.value.time),v.color.copy(M.colour),v.intensity=u0.uSunIntensity.value,a.sunColor.copy(M.colour).multiplyScalar(u0.uSunIntensity.value/7),a.shaftGain=(n.value.time==="golden"?3.45:1)*c,a.flare=n.value.time==="midday"?.5:1,S(),u.refreshEnvironment(l);const Pt=Math.max(.1,Math.sin(M.sun.elevation*Math.PI/180)),Jt=u0.uSunIntensity.value*Math.pow(Pt,.6)*.42*(1+.9*u0.uSkyWarm.value);u0.uGroundBounce.value.setRGB(M.colour.r*.4*Jt,M.colour.g*.26*Jt,M.colour.b*.17*Jt)},x=Cs[n.value.quality];a.setQuality(x);const b=()=>Math.min(window.devicePixelRatio||1,2),P=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],A=()=>{const[Pt,Jt]=P();a.fit(Pt,Jt,t.w?1:b()),m.aspect=Pt/Jt,m.fov=Pt<Jt?78:62,m.updateProjectionMatrix()};A(),z(),y1(.15,"Building "+qn[e].name),await $6();const j={elena:async()=>{var Ie;const Pt=xp().catch(ge=>(console.warn("Miguel banana unavailable",ge),null)),Jt=await I6(l,(ge,ke)=>y1(.15+.7*ge,ke),Cs[n.value.quality]),ye=await Pt;return ye&&((Ie=Jt.group.getObjectByName("W1"))==null||Ie.add(ye)),Jt},eva:async()=>(await j1(async()=>{const{buildEva:Pt}=await import("./index-T5kzcaeM.js");return{buildEva:Pt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(l),jorge:async()=>(await j1(async()=>{const{buildJorge:Pt}=await import("./index-BLeevnMX.js");return{buildJorge:Pt}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(l),coast:async()=>(await j1(async()=>{const{buildCoast:Pt}=await import("./index-wjIhS8h5.js");return{buildCoast:Pt}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(l)},I={},_=async Pt=>{const Jt=I[Pt];if(Jt)return Jt;const ye=await j[Pt](),Ie=ye.walkable;return ye.walkable=(ge,ke)=>Ie(ge,ke)||V6(Pt,ge,ke),I[Pt]=ye};let G=await _(e);a.setAirBoxes(G.airs),d.shadowMap.needsUpdate=!0;const T=new G6({walkable:(Pt,Jt)=>G.walkable(Pt,Jt),groundY:(Pt,Jt)=>G.groundY(Pt,Jt),slide:(Pt,Jt)=>{var ye;return(ye=G.slide)==null?void 0:ye.call(G,Pt,Jt)}});function R(Pt=!1){var Xe;const Jt=e==="elena"&&(h>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),ye=h===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,Ie=Jt?ye?2:1:0,ge=p?3:0,ke=e==="elena"&&!Jt&&T.x>-195-ge&&T.x<-143+ge&&T.z>1-ge&&T.z<37+ge;(Ie!==h||ke!==p)&&(p=ke,h=Ie,u0.uSkyWarm.value!==k()?z():S()),(Xe=G.sections)!=null&&Xe.update(T.x,T.z,Pt)&&(d.shadowMap.needsUpdate=!0)}const D=new j6(G.emitters);D.setEnabled(n.value.sound);let W=qn[e].bounds?qn[e].views.find(Pt=>Pt.id===o):m5(t.cam)??N6(t.cam)??null;const C=(Pt,Jt=!0)=>{T.teleport(Pt.x,Pt.z,Pt.yaw,Pt.pitch,Pt.y),R(!0);const ye=Pt.time??"golden";Jt&&(a.viewEV=Pt.ev??0);const Ie=Pt.sunEl??NaN,ge=Pt.sunAz??NaN;Jt&&(f=Pt.warm??0);const ke=Jt?k():u0.uSkyWarm.value,Xe=!(Object.is(Vs.el,Ie)&&Object.is(Vs.az,ge))||ke!==u0.uSkyWarm.value;if(u0.uSkyWarm.value=ke,Jt&&(c=Pt.shafts??1,a.shaftGain=(n.value.time==="golden"?3.45:1)*c,Vs.el=Ie,Vs.az=ge),Jt&&(!t.time&&n.value.time!==ye||Xe)){t.time||(n.value.time=ye),z();const n0=document.getElementById("s-time");n0&&(n0.value=ye)}if(a.glareWorld=null,a.glareAmt=0,Jt&&Pt.glare){T.apply(m,0,0),m.updateMatrixWorld();const b0=new ct(Pt.glare[0]*2-1,Pt.glare[1]*2-1,.5).unproject(m).sub(m.position).normalize();a.glareWorld=m.position.clone().addScaledVector(b0,11),a.glareAmt=Pt.glare[2]}const g0=C0("compare");g0.src="photos-ref/"+Pt.photo+".jpg"},F=W??s();C(F,!!W);const V=I3(location.search),$=!!V&&G.walkable(V[0],V[1]);$&&(T.teleport(...V),a.glareWorld=null,a.glareAmt=0,R(!0));for(const Pt of document.querySelectorAll(".to-base")){const Jt=()=>{Pt.href=Vl(T,(W==null?void 0:W.id)??null)};for(const ye of["pointerdown","contextmenu","focus","click"])Pt.addEventListener(ye,Jt)}T.apply(m,0,0),y1(.92,"Compiling shaders"),await d.compileAsync(l,m),y1(1,"Ready"),C0("loader").hidden=!0;let N=t.autostart||!t.hud?"play":"title",tt=!!W&&(!t.hud||t.autostart)&&!t.hud;const ft=new Set,bt={move:new R0,run:!1,crouch:!1,lookDX:0,lookDY:0};let Wt=!1,Tt=!1;const Ct={id:-1,x:0,y:0,cx:0,cy:0},jt={id:-1,x:0,y:0};let Ot=!1,pe=0,Gt=0;const se=.0022,xe=C0("hud"),ee=C0("panel"),Ht=C0("title"),Ae=Pt=>{const Jt=C0("toast");Jt.textContent=Pt,Jt.classList.add("show"),clearTimeout(Ae.h),Ae.h=window.setTimeout(()=>Jt.classList.remove("show"),1800)};let $t;const oe=Pt=>{N=Pt,$t==null||$t.setEnabled(Pt==="play"&&t.hud),Ht.hidden=Pt!=="title",xe.hidden=Pt==="title"||!t.hud,ee.hidden=Pt!=="pause",Pt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};oe(N);const qe=new URLSearchParams(location.search);if(t.hud&&qe.get("coverageView")==="1"){const Pt=qe.has("pose")?"pose":o||F.id,Jt=$?V:[F.x,F.z],Ie=Math.hypot(T.x-Jt[0],T.z-Jt[1])>.05||(qe.has("pose")?!$:!!o&&!W),ge=document.createElement("button");ge.id="coverage-replay",ge.textContent=`${Ie?"Fallback":"Replay"} · ${Pt.slice(0,24)} → ${$?"pose":F.id} (${T.x.toFixed(2)}, ${T.z.toFixed(2)}) · Dismiss`,ge.onclick=()=>ge.remove(),xe.append(ge)}V&&!$&&Ae("You can't stand at that spot in Afterlight yet");const Fe=()=>{N==="play"&&n.value.sound&&D.start()};window.addEventListener("click",Fe),window.addEventListener("pointerdown",Fe),window.addEventListener("touchend",Fe,{passive:!0});const Le=()=>{if(!(g1||!t.hud))try{const Pt=r.requestPointerLock();Pt&&typeof Pt.catch=="function"&&Pt.catch(()=>{})}catch{}};C0("explore").addEventListener("click",()=>{tt=!1,oe("play"),Le()});const Qt=()=>oe("pause");C0("title-gear").addEventListener("click",Qt),C0("btn-pause").addEventListener("click",Qt),C0("panel-close").addEventListener("click",()=>oe(Ht.hidden||N!=="title"?"play":"title")),C0("btn-resume").addEventListener("click",()=>{oe("play"),Le()}),C0("btn-restart").addEventListener("click",()=>{C(s()),oe("play"),Le(),Ae(qn[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&N==="play"&&!g1&&!($t!=null&&$t.isBusy())&&oe("pause")}),r.addEventListener("click",()=>{N==="play"&&!document.pointerLockElement&&Le()}),window.addEventListener("keydown",Pt=>{var Jt,ye;N==="map"||$t!=null&&$t.isBusy()||(Pt.repeat||Fe(),ft.add(Pt.code),Pt.code==="Escape"&&(N==="pause"?(oe("play"),Le()):N==="play"&&oe("pause")),N==="play"&&(Pt.code==="KeyF"&&!Pt.shiftKey&&(n.set("flashlight",!n.value.flashlight),Ae(n.value.flashlight?"Torch on":"Torch off")),Pt.code==="KeyF"&&Pt.shiftKey&&((ye=(Jt=document.documentElement).requestFullscreen)==null||ye.call(Jt)),Pt.code==="KeyG"&&(n.set("bounce",!n.value.bounce),Ae(n.value.bounce?"Bounced light on":"Bounced light off")),Pt.code==="KeyC"&&(Wt=!Wt),Pt.code==="KeyP"&&me()))}),window.addEventListener("keyup",Pt=>ft.delete(Pt.code)),window.addEventListener("blur",()=>ft.clear()),document.addEventListener("mousemove",Pt=>{N==="play"&&(document.pointerLockElement===r?(bt.lookDX+=Pt.movementX*se,bt.lookDY+=Pt.movementY*se):Ot&&(bt.lookDX+=(Pt.clientX-pe)*se*1.4,bt.lookDY+=(Pt.clientY-Gt)*se*1.4,pe=Pt.clientX,Gt=Pt.clientY))}),r.addEventListener("mousedown",Pt=>{Ot=!0,pe=Pt.clientX,Gt=Pt.clientY}),window.addEventListener("mouseup",()=>Ot=!1);const Ut=C0("stick"),it=Ut.querySelector("i");Ut.addEventListener("touchstart",Pt=>{const Jt=Pt.changedTouches[0],ye=Ut.getBoundingClientRect();Ct.id=Jt.identifier,Ct.cx=ye.left+ye.width/2,Ct.cy=ye.top+ye.height/2,Ct.x=(Jt.clientX-Ct.cx)/(ye.width/2),Ct.y=(Jt.clientY-Ct.cy)/(ye.height/2),Pt.preventDefault()},{passive:!1});const Mt=Pt=>{for(const Jt of Array.from(Pt.changedTouches))if(Jt.identifier===Ct.id){const ye=Ut.getBoundingClientRect();let Ie=(Jt.clientX-Ct.cx)/(ye.width/2),ge=(Jt.clientY-Ct.cy)/(ye.height/2);const ke=Math.hypot(Ie,ge);ke>1&&(Ie/=ke,ge/=ke),Ct.x=Ie,Ct.y=ge,it.style.transform="translate("+Ie*34+"px,"+ge*34+"px)"}else Jt.identifier===jt.id&&(bt.lookDX+=(Jt.clientX-jt.x)*.0048,bt.lookDY+=(Jt.clientY-jt.y)*.0048,jt.x=Jt.clientX,jt.y=Jt.clientY);Pt.preventDefault()},wt=Pt=>{for(const Jt of Array.from(Pt.changedTouches))Jt.identifier===Ct.id&&(Ct.id=-1,Ct.x=Ct.y=0,it.style.transform=""),Jt.identifier===jt.id&&(jt.id=-1)};r.addEventListener("touchstart",Pt=>{if(N!=="play")return;const Jt=Pt.changedTouches[0];jt.id<0&&(jt.id=Jt.identifier,jt.x=Jt.clientX,jt.y=Jt.clientY),Pt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Mt,{passive:!1}),window.addEventListener("touchend",wt),window.addEventListener("touchcancel",wt),C0("btn-crouch").addEventListener("click",()=>Wt=!Wt),C0("btn-run").addEventListener("click",()=>{Tt=!Tt,C0("btn-run").classList.toggle("on",Tt)}),C0("btn-torch").addEventListener("click",()=>n.set("flashlight",!n.value.flashlight));const Et=[["exposure",Pt=>(Pt>=0?"+":"")+Pt.toFixed(1)+" EV"],["bodycam",Pt=>Math.round(Pt*100)+"%"],["motion",Pt=>Math.round(Pt*100)+"%"],["sharpness",Pt=>Math.round(Pt*100)+"%"]];for(const[Pt,Jt]of Et){const ye=C0("s-"+Pt),Ie=C0("o-"+Pt);ye.value=String(n.value[Pt]),Ie.textContent=Jt(Number(ye.value)),ye.addEventListener("input",()=>{n.set(Pt,Number(ye.value)),Ie.textContent=Jt(Number(ye.value))})}const Nt=C0("s-quality"),Rt=()=>Nt.querySelectorAll("button").forEach(Pt=>Pt.classList.toggle("on",Pt.dataset.q===n.value.quality));Rt(),Nt.querySelectorAll("button").forEach(Pt=>Pt.addEventListener("click",()=>{const Jt=Pt.dataset.q;n.set("quality",Jt),a.setQuality(Cs[Jt]),A(),z(),Rt(),Ae(Cs[Jt].label)}));const Ft=C0("s-time");Ft.value=n.value.time,Ft.addEventListener("change",()=>{n.set("time",Ft.value),z()});const ne=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-coverage","coverage"],["t-grain","grain"]];for(const[Pt,Jt]of ne){const ye=C0(Pt);ye.checked=!!n.value[Jt],ye.addEventListener("change",()=>n.set(Jt,ye.checked))}n.on((Pt,Jt)=>{for(const[ye,Ie]of ne)Ie===Jt&&(C0(ye).checked=!!Pt[Ie]);Jt==="sound"&&(D.setEnabled(Pt.sound),Pt.sound&&D.start())});const te=C0("photo-views");for(const Pt of[...fl,...bc,...yd,...bd,...xd]){const Jt=document.createElement("button");Jt.innerHTML="<b>"+Pt.id+"</b>"+Pt.label,Jt.title=Pt.note+" ("+Pt.photo+")",Jt.addEventListener("click",()=>{oe("play"),Le();const ye=Object.keys(qn).find(Ie=>qn[Ie].views.includes(Pt));ye===e?C(Pt):s0(ye,()=>C(Pt))}),te.appendChild(Jt)}const re=C0("t-compare");re.addEventListener("change",()=>C0("compare").hidden=!re.checked);const me=()=>{a.render(l,m,{time:performance.now()/1e3,dt:1/60});const Pt=r.toDataURL("image/jpeg",.92),Jt=document.createElement("a"),ye=new Date,Ie=ge=>String(ge).padStart(2,"0");Jt.download="villacana-"+ye.getFullYear()+"-"+Ie(ye.getMonth()+1)+"-"+Ie(ye.getDate())+"T"+Ie(ye.getHours())+"-"+Ie(ye.getMinutes())+"-"+Ie(ye.getSeconds())+".jpg",Jt.href=Pt,Jt.click(),Ae("Still saved")};C0("btn-save").addEventListener("click",me);const le=()=>{ft.clear(),Ot=!1,Ct.id=jt.id=-1,Ct.x=Ct.y=bt.lookDX=bt.lookDY=0,it.style.transform=""},he=t.hud&&G3(()=>{if(We||$t!=null&&$t.isBusy()||N!=="play"&&N!=="pause")return;const Pt=N;if(le(),T.speed){const{x:Jt,y:ye,z:Ie,yaw:ge,pitch:ke}=T;T.teleport(Jt,Ie,0,0),Object.assign(T,{y:ye,yaw:ge,pitch:ke,speed:0})}return oe("map"),()=>oe(Pt)});t.hud&&($t=S3({source:"afterlight",scene:l,camera:m,canvas:r,ignoreObject:u.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(_3(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(Vl(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:le,draw:()=>a.render(l,m,{time:performance.now()/1e3,dt:1/60}),onBusyChange:Pt=>{Pt&&document.pointerLockElement&&document.exitPointerLock()}}),$t.setEnabled(N==="play")),window.addEventListener("resize",A);const Re=C0("veil");let We=!1,Zt=0;const we=Pt=>new Promise(Jt=>setTimeout(Jt,Pt)),o0=async(Pt,Jt)=>{if(!We){We=!0,Zt=performance.now(),Re.textContent=Pt,Re.classList.add("on");try{await we(200),await Jt()}finally{We=!1,Re.classList.remove("on")}}},s0=(Pt,Jt,ye)=>o0(I[Pt]?"":"Opening "+qn[Pt].name,async()=>{let Ie;try{const ge=!I[Pt];Ie=await _(Pt),ge&&D.add(Ie.emitters)}catch(ge){console.warn("Could not open "+Pt,ge),ye==null||ye(),Ae("Could not open "+qn[Pt].name+". Check your connection");return}l.remove(G.group),l.add(Ie.group),G=Ie,e=Pt,W=s(),p=!1,h=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(G.airs),z(),Jt(),R(!0),T.apply(m,0,0),await d.compileAsync(l,m),d.shadowMap.needsUpdate=!0}),m0=(Pt,Jt)=>T.teleport(Pt,Jt,T.yaw*180/Math.PI,T.pitch*180/Math.PI),ae=()=>{if(We)return;const Pt=B6(e,T.x,T.z);Pt&&s0(Pt.to,()=>m0(...Pt.spot),()=>m0(...Pt.back))};let fe=performance.now(),Ee=0,Pe=0,Ge=0,_e=0,Te="",Ce=0;const He={camera:m,pipeline:a,scene:l,store:n,player:T,frames:0,fps:0,openPanel:Qt,goHero:C,updateSections:R,get world(){return G},get region(){return e},get moving(){return We},builds:()=>I};window.__pilot=He;const Ne=Pt=>{const Jt=Math.min(.1,(Pt-fe)/1e3);if(fe=Pt,N==="map"||We&&Re.classList.contains("on")&&Pt-Zt>200){requestAnimationFrame(Ne);return}const ye=Pt/1e3;u0.uTime.value=ye;const Ie=n.value;if(u0.uBounce.value+=((Ie.bounce?1:0)-u0.uBounce.value)*Math.min(1,Jt*6),i.intensity=Ie.flashlight?14:0,We)T.speed=0;else if(N==="play"&&!tt){const ge=ke=>ft.has(ke)?1:0;bt.move.set(ge("KeyD")-ge("KeyA")+Ct.x,ge("KeyW")+ge("ArrowUp")-ge("KeyS")-ge("ArrowDown")-Ct.y),bt.lookDX+=(ge("ArrowRight")-ge("ArrowLeft"))*Jt*1.8,bt.run=ft.has("ShiftLeft")||ft.has("ShiftRight")||Tt||Math.hypot(Ct.x,Ct.y)>.95,bt.crouch=Wt,T.update(Jt,bt,Ie.motion),ae()}else N==="title"&&(bt.lookDX=Math.sin(ye*.15)*6e-4,bt.lookDY=0,bt.move.set(0,0),T.update(Jt,bt,Ie.motion));if(bt.lookDX=0,bt.lookDY=0,T.apply(m,tt?0:Ie.motion,ye),R(),u.follow(m),D.update(m.position.x,m.position.y,m.position.z,T.yaw,G.coverAt(T.x,T.z),ye),he&&he(Ie.coverage===!0&&N!=="title",T.x,T.z),N==="play"&&t.hud){const ge=qn[e].place??U6(T.x,T.z);ge!==Te&&(Te=ge,Ce=ye,C0("place").textContent=ge),C0("place").style.opacity=ye-Ce<3.5?"1":"0"}G.motes.group.visible=Ie.shafts,G.motes.bind(v,a.height/(2*Math.tan(m.fov*Math.PI/360))),a.render(l,m,{time:ye,dt:Jt}),Ee++,_e++,Ge+=Jt,Ge>1&&(Pe=_e/Ge,_e=0,Ge=0),He.frames=Ee,He.fps=Math.round(Pe),requestAnimationFrame(Ne)};T.onStep=Pt=>D.step(G.surfaceAt(T.x,T.z),Pt,bt.crouch),requestAnimationFrame(Ne)}O6().catch(t=>el(String(t&&t.message?t.message:t)));export{Ue as M,wd as a,A6 as b,q6 as c,T1 as d,Sh as e,y6 as f,g6 as g,s8 as l,Yt as m,Ic as p,Kt as r,N0 as x};
