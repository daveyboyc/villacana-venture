const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DS9Vcfzw.js","./materials-DZcirYF4.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BVWFOnb9.js","./middle_pool-BDFqw3q0.js","./geom-nXPzhRTs.js","./materials-DJCIB6ql.js","./slice-buildings-DmoWX_5L.js","./main-pool-lawn-BBuc5OkQ.js","./silvia-paving-DPrsZBep.js","./notes-tool-BF9NIbAR.js","./notes-export-BFSnyJ-K.js","./play-notes-store-C9-3gUoS.js","./notes-tool-C438SVc1.css","./catalog-D_oKMJO7.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-CaO9T6cA.js","./index-YD9m4ap6.js","./ground_plan_main_pool-DdH2ODlo.js","./dali_car_park_details-2U1gmpIx.js"])))=>i.map(i=>d[i]);
var xd=Object.defineProperty;var bd=(t,o,e)=>o in t?xd(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var Ae=(t,o,e)=>bd(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as E1,N as Zi,O as z0,P as r0,Q as pt,R as we,S as Zo,T as G1,U as L2,s as yd,V as B0,W as hs,X as xn,Y as xo,K as Ka,Z as Md,$ as Ma,a0 as mo,a1 as Z1,a2 as Vr,a3 as kd,a4 as zd,a5 as Ki,a6 as Vo,a7 as Yn,m as Va,a8 as Qs,a9 as Ji,n as lo,aa as R2,ab as ro,ac as x1,ad as U0,ae as Sd,af as Pd,ag as Mt,ah as ka,ai as us,aj as wo,ak as Qi,al as Cc,am as T1,an as Mi,ao as cn,ap as C2,aq as Os,ar as Br,as as Ad,at as ki,au as zi,av as Id,aw as _d,ax as $r,ay as Ed,az as Si,aA as Ur,aB as nn,t as Gd}from"./middle_pool-BDFqw3q0.js";import{C as ge,V as fs,a as at,D as Td,R as tl,H as vc,B as uo,F as P0,O as jd,S as el,M as l0,b as ol,W as F2,L as V1,c as L0,d as H0,U as Pi,A as qd,e as Dd,f as Wd,N as Ld,g as Rd,P as Cd,h as Fd,i as Nd,I as zs,j as Vd,k as Bd,l as $d,m as Ud,n as Kn,o as N2,p as V2,q as Od,r as Hd,s as jo,G as Ao,t as K1,u as Fe,v as El,w as sl,x as Ws,Q as Es,y as dn,z as Yd,E as Xd,J as nl,K as Lo,T as jn,X as Or,Y as ks,Z as Hr,_ as wc,$ as fa,a0 as Zd,a1 as Gl,a2 as Yr,a3 as ts,a4 as Kd,a5 as B2,a6 as Tl,a7 as kn,a8 as jl,a9 as mn,aa as $2,ab as Jd,ac as Qd,ad as t3,ae as e3,af as o3,ag as s3}from"./materials-DZcirYF4.js";import{a as U2}from"./asset-DmZE65Zp.js";import{c as ko,d as ln,a as ss,b as xc,t as n3,e as va,p as a3,f as Fc,g as Cn,l as ql,h as r3,i as qr,m as c3}from"./notes-tool-BF9NIbAR.js";import{b as i3}from"./play-notes-store-C9-3gUoS.js";import{m as l3,r as h3,b as Dl,a as d3}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-BFSnyJ-K.js";async function f3(){const[t,o,e]=await Promise.all([fetch(U2("/scorecard.json")).then(async r=>{if(!r.ok)throw new Error(r.statusText);return await r.json()}),E1(()=>import("./snapshot-B6mD4RsG.js"),[],import.meta.url),E1(()=>import("./status-BoG2QVul.js"),[],import.meta.url)]),n=t.grid;if(!(n!=null&&n.rows)||!n.areas||!(n.step>0))throw new Error("Missing area grid");if(!Array.isArray(o.areas))throw new Error("Missing coverage records");return{grid:n,areas:o.areas,status:e}}const Wl={orange:"! Passable with defect",lock:"🔒 Restricted",blue:"◆ Richer than Base",yellow:"● Base complete",unknown:"? Unverified"};function p3(t){const o=document.getElementById("area-status"),e=document.getElementById("area-name"),n=document.getElementById("area-evidence"),r=document.querySelector("#area-map"),s=document.querySelector("#area-access"),a=document.querySelector("#area-finish");document.getElementById("area-close").onclick=()=>r.close();for(const c of[s,a])c.onclick=f=>{if(!c.href||f.ctrlKey||f.metaKey||f.shiftKey||f.altKey)return;f.preventDefault();const g=t();if(!g)return;const d=document.createElement("iframe");d.title="Resort coverage map",d.src=c.href,r.append(d);const v=b=>{var M;b.origin===location.origin&&b.source===d.contentWindow&&((M=b.data)==null?void 0:M.type)==="coverage-close"&&r.close()};window.addEventListener("message",v),r.onclose=()=>{window.removeEventListener("message",v),d.remove(),g(),c.focus({preventScroll:!0})},r.showModal()};let h,i=!1,p=NaN,u=NaN,m;function l(c,f){const g=h==null?void 0:h.areas.find(b=>b.area===c);e.textContent=c?c.replaceAll("-"," ").replace(/\b\w/g,b=>b.toUpperCase()).replace("Dali","Dalí"):"Unknown area",n.textContent=f;const d=g&&h?h.status.accessStatus(g):"unknown",v=g&&h?h.status.finishStatus(g):"unknown";s.textContent="Access "+(d==="green"?"✓ Reached and returned":d==="red"?"× Blocked or disconnected":Wl[d]),a.textContent="Finish "+(v==="green"?"✓ Elena approved":v==="red"?"× Missing or incorrect":Wl[v]),g?(s.href="./coverage.html?layer=access#"+encodeURIComponent(c),a.href="./coverage.html?layer=finish#"+encodeURIComponent(c)):(s.removeAttribute("href"),a.removeAttribute("href"))}return(c,f,g)=>{var k;if(!c){o.hidden||(o.hidden=!0,p=u=NaN);return}if(o.hidden&&(o.hidden=!1,!h&&!i&&(i=!0,l("","Loading…"),f3().then(z=>{h=z}).catch(()=>l("","Data unavailable")).finally(()=>{i=!1}))),!h)return;const d=h.grid,v=f-d.x0,b=g-d.z0;if(v>=p*d.step-.25&&v<(p+1)*d.step+.25&&b>=u*d.step-.25&&b<(u+1)*d.step+.25)return;p=Math.floor(v/d.step),u=Math.floor(b/d.step);const M=p>=0&&p<d.nx&&u>=0&&u<d.nz?(k=d.rows[u])==null?void 0:k[p]:void 0,S=M&&M!=="."?d.areas[M.charCodeAt(0)-97]??"":"";S!==m&&(m=S,l(S,h.status.current?"":"Stale evidence"))}}const rs={axis:Zi.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},G0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:z0.end,stoneFrom:z0.across[0]}},Ll={along:8*G0.ramp.pitch-G0.gate,across:2*G0.ramp.pitch-(G0.ramp.crossPhase+1.5*G0.ramp.pitch)},fe=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Rl,apron:Nc,lane:Vc}=rs,O2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Rl.along.map(fe)}));
  vec2 d = p - vec2(${Rl.origin.map(fe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${fe(rs.crossing)};
  pitch = apron ? ${fe(Nc.pitch)} : ${fe(Vc.pitch)};
  edge = (apron ? ${fe(Nc.edge)} : ${fe(Vc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${fe(rs.slot)} : ${fe(rs.crossing)}),
              w.y + (apron ? ${fe(Nc.crossPhase)} : ${fe(Vc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${fe(rs.slot)}) < ${fe(rs.slotHalfBand)}
      || abs(w.x-${fe(rs.crossing)}) < ${fe(rs.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Cl,ramp:u3,porch:Fl}=G0,m3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${fe(Cl.phase)},0.);
  vec2 landing = (p + vec2(${fe(Ll.along)},${fe(Ll.across)}))
                  * (${fe(Cl.pitch)}/${fe(u3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${fe(Fl.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${fe(Fl.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,bc=`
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
`,Vs=r0(rs.axis.origin,rs.axis.along),ps=(t,o)=>we(Vs,t,o),k0=(t,o)=>pt(Vs,t,o),H2=30,g3=r0(ko.foot,[ko.toward[0]-ko.foot[0],ko.toward[1]-ko.foot[1]]),al=t=>pt(g3,H2,-t),yc=ps(...al(0))[0],Ja=[[2,.85],[6.4,.95],[rs.slot,.57],[rs.crossing,.57],[yc,.6]];function Ba(t){for(let o=1;o<Ja.length;o++){const[e,n]=Ja[o-1],[r,s]=Ja[o];if(t<=r)return n+(s-n)*Math.max(0,(t-e)/(r-e))}return .6}function v3(t,o){const[e,n]=ps(t,o);return e>=2&&e<yc&&Math.abs(n)<1.15?Ba(e):void 0}function w3(t,o){const[e,n]=ps(t,o);return e>=2.2&&e<yc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Ai(t,o){const[e,n]=ps(t,o);return e<25.6&&Math.abs(n)<2.3}function x3(t,o){const[e,n]=ps(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function b3(t,o){const[e,n]=ps(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function os(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const Fn={x:-170.47,z:63.99,turn:-45,soil:.6};function Y2(){const t=Zi.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const X2=-.54,vs=t=>t+X2,Ro={x0:-125,x1:36,z0:-86,z1:103},y3={x0:-124,x1:-14,z0:-84,z1:52},M3={x0:-56,x1:36,z0:4,z1:104},[Xr,j1]=Zo.wall.points,b1=Math.hypot(j1[0]-Xr[0],j1[1]-Xr[1]),ds=r0(j1,[j1[0]-Xr[0],j1[1]-Xr[1]]);function io(t,o){return pt(ds,t,-o)}function B1(t,o){const[e,n]=we(ds,t,o);return[e,-n]}const Bc=G1.frame.origin,Nl=G1.frame.toward,Xn=r0(Bc,[Nl[0]-Bc[0],Nl[1]-Bc[1]]);function gn(t,o){return pt(Xn,t,o)}function k3(t,o){return we(Xn,t,o)}const Mc=t=>{const o=L2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Qa=L2.mainParkingRing,Zr=Mc("picasso"),$1=Mc("picasso-beach-lane"),Bn=Mc("picasso-access"),Kr=Mc("bolivia"),q1=$1[0],Jr=$1[$1.length-1],$a=Math.hypot(Jr[0]-q1[0],Jr[1]-q1[1]),Ua=r0(q1,[Jr[0]-q1[0],Jr[1]-q1[1]]);function Fs(t,o){return pt(Ua,t,-o)}function Z2(t,o){const[e,n]=we(Ua,t,o);return[e,-n]}const t1=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Ys=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],Qr=Zo.island.centre,K2=Zo.island.radius,Vl=Math.atan2(-Xn.cz,-Xn.cx),Bl=Math.atan2(-ds.az,-ds.ax),[$c,$l]=Zo.centreRow.points,Ii=r0($c,[$l[0]-$c[0],$l[1]-$c[1]]),z3=Math.atan2(Ii.az,Ii.ax),[Uc,Ul]=Zo.southRow.points,S3=r0(Uc,[Ul[0]-Uc[0],Ul[1]-Uc[1]]),J2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=gn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Vl,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=gn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Vl,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,r]=pt(Ii,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:r,angle:z3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Bl,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Bl,length:3.9,width:1.72,height:1.46,seed:.78}],U1=ln.centreRowPalms.items.map(t=>t.at),P3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],A3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],I3=ss.parterre.corners,_i=xn.mouth.bollard;function At(t,o){let e=yd(t,o)+X2;const[n,r]=ps(t,o);if(n>=122&&n<=130&&Math.abs(r)<=4){const s=xo((128-n)/5,0,1);e=e+(-.27-e)*s*xo((4-Math.abs(r))/1.5,0,1)}return e}function _3(t,o){const[e,n]=ps(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Ro.x0&&t<=Ro.x1&&o>=Ro.z0&&o<=Ro.z1&&(B0(t,o,Qa)||B0(t,o,t1)||B0(t,o,Ys)||hs(t,o,Bn)<=5.5||hs(t,o,Zr)<=7.5||hs(t,o,$1)<=6.5||hs(t,o,Kr)<=6))}function E3(t,o){if(!_3(t,o))return;let e=At(t,o);const[n,r]=B1(t,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,i=n>=14?2.6:1.65;r>=h&&r<=i&&(e+=.12*xo((27-n)/2.2,0,1))}const[s,a]=Z2(t,o);if(s>=0&&s<=$a&&a>=-2.95&&a<=-1.65&&(e+=.12),B0(t,o,Ys)){const[,h]=we(S3,t,o);if(h>=1.95&&h<=3.25)e+=.28*xo((h-1.95)/1.3,0,1);else if(h>3.25){const i=xo((h-3.25)/2.4,0,1);e+=.28*(1-i)+.02*i}}return e}function G3(t,o,e=.28){for(const n of J2){const r=t-n.x,s=o-n.z,a=Math.cos(n.angle),h=Math.sin(n.angle),i=r*a+s*h,p=-r*h+s*a;if(Math.abs(i)<n.length*.5+e&&Math.abs(p)<n.width*.5+e)return!0}return!1}function T3(t,o){if(t<Ro.x0||t>Ro.x1||o<Ro.z0||o>Ro.z1)return!1;let e=!1;const[n,r]=ps(t,o);n>=122.3&&n<=141.5&&Math.abs(r)<(n<134?.68:1.55)&&(e=!0),!e&&hs(t,o,Bn)<=.85&&(e=!0),!e&&(B0(t,o,Qa)||B0(t,o,t1))&&(e=!0),!e&&B0(t,o,Ys)&&(e=!0),!e&&(hs(t,o,Kr)<=2.3||hs(t,o,Zr)<=2.75)&&(e=!0);const[s,a]=Z2(t,o);if(!e&&s>=-1.5&&s<=$a+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[h,i]=B1(t,o);if(h>=-b1-.25&&h<=.35&&Math.abs(i)<.45)return!1;const[p,u]=k3(t,o);if(!(p>=74.7&&p<=78.3)&&p>=.5&&p<=105.5&&Math.abs(u-3.2)<.42||Math.hypot(t-Qr[0],o-Qr[1])<K2+.35)return!1;for(const[l,c]of U1)if(Math.hypot(t-l,o-c)<.85)return!1;if(B0(t,o,P3)||B0(t,o,A3)||B0(t,o,I3)||G3(t,o))return!1;for(const[l,c]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-l,g=o-c,d=f*ds.ax+g*ds.az,v=-f*ds.az+g*ds.ax;if(Math.abs(d)<.78+.28&&Math.abs(v)<.56+.28)return!1}return!(Math.hypot(t-_i[0],o-_i[1])<.48)}const D1=93.6,y1=D1-xc.end,M0=-.27,M1=-xc.across[0],ha=xc.risers.map(t=>D1-t),Oa=71.7,e1=123;function Ca(t,o){return o<M1?M0*ha.filter(e=>t>e).length/ha.length:M0*xo((t-y1)/xc.end,0,1)}function j3(t,o){const[e,n]=ps(t,o);return e>=Oa&&e<=e1&&Math.abs(n)<=.95?Ca(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?M0:E3(t,o)}function q3(t,o){const[e,n]=ps(t,o);return e>=64&&e<=e1+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||T3(t,o)}function Oc(t,o){const[e,n]=k0(t,o);return{x:e,z:n}}const D3=[[26,-.45,1.5],[29.7,-.45,1.5]],qn=r0(Ka.center,Ka.forward),vn=(t,o)=>pt(qn,t,o),Q2=(t,o)=>we(qn,t,o),{beds:W3,openings:L3,doorway:Hc,paving:Ei}=Md,Gi=[...Ei.sections,...D3],o1=Gi.slice(1).flatMap(([t,o,e],n)=>{const[r,s,a]=Gi[n];return r<t?[{a:r,b:t,l:s,r:o,t:a,s:e}]:[]});function Ol(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=Q2(t,o),r=.23;if(e<-7.6||e>Gi.at(-1)[0]-r)return!1;if(e<.35)return Math.abs(n)<Ka.opening/2-r;const s=o1.find(h=>e<=h.b),a=(e-s.a)/(s.b-s.a);return n>s.l+(s.r-s.l)*a+r&&n<s.t+(s.s-s.t)*a-r}const th=L3.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],r=e[1]-o[1],s=r0(o,[n,r]);return{...t,frame:s,mid:Math.hypot(n,r)*t.at}}),bo=r0([...G0.origin],[...G0.along]),fo=G0.end,k1=[0,10,18,20.78,22.212226,23.61,29.5,fo],es=t=>-.88552083*Math.max(0,(t-29.5)/(fo-29.5)),O1=-2.1,hr=t=>(O1+es(t)-1.081)/2,tn=(t,o=0)=>pt(bo,t,o+es(t)),Yc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(G0.gate-G0.ramp.end)/13.2];function W0(t){const o=Math.max(1,k1.findIndex(e=>e>=t));return Yc[o-1]+(Yc[o]-Yc[o-1])*(t-k1[o-1])/(k1[o]-k1[o-1])}function kc(t,o){const[e,n]=we(bo,t,o);return[e,n-es(e)]}function R3(t,o){const[e,n]=kc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=fo&&Math.abs(n)<=1)return W0(e)}function C3(t,o){const[e,n]=kc(t,o);if(!(e<-.5||e>fo||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>fo-.45?.61:.77)}const F3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([r,s])=>pt(bo,r,s)));function N3(t,o){const[e,n]=we(bo,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const V3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,r])=>{const[s,a]=tn(Number(o));return{id:"W2-"+t,label:String(r),photo:"IMG_"+t,x:s,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),B3=[{s:11.45,c:-2.34,y:2.29,nx:-bo.ax,nz:-bo.az},{s:26.68,c:1.04,y:2.03,nx:-bo.cx,nz:-bo.cz}].map(({s:t,c:o,y:e,nx:n,nz:r})=>{const[s,a]=pt(bo,t,o);return{x:s,y:e,z:a,nx:n,nz:r,w:.69,text:"CALLE EVA"}}),z1={x0:-186,x1:-117,z0:10,z1:126},$3={x0:-250,x1:-100,z0:-20,z1:140},U3=36.4552,O3=-5.05,[H3,Y3]=vn(-1.45,0),[X3,Z3]=vn(12,.14),rl=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-153.77,z:38.905,yaw:325,pitch:-8,fov:67,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...V3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Oc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Oc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Oc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:H3,z:Y3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:X3,z:Z3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function K3(t){if(!t)return null;const o=t.toUpperCase();return rl.find(e=>e.id===o)??null}const Rn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},dr={grain:.019,halo:.032,fringe:0,distort:.103},Hl={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,coverage:!1,grain:!0,tone:"filmic"};function J3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=r=>{const s=t.get(r);return s?Number(s):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Rn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const u1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function fr(){const t=new Td(new Uint16Array(4),1,1,1);return t.format=tl,t.type=vc,t.needsUpdate=!0,t}const p0={uTime:{value:0},uSunDir:{value:new at(0,1,0)},uSunColor:{value:new ge(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ge(.8,.6,.4)},uSkyZenith:{value:new ge(.1,.2,.4)},uSkyMid:{value:new ge(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ge(1,.5,.2)},uSkyGround:{value:new ge(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:fr()},uProbeB:{value:fr()},uProbeC:{value:fr()},uProbeD:{value:fr()},uProbeOrigin:{value:new at(0,0,0)},uProbeSize:{value:new at(1,1,1)},uProbeOn:{value:0},uPcss:{value:new fs(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new fs(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new fs(0,0,-100,1))},uGroundBounce:{value:new ge(.25,.14,.08)},uSkyWarm:{value:0}},cl=new uo;cl.setAttribute("position",new P0([-1,-1,0,3,-1,0,-1,3,0],3));cl.setAttribute("uv",new P0([0,0,2,0,0,2],2));const Q3="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",J1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,t5=new jd(-1,1,1,-1,0,1),eh=new el,il=new l0(cl,void 0);il.frustumCulled=!1;eh.add(il);function $s(t,o,e={}){return new ol({vertexShader:Q3,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Us(t,o,e){il.material=o,t.setRenderTarget(e),t.render(eh,t5)}function en(t,o,e={}){return new F2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:vc,format:tl,minFilter:V1,magFilter:V1,depthBuffer:!1,generateMipmaps:!1,...e})}const e5=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${J1}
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
}`,o5=`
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
}`;class s5{constructor(o,e){Ae(this,"rt");Ae(this,"tmp");Ae(this,"gtao");Ae(this,"blur");Ae(this,"frame",0);this.rt=en(o,e,{type:Pi}),this.tmp=en(o,e,{type:Pi}),this.gtao=$s(e5,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new H0},uProj:{value:new H0},uRes:{value:new L0(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=$s(o5,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new L0(1/o,1/e)},uProjInv:{value:new H0}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,r){const s=this.gtao.uniforms;s.tDepth.value=n,s.tG.value=r,s.uProjInv.value.copy(e.projectionMatrixInverse),s.uProj.value.copy(e.projectionMatrix),s.uFrame.value=this.frame++%16,Us(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Us(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const n5=`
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
}`,a5=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class r5{constructor(o,e){Ae(this,"down",[]);Ae(this,"up",[]);Ae(this,"downMat");Ae(this,"upMat");Ae(this,"levels",5);this.downMat=$s(n5,{tSrc:{value:null},uTexel:{value:new L0},uClamp:{value:40}}),this.upMat=$s(a5,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new L0},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const r=Math.pow(2,n+1);this.down.push(en(o/r,e/r)),this.up.push(en(o/r,e/r))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,r){let s=e,a=n,h=r;for(let m=0;m<this.levels;m++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/a,1/h),Us(o,this.downMat,this.down[m]),s=this.down[m].texture,a=this.down[m].width,h=this.down[m].height;let i=this.down[this.levels-1].texture,p=this.down[this.levels-1].width,u=this.down[this.levels-1].height;for(let m=this.levels-1;m>=0;m--)this.upMat.uniforms.tLow.value=i,this.upMat.uniforms.tHigh.value=this.down[m].texture,this.upMat.uniforms.uTexel.value.set(1/p,1/u),this.upMat.uniforms.uMix.value=m===this.levels-1?0:.85,Us(o,this.upMat,this.up[m]),i=this.up[m].texture,p=this.up[m].width,u=this.up[m].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const c5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${J1}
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
}`,i5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${J1}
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
}`,l5=`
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
}`;class h5{constructor(o,e){Ae(this,"merged");Ae(this,"ldr");Ae(this,"fxaa");Ae(this,"merge");Ae(this,"comp");this.merged=en(o,e,{generateMipmaps:!0,minFilter:Dd}),this.ldr=en(o,e,{type:Pi}),this.fxaa=$s(l5,{tSrc:{value:null},uRes:{value:new L0(o,e)}}),this.merge=$s(c5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new H0},uShaftRes:{value:new L0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new fs(0,0,0,0)},uGRes:{value:new L0(o,e)}}),this.comp=$s(i5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new L0(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:dr.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:dr.halo},uFringe:{value:dr.fringe},uDistort:{value:dr.distort},uAutoExp:{value:1},uSunUV:{value:new at},uSunCol:{value:new ge},uFlare:{value:1},uGlare:{value:new at},uWarm:p0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,r){this.merge.uniforms.uHazeCol.value.set(o,e,n,r)}mergeInputs(o,e,n,r,s,a,h,i,p,u=!1){const m=this.merge.uniforms;m.tDepth.value=h??null,m.uLocalDaylight.value=!!(u&&h&&(i!=null&&i.isPerspectiveCamera)&&!(i instanceof qd)&&!o.xr.isPresenting),i&&m.uLocalDaylight.value&&m.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(i.matrixWorld).multiply(i.projectionMatrixInverse),i&&(m.uNear.value=i.near,m.uFar.value=i.far),p&&m.uShaftRes.value.copy(p),m.tColor.value=e,m.tG.value=n,m.tAO.value=r,m.tShaft.value=s,m.tSSR.value=a,m.uAO.value=r?1:0,m.uShaft.value=s?1:0,m.uSSR.value=a?1:0,Us(o,this.merge,this.merged)}finish(o,e,n,r,s){const a=this.comp.uniforms;a.uSunUV.value.copy(s.sunUV),a.uSunCol.value.copy(s.sunCol),a.uFlare.value=s.flare,s.glare?a.uGlare.value.copy(s.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=r,a.tG.value=s.gbuf,a.uCourt.value=s.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=s.ev,a.uBodycam.value=s.bodycam,a.uSharp.value=s.sharp,a.uGrain.value=s.grain,a.uTime.value=s.time,a.uTone.value=s.tone,a.uAutoExp.value=s.auto?1:0,Us(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Us(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const d5=`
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
}`;class f5{constructor(){Ae(this,"a",en(1,1));Ae(this,"b",en(1,1));Ae(this,"mat");Ae(this,"first",1);this.mat=$s(d5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new L0(1,1)}})}get texture(){return this.a.texture}render(o,e,n,r,s,a){const h=this.mat.uniforms;h.tColor.value=e,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(s,.1),h.uFirst.value=this.first,h.uSize.value.set(n,r),this.first=0,Us(o,this.mat,this.b);const i=this.a;this.a=this.b,this.b=i}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const ao={segments:24,rectangles:8,mats:4,air:4};function s1(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Ia(t){return{value:Array.from({length:t},()=>new fs(0,0,0,0))}}function pr(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function p5(t){const o=pr(t,"section"),e=new Map;let n=0,r=0,s=0;for(const v of o.values()){e.set(v.id,pr(v.lanes,v.id+" lane")),pr(v.rectangles,v.id+" rectangle"),pr(v.mats,v.id+" mat");for(const b of v.lanes){if(b.pts.length<2)throw Error(`Empty lane ${v.id}/${b.id}`);n+=b.pts.length-1}r+=v.rectangles.length,s+=v.mats.length}s1("lane segments",n,ao.segments),s1("rectangles",r,ao.rectangles),s1("mats",s,ao.mats);const a=Ia(ao.segments),h=Ia(ao.segments),i=Ia(ao.rectangles),p=Ia(ao.rectangles),u=Ia(ao.rectangles),m=Ia(ao.mats),l={value:new fs(0,0,0,0)};let c=0,f=0,g=0;for(const v of o.values()){const b=e.get(v.id);for(const M of[...b.keys()].sort()){const S=b.get(M);let k=0;for(let z=1;z<S.pts.length;z++){const[w,x]=S.pts[z-1],[P,A]=S.pts[z],G=Math.hypot(P-w,A-x);if(!(G>0&&Number.isFinite(G)&&S.hw>0))throw Error(`Invalid segment ${v.id}/${M}/${z-1}`);a.value[c].set(w,x,P,A),h.value[c++].set(S.hw,S.front,k,S.kind),k+=G}}for(const M of v.rectangles)i.value[f].set(M.f.ox,M.f.oz,M.f.ax,M.f.az),p.value[f].set(M.a0,M.a1,M.c0,M.c1),u.value[f++].set(M.kind,M.y,0,0);for(const M of v.mats)m.value[g].set(M.x,M.z,M.along,M.angle),l.value.setComponent(g++,M.across)}function d(v,b,M){var k,z;const S=(z=(k=e.get(v))==null?void 0:k.get(b))==null?void 0:z.pts;if(!(S!=null&&S[M])||!S[M+1])throw Error(`Missing paving axis ${v}/${b}/${M}`);return{value:new fs(...S[M],...S[M+1])}}return{segment:d,uniforms:{uLaneA:a,uLaneB:h,uRectA:i,uRectB:p,uRectC:u,uMatA:m,uMatAcross:l}}}const u5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${ao.air}]; uniform vec4 uAirB[${ao.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${J1}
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
}`;class m5{constructor(o,e,n,r){Ae(this,"rt");Ae(this,"mat");Ae(this,"frame",0);Ae(this,"invVP",new H0);s1("shaft air boxes",r.length,ao.air),this.rt=en(o,e);const s=Array.from({length:ao.air},()=>new fs),a=Array.from({length:ao.air},()=>new fs);r.forEach((h,i)=>{s[i].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[i].set(h.ax,h.az,h.density,h.height)}),this.mat=$s(u5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new H0},uCam:{value:new at},uSunDir:{value:new at},uSunColor:{value:new ge},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:s},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s,a){const h=r.shadow.map;if(!h)return!1;const i=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),i.tDepth.value=n,i.tShadow.value=h.texture,i.uShadowMat.value.copy(r.shadow.matrix),i.uCam.value.copy(e.position),i.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),i.uSunColor.value.copy(s),i.uFrame.value=this.frame++%32,i.uTime.value=performance.now()/1e3,i.uNear.value=e.near,i.uFar.value=e.far,i.uGain.value=a,i.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Us(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const g5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${J1}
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
}`;class v5{constructor(o,e,n){Ae(this,"rt");Ae(this,"mat");Ae(this,"frame",0);this.rt=en(o,e),this.mat=$s(g5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new H0},uProjInv:{value:new H0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=r,a.tG.value=s,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Us(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const w5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class x5{constructor(o,e){Ae(this,"renderer");Ae(this,"sceneRT");Ae(this,"width",2);Ae(this,"height",2);Ae(this,"preset",Rn.balanced);Ae(this,"caps");Ae(this,"ao",null);Ae(this,"shafts",null);Ae(this,"ssr",null);Ae(this,"bloom");Ae(this,"exposure",new f5);Ae(this,"comp");Ae(this,"debugMat",$s(w5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Ae(this,"airs",[]);Ae(this,"sun",null);Ae(this,"sunColor",new ge(1,1,1));Ae(this,"shaftGain",1);Ae(this,"flare",1);Ae(this,"glareWorld",null);Ae(this,"glareAmt",0);Ae(this,"glareV",new at);Ae(this,"hazeDensity",.03);Ae(this,"hazeScale",1.1);Ae(this,"preRender",[]);Ae(this,"debug",null);Ae(this,"fixedExposure",null);Ae(this,"viewEV",0);Ae(this,"sunUV",new at);Ae(this,"sunTmp",new at);Ae(this,"camera",null);Ae(this,"shaftResV",new L0(1,1));this.settings=e;const n=new Wd({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Ld,n.outputColorSpace=Rd,n.shadowMap.enabled=!0,n.shadowMap.type=Cd,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const r=n.getContext(),s=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:s,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const o=p0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,r=1){let s=o*n,a=e*n;const h=this.preset.maxPixels,i=Math.min(1,Math.sqrt(h/(s*a)))*r;s=Math.max(2,Math.round(s*i)),a=Math.max(2,Math.round(a*i)),!(s===this.width&&a===this.height&&this.sceneRT)&&(this.width=s,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(s,a,!1),this.build())}build(){var p,u,m,l;const o=this.width,e=this.height,n=this.preset,r=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=r,(p=this.sceneRT)==null||p.dispose();const s=new Fd(o,e);s.type=Nd,this.sceneRT=new F2(o,e,{type:vc,format:tl,count:2,samples:r,minFilter:V1,magFilter:V1,depthBuffer:!0,depthTexture:s,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((u=this.ao)==null||u.dispose(),this.ao=null,n.gtao!=="off"){const[c,f]=a(n.gtao==="half"?.5:1);this.ao=new s5(c,f)}(m=this.shafts)==null||m.dispose();const[h,i]=a(n.rayScale);if(this.shafts=new m5(h,i,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[c,f]=a(n.ssr==="half"?.5:1);this.ssr=new v5(c,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new r5(o,e),this.comp?this.comp.resize(o,e):this.comp=new h5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const r=this.renderer,s=this.settings();for(const l of this.preRender)l(r,o,e);this.camera=e,p0.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(o,e);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let p=null;this.ao&&s.ao&&(this.ao.render(r,e,a,i),p=this.ao.rt.texture);let u=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let m=null;this.ssr&&s.reflections&&(this.ssr.render(r,e,h,a,i),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,h,i,p,u,m,a,e,this.shaftRes(),this.courtEnabled(s)),this.finishFrom(this.comp.merged.texture,n,s),r.setRenderTarget(null)}finishFrom(o,e,n){const r=this.renderer;if(this.bloom.render(r,o,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const s=this.debugMat.uniforms;let a=o;s.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,s.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,s.uMode.value=2,s.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],s.uMode.value=2,s.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,s.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,s.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,s.uMode.value=2,s.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],s.uMode.value=2,s.uScale.value=.3),s.tSrc.value=a,Us(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const s=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=s.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new at(0,0,-1).applyQuaternion(this.camera.quaternion).dot(s)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const s=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new at(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(s.x)<.95&&Math.abs(s.y)<.95&&this.glareV.set(s.x*.5+.5,s.y*.5+.5,this.glareAmt)}this.comp.finish(r,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,r=this.settings();for(const m of this.preRender)m(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const s=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let i=null;this.ao&&r.ao&&(this.ao.render(n,e,s,h),i=this.ao.rt.texture);let p=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let u=null;return this.ssr&&r.reflections&&(this.ssr.render(n,e,a,s,h),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,i,p,u,s,e,this.shaftRes(),this.courtEnabled(r)),this.comp.merged.texture}}const Xs=Math.PI/180;function b5(t,o,e){const r=t.getTime()/864e5+24405875e-1-2451545,s=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*Xs,h=(s+1.915*Math.sin(a)+.02*Math.sin(2*a))*Xs,i=(23.439-4e-7*r)*Xs,p=Math.asin(Math.sin(i)*Math.sin(h)),u=Math.atan2(Math.cos(i)*Math.sin(h),Math.cos(h)),l=((280.46061837+360.98564736629*r)%360+e)*Xs-u,c=o*Xs,f=Math.sin(c)*Math.sin(p)+Math.cos(c)*Math.cos(p)*Math.cos(l),g=Math.asin(f),d=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(c)-Math.tan(p)*Math.cos(c))+Math.PI;return{elevation:g/Xs,azimuth:(d/Xs%360+360)%360}}function y5(t){const o=t.elevation*Xs,e=t.azimuth*Xs;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function M5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Xs)+.15*Math.pow(o+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),s=Math.max(...r);return[r[0]/s,r[1]/s,r[2]/s]}const k5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Ha={el:NaN,az:NaN},Nn={el:NaN,az:NaN};function Yl(t){const o=k5[t],e=b5(new Date(o.when),U3,O3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Nn.el)&&Number.isFinite(Nn.az)&&(e.elevation=Nn.el,e.azimuth=Nn.az),Number.isFinite(Ha.el)&&(e.elevation=Ha.el),Number.isFinite(Ha.az)&&(e.azimuth=Ha.az);const n=y5(e),r=new at(n[0],n[1],n[2]).normalize(),s=M5(t==="golden"?Math.min(e.elevation,p0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new ge(s[0],s[1],s[2]);return p0.uSunDir.value.copy(r),p0.uSunColor.value.copy(a),p0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),p0.uSkyHorizon.value.setRGB(...o.horizon),p0.uSkyMid.value.setRGB(...o.mid),p0.uSkyZenith.value.setRGB(...o.zenith),p0.uSkyGlow.value.setRGB(...o.glow),p0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:r,colour:a}}const z5=`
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
}`,S5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Xl=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${z5}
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
}`;function Zl(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?Xl:Xl.replace("layout(location = 1) out highp vec4 gNormal;","");return new ol({vertexShader:S5,fragmentShader:n,defines:e,uniforms:{uSunDir:p0.uSunDir,uSunColor:p0.uSunColor,uSkyHorizon:p0.uSkyHorizon,uSkyMid:p0.uSkyMid,uSkyGain:t?p0.uSkyGain:{value:1},uExpTex:p0.uExpTex,uSkyZenith:p0.uSkyZenith,uSkyGlow:p0.uSkyGlow,uSkyGround:p0.uSkyGround,uSkyWarm:p0.uSkyWarm,uDisc:{value:60}},side:Ud,depthWrite:!1,depthTest:!1,toneMapped:!1})}class P5{constructor(o){Ae(this,"dome");Ae(this,"cubeRT");Ae(this,"cubeCam");Ae(this,"capScene",new el);Ae(this,"pmrem");Ae(this,"envRT",null);this.renderer=o;const e=new zs(1,3);this.dome=new l0(e,Zl(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new l0(e,Zl(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Vd(128,{type:vc,generateMipmaps:!1}),this.cubeCam=new Bd(.1,10,this.cubeRT),this.pmrem=new $d(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ke{constructor(){Ae(this,"pos",[]);Ae(this,"nor",[]);Ae(this,"uv",[]);Ae(this,"idx",[]);Ae(this,"seeds",[]);Ae(this,"seed",0);Ae(this,"extra",{});Ae(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,r,s){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,r),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const i=this.extraSize[h],p=s&&s[h]?s[h]:new Array(i).fill(0);for(let u=0;u<i;u++)this.extra[h].push(p[u])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,r,s=0,a=0,h){const i=a1(o,e,r),p=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),u=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]),m=this.vertex(o,i,s,a,h),l=this.vertex(e,i,s+p,a,h),c=this.vertex(n,i,s+p,a+u,h),f=this.vertex(r,i,s,a+u,h);this.tri(m,l,c),this.tri(m,c,f)}quadUV(o,e,n,r,s,a,h,i){const p=a1(o,e,r),u=this.vertex(o,p,s[0],s[1]),m=this.vertex(e,p,a[0],a[1]),l=this.vertex(n,p,h[0],h[1]),c=this.vertex(r,p,i[0],i[1]);this.tri(u,m,l),this.tri(u,l,c)}box(o,e,n,r,s,a){this.quad([o,e,a],[r,e,a],[r,s,a],[o,s,a],o,e),this.quad([r,e,n],[o,e,n],[o,s,n],[r,s,n],-r,e),this.quad([r,e,a],[r,e,n],[r,s,n],[r,s,a],a,e),this.quad([o,e,n],[o,e,a],[o,s,a],[o,s,n],-n,e),this.quad([o,s,a],[r,s,a],[r,s,n],[o,s,n],o,-a),this.quad([o,e,n],[r,e,n],[r,e,a],[o,e,a],o,n)}obox(o,e,n,r,s,a,h,i){const p=-r,u=n,m=s/2,l=a/2,c=(M,S)=>[o+n*M+p*S,e+r*M+u*S],f=c(-m,-l),g=c(m,-l),d=c(m,l),v=c(-m,l),b=(M,S)=>this.quad([M[0],h,M[1]],[S[0],h,S[1]],[S[0],i,S[1]],[M[0],i,M[1]],0,h);b(g,f),b(d,g),b(v,d),b(f,v),this.quad([f[0],i,f[1]],[v[0],i,v[1]],[d[0],i,d[1]],[g[0],i,g[1]],0,0)}horizontal(o,e,n=!0,r,s=[]){const a=[...o];for(const l of s)a.push(...l);const h=o.map(l=>new L0(l[0],l[1])),i=s.map(l=>l.map(c=>new L0(c[0],c[1]))),p=Kn.triangulateShape(h,i),u=n?[0,1,0]:[0,-1,0],m=this.vertexCount;for(const l of a){const c=r?r(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],u,c[0],c[1])}for(const l of p){const c=a[l[0]],f=a[l[1]],g=a[l[2]];(f[0]-c[0])*(g[1]-c[1])-(f[1]-c[1])*(g[0]-c[0])<0===n?this.tri(m+l[0],m+l[1],m+l[2]):this.tri(m+l[0],m+l[2],m+l[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new uo;o.setAttribute("position",new P0(this.pos,3)),o.setAttribute("normal",new P0(this.nor,3)),o.setAttribute("uv",new P0(this.uv,2)),o.setAttribute("aSeed",new P0(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new P0(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new N2(this.idx,1):new V2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function a1(t,o,e){const n=o[0]-t[0],r=o[1]-t[1],s=o[2]-t[2],a=e[0]-t[0],h=e[1]-t[1],i=e[2]-t[2];let p=r*i-s*h,u=s*a-n*i,m=n*h-r*a;const l=Math.hypot(p,u,m)||1;return p/=l,u/=l,m/=l,[p,u,m]}const A5=`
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
`,I5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function ll(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=mo.awnings.find(c=>c.id===e),r=Z1.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,a]=t?[...n.wall].reverse():n.wall,h=a[0]-s[0],i=a[1]-s[1],p=Math.hypot(h,i),u=r+n.height+n.drop,m=t||o?n.depth:Math.min(1.85,n.depth),l=u-n.drop*m/n.depth;return{start:`vec2(${s.map(fe).join(",")})`,along:`vec2(${fe(h/p)},${fe(i/p)})`,width:fe(p),top:fe(u),reach:fe(m),lip:fe(l)}}const _a=ll(!0),Ea=ll(!1),Zs=ll(!1,!0),_5=`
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
`,E5=`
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
`;function Ue(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Od({...o,clearcoat:1}):new Hd(o);return e.shadowSide=jo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=p0.uTime,n.uniforms.uWind=p0.uWind,n.uniforms.uSunDir=p0.uSunDir,n.uniforms.uSunColor=p0.uSunColor,n.uniforms.uBounce=p0.uBounce,n.uniforms.uProbeOn=p0.uProbeOn,n.uniforms.uProbeA=p0.uProbeA,n.uniforms.uProbeB=p0.uProbeB,n.uniforms.uProbeC=p0.uProbeC,n.uniforms.uProbeD=p0.uProbeD,n.uniforms.uProbeOrigin=p0.uProbeOrigin,n.uniforms.uProbeSize=p0.uProbeSize,n.uniforms.uPcss=p0.uPcss,n.uniforms.uFlash=p0.uFlash,n.uniforms.uCoverA=p0.uCoverA,n.uniforms.uCoverB=p0.uCoverB,n.uniforms.uGroundBounce=p0.uGroundBounce,n.uniforms.uSkyWarm=p0.uSkyWarm,t.uniforms)for(const u of Object.keys(t.uniforms))n.uniforms[u]=t.uniforms[u];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${I5}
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
          }`));const r=t.key==="stucco"||t.key==="stuccoWarm",s=r||t.key==="painted"||t.key==="timberDark"?_5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${A5}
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
      #endif`);const h=t.key==="bark"?"ELENA_BARK":t.key==="brass"||t.key==="ironBlack"||t.key==="glass"?"ELENA_FITTING":t.key==="elena-grille-shutter"?"ELENA_SHUTTER":r?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="fronds"?"ELENA_YUCCA":t.key==="bracts"?"ELENA_FLOWER":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",p=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+E5;a=a.replace("#include <lights_fragment_maps>",h?`#define ${h}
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Yt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function fn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function y(t,o,e){return o+(e-o)*t()}function h0(t,o,e){const[n,r]=k0(t,o);return new at(n,e,r)}const F0=t=>[t.x,t.y,t.z];function Zt(t,o,e,n,r=n,s=6){const a=e.clone().sub(o).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new at(1,0,0):new at(0,1,0)).normalize(),i=a.clone().cross(h),p=u=>h.clone().multiplyScalar(Math.cos(u*2*Math.PI/s)).addScaledVector(i,Math.sin(u*2*Math.PI/s));for(let u=0;u<s;u++){const m=p(u),l=p(u+1);if(s>=6&&n>=.01)for(const[c,f,g]of[[o,n,-1],[e,r,1]]){const d=F0(a.clone().multiplyScalar(g)),v=t.vertex(F0(c),d,0,0),b=M=>t.vertex(F0(c.clone().addScaledVector(M,f)),d,M.dot(h)*f,M.dot(i)*f);t.tri(v,b(g>0?m:l),b(g>0?l:m))}t.quad(F0(o.clone().addScaledVector(m,n)),F0(o.clone().addScaledVector(l,n)),F0(e.clone().addScaledVector(l,r)),F0(e.clone().addScaledVector(m,r)))}}const Pn=(t,o,e)=>new at(o*Math.cos(t),e,o*Math.sin(t));function zc(t,o,e,n){function r(i,p,u){e(i,p,.005,.0015,3);const m=t()*.5;for(let l=0;l<11;l++){const c=l*2.4+p.x*.9,f=l%2===0||o>=.75,g=.06+t()*.085,d=.023+t()*.025,v=.035+t()*.086,b=.045+t()*.075,M=m+.18*t();f&&n(i.clone().lerp(p,l/10),c,g,d,v,b,M)}if(u&&t()<.34)for(let l=0;l<6;l++)n(p,l*1.047,.044,.03,.055+t()*.029,.025,u)}function s(i,p,u,m,l=0){for(let c=0;c<8;c++){const f=c*2.4+p,g=i.clone().add(Pn(f,m*.58,u*(.34+t()*.31)));e(i,g,.017,.006,5);for(let d=0;d<5;d++){const v=f+d*.91-1.82,b=g.clone().add(Pn(v,m*(.34+t()*.45),u*(.08+t()*.35)));r(g,b,l)}}}function a(i,p,u,m){e(i,p,.026,.017),e(p,u,.018,.009);for(let l=0;l<8;l++){const c=u.clone().lerp(p,t()**2),f=c.clone().add(Pn(2.4*l,.19+t()*.24,t()*.45-.12));e(c,f,.009,.004,4);for(let g=0;g<4;g++)r(f,f.clone().add(Pn(g*1.57,.12+t()*.15,t()*.43-.22)),m)}}function h(i,p,u){e(i,p,.133,.085,9);for(const m of u)e(p,m,.078,.051,9);for(let m=0;m<13;m++){const l=u[m%u.length],c=l.clone().add(Pn(m*2.4,.23+t()*.23,.04+t()*.2)),f=c.clone().add(Pn(m*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,c,.042,.03),e(c,f,.03,.013);for(let g=0;g<12;g++){const d=f.clone().add(Pn(g*2.4,.52,t()*.83-.31));e(f,d,.014,.004,4);for(let v=0;v<6;v++)r(d,d.clone().add(Pn(v,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:s,tree:h}}const Kl=new at(0,1,0),ur=(t,o,e)=>new at(o*Math.cos(t),e,o*Math.sin(t));function G5(t,o){const e=new Ao;e.name="W1-planting";let n=Yt(3090);const r=new Ke,s=new Ke,a=new Ke;function h(v){const[b,M]=ps(v.x,v.z);if(b<10.1){if(b<=8.5)return v;const z=b-8.5-.3*Math.tanh((b-8.5)/.3);return new at(v.x-Vs.ax*z,v.y,v.z-Vs.az*z)}const S=-M-1.55;if(S<=0)return v;const k=S-.3*Math.tanh(S/.3);return new at(v.x+Vs.cx*k,v.y,v.z+Vs.cz*k)}function i(v,b,M,S,k,z,w,x=2){const P=ur(b+Math.PI/2,1,0),A=ur(b,M,k);r.seed=w;const G=P.clone().multiplyScalar(8e-4);let j=[v.clone().sub(G),v,v.clone().add(G)];for(let I=1;I<=x;I++){const _=I/x,E=v.clone().addScaledVector(A,_).addScaledVector(Kl,-z*_*_),T=S*(.035+.965*Math.sin(_*Math.PI)**.64),R=E.clone().addScaledVector(Kl,-.24*T),q=[R.clone().addScaledVector(P,-T),E,R.clone().addScaledVector(P,T)];for(let W=0;W<2;W++)r.quadUV(F0(h(j[W])),F0(h(q[W])),F0(h(q[W+1])),F0(h(j[W+1])),[W/2,(I-1)/x],[W/2,_],[(W+1)/2,_],[(W+1)/2,(I-1)/x]);j=q}}const{climber:p,shrub:u,tree:m}=zc(()=>n(),o,(v,b,M,S,k)=>{if(Zt(s,h(v),h(b),Math.max(M,.007),Math.max(S,.0035),k),k===5&&v.y<.69)for(let z=1;z<=6;z++)i(v.clone().lerp(b,z/7),z*2.4+b.z,.118,.052,.095,.064,.29)},(v,b,M,S,k,z,w)=>{const x=w>.7?.93:v.y>1.55?1.57:1.17;i(v,b,M*x,S*x,k,z*x,w)});for(let v=11.82;v<25.6;v+=.245+n()*.1)u(h0(v,-1.31,.678),v,.59+.19*n(),.22);n=Yt(4094428816);for(const[v,b,M]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const S=h0(v,-1.76,.67);for(let k=-2;k<=2;k++){const z=S.clone().lerp(h0(v+k*.38,-1.68,.69+b),.62),w=h0(v+k*.43,-1.73+n()*.14,.67+b+n()*.37);p(S,z,w,M)}}n=Yt(3092);for(let v=-3;v<=3;v++)p(h0(28.25,-1.76,.68),h0(28.25+v*.18,-1.8,1.46),h0(28.25+v*.41,-1.69,1.87+.17*n()),.91);n=Yt(3685289768);for(const v of[19.13,23.93,24.33]){const b=h0(v,-1.4,1.43+n()*.35);Zt(s,h0(v+.09,-1.39,.67),b,.038,.023);for(let M=0;M<23;M++)i(b,M*2.4,.3+n()*.25,.078,.26+n()*.48,.14+M*.04,.735,8)}n=Yt(687629809);const l=h0(7.5,-2.03,2.36);Zt(a,h0(7.26,-1.85,1.37),l,.165,.121,9);for(let v=0;v<17;v++){const b=v*2.4,M=l.clone().add(ur(b,.48,.71-v*.056));Zt(s,l,M,.026,.015);for(let S=-8;S<=8;S++)i(M,b+S*.123,.69-.003*S*S,.047,.75-v*.044,.25+n()*.31,.33+n()*.29,4)}n=Yt(2770714907);for(let v=6.57;v<8.82;v+=.31)u(h0(v,-1.3,1.38),v,.19,.24,.81);n=Yt(724199201);const c=h0(11.84,-1.65,1.31);Zt(a,h0(11.82,-1.54,.684),h(c),.14,.109,9);for(let v=0;v<19;v++){const b=v*2.4,M=.63+.15*n(),S=.95-.032*v;let k=c;for(let z=1;z<=20;z++){const w=z/20,x=c.clone().add(ur(b,M*w,S*w-.38*w*w));if(Zt(s,h(k),h(x),.009,.007,3),z>=3)for(const P of[-1,1])i(x,b+P*1.12,.176*Math.sin(w*2.99),.011,.088,.045,.24);k=x}}n=Yt(1164211280);for(const v of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])u(h0(v,-1.53,.68),v,(v<14?1.51:.91)+.39*n(),.35,v<13?.81:.91);n=Yt(3090);for(const v of[12.03,12.57,13.07,13.62,14.07])u(h0(v,-1.43,.68),v,1.39+n()*.38,.29);n=Yt(1925033327);const f=h0(13.43,2.26,2.57);m(h0(13.75,2.33,0),f,[h0(13.04,2.37,3.15),h0(13.79,2.13,2.96),h0(13.39,1.76,3.34)]);const g=Ue({key:"W1-garden",translucency:!0,surface:`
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
}`});g.side=jo;const d=new l0(r.build(),g);d.name="W1-garden",d.castShadow=d.receiveShadow=!0,e.add(d);for(const[v,b,M]of[["W1-bark",s,t.bark],["W1-palmBark",a,t.palmBark]]){const S=new l0(b.build(),M);S.name=v,S.castShadow=S.receiveShadow=!0,e.add(S)}return e.userData.dispose=()=>{e.removeFromParent();for(const v of e.children)v instanceof l0&&v.geometry.dispose();g.dispose()},e}const tc=r0(k0(0,0),[22.77,45.73]),pa=(t,o=0)=>pt(tc,t,-o);function Dn(t,o){const[e,n]=we(tc,t,o);return[e,-n]}const Wn=t=>.85-.04*xo((t-2)/42,0,1),zn=[1.35,2.8],r1=zn[0]-.38,ec=t=>{const o=xo((1.56-t)/.56,0,1);return zn[0]-(zn[0]-r1)*o*o},oh=(t,o)=>W0(t)-.39*xo((o-1)/4.3,0,1);function T5(t,o){const[e,n]=Dn(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[r,s]=kc(t,o);if(r>=ec(s)&&r<=zn[1]&&s>=1&&s<=5.3)return oh(r,s);if(r<=0&&Math.abs(s)<=1)return Wn(e)}if(n<=1.85||ps(t,o)[0]<=2&&e<2)return Wn(e)}}function j5(t,o){const[e,n]=Dn(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,h]=ps(t,o);return a<2.35&&Math.abs(h)<.77}if(e<44)return!1;const[r,s]=kc(t,o);return r<=.05&&Math.abs(s)<.76||r>ec(s)+.2&&r<zn[1]-.2&&s>.65&&s<5.05}const bn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],q5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],hl=t=>zd.find(o=>o.id===t),O0=hl("north-pool-gateway-patio"),pn=hl("north-pool-gateway-planter"),$n=hl("north-pool-gateway-west-bed"),yo=O0.rise,Jl=O0.face.thickness,Xc=t=>(t.face.height??t.rise)+t.face.coping.height,Q1=Vr.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,S1=t=>Vo(t.outline)>0?1:-1,tr=(t,o)=>Ki(t,o),cs=kd(O0)[0],To=r0(cs.foot,cs.up),Is={r:.14,across:cs.width/2+.14,front:-.06,back:cs.run+.05},W1=O0.insetSteps[0],In=tr(O0,W1.edge),Ns={...W1,run:(W1.risers-1)*W1.tread,width:In.length},Dr=r0([(In.a[0]+In.b[0])/2-In.n[0]*Ns.run,(In.a[1]+In.b[1])/2-In.n[1]*Ns.run],In.n);function sh(t){const o=[];let e=-2;for(const n of[...t.planting.edges].sort((r,s)=>r-s)){const r=tr(t,n);n!==e+1&&o.push([r.a]),o[o.length-1].push(r.b),e=n}return o}function L1(t,o){const e=n=>{const[r,s]=t[n],[a,h]=t[n+1],i=Math.hypot(a-r,h-s);return[-(h-s)/i,(a-r)/i]};return t.map(([n,r],s)=>{const a=e(Math.max(0,s-1)),h=e(Math.min(t.length-2,s)),i=[a[0]+h[0],a[1]+h[1]],p=o*2/Math.max(i[0]**2+i[1]**2,.8);return[n+i[0]*p,r+i[1]*p]})}const D5=sh(O0).map(t=>{const{inset:o,depth:e}=O0.planting,n=S1(O0),r=.1,s=(p,u)=>{const m=Math.hypot(u[0]-p[0],u[1]-p[1]);return[p[0]+(u[0]-p[0])*r/m,p[1]+(u[1]-p[1])*r/m]},a=t[t.length-1];Math.hypot(a[0]-$n.outline[0][0],a[1]-$n.outline[0][1])<.002&&(t=[...t,$n.outline[1]]);const h=t.length,i=[s(t[0],t[1]),...t.slice(1,-1),s(t[h-1],t[h-2])];return[...L1(i,n*(o-e/2)),...L1(i,n*(o+e/2)).reverse()]}),Ti=mo.furniture.filter(t=>t.id.startsWith("station-"));mo.climbers.find(t=>t.id==="gateway-patio-climber");const oc=.14,Ya={length:1.8,width:.9},W5=mo.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),ji=n3.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=bn.find(a=>a.id===t.building).ring,e=o[t.edge],n=o[(t.edge+1)%o.length],r=r0(e,[n[0]-e[0],n[1]-e[1]]),s=Math.hypot(n[0]-e[0],n[1]-e[1]);return{p:e,q:n,frame:r,length:s,windows:t.parts.map(a=>({at:a.along,width:a.width??.95})),door:W5.find(a=>{const[h,i]=we(r,...a.at);return Math.abs(i)<.1&&h>0&&h<s})}}),qi=bn.find(t=>t.id==="6265201UF1366N_part1").ring,[,R1,H1]=qi,mr=r0(R1,[H1[0]-R1[0],H1[1]-R1[1]]),L5={frame:mr,width:we(mr,...H1)[0],depth:(we(mr,...qi[5])[1]+we(mr,...qi[6])[1])/2},nh=(t,o)=>Math.hypot(t[0]-R1[0],t[1]-R1[1])<.001&&Math.hypot(o[0]-H1[0],o[1]-H1[1])<.001,R5=O0.edges.flatMap((t,o)=>t.kind==="house"?[tr(O0,o)]:[]),ah=(t,o)=>nh(t,o)||R5.some(e=>Yn(...t,...e.a,...e.b)<.05&&Yn(...o,...e.a,...e.b)<.05),gr=[...O0.outline,...pn.outline,...$n.outline,...Q1].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),dl=(t,o)=>t>gr[0]-.5&&t<gr[2]+.5&&o>gr[1]-.5&&o<gr[3]+.5,Ql=Math.min(...Q1.map(t=>t[0]))-.3,C5=(t,o)=>dl(t,o)&&(B0(t,o,O0.outline)||B0(t,o,pn.outline)||B0(t,o,$n.outline)||B0(t,o,Q1)),rh=(t,o)=>{const[e,n]=we(Dr,t,o);return e>=0&&e<Ns.run&&Math.abs(n)<=Ns.width/2?e:void 0};function F5(t,o){if(!dl(t,o))return;const e=rh(t,o);if(e!==void 0)return yo*(Math.floor(e/Ns.tread)+1)/Ns.risers;if(!B0(t,o,O0.outline))return;const[n,r]=we(To,t,o);if(n>=0&&n<cs.run&&Math.abs(r)<=cs.width/2)return cs.riser*(Math.floor(n/cs.stair.tread+1e-9)+1);for(const{frame:s,door:a}of ji)if(a!=null&&a.step){const[h,i]=we(s,t,o),[p]=we(s,...a.at);if(i>-.36-oc&&Math.abs(h-p)<a.width/2+.1)return yo+a.step}return yo}const Ln=.2,N5=O0.edges.flatMap((t,o)=>{if(t.open||o===O0.openings[0].edge||o===W1.edge)return[];const{a:e,b:n,n:r}=tr(O0,o),s=t.kind==="house"?0:Jl/2;return[{a:[e[0]+r[0]*s,e[1]+r[1]*s],b:[n[0]+r[0]*s,n[1]+r[1]*s],r:(t.kind==="house"?.14+oc:Jl/2)+Ln}]}),V5={a:pt(To,Is.front+Is.r,Is.across),b:pt(To,Is.back,Is.across),r:Is.r+Ln},B5=[...N5,V5],Zc=(t,o,e,n)=>B0(t,o,e)||e.some((r,s)=>Yn(t,o,...r,...e[(s+1)%e.length])<n);function $5(t,o){if(!dl(t,o))return;const e=B0(t,o,O0.outline)||rh(t,o)!==void 0;if(Zc(t,o,$n.outline,Ln)||Zc(t,o,pn.outline,Ln)||B5.some(n=>Yn(t,o,...n.a,...n.b)<n.r))return!1;if(!e)return U5(t,o)?!0:void 0;if(D5.some(n=>Zc(t,o,n,Ln-.05)))return!1;for(const n of Ti){const[r,s]=we(r0(n.at,ch(n.turn??0)),t,o);if(n.kind==="dining-set"){if(Math.abs(r)<Ya.length/2+.1+Ln&&Math.abs(s)<Ya.width/2+.6+Ln)return!1}else if(Math.hypot(r,s)<.28+Ln)return!1}return!0}const ch=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],t2=tr(pn,35),U5=(t,o)=>B0(t,o,Q1)&&Yn(t,o,...t2.a,...t2.b)>1.2,hn=.5,ca=6.19;function O5(t,o){const e=[],n=([E,T],R)=>[E,R,T],r=(E,T,R)=>n(pt(t,E,T),R),s=(E,T,R)=>n(pt(o,E,T),R),a=Qs.steps.width/2,h=Qs.steps.risers[0],i=Qs.steps.end,p=Va.planter.ring,u=p.reduce((E,T,R)=>T[1]>p[E][1]?R:E,0),m=p.slice(u+1).map(E=>n(E,0)),l=m[0],c=m[m.length-1],f=r(h,-a,0),g=r(i,-a,hn),d=r(ca,-a,hn),v=r(ca,a,hn),b=s(z0.end,z0.across[1],hn),M=s(z0.end,1.05,hn),S=[-139.4,hn,99.8],k=[-141.1,0,99.8],z=r(ca+1.6,-a,0),w=(E,T,R,q)=>e.push([E,T,R],[E,R,q]);w(f,g,S,c);for(let E=1;E<m.length;E++)e.push([m[E],S,m[E-1]]);e.push([l,S,M]),w(g,d,k,S),e.push([d,z,k],[k,M,S]);const x=n(tn(fo,-1),W0(fo)),P=34.18,A=n(tn(P,-1),W0(P)),G=n(tn(P,-1.45),0);e.push([k,x,M],[k,G,x],[x,G,A]),w(l,M,b,s(.62,z0.across[1],0));const j=r(i,a,hn),I=r(ca,1.6,0);w(g,j,v,d),w(d,v,r(ca+1.6,a,0),z),w(j,v,I,r(h,a,0)),e.push([v,I,r(ca+1.6,a,0)]);const _=e.map(([E,T,R])=>{const q=T[0]-E[0],W=T[2]-E[2],C=R[0]-E[0],N=R[2]-E[2],V=q*N-W*C,B=T[1]-E[1],F=R[1]-E[1],H=(W*F-B*N)/V,K=(B*C-q*F)/V,dt=Math.hypot(H,1,K),mt=[H/dt,1/dt,K/dt];return{a:E,b:T,c:R,dx:q,dz:W,ex:C,ez:N,det:V,normal:mt}});return{height(E,T){if(!(E<-146||E>-135||T<87||T>102))for(const{a:R,b:q,c:W,dx:C,dz:N,ex:V,ez:B,det:F}of _){const H=((E-R[0])*B-(T-R[2])*V)/F,K=((T-R[2])*C-(E-R[0])*N)/F;if(H>=-1e-8&&K>=-1e-8&&H+K<=1+1e-8)return(1-H-K)*R[1]+H*q[1]+K*W[1]}},draw(E){for(const{a:T,b:R,c:q,det:W,normal:C}of _){const N=V=>E.vertex(V,C,V[0],V[2]);E.tri(N(T),N(W<0?R:q),N(W<0?q:R))}}}}const H5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],Y5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],fl=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],X5=q5;function e2(t){const[o,e,n,r]=Ji(t);return(s,a,h=0)=>{if(s<o-h||s>n+h||a<e-h||a>r+h)return!1;if(B0(s,a,t))return!0;if(h>0){for(let i=0,p=t.length-1;i<t.length;p=i++)if(Yn(s,a,...t[p],...t[i])<h)return!0}return!1}}function ih(t){const o=t.water,e=Kn.area(o.map(([r,s])=>new L0(r,s)));if(!Number.isFinite(e)||!e||o.some(([r,s],a)=>{const[h,i]=o[(a+1)%o.length],[p,u]=o[(a+2)%o.length];return h===r&&i===s||p===r&&u===s}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:e2(n),apron:e2(t.deck)}}const yn=ih({id:"north",centre:[-176.66,20.09],water:X5,deck:H5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Sc=ih({id:"middle",centre:[-128.57,91.95],water:Y5,deck:fl,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),Z5=yn.wet,K5=Sc.wet;function sc(t,o){return yn.apron(t,o)||Sc.apron(t,o)}function lh(t){function o(n,r){t.beginPath();for(const[s,a]of n)t.lineTo(s,a);t.closePath(),t.fillStyle=r,t.fill()}function e(n,r){t.strokeStyle=r,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function J5(t,{deck:o,water:e}){t.save();const{draw:n,edge:r}=lh(t);n(o,"#00ff00"),r(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let s=0;s<8;s++)r(.72+s*.03,"#00000e");t.restore()}let Kc;const hh=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function dh(){if(Kc)return Kc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:r}=lh(o);for(const[a,h,i,p]of[[0,-189,8,yn],[1024,-141,80,Sc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-h*e,-i*e),o.lineJoin="round",!a){const u=Vr.surfaces.find(m=>m.id==="north-pool-lawn");n(u.outline,"#004000");for(const m of Vr.surfaces)if(m.finish==="crazy-paving"){m.outline&&n(m.outline,"#400000");for(const l of m.lines??[]){o.beginPath();for(const[c,f]of l)o.lineTo(c,f);r(m.width,"#400000")}}}J5(o,p),o.restore()}const s=new K1(t);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=V1,Kc=s,s}const[Jc,o2]=lo.gateway.points,P1=r0(lo.lane.from,[lo.lane.to[0]-lo.lane.from[0],lo.lane.to[1]-lo.lane.from[1]]),C1=r0(Jc,[o2[0]-Jc[0],o2[1]-Jc[1]]),fh=-we(C1,P1.ox,P1.oz)[1]/(C1.cx*P1.ax+C1.cz*P1.az),qe=r0(pt(P1,fh,0),[C1.cx,C1.cz]),g0=r0(ko.foot,[ko.toward[0]-ko.foot[0],ko.toward[1]-ko.foot[1]]),b0=.6,Fo=ko.end,Yo=ko.risers,{foot:Qc,toward:s2}=Qs.steps,er=r0(Qc,[s2[0]-Qc[0],s2[1]-Qc[1]]),vo=r0(Ma.axis.origin,Ma.axis.along),wa={id:"elena-south",name:"Calle Elena (south)",pts:R2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},xs=r0(z0.foot,[z0.toward[0]-z0.foot[0],z0.toward[1]-z0.foot[1]]),ph=O5(er,xs),pl=15.8,n1=[-154.45,99.4],nc=pt(xs,pl,0),to=r0(n1,[nc[0]-n1[0],nc[1]-n1[1]]),is=Math.hypot(nc[0]-n1[0],nc[1]-n1[1]),uh={id:"eva-west",name:"Calle Eva",pts:[wa.pts[wa.pts.length-1],z0.foot,pt(xs,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},mh={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],n1],hw:.85,front:2.3,walk:[0,99],kind:2},ws=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[lo.lane.from,lo.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},wa,mh,uh],ke=r0(ro.frame.origin,ro.frame.along),ms=ro.frame.length,i0=ro.frame.halfWidth,He=ro.level.rise,wn=He+2.65,As=.087,Y1=.94,za=.94,c1=ro.doors.map(t=>{const o=Math.max(t.along,ro.level.rampLength+za+.26+t.width/2),e=t.width/2+.26+za/2;return{...t,along:o,bays:[o-e,o+e]}});function Di(t,o,e=0){return Math.abs(o)<=i0+Y1-e&&c1.some(n=>n.side*o>0&&n.bays.some(r=>Math.abs(r-t)<za/2-e))}const vr=x1.points.map(([t,o])=>we(ke,t,o)),eo={a0:ms,a1:(vr[0][0]+vr[1][0])/2,hw:Math.abs(vr[0][1]-vr[1][1])/2},Q5={a0:-1.6},zo={a0:eo.a1,a1:eo.a1+5,hw:1.7,path:.95},po=r0([-170.75,68.45],[.3,.954]),Ps=1.15,ls=7.4,N0=1.45,qs=b0+2.85,Wi=[-176.66,20.09],Li=[-128.57,91.95],tf=-.16,x0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Ho=[{id:"walk-apron",f:ke,a0:Q5.a0,a1:.02,c0:-i0,c1:i0,kind:1,y:0},{id:"walkway",f:ke,a0:0,a1:ms,c0:-i0,c1:i0,kind:2,y:He},{id:"walk-court",f:ke,a0:eo.a0,a1:eo.a1,c0:-eo.hw,c1:eo.hw,kind:2,y:He},{id:"miguel",f:po,a0:0,a1:ls,c0:-N0,c1:N0,kind:2,y:b0},{id:"junction",f:r0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:ke,a0:zo.a0,a1:zo.a1-.5,c0:-.95,c1:zo.path,kind:1,y:He},{id:"miguel-return",f:to,a0:-.25,a1:is,c0:-1.27,c1:1.27,kind:2,y:b0}];function ef(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:r}=ro.level;return o>e[0]?Math.min(1,t/n)*He:He*r.filter(s=>t>=s).length/r.length}function of(t,o){return t<0?0:t>=z0.end?.5+(b0-.5)*Math.min(1,(t-z0.end)/(pl-z0.end)):o>=z0.across[0]&&o<=z0.across[1]?.5*z0.risers.filter(e=>t>=e).length/z0.risers.length:.5*t/z0.end}function ul(t,o){const e=F5(t,o);if(e!==void 0)return e;const n=j3(t,o);if(n!==void 0)return n;const r=v3(t,o);if(r!==void 0)return r;const s=R3(t,o);if(s!==void 0)return s;const a=T5(t,o);if(a!==void 0)return a;const[h,i]=we(ke,t,o);if(h>=0&&h<=ms&&Math.abs(i)<=i0)return ef(h,i);if(Di(h,i))return He+As;if(h>ms&&h<=eo.a1&&Math.abs(i)<=eo.hw||h>eo.a1&&h<=zo.a1+.3&&Math.abs(i)<=zo.hw+.3)return He;const[p,u]=we(er,t,o);if(p>=0&&p<=Qs.steps.end&&Math.abs(u)<=Qs.steps.width/2)return hn*Qs.steps.risers.filter(S=>p>=S).length/Qs.steps.count;const m=ph.height(t,o);if(m!==void 0)return m;const[l,c]=we(g0,t,o);if(l>0&&Math.abs(c)<2.2)return l>=Fo?b0:c>=ko.across[0]?b0*Yo.filter(S=>l>=S).length/Yo.length:b0*l/Fo;const[f,g]=we(xs,t,o);if(f>=0&&f<pl+1.1&&Math.abs(g)<1.1)return of(f,g);const[d,v]=we(to,t,o);if(d>-.5&&d<=is&&Math.abs(v)<1.4)return b0;const[b,M]=we(po,t,o);return b>-1&&b<ls+1&&Math.abs(M)<2||Mn(mh,t,o).d<2?b0:0}function Mn(t,o,e){let n={d:1/0,s:0,side:0},r=0;for(let s=0;s+1<t.pts.length;s++){const a=t.pts[s],h=t.pts[s+1],i=h[0]-a[0],p=h[1]-a[1],u=Math.hypot(i,p);let m=((o-a[0])*i+(e-a[1])*p)/(u*u);m=Math.max(0,Math.min(1,m));const l=a[0]+i*m,c=a[1]+p*m,f=Math.hypot(o-l,e-c);f<n.d&&(n={d:f,s:r+m*u,side:Math.sign(i*(e-a[1])-p*(o-a[0]))}),r+=u}return n}function ns(t,o,e,n=0){const[r,s]=we(t.f,o,e);return r>=t.a0-n&&r<=t.a1+n&&s>=t.c0-n&&s<=t.c1+n}function E0(t,o,e,n,r){return[pt(t,o,n),pt(t,e,n),pt(t,e,r),pt(t,o,r)]}function sf(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const r=t.pts[n],s=t.pts[n+1],a=s[0]-r[0],h=s[1]-r[1],i=Math.hypot(a,h),p=a/i,u=h/i,m=-u*o,l=p*o,c=.02;if(e.push([[r[0]-p*c+m,r[1]-u*c+l],[s[0]+p*c+m,s[1]+u*c+l],[s[0]+p*c-m,s[1]+u*c-l],[r[0]-p*c-m,r[1]-u*c-l]]),n>0){const f=[];for(let g=0;g<16;g++){const d=g/16*Math.PI*2;f.push([r[0]+Math.cos(d)*o,r[1]+Math.sin(d)*o])}e.push(f)}}return e}function No(t,o,e,n){const r=o.map(([s,a,h])=>[s,n??a-e,h]);if(r.some((s,a)=>!(s[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(r[3],r[2],r[1],r[0]);for(let s=0;s<4;s++){const a=(s+1)%4;t.quad(r[s],r[a],o[a],o[s])}}function i1(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let m=1;m<=e;m++){const l=o[m-1],c=o[m];for(let f=0;f<4;f++){const g=(f+1)%4;t.quad(l[f],l[g],c[g],c[f])}}const[n,r,s,a]=o[0];t.quad(a,s,r,n);const[h,i,p,u]=o[e];t.quad(h,i,p,u)}function Sa(t,o){i1(t,o.map(({left:e,right:n,base:r,top:s})=>{if(!(s>r)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],r,e[1]],[e[0],s,e[1]],[n[0],s,n[1]],[n[0],r,n[1]]]}))}function so(t,o,e,n,r,s=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[r,...s].map((m,l)=>{const c=m[0],f=m.at(-1);f&&c[0]===f[0]&&c[1]===f[1]&&(m=m.slice(0,-1));const g=Vo(m);if(!g)throw Error("Empty wall contour");return g>0==(l===0)?m:[...m].reverse()}),h=([m,l],c)=>{const[f,g]=pt(o,m,c);return[f,l,g]},i=a.map(m=>m.map(([l,c])=>new L0(l,c))),p=Kn.triangulateShape(i[0],i.slice(1)),u=a.flat();for(const m of[-1,1]){const l=t.vertexCount,c=[o.cx*m,0,o.cz*m];for(const f of u)t.vertex(h(f,m<0?e:n),c,...f);for(const[f,g,d]of p)m>0?t.tri(l+f,l+g,l+d):t.tri(l+f,l+d,l+g)}for(const m of a)m.forEach((l,c)=>{const f=m[(c+1)%m.length];t.quad(h(l,e),h(f,e),h(f,n),h(l,n))})}const nf=()=>Ue({key:"eva-mat",surface:`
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
}`}),af=()=>Ue({key:"eva-cover",surface:`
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
}`});function gh(t,o,e){const n=Yt(2708),r=t(Ue({key:"eva-leaf",params:{side:jo},translucency:!0,surface:`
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
}`})),s=t(o.bark),a=new at(0,1,0),h=x=>x.toArray();function i(x,P,A,G=A*.65){G=Math.max(G,.0035);const j=P.clone().sub(x).normalize(),I=j.clone().cross(Math.abs(j.y)>.96?new at(1,0,0):a).normalize(),_=j.clone().cross(I),E=A>.036?8:3;let T=x.clone().addScaledVector(I,A),R=P.clone().addScaledVector(I,G);for(let q=1;q<=E;q++){const W=Math.PI*2*q/E,C=I.clone().multiplyScalar(Math.cos(W)).addScaledVector(_,Math.sin(W)),N=x.clone().addScaledVector(C,A),V=P.clone().addScaledVector(C,G);s.quad(h(T),h(N),h(V),h(R)),A>.024&&(s.quad(h(x),h(N),h(N),h(T)),s.quad(h(P),h(R),h(R),h(V))),T=N,R=V}}function p(x,P,A,G,j,I=0,_=n,E=1){if(A<.001)return;const T=Math.cos(P),R=Math.sin(P),q=x.clone().add(new at(T*A,G,R*A*E)),W=x.clone().lerp(q,.49);W.y+=A*.21,r.seed=I+_();for(const C of[-1,1]){const N=W.clone().add(new at(R*j*C,-j*.38,-T*j*C*E)),V=x.clone().lerp(q,.81).add(new at(R*j*C*.66,A*.08,-T*j*C*E*.66));r.quadUV(h(x),h(N),h(V),h(q),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function u(x,P,A,G=0,j=1){const I=n()*6;for(let _=0;_<A;_++){const E=P*(.51+.6*n());p(x,I+_*2.4,E,E*(n()*1.9-.96),E*(G?.43:.24),G,n,j)}}function m(x,P,A,G,j=0,I=1){const _=s.idx.length,E=r.idx.length;for(let T=0;T<G*(.55+e*.45);T++){const R=T*2.4,q=A*Math.sqrt(n()),W=x.clone().add(new at(Math.cos(R)*q,P*(.5+n()*.51),Math.sin(R)*q*I));i(x,W,.009,.003);for(let C=1;C<=3;C++)u(x.clone().lerp(W,C/3),.089+A*.13,6,0,I);j&&n()<.23&&u(W,.048,7,j,I)}x.x>r1-A-.12&&x.x<zn[1]+A+.12&&x.z>1&&(s.idx.length=_,r.idx.length=E)}for(const[x,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=x;A<P;A+=.14)m(new at(A,W0(A)+.05,1.31),.35+n()*.059,.137,9);for(let A=x+.51;A<P;A+=1.26+n()*.75)m(new at(A,W0(A)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[x,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=x;A<P;A+=.26){const G=x>32?x+(A-x)*.9:Math.max(x+.15,Math.min(A,P-.22));m(new at(G,x>32?W0(G)+.17:W0(x)+.26,x>32?hr(G):-1.26),.46+n()*.36,.17,14,n()<.5?2:1,x>32?(hr(G)-O1)/.32:.72)}function l(x,P,A,G,j){const I=x.clone().add(new at(Math.cos(P)*A,A*(.31+n()),Math.sin(P)*A));if(x.x<22?(G===3&&(I.y+=.76*A),I.z=Math.max(-1.24,Math.min(I.y<2.98?-.99:.72,I.z))):(I.x=Math.min(I.x,31.75),I.z=Math.max(-3.19,Math.min(-2.28,I.z))),j>.035){const _=x.clone().lerp(I,.43);_.y-=.09*A,_.x+=.11*A*Math.sin(P),i(x,_,j,j*.83),i(_,I,j*.83,j*.64)}else i(x,I,j,j*.64);if(G)for(let _=0;_<3;_++)l(I,P+_*2.1+n(),A*.66,G-1,j*.56);else{const _=x.x<22?.315:.263;for(let E=0;E<4;E++)u(x.clone().lerp(I,.25*(E+1)),_,9)}}const c=new at(31.47,.82,-3.05),f=t(o.pot);for(let x=0;x<20;x++){const P=(A,G,j)=>[c.x+Math.cos(A*Math.PI/10)*G,j,c.z+Math.sin(A*Math.PI/10)*G];f.quad(P(x,.18,.82),P(x,.265,1.24),P(x+1,.265,1.24),P(x+1,.18,.82)),f.quad(P(x,.27,1.19),P(x,.27,1.26),P(x+1,.27,1.26),P(x+1,.27,1.19)),t(o.soil).quad(P(x,0,1.24),P(x+1,.27,1.24),P(x+1,.27,1.24),P(x,.27,1.24))}const g=new at(31.31,2.14,-2.91);i(c,g,.042);for(let x=0;x<8;x++)l(g,x*2.4,.23+.03*x,1,.018);m(new at(31.47,1.21,-3.05),.32,.21,14);const d=new at(17.34,.87,-1.31),v=new at(17.04,2.73,-1.03),b=new at(17.37,1.63,-1.26),M=[[d,.135],[d.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(v,.22),.099],[v,.078]];for(let x=0;x<12;x++){let P=function(A,G){const[j,I]=M[A],_=G*Math.PI/6;return h(j.clone().add(new at(Math.cos(_)*I,0,Math.sin(_)*I)))};for(let A=1;A<M.length;A++)s.quad(P(A-1,x),P(A,x),P(A,x+1),P(A-1,x+1));s.quad(h(v),P(4,x+1),P(4,x+1),P(4,x))}for(const x of[-1,1]){const P=b.clone().lerp(v,x<0?.39:.68),A=P.clone().add(new at(x*.24,.32,.055)),G=A.clone().add(new at(x*.46,.43,.19));i(P,A,.069,.054),i(A,G,.057,.039),l(G,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)l(v,x*2.4,.32+n()*.2,2,.028);for(let x=0;x<6;x++)l(v,x*1.04,.73+n()*.36,3,.081);for(let x=0;x<5;x++){const P=new at(8.97+n()*.77,.83,-2.98+n()*.5),A=P.clone().add(new at(n()*.48-.24,1.1+n(),n()*.54-.27));i(P,A,.094,.063);for(let G=0;G<9;G++){const j=.5+x*.82+G*Math.PI+.24*n(),I=A.clone().add(new at(Math.cos(j)*n()*.83,.32+n()*.76,Math.sin(j)*n()*.87));i(A,I,.03,.015);const _=.29+n()*.73,E=.53+n()*.91,T=.213+n()*.14;r.seed=.18+n()*.77;const R=Math.cos(j),q=Math.sin(j);for(const W of[-1,1]){let C=I,N=I.clone().add(new at(q*.005*W,0,-R*.005*W));for(let V=1;V<=9;V++){const B=V/9,F=T*Math.pow(Math.sin(Math.PI*B),.56),H=.24*Math.sin(B*Math.PI),K=I.clone().add(new at(R*_*B,E*B+H,q*_*B)),dt=K.clone().add(new at(q*F*W,-F*(.35+.27*Math.sin(B*11+x)),-R*F*W)),mt=(V-1)/9;if(V===1||V===9||(G+3*x+V*2+W)%13!==0)r.quadUV(h(C),h(K),h(dt),h(N),[.5,mt],[.5,B],[.5+.5*W,B],[.5+.5*W,mt]);else{const Dt=N.clone().lerp(dt,.8);r.quadUV(h(C),h(K),h(Dt),h(N),[.5,mt],[.5,B],[.5+.5*W,B],[.5+.5*W,mt])}C=K,N=dt}}}}const S=Yt(2706);function k(x){let P=x;const A=3+Math.floor(S()*5);for(let G=0;G<A;G++){const j=P.clone().add(new at(S()*.13-.065,-.108,-.027));i(P,j,.008,.006);for(let I=0;I<6;I++){const _=.086+S()*.105;p(j,I*2.4+G,_,_*(S()-.72),_*.32,0,S)}P=j}}function z(x,P,A,G,j=1){const I=(E,T,R,q=0)=>u(E,T,R,q,j),_=x.clone().lerp(P,.68);x.x>33&&_.set(34.25,2.98,-1.68),_.x-=.16,i(x,_,.032),i(_,P,.024);for(let E=0;E<6;E++){const T=.28+.12*E,R=x.clone().lerp(_,T),q=E%2?1:-1,W=R.clone().add(new at((.09+n()*.21)*q,.21+n()*.19,(x.z>0?-.06:.06)*j));for(let C=1;C<=3;C++){const N=R.clone().lerp(W,C/4),V=N.clone().add(new at(q*(.06+.17*n()),n()*.29-.095,(x.z>0?-1:1)*.085*j));i(N,V,.005,.002),I(V,.165,6),G&&E>2&&n()<.42&&I(V,.065,6,G)}i(R,W,.009),I(W,.177,9),I(R,.126,6)}for(const E of[-1,1]){let T=P;for(let R=1;R<=12;R++){const q=P.clone().addScaledVector(A,R*E/12);q.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+x.x)-.095*n(),i(T,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&R%2===0&&k(q);for(let W=0;W<6;W++){const C=q.clone().add(new at(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*j));i(q,C,.004),I(C,.194,8),I(q.clone().lerp(C,.49),.154,5),G&&n()<.71&&I(C,.099,9,G)}T=q}}}for(const[x,P,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])z(new at(x,W0(x),P),new at(x,W0(x)+2.06,P-.04),new at(x===16.63?1.34:x===22?1.02:1.81,0,0),A);z(new at(27.6,.94,.94),new at(27.6,2.78,.935),new at(.78,0,0),1,.165),z(new at(28.87,.86,-1.22),new at(28.68,3.68,-1.19),new at(1.49,0,0),1),z(new at(33.73,W0(33.73)+.17,hr(33.73)),new at(34.33,3.38,-.89),new at(0,0,.96),1,.52),z(new at(11.27,.77,-5.43),new at(11.24,2.67,-4.58),new at(0,0,1.68),1),z(new at(24.05,.63,1.69),new at(24.09,2.74,2.16),new at(0,0,.94),1);for(let x=0;x<15;x++){const P=32.2+x*.108,A=new at(P,W0(P)+.185,hr(P));for(let G=0;G<13;G++)p(A,G*2.4,.18+n()*.21,.08+n()*.36,.019,0,n,(A.z-O1)/.4)}for(let x=16.58;x<20.63;x+=.3){const P=new at(x,W0(16.3)+.295,-1.13);for(let A=0;A<9;A++)p(P,A*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const x of[18.52,20.86]){const P=new at(x,.65,4.1);i(P,P.clone().addScaledVector(a,2.54),.048);for(let A=0;A<10;A++)m(P.clone().addScaledVector(a,.236*A),.36,A>7?.12:.23,13)}const w=new at(17.86,3.17,3.82);i(new at(18,.65,3.82),w,.103,.082);for(let x=0;x<14;x++){const P=x*2.4,A=Math.cos(P),G=Math.sin(P);let j=w;for(let I=1;I<=17;I++){const _=I/17,E=w.clone().add(new at(A*_*1.43,2.37*_-(1.1+x*.128)*_*_,G*_*1.43));i(j,E,.013*(1-_*.8));for(const T of[-1,1])p(E,P+T*1.24,.38*Math.sin(Math.PI*_)+.04,-.215*_,.032);j=E}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])m(new at(x,W0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)m(new at(x,W0(x)+.05,1.47+P*.125),.25+n()*.13,.092,7)}const rf=`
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
`,[cf,wr]=o1,lf=`
  vec2 offsetMP=wp.xz-vec2(${fe(qn.ox)},${fe(qn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${fe(qn.ax)},${fe(qn.az)})),
               dot(offsetMP,vec2(${fe(qn.cx)},${fe(qn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${fe(Ka.paving.along[0])} && mp.x<${fe(o1[0].a)} &&
       mp.y>=${fe(Ka.paving.across[0])} && mp.y<=${fe(Ka.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${o1.map(({a:t,b:o,l:e,r:n,t:r,s})=>`
    if(mp.x>=${fe(t)} && mp.x<${fe(o)}) bounds=mix(vec2(${fe(e)},${fe(r)}),vec2(${fe(n)},${fe(s)}),(mp.x-${fe(t)})/${fe(o-t)});`).join("")}
    bool apron=mp.x>=${fe(Hc.along[0])} && mp.x<${fe(Hc.along[1])} && mp.y<${fe(Hc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${fe(Ei.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${fe(wr.a)} && mp.x<${fe(wr.b)})
        right=mix(${fe(cf.s)},right,smoothstep(${fe(wr.a)},${fe(wr.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${fe(Ei.columns)}*pitch/(right-bounds.x),mp.x-${fe(o1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function ti(t){return t.slice(1).reduce((o,[e,n],r)=>{const[s,a]=t[r];return`(${o} + ${fe(+(e-s).toFixed(4))} * westRamp(${fe(a)},${fe(n)},p.y))`},fe(t[0][0]))}const F1=Z1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),vh=Vr.surfaces.find(t=>t.id==="north-pool-lawn-path"),hf=vh.lines[0].slice(7,17),ei=F1.slice(1).map(([t,o],e)=>{const n=t-F1[e][0],r=o-F1[e][1],s=Math.hypot(n,r);return[-r/s,n/s]}),df=F1.map(([t,o],e)=>{const[n,r]=ei[Math.max(0,e-1)],[s,a]=ei[Math.min(e,ei.length-1)],h=vh.width/(1+n*s+r*a);return[t+h*(n+s),o+h*(r+a)]}),ff=new fs(ke.ox,ke.oz,ke.ax,ke.az),wh=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function n2(t=new ge(1,1,1),o="stucco"){return Ue({key:o,uniforms:{uTint:{value:t},uWalkF:{value:ff}},surface:wh+`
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
}`})}const xh=`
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
`;function pf(){const{risers:t,stepAcross:o}=ro.level;return Ue({key:"painted",surface:wh+xh+`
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
}`})}const bh=`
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
`;function uf(t){const o=mo.hatches.find(s=>s.id==="np-east-deck-hatch"),n=yn.ladders.flatMap(([s,a])=>[s,a]).map(s=>`vec2(${s.map(fe).join(",")})`).join(","),r=Fe.degToRad(o.turn);return Ue({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:dh()}},surface:bh+O2+bc+`
uniform vec4 uLaneA[${ao.segments}]; uniform vec4 uLaneB[${ao.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${ao.rectangles}]; uniform vec4 uRectB[${ao.rectangles}]; uniform vec4 uRectC[${ao.rectangles}];
uniform vec4 uMatA[${ao.mats}];
${hh}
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
    float wallX = ${ti(F1)};
    float pathX = ${ti(hf)};
    float vergeX = ${ti(df)};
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
  ${rf}
  ${lf}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function mf(t="terracotta"){const o=U0.steps.map(({front:e,back:n,width:r,top:s})=>`vec4(${[e,n,r,s].map(fe).join(",")})`);return Ue({key:t,surface:bh+`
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
}`})}function gf(){return Ue({key:"rubber",surface:`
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
      local.y>=${fe(ro.level.rampAcross[0])}-.001 && local.y<=${fe(i0)}+.001) {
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
}`})}function vf(){return Ue({key:"roof",surface:`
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
}`})}function xr(t=new ge(.28,.14,.07),o="timber"){return Ue({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
}`})}function Ri(t,o){return Ue({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function wf(){return Ue({key:"glass",physical:!0,surface:`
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
}`})}function xf(){const t=Ue({key:"awning",surface:`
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
}`});return t.side=jo,t}function oi(t="leaves",o=.55){const e=Ue({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=jo,e}function ac(t=new ge(.2,.15,.11),o="bark"){return Ue({key:o,uniforms:{uBark:{value:t}},surface:`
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
}`})}function bf(){return Ue({key:"pot",surface:`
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
}`})}function rc(t=null,o=new ge(.78,.78,.74),e="ceramic"){return Ue({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function yf(){return Ue({key:"coping",surface:`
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
}`})}function Mf(){return Ue({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function kf(){return Ue({key:"foliagecore",surface:`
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
}`})}function zf(){return Ue({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function Sf({id:t,centre:o,depths:e,steps:n}){function r(h,i,p){const[u,m,l]=yn.ladders[h],c=(f,g)=>`vec2(${f.toFixed(5)},${g.toFixed(5)})`;return{centre:c(l[0]+i,l[1]+p),halfSpan:c((m[0]-u[0])/2,(m[1]-u[1])/2)}}const s=r(0,-.00127,-.05865),a=r(1,-.02705,-.05985);return Ue({key:"water",uniforms:{uNorthPool:{value:t==="north"?1:0},uBasin:{value:new fs(...o,...e)},uFlight:{value:n?new fs(...n.start,...n.forward):new fs},uBend:{value:new at(...(n==null?void 0:n.bend)??[0,0],n!=null&&n.bend?2:n?1:0)}},physical:!0,surface:`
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
}`})}function Pf(){return Ue({key:"pooltile",physical:!0,surface:`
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
}`})}function a2(t=6){return Ue({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function Af(){const t=Ue({key:"lanternpane",transparent:!0,surface:`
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
}`})}function If(){return Ue({key:"coir",surface:`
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
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${fe(i0+.515)});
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
}`})}function _f(){return Ue({key:"soilmound",surface:`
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
}`})}function Ef(t,o,e){const n=t.painted,r=t.ironBlack,s=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),i1(o(n),Array.from({length:25},(u,m)=>{const l=-5.22+m*.052,c=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,c,l],[11.36,c,l],[11.36,2.69,l]]}));for(let u=0;u<12;u++){const m=-5.074+u*.079;e(s,11.51,11.55,m,m+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const u of[-5.66,-3.39]){e(n,11.65,11.78,u-.63,u+.63,4,5.92),e(s,11.63,11.66,u-.5,u+.5,4.1,5.72);for(let m=0;m<24;m++)e(s,11.592,11.633,u-.48,u+.48,4.11+m*.066,4.161+m*.066);e(n,11.55,11.79,u-.66,u+.66,5.73,5.85)}function a(u,m,l,c,f,g,d){const v=u-l/2,b=u+l/2,M=(z,w,x,P,A,G,j)=>e(z,w,x,m+(g>0?P:-A),m+(g>0?A:-P),c+G,c+j),S=d==="gate";S||M(t.glass,v,b,0,.035,0,f);for(const z of[v-.06,b])M(n,z,z+.06,-.012,S?.11:.122,-.04,f+.065);if(M(n,v-.09,b+.09,0,.11,f,f+.085),M(t.terracotta,v-.08,b+.08,0,.14,-.04,0),d==="grille"){for(let z=v;z<=b;z+=.106)M(r,z,z+.016,.118,.134,0,f);for(const z of[0,.19,f*.53,f-.18,f-.025])M(r,v,b,.104,.126,z,z+.024);for(const z of[v,b-.032])M(r,z,z+.032,.035,.14,0,f);M(s,u-.024,u+.024,.034,.06,0,f);return}const k=Math.ceil(l/.088);for(let z=0;z<k;z++){const w=v+z*l/k;M(z%5===1?t.timberBench:s,w,w+l/k-.003,.034,.063,.01,f)}for(const z of[v,u-.024,b-.048])M(s,z,z+.048,.06,.081,0,f);if(S){for(const z of[.01,f-.13])M(s,v,b,.064,.085,z,z+.112);M(t.brass,b-.14,b-.084,.064,.108,.89,1.04),M(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let z=.07;z<f-.06;z+=.06)M(s,v+.04,b-.04,.061,.09,z,z+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[u,m,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(u,m,l,1.58,1.55,1,"grille");for(const[u,m,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(u,m,l,4.19,1.56,1,"shutter");for(const[u,m]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(u,m,1.38,4.05,1.63,-1,"shutter");for(const[u,m,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,u,m,l-.22,l+.108,6.18,6.36),e(n,u,m,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const u of[11.87,12.91])e(s,u,u+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const u of[29.55,31.97]){const m=u<31;e(n,m?u-.03:32,m?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,m?u:32,m?29.68:u+.17,-1.86,-1.67,1.15,3.2),e(n,u-.03,u+.2,-1.9,-1.64,1.57,1.606)}i1(o(n),Array.from({length:43},(u,m)=>{const l=Math.cos(Math.PI*(1-m/42)),c=30.845+1.155*l,f=3.12-.63*(1-Math.sqrt(1-l*l));return[[c,f,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const u of[27.19,27.94])e(n,u,u+.06,.875,1.035,.42,.998);for(const[u,m]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,u,m,.947,1.08,.41,.91),e(n,u,m,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const u of[31.86,32.056])for(const m of[-1.44,-1.226])e(r,u,u+.02,m,m+.02,2.58,2.89);const h=Ri(new ge(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const i=af();i.name="cast-lid";const p=o(i);for(let u=0;u<48;u++){let m=function(f,g){const d=29.99+Math.cos(f)*.192;return[d,W0(d)+g,-.63+Math.sin(f)*.192]};const l=u*Math.PI/24,c=(u+1)*Math.PI/24;for(const f of[1,-1]){const g=f>0?.004:-.01,d=[0,f,0],v=p.vertex([29.99,W0(29.99)+g,-.63],d,0,0),b=M=>p.vertex(m(M,g),d,.192*Math.cos(M),.192*Math.sin(M));p.tri(v,b(f>0?c:l),b(f>0?l:c))}p.quad(m(l,-.01),m(l,.004),m(c,.004),m(c,-.01))}for(const[u,m,l]of[[0,9.79,-1.06],[0,r1,1.06],[zn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=u;c<m;c+=.54){const f=Math.min(m,c+.54);e(n,c,f,l-.06,l+.06,.21,W0(c)+.114),e(n,c,f,l-.049,l+.049,W0(c)+.112,W0(c)+.124)}for(const u of[.45,26.08]){const m=W0(u);for(let l=0;l<57;l++)e(h,u-.055,u+.055,-1+l*.035,-.982+l*.035,m-.004,m+.007);for(const l of[u-.066,u+.055])e(h,l,l+.011,-1,1,m-.008,m+.008)}for(const[u,m,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=W0(u)+(u<4?.075:.007);e(h,u-l/2,u+l/2,m-l*.42,m+l*.42,c-.03,c),e(h,u-l*.46,u+l*.46,m-l*.38,m+l*.38,c,c+.004);for(let f=-5;f<=5;f++){const g=u+f*l*.075;e(h,g-.004,g+.004,m-l*.34,m+l*.34,c+.004,c+.006)}}for(const[u,m]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=W0(u),c=u===1.8?2.83:.61;if(e(t.ironGreen,u-.065,u+.065,m-.065,m+.065,l,l+c),e(t.lanternPane,u-.11,u+.11,m-.11,m+.11,l+c-.16,l+c+.042),e(r,u-.133,u+.133,m-.133,m+.133,l+c+.04,l+c+.086),c>1){for(let f=0;f<9;f++){const g=.18-.017*f;e(r,u-g,u+g,m-g,m+g,l+c+.086+f*.02,l+c+.106+f*.02)}e(t.steel,u-.16,u+.16,m-.02,m+.086,l+2.28,l+2.39)}}}const yh=()=>Ue({key:"eva-pressed-clay",surface:m3+`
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
}`}),Mh=()=>Ue({key:"eva-lime",surface:`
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
}`}),ml=()=>Ue({key:"eva-earth",surface:`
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
}`});function Gf(t,o=1,e=!0){const n=new Ao;n.name="W2",n.position.set(bo.ox,0,bo.oz),n.rotation.y=Math.atan2(-bo.az,bo.ax);const r=yh(),s=Mh(),a=ml(),h=new Map;function i(w){return h.has(w)||h.set(w,new Ke),h.get(w)}function p(w,x,P,A,G,j,I){i(w).box(x,j,A,P,I,G)}function u(w,x,P,A,G,j=0,I=!1){const _=[x,...k1.filter(T=>T>x&&T<P),P];function E(T,R){return[T,W0(T)+j,R+(I?es(T):0)]}for(let T=1;T<_.length;T++){const R=_[T-1],q=_[T];i(w).quadUV(E(R,A),E(R,G),E(q,G),E(q,A),[R,A],[R,G],[q,G],[q,A])}}let m=0;for(const w of G0.drains)u(r,m,w-G0.drainHalfWidth,-1,1),u(t.ironBlack,w-G0.drainHalfWidth,w+G0.drainHalfWidth,-1,1),m=w+G0.drainHalfWidth;u(r,m,fo,-1,1,0,!0);const l=w=>{const[x,P]=we(bo,...pt(xs,G0.ramp.end,-w));return[x,.5,P]};i(r).quadUV([fo,W0(fo),es(fo)-1],[fo,W0(fo),es(fo)+1],l(1.05),l(-1.05),[fo,-1],[fo,1],[fo+G0.gate-G0.ramp.end,1.05],[fo+G0.gate-G0.ramp.end,-1.05]),u(t.lawn,0,9.9,-6,-1,.07);for(const[w,x,P]of[[0,r1,3.6],[zn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])u(a,w,x,1,P,.06);for(const[w,x,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){u(r,w,x,1,P);for(const A of[w-.11,x])p(s,A,A+.11,1.1,P,.25,W0(A)+.115)}u(r,20.78,23.61,-1.5,-1),u(r,11.45,16.3,-1.82,-1),u(r,9.9,11.45,-5.15,-1),p(s,9.79,9.9,-6,-1,.26,W0(9.9)+.12),u(a,9.9,11.45,-6,-5.15,.06),p(s,9.9,11.45,-5.25,-5.15,.26,.918),u(r,24.24,29.5,1,1.24),p(s,24.32,28.55,1.21,3.24,.3,.67);function c(w,x,P,A,G=2){p(s,w,x,P,A,0,W0((w+x)/2)+G)}c(2.9,3.12,3.6,10.1);for(const w of[6.5,10.84,15.19])c(w,w+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),p(t.timber,6.025,6.975,3.58,3.67,.73,2.69),p(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),p(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),p(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),p(s,11.92,12.94,-3.52,-1.8,2.91,6.45),p(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),p(s,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[w,x]of[[16.3,20.78],[23.61,29.54]]){p(t.painted,w,x,-1.5,-1,0,W0(w)+.29);const A=W0(w)+.29;p(a,w+.066,x-.066,-1.5+.01,-1.078,A,A+.022),p(s,w,x,-1.078,-.992,A,A+.067);for(const G of[w,x-.066])p(s,G,G+.066,-1.5,-1.078,A,A+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),p(s,29.68,32,-3.51,-1.8,3.13,6.31);function f(w,x,P,A,G,j,I=G0.face.tread){const _=i(t.terracotta),E=[[w,j,P],[w,j,A],[x,j,A],[x,j,P]],T=E.map(([q,,W])=>[q,G,W]);_.quad(T[3],T[2],T[1],T[0]);for(let q=0;q<4;q++){const W=(q+1)%4;_.quad(T[q],T[W],E[W],E[q])}const R=i(r);R.seed=I,R.quadUV([w,j,P],[w,j,A],[x,j,A],[x,j,P],[w,P],[w,A],[x,A],[x,P]),R.seed=G0.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,G0.face.porch),p(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),p(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const g=(w,x)=>[w,W0(w)+x,es(w)-1],d=(w,x)=>[[30.82,x,-1.8],g(30.82,w),g(32,w),[32,x,-1.8]];No(i(t.painted),d(0,.805),0,.32);const v=nf();v.name="porch-mat",No(i(v),d(.015,.82),.015);for(const[w,x,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(j,I)=>[j,W0(j),I],G=j=>es(j)-1;i(r).quadUV(A(w,P),A(w,G(w)),A(x,G(x)),A(x,P),[w,P-es(w)],[w,-1],[x,-1],[x,P-es(x)])}function b(w,x,P,A,G,j){const I=(_,E)=>[_,W0(_)+G,E];No(i(j),[I(w,A),I(w,es(w)-1-P),I(x,es(x)-1-P),I(x,A)],0,.25)}const M=34.18,S=(w,x)=>[w,W0(w)+.19,x];b(32.08,M-.08,0,-2.27,.17,s),No(i(a),[S(32.08,O1),S(32.08,es(32.08)-1.081),S(M-.08,es(M-.08)-1.081),S(M-.08,O1)],.02);for(const w of[32,M-.08])b(w,w+.08,0,-2.27,.24,s);const k=(w,x)=>[w,W0(w)+.24,es(w)-1-x];No(i(s),[k(32.08,.081),k(32.08,0),k(M-.08,0),k(M-.08,.081)],.07),b(M,fo,0,-1.96,.17,s),c(34.18,fo,-2.32,-1.91,2.27);const z=fo-32.94;i(s).obox(32.94+z/2,.85,.985,-.1724,z*1.024,1,0,2.78),u(r,29.5,fo,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),p(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),i1(i(t.painted),Array.from({length:31},(w,x)=>{const P=24.82+x*.047,A=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,A,.98],[P,A,1.32],[P,2.66,1.32]]}));for(const w of[24.9,26.02])p(s,w,w+.11,.986,1.31,.32,2.69);for(const[w,x]of[[24.24,24.9],[26.13,28.42]])p(s,w,x,1.006,1.262,2.61,2.716);p(s,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),p(s,28.65,29.84,1.04,3.42,3.01,6.26),p(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),p(t.painted,28.65,29.84,.93,1.96,.45,.71),p(t.painted,28.65,29.84,1.22,1.96,.71,.87),p(s,28.42,28.65,1.04,3.43,.42,6.26),p(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),p(s,32.04,32.94,.46,3.42,2.7,6.26),p(t.terracotta,32.04,32.94,.43,.66,.4,.57),p(s,31.91,32.04,.46,1.02,.31,6.26),p(s,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),Ef(t,i,p),e&&gh(i,t,o);for(const[w,x]of h){const P=new l0(x.build(),w);P.name=w===r?"W2-clay":w===s?"W2-lime":w===a?"W2-earth":"W2-"+(Object.keys(t).find(A=>t[A]===w)??(w.name||"leaves")),P.castShadow=P.receiveShadow=!0,n.add(P)}return n}function Tf(t,o){const e=new Ao;e.name="W2-planting",e.position.set(bo.ox,0,bo.oz),e.rotation.y=Math.atan2(-bo.az,bo.ax);const n=new Map;gh(a=>(n.has(a)||n.set(a,new Ke),n.get(a)),t,o);const r=new Set(Object.values(t)),s=Array.from(n,([a,h])=>{const i=new l0(h.build(),a);return i.name="W2-"+(Object.keys(t).find(p=>t[p]===a)??"leaves"),i.castShadow=i.receiveShadow=!0,e.add(i),i});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of s)a.geometry.dispose(),r.has(a.material)||a.material.dispose()},e}function si(t,o,e,n,r,s=r*.86){const[a,h]=pt(o,e,n);return{id:t,x:a,z:h,angle:Math.atan2(o.az,o.ax),along:r,across:s}}const{along:br,across:yr}=ro.pebbleMat,kh={id:"B0",lanes:ws,rectangles:Ho,mats:[si("walkway",ke,(br[0]+br[1])/2,(yr[0]+yr[1])/2,(br[1]-br[0])/2,(yr[1]-yr[0])/2),si("inner",to,4.85,0,.76),si("miguel",po,4.9,0,.8)]};function ni(t){return{value:new fs(t.ox,t.oz,t.ax,t.az)}}function jf(t){const o=p5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:ni(xs),uSouth:ni(vo),uGateway:ni(qe),uDeck:{value:new fs(x0.x0,x0.x1,x0.z0,x0.z1)}}}function da(t,o){const e=t.map(r=>r[0]),n=t.map(r=>r[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function zh(t){return da(t.flatMap(({x0:o,x1:e,z0:n,z1:r})=>[[o,n],[e,r]]),0)}const _n={cervantes:al(0),west:k0(2,0),eva:tn(0),east:tn(fo),south:vn(0,0),alberto:k0(Oa,0)},ua=[{id:"B0",bounds:z1,joins:["cervantes","east","south","alberto"],surface:kh},{id:"E1",bounds:da([_n.alberto,k0(e1,0)],6),joins:["alberto"]},{id:"W1",bounds:da([_n.west,_n.cervantes,k0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:da([pa(-2,-2),pa(-2,10.5),pa(53,-2),pa(53,10.5),_n.west,_n.eva],3),joins:["west","eva"]},{id:"W2",bounds:da([_n.eva,_n.east],4),joins:["eva","east"]},{id:"MP2",bounds:da(o1.flatMap(({a:t,b:o,l:e,r:n,t:r,s})=>[vn(t,e),vn(t,r),vn(o,n),vn(o,s)]),4),joins:["south"]}],A1=zh(ua.map(t=>t.bounds)),qf={x0:-245,x1:-75,z0:-35,z1:135},Sh=zh([qf,$3,da([[A1.x0,A1.z0],[A1.x1,A1.z1]],12)]),Df=ua.flatMap(t=>t.surface?[t.surface]:[]);function Wf(t,o,e){const n=[{id:"W1",build:()=>G5(o,e)},{id:"W2",build:()=>Tf(o,e)}],r=new Set(ua.map(a=>a.id));if(r.size!==ua.length)throw Error("Duplicate section ID");for(const[a,[h,i]]of Object.entries(_n)){const p=ua.filter(u=>u.joins.includes(a));if(p.length!==2||p.some(({bounds:u})=>h<u.x0||h>u.x1||i<u.z0||i>u.z1))throw Error("Unpaired or uncovered join "+a)}const s=n.map(({id:a,build:h})=>{if(!r.delete(a))throw Error("Unknown or duplicate garden "+a);const i=ua.find(l=>l.id===a).bounds;let p;function u(){p==null||p.userData.dispose(),p=void 0}function m(l,c,f){const g=Math.hypot(Math.max(0,i.x0-l,l-i.x1),Math.max(0,i.z0-c,c-i.z1));if(!p&&g<=26)p=h(),t.add(p),p.updateWorldMatrix(!0,!0);else if(p&&g>(f?26:32))u();else return!1;return!0}return{update:m,release:u}});return{update(a,h,i=!1){let p=!1;for(const u of s)u.update(a,h,i)&&(p=!0);return p},dispose(){for(const a of s)a.release()}}}function Lf(){const t=El.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;El.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Rf(t,o,e,n){const r=n??A1,s=n??Sh,a=new at((r.x0+r.x1)/2,2,(r.z0+r.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const h=a.clone().addScaledVector(o,200);t.position.copy(h),t.updateMatrixWorld();const i=t.shadow.camera;i.position.copy(h),i.lookAt(a),i.updateMatrixWorld(!0);const p=i.matrixWorldInverse.copy(i.matrixWorld).invert(),u=n?[n]:ua.map(P=>P.bounds);let m=1/0,l=-1/0,c=1/0,f=-1/0;const g=new at;for(const P of u)for(const A of[P.x0-3,P.x1+3])for(const G of[P.z0-3,P.z1+3])for(const j of[n?-4:-.5,8])g.set(A,j,G).applyMatrix4(p),m=Math.min(m,g.x),l=Math.max(l,g.x),c=Math.min(c,g.y),f=Math.max(f,g.y);let d=1/0,v=-1/0;for(const P of[s.x0,s.x1])for(const A of[s.z0,s.z1])for(const G of[n?-4:-1,14])g.set(P,G,A).applyMatrix4(p),d=Math.min(d,-g.z),v=Math.max(v,-g.z);i.left=m,i.right=l,i.bottom=c,i.top=f,i.near=Math.max(.5,d-5),i.far=v+5,i.updateProjectionMatrix();const b=l-m,M=f-c,S=e/Math.max(b,M),k=Math.min(e,Math.max(256,Math.ceil(b*S/64)*64)),z=Math.min(e,Math.max(256,Math.ceil(M*S/64)*64));t.shadow.mapSize.set(k,z),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const w=i.far-i.near,x=Math.max(b,M)/e;return t.shadow.bias=-.05/w,t.shadow.normalBias=x*2.6,t.shadow.radius=1,p0.uPcss.value.set(w,x,2*Math.tan(.265*Math.PI/180),14),{range:w,texelM:x}}const r2="villacana-pilot-settings-v2";class c2{constructor(o={}){Ae(this,"value");Ae(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(r2)??"{}")}catch{}this.value={...Hl,...e,...o},this.value.quality in Rn||(this.value.quality=Hl.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(r2,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function Cf(){const{scene:t}=await new Sd().loadAsync(U2("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Fn.x,Fn.soil-.012,Fn.z),t.rotation.y=Fn.turn*Math.PI/180,t.traverse(o=>{var r;if(!(o instanceof l0))return;const e=o.material,n=e.name==="banana-leaf";o.material=Ue({key:e.name,params:{side:jo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(r=e.normalMap)==null||r.dispose(),o.material.addEventListener("dispose",()=>{var s;return(s=e.emissiveMap)==null?void 0:s.dispose()}),e.dispose()}),t}const Pc=Z1.terraces.find(t=>t.id==="north-pool-north-patios"),or=Z1.terraces.find(t=>t.id==="north-pool-west-terrace"),So=or.rise,i2=or.outline,Mr=or.planting,Zn=Pc.rise,Ff=Pc.planting;function Ph({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:r},s)=>{const a=t[s],h=t[(s+1)%t.length],i=Math.hypot(h[0]-a[0],h[1]-a[1]),p=(h[0]-a[0])/i,u=(h[1]-a[1])/i,m=(f,g=0)=>[a[0]+p*f+u*g,a[1]+u*f-p*g],l=o.find(f=>f.edge===s),c=l?[[0,l.at],[l.at+l.width,i]]:[[0,i]];return{kind:r,point:m,dx:p,dz:u,len:i,solid:c,cut:l,rise:e}})}const Ah=Ph(Pc),Hs=Ph(or);function Nf(t,o){const e=[],{thickness:n,coping:r}=or.face;for(const{point:s,kind:a,dx:h,dz:i,len:p,cut:u,rise:m}of Hs){const l=(G,j,I,_,E,T,R)=>{const[q,W]=s((j+I)/2,(_+E)/2);G.obox(q,W,h,i,I-j,E-_,T,R)};if(!u){if(e.push(s(0)),a==="house")continue;l(t.stucco,-.04,p+.04,0,n,-.06,m-.005),a==="face"&&l(t.painted,-.04,p+.04,-r.overhang,n,m-.005,m+r.height);continue}const{stair:c,width:f}=u,g=m/c.risers,d=(c.risers-1)*c.tread;e.push(s(0),s(0,d),s(f,d),s(f));for(const G of[-n,f])l(t.stucco,G,G+n,0,d,-.06,m-.005),l(t.painted,G,G+n,0,d,m-.005,m+r.height);const v=(G,j,I)=>{const[_,E]=s(G,j);return[_,I,E]};for(let G=0;G<c.risers;G++){const j=G*c.tread,I=G*g,_=G===c.risers-1;l(t.terra,0,f,j,_?j+.04:d,I,I+g-(_?.004:0));const E=Math.round(f/(g*.8));o.quadUV(v(0,j-.002,I),v(f,j-.002,I),v(f,j-.002,I+g),v(0,j-.002,I+g),[0,0],[E,0],[E,1],[0,1])}const b=f-.08,M=.12,S=d+.35,k=G=>g+.9+(m-g)*(G-M)/(S-M);for(const G of[M,d/2,S]){const j=g*Math.min(c.risers,1+Math.floor(G/c.tread));l(t.ironB,b-.02,b+.02,G-.02,G+.02,j-.004,k(G)),l(t.ironB,b-.049,b+.049,G-.05,G+.05,j-.003,j+.012),l(t.ironB,b-.031,b+.031,G-.031,G+.031,j+.011,j+.037),l(t.ironB,b-.025,b+.025,G-.025,G+.025,k(G)-.067,k(G)-.036)}const z=t.ironB,w=.0225,x=G=>[v(b-w,G,k(G)-w),v(b+w,G,k(G)-w),v(b+w,G,k(G)+w),v(b-w,G,k(G)+w)],P=x(M-w),A=x(S+w);z.quad(...P),z.quad(A[3],A[2],A[1],A[0]);for(let G=0;G<4;G++){const j=(G+1)%4;z.quad(P[G],A[G],A[j],P[j])}}o.horizontal(e,So),$f(t,So,o)}function Vf(t){const o=new Ke,e=[],{thickness:n,coping:r}=Pc.face,s=Zn;for(const{kind:a,point:h,dx:i,dz:p,solid:u,cut:m}of Ah){const l=(M,S,k,z,w,x,P)=>{const[A,G]=h((S+k)/2,(z+w)/2);M.obox(A,G,i,p,k-S,w-z,x,P)};if(e.push(h(0)),a==="house")continue;for(const[M,S]of u){const k=M===0?M-.02:M,z=m&&M===0?S:S+.02;l(t.stucco,k,z,0,n,-.06,s-.005),a==="face"&&l(t.painted,k,z,-r.overhang,n,s-.005,s+r.height)}if(!m)continue;const{at:c,width:f,stair:g}=m,d=c+f,v=g.tread,b=s/g.risers;e.push(h(c),h(c,v),h(d,v),h(d)),l(t.stucco,c,d,0,v,-.06,b-.004),l(t.stucco,c,d,v,v+.04,b-.006,s-.004),o.horizontal([h(c),h(c,v),h(d,v),h(d)],b);for(const M of[0,v]){const S=M===0?b:s;l(t.painted,c,d,M-.004,M+.052,S-.018,S+.006)}for(const M of[c-n,d])l(t.stucco,M,M+n,n-.002,v,-.06,s-.005),l(t.painted,M,M+n,n,v,s-.005,s+r.height)}return o.horizontal(e,s),Nf(t,o),o}const Ih=[0,.2,.7,.7],_h=[.86,.2,1,.9],Eh=[0,0,.7,.7];function ai(t,o,e){const{at:n,turn:r=0}=mo.furniture.find(c=>c.id===t),s=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=r*Math.PI/180,h=Math.cos(a),i=Math.sin(a),[p,u,m,l]=o;return`{
    vec2 q=mat2(${h},${i},${-i},${h})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${p},${u}),vec2(${m/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([c,f])=>`contact*=footprint(q-vec2(${c},${f}),vec2(${s}),.015,.455);`).join(`
`)}
    }
  }`}function ri(t,o){const{at:e,turn:n=0}=mo.furniture.find(h=>h.id===t),r=n*Math.PI/180,s=Math.cos(r),a=Math.sin(r);return`{
    vec2 q=mat2(${s},${a},${-a},${s})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Bf(){return Ue({key:"north-patio-stone",surface:bc+`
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
    ${ri("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${ri("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${ri("np-patio-dining-a",`
      if(dot(q,q)<3.24) {
        contact*=footprint(q,vec2(.84,.39),.02,.755);
        // Symmetric rows, three seats per side at 0.55 m centres.
        vec2 seat=abs(q)-vec2(.0,.75);
        contact*=footprint(seat,vec2(.21),.015,.46);
        contact*=footprint(seat-vec2(.55,0.),vec2(.21),.015,.46);
      }`)}
    s.ao*=contact;
  }
  if(wn.y>.99 && abs(wp.y-${So.toFixed(3)})<.001) {
    float contact=1.;
    ${ai("nw-terrace-table",Ih,[[0,-.42]])}
    ${ai("nw-terrace-dining",_h,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${ai("nw-terrace-bistro",Eh,[[-.62,0],[.62,0]])}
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
}`})}function $f(t,o,e){const n=t.painted;function r(f){const{at:g,turn:d=0}=mo.furniture.find(w=>w.id===f),v=d*Math.PI/180,b=Math.cos(v),M=Math.sin(v);function S(w,x,P,A,G,j){const I=g[0]+b*w+M*x,_=g[1]-M*w+b*x;if(n.obox(I,_,b,-M,P,A,o+G,o+j),G>0){const E=(T,R)=>[I+(T*b*P+R*M*A)/2,o+G,_+(R*b*A-T*M*P)/2];n.quad(E(-1,-1),E(1,-1),E(1,1),E(-1,1))}}function k(w,x,P,A){for(const I of[-1,1]){for(const _ of[-1,1])S(w+I*(P/2-.048),x+_*(A/2-.048),.041,.041,0,.728);S(w,x+I*(A/2-.048),P-.112,.032,.667,.725),S(w+I*(P/2-.048),x,.032,A-.112,.667,.725)}const G=8,j=(P-.06)/G;for(const I of[-1,1])S(w+I*(P/2-.015),x,.03,A,.725,.755),S(w,x+I*(A/2-.015),P-.06,.03,.725,.755);for(let I=0;I<G;I++)S(w+(I-3.5)*j,x,j-.004,A-.06,.726,.754)}function z(w,x,P,A=!1){const G=(j,I,_,E,T,R)=>A?S(w+I*P,x+j,E,_,T,R):S(w+j,x+I*P,_,E,T,R);for(const j of[-1,1])G(j*.205,-.2,.03,.03,0,.42),G(j*.205,.2,.03,.03,0,.865);G(0,0,.46,.46,.42,.455);for(let j=0;j<5;j++){const I=.485+j*.08;G(0,.2,.397,.022,I,I+.057)}}return{table:k,chair:z}}const s=r("nw-terrace-table");s.table(...Ih),s.chair(0,-.42,-1);const[a,h]=mo.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;n.obox(a,h,1,0,.43,.43,o,o+.075),n.obox(a,h,1,0,.042,.042,o+.075,o+2.54),n.obox(a,h,1,0,.076,.076,o+2.51,o+2.56);const i=(f,g,d)=>{const v=f*Math.PI/8;return[a+d*Math.cos(v),o+g,h+d*Math.sin(v)]},p=f=>i(f,f%2?1.17:1.08,f%2?.117:.169),u=f=>i(f,2.2,f%2?.054:.08),m=f=>i(f,2.52,.032);for(let f=0;f<16;f++)e.quad(p(f),p(f+1),i(f+1,1.26,.02),i(f,1.26,.02)),e.quad(p(f),u(f),u(f+1),p(f+1)),e.quad(u(f),m(f),m(f+1),u(f+1));const l=r("nw-terrace-dining");l.table(..._h);for(const f of[-1,1])for(const g of[-.25,.25])l.chair(.86+g,.2+f*.75,f);const c=r("nw-terrace-bistro");c.table(...Eh);for(const f of[-1,1])c.chair(.62*f,0,f,!0)}const{grilleStation:Gh,lantern:Uf,shoulderStations:Xa}=Pd,Th=-.36,jh=[{centre:Xa[0],shift:Th},{centre:Xa[1],shift:0},{centre:Gh,shift:0}],cc=[1.3,2.2,4.7,5.6,6.5,7.4];function qh(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(lo.gateway.opening[1]-.022),r=Math.cos(o),s=-t*Math.sin(o);return{a:e-.75*r,c:n-.75*s,da:r,dc:s}}function Of(t,o){if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,r,s,a)=>{const h=Math.max(n-t,0,t-r),i=Math.max(s-o,0,o-a);return h*h+i*i<.2*.2};if(t<-.1){const{a:n,c:r,da:s,dc:a}=qh(o<0?-1:1),h=Math.max(0,Math.min(.75,(t-n)*s+(o-r)*a));return Math.hypot(t-n-h*s,o-r-h*a)<.216}if(o<0)return!1;for(const n of cc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}const xa=r0(lo.lane.to,[lo.lane.to[0]-lo.lane.from[0],lo.lane.to[1]-lo.lane.from[1]]),Dh=.0101,Cs=.742,Hf=(t,o)=>pt(xa,-t+Dh*o,o);function Yf(t,o){if(Math.abs(t-xa.ox)>2.1||Math.abs(o-xa.oz)>2.1)return!1;const[e,n]=we(xa,t,o),r=-e+Dh*n;return Math.abs(n)>=1.43||Math.abs(r)>=1.43?!1:r<-.705||r>.705&&Math.abs(n)>.705}function Xf(t){const o=(e,n,r,s)=>{const a=s.map(([h,i])=>Hf(h,n*i));n<0&&a.reverse(),e.horizontal(a,r);for(let h=0;h<a.length;h++){const[i,p]=a[h],[u,m]=a[(h+1)%a.length];e.quad([i,-.012,p],[u,-.012,m],[u,r,m],[i,r,p])}};for(const e of[1,-1]){const n=e>0,r=n?5.91:1.67,s=n?7.34:1.81,a=Cs,h=.886,i=h-.006;o(t.painted,e,n?.5:.208,[[a,a],[r,a],[r,h],[h,h],[h,s],[a,s]]),n?o(t.coir,e,.385,[[i,i],[r,i],[r,2.09],[1.93,2.09],[1.93,s],[i,s]]):o(t.coir,e,.138,[[i,i],[r,i],[r,s],[i,s]])}}function Zf(t){const[,o,e]=ws.find(h=>h.id==="cervantes").pts,n=r0(o,[e[0]-o[0],e[1]-o[1]]),r=(h,i,p,u,m,l,c)=>{const[f,g,d,v]=E0(n,i,p,-m,-u),b=([M,S],k)=>[M,k,S];h.quad(b(v,l),b(d,l),b(d,c),b(v,c)),h.quad(b(g,l),b(f,l),b(f,c),b(g,c)),h.horizontal([f,g,d,v],c)};r(t.stucco,.9,6,1.9,2.16,-.02,1.85),r(t.painted,.91,5.99,1.87,2.19,1.85,1.91),bs(t.painted,n,1.85,.91,5.99,-1.9,-1.87),bs(t.painted,n,1.85,.91,5.99,-2.19,-2.16),r(t.painted,.9,6,1.93,2.13,1.91,1.97),r(t.painted,1.8,5.1,.75,.87,0,.2);const[s,a]=pt(n,3.45,-1.385);t.coir.obox(s,a,n.ax,n.az,4.55,1.045,-.01,.138)}function Kf(t){const o=new Ke,e=(s,a,h,i,p,u)=>{const[m,l]=pt(xa,-(s+a)/2,(h+i)/2);o.obox(m,l,xa.ax,xa.az,a-s,i-h,p,u)};o.seed=-1,e(.768,1.205,-Cs,Cs,-.006,.0015),o.seed=0,e(.9,1.06,-Cs,Cs,.0015,.003),o.seed=1,e(.9,.914,-Cs,Cs,.003,.006),e(1.046,1.06,-Cs,Cs,.003,.006);for(let s=0;s<=49;s++){const a=(s-24.5)*.03;e(.914,1.046,Math.max(-Cs,a-.008),Math.min(Cs,a+.008),.003,.006)}const n=Ue({key:"elena-corner-drain",surface:`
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
}`}),r=new l0(o.build(),n);r.name="elena-corner-drain",r.receiveShadow=!0,t.add(r)}function bs(t,o,e,n,r,s,a){t.horizontal(E0(o,n,r,s,a),e,!1)}function Wh(t){const o=(n,r,s,a,h,i,p)=>{const[u,m]=pt(t,(r+s)/2,(a+h)/2);n.obox(u,m,t.ax,t.az,s-r,h-a,i,p)};return{box:o,cap:(n,r,s,[a,h,i,p],[u,m,l,c])=>{o(n,a,h,i,p,r,s),a<u&&bs(n,t,r,a,u,i,p),m<h&&bs(n,t,r,m,h,i,p),i<l&&bs(n,t,r,u,m,i,l),c<p&&bs(n,t,r,u,m,c,p)}}}function Jf(t){const{from:o,to:e}=lo.lane,n=r0(o,[e[0]-o[0],e[1]-o[1]]),{box:r,cap:s}=Wh(n);r(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:i}=lo.gardenWindow,p=-1.5-i/2,u=-1.5+i/2,m=a+h;r(t.timberDark,19.675,19.715,p,u,a,m);for(let w=0;w<24;w++){const x=a+w*h/24;r(t.timberDark,19.713,19.73,p+.025,u-.025,x,x+h/24-.007),w>0&&bs(t.timberDark,n,x,19.715,19.73,p+.025,u-.025)}r(t.painted,19.66,19.84,p-.045,u+.045,a-.075,a-.021),bs(t.painted,n,a-.075,19.68,19.84,p-.045,u+.045),s(t.terra,a-.021,a+.005,[19.66,19.855,p-.053,u+.053],[19.66,19.84,p-.045,u+.045]);for(let w=0;w<=6;w++){const x=p+.02+w*(i-.04)/6;r(t.ironG,19.782,19.802,x-.009,x+.009,a,m)}for(const w of[a+.05,m-.055]){r(t.ironG,19.798,19.822,p,u,w,w+.023);for(const x of[p+.02,u-.02])r(t.ironG,19.672,19.8,x-.012,x+.012,w,w+.023)}const l=pt(n,18.55,1.16),c=pt(n,19.55,.819),f=c[0]-l[0],g=c[1]-l[1],d=Math.hypot(f,g);t.painted.obox((l[0]+c[0])/2,(l[1]+c[1])/2,f/d,g/d,d,.119,0,.202),r(t.painted,19.985,20.099,.826,1.11,0,.201);for(const w of[-1,1]){const x=w*(i0+.125),P=(A,G,j,I,_)=>{const[E,T]=pt(ke,(A+G)/2,x);t.painted.obox(E,T,ke.ax,ke.az,G-A,2*j,I,_),bs(t.painted,ke,I,A,G,x-j,x+j)};P(-.325,-.29,.153,.776,1.633),P(-.339,.014,.182,1.633,1.67),P(-.357,.043,.201,1.67,1.75),P(-.367,.049,.206,1.75,1.768)}const{station:v,offset:b}=Uf,M=(w,x,P,A,G,j)=>{r(t.ironB,w,x,P,A,G,j),bs(t.ironB,n,G,w,x,P,A)};M(v-.044,v+.044,1.333,1.373,1.816,2.112);for(const w of[1.86,2.046])M(v-.018,20.076,1.35,1.389,w,w+.032);M(v-.016,v+.016,b-.016,1.35,1.971,2.001),M(v-.021,v+.021,b-.021,b+.021,1.95,2.04);const S=(w,x)=>{const P=w/28,A=P*Math.PI*1.7,G=.128-.105*P+(x<2?.009:-.009),[j,I]=pt(n,v+(x===0||x===3?.011:-.011),1.208+G*Math.cos(A));return[j,1.93-G*Math.sin(A),I]};for(let w=0;w<28;w++)for(let x=0;x<4;x++){const P=(x+1)%4;t.ironB.quad(S(w,x),S(w,P),S(w+1,P),S(w+1,x))}t.ironB.quad(S(28,0),S(28,1),S(28,2),S(28,3));const k=(w,x,P)=>M(v-w,v+w,b-w,b+w,x,P);k(.047,2.021,2.04),k(.081,2.04,2.066),k(.129,2.292,2.316),k(.032,2.36,2.381),k(.015,2.381,2.431);const z=(w,x,P,A,G,j)=>{const I=(_,E,T,R=0)=>{const q=_%4<2?1:-1,W=(_+1)%4<2?1:-1,[C,N]=pt(n,v+q*E-W*R,b+W*E+q*R);return[C,T,N]};for(let _=0;_<4;_++)if(w.quad(I(_,P,x),I(_+1,P,x),I(_+1,G,A),I(_,G,A)),j)for(const E of[_,_+1]){const T=E===_?j:-j,R=I(E,P+.002,x),q=I(E,P+.002,x,T),W=I(E,G+.002,A,T),C=I(E,G+.002,A);T>0?t.ironB.quad(R,q,W,C):t.ironB.quad(q,R,C,W)}};z(t.ceramic,2.065,.072,2.294,.112,.012),z(t.ironB,2.315,.121,2.369,.03,0),z(t.ironB,2.384,.014,2.404,.027,0),z(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((l[0]+c[0])/2+.15*n.cx,(l[1]+c[1])/2+.15*n.cz,f/d,g/d,d,.18,0,.174),r(t.coir,19.51,19.994,.864,1.34,0,.175),r(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:w,shift:x}of jh){const[P,A]=pt(n,0,x);Qf(t,{...n,ox:P,oz:A},w,x?2.24:2.04)}Xf(t),Zf(t),r(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),r(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),r(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),r(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),r(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),r(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Qf(t,o,e,n){const{box:r,cap:s}=Wh(o),a=(i,p,u,m,l,c,f)=>r(i,e+p,e+u,m,l,c,f);a(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),a(t.painted,-.565,.565,1.925,n,.34,1.82),a(t.painted,-.63,.63,1.57,2.02,.055,.37),bs(t.painted,o,.055,e-.63,e+.63,1.57,2.02),s(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),a(t.terra,-.475,.475,1.805,1.95,1.365,1.404),bs(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),bs(t.stucco,o,1.81,e-.565,e+.565,n,2.415),s(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),s(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const i of[.46,1.14,1.98,2.39]){a(t.ironG,-.557,.557,1.606,1.629,i,i+.018);for(const p of[-.548,.548])a(t.ironG,p-.01,p+.01,1.615,1.932,i,i+.018)}const h=(i,p,u)=>{const[m,l]=pt(o,e+i,p);return[m,u,l]};for(let i=0;i<11;i++){const p=(i-5)*.109,u=i%2===1,m=(c,f)=>{const g=u?20:1,d=(v,b)=>{const M=Math.PI*(4*v/g+b/2+.25);return h(p+.013*Math.cos(M),1.608+.013*Math.sin(M),c+(f-c)*v/g)};for(let v=0;v<g;v++)for(let b=0;b<4;b++)t.ironG.quad(d(v,b),d(v+1,b),d(v+1,b+1),d(v,b+1))};if(!u){m(.4,2.409);continue}m(.4,1.526),m(1.654,2.409);const l=(c,f,g)=>{const d=Math.PI*c/8;return h(p+(.045+f)*Math.cos(d),g,1.59+(.069+f)*Math.sin(d))};for(let c=0;c<16;c++){for(const f of[1.598,1.618]){const g=f===1.618?c:c+1,d=2*c+1-g;t.ironG.quad(l(g,.008,f),l(d,.008,f),l(d,-.008,f),l(g,-.008,f))}for(const f of[-.008,.008]){const g=f<0?c:c+1,d=2*c+1-g;t.ironG.quad(l(g,f,1.618),l(d,f,1.618),l(d,f,1.598),l(g,f,1.598))}}}}function tp(t,o){const e=new Ke;for(const{centre:s,shift:a}of jh){const[h,i]=pt(o,0,a),p={...o,ox:h,oz:i},u=(m,l,c,f,g,d)=>{const[v,b]=pt(p,s+m,(c+f)/2);e.obox(v,b,p.ax,p.az,l,f-c,g,d)};e.seed=-1,u(0,.88,1.896,1.95,1.4,2.425);for(const m of[-.22,.22]){e.seed=0;for(const l of[m-.194,m+.194])u(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){u(m,.35,1.852,1.905,l,l+.052);const c=s+m;l>1.404&&bs(e,p,l,c-.172,c+.172,1.852,1.896)}for(let l=0;l<22;l++){e.seed=1+l+(m>0?22:0);const c=1.456+.039*l+(l>=11?.052:0),f=(d,v,b)=>{const[M,S]=pt(p,s+m+d*.174,1.852+v);return[M,c+b,S]},g=(d,v,b,M)=>e.quad(f(1,d,v),f(-1,d,v),f(-1,b,M),f(1,b,M));g(0,0,0,.007),g(0,.007,.003,.0115),g(.003,.0115,.048,.034),g(.048,.024,0,0)}}}const n=Ue({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${Xa[0]}) < 1.;
  float u = gate ? station - ${Xa[0]} :
    (abs(station - ${Xa[1]}) < 1. ? station - ${Xa[1]} : station - ${Gh});
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852 - (gate ? ${Th} : 0.);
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
}`}),r=new l0(e.build(),n);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function ep(t,o){const{from:e,to:n}=lo.lane,r=r0(e,[n[0]-e[0],n[1]-e[1]]);tp(t,r),Kf(t);const s=(P,A,G)=>{const[j,I]=pt(r,P,A);return new at(j,G,I)},a=Yt(2461),h=new Ke,i=[],p=[],u=new at(0,1,0),m=(P,A,G,j)=>{const I=A.clone().sub(P).normalize(),_=new at(-r.cx,0,-r.cz).cross(I).normalize(),E=I.clone().cross(_),T=(W,C,N)=>{const V=N*Math.PI/3;return W.clone().addScaledVector(_,C*Math.cos(V)).addScaledVector(E,C*Math.sin(V)).toArray()},R=P.clone().addScaledVector(I,-G*.55),q=A.clone().addScaledVector(I,j*.55);for(let W=0;W<6;W++)h.quad(T(R,G,W),T(R,G,W+1),T(q,j,W+1),T(q,j,W))},l=(P,A)=>{m(P,A,.007,.002);for(let G=0;G<9;G++){const j=P.clone().lerp(A,.2+.1*G),I=G*2.4+a()*.5,_=new at(Math.cos(I),a()-.53,Math.sin(I)).normalize(),E=new Es().setFromUnitVectors(u,_);E.multiply(new Es().setFromAxisAngle(u,a()*Math.PI));const T=.061+.047*a();i.push(new H0().compose(j,E,new at(T,T,T))),p.push(new ge(.066,.147,.031).multiplyScalar(.58+a()*.83))}},c=(P,A,G)=>{const j=new Ws(P),I=6*(P.length-1),_=j.getPoints(I),E=new at(-r.cx,0,-r.cz),T=_.map((R,q)=>{const W=j.getTangent(q/I),C=E.clone().cross(W).normalize(),N=W.clone().cross(C),V=Fe.lerp(A,G,q/I)*(1+.06*Math.cos(1.2*q));return Array.from({length:10},(B,F)=>{const H=F*Math.PI/5+.016*q,K=V*(1+.09*Math.cos(3*H+.13*q));return R.clone().addScaledVector(C,K*Math.cos(H)).addScaledVector(N,K*Math.sin(H)).toArray()})});for(let R=1;R<T.length;R++){const q=T[R-1],W=T[R];for(let C=0;C<10;C++)h.quad(q[C],q[(C+1)%10],W[(C+1)%10],W[C])}return _},f=s(28.33,1.875,1.015),g=c([s(28.28,1.83,0),s(28.29,1.87,.48),s(28.31,1.89,.82),f,s(28.43,1.84,1.19),s(28.47,1.79,1.36),s(28.46,1.81,1.58),s(28.41,1.84,1.74),s(28.34,1.87,1.88)],.064,.026),d=[c([f,s(28.27,1.89,1.14),s(28.2,1.87,1.23),s(28.03,1.85,1.26),s(27.79,1.82,1.39)],.044,.019),c([g[24],s(28.49,1.77,1.24),s(28.53,1.73,1.37)],.022,.006),c([g[48],s(28.23,1.86,1.93),s(28.06,1.85,2.04),s(27.94,1.82,2.18),s(27.81,1.81,2.42)],.029,.012),c([g[43],s(28.43,1.78,1.96),s(28.39,1.76,2.11),s(28.32,1.79,2.32)],.019,.005),c([g[17],s(28.33,1.78,.99),s(28.24,1.77,1.15)],.015,.005)];for(const P of d)for(let A=0;A<7;A++){const G=P[Math.round((P.length-1)*(.13+.14*A))],j=new at((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);l(G,G.clone().add(j).addScaledVector(new at(r.cx,0,r.cz),-.105))}for(let P=0;P<13;P++){const A=18.65+.1*P,G=Math.max(1.04,1.32-.341*(A-18.55)),j=s(A,G,.15),I=s(A,G,.35+a()*.09);m(j,I,.016,.011);for(let _=0;_<11;_++){const E=_*2.4+a()*.3,T=s(A+.105*Math.cos(E),G+.15*Math.sin(E),.43+a()*.21);l(j.clone().lerp(I,.35+.065*_),T)}}const v=[c([d[0][12],s(28.16,1.83,1.36),s(28.22,1.81,1.51)],.024,.008),c([d[0][20],s(27.87,1.83,1.48),s(27.91,1.85,1.67),s(27.86,1.84,1.83),d[2][15]],.028,.008),c([d[2][7],s(28.15,1.82,2.08),s(28.21,1.81,2.32),s(28.16,1.8,2.53)],.015,.004)],b=new at(-r.cx,0,-r.cz),M=new at(r.ax,0,r.az),S=(P,A,G,j,I)=>{const _=new Es().setFromUnitVectors(u,A.normalize());_.multiply(new Es().setFromAxisAngle(u,a()*Math.PI)),i.push(new H0().compose(P,_,new at(G*j,G,G))),p.push(I)};for(const P of[...v,d[0],d[2],d[3],g.slice(15)])for(let A=2;A<P.length;A+=3){const G=P[A],j=a()*.18+.055,I=G.clone().addScaledVector(M,(a()-.5)*.3).addScaledVector(b,.045+a()*.105).addScaledVector(u,j);m(G,I,.005,.0018);for(let _=0;_<8;_++){const E=_*2.4+A,T=M.clone().multiplyScalar(Math.cos(E)).addScaledVector(b,.4+.65*Math.sin(E)).addScaledVector(u,a()-.9),R=new ge(.042,.087,.027).lerp(new ge(.145,.182,.044),a()**3);S(G.clone().lerp(I,.16+.12*_),T,.078+.046*a(),1.24,R)}}const k=(P,A,G,j)=>{const I=s(P,1.45,A);for(let _=0;_<212;_++){const E=.5+.5*Math.cos(_*2.39996),T=a()*Math.PI*1.26-.63*Math.PI,R=1.36*E-.36,q=Math.sqrt(1-R*R),W=M.clone().multiplyScalar(q*Math.sin(T)).addScaledVector(b,q*Math.cos(T)).addScaledVector(u,.85*R),C=I.clone().addScaledVector(W,G*.87),N=I.clone().addScaledVector(W,G*(.96+.12*a())).addScaledVector(u,.015+a()*.032);m(C,N,.003,.0016);const B=j&&a()<.29?new ge(.32,.35,.076):new ge(.059,.126,.038);for(let F=0;F<5;F++){const H=2.4*F+_,K=W.clone().multiplyScalar(.6).addScaledVector(u,.24+a()*.56).addScaledVector(b,.85*Math.cos(H)).addScaledVector(M,.85*Math.sin(H)),dt=B.clone().multiplyScalar((.54+a()*.82)*(.82+.38*E));S(C.clone().lerp(N,.32+.17*F),K,.071+a()*.043,1.08,dt)}}};k(28.05,.45,.395,!0),k(29.85,.45,.395,!1);const z=new uo;z.setAttribute("position",new P0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),z.setAttribute("uv",new P0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),z.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),z.computeVertexNormals();const w=new sl(z,o.leaves,i.length);i.forEach((P,A)=>{w.setMatrixAt(A,P),w.setColorAt(A,p[A])});const x=new l0(h.build(),o.bark);x.name="elena-grille-cane",w.name="elena-grille-leaves";for(const P of[x,w])P.castShadow=P.receiveShadow=!0,t.add(P)}const op=new Set(bn.map(t=>t.id)),sp=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),Ye=(t,o,e)=>[t,o,e],o0=(t,o,e)=>new at(t,o,e);function np(){const t=Ue({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Gs(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Ls(t,o){return Vo(t)>0===o?t:[...t].reverse()}function ap(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],r=t[(e+1)%t.length],s=t[(e+2)%t.length],a=(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0]);if(Math.abs(a)<1e-4)continue;const h=a>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function Bs(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,At(e,n));return Number.isFinite(o)?o:-1}function Vt(t,o,e,n,r,s,a,h,i,p=h){if(s<=1e-4||a<=1e-4||i<=h)return;const u=-r,m=n,l=s*.5,c=a*.5,f=(k,z)=>[o+n*k+u*z,e+r*k+m*z],g=f(-l,-c),d=f(l,-c),v=f(l,c),b=f(-l,c),M=h-p,S=(k,z)=>t.quad(Ye(k[0],h,k[1]),Ye(z[0],h,z[1]),Ye(z[0],i,z[1]),Ye(k[0],i,k[1]),0,M);S(d,g),S(v,d),S(b,v),S(g,b),t.quad(Ye(g[0],i,g[1]),Ye(b[0],i,b[1]),Ye(v[0],i,v[1]),Ye(d[0],i,d[1])),t.quad(Ye(d[0],h,d[1]),Ye(v[0],h,v[1]),Ye(b[0],h,b[1]),Ye(g[0],h,g[1]))}function S0(t,o,e,n,r,s,a=r,h=s,i=Math.min(r,a),p=t,u=t){const m=e[0]-o[0],l=e[1]-o[1],c=Math.hypot(m,l);if(c<.01||s<=r||h<=a)return;const f=m/c,d=-(l/c)*n*.5,v=f*n*.5,b=[o[0]-d,o[1]-v],M=[o[0]+d,o[1]+v],S=[e[0]-d,e[1]-v],k=[e[0]+d,e[1]+v],z=r-i,w=a-i;p.quadUV(Ye(S[0],a,S[1]),Ye(b[0],r,b[1]),Ye(b[0],s,b[1]),Ye(S[0],h,S[1]),[0,w],[c,z],[c,s-i],[0,h-i]),u.quadUV(Ye(M[0],r,M[1]),Ye(k[0],a,k[1]),Ye(k[0],h,k[1]),Ye(M[0],s,M[1]),[0,z],[c,w],[c,h-i],[0,s-i]),t.quadUV(Ye(b[0],r,b[1]),Ye(M[0],r,M[1]),Ye(M[0],s,M[1]),Ye(b[0],s,b[1]),[0,z],[n,z],[n,s-i],[0,s-i]),t.quadUV(Ye(k[0],a,k[1]),Ye(S[0],a,S[1]),Ye(S[0],h,S[1]),Ye(k[0],h,k[1]),[0,w],[n,w],[n,h-i],[0,h-i]),t.quad(Ye(b[0],s,b[1]),Ye(M[0],s,M[1]),Ye(k[0],h,k[1]),Ye(S[0],h,S[1])),t.quad(Ye(S[0],a,S[1]),Ye(k[0],a,k[1]),Ye(M[0],r,M[1]),Ye(b[0],r,b[1]))}function $0(t,o,e,n,r,s=r,a=.08){const h=e[0]-o[0],i=e[1]-o[1],p=Math.hypot(h,i);if(p<.01)return;const u=h/p,m=i/p,l=-m,c=u,f=.02,g=[o[0]-u*f,o[1]-m*f],d=[e[0]+u*f,e[1]+m*f],v=n*.5,b=n*.34,M=a*.42;i1(t,[[Ye(g[0]-l*v,r,g[1]-c*v),Ye(g[0]-l*v,r+M,g[1]-c*v),Ye(g[0]+l*v,r+M,g[1]+c*v),Ye(g[0]+l*v,r,g[1]+c*v)],[Ye(d[0]-l*v,s,d[1]-c*v),Ye(d[0]-l*v,s+M,d[1]-c*v),Ye(d[0]+l*v,s+M,d[1]+c*v),Ye(d[0]+l*v,s,d[1]+c*v)]]),i1(t,[[Ye(g[0]-l*v,r+M,g[1]-c*v),Ye(g[0]-l*b,r+a,g[1]-c*b),Ye(g[0]+l*b,r+a,g[1]+c*b),Ye(g[0]+l*v,r+M,g[1]+c*v)],[Ye(d[0]-l*v,s+M,d[1]-c*v),Ye(d[0]-l*b,s+a,d[1]-c*b),Ye(d[0]+l*b,s+a,d[1]+c*b),Ye(d[0]+l*v,s+M,d[1]+c*v)]])}function Xo(t,o,e,n,r,s=[],a=n){const h=Gs(e),i=Vo(h);if(h.length<3||Math.abs(i)<.1||r<=n)return;const p=i>0?h:[...h].reverse(),u=s.map(Gs).filter(c=>c.length>=3&&Math.abs(Vo(c))>.05).map(c=>Vo(c)<0?c:[...c].reverse());o.horizontal(p,r,!0,void 0,u),t.horizontal(p,n,!1,void 0,u);const m=n-a,l=(c,f)=>{const d=Vo(c)>0===f?c:[...c].reverse();for(let v=0;v<d.length;v++){const b=d[v],M=d[(v+1)%d.length];Math.hypot(M[0]-b[0],M[1]-b[1])<1e-4||t.quad(Ye(M[0],n,M[1]),Ye(b[0],n,b[1]),Ye(b[0],r,b[1]),Ye(M[0],r,M[1]),0,m)}};l(p,!0);for(const c of u)l(c,!1)}function rp(t,o,e,n,r=[]){const s=Gs(e);if(s.length<3||Math.abs(Vo(s))<.25)return;const a=Ls(s,!0),h=r.map(Gs).filter(i=>i.length>=3&&Math.abs(Vo(i))>.1).map(i=>Ls(i,!1));for(let i=0;i<a.length;i++){const p=a[i],u=a[(i+1)%a.length],m=u[0]-p[0],l=u[1]-p[1],c=Math.hypot(m,l);if(c<.1)continue;const f=l/c,g=-m/c,d=(p[0]+u[0])*.5+f*.06,v=(p[1]+u[1])*.5+g*.06;Vt(o,d,v,m/c,l/c,c+.16,.24,n-.06,n+.14)}if(h.length===0&&ap(a)){const[i,p]=ka(a),u=n+.12,m=n+.72,l=a.map(([f,g])=>[Mt(f,i,.34),Mt(g,p,.34)]),c=a.map(([f,g])=>{const d=f-i,v=g-p,b=Math.hypot(d,v)||1;return[f+d/b*.14,g+v/b*.14]});for(let f=0;f<a.length;f++){const g=(f+1)%a.length;t.quad(Ye(c[g][0],u,c[g][1]),Ye(c[f][0],u,c[f][1]),Ye(l[f][0],m,l[f][1]),Ye(l[g][0],m,l[g][1]))}t.horizontal(l,m,!0)}else Xo(t,t,a,n+.02,n+.24,h)}function l2(t,o,e,n,r,s,a,h,i,p,u,m=!0){const l=o(t.base.glass),c=o(t.base.timberDark),f=o(t.plaster);Vt(l,e+a*.02,n+h*.02,r,s,p,.04,i+.04,i+u-.04),Vt(c,e+a*.032,n+h*.032,r,s,p+.06,.05,i,i+.05),Vt(c,e+a*.032,n+h*.032,r,s,p+.06,.05,i+u-.05,i+u);for(const g of[-.5,0,.5])Vt(c,e+r*(g*p)+a*.035,n+s*(g*p)+h*.035,r,s,.045,.05,i+.04,i+u-.04);if(Vt(f,e+a*.055,n+h*.055,r,s,p+.14,.11,i-.05,i+.01),m){const g=p*.44;for(const d of[-1,1]){const v=d*(p*.5+g*.5+.03);Vt(c,e+r*v+a*.04,n+s*v+h*.04,r,s,g,.04,i+.02,i+u-.02)}}}function ba(t,o,e,n,r,s,a,h,i,p,u,m,l=.035){Vt(e(t),n+h*(l*.5),r+i*(l*.5),s,a,u+.05,l,p-m*.5-.025,p+m*.5+.025),Vt(e(o),n+h*(l+.012),r+i*(l+.012),s,a,u,.024,p-m*.5,p+m*.5)}function Mo(t,o,e,n,r,s,a=r,h=s){const i=e[0]-o[0],p=e[1]-o[1],u=Math.hypot(i,p);if(u<.16)return;const m=s-.08,l=h-.08;if(m<=r+.05||l<=a+.05)return;const c=Math.min(.06,u*.15),f=i/u,g=p/u,d=[o[0]+f*c,o[1]+g*c],v=[e[0]-f*c,e[1]-g*c],b=Math.max(.02,n-.22);S0(t,d,v,b,r,m,a,l)}function h2(t,o){const e=Gs(t),n=Math.abs(Vo(e));if(e.length<3||n<1)return null;const r=Ls(e,!0),s=r.length,a=[];for(let i=0;i<s;i++){const p=r[(i-1+s)%s],u=r[i],m=r[(i+1)%s],l=u[0]-p[0],c=u[1]-p[1],f=Math.hypot(l,c),g=m[0]-u[0],d=m[1]-u[1],v=Math.hypot(g,d);if(f<1e-4||v<1e-4)return null;const b=-c/f,M=l/f,S=-d/v,k=g/v,z=b+S,w=M+k,x=Math.hypot(z,w);if(x<.001)a.push([u[0]+b*o,u[1]+M*o]);else{const P=z/x,A=w/x,G=P*b+A*M,j=xo(o/Math.max(.35,G),o*.5,o*2.4);a.push([u[0]+P*j,u[1]+A*j])}}if(Vo(a)<Math.max(.25,n*.2))return null;for(const i of a)if(!B0(i[0],i[1],r))return null;return a}function ya(t,o,e,n,r=.14){const s=n-.08;if(s<=e+.1)return;const a=h2(o,r)??h2(o,r*.65);if(a){Xo(t,t,a,e,s);return}const h=Ls(Gs(o),!0);for(let i=0;i<h.length;i++){const p=h[i],u=h[(i+1)%h.length],m=u[0]-p[0],l=u[1]-p[1],c=Math.hypot(m,l);if(c<.6)continue;const f=-l/c,g=m/c,d=m/c,v=l/c,b=[p[0]+d*.2+f*r,p[1]+v*.2+g*r],M=[u[0]-d*.2+f*r,u[1]-v*.2+g*r];B0((b[0]+M[0])*.5,(b[1]+M[1])*.5,h)&&S0(t,b,M,.04,e,s)}}function cp(t,o,e,n,r,s,a,h){const i=Math.hypot(n,r)||1,p=n/i,m=r/i,l=-p,c=a*.5,f=h*.5,g=Ye(o-m*c,s-f,e-l*c),d=Ye(o+m*c,s-f,e+l*c),v=Ye(o+m*c,s+f,e+l*c),b=Ye(o-m*c,s+f,e-l*c);t.quadUV(g,d,v,b,[0,0],[1,0],[1,1],[0,1])}function Un(t,o,e,n,r,s,a,h,i,p,u=.024,m,l=.025){const c=Math.hypot(s,a)||1,f=s/c,g=a/c,d=g,v=-f;if(m){const b=Math.max(.014,u-.004);Vt(o(m),n+f*(b*.5+.002),r+g*(b*.5+.002),d,v,i+l*2,b,h-p*.5-l,h+p*.5+l)}cp(o(t.sign(e)),n+f*u,r+g*u,f,g,h,i,p)}function ip(t,o,e,n,r,s,a){const h=Math.hypot(r,s)||1,i=r/h,p=s/h,u=-p,m=i,l=o(t.base.ironBlack),c=o(t.base.timberDark),f=1.65;for(const g of[-.72,.72]){const d=e+u*g,v=n+m*g;Vt(l,d+i*.2,v+p*.2,u,m,.055,.06,a-.06,a+.44),Vt(l,d-i*.22,v-p*.22,u,m,.055,.06,a-.06,a+.44),Vt(l,d-i*.01,v-p*.01,u,m,.05,.48,a+.41,a+.46),Vt(l,d+i*.02,v+p*.02,u,m,.045,.42,a+.61,a+.65),Vt(l,d+i*.2,v+p*.2,u,m,.045,.045,a+.44,a+.63),Zt(l,o0(d-i*.22,a+.42,v-p*.22),o0(d-i*.31,a+.86,v-p*.31),.022,.018,6)}Vt(l,e,n,u,m,f-.16,.04,a+.38,a+.42);for(const g of[.18,.06,-.06,-.18])Vt(c,e+i*g,n+p*g,u,m,f,.085,a+.44,a+.475);for(const[g,d]of[[-.24,.56],[-.27,.69],[-.3,.82]])Vt(c,e+i*g,n+p*g,u,m,f,.045,a+d-.04,a+d+.04)}function d2(t,o,e,n,r,s,a=1.36,h=1.02,i=1.32){const p=o(t.greyBin),u=o(t.base.ironBlack),m=o(t.base.steel),l=At(e,n),c=-s,f=r,g=.1;for(const b of[-a*.38,a*.38])for(const M of[-h*.36,h*.36]){const S=e+r*b+c*M,k=n+s*b+f*M;Vt(u,S,k,r,s,.18,.08,l-.01,l+g*2)}const d=l+g*1.8,v=l+i-.14;Vt(p,e,n,r,s,a,h,d,v,l),Vt(p,e,n,r,s,a+.08,h+.08,v-.08,v+.02,l);for(const b of[-a*.28,0,a*.28])Vt(p,e+r*b,n+s*b,r,s,.06,h+.05,d+.08,v-.08,l);Vt(u,e,n,r,s,a+.04,h+.04,v+.02,v+.12),Vt(u,e,n,r,s,a-.08,h-.14,v+.12,l+i);for(const b of[-1,1])Vt(m,e+r*(b*(a*.5+.05)),n+s*(b*(a*.5+.05)),r,s,.08,.08,v-.24,v-.16)}function lp(t,o,e,n,r,s,a,h,i,p,u){const m=o(t.plaster),l=o(t.base.glass),c=o(t.base.timberDark),f=o(t.base.ironGreen),g=p*.5,d=i+u-g,v=10;for(let M=0;M<v;M++){const S=-g+p*M/v,k=-g+p*(M+1)/v,z=(S+k)*.5,w=Math.sqrt(Math.max(0,g*g-z*z)),x=k-S+.004;Vt(l,e+r*z+a*.02,n+s*z+h*.02,r,s,x,.04,i+.03,d+w);const P=g+.07,A=Math.sqrt(Math.max(0,P*P-z*z));Vt(m,e+r*z+a*.04,n+s*z+h*.04,r,s,x+.01,.06,d+w,d+A)}Vt(m,e+a*.06,n+h*.06,r,s,p+.2,.12,i-.07,i+.02);for(const M of[-1,1])Vt(c,e+r*(M*(g+.02))+a*.03,n+s*(M*(g+.02))+h*.03,r,s,.05,.05,i,d);const b=.065;for(const M of[-.72,-.36,0,.36,.72]){const S=M*g,k=d+Math.sqrt(Math.max(0,g*g-S*S))-.02;Zt(f,o0(e+r*S+a*b,i+.01,n+s*S+h*b),o0(e+r*S+a*b,k,n+s*S+h*b),.012,.012,6)}for(const M of[i+.35,d])Zt(f,o0(e-r*g+a*b,M,n-s*g+h*b),o0(e+r*g+a*b,M,n+s*g+h*b),.012,.012,6)}function Fa(t,o,e,n,r,s,a,h,i,p,u,m=.22){const l=o(t.plaster),c=o(t.base.glass),f=o(t.base.ironBlack),g=o(t.base.timberDark),d=p*.5,v=Math.min(d,u*m),b=i+u-v,M=10;for(let S=0;S<M;S++){const k=-d+p*S/M,z=-d+p*(S+1)/M,w=(k+z)*.5,x=z-k+.004,P=w/d,A=b+v*Math.sqrt(Math.max(0,1-P*P));Vt(f,e+r*w+a*.018,n+s*w+h*.018,r,s,x,.036,i+.02,A),Vt(c,e+r*w+a*.032,n+s*w+h*.032,r,s,x,.022,i+.05,A-.03);const G=d+.08,j=w/G,I=b+(v+.08)*Math.sqrt(Math.max(0,1-j*j));Vt(l,e+r*w+a*.048,n+s*w+h*.048,r,s,x+.012,.08,A,I)}for(const S of[-1,1])Vt(l,e+r*(S*(d+.045))+a*.042,n+s*(S*(d+.045))+h*.042,r,s,.09,.075,i,b+.02),Vt(g,e+r*(S*(d-.02))+a*.038,n+s*(S*(d-.02))+h*.038,r,s,.036,.035,i+.03,b);Vt(g,e+a*.04,n+h*.04,r,s,.036,.035,i+.03,i+u-.04),Vt(l,e+a*.06,n+h*.06,r,s,p+.2,.12,i-.055,i+.015),Vt(f,e+a*.04,n+h*.04,r,s,p+.14,.04,i-.075,i-.055)}function hp(t,o){const e=Y2(),n=o(t.plaster),r=o(t.base.soil),[s,a]=e.s,h=e.wall*.5,i=e.o[0]-h,p=e.o[1]+h,u=(i+p)*.5,m=(l,c,f,g,d)=>{const v=k0(l[0],l[1]),b=k0(c[0],c[1]),M=At(v[0],v[1]),S=At(b[0],b[1]);S0(f,v,b,g,M-.3,M+d,S-.3,S+d)};m([s,i],[a,i],n,e.wall,e.height),m([s,p],[a,p],n,e.wall,e.height),m([s+h,i-h],[s+h,p+h],n,e.wall,e.height),m([a-h,i-h],[a-h,p+h],n,e.wall,e.height),m([s+h,u],[a-h,u],r,Math.abs(i-p)-e.wall,e.height-.06)}function dp(t,o,e){const n=o(t.base.ironBlack),r=o(t.base.steel),[s,a]=Zo.wall.points,h=vs(Zo.wall.top),i=.26,p=Math.max(1,Math.round(b1/12)),u=(a[0]-s[0])/b1,m=(a[1]-s[1])/b1,l=Array.from({length:p+1},(k,z)=>{const w=z/p,x=Mt(s[0],a[0],w),P=Mt(s[1],a[1],w),A=i*.5;return{u:w*b1,g:At(x,P),left:[x+m*A,P-u*A],right:[x-m*A,P+u*A]}}),c=(k,z,w,x,P,A)=>e.quadUV(Ye(k[0],z-.3,k[1]),Ye(x[0],P-.3,x[1]),Ye(x[0],h,x[1]),Ye(k[0],h,k[1]),[w,-.3],[A,-.3],[A,h-P],[w,h-z]);for(let k=0;k<p;k++){const z=l[k],w=l[k+1];c(w.left,w.g,w.u,z.left,z.g,z.u),c(z.right,z.g,z.u,w.right,w.g,w.u)}const f=l[0],g=l[p];c(f.left,f.g,0,f.right,f.g,i),c(g.right,g.g,0,g.left,g.g,i),$0(e,s,a,i+.08,h,h,.09);const d=Math.min(...l.map(k=>k.g))-.3;Mo(o(t.plaster),s,a,i,d,h);const v=ds.ax,b=ds.az,M=-ds.cx,S=-ds.cz;for(const k of[-2.5,-3.25,-4,-4.75,-5.5]){const[z,w]=io(k,i*.5),P=At(z,w)+.16,A=.24;Vt(e,z+M*.01,w+S*.01,v,b,A+.07,.03,P-.035,P+A+.035),Vt(n,z+M*.022,w+S*.022,v,b,A,.024,P,P+A);for(const G of[.33,.67])Vt(r,z+M*.034,w+S*.034,v,b,A-.02,.014,P+A*G-.01,P+A*G+.01)}}function fp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=Zo.gatehouse.ring,[a,h]=ka(s),i=At(a,h),p=Bs(s),u=i+Zo.gatehouse.height;Xo(e,e,s,p-.3,u,[],i),ya(n,s,p-.3,u,.14);const m=Ls(Gs(s),!0);for(let l=0;l<m.length;l++){const c=m[l],f=m[(l+1)%m.length],g=f[0]-c[0],d=f[1]-c[1],v=Math.hypot(g,d),b=d/v,M=-g/v;Vt(r,(c[0]+f[0])*.5+b*.05,(c[1]+f[1])*.5+M*.05,g/v,d/v,v+.16,.16,u-.14,u-.03),$0(e,c,f,.3,u,u,.1)}for(const l of us.windows){const c=s[l.face[0]],f=s[l.face[1]],g=f[0]-c[0],d=f[1]-c[1],v=Math.hypot(g,d),b=g/v,M=d/v;let S=d/v,k=-g/v;const z=Mt(c[0],f[0],l.along),w=Mt(c[1],f[1],l.along);(z-a)*S+(w-h)*k<0&&(S=-S,k=-k),lp(t,o,z,w,b,M,S,k,i+l.sill,l.width,l.height)}{const l=us.plaque,c=s[l.face[0]],f=s[l.face[1]],g=f[0]-c[0],d=f[1]-c[1],v=Math.hypot(g,d),b=g/v,M=d/v;let S=d/v,k=-g/v;const z=Mt(c[0],f[0],l.along),w=Mt(c[1],f[1],l.along);(z-a)*S+(w-h)*k<0&&(S=-S,k=-k),ba(t.base.ceramicWhite,t.base.ceramicBlue,o,z,w,b,M,S,k,i+l.y,l.width,l.height)}for(const l of us.wings){const c=l.from,f=l.to,g=At(c[0],c[1]),d=At(f[0],f[1]);S0(e,c,f,l.thickness,g-.3,g+l.heights[0],d-.3,d+l.heights[1],Math.min(g,d)),$0(e,c,f,l.thickness+.06,g+l.heights[0],d+l.heights[1],.07),Mo(n,c,f,l.thickness,g-.3,g+l.heights[0],d-.3,d+l.heights[1])}{const[l,c]=us.plinth.at,[f,g]=us.plinth.face,d=Math.hypot(f,g)||1,v=f/d,b=g/d,M=-b,S=v,k=At(l,c),z=us.plinth.width,w=us.plinth.height,x=us.plinth.depth;Vt(e,l,c,M,S,z,x,k-.3,k+w,k),Vt(n,l,c,M,S,z-.16,x-.16,k-.3,k+w-.06,k),Vt(e,l,c,M,S,z+.08,x+.08,k+w,k+w+.06,k),Un(t,o,"picasso",l+v*(x*.5),c+b*(x*.5),v,b,k+w-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=us.pillar,[c,f]=[-111.8,-64.1],[g,d]=l.face,v=Math.hypot(g,d)||1,b=g/v,M=d/v,S=-M,k=b,z=At(c,f)+.22,w=.38,x=1.55;Vt(n,c,f,S,k,w,w,z-.5,z+x,z),Vt(n,c,f,S,k,w+.07,w+.07,z+x,z+x+.055,z);const P=c+b*(w*.5),A=f+M*(w*.5);ba(t.base.ironBlack,t.base.ceramicWhite,o,P,A,S,k,b,M,z+x*.68,w*.72,.22,.018),ba(t.base.ceramicWhite,t.disabledBlue,o,P,A,S,k,b,M,z+x*.48,w*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let j=0;j+1<l.length;j++){const I=l[j],_=l[j+1],E=At(I[0],I[1]),T=At(_[0],_[1]),R=E+2.05,q=T+2.05;S0(e,I,_,.26,E-.35,R,T-.35,q,Math.min(E,T)),$0(e,I,_,.32,R,q,.07),Mo(n,I,_,.26,E-.35,R,T-.35,q)}const c=us.juanGrisMouth,[f,g]=c.plaque.face,d=-g,v=f,[b,M]=c.plaque.at,S=At(b,M);Un(t,o,"juangris",b+f*.13,M+g*.13,f,g,S+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[k,z]=c.planter.at,w=At(k,z);Vt(e,k,z,d,v,c.planter.width,c.planter.depth,w-.25,w+c.planter.height,w),Vt(o(t.base.soil),k,z,d,v,c.planter.width-.14,c.planter.depth-.14,w+c.planter.height-.04,w+c.planter.height+.02);const[x,P]=c.cctv.at,A=At(x,P),G=o(t.base.steel);Zt(G,o0(x,A-.2,P),o0(x,A+c.cctv.poleHeight+.6,P),.025,.022,8),Vt(o(t.base.painted),x+f*.1,P+g*.1,d,v,.14,.16,A+c.cctv.poleHeight+.48,A+c.cctv.poleHeight+.6)}{const l=o(t.base.ironBlack),c=o(t.base.glass),f=[-108.34,-73.47],g=.918,d=-.397,v=-.397,b=-.918,M=-v,S=-b,k=(K,dt)=>[f[0]+g*K+v*dt,f[1]+d*K+b*dt],z=k(4,4.4),w=k(30.5,4.4),x=At(z[0],z[1]),P=At(w[0],w[1]);S0(e,z,w,.26,x-.7,x+1.25,P-.7,P+1.25,Math.min(x,P)),$0(e,z,w,.32,x+1.25,P+1.25,.06),Mo(n,z,w,.26,x-.7,x+1.25,P-.7,P+1.25);const A=k(17.5,11.05),G=At(A[0],A[1]),j=24,I=8.5,_=7.4;Vt(e,A[0],A[1],g,d,j,I,G-1,G+_,G),Vt(n,A[0],A[1],g,d,j-.32,I-.32,G-1,G+_-.1,G);const E=k(17.5-j*.5,6.8),T=k(17.5+j*.5,6.8),R=k(17.5-j*.5,15.3),q=k(17.5+j*.5,15.3),W=G+_+.42;for(const[K,dt]of[[E,T],[T,q],[q,R],[R,E]])S0(e,K,dt,.3,G+_-.05,W),$0(e,K,dt,.38,W,W,.07);const C=k(25.2,11.4),N=_+1.35;Vt(e,C[0],C[1],g,d,7.2,7.6,G+_-.2,G+N,G),Vt(e,C[0],C[1],g,d,7.46,7.86,G+N,G+N+.08,G);const V=k(22.6,6.8),B=At(V[0],V[1]);Vt(l,V[0]+M*.03,V[1]+S*.03,g,d,2.35,.08,B-.05,B+2.55),Vt(e,V[0]+M*.08,V[1]+S*.08,g,d,2.65,.14,B+2.55,B+2.75),Vt(l,V[0]+M*.03,V[1]+S*.03,g,d,1.85,.08,B+3.45,B+5.75),Vt(c,V[0]+M*.05,V[1]+S*.05,g,d,1.68,.04,B+3.5,B+5.68),Vt(e,V[0]+M*.34,V[1]+S*.34,g,d,2.25,.68,B+3.28,B+3.45);const F=[V[0]-g*1.05+M*.62,V[1]-d*1.05+S*.62],H=[V[0]+g*1.05+M*.62,V[1]+d*1.05+S*.62];Zt(l,o0(F[0],B+4.42,F[1]),o0(H[0],B+4.42,H[1]),.022,.022,6);for(let K=0;K<=6;K++){const dt=K/6,mt=Mt(F[0],H[0],dt),Dt=Mt(F[1],H[1],dt);Zt(l,o0(mt,B+3.45,Dt),o0(mt,B+4.42,Dt),.012,.012,5)}for(const K of[10.5,16.5]){const dt=k(K,6.8);Fa(t,o,dt[0],dt[1],g,d,M,S,G+4.15,1.25,1.35,.16)}}}function pp(t,o,e){const n=o(t.plaster),r=o(t.binDado),s=o(t.concrete),a=o(t.base.timberGreen),h=o(t.base.ironGreen),i=o(t.base.ironBlack),p=o(t.base.steel),u=o(t.base.lifeRing),m=o(t.base.glass),l=o(t.base.painted),c=wo.binYard,f=c.front[0],g=c.front[1],d=c.northEnd[1],v=c.southEnd[1],b=c.roadFace[0],M=c.roadFace[1],S=At((f[0]+g[0])*.5,(f[1]+g[1])*.5),k=S+2.65,z=c.thickness;Xo(s,s,[f,g,d,b,M],S-.3,S+.02,[],S);{const[P,A]=io(-11,-1.6),[G,j]=io(-3,-1.6);S0(i,[P,A],[G,j],.12,S-.02,S+.03)}const x=(P,A,G)=>{const j=Math.hypot(A[0]-P[0],A[1]-P[1])||1;return[P[0]+(A[0]-P[0])*G/j,P[1]+(A[1]-P[1])*G/j]};{const P=Math.hypot(g[0]-f[0],g[1]-f[1]),A=(g[0]-f[0])/P,G=(g[1]-f[1])/P,j=G,I=-A,_=c.doorway.at-c.doorway.width*.5,E=c.doorway.at+c.doorway.width*.5,T=S+c.doorway.height,R=x(f,g,_),q=x(f,g,E);S0(e,f,R,z,S-.3,k,S-.3,k,S,e,r),S0(e,q,g,z,S-.3,k,S-.3,k,S,e,r),S0(e,R,q,z,T,k,T,k,S,e,r),$0(e,f,g,z+.06,k,k,.07),Mo(n,f,R,z,S-.3,k),Mo(n,q,g,z,S-.3,k),Mo(n,R,q,z,T,k);const W=x(f,g,c.doorway.at);Vt(i,W[0],W[1],A,G,c.doorway.width,.08,S-.05,T);for(const N of[-1,1]){const V=N*(c.doorway.width*.25);Vt(a,W[0]+A*V+j*.03,W[1]+G*V+I*.03,A,G,c.doorway.width*.48,.05,S+.02,T-.02),Vt(p,W[0]+A*(N*.08)+j*.065,W[1]+G*(N*.08)+I*.065,A,G,.025,.035,S+.95,S+1.15)}const C=(N,V)=>{const[B,F]=x(f,g,N);return[B+j*(z*.5),F+I*(z*.5),S+V]};{const[N,V,B]=C(5.5,1.93);Un(t,o,"rubbish",N,V,j,I,B,.72,.92,.026,t.base.steel,.018)}{const[N,V,B]=C(7.6,1.69);Un(t,o,"moto-p",N,V,j,I,B,.54,.54,.022,t.base.ceramicWhite,.008)}{const[N,V,B]=C(8.9,1.28);Vt(u,N+j*.09,V+I*.09,A,G,.37,.18,B-.38,B+.38),Vt(m,N+j*.185,V+I*.185,A,G,.16,.02,B+.04,B+.24);const[F,H,K]=C(8.95,2.06);Un(t,o,"extintor",F,H,j,I,K,.26,.34,.022,t.base.ceramicWhite,.008)}for(const N of[6.3,7.35,8.4]){const[V,B]=x(f,g,N),F=At(V,B),H=.76,K=.16,dt=V+j*(z*.5),mt=B+I*(z*.5);Vt(i,dt+j*.009,mt+I*.009,A,G,H,.02,F+.005,F+K),Vt(e,dt+j*.02,mt+I*.02,A,G,H+.16,.032,F+K,F+K+.04);for(const Dt of[-1,1])Vt(e,dt+A*(Dt*(H*.5+.045))+j*.02,mt+G*(Dt*(H*.5+.045))+I*.02,A,G,.09,.032,F-.02,F+K+.04)}{const[N,V,B]=C(3.24,1.97);Vt(l,N+j*.06,V+I*.06,A,G,.3,.12,B-.23,B+.23),Vt(u,N+j*.115,V+I*.115,A,G,.2,.02,B-.15,B+.15)}{const[N,V]=x(f,g,9.1);Vt(e,N+j*(z*.5+.25),V+I*(z*.5+.25),A,G,1,.5,S-.25,S+.45,S),Vt(o(t.base.soil),N+j*(z*.5+.25),V+I*(z*.5+.25),A,G,.86,.36,S+.41,S+.46)}}{const P=Math.min(At(g[0],g[1]),At(d[0],d[1]));S0(e,g,d,z,P-.3,k,P-.3,k,S,e,r),$0(e,g,d,z+.06,k,k,.07),Mo(n,g,d,z,P-.3,k)}{const P=At(f[0],f[1]),A=At(v[0],v[1]);S0(e,f,v,z,P-.3,k,A-.3,k,S,r,e),$0(e,f,v,z+.06,k,k,.07),Mo(n,f,v,z,P-.3,k,A-.3,k)}{const P=b[0]-d[0],A=b[1]-d[1],G=Math.hypot(P,A),j=P/G,I=A/G,_=-I,E=j,T=[d[0]+_*.16,d[1]+E*.16],R=[b[0]+_*.16,b[1]+E*.16];S0(r,T,R,.06,S-.05,Math.min(k,vs(Zo.wall.top)),S-.05,Math.min(k,vs(Zo.wall.top)),S,r,r);const[q,W]=io(-.75,-.2);ba(t.base.ironBlack,t.base.ceramicWhite,o,q,W,j,I,_,E,S+1.45,.7,.68)}{const P=Math.hypot(M[0]-b[0],M[1]-b[1]),A=(M[0]-b[0])/P,G=(M[1]-b[1])/P,j=G,I=-A,_=Math.min(At(b[0],b[1]),At(M[0],M[1])),E=c.streetDoor,T=Math.max(.02,E.at-E.width*.5),R=Math.min(P-.02,E.at+E.width*.5),q=x(b,M,T),W=x(b,M,R),C=_+E.height;T>.05&&(S0(e,b,q,z,_-.3,k,_-.3,k,S,e,r),Mo(n,b,q,z,_-.3,k)),P-R>.05&&(S0(e,W,M,z,_-.3,k,_-.3,k,S,e,r),Mo(n,W,M,z,_-.3,k)),S0(e,q,W,z,C,k,C,k,S,e,r),$0(e,b,M,z+.06,k,k,.07),Mo(n,q,W,z,C,k);const N=x(b,M,E.at);Vt(i,N[0],N[1],A,G,E.width,.08,_-.05,C),Vt(a,N[0]+j*(z*.5+.04),N[1]+I*(z*.5+.04),A,G,E.width+.1,.06,_+.02,C+.02);for(let H=-3;H<=3;H++){const K=H*(E.width/7);Vt(h,N[0]+A*K+j*(z*.5+.075),N[1]+G*K+I*(z*.5+.075),A,G,.03,.018,_+.04,C)}const V=[b[0]-A*1.65+j*(z*.5+.09),b[1]-G*1.65+I*(z*.5+.09)],B=[M[0]-A*.35+j*(z*.5+.09),M[1]-G*.35+I*(z*.5+.09)];S0(i,V,B,.14,C+.02,C+.14);for(const H of[-.52,.52])Vt(p,N[0]+A*H+j*(z*.5+.08),N[1]+G*H+I*(z*.5+.08),A,G,.09,.08,C-.04,C+.09);const F=x(b,M,1.9);Vt(l,F[0]+j*(z*.5+.04),F[1]+I*(z*.5+.04),A,G,.14,.08,_+1.15,_+1.38),Vt(i,F[0]+j*(z*.5+.07),F[1]+I*(z*.5+.07),A,G,.16,.14,_+2.38,_+2.52)}{const P=f,A=[-41.6,30.35],G=At(P[0],P[1]),j=At(A[0],A[1]),I=2.05,_=1.55;S0(e,P,A,.24,G-.3,G+I,j-.3,j+_,Math.min(G,j)),$0(e,P,A,.3,G+I,j+_,.07),Mo(n,P,A,.24,G-.3,G+I,j-.3,j+_);const E=A[0]-P[0],T=A[1]-P[1],R=Math.hypot(E,T),q=E/R,W=T/R,C=-W,N=q,V=o(t.base.pot),B=o(t.base.soil),F=o(t.leaf);F.seed=.65;for(let H=0;H<5;H++){const K=.14+H*.18,dt=Mt(P[0],A[0],K)+C*.2,mt=Mt(P[1],A[1],K)+N*.2,Tt=At(dt,mt)+1.05+H%2*.26;Vt(V,dt,mt,q,W,.2,.16,Tt-.16,Tt-.04),Vt(V,dt,mt,q,W,.26,.2,Tt-.04,Tt+.06),Vt(B,dt,mt,q,W,.21,.15,Tt+.04,Tt+.08),Vt(F,dt+C*.02,mt+N*.02,q,W,.24,.18,Tt+.07,Tt+.24)}}}function up(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.maroonMetal),a=o(t.base.ironBlack),h=o(t.base.ironGreen),i=o(t.greyBin),p=o(t.base.steel),u=o(t.base.timberDark),m=o(t.base.timberBench),l=o(t.base.painted),c=wo.recess.points,f=vs(wo.recess.top);for(let g=0;g+1<c.length;g++){const d=c[g],v=c[g+1],b=At(d[0],d[1]),M=At(v[0],v[1]);S0(e,d,v,wo.recess.thickness,b-.3,f,M-.3,f,Math.min(b,M)),$0(e,d,v,wo.recess.thickness+.06,f,f,.07)}{const g=c[0],d=c[1],v=d[0]-g[0],b=d[1]-g[1],M=Math.hypot(v,b),S=v/M,k=b/M,z=k,w=-S,x=[g[0]+S*.65+z*.34,g[1]+k*.65+w*.34],P=[d[0]-S*.75+z*.34,d[1]-k*.75+w*.34],A=At(x[0],x[1])+.12,G=At(P[0],P[1])+.12,j=.44;S0(e,x,P,.42,A-.3,A+j,G-.3,G+j,Math.min(A,G)),$0(e,x,P,.5,A+j,G+j,.07),Mo(n,x,P,.42,A-.3,A+j,G-.3,G+j);for(const I of[.16,.22]){const _=g[0]+S*.155+z*I,E=g[1]+k*.155+w*I;Zt(l,o0(_,A-.1,E),o0(_,f-.04,E),.02,.02,8)}}{const g=wo.buildings[0],d=g.ring,v=vs(g.top),b=Bs(d),[M,S]=ka(d),k=At(M,S)+.12;Xo(n,n,d,b-.3,v,[],k);const z=Ls(Gs(d),!0),w=z.map(([K,dt])=>{const mt=K-M,Dt=dt-S,Tt=Math.hypot(mt,Dt)||1;return[K+mt/Tt*.18,dt+Dt/Tt*.18]}),x=z.map(([K,dt])=>[Mt(K,M,.32),Mt(dt,S,.32)]);Xo(r,r,w,v-.06,v+.05);for(let K=0;K<w.length;K++){const dt=(K+1)%w.length;r.quad(Ye(w[dt][0],v+.05,w[dt][1]),Ye(w[K][0],v+.05,w[K][1]),Ye(x[K][0],v+.24,x[K][1]),Ye(x[dt][0],v+.24,x[dt][1]))}r.horizontal(x,v+.24,!0);const P=d[3],A=d[2],G=A[0]-P[0],j=A[1]-P[1],I=Math.hypot(G,j),_=G/I,E=j/I,T=E,R=-_,q=Math.min(At(P[0],P[1]),At(A[0],A[1]))+.12,W=(K,dt,mt,Dt)=>{const Tt=P[0]+_*K,Ct=P[1]+E*K,jt=Math.min(q+mt,v-.16);Vt(a,Tt+T*.02,Ct+R*.02,_,E,dt+.08,.05,q,jt+.04,q),Vt(s,Tt+T*.036,Ct+R*.036,_,E,dt,.04,q+.02,jt,q),Dt&&Vt(a,Tt+T*.058,Ct+R*.058,_,E,.03,.02,q+.02,jt),ba(t.base.ironBlack,t.yellowBin,o,Tt+_*(dt*.26)+T*.055,Ct+E*(dt*.26)+R*.055,_,E,T,R,(q+jt)*.56,.18,.22,.018)};W(1.42,1.78,2.04,!0),W(3.38,.94,1.88,!1);const C=d[0],N=d[1],V=1.15,B=8,F=[.06,.35,.65,.94],H=[];for(const K of F){const dt=[Mt(P[0],A[0],K),Mt(P[1],A[1],K)],mt=[Mt(C[0],N[0],K),Mt(C[1],N[1],K)],Dt=[];for(let Tt=0;Tt<=B;Tt++){const Ct=Tt/B,jt=v+.1+Math.sin(Ct*Math.PI)*V;Dt.push(o0(Mt(dt[0],mt[0],Ct),jt,Mt(dt[1],mt[1],Ct)))}H.push(Dt);for(let Tt=0;Tt<B;Tt++)Zt(h,Dt[Tt],Dt[Tt+1],.018,.018,6)}for(let K=1;K<B;K++)for(let dt=0;dt+1<H.length;dt++)Zt(h,H[dt][K],H[dt+1][K],.01,.01,5)}{const[g,d]=wo.serviceGate.points,v=Math.min(At(g[0],g[1]),At(d[0],d[1]))+.12,b=v+wo.serviceGate.height,M=d[0]-g[0],S=d[1]-g[1],k=Math.hypot(M,S),z=M/k,w=S/k,x=w,P=-z,A=(g[0]+d[0])*.5,G=(g[1]+d[1])*.5;Vt(i,A,G,z,w,k,.08,v-.2,b),Vt(a,A+x*.045,G+P*.045,z,w,.035,.025,v,b),Vt(p,A+x*.045,G+P*.045,z,w,k+.06,.03,b-.05,b+.02)}{const g=wo.buildings[1],d=g.ring,v=vs(g.top),b=Bs(d),[M,S]=ka(d),k=At(M,S)+.12;Xo(n,n,d,b-.3,v,[],k);const z=Ls(Gs(d),!0);for(let q=0;q<z.length;q++)$0(n,z[q],z[(q+1)%z.length],.24,v,v,.06);const w=d[3],x=d[2],P=x[0]-w[0],A=x[1]-w[1],G=Math.hypot(P,A),j=P/G,I=A/G,_=I,E=-j,T=(w[0]+x[0])*.5,R=(w[1]+x[1])*.5;Vt(a,T+_*.02,R+E*.02,j,I,.86,.04,k+.4,v-.25),Vt(i,T+_*.036,R+E*.036,j,I,.78,.03,k+.44,v-.29)}{const[g,d]=wo.slattedGate.points,v=At(g[0],g[1]),b=At(d[0],d[1]),M=wo.slattedGate.height,S=d[0]-g[0],k=d[1]-g[1],z=Math.hypot(S,k),w=S/z,x=k/z,P=x,A=-w;S0(u,g,d,.08,v-.3,v+M,b-.3,b+M);const G=4;for(let I=0;I<=G;I++){const _=I/G,E=Mt(g[0],d[0],_),T=Mt(g[1],d[1],_),R=Mt(v,b,_);Vt(a,E,T,w,x,.09,.14,R-.3,R+M+.04)}const j=15;for(let I=0;I<j;I++){const _=.12+I/j*(M-.2),E=[g[0]+P*.055,g[1]+A*.055],T=[d[0]+P*.055,d[1]+A*.055];S0(m,E,T,.03,v+_,v+_+.09,b+_,b+_+.09)}}}function mp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.sandstone),h=o(t.concrete),i=o(t.base.ironBlack),p=o(t.base.ironGreen),u=o(t.base.steel),m=o(t.base.glass),l=o(t.base.timberDark),c=o(t.breezeBlock),f=Qi.buildings,g=k=>f.find(z=>z.id===k),d=wo.hotelWing.ring,v=vs(wo.hotelWing.top),b=Bs(d);Xo(e,r,d,b-.35,v,[],b),ya(n,d,b-.35,v,.14);{const k=d[2],z=d[1],w=z[0]-k[0],x=z[1]-k[1],P=Math.hypot(w,x),A=w/P,G=x/P,j=-G,I=A;Vt(s,(k[0]+z[0])*.5+j*.08,(k[1]+z[1])*.5+I*.08,A,G,P+.2,.24,v-.14,v+.08);{const R=[k[0]+A*6+j*.14,k[1]+G*6+I*.14],q=[k[0]+A*27+j*.14,k[1]+G*27+I*.14],W=At(R[0],R[1]),C=At(q[0],q[1]);S0(a,R,q,.26,W-.3,W+.72,C-.3,C+.72,Math.min(W,C)),$0(h,R,q,.32,W+.72,C+.72,.05)}const _=Cc.features.find(R=>R.id==="picasso-stone-plinth");if(_){const[R,q]=_.points,W=At(R[0],R[1]),C=At(q[0],q[1]);S0(a,R,q,.24,W-.3,W+_.height,C-.3,C+_.height,Math.min(W,C)),$0(h,R,q,.3,W+_.height,C+_.height,.05)}{const R=Cc.ramp.ring,q=Bs(R),W=q+Cc.ramp.rise,C=R[0],N=R[1],V=R[3],B=4;for(let K=0;K<B;K++){const dt=K/B,mt=(K+1)/B,Dt=Mt(q+.16,W,mt),Tt=[Mt(C[0],N[0],dt),Mt(C[1],N[1],dt)],Ct=[Mt(C[0],N[0],mt),Mt(C[1],N[1],mt)],jt=[Mt(V[0],R[2][0],mt),Mt(V[1],R[2][1],mt)],Ot=[Mt(V[0],R[2][0],dt),Mt(V[1],R[2][1],dt)];No(h,[Ye(Tt[0],Dt,Tt[1]),Ye(Ot[0],Dt,Ot[1]),Ye(jt[0],Dt,jt[1]),Ye(Ct[0],Dt,Ct[1])],0,q-.25)}const F=o0(C[0],q+.96,C[1]),H=o0(N[0],W+.96,N[1]);Zt(i,F,H,.02,.02,8),Zt(i,o0(C[0],q+.52,C[1]),o0(N[0],W+.52,N[1]),.014,.014,6);for(let K=0;K<=3;K++){const dt=K/3,mt=Mt(C[0],N[0],dt),Dt=Mt(C[1],N[1],dt),Tt=Mt(q,W,dt);Zt(i,o0(mt,Tt-.1,Dt),o0(mt,Tt+.96,Dt),.018,.018,6)}}const E=I,T=-j;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=k[0]+A*R,W=k[1]+G*R,C=v-1.06,N=1.65,V=1.1,B=N*.5,F=V*.5;Vt(e,q+j*.032,W+I*.032,A,G,N+.14,.06,C+F,C+F+.055),Vt(e,q+j*.032,W+I*.032,A,G,N+.14,.06,C-F-.055,C-F);for(const dt of[-1,1])Vt(e,q+A*(dt*(B+.035))+j*.032,W+G*(dt*(B+.035))+I*.032,A,G,.07,.06,C-F,C+F);const H=q+j*.024,K=W+I*.024;c.quadUV(Ye(H-E*B,C-F,K-T*B),Ye(H+E*B,C-F,K+T*B),Ye(H+E*B,C+F,K+T*B),Ye(H-E*B,C+F,K-T*B),[0,0],[N,0],[N,V],[0,V])}{const W=At(-18.6,36.2),C=5.25;Vt(h,-18.6,36.2,A,G,.34,.34,W-.2,W+.18),Zt(p,o0(-18.6,W+.14,36.2),o0(-18.6,W+1.4,36.2),.07,.056,8),Zt(u,o0(-18.6,W+1.38,36.2),o0(-18.6,W+C,36.2),.054,.038,8);const N=o0(-18.6+j*.85,W+C+.24,36.2+I*.85);Zt(u,o0(-18.6,W+C-.06,36.2),N,.024,.018,6),Vt(i,N.x+j*.14,N.z+I*.14,A,G,.22,.36,N.y-.04,N.y+.06),Vt(o(t.base.ceramicWhite),N.x+j*.14,N.z+I*.14,A,G,.16,.26,N.y-.06,N.y-.035)}}const M=g("6465301UF1366N_part2");if(M){const k=M.ring,z=Bs(k),w=vs(3.15);Xo(e,e,k,z-.35,w,[],z),ya(n,k,z-.35,w,.14);const x=Ls(Gs(k),!0),[P,A]=ka(x),G=x.map(([_,E])=>{const T=_-P,R=E-A,q=Math.hypot(T,R)||1;return[_+T/q*.34,E+R/q*.34]});Xo(e,h,G,w-.18,w+.06);const j=k[7],I=k[0];Zt(u,o0(j[0],w+.95,j[1]),o0(I[0],w+.95,I[1]),.02,.02,6);for(let _=0;_<=5;_++){const E=_/5,T=Mt(j[0],I[0],E),R=Mt(j[1],I[1],E);Zt(u,o0(T,w,R),o0(T,w+.95,R),.016,.016,6)}if(x.length>=4){const _=x[2],E=x[3],T=E[0]-_[0],R=E[1]-_[1],q=Math.hypot(T,R)||1,W=T/q,C=R/q,N=R/q,V=-T/q;{const B=Mt(_[0],E[0],.35),F=Mt(_[1],E[1],.35),H=At(B,F),K=1.56,dt=2.08;Vt(i,B+N*.018,F+V*.018,W,C,K+.08,.036,H-.05,H+dt+.04),Vt(u,B+N*.032,F+V*.032,W,C,K,.032,H+.01,H+dt-.01);const mt=11;for(let Dt=0;Dt<mt;Dt++){const Tt=Mt(-K*.46,K*.46,Dt/(mt-1));Vt(Dt%2===0?o(t.base.painted):u,B+W*Tt+N*.052,F+C*Tt+V*.052,W,C,.045,.016,H+.03,H+dt-.03)}Vt(i,B+N*.058,F+V*.058,W,C,.024,.016,H+.02,H+dt-.02),Vt(i,B+W*.08+N*.068,F+C*.08+V*.068,W,C,.035,.03,H+.96,H+1.12)}{const B=Mt(_[0],E[0],.78),F=Mt(_[1],E[1],.78),H=At(B,F),K=.72,dt=.86,mt=H+.52;Vt(i,B+N*.018,F+V*.018,W,C,K+.05,.034,mt-.025,mt+dt+.025);for(let Dt=0;Dt<9;Dt++){const Tt=Mt(mt+.05,mt+dt-.05,Dt/8);Vt(u,B+N*.038,F+V*.038,W,C,K-.02,.022,Tt-.018,Tt+.018)}}}{const _=ds.ax,E=ds.az;d2(t,o,-10.1,49.2,_,E,1.38,1.04,1.34),d2(t,o,-9.1,50.6,_,E,1.38,1.04,1.34)}}const S=g("6465301UF1366N_part4");if(S){const k=S.ring,z=Bs(k),w=vs(12.8);Xo(e,h,k,z-.4,w,[],z),ya(n,k,z-.4,w,.16);const x=Ls(Gs(k),!0);for(let T=0;T<x.length;T++){const R=x[T],q=x[(T+1)%x.length];S0(e,R,q,.32,w-.05,w+.55),$0(s,R,q,.4,w+.55,w+.55,.08)}const P=(T,R,q,W,C,N)=>{const V=R[0]-T[0],B=R[1]-T[1],F=Math.hypot(V,B),H=V/F,K=B/F,dt=[vs(4.1),vs(6.95),vs(9.8)],mt=(F-1.6)/C;for(const Ct of dt){const jt=(T[0]+R[0])*.5+q*(N*.5),Ot=(T[1]+R[1])*.5+W*(N*.5);Vt(e,jt,Ot,H,K,F-.25,N,Ct-.24,Ct),Vt(h,jt,Ot,H,K,F-.4,N-.08,Ct-.27,Ct-.235);const de=Ct+.09,Gt=Ct+1.04,ae=T[0]+H*.3+q*(N-.06),be=T[1]+K*.3+W*(N-.06),te=R[0]-H*.3+q*(N-.06),Ut=R[1]-K*.3+W*(N-.06);Zt(u,o0(ae,Gt,be),o0(te,Gt,Ut),.024,.024,6),Zt(u,o0(ae,de,be),o0(te,de,Ut),.016,.016,6);const Ie=Math.floor((F-.6)/.28);for(let ce=0;ce<=Ie;ce++){const Xt=ce/Ie,Ee=Mt(ae,te,Xt),De=Mt(be,Ut,Xt),Xe=ce%12===0?.02:.01;Zt(u,o0(Ee,Ct,De),o0(Ee,Gt,De),Xe,Xe,4)}for(let ce=0;ce<=C;ce++){const Xt=.8+ce*mt,Ee=T[0]+H*Xt+q*(N*.48),De=T[1]+K*Xt+W*(N*.48);if(Vt(e,Ee,De,H,K,.2,N*.94,Ct,Ct+2.68),Vt(n,Ee,De,H,K,.05,N*.75,Ct+.06,Ct+2.55),ce<C){const Xe=.8+(ce+.5)*mt,Jt=T[0]+H*Xe,$t=T[1]+K*Xe,et=mt*.74;Vt(h,Jt+q*.018,$t+W*.018,H,K,mt-.22,.035,Ct,Ct+2.64),Vt(i,Jt+q*.032,$t+W*.032,H,K,et+.04,.04,Ct+.01,Ct+2.24),Vt(m,Jt+q*.056,$t+W*.056,H,K,et-.04,.025,Ct+.04,Ct+2.19),Vt(l,Jt+q*.072,$t+W*.072,H,K,et+.06,.055,Ct+2.18,Ct+2.25),Vt(l,Jt+q*.072,$t+W*.072,H,K,et+.06,.055,Ct,Ct+.05);for(const kt of[-.5,-.16,.16,.5])Vt(l,Jt+H*(kt*et)+q*.074,$t+K*(kt*et)+W*.074,H,K,.052,.055,Ct+.04,Ct+2.2)}}}const Dt=(T[0]+R[0])*.5+q*(N*.52),Tt=(T[1]+R[1])*.5+W*(N*.52);Vt(e,Dt,Tt,H,K,F-.15,N+.12,w-.26,w),Vt(h,Dt,Tt,H,K,F-.3,N,w-.29,w-.255)},A=[-20.86,10.89],G=[11.55,48.76],j=Math.hypot(G[0]-A[0],G[1]-A[1]);P(A,G,-37.87/j,(G[0]-A[0])/j,11,1.65);const I=[-20,10.16],_=[-9.34,1.2],E=Math.hypot(_[0]-I[0],_[1]-I[1]);P(I,_,(_[1]-I[1])/E,-10.66/E,3,1.35)}}function gp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.base.ironBlack),a=o(t.base.steel),h=o(t.base.painted),i=o(t.base.timberDark),p=o(t.base.awning);{const[u,m]=xn.tower.centre,l=xn.tower.turn*Math.PI/180,c=Math.cos(l),f=Math.sin(l),g=vs(xn.tower.top),d=At(u,m),v=d-.55,b=2.7*.5,M=2.15*.5,S=(E,T,R)=>[u+E*c-T*f,R,m+E*f+T*c],k=[[-1,-1],[1,-1],[1,1],[-1,1]],z=k.map(([E,T])=>S(E*b,T*b,v)),w=k.map(([E,T])=>S(E*M,T*M,g));for(let E=0;E<4;E++){const T=(E+1)%4;e.quadUV(z[T],z[E],w[E],w[T],[0,v-d],[2.7,v-d],[2.42,g-d],[.28,g-d])}e.quad(w[0],w[3],w[2],w[1]),e.quad(z[0],z[1],z[2],z[3]),Vt(n,u,m,c,f,1.85,1.85,v,g-.12,d),Vt(e,u,m,c,f,2.3,2.3,g-.16,g+.06);const x=g-1.56,P=g-.34,A=((x+P)*.5-v)/(g-v),G=Mt(b,M,A),j=[{nx:f,nz:-c,tx:c,tz:f},{nx:c,nz:f,tx:-f,tz:c},{nx:-f,nz:c,tx:-c,tz:-f},{nx:-c,nz:-f,tx:f,tz:-c}];for(const E of j)for(const T of[-.36,0,.36]){const R=u+E.nx*(G+.012)+E.tx*T,q=m+E.nz*(G+.012)+E.tz*T;Vt(s,R+E.nx*.008,q+E.nz*.008,E.tx,E.tz,.13,.036,x,P);for(const W of[-1,1])Vt(e,R+E.tx*(W*.088)+E.nx*.032,q+E.tz*(W*.088)+E.nz*.032,E.tx,E.tz,.048,.075,x-.04,P+.04);Vt(e,R+E.nx*.034,q+E.nz*.034,E.tx,E.tz,.224,.078,P,P+.05),Vt(e,R+E.nx*.034,q+E.nz*.034,E.tx,E.tz,.224,.078,x-.05,x)}const I=g+2.85;Vt(a,u,m,c,f,.24,.24,g+.04,g+.12),Zt(a,o0(u,g+.06,m),o0(u,I,m),.032,.018,8);const _=(E,T,R,q,W)=>{const C=-R,N=T;Zt(a,o0(u-T*q*.4,E,m-R*q*.4),o0(u+T*q*.6,E,m+R*q*.6),.014,.012,6);for(let V=0;V<W;V++){const B=V/(W-1),F=u+T*Mt(-q*.38,q*.56,B),H=m+R*Mt(-q*.38,q*.56,B),K=Mt(.44,.19,B);Zt(a,o0(F-C*K,E,H-N*K),o0(F+C*K,E,H+N*K),.009,.009,5)}};_(g+1.88,c,f,1.35,6),_(g+2.58,-f,c,1.05,5)}{const u=T1.ninetyMiles,m=u.ring,l=vs(u.top),c=Bs(m);Xo(e,e,m,c-.55,l,[],c),ya(n,m,c-.55,l,.14);const f=Ls(Gs(m),!0);for(let E=0;E<f.length;E++){const T=f[E],R=f[(E+1)%f.length];$0(e,T,R,.28,l,l,.08)}const g=m[0],d=m[1],v=d[0]-g[0],b=d[1]-g[1],M=Math.hypot(v,b),S=v/M,k=b/M,[z,w]=ka(m);let x=b/M,P=-v/M;((g[0]+d[0])*.5-z)*x+((g[1]+d[1])*.5-w)*P<0&&(x=-x,P=-P);const A=T1.sign,G=g[0]+S*A.along,j=g[1]+k*A.along;Un(t,o,"90miles",G,j,x,P,l-A.below-A.height*.5,A.width,A.height,.032,t.base.ironBlack,.02);const I=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],_=[2.45,2.2,2];for(let E=0;E+1<I.length;E++){const T=I[E],R=I[E+1],q=At(T[0],T[1]),W=At(R[0],R[1]),C=_[E];S0(e,T,R,.26,q-.55,q+C,W-.55,W+C,Math.min(q,W)),$0(e,T,R,.32,q+C,W+C,.07),Mo(n,T,R,.26,q-.55,q+C,W-.55,W+C);const N=R[0]-T[0],V=R[1]-T[1],B=Math.hypot(N,V),F=N/B,H=V/B,K=H,dt=-F,mt=(T[0]+R[0])*.5,Dt=(T[1]+R[1])*.5,Tt=(q+W)*.5;if(E===0){Vt(s,mt+K*.132,Dt+dt*.132,F,H,1.42,.045,Tt-.08,Tt+2.1);for(const be of[-1,1])Vt(h,mt+F*(be*.33)+K*.15,Dt+H*(be*.33)+dt*.15,F,H,.62,.036,Tt-.02,Tt+2.04);Vt(e,mt+K*.165,Dt+dt*.165,F,H,1.56,.075,Tt+2.1,Tt+2.2);const Ct=1.45,jt=.98,Ot=[mt-F*Ct+K*.14,Dt-H*Ct+dt*.14],de=[mt+F*Ct+K*.14,Dt+H*Ct+dt*.14],Gt=[de[0]+K*jt,de[1]+dt*jt],ae=[Ot[0]+K*jt,Ot[1]+dt*jt];No(p,[Ye(Ot[0],Tt+2.38,Ot[1]),Ye(de[0],Tt+2.38,de[1]),Ye(Gt[0],Tt+2.04,Gt[1]),Ye(ae[0],Tt+2.04,ae[1])],.055),S0(p,ae,Gt,.035,Tt+1.88,Tt+2.04),Zt(s,o0(ae[0],Tt+2,ae[1]),o0(Gt[0],Tt+2,Gt[1]),.018,.018,6);for(const[be,te]of[[Ot,ae],[de,Gt]])Zt(s,o0(be[0],Tt+2.06,be[1]),o0(te[0],Tt+2,te[1]),.014,.014,6),Zt(s,o0(be[0],Tt+1.72,be[1]),o0(te[0],Tt+2,te[1]),.012,.012,6)}else E===1&&(Vt(s,mt+K*.132,Dt+dt*.132,F,H,1.08,.05,Tt-.08,Tt+1.92),Vt(i,mt+K*.15,Dt+dt*.15,F,H,.98,.04,Tt-.02,Tt+1.88))}}{const u=T1.gardenWall,m=u.points;for(let l=0;l+1<m.length;l++){const c=m[l],f=m[l+1],g=At(c[0],c[1]),d=At(f[0],f[1]);S0(e,c,f,u.thickness,g-.45,g+u.height,d-.45,d+u.height,Math.min(g,d)),$0(e,c,f,u.thickness+.06,g+u.height,d+u.height,.07),Mo(n,c,f,u.thickness,g-.45,g+u.height,d-.45,d+u.height)}for(const l of[m[0],m[m.length-1]]){const c=At(l[0],l[1]);Vt(e,l[0],l[1],1,0,.34,.34,c-.45,c+u.height+.12,c),Vt(r,l[0],l[1],1,0,.4,.4,c+u.height+.12,c+u.height+.18)}}}function vp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.concrete),a=o(t.sandstone),h=o(t.base.ironGreen),i=o(t.base.ironBlack),p=o(t.base.painted);{const m=xn.eastTerrace,l=m.ring,c=[l[2],l[1],l[0]];for(let q=0;q+1<c.length;q++){const W=c[q],C=c[q+1],N=Math.hypot(C[0]-W[0],C[1]-W[1]),V=Math.max(1,Math.round(N/5));for(let B=0;B<V;B++){const F=[Mt(W[0],C[0],B/V),Mt(W[1],C[1],B/V)],H=[Mt(W[0],C[0],(B+1)/V),Mt(W[1],C[1],(B+1)/V)],K=At(F[0],F[1]),dt=At(H[0],H[1]);S0(e,F,H,m.wallThickness,K-.35,K+m.wallHeight,dt-.35,dt+m.wallHeight,Math.min(K,dt)),$0(r,F,H,m.wallThickness+.08,K+m.wallHeight,dt+m.wallHeight,.07),Mo(n,F,H,m.wallThickness,K-.35,K+m.wallHeight,dt-.35,dt+m.wallHeight)}}const f=Bs(l);Xo(s,s,l,f-.3,f+.14);const g=Qi.buildings.find(q=>q.id==="6465801UF1366N_part3"),d=l[3],v=l[4],M=(At(d[0],d[1])+At(v[0],v[1]))*.5+3.6;if(g){const q=Bs(g.ring);Xo(e,e,g.ring,q-.35,M,[],q),ya(n,g.ring,q-.35,M,.14)}const S=v[0]-d[0],k=v[1]-d[1],z=Math.hypot(S,k),w=S/z,x=k/z,P=-x,A=w,G=1.8,j=.2,I=[d[0]-w*.2,d[1]-x*.2],_=[v[0]+w*.2,v[1]+x*.2],E=[_[0]+P*G,_[1]+A*G],T=[I[0]+P*G,I[1]+A*G];No(n,[Ye(I[0],M,I[1]),Ye(T[0],M,T[1]),Ye(E[0],M,E[1]),Ye(_[0],M,_[1])],j);const R=M-j;for(let q=.9;q<=z-.5;q+=2.6){const W=[d[0]+w*q-P*.08,d[1]+x*q-A*.08],C=[d[0]+w*q+P*(G-.14),d[1]+x*q+A*(G-.14)];S0(n,W,C,.22,R-.34,R+.02,R-.22,R+.02)}}const u=Fs(34.65,-2.78);{const m=Mi.points,l=[m[0],m[1],u],c=Mi.thickness,f=(g,d,v,b,M,S,k)=>{const z=At(g[0],g[1])+.12,w=g[0]+b*(c*.5),x=g[1]+M*(c*.5);Vt(i,w+b*.012,x+M*.012,d,v,S+.08,.03,z-.04,z+k+.04),Vt(e,w+b*.04,x+M*.04,d,v,S+.22,.075,z+k+.03,z+k+.13);for(const P of[-1,1]){Vt(e,w+d*(P*(S*.5+.065))+b*.038,x+v*(P*(S*.5+.065))+M*.038,d,v,.09,.07,z-.04,z+k+.06);const A=w+d*(P*S*.25)+b*.025,G=x+v*(P*S*.25)+M*.025;Vt(p,A,G,d,v,S*.47,.035,z,z+k);for(const[j,I]of[[.14,k*.44],[k*.52,k-.14]])Vt(i,A+b*.018,G+M*.018,d,v,S*.34,.012,z+j,z+I),Vt(p,A+b*.022,G+M*.022,d,v,S*.3,.014,z+j+.025,z+I-.025)}Vt(i,w+b*.044,x+M*.044,d,v,.018,.012,z,z+k)};for(let g=0;g+1<l.length;g++){const d=l[g],v=l[g+1],b=v[0]-d[0],M=v[1]-d[1],S=Math.hypot(b,M),k=b/S,z=M/S,w=z,x=-k,P=Math.max(2,Math.round(S/4.2));for(let A=0;A<P;A++){const G=[Mt(d[0],v[0],A/P),Mt(d[1],v[1],A/P)],j=[Mt(d[0],v[0],(A+1)/P),Mt(d[1],v[1],(A+1)/P)],I=At((G[0]+j[0])*.5,(G[1]+j[1])*.5),_=g===1&&A===P-1?2.38:g===1?2.22:2.12,E=I+_,T=Math.min(At(G[0],G[1]),At(j[0],j[1]));S0(e,G,j,c,T-.45,E,T-.45,E,T),$0(e,G,j,c+.08,E,E,.08),Mo(n,G,j,c,T-.45,E);const R=At(G[0],G[1]);Vt(e,G[0]+w*.09,G[1]+x*.09,k,z,.38,c+.2,R-.45,E+.1,R),Vt(e,G[0]+w*.09,G[1]+x*.09,k,z,.44,c+.26,E+.1,E+.16)}if(g===l.length-2){const A=At(v[0],v[1]),G=2.46;Vt(e,v[0]+w*.08,v[1]+x*.08,k,z,.46,c+.24,A-.45,A+G,A),Vt(e,v[0]+w*.08,v[1]+x*.08,k,z,.52,c+.3,A+G,A+G+.08,A);const j=[v[0]-w*4.2,v[1]-x*4.2],I=At(j[0],j[1]);S0(e,v,j,.28,A-.45,A+2.25,I-.45,I+2.25,Math.min(A,I)),$0(e,v,j,.34,A+2.25,I+2.25,.07),Mo(n,v,j,.28,A-.45,A+2.25,I-.45,I+2.25)}g===1&&(f([Mt(d[0],v[0],.72),Mt(d[1],v[1],.72)],k,z,w,x,1.62,1.98),f([Mt(d[0],v[0],.28),Mt(d[1],v[1],.28)],k,z,w,x,1.5,1.88))}}{const m=Fs(35.65,-2.92),l=[u,m,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,f=1.38;for(let g=0;g+1<l.length;g++){const d=l[g],v=l[g+1],b=At(d[0],d[1]),M=At(v[0],v[1]),S=Math.min(b,M);S0(a,d,v,.34,b-.4,b+c,M-.4,M+c,S),$0(s,d,v,.4,b+c,M+c,.06);const k=Math.hypot(v[0]-d[0],v[1]-d[1]),z=b+c+.06+f,w=M+c+.06+f,x=b+c+.14,P=M+c+.14;Zt(h,o0(d[0],z,d[1]),o0(v[0],w,v[1]),.022,.022,6),Zt(h,o0(d[0],x,d[1]),o0(v[0],P,v[1]),.018,.018,6);const A=Math.max(1,Math.round(k/2.2));for(let j=0;j<=A;j++){const I=j/A,_=Mt(d[0],v[0],I),E=Mt(d[1],v[1],I),T=Mt(b+c+.04,M+c+.04,I),R=Mt(z+.04,w+.04,I);Vt(h,_,E,1,0,.055,.055,T,R)}const G=Math.max(2,Math.floor(k/.15));for(let j=1;j<G;j++){const I=j/G,_=Mt(d[0],v[0],I),E=Mt(d[1],v[1],I),T=Mt(x,P,I),R=Mt(z,w,I);Zt(h,o0(_,T,E),o0(_,R,E),.01,.01,4)}}}}function wp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.concrete),h=o(t.greyBin),i=o(t.base.glass),p=o(t.base.timberDark),u=o(t.base.timber),m=o(t.azulejo),l=o(t.base.ironBlack),c=o(t.base.ironGreen),f=o(t.base.steel),g=o(t.base.lawn),d=Qi.buildings;for(const v of d){if(!v.floors||v.floors<=0||!v.ring||v.ring.length<3||op.has(v.id)||sp.has(v.id))continue;const b=Gs(v.ring);if(b.length<3||Math.abs(Vo(b))<1)continue;const[M,S,k,z]=Ji(b),[w,x]=ka(b),P=w>=-118&&k>=-118,A=w>=-136&&x<=-25;if(!P&&!A||M>44||z<-85||S>106)continue;const G=Bs(b),j=At(w,x),I=v.floors>=5,_=v.id==="6364501UF1366S_part5",E=v.id==="6365201UF1366N_part2",T=v.id==="6265501UF1366N_part4",R=v.id==="6265501UF1366N_part5",q=I?xo(v.floors,5,11)*3.05:T?3.45:v.floors===1?3.25:6.15,W=j+q,C=_||T||R,N=T||R||_||E||I,V=N?e:n;if(Xo(V,I?a:C?V:r,b,G-.45,W,v.holes??[],G),N&&ya(n,b,G-.45,W,.14),I){const B=Ls(b,!0);for(let F=0;F<B.length;F++){const H=B[F],K=B[(F+1)%B.length];S0(e,H,K,.34,W-.05,W+.7),$0(e,H,K,.4,W+.7,W+.7,.07);const dt=K[0]-H[0],mt=K[1]-H[1],Dt=Math.hypot(dt,mt);if(Dt<4.5)continue;const Tt=dt/Dt,Ct=mt/Dt,jt=mt/Dt,Ot=-dt/Dt,de=Math.min(v.floors,10),Gt=1.25,ae=Math.max(2,Math.floor((Dt-1.2)/3.8)),be=(Dt-1.2)/ae;for(let te=1;te<de;te++){const Ut=j+te*3.05;Vt(e,(H[0]+K[0])*.5+jt*(Gt*.5),(H[1]+K[1])*.5+Ot*(Gt*.5),Tt,Ct,Dt-.5,Gt,Ut-.2,Ut+.04),Vt(a,(H[0]+K[0])*.5+jt*(Gt*.5),(H[1]+K[1])*.5+Ot*(Gt*.5),Tt,Ct,Dt-.65,Gt-.08,Ut-.23,Ut-.195);const Ie=H[0]+Tt*.45+jt*(Gt-.06),ce=H[1]+Ct*.45+Ot*(Gt-.06),Xt=K[0]-Tt*.45+jt*(Gt-.06),Ee=K[1]-Ct*.45+Ot*(Gt-.06);Zt(f,o0(Ie,Ut+1.04,ce),o0(Xt,Ut+1.04,Ee),.022,.022,5),Zt(f,o0(Ie,Ut+.12,ce),o0(Xt,Ut+.12,Ee),.015,.015,5);const De=Math.max(4,Math.floor((Dt-.9)/.55));for(let Xe=0;Xe<=De;Xe++){const Jt=Xe/De,$t=Mt(Ie,Xt,Jt),et=Mt(ce,Ee,Jt);Zt(f,o0($t,Ut+.04,et),o0($t,Ut+1.04,et),.011,.011,4)}for(let Xe=0;Xe<=ae;Xe++){const Jt=.6+Xe*be;if(Vt(e,H[0]+Tt*Jt+jt*(Gt*.48),H[1]+Ct*Jt+Ot*(Gt*.48),Tt,Ct,.18,Gt*.92,Ut+.04,Ut+2.86),Xe<ae){const $t=.6+(Xe+.5)*be,et=H[0]+Tt*$t,kt=H[1]+Ct*$t,ut=be*.72;Vt(a,et+jt*.016,kt+Ot*.016,Tt,Ct,be-.2,.032,Ut+.04,Ut+2.8),Vt(l,et+jt*.03,kt+Ot*.03,Tt,Ct,ut,.036,Ut+.06,Ut+2.26),Vt(i,et+jt*.052,kt+Ot*.052,Tt,Ct,ut-.08,.024,Ut+.1,Ut+2.22),Vt(p,et+jt*.066,kt+Ot*.066,Tt,Ct,ut+.04,.045,Ut+2.2,Ut+2.27);for(const It of[-.5,0,.5])Vt(p,et+Tt*(It*ut)+jt*.066,kt+Ct*(It*ut)+Ot*.066,Tt,Ct,.05,.045,Ut+.08,Ut+2.22)}}}}}else{const B=Ls(b,!0);if(C)for(let F=0;F<B.length;F++){const H=B[F],K=B[(F+1)%B.length];S0(e,H,K,.28,W-.05,W+.34),$0(e,H,K,.34,W+.34,W+.34,.07)}else rp(r,s,b,W,v.holes??[]);for(let F=0;F<B.length;F++){if(_&&(F===4||F===8||F===19)||E&&(F===0||F===6)||T||R)continue;const H=B[F],K=B[(F+1)%B.length],dt=K[0]-H[0],mt=K[1]-H[1],Dt=Math.hypot(dt,mt);if(Dt<3.6)continue;const Tt=(H[0]+K[0])*.5,Ct=(H[1]+K[1])*.5;if(Tt<-122||Tt>34||Ct<-75||Ct>92)continue;const jt=dt/Dt,Ot=mt/Dt,de=mt/Dt,Gt=-dt/Dt,ae=At(Tt,Ct),be=Math.min(3,Math.max(1,Math.floor((Dt-1.2)/3.4)));for(let te=0;te<be;te++){const Ut=(te+.5)/be,Ie=Mt(H[0],K[0],Ut),ce=Mt(H[1],K[1],Ut),Xt=At(Ie,ce);l2(t,o,Ie,ce,jt,Ot,de,Gt,Xt+1.05,1.05,1.2,!0),v.floors>=2&&l2(t,o,Ie,ce,jt,Ot,de,Gt,Xt+3.95,1.05,1.2,!0)}Dt>5&&F===0&&ba(t.base.timberDark,t.base.ceramicWhite,o,H[0]+jt*.75,H[1]+Ot*.75,jt,Ot,de,Gt,ae+1.55,.24,.18,.025)}if(T){const F=B[0],H=B[1],K=H[0]-F[0],dt=H[1]-F[1],mt=Math.hypot(K,dt)||1,Dt=K/mt,Tt=dt/mt,Ct=dt/mt,jt=-K/mt;{const Ot=Mt(F[0],H[0],.84),de=Mt(F[1],H[1],.84),Gt=At(Ot,de),ae=1.02,be=2.08;Vt(l,Ot+Ct*.02,de+jt*.02,Dt,Tt,ae+.08,.04,Gt-.05,Gt+be+.04),Vt(u,Ot+Ct*.036,de+jt*.036,Dt,Tt,ae,.04,Gt,Gt+be);for(const te of[-.46,0,.46])Vt(p,Ot+Dt*(te*ae)+Ct*.056,de+Tt*(te*ae)+jt*.056,Dt,Tt,.045,.018,Gt+.02,Gt+be-.02);Vt(f,Ot-Dt*.36+Ct*.068,de-Tt*.36+jt*.068,Dt,Tt,.03,.035,Gt+.98,Gt+1.12),ba(t.base.ironBlack,t.base.ceramicWhite,o,Ot-Dt*.72,de-Tt*.72,Dt,Tt,Ct,jt,Gt+1.56,.22,.16,.02),Vt(l,Ot-Dt*.72+Ct*.08,de-Tt*.72+jt*.08,Dt,Tt,.14,.14,Gt+1.78,Gt+2.04)}{const Ot=Mt(F[0],H[0],.48),de=Mt(F[1],H[1],.48);Fa(t,o,Ot,de,Dt,Tt,Ct,jt,At(Ot,de)+1.02,1.56,1.16,.16);const Gt=Mt(F[0],H[0],.16),ae=Mt(F[1],H[1],.16);Fa(t,o,Gt,ae,Dt,Tt,Ct,jt,At(Gt,ae)+1.04,.9,1.08,.24)}{const Ot=Mt(F[0],H[0],.52)-Ct*1.4,de=Mt(F[1],H[1],.52)-jt*1.4,Gt=2.45;Vt(e,Ot,de,Dt,Tt,3.6,3.2,W-.1,W+Gt,j),Vt(n,Ot,de,Dt,Tt,3.3,2.9,W-.1,W+Gt-.08,j),Vt(e,Ot,de,Dt,Tt,3.74,3.34,W+Gt,W+Gt+.07,j),Fa(t,o,Ot+Ct*1.6,de+jt*1.6,Dt,Tt,Ct,jt,W+.72,.78,1.02,.32)}if(B.length>=8){const Ot=B[7],de=B[0],Gt=de[0]-Ot[0],ae=de[1]-Ot[1],be=Math.hypot(Gt,ae)||1,te=Gt/be,Ut=ae/be,Ie=ae/be,ce=-Gt/be,Xt=(Ot[0]+de[0])*.5,Ee=(Ot[1]+de[1])*.5;Fa(t,o,Xt,Ee,te,Ut,Ie,ce,At(Xt,Ee)+1.05,1.15,1.12,.22)}}if(R)for(let F=0;F<B.length;F++){const H=B[F],K=B[(F+1)%B.length],dt=K[0]-H[0],mt=K[1]-H[1],Dt=Math.hypot(dt,mt);if(Dt<3)continue;const Tt=dt/Dt,Ct=mt/Dt,jt=mt/Dt,Ot=-dt/Dt;if(jt<.25&&Ot>-.25)continue;const de=(H[0]+K[0])*.5,Gt=(H[1]+K[1])*.5,ae=At(de,Gt);Fa(t,o,de,Gt,Tt,Ct,jt,Ot,ae+3.85,1.05,1.18,.24)}if(E){const F=va.southGableWall,[H,K]=F.wallStart,[dt,mt]=F.wallEnd,Dt=dt-H,Tt=mt-K,Ct=Math.hypot(Dt,Tt)||1,jt=Dt/Ct,Ot=Tt/Ct,de=Tt/Ct,Gt=-Dt/Ct,ae=-de,be=-Gt,te=o(t.base.painted),Ut=F.window,Ie=Mt(H,dt,Ut.t),ce=Mt(K,mt,Ut.t),Xt=At(Ie,ce),Ee=Ut.width*.5,De=Xt+Ut.sillHeight,Xe=Xt+Ut.springHeight,Jt=Ut.archTopHeight-Ut.springHeight,$t=10;for(let ut=0;ut<$t;ut++){const It=-Ee+Ut.width*ut/$t,Ft=-Ee+Ut.width*(ut+1)/$t,Lt=(It+Ft)*.5,Nt=Ft-It+.004,ne=Lt/Ee,Kt=Xe+Jt*Math.sqrt(Math.max(0,1-ne*ne));Vt(i,Ie+jt*Lt+de*.015,ce+Ot*Lt+Gt*.015,jt,Ot,Nt,.03,De+.01,Kt);const re=Ee+.07,oe=Lt/re,pe=Xe+(Jt+.08)*Math.sqrt(Math.max(0,1-oe*oe));Vt(e,Ie+jt*Lt+de*.025,ce+Ot*Lt+Gt*.025,jt,Ot,Nt+.012,.05,Kt,pe)}Vt(e,Ie+de*.045,ce+Gt*.045,jt,Ot,Ut.width+.14,.09,De-.05,De+.01);const et=Ut.grilleDepth,kt=Xe+.04;for(let ut=0;ut<Ut.verticalBars;ut++){const It=Mt(-Ee,Ee,ut/(Ut.verticalBars-1)),Ft=Ie+jt*It+de*et,Lt=ce+Ot*It+Gt*et;Zt(l,o0(Ft,De+.01,Lt),o0(Ft,kt,Lt),.01,.01,6)}for(let ut=0;ut<Ut.horizontalBars;ut++){const It=Mt(De+.06,kt-.06,ut/(Ut.horizontalBars-1));Zt(l,o0(Ie-jt*(Ee+.015)+de*et,It,ce-Ot*(Ee+.015)+Gt*et),o0(Ie+jt*(Ee+.015)+de*et,It,ce+Ot*(Ee+.015)+Gt*et),.011,.011,6)}for(const ut of[-1,1])for(const It of[De+.12,kt-.1]){const Ft=Ie+jt*(ut*Ee),Lt=ce+Ot*(ut*Ee);Zt(l,o0(Ft,It,Lt),o0(Ft+de*et,It,Lt+Gt*et),.009,.009,5)}{const ut=Mt(H,dt,.91),It=Mt(K,mt,.91),Ft=At(ut,It),Lt=Ft+.44,Nt=Ft+1.04;Vt(te,ut+de*.011,It+Gt*.011,jt,Ot,.44,.022,Lt-.01,Nt+.01),Vt(l,ut+de*.014,It+Gt*.014,jt,Ot,.38,.024,Lt+.025,Nt-.025),Vt(te,ut+de*.018,It+Gt*.018,jt,Ot,.35,.028,Lt+.038,Nt-.038),Vt(f,ut-jt*.12+de*.033,It-Ot*.12+Gt*.033,jt,Ot,.03,.01,(Lt+Nt)*.5-.028,(Lt+Nt)*.5+.028)}{const ut=F.downpipe,It=Mt(H,dt,ut.t)+de*ut.offsetFromWall,Ft=Mt(K,mt,ut.t)+Gt*ut.offsetFromWall,Lt=At(It,Ft);Zt(te,o0(It,Lt+ut.bottomHeight,Ft),o0(It,Lt+ut.topHeight,Ft),ut.radius,ut.radius,10),Zt(te,o0(It,Lt+ut.topHeight-.1,Ft),o0(It,Lt+ut.topHeight+.02,Ft),ut.radius*1.15,ut.radius*1.55,10);for(const Nt of[.14,.52,.88]){const ne=Lt+Mt(ut.bottomHeight,ut.topHeight,Nt);Zt(te,o0(It,ne-.015,Ft),o0(It,ne+.015,Ft),ut.radius*1.18,ut.radius*1.18,10)}}for(let It=0;It<6;It++){const Ft=[Mt(H,dt,It/6)+de*.015,Mt(K,mt,It/6)+Gt*.015],Lt=[Mt(H,dt,(It+1)/6)+de*.015,Mt(K,mt,(It+1)/6)+Gt*.015],Nt=At(Ft[0],Ft[1]),ne=At(Lt[0],Lt[1]);S0(h,Ft,Lt,.03,Nt-.06,Nt+.14,ne-.06,ne+.14,Math.min(Nt,ne))}{const ut=[H+ae*.14,K+be*.14],It=[dt+ae*.14,mt+be*.14];$0(e,ut,It,.34,W+.06,W+.06,.14);const Ft=Math.floor((Ct-.6)/.22);for(let Lt=0;Lt<=Ft;Lt++){const Nt=.04+.92*(Lt/Math.max(1,Ft)),ne=Mt(H,dt,Nt),Kt=Mt(K,mt,Nt);Zt(s,o0(ne+ae*.24,W+.14,Kt+be*.24),o0(ne+ae*.95,W+.34,Kt+be*.95),.085,.08,6)}}{const ut=Mt(H,dt,.56)+ae*1.15,It=Mt(K,mt,.56)+be*1.15,Ft=W-.05,Lt=W+1.08;Vt(e,ut,It,jt,Ot,1.18,.64,Ft,Lt,j),Vt(n,ut,It,jt,Ot,.9,.36,Ft,Lt-.08,j),Vt(e,ut,It,jt,Ot,1.24,.7,Lt-.08,Lt+.04,j);const Nt=Lt+.04,ne=Nt+.36,Kt=.44,re=.52;Vt(l,ut,It,jt,Ot,Kt*.62,re*.78,Nt,Nt+.22);const oe=6;for(let pe=0;pe<oe;pe++){const ue=pe/oe,Be=(pe+1)/oe,xe=(ue+Be)*.5,Qt=Kt*(1-xe*.85),We=Mt(Nt,ne,ue),e0=Mt(Nt,ne,Be)+.015;for(const Je of[-1,1]){const v0=Je*(Qt*.5);Vt(s,ut+jt*v0,It+Ot*v0,jt,Ot,.075,re,We,e0)}}Zt(s,o0(ut-ae*(re*.52),ne+.02,It-be*(re*.52)),o0(ut+ae*(re*.52),ne+.02,It+be*(re*.52)),.055,.055,6)}{const ut=k0(136.15,-1.9),It=k0(139.55,-1.9),Ft=k0(136.15,-4.1),Lt=k0(139.55,-4.1),Nt=.44,ne=At(ut[0],ut[1]),Kt=At(It[0],It[1]),re=At(Ft[0],Ft[1]);S0(e,ut,It,.28,ne-.35,ne+Nt,Kt-.35,Kt+Nt,Math.min(ne,Kt)),$0(e,ut,It,.34,ne+Nt,Kt+Nt,.055),Mo(n,ut,It,.28,ne-.35,ne+Nt,Kt-.35,Kt+Nt),S0(e,ut,Ft,.28,ne-.35,ne+Nt,re-.35,re+Nt,Math.min(ne,re)),$0(e,ut,Ft,.34,ne+Nt,re+Nt,.055),Mo(n,ut,Ft,.28,ne-.35,ne+Nt,re-.35,re+Nt);const oe=Math.min(ne,Kt,re)+Nt-.04;Xo(g,g,[ut,It,Lt,Ft],oe-.35,oe);const[pe,ue]=va.junctionLantern.at,Be=At(pe,ue);Vt(e,pe,ue,jt,Ot,.54,.54,Be-.3,Be+Nt+.02,Be),Vt(c,pe,ue,jt,Ot,.28,.28,Be+Nt+.01,Be+Nt+.06);for(const xe of[-.1,.1])for(const Qt of[-.1,.1]){const We=pe+jt*xe-Ot*Qt,e0=ue+Ot*xe+jt*Qt;Zt(f,o0(We,Be+Nt+.05,e0),o0(We,Be+Nt+.085,e0),.013,.013,6)}}}}}{const v=[-62.95,53.61],b=[-49.77,45.71],M=b[0]-v[0],S=b[1]-v[1],k=Math.hypot(M,S),z=M/k,w=S/k,x=w,P=-z,A=Mt(v[0],b[0],.72),G=Mt(v[1],b[1],.72),j=At(A,G),I=2.6,_=.55,E=j+2.05,T=.98;for(const Gt of[-1,1]){const ae=A+z*(Gt*(T+.24))+x*(_*.5),be=G+w*(Gt*(T+.24))+P*(_*.5);Vt(e,ae,be,z,w,.48,_,j-.3,j+3.2,j)}const R=10;for(let Gt=0;Gt<R;Gt++){const ae=Mt(-T,T,Gt/R),be=Mt(-T,T,(Gt+1)/R),te=(ae+be)*.5,Ut=E+Math.sqrt(Math.max(0,T*T-te*te));Vt(e,A+z*te+x*(_*.5),G+w*te+P*(_*.5),z,w,be-ae+.02,_,Ut,j+3.2,j)}Vt(e,A+x*(_*.52),G+P*(_*.52),z,w,I+.14,_+.1,j+3.18,j+3.3,j),Vt(i,A+x*.06,G+P*.06,z,w,1.72,.05,j+.04,j+2.38),Vt(p,A+x*.09,G+P*.09,z,w,.07,.06,j+.04,j+2.38),Vt(p,A+x*.09,G+P*.09,z,w,1.8,.06,j+2.36,j+2.44);for(const Gt of[-1,1])Vt(p,A+z*(Gt*.88)+x*.09,G+w*(Gt*.88)+P*.09,z,w,.07,.06,j+.04,j+2.38);const q=Mt(v[0],b[0],.48),W=Mt(v[1],b[1],.48),C=At(q,W);Un(t,o,"oficinas-board",q,W,x,P,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[Gt,ae,be,te]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Ut=Mt(v[0],b[0],Gt),Ie=Mt(v[1],b[1],Gt),ce=At(Ut,Ie);Vt(i,Ut+x*.03,Ie+P*.03,z,w,ae-.14,.04,ce+be+.06,ce+te-.06),Vt(p,Ut+x*.05,Ie+P*.05,z,w,ae,.06,ce+te-.08,ce+te),Vt(p,Ut+x*.05,Ie+P*.05,z,w,ae,.06,ce+be,ce+be+.08);for(const Xt of[-1,1])Vt(p,Ut+z*(Xt*(ae*.5-.04))+x*.05,Ie+w*(Xt*(ae*.5-.04))+P*.05,z,w,.08,.06,ce+be,ce+te);Vt(e,Ut+x*.16,Ie+P*.16,z,w,ae+.36,.26,ce+te+.04,ce+te+.16,ce)}const N=[-49.37,46.04],V=[-45.29,43.53],B=V[0]-N[0],F=V[1]-N[1],H=Math.hypot(B,F),K=B/H,dt=F/H,mt=dt,Dt=-K,Tt=Mt(N[0],V[0],.5),Ct=Mt(N[1],V[1],.5),jt=At(Tt,Ct);Vt(i,Tt+mt*.04,Ct+Dt*.04,K,dt,1.45,.05,jt+.05,jt+2.25),Vt(p,Tt+mt*.06,Ct+Dt*.06,K,dt,1.55,.06,jt+2.22,jt+2.3),Vt(p,Tt+mt*.06,Ct+Dt*.06,K,dt,.07,.06,jt+.05,jt+2.25),Un(t,o,"comunidad",Tt,Ct,mt,Dt,jt+2.86,2.45,.56,.03,t.base.timberDark,.02);const Ot=-47.6,de=35.8;ip(t,o,Ot,de,-.45,-.89,At(Ot,de)+.04)}{const v=cn.frame.origin,b=cn.frame.toward,M=r0(v,[b[0]-v[0],b[1]-v[1]]),S=(I,_)=>pt(M,I,-_),k=M.ax,z=M.az,w=.62,x=1.05,P=cn.wall.thickness,A=cn.wall.pierWidth,G=(I,_)=>{const[E,T]=S(I,_),R=At(E,T);Vt(n,E,T,k,z,A,A,R-.28,R+x,R),Vt(n,E,T,k,z,A+.06,A+.06,R+x,R+x+.05)},j=(I,_,E,T,R,q)=>{const W=S(I,_),C=S(E,T);if(Math.hypot(C[0]-W[0],C[1]-W[1])<.15)return;const N=At(W[0],W[1]),V=At(C[0],C[1]);S0(n,W,C,q,N-.28,N+R,V-.28,V+R,Math.min(N,V)),$0(n,W,C,q+.05,N+R,V+R,.05)};for(const I of cn.patios){const _=I.kind==="verge",E=_?cn.wall.vergeHeight:w,T=_?cn.wall.vergeThickness:P,R="gate"in I&&Array.isArray(I.gate)?I.gate:null;if(R){const[q,W]=R;q-I.s0>.35&&j(I.s0,I.oFront,q-A*.4,I.oFront,E,T),I.s1-W>.35&&j(W+A*.4,I.oFront,I.s1,I.oFront,E,T),G(q,I.oFront),G(W,I.oFront);const C=S(q+A*.45,I.oFront),N=S(W-A*.45,I.oFront),V=Math.min(At(C[0],C[1]),At(N[0],N[1]));if(Math.hypot(N[0]-C[0],N[1]-C[1])>.3){S0(p,C,N,.045,V+.22,V+.29),S0(p,C,N,.045,V+.78,V+.85);const F=7;for(let H=0;H<F;H++){const K=(H+.5)/F,dt=Mt(C[0],N[0],K),mt=Mt(C[1],N[1],K);Vt(u,dt,mt,k,z,.065,.032,V+.06,V+.96)}}}else j(I.s0,I.oFront,I.s1,I.oFront,E,T);if(_||(G(I.s0,I.oFront),G(I.s1,I.oFront)),I.northWall&&j(I.s0,I.oFront,I.s0,I.oBack,w+.25,P),I.southWall&&j(I.s1,I.oFront,I.s1,I.oBack,w+.25,P),I.bench&&R){const q=R[0]>(I.s0+I.s1)*.5?I.s0+1.35:I.s1-1.35,[W,C]=S(q,I.oFront-.55),N=At(W,C);Vt(n,W,C,k,z,1.15,.42,N-.22,N+.46,N),Vt(m,W,C,k,z,1.18,.44,N+.46,N+.5)}}}}function xp(t,o){const e=o(np());dp(t,o,e),hp(t,o),fp(t,o,e),pp(t,o,e),up(t,o,e),mp(t,o,e),gp(t,o,e),vp(t,o,e),wp(t,o,e)}const Lh=()=>Ue({key:"e1-clay",surface:O2+`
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
}`});function An(t,o,e,n,r){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quad(o,e,n,r):t.quad(o,r,n,e)}function ic(t,o,e,n,r,s,a,h,i){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quadUV(o,e,n,r,s,a,h,i):t.quadUV(o,r,n,e,s,i,h,a)}function ma(t,o,e,n,r,s,a,h,i,p){const u=a1(o,e,r);u[0]*p[0]+u[1]*p[1]+u[2]*p[2]>=0?t.quadUV(o,e,n,r,s,a,h,i):t.quadUV(o,r,n,e,s,i,h,a)}function Z0(t,o,e,n){const[r,s,a,h]=o,p=(s[2]-r[2])*(h[0]-r[0])-(s[0]-r[0])*(h[2]-r[2])>=0?[r,s,a,h]:[r,h,a,s],u=Math.min(p[0][1],p[1][1],p[2][1],p[3][1]),m=n!==void 0?Math.min(n,u-.02):void 0;No(t,p,Math.max(.02,e),m)}function Ci(t,o,e,n,r,s,a){const h=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[i,p,u,m,l,c]=h>0?[o,e,n,r,s,a]:[o,n,e,r,a,s],f=a1(i,p,u),g=t.vertex(i,f,m[0],m[1]),d=t.vertex(p,f,l[0],l[1]),v=t.vertex(u,f,c[0],c[1]);t.tri(g,d,v)}function kr(t,o,e,n){if(t.length<3)return[];const r=[],s=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const h=t[a],i=t[(a+t.length-1)%t.length],p=s(h),u=s(i);if(p!==u){const m=h[o]-i[o],l=Math.abs(m)>1e-12?(e-i[o])/m:0,c=o===0?1:0,f=[0,0];f[o]=e,f[c]=i[c]+l*(h[c]-i[c]),r.push(f)}p&&r.push(h)}return r}function _o(t,o,e,n,r=[],s=(a,h)=>[a,h]){const a=g=>g.length>1&&g[0][0]===g[g.length-1][0]&&g[0][1]===g[g.length-1][1]?g.slice(0,-1):[...g],h=a(o);if(h.length<3)return;const i=r.map(a).filter(g=>g.length>=3),p=[...h,...i.flat()],u=Kn.triangulateShape(h.map(([g,d])=>new L0(g,d)),i.map(g=>g.map(([d,v])=>new L0(d,v)))),[m,l]=Ji(h),c=Math.floor(m/e)*e,f=Math.floor(l/e)*e;for(const[g,d,v]of u){const b=[p[g],p[d],p[v]],M=Math.min(b[0][0],b[1][0],b[2][0]),S=Math.max(b[0][0],b[1][0],b[2][0]),k=Math.min(b[0][1],b[1][1],b[2][1]),z=Math.max(b[0][1],b[1][1],b[2][1]),w=Math.floor((M-c)/e),x=Math.floor((S-c)/e),P=Math.floor((k-f)/e),A=Math.floor((z-f)/e);for(let G=w;G<=x;G++){const j=c+G*e,I=j+e;let _=kr(b,0,j,!0);if(_=kr(_,0,I,!1),!(_.length<3))for(let E=P;E<=A;E++){const T=f+E*e,R=T+e;let q=kr(_,1,T,!0);if(q=kr(q,1,R,!1),q.length<3)continue;const W=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],C=s(q[0][0],q[0][1]);for(let N=1;N+1<q.length;N++){const V=q[N],B=q[N+1],F=[V[0],n(V[0],V[1]),V[1]],H=[B[0],n(B[0],B[1]),B[1]];Ci(t,W,F,H,C,s(V[0],V[1]),s(B[0],B[1]))}}}}}function Eo(t,o,e,n,r,s,a,h,i,p){const u=Math.max(1,Math.ceil(Math.abs(n-e)/a)),m=Math.max(1,Math.ceil(Math.abs(s-r)/h));for(let l=0;l<u;l++){const c=Mt(e,n,l/u),f=Mt(e,n,(l+1)/u);for(let g=0;g<m;g++){const d=Mt(r,s,g/m),v=Mt(r,s,(g+1)/m),[b,M]=pt(o,c,d),[S,k]=pt(o,c,v),[z,w]=pt(o,f,v),[x,P]=pt(o,f,d),A=[b,i(b,M),M],G=[S,i(S,k),k],j=[z,i(z,w),w],I=[x,i(x,P),P],_=p?p(c,d,b,M):[c,d],E=p?p(c,v,S,k):[c,v],T=p?p(f,v,z,w):[f,v],R=p?p(f,d,x,P):[f,d];ic(t,A,G,j,I,_,E,T,R)}}}function X1(t,o,e=!1){const n=[],r=e?t.length:t.length-1;let s=0;for(let a=0;a<r;a++){const h=t[a],i=t[(a+1)%t.length],p=Math.hypot(i[0]-h[0],i[1]-h[1]);if(p<1e-5)continue;const u=Math.max(1,Math.ceil(p/o));for(let m=0;m<u;m++){const l=m/u;n.push({p:[Mt(h[0],i[0],l),Mt(h[1],i[1],l)],s:s+p*l})}s+=p}return!e&&t.length>0&&n.push({p:t[t.length-1],s}),n}function Ac(t,o){const e=t.length,n=[];for(let r=0;r<e;r++){const s=t[o?(r-1+e)%e:Math.max(0,r-1)],a=t[r],h=t[o?(r+1)%e:Math.min(e-1,r+1)];let i=a[0]-s[0],p=a[1]-s[1];const u=Math.hypot(i,p);u>1e-6&&(i/=u,p/=u);let m=h[0]-a[0],l=h[1]-a[1];const c=Math.hypot(m,l);c>1e-6&&(m/=c,l/=c);let f=u>1e-6&&c>1e-6?i+m:c>1e-6?m:i,g=u>1e-6&&c>1e-6?p+l:c>1e-6?l:p;const d=Math.hypot(f,g)||1;f/=d,g/=d;const v=-g,b=f;let M=1;if(u>1e-6&&c>1e-6){const S=-p,k=i,z=v*S+b*k;M=z>.35?xo(1/z,1,1.4):1.4}n.push({nx:v,nz:b,scale:M})}return n}function f2(t,o,e,n,r,s,a,h=0,i){const p=X1(o,r,!1);if(p.length<2)return;const u=Ac(p.map(c=>c.p),!1),m=[];for(let c=0;c<=s;c++)m.push(Mt(-e,n,c/s));const l=p.map((c,f)=>{const g=u[f];return m.map(d=>{const v=c.p[0]+g.nx*d*g.scale,b=c.p[1]+g.nz*d*g.scale;return[v,a(v,b),b]})});for(let c=0;c+1<l.length;c++){const f=p[c].s,g=p[c+1].s;for(let d=0;d<s;d++){const v=m[d],b=m[d+1];ic(t,l[c][d],l[c][d+1],l[c+1][d+1],l[c+1][d],[f,v],[f,b],[g,b],[g,v])}if(h>0){const d=i??t,v=l[c][0],b=l[c+1][0],M=u[c],S=[-M.nx,0,-M.nz];ma(d,[v[0],v[1]-h,v[2]],[b[0],b[1]-h,b[2]],b,v,[f,0],[g,0],[g,h],[f,h],S);const k=l[c][s],z=l[c+1][s],w=[M.nx,0,M.nz];ma(d,[k[0],k[1]-h,k[2]],[z[0],z[1]-h,z[2]],z,k,[f,0],[g,0],[g,h],[f,h],w)}}}function Rh(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:r,right:s,base:a,top:h})=>{const i=Math.max(h,a+.04);return[[r[0],a,r[1]],[r[0],i,r[1]],[s[0],i,s[1]],[s[0],a,s[1]]]});for(let r=0;r<e;r++){const s=n[r],a=n[(r+1)%e];for(let h=0;h<4;h++){const i=(h+1)%4;t.quad(s[h],s[i],a[i],a[h])}}}function Ms(t,o,e,n,r,s,a,h=.85){const i=X1(o,h,a);if(i.length<(a?3:2))return;const p=i.map(c=>c.p),u=Ac(p,a),m=e*.5,l=p.map((c,f)=>{const g=u[f],d=g.nx*m*g.scale,v=g.nz*m*g.scale,b=[c[0]-d,c[1]-v],M=[c[0]+d,c[1]+v],S=s(b[0],b[1]),k=s(M[0],M[1]),z=Math.min(S,k)-r,w=Math.max(Math.max(S,k)+n,z+.04);return{left:b,right:M,base:z,top:w}});a?Rh(t,l):Sa(t,l)}function p2(t,o,e,n,r,s){for(let a=0;a<s;a++){const h=a/s*Math.PI*2,i=(a+1)/s*Math.PI*2,p=Math.cos(h),u=Math.sin(h),m=Math.cos(i),l=Math.sin(i);for(let c=0;c+1<r.length;c++){const[f,g]=r[c],[d,v]=r[c+1];if(Math.hypot(d-f,v-g)<1e-5)continue;const b=[o+f*p,e+g,n+f*u],M=[o+d*p,e+v,n+d*u],S=[o+d*m,e+v,n+d*l],k=[o+f*m,e+g,n+f*l];if(f<1e-5&&d>1e-5){const z=a1(b,S,M),w=t.vertex(b,z,0,g),x=t.vertex(S,z,i*d,v),P=t.vertex(M,z,h*d,v);t.tri(w,x,P)}else if(d<1e-5&&f>1e-5){const z=a1(b,M,k),w=t.vertex(b,z,h*f,g),x=t.vertex(M,z,0,v),P=t.vertex(k,z,i*f,g);t.tri(w,x,P)}else t.quadUV(b,M,S,k,[h*f,g],[h*d,v],[i*d,v],[i*f,g])}}}function u2(t,o,e,n,r,s){const a=[0,1,0],h=t.vertex([o,e,n],a,o,n),i=t.vertexCount;for(let p=0;p<s;p++){const u=p/s*Math.PI*2,m=o+Math.cos(u)*r,l=n+Math.sin(u)*r;t.vertex([m,e,l],a,m,l)}for(let p=0;p<s;p++){const u=(p+1)%s;t.tri(h,i+u,i+p)}}function Do(t){const o=C2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function ci(t,o){const e=Vo(t)<0,n=Ac(t,!0),r=e?-1:1;return t.map((s,a)=>[s[0]+n[a].nx*o*r*n[a].scale,s[1]+n[a].nz*o*r*n[a].scale])}function Rs(t,o,e,n,r){const s=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(s.length<3)return;const a=Vo(s)<0,h=X1(s,e,!0),i=h.length;for(let p=0;p<i;p++){const u=h[p].p,m=h[(p+1)%i].p,l=m[0]-u[0],c=m[1]-u[1],f=Math.hypot(l,c);if(f<1e-5)continue;const g=a?1:-1,d=[-c/f*g,0,l/f*g],v=n(u[0],u[1]),b=n(m[0],m[1]),M=h[p].s,S=p+1<i?h[p+1].s:M+f;ma(t,[u[0],v-r,u[1]],[m[0],b-r,m[1]],[m[0],b,m[1]],[u[0],v,u[1]],[M,0],[S,0],[S,r],[M,r],d)}}function bp(t,o,e){if(B0(t,o,e))return 0;let n=1/0;const r=e.length;for(let s=0;s<r;s++){const a=e[s],h=e[(s+1)%r];n=Math.min(n,Yn(t,o,a[0],a[1],h[0],h[1]))}return n}function yp(t){const[o,e]=gn(t,0),n=Xn.cx,r=Xn.cz;for(let s=0;s+1<Bn.length;s++){const[a,h]=Bn[s],[i,p]=Bn[s+1],u=i-a,m=p-h,l=n*m-r*u;if(Math.abs(l)<1e-9)continue;const c=((a-o)*m-(h-e)*u)/l,f=((a-o)*r-(h-e)*n)/l;if(f>=-1e-4&&f<=1+1e-4)return c}return 8}function Mp(t,o,e){const n=Lh(),r=U1.every(([s,a])=>Number.isFinite(s)&&Number.isFinite(a))?U1:ln.centreRowPalms.items.map(s=>s.at);{const s=o(n),a=o(t.base.junctionStone),h=o(t.base.ironBlack),i=o(t.concrete),p=o(t.base.lawn),u=M=>M<=134.58?-.95:M<=135.8?Mt(-.95,-2.18,Os(134.58,135.8,M)):M<=140.1?-2.18:Mt(-2.18,-2.02,Os(140.1,140.5,M)),m=M=>M<=134?.95:M<=135.8?Mt(.95,2.02,Os(134,135.8,M)):M<=140.1?2.02:Mt(2.02,1.9,Os(140.1,140.5,M)),l=M=>Mt(0,.006,Os(123,124.2,M)),c=(M,S,k=0)=>{const[z,w]=k0(M,S);return[z,At(z,w)+k,w]},f=[],g=(M,S,k)=>{const z=Math.max(1,Math.ceil((S-M)/k));for(let w=0;w<z;w++)f.push(Mt(M,S,w/z))};g(123,134,.5),g(134,134.58,.3),g(134.58,135.8,.3),g(135.8,140.1,.45),g(140.1,140.5,.25),f.push(140.5);for(let M=0;M+1<f.length;M++){const S=f[M],k=f[M+1],z=u(S),w=m(S),x=u(k),P=m(k),A=l(S),G=l(k),j=[z,z*.5,0,w*.5,w],I=[x,x*.5,0,P*.5,P];for(let q=0;q<4;q++)An(s,c(S,j[q],A),c(S,j[q+1],A),c(k,I[q+1],G),c(k,I[q],G));const _=c(S,z,A),E=c(k,x,G),T=c(S,w,A),R=c(k,P,G);s.quad([E[0],E[1]-.45,E[2]],[_[0],_[1]-.45,_[2]],_,E),s.quad([T[0],T[1]-.45,T[2]],[R[0],R[1]-.45,R[2]],R,T)}{const S=l(140.5),k=c(140.5,u(140.5),S),z=c(140.5,m(140.5),S);s.quad([z[0],z[1]-.45,z[2]],[k[0],k[1]-.45,k[2]],k,z)}const d=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const M of d)for(let S=0;S<M.segs;S++){const k=Mt(M.o0,M.o1,S/M.segs),z=Mt(M.o0,M.o1,(S+1)/M.segs);Z0(a,[c(M.s0,k,.011),c(M.s0,z,.011),c(M.s1,z,.011),c(M.s1,k,.011)],.04)}const v=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const M of v){const S=M.ls*.5,k=M.lo*.5;Z0(h,[c(M.s-S,M.o-k,.012),c(M.s-S,M.o+k,.012),c(M.s+S,M.o+k,.012),c(M.s+S,M.o-k,.012)],.03);const z=S-.035,w=k-.035,x=M.kind==="concrete"?i:h,P=M.kind==="concrete"?.015:.014;Z0(x,[c(M.s-z,M.o-w,P),c(M.s-z,M.o+w,P),c(M.s+z,M.o+w,P),c(M.s+z,M.o-w,P)],.025)}const b=(M,S,k,z,w,x)=>{for(let P=0;P<w;P++){const A=Mt(M,S,P/w),G=Mt(M,S,(P+1)/w);for(let j=0;j<x;j++){const I=Mt(k,z,j/x),_=Mt(k,z,(j+1)/x);An(p,c(A,I,.004),c(A,_,.004),c(G,_,.004),c(G,I,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const s=o(n),a=o(t.base.painted),h=o(t.base.junctionStone),i=o(t.base.lawn),p=o(t.plaster);f2(s,Bn,.95,.95,1,2,(b,M)=>At(b,M)+.003,.45,p);for(const b of a3.flights){if(b.id==="picasso-path-cervantes-steps")continue;const M=b.foot,S=b.toward,k=r0(M,[S[0]-M[0],S[1]-M[1]]),z=0,w=b.risers,[x,P]=pt(k,z,0),[A,G]=pt(k,b.end,0),j=At(x,P),I=At(A,G),_=Math.max(.05,I-j),E=Math.min(j,I)-.25,T=-.95,R=b.across[1],q=(F,H,K)=>{const[dt,mt]=pt(k,F,H);return[dt,K,mt]};if(w[0]>z+.02){const F=j+.006;Z0(s,[q(z,T,F),q(z,R,F),q(w[0],R,F),q(w[0],T,F)],.032,F-.032),Z0(a,[q(z,T,F-.032),q(z,R,F-.032),q(w[0],R,F-.032),q(w[0],T,F-.032)],.1,E)}w.forEach((F,H)=>{const K=H+1<w.length?w[H+1]:b.end,[dt,mt]=pt(k,K,(T+R)*.5),Dt=j+_*(H+1)/w.length+.008,Tt=H+1===w.length?I+.008:Math.max(Dt,At(dt,mt)+.008),Ct=Tt-.032;Z0(a,[q(F,T,Ct),q(F,R,Ct),q(K,R,Ct),q(K,T,Ct)],.1,E);const jt=Math.min(F+.085,K);Z0(h,[q(F,T,Tt),q(F,R,Tt),q(jt,R,Tt),q(jt,T,Tt)],.032,Ct),K>jt+.005&&Z0(s,[q(jt,T,Tt),q(jt,R,Tt),q(K,R,Tt),q(K,T,Tt)],.032,Ct)});const W=R,C=.95,N=8,V=Math.max(.1,b.end-z),B=F=>{const H=xo((F-z)/V,0,1),[K,dt]=pt(k,F,(W+C)*.5),mt=Mt(j,I,H);return H<=.001||H>=.999?mt+.006:Math.max(mt,At(K,dt))+.008};for(let F=0;F<N;F++){const H=Mt(z,b.end,F/N),K=Mt(z,b.end,(F+1)/N),dt=B(H),mt=B(K);Z0(s,[q(H,W,dt),q(H,C,dt),q(K,C,mt),q(K,W,mt)],.038),Z0(a,[q(H,W,dt-.038),q(H,C,dt-.038),q(K,C,mt-.038),q(K,W,mt-.038)],.1,E)}}const{offset:u,thickness:m,coping:l,below:c}=G1.wall,f=G1.lawnBelowPath;for(const[b,M]of G1.spans){const S=Math.max(2,Math.ceil((M-b)/1)),k=Array.from({length:S+1},(z,w)=>{const x=Mt(b,M,w/S),P=yp(x),A=gn(x,P),G=gn(x,u),j=gn(x,u+m),I=gn(x,Math.max(u+m+.3,P-.95)),_=At(A[0],A[1])-f,E=At(G[0],G[1]),T=Math.min(E,_)-c,R=Math.max(_,E+.08)+l;return{outer:G,inner:j,edge:I,lawnY:_,footY:T,wallTopY:R}});Sa(p,k.map(z=>({left:z.outer,right:z.inner,base:z.footY,top:z.wallTopY})));for(let z=0;z+1<k.length;z++){const w=k[z],x=k[z+1],P=[(w.inner[0]+w.edge[0])*.5,(w.inner[1]+w.edge[1])*.5],A=[(x.inner[0]+x.edge[0])*.5,(x.inner[1]+x.edge[1])*.5];An(i,[w.inner[0],w.lawnY,w.inner[1]],[P[0],w.lawnY,P[1]],[A[0],x.lawnY,A[1]],[x.inner[0],x.lawnY,x.inner[1]]),An(i,[P[0],w.lawnY,P[1]],[w.edge[0],w.lawnY,w.edge[1]],[x.edge[0],x.lawnY,x.edge[1]],[A[0],x.lawnY,A[1]])}for(const z of[k[0],k[k.length-1]]){const w=X1([z.inner,z.edge],1,!1).map(P=>P.p),x=Ac(w,!1);Sa(p,w.map((P,A)=>{const G=x[A].nx*.09,j=x[A].nz*.09,I=Math.min(At(P[0],P[1]),z.lawnY)-c;return{left:[P[0]-G,P[1]-j],right:[P[0]+G,P[1]+j],base:I,top:Math.max(z.lawnY+l,I+.08)}}))}}const g=Do("picasso-west-lawn-strip");_o(i,g,1.5,(b,M)=>At(b,M)+.04),Ms(p,g,.12,.06,.45,At,!0,1);const d=Do("picasso-west-brick-path"),v=o(t.base.terracotta);_o(v,d,1.5,(b,M)=>At(b,M)+.012),Rs(v,d,1.5,(b,M)=>At(b,M)+.012,.45);{const b=[d[1],d[2],d[3]],M=o(t.concrete),S=o(t.base.pot);Ms(M,b,.18,.018,.22,At,!1,.8);const k=.09,z=.11,w=.094;for(let x=0;x+1<b.length;x++){const P=b[x],A=b[x+1],G=Math.hypot(A[0]-P[0],A[1]-P[1]);if(G<.05)continue;const j=r0(P,[A[0]-P[0],A[1]-P[1]]),I=Math.max(1,Math.floor(G/z));for(let _=0;_<I;_++){const E=(_+.5)*(G/I)-w*.5,T=E+w,R=(q,W)=>{const[C,N]=pt(j,q,W);return[C,At(C,N)+.03,N]};Z0(S,[R(E,-k),R(E,k),R(T,k),R(T,-k)],.06)}}}}{const s=o(t.asphalt),a=o(t.asphaltStripe),h=o(t.disabledBlue),i=o(t.concrete),p=o(t.plaster),u=o(t.base.soil),m=o(t.base.lawn),l=o(t.base.terracotta);_o(s,Qa,2,(G,j)=>At(G,j)),Rs(s,Qa,2,(G,j)=>At(G,j),.45),_o(s,t1,2,(G,j)=>At(G,j)-.002),Rs(s,t1,2,(G,j)=>At(G,j)-.002,.45);const c=(G,j)=>At(G,j)+.016,f=.11;for(const[G,j]of[[2,74],[79,97.5]]){Eo(a,Xn,G,j,2.95-f*.5,2.95+f*.5,1.2,.2,c);const I=Math.round((j-G)/2.5);for(let _=0;_<=I;_++){const E=_===I?j:G+_*2.5;Eo(a,Xn,E-f*.5,E+f*.5,2.95-4.8,2.95,.2,1.2,c)}}const[g,d]=Zo.centreRow.points,v=Math.hypot(d[0]-g[0],d[1]-g[1]),b=r0(g,[d[0]-g[0],d[1]-g[1]]),M=r.map(([G,j])=>we(b,G,j)[0]),S=(G,j)=>M.some(I=>Math.abs(G-I)<j),k=Math.ceil(v/1);for(let G=0;G<k;G++){const j=Mt(0,v,G/k),I=Mt(0,v,(G+1)/k);S((j+I)*.5,.65)||Eo(a,b,j,I,-.06,.06,1,.2,c)}const z=Math.floor(v/2.5);for(let G=0;G<=z;G++){const j=Math.min(v,G*2.5);S(j,.85)||(Eo(a,b,j-f*.5,j+f*.5,-4.8,0,.2,1.2,c),Eo(a,b,j-f*.5,j+f*.5,0,4.8,.2,1.2,c))}const[w,x]=Zo.southRow.points,P=r0(w,[x[0]-w[0],x[1]-w[1]]),A=[0,3.2,6.4,8.9,11.4,14];Eo(a,P,0,14,2.2-f*.5,2.2+f*.5,1,.2,c);for(const G of A)Eo(a,P,G-f*.5,G+f*.5,-2.5,2.2,.2,1.2,c);for(const[G,j]of[[0,3.2],[3.2,6.4]]){const I=(G+j)*.5,_=-.25,E=.68;Eo(h,P,I-E,I+E,_-E,_+E,E,E,c);const T=(C,N)=>At(C,N)+.02,R=.09;Eo(a,P,I-E-R,I+E+R,_-E-R,_-E,E,.1,T),Eo(a,P,I-E-R,I+E+R,_+E,_+E+R,E,.1,T),Eo(a,P,I-E-R,I-E,_-E,_+E,.1,E,T),Eo(a,P,I+E,I+E+R,_-E,_+E,.1,E,T);const q=(C,N)=>{const[V,B]=pt(P,I-C,_+N);return[V,T(V,B),B]},W=(C,N,V,B)=>{An(a,q(C,V),q(N,V),q(N,B),q(C,B))};{const F=q(-.1,.34);for(let H=0;H<8;H++){const K=H/8*Math.PI*2,dt=(H+1)/8*Math.PI*2,mt=q(-.1+Math.cos(K)*.075,.34+Math.sin(K)*.075),Dt=q(-.1+Math.cos(dt)*.075,.34+Math.sin(dt)*.075);Ci(a,F,mt,Dt,[F[0],F[2]],[mt[0],mt[2]],[Dt[0],Dt[2]])}}W(-.14,-.055,-.04,.23),W(-.08,.16,.07,.145),W(-.14,.21,-.06,.02),An(a,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),W(.26,.4,-.34,-.265);{const F=115*Math.PI/180,H=348*Math.PI/180,K=12;for(let dt=0;dt<K;dt++){const mt=Mt(F,H,dt/K),Dt=Mt(F,H,(dt+1)/K),Tt=Math.cos(mt),Ct=Math.sin(mt),jt=Math.cos(Dt),Ot=Math.sin(Dt);An(a,q(-.1+Tt*.14,-.17+Ct*.14),q(-.1+Tt*.22,-.17+Ct*.22),q(-.1+jt*.22,-.17+Ot*.22),q(-.1+jt*.14,-.17+Ot*.14))}}}{const E=V=>-.32*Math.sin(xo((V-1.5)/7,0,1)*Math.PI),T=V=>{const[B,F]=pt(P,V,1.95),H=At(B,F)+.008,K=2.38+E(V),dt=Math.max(K+.92,3.28),[mt,Dt]=pt(P,V,K),[Tt,Ct]=pt(P,V,dt),jt=Math.max(At(mt,Dt)+.28,At(Tt,Ct)+.16);return{yFoot:H,yTop:jt}},R=T(2.452),q=T(3.948),W=Math.min(R.yFoot,q.yFoot)-.14,C=(V,B,F,H)=>{const[K,dt]=pt(P,V,B);return[K,Mt(H.yFoot,H.yTop,F),dt]},N=4;for(let V=0;V<N;V++){const B=V/N,F=(V+1)/N,H=Mt(1.95,3.25,B),K=Mt(1.95,3.25,F);Z0(i,[C(2.452,H,B,R),C(2.452,K,F,R),C(3.948,K,F,q),C(3.948,H,B,q)],.14,W)}}{const[G,j]=wo.binYard.front,I=r0(G,[j[0]-G[0],j[1]-G[1]]);Eo(a,I,5.2,7.3,-2.35,-2.25,1,.1,c),Eo(a,I,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const j=K2,_=j-.24,[E,T]=Qr,R=Array.from({length:36},(N,V)=>{const B=V/36*Math.PI*2,F=Math.cos(B),H=Math.sin(B),K=[E+F*j,T+H*j],dt=[E+F*_,T+H*_],mt=At(K[0],K[1]),Dt=At(dt[0],dt[1]);return{left:K,right:dt,base:Math.min(mt,Dt)-.12,top:Math.max(mt,Dt)+.18}});Rh(p,R);const q=3,W=(N,V)=>{const B=V/36*Math.PI*2,F=E+Math.cos(B)*N,H=T+Math.sin(B)*N;return[F,At(F,H)+.14,H]},C=[E,At(E,T)+.14,T];for(let N=0;N<36;N++){const V=(N+1)%36,B=(_+.02)/q,F=W(B,N),H=W(B,V);Ci(u,C,H,F,[E,T],[H[0],H[2]],[F[0],F[2]]);for(let K=1;K<q;K++){const dt=(_+.02)*K/q,mt=(_+.02)*(K+1)/q;An(u,W(dt,N),W(mt,N),W(mt,V),W(dt,V))}}}for(const[G,j]of r){const I={ox:G,oz:j,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},_=.44,E=[pt(I,-_,-_),pt(I,_,-_),pt(I,_,_),pt(I,-_,_)];Ms(p,E,.12,.16,.1,At,!0,.5);const T=.4,R=At(G,j)+.13,q=(W,C)=>{const[N,V]=pt(I,W,C);return[N,R,V]};Z0(u,[q(-T,-T),q(-T,T),q(T,T),q(T,-T)],.14)}{const G=Do("picasso-gatehouse-island"),j=Do("picasso-gatehouse-lawn");_o(l,G,1.5,(_,E)=>At(_,E)+.15),Ms(p,G,.18,.165,.12,At,!0,.8),_o(m,j,1.2,(_,E)=>At(_,E)+.195),Ms(p,j,.14,.215,.08,At,!0,.8);const I=Do("picasso-entry-planter");_o(u,I,1,(_,E)=>At(_,E)+.22),Ms(p,I,.18,.25,.12,At,!0,.7)}}{const s=o(t.azulejo),a=o(t.base.terracotta),h=o(t.plaster),i=o(t.base.soil),p=o(t.gravel),u=o(t.base.coping),m=o(t.base.poolTile),[l,c]=Zo.southRow.points,f=r0(l,[c[0]-l[0],c[1]-l[1]]),g=[-f.cx,0,-f.cz],d=-1.2,v=2.45,b=3.95,M=13.4,S=E=>{const T=xo((E-1.5)/7,0,1);return-.32*Math.sin(T*Math.PI)},k=E=>{const T=2.38+S(E),R=T+.44,q=Math.max(R+.48,3.28),[W,C]=pt(f,E,T),[N,V]=pt(f,E,R),[B,F]=pt(f,E,q),H=At(W,C),K=Math.max(H+.28,At(B,F)+.16),dt=(H+K)*.5;return{c1:T,c2:R,c3:q,x1:W,z1:C,x2:N,z2:V,x3:B,z3:F,y0:H,y1:dt,y2:K}},z=[[d,v,8],[b,M,20]];for(const[E,T,R]of z){for(let q=0;q<R;q++){const W=Mt(E,T,q/R),C=Mt(E,T,(q+1)/R),N=k(W),V=k(C);ma(s,[N.x1,N.y0-.02,N.z1],[V.x1,V.y0-.02,V.z1],[V.x1,V.y1-.025,V.z1],[N.x1,N.y1-.025,N.z1],[W,0],[C,0],[C,.154],[W,.154],g);const[B,F]=pt(f,W,N.c1-.02),[H,K]=pt(f,C,V.c1-.02);Z0(a,[[B,N.y1,F],[N.x2,N.y1,N.z2],[V.x2,V.y1,V.z2],[H,V.y1,K]],.032),ma(s,[N.x2,N.y1,N.z2],[V.x2,V.y1,V.z2],[V.x2,V.y2-.025,V.z2],[N.x2,N.y2-.025,N.z2],[W,0],[C,0],[C,.154],[W,.154],g);const[dt,mt]=pt(f,W,N.c2-.02),[Dt,Tt]=pt(f,C,V.c2-.02);Z0(a,[[dt,N.y2,mt],[N.x3,N.y2,N.z3],[V.x3,V.y2,V.z3],[Dt,V.y2,Tt]],.035)}for(const[q,W]of[[E,E+.06],[T-.06,T]]){const C=k(q),N=k(W),V=Math.min(C.y0,N.y0)-.14,B=(F,H,K)=>{const[dt,mt]=pt(f,F,H);return[dt,K,mt]};Z0(h,[B(q,C.c1+.004,C.y1-.025),B(q,C.c2+.004,C.y1-.025),B(W,N.c2+.004,N.y1-.025),B(W,N.c1+.004,N.y1-.025)],.12,V),Z0(h,[B(q,C.c2+.004,C.y2-.025),B(q,C.c3,C.y2-.025),B(W,N.c3,N.y2-.025),B(W,N.c2+.004,N.y2-.025)],.14,V)}}const w=ss.parterre.corners,x=Do("picasso-formal-garden-courtyard"),[P]=we(f,Ys[0][0],Ys[0][1]),[A]=we(f,Ys[1][0],Ys[1][1]),G=[pt(f,P,3.25),pt(f,A,3.25),x[1],x[0],x[10],x[9],Ys[3],Ys[4]],j=(E,T)=>{const[R,q]=we(f,E,T),W=At(E,T);if(R>=d-.5&&R<=M+.5&&q<5.65){const C=k(xo(R,d,M)),N=Math.max(.02,C.y2-At(C.x3,C.z3));return W+Mt(N,.02,Os(3.25,5.65,q))}return W+.02};_o(a,G,1.8,j),Rs(a,G,1.8,j,.45),_o(a,x,1.8,(E,T)=>At(E,T)+.02,[w]),Rs(a,x,1.8,(E,T)=>At(E,T)+.02,.45);const I=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Ms(h,I,.2,.24,.12,At,!0,.7),_o(i,ci(I,.08),1,(E,T)=>At(E,T)+.18);const _=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Ms(h,_,.2,.24,.12,At,!0,.7),_o(i,ci(_,.08),1,(E,T)=>At(E,T)+.18),Ms(h,w,ss.parterre.kerb.width,ss.parterre.kerb.height,.14,At,!0,.9),_o(p,ci(w,ss.parterre.kerb.width*.45),1.5,(E,T)=>At(E,T)+.04);{const{centre:E,outerRadius:T,rimHeight:R,tierHeight:q}=ss.parterre.fountain,[W,C]=E,N=At(W,C)+.04,V=T-.2,B=[[T+.04,-.1],[T,R-.06],[T+.05,R-.05],[T+.05,R],[V-.02,R],[V-.02,R-.06],[V,R-.06],[V,.08]];p2(u,W,N,C,B,32),u2(m,W,N+R-.08,C,V-.01,32),p2(u,W,N,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),u2(m,W,N+.92,C,.56,24)}}{const s=o(t.asphalt),a=o(t.concrete),h=o(t.laneConcrete),i=o(t.base.junctionStone),p=o(t.base.ironBlack),u=o(t.castIronGrate),m=o(t.base.terracotta),l=[Kr[0],...Zr];f2(s,l,3.2,3.2,1.5,4,At,.45),Eo(s,ds,0,24,-12,-3,2,2.25,(M,S)=>At(M,S)-.005,(M,S,k,z)=>[k,z]);const c=Do("picasso-hotel-apron");_o(s,c,2,(M,S)=>At(M,S)-.004),Rs(s,c,2,(M,S)=>At(M,S)-.004,.45);const f=Do("picasso-beach-road-forecourt");_o(s,f,2,(M,S)=>At(M,S)-.004),Rs(s,f,2,(M,S)=>At(M,S)-.004,.45);{const M=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],S=(k,z)=>{const[w]=B1(k,z),[x,P]=io(xo(w,24,68),7.2);return Math.min(At(k,z),At(x,P)+.08)-.007};_o(s,M,1.5,S),Rs(s,M,1.5,S,.55)}const g=Do("picasso-service-pavement");_o(a,g,1.2,(M,S)=>At(M,S)+.12),Rs(a,g,1.2,(M,S)=>At(M,S)+.12,.48);const d=[g[0],g[14],g[13],g[12]];Ms(i,d,.14,.125,.45,At,!1,.8);{const M=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],S=[];for(let w=0;w+1<M.length;w++){const[x,P,A,G]=M[w],[j,I,_,E]=M[w+1],T=Math.max(2,Math.ceil((j-x)/1.4));for(let R=0;R<T;R++){const q=R/T,W=(R+1)/T,C=Mt(x,j,q),N=Mt(x,j,W),V=Mt(P,I,q),B=Mt(P,I,W),F=Mt(A,_,q),H=Mt(A,_,W),K=At(...io(C,V))+Mt(G,E,q),dt=At(...io(N,B))+Mt(G,E,W),[mt,Dt]=io(C,V),[Tt,Ct]=io(N,B),[jt,Ot]=io(C,F),[de,Gt]=io(N,H);w===0&&R===0&&S.push([mt,Dt]),S.push([Tt,Ct]),Z0(a,[[jt,K,Ot],[mt,K,Dt],[Tt,dt,Ct],[de,dt,Gt]],.52)}}Ms(i,S,.14,.09,.48,At,!1,.8);const k=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],z=[];for(let w=0;w+1<k.length;w++){const x=k[w],P=k[w+1],A=Math.hypot(P[0]-x[0],P[1]-x[1]);if(A<.05)continue;const G=r0(x,[P[0]-x[0],P[1]-x[1]]),j=Math.max(2,Math.ceil(A/1.4));for(let I=0;I<j;I++){const _=Mt(0,A,I/j),E=Mt(0,A,(I+1)/j),[T,R]=pt(G,_,-.78),[q,W]=pt(G,E,-.78),[C,N]=pt(G,_,.3),[V,B]=pt(G,E,.3),F=At(T,R)+.06,H=At(q,W)+.06;I===0&&z.push([T,R]),z.push([q,W]),Z0(a,[[C,F,N],[T,F,R],[q,H,W],[V,H,B]],.52)}}Ms(i,z,.14,.07,.48,At,!1,.8)}{const M=wo.binStoreDetails.street.ramp,S=.13,k=S+M.width,z=4,w=(x,P,A)=>{const[G,j]=io(x,P);return[G,At(G,j)+A,j]};for(let x=0;x<z;x++){const P=Mt(M.to,M.from,x/z),A=Mt(M.to,M.from,(x+1)/z),G=Mt(.01,M.rise,x/z),j=Mt(.01,M.rise,(x+1)/z);Z0(a,[w(P,k,G),w(P,S,G),w(A,S,j),w(A,k,j)],.14)}Z0(a,[w(0,k,M.rise),w(0,S,M.rise),w(1.55,S,M.rise),w(1.55,k,M.rise)],.14)}const v=Do("picasso-beach-lane-concrete");_o(a,v,1.6,(M,S)=>At(M,S)-.008),Rs(a,v,1.6,(M,S)=>At(M,S)-.008,.45),Eo(h,Ua,0,$a,-1.7,1.7,1,.85,(M,S)=>At(M,S)+.004,(M,S)=>[M,-S]);{const M=$a-.55,S=Math.ceil(M/1),k=(z,w,x)=>{const[P,A]=Fs(z,w);return[P,At(P,A)+x,A]};for(let z=0;z<S;z++){const w=Mt(0,M,z/S),x=Mt(0,M,(z+1)/S);Z0(a,[k(w,-1.65,.12),k(w,-2.95,.12),k(x,-2.95,.12),k(x,-1.65,.12)],.48)}Ms(i,[Fs(0,-1.65),Fs(M,-1.65)],.14,.125,.45,At,!1,1)}const b=(M,S,k,z)=>{const w=k*.5,x=z*.5,P=S-w,A=S+w,G=M-x,j=M+x,I=(H,K)=>At(...Fs(H,K)),[_,E,T,R]=[I(G,P),I(G,A),I(j,P),I(j,A)],q=(H,K,dt)=>{const[mt,Dt]=Fs(H,K),Tt=(K-P)/(A-P);return[mt,Mt(Mt(_,E,Tt),Mt(T,R,Tt),(H-G)/(j-G))+dt,Dt]},W=.035,C=Math.max(4,Math.round(k/.5));Z0(p,[q(G,A,.008),q(G,P,.008),q(j,P,.008),q(j,A,.008)],.045),Z0(p,[q(G,A,.015),q(G,P,.015),q(G+W,P,.015),q(G+W,A,.015)],.04),Z0(p,[q(j-W,A,.015),q(j-W,P,.015),q(j,P,.015),q(j,A,.015)],.04),Z0(p,[q(G,P+W,.015),q(G,P,.015),q(j,P,.015),q(j,P+W,.015)],.04),Z0(p,[q(G,A,.015),q(G,A-W,.015),q(j,A-W,.015),q(j,A,.015)],.04);const N=P+W,V=A-W,B=G+W,F=j-W;for(let H=0;H<C;H++){const K=Mt(N,V,H/C),dt=Mt(N,V,(H+1)/C),mt=H/C*k,Dt=(H+1)/C*k;ic(u,q(B,K,.016),q(B,dt,.016),q(F,dt,.016),q(F,K,.016),[mt,0],[Dt,0],[Dt,.5],[mt,.5])}};b(16,0,3.3,.38);{const[M,S]=xn.mouth.grate.centre,[k,z]=we(Ua,M,S);b(k,-z,xn.mouth.grate.length,xn.mouth.grate.width)}Eo(m,Ua,34.95,$a,-5.5,6.5,.55,.85,(M,S)=>At(M,S)-.02,(M,S,k,z)=>[k,z]),Eo(m,Ua,$a,40,-5.5,6.5,.85,.85,(M,S)=>At(M,S)+.003,(M,S,k,z)=>[k,z]),Rs(m,[Fs(34.95,5.5),Fs(34.95,-6.5),Fs(40,-6.5),Fs(40,5.5)],1.5,(M,S)=>At(M,S)-.02,.45)}{const s=o(e),a=[Kr[0],...Zr],h=[k0(123,0),k0(140.5,0)],i=Do("picasso-service-pavement"),p=[Qa,t1,Ys,Do("picasso-formal-garden-courtyard"),i,Do("picasso-hotel-apron"),Do("picasso-beach-road-forecourt"),Do("picasso-beach-lane-concrete"),Do("picasso-west-lawn-strip"),Do("picasso-west-brick-path")],u=(S,k)=>{let z=Math.min(Math.max(0,hs(S,k,a)-3.2),Math.max(0,hs(S,k,Bn)-1),Math.max(0,hs(S,k,$1)-3),Math.max(0,hs(S,k,h)-2.2));if(z>0){for(const T of p)if(z=Math.min(z,bp(S,k,T)),z===0)break}const w=Os(-112,-118,S)*Os(-32,-38,k),x=Mt(.1,.12,w);let P=z<=4?.35:Mt(.35,x,Os(4,8,z)),A=At(S,k);const[G,j]=B1(S,k),I=S>=-15&&S<=12&&k>=45&&k<=78,_=G>=20&&G<=78&&j>=-4&&j<=8;if((I||_)&&(P=Math.max(P,.45),_||j<=9.5)){const[T,R]=io(xo(G,20,74),7.5);A=Math.min(A,At(T,R))}let E=A-P;return k>=100&&S>=10?E=Math.min(E,-2.65):k>=102.5&&S>=-60&&(E=Math.min(E,-2.05)),E},m=k0(123,-6),l=k0(123,3),c=Math.max(-75,k0(123,0)[0]+18),f=[m,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Ro.z0],[Ro.x1,Ro.z0],[Ro.x1,Ro.z1],[-84,Ro.z1],[-84,34],l];_o(s,f,2,u,[i]);const g=(S,k,z)=>{const w=X1(S,k,!1),x=(P,A,G,j,I,_,E,T,R)=>{const q=Math.max(I,E),W=Math.max(_,T),C=Math.min(I,E)-.04,N=Math.min(_,T)-.04,B=I+_>=E+T?R:[-R[0],0,-R[2]];ma(s,[P[0],C,P[1]],[A[0],N,A[1]],[A[0],W,A[1]],[P[0],q,P[1]],[G,C],[j,N],[j,W],[G,q],B)};for(let P=0;P+1<w.length;P++){const A=w[P].p,G=w[P+1].p,j=w[P].s,I=w[P+1].s,_=G[0]-A[0],E=G[1]-A[1],T=Math.hypot(_,E);if(T<1e-5)continue;const R=[-E/T,0,_/T],q=u(A[0],A[1]),W=u(G[0],G[1]),C=z(A[0],A[1]),N=z(G[0],G[1]),V=q-C,B=W-N;if(V*B<-1e-6){const F=-V/(B-V),H=[Mt(A[0],G[0],F),Mt(A[1],G[1],F)],K=Mt(j,I,F),dt=Mt(q,W,F);x(A,H,j,K,q,dt,C,dt,R),x(H,G,K,I,dt,W,dt,N,R)}else x(A,G,j,I,q,W,C,N,R)}};g([[-145,-35],[-118,-35],m],1,()=>0),g([l,[-84,34],[-84,Ro.z1],[c,Ro.z1]],1,()=>0);const d=-.27-.014,v=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=v.map(S=>k0(123,S)),M=S=>S<=-5?Mt(0,d,xo(S+6,0,1)):S>=2?Mt(d,0,xo(S-2,0,1)):d;for(let S=0;S+1<v.length;S++){const k=v[S],z=v[S+1],w=b[S],x=b[S+1],P=x[0]-w[0],A=x[1]-w[1],G=Math.hypot(P,A);if(G<1e-5)continue;const j=[-A/G,0,P/G],I=u(w[0],w[1]),_=u(x[0],x[1]),E=M(k),T=M(z),R=I-E,q=_-T,W=(C,N,V,B,F,H,K,dt)=>{const mt=Math.max(F,K),Dt=Math.max(H,dt),Tt=Math.min(F,K)-.04,Ct=Math.min(H,dt)-.04,jt=F+H>=K+dt?j:[-j[0],0,-j[2]];ma(s,[C[0],Tt,C[1]],[N[0],Ct,N[1]],[N[0],Dt,N[1]],[C[0],mt,C[1]],[V,Tt],[B,Ct],[B,Dt],[V,mt],jt)};if(R*q<-1e-6){const C=-R/(q-R),N=[Mt(w[0],x[0],C),Mt(w[1],x[1],C)],V=Mt(k,z,C),B=Mt(I,_,C);W(w,N,k,V,I,B,E,B),W(N,x,V,z,B,_,B,T)}else W(w,x,k,z,I,_,E,T)}}{const s=o(t.sea),a=-120,h=220,i=106,p=330,u=-2.6,m=1.2,l=12,c=8;for(let f=0;f<l;f++){const g=Mt(a,h,f/l),d=Mt(a,h,(f+1)/l);for(let v=0;v<c;v++){const b=Mt(i,p,v/c),M=Mt(i,p,(v+1)/c),S=Mt(u,m,v/c),k=Mt(u,m,(v+1)/c);ic(s,[g,S,b],[d,S,b],[d,k,M],[g,k,M],[g,b],[d,b],[d,M],[g,M])}}}}const go=`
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
`;function kp(t){if(typeof document>"u")return Ue({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(a,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let h=64;h<o.width;h+=64)n.beginPath(),n.moveTo(h,8),n.lineTo(h,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const r=new K1(o);r.anisotropy=4,r.needsUpdate=!0;const s=Ue({key:`x3-sign-${t}`,uniforms:{uSign:{value:r}},surface:go+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return s.name=`x3-sign-${t}`,s}function zp(t){const o=new Map,e=A=>{let G=o.get(A);return G||(G=kp(A),o.set(A,G)),G},n=Ue({key:"x3-asphalt",surface:go+`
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
}`}),p=Ue({key:"x3-gravel",surface:go+`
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
}`}),u=Ue({key:"x3-bin-dado",surface:go+`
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
}`}),m=Ue({key:"x3-plaster",surface:go+`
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
}`}),f=Ue({key:"x3-blue-bollard",surface:go+`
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
}`}),g=Ue({key:"x3-car-paint",surface:go+`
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
}`}),v=Ue({key:"x3-tyre",surface:`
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
}`}),M=Ue({key:"x3-green-igloo",surface:go+`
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
}`});return{base:t,asphalt:n,asphaltStripe:r,disabledBlue:s,concrete:a,laneConcrete:h,azulejo:i,gravel:p,binDado:u,plaster:m,sandstone:l,redStripe:c,blueBollard:f,carPaint:g,carGlass:d,tyre:v,yellowBin:b,greenIgloo:M,greyBin:S,maroonMetal:k,leaf:z,sea:w,breezeBlock:x,castIronGrate:P,sign:e}}const _t=(t,o,e)=>new at(t,o,e);function Sp(t,o,e){let n=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[a,h]=e[s],[i,p]=e[s+1],u=i-a,m=p-h,l=u*u+m*m,c=l>1e-9?Math.max(0,Math.min(1,((t-a)*u+(o-h)*m)/l)):0,f=a+u*c,g=h+m*c,d=(t-f)*(t-f)+(o-g)*(o-g);d<r&&(r=d,n=[f,g])}return n}function ii(t,o){const[e,n]=Sp(t,o,Bn);return At(e,n)-.03}function Y0(t,o,e,n,r,s,a,h,i,p,u){const m=-r,l=n,c=(f,g,d)=>[o+n*f+m*d,g,e+r*f+l*d];t.quad(c(s,p,i),c(a,p,i),c(a,u,i),c(s,u,i)),t.quad(c(a,p,h),c(s,p,h),c(s,u,h),c(a,u,h)),t.quad(c(a,p,i),c(a,p,h),c(a,u,h),c(a,u,i)),t.quad(c(s,p,h),c(s,p,i),c(s,u,i),c(s,u,h)),t.quad(c(s,u,i),c(a,u,i),c(a,u,h),c(s,u,h)),t.quad(c(s,p,h),c(a,p,h),c(a,p,i),c(s,p,i))}function as(t,o,e){const[n,r,s,a]=o,[h,i,p,u]=e;t.quad(a,s,p,u),t.quad(r,n,h,i),t.quad(s,r,i,p),t.quad(n,a,u,h),t.quad(u,p,i,h),t.quad(n,r,s,a)}function Ic(t,o,e,n,r,s,a,h){const i=new at(-Math.sin(e),0,Math.cos(e)).multiplyScalar(r*.5),p=o.clone().add(new at(Math.cos(e)*n,s-a,Math.sin(e)*n)),u=o.clone().lerp(p,.48);u.y+=a*.28,t.seed=h,t.quad(F0(o),F0(u.clone().add(i)),F0(p),F0(u.sub(i)))}function no(t,o,e,n,r,s,a,h){const i=e.clone().normalize(),p=Math.abs(i.y)>.92?_t(1,0,0):_t(0,1,0),u=i.clone().cross(p).normalize(),m=u.clone().cross(i).normalize(),l=Math.cos(s),c=Math.sin(s),f=u.clone().multiplyScalar(l).addScaledVector(m,c).multiplyScalar(r*.5),g=m.clone().multiplyScalar(l).addScaledVector(u,-c),d=o.clone().addScaledVector(i,n),v=o.clone().addScaledVector(i,n*.48).addScaledVector(g,a);t.seed=h,t.quad(F0(o),F0(v.clone().add(f)),F0(d),F0(v.clone().sub(f)))}function lc(t,o,e,n,r,s,a,h,i,p,u){const m=n.clone().addScaledVector(r,s);Zt(t,n,m,.011,.004,4);for(let l=0;l<i;l++){const c=.25+.75*l/Math.max(1,i-1),f=n.clone().lerp(m,c),g=l*2.39996+e()*.55,d=a*y(e,.78,1.22),v=h*y(e,.8,1.2),b=d*y(e,.22,.65),M=d*y(e,.16,.44);Ic(o,f,g,d,v,b,M,y(e,p,u))}}function an(t,o,e,n,r,s,a,h=18,i){const p=i??At(r,s),u=n()*Math.PI*2,m=y(n,.18,.52),l=11;let c=_t(r,p-.18,s);for(let d=1;d<=l;d++){const v=d/l,b=Math.sin(v*Math.PI*.78)*m,M=_t(r+Math.cos(u)*b,p-.18+(a+.18)*v,s+Math.sin(u)*b),S=Mt(.29,.145,(d-1)/l)*(d===1?1.12:1),k=Mt(.29,.145,v)*(1+.05*(d%2*2-1));Zt(t,c,M,S,k,7),c=M}const f=c.clone().add(_t(0,.34,0));Zt(t,c.clone().add(_t(0,-.18,0)),f,.21,.16,7);for(let d=0;d<6;d++){const v=d/6*Math.PI*2+n()*.3,b=c.clone().add(_t(Math.cos(v)*.14,-.08,Math.sin(v)*.14)),M=c.clone().add(_t(Math.cos(v)*.44,-.68-n()*.28,Math.sin(v)*.44));Zt(t,b,M,.036,.012,4)}const g=c.clone().add(_t(0,.18,0));for(let d=0;d<h;d++){const v=d<5?0:d<12?1:2,b=d*2.39996+n()*.28,M=Math.cos(b),S=Math.sin(b),k=-S,z=M,w=(v===0?1.85:v===1?2.55:2.35)*y(n,.88,1.14),x=v===0?1.35:v===1?.72:.12,P=v===0?-.15:v===1?-.85:-1.55,A=5;let G=g.clone();for(let j=1;j<=A;j++){const I=j/A,_=Math.sin(I*Math.PI*.85)*x+I*I*P,E=g.clone().add(_t(M*w*I,_,S*w*I));Zt(o,G,E,Mt(.028,.008,(j-1)/A),Mt(.028,.005,I),4);const T=j===1?1:2;for(let R=0;R<T;R++){const q=(R+.5)/T,W=(j-1+q)/A;if(W<.16)continue;const C=G.clone().lerp(E,q),N=Math.sin(Math.min(1,(W-.12)/.88)*Math.PI),V=(.36+.44*N)*y(n,.88,1.12),B=.055+.03*N,F=y(n,.55,.88);for(const H of[-1,1]){const K=_t(k*H*.76+M*.48,.24-.55*W,z*H*.76+S*.48).normalize(),dt=C.clone().addScaledVector(K,V*.52);dt.y+=.05;const mt=C.clone().addScaledVector(K,V);mt.y-=V*.36;const Dt=_t(M*B*.5,.02,S*B*.5);e.seed=F,e.quad(F0(C),F0(dt.clone().add(Dt)),F0(mt),F0(dt.clone().sub(Dt)))}}G=E}}}function Ta(t,o,e,n,r,s,a,h=0){const i=At(r,s)+h,p=1.05*a,u=_t(r,i-.16-h,s),m=_t(r+y(n,-.06,.06),i+p,s+y(n,-.06,.06));Zt(t,u,m,.19*a,.15*a,7);const l=13;for(let c=0;c<l;c++){const f=c*2.39996+n()*.25,g=c<4?.88:c<9?.52:.16,d=(.72+n()*.28)*a,v=Math.cos(f),b=Math.sin(f),M=m.clone().add(_t(v*d*Math.cos(g),Math.sin(g)*d,b*d*Math.cos(g)));Zt(o,m,M,.022*a,.014*a,4);const S=(.62+n()*.16)*a;for(let k=-3;k<=3;k++){const z=f+k*.26,w=S*(1-Math.abs(k)*.07),x=(.24-Math.abs(k)*.04)*a,P=(.28+Math.abs(k)*.05)*a;Ic(e,M,z,w,.095*a,x,P,y(n,.42,.78))}}}function Pp(t,o,e,n,r,s,a=.16){const h=At(n,r),i=h+a,p=_t(n,i+.68,r);Zt(t,_t(n,h-.15,r),p,.19,.135,8);const u=_t(n,i+s,r);Zt(o,p.clone().add(_t(0,-.06,0)),u,.115,.062,6);for(let m=0;m<18;m++){const l=m*2.39996+y(e,-.18,.18),c=m/18,f=_t(n+Math.cos(l)*.05,i+.56+c*.55,r+Math.sin(l)*.05),g=.28+y(e,.14,.62),d=n+Math.cos(l)*g,v=r+Math.sin(l)*g,b=_t(d,f.y+y(e,.16,.34),v),M=i+s*y(e,.62,.98),S=_t(d+Math.cos(l)*.05,M,v+Math.sin(l)*.05);if(Zt(o,f,b,.088,.072,6),Zt(o,b,S,.074,.042,6),m%2===0){const k=b.clone().lerp(S,.38),z=k.x+Math.cos(l+.35)*.22,w=k.z+Math.sin(l+.35)*.22,x=_t(z,k.y+.16,w),P=_t(z,M-y(e,.12,.36),w);Zt(o,k,x,.058,.048,6),Zt(o,x,P,.05,.03,6)}}}function li(t,o,e,n,r,s,a=0){const h=At(n,r),i=_t(n,h+a+.42*s,r);Zt(t,_t(n,h-.14,r),i,.085*s,.065*s,6);for(let p=0;p<20;p++){const u=p/20,m=p*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(u-.5)))*s,c=(.58*u-.06)*s,f=.07*s,g=i.clone().add(_t(0,(u-.5)*.14*s,0));Ic(o,g,m,l,.075*s,c,f,y(e,.32,.65))}}function hc(t,o,e,n,r,s=20,a=1,h=1){const i=r.length;if(i<2)return;const p=[];for(let l=0;l<i;l++){const c=r[Math.max(0,l-1)],f=r[Math.min(i-1,l+1)],g=f[0]-c[0],d=f[1]-c[1],v=Math.hypot(g,d)||1;p.push([d/v,-g/v])}const u=s+1,m=t.vertexCount;for(let l=0;l<i;l++){const[c,f]=r[l],[g,d]=p[l],v=h>1e-6?Math.max(0,Math.min(1,f/h)):0;for(let b=0;b<=s;b++){const M=b/s*Math.PI*2,S=Math.cos(M),k=Math.sin(M),z=b/s*a;t.vertex([o+S*c,e+f,n+k*c],c<1e-5?[0,d>=0?1:-1,0]:[S*g,d,k*g],z,v)}}for(let l=0;l+1<i;l++)for(let c=0;c<s;c++){const f=m+l*u+c,g=m+l*u+c+1,d=m+(l+1)*u+c,v=m+(l+1)*u+c+1;t.tri(g,f,d),t.tri(g,d,v)}}function ja(t,o,e,n,r,s,a,h=10,i=6){const p=h+1,u=t.vertexCount;for(let m=0;m<=i;m++){const l=-Math.PI*.5+m/i*Math.PI,c=Math.cos(l),f=Math.sin(l);for(let g=0;g<=h;g++){const d=g/h*Math.PI*2,v=Math.cos(d),b=Math.sin(d),M=v*c,S=f,k=b*c;t.vertex([o+M*r,e+S*s,n+k*a],[M,S,k],g/h,m/i)}}for(let m=0;m<i;m++)for(let l=0;l<h;l++){const c=u+m*p+l,f=u+m*p+l+1,g=u+(m+1)*p+l,d=u+(m+1)*p+l+1;t.tri(f,c,g),t.tri(f,g,d)}}function Ap(t,o,e=2){let n=t.map(r=>[r[0],r[1]]);for(let r=0;r<e&&!(n.length<3);r++){const s=[];o||s.push(n[0]);const a=o?n.length:n.length-1;for(let h=0;h<a;h++){const i=n[h],p=n[(h+1)%n.length];s.push([i[0]*.75+p[0]*.25,i[1]*.75+p[1]*.25]),s.push([i[0]*.25+p[0]*.75,i[1]*.25+p[1]*.75])}o||s.push(n[n.length-1]),n=s}return n}function Za(t,o,e,n,r,s,a,h=0,i=.12,p=.38,u=2,m){const l=u>0?Ap(n,a,u):[...n],c=l.length;if(c<(a?3:2))return;const g=r*.82*.5,d=s*.93,v=Math.min(.1,d*.2),b=Math.min(.075,g*.28),M=[];for(let w=0;w<c;w++){const x=l[a?(w-1+c)%c:Math.max(0,w-1)],P=l[w],A=l[a?(w+1)%c:Math.min(c-1,w+1)];let G=P[0]-x[0],j=P[1]-x[1];const I=Math.hypot(G,j);I>1e-6&&(G/=I,j/=I);let _=A[0]-P[0],E=A[1]-P[1];const T=Math.hypot(_,E);T>1e-6&&(_/=T,E/=T);let R=I>1e-6&&T>1e-6?G+_:T>1e-6?_:G,q=I>1e-6&&T>1e-6?j+E:T>1e-6?E:j;const W=Math.hypot(R,q)||1;R/=W,q/=W;const C=-q,N=R;let V=1;if(I>1e-6&&T>1e-6){const B=C*-j+N*G;V=B>.4?Math.min(1.35,1/B):1.35}M.push({rx:C,rz:N,scale:V})}const S=l.map(([w,x])=>At(w,x)),k=(w,x,P)=>[l[w][0]+M[w].rx*x*M[w].scale,P,l[w][1]+M[w].rz*x*M[w].scale],z=a?c:c-1;for(let w=0;w<z;w++){const x=(w+1)%c,P=S[w]-.14,A=S[x]-.14,G=S[w]+h+d,j=S[x]+h+d,I=G-v,_=j-v;t.quad(k(w,g,P),k(x,g,A),k(x,g*.96,_),k(w,g*.96,I)),t.quad(k(w,g*.96,I),k(x,g*.96,_),k(x,g-b,j),k(w,g-b,G)),t.quad(k(x,-g,A),k(w,-g,P),k(w,-g*.96,I),k(x,-g*.96,_)),t.quad(k(x,-g*.96,_),k(w,-g*.96,I),k(w,-(g-b),G),k(x,-(g-b),j)),t.quad(k(w,-(g-b),G),k(w,g-b,G),k(x,g-b,j),k(x,-(g-b),j)),t.quad(k(w,g,P),k(w,-g,P),k(x,-g,A),k(x,g,A))}if(!a)for(const w of[0,c-1]){const x=w===0?g:-g,P=S[w]-.14,A=S[w]+h+d,G=A-v,j=Math.sign(x)*(g-b);t.quad(k(w,-x,P),k(w,x,P),k(w,x*.96,G),k(w,-x*.96,G)),t.quad(k(w,-x*.96,G),k(w,x*.96,G),k(w,j,A),k(w,-j,A))}for(let w=0;w<z;w++){const x=l[w],P=l[(w+1)%c],A=P[0]-x[0],G=P[1]-x[1],j=Math.hypot(A,G);if(j<.04)continue;const I=A/j,_=G/j,E=-_,T=I,R=(m==null?void 0:m.columns[w])??Math.max(1,Math.round(j/.19)),q=(m==null?void 0:m.leafScale)??1;for(let W=0;W<R;W++){const C=(W+.5+y(e,-.22,.22))/R,N=x[0]+A*C,V=x[1]+G*C,B=At(N,V)+h,F=s>.9?4:3;for(const H of[-1,1])for(let K=0;K<F;K++){const dt=(K+.5+y(e,-.2,.2))/F,mt=B+s*(.08+.84*dt),Dt=H*g*(K===F-1?.88:.98),Tt=_t(N+E*Dt,mt,V+T*Dt),Ct=_t(E*H*y(e,.45,.95)+I*y(e,-.75,.75),y(e,-.22,.62),T*H*y(e,.45,.95)+_*y(e,-.75,.75));no(o,Tt,Ct,y(e,.12,.19)*q,y(e,.08,.13)*q,y(e,-1.1,1.1),.02,y(e,i,p))}for(const H of[-.6,0,.6]){const K=H*g+y(e,-.04,.04),dt=_t(N+E*K,B+s*y(e,.88,.97),V+T*K),mt=_t(E*y(e,-.65,.65)+I*y(e,-.75,.75),y(e,.28,.8),T*y(e,-.65,.65)+_*y(e,-.75,.75));no(o,dt,mt,y(e,.13,.2)*q,y(e,.09,.14)*q,y(e,-1.2,1.2),.022,y(e,i,p))}}}}function Ip(t,o,e){const n=Y2(),[r,s]=n.s,[a,h]=n.o,i=(a+h)/2,p=(a-h)/2,u=s-p,m=(a-h)*.8,l=n.height-.04;Za(t,o,e,[k0(r+n.wall,i),k0((r+s)/2,i),k0(s-n.wall,i)],m,1.24,!1,l,.16,.44,0,{columns:[17,16],leafScale:.7}),Za(t,o,e,[k0(u,i),k0(u,-3.1),k0(u,-4.85)],m,.94,!1,l,.1,.34,0,{columns:[9,9],leafScale:.7})}function qa(t,o,e,n,r,s,a=0){const h=At(n,r)+a,i=_t(n,h-.14,r),p=16;for(let u=0;u<p;u++){const m=u<6?0:u<12?1:2,l=u*2.39996+y(e,-.22,.22),c=(m===0?.22:m===1?.52:.76)*s*y(e,.82,1.18),f=(m===0?1.42:m===1?1.12:.78)*s*y(e,.86,1.14),g=Math.cos(l),d=Math.sin(l),v=_t(n+g*c,h+f,r+d*c);Zt(t,i,v,.026*s,.015*s,5);const b=(m===0?.78:m===1?.88:.74)*s*y(e,.88,1.14),M=(.28+.08*(1-m*.2))*s*y(e,.88,1.14),S=_t(g*.82,m===0?.72:m===1?.42:.16,d*.82).normalize(),k=v.clone().addScaledVector(S,b*.54),z=_t(g*.94,m===0?.24:m===1?-.14:-.36,d*.94).normalize(),w=y(e,.44,.82);no(o,v,S,b*.62,M,y(e,-.35,.35),.045*s,w),no(o,k,z,b*.58,M*.86,y(e,-.45,.45),.035*s,w+.04)}}function zr(t,o,e,n,r,s,a,h,i=0,p=.14,u=.38,m=At,l){const c=h?r.length:r.length-1,f=s*.76,g=a*.9;for(let d=0;d<c;d++){const v=r[d],b=r[(d+1)%r.length],M=b[0]-v[0],S=b[1]-v[1],k=Math.hypot(M,S);if(k<.05)continue;const z=M/k,x=-(S/k),P=z,A=Math.max(1,Math.ceil(k/1.2));for(let I=0;I<A;I++){const _=I/A,E=(I+1)/A,T=v[0]+M*_,R=v[1]+S*_,q=v[0]+M*E,W=v[1]+S*E,C=m(T,R),N=m(q,W),V=f*.5,B=[[T-x*V,C-.12,R-P*V],[q-x*V,N-.12,W-P*V],[q+x*V,N-.12,W+P*V],[T+x*V,C-.12,R+P*V]],F=[[T-x*V*.94,C+i+g,R-P*V*.94],[q-x*V*.94,N+i+g,W-P*V*.94],[q+x*V*.94,N+i+g,W+P*V*.94],[T+x*V*.94,C+i+g,R+P*V*.94]];as(t,B,F)}const j=Math.max(1,Math.round(((l==null?void 0:l[d])??k)/.42));for(let I=0;I<j;I++){const _=(I+.5)/j,E=v[0]+M*_+(n()-.5)*.06,T=v[1]+S*_+(n()-.5)*.06,R=m(E,T),q=R+i,W=_t(E,R-.12,T),C=_t(E,q+a*y(n,.78,.88),T);Zt(o,W,C,.018,.008,4),lc(o,e,n,C.clone(),_t((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,p,u);for(const N of[-1,1]){const V=q+a*y(n,.36,.72),B=_t(E,V,T),F=_t(x*N,y(n,.08,.45),P*N).normalize();lc(o,e,n,B,F,s*.44,.21,.11,4,p,u)}}}}function m2(t,o,e,n,r,s,a,h,i=36,p=0,u=.14,m=.4){const c=a*.84*.5,f=h*.94,g=Math.min(.11,f*.18),d=Math.min(.085,c*.24),v=[],b=[],M=[];for(let I=0;I<i;I++){const _=I/i*Math.PI*2,E=Math.cos(_),T=Math.sin(_);v.push(E),b.push(T),M.push(At(n+E*s,r+T*s))}const S=(I,_,E)=>[n+v[I]*_,E,r+b[I]*_],k=s+c,z=s+c*.98,w=s+c-d,x=Math.max(.2,s-c),P=Math.max(.2,s-c*.98),A=Math.max(.2,s-c+d);for(let I=0;I<i;I++){const _=(I+1)%i,E=M[I]-.12,T=M[_]-.12,R=M[I]+p+f,q=M[_]+p+f,W=R-g,C=q-g;t.quad(S(_,k,T),S(I,k,E),S(I,z,W),S(_,z,C)),t.quad(S(_,z,C),S(I,z,W),S(I,w,R),S(_,w,q)),t.quad(S(I,x,E),S(_,x,T),S(_,P,C),S(I,P,W)),t.quad(S(I,P,W),S(_,P,C),S(_,A,q),S(I,A,R)),t.quad(S(I,A,R),S(_,A,q),S(_,w,q),S(I,w,R)),t.quad(S(_,x,T),S(I,x,E),S(I,k,E),S(_,k,T))}const G=2*Math.PI*s,j=Math.max(i*2,Math.round(G/.21));for(let I=0;I<j;I++){const _=(I+y(e,-.25,.25))/j*Math.PI*2,E=Math.cos(_),T=Math.sin(_),R=-T,q=E,W=At(n+E*s,r+T*s)+p;for(let C=0;C<3;C++){const N=(C+.5+y(e,-.18,.18))/3,V=W+h*(.14+.78*N),B=s+c*(C===2?.88:.96),F=_t(n+E*B,V,r+T*B);for(let H=0;H<2;H++){const K=y(e,-.85,.85),dt=_t(E*y(e,.45,.95)+R*K,y(e,-.25,.65),T*y(e,.45,.95)+q*K);no(o,F,dt,y(e,.16,.24),y(e,.11,.16),y(e,-1.1,1.1),y(e,.015,.035),y(e,u,m))}}for(let C=0;C<2;C++){const N=W+h*(.34+.42*C+y(e,-.06,.06)),V=Math.max(.2,s-c*.94),B=_t(n+E*V,N,r+T*V),F=y(e,-.75,.75),H=_t(-E*y(e,.45,.9)+R*F,y(e,-.15,.55),-T*y(e,.45,.9)+q*F);no(o,B,H,y(e,.16,.23),y(e,.11,.16),y(e,-1,1),.025,y(e,u,m))}for(const C of[-c*.62,0,c*.62]){const N=s+C+y(e,-.05,.05),V=_t(n+E*N,W+h*y(e,.88,.96),r+T*N),B=_t(E*y(e,-.65,.65)+R*y(e,-.75,.75),y(e,.28,.78),T*y(e,-.65,.65)+q*y(e,-.75,.75));no(o,V,B,y(e,.17,.25),y(e,.12,.17),y(e,-1.2,1.2),.025,y(e,u,m))}}}function rn(t,o,e,n,r,s,a,h,i,p=.24,u=5,m){const l=m??At(n,r),c=s*y(e,.34,.42),f=_t(n,l-.18,r),g=_t(n+y(e,-.14,.14),l+c*.55,r+y(e,-.14,.14)),d=_t(n+y(e,-.22,.22),l+c,r+y(e,-.22,.22));Zt(t,f,g,p*1.15,p*.92,8),Zt(t,g,d,p*.92,p*.74,8);for(let v=0;v<u;v++){const b=v/u*Math.PI*2+y(e,-.35,.35),M=a*y(e,.35,.56),S=(s-c)*y(e,.44,.65),k=d.clone().add(_t(Math.cos(b)*M,S,Math.sin(b)*M));Zt(t,d,k,p*.52,p*.32,7);for(let z=0;z<3;z++){const w=b+(z-1)*.65+y(e,-.22,.22),x=a*y(e,.32,.55),P=(s-c)*y(e,.18,.46),A=k.clone().add(_t(Math.cos(w)*x,P,Math.sin(w)*x));Zt(t,k,A,p*.28,p*.11,5);for(let G=0;G<4;G++){const j=w+(G-1.5)*.85+e()*.3,I=_t(Math.cos(j),y(e,-.15,.58),Math.sin(j)).normalize(),_=k.clone().lerp(A,.55+.45*(G/3));lc(t,o,e,_,I,y(e,.65,1.15),y(e,.42,.68),y(e,.24,.38),7,h,i)}}}}function _p(t,o,e,n,r,s,a,h=.34){const i=At(n,r),p=s*y(e,.33,.39),u=_t(n,i-.22,r),m=_t(n+y(e,-.12,.12),i+p*.54,r+y(e,-.12,.12)),l=_t(n+y(e,-.18,.18),i+p,r+y(e,-.18,.18));Zt(t,u,m,h*1.18,h*.94,8),Zt(t,m,l,h*.94,h*.78,8);const c=(d,v,b)=>{for(let M=0;M<b;M++){const S=M*2.39996+e()*.65,k=y(e,-.45,.72),z=v*y(e,.08,.68),w=Math.cos(k),x=_t(Math.cos(S)*w,Math.sin(k),Math.sin(S)*w),P=d.clone().addScaledVector(x,z),A=x.clone().add(_t(y(e,-.35,.35),y(e,-.25,.42),y(e,-.35,.35))),G=y(e,.45,.75),j=G*y(e,.68,.86);no(o,P,A,G,j,y(e,-1.25,1.25),G*y(e,.08,.18),y(e,1.55,1.98))}},f=7;for(let d=0;d<f;d++){const v=d/f*Math.PI*2+y(e,-.24,.24),b=d%3===0,M=a*y(e,b?.3:.42,b?.5:.64),S=(s-p)*y(e,b?.48:.28,b?.68:.52),k=l.clone().add(_t(Math.cos(v)*M,S,Math.sin(v)*M));Zt(t,l,k,h*.54,h*.32,7);for(let z=0;z<4;z++){const w=v+(z-1.5)*.54+y(e,-.18,.18),x=a*y(e,.32,.56),P=(s-p)*y(e,b?.16:.04,b?.44:.34),A=k.clone().add(_t(Math.cos(w)*x,P,Math.sin(w)*x));A.y=Math.max(i+4.35,A.y),Zt(t,k,A,h*.28,h*.11,5);const G=k.clone().lerp(A,.58);c(G,.95,10);for(let j=0;j<3;j++){const I=w+(j-1)*.72+y(e,-.22,.22),_=y(e,.85,1.45),E=y(e,-.18,.78),T=k.clone().lerp(A,.7+.3*(j/2)),R=T.clone().add(_t(Math.cos(I)*_,E,Math.sin(I)*_));R.y=Math.max(i+4.15,R.y),Zt(t,T,R,.036,.012,4),c(R,1.05,14)}}}const g=i+s*.76;for(let d=0;d<18;d++){const v=d*2.39996+e()*.4,b=a*y(e,.14,.72),M=g+(1-b/(a*.85)*.55)*s*.19+y(e,-.4,.45);c(_t(n+Math.cos(v)*b,M,r+Math.sin(v)*b),1.15,10)}}function Co(t,o,e,n,r=3,s=0,a=0){if(o.length<2)return;const h=[],i=[],p=o.length;for(let w=0;w+1<p;w++){const x=o[Math.max(0,w-1)],P=o[w],A=o[w+1],G=o[Math.min(p-1,w+2)],j=e[Math.max(0,w-1)],I=e[w],_=e[w+1],E=e[Math.min(p-1,w+2)],T=w===p-2?r+1:r;for(let R=0;R<T;R++){const q=R/r,W=q*q,C=W*q,N=(V,B,F,H)=>.5*(2*B+(-V+F)*q+(2*V-5*B+4*F-H)*W+(-V+3*B-3*F+H)*C);h.push(_t(N(x.x,P.x,A.x,G.x),N(x.y,P.y,A.y,G.y),N(x.z,P.z,A.z,G.z))),i.push(Math.max(.004,N(j,I,_,E)))}}const u=h.length,m=n+1,l=[];for(let w=0;w<u;w++){const x=h[Math.max(0,w-1)],P=h[Math.min(u-1,w+1)];l.push(P.clone().sub(x).normalize())}const c=[],f=[],g=l[0],d=Math.abs(g.y)>.92?_t(1,0,0):_t(0,1,0);let v=g.clone().cross(d).normalize();for(let w=0;w<u;w++){const x=l[w],P=v.clone().addScaledVector(x,-v.dot(x));v=P.lengthSq()>1e-8?P.normalize():x.clone().cross(Math.abs(x.y)>.9?_t(1,0,0):_t(0,1,0)).normalize();const A=x.clone().cross(v).normalize();c.push(v.clone()),f.push(A)}const b=[],M=[],S=[0];for(let w=1;w<u;w++)S.push(S[w-1]+h[w].distanceTo(h[w-1]));for(let w=0;w<u;w++){const x=w/Math.max(1,u-1),P=w===0?i[1]-i[0]:w===u-1?i[u-1]-i[u-2]:(i[w+1]-i[w-1])*.5,A=w===0?Math.max(1e-4,S[1]-S[0]):w===u-1?Math.max(1e-4,S[u-1]-S[u-2]):Math.max(1e-4,(S[w+1]-S[w-1])*.5),G=P/A,j=[],I=[];for(let _=0;_<=n;_++){const E=_/n*Math.PI*2,T=Math.cos(E),R=Math.sin(E),q=c[w].clone().multiplyScalar(T).addScaledVector(f[w],R),W=s>0?1+s*(.62*Math.sin(E*5+a+x*4.2)+.38*Math.cos(E*3-a*1.3+x*6.5)):1,C=i[w]*W,N=h[w].clone().addScaledVector(q,C),V=q.clone().addScaledVector(l[w],-G).normalize();j.push(F0(N)),I.push(F0(V))}b.push(j),M.push(I)}const k=t.vertexCount;for(let w=0;w<u;w++){const x=S[w];for(let P=0;P<=n;P++)t.vertex(b[w][P],M[w][P],P/n*(2*Math.PI*i[w]),x)}for(let w=0;w+1<u;w++)for(let x=0;x<n;x++){const P=k+w*m+x,A=k+w*m+x+1,G=k+(w+1)*m+x,j=k+(w+1)*m+x+1;t.tri(P,A,j),t.tri(P,j,G)}const z=(w,x)=>{const P=x?l[w]:l[w].clone().negate(),A=F0(P),G=h[w].clone().addScaledVector(P,x?i[w]*.25:0),j=t.vertex(F0(G),A,0,0),I=t.vertexCount;for(let _=0;_<n;_++)t.vertex(b[w][_],A,0,0);for(let _=0;_<n;_++){const E=(_+1)%n;x?t.tri(j,I+_,I+E):t.tri(j,I+E,I+_)}};z(0,!1),z(u-1,!0)}function m1(t,o,e,n,r,s,a){const h=n.clone().normalize(),i=e.clone(),p=e.clone().addScaledVector(h,.1),u=e.clone().addScaledVector(h,.23),m=e.clone().addScaledVector(h,.34),l=e.clone().addScaledVector(h,.41);Co(t,[i,p,u,m,l],[r,s*.96,s*1.12,s*.88,s*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const f=c/5*Math.PI*2+y(o,-.28,.28),g=u.clone().add(_t(Math.cos(f)*s*.32,-.03,Math.sin(f)*s*.32)),d=g.clone().add(_t(Math.cos(f)*s*.56,y(o,.02,.09),Math.sin(f)*s*.56)),v=d.clone().add(_t(Math.cos(f)*s*.22,.05,Math.sin(f)*s*.22));Co(t,[g,d,v],[s*.46,s*.4,s*.14],10,2,.08,c)}for(let c=0;c<a;c++){const f=c/a*Math.PI*2+y(o,-.32,.32),g=s*y(o,.22,.68),d=m.clone().add(_t(Math.cos(f)*g,y(o,-.05,.04),Math.sin(f)*g)),v=y(o,.22,.42),b=y(o,.06,.18),M=d.clone().add(_t(Math.cos(f)*b*.68,v*.52,Math.sin(f)*b*.68)),S=M.clone().add(_t(Math.cos(f+y(o,-.3,.3))*b*.36,v*.48,Math.sin(f+y(o,-.3,.3))*b*.36)),k=y(o,.02,.03);if(Co(t,[d,M,S],[k,k*.58,.007],8,2),c%2===0){const z=f+(c%4===0?.65:-.65),w=y(o,.14,.24),x=M.clone().add(_t(Math.cos(z)*w*.55,w*.84,Math.sin(z)*w*.55));Co(t,[M,M.clone().lerp(x,.55),x],[k*.55,k*.35,.006],6,1)}}}function Ep(t,o,e,n){const r=At(e,n),s=(f,g,d)=>_t(e+f,r+g,n+d),a=[s(0,-.2,0),s(.014,.16,-.01),s(.044,.66,-.026),s(.056,1.24,-.016),s(.02,1.76,.016),s(-.02,2.18,.028)];Co(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const g=f/5*Math.PI*2+y(o,-.22,.22),d=s(Math.cos(g)*.26,-.18,Math.sin(g)*.26),v=s(Math.cos(g)*.18,.12,Math.sin(g)*.18),b=s(Math.cos(g)*.09,.48,Math.sin(g)*.09);Co(t,[d,v,b],[.105,.078,.032],10,2)}const i=a[a.length-1];Co(t,[s(-.08,1.84,.05),s(-.22,1.96,.1),s(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const p=[i.clone().add(_t(.04,-.04,-.02)),s(.24,2.66,-.15),s(.42,3.2,-.27),s(.48,3.68,-.34),s(.46,4.04,-.34)];Co(t,p,[.158,.136,.122,.114,.124],12,3,.05,.9),m1(t,o,p[4],_t(.06,1,-.05),.124,.182,8);const u=[p[2].clone(),s(.64,3.38,-.18),s(.79,3.68,-.09)];Co(t,u,[.106,.092,.1],12,2,.06,2.1),m1(t,o,u[2],_t(.26,.95,.14),.1,.154,7);const m=[i.clone().add(_t(-.04,-.04,.02)),s(-.24,2.62,.14),s(-.38,3.16,.25),s(-.44,3.64,.3),s(-.4,3.98,.29)];Co(t,m,[.152,.132,.118,.11,.12],12,3,.05,1.7),m1(t,o,m[4],_t(-.08,1,.06),.12,.176,8);const l=[i.clone().add(_t(-.1,.08,.06)),s(-.46,2.64,.28),s(-.76,3,.45),s(-.84,3.44,.49)];Co(t,l,[.122,.102,.092,.1],12,3,.06,2.8),m1(t,o,l[3],_t(-.18,.98,.12),.1,.152,7);const c=[i.clone().add(_t(-.02,0,-.04)),s(-.08,2.74,-.34),s(-.14,3.28,-.56),s(-.12,3.72,-.62)];Co(t,c,[.132,.112,.1,.108],12,3,.05,3.6),m1(t,o,c[3],_t(-.04,.98,-.18),.108,.156,7)}function Gp(t,o,e,n,r,s,a){const h=At(r,s),i=[_t(r,h-.2,s),_t(r,h+a*.35,s),_t(r,h+a*.72,s),_t(r,h+a,s)];Co(t,i,[.3,.22,.12,.028],12,3);const p=19;for(let m=0;m<p;m++){const l=m/(p-1),c=h+Mt(2.4,a-.18,l),f=Mt(3.45,.38,Math.pow(l,.9)),g=m<7?8:m<14?7:6,d=m*.68;for(let v=0;v<6;v++){const b=d+v/6*Math.PI*2+y(n,-.18,.18),M=_t(r+Math.cos(b)*.14,c-.04,s+Math.sin(b)*.14),S=_t(Math.cos(b)*.85,.52,Math.sin(b)*.85);no(e,M,S,Mt(.64,.28,l),Mt(.24,.13,l),y(n,-.45,.45),.035,y(n,.08,.24))}for(let v=0;v<g;v++){const b=d+v/g*Math.PI*2+y(n,-.07,.07),M=Math.cos(b),S=Math.sin(b),k=-S,z=M,w=_t(r,c,s),x=_t(r+M*f*.56,c-f*.06,s+S*f*.56),P=_t(r+M*f,c+f*.19,s+S*f);Zt(t,w,x,Mt(.052,.02,l),Mt(.032,.012,l),5),Zt(o,w.clone().lerp(x,.18),x.clone().add(_t(0,.03,0)),Mt(.14,.06,l),Mt(.11,.045,l),6),Zt(o,x.clone().add(_t(0,.03,0)),P.clone().add(_t(0,.04,0)),Mt(.11,.045,l),Mt(.042,.018,l),6);const A=Math.max(5,Math.round(f*4.2));for(let G=1;G<=A;G++){const j=G/A,I=j<.56?w.clone().lerp(x,j/.56):x.clone().lerp(P,(j-.56)/.44),_=Mt(1,.58,j*.72)*Mt(1,.48,l);for(const E of[-1,1]){const T=_t(M*.64+k*E*.74,y(n,.24,.58),S*.64+z*E*.74);no(e,I,T,y(n,.34,.48)*_,y(n,.14,.2)*_,y(n,-.55,.55),.03,y(n,.08,.3));const R=_t(M*.42+k*E*.46,y(n,.72,1.08),S*.42+z*E*.46);no(e,I.clone().add(_t(0,.03,0)),R,y(n,.24,.36)*_,y(n,.11,.16)*_,y(n,-.7,.7),.025,y(n,.1,.34))}}for(let G=0;G<4;G++){const j=_t(M*.78+k*(G-1.5)*.36,y(n,.55,.98),S*.78+z*(G-1.5)*.36);no(e,P,j,Mt(.38,.2,l),Mt(.15,.09,l),y(n,-.45,.45),.025,y(n,.1,.32))}}}const u=_t(r,h+a-.22,s);Zt(o,u,u.clone().add(_t(0,.65,0)),.075,.014,6);for(let m=0;m<10;m++){const l=m*2.39996+n()*.22,c=u.clone().add(_t(Math.cos(l)*.05,m*.06,Math.sin(l)*.05)),f=_t(Math.cos(l)*.32,1,Math.sin(l)*.32);no(e,c,f,y(n,.26,.38),y(n,.1,.15),y(n,-.45,.45),.02,y(n,.08,.28))}}function Tp(t,o,e,n,r,s,a,h,i){const p=At(n,r),u=y(e,-.07,.07),m=y(e,-.07,.07),l=e()*Math.PI*2,c=10,f=[0,.16,.38,.58,.75,.87,.94],g=[.94,.98,.94,.82,.64,.38,.18],d=[];for(let w=0;w<f.length;w++){const x=f[w],P=w===0?p-.22:p+s*x,A=n+u*x,G=r+m*x,j=a*g[w],I=[];for(let _=0;_<c;_++){const E=_/c*Math.PI*2+l*.25,T=1+.08*Math.sin(E*2+l+x*3.1)+.05*Math.cos(E*3-l*1.4+x*4.5),R=j*T;I.push([A+Math.cos(E)*R,P,G+Math.sin(E)*R])}d.push(I)}for(let w=0;w+1<d.length;w++){const x=d[w],P=d[w+1];for(let A=0;A<c;A++){const G=(A+1)%c;t.quad(x[G],x[A],P[A],P[G])}}const v=[n+u*.97,p+s*.97,r+m*.97],b=d[d.length-1],M=[0,1,0],S=t.vertex(v,M,0,0);for(let w=0;w<c;w++){const x=(w+1)%c,P=t.vertex(b[x],M,0,0),A=t.vertex(b[w],M,0,0);t.tri(S,P,A)}const k=12;for(let w=0;w<k;w++){const x=.06+w/(k-1)*.88,P=p+s*x,A=n+u*x,G=r+m*x,j=x<.36?Mt(.95,.98,x/.36):Mt(.98,.22,Math.pow((x-.36)/.64,1.25)),I=a*j,_=8;for(let E=0;E<_;E++){const T=l+w*.48+E/_*Math.PI*2+y(e,-.18,.18),R=Math.cos(T),q=Math.sin(T),C=R*h+q*i>-.15?4:1,N=_t(A+R*I*.9,P,G+q*I*.9),V=-q,B=R;for(let F=0;F<C;F++){const H=N.clone().add(_t(V*y(e,-.16,.16)+R*y(e,-.04,.05),y(e,-.2,.22),B*y(e,-.16,.16)+q*y(e,-.04,.05))),K=_t(R*y(e,.36,.72)+V*y(e,-.34,.34),y(e,.65,1.08),q*y(e,.36,.72)+B*y(e,-.34,.34)),dt=Mt(.37,.23,x)*y(e,.84,1.18),mt=dt*y(e,.44,.58);no(o,H,K,dt,mt,y(e,-.75,.75),dt*.09,y(e,.1,.46))}}}const z=_t(n+u*.94,p+s*.92,r+m*.94);for(let w=0;w<12;w++){const x=w*2.39996+e()*.35,P=a*y(e,.06,.24),A=z.clone().add(_t(Math.cos(x)*P,y(e,-.14,.16),Math.sin(x)*P)),G=_t(Math.cos(x)*y(e,.28,.55),y(e,.75,1.05),Math.sin(x)*y(e,.28,.55)),j=y(e,.23,.33);no(o,A,G,j,j*y(e,.46,.6),y(e,-.8,.8),j*.09,y(e,.12,.44))}}function g2(t,o,e,n,r,s=0){const a=o(t.base.ironGreen),h=o(t.base.steel),i=o(t.base.ceramicWhite),p=At(e,n)+s;Zt(a,_t(e,p-.18-s,n),_t(e,p+.04,n),.075,.075,8),Y0(a,e,n,1,0,-.14,.14,-.14,.14,p-.02,p+.035);for(const f of[-.1,.1])for(const g of[-.1,.1])Zt(h,_t(e+f,p+.03,n+g),_t(e+f,p+.055,n+g),.012,.012,6);const u=p+r-.56;Zt(a,_t(e,p+.035,n),_t(e,p+.52,n),.095,.068,10),Zt(a,_t(e,p+.52,n),_t(e,u,n),.056,.038,10),Zt(a,_t(e,p+.49,n),_t(e,p+.55,n),.088,.078,10);const m=u+.09,l=m+.28,c=l+.19;Zt(a,_t(e,u,n),_t(e,m,n),.065,.14,6),Zt(i,_t(e,m,n),_t(e,l,n),.135,.195,6);for(let f=0;f<6;f++){const g=f/6*Math.PI*2;Zt(a,_t(e+Math.cos(g)*.142,m,n+Math.sin(g)*.142),_t(e+Math.cos(g)*.202,l,n+Math.sin(g)*.202),.011,.011,4)}Zt(a,_t(e,l,n),_t(e,c,n),.25,.025,6),Zt(a,_t(e,c,n),_t(e,c+.08,n),.024,.008,6)}function v2(t,o,e,n,r=.87){const s=o(t.redStripe),a=o(t.base.ironBlack),h=At(e,n);hc(a,e,h,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const i=.074;hc(s,e,h,n,[[i,.01],[i,r*.34],[i,r*.69],[i,r-.042],[i*.94,r-.022],[i*.72,r-.007],[i*.36,r],[0,r+.004]],20,1,r)}function w2(t,o,e,n,r=0){const s=o(t.base.painted),a=o(t.base.lifeRing),h=o(t.redStripe),i=o(t.base.ironBlack),p=o(t.base.steel),u=n[0]-e[0],m=n[1]-e[1],l=Math.hypot(u,m)||1,c=u/l,f=m/l,g=At(e[0],e[1]),d=At(n[0],n[1]);Y0(i,e[0],e[1],c,f,-.21,.21,-.19,.19,g-.12,g+.08),Y0(s,e[0],e[1],c,f,-.19,.19,-.17,.17,g+.08,g+1.04),Y0(a,e[0],e[1],c,f,-.2,.2,-.18,.18,g+1.04,g+1.12),Zt(p,_t(e[0]-f*.17,g+.95,e[1]+c*.17),_t(e[0]-f*.25,g+.95,e[1]+c*.25),.075,.068,12);const v=-f,b=c,M=.21,S=_t(e[0]+v*M+c*.05,g+.95,e[1]+b*M+f*.05),k=_t(n[0]+v*M-c*.02,d+.95,n[1]+b*M-f*.02),z=S.distanceTo(k),w=e[0]+v*M,x=g+.95,P=e[1]+b*M,A=r*Math.PI/180,G=Math.cos(A),j=Math.sin(A),I=r>0?0:(d-g)/Math.max(.1,z),_=(mt,Dt,Tt)=>[w+c*(mt*G-Dt*j)+v*Tt,x+mt*j+Dt*G+mt*I,P+f*(mt*G-Dt*j)+b*Tt],E=2,T=2+z+.04,R=_(-.04,-.045,-.024),q=_(z,-.045,-.024),W=_(z,-.045,.024),C=_(-.04,-.045,.024),N=_(-.04,.045,-.024),V=_(z,.045,-.024),B=_(z,.045,.024),F=_(-.04,.045,.024);h.quadUV(C,W,B,F,[E,0],[T,0],[T,.09],[E,.09]),h.quadUV(q,R,N,V,[T,0],[E,0],[E,.09],[T,.09]),h.quadUV(F,B,V,N,[E,0],[T,0],[T,.05],[E,.05]),h.quadUV(R,q,W,C,[E,0],[T,0],[T,.05],[E,.05]),h.quadUV(W,q,V,B,[T,0],[T+.05,0],[T+.05,.09],[T,.09]),h.quadUV(R,C,F,N,[E,0],[E+.05,0],[E+.05,.09],[E,.09]);const H=n[0]+v*M,K=n[1]+b*M,dt=At(H,K);Y0(p,H,K,c,f,-.11,.11,-.11,.11,dt-.1,dt+.025),Y0(a,H,K,c,f,-.04,.04,-.04,.04,dt+.025,dt+.91),Zt(a,_t(H,dt+.9,K),_t(H+v*.075,dt+1.03,K+b*.075),.018,.014,6),Zt(a,_t(H,dt+.9,K),_t(H-v*.075,dt+1.03,K-b*.075),.018,.014,6),Y0(i,H,K,c,f,-.09,-.04,-.04,.04,dt+.52,dt+.64)}function jp(t,o,e){const n=o(t.carPaint),r=o(t.carGlass),s=o(t.tyre),a=o(t.base.steel),h=o(t.base.ironBlack),i=o(t.base.ceramicWhite),p=o(t.base.lifeRing),u=e.length,m=e.width,l=e.height,c=Math.cos(e.angle),f=Math.sin(e.angle),g=-f,d=c,v=u*.31,b=At(e.x-c*v,e.z-f*v),M=At(e.x+c*v,e.z+f*v),S=te=>Mt(b,M,te/(2*v)+.5),k=(te,Ut,Ie)=>[e.x+c*te+g*Ie,S(te)+Ut,e.z+f*te+d*Ie],z=(te,Ut,Ie,ce,Xt)=>[k(te,Xt,Ie),k(Ut,Xt,Ie),k(Ut,Xt,ce),k(te,Xt,ce)],w=(te,Ut,Ie=!0)=>{const ce=Ut.length,Xt=Ut[0].length,Ee=Array.from({length:ce},()=>Array.from({length:Xt},()=>[0,0,0])),De=($t,et,kt)=>{const ut=Ut[$t+1][et],It=Ut[$t][et],Ft=Ut[$t+1][kt],Lt=It[0]-ut[0],Nt=It[1]-ut[1],ne=It[2]-ut[2],Kt=Ft[0]-ut[0],re=Ft[1]-ut[1],oe=Ft[2]-ut[2],pe=Nt*oe-ne*re,ue=ne*Kt-Lt*oe,Be=Lt*re-Nt*Kt;for(const[xe,Qt]of[[$t+1,et],[$t,et],[$t,kt],[$t+1,kt]])Ee[xe][Qt][0]+=pe,Ee[xe][Qt][1]+=ue,Ee[xe][Qt][2]+=Be};for(let $t=0;$t+1<ce;$t++)for(let et=0;et+1<Xt;et++)De($t,et,et+1);const Xe=te.vertexCount;for(let $t=0;$t<ce;$t++)for(let et=0;et<Xt;et++){const kt=Ee[$t][et],ut=Math.hypot(kt[0],kt[1],kt[2])||1;te.vertex(Ut[$t][et],[kt[0]/ut,kt[1]/ut,kt[2]/ut],$t/Math.max(1,ce-1),et/Math.max(1,Xt-1))}for(let $t=0;$t+1<ce;$t++)for(let et=0;et+1<Xt;et++){const kt=Xe+($t+1)*Xt+et,ut=Xe+$t*Xt+et,It=Xe+$t*Xt+(et+1),Ft=Xe+($t+1)*Xt+(et+1);te.tri(kt,ut,It),te.tri(kt,It,Ft)}if(Ie)for(let $t=0;$t+1<ce;$t++)te.quad(Ut[$t+1][Xt-1],Ut[$t][Xt-1],Ut[$t][0],Ut[$t+1][0]);const Jt=($t,et)=>{let kt=0,ut=0,It=0;for(const Kt of $t)kt+=Kt[0],ut+=Kt[1],It+=Kt[2];const Ft=[kt/Xt,ut/Xt,It/Xt],Lt=et?[c,0,f]:[-c,0,-f],Nt=te.vertex(Ft,Lt,0,0),ne=te.vertexCount;for(let Kt=0;Kt<Xt;Kt++){const re=et?ce-1:0,oe=Ee[re][Kt],pe=Math.hypot(oe[0],oe[1],oe[2])||1;let ue=Lt[0]*.65+oe[0]/pe*.35,Be=Lt[1]*.65+oe[1]/pe*.35,xe=Lt[2]*.65+oe[2]/pe*.35;const Qt=Math.hypot(ue,Be,xe)||1;te.vertex($t[Kt],[ue/Qt,Be/Qt,xe/Qt],0,0)}for(let Kt=0;Kt<Xt;Kt++){const re=(Kt+1)%Xt;et?te.tri(Nt,ne+Kt,ne+re):te.tri(Nt,ne+re,ne+Kt)}};Jt(Ut[0],!1),Jt(Ut[ce-1],!0)},x=(te,Ut,Ie,ce,Xt,Ee,De,Xe,Jt,$t,et,kt,ut)=>[k(te,Ut,-Ie),k(te,ce,-Xt),k(te,Ee,-De),k(te,Xe,-Jt),k(te,$t,-et),k(te,kt,-ut),k(te,kt,ut),k(te,$t,et),k(te,Xe,Jt),k(te,Ee,De),k(te,ce,Xt),k(te,Ut,Ie)],P=l>1.53,A=l<=1.47,G=P?.325:.295,j=.2,I=m*.5,_=u*.5,E=P?.24:.2,T=P?.92:.83,R=P?.86:.76,q=P?.66:.57,W=P?.92:A?.86:.81;for(const te of[-1,1]){const Ut=te*v,Ie=S(Ut)+G;for(const ce of[-1,1]){const Xt=ce*(I-.018),Ee=Xt-ce*j,De=_t(e.x+c*Ut+g*Ee,Ie,e.z+f*Ut+d*Ee),Xe=_t(e.x+c*Ut+g*Xt,Ie,e.z+f*Ut+d*Xt);Zt(s,De,Xe,G,G,18);const Jt=Xt+ce*.016,$t=Ee-ce*.035;Zt(h,_t(e.x+c*Ut+g*$t,Ie+.022,e.z+f*Ut+d*$t),_t(e.x+c*Ut+g*Jt,Ie+.022,e.z+f*Ut+d*Jt),G*1.13,G*1.09,16);const et=_t(e.x+c*Ut+g*(Xt-ce*.006),Ie,e.z+f*Ut+d*(Xt-ce*.006)),kt=_t(e.x+c*Ut+g*(Xt+ce*.015),Ie,e.z+f*Ut+d*(Xt+ce*.015));Zt(a,et,kt,G*.68,G*.6,16);const ut=_t(e.x+c*Ut+g*(Xt+ce*.022),Ie,e.z+f*Ut+d*(Xt+ce*.022));Zt(h,kt,ut,G*.22,G*.16,10)}}as(h,z(-_+.14,_-.14,-I+.16,I-.16,E-.04),z(-_+.1,_-.1,-I+.1,I-.1,E+.08)),n.seed=e.seed;const C=_*.43,N=A||P?-_+.28:-_*.64,V=Mt(C,_-.22,.38),B=Mt(C,_-.16,.74),F=[x(-_,E+.1,I*.64,E+.17,I*.76,.52,I*.81,W-.16,I*.78,W-.06,I*.7,W-.03,I*.48),x(-_+.13,E+.03,I*.82,E+.09,I*.93,.55,I*.97,W-.09,I*.94,W-.01,I*.86,W+.02,I*.66),x(N,E,I*.89,E+.06,I*.97,.56,I,T-.08,I*.98,T,I*.91,T+.03,I*.72),x(Mt(N,C,.34),E,I*.9,E+.06,I*.98,.55,I,T-.08,I*.98,T,I*.91,T+.025,I*.74),x(Mt(N,C,.72),E,I*.9,E+.06,I*.98,.55,I,T-.08,I*.97,T-.01,I*.9,T+.02,I*.72),x(C,E,I*.89,E+.06,I*.97,.54,I,R-.06,I*.96,R+.01,I*.88,R+.055,I*.62),x(V,E+.01,I*.88,E+.07,I*.96,.51,I*.98,Mt(R,q,.3)-.05,I*.93,Mt(R,q,.28),I*.84,Mt(R,q,.24)+.048,I*.56),x(B,E+.02,I*.84,E+.08,I*.92,.47,I*.94,Mt(R,q,.74)-.04,I*.88,Mt(R,q,.74)+.01,I*.78,Mt(R,q,.72)+.045,I*.5),x(_-.13,E+.04,I*.76,E+.1,I*.86,.44,I*.89,q-.02,I*.82,q+.025,I*.72,q+.04,I*.44),x(_,E+.09,I*.58,E+.15,I*.69,.41,I*.74,q-.07,I*.68,q-.03,I*.58,q-.015,I*.34)];w(n,F,!0);const H=_*.06,K=P?-_+.34:A?-_+.42:-_*.44,dt=Mt(K,H,.52),mt=P?-_+.14:A?-_+.16:-_*.64,Dt=C-.01,Tt=I*.88,Ct=I*.69,jt=I*.5,Ot=l-.06,de=(te,Ut,Ie,ce,Xt,Ee,De)=>[k(te,Ut,-Xt),k(te,Ie,-Ee),k(te,ce,-De),k(te,ce,De),k(te,Ie,Ee),k(te,Ut,Xt)],Gt=Mt(T,Ot,.54),ae=Mt(Tt,Ct,.46)+.025;w(r,[de(mt,T-.02,T+.04,T+.08,Tt*.82,Tt*.78,Tt*.7),de(Mt(mt,K,.65),T-.02,Mt(T,Ot,.48),Mt(T,Ot,.82),Tt*.94,ae*.94,Ct*.96),de(K+.06,T-.02,Gt,Ot-.008,Tt,ae,Ct),de(dt,T-.02,Gt+.01,Ot+.006,Tt,ae+.01,Ct+.008),de(H-.04,T-.02,Gt,Ot-.01,Tt*.98,ae*.98,Ct*.98),de(Mt(H,Dt,.58),T-.02,Mt(T,Ot,.36),Mt(T,Ot,.56),Tt*.94,Tt*.86,Ct*.95),de(Dt,T-.02,T+.03,T+.06,Tt*.84,Tt*.78,Tt*.68)],!1);const be=(te,Ut,Ie,ce,Xt)=>[k(te,Ut-.018,-ce),k(te,Ut,-ce*.94),k(te,Mt(Ut,Ie,.68),-Mt(ce,Xt,.55)),k(te,Ie,-Xt),k(te,Ie,Xt),k(te,Mt(Ut,Ie,.68),Mt(ce,Xt,.55)),k(te,Ut,ce*.94),k(te,Ut-.018,ce)];w(n,[be(K-.04,Ot-.018,l-.038,Ct*.98,jt*.92),be(K+.18,Ot+.002,l-.006,Ct+.014,jt+.02),be(dt,Ot+.012,l+.008,Ct+.018,jt+.025),be(H-.16,Ot+.004,l-.008,Ct+.012,jt+.015),be(H+.04,Ot-.02,l-.044,Ct*.97,jt*.9)],!0);for(const te of[-1,1]){const Ut=te*(Tt*.85),Ie=te*(Ct*.96),ce=te*(Tt*.96),Xt=te*(Ct*.98);Zt(n,_t(...k(Dt,T-.01,Ut)),_t(...k(H,Ot,Ie)),.032,.026,8);const Ee=Mt(K,H,.5);Zt(h,_t(...k(Ee,T-.01,ce)),_t(...k(Ee,Ot,Xt)),.03,.026,8),Zt(n,_t(...k(mt+.05,T-.01,ce)),_t(...k(K+.04,Ot,Xt)),.052,.042,8);const De=C-.16,Xe=_t(...k(De,T+.01,te*(I*.91))),Jt=_t(...k(De-.03,T+.048,te*(I+.1)));Zt(h,Xe,Jt,.016,.014,6);const $t=Math.min(te*(I+.03),te*(I+.14)),et=Math.max(te*(I+.03),te*(I+.14)),kt=Math.min(te*(I+.045),te*(I+.125)),ut=Math.max(te*(I+.045),te*(I+.125));as(n,z(De-.08,De+.02,$t,et,T+.018),z(De-.06,De+.01,kt,ut,T+.095))}as(h,z(_-.09,_-.002,-.44,.44,E+.08),z(_-.1,_+.004,-.4,.4,E+.18)),as(h,z(_-.09,_+.005,-.33,.33,q-.155),z(_-.11,_-.008,-.3,.3,q-.055));for(const te of[-1,1]){const Ut=te*.33,Ie=te*(I*.77),ce=te*(I*.95),Xt=Math.min(Ut,Ie),Ee=Math.max(Ut,Ie),De=q-.135,Xe=q-.048;as(h,z(_-.11,_+.002,Xt,Ee,De-.014),z(_-.13,_-.012,Xt,Ee,Xe+.014));const Jt=te>0?[k(_+.008,De,Ut),k(_-.045,De+.01,Ie)]:[k(_-.045,De+.01,Ie),k(_+.008,De,Ut)],$t=te>0?[k(_-.012,Xe,Ut),k(_-.07,Xe+.015,Ie)]:[k(_-.07,Xe+.015,Ie),k(_-.012,Xe,Ut)];i.quad(Jt[1],Jt[0],$t[0],$t[1]);const et=k(_-.045,De+.01,Ie),kt=k(_-.23,De+.042,ce),ut=k(_-.07,Xe+.015,Ie),It=k(_-.26,Xe+.048,ce);te>0?i.quad(kt,et,ut,It):i.quad(et,kt,It,ut);const Ft=te*(I*.81),Lt=te*(I*.965),Nt=W-.21,ne=W-.09,Kt=Math.min(Ut,Ft),re=Math.max(Ut,Ft);as(h,z(-_-.006,-_+.08,Kt,re,Nt-.012),z(-_+.006,-_+.095,Kt,re,ne+.012));const oe=k(-_-.01,Nt,Ut),pe=k(-_+.042,Nt+.01,Ft),ue=k(-_+.01,ne,Ut),Be=k(-_+.064,ne+.01,Ft);te>0?p.quad(oe,pe,Be,ue):p.quad(pe,oe,ue,Be);const xe=k(-_+.23,Nt+.025,Lt),Qt=k(-_+.24,ne+.025,Lt);te>0?p.quad(pe,xe,Qt,Be):p.quad(xe,pe,Be,Qt)}as(h,z(-_-.002,-_+.09,-I*.6,I*.6,E+.08),z(-_+.008,-_+.1,-I*.64,I*.64,E+.17)),as(i,z(_-.025,_+.01,-.23,.23,E+.16),z(_-.03,_+.008,-.23,.23,E+.255)),as(i,z(-_-.01,-_+.025,-.23,.23,E+.2),z(-_-.008,-_+.03,-.23,.23,E+.295))}function Sr(t,o,e,n,r,s,a,h,i,p,u){const m=e(t),l=e(o.base.ironBlack),c=e(o.tyre),f=-a,g=s,d=u??At(n,r),v=h*.5,b=i*.5;for(const S of[-1,1])for(const k of[-1,1]){const z=n+s*S*(v-.16)+f*k*(b-.16),w=r+a*S*(v-.16)+g*k*(b-.16);Zt(c,_t(z-s*.03,d+.1,w-a*.03),_t(z+s*.03,d+.1,w+a*.03),.1,.1,8)}const M=(S,k,z)=>[n+s*S+f*z,d+k,r+a*S+g*z];as(m,[M(-v+.07,.18,-b+.07),M(v-.07,.18,-b+.07),M(v-.07,.18,b-.07),M(-v+.07,.18,b-.07)],[M(-v+.02,p-.16,-b+.02),M(v-.02,p-.16,-b+.02),M(v-.02,p-.16,b-.02),M(-v+.02,p-.16,b-.02)]),Y0(m,n,r,s,a,-v-.02,v+.02,-b-.02,b+.02,d+p-.16,d+p-.08),as(m,[M(-v,p-.08,-b),M(v,p-.08,-b),M(v,p-.08,b),M(-v,p-.08,b)],[M(-v+.1,p,-b+.08),M(v-.1,p,-b+.08),M(v-.1,p,b-.08),M(-v+.1,p,b-.08)]);for(const S of[-1,1])Zt(l,_t(n+s*S*(v-.02),d+p*.56,r+a*S*(v-.02)),_t(n+s*S*(v+.07),d+p*.56,r+a*S*(v+.07)),.032,.028,6);Y0(l,n,r,s,a,-v*.6,v*.6,b+.01,b+.05,d+p-.14,d+p-.1)}function qp(t,o,e,n,r,s){const a=o(t.greenIgloo),h=o(t.base.ironBlack),i=o(t.base.steel),p=At(e,n);Zt(h,_t(e,p-.08,n),_t(e,p+.1,n),.74,.72,12);const u=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<u.length;f++)Zt(a,_t(e,p+u[f][0],n),_t(e,p+u[f+1][0],n),u[f][1],u[f+1][1],12);Zt(i,_t(e,p+1.63,n),_t(e,p+1.78,n),.06,.04,8);const m=Math.hypot(r,s)||1,l=r/m,c=s/m;Zt(h,_t(e+l*.56,p+1.16,n+c*.56),_t(e+l*.69,p+1.2,n+c*.69),.14,.13,10)}function Dp(t,o,e,n,r,s){const a=o(t.base.timberBench),h=o(t.base.ironBlack),i=At(e,n),p=Math.hypot(r,s)||1,u=r/p,l=s/p,c=-u,f=1.55;for(let g=0;g<4;g++){const d=-.15+g*.105;Y0(a,e,n,l,c,-f*.5,f*.5,d-.044,d+.044,i+.425,i+.458)}for(let g=0;g<3;g++){const d=-.22-g*.025,v=i+.54+g*.115;Y0(a,e,n,l,c,-f*.5,f*.5,d-.016,d+.016,v,v+.088)}for(const g of[-f*.5+.14,f*.5-.14])Y0(h,e,n,l,c,g-.024,g+.024,.15,.2,i-.08,i+.44),Y0(h,e,n,l,c,g-.024,g+.024,-.25,-.2,i-.08,i+.86),Y0(h,e,n,l,c,g-.02,g+.02,-.22,.19,i+.39,i+.43),Y0(h,e,n,l,c,g-.022,g+.022,-.22,.18,i+.61,i+.645),Y0(h,e,n,l,c,g-.018,g+.018,.14,.18,i+.43,i+.62)}function Wp(t,o,e,n,r,s){const a=o(t.base.steel),h=o(t.base.ceramicWhite),i=o(t.base.ironBlack),p=o(t.carGlass),u=At(e,n),m=Math.hypot(r,s)||1,l=r/m,c=s/m,f=c,g=-l,d=3.25;Zt(a,_t(e,u-.15,n),_t(e,u+d,n),.042,.036,10);const v=u+.84,b=u+2.28;Y0(a,e,n,f,g,-.37,.37,.04,.072,v-.02,b+.02),Y0(h,e,n,f,g,-.34,.34,.072,.08,v,b),Y0(h,e,n,f,g,-.34,.34,.032,.04,v,b),Y0(i,e,n,f,g,-.055,.055,.02,.14,u+2.7,u+2.79);const M=u+d;Zt(i,_t(e,M-.02,n),_t(e+l*.42,M+.13,n+c*.42),.034,.028,6);const S=e+l*.44,k=n+c*.44,z=M+.14,w=(x,P,A)=>[S+f*x+l*A,z+P+A*.3,k+g*x+c*A];as(i,[w(-.14,-.025,-.34),w(.14,-.025,-.34),w(.14,-.025,.34),w(-.14,-.025,.34)],[w(-.14,.025,-.34),w(.14,.025,-.34),w(.14,.025,.34),w(-.14,.025,.34)]),as(p,[w(-.12,.025,-.31),w(.12,.025,-.31),w(.12,.025,.31),w(-.12,.025,.31)],[w(-.12,.034,-.31),w(.12,.034,-.31),w(.12,.034,.31),w(-.12,.034,.31)]),as(h,[w(-.1,-.034,.02),w(.1,-.034,.02),w(.1,-.034,.3),w(-.1,-.034,.3)],[w(-.1,-.024,.02),w(.1,-.024,.02),w(.1,-.024,.3),w(-.1,-.024,.3)])}function Lp(t,o,e,n,r,s){const a=o(t.base.steel),h=o(t.disabledBlue),i=o(t.sign("wheelchair")),p=At(e,n),u=Math.hypot(r,s)||1,m=r/u,l=s/u,c=l,f=-m,g=2.15;Zt(a,_t(e,p-.14,n),_t(e,p+g,n),.032,.03,12);const d=.25,v=p+g-.5,b=p+g;Y0(a,e,n,c,f,-d,d,.024,.042,v,b),Y0(h,e,n,c,f,-.242,d-.008,.042,.05,v+.008,b-.008);const M=(k,z,w)=>[e+c*k+m*w,z,n+f*k+l*w],S=d-.008;i.quadUV(M(-S,v+.008,.052),M(S,v+.008,.052),M(S,b-.008,.052),M(-S,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Rp(t,o){var p;const e=Yt(39601),n=o(t.base.bark),r=o(t.base.palmBark),s=o(t.base.timberGreen),a=o(t.base.foliageCore),h=o(t.leaf),i=zc(e,.55,(u,m,l,c,f)=>Zt(n,u,m,l,c,f),(u,m,l,c,f,g,d)=>Ic(h,u,m,l,c,f,g,d));{const[u,m]=Qr,l=.16;m2(a,h,e,u,m,4.45,.85,.78,36,l,.14,.4);const c=ln.island.tallPalm;an(r,s,h,e,c.x,c.z,c.height,18);const f=ln.island.euphorbia;Pp(n,s,e,f.x,f.z,f.height,l);for(const g of ln.island.plants){const[d,v]=g.at;Ta(r,s,h,e,d,v,g.scale,l)}for(const[g,d,v]of[[u+1.55,m-1.25,.95],[u-1.35,m+1.85,.85],[u+2,m+.15,.8]])li(n,h,e,g,d,v,l)}{const u=ln.centreRowPalms.items,m=[9.6,10.6,9.1,11,8.6,10.1];for(let z=0;z<U1.length;z++){const[w,x]=U1[z],P=(p=u[z])==null?void 0:p.at,A=Number.isFinite(w)?w:P?P[0]:-80,G=Number.isFinite(x)?x:P?P[1]:-30;an(r,s,h,e,A,G,m[z%m.length],16)}Ip(a,h,e);const l=va.junctionLawn,[c,f]=k0(l.pollardedTree.s,l.pollardedTree.o);Ep(n,e,c,f);{const[z,w]=k0(129.6,-6.4),x=At(z,w),P=(_,E,T)=>_t(z+_,x+E,w+T);Co(n,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=P(.02,1.85,-.06),G=[.2,1.85,3.45,5.05];for(const _ of G){const E=y(e,.95,1.35),T=A.clone().add(_t(Math.cos(_)*E*.55,y(e,.45,.72),Math.sin(_)*E*.55)),R=A.clone().add(_t(Math.cos(_)*E,y(e,.95,1.32),Math.sin(_)*E));Co(n,[A,T,R],[.095,.062,.028],8,2),ja(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const W=q*2.39996+e()*.4,C=y(e,-.25,.85),N=Math.cos(C),V=_t(Math.cos(W)*N,Math.sin(C),Math.sin(W)*N),B=R.clone().addScaledVector(V,y(e,.12,.58)),F=y(e,.24,.36);no(h,B,V,F,F*.58,y(e,-1,1),.03,y(e,.38,.78))}}ja(a,z,x+3.2,w,.92,.42,.92,10,6);for(let _=0;_<26;_++){const E=_*2.39996+e()*.35,T=y(e,.15,1.45),R=_t(z+Math.cos(E)*T,x+y(e,2.85,3.68),w+Math.sin(E)*T),q=_t(Math.cos(E)*.75,y(e,.1,.85),Math.sin(E)*.75),W=y(e,.24,.38);no(h,R,q,W,W*.56,y(e,-1.1,1.1),.03,y(e,.4,.8))}const[j,I]=k0(129.1,-7.2);qa(s,h,e,j,I,.52)}const[g,d]=k0(l.featheryTree.s,l.featheryTree.o);rn(n,h,e,g,d,4.6,2.1,.34,.74,.18,5);const[v,b]=k0(l.birdOfParadise.s,l.birdOfParadise.o);qa(s,h,e,v,b,.8);const[M,S]=va.junctionLantern.at,k=Math.max(.14,ii(M,S)+.055-At(M,S));g2(t,o,M,S,va.junctionLantern.height,k);for(const z of ln.westStripTrees.items){const[w,x]=z.at,P=ii(w,x);z.kind==="palm"?an(r,s,h,e,w,x,9.4*z.scale,16,P):rn(n,h,e,w,x,5.8*z.scale,2.5*z.scale,.26,.64,.19,4,P)}for(const[z,w]of[[10,24],[32,46],[54,68],[82,95]])zr(a,n,h,e,[gn(z,3.65),gn(w,3.65)],.55,.65,!1,0,.16,.38,ii)}{const u=o(t.plaster),m=o(t.base.timberDark),l=o(t.base.ironBlack),c=-42.75,f=-41.25,g=7.75,[d,v]=io(0,0),[b,M]=io(0,-1),S=Math.hypot(b-d,M-v)||1,k=(b-d)/S,z=(M-v)/S,w=(E,T)=>{const R=Math.abs(T-E),q=[],W=Math.max(2,Math.round(R/4));for(let F=0;F<=W;F++)q.push(io(Mt(E,T,F/W),g));Za(a,h,e,q,1.04,3.65,!1,0,.1,.42,0);const C=E+.4,N=T-.4;if(N<=C)return;const B=Math.max(2,Math.round((N-C)/1.18)+1);for(let F=0;F<B;F++){const H=B>1?F/(B-1):.5,K=Mt(C,N,H),dt=F===0||F===B-1,mt=dt?.04:y(e,0,.16),[Dt,Tt]=io(K,g+mt),Ct=5.1+.55*Math.sin(K*.14+.5)+.32*Math.cos(K*.33)+y(e,-.28,.34),jt=Math.max(4.35,Math.min(6.1,Ct)),Ot=dt?.6:y(e,.6,.7);Tp(a,h,e,Dt,Tt,jt,Ot,k,z)}};w(-98,c-.38),w(f+.38,-11.2);{const E=io(c,g),T=io(f,g),R=T[0]-E[0],q=T[1]-E[1],W=Math.hypot(R,q)||1,C=R/W,N=q/W,V=io((c+f)*.5,g),B=At(V[0],V[1]);for(const H of[c-.18,f+.18]){const[K,dt]=io(H,g-.1),mt=At(K,dt);Y0(u,K,dt,C,N,-.18,.18,-.2,.2,mt-.16,mt+2.28),Y0(u,K,dt,C,N,-.22,.22,-.24,.24,mt+2.28,mt+2.36)}const F=9;for(let H=0;H<F;H++){const K=Mt(-W*.48,W*.48,H/F),dt=Mt(-W*.48,W*.48,(H+.86)/F);Y0(m,V[0],V[1],C,N,K,dt,-.028,.028,B+.05,B+2.02)}Y0(m,V[0],V[1],C,N,-W*.49,W*.49,-.045,.045,B+.35,B+.47),Y0(m,V[0],V[1],C,N,-W*.49,W*.49,-.045,.045,B+1.56,B+1.68),Y0(l,V[0],V[1],C,N,W*.34,W*.46,-.06,.06,B+1.02,B+1.12)}const x=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,T,R,q]of x)_p(n,h,e,E,T,R,q,.34);for(const E of ln.eastRoadTrees.items.slice(0,4)){const[T,R]=E.at;rn(n,h,e,T,R,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[P,A]=[-100.4,-70.6];an(r,s,h,e,P,A,11.2,18,At(P,A)+.195);const[G,j]=io(3.45,-5.6),[I,_]=io(8.2,-4.4);an(r,s,h,e,G,j,11.8,18),an(r,s,h,e,I,_,10.6,16)}{const u=ss.parterre.corners,[m,l,c,f]=u,g=(m[0]+l[0]+c[0]+f[0])/4,d=(m[1]+l[1]+c[1]+f[1])/4,v=l[0]-m[0],b=l[1]-m[1],M=Math.hypot(v,b)||1,S=v/M,k=b/M,z=f[0]-m[0],w=f[1]-m[1],x=Math.hypot(z,w)||1,P=z/x,A=w/x,G=M*.5,j=x*.5,I=(Jt,$t)=>[g+S*Jt+P*$t,d+k*Jt+A*$t],_=ss.parterre.hedge.inset,E=G-_,T=j-_,R=-j+1.2;zr(a,n,h,e,[I(-E,R),I(E,R),I(E,T),I(-E,T)],.55,.65,!0,.04,.14,.36,At,[2*E,2*T,2*E,2*T]);const[q,W]=ss.parterre.fountain.centre;m2(a,h,e,q,W,ss.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const Jt of[-1,1])for(const $t of[-1,1]){const et=[I(Jt*(E-1.15),$t*(T-1.25)),I(Jt*.9,$t*(T-1.25)),I(Jt*.9,$t*3.8),I(Jt*(E-1.15),$t*1.6)];zr(a,n,h,e,et,.32,.44,!0,.04,.14,.38);const[kt,ut]=I(Jt*(E-2),$t*(T-2.3));i.shrub(_t(kt,At(kt,ut)-.1,ut),Jt*2+$t,.52,.55,1.68)}const[C,N]=ss.parterre.nwCorner.topiaryAt,V=At(C,N);Zt(n,_t(C,V-.14,N),_t(C,V+.55,N),.13,.1,8),Zt(a,_t(C,V+.42,N),_t(C,V+1.38,N),.56,.54,12);for(let Jt=0;Jt<18;Jt++){const $t=Jt/18*Math.PI*2,et=V+.48+Jt%3*.32;lc(n,h,e,_t(C,et,N),_t(Math.cos($t),.25,Math.sin($t)).normalize(),.52,.22,.12,4,.12,.34)}const[B,F]=ss.parterre.nwCorner.yuccaAt;li(n,h,e,B,F,.72);const H=.18;Za(a,h,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,H,.12,.38,2),Za(a,h,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,H,.12,.38,2);for(const Jt of ln.southEnd.plants){const[$t,et]=Jt.at;Jt.kind==="norfolk_pine"?Gp(n,a,h,e,$t,et,13.5):Jt.kind==="fan_palm"?Ta(r,s,h,e,$t,et,Jt.scale,H):Jt.kind==="bird_of_paradise"?qa(s,h,e,$t,et,Jt.scale*1.12,H):an(r,s,h,e,$t,et,9.2*Jt.scale,16,At($t,et)+H)}qa(s,h,e,-47.4,32.2,1.18,H),qa(s,h,e,-48.6,33.3,1.05,H),Ta(r,s,h,e,-49.7,33.6,.88,H),Ta(r,s,h,e,-55.4,34.6,.86,H),li(n,h,e,-47,32.5,.78,H);const mt=ss.courtyard;rn(n,h,e,mt.shadeTree.at[0],mt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),an(r,s,h,e,mt.officePalm.at[0],mt.officePalm.at[1],10.6,16);for(const Jt of mt.southPalms)Ta(r,s,h,e,Jt.at[0],Jt.at[1],Jt.scale);const[Dt,Tt]=wo.binYard.front,Ct=Tt[0]-Dt[0],jt=Tt[1]-Dt[1],Ot=Math.hypot(Ct,jt)||1,de=Ct/Ot,Gt=jt/Ot,ae=-.8547,be=.5191,te=(Jt,$t)=>[Dt[0]+de*Jt+ae*$t,Dt[1]+Gt*Jt+be*$t],Ut=At((Dt[0]+Tt[0])*.5,(Dt[1]+Tt[1])*.5),Ie=Ut+2.72;for(const[Jt,$t]of[[3.75,.34],[10.4,-.32]]){const[et,kt]=te(Jt,$t),[ut,It]=te(Jt+.15,$t*.6),[Ft,Lt]=te(Jt+.3,.02),Nt=_t(et,At(et,kt)-.16,kt),ne=_t(ut,Ut+1.35,It),Kt=_t(Ft,Ie+.12,Lt);Co(n,[Nt,ne,Kt],[.09,.068,.05],10,2)}{const[$t,et]=te(.25,.04);let kt=_t($t,Ie+.12,et);for(let ut=1;ut<=12;ut++){const It=Mt(.25,13.85,ut/12),[Ft,Lt]=te(It,.05+.08*Math.sin(It*1.1)),Nt=_t(Ft,Ie+.12+.07*Math.cos(It*1.4),Lt);Zt(n,kt,Nt,.042,.034,6),kt=Nt}}const ce=36;for(let Jt=0;Jt<ce;Jt++){const $t=Jt/(ce-1),et=Mt(.28,13.82,$t),[kt,ut]=te(et,.1+.07*Math.sin(et*1.35)),It=Math.exp(-Math.pow((et-4.8)/2.6,2))*.14,Ft=.8+.15*Math.sin(et*.85+.3)+.1*Math.cos(et*1.95-.6)+It+y(e,-.05,.05),Lt=Math.max(.62,Math.min(1.12,Ft)),Nt=y(e,.44,.62);ja(a,kt+ae*.06,Ie+Lt*.36,ut+be*.06,.34,Lt*.42,.34,8,5);for(let Kt=0;Kt<32;Kt++){const re=Kt*2.39996+e()*.45,oe=y(e,-.12,.96),pe=Math.cos(oe),ue=_t(Math.cos(re)*pe,Math.sin(oe),Math.sin(re)*pe),Be=y(e,-.34,.34),xe=y(e,-.32,Nt*.82),Qt=y(e,.02,Lt*.92),We=_t(kt+de*Be+ae*xe,Ie+Qt,ut+Gt*Be+be*xe),e0=Kt%6===0,Je=e0?y(e,.12,.17):y(e,.14,.2);no(h,We,ue,Je,Je*y(e,.62,.78),y(e,-1.3,1.3),Je*.13,e0?y(e,1.06,1.44):y(e,.22,.62))}const ne=.44+.08*Math.sin(et*1.4+.9)+y(e,-.05,.06);for(let Kt=0;Kt<16;Kt++){const re=(Kt+y(e,.05,.95))/16,oe=-re*ne,pe=Mt(.4,.16,re)+y(e,-.05,.07),ue=y(e,-.26,.26),Be=_t(kt+de*ue+ae*pe,Ie+.14+oe,ut+Gt*ue+be*pe),xe=_t(ae*y(e,.32,.78)+de*y(e,-.45,.45),y(e,-.96,-.22),be*y(e,.32,.78)+Gt*y(e,-.45,.45)),Qt=Kt%6===1,We=Qt?y(e,.11,.16):y(e,.13,.19);no(h,Be,xe,We,We*y(e,.6,.76),y(e,-1.1,1.1),We*.13,Qt?y(e,1.06,1.44):y(e,.22,.6))}for(let Kt=0;Kt<7;Kt++){const re=(Kt+.5)/7,oe=_t(kt-ae*y(e,.18,.36)+de*y(e,-.22,.22),Ie+.14-re*.36,ut-be*y(e,.18,.36)+Gt*y(e,-.22,.22)),pe=_t(-ae*.55+de*y(e,-.35,.35),y(e,-.75,.15),-be*.55+Gt*y(e,-.35,.35)),ue=Kt===0,Be=y(e,.13,.19);no(h,oe,pe,Be,Be*.68,y(e,-1,1),Be*.12,ue?y(e,1.08,1.42):y(e,.24,.56))}}const Xt=wo.binStoreDetails.front.shrub;zr(a,n,h,e,[te(Xt.from,.48),te(Xt.to,.48)],Xt.depth,Xt.height,!1,0,.12,.34);const Ee=wo.binStoreDetails.front.planter,[De,Xe]=te(Ee.t,.375);i.shrub(_t(De,Ut+.42,Xe),9.1,Ee.plantHeight,.42,1.24)}{const[u,m]=Zo.barriers;w2(t,o,u.pivot,u.restPost,0),u.bollard&&v2(t,o,u.bollard[0],u.bollard[1],.87),w2(t,o,m.pivot,m.restPost,68);const[l,c]=us.lantern.at;g2(t,o,l,c,3.55,.05);{const Xt=cn.frame.origin,Ee=cn.frame.toward,De=r0(Xt,[Ee[0]-Xt[0],Ee[1]-Xt[1]]),Xe=(Jt,$t)=>pt(De,Jt,1.25);Za(a,h,e,[Xe(.85),Xe(3.55),Xe(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Xt=us.juanGrisMouth.planter,[Ee,De]=Xt.at,Xe=At(Ee,De);i.climber(_t(Ee,Xe+Xt.height-.12,De),_t(Ee-.15,Xe+1.05,De-.1),_t(Ee-.42,Xe+1.78,De-.2),1.26);for(let Jt=0;Jt<26;Jt++){const $t=Jt/26,et=_t(Ee-$t*.48+y(e,-.18,.18),Xe+Xt.height+.16+$t*1.18,De-$t*.22+y(e,-.12,.18)),kt=_t(y(e,-.6,.6),y(e,-.35,.75),y(e,.2,.9)),ut=Jt%4===0,It=ut?y(e,.11,.16):y(e,.12,.18);no(h,et,kt,It,It*.68,y(e,-1.1,1.1),.02,ut?y(e,1.06,1.44):y(e,.24,.58))}}{rn(n,h,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Xt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[Ee,De]=us.juanGrisMouth.plaque.face;for(let Jt=0;Jt+1<Xt.length;Jt++){const $t=Xt[Jt],et=Xt[Jt+1],kt=4;for(let ut=0;ut<kt;ut++){const It=(ut+.5)/kt,Ft=Mt($t[0],et[0],It)-Ee*.14,Lt=Mt($t[1],et[1],It)-De*.14,Nt=At(Ft,Lt)+1.96;ja(a,Ft,Nt+.18,Lt,.28,.22,.28,7,4);for(let ne=0;ne<19;ne++){const Kt=ne%4===0,re=_t(Ft+y(e,-.35,.35)+Ee*y(e,-.22,.28),Nt+y(e,-.22,.52),Lt+y(e,-.35,.35)+De*y(e,-.22,.28)),oe=_t(Ee*y(e,-.2,.85)+y(e,-.4,.4),y(e,-.45,.85),De*y(e,-.2,.85)+y(e,-.4,.4)),pe=Kt?y(e,.12,.17):y(e,.13,.2);no(h,re,oe,pe,pe*.7,y(e,-1.2,1.2),pe*.12,Kt?y(e,1.06,1.44):y(e,.22,.6))}}}const Xe=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[Jt,$t,et]of Xe)an(r,s,h,e,Jt,$t,et,16);rn(n,h,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),rn(n,h,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,g=.22;for(const Xt of us.planting){const[Ee,De]=Xt.at;Xt.kind==="bird_of_paradise"?qa(s,h,e,Ee,De,Xt.scale,f):Xt.kind==="cycad"?Ta(r,s,h,e,Ee,De,Xt.scale*.65,f):Xt.kind==="feathery_tree"?rn(n,h,e,Ee,De,5.4*Xt.scale,2.3*Xt.scale,.32,.68,.17,4,At(Ee,De)+f):Xt.kind==="bougainvillea"&&i.shrub(_t(Ee,At(Ee,De)+g-.04,De),Ee,1.2*Xt.scale,.85*Xt.scale,1.28)}{const Xt=C2.surfaces.find(Jt=>Jt.id==="picasso-entry-planter"),Ee=(Xt==null?void 0:Xt.outline)??[],De=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],Xe=o(t.base.bark);for(const[Jt,$t,et]of De){const kt=At(Jt,$t)+g;ja(Xe,Jt,kt+.02,$t,et*.92,.075,et*.92,8,4),ja(a,Jt,kt+et*.32,$t,et*.72,et*.42,et*.72,8,5);for(let ut=0;ut<22;ut++){const It=ut*2.39996+e()*.5,Ft=et*y(e,.1,.95),Lt=kt+y(e,.05,et*.88),Nt=_t(Jt+Math.cos(It)*Ft,Lt,$t+Math.sin(It)*Ft),ne=_t(Math.cos(It)*y(e,.35,.95),y(e,.25,.95),Math.sin(It)*y(e,.35,.95)),Kt=ut%5===0,re=Kt?y(e,.09,.14):y(e,.11,.18);no(h,Nt,ne,re,re*.72,y(e,-1.1,1.1),.02,Kt?y(e,1.08,1.44):y(e,.16,.56))}}for(const[Jt,$t]of Ee){const et=Mt(Jt,-112,.28),kt=Mt($t,-64.3,.28);if(Math.hypot(et- -111.8,kt- -64.1)<.42)continue;const ut=At(et,kt)+g;for(let It=0;It<8;It++){const Ft=It*2.39996+e()*.4,Lt=_t(et+Math.cos(Ft)*.14,ut+y(e,.04,.18),kt+Math.sin(Ft)*.14),Nt=_t(Math.cos(Ft)*.7,y(e,.3,.9),Math.sin(Ft)*.7),ne=y(e,.1,.16);no(h,Lt,Nt,ne,ne*.7,y(e,-1,1),.018,It===0?y(e,1.1,1.42):y(e,.18,.54))}}}for(const Xt of J2)jp(t,o,Xt);const[d,v]=Zo.southRow.points,b=r0(d,[v[0]-d[0],v[1]-d[1]]),[M,S]=pt(b,6.35,2.05);Lp(t,o,M,S,-b.cx,-b.cz);const[k,z]=pt(b,-1.55,1.85);v2(t,o,k,z,.87);const[w,x]=ss.parterre.nwCorner.benchAt;Dp(t,o,w,x,-.85,.52);const[P,A]=ss.parterre.nwCorner.signAt;Wp(t,o,P,A,-.52,-.85);const[G,j]=wo.binYard.front,I=j[0]-G[0],_=j[1]-G[1],E=Math.hypot(I,_)||1,T=I/E,R=_/E,q=wo.frame.east,W=At((G[0]+j[0])*.5,(G[1]+j[1])*.5)+.02,C=wo.binStoreDetails.containers,[N,V,B]=C.size;for(let Xt=0;Xt<C.count;Xt++){const Ee=Mt(C.from,C.to,Xt/Math.max(1,C.count-1)),De=G[0]+T*Ee+q[0]*C.inward,Xe=G[1]+R*Ee+q[1]*C.inward;Sr(t.yellowBin,t,o,De,Xe,T,R,N,V,B,W)}{const Xt=o(t.base.ironBlack),Ee=o(t.base.ceramicWhite),De=wo.binStoreDetails.inside.lantern,Xe=-11.5+De.fromNorthWall,[Jt,$t]=io(Xe,-.14),[et,kt]=io(Xe,-.14-De.out),ut=Math.min(W+De.y,W+2.35);Y0(Xt,Jt,$t,T,R,-.05,.05,-.02,.02,ut-.34,ut+.08),Zt(Xt,_t(Jt,ut,$t),_t(et,ut,kt),.018,.016,6),Zt(Xt,_t(Jt,ut-.3,$t),_t(Mt(Jt,et,.72),ut,Mt($t,kt,.72)),.013,.012,5),Zt(Xt,_t(et,ut,kt),_t(et,ut+.08,kt),.04,.1,6),Zt(Ee,_t(et,ut+.08,kt),_t(et,ut+.32,kt),.1,.15,6),Zt(Xt,_t(et,ut+.32,kt),_t(et,ut+.48,kt),.19,.02,6)}const F=[-34.24,9.81],H=[-5.33,43.75],K=Math.hypot(H[0]-F[0],H[1]-F[1])||1,dt=(H[0]-F[0])/K,mt=(H[1]-F[1])/K,Dt=-mt,Tt=dt,Ct=(Xt,Ee)=>[F[0]+dt*Xt+Dt*Ee,F[1]+mt*Xt+Tt*Ee];for(const Xt of[17.4,19.3]){const[Ee,De]=Ct(Xt,1.05);qp(t,o,Ee,De,Dt,Tt)}const[jt,Ot]=Ct(21.4,1);Sr(t.disabledBlue,t,o,jt,Ot,dt,mt,1.32,1.04,1.44);const[de,Gt]=Ct(23.1,1);Sr(t.yellowBin,t,o,de,Gt,dt,mt,1.32,1.04,1.44);const[ae,be,te]=T1.containers.size,Ut=Math.atan2(49.6-48.9,-6.6- -8),Ie=Math.cos(Ut),ce=Math.sin(Ut);for(const[Xt,Ee]of T1.containers.centres)Sr(t.greyBin,t,o,Xt,Ee,Ie,ce,ae,be,te);{const[Xt,Ee]=_i,De=At(Xt,Ee),Xe=o(t.blueBollard),Jt=o(t.base.ironBlack);hc(Jt,Xt,De,Ee,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const $t=.78,et=.136;hc(Xe,Xt,De,Ee,[[et,.015],[et,$t*.36],[et,$t*.52],[et,$t*.64],[et,$t*.8],[et,$t-.048],[et*.94,$t-.024],[et*.72,$t-.008],[et*.36,$t],[0,$t+.004]],20,1,$t);const kt=xn.eastTerrace.ring,ut=kt[3],It=kt[4],Ft=It[0]-ut[0],Lt=It[1]-ut[1],Nt=Math.hypot(Ft,Lt)||1,ne=Ft/Nt,Kt=Lt/Nt,re=-Kt,oe=ne,pe=(At(ut[0],ut[1])+At(It[0],It[1]))*.5,ue=pe+3.6,Be=[.81,.84,.87,.9,.93,.955,.98];for(let _e=0;_e<Be.length;_e++){const Te=Be[_e],Ce=ut[0]+Ft*Te+re*1.45,Oe=ut[1]+Lt*Te+oe*1.45,Re=_t(Ce,ue+y(e,.05,.28),Oe),Ne=y(e,.85,1.55),Pt=y(e,.25,.82),ee=y(e,-.4,.4),ze=_t(Ce+re*Ne*.52+ne*ee*.5,Re.y-Pt*.32,Oe+oe*Ne*.52+Kt*ee*.5),ve=_t(Ce+re*Ne+ne*ee,Math.max(pe+2.65,Re.y-Pt),Oe+oe*Ne+Kt*ee);Co(n,[Re,ze,ve],[.016,.01,.005],6,2);for(let he=0;he<18;he++){const me=.16+.84*(he/17),Qe=me<.5?Re.clone().lerp(ze,me*2):ze.clone().lerp(ve,(me-.5)*2),u0=he%2===0?1:-1,m0=_t(re*y(e,.45,.9)+ne*u0*y(e,.25,.72),y(e,-.75,.15),oe*y(e,.45,.9)+Kt*u0*y(e,.25,.72)),T0=y(e,.12,.19);no(h,Qe,m0,T0,T0*y(e,.24,.34),y(e,-.9,.9),.014,y(e,.34,.68))}}{const _e=ut[0]+Ft*.68-re*2.8,Te=ut[1]+Lt*.68-oe*2.8;rn(n,h,e,_e,Te,7.6,2.5,.1,.34,.24,5)}const xe=Mi.points,Qt=xe[1],We=xe[2],e0=We[0]-Qt[0],Je=We[1]-Qt[1],v0=Math.hypot(e0,Je)||1,se=e0/v0,ye=Je/v0,Ge=ye,Se=-se,Le=1.95;for(let _e=0;_e<12;_e++){const Te=Mt(.42,.94,_e/11),Ce=Qt[0]+e0*Te-Ge*.48,Oe=Qt[1]+Je*Te-Se*.48,Ne=At(Ce,Oe)+Le,Pt=y(e,.32,.86),ee=_t(Ce+Ge*.26,Ne+Pt*.55,Oe+Se*.26);Zt(n,_t(Ce,Ne-.5,Oe),ee,.022,.01,5);for(let ze=0;ze<14;ze++){const ve=ze*2.39996+e()*.5,he=_t(Ce+se*y(e,-.35,.35)+Ge*y(e,-.05,.42),Ne+y(e,-.04,Pt),Oe+ye*y(e,-.35,.35)+Se*y(e,-.05,.42)),me=_t(Ge*y(e,.2,.85)+se*Math.cos(ve)*.55,y(e,.15,.95),Se*y(e,.2,.85)+ye*Math.cos(ve)*.55),Qe=ze===0&&_e%2===0,u0=y(e,.11,.18);no(h,he,me,u0,u0*y(e,.42,.64),y(e,-1,1),.018,Qe?y(e,1.08,1.42):y(e,.18,.58))}}}}}function Cp(t,o){const e=new Ao;e.name="X3";const n=zp(t),r=new Map;function s(a){let h=r.get(a);return h||(h=new Ke,r.set(a,h)),h}Mp(n,s,o),xp(n,s),Rp(n,s);for(const[a,h]of r){if(h.vertexCount===0)continue;const i=new l0(h.build(),a);i.receiveShadow=!0,i.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",i.name="X3-"+(a.name||"mesh"),e.add(i)}return e}function Fp(t,o){const e=Yt(2446),n=o(t.bark),r=o(Ue({key:"e1-garden",params:{side:jo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),s=zc(e,.65,(l,c,f,g,d)=>Zt(n,l,c,f,g,d),(l,c,f,g,d,v,b)=>{const M=new at(-Math.sin(c),0,Math.cos(c)).multiplyScalar(g*.5),S=l.clone().add(new at(Math.cos(c)*f,d-v,Math.sin(c)*f)),k=l.clone().lerp(S,.48);k.y+=v*.26,r.seed=b,r.quad(F0(l),F0(k.clone().add(M)),F0(S),F0(k.sub(M)))}),{pollardedTree:a,floweringShrub:h,lantern:i}=va.furtherNorthLawn,p=h0(a.s,a.o,M0+1.78);Zt(n,h0(a.s,a.o,M0),p,.21,.16,9);for(let l=0;l<7;l++){const c=h0(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),M0+2.25+e()*.44);Zt(n,p,c,.11,.064,8),s.shrub(c,l,.42,.21)}s.shrub(h0(h.s,h.o,M0),h.s,h.height,h.radius,1.2);for(const l of[-1,1])s.climber(h0(104.2+l*.83,-4.35,M0),h0(104.2+l*.76,-4.38,1.43),h0(104.2+l*1.63,-4.39,1.83),1.25);const u=o(t.ironGreen);Zt(u,h0(i.s,i.o,M0),h0(i.s,i.o,i.height+M0),.048,.033,10),Zt(u,h0(i.s,i.o,i.height+M0),h0(i.s,i.o,i.height+M0+.08),.09,.2,8),Zt(o(t.ceramicWhite),h0(i.s,i.o,i.height+M0+.08),h0(i.s,i.o,i.height+M0+.35),.15,.21,8),Zt(u,h0(i.s,i.o,i.height+M0+.35),h0(i.s,i.o,i.height+M0+.55),.26,.017,8);const m=o(t.timberGreen);for(const l of va.candelabraCacti.items){const c=h0(l.s,l.o,.88);Zt(n,h0(l.s,l.o,-.36),c,l.trunkRadius,l.trunkRadius*.68,9);for(let f=0;f<22;f++){const g=f*2.4,d=(.12+.32*e())*l.spread,v=l.s+Math.cos(g)*d,b=l.o+Math.sin(g)*d*.68,M=h0(v,b,1.5+e()*.61),S=h0(v,b,l.height-.9*e());Zt(m,c,M,.105,.086,6),Zt(m,M,S,.091,.045,6);const k=h0(v+.19*Math.cos(g),b+.19*Math.sin(g),M.y+.35);Zt(m,M,k,.071,.056,6),Zt(m,k,h0(v+.19*Math.cos(g),b+.19*Math.sin(g),S.y-.26),.055,.027,6)}}return s}function Np(t,o){const e=new Ao;e.name="E1";const n=new Map;function r(f){return n.has(f)||n.set(f,new Ke),n.get(f)}function s(f,g,d){const[v,b]=k0(f,g);return[v,d,b]}function a(f,g,d,v,b,M,S,k=S){No(r(f),[s(g,v,S),s(g,b,S),s(d,b,k),s(d,v,k)],0,M)}const h=r(o),i=[[Oa,0],[Oa+.5,-.012],[90.8,-.012],[93.1,M0-.014],[e1,M0-.014]];for(let f=1;f<i.length;f++){const[g,d]=i[f-1],[v,b]=i[f];h.quad(s(g,-6,0),s(g,-5,d),s(v,-5,b),s(v,-6,0)),h.quad(s(g,-5,d),s(g,2,d),s(v,2,b),s(v,-5,b)),h.quad(s(g,2,d),s(g,3,0),s(v,3,0),s(v,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const p=Lh();a(p,Oa,y1,-.95,.95,-.4,0),a(p,y1,D1,M1,.95,-.4,0,M0);for(const[f,g]of[y1,ha[1],ha[0]].entries()){const d=[ha[1],ha[0],D1][f],v=Ca((g+d)/2,-.4);a(t.stucco,g,d,-.95,M1,-.4,v-.032);const b=f===2?d:d-.085;a(p,g,b,-.95,M1,v-.032,v),b<d&&a(t.junctionStone,b,d,-.95,M1,v-.032,v)}a(p,D1,96.6,-.95,.95,-.4,M0),a(p,94.6,96.6,-2,-.95,-.4,M0),a(p,96.6,e1,-.95,.95,-.4,M0),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,M0);const u=Fc.gardenWall;a(t.stucco,...Da(u.s),-4.76,-4.54,-.4,M0+u.heightStart,M0+u.heightEnd),a(t.stucco,...Da(u.s),-4.23,-4.07,-.4,M0+.15,M0+.38),a(t.stucco,Oa,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Ca(93,.6));for(const f of[83.5,90]){a(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let g=0;g<8;g++)a(t.timber,f-.45+g*.114,f-.344+g*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const g=u.door.s-.575+f*.048,d=v=>Math.sqrt(Math.max(0,v*v-(g+.024-u.door.s)**2));a(t.painted,g,g+.048,-4.55,-4.46,M0,M0+1.58+d(.58)),Math.abs(g+.024-u.door.s)<.46&&a(t.timberDark,g,g+.047,-4.47,-4.44,M0,M0+1.49+d(.46))}const m=Fp(t,r);for(const f of Zi.planters){const[g,d]=f.s;if(g<71||d>e1)continue;const[v,b]=[...f.o].sort((k,z)=>k-z),M=k=>Math.max(Ca(k,v),Ca(k,b),Ca(k,.5))+f.height,S=[g,y1,...ha.slice().reverse(),d].filter(k=>k>=g&&k<=d);for(let k=1;k<S.length;k++){const z=S[k-1],w=S[k];a(t.painted,z,w,v,b,-.4,M(z),M(w));const x=Math.min(.055,(b-v)*.2);a(t.soil,z+.025,w-.025,v+x,b-x,-.38,M(z)+.006,M(w)+.006);const P=f.height>.3||f.id==="cervantes-alberto-corner-bed";P&&f.coping!=="brick"&&a(t.foliageCore,z+.008,w-.008,v+.074,b-.074,Math.min(M(z),M(w)),M(z)+.89,M(w)+.89);const A=Math.ceil((w-z)/.5);for(let G=0;G<A;G++){const j=(G+.5)/A,I=z+(w-z)*j,_=h0(I,(v+b)/2,M(z)*(1-j)+M(w)*j);m.shrub(_,I,f.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(b-v)*.4),P?0:1.25)}}f.coping==="brick"&&a(t.terracotta,g,d,v-.015,v+.135,M(g),M(g)+.038)}const l=Fc.seatPillar;a(t.stucco,...Da(l.s),-1.8,-.95,-.4,M0+l.seatHeight),a(t.stucco,...Da(l.s),-1.8,-1.37,M0+l.seatHeight,M0+l.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,M0+l.pillarHeight,M0+l.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,M0+.54,M0+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,M0+.57,M0+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,M0+1.15,M0+1.36);const c=Fc.brickSteps;for(let f=0;f<c.risers;f++){const g=-.95-f*.28,d=M0+c.totalRise*(f+1)/c.risers;a(t.painted,...Da(c.s),g-.28,g,-.4,d-.036);for(let v=0;v<6;v++){const b=c.s[0]+v*.126;a(t.terracotta,b,b+.124,g-.28,g+.015,d-.036,d)}}a(t.terracotta,...Da(c.s),-2.18,-1.79,-.4,M0+c.totalRise);for(const[f,g]of n){const d=new l0(g.build(),f);d.receiveShadow=!0,d.castShadow=f!==o,d.name="E1-"+f.name,e.add(d)}return e.add(Cp(t,o)),e}function Da(t){return[t[0],t[1]]}function Vp({x0:t,x1:o,z0:e,z1:n}){const[r,s]=k0(71.7,-6),[a,h]=k0(123,-6),[i,p]=k0(123,3),[u,m]=k0(71.7,3),l=Math.min(n,Ro.z1),c=new dn([[t,-n],[t,-e],[-118,-e],[a,-h],[r,-s],[u,-m],[i,-p],[-84,-34],[-84,-l],[o,-l],[o,-n]].map(([f,g])=>new L0(f,g)));return new Yd(c).rotateX(-Math.PI/2)}function Bp(t){const o=new Ao;o.name="D2";const e=Ue({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function r(b){return n.has(b)||n.set(b,new Ke),n.get(b)}function s(b,M,S=Wn(b)){const[k,z]=pa(b,M);return[k,S,z]}const a=[[-70,2],[-2,2],[...Dn(...k0(2,-1.03))],[...Dn(...k0(2,1.03))],[2,6.49],[44,6.49],[...Dn(...tn(0,-1))],[...Dn(...tn(0,1))],[...Dn(...tn(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[M,S]=a[b-1],[k,z]=a[b];r(e).quadUV(s(M,-2.4),s(k,-2.4),s(k,z),s(M,S),[M,-2.4],[k,-2.4],[k,z],[M,S]),r(t.stucco).quad(s(M,S),s(k,z),s(k,z,0),s(M,S,0))}function h(b,M,S,k,z,w,x){const[P,A]=pa((M+S)/2,(k+z)/2);r(b).obox(P,A,tc.ax,tc.az,S-M,z-k,w,x)}for(let b=-70;b<105;b++){const M=Wn(b);h(t.painted,b,b+1,-2.46,-2.19,0,M+.12),h(t.stucco,b,b+1,-2.65,-2.4,M+.1,M+.42),h(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),M+.4,M+1.96+.05*Math.sin(b))}const i=Yt(2269),p=new sl(new zs(1,1),t.foliageCore,352),u=new Xd;for(let b=0;b<16;b++){const M=-64+b*11+i()*3,S=6+i()*5;h(t.bark,M-.17,M+.17,-5.78,-5.44,0,S);for(let k=0;k<22;k++){const z=k*2.4,[w,x]=pa(M+Math.min(2.4,k*.23)*Math.sin(z),-5.6+Math.min(2.4,k*.23)*Math.cos(z));u.position.set(w,S-1.6+i()*3.6,x),u.scale.set(1.1+i(),1.35+i()*1.7,1.1+i()),u.rotation.set(.22*i(),z,.33*i()),u.updateMatrix(),p.setMatrixAt(b*22+k,u.matrix)}}p.name="D2-west-screen",p.castShadow=p.receiveShadow=!0,o.add(p);for(const[b,M]of[[-160,-24],[50,180]])r(t.lawn).quad(s(b,-35,-.12),s(M,-35,-.12),s(M,48,-.12),s(b,48,-.12));for(const[b,M]of[[-70,-2],[51,105]])r(t.lawn).quad(s(b,2),s(M,2),s(M,6.5),s(b,6.5));for(const b of[-69,103])h(t.lawn,b-1,b+1,2,14,0,.78),h(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const M=Wn(b);if(h(t.painted,b,b+1,6.46,6.58,0,M+.1),b>=3&&b<40){const S=k=>Wn(k)-.23*xo((35.5-k)/16,0,1);No(r(t.lawn),[s(b,6.58,M+.04),s(b+1,6.58,Wn(b+1)+.04),s(b+1,9.1,S(b+1)),s(b,9.1,S(b))],0,0)}}for(const[b,M]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=Dn(b,M),k=6.78,z=Wn(S);h(t.stucco,S-.14,S+.14,k-.14,k+.14,z-.04,z+.052);const w=(x,P,A,G)=>h(x,S-P,S+P,k-P,k+P,z+A,z+G);w(t.ironBlack,.1,0,.29),w(t.ironBlack,.049,.27,2.65),w(t.ironBlack,.17,2.65,2.72),w(t.lanternPane,.135,2.72,3.09);for(const x of[-.14,.14])for(const P of[-.14,.14])h(t.ironBlack,S+x-.013,S+x+.013,k+P-.013,k+P+.013,z+2.72,z+3.09);w(t.ironBlack,.2,3.09,3.15),w(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const M=(P,A,G)=>{const[j,I]=k0(P,A*b);return[j,G,I]},S=b<0?-2:2,k=M(2,1.08,.87),z=M(6.4,1.1,.94),w=s(S,6.49,.89),x=s(S,2,.87);if(b>0){const P=M(6.4,2.22,.938);No(r(t.lawn),[k,w,P,z],0,0)}else No(r(t.lawn),[x,k,z,w],0,0)}const[m,l]=zn,c=r(yh());function f(b,M,S=oh(b,M)){const[k,z]=tn(b,M);return[k,S,z]}const g=r(t.painted),d=r(ml()),v=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<v.length;b++){const M=v[b-1],S=v[b],k=ec(M),z=ec(S);if(c.quadUV(f(k,M),f(z,S),f(l,S),f(l,M),[k,M],[z,S],[l,S],[l,M]),S<=3.6){const w=(x,P)=>f(x,P,.88-.001*x);d.quad(w(r1,M),w(r1,S),w(z,S),b===1?w(z,S):w(k,M))}for(const[w,x]of[[k-.1,z-.1],[l,l]]){const P=(A,G)=>f(A,G,.93);g.quad(P(w,M),P(x,S),P(x+.1,S),P(w+.1,M)),g.quad(f(w,M,0),f(x,S,0),P(x,S),P(w,M)),g.quad(P(w+.1,M),P(x+.1,S),f(x+.1,S,0),f(w+.1,M,0)),b===1&&g.quad(f(w,M,0),P(w,M),P(w+.1,M),f(w+.1,M,0)),b===v.length-1&&g.quad(P(x,S),f(x,S,0),f(x+.1,S,0),P(x+.1,S))}}No(r(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),No(r(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(m-.1,5.3,.83),f(m-.1,3.6,.83)],0,0),r(t.stucco).quad(f(m,5.3),f(m,5.3,0),f(l,5.3,0),f(l,5.3)),d.quad(f(0,3.6,.88),f(0,3.6,0),f(m-.1,3.6,0),f(m-.1,3.6,.88)),d.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[b,M]of n){const S=new l0(M.build(),b);S.name="D2-"+b.name,S.receiveShadow=!0,S.castShadow=b!==e&&M!==c,o.add(S)}return o}function $p(t,o,e,n){const r=t.outline,s=r.length;function a(b,M){return r.map(([S,k],z)=>{const w=r[(z+s-1)%s],x=r[(z+1)%s],[P,A]=vn(S-b*Math.sign(x[1]-w[1]),k+b*Math.sign(x[0]-w[0]));return[P,M,A]})}const h=t.height,i=t.wall,p=h-.052,u=a(.012,0),m=a(.012,h-.04),l=a(0,h-.04),c=a(0,h),f=a(i,h),g=a(i,p);function d(b,M,S){for(let k=0;k<s;k++){const z=(k+1)%s;b.quad(M[k],S[k],S[z],M[z])}}d(o,u,m),d(e,m,l),d(e,l,c),d(e,c,f),d(o,f,g);function v(b,M,S){const k=M.map(z=>b.vertex(z,[0,S,0],z[0],z[2]));for(const[z,w,x]of Kn.triangulateShape(M.map(([P,,A])=>new L0(P,A)),[]))b.tri(k[z],k[S>0?x:w],k[S>0?w:x])}return v(n,g,1),v(o,u,-1),p}function Up(t,o,e,n){const{width:r,bottom:s,height:a,projection:h,bars:i,mid:p,frame:u}=t;function m(g,d,v,b,M,S,k){const z=(w,x)=>{const[P,A]=pt(u,p+w,-x);return[P,k,A]};No(g,[z(d,M),z(d,b),z(v,b),z(v,M)],k-S)}const l=r/2,c=h,f=s+a;m(n,-l-.07,l+.07,0,c+.035,s-.055,s),m(o,-l,l,0,.038,s,f);for(const g of[-l,0,l])m(o,g-.025,g+.025,.038,.073,s,f);for(let g=s+.045;g<f-.05;g+=.088)for(const d of[-1,1]){const v=d*l/2;m(o,v-l/2+.028,v+l/2-.028,.038,.06,g,g+.078)}for(let g=0;g<i;g++){const d=-l+g*r/(i-1);m(e,d-.012,d+.012,c-.012,c+.012,s,f)}for(const g of[-1,1]){const d=g*l;m(e,d-.012,d+.012,c/2-.012,c/2+.012,s,f);for(const v of[s+.04,s+.48,f-.1])m(e,d-.016,d+.016,.065,c-.012,v,v+.03)}for(const g of[s+.04,s+.48,f-.1])m(e,-l-.025,l+.025,c+.012,c+.04,g,g+.03)}function Op(t,o){const e=new Ao;e.name="MP2";const n=new Map;function r(u){return n.has(u)||n.set(u,new Ke),n.get(u)}const s=new Ke,a=r("bark");function h(u,m,l,c,f,g,d){const v=new at(Math.cos(m),0,Math.sin(m)),b=new at(-v.z,0,v.x);s.seed=d;const M=(S,k)=>F0(u.clone().addScaledVector(v,l*S).addScaledVector(b,c*k).add(new at(0,f*S-g*S*S-.26*c*Math.abs(k),0)));for(const S of[-1,1])s.quad(M(0,0),M(.48,0),M(.48,S),M(0,S*.03)),s.quad(M(.48,0),M(1,0),M(1,S*.035),M(.48,S))}for(const u of W3){const m=$p(u,r("stucco"),r("coping"),r("soilMound")),l=u.planting;for(let c=0,f=l.along[0];f<=l.along[1]+1e-6;f+=l.spacing,c++){const g=Yt(fn(u.id+"-"+c)),[d,v]=vn(f,l.across),b=new at(d,m-.009,v);if(l.kind==="mixed"&&c%2)for(let M=0;M<30;M++)h(b,M*2.4,.09+.16*g(),.012+.015*g(),.34+.37*g(),.075+.22*g(),.35+.35*g());else{const M=zc(g,o,(k,z,w,x,P)=>Zt(a,k,z,w,x,P),h),S=l.scale*(u.id==="south-lane-right-far-bed"&&c===0?.42:.68);M.shrub(b,g()*6.28,l.scale*l.heightScale*(.93+.16*g()),S)}}}for(const u of th)Up(u,r("timberDark"),r("ironBlack"),r("terracotta"));const i=Ue({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});i.side=jo;function p(u,m,l){const c=new l0(m.build(),l);c.name="MP2-"+u,c.castShadow=c.receiveShadow=!0,e.add(c)}p("leaves",s,i);for(const[u,m]of n)p(u,m,t[u]);return e.userData.dispose=()=>{e.removeFromParent();for(const u of e.children)u instanceof l0&&u.geometry.dispose();i.dispose()},e}const Ch=t=>{const o=Id.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},gl=t=>{const o=Ch(t),e=o.outline;return o.hard?e:_d(e,!0,o.corners??.3,o.corners??.3)},x2=t=>[...t,t[0]],_c=Ch("middle-pool-north-path"),vl=_c.lines.map(t=>Br(t)),wl=_c.width/2,Hp=Ad(vl.map(t=>ki(t,wl)),_c.joins,.2),Yp=zi.difference([x2(gl("middle-pool-north-lawn"))],[x2(fl)]).map(t=>t.map(o=>o.slice(0,-1))),Xp=gl("middle-pool-north-garden"),Zp=gl("middle-pool-north-front-patio"),Kp=(t,o)=>vl.some(e=>hs(t,o,e)<wl-.12),ia=Z1.terraces.find(t=>t.id==="middle-pool-north-terrace"),Ds={ring:ia.outline,level:ia.rise,wall:ia.outline.slice(0,ia.planting.edges.length+1),wallHeight:ia.face.height,wallThickness:ia.face.thickness};function Jp(t,o,e){const n=[];let r=0;return t.forEach((s,a)=>{a&&(r+=Math.hypot(s[0]-t[a-1][0],s[1]-t[a-1][1])),r>=o&&r<=e&&n.push(s)}),n}function Fh(t,o){const e=$r(t,o),n=$r(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const Qp=_c.edges.filter(t=>t.kind==="hedge").map(t=>({line:Fh(Jp(vl[t.line],t.span[0],t.span[1]),wl+t.width/2),height:t.height,depth:t.width})),tu={line:Fh(Ds.wall,ia.planting.inset),height:Ds.wallHeight+.45,depth:.8},eu=[...Qp,tu].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),r=t.filter((s,a)=>a%n===0||a===t.length-1);return r.slice(1).map((s,a)=>{const h=r[a],i=Math.hypot(s[0]-h[0],s[1]-h[1]),p=(s[0]-h[0])/i*.15,u=(s[1]-h[1])/i*.15,m=a===0?0:1,l=a===r.length-2?0:1;return{from:[h[0]-p*m,h[1]-u*m],to:[s[0]+p*l,s[1]+u*l],height:o,depth:e}})}),sr={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Two hedges with the stone path between them lead to the gate (IMG_2678, aerial). Estimated: their exact places (about 0.5 m, from the aerial moved onto the pool deck). The pollarded tree stands on the pool side of the path, where its trunk hides the stone in the December 2020 upstairs view (about 1 m). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[-.29,4.24],to:[1.69,5.3],height:1.15,depth:.7},{from:[1.69,5.3],to:[4.22,5.75],height:1.15,depth:.7},{from:[-1.25,5.77],to:[3.46,8.21],height:1.02,depth:.7}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[5.62,9.66],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-1.91,5.9],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. The path line from the south gate to its bend is measured on that view and on the aerial moved onto the pool deck, which agree to about 0.35 m; from the bend to the east gate it follows the aerial alone, between the two hedges. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.4,100.55],[-124,99.68],[-122.6,98.92],[-121.2,98.15],[-119.8,97.35],[-118.4,96.5],[-117.3,95.55],[-116.65,94.4],[-116.6,93.2],[-117.05,91.9],[-117.55,90.5],[-117.8,88.8],[-117.95,87],[-118.1,85]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function Ec(t){const[[o,e],[n,r]]=t.front,s=Math.hypot(n-o,r-e),a=(n-o)/s,h=(r-e)/s,i="mirror"in t&&t.mirror?-1:1;return([p,u])=>[o+a*p-h*u*i,e+h*p+a*u*i]}const ou=[...eu,...sr.sides.flatMap(t=>{const o=Ec(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],su=sr.sides.flatMap(t=>{const o=Ec(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),nu=sr.sides.flatMap(t=>"path"in t?[{line:Br(t.path),half:t.pathWidth/2}]:[]),au=(t,o)=>nu.some(e=>hs(t,o,e.line)<e.half-.12),ru=sr.sides.flatMap(t=>{const o=Ec(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function cu(t){const o=new Ao;o.name="MP1-patios";const e=new Ke,n=new Ke,r=new Ke,s=new Ke,a=new Ke,h=new Ke,i=new Ke,p=new Ke;for(const[b,...M]of Yp)r.horizontal(b,.012,!0,void 0,M);r.horizontal(Xp,.012),e.horizontal(Zp,.022);for(const[b,...M]of Hp)n.horizontal(b,.022,!0,void 0,M);s.horizontal(Ds.ring,Ds.level),Ds.ring.forEach(([b,M],S)=>{const[k,z]=Ds.ring[(S+1)%Ds.ring.length],w=Ds.level;a.quad([b,0,M],[b,w,M],[k,w,z],[k,0,z]),a.quad([k,0,z],[k,w,z],[b,w,M],[b,0,M])});const u=Ds.wall,m=$r(u,Ds.wallThickness),l=$r(u,-Ds.wallThickness),c=m[2][1]<l[2][1]?m:l;Sa(a,u.map((b,M)=>({left:c===m?c[M]:b,right:c===m?b:c[M],base:0,top:Ds.wallHeight})));for(const b of sr.sides){const M=Ec(b),S=b.level;for(const k of b.patios){const z=k.ring.map(M);(k.paving==="stone"?n:e).horizontal(z,S),S>.1&&z.forEach(([w,x],P)=>{const[A,G]=z[(P+1)%z.length];a.quad([w,0,x],[w,S,x],[A,S,G],[A,0,G]),a.quad([A,0,G],[A,S,G],[w,S,x],[w,0,x])})}for(const k of b.lawns)r.horizontal(k.map(M),S-.008);"path"in b&&r.horizontal(ki(Br(b.path).slice(3,-4),1.6),S-.012),"path"in b&&n.horizontal(ki(Br(b.path),b.pathWidth/2),S+.004);for(const k of b.walls){const z=k.points.map(M),w=k.thickness/2;Sa(a,z.map(([x,P],A)=>{const[G,j]=z[Math.max(0,A-1)],[I,_]=z[Math.min(z.length-1,A+1)],E=Math.hypot(I-G,_-j),T=-(_-j)/E*w,R=(I-G)/E*w;return{left:[x-T,P-R],right:[x+T,P+R],base:0,top:k.height}}))}for(const k of b.furniture){const[z,w]=M(k.at),[x,P]=M([k.at[0]+1,k.at[1]]);f(k,z,S,w,Math.atan2(P-w,x-z)+(k.turn??0))}}function f(b,M,S,k,z){const w=Math.cos(z),x=Math.sin(z),P=(j,I)=>[M+w*j-x*I,k+x*j+w*I],A=(j,I,_)=>{const[E,T]=P(j,I);return new at(E,S+_,T)},G=(j,I,_,E,T,R,q,W=0)=>j.obox(...P(I,_),Math.cos(z+W),Math.sin(z+W),E,T,S+R,S+q);if(b.kind==="table"){G(p,0,0,1.3,.8,.71,.745);for(const I of[-.57,.57])for(const _ of[-.33,.33])G(i,I,_,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,b.chairs).forEach(([I,_,E])=>{const T=Math.cos(E);G(p,I,_,.45,.42,.42,.45);for(const R of[-.21,.21])G(i,I+R,_+.19*T,.035,.035,0,.42),G(i,I+R,_-.2*T,.035,.035,0,.88),G(i,I+R,_,.045,.42,.62,.65);for(const R of[.58,.7,.8])G(p,I,_-.2*T,.4,.022,R,R+.075)})}else if(b.kind==="recliner"){h.seed=.3;const j=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let I=1;I<j.length;I++){const[_,E]=j[I-1],[T,R]=j[I],q=[A(_,-.24,E),A(_,.24,E),A(T,.24,R),A(T,-.24,R)].map(W=>[W.x,W.y,W.z]);h.quad(q[0],q[1],q[2],q[3]),h.quad(q[3],q[2],q[1],q[0]);for(const W of[-.26,.26])Zt(i,A(_,W,E),A(T,W,R),.014)}for(const I of[-.28,.28])Zt(i,A(-.42,I,.01),A(.3,I,.62),.014),Zt(i,A(.4,I,.01),A(-.4,I,.62),.014),Zt(i,A(-.42,I,.63),A(.32,I,.63),.02)}else if(b.kind==="covered"){const[j,I,_]=b.size,E=h;E.seed=b.color==="green"?2:.3;const T=(W,C)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([N,V])=>{const B=A(N*j*W/2,V*I*W/2,C);return[B.x,B.y,B.z]}),R=[T(.97,.02),T(1.03,_*.45),T(1,_-.04),T(.9,_)],q=W=>{E.quad(W[0],W[1],W[2],W[3]),E.quad(W[3],W[2],W[1],W[0])};for(let W=1;W<R.length;W++)for(let C=0;C<4;C++)q([R[W-1][C],R[W-1][(C+1)%4],R[W][(C+1)%4],R[W][C]]);q(R[3])}else if(b.kind==="mat")for(let j=0;j<12;j++)h.seed=j%2?1:0,G(h,-.55+j*.1,0,.1,.85,.004,.016);else if(b.kind==="light")G(i,0,0,.11,.11,0,.3),G(a,0,0,.13,.13,.3,.44),G(i,0,0,.17,.17,.44,.475);else if(b.kind==="meter-box")G(a,0,0,.95,.42,0,.98),G(e,0,0,1.05,.52,.98,1.03),G(i,0,.215,.4,.012,.5,.72);else if(b.kind==="parasol"){h.seed=b.color==="orange"?3:b.color==="dark"?0:b.color==="cream"?.7:1;const j=8,I=2.62;G(i,0,0,.42,.42,0,.07),Zt(p,A(0,0,.05),A(0,0,I+.06),.021);const _=(T,R)=>Array.from({length:j+1},(q,W)=>{const C=A(Math.cos(W*2*Math.PI/j)*T,Math.sin(W*2*Math.PI/j)*T,R);return[C.x,C.y,C.z]}),E=b.closed?[_(.03,I),_(.1,2.2),_(.14,1.45),_(.07,1.3)]:[_(.03,I),_(1.4,2.12),_(1.4,1.98)];for(let T=1;T<E.length;T++)for(let R=0;R<j;R++){const[q,W,C,N]=[E[T-1][R],E[T-1][R+1],E[T][R+1],E[T][R]];h.quad(q,W,C,N),h.quad(N,C,W,q)}if(!b.closed)for(let T=0;T<j;T++){const[R,q,W]=E[1][T];Zt(p,A(0,0,1.95),new at(R,q-.02,W).lerp(A(0,0,I-.04),.45),.009)}}}const g=Ue({key:"patio-stone",surface:`${bc}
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
}`}),v=(b,M,S,k=!0)=>{if(!M.idx.length)return;const z=new l0(M.build(),S);z.name="MP1-patio-"+b,z.castShadow=k,z.receiveShadow=!0,o.add(z)};return v("tiles",e,t.terracotta,!1),v("stone",n,g,!1),v("lawns",r,t.lawn,!1),v("walls",a,t.painted),v("soil",s,ml(),!1),v("cloth",h,d),v("frames",i,t.lounger),v("wood",p,t.timber),o}const iu="6265801UF1366N_part5",lu=.515,hu=.17,du=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],fu=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],pu={u:[.35,1.85],top:7.5,over:{y:6}},uu={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},mu=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Ks={building:iu,patio:lu,recess:hu,fronts:du,steps:fu,corner:pu,balcony:uu,vines:mu},gu=Ks.fronts,vu=bn.find(t=>t.id===Ks.building).ring,dc=t=>vu[t];function I1([t,o]){const[e,n]=dc(t),[r,s]=dc(o),a=Math.hypot(r-e,s-n),h=(r-e)/a,i=(s-n)/a,p=t<o?1:-1;return{len:a,at:(u,m,l)=>[e+h*u+i*p*l,m,n+i*u-h*p*l]}}const Pr=(t,o,e)=>{const[n,r]=dc(o),[s,a]=dc(e),h=(s-n)**2+(a-r)**2,i=((t[0]-n)*(s-n)+(t[1]-r)*(a-r))/h;return i>-.02&&i<1.02&&Math.hypot(t[0]-n-i*(s-n),t[1]-r-i*(a-r))<.06},wu=[...Ks.fronts,...Ks.steps].map(t=>t.corners),xu=[[44,45],[53,55]];function Nh(t,o){const e=n=>Pr(t,n[0],n[1])&&Pr(o,n[0],n[1]);return wu.some(e)?"traced":xu.some(e)||Pr(t,54,52)&&!Pr(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const bu=Ks.vines.map(t=>{const o=I1(t.corners),[e,,n]=o.at(0,0,0),[r,,s]=o.at(0,0,1);return{...t,path:t.path.map(([a,h])=>o.at(a,h,.06)),out:[r-e,s-n]}});function yu([t,o,,e],n,r=0){const a=(t+o)/2,h=(o-t)/2;return Array.from({length:15},(i,p)=>{const u=1-2*p/14;return[a+(h-r)*u,e-r-n*u*u]})}function Mu(t){var z;const o=new Ao;o.name="MP1-west-fronts";const e=new Ke,n=new Ke,r=new Ke,s=new Ke,a=new Ke,h=new Ke,i=new Ke,p=new Ke,u=new Ke,m=(w,x,P,A,G,j,I,_)=>{const[E,,T]=x.at((P+A)/2,0,(G+j)/2),[R,,q]=x.at(0,0,0),[W,,C]=x.at(1,0,0);w.obox(E,T,W-R,C-q,A-P,Math.abs(j-G),I,_);const N=[[P,G],[A,G],[A,j],[P,j]].map(([K,dt])=>x.at(K,I,dt)),[V,B,,F]=N;(B[2]-V[2])*(F[0]-V[0])-(B[0]-V[0])*(F[2]-V[2])<0||N.reverse(),w.quad(N[0],N[1],N[2],N[3])},l=(w,x,P,A,G=[])=>{const j=[P,...G].flat(),I=q=>q.map(([W,C])=>new L0(W,C)),_=x.at(0,0,0),E=x.at(0,0,1),T=[E[0]-_[0],0,E[2]-_[2]],R=j.map(([q,W])=>w.vertex(x.at(q,W,A),T,q,W));for(const[q,W,C]of Kn.triangulateShape(I(P),G.map(I))){const[N,V,B]=[q,W,C].map(H=>new at(...x.at(j[H][0],j[H][1],A))),F=V.sub(N).cross(B.sub(N)).dot(new at(...T))>0;w.tri(R[q],R[F?W:C],R[F?C:W])}},c=(w,x,P)=>{for(let A=1;A<x.length;A++)w.quad(x[A-1],x[A],P[A],P[A-1]),w.quad(P[A-1],P[A],x[A],x[A-1])},f=w=>{const[x,P,A]=w.opening;return[[x,A],[P,A],...yu(w.opening,w.sag)]},g=(w,x,P)=>{const[A,G,j,I]=x.opening,_=(A+G)/2,E=(G-A)/2,T=W=>I-x.sag*((W-_)/E)**2;if(l(s,w,f(x),-P+.005),x.kind==="window"){for(const W of[A,G-.045])m(r,w,W,W+.045,-P,-P+.05,j,T(W+.02));m(r,w,A,G,-P,-P+.05,j,j+.05),m(r,w,A,G,-P,-P+.05,I-x.sag-.02,I-.01),m(i,w,A-.03,G+.03,-P,.03,j-.045,j);return}const R=x.leaves??2,q=(G-A)/R;for(let W=0;W<R;W++){if(x.ajar&&W>0&&W<R-1||x.ajar&&R===2&&W===0)continue;const C=A+W*q+.008,N=C+q-.016,V=-P+.02,B=.04,F=Math.min(T(C),T(N));for(const mt of[C,N-.06])m(r,w,mt,mt+.06,V,V+B,j+.01,Math.min(T(mt),T(mt+.06)));const H=Array.from({length:7},(mt,Dt)=>C+(N-C)*Dt/6);l(r,w,[[C,F-.1],[N,F-.1],...H.slice().reverse().map(mt=>[mt,T(mt)])],V+B);const K=F-j,dt=K>1.6?[.01,K*.42,K-.12]:[.01,K*.5,K-.12];for(const mt of dt)m(r,w,C,N,V,V+B,j+mt,j+mt+.08);for(let mt=j+.12;mt<F-.1;mt+=.055)m(r,w,C+.05,N-.05,V+.004,V+B-.01,mt,mt+.037)}},d=(w,x,P,A)=>{const G=(j,I,_)=>Array.from({length:17},(E,T)=>{const R=2*T/16-1;return w.at((x[0]+x[1])/2+R*((x[1]-x[0])/2+_),P+j+A*(1-R*R),I)});for(const[j,I,_]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(n,G(j,_,_),G(I,_,_)),c(n,G(j,0,_),G(j,_,_)),c(n,G(I,0,_),G(I,_,_))},v=(w,x,P,A)=>{const G=(I,_,E)=>new at(...w.at(I,E,_));m(n,w,x[0],x[1],0,A+.03,P[0]-.09,P[0]),m(i,w,x[0]-.01,x[1]+.01,0,A+.04,P[0],P[0]+.02);for(const I of[P[0]+.08,P[1]]){Zt(a,G(x[0],A,I),G(x[1],A,I),.011);for(const _ of x)Zt(a,G(_,0,I),G(_,A,I),.011)}const j=Math.round((x[1]-x[0])/.1);for(let I=0;I<=j;I++){const _=x[0]+(x[1]-x[0])*I/j;Zt(a,G(_,A,P[0]+.02),G(_,A,P[1]),.007)}},b=(w,x,P)=>{m(n,w,x-.055,x+.055,0,.03,P-.05,P+.42),m(u,w,x-.06,x+.06,.06,.18,P+.04,P+.28);for(const A of[-.065,.05])for(const G of[.055,.17])m(n,w,x+A,x+A+.015,G,G+.015,P+.02,P+.3);m(n,w,x-.08,x+.08,.03,.2,P+.28,P+.32),m(n,w,x-.045,x+.045,.07,.165,P+.32,P+.38),m(n,w,x-.075,x+.075,.03,.195,P,P+.035)};for(const w of gu){const x=I1(w.corners),P=w.from??0,A=(z=w.panels)==null?void 0:z[0],G=I=>A&&I.opening[3]<A.y[1]?A.out:0,j=w.openings.filter(I=>!G(I));if(e.seed=.4,l(e,x,[[P,-.02],[x.len,-.02],[x.len,w.top],[P,w.top]],0,j.map(f)),m(e,x,P,x.len,-.28,-.005,Math.max(5.6,...w.openings.map(I=>I.opening[3]+.04)),w.top-.001),A){const I=w.openings.filter(T=>G(T)>0),[_,E]=A.u;l(e,x,[[_,A.y[0]],[E,A.y[0]],[E,A.y[1]],[_,A.y[1]]],A.out,I.map(f)),c(e,[x.at(E,A.y[0],0),x.at(E,A.y[1],0),x.at(_,A.y[1],0),x.at(_,A.y[0],0)],[x.at(E,A.y[0],A.out),x.at(E,A.y[1],A.out),x.at(_,A.y[1],A.out),x.at(_,A.y[0],A.out)]);for(const T of A.bands)m(n,x,_,E+.05,0,A.out+.05,T,T+.05),m(n,x,_,E+.03,0,A.out+.025,T-.035,T)}for(const I of w.openings){const _=G(I),E=Ks.recess,T=[...f(I),f(I)[0]],R=_?_-.012:E;c(e,T.map(([q,W])=>x.at(q,W,_)),T.map(([q,W])=>x.at(q,W,_-R))),g({len:x.len,at:(q,W,C)=>x.at(q,W,C+_)},I,R)}if(w.windowHood){const{u:[I,_],y:E,cornice:T,top:R}=w.windowHood,q=w.openings[0].opening;for(const[N,V]of[[I,q[0]-.03],[q[1]+.03,_]])m(n,x,N,V,0,.06,E[0],E[1]);m(n,x,I,_,0,.06,q[3]+.05,E[1]),m(n,x,I-.04,_+.04,0,.1,E[1],E[1]+.05),m(n,x,I-.03,_+.03,0,.05,E[1]+.05,T),m(n,x,I-.17,_+.17,0,.22,T,T+.05);const W=(N,V)=>x.at(N,T+.05,V),C=(N,V)=>x.at(N,R,V);c(n,[W(I-.13,0),W(I-.13,.18),W(_+.13,.18),W(_+.13,0)],[C(I,0),C(I,.05),C(_,.05),C(_,0)]),m(n,x,I-.02,_+.02,0,.08,R,R+.04)}if(w.awning){const{u:[I,_],y:E,drop:T,out:R}=w.awning,q=(A==null?void 0:A.out)??0;m(n,x,I,_,q,q+.12,E-.02,E+.08);const W=(N,V,B)=>x.at(N,B,V);c(p,[W(I,q+.04,E),W(_,q+.04,E)],[W(I,q+R,E-T*.5),W(_,q+R,E-T*.5)]);const C=Array.from({length:57},(N,V)=>I+(_-I)*V/56);c(p,C.map(N=>W(N,q+R,E-T*.5)),C.map((N,V)=>W(N,q+R,E-T*.82-.07*Math.abs(Math.sin(V*Math.PI/8)))))}if(w.column){const{u:I,y:[_,E]}=w.column,T=R=>new at(...x.at(I,R,.02));Zt(n,T(_),T(E-.1),.085,.075,14);for(const[R,q]of[[0,.1],[E-_-.16,.095],[E-_-.08,.115]])Zt(n,T(_+R),T(_+R+.05),q,q,14)}w.sill&&m(i,x,w.sill.u[0],w.sill.u[1],-.1,.05,w.sill.y-.05,w.sill.y);for(const I of w.doorHoods??[]){d(x,I.u,I.y,I.rise);const _=w.openings[w.openings.length-1].opening;for(const[E,T]of[[I.u[0]+.06,_[0]-.04],[_[1]+.04,I.u[1]-.06]])m(n,x,E,T,0,.045,Ks.patio,I.y+.02)}for(const I of w.railings??[])v(x,I.u,I.y,I.out);if(w.cornice){const{u:[I,_],y:E,out:T}=w.cornice;for(const[R,q]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])m(n,x,I,_,0,T+q-.06,E+R,E+R+.06)}for(const[I,_]of w.lanterns??[])b({len:x.len,at:(E,T,R)=>x.at(E,T,R+((A==null?void 0:A.out)??0))},I,_)}for(const w of Ks.steps){const x=I1(w.corners);l(e,x,[[0,-.02],[x.len,-.02],[x.len,w.top],[0,w.top]],0);const P=w.corners[0]===50?[0,2.6]:w.corners[0]===48?[-1.9,x.len]:[0,1.2];m(e,x,P[0],P[1],-.26,-.002,5.6,w.top-.002)}{const{u:[w,x],top:P,over:A}=Ks.corner,G=I1([54,52]);m(e,G,w,x,-2.1,-.004,-.02,P-.002),m(e,G,w,x,-4.2,-2.1,A.y,P-.002)}{const w=Ks.balcony,x=I1(w.corners),[P,A]=w.u,G=(F,H,K)=>new at(...x.at(F,H,K)),j=-.68;m(n,x,P,A,j,w.out+.06,w.deck[0],w.deck[1]),m(n,x,P-.02,A+.02,.02,w.out+.1,w.deck[1]-.06,w.deck[1]-.005);for(const F of w.posts)m(r,x,F-.05,F+.05,w.out-.1,w.out,w.deck[1],w.beam),m(r,x,F-.18,F+.18,w.out-.095,w.out-.005,w.beam-.09,w.beam),m(r,x,F-.11,F+.11,w.out-.095,w.out-.005,w.beam-.17,w.beam-.09);m(r,x,P-.05,A+.05,w.out-.12,w.out+.02,w.beam,w.beam+.13),m(r,x,P,A,w.out-.09,w.out-.01,w.rail-.06,w.rail),m(r,x,P,A,w.out-.08,w.out-.02,w.deck[1]+.07,w.deck[1]+.12);for(let F=P+.13;F<A-.05;F+=.135)m(r,x,F-.02,F+.02,w.out-.07,w.out-.03,w.deck[1]+.1,w.rail-.04);for(const F of[P+.03,A-.03]){m(r,x,F-.03,F+.03,0,w.out-.05,w.rail-.06,w.rail),m(r,x,F-.05,F+.05,j,w.out,w.beam,w.beam+.13);for(let H=.1;H<w.out-.12;H+=.135)m(r,x,F-.02,F+.02,H,H+.04,w.deck[1],w.rail-.04)}for(const F of w.braces)Zt(r,G(F,w.braceFoot,j+.03),G(F,w.deck[0]+.02,.1),.05,.05,6);const I=w.roof,[_,E]=I.u,[T,R]=I.eave,q=j-.02,W=Math.hypot(T-q,I.ridge-R),C=(F,H,K)=>x.at(F,K,H),N=.21,V=Math.round((E-_)/N),B=7;for(let F=0;F<V;F++){const H=_+(F+.5)*(E-_)/V;for(let K=0;K<B;K++){const dt=K/B,mt=(K+1.12)/B,Dt=(Tt,Ct)=>G(H,R+(I.ridge-R)*Tt+Ct,T+(q-T)*Tt);h.seed=(F*7+K*13)%17/17,Zt(h,Dt(dt,.05),Dt(Math.min(1,mt),.02),.088,.07,10)}}h.quadUV(C(_,T,R),C(E,T,R),C(E,q,I.ridge),C(_,q,I.ridge),[0,0],[E-_,0],[E-_,W],[0,W]),h.quadUV(C(E,T,R),C(_,T,R),C(_,q,I.ridge),C(E,q,I.ridge),[0,0],[E-_,0],[E-_,W],[0,W]),c(n,[C(_,T-.04,R-.03),C(E,T-.04,R-.03)],[C(_,j,w.beam+.1),C(E,j,w.beam+.1)]),m(n,x,_,E,T-.08,T-.02,R-.09,R);for(const F of[_,E])c(n,[C(F,T-.02,R-.09),C(F,q,R-.09)],[C(F,T-.02,R),C(F,q,I.ridge)]);Zt(h,G(_,I.ridge+.03,q+.04),G(E,I.ridge+.03,q+.04),.1,.1,10)}const M=Ue({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});M.side=jo;const S=Ue({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),k=(w,x,P,A=!0)=>{if(!x.idx.length)return;const G=new l0(x.build(),P);G.name="MP1-west-"+w,G.castShadow=A,G.receiveShadow=!0,o.add(G)};return k("walls",e,t.stucco),k("mouldings",n,t.painted),k("shutters",r,t.timber),k("glass",s,t.glass,!1),k("iron",a,t.ironBlack),k("tiles",h,S),k("sills",i,t.terracotta),k("awning",p,M),k("lanterns",u,t.glass,!1),o}const b2=new at,y2=new at,M2=new at;function On(t,o,e,n){const r=(a,h)=>h.set(t.pos[a*3],t.pos[a*3+1],t.pos[a*3+2]),s=r(o,new at);r(e,b2).sub(s),r(n,y2).sub(s),M2.set(t.nor[o*3]+t.nor[e*3]+t.nor[n*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[n*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[n*3+2]),b2.cross(y2).dot(M2)<0?t.tri(o,n,e):t.tri(o,e,n)}function Ar(t,[o,e],n,r,s=14,a=0,h=Math.PI*2){const i=t.vertexCount;let p=0;r.forEach(([m,l],c)=>{const[f,g]=r[Math.max(0,c-1)],[d,v]=r[Math.min(r.length-1,c+1)],b=Math.hypot(d-f,v-g)||1,M=(v-g)/b,S=-(d-f)/b;c&&(p+=Math.hypot(m-f,l-g));for(let k=0;k<=s;k++){const z=a+(h-a)*k/s;t.vertex([o+Math.cos(z)*m,n+l,e+Math.sin(z)*m],[Math.cos(z)*M,S,Math.sin(z)*M],(m||.01)*z,p)}});const u=s+1;for(let m=1;m<r.length;m++)for(let l=0;l<s;l++){const c=i+(m-1)*u+l,f=i+m*u+l;r[m-1][0]>0&&On(t,c,c+1,f),r[m][0]>0&&On(t,c+1,f+1,f)}}function k2(t,o,e,n,r,s){const h=[0,1,2,3].map(c=>{const f=c*Math.PI/6;return[.03-Math.cos(f)*.03,r-.03+Math.sin(f)*.03]}),i=[[0,n],...h,...h.map(([c,f])=>[e-c,f]).reverse(),[e,n]],p=o.slice(1).map((c,f)=>{const g=o[f],d=Math.hypot(c[0]-g[0],c[1]-g[1]);return[(c[0]-g[0])/d,(c[1]-g[1])/d]}),u=([c,f])=>[-f*s,c*s];let m=0;const l=[];p.forEach((c,f)=>{const g=Math.hypot(o[f+1][0]-o[f][0],o[f+1][1]-o[f][1]),d=[f,f+1].map((v,b)=>{const M=b?p[f+1]:p[f-1],S=u(c),k=M?u(M):S,z=M&&c[0]*M[0]+c[1]*M[1]>.8,w=[S[0]+k[0],S[1]+k[1]],x=2/Math.max(w[0]**2+w[1]**2,.8),P=[w[0]*x,w[1]*x],A=Math.hypot(...w),G=z?[w[0]/A,w[1]/A]:S;return i.map(([j,I],_)=>{const[E,T]=i[Math.max(0,_-1)],[R,q]=i[Math.min(i.length-1,_+1)],W=Math.hypot(R-E,q-T),C=-(q-T)/W,N=(R-E)/W,V=[o[v][0]+P[0]*j,I,o[v][1]+P[1]*j];return{at:V,id:t.vertex(V,[G[0]*C,N,G[1]*C],m+b*g,I)}})});f||l.push(d[0].map(v=>v.at)),f===p.length-1&&l.push(d[1].map(v=>v.at));for(let v=1;v<i.length;v++){const[b,M,S,k]=[d[0][v-1].id,d[1][v-1].id,d[1][v].id,d[0][v].id];On(t,b,M,S),On(t,b,S,k)}m+=g}),l.forEach((c,f)=>{const g=f?p[p.length-1]:[-p[0][0],-p[0][1]],d=c.map(v=>t.vertex(v,[g[0],0,g[1]],0,v[1]));for(let v=1;v<d.length-1;v++)On(t,d[0],d[v],d[v+1])})}function ku(t,o,e,n){const r=o.reduce((m,l)=>m+l[0],0)/o.length,s=o.reduce((m,l)=>m+l[1],0)/o.length,a=[[0,e,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],h=t.vertexCount;for(const[m,l,c]of a)o.forEach(([f,g],d)=>{const[v,b]=o[(d+o.length-1)%o.length],[M,S]=o[(d+1)%o.length];let k=S-b,z=-(M-v);const w=Math.hypot(k,z);k*(f-r)+z*(g-s)<0&&(k=-k,z=-z);const x=Math.sqrt(1-c*c);t.vertex([f-k/w*m,l,g-z/w*m],[k/w*x,c,z/w*x],d*.03,l)});const i=o.length;for(let m=1;m<a.length;m++)for(let l=0;l<i;l++){const c=(l+1)%i,f=h+(m-1)*i,g=h+m*i;On(t,f+l,f+c,g+l),On(t,f+c,g+c,g+l)}const p=t.vertex([r,n,s],[0,1,0],0,0),u=h+(a.length-1)*i;for(let m=0;m<i;m++)On(t,p,u+m,u+(m+1)%i)}function ho(t,o,e,n,r,s,a,h){t.obox(...pt(o,(e+n)/2,(r+s)/2),o.ax,o.az,n-e,s-r,a,h)}function Ss(t,o,e,n,r,s=0){const a=e/2+s,h=o+n+s,i=(a*a+r*r)/(2*r),p=Math.asin(a/i);return[[t-a,o],...Array.from({length:15},(u,m)=>{const l=-p+2*p*m/14;return[t+Math.sin(l)*i,h-i+Math.cos(l)*i]}),[t+a,o]]}function zu(t,o,e,n,r){const s=e/2,a=(s*s+n*n)/(2*n),h=Math.asin(s/a),i=p=>Array.from({length:17},(u,m)=>{const l=-h+2*h*m/16;return[t+Math.sin(l)*p,o-a+Math.cos(l)*p]});return[...i(a),...i(a+r).reverse()]}function Wr(t,o,e,n,r,s,a,h){const p=[[r,r+.1],...h?[[h-.045,h+.045]]:[],[s-.06,s]];for(const[m,l]of[[e,e+.055],[n-.055,n]])ho(t,o,m,l,a,a+.035,r,s);for(const[m,l]of p)ho(t,o,e+.055,n-.055,a+.003,a+.035,m,l);const u=(m,l,c)=>{const[f,g]=pt(o,m,l);return[f,c,g]};for(let m=1;m<p.length;m++){const l=p[m-1][1],c=p[m][0],f=Math.round((c-l)/.046),g=(c-l)/f;for(let d=0;d<f;d++){const v=l+d*g,b=e+.055,M=n-.055;t.quad(u(M,a+.006,v),u(b,a+.006,v),u(b,a+.03,v+g*1.05),u(M,a+.03,v+g*1.05)),t.quad(u(M,a+.016,v-.011),u(b,a+.016,v-.011),u(b,a+.006,v),u(M,a+.006,v))}}}function Su(t,o,e,n){const{frame:r,width:s,depth:a}=L5,h=yo+2.72,i=.27,p=k=>6.09+.56*k,u=(k,z,w,x)=>[[k,w],[z,w],[z,x],[k,x]],m=(k,z,w)=>{const[x,P]=pt(r,k,z);return[x,w,P]};function l(k,z,w,x,P,A){const I=Array.from({length:k},(E,T)=>s*(T+.5)/k),_=I.map(E=>Ss(E,P,.91,A,.14));so(t,r,z,z+.26,u(0,s,w,x),_);for(const E of I){so(o,r,z+.14,z+.19,Ss(E,P,.91,A,.14,.01));for(const[T,R]of[[E-.91/2,E-.005],[E+.005,E+.91/2]])Wr(o,r,T,R,P+.01,P+A-.14,z+.1,P+A*.52)}}l(2,0,-.02,h-.18,yo,2.14),l(3,i,h-.02,p(i)-.035,h+.035,2.6),so(t,r,-.22,a+.12,u(-.025,s+.025,h-.21,h)),so(t,r,-.265,-.205,u(-.06,s+.06,h-.11,h-.035));const c=r0(pt(r,s,0),[r.cx,r.cz]);for(const k of[0,s-.105])so(t,c,k,k+.105,[[.02,h],[i+.02,h],[i+.02,p(i)],[.02,p(.02)]]);so(t,c,-.08,.06,u(i,1.05,h-.02,p(i)-.055));for(const k of[.11,s/2,s-.11])so(o,c,k-.035,k+.035,[[-.2,h-.21],[0,h-.77],[0,h-.21]]);const f=-.105;for(const k of[h+.09,h+1.01]){so(o,r,f-.038,f+.038,u(.055,s-.055,k,k+.055));for(const z of[.09,s-.09])ho(o,r,z-.032,z+.032,f,.06,k,k+.055)}for(let k=0;k<=24;k++){const z=.09+(s-.18)*k/24,w=k%8===0,x=w?.043:.022;ho(o,r,z-x,z+x,f-x,f+x,w?h:h+.13,w?p(f)-.12:h+1.02)}const g=-.34,d=(k,z,w,x,P,A)=>so(o,c,w,x,[[k,p(k)+A-P],[z,p(z)+A-P],[z,p(z)+A],[k,p(k)+A]]);d(g,i+.035,-.09,s+.09,.085,0),d(f-.065,f+.065,.015,s-.015,.12,-.08),so(t,r,g-.025,g+.02,u(-.1,s+.1,p(g)-.09,p(g)+.01));const v=e.seed;e.seed=n;const b=16,M=2,S=(i-g)/M;for(let k=0;k<b;k++){const z=(s+.18)*(k+.5)/b-.09;for(let w=0;w<M;w++){const x=(P,A,G)=>{const j=Math.PI*A/8,I=(P?.088:.111)-G,_=g+w*S+(P?S+.012:-.053);return m(z-I*Math.cos(j),_,p(_)+.003+I*Math.sin(j))};for(let P=0;P<8;P++)e.quad(x(!1,P,0),x(!0,P,0),x(!0,P+1,0),x(!1,P+1,0)),e.quad(x(!1,P,0),x(!1,P+1,0),x(!1,P+1,.016),x(!1,P,.016)),w===0&&e.quad(x(!1,P,.016),x(!1,P+1,.016),x(!0,P+1,.016),x(!0,P,.016))}}e.seed=v}const Pu=0,hi=1,Au=2,Iu=3,di=4,fi=5,z2=6,Lr=[];function _u(t,o,e){return ah(t,o)?(Lr.push({p:t,q:o,height:e}),!0):!1}function pi(t,o,e,n){const r=a=>n*we(o,...a)[1]-e-.02,s=[];for(let a=0;a<t.length;a++){const h=t[a],i=t[(a+1)%t.length],p=r(h),u=r(i);if(p>=0&&s.push(h),p*u<0){const m=p/(p-u);s.push([h[0]+(i[0]-h[0])*m,h[1]+(i[1]-h[1])*m])}}return s}function Eu(t){const o=new Ao;o.name="NP1-gateway-patio";const e=new Ke,n=new Ke,r=new Ke,s=new Ke,a=new Ke,h=new Ke,i=new Ke;n.horizontal(Q1,.012);for(const k of[O0,pn])n.horizontal(k.outline,.008);n.horizontal(Ed(O0),yo);const p=r.seed;r.seed=3172,r.horizontal(pi(pn.outline,To,cs.width/2,-1),pn.rise+.012),r.seed=p;for(const k of sh(O0)){const z=S1(O0),w=O0.face.thickness,x=[...L1(k,z*(w-.02)),...L1(k,z*1.12).reverse()],P=pi(x,To,Is.across,1),A=Math.sign(we(Dr,...k[0])[1]);r.horizontal(pi(P,Dr,Ns.width/2,A),yo+.012)}const u=.055;e.seed=3171,m(To,cs.stair.risers,cs.stair.tread,cs.width,0),m(Dr,Ns.risers,Ns.tread,Ns.width,.01),e.seed=3170;for(const k of[O0,pn])for(const z of ui(k))k===O0&&Math.hypot(z[0][0]-k.outline[1][0],z[0][1]-k.outline[1][1])<.001&&(z[0]=pt(To,.025,Is.across)),k2(e,z,k.face.thickness,-.03,Xc(k),S1(k));{const{r:k,across:z,front:w,back:x}=Is,P=w+k,A=Xc(O0),G=(_,E)=>pt(To,_,z+E),j=e.vertexCount,I=Array.from({length:17},(_,E)=>G(P-k*Math.sin(E*Math.PI/16),-k*Math.cos(E*Math.PI/16)));ku(e,[...I,G(x,k),G(x,-k)],-.03,A);for(let _=3*j;_<e.pos.length;_+=3){const E=we(To,e.pos[_],e.pos[_+2])[0];if(E>=P||e.pos[_+1]<0)continue;const T=Math.min(1,(P-E)/k),R=Math.sqrt(1-T*T);e.pos[_+1]-=k*(1-R);const q=new at(e.nor[_],e.nor[_+1],e.nor[_+2]),W=T/Math.max(R,.01);q.set(q.x-W*q.y*To.ax,q.y,q.z-W*q.y*To.az).normalize(),e.nor[_]=q.x,e.nor[_+1]=q.y,e.nor[_+2]=q.z}}{const k=$n,[z,w,x,P]=k.outline,A=k.face.thickness;k2(e,[z,w],A,-.03,Xc(k),S1(k));const G=L1([z,w],S1(k)*(A-.02)),j=k.rise+.012;r.horizontal([...G,x,P],j);for(const[I,_]of[[G[1],x],[x,P],[P,G[0]]])e.quad([I[0],-.03,I[1]],[_[0],-.03,_[1]],[_[0],j,_[1]],[I[0],j,I[1]])}O0.edges.forEach((k,z)=>{if(k.kind!=="end"||k.open||z===Ns.edge)return;const{a:w,b:x,n:P}=Ki(O0,z),A=O0.face.thickness;e.obox((w[0]+x[0])/2+P[0]*A/2,(w[1]+x[1])/2+P[1]*A/2,(x[0]-w[0])/Math.hypot(x[0]-w[0],x[1]-w[1]),(x[1]-w[1])/Math.hypot(x[0]-w[0],x[1]-w[1]),Math.hypot(x[0]-w[0],x[1]-w[1]),A,-.03,yo-.004)}),e.seed=0;for(const{p:k,q:z,height:w}of Lr)!nh(k,z)&&!ji.some(x=>Wa(x,k)&&Wa(x,z))&&so(e,r0(k,[z[0]-k[0],z[1]-k[1]]),0,.2,aa(0,Math.hypot(z[0]-k[0],z[1]-k[1])+.15,-.02,w));ji.forEach(l),Su(e,s,i,hi);for(const k of Ti)f(k);function m(k,z,w,x,P){const A=x/2-P,G=yo/z,j=(z-1)*w;for(let I=0;I<z;I++){const _=I*w,E=G*(I+1),T=I===z-1,R=k===To&&I===0,q=T?j+.001:_+w+.02,W=Array.from({length:9},(N,V)=>[_-.022-.012*Math.sin(V*2.7+I*1.9)-(V%8?0:-.014),-A+2*A*V/8]);if(R){const N=[[q,-A],[.21,-A-.055],[.105,-A-.12]];for(let B=0;B<=6;B++){const F=Math.PI*B/12;N.push([.068-.085*Math.sin(F),-A-.065-.085*Math.cos(F)])}W.unshift(...N);const V=[...W,[q,A]].map(([B,F])=>pt(k,B+.012,F));for(let B=1;B<V.length;B++){const[F,H]=V[B-1],[K,dt]=V[B];e.quad([F,-.03,H],[K,-.03,dt],[K,E-u,dt],[F,E-u,H])}n.horizontal([[.22,-A],[-.11,-A],[-.11,-A-.28],[.22,-A-.28]].map(([B,F])=>pt(k,B,F)),.014)}else ho(e,k,_,T?j+.05:j,-A,A,I?G*I-.01:-.03,E-u);const C=[...W,[q,A],...R?[]:[[q,-A]]].map(([N,V])=>pt(k,N,V));n.horizontal(C,E),R&&n.horizontal(C,E-u,!1);for(let N=0;N<(R?W.length:W.length-1);N++){const[V,B]=[C[N],C[N+1]];n.quad([V[0],E-u,V[1]],[B[0],E-u,B[1]],[B[0],E,B[1]],[V[0],E,V[1]]),n.quad([B[0],E-u,B[1]],[V[0],E-u,V[1]],[V[0],E,V[1]],[B[0],E,B[1]])}}}function l(k,z){const{length:w,door:x}=k,{ax:P,az:A,cx:G,cz:j,ox:I,oz:_}=k.frame,E=r0([I-G*oc,_-j*oc],[P,A]),T=Lr.find(jt=>Wa(k,jt.p)&&Wa(k,jt.q)),R=Math.max(((T==null?void 0:T.height)??6)+1.45,7.4),q=.34,W=Math.min(0,...Lr.filter(jt=>Wa(k,jt.p)&&Wa(k,jt.q)).map(jt=>we(E,...jt.p)[0])),C=yo+3.88,N=k.windows.map(jt=>({...jt,height:1.36,rise:.17})),V=N.map(jt=>Ss(jt.at,C,jt.width,jt.height,jt.rise));let B=yo,F=0;x&&(F=we(E,...x.at)[0],B=yo+(x.step??0),V.push(Ss(F,B,x.width,x.height,x.rise))),so(e,E,0,q,aa(W,w,-.02,R),V),ho(e,E,W,w,-.03,q+.02,R,R+.05);for(const jt of N){const[Ot,de,Gt]=[jt.at-jt.width/2,jt.at+jt.width/2,C+jt.height-jt.rise];so(s,E,.11,.16,Ss(jt.at,C,jt.width,jt.height,jt.rise,.01));for(const[ae,be]of[[Ot,jt.at-.004],[jt.at+.004,de]])Wr(s,E,ae,be,C+.01,Gt+.02,.07,C+.6);i.seed=hi,ho(i,E,Ot-.06,de+.06,-.03,.1,C-.025,C)}if(N.length===2){const jt=(N[0].at+N[1].at)/2,Ot=pt(E,jt,.015);Ar(e,Ot,C,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),ho(e,E,jt-.085,jt+.085,-.075,.03,C+1.05,C+1.11)}if(!x)return;const H=N.length===1,K=H?-.12:0,dt=x.lanterns.map(jt=>F-jt);if(H){const jt=Math.min(...dt)-.2,Ot=Math.max(...dt)+.2,de=N[0];so(e,E,K,0,aa(jt,Ot,-.02,C-.1),[Ss(F,B,x.width,x.height,x.rise)]);for(const[be,te,Ut]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])so(e,E,K-Ut,.004,aa(jt-Ut,Ot+Ut,C+be,C+te));const Gt=de.width/2,ae=C+de.height;so(e,E,-.045,0,aa(de.at-Gt-.13,de.at+Gt+.13,C-.04,ae+.52),[Ss(de.at,C,de.width,de.height,de.rise)]);for(const[be,te,Ut]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])so(e,E,-.045-Ut,.004,aa(de.at-Gt-.13-Ut,de.at+Gt+.13+Ut,ae+be,ae+te))}x.surround&&so(e,E,-.04,0,Ss(F,yo,x.width,x.height,x.rise,x.surround),[Ss(F,B,x.width,x.height,x.rise)]),x.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([jt,Ot],de)=>so(e,E,-.04-jt,0,zu(F,B+x.height+(x.surround??0)+.1+Ot,x.hood+de*.05,x.rise,de===2?.045:.052)));const mt=F-x.width/2,Dt=F+x.width/2,Tt=B+x.height-x.rise,Ct=.2;if(x.leaves==="louvred"){so(s,E,Ct,Ct+.05,Ss(F,B,x.width,x.height,x.rise,.01));for(let jt=0;jt<4;jt++)Wr(s,E,mt+x.width*jt/4+.003,mt+x.width*(jt+1)/4-.003,B+.015,Tt+.02,Ct-.04,B+.96);ho(s,E,mt,Dt,Ct-.045,Ct,Tt+.02,Tt+.06)}else{so(h,E,Ct+.06,Ct+.1,Ss(F,B,x.width,x.height,x.rise,.01)),so(a,E,Ct,Ct+.055,Ss(F,B,x.width,x.height,x.rise,.01),[aa(mt+.08,Dt-.08,B+.005,Tt-.05)]);for(const[jt,Ot]of[[mt+.08,F-.004],[F+.004,Dt-.08]]){for(const[de,Gt]of[[jt,jt+.085],[Ot-.085,Ot]])ho(a,E,de,Gt,Ct+.012,Ct+.06,B+.02,Tt-.05);for(const[de,Gt]of[[B+.02,B+.3],[B+.95,B+1.01],[Tt-.14,Tt-.05]])ho(a,E,jt,Ot,Ct+.016,Ct+.06,de,Gt)}i.seed=fi;for(const jt of[F-.05,F+.05])ho(i,E,jt-.012,jt+.012,Ct-.03,Ct+.012,B+.98,B+1.1);for(const jt of[-1,1]){const Ot=pt(E,jt<0?mt+.045:Dt-.045,Ct-.02),de=pt(E,jt<0?mt+.19:Dt-.19,K-.16),Gt=r0(jt<0?Ot:de,jt<0?[de[0]-Ot[0],de[1]-Ot[1]]:[Ot[0]-de[0],Ot[1]-de[1]]),ae=Math.hypot(de[0]-Ot[0],de[1]-Ot[1]),be=r0(pt(Gt,ae,0),[-Gt.ax,-Gt.az]);for(const te of[Gt,be])Wr(a,te,0,ae,B+.015,Tt-.04,-.04,B+.86);ho(a,Gt,.01,ae-.01,-.005,.005,B+.015,Tt-.04)}}if(x.step){const jt=x.width/2+.08;ho(e,E,F-jt,F+jt,-.34,.02,yo-.01,B-.03),i.seed=Pu,ho(i,E,F-jt-.01,F+jt+.01,-.36,Ct+.05,B-.03,B+.006)}for(const jt of dt)c(E,jt,H&&jt>Math.min(...dt)-.2?K:0,yo+1.62);z===0&&Ar(e,pt(E,w-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function c(k,z,w,x){const P=pt(k,z,w-.115);ho(e,k,z-.03,z+.03,w-.08,w,x+.06,x+.12),ho(e,k,z-.045,z+.045,w-.015,w,x-.12,x+.2),Ar(e,P,x,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),i.seed=fi;for(let A=0;A<8;A++){const G=(A+.5)*Math.PI/4;i.obox(P[0]+Math.cos(G)*.0705,P[1]+Math.sin(G)*.0705,-Math.sin(G),Math.cos(G),.024,.008,x-.12,x+.1)}}function f(k){const z=r0(k.at,ch(k.turn??0)),w=yo,x=(A,G,j)=>{const[I,_]=pt(z,A,G);return new at(I,w+j,_)},P=(A,G,j,I)=>{const[_,E,T,R]=[A,G,j,I].map(q=>[q.x,q.y,q.z]);i.quad(_,E,T,R),i.quad(R,T,E,_)};if(k.kind==="dining-set"){const A=Ya.length/2,G=Ya.width/2;for(let I=0;I<7;I++){const _=-G+Ya.width*I/7+.0025,E=-G+Ya.width*(I+1)/7-.0025;i.seed=Iu+I*.05,ho(i,z,-A,A,_,E,w+.713,w+.74);const T=(R,q)=>x(R,q,.713).toArray();i.quad(T(-A,_),T(A,_),T(A,E),T(-A,E))}i.seed=di;for(const I of[-G+.09,G-.09])ho(i,z,-A+.05,A-.05,I-.02,I+.02,w+.66,w+.714);for(const I of[-A+.08,A-.08]){ho(i,z,I-.02,I+.02,-G+.09,G-.09,w+.66,w+.714);for(const _ of[-G+.09,G-.09])ho(i,z,I-.025,I+.025,_-.025,_+.025,w,w+.714)}const j=(k.seats??6)/2;for(const I of[-1,1])for(let _=0;_<j;_++){const E=(_-(j-1)/2)*.6,T=W=>I*(G+.06+W),R=.24,q=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let W=1;W<q.length;W++){const[C,N]=q[W-1],[V,B]=q[W];i.seed=z2,P(x(E-R+.02,T(C),N),x(E+R-.02,T(C),N),x(E+R-.02,T(V),B),x(E-R+.02,T(V),B)),i.seed=di;for(const F of[-R,R])Zt(i,x(E+F,T(C),N),x(E+F,T(V),B),.013)}i.seed=di,Zt(i,x(E-R,T(.56),.95),x(E+R,T(.56),.95),.013);for(const W of[-R,R])Zt(i,x(E+W,T(.02),0),x(E+W,T(.03),.64),.014),Zt(i,x(E+W,T(.5),0),x(E+W,T(.4),.42),.014),Zt(i,x(E+W,T(0),.64),x(E+W,T(.5),.66),.018)}}else if(k.kind==="wrapped-parasol"){i.seed=Au,ho(i,z,-.25,.25,-.25,.25,w,w+.09),ho(i,z,-.21,.21,-.21,.21,w+.09,w+.14),i.seed=z2;const A=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],G=18,j=([I,_],E)=>Array.from({length:G+1},(T,R)=>{const q=R*2*Math.PI/G,W=_*(1+.1*Math.sin(q*5+E*.5)+.05*Math.sin(q*3-E));return x(Math.cos(q)*W,Math.sin(q)*W,I)});for(let I=1;I<A.length;I++){const _=j(A[I-1],I-1),E=j(A[I],I);for(let T=0;T<G;T++)P(_[T+1],_[T],E[T],E[T+1])}}else if(k.kind==="chiminea"){const A=k.at;i.seed=hi,Ar(i,A,w,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),i.seed=fi;for(let E=0;E<3;E++){const T=E*2*Math.PI/3+.4;Zt(i,x(Math.cos(T)*.12,Math.sin(T)*.12,.25),x(Math.cos(T)*.24,Math.sin(T)*.24,0),.016)}const G=Ti.find(E=>E.kind==="dining-set").at,j=Math.hypot(G[0]-A[0],G[1]-A[1]),I=[(G[0]-A[0])/j,(G[1]-A[1])/j],_=r0([A[0]+I[0]*.205,A[1]+I[1]*.205],[-I[1],I[0]]);so(i,_,-.03,.03,Ss(0,w+.3,.2,.22,.09))}}function g(k){const z=k[0],w=k[k.length-1],x=k.map(A=>Yn(...A,...z,...w)),P=Math.max(...x);if(P>.015){const A=x.indexOf(P);return g(k.slice(0,A+1))+g(k.slice(A))}return`{
      vec2 a=vec2(${z.join(",")}), d=vec2(${w.join(",")})-a;
      vec2 q=wp.xz-a;
      toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)));
    }
`}const d=yo/cs.stair.risers,v=Ue({key:"gateway-lime",surface:`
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
    float under=riser ? 1.-smoothstep(0.,.032,${d-u}-foot) : 0.;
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
}`}),b=Ue({key:"gateway-stone",surface:`${bc}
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
    float toe=length(vec2(flight.x-${cs.stair.tread}*level/${d},max(abs(flight.y)-${cs.width/2},0.)));
    float pier=length(vec2(min(0.,flight.x-${Is.front+Is.r}),flight.y-${Is.across}))-${Is.r};
    toe=min(toe,pier);
    if(flight.y<0.) {
      ${ui(pn).map(g).join("")}
    } else {
      ${ui(O0).map(g).join("")}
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
}`}),M=Ue({key:"gateway-pieces",surface:`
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
}`}),S=(k,z,w,x=!0)=>{if(!z.idx.length)return;const P=new l0(z.build(),w);P.name="NP1-"+k,P.castShadow=x,P.receiveShadow=!0,o.add(P)};return S("paving",n,b,!1),S("soil",r,t.soilMound,!1),S("white",e,v),S("shutters",s,t.timberDark),S("doors",a,t.timberDark),S("glass",h,t.glass,!1),S("pieces",i,M),o}const aa=(t,o,e,n)=>[[t,e],[o,e],[o,n],[t,n]],Wa=(t,o)=>{const[e,n]=we(t.frame,...o);return Math.abs(n)<.05&&e>-.4&&e<t.length+.05};function ui(t){const o=[],e=t.edges.map((a,h)=>a.kind==="face"&&!t.openings.some(i=>i.edge===h)),n=e.length,r=e.findIndex((a,h)=>a&&!e[(h+n-1)%n]);let s=!1;for(let a=0;a<n;a++){const h=(r+a)%n;if(!e[h]){s=!1;continue}const{a:i,b:p}=Ki(t,h);s||o.push([i]),o[o.length-1].push(p),s=!0}return o}const Fi=.026,Vh=46,Vn=Vh*Fi/2;function Gu(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const r=new K1(e);r.colorSpace=nl;const s=rc(r,new ge(.95,.94,.89),"W1-letters"),a=[],h=[],i=[];let p=13.21,u=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){p-=.09;continue}n.fillText(c,(u+.5)*116,149,88),o("ironBlack",p-.04,p+.04,.97,.991,1.976,2.15);for(const[g,d]of[[0,1],[1,1],[0,0],[1,0]])a.push(...F0(h0(p+(.5-g)*.079,.968,2.063+(d-.5)*.167))),h.push((u+g)*116/1536,d);const f=u*4;i.push(f,f+2,f+1,f+2,f+3,f+1),p-=.085,u++}const m=new uo;m.setAttribute("position",new P0(a,3)),m.setAttribute("uv",new P0(h,2)),m.setAttribute("aSeed",new P0(new Array(a.length/3).fill(0),1)),m.setIndex(i),m.computeVertexNormals(),s.side=jo;const l=new l0(m,s);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function Tu(t,o,e,n){const r=e("ironBlack"),s=e("ironGreen");function a(p,u,m,l){const c=l/2;o("lanternPane",p-c*.82,p+c*.82,u-c*.82,u+c*.82,m,m+l*1.32);for(const g of[-1,1])for(const d of[-1,1]){const v=h0(p+g*c*.78,u+d*c*.78,m),b=h0(p+g*c,u+d*c,m+l*1.35);Zt(r,v,b,.01),Zt(r,b,h0(p,u,m+l*1.87),.018)}o("ironBlack",p-c*.86,p+c*.86,u-c*.86,u+c*.86,m-.014,m+.014),o("ironBlack",p-c*1.15,p+c*1.15,u-c*1.15,u+c*1.15,m+l*1.31,m+l*1.36);const f=(g,d,v)=>F0(h0(p+(g===0||g===3?-d:d),u+(g<2?-d:d),m+l*v));for(let g=0;g<4;g++){const d=(g+1)%4;r.quad(f(d,c*1.15,1.36),f(g,c*1.15,1.36),f(g,.018,1.86),f(d,.018,1.86))}Zt(r,h0(p,u,m+l*1.72),h0(p,u,m+l*2.07),.035,.012)}function h(p,u,m,l,c){const f=p-m/2,g=p+m/2;o("painted",f-.055,g+.055,u-.19,u+.08,l-.19,l),o("terracotta",f-.05,g+.05,u-.205,u+.12,l,l+.032),o("painted",f-.07,g+.07,u-.18,u+.08,c,c+.085),o("painted",f-.105,g+.105,u-.21,u+.04,c+.085,c+.14);const d=Math.round(m/.109);for(let v=0;v<=d;v++){const b=f+v*m/d;o("ironGreen",b-.009,b+.009,u-.169,u-.15,l+.03,c)}for(const v of[l+.08,l+.48,l+.56,c-.55,c-.47,c-.04]){o("ironGreen",f-.012,g+.012,u-.178,u-.153,v,v+.021);for(const b of[f,g])o("ironGreen",b-.011,b+.011,u-.16,u+.06,v,v+.021)}}n.forEach(({s:p,face:u,width:m,sill:l,head:c},f)=>{if(f)for(const d of[-1,1]){const v=p+d*m*.25;o("timberBench",v-m*.245,v+m*.245,u+.077,u+.122,l,c);for(const b of[-1,1]){const M=v+b*(m*.25-.032);o("timberDark",M-.029,M+.029,u+.047,u+.079,l,c)}for(let b=l+.09;b<c-.05;b+=.055)o("timberDark",v-m*.25+.061,v+m*.25-.061,u+.064,u+.08,b,b+.043)}if(!f){o("timberBench",p-.405,p+.405,u+.092,u+.122,l,c),o("timber",p-.322,p+.322,u+.07,u+.092,l+.092,c-.1),o("timberBench",p-.295,p+.295,u+.062,u+.07,l+.123,c-.128);for(const v of[-1,1]){const b=p+v*.37;o("timberDark",b-.036,b+.036,u+.035,u+.1,l,c)}for(let v=0;v<48;v++){const b=p-.48+v*.02;o("painted",b,b+.02,u-.064,u+.014,l-.15-.045*Math.sin(Math.PI*(v%12)/12),l)}o("terracotta",p-.5,p+.5,u-.052,u+.119,l-.044,l+.011);for(const v of[-1,1]){const b=p+v*(m/2+.055);o("painted",b-.055,b+.055,u-.047,u+.02,l-.14,c+.043)}const d=[[p-Vn,c]];for(let v=0;v<Vh;v++){const b=v*Fi-Vn,M=p+((v+1)*Fi-Vn),S=2.59+.122*Math.cos(5.1*b);d.push([p+b,S],[M,S]),o("painted",p+b,M,.804,1.32,S-.006,S+.065),o("coping",p+b,M,.846,.99,S-.043,S-.005)}d.push([p+Vn,c]),so(e("stucco"),Vs,.985,1.26,d);return}o("stucco",p-m/2,p+m/2,u,u+.047,l,l+.49),o("stucco",p-m/2,p+m/2,u,u+.047,c-.23,c),o("terracotta",p-m/2,p+m/2,u-.02,u+.06,l+.49,l+.515),o("stucco",p-m/2-.035,p+m/2+.035,u-.148,u+.005,0,l-.19),o("painted",p-m/2-.05,p+m/2+.05,u-.175,u-.14,0,.756),h(p,u,m,l,c),o("timberDark",p-.48,p+.48,u-.011,u+.025,4.18,5.54),h(p,u,.96,4.18,5.54);const g=p+.99;o("ironBlack",g-.05,g+.05,u-.045,u+.02,2.42,2.86),Zt(r,h0(g,u,2.56),h0(g,u-.45,2.56),.017);for(let d=0;d<22;d++){const v=b=>h0(g,u-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));Zt(r,v(d*.237),v((d+1)*.237),.008)}for(const d of[.093,.303]){const v=b=>h0(g,u-d+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)Zt(r,v(.3*b),v(.3*(b+1)),.006)}a(g,u-.44,2.565,.225)}),Gu(t,o);for(const[p,u,m]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",p,u,m-.032,m,3.52,3.6),o("stucco",p,u,m-.12,1.93,6.23,6.36),o("coping",p,u,m-.19,m-.12,6.29,6.36);const l=Math.ceil((u-p)/.166);for(let c=0;c<l;c++){const f=p+(c+.5)*(u-p)/l;Zt(e("roof"),h0(f,m-.2,6.39),h0(f,1.95,6.54),.083,.071,10)}}Zt(e("painted"),h0(19.63,1.046,.59),h0(19.63,1.046,6.28),.044);for(const p of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,p,p+.029),Zt(s,h0(19.63,1.046,p),h0(19.63,1.046,p+.029),.05,.05,10);for(let p=0;p<30;p++){const u=-1.93+p*.031,m=2.02+.14*Math.sin(p*Math.PI/30);o("stucco",8.84,9.16,u,u+.031,1.97,m),o("painted",8.8,9.2,u,u+.031,m-.01,m+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Zt(s,h0(9.58,-1.88,1.05),h0(9.58,-1.88,3.58),.057,.034,10),Zt(s,h0(9.58,-1.88,1.05),h0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let p=0;p<=30;p++){const u=-.905+p*.0314;o("steel",10.046,10.152,u,u+.006,.577,.581)}for(let p=0;p<3;p++)for(let u=0;u<2;u++)o("ironBlack",10.11+p*.06,10.14+p*.06,-1.26+.11*u,-1.17+.11*u,.578,.581);function i(p,u,m,l,c,f){const g=(b,M)=>F0(h0(b,M,Ba(b)+f)),d=[g(u,l),g(u,c),g(m,c),g(m,l)];e(p).quad(d[0],d[1],d[2],d[3]);const v=f<=.005?f+.001:f-.0049;for(let b=0;b<4;b++){const M=d[b],S=d[(b+1)%4];e(p).quad([M[0],M[1]-v,M[2]],[S[0],S[1]-v,S[2]],S,M)}}i("ironBlack",8.51,8.89,-.514,-.124,.003),i("pot",8.52,8.88,-.503,-.137,.005);for(let p=0;p<19;p++)i("terracotta",8.535+.018*p,8.539+.018*p,-.49,-.15,.006);i("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[p,u,m,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=u-l/2,f=u+l/2,g=p-m/2,d=p+m/2;if(i("ironBlack",g,d,c,f,.003),i(p<15?"coping":"ironGreen",g+.012,d-.012,c+.012,f-.012,.005),p>15){for(let v=c+.025;v<f-.018;v+=.016)i("ironBlack",g+.018,d-.018,v,v+.005,.0065);if(p<29)for(let v=g+.025;v<d-.018;v+=.022)i("ironBlack",v,v+.004,c+.018,f-.018,.0075);for(const v of[-.019,.019])i("ironBlack",p-.01,p+.01,u+v-.015,u+v+.015,.009)}else i("ironBlack",p-.013,p+.013,u-.011,u+.011,.007)}}const S2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function ju(t,o){const e=new Ao;e.name="W1";const n=new Map;function r(f){return n.has(f)||n.set(f,new Ke),n.get(f)}const s=(f,g,d)=>{const[v,b]=f===yc?al(g):k0(f,g);return[v,d,b]},a=(f,g,d,v,b,M,S)=>{if(f==="coping"){No(r(f),[s(g,v,S),s(g,b,S),s(d,b,S),s(d,v,S)],S-M);return}const[k,z]=k0((g+d)/2,(v+b)/2);M>0&&r(f).quad(s(g,v,M),s(d,v,M),s(d,b,M),s(g,b,M)),r(f).obox(k,z,Vs.ax,Vs.az,d-g,b-v,M,S)};function h(f,g,d,v=!0){const b=new l0(g.build(),d);b.name=f,b.receiveShadow=!0,b.castShadow=v,e.add(b)}const i=new Ke;for(let f=1;f<Ja.length;f++){const[g,d]=Ja[f-1],[v,b]=Ja[f],M=f===4?1.12:1.03;i.quad(s(g,-M,d),s(g,M,d),s(v,M,b),s(v,-M,b));for(const S of[-1,1]){if(S<0&&g===10.1)continue;const k=M*S,z=[s(g,k,0),s(v,k,0),s(v,k,b),s(g,k,d)];S<0&&z.reverse(),r("stucco").quad(z[0],z[1],z[2],z[3])}}const p=r("stucco");i.quad(s(10.1,-1.5,.57),s(10.1,-1.03,.57),s(11.5,-1.03,.57),s(11.5,-1.5,.57)),p.quad(s(11.5,-1.5,0),s(10.1,-1.5,0),s(10.1,-1.5,.57),s(11.5,-1.5,.57));function u(f,g,d,v){p.quad(s(f,g,0),s(f,d,0),s(f,d,v),s(f,g,v))}u(2,-1.03,1.03,.85),u(11.5,-1.12,-1.5,.57),u(11.5,1.03,1.12,.57),h("W1-paving",i,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const g=f<0?-1.08:.99,d=g+.09,v=r("painted"),b=Ba(2)+.023,M=Ba(6.4)+.023;v.quad(s(2,g,b),s(2,d,b),s(6.4,d,M),s(6.4,g,M));for(const[S,k,z]of[[2,6.4,d],[6.4,2,g]])v.quad(s(S,z,0),s(k,z,0),s(k,z,Ba(k)+.023),s(S,z,Ba(S)+.023));v.quad(s(2,g,0),s(2,d,0),s(2,d,b),s(2,g,b)),v.quad(s(6.4,d,0),s(6.4,g,0),s(6.4,g,M),s(6.4,d,M))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const m=(f,g,d,v)=>({left:k0(f,g),right:k0(f,d),base:0,top:v});Sa(r("painted"),[m(11.5,-.99,-.91,.707),m(24.95,-.99,-.91,.707),m(25.78,-.878,-.758,.8)]),Sa(r("soil"),[m(11.5,-1.9,-.94,.69),m(24.95,-1.9,-.94,.69),m(25.78,-1.9,-.82,.69),m(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(f,g,d,v){const{s:b,face:M,width:S,sill:k,head:z}=S2[f],w=b-S/2,x=b+S/2,P=f===0?1.26:1.91;f===0?so(r("stucco"),Vs,M,P,[[g,0],[d,0],[d,v],[b+Vn,v],[b+Vn,z],[x,z],[x,k],[w,k],[w,z],[b-Vn,z],[b-Vn,v],[g,v]]):so(r("stucco"),Vs,M,P,[[g,0],[d,0],[d,v],[g,v]],[[[w,k],[x,k],[x,z],[w,z]]]),a("timberDark",w,x,M+.12,M+.18,k,z),f&&a("painted",g,d,M-.05,M,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new l0(new Lo(.48,1.05,Fn.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(Fn.x,Fn.soil/2,Fn.z),c.receiveShadow=!0,e.add(c),Tu(e,a,r,S2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var g;f instanceof l0&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((g=f.material.map)==null||g.dispose(),f.material.dispose()))})};for(const[f,g]of n)h("W1-"+f,g,t[f]);return e}const la=.051;function qu(t){const o=new Ao;o.name="Eva-steps",o.position.set(xs.ox,0,xs.oz),o.rotation.y=Math.atan2(-xs.az,xs.ax);const e=new Ke,n=new Ke,[r,s]=z0.across;z0.risers.forEach((i,p)=>{const u=z0.risers[p+1]??z0.end,m=.5*(p+1)/z0.risers.length,l=m-la;e.box(i,0,r,u,l,s),n.box(i,l,r,i+la,m,s),n.quad([i+la,l,r],[i+la,m,r],[u,m,r],[u,l,r]),n.quad([u,l,s],[u,m,s],[i+la,m,s],[i+la,l,s]),n.quad([u,l,r],[u,m,r],[u,m,s],[u,l,s])});function a(i,p,u){const m=(g,d)=>e.vertex([g,d,i],[0,0,u],g,d),l=m(0,0),c=m(p,0),f=m(p,.5*p/z0.end);e.tri(l,u>0?c:f,u>0?f:c)}a(-.64,z0.end,-1),a(r,z0.risers[0],1);for(const[i,p]of[[-1.05,-.64],[s,1.05]])e.quad([z0.end,0,i],[z0.end,0,p],[z0.end,.5,p],[z0.end,.5,i]);const h=Ue({key:"eva-stone",surface:`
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
}`});for(const i of[new l0(e.build(),t.painted),new l0(n.build(),h)])i.name=i.material===h?"Eva-stone":"Eva-risers",i.castShadow=i.receiveShadow=!0,o.add(i);return o}const fc=Si.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Du="elena-south-lawn-west-wall",En=(t,o)=>r0(t,[o[0]-t[0],o[1]-t[1]]),Rr=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function Gn(t){return(o,e,n,r,s,a,h)=>{const[i,p]=pt(t,(e+n)/2,(r+s)/2);o.obox(i,p,t.ax,t.az,Math.abs(n-e),Math.abs(s-r),a,h)}}function mi(t,o,e,n){for(let r=1;r<o.length;r++){const s=o[r-1],a=o[r];Gn(En(s,a))(t,-.012,Rr(s,a)+.012,-e/2,e/2,0,n)}}function Ir(t,o,e,n,r=!1,s=!1,a,h){const i=e/2,p=Math.min(.02,i*.68),u=o.map(([f,g])=>new L0(f,g)),m=[],l=(f,g,d=0,v=0)=>{const b=Mt(i,.06,v),M=Mt(p,.001,v),S=[];a!==void 0&&(d=Math.max(d,a-n));const k=(z,w,x,P)=>S.push(t.vertex([f.x-g.y*z,w>0?w+d:0,f.y+g.x*z],[-g.y*x,P,g.x*x],z,w));k(-b,0,-1,0);for(const z of[-1,1])for(let w=0;w<=5;w++){const x=(z<0?w:5-w)*Math.PI/10;k(z*(b-M+M*Math.cos(x)),n-M+M*Math.sin(x),z*Math.cos(x),Math.sin(x))}k(b,0,1,0),m.push(S)},c=u.length;if(u.forEach((f,g)=>{const d=f.clone().sub(u[(g+c-1)%c]).normalize(),v=u[(g+1)%c].clone().sub(f).normalize();if(!r&&(g===0||g===c-1)){if(l(f,g===0?v:d,s&&g===0?b0:0),s&&g===0){const z=we(g0,f.x,f.y)[0],w=v.x*g0.ax+v.y*g0.az;l(f.clone().addScaledVector(v,(Fo-z)/w),v,b0)}return}const b=Math.atan2(d.cross(v),d.dot(v));if(Math.abs(b)<.001){l(f,v);return}const M=i+.006,S=f.clone().addScaledVector(d,-M*Math.tan(Math.abs(b)/2)),k=S.clone().addScaledVector(new L0(-d.y,d.x),Math.sign(b)*M);for(let z=0;z<=10;z++){const w=b*z/10,x=S.clone().rotateAround(k,w),P=s&&g===1?b0*we(g0,x.x,x.y)[0]/Fo:0;l(x,new L0(Math.cos(d.angle()+w),Math.sin(d.angle()+w)),P)}}),h){const f=new L0(...h),g=u[c-1],d=g.clone().sub(u[c-2]).normalize(),v=f.clone().sub(g).dot(d),b=f.clone().sub(g).addScaledVector(d,-v);for(let M=1;M<=12;M++){const S=M/12,k=Os(0,1,S);l(g.clone().addScaledVector(d,v*S).addScaledVector(b,k),d,(.2-n)*k,k)}}r&&m.push(m[0]);for(let f=1;f<m.length;f++){const g=m[f-1],d=m[f];for(let v=1;v<g.length;v++)t.tri(g[v-1],g[v],d[v]),t.tri(g[v-1],d[v],d[v-1])}if(!r){const f=[m[0].slice().reverse()];h||f.push(m[m.length-1]);for(const g of f){const d=g.map(M=>t.pos.slice(M*3,M*3+3)),v=new at().subVectors(new at(...d[1]),new at(...d[0])).cross(new at().subVectors(new at(...d[d.length-1]),new at(...d[0]))).normalize(),b=d.map(M=>t.vertex(M,[v.x,v.y,v.z],0,M[1]));for(let M=2;M<b.length;M++)t.tri(b[0],b[M-1],b[M])}}}function Wu(t){const{s:o,o:e}=Cn.lamp,n=(s,a)=>pt(vo,o+s,e+a),r=(s,a,h=16,i=[0,0])=>{const p=a.map(([m,l])=>Array.from({length:h},(c,f)=>{const g=.081+(m-2.802)*.045/.333,d=(f+.5)*2*Math.PI/h,v=h===4?Math.SQRT2:1,[b,M]=n(l*v*Math.cos(d)+i[0]*g,l*v*Math.sin(d)+i[1]*g);return[b,m,M]})),u=(m,l)=>s.horizontal(p[m].map(([c,,f])=>[c,f]),a[m][0],l);u(0,!1);for(let m=1;m<p.length;m++)for(let l=0;l<h;l++){const c=(l+1)%h;s.quad(p[m-1][l],p[m][l],p[m][c],p[m-1][c])}u(p.length-1,!0)};r(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),r(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),r(t.glass,[[2.802,.081],[3.135,.126]],4);for(const s of[-1,1])for(const a of[-1,1])r(t.ironB,[[2.797,.008],[3.14,.009]],4,[s,a]);r(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),r(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function Lu(t,o,e,n,r){const s=new Ke;for(const Gt of fc)s.horizontal(Gt,.098);const a=new l0(s.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const h=new Ke;for(const Gt of Si.borders){const ae=Gt.id==="cervantes-elena-lawn-1-curb",be=ae?[fc[0][3],...Gt.points]:Gt.points;Ir(h,be,.106,.145,!1,ae)}const i=Si.regions.find(Gt=>Gt.id==="cervantes-lawn-door-path");t.terra.horizontal(i.ring,.006);for(const Gt of Ma.planters){if(Gt.id!=="elena-south-east-bed-house"){Ir(h,Gt.ring,Gt.wall,Gt.height,!0);continue}const ae=En(wa.pts[0],wa.pts[1]),be=-(wa.hw+.06),te=pt(ae,9.9,be),Ut=[pt(ae,Gt.s[1],be),Gt.ring[2],Gt.ring[3],Gt.ring[0],pt(ae,9.2,Gt.o[0])];Ir(h,Ut,Gt.wall,Gt.height,!1,!1,void 0,te)}const p=r0(U0.origin,U0.along),u=U0.steps[0],[m,l]=we(g0,...pt(p,u.width/2+.07,u.back)),c=.235,f=(U0.bed.height-c)*Fo/b0;Ir(h,[[5.02,.85],[f,.85],[m,.85],[m,l]].map(([Gt,ae])=>pt(g0,Gt,ae)),.14,c,!1,!0,U0.bed.height);const d=new l0(h.build(),o.lawnLime);d.name="elena-lawn-lime",d.receiveShadow=d.castShadow=!0,e.add(d);const v=(Gt,ae,be,te,Ut)=>{const Ie=Gn(Gt),ce=ae-be/2,Xt=ae+be/2,Ee=Math.sign(Ut);for(let De=0;De<10;De++){const Xe=ce+be*De/10;Ie(t.timberDark,Xe,Xe+be/10-.004,Ut,Ut+Ee*.033,.07,te)}for(const De of[ce-.09,Xt])Ie(t.painted,De,De+.09,Ut,Ut+Ee*.085,0,te+.12);Ie(t.painted,ce-.1,Xt+.1,Ut,Ut+Ee*.12,te,te+.12),Ie(t.terra,ce-.04,Xt+.04,Ut,Ut+Ee*.2,0,.1),Ie(t.ironB,Xt-.17,Xt-.08,Ut+Ee*.03,Ut+Ee*.094,1,1.046)};for(const Gt of Ur.walls.filter(ae=>ae.id.startsWith("elena-south-")))for(let ae=1;ae<Gt.points.length;ae++){const be=Gt.points[ae-1],te=Gt.points[ae],Ut=En(be,te),Ie=Rr(be,te),ce=Gt.thickness/2,Xt=Gn(Ut),Ee=Gt.id==="elena-south-mouth-patio-wall"&&ae===1,De=Ee?.765:0,Xe=Ee?.142:0;if(Ee&&Xt(t.painted,0,Ie,-ce,ce,0,Xe),Xt(t.painted,De,Ie,-ce,ce,Xe,Gt.height),Xt(t.painted,De-.025,Ie+.025,-ce-.03,ce+.03,Gt.height,Gt.height+.065),Ee){const Jt=ce+.03;t.painted.horizontal([pt(Ut,De-.025,-Jt),pt(Ut,Ie+.025,-Jt),pt(Ut,Ie+.025,Jt),pt(Ut,De-.025,Jt)],Gt.height,!1)}for(const Jt of Gt.doors){const[$t]=we(Ut,Jt.at[0],Jt.at[1]);$t>0&&$t<Ie&&v(Ut,$t,Jt.width,Jt.height,-ce)}for(const Jt of Cn.climbers.filter($t=>$t.wall===Gt.id&&$t.segment===ae-1)){const $t=Jt.side==="west"?1:-1;r.push({p:pt(Ut,Jt.from,$t*ce),q:pt(Ut,Jt.to,$t*ce),n:[$t*Ut.cx,$t*Ut.cz],top:Jt.height+.24,base:Jt.height*.46})}if(Gt.id===Du&&ae===1){const Jt=Cn.sign;[...Jt.plaques].reverse().forEach(($t,et)=>{const[kt,ut]=pt(Ut,Jt.from+Jt.plaqueWidth/2+et*(Jt.plaqueWidth+Jt.gap),-ce);n.push({x:kt,z:ut,y:Jt.y,nx:-Ut.cx,nz:-Ut.cz,text:$t,w:Jt.plaqueWidth,h:Jt.plaqueHeight,darkTiles:!0})})}}for(const Gt of Cn.facade){const ae=Gn(En(Gt.face[0],Gt.face[1]));for(const be of Gt.boxes)ae(t.painted,be.along[0],be.along[1],-be.out[1],-be.out[0],be.y[0],be.y[1])}const b=Ma.planters.find(Gt=>Gt.id==="elena-south-east-bed-mouth");t.coir.horizontal(b.ring,.108),Wu(t);const{wall:M,pergola:S,steps:k}=Qs,[z,w]=M.points,x=En(z,w);mi(t.painted,M.points,M.thickness,M.height),mi(t.painted,M.points,M.thickness+.05,.14),v(x,M.door.along,M.door.width,M.door.height,M.thickness/2);const[P,A]=S.points,G=En(P,A),j=Rr(P,A),I=Gn(G),_=S.depth/2,E=S.width/2;for(const Gt of[0,j])I(t.ironG,Gt-E/2,Gt+E/2,-.05,.05,0,S.height),I(t.ironG,Gt-E,Gt+E,-.08,.08,0,.18),I(t.painted,Gt-E,Gt+E,-_,_,S.height-.1,S.height+.04);const T=new dn;T.moveTo(-.1,0),T.quadraticCurveTo(j/2,.36,j+.1,0),T.lineTo(j+.1,.13),T.quadraticCurveTo(j/2,.49,-.1,.13),T.closePath();const R=new jn(T,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(G.az,G.ax));for(const Gt of[-_,0,_-.094]){const ae=new l0(R,o.painted),[be,te]=pt(G,0,Gt);ae.position.set(be,S.height,te),ae.castShadow=ae.receiveShadow=!0,e.add(ae)}for(let Gt=0;Gt<=12;Gt++){const ae=Gt/12,be=S.height+.105+.18*(1-(2*ae-1)**2);I(t.timberDark,ae*j-.022,ae*j+.022,-_-.06,_+.06,be,be+.05)}const q=Va.planter,W=Ni;mi(t.painted,[...W,W[0]],q.wall,q.height),t.coir.horizontal(W,q.height-.025);const C=Gn(er);C(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((Gt,ae)=>{const be=k.risers[ae+1]??k.end,te=hn*(ae+1)/k.count;C(t.painted,Gt,be,-.41,.41,0,te),C(t.terra,Gt+.065,be,-.39,.39,te,te+.004)});const N=Gn(xs),V=nn.gatewayAlong,B=nn.opening/2,F=.51+nn.height;for(const Gt of[-1,1]){N(t.painted,V-.15,V+.15,Gt*B,Gt*(B+nn.pierWidth),0,F);for(let ae=0;ae<=9;ae++){const be=V-.95+ae*.09;N(t.ironG,be-.01,be+.01,Gt*.816,Gt*.842,.54,F-.08)}for(const ae of[.54,.73,1.52,F-.3,F-.1])N(t.ironG,V-.97,V-.12,Gt*.807,Gt*.85,ae,ae+.03)}N(t.painted,V-.15,V+.15,-B-nn.pierWidth,B+nn.pierWidth,F,F+nn.headHeight),N(t.painted,V-.2,V+.2,-B-.33,B+.33,F+nn.headHeight,F+nn.headHeight+.07);const H=Va.gateway,[K,dt]=H.points,mt=En(K,dt),Dt=Gn(mt),Tt=En(Va.lane.from,Va.lane.to),Ct=-we(Tt,...K)[1]/(mt.ax*Tt.cx+mt.az*Tt.cz),[jt,Ot]=H.opening.map(Gt=>Ct+Gt),de=H.pier;Dt(t.painted,0,jt,-.125,.125,0,H.height),Dt(t.painted,Ot,Rr(K,dt),-.125,.125,0,H.height);for(const Gt of[jt-de.width,Ot])Dt(t.painted,Gt,Gt+de.width,-.37/2,de.depth/2,0,de.height);Dt(t.painted,jt,Ot,-.125,.125,H.height,de.height),Dt(t.painted,jt-.46,Ot+.46,-.23,.23,de.height,de.height+.1);for(let Gt=0;Gt<14;Gt++)Dt(t.ironB,Ot-.042,Ot,.11+Gt*.106,.126+Gt*.106,.05,1.95);for(const Gt of[.05,.88,1.92])Dt(t.ironB,Ot-.046,Ot,.11,1.51,Gt,Gt+.04)}const Ni=[...Va.planter.ring,...Qs.cap.ring.slice(1,-1).reverse()];function Ru(t){const o=i0+.3,e=i0+Y1+.12,n=za/2+.04;for(const{side:r,bays:s}of c1){const a=(h,i,p,u,m,l,c)=>{const[f,g]=pt(ke,(i+p)/2,r*(u+m)/2);h.obox(f,g,ke.ax,ke.az,p-i,m-u,l,c),l>0&&h.horizontal(E0(ke,i,p,r*u,r*m),l,!1)};for(const h of s)a(t.stucco,h-n-.005,h+n+.005,o-.005,e+.005,wn-.005,5.8),a(t.stucco,h-n-.005,h+n+.005,e-.06,e+.005,0,wn);a(t.stucco,.003,1.02,o-.005,i0+1.005,wn-.005,5.76),a(t.painted,-.32,.035,i0-.115,o+.018,0,.74),a(t.painted,-.33,.048,i0-.126,o+.028,.74,.776)}}const P2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],gi=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],Cu=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:P2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:P2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:gi},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:gi},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:gi}],Fu=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function Nu(t,o){const e=(n,[r,s])=>{const a=n.to[0]-n.from[0],h=n.to[1]-n.from[1],i=Math.hypot(a,h),p=((r-n.from[0])*a+(s-n.from[1])*h)/i;return p>-.05&&p<i+.05&&Math.abs((r-n.from[0])*h-(s-n.from[1])*a)/i<.12};return Cu.find(n=>e(n,t)&&e(n,o))}function Vu(t,o,e,n){const r=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),s=[(e.to[0]-e.from[0])/r,(e.to[1]-e.from[1])/r],a=s[0]*o.d[0]+s[1]*o.d[1]>0,h=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],i=d=>h+(a?d:-d),p=(d,v,b)=>[o.p[0]+o.d[0]*d+o.n[0]*v,b,o.p[1]+o.d[1]*d+o.n[1]*v],u=(d,v,b,M,S,k,z)=>{const[w,,x]=p((v+b)/2,(M+S)/2,0);d.obox(w,x,o.d[0],o.d[1],Math.abs(b-v),Math.abs(S-M),k,z)},m=(d,v,b,M=[])=>{const S=d.vertexCount,k=[v,...M].flat(),z=[o.n[0],0,o.n[1]];for(const[x,P]of k)d.vertex(p(x,b,P),z,x,P);const w=x=>x.map(([P,A])=>new L0(P,A));for(const[x,P,A]of Kn.triangulateShape(w(v),M.map(w))){const[G,j,I]=[k[x],k[P],k[A]];(j[0]-G[0])*(I[1]-G[1])-(j[1]-G[1])*(I[0]-G[0])>0?d.tri(S+x,S+A,S+P):d.tri(S+x,S+P,S+A)}},l=d=>Math.min(.24,d*.16),c=(d,v=0)=>{const b=i(d.u),M=d.width/2+v,S=l(d.width),k=[[b-M,d.y],[b+M,d.y]];for(let z=0;z<=14;z++){const w=1-z/7;k.push([b+w*M,d.top+v-S*w*w])}return k},f=d=>i(d)>=0&&i(d)<o.len,g=e.openings.filter(d=>i(d.u)-d.width/2>0&&i(d.u)+d.width/2<o.len);m(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,g.map(d=>c(d)));for(const d of g){const v=c(d),b=i(d.u),M=d.width/2,S=l(d.width);v.forEach(([w,x],P)=>{const[A,G]=v[(P+1)%v.length],j=[p(w,0,x),p(A,0,G),p(A,-.17,G),p(w,-.17,x)];t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])}),m(d.kind==="window"?t.glass:t.timberDark,v,-.17+.01);const k=w=>d.top-S*((w-b)/M)**2,z=-.17+.02;if(d.kind==="window"){u(t.timberDark,b-.03,b+.03,z,z+.03,d.y,d.top-.01);for(const w of[.28,.54,.8])u(t.timberDark,b-M,b+M,z,z+.025,d.y+(d.top-d.y)*w,d.y+(d.top-d.y)*w+.03);for(const w of[-1,1])u(t.timberDark,b+w*(M+.02)-.02,b+w*(M+.02)+.02,0,.42,d.y+.02,d.top-S),u(t.timberDark,b+w*(M-.03)-.03,b+w*(M-.03)+.03,z,z+.04,d.y,d.top-S);u(t.timberDark,b-M-.05,b+M+.05,0,.09,d.y-.06,d.y)}else{const w=d.width>1.4?4:2,x=d.width/w;for(let P=0;P<w;P++){const A=b-M+P*x+.012,G=A+x-.024,j=Math.min(k(A),k(G))-.03;for(const[I,_]of[[A,A+.055],[G-.055,G]])u(t.timber,I,_,z,z+.04,d.y+.02,j);for(const I of[d.y+.02,d.y+(j-d.y)*.46,j-.08])u(t.timber,A,G,z,z+.038,I,I+.08);if(d.kind==="door")for(const[I,_]of[[.12,.44],[.55,.94]])u(t.timber,A+.1,G-.1,z,z+.03,d.y+(j-d.y)*I,d.y+(j-d.y)*_);else for(let I=d.y+.13;I<j-.09;I+=.058)u(t.timber,A+.05,G-.05,z+.004,z+.03,I,I+.036)}d.y<.3&&u(t.timberDark,b+.03,b+.06,z+.04,z+.08,1.02,1.12),d.y<.3?u(t.terra,b-M,b+M,-.17,.02,0,d.y+.005):u(t.painted,b-M-.08,b+M+.08,0,.09,d.y-.07,d.y)}if(d.hood){const x=M+.3,P=Array.from({length:17},(A,G)=>{const j=2*G/16-1;return[b+j*x,d.top+.36-S*1.1*j*j]});for(let A=0;A<16;A++)for(const[G,j,I]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[_,E]=P[A],[T,R]=P[A+1],q=W=>{t.painted.quad(W[0],W[1],W[2],W[3]),t.painted.quad(W[3],W[2],W[1],W[0])};q([p(_,G,E+j),p(T,G,R+j),p(T,G,R+I),p(_,G,E+I)]),q([p(_,0,E+I),p(T,0,R+I),p(T,G,R+I),p(_,G,E+I)]),q([p(_,0,E+j),p(T,0,R+j),p(T,G,R+j),p(_,G,E+j)])}}if(d.rail){const w=d.y,x=M+.12;u(t.painted,b-x,b+x,0,.24,w-.09,w),u(t.ironB,b-x,b+x,.2,.23,w+.93,w+.96);for(let P=b-x;P<=b+x+.01;P+=.115)u(t.ironB,P-.007,P+.007,.208,.222,w,w+.93);for(const P of[-1,1])u(t.ironB,b+P*x-.01,b+P*x+.01,0,.23,w+.93,w+.96)}}if(e.bay&&f((e.bay.from+e.bay.to)/2)){const{from:d,to:v,top:b}=e.bay,[M,S]=[i(d),i(v)].sort((x,P)=>x-P),k=e.openings.find(x=>x.y<.3&&x.u>d&&x.u<v),z=[[M,0],[M,b],[S,b],[S,0]],w=c(k,.02).slice(2);m(t.stucco,[...z,[i(k.u)+k.width/2+.02,0],...w,[i(k.u)-k.width/2-.02,0]],.09);for(const x of[M,S])for(const P of[!1,!0]){const A=[p(x,0,0),p(x,.09,0),p(x,.09,b),p(x,0,b)];P&&A.reverse(),t.stucco.quad(A[0],A[1],A[2],A[3])}for(const[x,P,A]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])u(t.painted,M-x+.09,S+x-.09,0,x,b+P,b+A)}if(e.balcony&&f((e.balcony.from+e.balcony.to)/2)){const{from:d,to:v,floor:b,depth:M}=e.balcony,[S,k]=[i(d),i(v)].sort((E,T)=>E-T);u(t.timberDark,S,k,0,M,b-.1,b),u(t.painted,S-.04,k+.04,0,M+.05,b-.2,b-.1);const z=o.H-.42;for(const E of[S+.07,k-.07]){u(t.timberDark,E-.055,E+.055,M-.13,M-.02,b,z),Zt(t.timberDark,new at(...p(E,.01,b-.95)),new at(...p(E,M*.62,b-.2)),.05),u(t.timberDark,E-.03,E+.03,0,M-.1,b+.88,b+.94);for(let T=.1;T<M-.15;T+=.125)u(t.timberDark,E-.016,E+.016,T,T+.032,b,b+.88)}u(t.timberDark,S,k,M-.11,M-.04,b+.88,b+.94);for(let E=S+.17;E<k-.12;E+=.125)u(t.timberDark,E-.016,E+.016,M-.09,M-.058,b,b+.88);u(t.timberDark,S,k,M-.14,M,z,z+.14);const w=M+.3,x=z+.16,P=o.H+.02,A=Math.hypot(w,P-x),G=k-S+.3,j=[p(S-.15,w,x),p(k+.15,w,x)],I=[p(k+.15,0,P),p(S-.15,0,P)];t.roof.quadUV(j[1],j[0],I[1],I[0],[G,0],[0,0],[0,A],[G,A]),t.roof.quadUV(j[0],j[1],I[0],I[1],[0,0],[G,0],[G,A],[0,A]);const _=E=>[E[0],E[1]-.05,E[2]];t.soffit.quad(_(j[0]),_(j[1]),_(I[0]),_(I[1])),t.soffit.quad(_(I[1]),_(I[0]),_(j[1]),_(j[0])),u(t.eaveClay,S-.15,k+.15,w-.05,w+.03,x-.07,x+.05)}for(const[d,v]of e.lamps){if(!f(d))continue;const b=i(d);u(t.painted,b-.07,b+.07,0,.03,v-.02,v+.34),u(t.lantern,b-.055,b+.055,.04,.15,v+.03,v+.27);for(const k of[-1,1])for(const z of[.035,.145])u(t.painted,b+k*.06-.01,b+k*.06+.01,z,z+.018,v,v+.3);u(t.painted,b-.085,b+.085,.02,.18,v+.29,v+.33),u(t.painted,b-.075,b+.075,.025,.17,v-.02,v+.02);const[M,,S]=p(b,.1,0);n.push({x:M,y:v+.15,z:S,hanging:!1})}}function Bu(t,o,e,n){const r=Math.min(1,o),s=new H0,a=new at,h=new Or,i=new Es,p=new at,u=new ge;function m(q,W,C,N,V,B){const F=B();for(let H=0;H<5;H++){const K=H%2?-1:1,dt=C+(H<2?.38:H<4?.02:-.46),mt=W+K*(H<2?1.25:H<4?.59:.13);h.set(dt,mt,K*y(B,.12,.56),"YXZ");const Dt=N*y(B,.82,1.12)*(H===4?.78:1);s.compose(q,i.setFromEuler(h),a.set(1.16*Dt,Dt,Dt)),u.setRGB(.044+F*.048,.116+F*.056,.027+F*.01),t.add(s,u.multiplyScalar(V*(.74+.13*H)*y(B,.84,1.14)))}}const l=Yt(2459);for(const q of e.slice(-6,-4)){const W=q.getAttribute("position");for(let C=0;C<240*r;C++){p.fromBufferAttribute(W,Math.floor(l()*W.count));const[N,V]=we(ke,p.x,p.z),B=p.y-He;if(N>8.43||B<.62||Math.abs(V)<.57||Math.abs(V)>1.48)continue;const F=Fe.smoothstep(B,.73,1.26),H=Math.atan2(p.x-ke.ox-ke.ax*8.25-ke.cx*Math.sign(V),p.z-ke.oz-ke.az*8.25-ke.cz*Math.sign(V));m(p,H,1.45-.77*F,y(l,.058,.093),.46+.84*F,l)}}const{from:c,to:f}=lo.lane,g=r0(c,[f[0]-c[0],f[1]-c[1]]),d=Yt(2974),v=Math.atan2(-g.cx,-g.cz);for(let q=0;q<13;q++){const W=18.65+.1*q,C=Math.max(1.04,1.32-.341*(W-18.55)),[N,V]=pt(g,W,C);for(let B=0;B<9*r;B++){const F=.29+.345*((B*.618+d()*.23)%1),H=y(d,.105,.177)*(F>.56?.67:1),[K,dt]=pt(g,W+y(d,-.065,.065),C-H);n(N,Math.min(.32,F-.024),V,K,F,dt,.004,.0015);const mt=v+y(d,-.54,.54);m(p.set(K,F,dt),mt,1.88-1.78*F,y(d,.061,.087),.22+1.52*F,d),m(p.lerp(new at(N,Math.min(.32,F-.024),V),.25),mt+.68,1.34,.074,.23+.88*F,d)}}const b=Yt(297419),[M,S]=pt(g,19.85,1.04),k=Math.atan2(g.ax,g.az),z=new at(M,.265,S);for(let q=0;q<Math.ceil(32*Math.sqrt(r));q++){const W=(q*.618+b()*.14)%1,C=.255+.338*W,N=y(b,.89,1.005),V=y(b,19.936,19.98)-.045*W*W,[B,F]=pt(g,V,N);n(M,z.y,S,B,C,F,.005,.0017),m(p.set(B,C,F),k,1.46-.81*W,y(b,.071,.087),.67+.67*W,b),m(p.lerp(z,.32),v,1.26,.079,.53+.41*W,b)}const w=lo.walls.find(q=>q.id==="elena-north-patio-east"),x=w.doors[0],P=r0([qe.ox,qe.oz],[g.ax,g.az]),A=we(P,x.at[0],x.at[1])[0],G=(q,W,C)=>{const[N,V]=pt(P,A+q,-W);return new at(N,w.height+C,V)},j=(q,W,C)=>n(q.x,q.y,q.z,W.x,W.y,W.z,C,.65*C),I=Yt(297418),_=Yt(297436),E=[G(-.68,1.18,.43),G(-.21,1.13,.5),G(.27,1.17,.433),G(.65,1.15,.435),G(1.14,1.13,.245),G(1.58,1.14,.35),G(1.97,1.15,.23),G(2.41,1.13,.37)];j(G(1.27,1.17,-.19),E[4],.034);for(let q=1;q<E.length;q++){j(E[q-1],E[q],.022);for(let W=0;W<7;W++){const C=E[q-1].clone().lerp(E[q],(W+I())/7),N=q<=4,V=C.clone().addScaledVector(new at(g.ax,0,g.az),y(I,-.12,.12));V.y+=y(I,.035,.18);const B=V.clone().addScaledVector(new at(g.cx,0,g.cz),y(I,.08,.245));B.y=Math.max(w.height+(N?.435:.19),V.y+y(I,-.27,.18)),j(C,V,.009),j(V,B,.006);for(let F=0;F<Math.ceil(7*Math.sqrt(r));F++){p.copy(V).lerp(B,_());const H=Fe.smoothstep(p.y-w.height,.24,.69);m(p,v+Math.PI+y(_,-1.54,1.54),y(_,.78,1.99),y(_,.085,.118),.72+.9*H,_)}}}const T=Yt(297419),R=[G(-1.7,1.04,.391),G(-1.13,1.01,.46),G(-.73,1.04,.405),G(-.22,1.06,.42),G(.29,1.015,.401),G(.796,1.02,.39),G(.87,.98,.16),G(1.18,.96,.111),G(1.51,1.035,.189),G(1.94,.955,.12),G(2.22,.96,.192),G(2.53,1.028,.117)];j(E[4],R[7],.029);for(let q=1;q<R.length;q++){const W=R[q-1],C=R[q];j(W,C,.015);for(let N=0;N<7;N++){const V=W.clone().lerp(C,(N+.5)/7),[B]=we(P,V.x,V.z),F=B<A+.795,H=F?.38:.123,K=G(B-A+y(T,-.039,.039),y(T,.912,1.22),H+y(T,0,F?.125:.207));j(V,K,.007);for(let dt=0;dt<Math.ceil(5*Math.sqrt(r));dt++){p.copy(V).lerp(K,(dt+1)/5);const mt=Math.min(.093,(p.y-w.height-(F?.3:.055))*.8);m(p,v+Math.PI+y(T,-1.25,1.25),y(T,.61,2.21),mt,y(T,.75,1.4),T)}}}}function $u(t){const o=t.place,{trunk:e}=t,n=Math.sqrt(t.density),[r,s,a]=t.deckRow,h=[[r,a-.29],[r,a+.29],[s,a+.29],[s,a-.29]];i(Hu(h,2),.09,.82,Yt(31671),0,!0);function i(p,u,m,l,c,f=!1){const g=Yu(p,.17),d=g.length,v=9,b=.13,M=F=>{if(F>v-4){const K=(F-v+4)*Math.PI/6;return[m-b+Math.sin(K)*b,(1-Math.cos(K))*b]}const H=F/(v-3);return[u+(m-b-u)*H,.13*(1-Fe.smoothstep(H,0,.45))]},S=(F,H)=>{const[K,dt]=M(F),[mt,Dt]=g[H%d],[Tt,Ct]=Fr(g,H%d),jt=.024*Math.sin(mt*4.1+K*3.4)+.02*Math.sin(Dt*6.3-K*5)+.012*Math.sin((mt+Dt)*13+K*9);return new at(mt-Tt*(dt+jt),K+(F?jt*.8:0),Dt-Ct*(dt+jt))},k=[],z=(F,H,K)=>k.push(...F.toArray(),...H.toArray(),...K.toArray()),w=Cr(g)>0;for(let F=0;F<v-1;F++)for(let H=0;H<d;H++){const[K,dt,mt,Dt]=[S(F,H),S(F,H+1),S(F+1,H+1),S(F+1,H)];w?(z(K,mt,dt),z(K,Dt,mt)):(z(K,dt,mt),z(K,mt,Dt))}const x=g.map((F,H)=>S(v-1,H));for(const[F,H,K]of Kn.triangulateShape(x.map(dt=>new L0(dt.x,dt.z)),[]))(x[H].z-x[F].z)*(x[K].x-x[F].x)-(x[H].x-x[F].x)*(x[K].z-x[F].z)>0?z(x[F],x[H],x[K]):z(x[F],x[K],x[H]);const P=new uo;P.setAttribute("position",new P0(k,3)),P.computeVertexNormals();const A=P.clone(),G=A.getAttribute("position"),j=A.getAttribute("normal");for(let F=0;F<G.count;F++)G.setXYZ(F,G.getX(F)-j.getX(F)*.03,G.getY(F)-j.getY(F)*.03,G.getZ(F)-j.getZ(F)*.03);t.cores.push(A);const I=new ks,_=new at,E=new at,T=new at,R=new at,q=new at,W=new at,C=new H0,N=new ge;for(let F=0;F<k.length;F+=9){I.a.fromArray(k,F),I.b.fromArray(k,F+3),I.c.fromArray(k,F+6),I.getNormal(_);const H=Math.floor(I.getArea()*(f?180:720)*n+l());for(let K=0;K<H;K++){E.lerpVectors(I.a,I.b,l()).lerp(I.c,1-Math.sqrt(l())),T.set(0,1,0),Math.abs(_.y)>.9&&T.set(1,0,0),T.cross(_).normalize().applyAxisAngle(_,l()*Math.PI);const dt=Fe.smoothstep(E.y,u+.15,m),mt=l()<.1+.3*dt*(.4+_.y);N.setRGB(y(l,.045,.085),y(l,.13,.215),y(l,.03,.055)).multiplyScalar((.42+.42*dt+.12*c)*(.75+.5*Uu(E))),mt&&N.multiply(new ge(1.75,1.4,.95));for(const Dt of[-1,1]){R.copy(T).multiplyScalar(Dt).addScaledVector(_,y(l,.18,.75)),R.y+=y(l,-.45,.2)*(1-Math.abs(_.y)),R.normalize(),q.crossVectors(R,_).normalize().applyAxisAngle(R,y(l,-.6,.6)),C.makeBasis(q,R,W.crossVectors(q,R));const Tt=y(l,.045,.074)+y(l,.008,.032)*c;C.scale(W.set(Tt*1.15,Tt,Tt)).setPosition(E),t.hedge.add(C,N.clone().multiplyScalar(y(l,.8,1.2)))}}}for(let F=0;F<Math.abs(Cr(g))*26*n;F++){const H=Math.floor(l()*d),K=S(v-1,H),[dt,mt]=Fr(g,H),Dt=y(l,-.05,.5),Tt=y(l,.03,.11);for(let Ct=0;Ct<5;Ct++)o(t.hedge,K.x-dt*Dt,K.y+Tt*Ct/5,K.z-mt*Dt,y(l,-.9,.9),Ct*2.4+F,y(l,-.7,.7),y(l,.035,.06),new ge(.1,.2,.05).multiplyScalar(y(l,.6,1.1)))}const V=Ou(g,-.22);for(let F=0;F<d;F+=2){const[H,K]=V[F],[dt,mt]=g[(F+1)%d];e(H+y(l,-.04,.04),u-.12,K+y(l,-.04,.04),(H+dt)/2,u+y(l,.1,.24),(K+mt)/2,y(l,.008,.017),.005)}if(f)return;const B=Math.round(Cr(g)*(w?1:-1)*1.6);for(let F=0;F<B;F++){const H=Math.floor(l()*d),K=l()<.6,dt=S(K?v-1:v-4,H),[mt,Dt]=Fr(g,H),Tt=K?y(l,0,.35):-.03;for(let Ct=0;Ct<2;Ct++)o(t.flower,dt.x-mt*Tt,dt.y+(K?.035:0),dt.z-Dt*Tt,y(l,-.5,.5)+(K?-1.2:0),Math.atan2(mt,Dt),l()*6,y(l,.045,.062),new ge(.68,.018,.022))}}}const Uu=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),Cr=t=>t.reduce((o,[e,n],r)=>{const[s,a]=t[(r+1)%t.length];return o+e*a-s*n},0)/2;function Fr(t,o){const[e,n]=t[(o+t.length-1)%t.length],[r,s]=t[(o+1)%t.length],a=Math.hypot(r-e,s-n)||1,h=Cr(t)>0?1:-1;return[(s-n)/a*h,-(r-e)/a*h]}const Ou=(t,o)=>t.map(([e,n],r)=>{const[s,a]=Fr(t,r);return[e+s*o,n+a*o]});function Hu(t,o){for(let e=0;e<o;e++)t=t.flatMap(([n,r],s)=>{const[a,h]=t[(s+1)%t.length],i=Math.min(.25,.14/Math.hypot(a-n,h-r));return[[n+(a-n)*i,r+(h-r)*i],[a+(n-a)*i,h+(r-h)*i]]});return t}function Yu(t,o){const e=t.map(([i,p],u)=>{const[m,l]=t[(u+1)%t.length];return Math.hypot(m-i,l-p)}),n=e.reduce((i,p)=>i+p,0),r=Math.round(n/o),s=[];let a=0,h=0;for(let i=0;i<r;i++){const p=i*n/r;for(;h+e[a]<p;)h+=e[a++];const u=(p-h)/e[a],[m,l]=t[a],[c,f]=t[(a+1)%t.length];s.push([m+(c-m)*u,l+(f-l)*u])}return s}const Xu=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.15,14.3]]].map(t=>t.map(([o,e])=>pt(qe,o,e))),Bh=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function Zu(t,o,e=!1){const r=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=r;const a=s.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,r);const h=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let p=1;p<h;p++)a.beginPath(),a.moveTo(p/h*512,0),a.lineTo(p/h*512,r),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=r*.06,a.strokeRect(r*.07,r*.07,512-r*.14,r-r*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(r*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,r*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,r);let p=0;for(const u of t.split(" ")){const m=u.length*34;a.fillStyle="#14181e",a.fillRect(p,15,m,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(u,p+m/2,50,m-6),p+=m+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const p=512/t.length;a.clearRect(0,0,512,r),a.font="bold "+Math.round(r*.81)+"px Georgia, serif",[...t].forEach((u,m)=>{u!==" "&&(a.fillStyle="#181923",a.fillRect(m*p+1,0,p-2,r),a.fillStyle="#fffced",a.fillText(u,(m+.5)*p,r*.54,p-5))})}const i=new K1(s);return i.colorSpace=nl,i.anisotropy=4,i}function un(t,o=18){return new wc(t.map(([e,n])=>new L0(e,n)),o)}const pc=[-.57,-.834];function Ku(t,o,e){const n=(l,c,f,g,...d)=>{const v=new Ao;v.name=l,v.position.set(c,ul(c,f),f);for(const b of d)b.castShadow=b.receiveShadow=!0,v.add(b);o.add(v),e.push({x:c,z:f,r:g})},r=mo.bollards.find(l=>l.id==="np-bollard-east"),s=un([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),a=un([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(r.id,r.at[0]+.191,r.at[1],.12,new l0(s,t.ironGreen),new l0(a,t.ceramicWhite));const i=Bh.find(l=>l.id==="o13"),p=new Ke;for(let l=0;l<27;l++){const c=l*2*Math.PI/27,f=Math.sin(c),g=-Math.cos(c);p.seed=l/27,p.obox(.22*f,.22*g,-g,f,.039,.028,l%9===0?-.015:.16,.747)}const u=un([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),m=un([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",i.x+pc[0],i.z+pc[1],.24,new l0(p.build(),t.timberBench),new l0(u,t.ironBlack),new l0(m,t.steel))}function Ju(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Ke,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),r=o.vertex([0,.009,0],[0,1,0],0,0);let s=[];for(const[i,p,u]of t){const m=u*Math.PI/180,l=Array.from({length:e},(c,f)=>{const g=2*Math.PI*f/e,d=Math.cos(g),v=Math.sin(g),b=d*i/1e3,M=v*i/1e3;return o.vertex([b,p/1e3,M],[d*Math.sin(m),Math.cos(m),v*Math.sin(m)],b,M)});for(let c=0;c<e;c++){const f=(c+1)%e;s.length?(o.tri(s[c],l[c],l[f]),o.tri(s[c],l[f],s[f])):o.tri(n,l[c],l[f])}s=l}for(let i=0;i<e;i++)o.tri(r,s[(i+1)%e],s[i]);const a=Ue({key:"elena-lawn-cover",surface:`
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
}`}),h=new l0(o.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function Qu(t,o){const e=(u,m,l=t.painted)=>{const c=mo.furniture.find(g=>g.id===u),f=new l0(m.build(),l);f.name=u+(l===t.painted?"":"-canopy"),f.rotation.y=(c.turn??0)*Math.PI/180,f.position.set(c.at[0],Zn,c.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function n(u,m,l,c,f=!1){const g=l+c*.21;for(const d of[m-.21,m+.21]){for(const v of[g,l-c*.21])u.box(d-.015,0,v-.015,d+.015,v===g?.85:f?.62:.42,v+.015);f&&u.box(d-.02,.62,l-.23,d+.02,.66,l+.23)}u.box(m-.23,.42,l-.23,m+.23,.46,l+.23);for(let d=0;d<4;d++){const v=.515+.097*d;u.box(m-.225,v,g-.016,m+.225,v+.072,g+.016)}}const r=new Ke,s=new Ke;r.box(-.9,.725,-.45,.9,.755,.45);for(const u of[-1,1]){for(const m of[-.84,.84])r.box(m-.02,0,u*.39-.02,m+.02,.725,u*.39+.02);for(const m of[-.55,0,.55])n(r,m,u*.75,u)}n(s,0,0,1,!0),e("np-patio-dining-a",r),e("np-patio-armchair",s);const a=new Ke,h=new Ke;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const i=.79;for(let u=0;u<4;u++){const m=u*Math.PI/2,l=Math.cos(m),c=Math.sin(m),f=(g,d,v)=>[g*l-v*c,d,g*c+v*l];h.quad(f(-i,2.33,i),f(i,2.33,i),f(.03,2.77,.03),f(-.03,2.77,.03)),h.quad(f(-i,2.24,i),f(i,2.24,i),f(i,2.33,i),f(-i,2.33,i))}e("np-patio-parasol",a);const p=Ue({key:"np-patio-canvas",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",h,p)}function t4(t,o){const e=new Ao;e.name="props";const n=[],r=[];for(const M of o.signs){const S=M.h??(M.text.length<=3?.18:.22),k=new Hr(M.w,S),z=rc(Zu(M.text,M.w,M.darkTiles),new ge(.8,.8,.76),"sign-"+M.text.replace(/\s/g,"")),w=new l0(k,z);w.position.set(M.x+M.nx*.012,M.y,M.z+M.nz*.012),w.lookAt(M.x+M.nx,M.y,M.z+M.nz),e.add(w)}const s=un([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=un([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=un([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),i=un([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),p=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],u=un(p,32),m=u.getIndex().array,l=(p.length-1)*6,c=[],f=[];for(let M=0;M<m.length;M+=l){const S=M+l;c.push(...m.subarray(M,S-6)),f.push(...m.subarray(S-6,S))}u.setIndex(c.concat(f)),u.clearGroups(),u.addGroup(0,c.length,0),u.addGroup(c.length,f.length,1);const g=Ue({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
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
    }`}),d=(M,S,k,z,w="none",x=!1,P=0)=>{const A=P?new l0(u,[g,t.soil]):new l0(x?h:z?s:a,x?t.ceramicBlue:t.pot);P&&!z&&A.scale.set(.66,.64,.66),A.position.set(M,S+(P?.012*(z?1:.7):.03),k);const G=new l0(i,P?g:t.pot);G.position.set(M,S,k),G.scale.setScalar(z?1:.7),G.receiveShadow=!0,e.add(G),A.rotation.y=M*3.1,A.castShadow=!0,A.receiveShadow=!0,e.add(A);const j=z?.5:x?.55:.31;n.push({x:M,y:S+j+(P&&z?.47-P*.055:z?.45:.26),z:k,r:P&&z?.46:z?.48:.28,n:z?520:180,flower:w,hall:!!P}),r.push({x:M,z:k,r:z?.38:.25})};for(const M of[-1,1]){const[S,k]=pt(ke,8.25,M);d(S,He,k,!0,"none",!1,M)}const v=new Ke,b=new Ke;for(const[M,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,z]=pt(ke,M,S),w=(x,P,A,G,j,I,_)=>{const[E,T]=pt(ke,M+P,S+A);x.obox(E,T,ke.ax,ke.az,G,j,He+I,He+_)};w(v,0,0,.677,.395,0,.255),w(b,0,0,.636,.357,.255,.292);for(const x of[-1,1])w(v,x*.33,0,.04,.42,.255,.314),w(v,0,x*.19,.62,.04,.255,.314);r.push({x:k,z,r:.25}),n.push({x:k,y:He+.57,z,r:.28,n:180,flower:"none",hall:!0});for(let x=0;x<3;x++){const[P,A]=pt(ke,M+.24*x,S);n.push({x:P,y:He+.81+x*.23+(S>0?.12:0),z:A,r:.34+.03*x,n:235,hall:!0})}}for(const M of[new l0(v.build(),t.painted),new l0(b.build(),t.soil)])M.castShadow=M.receiveShadow=!0,M.name="elena-hedge-bed",e.add(M);for(const[M,S,k]of[[1.78,-N0+.35,!0],[1.68,N0-.35,!0],[5.6,-N0+.3,!1]]){const[z,w]=pt(po,M,S);d(z,b0,w,k,"none",!k)}for(const M of[-1,1]){const[S,k]=pt(to,is-1.72,M*.86);d(S,b0,k,!1,"red")}d(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),d(-146,0,47.6,!1,"red");{const M=new Ke,[S,k]=pt(po,5.75,N0-.28),z=po.ax,w=po.az;for(let P=-2;P<=2;P++)M.obox(S+po.cx*P*.082,k+po.cz*P*.082,z,w,1.5,.074,.42,.46);for(const P of[.55,.67,.79])M.obox(S+po.cx*.17,k+po.cz*.17,z,w,1.5,.045,P,P+.105);for(const P of[-.65,.65])M.obox(S+z*P,k+w*P,z,w,.06,.4,0,.42),M.obox(S+z*P+po.cx*.17,k+w*P+po.cz*.17,z,w,.05,.05,.42,.9);const x=new l0(M.build().translate(0,b0,0),t.timberBench);x.castShadow=!0,x.receiveShadow=!0,e.add(x),r.push({x:S+z*.5,z:k+w*.5,r:.35},{x:S-z*.5,z:k-w*.5,r:.35})}return Qu(t,e),e.add(Ju()),Ku(t,e,r),{group:e,balls:n,obstacles:r}}const Vi=.45;function e4(t){const o=t.lane==="cervantes"&&t.s>34.5&&t.s<46;if(!o&&t.width>=2*Vi)return;const e=new H0().makeBasis(new at(t.nz,0,-t.nx),new at(0,1,0),new at(t.nx,0,t.nz)).setPosition(t.x,0,t.z),n=e.clone().invert();if(o){const i=t.nx>0&&t.s>39;i&&e.setPosition(t.x-.12*t.nx,0,t.z-.12*t.nz);const p=u=>e.clone().scale(new at(1,1,(i?.38:.455)/u)).multiply(n);return{cover:p(.8),fan:p(1.1)}}const r=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-27.37)<.05?.16:0,s=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-10.05)<.05,a=s?.14:0;e.setPosition(t.x-t.nx*r/2-t.nz*a,0,t.z-t.nz*r/2+t.nx*a);const h=i=>e.clone().scale(new at(s?.62:1,1,(t.width-r)/(2*i))).multiply(n);return{cover:h(Vi),fan:h(1.02)}}function o4(t,o,e,n){const r=n?-.005:.08,s=new fa(1,12,6,0,Math.PI*2,0,Math.PI/2);return s.scale(Math.min(.6,t.width*.6),e,Vi),s.rotateY(Math.atan2(t.nx,t.nz)),s.translate(t.x,o+r,t.z),n?s.applyMatrix4(n.cover):s}class oo{constructor(o,e,n=!0){Ae(this,"mats",[]);Ae(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new sl(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,n){const r=[];if(e){const s=new Map;for(let a=0;a<this.mats.length;a++){const h=this.mats[a].elements,i=Math.floor(h[12]/e)+","+Math.floor(h[14]/e);let p=s.get(i);p||s.set(i,p=[]),p.push(a)}for(const a of s.values()){const h=this.geo.clone();h.setAttribute("aSeed",new B2(Float32Array.from(a,u=>u+1),1));const i=new oo(h,this.mat,this.cast);for(const u of a)i.mats.push(this.mats[u]),i.cols.push(this.cols[u]);h.computeBoundingSphere(),h.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const p=i.build(o);n&&s4(p,n),r.push(p)}}else{const s=this.build(o);s&&r.push(s)}return r}}const l1=new H0,Hn=new Zd;function s4(t,o){const e=t.geometry,n=e.index.count;e.setIndex([...e.index.array,...o]);const r=()=>e.setDrawRange(0,n);r(),t.onBeforeShadow=r,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const s=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const h=new at;t.onBeforeRender=(i,p,u)=>{if(l1.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),Hn.setFromProjectionMatrix(l1),!Hn.intersectsBox(s)){t.count=0;return}const m=t.boundingSphere;h.setFromMatrixPosition(u.matrixWorld),h.distanceToSquared(m.center)>(m.radius+4.5)**2?e.setDrawRange(n,o.length):r()}}function n4(t){const o=new Map,e=new jl,n=new at;for(const s of t){e.setFromBufferAttribute(s.getAttribute("position")),e.getCenter(n);const a=Math.floor(n.x/4),h=Math.floor(n.z/4),p=4*(Math.floor(a/2)*1024+Math.floor(h/2))+2*(a&1)+(h&1);let u=o.get(p);u||(u={box:new jl,pieces:[]},o.set(p,u)),u.box.union(e),u.pieces.push(s)}t.length=0;let r=0;return[...o.keys()].sort((s,a)=>s-a).map(s=>{const{box:a,pieces:h}=o.get(s),i=r;for(const p of h)t.push(p),r+=(p.index??p.getAttribute("position")).count;return{start:i,end:r,box:a.expandByScalar(.001)}})}function a4(t,o){const e=t.geometry,n=()=>e.setDrawRange(0,e.index.count);n(),t.onBeforeShadow=n,t.onAfterRender=n,t.onBeforeRender=(r,s,a)=>{l1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(t.matrixWorld),Hn.setFromProjectionMatrix(l1);let h=0,i=o.length-1;for(;h<=i&&!Hn.intersectsBox(o[h].box);)h++;if(h>i){e.setDrawRange(0,0);return}for(;i>h&&!Hn.intersectsBox(o[i].box);)i--;const p=o[h].start;e.setDrawRange(p,o[i].end-p)}}function r4(t,o,e){const n=t.geometry,r=n.index.count,s=n.getAttribute("position").array,a=(u,m)=>{const l=new uo;return l.setAttribute("position",new Yr(s.subarray(u,m),3)),l.computeBoundingSphere(),l.boundingSphere},h=a(0,o*3),i=a(o*3,s.length),p=()=>n.setDrawRange(0,r);p(),t.onBeforeShadow=p,t.onAfterRender=p,t.onBeforeRender=(u,m,l)=>{l1.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(t.matrixWorld),Hn.setFromProjectionMatrix(l1);const c=Hn.intersectsSphere(h)?0:e,f=Hn.intersectsSphere(i)?r:e;n.setDrawRange(c,f-c)}}function _r(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],r=[];for(const[h,i]of o)e.push(h,i,-Math.abs(h)*.35),n.push(h/t+.5,i),r.push(0,0,1);const s=[];for(let h=1;h<o.length-1;h++)s.push(0,h,h+1);const a=new uo;return a.setAttribute("position",new P0(e,3)),a.setAttribute("normal",new P0(r,3)),a.setAttribute("uv",new P0(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function vi(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],r=[];for(const[h,i]of e)n.push(h,i,-Math.abs(h)*o-i*i*.12),r.push(h/t+.5,i);const s=[];for(let h=1;h<e.length-1;h++)s.push(0,h,h+1);const a=new uo;return a.setAttribute("position",new P0(n,3)),a.setAttribute("uv",new P0(r,2)),a.setIndex(s),a.computeVertexNormals(),a}function c4(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[s,[a,h,i]]of n.entries())for(let p=0;p<=6;p++){const u=p/3-1,m=h*u+a*.19,l=a*(1-.15*u*u*a+.019*Math.sin(8*u)*a),c=i+a*(.066*u+.085*u*u+.033*Math.cos(9*u)*a);if(t.push(Math.cos(m)*l,c,Math.sin(m)*l),o.push(p/6,a),s&&p){const f=s*7+p;e.push(f-8,f-7,f,f-8,f,f-1)}}const r=new uo;return r.setAttribute("position",new P0(t,3)),r.setAttribute("uv",new P0(o,2)),r.setIndex(e),r.computeVertexNormals(),r}function wi(t=3){const o=[],e=[],n=[];for(let s=0;s<t;s++){const a=s/t*Math.PI*2,h=o.length/3,i=[[0,0,0]];for(let p=0;p<=6;p++){const u=(p/6-.5)*1.6,m=1-Math.abs(u)*.3,l=a+u*.55;i.push([Math.cos(l)*m,Math.sin(l)*m,.25+Math.abs(u)*.1])}for(const p of i)o.push(p[0],p[2],p[1]),e.push(.5+p[0]*.5,.5+p[1]*.5);for(let p=1;p<i.length-1;p++)n.push(h,h+p,h+p+1)}const r=new uo;return r.setAttribute("position",new P0(o,3)),r.setAttribute("uv",new P0(e,2)),r.setIndex(n),r.computeVertexNormals(),r}function i4(t=22,o=.75){const e=[],n=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let i=0;i<t;i++){const p=(i/(t-1)-.5)*Math.PI*1.25,u=Math.sin(p),m=Math.cos(p),l=o*(.94+.06*Math.cos(8.4*i)),c=e.length/3,f=d=>-d*d*(.14+.04*Math.sin(4*i))*(.6+Math.abs(p)),g=4;for(let d=0;d<=g;d++){const v=d/g,b=v*l,M=[.003,.021,.018,.014,.004][d],S=u*b,k=.55+m*b,z=f(v)+Math.abs(u)*.05*v;e.push(S-m*M,k+u*M,z,S,k,z+M*.52,S+m*M,k-u*M,z-M*.15),n.push(0,v,.5,v,1,v)}for(let d=0;d<g;d++)for(let v=0;v<2;v++){const b=c+d*3+v;r.push(b,b+1,b+4,b,b+4,b+3)}}const h=new uo;return h.setAttribute("position",new P0(e,3)),h.setAttribute("uv",new P0(n,2)),h.setIndex(r),h.computeVertexNormals(),h}function l4(t=2.6,o=34){const e=[],n=[],r=[],s=p=>new at(0,t*(.42*Math.sin(p*Math.PI*.62)-.3*p*p),-p*t),a=p=>s(Math.min(1,p+.01)).sub(s(Math.max(0,p-.01))).normalize();{const u=e.length/3;for(let m=0;m<=14;m++){const l=m/14,c=s(l),f=.035*(1-l*.8);e.push(c.x-f,c.y+.01,c.z,c.x+f,c.y+.01,c.z),n.push(.45,l,.55,l)}for(let m=0;m<14;m++){const l=u+m*2;r.push(l,l+1,l+3,l,l+3,l+2)}}const h=new at(0,1,0);for(let p=0;p<o;p++){const u=.1+p/o*.88,m=s(u),l=a(u);for(const c of[-1,1]){const f=(.7*Math.sin(Math.min(1,u*1.05+.08)*Math.PI)+.14)*(.9+.2*((p*7+(c>0?3:0))%5)/5),g=new at(c*.78,.3-u*.35,0).addScaledVector(l,.5).normalize(),d=e.length/3,v=3;for(let b=0;b<=v;b++){const M=b/v,S=m.clone().addScaledVector(g,f*M).addScaledVector(h,-.22*f*M*M),k=.042*(1-M*.75);e.push(S.x-l.x*k,S.y-l.y*k,S.z-l.z*k,S.x+l.x*k,S.y+l.y*k+.004,S.z+l.z*k),n.push(0,M,1,M)}for(let b=0;b<v;b++){const M=d+b*2;r.push(M,M+1,M+3,M,M+3,M+2)}}}const i=new uo;return i.setAttribute("position",new P0(e,3)),i.setAttribute("uv",new P0(n,2)),i.setIndex(r),i.computeVertexNormals(),i}function h4(){const t=[],o=[],e=[],n=a=>new at(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),r=new at(0,1,0);for(let a=0;a<6;a++){const h=a===5?.12:a%2?1:-1,i=n(.12+a*.176),p=new at(h*.85,.12,a===5?-1:-.55).normalize(),u=.3-.012*a,m=new at().crossVectors(p,r).normalize();for(let l=0;l<6;l++){const c=(l+1)/6,f=i.clone().addScaledVector(p,u*c).addScaledVector(r,-.17*c*c),g=.098*(1-.45*Math.abs(c-.45));for(const d of[-1,1]){const v=m.clone().multiplyScalar(d).addScaledVector(p,.35).addScaledVector(r,-.22).normalize(),b=p.clone().multiplyScalar(g*.24),M=t.length/3,S=f.clone().addScaledVector(v,g*.5),k=f.clone().addScaledVector(v,g);for(const z of[f,S.clone().add(b),k,S.clone().sub(b)])t.push(z.x,z.y,z.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(M,M+1,M+2,M,M+2,M+3)}}}const s=new uo;return s.setAttribute("position",new P0(t,3)),s.setAttribute("uv",new P0(o,2)),s.setIndex(e),s.computeVertexNormals(),s}const K0=new H0,Qo=new Es,Uo=new Or,Go=new at,J0=new at;function Me(t,o,e,n,r,s,a,h,i){Uo.set(r,s,a,"YXZ"),Qo.setFromEuler(Uo),Go.set(o,e,n),J0.set(h,h,h),K0.compose(Go,Qo,J0),t.add(K0,i)}function t0(t,o=0){return o===1?new ge(y(t,.04,.075),y(t,.12,.2),y(t,.03,.055)):o===2?new ge(y(t,.09,.15),y(t,.18,.27),y(t,.045,.08)):new ge(y(t,.05,.11),y(t,.15,.27),y(t,.03,.065))}function Wo(t){return new ge(y(t,.55,.78),y(t,.015,.05),y(t,.2,.36))}function d4(t,o,e,n,r=[]){var Il;const s=new Ao;s.name="foliage";const a=Yt(20261212),h=new oo(_r(),t.leaves),i=new oo(_r(.55),t.leaves),p=new oo(_r(.7),t.leaves),u=new oo(wi(3),t.bracts),m=new oo(wi(5),t.bracts,!1),l=new oo(i4(),t.fronds),c=new oo(l4(),t.fronds),f=new oo(vi(.16),t.fronds),g=new oo(h4(),t.leaves),d=new oo(vi(.05,.2),t.leaves,!1),v=[],b=[],M=new oo(wi(3),t.bracts,!1),S=new oo(_r(.5),t.bark,!1),k=new oo(vi(.035,.15),t.leaves,!0),z=Yt(4242),w=new Ke,x=[],P=[],A=[],G=[],j=[],I=[],_=Math.max(.3,e),E=_===.5;if(E)for(const D of[t.fronds,t.bark])D.defines={...D.defines,GATE_PLANT_AO:1};const T=(D,L,Z,J,Y,st,$,U,Q=x)=>{const X=Math.hypot(J-D,Y-L,st-Z),lt=new Lo(U,$,X,7,1,!0);lt.translate(0,X/2,0);const ht=new at(J-D,Y-L,st-Z).normalize();lt.applyQuaternion(new Es().setFromUnitVectors(new at(0,1,0),ht)),lt.translate(D,L,Z),Q.push(lt)},R=(D,L)=>.055*Math.sin(18*D.x+13*D.y+22*D.z+L),q=(D,L,Z,J,Y)=>{const st=new zs(J,J>.3?2:1),$=st.getAttribute("position");for(let U=0;U<$.count;U++){const Q=new at().fromBufferAttribute($,U),X=1+R(Q,D);$.setXYZ(U,Q.x*X,Q.y*X*Y,Q.z*X)}st.translate(D,L,Z),v.push(st)},W=(D,L,Z,J,Y,st,$=h,U=.09,Q,X=a)=>{q(D,L,Z,J*.94,.85);const lt=Math.round(Y*_);for(let ht=0;ht<lt;ht++){const nt=X()*2-1,ot=X()*Math.PI*2,O=J*(.79+.14*Math.cbrt(X())),tt=Math.sqrt(1-nt*nt)*Math.cos(ot),it=Math.sqrt(1-nt*nt)*Math.sin(ot),rt=D+tt*O,ct=L+nt*O*.85,ft=Z+it*O;if(!(ct<.02))if(Q&&X()<Q.frac)Me(Q.sc,rt,ct,ft,X()*6,X()*6,X()*6,Q.size*y(X,.7,1.3),Q.col());else{const vt=Math.atan2(tt,it);Me($,rt,ct,ft,Math.acos(Math.max(-1,Math.min(1,nt)))+y(X,-.5,.5),vt+y(X,-.6,.6),y(X,-.6,.6),U*y(X,.75,1.25),t0(X,st))}}};for(const D of r){const L=D.hall||D.retired?os([h.mats,h.cols,m.mats,m.cols,v]):void 0;W(D.x,D.y,D.z,D.r,Math.round(D.n*1.6),1,h,.092,D.flower==="red"?{col:()=>new ge(.72,y(a,.01,.05),.03),frac:.14,sc:m,size:.032}:void 0),L==null||L()}const C=Yt(2520),N=(D,L,Z,J,Y,st,$,U)=>{const Q=He+(J+Z)/2,[X,lt]=pt(ke,D,L),ht=He+Z+.04;T(X,He+(D===8.25?.43:.28),lt,X,ht,lt,.029,.019);for(const rt of[-1,1]){const[ct,ft]=pt(ke,D+Y*rt*.45,L+st*rt*.4);T(X,ht,lt,ct,Q,ft,.017,.007)}const nt=new zs(1,4),ot=nt.getAttribute("position"),O=rt=>Math.sign(rt)*Math.pow(Math.abs(rt),D===8.25?.72:.51);for(let rt=0;rt<ot.count;rt++){const ct=ot.getX(rt),ft=ot.getY(rt),vt=ot.getZ(rt),xt=Math.sin(ct*7+ft*6+vt*5+D*L),bt=D===8.25?1+.095*xt+.075*Math.cos(10*vt-5*ct+L)+.08*ft:1+.047*xt,[Et,yt]=pt(ke,D+O(ct)*Y*bt,L+$*ft+O(vt)*st*bt*(.94+.1*ft));ot.setXYZ(rt,Et,Q+(O(ft)*bt+$*vt*2)*(J-Z)/2,yt)}nt.computeVertexNormals(),v.push(nt);const tt=new at,it=new at;for(let rt=0;rt<U*_;rt++){const ct=Math.floor(C()*ot.count/3)*3;tt.fromBufferAttribute(ot,ct).lerp(it.fromBufferAttribute(ot,ct+1),C()),tt.lerp(it.fromBufferAttribute(ot,ct+2),C()**2);const ft=Math.atan2(tt.x-X,tt.z-lt)+y(C,-.85,.85),vt=Math.PI/2-(tt.y-Q)*1.8+y(C,-.7,.7),xt=Fe.smoothstep((tt.y-Q)/(J-Z),.11,.46),bt=t0(C,1).multiplyScalar(y(C,.55,1.22)+(tt.y-Q)*.45);D===8.25&&bt.multiplyScalar(.57+.23*xt),bt.multiply(new ge(.71+1.85*xt,.77+1.21*xt,.78+.24*xt)),Me(h,tt.x,tt.y,tt.z,vt,ft,C()*6.28,y(C,.055,rt%9===0?.19:.12),bt)}};N(8.25,-1,.49,1.36,.41,.42,-.065,1450),N(8.25,1,.47,1.16,.42,.47,.087,1450),N(9.55,-.91,.34,1.22,.72,.31,-.02,1300),N(10.08,.92,.35,1.37,.73,.37,.02,1550),N(11.15,-.93,.35,1.36,.73,.3,.015,1300),N(11.55,.94,.35,1.48,.68,.36,-.03,1500),Bu(i,_,v,T);const V=Yt(2202),[B,F]=pt(ke,9.66,-.94),H=He+1.99,[K,dt]=pt(ke,9.636,-.93);T(K,He+.28,dt,B,H,F,.055,.034);const mt=new Hr(1,1,1,9),Dt=mt.getAttribute("position");for(let D=0;D<Dt.count;D++){const L=Math.floor(D/2)/9;Dt.setXYZ(D,Dt.getX(D)*.043*(1-L**3),.26*L-1.06*L*L,.45*(1-(1-L)**2))}mt.computeVertexNormals();const Tt=new oo(mt,t.fronds),Ct=Yt(2519);for(let D=0;D<86;D++){const L=D%5===0,Z=L?y(Ct,-1.65,-1.16):y(Ct,-.41,.18),J=D*2.4,Y=y(Ct,-.42,.42),st=L?y(Ct,.39,.69):y(Ct,.7,1.14),U=-(ke.cx*Math.sin(J)+ke.cz*Math.cos(J))*(.45*Math.cos(Z)-.8*Math.sin(Z)),Q=(eo.hw-.97)/Math.max(.01,U);Me(Tt,B,H,F,Z,J,Y,Math.min(st,Q),t0(Ct,2).multiplyScalar(y(Ct,.32,1.02)))}for(let D=0;D<290;D++)V();for(const D of[-1,1]){const[L,Z]=pt(ke,D<0?11.15:11.55,D*.94),J=He+2.44;T(L,He+.25,Z,L,J,Z,.046,.025);for(let Y=0;Y<8;Y++){const st=Y===0,$=y(V,10,12.8),U=D*y(V,.23,1),Q=y(V,3.24,3.61),[X,lt]=st?pt(ke,D<0?10.48:11.06,D<0?-.17:.09):pt(ke,$,U),ht=st?D<0?3.5:3.38:Q;T(L,J,Z,X,ht,lt,.021,.006),W(X,ht,lt,y(V,.24,.43),240,2,h,.12,{col:()=>Wo(V),frac:.027,sc:u,size:.054},V)}}const jt=Yt(2521);for(const D of[-1,1]){const[L,Z]=pt(ke,D<0?11.15:11.55,D*.94),[J,Y]=pt(ke,D<0?10.35:10.83,D*.17),st=He+2.75;T(L,He+2.44,Z,J,st,Y,.018,.009);for(let $=0;$<7;$++){const U=.22+.13*$,Q=[L+(J-L)*U,st-.31*(1-U),Z+(Y-Z)*U],X=D<0?10.5:11,[lt,ht]=pt(ke,X+y(jt,-.32,.32),D*(.64-.79*U+y(jt,-.14,.14))),nt=y(jt,2.82,3.13);T(...Q,lt,nt,ht,.008,.002);for(let ot=0;ot<56*_;ot++){const O=y(jt,.18,1);Me(h,Q[0]+O*(lt-Q[0]),Q[1]+O*(nt-Q[1]),Q[2]+O*(ht-Q[2]),y(jt,.3,2.95),ot*2.4,jt()*6.28,y(jt,.068,.145),t0(jt,2).multiplyScalar(y(jt,.7,1.65)))}}}for(const D of[-1,1]){const L=zo.a0+(D<0?1.7:1.1),[Z,J]=pt(ke,L,D*(zo.path+.14)),Y=He+.49;T(Z,He,J,Z,Y,J,.032,.019);for(let st=0;st<5;st++){const[$,U]=pt(ke,L+y(V,-.35,.35),D*y(V,.5,1.02)),Q=Y+y(V,.08,D<0?.86:.49);T(Z,Y,J,$,Q,U,.014,.005),W($,Q,U,y(V,.18,.32),118,2,h,.115,void 0,V)}}const Ot=Yt(3164),{from:de,to:Gt}=lo.lane,ae=r0(Gt,[Gt[0]-de[0],Gt[1]-de[1]]),be=r0(de,[Gt[0]-de[0],Gt[1]-de[1]]),te=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Ut=[];for(const[D,[L,Z,J,Y]]of te.entries()){const[st,$]=pt(ae,-L,Z),U=J+y(Ot,-.04,.04);T(st,0,$,st,U,$,.078,.055);const Q=D===1||D===3;if(Q){Ut.push(new at(st,U,$));const X=new Gl(.055,7,-Math.PI/2);x.push(X.rotateX(-Math.PI/2).translate(st,U,$))}for(let X=0;X<19;X++){const lt=(X<6?.15:.66)+Ot()*.61,ht=Y*y(Ot,.64,1.04),nt=t0(Ot,2);Q&&nt.multiplyScalar(X<6?.71:.52),Me(l,st,U,$,-lt,2.4*X+D,.19*Math.sin(3*D+X),ht,nt)}}const Ie=Yt(28002967);for(const{x:D,y:L,z:Z}of Ut){const J=Ie()*Math.PI*2;for(let Y=0;Y<24;Y++){const st=Y/23,$=1.07+1.43*st+y(Ie,-.18,.18),U=J+2.4*Y+y(Ie,-.24,.24),Q=y(Ie,-.5,.5),X=y(Ie,.33,.435),lt=t0(Ie,2).multiplyScalar(y(Ie,.37,.65));lt.r*=1+.37*st,Me(l,D,L,Z,-$,U,Q,X,lt)}}const ce=2*cc.length*3*32;for(let D=0;D<ce*5;D++)Ot();const Xt=new Float32Array(f.geo.getAttribute("position").count);f.geo.setAttribute("aSeed",new Yr(Xt.fill(384),1));const Ee=ql.trees[0],[De,Xe]=Ee.point,Jt=os([h.mats,h.cols,v]);W(De,1.65,Xe,.65,820,1,h,.08),Jt(),j.push({x:De,z:Xe,r:.14});const $t=(D=!1)=>os([...[h,i,p,u,m,l,c,f,d,M,S,k].flatMap(L=>[L.mats,L.cols]),...D?[]:[j,I],v,b,x,A,G,w.idx]),et=r0(U0.origin,U0.along),kt=o.beds;let ut=!1,It=!1;for(let D=0;D<kt.length;D++){const L=kt[D];if(L.width<.3)continue;const[Z,J]=we(vo,L.x,L.z),Y=Z>.7&&Z<2.2&&J<0&&J>-1.55,[st,$]=we(ke,L.x,L.z),U=L.lane==="elena-north"&&(Math.abs(st+2.86)<.12&&Math.abs($)<2.42||L.nx<0&&Math.abs(L.s-23.85)<.1),[Q,X]=we(et,L.x,L.z),lt=L.lane==="cervantes"&&Math.abs(Q-.72)<.1&&Math.abs(X+.6)<.1,ht=L.lane==="cervantes"&&Math.abs(Q+1.08)<.1&&Math.abs(X+.6)<.1,nt=Math.abs(J+1.643)<.04,ot=L.lane==="cervantes"&&Math.abs(Z-1.44)<.04&&(nt||Math.abs(J+2.243)<.04),[O,tt]=we(g0,L.x,L.z),it=L.lane==="cervantes"&&O>-6.71&&O<-4.59&&Math.abs(tt-1.397)<.01;it&&(ut=!0);const rt=L.lane==="cervantes"&&O>-7.31&&O<-3.98&&Math.abs(tt+1.403)<.01;rt&&(It=!0);const ct=it||rt?os([v,h.mats,h.cols,p.mats,p.cols,m.mats,m.cols,f.mats,f.cols]):ot?os([v,h.mats,h.cols,m.mats,m.cols]):lt||ht?os([v,b,h.mats,h.cols,m.mats,m.cols]):U?$t(!0):L.lane==="cervantes"&&(Y||Ai(L.x,L.z))?$t():void 0,vt=L.lane==="cervantes"&&Math.abs(X+.6)<.1&&Q>-1.8&&Q<-1.4?os([v,b,h.mats,h.cols,m.mats,m.cols]):void 0,xt=L.lane==="elena-north"&&L.nx<0&&L.s>=19.6&&L.s<30,bt=e4(L),Et=xt||bt?{cores:v.length,soil:b.length,batches:[h,i,p,f,m,k].map(gt=>({batch:gt,first:gt.mats.length}))}:void 0,yt=kt[D-1];yt&&yt.lane===L.lane&&Math.hypot(yt.x-L.x,yt.z-L.z)<.9;const wt=Math.floor(L.s/6.5)+(L.nx>0?100:0),qt=Yt(wt*7919+L.lane.length*31)(),Wt=L.width;{const gt=Math.min(.42,Wt*.55),St=[new ge(.85,.8,.72),new ge(.75,.22,.42),new ge(.45,.3,.75),new ge(.9,.55,.08)][Math.floor(Yt(wt*31+7)()*4)];Wt>.8&&D%3===1&&W(L.x,.45,L.z,Math.min(.5,Wt*.4),180,0,h,.08),W(L.x,.18,L.z,gt,150,0,h,.07,{col:()=>St.clone().multiplyScalar(y(a,.8,1.1)),frac:.16,sc:m,size:.026})}{const gt=L.lane==="garden"?He:0,St=-L.nz,zt=L.nx;if(D%2===0&&Wt>.35){b.push(o4(L,gt,.2+.06*z(),bt));const Rt=Yt(D*977+wt)();if(Rt<.5){const Ht=Math.min(.62,Wt*.5)*y(z,.85,1.15);if(W(L.x,gt+.14+Ht*.75,L.z,Ht,560,0,h,.095,z()<.35?{col:()=>new ge(.9,.86,.8),frac:.06,sc:m,size:.02}:void 0,z),L.lane==="elena-north"&&L.nx<0&&Math.abs(L.s-29.25)<.1){const le=Yt(2461),ie=new at(0,1,0);for(let je=0;je<Math.round(560*Math.sqrt(_));je++){const Ve=y(le,-.63,1),Ze=le()*Math.PI*2,Pe=Math.sqrt(1-Ve*Ve),$e=new at(Pe*Math.cos(Ze),Ve,Pe*Math.sin(Ze)),s0=$e.clone().multiplyScalar(.94*Ht);s0.multiplyScalar(.94+R(s0,L.x));const d0=new at(L.x+s0.x,gt+.14+Ht*.75+.85*s0.y,L.z+s0.z);for(let c0=0;c0<4;c0++){const f0=Ze+2.4*c0,w0=$e.clone().add(new at(.71*Math.cos(f0),y(le,-.28,.68),.71*Math.sin(f0))).normalize();Qo.setFromUnitVectors(ie,w0).multiply(new Es().setFromAxisAngle(ie,le()*Math.PI)),J0.setScalar(y(le,.082,.132)),i.add(K0.compose(d0,Qo,J0),t0(le,1).multiplyScalar(y(le,.72,1.62)))}}}}else if(Rt<.72){const Ht=Rt>.56,le=Math.round(120*_);for(let ie=0;ie<le;ie++){const je=z()*Math.PI*2,Ve=Math.sqrt(z())*Math.min(.32,Wt*.4);let Ze=L.x+Math.cos(je)*Ve,Pe=L.z+Math.sin(je)*Ve;if(L.lane==="elena-north"&&Math.abs(st)<.3&&$>1.95&&$<2.6){const d0=Math.max(0,2.18-we(ke,Ze,Pe)[1]);Ze+=d0*ke.cx,Pe+=d0*ke.cz}const $e=y(z,.5,.9)*(1-Ve*.8),s0=new ge(y(z,.12,.2),y(z,.2,.28),y(z,.12,.18));Me(k,Ze,gt+.1,Pe,y(z,-.35,.35)+(Ve>.2?.2:0),z()*6.3,y(z,-.3,.3),$e,s0),Ht&&z()<.45&&Me(m,Ze+y(z,-.03,.03),gt+.1+$e*.95,Pe+y(z,-.03,.03),z()*6,z()*6,z()*6,.022,new ge(y(z,.32,.42),y(z,.2,.26),y(z,.62,.78)))}}else{const Ht=L.lane==="miguel-inner"&&L.s<9.5,le=16;for(let ie=0;ie<le;ie++){const je=ie/le*Math.PI*2+z()*.3,Ve=ie<5?y(z,.15,.4):y(z,.6,1.15),Ze=new ge(y(z,.17,.22),y(z,.26,.32),y(z,.22,.27));Me(f,L.x,gt+.16,L.z,Ht?-Ve*.44:-Ve,je,0,y(z,.75,1),Ze)}j.push({x:L.x,z:L.z,r:.3})}}const Bt=Math.round(y(z,2,6)*_);for(let Rt=0;Rt<Bt;Rt++){const Ht=Wt/2+.16+Math.pow(z(),2)*.4,le=y(z,-.35,.35),ie=L.x-L.nx*Ht+St*le,je=L.z-L.nz*Ht+zt*le;z()<.7?Me(M,ie,gt+.004,je,-Math.PI/2+y(z,-.2,.2),z()*6.3,0,y(z,.025,.04),Wo(z)):Me(S,ie,gt+.006,je,-Math.PI/2+y(z,-.25,.25),z()*6.3,0,y(z,.05,.08),new ge(y(z,.45,.6),y(z,.3,.4),y(z,.12,.18)))}}if(qt<.2){const gt=.75+.35*Yt(wt*13)(),St=new ts(.62,gt,Math.min(Wt,.95)*.9);St.lookAt(new at(L.nx,0,L.nz)),St.translate(L.x,gt/2,L.z),v.push(St);const zt=340;for(let Bt=0;Bt<zt*_;Bt++){const Rt=a(),Ht=y(a,-.3,.3),le=Math.min(Wt,.95)*.45,ie=Rt<.35?y(a,-le,le):(Rt<.7?-1:1)*(le-.002),je=L.x-L.nz*Ht+L.nx*ie,Ve=L.z+L.nx*Ht+L.nz*ie,Ze=Rt<.35?gt-.002:y(a,.05,gt);Me(i,je,Ze,Ve,y(a,-1.5,1.5),a()*6.3,y(a,-1,1),.065*y(a,.8,1.2),t0(a,1))}}else if(qt<.62){if(D%2===0){const gt=Math.min(.55,Wt*.55),St=qt<.52;W(L.x,gt*.95,L.z,gt,160,0,h,.07,St?{col:()=>new ge(y(a,.3,.4),y(a,.45,.55),y(a,.75,.9)),frac:.22,sc:m,size:.018}:{col:()=>new ge(.75,y(a,.02,.06),.04),frac:.08,sc:m,size:.025})}}else if(qt<.8){if(D%2===0){const gt=Math.round(16*_);for(let St=0;St<gt;St++){const zt=a()*Math.PI*2,Bt=y(a,.3,1.1);Me(p,L.x+y(a,-.2,.2),y(a,.05,.3),L.z+y(a,-.2,.2),-Bt,zt,0,y(a,.22,.38),t0(a,0))}}}else if(qt<.88&&D%6===0&&Wt>.6){for(let gt=0;gt<3;gt++){const St=gt/3*Math.PI*2+a(),zt=y(a,.38,.5);W(L.x+Math.cos(St)*.22,zt*.95+y(a,0,.25),L.z+Math.sin(St)*.22,zt,200,0,h,.075,{col:()=>new ge(.9,.86,.78),frac:.05,sc:m,size:.02})}j.push({x:L.x,z:L.z,r:.35})}else W(L.x,.18,L.z,.3,90,0,h,.07);if(Et){const{cover:gt,fan:St}=bt??(()=>{const zt=new H0().makeBasis(new at(be.ax,0,be.az),new at(0,1,0),new at(be.cx,0,be.cz)),Bt=zt.clone().setPosition(L.x,0,L.z).invert(),Rt=L.s<25,Ht=L.s<20?-1:L.s<24?1:0,[le,ie]=pt(be,L.s+Ht*.41,Rt?1.13:1.2),je=Ve=>zt.clone().setPosition(le,0,ie).scale(new at(Ht?.52:Rt?.82:1,1,Ve)).multiply(Bt);return{cover:je(Rt?.3:.4),fan:je(Rt?.21:.28)}})();for(const{batch:zt,first:Bt}of Et.batches)for(let Rt=Bt;Rt<zt.mats.length;Rt++)zt.mats[Rt].premultiply(zt===f?St:gt);for(let zt=Et.cores;zt<v.length;zt++)v[zt].applyMatrix4(gt);if(xt)for(let zt=Et.soil;zt<b.length;zt++)b[zt].applyMatrix4(gt)}if(vt){vt();const gt=Yt(25392463),St=Yt(24632539),zt=(Ze,Pe,$e)=>{const[s0,d0]=pt(et,Ze,Pe);return new at(s0,$e,d0)},Bt=new ts(2,2,2,12,9,6).toNonIndexed(),Rt=Bt.getAttribute("position"),Ht=new at,le=new at;for(let Ze=0;Ze<Rt.count;Ze++){Ht.fromBufferAttribute(Rt,Ze),le.copy(Ht).clampScalar(-.73,.73),Ht.sub(le).setLength(.27).add(le);const{x:Pe,y:$e,z:s0}=Ht,c0=.356+(1.125-.071*Pe+.029*Math.sin(6*Pe+2*s0)+.015*Math.sin(13*Pe-4*s0)-.356)*(.5+.5*$e),f0=Fe.smoothstep(c0,.51,.67),w0=-.872+.153*s0+f0*(.061*s0-.055+.013*Math.sin(8*Pe+5*$e)),D0=zt(-2.074+.49*Pe+.008*Math.sin(5*$e+3*s0),w0,c0);Rt.setXYZ(Ze,D0.x,D0.y,D0.z)}Bt.computeVertexNormals(),v.push(Bt);const ie=new ks,je=new at,Ve=new at;for(let Ze=0;Ze<Rt.count;Ze+=3){ie.setFromAttributeAndIndices(Rt,Ze,Ze+1,Ze+2).getNormal(je);const $e=-(je.x*et.cx+je.z*et.cz)<-.65?530:2450,s0=Math.floor(ie.getArea()*$e*Math.sqrt(_)+gt());for(let d0=0;d0<s0;d0++){if(Ve.lerpVectors(ie.a,ie.b,gt()).lerp(ie.c,1-Math.sqrt(gt())),Ve.y<.54)continue;const c0=t0(gt,1).multiplyScalar(y(gt,.78,1.52)+.43*je.y);c0.r*=1.45,c0.b*=.78;const f0=y(gt,.038,.067)*Fe.smoothstep(Ve.y,.53,.613);Me(i,Ve.x,Ve.y,Ve.z,y(gt,.25,2.7),gt()*6.28,gt()*6.28,f0,c0)}}for(const Ze of[-1.76,-1.974,-2.21,-2.406]){const Pe=zt(Ze,-.473,.369),$e=zt(Ze-.03,-.527,.908);T(Pe.x,Pe.y,Pe.z,$e.x,$e.y,$e.z,.014,.008);for(let s0=0;s0<5;s0++){const d0=zt(Ze+y(St,-.114,.106),y(St,-.639,-.412),y(St,1.102,1.316));T($e.x,$e.y,$e.z,d0.x,d0.y,d0.z,.006,.002);for(let c0=0;c0<40*_;c0++)Ve.lerpVectors($e,d0,Math.sqrt(St())),Me(h,Ve.x,Ve.y,Ve.z,y(St,.18,2.4),c0*2.4,St()*6.28,y(St,.045,.083),t0(St,2).multiplyScalar(y(St,.73,1.37)));if(s0%2===0)for(let c0=0;c0<5;c0++)Ve.lerpVectors($e,d0,y(St,.91,1)),Me(m,Ve.x,Ve.y,Ve.z,St()*3,c0*2.4,St()*6.28,y(St,.016,.026),new ge(.39,.51,.92))}}}if(ct==null||ct(),ot){const gt=Yt(nt?22652539:25392265),St=new zs(1,3),zt=St.getAttribute("position"),Bt=Pe=>Math.sign(Pe)*Math.pow(Math.abs(Pe),.69);for(let Pe=0;Pe<zt.count;Pe++){const $e=Bt(zt.getX(Pe)),s0=Bt(zt.getY(Pe)),d0=Bt(zt.getZ(Pe)),c0=.013*Math.sin(10*d0+4*$e)+.009*Math.cos(9*$e-3*d0),f0=(nt?.248-.094*d0:.435-.047*d0)+c0,w0=nt?-.122+d0*.198:d0*.368,D0=nt?-.012:.096,[X0,co]=pt(vo,Z+$e*((nt?.327:.389)+c0),J+w0);zt.setXYZ(Pe,X0,D0+(.5+.5*s0)*(f0-D0),co)}St.computeVertexNormals(),v.push(St);const Rt=new ks,Ht=new at,le=new at,ie=new at,je=new at,Ve=new at,Ze=new H0;for(let Pe=0;Pe<zt.count;Pe+=3){Rt.setFromAttributeAndIndices(zt,Pe,Pe+1,Pe+2).getNormal(Ht);const $e=-Ht.x*vo.ax-Ht.z*vo.az,s0=Math.floor(2350*Math.sqrt(_)*Rt.getArea()*Math.max(.12,$e,.88*Ht.y)+gt());for(let d0=0;d0<s0;d0++){if(le.lerpVectors(Rt.a,Rt.b,gt()).lerp(Rt.c,1-Math.sqrt(gt())),le.y<(nt?.124:.185))continue;ie.set(0,1,0),Math.abs(Ht.y)>.94&&ie.set(1,0,0),ie.cross(Ht).normalize().applyAxisAngle(Ht,gt()*6.28).addScaledVector(Ht,y(gt,.31,1.03)).normalize(),je.crossVectors(ie,Ht).normalize().applyAxisAngle(ie,y(gt,-.68,.68)),Ze.makeBasis(je,ie,Ve.crossVectors(je,ie));const c0=t0(gt,2).multiplyScalar(y(gt,1.05,1.93)+.55*Math.max(0,Ht.y));c0.r*=1.38,c0.b*=.71;const[,f0]=we(vo,le.x,le.z),w0=Math.min(y(gt,.048,.076),.82*(-1.53-f0));i.add(Ze.scale(Ve.set(1.18*w0,w0,w0)).setPosition(le),c0)}}}}if(ut){const D=Yt(24632539),L=new ts(2,2,2,22,8,6).toNonIndexed(),Z=L.getAttribute("position"),J=new at,Y=new at;for(let X=0;X<Z.count;X++){J.fromBufferAttribute(Z,X),Y.copy(J).clampScalar(-.73,.73),J.sub(Y).setLength(.27).add(Y);const{x:lt,y:ht,z:nt}=J,O=.36+(1.22-.032*lt+.047*Math.sin(6*lt+1.8*nt)+.026*Math.sin(14*lt-3*nt)-.36)*(.5+.5*ht),tt=Fe.smoothstep(O,.515,.695),it=1.172+.202*nt+tt*(.043*nt-.036+.018*Math.sin(9*lt+4*ht)),[rt,ct]=pt(g0,-5.55+1.285*lt,it);Z.setXYZ(X,rt,O,ct)}L.computeVertexNormals(),v.push(L);const st=new ks,$=new at;for(let X=0;X<Z.count;X+=3){st.setFromAttributeAndIndices(Z,X,X+1,X+2).getNormal($);const ht=-$.x*g0.cx-$.z*g0.cz<-.6?320:1900,nt=Math.floor(ht*st.getArea()*Math.sqrt(_)+D());for(let ot=0;ot<nt;ot++){if(J.lerpVectors(st.a,st.b,D()).lerp(st.c,1-Math.sqrt(D())),J.y<.528)continue;const O=t0(D,2).multiplyScalar(y(D,.63,1.31)+.26*$.y);O.b*=.76;const tt=y(D,.042,.074)*Fe.smoothstep(J.y,.52,.61);Me(i,J.x,J.y,J.z,y(D,.24,2.58),D()*6.28,D()*6.28,tt,O)}}const U=Yt(28002463),Q=Yt(24552463);for(const X of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[lt,ht]=pt(g0,X,1.56),[nt,ot]=pt(g0,X+.026,1.48);T(lt,.364,ht,nt,1.018,ot,.016,.009);for(let O=0;O<5;O++){const[tt,it]=pt(g0,X+y(U,-.145,.114),y(U,1.34,1.56)),rt=y(U,1.23,1.446);T(nt,1.018,ot,tt,rt,it,.006,.002);for(let ct=0;ct<Math.round(31*_);ct++){const ft=Math.sqrt(Q());Me(h,nt+ft*(tt-nt),1.018+ft*(rt-1.018),ot+ft*(it-ot),y(Q,.2,2.41),ct*2.4,Q()*6,y(Q,.041,.079),t0(Q,2))}if(O===1||O===4)for(let ct=0;ct<4;ct++)Me(m,tt,rt,it,U()*6,ct*2.4,U()*6,y(U,.014,.024),new ge(.37,.49,.85))}}}if(It){const D=Yt(24642265),L=Yt(25392464),Z=new ts(2,2,2,30,7,6).toNonIndexed(),J=Z.getAttribute("position"),Y=new at,st=new at,$=O=>.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<J.count;O++){Y.fromBufferAttribute(J,O),st.copy(Y).clampScalar(-.62,.62),Y.sub(st).setLength(.38).add(st);const{x:tt,y:it,z:rt}=Y,ct=-5.635+1.96*tt,ft=$(ct)+.041*Math.sin(8*ct+3*rt)+.019*Math.cos(13*ct-7*rt),vt=-.013+(.5+.5*it)*(ft+.013),xt=-1.363+.294*rt+.048*Math.sin(4*ct+it)+.023*Math.sin(10*ct+4*it)-.04*it*it,[bt,Et]=pt(g0,ct,xt);J.setXYZ(O,bt,vt,Et)}Z.computeVertexNormals(),v.push(Z);const U=new ks,Q=new at,X=new at,lt=new at,ht=new at,nt=new H0;for(let O=0;O<J.count;O+=3){U.setFromAttributeAndIndices(J,O,O+1,O+2).getNormal(Q);const tt=Q.x*g0.cx+Q.z*g0.cz,it=1730*Math.max(.125,tt,.86*Q.y),rt=Math.floor(U.getArea()*it*Math.sqrt(_)+L());for(let ct=0;ct<rt;ct++){if(Y.lerpVectors(U.a,U.b,L()).lerp(U.c,1-Math.sqrt(L())),Y.y<.128)continue;X.set(0,1,0),Math.abs(Q.y)>.94&&X.set(1,0,0),X.cross(Q).normalize().applyAxisAngle(Q,L()*6.28).addScaledVector(Q,y(L,.29,1.19)).normalize(),lt.crossVectors(X,Q).normalize().applyAxisAngle(X,y(L,-.68,.68)),nt.makeBasis(lt,X,ht.crossVectors(lt,X));const ft=y(L,.056,.092),vt=t0(L,2).multiplyScalar(y(L,.85,1.57)+.43*Q.y);vt.b*=.81,i.add(nt.scale(ht.set(1.18*ft,ft,ft)).setPosition(Y),vt)}}const ot=Yt(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[tt,it]=pt(g0,O,-1.402),[rt,ct]=pt(g0,O+.023,-1.264),ft=.67*$(O);T(tt,-.012,it,rt,ft,ct,.014,.008);for(let vt=0;vt<5;vt++){const xt=O+y(D,-.17,.16),[bt,Et]=pt(g0,xt,y(D,-1.325,-1.018)),yt=$(xt)+y(D,.02,.168);T(rt,ft,ct,bt,yt,Et,.006,.002);for(let wt=0;wt<Math.round(24*_);wt++){const qt=Math.sqrt(ot());Me(h,rt+qt*(bt-rt),ft+qt*(yt-ft),ct+qt*(Et-ct),y(ot,.18,2.24),wt*2.4,ot()*6,y(ot,.046,.085),t0(ot,2).multiplyScalar(y(ot,.91,1.57)))}if(vt===1||vt===4)for(let wt=0;wt<5;wt++)Me(m,bt,yt,Et,D()*6,wt*2.4,D()*6,y(D,.014,.025),new ge(.75,y(D,.059,.153),.034))}}}const Ft=(D,L=P,Z=!1)=>{const J=new Ws(D.map(([ht,nt,ot])=>{const[O,tt]=pt(ke,ht,nt);return new at(O,ot,tt)})),Y=J.getLength(),st=D.length*(Z?6:3),$=Z?32:10,U=new kn(J,st,1,$),Q=U.getAttribute("position"),X=U.getAttribute("normal"),lt=new at;for(let ht=0;ht<=st;ht++){const nt=ht/st;J.getPointAt(nt,lt);const ot=J.getUtoTmapping(nt,nt*Y)*(D.length-1),O=Math.min(D.length-2,Math.floor(ot)),tt=Fe.lerp(D[O][3],D[O+1][3],ot-O);for(let it=0;it<=$;it++){const rt=ht*($+1)+it,ct=2*Math.PI*it/$,ft=Z?.04*Math.sin(7*ct+4*nt+.32*Math.sin(18*nt))+.022*Math.cos(13*ct-5*nt)+.013*Math.sin(8*ct+61*nt):0,vt=tt*(1+.075*Math.sin(6*Math.PI*it/$+3*nt)+ft);Q.setXYZ(rt,lt.x+vt*X.getX(rt),lt.y+vt*X.getY(rt),lt.z+vt*X.getZ(rt))}}if(Z){U.computeVertexNormals();for(let ht=0;ht<=st;ht++){const nt=ht*($+1);lt.fromBufferAttribute(X,nt).add(new at().fromBufferAttribute(X,nt+$)).normalize();for(const ot of[nt,nt+$])X.setXYZ(ot,lt.x,lt.y,lt.z)}}return L.push(U),J},Lt=[],Nt=D=>Ft(D.map(([L,Z,J,Y])=>{const[st,$]=we(ke,De+L,Xe+Z);return[st,$,J,Y]}),Lt);Nt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const ne=[],Kt=(D,L,Z,J)=>{const Y=new zs(1,1),st=Y.getAttribute("position");for(let $=0;$<st.count;$++){const U=st.getX($),Q=st.getZ($),X=st.getY($),lt=J*(1+.08*Math.sin(5*U+3*Q+12*D)+.06*Math.cos(6*Q-4*X));st.setXYZ($,De+D+U*lt,Z+X*lt*1.25,Xe+L+Q*lt)}ne.push(Y),v.push(Y)};Kt(.013,.014,1.83,.175);const re=Yt(23422540);for(let D=0;D<7;D++){const L=D*2.4,Z=Math.sin(L),J=Math.cos(L);D<3&&Nt([[0,.006,.228,.028],[Z*.075,J*.075,.119,.026],[Z*.125,J*.125,.067,.009]]);const Y=y(re,1.42,1.68);Nt([[.014,.01,1.01+D*.018,.033],[Z*.148,J*.148,1.18+D*.024,.021],[Z*.32,J*.32,Y,.008]]),Kt(Z*.302,J*.302,Y+.106,.127+.01*Math.cos(3*L))}const oe=new zs(1,5).getAttribute("position");for(let D=0;D<oe.count;D++){const L=oe.getX(D),Z=oe.getY(D),J=oe.getZ(D),Y=.475+.024*Math.sin(10*L+4*J)+.017*Math.cos(13*J-7*Z)+.03*Z;oe.setXYZ(D,De+L*Y,1.71+Z*Y*.91,Xe+J*Y)}const pe=new ks,ue=new at,Be=new at,xe=Math.min(1,Math.sqrt(.5/_)),Qt=new at,We=new at;for(let D=0;D<Math.round(650*_);D++){const L=3*Math.floor(re()*oe.count/3);Qt.fromBufferAttribute(oe,L).lerp(We.fromBufferAttribute(oe,L+1),re()),Qt.lerp(We.fromBufferAttribute(oe,L+2),1-Math.sqrt(re()));const Z=Math.atan2(Qt.x-De,Qt.z-Xe),J=Math.acos(Fe.clamp((Qt.y-1.71)/.48,-1,1)),Y=Qt.clone().add(new at(Qt.x-De,Qt.y-1.71,Qt.z-Xe).normalize().multiplyScalar(y(re,.044,.103)));let st=1/0;for(const $ of ne){const U=$.getAttribute("position");for(let Q=0;Q<U.count;Q+=3){pe.setFromAttributeAndIndices(U,Q,Q+1,Q+2).closestPointToPoint(Y,ue);const X=ue.distanceToSquared(Y);X<st&&(st=X,Be.copy(ue))}}Y.sub(Be).clampLength(0,.142).add(Be),T(Be.x,Be.y,Be.z,Y.x,Y.y,Y.z,.0035,.0016,Lt);for(let $=0;$<4;$++){We.lerpVectors(Be,Y,($+1)/4);const U=t0(re,2).multiplyScalar(y(re,.61,1.44));U.r*=1.38,Me(h,We.x,We.y,We.z,J*.4+y(re,-1.02,1.02),Z+y(re,-1.1,1.1),re()*6.28,y(re,.056,.091)*xe,U)}}const e0=Yt(268623);for(const[D,L,Z,J]of[[24.11,1.095,.33,.155],[24.26,1.16,.4,.186],[24.42,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[Y,st]=pt(be,D,L);T(Y,0,st,Y,Z,st,.018,.008,P),W(Y,Z,st,J,155,1,i,.071,void 0,e0)}const Je=Yt(268625);for(let D=0;D<12;D++){const[L,Z]=pt(be,24.83+.2*D,y(Je,-1.24,-1.19));for(let J=0;J<24;J++){const Y=2.4*J+D,st=y(Je,-2.39,-1.68),$=Math.sin(Y)*be.cx+Math.cos(Y)*be.cz,U=y(Je,.39,.53)*(1-.29*Math.max(0,$)),Q=new ge(.24,.31,.088).multiplyScalar(y(Je,.65,1.36));Me(Tt,L,.01,Z,st,Y,y(Je,-.2,.2),U,Q)}}{const D=Yt(2538),L=Yt(2456),Z=Yt(24581),J=Yt(24582),Y=(Q,X,lt)=>{const ht=Q+y(Z,-.026,.026),nt=X?-2.522+y(L,-.01,.01):(Math.abs(ht)<.62?-3.207:-3.155)+y(Z,-.009,.011),[ot,O]=pt(ke,nt+.009*ht,ht),tt=X?y(D,.158,.177):y(D,.135,.235),it=X?tt*lt:.053+.086*lt;T(ot,0,O,ot,it,O,.012,.006,P);const rt=X?i:h,ct=rt.mats.length,ft=X?.58:.4,vt=X?.89:.84;W(ot,tt,O,X?y(L,.146,.162):.17,X?91:48,1,rt,.048,void 0,D);const xt=Math.atan2(ke.az,ke.ax);v[v.length-1].translate(-ot,-tt,-O).rotateY(xt).scale(ft,X?lt*.87:.34,vt).rotateY(-xt).translate(ot,it,O);const bt=[];for(const yt of[-1,1]){const wt=new at(ot,it*y(Z,.54,.81),O),qt=Math.min(y(Z,.131,.178),2.48-yt*ht),Wt=(zt,Bt,Rt)=>new at(ot+zt*ke.ax+yt*Bt*ke.cx,Rt,O+zt*ke.az+yt*Bt*ke.cz),gt=Wt(X?.058+yt*.015:yt*.023,qt*.53,it*y(Z,1.02,1.35)),St=Wt(X?.046:yt*.017,qt,it*y(Z,1.14,1.52));for(const zt of[new Tl(wt,gt),new Tl(gt,St)]){const{start:Bt,end:Rt}=zt;T(Bt.x,Bt.y,Bt.z,Rt.x,Rt.y,Rt.z,Bt===wt?.005:.003,Bt===wt?.003:.0013,P),bt.push(zt)}}const Et=new at;for(let yt=ct;yt<rt.mats.length;yt++){const wt=rt.mats[yt],qt=yt-ct;qt%9===8?Et.set(ot,it*y(J,.76,1),O):bt[qt%4].at(y(J,.08,1),Et),wt.setPosition(Et);const Wt=Math.min(X?1.03:1.2,Et.y/.066);wt.scale(Et.setScalar(Wt));const gt=Fe.smoothstep(wt.elements[13],it*.65,it*1.28);rt.cols[yt].multiplyScalar(.57+.82*gt),rt.cols[yt].r*=1.21+.55*gt}};for(let Q=0;Q<22;Q++){const X=2.39-Q*.226+y(L,-.016,.016),lt=Fe.smoothstep(Math.abs(X),.54,1.64);Y(X,!0,y(L,.15,.34)+.42*lt),Y(X,!1,y(L,.28,.62))}const st=Yt(22032),$=Yt(25381),U=new at;for(const[Q,X,lt]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[ht,nt]=pt(ke,y(st,-2.955,-2.84),.36+(X-.36)*.36),[ot,O]=pt(ke,Q,X);T(ht,0,nt,ot,lt,O,.014,.003,P);for(let tt=0;tt<6;tt++){const it=.38+tt*.101,rt=new at(ht+(ot-ht)*it,lt*it,nt+(O-nt)*it),ct=y(st,-.115,.095),ft=(tt%2?-1:1)*y(st,.085,.19),vt=rt.clone().add(new at(ct*ke.ax+ft*ke.cx,y(st,.075,.185),ct*ke.az+ft*ke.cz));T(rt.x,rt.y,rt.z,vt.x,vt.y,vt.z,.004,.0015,P);for(let xt=0;xt<Math.round(52*_);xt++){U.lerpVectors(rt,vt,y($,.17,1));const bt=t0($,2).multiplyScalar(y($,.53,1.14));bt.b*=1.29,Me(h,U.x,U.y,U.z,y($,.35,2.18),xt*2.4+tt,y($,-.65,.65),y($,.046,.093),bt)}}}}{((J,Y,st,$,U)=>{for(let Q=0;Q<U*_;Q++){const X=z()*Y,ht=(z()<.5?-1:1)*(st-.03-Math.pow(z(),3)*.4),nt=J.ox+J.ax*X+J.cx*ht,ot=J.oz+J.az*X+J.cz*ht;z()<.62?Me(M,nt,$+.006,ot,-Math.PI/2+y(z,-.45,.45),z()*6.3,y(z,-.3,.3),y(z,.04,.065),Wo(z).multiplyScalar(y(z,.85,1.25))):Me(S,nt,$+.012,ot,-Math.PI/2+y(z,-.6,.6),z()*6.3,y(z,-.6,.6),y(z,.07,.11),new ge(y(z,.42,.58),y(z,.28,.38),y(z,.1,.16)))}})(po,ls,N0,b0,64);const L=Yt(60613);((J,Y,st,$,U,Q)=>{for(let X=0;X<Q;X++){const lt=y(L,Y,st),nt=(X%2===0?-1:1)*($-y(L,.28,.8)),ot=Math.round(y(L,7,15));for(let O=0;O<ot;O++){const tt=Math.pow(L(),.7)*y(L,.16,.32),it=L()*Math.PI*2,rt=lt+Math.cos(it)*tt*1.6,ct=Math.max(-$+.22,Math.min($-.22,nt+Math.sin(it)*tt)),ft=J.ox+J.ax*rt+J.cx*ct,vt=J.oz+J.az*rt+J.cz*ct;if(L()<.72)Me(M,ft,U+.006+O*4e-4,vt,-Math.PI/2+y(L,-.3,.3),L()*6.3,y(L,-.25,.25),y(L,.075,.11),Wo(L).multiplyScalar(y(L,1,1.3)));else{const bt=L()<.5?new ge(y(L,.5,.62),y(L,.33,.42),y(L,.1,.15)):new ge(y(L,.32,.42),y(L,.2,.26),y(L,.08,.12));Me(S,ft,U+.02,vt,-Math.PI/2+y(L,-.7,.7),L()*6.3,y(L,-.9,.9),y(L,.11,.16),bt)}}}})(po,1,ls-.3,N0,b0,3)}const v0=[],se=()=>{if(!v0.length)return;const D=Yt(31702974),L=new at,Z=Math.atan2(-qe.ax,-qe.az);for(let J=0;J<Math.round(1888*_);J++){const[Y,st]=v0[J%v0.length];L.lerpVectors(Y,st,y(D,.06,1));const[$,U]=we(qe,L.x,L.z),Q=Math.min(.79+$,-.18-$,-U-.97),X=Math.min(y(D,.122,.202),.83*Q),lt=(D()<.21?new ge(.117,.17,.072):new ge(.057,.094,.053)).multiplyScalar(y(D,.72,1.56)),ht=Z+y(D,-1.3,1.3);Uo.set(y(D,.92,2.97),ht,y(D,-1.06,1.06),"YXZ"),J0.set(X*y(D,1.46,1.87),X,X),h.add(K0.compose(L,Qo.setFromEuler(Uo),J0),lt)}},ye=(D,L,Z)=>{const J=D<0,Y=Yt(J?2363:2974),st=Yt(J?29742363:23632974),$=(lt,ht,nt)=>{const[ot,O]=pt(qe,lt,D*ht);return new at(ot,nt,O)},U=[],Q=(lt,ht,nt,ot=0)=>{T(lt.x,lt.y,lt.z,ht.x,ht.y,ht.z,nt,nt*.72);for(let O=0;O<ot;O++){const tt=lt.clone().lerp(ht,(O+y(Y,.27,.99))/ot),[it,rt]=we(qe,tt.x,tt.z),ct=it>.301,ft=rt*D<1.048,vt=rt*D+y(Y,ft?-.185:-.121,.132),xt=!J&&tt.y<2.64&&!ft?Math.max(1.159,vt):vt,bt=it+y(Y,-.087,.104),Et=ct?tt.y-y(Y,.05,.151):ft?Math.max(lo.gateway.top+.155-.145*(xt/.98)**2,tt.y+y(Y,.036,.104)+.065*Math.sin(8*rt)**4):tt.y+y(Y,-.108,.143),yt=$(ct?y(Y,.32,.383):!J&&xt>1.19?Math.min(bt,-.03):bt,xt,Et);T(tt.x,tt.y,tt.z,yt.x,yt.y,yt.z,.0034,.0014),U.push([tt,yt,Y()<.4&&yt.y>2.25])}return ht};if(J){const lt=Q($(-.198,1.74,0),$(-.202,1.81,.52),.043),ht=Q(lt,$(-.216,1.762,.937),.031),nt=Q(ht,$(-.213,1.32,1.32),.021),ot=Q(nt,$(-.223,1.22,1.87),.013),O=Q(ot,$(-.152,1.31,2.285),.011),tt=Q(ht,$(-.224,1.914,1.56),.022),it=Q(tt,$(-.205,1.745,2.285),.013),rt=Yt(31702363),ct=(wt,qt,Wt)=>{const gt=Q(wt,$(y(rt,-.509,-.431),qt,Wt),.011);for(let St=0;St<8;St++){const zt=St*2.4+rt(),Bt=$(y(rt,-.611,-.376),Math.max(1.089,qt+y(rt,.184,.342)*Math.cos(zt)),Wt+y(rt,.174,.331)*Math.sin(zt)),Rt=wt.clone().lerp(gt,y(rt,.71,1));v0.push([Rt,Q(Rt,Bt,.005)])}};ct(nt,1.41,1.597),ct(ot,1.306,1.911),ct(O,1.772,2.134),ct(it,2.254,2.112),ct(tt,1.858,1.711),ct(tt,2.276,1.473),ct(tt,2.649,1.884),ct(ht,2.115,1.034);const ft=Q(lt,$(-.291,2.11,.753),.023),vt=Q(ft,$(-.32,2.387,1.052),.015),xt=Q(vt,$(-.244,2.566,1.665),.011);ct(vt,2.37,1.085),ct(xt,2.535,1.637),ct(it,2.034,1.927),ct(nt,1.706,1.551),Q(it,$(.05,1.376,2.37),.009,8),Q(it,$(.13,2.153,2.28),.008,7);const bt=Q(O,$(.064,1.128,2.62),.01,6),Et=Q(bt,$(.241,1.462,2.435),.008,6);Q(Et,$(.277,1.124,2.205),.006,7),Q(bt,$(-.021,1.345,2.712),.007,5);let yt=bt;for(const wt of[.932,.745,.556,.367,.178,-.011,-.2]){const qt=lo.gateway.top+.08-.145*(wt/.98)**2;yt=Q(yt,$(.187+.012*Math.sin(wt*6),wt,qt+.009),.009,3),wt===.745&&Q(yt,$(.383,.619,2.629),.004,3)}}else{const lt=Q($(-.191,1.43,0),$(-.192,1.356,.72),.023),ht=Q(lt,$(-.193,1.536,1.53),.018),nt=Q(ht,$(-.22,1.295,2.231),.013),ot=Q(nt,$(.005,1.16,2.555),.011,8);Q(ot,$(.091,1.167,2.353),.008,5),Q(ot,$(.015,1.576,2.68),.009,6);const O=Q(ot,$(.176,.924,2.516),.007,2),tt=Q(O,$(.197,.705,2.567),.006,3);Q(tt,$(.337,.34,2.65),.005,2),Q(nt,$(-.122,1.77,2.448),.008,6),Q(nt,$(.025,1.181,2.289),.007,6)}const X=new at;for(let lt=0;lt<L;lt++){const[ht,nt]=U[lt%U.length];X.lerpVectors(ht,nt,y(st,.195,1));const ot=t0(st,lt%5?1:2).multiplyScalar(y(st,.62,1.28)),[O,tt]=we(qe,X.x,X.z),it=Math.abs(tt)<1.106&&O<.329,rt=it?y(st,.66,1.257):y(st,.45,2.67);Me(h,X.x,X.y,X.z,rt,lt*2.4,y(st,-.39,.39),y(st,.059,it?.105:.128),ot)}for(let lt=0;lt<Z;lt++){const[ht,nt,ot]=U[lt%U.length],O=ot&&st()<(J?.67:.48);X.lerpVectors(ht,nt,y(st,O?.78:.68,1));const tt=O?new ge(y(st,.26,.55),y(st,.012,.04),y(st,.17,.38)):t0(st,1).multiplyScalar(y(st,.44,1));Me(u,X.x,X.y,X.z,st()*6,st()*6,st()*6,y(st,.021,O?.043:.05),tt)}},Ge=[];for(const D of o.climbers){const L=D.q[0]-D.p[0],Z=D.q[1]-D.p[1],J=Math.hypot(L,Z);if(J<1)continue;const Y=L/J,st=Z/J,[$,U]=ps(...D.p),Q=$>29&&$<29.6&&U<-1.7&&U>-2.1,X=D.p[0]===-184.28&&D.p[1]===9.32&&D.q[0]===-187.71&&D.q[1]===11.38;if(D.shadeHost){const ct=mo.climbers.find(St=>St.id==="np-bougainvillea-3"),[ft,vt]=ct.at,xt=(St,zt,Bt)=>new at(ft+Y*St+D.n[0]*Bt,zt,vt+st*St+D.n[1]*Bt),bt=(St,zt,Bt)=>T(St.x,St.y,St.z,zt.x,zt.y,zt.z,Bt,.8*Bt),Et=Yt(42205),yt=Yt(42204);let wt=xt(0,Zn-.05,.08);const qt=xt(-.04,1.04,.41);bt(wt,qt,.039),wt=qt;const Wt=ct.from,gt=19;for(let St=0;St<=gt;St++){const zt=St/gt,Bt=Wt+zt*(ct.height-Wt-.19),Rt=xt(.102*Math.sin(9*zt),Bt,.425+.028*Math.sin(19*zt));bt(wt,Rt,.037-.027*zt),wt=Rt;for(const Ht of[-1,1]){const le=Fe.smoothstep(Bt,3.69,4.15),ie=Ht<0?.52:.58,je=Fe.lerp(ie,ct.spread*.5-.11,le),Ve=y(Et,-.12,.18),Ze=xt(Ht*y(Et,.04,je*.57),Bt+Ve,.49);bt(Rt,Ze,.012);const Pe=Bt>3.7?.63:.23;for(let $e=0;$e<7;$e++){const s0=Math.min(.14+le*.15,ct.height-Bt-.03),d0=xt(Ht*y(Et,.02,je),Bt+y(Et,-.21,s0),y(Et,.49,.8));bt(Ze,d0,.005);const c0=Et()<Pe;for(let f0=0;f0<Math.ceil(14*_);f0++){const w0=f0%4===0?Rt.clone().lerp(Ze,yt()):Ze.clone().lerp(d0,yt());Me(h,w0.x,w0.y,w0.z,yt()*6,f0*2.4,yt()*6,y(yt,.082,.152),t0(yt,1)),c0&&f0%2===0&&(w0.lerp(d0,y(yt,.72,.97)),Me(u,w0.x,w0.y,w0.z,yt()*6,f0*2.4,yt()*6,y(yt,.041,.069),Wo(yt)))}}}}}const lt=D.shadeHost||X||$>8&&$<26.1&&Math.abs(U)<2.3||Q||D.hidden||ah(D.p,D.q)||Nh(D.p,D.q)==="traced"?$t():void 0,[ht,nt]=we(ke,...D.p),ot=Math.hypot(ht+3.384,nt-2.459)<.05&&Math.abs(J-17.1)<.05&&Math.abs(D.top-1.95)<.01,[O,tt]=we(vo,...D.p),it=Math.abs(O-1.205)<.02&&Math.abs(tt+1.261)<.02,rt=Math.max(1,Math.floor(J/3.2));for(let ct=0;ct<rt;ct++){if(a()>.8&&D.base===void 0)continue;const ft=(ct+.5)*(J/rt)+(D.base===void 0?y(a,-.6,.6):0),vt=D.base===void 0?y(a,1.4,2.6):J,xt=D.p[0]+Y*(D.stemAt??ft)+D.n[0]*.12,bt=D.p[1]+st*(D.stemAt??ft)+D.n[1]*.12;if(n(xt,bt,.05))continue;const Et=ot&&ct===0?$t():void 0,yt=D.top===2.42&&D.base===1.65&&Math.abs(we(qe,...D.p)[0]-.16)<.001,wt=h.mats.length,qt=u.mats.length,Wt=yt?os([x,h.mats,h.cols,u.mats,u.cols]):void 0,gt=0;T(xt-D.n[0]*.06,gt,bt-D.n[1]*.06,xt-D.n[0]*.04,D.top*.7,bt-D.n[1]*.04,.045,.028);for(let zt=0;zt<2;zt++){const Bt=y(a,-.5,.5);a(),T(xt-D.n[0]*.04,D.top*.45,bt-D.n[1]*.04,xt+Y*Bt-D.n[0]*.03,D.top-y(a,.3,.6),bt+st*Bt-D.n[1]*.03,.018,.01)}const St=Math.round(vt*62*_);for(let zt=0;zt<St;zt++){const Bt=y(a,-.5,.5)*vt,Rt=Math.pow(a(),.7),Ht=D.top+.2-Rt*(D.base===void 0?Math.min(2.4,D.top*.85):D.top-D.base)*(.55+.45*Math.cos(Bt*1.4));if(Ht<.25)continue;const le=.08+y(a,0,.3)*(1-Rt*.6)+(Ht>D.top-.25?y(a,-.35,.05):0),ie=y(a,.14,.26),je=a(),Ve=Math.round(y(a,14,26)),Ze=Wo(a);je<.25&&Ze.setRGB(y(a,.42,.55),y(a,.01,.03),y(a,.08,.14));for(let Pe=0;Pe<Ve+14;Pe++){const $e=y(a,-1,1)*ie,s0=y(a,-1,.6)*ie,d0=y(a,-.4,1)*ie;let c0=D.p[0]+Y*(ft+Bt+$e)+D.n[0]*(le+d0);const f0=Ht+s0;let w0=D.p[1]+st*(ft+Bt+$e)+D.n[1]*(le+d0);if(f0<.15||n(c0,w0,-.05)&&f0<2)continue;if(D.copingTop!==void 0&&f0<D.copingTop+.13){const X0=le+d0-.15,co=(Math.hypot(X0,.05)-X0)/2;c0+=D.n[0]*co,w0+=D.n[1]*co}const D0=it&&we(vo,c0,w0)[0]<1.99?os([h.mats,h.cols,u.mats,u.cols]):void 0;if(Pe<Ve){const X0=Ze.clone().multiplyScalar(y(a,.8,1.15));Me(u,c0,f0,w0,a()*6,a()*6,a()*6,y(a,.045,.07),X0)}else Me(h,c0,f0,w0,a()*6,a()*6,a()*6,y(a,.08,.12),t0(a,1));D0==null||D0()}}if(Wt){const zt=h.mats.length-wt,Bt=u.mats.length-qt;Wt(),ye(Math.sign(we(qe,...D.p)[1]),zt,Bt)}for(const zt of[1.2,2,2.8]){if(D.base!==void 0||zt>D.top-.15||zt<gt+.3)continue;const Bt=D.p[0]+Y*ft+D.n[0]*.035,Rt=D.p[1]+st*ft+D.n[1]*.035,[Ht,le]=we(be,Bt,Rt),ie=Math.abs(Y*be.ax+st*be.az)*(vt/2+.2);le>1.5&&le<2.6&&Ht+ie>26.8&&Ht-ie<31.1||w.obox(Bt,Rt,Y,st,vt+.4,.008,zt-.004,zt+.004)}Et==null||Et(),I.push({x:xt,z:bt,kind:"cicada"})}if(ot){const ct=Yt(2203),ft=Yt(22033),vt=Math.atan2(D.n[0],D.n[1]),xt=(bt,Et,yt,wt=!1)=>{const qt=Ft(bt.map(([gt,St],zt)=>{const[Bt,Rt]=we(ke,D.p[0]+Y*gt+D.n[0]*.094,D.p[1]+st*gt+D.n[1]*.094);return[Bt,Rt,St,Et*.79**zt]})),Wt=bt[0][0]>2.5;for(let gt=yt;gt<bt.length;gt++)for(let St=0;St<4;St++){const zt=qt.getPoint((gt-1+(St+.85)/4)/(bt.length-1)),Bt=(St%2?-1:1)*y(ft,.041,.133),Rt=y(ft,.014,.06),Ht=zt.clone().add(new at(Y*Bt+D.n[0]*Rt,y(ft,-.17,.08),st*Bt+D.n[1]*Rt));T(zt.x,zt.y,zt.z,Ht.x,Ht.y,Ht.z,.005,.0018,P);for(let le=0;le<Math.round(17*_);le++){const{x:ie,y:je,z:Ve}=zt.clone().lerp(Ht,ct());wt&&le%5===0&&Me(u,ie,je,Ve,ct()*6,ct()*6,ct()*6,.051,Wo(ct));const Ze=le%3?2.68:.42;Me(h,ie,je,Ve,Ze+y(ct,-.24,.24),vt+y(ct,-.42,.42),y(ct,-1.18,1.18),y(ct,.094,Wt?.188:.158),t0(ct,1).multiplyScalar(y(ct,.21,Wt?.57:.76)))}}};xt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),xt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),xt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),xt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),xt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),xt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),xt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),xt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),xt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),xt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),xt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),xt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(lt==null||lt(),X)for(const ct of[1,-1]){const ft=ct<0,vt=ft?"np-bougainvillea-1":"np-bougainvillea-2",xt=mo.climbers.find(zt=>zt.id===vt),[bt,Et]=xt.at,yt=Yt(fn(vt)),wt=Yt(fn(vt+"-leaves")),qt=(zt,Bt,Rt)=>new at(bt+Y*ct*zt+D.n[0]*Rt,Bt,Et+st*ct*zt+D.n[1]*Rt),Wt=(zt,Bt,Rt)=>T(zt.x,zt.y,zt.z,Bt.x,Bt.y,Bt.z,Rt,.78*Rt);let gt=qt(0,So-.04,.108);const St=22;for(let zt=0;zt<St;zt++){const Bt=.58+(xt.height-.72)*zt/(St-1);if(Bt<So+.32)continue;const Rt=Bt>2.67&&Bt<3.98,Ht=Rt?(ft?.024:-.114)+.018*Math.sin(zt*1.44):.095+.05*Math.sin(zt*.81),le=qt(Ht,Bt,.12+.02*Math.cos(zt));if(Wt(gt,le,.038-.025*zt/St),gt=le,Rt){Ge.push({joint:le,side:ct,node:qt});continue}const ie=Bt>3.98,je=ie?ft?.98:.85:.52,Ve=qt(y(yt,.08,je*.67),Bt+.05,ie?.35:.28);Wt(le,Ve,.011);const Ze=Bt>(ft?3.9:3.1)||Bt>1.7&&yt()<.19;for(let Pe=0;Pe<(ie?28:14);Pe++){const $e=qt(y(yt,.03,je),Bt+y(yt,-.17,ie?.23:.14),ie?y(yt,.46,.82):y(yt,.32,.67));Wt(Ve,$e,.004);for(let s0=0;s0<Math.ceil(10*_);s0++){const d0=Ve.clone().lerp($e,wt());if(Me(h,d0.x,d0.y,d0.z,wt()*6,wt()*6,wt()*6,y(wt,.075,.124),t0(wt,1)),Ze&&s0%2===0){const c0=Ve.clone().lerp($e,y(wt,.72,1));Me(u,c0.x,c0.y,c0.z,wt()*6,wt()*6,wt()*6,y(wt,.044,.061),Wo(wt))}}}}}}const Se=(D,L,Z,J,Y)=>{const st=D===-168.46&&L===11.7&&!sc(D,L);if(!st&&n(D,L,.3))return;const $=Yt(Math.round(D*1009+L*1709)),U=Yt(Math.round(L*1777+D*379)),Q=new at(D+y($,-.14,.14),Z*.49,L+y($,-.14,.14)),X=D===-193.2&&L===20.6?So-.04:st?-.02:0;T(D,X,L,Q.x,Q.y,Q.z,.16,.11);const lt=Y?6:5;for(let ht=0;ht<=lt;ht++){const nt=ht*2*Math.PI/lt+y($,-.25,.25),ot=ht===lt?0:J*y($,.36,.52),O=new at(D+Math.cos(nt)*ot,Z*(ht===lt?.87:y($,.65,.78)),L+Math.sin(nt)*ot);st&&(O.y=4.56+.42*(O.y-4.56)),T(Q.x,Q.y,Q.z,O.x,O.y,O.z,.084,.043);for(let tt=0;tt<6;tt++){const it=nt+tt*2.4,rt=J*y($,.11,.27),ct=O.clone().add(new at(rt*Math.cos(it),J*y($,-.025,.21),rt*Math.sin(it)));T(O.x,O.y,O.z,ct.x,ct.y,ct.z,.034,.012);const ft=J*y($,.14,.21);q(ct.x,ct.y,ct.z,ft*(st?.68:.82),st?.71:.84);for(let vt=0;vt<18;vt++){const xt=vt*2.4+it,bt=(vt+.5)/9-1,Et=Math.sqrt(1-bt*bt),yt=new at(Math.cos(xt)*Et,bt*.84,Math.sin(xt)*Et).multiplyScalar(ft),wt=ct.clone().addScaledVector(yt,.53),qt=ct.clone().add(yt);st&&(qt.y-=.19*Et*Et),T(ct.x,ct.y,ct.z,qt.x,qt.y,qt.z,.011,.004);for(let Wt=0;Wt<Math.ceil(6+6*_);Wt++){const gt=qt.clone().lerp(wt,U()*.42);Me(h,gt.x,gt.y,gt.z,y(U,.55,2.25),Math.PI/2-xt+y(U,-1.35,1.35),y(U,-.75,.75),y(U,.1,.18),st?t0(U,2).multiplyScalar(1.28):t0(U,tt%3===0?2:0))}}}}j.push({x:D,z:L,r:.3}),I.push({x:D,z:L,kind:"cicada"})},Le=(D,L,Z,J,Y)=>{const st=Yt(Math.round(D*1009+L*1709)),$=Yt(Math.round(L*1777+D*379)),U=(ot,O,tt,it)=>T(ot.x,ot.y,ot.z,O.x,O.y,O.z,tt,it,P),Q=new at(D,0,L),X=new at(D+Y[0],Z*.4,L+Y[1]),lt=Q.clone().lerp(X,.5).add(new at(-Y[0]*.12,0,-Y[1]*.12));U(Q,lt,.17,.145),U(lt,X,.145,.125);const ht=(ot,O,tt,it,rt)=>{const ct=t0($,rt?0:2).multiplyScalar(1.4);Me(g,ot.x,ot.y,ot.z,tt,O,y($,-.45,.45),it*y($,.85,1.25),ct)},nt=7;for(let ot=0;ot<nt;ot++){const O=ot===nt-1,tt=ot*2*Math.PI/(nt-1)+y(st,-.25,.25),it=(ft,vt,xt=tt)=>new at(X.x+Math.cos(xt)*ft*J,vt*Z,X.z+Math.sin(xt)*ft*J),rt=it(O?.05:.2,y(st,.56,.61)),ct=it(O?.1:y(st,.42,.5),y(st,.72,.8));U(X,rt,.082,.056),U(rt,ct,.056,.032);for(let ft=0;ft<7;ft++){const vt=tt+(O?ft*.9:(ft-3)*.23)+y(st,-.1,.1),xt=O?y(st,.12,.4):ft%2?y(st,.52,.72):y(st,.74,.93),bt=it(xt,.97-.4*xt*xt+y(st,-.07,.06),vt),Et=rt.clone().lerp(ct,y(st,.45,1)),yt=Et.clone().lerp(bt,.55).add(new at(0,.05*Z,0));U(Et,yt,.024,.015),U(yt,bt,.015,.006);const wt=Math.ceil(10+8*_);for(let qt=0;qt<wt;qt++){const Wt=Math.sqrt((qt+.5)/wt),gt=Wt<.5?Et.clone().lerp(yt,Wt*2):yt.clone().lerp(bt,Wt*2-1);ht(gt,-Math.PI/2-vt+y($,-1.5,1.5)*(1.25-.6*Wt),y($,-.55,.3)-.4*Wt,1.55,qt%3===0)}}}j.push({x:D,z:L,r:.3}),I.push({x:D,z:L,kind:"cicada"})},_e=(D,L,Z)=>{const J=D+y(a,-.4,.4),Y=L+y(a,-.4,.4);T(D,0,L,J,Z,Y,.26,.2,A),T(J,Z-.6,Y,J,Z+.15,Y,.3,.34,A);const st=26;for(let $=0;$<st;$++){const U=$%3===0,Q=U?y(a,.35,.75):y(a,-.45,.1),X=$*2.399+a()*.25;Me(c,J,Z+(U?.12:0),Y,Q,X,y(a,-.15,.15),(U?.75:1)*y(a,.9,1.15),t0(a,2))}j.push({x:D,z:L,r:.35})},Te=(D,L,Z)=>{T(D,0,L,D,Z*.3,L,.12,.1);const J=new Lo(.06,.5,Z-.7,10,6),Y=J.getAttribute("position");for(let $=0;$<Y.count;$++){const U=Y.getY($)/(Z-.7)+.5,Q=Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*.5+.04,X=Math.atan2(Y.getZ($),Y.getX($)),lt=Q*(.9+.15*Math.sin(X*5+U*9));Y.setXYZ($,Math.cos(X)*lt,Y.getY($),Math.sin(X)*lt)}J.computeVertexNormals(),J.translate(D,.7+(Z-.7)/2,L),v.push(J);const st=Math.round(1700*_);for(let $=0;$<st;$++){const U=a(),Q=.6+U*(Z-.6),X=.55*Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,lt=a()*Math.PI*2;Me(i,D+Math.cos(lt)*X,Q,L+Math.sin(lt)*X,y(a,-1.2,0),lt+Math.PI/2,y(a,-.5,.5),y(a,.13,.18),t0(a,1))}},[Ce,Oe]=pt(ke,-2.93,-.24);if(!n(Ce,Oe,.3)){const D=Yt(22031),L=X=>{const lt=Ft(X),ht=P[P.length-1],{radialSegments:nt,tubularSegments:ot}=ht.parameters,O=ht.getAttribute("position"),tt=O.count-nt-1,it=new uo,rt=[];for(let ct=1;ct<nt-1;ct++)rt.push(0,ct+1,ct);return it.setFromPoints(Array.from({length:nt},(ct,ft)=>new at().fromBufferAttribute(O,tt+ft))),it.setIndex(rt),it.computeVertexNormals(),P.push(it),{limb:lt,steps:ot,tube:ht}},{tube:Z}=L([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),J=Z.getAttribute("position"),Y=Z.getAttribute("normal"),st=Z.getAttribute("uv");for(let X=0;X<J.count;X++){const lt=J.getY(X),ht=Y.getX(X),nt=Y.getZ(X),ot=ht*ke.cx+nt*ke.cz,O=ht*ke.ax+nt*ke.az;if(st.setXY(X,-2+.112*O,.112*ot),lt<=.01||lt>=1.95)continue;const tt=(ct,ft)=>1-Fe.smoothstep(Math.abs(lt-ct),0,ft),it=.025*tt(.68,.66)-.017*tt(1.42,.49),rt=.021*tt(.11,.21)+.009*tt(.79,.17)+(.009+.021*Math.max(0,O+.35*ot))*tt(1.26,.24)+.012*tt(1.8,.15);J.setXYZ(X,J.getX(X)+ht*rt+ke.cx*it,lt,J.getZ(X)+nt*rt+ke.cz*it)}L([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),L([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),L([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),L([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const $=Yt(22034),U=new at,Q=(X,lt,ht)=>{const{limb:nt,steps:ot}=L([X,lt,ht]),O=[];for(let it=0;it<11;it++){const rt=nt.getPointAt(1-Math.floor((10-it)/2)/ot),ct=it*2.4+D(),ft=y(D,.083,.235),vt=rt.clone().add(new at(ft*Math.sin(ct),y(D,-.08,.2),ft*Math.cos(ct)));T(rt.x,rt.y,rt.z,vt.x,vt.y,vt.z,.009,.003,P),O.push([rt,vt])}const tt=Math.round(162*_)+Math.round(59*_);for(let it=0;it<tt;it++){const[rt,ct]=O[it%O.length];U.lerpVectors(rt,ct,y($,.56,1));const ft=Math.atan2(ct.x-rt.x,ct.z-rt.z)+2.4*Math.floor(it/O.length),vt=Fe.smoothstep(U.y,2.58,3.32),xt=t0($,1).multiplyScalar(y($,.24,.55)+.19*vt);xt.r*=1.1,xt.b*=1.94,Me(h,U.x,U.y,U.z,y($,.9,2.67),ft,y($,-.72,.72),y($,.13,.222),xt)}};Q([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),Q([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),Q([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),Q([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),Q([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),Q([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),Q([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),Q([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),Q([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),Q([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}Se(-149.3,37,4.6,2.6,!0),Se(-147.2,42.8,4.2,2.4,!0),Se(-168.46,11.7,6,3.4,!1),Se(-163,15.9,5.2,3,!1);{const Z=25*Math.PI/180,J=($,U,Q)=>new at(-175.35+$*Math.cos(Z)+Q*Math.sin(Z),Zn+U,7-$*Math.sin(Z)+Q*Math.cos(Z)),Y=($,U=!1)=>{const Q=$.map(([xt,bt,Et])=>J(xt,bt,Et)),X=Q.length-1,lt=24,ht=[],nt=[],ot=new at,O=new at(0,1,0),tt=(xt,bt,Et,yt,wt=!1)=>{const qt=new at(1,0,0).cross(bt).normalize(),Wt=bt.clone().cross(qt),gt=ht.length;for(let St=0;St<lt;St++){const zt=2*Math.PI*St/lt,Bt=zt+.24*yt+.09*Math.sin(3*yt);ot.copy(Wt).multiplyScalar(Math.cos(zt)).addScaledVector(qt,Math.sin(zt));const Rt=Math.pow(.5+.5*Math.cos(7*Bt+Math.sin(3*zt)),4),Ht=Math.hypot(2.65*Math.sin(.5*(zt-1.25-.42*Math.sin(yt))),4.3*(yt-X*.62)),le=.16*(1-Fe.smoothstep(Ht,.05,.59)),ie=.037*Math.sin(3*Bt)+.023*Math.sin(5*Bt+.8),je=U?(1-Fe.smoothstep(yt,.12,.97))*(.14+.105*Math.cos(5*Bt)):0,Ve=U?0:Fe.smoothstep(yt,X-.95,X-.1)*(1-Fe.smoothstep(yt,X+.22,X+.75))*(.36+.115*Math.sin(4*zt+Q[X].x)+.08*Math.cos(7*Bt))*Math.max(0,1+Math.min(0,ot.z)*3),Ze=Et*((wt?1:.935+ie-.128*Rt-le)+je+Ve);if(ht.push(xt.clone().addScaledVector(ot,Ze)),!gt)continue;const Pe=gt+St,$e=gt+(St+1)%lt;nt.push(Pe-lt,Pe,$e,Pe-lt,$e,$e-lt)}};for(let xt=0;xt<=X*6;xt++){const bt=xt/6,Et=Math.min(X-1,Math.floor(bt)),yt=Q[Et].clone().lerp(Q[Et+1],bt-Et),wt=Q[Et+1].clone().sub(Q[Et]).normalize();xt===X*6?wt.copy(O):Et>0&&xt%6===0&&wt.add(Q[Et].clone().sub(Q[Et-1]).normalize()).normalize();const qt=Fe.lerp($[Et][3],$[Et+1][3],bt-Et);tt(yt,wt,qt,bt)}const it=Q[X],rt=$[X][3],ct=(xt,bt)=>tt(it.clone().addScaledVector(O,xt*rt),O,bt*rt,X+xt,!0);U?(ct(.45,.835),ct(.86,.49)):(ct(.38,.9),ct(.7,.71),ct(.77,.59),ct(.69,.49));const ft=new uo().setFromPoints(ht);ft.setIndex(nt),ft.computeVertexNormals(),x.push(ft);const vt=(xt,bt)=>{const Et=new uo().setFromPoints(xt),yt=[];for(let wt=1;wt<lt-1;wt++)yt.push(0,bt?wt:wt+1,bt?wt+1:wt);return Et.setIndex(yt),Et.computeVertexNormals(),Et};if(x.push(vt(ht.slice(0,lt),!0)),(U?x:Lt).push(vt(ht.slice(-lt),!1)),!U&&rt>.12){const xt=it.x<-175.35,bt=new at(xt?-.62:.37,xt?.04:.21,1).normalize(),Et=it.clone().lerp(Q[X-1],xt?.28:.13),yt=Et.clone().addScaledVector(bt,1.59*rt),wt=yt.clone().addScaledVector(bt,.13*rt);T(Et.x,Et.y,Et.z,yt.x,yt.y,yt.z,.86*rt,.61*rt),T(yt.x,yt.y,yt.z,wt.x,wt.y,wt.z,.61*rt,.44*rt);const qt=new Gl(.53*rt,14);qt.applyQuaternion(new Es().setFromUnitVectors(new at(0,0,1),bt));const Wt=yt.clone().addScaledVector(bt,.09*rt);Lt.push(qt.translate(Wt.x,Wt.y,Wt.z))}};Y([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),Y([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),Y([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),Y([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),Y([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const st=Yt(122205);for(const[$,U,Q,X]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const lt=J($,U,Q);for(let ht=0;ht<16;ht++){const nt=ht*2.4;Me(h,lt.x+X*.68*Math.cos(nt),lt.y+X*.68,lt.z+X*.68*Math.sin(nt),y(st,.2,1.4),nt,0,y(st,.07,.14),t0(st,2))}}j.push({x:-175.35,z:7,r:.3}),I.push({x:-175.35,z:7,kind:"cicada"})}Se(-158.37,62.56,4,2.2,!0),Se(-139,47,5,3,!1),Se(-166.5,79.7,4.2,2.4,!0);const Re=$t();_e(-188.4,75.6,9),Re();for(const[D,L,Z]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171.4,92.24,10.5],[-152,90,12]])_e(D,L,Z);const Ne=$t();_e(-190,12,10),Te(-187.5,22,9),Te(-187,18,8.5),Ne(),Se(-193.2,20.6,5.7,3.6,!1);for(const[D,L,Z]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Te(D,L,Z);const Pt=(D,L,Z)=>{for(let Y=0;Y<34;Y++){const st=Y/34,$=.15+st*1.15,U=new ge(y(a,.1,.14),y(a,.2,.25),y(a,.15,.19));Me(f,D,.04,L,-$,Y*2.399+a()*.2,0,Z*(1.05-st*.45)*y(a,.9,1.1),U)}j.push({x:D,z:L,r:.35*Z+.2})},ee=new uo;{const D=[],L=[],Z=[],J=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],Y=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const st of[-1,1]){let $=-1;for(let U=0;U<J.length;U++){const Q=J[U],X=st<0?U===4||U===8:U===6||U===9;for(const lt of X?[-1,1]:[0]){const ht=D.length/3;for(const nt of[0,.48,1]){const ot=st*nt,O=ot*Y[U],tt=Q*(1-Q),it=Q+tt*nt*.18+lt*nt*nt*.014,rt=.39*Q*Q*Q+tt*(.23*nt*nt+.07*ot*Math.sin(19*Q))+.014*lt*nt*nt+.007*(1-nt)*Q;D.push(O,it,rt),L.push(2.5+.5*ot,Q)}if($>=0&&lt!==1)for(let nt=0;nt<2;nt++){const ot=$+nt,O=ht+nt;st>0?Z.push(ot,ot+1,O,O,ot+1,O+1):Z.push(ot,O,ot+1,O,O+1,ot+1)}$=ht}}}ee.setAttribute("position",new P0(D,3)),ee.setAttribute("uv",new P0(L,2)),ee.setIndex(Z),ee.computeVertexNormals(),ee.computeBoundingSphere(),ee.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const ze=new oo(ee,t.leaves),ve=[],he=(D,L,Z=1,J=!1)=>{J&&ve.push([D,L]);for(let Y=0;Y<12;Y++){const st=a()*6.3,$=y(a,.1,.6);if(J){const U=y(a,-.3,.3),Q=y(a,.5,.75)*Z,X=t0(a,0),lt=Y/11,ht=.29*$+.42*lt,nt=(.73-.45*lt+.19*U)*Z*(D===-178.87?1:.77),ot=Math.sin(ht)*nt,O=D+Math.sin(st)*ot,tt=Math.cos(ht)*nt,it=L+Math.cos(st)*ot;if(T(D,0,L,O,tt,it,.012*Z,.005*Z),Me(f,D,.01,L,ht+.11,st,0,nt*.75,X.clone().lerp(new ge(.18,.13,.045),lt).multiplyScalar(.68)),Y===7||Y===10)continue;Uo.set(ht+.65*lt*lt,st+1.5*U,U,"YXZ"),J0.set(.49+.16*lt,.69-.33*lt,.19+.58*lt).multiplyScalar(Q);const rt=new ge(.37,.43,.23).lerp(new ge(.51,.45,.16),lt);ze.add(K0.compose(Go.set(O,tt,it),Qo.setFromEuler(Uo),J0),X.lerp(rt,.81).multiplyScalar(.87+U));continue}T(D,0,L,D+Math.sin(st)*Math.sin($)*.5*Z,Math.cos($)*.5*Z,L+Math.cos(st)*Math.sin($)*.5*Z,.012*Z,.01*Z),Me(f,D+Math.sin(st)*Math.sin($)*.5*Z,Math.cos($)*.5*Z,L+Math.cos(st)*Math.sin($)*.5*Z,-$-.2,st,y(a,-.3,.3),y(a,.5,.75)*Z,t0(a,0))}for(let Y=0;Y<4;Y++){const st=D+y(a,-.25,.25),$=y(a,.85,1.1)*Z,U=L+y(a,-.25,.25);T(D,0,L,st,$,U,.009*Z,.005*Z),Me(m,st,$,U,0,a()*6,1.4,.06,new ge(.8,.28,.03))}j.push({x:D,z:L,r:.4})},me=$t();_e(-169.9,11.6,5.4),me();const Qe=$t();_e(-169.7,28.4,4.3),Qe(),he(-178.87,26.5,2.4,!0),he(-178.15,26.19,2.1,!0);const u0=$t();he(-172.2,28.4),u0(),Pt(-178,28.1,.75);const m0=$t();Pt(-183.1,12.5,.9),m0(),Pt(-169.4,12.2,.7);const T0=(D,L)=>.75*Math.max(0,Math.abs(D)-.27)+.625*Math.max(0,L-1.28),n0=(D,L,Z,J,Y,st,$=0,U=0,Q=!1)=>{const X=Math.hypot(Z-D,J-L),lt=(Z-D)/X,ht=(J-L)/X,nt=new ts(X-$,Y-.08,st-.1,1,Q?2:1,Q?3:1);if(Q){const O=nt.getAttribute("position");for(let tt=0;tt<O.count;tt++){const it=Math.abs(O.getZ(tt));O.getY(tt)===0&&O.setY(tt,.6),it<.3&&O.setZ(tt,Math.sign(O.getZ(tt))*.27),O.getX(tt)<0&&O.setX(tt,-X/2+T0(O.getZ(tt),O.getY(tt)+(Y-.08)/2))}nt.computeVertexNormals()}if(U>0){const O=nt.getAttribute("position");for(let tt=0;tt<O.count;tt++)O.getX(tt)<0&&O.setX(tt,O.getX(tt)+U)}nt.rotateY(-Math.atan2(ht,lt)),nt.translate((D+Z-$*lt)/2,(Y-.08)/2,(L+J-$*ht)/2),v.push(nt);const ot=Math.round(X*st*260*_);for(let O=0;O<ot;O++){const tt=y(a,0,X-$),it=a();let rt=y(a,-.5,.5)*st,ct=y(a,.05,Y);it<.4?ct=Y+y(a,-.04,.02):rt=(it<.7?-.5:.5)*st+y(a,-.03,.03);let ft=tt;Q&&tt<.45&&(ft=.115+tt*(.45-.115)/.45,ct=Math.min(ct,Y-.083),rt=Fe.clamp(rt,-.347,.347));const vt=tt<U?os([i.mats,i.cols]):void 0;Me(i,D+lt*ft-ht*rt,ct,L+ht*ft+lt*rt,y(a,-1.5,1.5),a()*6.3,y(a,-1,1),.07*y(a,.8,1.2),t0(a,1)),vt==null||vt()}for(let O=.3;O<X-$;O+=.6)j.push({x:D+lt*O,z:L+ht*O,r:st*.5+.05})};for(const[D,L,Z]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const J=D<=.2?$t(!0):void 0,Y=D===3.1?4.75-D:0;n0(...pt(g0,D,1.23),...pt(g0,L,1.23),Z,.59,0,Y);for(let st=D+.28;st<L;st+=.47){const[$,U]=pt(g0,st,1.11),Q=st<D+Y?$t(!0):void 0;W($,Z-.1,U,.24,95,0,h,.072,{col:()=>new ge(.36,.45,.84),frac:.24,sc:m,size:.043}),Q==null||Q()}J==null||J()}{const D=Yt(22862540),L=new ts(2,2,2,27,9,6).toNonIndexed(),Z=L.getAttribute("position");for(let vt=0;vt<Z.count;vt++){const xt=Z.getX(vt),bt=Z.getY(vt),Et=Z.getZ(vt),yt=Fe.smoothstep(bt,.35,1),wt=1-Fe.smoothstep(xt,-1,-.74),qt=1.63+1.49*xt+wt*(.093*Et*Et+.06*yt),Wt=Fe.smoothstep(qt,2.02,3.1),gt=1.29-.15*wt+.044*Math.sin(qt*5+Et)+.024*Math.cos(13*qt-Et)-.047*Et*Et,St=Fe.lerp(gt,1.46,Wt),zt=bt===-1?-.01:.24+(St-.24)*(.5+.5*bt),Bt=Fe.clamp(.235+.2*qt,.425,.835),Rt=1-Fe.smoothstep(zt-Bt,.03,.35),Ht=1.284+Et*(.235-.042*yt-.046*wt)+.013*Math.sin(9*qt+bt),le=Fe.lerp(Ht,1.23+.245*Et,Wt),ie=Fe.lerp(le,.984+.009*Math.sin(13*qt),Rt*Math.max(0,-Et)),[je,Ve]=pt(g0,qt,ie);Z.setXYZ(vt,je,zt,Ve)}L.computeVertexNormals(),v.push(L);const J=new at,Y=new at,st=new at,$=new at,U=new at,Q=new at,X=new at,lt=new H0,ht=new at,nt=new at,ot=Yt(25402286),O=Yt(22862541),tt=new ks(J,Y,st);for(let vt=0;vt<Z.count;vt+=3){J.fromBufferAttribute(Z,vt),Y.fromBufferAttribute(Z,vt+1),st.fromBufferAttribute(Z,vt+2),tt.getNormal($);const xt=-$.x*g0.cx-$.z*g0.cz,bt=-$.x*g0.ax-$.z*g0.az,Et=Math.max(.08,xt,bt*1.52,$.y*.55),yt=Math.floor(685*Math.sqrt(_)*tt.getArea()*Et+D());for(let wt=0;wt<yt;wt++){X.lerpVectors(J,Y,D()).lerp(st,1-Math.sqrt(D()));const[qt,Wt]=we(g0,X.x,X.z);if(X.y<Math.min(.87,Math.max(.45,.26+.2*qt)))continue;Q.set(0,1,0),Math.abs($.y)>.94&&Q.set(1,0,0),Q.cross($).normalize().applyAxisAngle($,ot()*Math.PI);const gt=Fe.smoothstep(X.y,.58,1.37),St=Fe.smoothstep(qt,2.16,3.1),zt=Fe.smoothstep(qt,.31,2.95)*(.36+.64*gt),Bt=t0(ot,ot()<.26+.55*zt?2:1).multiplyScalar((y(ot,.86,1.51)+.28*gt)*(1+.19*zt));Bt.r*=1+.28*gt+.21*zt,Bt.b*=1-.14*gt-.17*zt;for(const Rt of[-1,1]){U.copy(Q).multiplyScalar(Rt).addScaledVector($,y(ot,.27,.83)),U.y+=y(ot,-.21,.16)+.25*gt,U.normalize(),ht.crossVectors(U,$).normalize().applyAxisAngle(U,y(ot,-.62,.62)),lt.makeBasis(ht,U,nt.crossVectors(ht,U));const Ht=.89*(Wt-.921);lt.scale(nt.setScalar(Math.min(Ht,y(ot,.049-.01*St,.09-.025*St)))).setPosition(X),i.add(lt,Bt.clone().multiplyScalar(y(ot,.79,1.18)))}if(X.y>1.01&&Wt<1.26&&O()<.031){const Rt=new ge(.35,.48,.91).multiplyScalar(y(O,.81,1.13));for(let Ht=0;Ht<4;Ht++)Me(m,X.x,X.y,X.z,O()*6,Ht*2.4,O()*6,y(O,.024,.043),Rt)}}}const it=new ts(2,2,2,20,9,5).toNonIndexed(),rt=it.getAttribute("position");for(let vt=0;vt<rt.count;vt++){const xt=rt.getX(vt),bt=rt.getY(vt),Et=rt.getZ(vt),yt=4.033+.941*xt,wt=Fe.smoothstep(yt,3.1,3.44),qt=Fe.smoothstep(yt,3.77,4.38),Wt=qt*Math.sin(Math.PI*Fe.clamp((yt-3.77)/1.31,0,1)),gt=Et*Et*Fe.smoothstep(bt,.48,1),zt=.588+(1.46+wt*(.029+.019*Math.sin(yt*9+Et)-.043*gt)+Wt*(.21-.109*gt+.016*Math.cos(21*yt))-.588)*(.5+.5*bt),Bt=Fe.smoothstep(zt,.845,1.22),Ht=1.23+(.245+wt*(.009*Math.sin(yt*11+bt)-.046*gt)+Wt*(.02-.08*bt*bt))*Et+wt*(.042-.018*qt)*(1-Bt),[le,ie]=pt(g0,yt,Ht);rt.setXYZ(vt,le,zt,ie)}it.computeVertexNormals(),v.push(it);const ct=Yt(22862544),ft=Yt(22862555);for(let vt=0;vt<rt.count;vt+=3){tt.setFromAttributeAndIndices(rt,vt,vt+1,vt+2),tt.getNormal($);const xt=-$.x*g0.cx-$.z*g0.cz,bt=Math.max(0,xt,$.y*.36),Et=Math.floor(1990*Math.sqrt(_)*tt.getArea()*bt+ct());for(let yt=0;yt<Et;yt++){X.lerpVectors(J,Y,ct()).lerp(st,1-Math.sqrt(ct()));const[wt,qt]=we(g0,X.x,X.z);if(X.y<.865)continue;const Wt=Fe.smoothstep(wt,3.82,4.49),gt=y(ct,.042,.067)+Wt*y(ct,.009,.032),St=Math.min(gt,.88*(5.02-wt),.88*(qt-.922));if(St<.029)continue;Q.set(0,1,0),Math.abs($.y)>.94&&Q.set(1,0,0),Q.cross($).normalize().applyAxisAngle($,ct()*6.28),U.copy(Q).addScaledVector($,y(ct,.36,1.12)),U.y+=y(ct,-.17,.56),U.normalize(),ht.crossVectors(U,$).normalize().applyAxisAngle(U,y(ct,-.58,.58)),lt.makeBasis(ht,U,nt.crossVectors(ht,U)),lt.scale(nt.setScalar(St)).setPosition(X);const zt=Fe.smoothstep(X.y,.86,1.45),Bt=Fe.smoothstep(wt+.055*Math.sin(18*X.y),4.13,4.97),Rt=t0(ct,ct()<.81-.19*Wt?2:0);Rt.r*=1.31+.19*zt-.09*Wt,Rt.b*=.78-.09*zt+.12*Wt,Rt.multiplyScalar((y(ct,.94,1.82)+zt*.42)*(.8+.2*zt)*(1-.35*Bt)),i.add(lt,Rt),xt>.55&&ft()<Wt*(.13+.32*Bt)*zt&&(U.applyAxisAngle($,y(ft,1.45,3.17)),ht.crossVectors(U,$).normalize(),lt.makeBasis(ht,U,nt.crossVectors(ht,U)),lt.scale(nt.setScalar(St*y(ft,.72,.98))).setPosition(X),i.add(lt,Rt.multiplyScalar(y(ft,1.15,1.45))))}}}const R0=D=>.091+.51*Fe.smoothstep(D,2.02,4.04),_0=Yt(31702363),V0=[],A0=new oo(new uo,t.leaves),I0=new oo(A0.geo,t.leaves),Bo=(D,L,Z,J,Y)=>{const st=Math.sin(17*D.x+11*D.y-6*D.z)*Math.cos(9*D.z+13*D.y),$=Fe.smoothstep(.54*Z-.46*st,.31,.91),U=J?new ge(.083,.117,.068):new ge(.068,.093,.045);if(L?U.lerp(J?new ge(.222,.272,.108):new ge(.184,.213,.076),.49+.34*Z+.15*st):(U.lerp(J?new ge(.135,.147,.071):new ge(.099,.102,.048),$),Z<.17&&U.multiplyScalar(.66)),Y!==void 0){const Q=Fe.smoothstep(Y,.012,.059),X=(L?.79:.51)+(L?.38:.71)*Q;U.r*=X*(.88+.12*Q),U.g*=X,U.b*=X*(1.17-.17*Q)}return U.multiplyScalar(.61+.74*Z+.15*st)},Io=D=>Fe.smoothstep(Math.sin(13*D.x-8*D.z+9*D.y)*Math.cos(12*D.y+7*D.z)+.41*Math.cos(24*D.z-15*D.x-17*D.y)+.24*Math.sin(38*D.y+27*D.x),.24,1.06),j0=Yt(317016),y0=Yt(316716),q0=Yt(317018),Ts=new oo(A0.geo,t.leaves),$o=(D,L,Z,J,Y=1)=>{const st=(ht,nt,ot,O)=>{T(ht.x,ht.y,ht.z,nt.x,nt.y,nt.z,ot,O,P);const tt=P[P.length-1].getAttribute("uv");for(let it=0;it<tt.count;it++)tt.setX(it,tt.getX(it)+2)},$=new at(0,1,0).projectOnPlane(L).normalize().applyAxisAngle(L,y(J,-1.42,1.42)),U=D.clone().addScaledVector($,Y*y(J,.023,.057)).addScaledVector(L,Y*y(J,.026,.043)),Q=Y*y(j0,.48,1.06),X=D.clone().lerp(U,y(j0,.29,.73)).addScaledVector(L,Y*y(j0,-.007,.012));st(D,X,.0048*Q,.0037*Q),st(X,U,.0037*Q,.0029*Q);const lt=J()<.5?-1:1;for(const ht of[lt,-lt]){const nt=$.clone().applyAxisAngle(L,ht*y(J,.25,1.2)),ot=U.clone().addScaledVector(nt,Y*y(J,.022,.052)).addScaledVector(L,Y*y(J,.001,.014)),O=ht===lt?U:X.clone().lerp(U,y(j0,0,1));st(O,ot,.00275*Q,.0011*Q);const tt=nt.applyAxisAngle(L,ht*y(J,-.68,.92)).addScaledVector(L,y(J,.18,.66)).normalize(),it=new at().crossVectors(tt,L).normalize().applyAxisAngle(tt,y(J,-.61,.61)),rt=Y*y(J,.032,.064);if(K0.makeBasis(it,tt,it.clone().cross(tt)).scale(J0.set(rt*y(J,.78,1.19),rt,rt)).setPosition(ot),I0.add(K0,Bo(ot,J()<.31,J(),Z)),j0()<.74){const ct=O.clone().lerp(ot,y(j0,.14,.74)),ft=tt.clone().applyAxisAngle(L,ht*y(j0,.92,2.46)),vt=ct.clone().addScaledVector(ft,Y*y(j0,.004,.016));st(ct,vt,.00155*Q,84e-5*Q),it.crossVectors(ft,L).normalize().applyAxisAngle(ft,y(j0,-1,1));const xt=Y*y(j0,.026,.056);K0.makeBasis(it,ft,it.clone().cross(ft)).scale(J0.set(xt*y(j0,.79,1.35),xt,xt)).setPosition(vt),I0.add(K0,Bo(vt,j0()<.23,j0(),Z).multiplyScalar(.83))}}};{const D=A0.geo,L=[0,0,0],Z=[-.008,.361,.061],J=[.009,.696,.013],Y=[.023,1,-.174],st=[L,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],Y],$=[L,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],Y],U=[],Q=[],X=[];for(const yt of[st,$]){const wt=U.length/3;for(const gt of[...yt,Z,J]){const St=gt===L||gt===Z||gt===J||gt===Y;U.push(...gt),Q.push(St?2.5:yt===st?2:3,gt[1])}const qt=wt+yt.length;for(const[gt,St,zt]of[[qt,wt,wt+3],[qt,wt+3,wt+7],[qt,wt+7,qt+1],[qt+1,wt+7,wt+10]])yt===st?V0.push(gt,zt,St):V0.push(gt,St,zt);const Wt=(gt,St,zt)=>{yt===st?X.push(gt,zt,St):X.push(gt,St,zt)};for(let gt=wt;gt<qt-1;gt++){const St=yt[gt-wt][1]<.5;Wt(St?qt:qt+1,gt,gt+1),St&&yt[gt-wt+1][1]>=.5&&Wt(qt,gt+1,qt+1)}}D.setAttribute("position",new P0(U,3)),D.setAttribute("uv",new P0(Q,2)),D.setIndex(X),D.computeVertexNormals();const lt=$t();n0(...pt(qe,-.3,-1.6),...pt(qe,-3.7,-1.6),.74,.68),lt();const[ht,nt]=pt(qe,-.44,-1.79);j.push({x:ht,z:nt,r:.31});const ot=i.mats.length;n0(...pt(qe,-.3,1.6),...pt(qe,-3.7,1.6),1.1,.68),(Il=v.pop())==null||Il.dispose();const O=new ts(2,2,2,32,7,8).toNonIndexed(),tt=O.getAttribute("position");for(let yt=0;yt<tt.count;yt++){const wt=tt.getX(yt),qt=tt.getY(yt),Wt=tt.getZ(yt),gt=.5+.5*qt,St=Fe.smoothstep(wt,.76,1),Bt=(.292+.08*Fe.smoothstep(gt,.03,.21)+.021*Math.sin(31*wt+7*Wt-6*qt)*Math.cos(15*qt+9*Wt))*(1-.19*gt**7),Rt=(.375-.156*Fe.smoothstep(gt,.07,.27))*(1-wt)/2+1.8*(1+wt)+St*Bt*Math.sqrt(Math.max(0,1-Wt*Wt)),Ht=1.84-.047*Rt-.074*Wt*Wt+.042*Math.sin(5*Rt+Wt)-.038*St,le=.572+.043*Math.cos(6*Rt+2*Wt)+.066*St+.02*Math.sin(17*Rt+3*Wt),ie=Fe.lerp(le,Ht,gt),[je,Ve]=pt(qe,-Rt,1.775+R0(Rt)-Wt*Bt+.008*Math.sin(11*Rt+qt));tt.setXYZ(yt,je,ie,Ve)}O.computeVertexNormals(),v.push(O);const it=new ks,rt=new at,ct=new at,ft=new at,vt=new at,xt=new at(0,1,0),bt=Yt(3170024);let Et=ot;for(let yt=0;yt<tt.count;yt+=3){if(it.a.fromBufferAttribute(tt,yt),it.b.fromBufferAttribute(tt,yt+1),it.c.fromBufferAttribute(tt,yt+2),it.getNormal(rt),rt.y<-.6)continue;const wt=-(rt.x*qe.cx+rt.z*qe.cz),qt=-(rt.x*qe.ax+rt.z*qe.az),Wt=Math.max(.28,wt,qt,rt.y*.73),gt=Math.floor(1080*Math.sqrt(_)*Wt*it.getArea()+_0());for(let St=0;St<gt;St++){if(ct.lerpVectors(it.a,it.b,_0()).lerp(it.c,1-Math.sqrt(_0())),ct.y<.542)continue;const[zt,Bt]=we(qe,ct.x,ct.z),Rt=Bt-R0(-zt);if(zt>-.32)continue;const Ht=Math.sin(12*zt+7*Rt-9*ct.y)*Math.cos(14*ct.y+7*zt)+.46*Math.sin(25*zt+18*Rt+13*ct.y),le=_0()<.145+.095*Ht;vt.copy(Math.abs(rt.y)>.95?new at(1,0,0):xt).cross(rt).normalize().applyAxisAngle(rt,Ht*2.1+y(_0,-1.46,1.46)),ft.copy(vt).addScaledVector(rt,y(_0,.45,1.35)),ft.y+=le?.68:y(_0,-.89,.07),ft.normalize(),vt.crossVectors(ft,rt).normalize().applyAxisAngle(ft,y(_0,-.58,.58));const ie=Math.min(.14,Rt-1.26,2.32-Rt),je=Io(ct),Ve=Math.min((le?y(_0,.023,.061):y(_0,.038,.1))*(1-.48*je),Math.max(0,ie)/1.1,(ct.y-.508)/1.1),Ze=new H0().makeBasis(vt,ft,vt.clone().cross(ft)).scale(new at(Ve*y(_0,.71,1.32),Ve,Ve*y(_0,.59,1.36))).setPosition(ct),Pe=Bo(ct,le,_0(),!1,Ve*ft.dot(rt)),$e=Fe.smoothstep(Rt,1.66,2.04)*(1-Math.max(0,rt.y));if(Pe.multiplyScalar((.86+.27*Ht+.19*(ct.y-1))*(1-.33*$e)*(1-.42*je)),wt>.52&&ct.y>.65&&ct.y<1.58&&q0()<.48+.38*je){const s0=ft.clone().projectOnPlane(rt).normalize(),d0=Math.min(.068,ie*.85);for(let c0=0;c0<2;c0++){s0.applyAxisAngle(rt,y(q0,1.76,3.52));const f0=s0.clone().addScaledVector(rt,y(q0,.14,.42)).normalize(),w0=f0.clone().cross(rt).normalize().applyAxisAngle(f0,y(q0,-.66,.66)),D0=d0*y(q0,.54,1);K0.makeBasis(w0,f0,w0.clone().cross(f0)).scale(J0.set(D0*y(q0,.56,.97),D0,D0*.65)).setPosition(ct),Ts.add(K0,Bo(ct,!1,q0(),!1).multiplyScalar(y(q0,.31,.73)))}}Et<i.mats.length?(I0.add(Ze,Pe),i.mats[Et]=Ze.scale(J0.set(.54,.46,.54)).setPosition(ct.clone().addScaledVector(rt,-.013)),i.cols[Et++]=Pe.multiplyScalar(.36)):A0.add(Ze,Pe),(wt>.66||qt>.66)&&ct.y>.71&&ct.y<1.48&&zt<-.54&&Rt>1.34&&Rt<2.15&&bt()<.027+.16*je&&$o(ct,rt,!1,bt,Math.min(1,(Rt-1.26)/.2,(2.32-Rt)/.2))}}}const Sn=$t(!0);n0(x0.x0+.6,x0.z1-.55,x0.x1-2.2,x0.z1-.55,.85,.7,x0.x1-2.2-Ql),Sn();const h1=$t();n0(x0.x0+.5,x0.z0+.8,x0.x0+.5,x0.z1-2.6,.95,.7),h1();const od=$t();n0(x0.x0+1.2,x0.z0+.5,x0.x1-3,x0.z0+.5,.8,.6),od();const sd=(D,L,Z)=>{const{point:J,rise:Y,dx:st,dz:$}=Hs[D],{inset:U,depth:Q=.7,height:X=.9}=Mr,lt=Z-L,ht=2.31*D,nt=ft=>{const vt=ft+ht;return X+.047*Math.sin(4.1*vt)+.039*Math.sin(7.6*vt+ht)+.024*Math.sin(15.1*vt)+(D>=4?.047:0)},ot=(ft,vt)=>Q*.41+Math.sin(Math.PI*vt)*(.072+.044*Math.sin(5.1*ft+ht)+.021*Math.cos(12*ft+3*vt))-.072*vt**6,O=new ts(lt,1,1,Math.ceil(lt/.14),5,4),tt=O.getAttribute("position");for(let ft=0;ft<tt.count;ft++){const vt=tt.getX(ft)+lt/2+L,xt=tt.getY(ft)+.5,bt=tt.getZ(ft)*2,Et=bt>0?ot(vt,xt):Q*.41-.039*xt**5;tt.setY(ft,xt*(nt(vt)-.044-.072*bt**4)),tt.setZ(ft,bt*Et)}O.computeVertexNormals(),O.rotateY(-Math.atan2($,st));const[it,rt]=J((L+Z)/2,U);v.push(O.translate(it,Y,rt));const ct=Yt(2206e3+D);for(let ft=0;ft<lt*650*_;ft++){const vt=y(ct,L,Z),xt=ct(),bt=xt<.32,Et=bt?1:y(ct,.14,.98),yt=bt?y(ct,-1,1):xt<.86?1:-1,wt=yt*(yt>0?ot(vt,Et):Q*.41-.039*Et**5),[qt,Wt]=J(vt,U-wt-y(ct,-.012,.049)),gt=Et*(nt(vt)-.072*yt**4)+y(ct,-.032,.021),St=.5+.3*Math.sin(3.8*vt+ht)+.2*Math.sin(10.9*vt+ht),zt=t0(ct,ct()<.13+.52*St?2:1);zt.r*=1.23+.32*St,zt.g*=.68+.21*St,zt.multiplyScalar((.54+.68*Et)*(.68+.69*St)),Me(i,qt,Y+gt,Wt,ct()*6,ft*2.4,ct()*6,y(ct,.064,.11),zt)}};for(const[D,L]of[[Ff,Ah],[Mr,Hs]]){const Z=L===Hs,J=Yt(Z?22062204:22052204),{inset:Y,depth:st=.7,height:$=.9}=D;for(const U of D.edges){const{solid:Q,len:X,dx:lt,dz:ht,rise:nt,point:ot}=L[U];for(const[O,tt]of Q){const it=O+(Z&&U===4?.48:O>0?.12:U===0?.15:-.08),rt=tt-(Z?U===2?.48:U===8?.84:-.08:tt<X||U===1?.12:U===6?.15:-.08);if(Z){sd(U,it,rt);continue}const[ct,ft]=ot((it+rt)/2,Y),vt=new ts(rt-it,$-.075,st-.12);vt.rotateY(-Math.atan2(ht,lt)),v.push(vt.translate(ct,nt+($-.075)/2,ft));for(let xt=0;xt<(rt-it)*650*_;xt++){const bt=y(J,it,rt),Et=J(),yt=$+.025*Math.sin(bt*6)+.013*Math.sin(bt*11),wt=Et<.38?yt+y(J,-.036,.02):y(J,.09,yt),qt=Et<.38?y(J,-.5,.5):Et<.82?-.46:.46,[Wt,gt]=ot(bt,Y+st*qt+y(J,-.025,.025)),St=t0(J,J()<.22?2:1).multiplyScalar(.64+.52*wt);Me(i,Wt,nt+wt,gt,J()*6,xt*2.4,J()*6,y(J,.052,.092),St)}}}}{const D=(wt,qt,Wt)=>{const[gt,St]=pt(qe,wt,qt);return new at(gt,Wt,St)},L=(wt,qt,Wt)=>{const gt=new Ws(wt),St=Math.max(48,3*Wt),zt=[{p:wt[0],radius:qt[0]}];for(let Pe=1;Pe<wt.length;Pe++){const $e=Math.max(1,Math.ceil(wt[Pe].distanceTo(wt[Pe-1])/.076));for(let s0=1;s0<=$e;s0++)zt.push({p:gt.getPoint((Pe-1+s0/$e)/(wt.length-1)),radius:Fe.lerp(qt[Pe-1],qt[Pe],s0/$e)})}const Bt=zt.length-1,Rt=[],Ht=[],le=[],ie=(qt[0]+qt[qt.length-1])*.5;for(let Pe=0;Pe<=Bt;Pe++){const{p:$e,radius:s0}=zt[Pe],d0=Pe===0||Pe===Bt?0:Math.max(0,Math.min(.008,.22*($e.y-zt[Pe-1].p.y),.22*(zt[Pe+1].p.y-$e.y)));for(let c0=0;c0<St;c0++){const f0=c0*2*Math.PI/St,w0=$e.y+d0*Math.sin(3*f0+Pe*.5),D0=.047*Math.sin(5*f0+w0*1.1)+.034*Math.cos(9*f0-w0*1.2),X0=Math.max(0,Math.sin(16*w0+2*f0))**3,co=12*f0+1.24*Math.sin(4*f0+w0*1.61)+.63*Math.cos(7*f0-w0*2.4),Jo=Fe.smoothstep(Math.cos(co),-.22,.95),sa=Math.sin(6*f0+31*w0+1.25*Math.sin(9*f0-w0*4.3)),ir=Math.min(.011,.082*s0)*Jo*(.8+.2*Math.sin(5*f0+3*w0)),lr=s0*(1+D0+.064*X0-.018)-ir-.0035*Math.max(0,sa)**4;if(le.push(-2+ie*Math.cos(f0),ie*Math.sin(f0)),Rt.push($e.x+lr*Math.cos(f0),w0,$e.z+lr*Math.sin(f0)),Pe===Bt)continue;const na=Pe*St+c0,sn=Pe*St+(c0+1)%St;Ht.push(na,na+St,sn,sn,na+St,sn+St)}}const je=Bt*St,Ve=je+St;Rt.push(...wt[0].toArray(),...wt[wt.length-1].toArray());for(let Pe=0;Pe<St;Pe++){const $e=(Pe+1)%St;Ht.push(Ve,Pe,$e,Ve+1,je+$e,je+Pe)}const Ze=new uo;Ze.setAttribute("position",new P0(Rt,3)),le.push(-2,0,-2,0),Ze.setAttribute("uv",new P0(le,2)),Ze.setIndex(Ht),Ze.computeVertexNormals(),x.push(Ze)},Z=D(-6.022,1.554,2.236),J=D(-5.93,1.078,2.84),Y=D(-5.75,.55,3.5),st=D(-5.88,.046,4.39),$=D(-5.49,1.26,3.946);L([D(-7.567,1.724,-.051),D(-7.28,1.66,.6),D(-6.78,1.619,1.25),D(-6.36,1.58,1.75),Z,J,Y],[.202,.177,.161,.146,.142,.123,.109],20),L([J,D(-5.993,.71,3.491),st],[.086,.072,.054],12),L([Z,D(-5.711,1.624,2.903),D(-5.638,1.463,3.268),$],[.107,.092,.074,.056],12);const U=D(-7.55,1.96,1.67),Q=D(-7.37,2.73,3.28),X=D(-7.95,2.06,4.07),lt=D(-7.97,1.13,3.37),ht=D(-7.82,1.97,1.56),nt=D(-7.88,2.49,2.997);L([D(-7.57,1.84,-.046),D(-7.52,1.89,.71),U,D(-7.53,2.35,2.49),Q],[.156,.126,.109,.093,.074],16),L([U,D(-7.72,2.02,2.72),X],[.088,.074,.053],12),L([D(-7.64,1.72,-.03),D(-7.79,1.61,1.03),D(-7.86,1.53,2.13),lt],[.131,.102,.081,.067],14),L([D(-7.59,1.75,.17),D(-7.77,1.84,.73),ht,D(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),L([D(-7.56,1.83,.36),D(-7.46,1.74,.92),D(-7.42,1.77,1.49)],[.132,.102,.087],10),L([D(-7.13,1.65,.791),D(-6.995,1.74,1.018),D(-6.956,1.799,1.294)],[.125,.097,.082],10),L([U,D(-7.749,2.224,2.215),nt],[.097,.085,.057],12);const ot=[],O=[],tt=[],it=[.016,.031,.038,.03,.014,5e-4],rt=it.length-1,ct=(rt+1)*3;for(let wt=0;wt<=rt;wt++){const qt=wt/rt,Wt=qt*1.06,gt=it[wt],St=Math.sin(Wt)/1.06,zt=(1-Math.cos(Wt))/1.06,Bt=.56*Math.sin(5.65*qt-.84)-.11*Math.sin(11.8*qt);for(const ie of[-1,0,1]){const je=gt*((.84-.61*qt)*Math.abs(ie)+ie*Bt),Ve=gt*(1-.22*Math.max(0,ie*Bt)+.085*ie*Math.sin(9.5*qt));ot.push(ie*Ve,St+je*Math.sin(Wt),zt-je*Math.cos(Wt)),O.push(2.5+ie*.5,qt)}if(wt===rt)continue;const Rt=wt*3,Ht=Rt+2,le=ct+wt;tt.push(Rt,Rt+1,Rt+4,Rt,Rt+4,Rt+3,le,Ht,Ht+3,le,Ht+3,le+1)}for(let wt=0;wt<=rt;wt++){const qt=wt*9+3;ot.push(ot[qt],ot[qt+1],ot[qt+2]),O.push(2.5,wt/rt)}const ft=new uo;ft.setAttribute("position",new P0(ot,3)),ft.setAttribute("uv",new P0(O,2)),ft.setIndex(tt),ft.computeVertexNormals();const vt=new oo(ft,t.fronds),xt=Yt(31702974),bt=Yt(31690317),Et=Math.max(.8,_),yt=(wt,qt,Wt,gt)=>{const St=xt()*6.28;Wt=Math.ceil(Wt*(1.22+.26*Et));for(let zt=0;zt<Wt;zt++){const Bt=zt/(Wt-1),Rt=Fe.smoothstep(Bt,.45,.83),Ht=St+zt*2.39996+y(xt,-.095,.095),le=y(xt,-.19,.19)+.079+1.96*Bt+.63*Rt,ie=.18+.82*Fe.smoothstep(Bt,.06,.54)-.43*Rt,je=Math.min(1,gt*1.18)*y(xt,.74,1.16),Ve=Fe.smoothstep(Bt+y(bt,-.119,.119),.3,.96),Pe=Bt>.94&&xt()<.17?new ge(.092,.061,.034):new ge(.14,.205,.053).lerp(new ge(.03,.045,.026),Ve);Pe.multiplyScalar(y(xt,.57,1.55)*(1-.28*Bt));const $e=.022*je;Go.lerpVectors(wt,qt,.18*Bt*Bt*je/wt.distanceTo(qt)),Go.x+=Math.sin(Ht)*$e,Go.z+=Math.cos(Ht)*$e;let s0=gt*y(xt,.83,1.12)*(1-.25*(1-Bt)**5+.28*Rt);if(Uo.set(le,Ht,y(xt,-.28,.28),"YXZ"),Qo.setFromEuler(Uo),wt!==ht&&Go.y-s0<2.09&&Rt>.35){const d0=new at;for(let c0=0;c0<=rt;c0++){d0.fromArray(ot,c0*9+3).multiply(J0.set(je,s0,s0*ie)).applyQuaternion(Qo).add(Go);const[f0,w0]=we(qe,d0.x,d0.z);if(f0>-6.64-.75*Math.max(0,w0-2.4)||f0<-8.58||w0<2.05||w0>3.23){s0=Go.y-2.09;break}}}K0.compose(Go,Qo,J0.set(je,s0,s0*ie)),vt.add(K0,Pe)}};yt(Y,J,159,1.16),yt(st,D(-5.993,.71,3.491),154,1.19),yt($,D(-5.638,1.463,3.268),131,1.06),yt(Q,D(-7.53,2.35,2.49),165,1.17),yt(X,D(-7.72,2.02,2.72),148,1.19),yt(lt,D(-7.86,1.53,2.13),146,1.079),yt(nt,D(-7.749,2.224,2.215),104,.846),yt(ht,D(-7.77,1.84,.73),30,.46),s.add(vt.build("north-garden-yucca"))}const nr=[];let Tc=0;{const D=20*Math.PI/180,L=Math.cos(D),Z=Math.sin(D),J=ws.find(st=>st.id==="pool-link"),Y=Math.round(9e3*_);for(let st=0;st<Y;st++){const $=y(a,x0.x0+.9,x0.x1-.3),U=y(a,x0.z0+.9,x0.z1-1);if(sc($,U))continue;const Q=new ge(y(a,.05,.1),y(a,.12,.2),y(a,.025,.045)),X=y(a,-.35,.35),lt=a()*6.3,ht=y(a,-.3,.3),nt=y(a,.06,.11);if(C5($,U))continue;const ot=$+169.65,O=U-18.1;if(Math.abs(L*ot-Z*O)<.59+.06&&Math.abs(Z*ot+L*O)<.42+.06)continue;const tt=Fe.smoothstep(Math.hypot($+169,U-20),1.6,3.4),[it,rt]=we(qe,$,U),ct=Fe.smoothstep(Math.max(it+6.4,-it-10.7,rt-15.9,1.7-rt),0,1.7),ft=nt*Math.min(.36+.64*tt,.13+.87*ct);Tc++,!(Mn(J,$,U).d<J.hw+.36+.7*ft)&&(nr.push(Tc),Me(d,$,0,U,X,lt,ht,ft,Q))}}for(const D of ql.trees.slice(1)){const[L,Z]=D.point;T(L,0,Z,L,D.trunk+.54,Z,.065,.04),W(L,D.trunk+D.crownHeight/2,Z,D.crown/2,960,1,h,.076),j.push({x:L,z:Z,r:.15})}for(const D of Cn.cypresses)Te(D.at[0],D.at[1],D.height);for(const D of Ma.planters){const L=D.id===Cn.lamp.bed?$t(!0):void 0,Z=(D.o[0]+D.o[1])/2;n0(...pt(vo,D.s[0],Z),...pt(vo,D.s[1],Z),D.planting.height,.34);for(let J=D.s[0]+.2;J<D.s[1];J+=.37){const[Y,st]=pt(vo,J,Z),$=D.id==="elena-south-east-bed-mouth"&&J<1.8,U=y(Ot,1.14,1.38);W(Y,$?U-.075:U,st,$?.159:.245,126,0,h,.068,{col:()=>new ge(.85,.15,.025),frac:.12,sc:m,size:.044})}L==null||L()}{const D=Yt(23302358),L=Yt(23302367),Z=new ts(2,2,2,32,10,4).toNonIndexed(),J=Z.getAttribute("position");for(let yt=0;yt<J.count;yt++){const wt=J.getX(yt),qt=J.getY(yt),Wt=J.getZ(yt),gt=1-Fe.smoothstep(wt,-1,-.72),St=Fe.smoothstep(qt,.38,1),zt=3.51+1.64*wt+gt*.07*Wt*Wt-.035*(1-gt)*St,Rt=.097+(1.28-.94*gt+.042*Math.cos(6*zt+Wt)+.026*Math.sin(15*zt)-.042*Wt*Wt-.097)*(.5+.5*qt),Ht=Fe.smoothstep(Rt,.16,.39),le=.012*Math.sin(11*zt+5*qt),ie=-1.125+.072*Wt+Ht*(.041-.014*St+le+Wt*(.047-.021*St-.021*gt)),[je,Ve]=pt(vo,zt,ie);J.setXYZ(yt,je,Rt,Ve)}Z.computeVertexNormals(),v.push(Z);const Y=new ks,st=new at,$=new at;for(let yt=0;yt<J.count;yt+=3){Y.setFromAttributeAndIndices(J,yt,yt+1,yt+2),Y.getNormal(st);const wt=st.x*vo.cx+st.z*vo.cz,qt=Math.max(wt,Math.abs(st.x*vo.ax+st.z*vo.az),st.y,0),Wt=Math.floor(Y.getArea()*qt*2130*Math.sqrt(_)+D());for(let gt=0;gt<Wt;gt++){$.lerpVectors(Y.a,Y.b,D()).lerp(Y.c,1-Math.sqrt(D()));const[,St]=we(vo,$.x,$.z),zt=Math.min(y(D,.052,.085),.87*(St+1.222),.87*($.y-.153));if(zt<.036)continue;const Bt=t0(D,D()<.24?2:0).multiplyScalar(y(D,.86,1.53)+.32*$.y);if(Me(i,$.x,$.y,$.z,y(D,.34,2.57),D()*6.28,D()*6.28,zt,Bt),$.y>1.13&&wt>.2&&L()<.012)for(let Rt=0;Rt<4;Rt++)Me(m,$.x,$.y,$.z,L()*6,Rt*2.4,L()*6,.036,new ge(.87,.081,.018))}}const U=Yt(23302196),Q=Cn.lamp,X=f.geo.getAttribute("position");for(const[yt,wt,qt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Wt=0;Wt<46;Wt++){const[gt,St]=pt(vo,yt+y(U,-.036,.036),wt+y(U,-.018,.018)),zt=y(U,.54,1.18)*qt;Uo.set(-y(U,.16,1.08),2.4*Wt,y(U,-.3,.3),"YXZ"),K0.compose(Go.set(gt,.104,St),Qo.setFromEuler(Uo),J0.setScalar(zt));let Bt=!0;for(let Rt=0;Rt<X.count;Rt++){$.fromBufferAttribute(X,Rt).applyMatrix4(K0);const[Ht,le]=we(vo,$.x,$.z),ie=.094*zt*Math.abs(X.getY(Rt));if(le-ie<-1.239||le+ie>-.856||Math.hypot(Ht-Q.s,le-Q.o)<.096+ie||$.y-ie<.168&&(Ht-ie<.982||le-ie<-1.218||le+ie>-1.032)){Bt=!1;break}}Bt&&f.add(K0,t0(U,2).multiplyScalar(y(U,.71,1.85)))}const lt=Yt(2265067);for(let yt=0;yt<24;yt++){const[wt,qt]=pt(vo,1.143+y(lt,-.012,.012),-1.541+y(lt,-.012,.012)),Wt=y(lt,.19,1.03);Me(f,wt,-.001,qt,-Wt,.55+y(lt,-.23,.305),y(lt,-.09,.09),y(lt,.073,.114)+.033*Wt,t0(lt,2).multiplyScalar(y(lt,.82,1.68)))}const ht=(yt,wt,qt)=>{const[Wt,gt]=pt(vo,yt,wt);return new at(Wt,qt,gt)},nt=Yt(22872330),ot=new at,O=(yt,wt,qt,Wt)=>T(yt.x,yt.y,yt.z,wt.x,wt.y,wt.z,qt,Wt),tt=[1.848,-1.073,1.288];let it=ht(1.88,-1.146,.096);for(const[yt,wt,qt,Wt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...tt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const gt=ht(yt,wt,qt);O(it,gt,.015,.011),it=gt;for(let St=0;St<4;St++){const zt=yt-Wt*(1-.45*St),Bt=St===0?-.963:y(nt,-1.09,-.976),Rt=ht(zt,Bt,qt+y(nt,-.075,.156));O(gt,Rt,.007,.003);for(let Ht=0;Ht<Math.round(48*_);Ht++)ot.lerpVectors(gt,Rt,nt()),Me(h,ot.x,ot.y,ot.z,nt()*3,2.4*Ht,nt()*6,y(nt,.038,.081),t0(nt).multiplyScalar(y(nt,.92,1.64)));if(St===0&&(qt<.4||qt>1.2))for(let Ht=0;Ht<9;Ht++)ot.lerpVectors(gt,Rt,y(nt,.7,1)),Me(m,ot.x,ot.y,ot.z,2.4*Ht,nt()*6,nt()*6,y(nt,.023,.043),new ge(.92,y(nt,.035,.14),.012))}}const rt=Yt(22872358),ct=(yt,wt,qt,Wt=1)=>{const gt=new at,St=new at,zt=new at,Bt=new at,Rt=new at,Ht=new H0;let le=rt()*Math.PI;for(const[ie,je,Ve]of wt){const Ze=ht(ie,je,Ve);O(yt,Ze,qt,.76*qt),qt*=.76,gt.subVectors(Ze,yt).normalize();const Pe=.011/(_*yt.distanceTo(Ze));for(let $e=Pe*rt();$e<1;$e+=Pe*y(rt,.49,1.69)){ot.lerpVectors(yt,Ze,$e),le+=y(rt,.88,2.18),St.set(0,1,0),Math.abs(gt.y)>.93&&St.set(1,0,0),St.cross(gt).normalize().applyAxisAngle(gt,le);const s0=Wt*y(rt,.039,.067)*(.83+Math.min(.25,55*qt));for(const d0 of[-1,1]){zt.copy(St).multiplyScalar(d0).applyAxisAngle(gt,y(rt,-.35,.35)),zt.addScaledVector(gt,y(rt,.16,.85)),zt.y+=y(rt,-.24,.42),zt.normalize(),Bt.crossVectors(zt,gt).normalize().applyAxisAngle(zt,y(rt,-.89,.89)),Ht.makeBasis(Bt,zt,Rt.crossVectors(Bt,zt)),Ht.scale(Rt.setScalar(s0*y(rt,.72,1.07))).setPosition(ot);const c0=t0(rt,rt()<.3?2:0).multiplyScalar(y(rt,.79,1.53));h.add(Ht,c0)}}yt=Ze}return yt},ft=ct(ht(...tt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),vt=ct(ft,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),xt=ct(ft,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ct(vt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ct(vt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const bt=ct(ht(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Et=ct(bt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ct(bt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ct(bt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ct(Et,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ct(Et,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ct(Et,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ct(xt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ct(xt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const D of fc){const[L,Z,J,Y]=D;for(let st=0;st<3800*_;st++){const $=a(),U=a(),Q=tt=>(1-U)*(L[tt]+(Z[tt]-L[tt])*$)+U*(Y[tt]+(J[tt]-Y[tt])*$),X=Q(0),lt=Q(1),ht=y(a,-.38,.38),nt=a()*6.28,ot=y(a,.035,.076),O=t0(a,2);Math.hypot(X+154.68,lt-61.42)<.445||Me(d,X,.098,lt,ht,nt,0,ot,O)}}{const D=Yt(23422539);for(let L=0;L<3;L++){const Z=L*2.4;for(let J=0;J<5;J++){const Y=Z+y(D,-.35,.39),st=.094+.016*J+y(D,-.007,.007),$=new zs(1,0);$.scale(y(D,.013,.027),y(D,.007,.014),y(D,.021,.043)),$.rotateY(Y+y(D,-.82,.82)),$.translate(De+st*Math.sin(Y),.095,Xe+st*Math.cos(Y)),b.push($)}}for(let L=0;L<37;L++){const Z=D()*Math.PI*2,J=y(D,.137,.257),Y=De+J*Math.sin(Z),st=Xe+J*Math.cos(Z),$=D()<.39,U=Math.floor(y(D,3,8));for(let Q=0;Q<U;Q++){const X=$?new ge(.29,.19,.058):t0(D,2),lt=y(D,.022,.047);Uo.set(y(D,.43,1.26),Z+Q*2.4,y(D,-.21,.21),"YXZ"),Go.set(Y+y(D,-.009,.009),.097,st+y(D,-.009,.009)),J0.set(lt*y(D,1.55,2.65),lt,lt),d.add(K0.compose(Go,Qo.setFromEuler(Uo),J0),X.multiplyScalar(y(D,.61,1.32)))}}}for(const D of[-1,1]){const[L,Z]=pt(to,-1.55,D*1.34);for(let st=0;st<24;st++)Me(p,L,b0+.08,Z,-y(Ot,.14,.83),st*2.4,0,y(Ot,.65,1.42),t0(Ot,0));const[J,Y]=pt(to,is-1.65,D*.83);w.obox(J,Y,1,0,.013,.013,2.82,3.46),W(J,2.78,Y,.36,325,1,h,.075);for(let st=0;st<6;st++){const $=st*2.39;for(let U=0;U<11;U++)Me(h,J+Math.cos($)*.22,2.73-U*.05,Y+Math.sin($)*.22,2.1,$+U,0,.135,t0(Ot,0))}}_e(-122.57,81.95,7.1),Se(-138.07,82.45,4.3,2.2,!0),Se(-142.07,86.45,5.7,3.4,!1),Se(-139.07,98.45,5.5,2.6,!1);for(const[D,L]of[[-138.05,90.98],[-138,92.04],[-137.45,93.42]])he(D,L,2.6);n0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let D=0;D<32;D++){const L=D/32,Z=-138.39+L*3.68,J=90.36+L*8.22;W(Z,y(Ot,1.27,1.48),J,y(Ot,.21,.32),90,1,h,.085,{col:()=>new ge(.71,.024,.04),frac:.085,sc:m,size:.057})}n0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let D=0;D<9;D++)W(-134.95-D*.2,1.37,98.66+D*.12,.235,80,1,h,.08,{col:()=>new ge(.71,.024,.04),frac:.09,sc:m,size:.055});const nd=$t();n0(-135.95,83.3,-125,82.1,1.15,.65),n0(-124.9,82.1,-118.3,83.5,1.14,.69),nd();const ad=$t();n0(-118.2,86.22,-117.1,93.57,1.04,.85),ad();const rd=$t();n0(-118.6,94.7,-127.7,100.67,.87,.62,.74),rd();for(const[D,L]of[[-123.85,81.3],[-121.22,81.9]])he(D,L,2.38);const cd=$t();for(const[D,L]of[[-118.35,87.51],[-118.17,88.23]])he(D,L,2.38);cd();const id=$t();Se(-112.4,84.9,5.7,3.3,!1),_e(-111.8,89.3,8.7),Te(-115.2,86.8,5.4),id();const ys=Yt(23612202);for(const D of[-1,1]){const L=($,U,Q)=>{const[X,lt]=pt(ke,zo.a0+$,D*U);return[X,He+Q,lt]},Z=L(.58,1.18,0),J=L(.26,1.09,1.19),Y=L(.205,.99,2.28);T(...Z,...J,.031,.019),T(...J,...Y,.019,.013);const st=D>0?6:3;for(let $=0;$<st;$++){const U=.24+.77*$/(st-1),Q=D>0&&($===2||$===4||$===5),X=L(.095,U+.08,2.47+ys()*.055),lt=L(-.21,U,Q?2.74+ys()*.26:2.45+ys()*.12);T(...Y,...X,.01,.007),T(...X,...lt,.007,.004);const ht=L(-.25,U-.08,lt[1]-He-.16);T(...lt,...ht,.004,.002);for(const[nt,ot]of[[X,lt],[lt,ht]])for(let O=0;O<29*_;O++){const tt=ys(),it=nt[0]+tt*(ot[0]-nt[0]),rt=nt[1]+tt*(ot[1]-nt[1]),ct=nt[2]+tt*(ot[2]-nt[2]);Me(h,it,rt,ct,ys()*3,O*2.4,ys()*6,y(ys,.064,.125),t0(ys,1).multiplyScalar(y(ys,.78,1.68))),Q&&O%4===0&&Me(u,it,rt,ct,ys()*6,ys()*6,ys()*6,.078,Wo(ys))}}}const Jn=Yt(2361),d1=(D,L,Z=.065)=>{const[J,Y]=pt(ke,zo.a1-Z,D);return[J,He+L,Y]},xl=d1(-.74,.65),bl=d1(-.49,1.06);T(...d1(-1.09,0,.2),...xl,.026,.018),T(...xl,...bl,.018,.012);for(const D of[-.96,-.69,-.38,-.16,.31,.72,.94]){const L=d1(D*.78-.13,y(Jn,1.43,1.89)),Z=d1(D,y(Jn,1.94,2.24),.1);T(...bl,...L,.008,.005),T(...L,...Z,.005,.002);for(let J=0;J<42*_;J++){const Y=Jn(),st=L[0]+Y*(Z[0]-L[0]),$=L[1]+Y*(Z[1]-L[1]),U=L[2]+Y*(Z[2]-L[2]);Me(h,st,$,U,Jn()*3,J*2.4,Jn()*6,y(Jn,.055,.098),t0(Jn,1))}}const Pa=(D,L,Z,J,Y,st,$)=>{const U=L<0||D<0,Q=U?.138:.385,X=Yt($),lt=new zs(1,3),ht=lt.getAttribute("position"),nt=it=>Math.sign(it)*Math.pow(Math.abs(it),U?.47:.86),ot=Q+Y*.42;for(let it=0;it<ht.count;it++){const rt=ht.getX(it),ct=ht.getY(it),ft=ht.getZ(it),vt=Math.sin(8*rt+4*ct+12*ft+$),xt=L+J*nt(ft),[bt,Et]=pt(ae,-D+Z*nt(rt)+.0101*xt,xt);ht.setXYZ(it,bt,ot+Y*nt(ct)*(.58+.045*vt),Et)}lt.computeVertexNormals(),v.push(lt);const O=new at,tt=new at;for(let it=0;it<st*_;it++){const rt=3*Math.floor(X()*ht.count/3);if(O.fromBufferAttribute(ht,rt).lerp(tt.fromBufferAttribute(ht,rt+1),X()),O.lerp(tt.fromBufferAttribute(ht,rt+2),1-Math.sqrt(X())),O.y<(U?.198:Q+.004))continue;const ct=Fe.smoothstep(O.y,ot,Q+Y),ft=t0(X,1).multiplyScalar(y(X,.65,1.28)+.46*ct);U||ft.multiplyScalar(.68),ft.r*=1.18+.3*ct,Me(i,O.x,O.y,O.z,y(X,.25,1.82),it*2.4,X()*6.28,y(X,.036,U?.063:.074),ft)}};Pa(1.128,-1.347,.162,.382,.235,2950,28001),Pa(1.38,-1.128,.205,.161,.224,1820,28002),Pa(1.17,1.27,.16,.22,.13,400,29671),Pa(1.46,1.55,.21,.18,.16,460,29672),Pa(1.23,1.91,.19,.22,.19,510,29673);for(const[D,[L,Z,J,Y]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Pa(-1.15,L,J,Z,Y,610,21970+D);const on=Yt(2197),Qn=Yt(2799),ta=[],ea=(D,L,Z)=>{const[J,Y]=pt(ae,D+.0101*L,L);return new at(J,Z,Y)},ar=(D,L,Z)=>{T(D.x,D.y,D.z,L.x,L.y,L.z,Z?.005:.009,.002,Z?x:ta);const J=new at,Y=Math.round((Z?16:24)*_);for(let st=0;st<Y;st++){J.lerpVectors(D,L,.09+.91*(st+1)/Y);const $=Z?y(Qn,.22,1.44):y(Qn,1.32,2.68),U=Z?y(Qn,.031,.068):y(Qn,.075,.148),Q=t0(Qn,1).multiplyScalar(y(Qn,.54,1.26));Z?Q.multiply(new ge(1.74,1.11,1.44)):Q.multiply(new ge(1.48,1.23,1.06)),Me(Z?i:h,J.x,J.y,J.z,$,2.4*st,Qn()*6.28,U,Q)}};for(let D=0;D<28;D++){const L=-1.53+D*.112,Z=ea(1.15,L,.115),J=ea(y(on,1.1,1.19),L,y(on,.19,.28));T(Z.x,Z.y,Z.z,J.x,J.y,J.z,.014,.009);for(let Y=0;Y<6;Y++){const st=ea(y(on,1.01,1.3),L+y(on,-.096,.096),y(on,.34,.43)+.027*Math.cos(D*.45));ar(J,st,!0)}}const Aa=D=>Ft(D.map(([L,Z,J,Y])=>{const st=ea(L,Z,J),[$,U]=we(ke,st.x,st.z);return[$,U,J,Y]}),ta),ld=[Aa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Aa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Aa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Aa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Aa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Aa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const f1=Yt(21972799);for(const[D,L]of ld.entries()){const Z=D===0?11:31;for(let J=0;J<Z;J++){const Y=L.getPointAt((D===0?.59:.38)+(D===0?.41:.62)*J/(Z-1)),[st,$]=we(ae,Y.x,Y.z),U=ea(y(on,1.38,1.66),$+y(on,-.13,.13),Y.y+y(on,-.33,.26));ar(Y,U,!1);const Q=Y.clone().lerp(U,.64);ar(Q,ea(st-.0101*$-.12,$+y(on,-.16,.16),U.y+.14),!1);const X=2+Math.floor(4*f1());for(let lt=0;lt<X;lt++){const ht=Y.clone().lerp(U,y(f1,.22,.98)),nt=ea(y(f1,1.26,1.62),$+y(f1,-.12,.12),ht.y+y(f1,-.23,.09));ar(ht,nt,!1)}}}{const D=Ur.walls.find(ot=>ot.id===Cn.sign.wall),[L,Z]=D.points,J=r0(L,[Z[0]-L[0],Z[1]-L[1]]),Y=(ot,O,tt)=>{const[it,rt]=pt(J,ot,-D.thickness/2-tt);return new at(it,O,rt)},st=Yt(23422286),$=Yt(22862342),U=(ot,O,tt,it,rt)=>{T(ot.x,ot.y,ot.z,O.x,O.y,O.z,tt,it);const ct=new at;for(let ft=0;ft<Math.round(rt*_);ft++){ct.lerpVectors(ot,O,st());const vt=t0(st,1).multiplyScalar(y(st,.85,1.72));Me(h,ct.x,ct.y,ct.z,y(st,.44,2.62),ft*2.4,y(st,-.8,.8),y(st,.041,.083),vt)}},Q=Y(1.76,.064,.29),X=Y(1.65,.52,.139),lt=Y(1.71,.93,.115),ht=Y(1.44,1.34,.136);U(Q,X,.026,.019,8),U(X,lt,.019,.014,16),U(lt,ht,.014,.009,25);const nt=[[ht,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ht,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[lt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[X,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[ot,O]of nt){let tt=ot;for(const[it,[rt,ct]]of O.entries()){const ft=Y(rt,ct,y(st,.11,.195));U(tt,ft,.009-.0014*it,.006-.001*it,it===0?19:10);const vt=Y(rt+.04,ct+y(st,-.07,.054),y(st,.2,.26));U(ft,vt,.003,.001,12);const xt=ct>1?5:3;for(let bt=0;bt<xt;bt++){const Et=tt.clone().lerp(ft,(bt+.5)/xt),[yt]=we(J,Et.x,Et.z),wt=Y(yt+y($,-.035,.075),Math.min(1.51,Et.y+y($,-.108,.072)),y($,.206,.312));U(Et,wt,.003,.001,29)}tt=ft}}for(let ot=0;ot<52;ot++){const O=Y(y(st,1.42,1.95),.07,y(st,.255,.36)),tt=Y(y(st,1.16,2.17),y(st,.24,.56),y(st,.15,.56));U(O,tt,.007,.002,23)}}{const D=Yt(228719),L=Yt(228759),Z=new zs(1,2),J=Z.getAttribute("position"),Y=ot=>Math.sign(ot)*Math.pow(Math.abs(ot),.65);for(let ot=0;ot<J.count;ot++){const O=Y(J.getX(ot)),tt=Y(J.getY(ot)),it=Y(J.getZ(ot)),[rt,ct]=pt(et,-1.014+.29*O,-.952+.052*it),ft=.348-.045*O+.014*Math.sin(7*O+3*it);J.setXYZ(ot,rt,.052+(.5+.5*tt)*(ft-.052),ct)}Z.computeVertexNormals(),v.push(Z);for(const[ot,O]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let tt=0;tt<9;tt++){const[it,rt]=pt(et,ot+y(D,-.021,.021),y(D,-.974,-.935)),ct=tt%3-1,[ft,vt]=pt(et,ot+y(D,-.038,.043),-.948+ct*.047+y(D,-.013,.013)),xt=O+y(D,-.032,.023)-.022*Math.abs(ct);T(it,0,rt,ft,xt,vt,.003,.001);for(let bt=0;bt<3;bt++)Me(h,ft,xt,vt,y(D,.46,1.37),tt*1.84+bt*2.14,y(D,-.49,.49),y(D,.029,.048),t0(D,2))}const st=new ks,$=new at,U=new at,Q=new at,X=new at,lt=new at,ht=new H0,nt=Yt(228764);for(let ot=0;ot<J.count;ot+=3){st.setFromAttributeAndIndices(J,ot,ot+1,ot+2).getNormal(U);const O=-U.x*et.cx-U.z*et.cz,tt=U.x*et.ax+U.z*et.az,it=Math.max(.09,O,-tt,.87*U.y),rt=Math.floor(5400*Math.sqrt(_)*st.getArea()*it+L());for(let ct=0;ct<rt;ct++){$.lerpVectors(st.a,st.b,L()).lerp(st.c,1-Math.sqrt(L()));const ft=$.y<.177;if(ft&&($.y<.074||O<.15))continue;const vt=ft?nt:L;Q.set(0,1,0),Math.abs(U.y)>.95&&Q.set(1,0,0),Q.cross(U).normalize().applyAxisAngle(U,vt()*6.28).addScaledVector(U,y(vt,.29,.96)).normalize(),X.crossVectors(Q,U).normalize().applyAxisAngle(Q,y(vt,-.64,.64)),ht.makeBasis(X,Q,lt.crossVectors(X,Q));const[xt,bt]=we(et,$.x,$.z),Et=Math.min(y(vt,.037,.059),.88*(xt+1.356),.88*(-.818-bt)),yt=t0(vt,2).multiplyScalar(y(vt,.65,1.31)+.48*Fe.smoothstep($.y,.21,.39));yt.r*=1.23,yt.b*=.63,h.add(ht.scale(lt.setScalar(Et)).setPosition($),yt)}}}{const D=Yt(23582367),L=Yt(21962245),Z=(O,tt,it)=>{const[rt,ct]=pt(et,O,tt);return new at(rt,it,ct)},J=O=>{Ft(O.map(([ct,ft,vt,xt])=>{const[bt,Et]=we(ke,...pt(et,ct,ft));return[bt,Et,vt,xt]}),ta);const[tt,it,rt]=O[O.length-1];return Z(tt,it,rt)},Y=(O,tt,it,rt)=>T(O.x,O.y,O.z,tt.x,tt.y,tt.z,it,rt,ta);J([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const st=J([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),$=J([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),U=J([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Q=[[st,-.862,.51,2.72],[st,-.96,.73,2.98],[st,-1.18,.64,3.18],[st,-1.29,.91,2.92],[st,-1.33,.37,3.14],[U,-1.13,1.09,3.22],[U,-1.39,.82,3.435],[U,-1.63,.51,3.43],[U,-1.71,1.1,3.16],[U,-1.89,.81,3.448],[$,-1.66,.56,2.81],[$,-1.93,.42,3.15],[$,-2.18,.59,3.01],[$,-2.12,.88,3.31],[$,-2.02,1.09,2.94],[$,-1.99,.56,2.76],[st,-1.21,.65,2.635],[U,-1.66,.69,3.2],[$,-1.99,.59,3.3]],X=new at;for(const[O,tt,it,rt]of Q){const ct=Z(tt,it,rt);Y(O,ct,y(D,.009,.015),.006);for(let ft=0;ft<12;ft++){const vt=ft*2.4+y(D,-.44,.44),xt=y(D,.072,.213),bt=O.clone().lerp(ct,y(D,.26,.98)),Et=rt+y(D,-.12,.186),yt=Math.max(Math.min(Et,bt.y)<2.98?.444:.22,it+xt*Math.cos(vt)),wt=Z(tt+xt*Math.sin(vt),yt,Et);Y(bt,wt,.004,.002);const qt=Fe.smoothstep(Et,2.68,3.49),Wt=Math.round(42*_);for(let gt=0;gt<Wt;gt++){const St=Math.sqrt((gt+L())/Wt);X.lerpVectors(bt,wt,St);const zt=qt*St,Bt=t0(L,L()<.39+.61*zt?2:1).multiplyScalar(y(L,.73,1.48)+zt*1.17);Bt.r*=1.05+.51*zt,Me(h,X.x,X.y,X.z,y(L,.38,2.65)-.29*zt,vt+2.4*gt,L()*6.28,y(L,.05,.091),Bt)}}}const lt=Z(-1.64,.36,3.124),ht=Z(-1.48,-.05,3.018),nt=Z(-1.454,-.247,2.862);Y(U,lt,.014,.011),Y(lt,ht,.011,.009),Y(ht,nt,.009,.008);const ot=Yt(21962248);for(const[O,tt,it,rt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ct=Z(O,tt,it);Y(nt,ct,.007,.004);for(let ft=0;ft<7;ft++){const vt=2.4*ft,xt=nt.clone().lerp(ct,y(ot,.31,.98)),bt=Z(O+rt*Math.cos(vt),tt+.038*Math.sin(vt),it+y(ot,-.107,.073));Y(xt,bt,.003,.0015);const Et=Math.round(34*_);for(let yt=0;yt<Et;yt++){X.lerpVectors(xt,bt,Math.sqrt((yt+ot())/Et));const wt=t0(ot,ot()<.39?2:1).multiplyScalar(y(ot,.73,1.48));Me(h,X.x,X.y,X.z,y(ot,.87,2.73),vt+yt*2.4,ot()*6.28,y(ot,.043,.079),wt)}}}}{const D=Yt(21962287),L=Yt(22872197),Z=(nt,ot,O)=>{const[tt,it]=pt(et,nt,-O);return new at(tt,ot,it)},J=(nt,ot,O,tt)=>T(nt.x,nt.y,nt.z,ot.x,ot.y,ot.z,O,tt),Y=Z(1.13,.31,.34),st=Z(1.19,1.39,.27),$=Z(1.04,1.67,.236),U=Z(.82,2.08,.268);J(Y,st,.032,.022),J(st,$,.022,.016),J($,U,.016,.011);const Q=[[U,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[U,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[$,[[.81,1.92],[.69,1.86],[.65,1.61]]],[st,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[U,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[U,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[$,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[nt,ot]of Q){let O=nt;for(const[tt,[it,rt]]of ot.entries()){const ct=Z(it,rt,y(D,.295,.359));J(O,ct,.011-.0015*tt,.009-.0014*tt);const ft=rt>2.3?10:4;for(let vt=0;vt<ft;vt++){const xt=O.clone().lerp(ct,(vt+.5)/ft),bt=Z(it+y(D,-.018,.098),rt+y(D,Math.abs(it)<.46?-.01:-.075,.132),y(D,.326,.459));J(xt,bt,.004,.0018);const Et=new at;for(let wt=0;wt<Math.round(9*_);wt++)Et.lerpVectors(xt,bt,L()),Me(h,Et.x,Et.y,Et.z,y(L,.42,2.41),wt*2.4,L()*6.28,y(L,.048,.103),t0(L,1));if(vt%4===0)continue;const yt=Wo(L);for(let wt=0;wt<Math.round(13*_);wt++)Et.lerpVectors(xt,bt,y(L,.42,1)),Me(u,Et.x,Et.y,Et.z,L()*6,L()*6,L()*6,y(L,.027,.059),yt.clone().multiplyScalar(y(L,.65,1.34)))}O=ct}}const X=Yt(228741),lt=Yt(219641),ht=[[U,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[U,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[$,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[$,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[U,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[U,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[U,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[nt,ot]of ht){let O=nt;for(const[tt,it]of ot){const rt=Z(tt,it,y(X,.355,.452));J(O,rt,O===nt?.016:.01,.007);for(let ct=0;ct<8;ct++){const ft=O.clone().lerp(rt,(ct+.5)/8),[vt]=we(et,ft.x,ft.z),xt=y(X,-.132,.205),bt=Z(vt+y(X,-.094,.094),Math.max(Math.abs(vt)<.6?2.56:0,ft.y+xt),y(X,.367,.592));J(ft,bt,.004,.0015);const Et=new at;for(let yt=0;yt<Math.round(24*_);yt++)Et.lerpVectors(ft,bt,lt()),Me(h,Et.x,Et.y,Et.z,y(lt,.32,2.7),yt*2.4,lt()*6,y(lt,.046,.091),t0(lt).multiplyScalar(y(lt,.86,1.72)));if(X()<.17)for(let yt=0;yt<6;yt++)Et.lerpVectors(ft,bt,y(lt,.7,1)),Me(u,Et.x,Et.y,Et.z,lt()*6,lt()*6,lt()*6,y(lt,.026,.051),Wo(lt))}O=rt}}}{const D=Yt(22872196),L=new zs(1,7),Z=L.getAttribute("position"),J=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<Z.count;O++){const tt=Z.getX(O),it=Z.getY(O),rt=Z.getZ(O),ct=.014*Math.sin(13*tt+9*rt+8*it),ft=J(it),vt=.068*Math.sin(5*tt+1.7*rt)+.044*Math.cos(8*rt-3*tt),xt=.86+.545*ft+(.5+.5*ft)*vt,bt=Fe.smoothstep(ft,-.96,-.08),Et=Fe.smoothstep(xt,.427,.62),yt=Et*Fe.smoothstep(tt,-.14,.75),wt=1.145+.125*bt+J(tt)*(.47+.111*bt+ct-.055*ft*ft)+yt*(.269-.062*ft+.026*Math.cos(8*rt+4*it)),qt=-.56-.04*bt+J(rt)*(.291+.024*bt+ct-.052*ft*ft)-Et*(.042+.029*Math.max(0,-rt))-.026*yt,[Wt,gt]=pt(et,wt,qt);Z.setXYZ(O,Wt,xt,gt)}L.computeVertexNormals(),v.push(L);const Y=new at,st=new at,$=O=>{const tt=3*Math.floor(O()*Z.count/3);Y.fromBufferAttribute(Z,tt).lerp(st.fromBufferAttribute(Z,tt+1),O()),Y.lerp(st.fromBufferAttribute(Z,tt+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*_);O++){if($(D),Y.y<.522)continue;const tt=Fe.smoothstep(Y.y,.34,1.4),it=t0(D,2).multiplyScalar(y(D,.75,1.46)+tt*.69);Me(h,Y.x,Y.y,Y.z,y(D,.12,2.36),O*2.4,D()*6.28,y(D,.052,.082),it)}const U=Yt(22872143);for(let O=0;O<38;O++){const tt=.783+.835*(O+U())/38,it=.303*Fe.smoothstep(tt,1.4,1.61),[rt,ct]=pt(et,tt,y(U,-.909,-.849)),[ft,vt]=pt(et,tt+it+y(U,-.07,.117),y(U,-.995,-.944)),xt=y(U,.524,.736),bt=.471;T(rt,.349,ct,rt,bt,ct,.006,.004),T(rt,bt,ct,ft,xt,vt,.004,.002);for(let Et=0;Et<Math.round(37*_);Et++){const yt=U(),wt=t0(U,U()<.44?2:0).multiplyScalar(y(U,.82,1.51));Me(i,rt+yt*(ft-rt),bt+yt*(xt-bt),ct+yt*(vt-ct),y(U,.31,2.24),Et*2.4,U()*6,Math.min(.82*(bt+yt*(xt-bt)-.425),y(U,.043,.079)),wt)}}const Q=Yt(25402196),X=Yt(21962286);for(let O=0;O<340;O++){$(X);const[tt,it]=we(et,Y.x,Y.z);if(Y.y<.76||tt>.89||it>-.51)continue;const[rt,ct]=pt(et,Math.max(.592,tt-y(X,.08,.175)),it-.066),ft=Y.y+y(X,-.018,.131);T(Y.x,Y.y,Y.z,rt,ft,ct,.005,.002);for(let vt=0;vt<Math.round(15*_);vt++){const xt=X();Me(i,Y.x+(rt-Y.x)*xt,Y.y+(ft-Y.y)*xt,Y.z+(ct-Y.z)*xt,y(X,.27,2.1),vt*2.4,X()*6,y(X,.045,.073),t0(X,2))}if(O%2)for(let vt=0;vt<5;vt++)Me(i,rt,ft,ct,X()*6,vt*2.4,X()*6,y(X,.023,.045),t0(Q,2))}const lt=Yt(21962327);for(let O=0;O<192;O++){$(lt);const[tt,it]=we(et,Y.x,Y.z);if(Y.y<.55||it>-.77&&Y.y<1.25)continue;const[rt,ct]=pt(et,tt+y(lt,-.024,.024),Math.max(-1.023,it-(it<-.77?.044:.016))),ft=Y.y+y(lt,.012,.061);T(Y.x,Y.y,Y.z,rt,ft,ct,.004,.002);const vt=3+Math.floor(lt()*4),xt=it<-.83&&tt>.89&&ft>.77&&ft<1.24&&(tt>1.58||O%2===0),bt=Math.abs(tt-.85)<.035&&ft>1.3&&ft<1.4&&it>-.86&&it<-.68||Math.abs(tt-1.71)<.08&&ft>1.37&&it>-.8&&it<-.71;for(let Et=0;Et<vt;Et++){const yt=y(lt,.68,1.25),wt=xt?new ge(.49*yt,.63*yt,.99*yt):t0(Q,2).multiplyScalar(yt);bt&&wt.setRGB(.42*yt,.56*yt,.95*yt),Me(xt?m:i,rt,ft,ct,y(lt,.15,2.45),Et*2.4+O,lt()*6.28,y(lt,.021,.044),wt)}}const ht=Yt(22872146),nt=new Kd,ot=new ks;nt.direction.set(et.cx,0,et.cz);for(const[O,tt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[it,rt]=pt(et,O+y(ht,-.036,.051),-1.12);nt.origin.set(it,tt-.052,rt);let ct=1/0;for(let bt=0;bt<Z.count;bt+=3)ot.setFromAttributeAndIndices(Z,bt,bt+1,bt+2),nt.intersectTriangle(ot.a,ot.b,ot.c,!1,st)&&(ct=Math.min(ct,st.distanceTo(nt.origin)));if(!Number.isFinite(ct))continue;nt.at(ct,Y);const[ft,vt]=pt(et,O,y(ht,-1.026,-1.011));T(Y.x,Y.y,Y.z,ft,tt,vt,.0038,.002);for(let bt=0;bt<8;bt++){const Et=(bt+ht())*.096,yt=t0(ht,2).multiplyScalar(y(ht,.83,1.38));Me(i,Y.x+Et*(ft-Y.x),Y.y+Et*(tt-Y.y),Y.z+Et*(vt-Y.z),y(ht,.33,2.18),bt*2.4,ht()*6,y(ht,.029,.046),yt)}const xt=4+Math.floor(4*ht());for(let bt=0;bt<xt;bt++){const Et=2.4*bt,yt=.025*Math.sqrt(bt/xt),[wt,qt]=pt(et,O+yt*Math.cos(Et),-1.036),Wt=tt+yt*Math.sin(Et);T(ft,tt,vt,wt,Wt,qt,.0016,.001);const gt=y(ht,.89,1.38);Me(m,wt,Wt,qt,y(ht,.69,1.84),y(ht,-.43,1.44),Et,y(ht,.016,.027),new ge(.46*gt,.61*gt,1.04*gt))}}}{const D=et,L=Yt(21962287),Z=Yt(2287591),J=new zs(1,4),Y=J.getAttribute("position"),st=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),.66);for(let tt=0;tt<Y.count;tt++){const it=Y.getX(tt),rt=Y.getY(tt),ct=Y.getZ(tt),ft=.018*Math.sin(7*it+9*ct+5*rt),vt=1-.24*Fe.smoothstep(rt,-.36,.91),[xt,bt]=pt(D,-1-.035*rt+st(it)*(.251+ft)*vt,-.43+st(ct)*(.134+ft)*vt);Y.setXYZ(tt,xt,.815+st(rt)*(.462+ft)-.044*it+.028*ct,bt)}J.computeVertexNormals(),v.push(J);const $=J.getAttribute("normal"),U=new at,Q=new at,X=new at,lt=new at,ht=new at,nt=new at,ot=new H0,O=new ks;for(let tt=0;tt<Y.count;tt+=3){O.setFromAttributeAndIndices(Y,tt,tt+1,tt+2),X.fromBufferAttribute($,tt);const it=-X.x*D.cx-X.z*D.cz,rt=.18+.82*Fe.smoothstep(it,-.45,.68),ct=Math.floor(O.getArea()*rt*2950*Math.sqrt(_)+L());for(let ft=0;ft<ct;ft++){if(U.lerpVectors(O.a,O.b,L()).lerp(O.c,1-Math.sqrt(L())),U.y<.458)continue;lt.set(0,1,0),Math.abs(X.y)>.94&&lt.set(1,0,0),lt.cross(X).normalize().applyAxisAngle(X,L()*Math.PI);const vt=Fe.smoothstep(U.y+y(L,-.108,.108),.68,1.32),xt=Fe.smoothstep(.55*X.y+.36*it+y(Z,-.42,.42),-.25,.93),bt=t0(L,2).multiplyScalar(y(L,.58,1.12)+.72*xt+.19*vt);bt.r*=1.08+.34*xt,bt.b*=.61,U.y>1.17&&L()<.1&&bt.setRGB(.37,.13,.036);for(const Et of[-1,1]){ht.copy(lt).multiplyScalar(Et).applyAxisAngle(X,y(Z,-.51,.51)).addScaledVector(X,y(L,.26,1.08)),ht.y+=y(L,-.27,.31)+.54*vt,ht.normalize(),nt.crossVectors(ht,X).normalize().applyAxisAngle(ht,y(L,-.78,.78)),ot.makeBasis(nt,ht,Q.crossVectors(nt,ht));const yt=y(L,.03,.051+.007*vt)*(.93+.18*xt)*Fe.smoothstep(U.y,.39,.49);ot.scale(Q.set(yt*y(Z,.68,1.05),yt,yt)).setPosition(U),i.add(ot,bt.clone().multiplyScalar(y(L,.64,1.26)))}}}}const p1=[-138.08,90.62],jc=[-137.92,92.25];n0(...p1,...jc,1.44,.8,0,0,!0);for(const D of ou)n0(...D.from,...D.to,D.height,D.depth);for(const{at:[D,L],radius:Z,height:J}of ru){const Y=Math.max(2,Math.round((J-Z)/(Z*.4)));for(let st=0;st<Y;st++)W(D,Z*.8+(J-Z*1.65)*st/(Y-1),L,Z*(.88+.12*Math.sin(Math.PI*(st+.6)/Y)),230,0,h,.085);j.push({x:D,z:L,r:Z*.8})}for(const D of su)D.pollard?Se(...D.at,D.height,D.crown,!0):Le(...D.at,D.height,D.crown,D.lean);const Ko=Yt(2680);for(const D of bu){const L=new Ws(D.path.map(Y=>new at(...Y)));for(let Y=0;Y<12;Y++){const st=L.getPoint(Y/12),$=L.getPoint((Y+1)/12);T(st.x,st.y,st.z,$.x,$.y,$.z,.03-Y*.0018,.0282-Y*.0018)}const[Z,J]=D.out;for(let Y=0;Y<D.leaves*_;Y++){const st=Math.pow(Ko(),.75),$=L.getPoint(st),U=Ko()*Math.PI*2,Q=D.spread*Math.sqrt(Ko())*(.65+.35*Math.sin(st*23)),X=Math.cos(U)*Q,lt=Ko()*Math.min(.42,D.spread*.7),ht=$.x-J*X+Z*lt,nt=$.y+Math.sin(U)*Q,ot=$.z+Z*X+J*lt;nt<.55||(Ko()<D.pink?Me(u,ht,nt,ot,Ko()*6,Ko()*6,Ko()*6,y(Ko,.05,.08),Wo(Ko)):Me(h,ht,nt,ot,Ko()*6,Ko()*6,Ko()*6,y(Ko,.1,.16),t0(Ko)))}}{const D=Yt(220654),L=Yt(220454),Z=(U,Q,X)=>(T(U.x,U.y,U.z,Q.x,Q.y,Q.z,X,X*.5),Q),J=new at,Y=(U,Q,X=!1,lt=1)=>{Z(U,Q,.004);const ht=L()*Math.PI*2,nt=Math.ceil(5*Math.sqrt(_));for(let ot=0;ot<nt;ot++){J.lerpVectors(U,Q,(ot+.55)/nt);for(let O=0;O<3;O++){const tt=t0(L,2).multiplyScalar(lt*y(L,.86,1.48));tt.r*=1.18,Me(h,J.x,J.y,J.z,y(L,.51,1.83),ht+2.094*O+1.04*ot,y(L,-.54,.54),y(L,.075,.138),tt)}}if(X){const ot=new ge(.85,.046,.068);for(let O=0;O<4;O++)J.lerpVectors(U,Q,1-.053*O),Me(m,J.x,J.y,J.z,y(L,.4,1.6),ht+2.4*O,.18,y(L,.023,.035),ot.clone().multiplyScalar(y(L,.81,1.25)))}},{inset:st,height:$=.9}=Mr;for(const U of Mr.edges){const{len:Q,point:X}=Hs[U],lt=Q-(U===2?.7:U===8?1.06:.18);for(let ht=U===4?.7:.25;ht<lt;ht+=y(D,.12,.28)){const[nt,ot]=X(ht,st+y(D,-.16,.16)),O=new at(nt,So+$-.17,ot),tt=U===6?Q-ht:U===7?ht:2,it=.27+.73*Fe.smoothstep(tt,.17,.98),rt=(U===2&&ht>.52?.26:.15)*D(),ct=Z(O,O.clone().add(new at(.03,(.16+rt)*it,.01)),.009);for(let ft=0;ft<6;ft++){const vt=ft*2.4+ht,xt=ft%2===0,bt=xt?O.clone().lerp(ct,.26+.1*ft):ct,Et=bt.clone().add(new at(.13*Math.cos(vt),(y(D,.04,.19)+(xt?.06:0))*it,.13*Math.sin(vt)));Y(bt,Et,!1,xt?.66:.93)}}}for(const U of mo.shrubs){if(U.kind!=="oleander")continue;const[Q,X]=U.at,lt=U.scale,ht=new at(Q,So-.02,X);for(let nt=0;nt<11;nt++){const ot=nt*2.4,O=lt*y(D,.06,.36),tt=Z(ht,new at(Q+O*Math.cos(ot),So+lt*y(D,.89,1.33),X+O*Math.sin(ot)),.017);q(tt.x,tt.y,tt.z,.16*lt,1.15);for(let it=0;it<12;it++){const rt=ot+it*2.4,ct=lt*y(D,.09,.27),ft=tt.clone().add(new at(ct*Math.cos(rt),lt*y(D,.05,.3),ct*Math.sin(rt)));Y(tt,ft,D()<.14)}}}for(const U of[2,4]){const{point:Q,len:X}=Hs[U],lt=Yt(220600+U),ht=(nt,ot,O)=>{const[tt,it]=Q(U===2?X-nt:nt,st+ot);return new at(tt,So+O,it)};for(let nt=0;nt<15;nt++){const ot=nt*2.4,O=.2+.046*nt,tt=Z(ht(.62,0,O-.09),ht(.5,.14*Math.sin(ot),O+.052),.008);for(let it=0;it<6;it++){const rt=O+y(lt,.08,.23);Y(tt,ht(y(lt,.43,.55),y(lt,-.21,.21),rt))}}}}{const D=Yt(22060409),L=Yt(22060410),Z=(wt,qt,Wt,gt)=>{const[St,zt]=Hs[wt].point(qt,Wt);return new at(St,So+gt,zt)},J=(wt,qt,Wt)=>(T(wt.x,wt.y,wt.z,qt.x,qt.y,qt.z,Wt,Wt*.65),qt),Y=new ge(.75,.031,.038),st=new ge(.51,.57,.96),$=(wt,qt,Wt,gt,St)=>{J(wt,qt,.0045);const zt=Math.ceil(5*Math.sqrt(_)),Bt=new at,Rt=t0(L,L()<.55?2:1).multiplyScalar(y(L,.79,1.46));Rt.r*=1.31,Rt.g*=.77;for(let Ht=0;Ht<zt;Ht++){Bt.lerpVectors(wt,qt,(Ht+.7)/zt);for(const le of[-1,1])Me(i,Bt.x,Bt.y,Bt.z,gt+y(L,-.46,.46),Wt+le*y(L,.31,1.22),y(L,-.55,.55),y(L,.068,.099),Rt.clone().multiplyScalar(y(L,.83,1.32)));St&&Ht>=zt-3&&Me(m,Bt.x,Bt.y,Bt.z,y(L,.64,1.66),Wt+y(L,-1.3,1.3),Ht*1.4,y(L,.025,.046),St)}};for(const[wt,qt,Wt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:gt,dz:St}=Hs[wt],zt=Math.atan2(-St,gt),Bt=Z(wt,qt,.43,y(D,.27,.51)),Rt=J(Bt,Z(wt,qt,.075,y(D,.213,.285)),.011),Ht=y(D,-.074,.074),le=J(Rt,Z(wt,qt+Ht,-.104,.182),.008);for(const ie of[-1,0,1]){const je=qt+Ht+ie*y(D,.062,.126),Ve=.06+Wt+(ie===0?0:y(D,.015,.074));$(le,Z(wt,je,-.15,Ve),zt+ie*.75,y(D,1.43,2.46)+(.075-Wt)*4)}}const U=mo.shrubs.find(wt=>wt.id==="np-terrace-oleander-1"),[Q,X]=U.at,lt=Yt(22061125),ht=new at(Q,So-.02,X);for(let wt=0;wt<11;wt++){const qt=wt*2.4,Wt=y(lt,.1,.355),gt=y(lt,1.31,1.87),St=(Ht,le)=>new at(Q+Ht*Math.cos(qt),So+le,X+Ht*Math.sin(qt)),zt=J(ht,St(Wt*.45,.79),.023),Bt=J(zt,St(Wt,gt-.3),.015),Rt=J(Bt,St(Wt*.91,gt),.009);for(let Ht=0;Ht<12;Ht++){const le=Bt.clone().lerp(Rt,Ht/11),ie=qt+Ht*2.4,je=y(lt,.1,.207),Ve=le.clone().add(new at(je*Math.cos(ie),y(lt,.033,.208),je*Math.sin(ie)));$(le,Ve,Math.PI/2-ie,y(lt,.46,1.53),Ht>5&&lt()<.26?Y:void 0)}}const nt=Hs[16],ot=Math.atan2(nt.dz,-nt.dx),O=(wt,qt,Wt=.32)=>Z(16,nt.len+wt,Wt,qt);let tt=O(.37,-.02);const it=Yt(22060438);for(let wt=1;wt<=11;wt++){const qt=1.91*(wt+y(it,-.23,.16))/11,Wt=tt;tt=J(Wt,O(.37+.063*Math.sin(wt*1.6),qt),.026-.0014*wt);for(let gt=0;gt<5;gt++){const St=(wt*5+gt)*2.4,zt=y(it,.68,1),Bt=Wt.clone().lerp(tt,y(it,.08,.97)),Rt=.37+.215*zt*Math.cos(St),Ht=.39+.133*zt*Math.sin(St),le=Math.min(1.95,Bt.y-So+y(it,.06,.26)),ie=O(Rt,le,Ht);$(Bt,ie,ot+St,.81);for(const je of[-1,1]){const Ve=O(Rt+je*y(it,.036,.084),Math.min(2.04,le+y(it,-.075,.174)),Ht+y(it,-.035,.047));$(ie,Ve,ot+St+je*.83,y(it,.48,1.88),wt>3&&it()<.44?st:void 0)}}}for(let wt=1;wt<=9;wt++){const qt=.37-.16*wt;tt=J(tt,O(qt,2.025+.024*Math.sin(wt)),.011);for(let Wt=0;Wt<5;Wt++){const gt=O(qt+y(D,-.11,.08),y(D,1.78,2.04),y(D,.285,.47));$(tt,gt,ot+y(D,-1.51,1.51),2.16,D()<.24?st:void 0)}}const rt=Yt(22060960),ct=Yt(22060961),ft=O(.54,-.025,.59),vt=new ge(.93,.92,.92);for(const[wt,qt,Wt,gt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const St=J(ft,O(wt,qt,Wt),.012+.018*gt);q(St.x,St.y,St.z,gt*.72,1.23);const zt=y(rt,-.087,.085);for(let Bt=0;Bt<17;Bt++){const Rt=Bt*2.4+qt*7,Ht=y(rt,-.6,1),le=gt*Math.sqrt(1-Ht*Ht)*y(rt,1.04,1.38),ie=O(wt+le*Math.cos(Rt)+zt*Ht,qt+gt*Ht*1.38,Wt+le*Math.sin(Rt)),je=qt>.36&&rt()<(qt>1?.64:.29);if($(St,ie,ot+Rt,y(rt,.48,1.54),je?rt()<.35?vt:st:void 0),je&&Ht>-.35){const Ve=ie.clone().sub(St).normalize(),Ze=ct()<.42?4:2;for(let Pe=0;Pe<Ze;Pe++){const $e=Rt+Pe*2.4,s0=ie.clone().addScaledVector(Ve,y(ct,.024,.041));s0.x+=.021*Math.cos($e),s0.z+=.021*Math.sin($e),s0.y+=y(ct,-.012,.012),J(ie,s0,.0018),Me(m,s0.x,s0.y,s0.z,y(ct,.62,1.63),$e,y(ct,-.55,.55),y(ct,.028,.042),ct()<.49?vt:st)}}}}const xt=Yt(22040670);for(const{joint:wt,side:qt,node:Wt}of Ge){const gt=wt.y>3.81,St=wt.y<2.87,zt=qt<0?.024:-.114,Bt=J(wt,Wt(zt,wt.y+.063,.28),.013);if(gt||St){const Rt=J(Bt,Wt(.16,wt.y+.034,.47),.009),Ht=gt?.134:.107;q(Rt.x,Rt.y,Rt.z,Ht,.92);for(let le=0;le<19;le++){const ie=le*2.4,je=Wt(.21+.162*Math.cos(ie),wt.y+y(xt,-.034,.144),.52+.172*Math.sin(ie));$(Rt,je,ie,y(xt,.5,1.79))}}for(let Rt=0;Rt<12;Rt++){const Ht=y(xt,-.052,.207),le=gt||St?y(xt,.064,.42):zt+y(xt,-.032,.022),ie=Wt(le,wt.y+Ht,y(xt,.35,.62));J(Bt,ie,.005);const je=Math.ceil(8*Math.sqrt(_)),Ve=(gt||wt.y>3.46||St)&&xt()<(gt?.72:.28),Ze=Rt*2.4;for(let Pe=0;Pe<je;Pe++){const $e=Bt.clone().lerp(ie,(Pe+.72)/je);Me(i,$e.x,$e.y,$e.z,y(L,.48,1.91),Ze+2.4*Pe,y(L,-.63,.63),y(L,.058,.088),t0(L,1)),Pe%2===0&&Me(i,$e.x,$e.y,$e.z,y(L,.9,2.19),Ze+2.4*Pe+Math.PI,y(L,-.55,.55),y(L,.059,.087),t0(L,2)),Ve&&Pe>=je-3&&Me(u,$e.x,$e.y,$e.z,L()*6,Ze+2.4*Pe,L()*6,y(L,.04,.059),Wo(L))}}}const bt=Yt(22060755),Et=Z(0,.47,.48,-.025),yt=J(Et,Z(0,.38,.44,.31),.024);for(const[wt,qt,Wt,gt]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const St=J(yt,Z(0,Math.max(.09,wt*.82),.22,Math.max(.3,Wt*.83)),.014),zt=J(St,Z(0,wt,qt,.27+Math.max(0,Wt*.66)),.009),Bt=J(zt,Z(0,wt,qt,Wt),.007);for(let Rt=0;Rt<12;Rt++){const Ht=Rt<4?St.clone().lerp(zt,(Rt+1)/4):zt.clone().lerp(Bt,(Rt-3)/8),le=Rt*2.4+wt*3,ie=y(bt,.086,.164),je=Ht.clone().add(new at(ie*Math.cos(le),y(bt,-.095,.17),ie*Math.sin(le)));if(je.y<So+.17&&(qt<0?je.x=Math.max(je.x,Z(0,wt,-.085,0).x):je.z=Math.max(je.z,Z(0,-.09,qt,0).z)),$(Ht,je,le,y(bt,.46,2.43)),bt()<gt){const Ve=Wo(bt);for(let Ze=0;Ze<5;Ze++){const Pe=Ht.clone().lerp(je,.6+.1*Ze);Me(u,Pe.x,Pe.y,Pe.z,bt()*6,Ze*2.4,bt()*6,y(bt,.038,.064),Ve)}}}}}const qc=new Hr(1,1,2,6),Dc=qc.getAttribute("position");for(let D=0;D<Dc.count;D++){const L=Math.floor(D/3)/6,Z=Dc.getX(D)*(.54+.65*Math.sin(Math.PI*L))*(1-.98*L**5);Dc.setXYZ(D,Z,L,-.19*L*L+.018*Math.abs(Z))}qc.computeVertexNormals();{const D=Yt(29742363),L=Yt(22012972),Z=(it,rt,ct)=>{const[ft,vt]=pt(qe,it,rt);return new at(ft,ct,vt)},J=(it,rt)=>it+rt>2.45&&it-rt<4.27||it+rt>6.31&&it-rt<8.11,Y=new at,st=Math.round(6+7*_);for(const it of cc){const rt=it>6?.713:it<3?.69:.644;for(const ct of[-.3,0,.3]){const ft=it+ct,vt=J(ft,.32)?.968:1.015,xt=Z(ft,vt,.316),bt=Z(ft,vt,y(D,.363,.384)),Et=Z(ft+y(D,-.033,.033),vt,y(D,.495,.527));T(xt.x,xt.y,xt.z,bt.x,bt.y,bt.z,.015,.012),T(bt.x,bt.y,bt.z,Et.x,Et.y,Et.z,.012,.007);const yt=y(D,.83,1.27),wt=rt+y(D,-.018,.023)+(ft>7.59?.084:0);for(const[qt,Wt,gt]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[wt,.975,2]]){const St=qt<.48?bt:Et;for(const zt of[-.154,-.052,.052,.154]){const Bt=ft+zt+y(D,-.022,.022),Rt=Z(Bt,Wt+y(D,-.014,.014),qt+y(D,-1,1)*(gt?.031:.008));T(St.x,St.y,St.z,Rt.x,Rt.y,Rt.z,.0045,.0017);const Ht=L()*Math.PI*2;for(let le=0;le<st;le++){Y.lerpVectors(St,Rt,y(L,.59,1));const[ie,je]=we(qe,Y.x,Y.z),Ze=J(ie,.17)?Wt>1.1?.498-Y.y:1.111-je:1.34-je,Pe=.89*Math.min(je-.797,Ze),$e=y(L,.095,.133)*Math.pow(.5/_,.27),s0=t0(L,2).multiplyScalar(yt*(.77+.21*gt)*y(L,.78,1.33));s0.r*=1.27;const d0=gt?y(L,.61,1.98)-.14*gt:y(L,.62,1.69);Me(i,Y.x,Y.y,Y.z,d0,Ht+le*2.4,y(L,-.44,.44),Math.min($e,Pe,(Y.y-.322)*(gt?2.35:4.45)),s0)}}}}}const $=(it,rt,ct,ft,vt)=>{const xt=Z(rt,ct,ft);return T(it.x,it.y,it.z,xt.x,xt.y,xt.z,vt,vt*.72),xt},U=Yt(31722974),Q=Yt(31712363),X=(it,rt,ct,ft,vt)=>{const xt=$(it,rt,ct,ft,.014);for(let bt=0;bt<10;bt++){const Et=it.clone().lerp(xt,y(U,.44,1)),[yt,wt]=we(qe,Et.x,Et.z),qt=bt*2.4+y(U,-.4,.4),Wt=$(Et,yt+Math.cos(qt)*vt,Fe.clamp(wt+Math.sin(qt)*.096,.948,J(yt,.32)?.961:1.159),Et.y+y(U,-.09,.155),.004),gt=Wt.y>1.41&&Q()<.33,St=y(Q,.109,.151)*(gt?.82:1),zt=y(Q,.69,1.22),Bt=7+Math.round(2*_);for(let Rt=0;Rt<Bt;Rt++){const Ht=qt+(Rt+y(Q,-.17,.17))*Math.PI*2/Bt,le=gt?t0(Q,2).multiplyScalar(1.63):new ge(.039,.095,.058);le.multiplyScalar(zt*y(Q,.78,1.25));const ie=y(Q,1.05,2.07)-(gt?.54:0);Me(p,Wt.x,Wt.y,Wt.z,ie,Ht,y(Q,-.19,.19),St*y(Q,.81,1),le)}}},lt=$(Z(5.773,1.144,.316),5.773,1.144,.64,.047),ht=$(lt,6.045,.942,.918,.037),nt=$(ht,5.893,1.104,1.18,.028),ot=$(nt,5.985,1.077,1.57,.022),O=$(ht,6.264,.96,1.21,.025),tt=$(O,6.372,.951,1.568,.019);X(lt,5.59,1.079,.844,.134),X(ht,5.648,1.04,.939,.121),X(nt,5.664,1.096,1.369,.134),X(ot,5.728,1.109,1.765,.134),X(ot,6.111,1.026,1.685,.143),X(tt,6.243,.954,1.831,.132),X(tt,6.521,.958,1.725,.135),X(O,6.495,.948,1.324,.127),X(O,6.124,1.022,1.323,.141)}se();const rr=Bh.find(D=>D.id==="o13");j.push({x:rr.x,z:rr.z,r:.3});const[hd,dd]=we(qe,rr.x+pc[0],rr.z+pc[1]),yl=(D,L)=>Math.hypot(D+hd,L-dd)-.28,Wc=(D,L)=>D-6.46-.75*Math.max(0,L-2.4);(()=>{const D=Yt(3170755),L=Yt(3170756),Z=(Q,X,lt)=>{const[ht,nt]=pt(qe,-Q,X);return new at(ht,lt,nt)},J=(Q,X,lt)=>(T(Q.x,Q.y,Q.z,X.x,X.y,X.z,lt,lt*.43),X),Y=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],st=Yt(3170180),$=Yt(3169075),U=new at;for(const[Q,X,lt]of Y){const ht=X>2.2,nt=J(Z(Q,X,-.009),Z(Q,X,lt*.21),.008),ot=D()*Math.PI*2,O=D()>.45,tt=(it,rt)=>Math.min(rt-1.185-.038*it,Wc(it,rt)*.8,yl(it,rt),3.36-rt,8.78-it,ht?rt-2.09:Math.hypot(7.28-it,Math.max(0,1.66-rt))-.255);for(let it=0;it<12;it++){const rt=ot+it*2.4,ct=y($,.145,.224),ft=Q+Math.cos(rt)*ct,vt=X+Math.sin(rt)*ct;if(tt(ft,vt)<.044)continue;const xt=J(nt,Z(.38*Q+.62*ft,.38*X+.62*vt,lt*y($,.28,.56)),.005),bt=J(xt,Z(ft,vt,y($,.016,.082)),.003),Et=Math.ceil(12*Math.sqrt(_));for(let yt=0;yt<Et;yt++){U.lerpVectors(xt,bt,(yt+$())/Et);const[wt,qt]=we(qe,U.x,U.z),Wt=Math.min(.85*tt(-wt,qt),U.y+.024,y($,.072,.127));if(Wt<.023)continue;const gt=t0($,2).multiplyScalar(y($,.36,.73));gt.g*=.79,Me(p,U.x,U.y,U.z,y($,.75,2.61),rt+yt*2.4,$()-.5,Wt,gt)}}for(let it=0;it<10;it++){const rt=ot+it*2.4,ct=Q<7&&X<1.68&&it%3===1,ft=y(D,.128,.215)+(ct?.058:0),vt=Q+ft*Math.cos(rt),xt=Math.max(6.53,ht?vt:Math.min(ct?7.012:6.964,vt)),bt=Math.max(ht?2.17:1.221+.038*xt,X+ft*Math.sin(rt));if(yl(xt,bt)<.087||Wc(xt,bt)<.095)continue;const Et=it%3!==0,yt=lt*y(D,Et?.84:.34,Et?1.09:.71)+(Et?.031:0),wt=J(nt,Z(xt,bt,yt),.0036);for(let qt=0;qt<13;qt++){U.lerpVectors(nt,wt,y(L,.19,Et?.93:.99));const[Wt,gt]=we(qe,U.x,U.z),St=Math.min(tt(-Wt,gt),U.y);if(St<=.018)continue;const zt=t0(L,1).multiplyScalar(y(L,.81,1.54));zt.r*=1.61,zt.g*=.81,zt.b*=1.22,Me(p,U.x,U.y,U.z,y(L,.51,2.13),rt+qt*2.4,y(L,-.65,.65),Math.min(.86*St,y(L,.082,.143)),zt)}if(L()<(Et?O?.97:.82:.45)){const qt=(O?new ge(1.35,.238,1.34):new ge(.89,.104,.91)).multiplyScalar(y(L,.78,1.04)),Wt=y(L,.024,.037);Me(m,wt.x,wt.y,wt.z,y(L,.12,.66),rt,y(L,-.46,.46),Wt,qt.clone().multiplyScalar(.31));for(let gt=0;gt<4;gt++){const St=rt+1.57*gt,zt=Wt*.44,Bt=Fe.smoothstep(Math.cos(St+3*xt-2*bt),.12,.92),Rt=qt.clone().lerp(new ge(1.92,.94,1.72),.86*Bt);Me(m,wt.x+zt*Math.sin(St),wt.y+.011,wt.z+zt*Math.cos(St),y(st,.41,1.19),St,.25,Wt*.66,Rt.multiplyScalar(y(st,.76,1.35)))}(ct||it%4===1)&&st()>.29&&(U.lerpVectors(nt,wt,y(st,.68,.83)),Me(m,U.x,U.y,U.z,y(st,.21,.73),rt,.35,y(st,.022,.034),qt.clone().multiplyScalar(.68)))}}}})();{const D=Yt(31692207);for(const[L,Z,J]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[Y,st]=pt(qe,-L,Z);T(Y,-.018,st,Y,.11,st,.083,.062);for(let $=0;$<33;$++){const U=$/32,Q=U*1.42+y(D,.12,.24),X=$*2.4,lt=qe.cx*Math.sin(X)+qe.cz*Math.cos(X),ht=-qe.ax*Math.sin(X)-qe.az*Math.cos(X),nt=Math.min(lt<0?(Z-2.13)/-lt:1,ht<.75*Math.max(lt,0)?Wc(L,Z)/(.75*Math.max(lt,0)-ht):1),ot=Math.min(J*y(D,.81,1.06),nt*.81);Uo.set(Q,X,y(D,-.24,.24),"YXZ"),K0.compose(Go.set(Y,.104-.06*U,st),Qo.setFromEuler(Uo),J0.set(ot*1.94,ot,ot));const O=new ge(.126,.227,.181).lerp(new ge(.095,.12,.048),U**3);f.add(K0,O.multiplyScalar(y(D,.68,1.34)))}}}const Ml=new oo(A0.geo,t.leaves),kl=new oo(A0.geo,t.leaves),zl=new oo(c4(),t.bracts,!1),cr=new oo(new zs(1),t.bracts,!1),fd=(D,L,Z,J)=>{const Y=new Es().setFromEuler(new Or(L,Z,0,"YXZ")),st=D.x*11+D.z*7,$=(U,Q,X,lt,ht,nt,ot,O,tt)=>{Go.set(Q,X,lt).multiplyScalar(J).applyQuaternion(Y).add(D),Qo.setFromAxisAngle(J0.set(0,1,0),ht).premultiply(Y),U.add(K0.compose(Go,Qo,J0.set(nt,ot,O).multiplyScalar(J)),tt)};$(m,0,.11,0,st,.29,.2,.29,new ge(.187,.004,.018));for(let U=0;U<5;U++){const Q=st+U*Math.PI*2/5,X=Math.sin(3*Q);$(zl,0,0,0,Q,.953+.047*X,.95+.21*Math.cos(Q),.98+.063*X,new ge(.8,.017,.032).multiplyScalar(.93+.21*X))}$(cr,0,.016,0,0,.143,.097,.143,new ge(.18,.003,.012)),$(cr,0,.397,0,0,.046,.47,.046,new ge(.97,.12,.043));for(let U=0;U<12;U++){const Q=st+U*2.4;$(cr,.053*Math.sin(Q),.52+U*.021,.053*Math.cos(Q),Q,.042,.049,.055,U>9?new ge(1.26,.13,.034):new ge(1.42,.77,.088))}};for(const[D,L]of Xu.entries()){const Z=E?.8:_,J=Yt(31692017+D),Y=St=>.29+.71*Fe.smoothstep(St,.55,1.13),st=Yt(31692207+D),$=Yt(22073169+D),U=Yt(31691701+D),Q=Yt(3169123+D),X=new at,lt=new at,ht=new at,nt=L.map(([St,zt])=>new L0(St,zt)),ot=nt.slice(1).map((St,zt)=>St.clone().sub(nt[zt]).normalize()),O=nt.map((St,zt)=>{const Bt=ot[Math.max(zt-1,0)],Rt=ot[Math.min(zt,ot.length-1)],Ht=1/(1+Bt.dot(Rt));return new L0(-Bt.y-Rt.y,Bt.x+Rt.x).multiplyScalar(Ht)}),tt=[{p:nt[0],offset:O[0],s:0}];let it=0;for(let St=0;St<ot.length;St++){const zt=nt[St].distanceTo(nt[St+1]),Bt=Math.ceil(zt/.094);for(let Rt=1;Rt<=Bt;Rt++)tt.push({p:nt[St].clone().lerp(nt[St+1],Rt/Bt),offset:O[St].clone().lerp(O[St+1],Rt/Bt),s:it+zt*Rt/Bt});it+=zt}const rt=Yt(31690344+D),ct=Array.from({length:Math.ceil(it/.54)+2},()=>rt()),ft=tt.map(({s:St})=>{const zt=St/.54,Bt=Math.floor(zt),Rt=Fe.lerp(ct[Bt],ct[Bt+1],Fe.smoothstep(zt-Bt,0,1));return{open:Rt,height:.491+Rt**3*(D?.104:.152)+y(rt,-.014,.024),lean:y(rt,-.025,.025)}}),vt=Yt(31690917+D),xt=Yt(31690918+D),bt=(St,zt,Bt,Rt)=>T(St.x,St.y,St.z,zt.x,zt.y,zt.z,Bt,Rt,P);for(let St=1;St<tt.length;St+=2+Math.floor(3*vt())){const{p:zt,offset:Bt,s:Rt}=tt[St],Ht=Bt.clone().normalize(),le=($e,s0,d0)=>{const c0=Fe.clamp($e,-Rt-.038,it-Rt+.038);return new at(zt.x+c0*Ht.y+s0*Ht.x,d0,zt.y-c0*Ht.x+s0*Ht.y)},ie=le(0,y(vt,-.072,.072),.442),je=le(y(vt,-.057,.057),y(vt,-.082,.082),y(vt,.5,.6)),Ve=y(vt,.025,.041);bt(ie,je,Ve,Ve*.84);const{open:Ze,height:Pe}=ft[St];for(let $e=0;$e<5;$e++){const s0=$e*2.4+Rt+y(vt,-.52,.52),d0=Math.sin(s0),c0=Math.cos(s0),f0=le(d0*.146,c0*.138,y(vt,.558,.711)),w0=le(d0*.251,c0*.164,y(vt,.946,1.075));bt(je,f0,Ve*.53,.011),bt(f0,w0,.011,.006);const D0=le(d0*.32-c0*.091,c0*.22+d0*.063,Math.max(.539,Pe+y(xt,-.04,.226)));bt(f0,D0,.009,.004);for(let X0=0;X0<2;X0++){const co=f0.clone().lerp(D0,y(xt,.48,1)),Jo=y(xt,.155,.262)*(X0===0||c0>0?1:-1),sa=d0*.287+y(xt,-.19,.18),ir=le(sa,Jo,Math.max(.515,D0.y+y(xt,-.166,.123)));if(bt(co,ir,.005,.002),xt()<Ze*.37)continue;const lr=Math.ceil((16-5*Ze)*Math.sqrt(Z));for(let na=0;na<lr;na++){const sn=co.clone().lerp(ir,y(xt,.29,1)),md=Math.min(sn.y-.468,y(xt,.061,.103)),gd=y(xt,.48,2.79),vd=xt()-.5,_l=t0(xt,2).multiplyScalar(y(xt,.18,.47)).lerp(new ge(.036,.039,.027),.41);if(E){const wd=-(Ht.x*qe.ax+Ht.y*qe.az)*Jo;if(J()>(wd>.02?1:.61))continue;_l.multiplyScalar(Y(sn.y))}Me(i,sn.x,sn.y,sn.z,gd,s0+na*2.4,vd,md,_l)}}}}const Et=new ts(2,2,2,tt.length-1,8,8).toNonIndexed(),yt=Et.getAttribute("position"),wt=new Float32Array(yt.count);for(let St=0;St<yt.count;St++){const zt=Math.round((yt.getX(St)+1)*.5*(tt.length-1)),{p:Bt,offset:Rt,s:Ht}=tt[zt],le=.5*(yt.getY(St)+1),ie=yt.getZ(St),je=Math.min(Ht,it-Ht);wt[St]=je;const Ve=1-Fe.smoothstep(je,0,.32),Ze=Fe.smoothstep(le,0,.28),{height:Pe,lean:$e,open:s0}=ft[zt],d0=Pe+.042*ie*ie+ie*($e+.034*s0),c0=.134+$e*(1-le)+Ze*(.109+.015*Math.sin(8*Ht+2*ie)+.012*Math.sin(25*Ht+9*le)-.029*le**7),f0=c0*Math.sqrt(Math.max(0,1-ie*ie))*Ve,w0=(D===0&&Ht<it*.5?.098:.153)*(1-Fe.smoothstep(je,0,.68)),D0=Ht<it*.5?w0-f0:f0-w0,X0=Ht<it*.5?ot[0]:ot[ot.length-1],co=1.382+.031*Math.sin(3.42*Ht+D)+.022*Math.cos(10*Ht+ie)-.054*ie**6-.046*Ve;yt.setXYZ(St,Bt.x+X0.x*D0+Rt.x*ie*c0,d0+(co-d0)*le,Bt.y+X0.y*D0+Rt.y*ie*c0)}Et.computeVertexNormals(),v.push(Et);const qt=new ks,Wt=new at,gt=new at;for(let St=0;St<yt.count;St+=3){qt.setFromAttributeAndIndices(yt,St,St+1,St+2),qt.getNormal(Wt);const zt=-(Wt.x*qe.ax+Wt.z*qe.az),Bt=zt>.63&&Math.abs(Wt.y)<.69&&Math.min(wt[St],wt[St+1],wt[St+2])>.28,Rt=Math.floor(qt.getArea()*(Wt.y<-.6||zt<-.33?154:694)*Z+st());for(let Ht=0;Ht<Rt;Ht++){gt.lerpVectors(qt.a,qt.b,st()).lerp(qt.c,1-Math.sqrt(st()));const le=.5+.3*Math.sin(4*gt.x+6*gt.z)+.2*Math.cos(10*gt.z+7*gt.x),ie=Math.sin(14*gt.x+7*gt.z-13*gt.y),je=st()<.067+.12*le+.163*Math.max(0,Wt.y),Ve=Bo(gt,je,st(),!0),Ze=Bt?Io(gt):0;Ve.multiplyScalar((.27+.47*gt.y)*(.52+.86*le)*(.92+.15*ie)*(1-.44*Ze));const Pe=Bt?Math.cos(8*gt.x-10*gt.z+5*gt.y)*Math.sin(14*gt.y+6*gt.z):0,$e=(je?.84:1.79)+.44*ie+y(st,-.61,.61)+Pe*.45,s0=Math.atan2(Wt.x,Wt.z)+.78*ie+y(st,-.89,.89),d0=Math.min(gt.y-.47,(je?y(st,.028,.066):y(st,.039,.087))*(1-.39*Ze)),c0=y(st,-.93,.93);if(E&&Ve.multiplyScalar(Y(gt.y)),(!E||je||zt>.43||Wt.y>.46||J()<.36)&&Me(zt>.43||je?A0:i,gt.x,gt.y,gt.z,$e,s0,c0,d0,Ve),Bt&&gt.y>.604&&gt.y<1.34){gt.y>.68&&gt.y<1.23&&Q()<.048+.19*Ze&&$o(gt,Wt,!0,Q);const f0=U()<.5?-1:1,w0=U()<.41?2:1;for(let D0=0;D0<w0;D0++){const X0=f0*(D0?-1:1)*y(U,1.08,2.77);X.set(0,1,0).projectOnPlane(Wt).normalize().applyAxisAngle(Wt,X0).addScaledVector(Wt,y(U,.44,.91)).normalize(),lt.crossVectors(X,Wt).normalize().applyAxisAngle(X,y(U,-.52,.52)),ht.crossVectors(lt,X);const co=y(U,.044,.093)*(1-.47*Ze)*(1+.21*Pe);K0.makeBasis(lt,X,ht).scale(J0.set(co*y(U,.76,1.34),co,co*(1+.38*ie))).setPosition(gt);const Jo=Bo(gt,U()<.11,U(),!0);if(E){if(D0&&co<.079)continue;Jo.multiplyScalar(Y(gt.y))}Ml.add(K0,Jo.multiplyScalar((.38+.4*gt.y)*(.61+.67*le)*(1-.37*Ze)))}}if(Bt&&gt.y>.68&&gt.y<.87&&y0()<.12+.23*Pe){const f0=new at(Wt.x*.47,-1,Wt.z*.47).addScaledVector(new at(Wt.z,0,-Wt.x),y(y0,-.69,.69)).normalize(),w0=gt.clone().addScaledVector(f0,y(y0,.068,.139));bt(gt,w0,.0033,.0012);for(let D0=0;D0<6;D0++){const X0=gt.clone().lerp(w0,(D0+1)/6),co=f0.clone().applyAxisAngle(Wt,(D0%2?1:-1)*y(y0,.24,1.36)),Jo=co.clone().cross(Wt).normalize().applyAxisAngle(co,y(y0,-.67,.67)),sa=Math.min(y(y0,.042,.086),(X0.y-.478)*.88);K0.makeBasis(Jo,co,Jo.clone().cross(co)).scale(J0.set(sa*y(y0,.84,1.18),sa,sa)).setPosition(X0),Ts.add(K0,Bo(X0,!1,y0(),!0).multiplyScalar(E?.78*Y(X0.y):.78))}}if(!D&&gt.y>1.09&&Wt.y>.26&&$()<.008){const f0=gt.clone().addScaledVector(Wt,.065),w0=Math.atan2(Wt.x,Wt.z),D0=new at(Math.cos(w0),0,-Math.sin(w0)),X0=gt.clone().lerp(f0,.48).addScaledVector(D0,.009);bt(gt,X0,.005,.004),bt(X0,f0,.004,.003);for(const co of[-1,1]){const Jo=X0.clone().addScaledVector(D0,.023*co).addScaledVector(Wt,.011);bt(X0,Jo,.0027,.0014),Me(kl,Jo.x,Jo.y,Jo.z,1.29,w0+co*1.24,.18*co,.043,new ge(.092,.137,.046))}fd(f0,y($,.48,1.37),w0,y($,.044,.062))}}}}{const D=r0([-165.46,31.77],[3.83,-2.46]),L=(lt,ht,nt,ot)=>[...we(ke,...pt(D,lt,-nt)),ht,ot],Z=Ft([L(3.49,yo-.01,.289,.052),L(3.63,.91,.291,.045),L(3.71,1.31,.248,.039),L(3.96,1.77,.24,.046),L(3.86,2.11,.225,.037),L(3.73,2.48,.254,.043),L(3.38,2.68,.29,.031),L(3.11,2.77,.291,.027),L(2.86,2.79,.281,.023),L(2.72,2.96,.274,.019),L(2.23,3.04,.28,.015),L(1.9,3.18,.31,.009),L(1.47,2.95,.27,.004)]),J=Yt(31673169),Y=Yt(31673170),st=(lt,ht,nt)=>T(lt.x,lt.y,lt.z,ht.x,ht.y,ht.z,nt,nt*.48,P),$=Z.getPoint(.25),U=Ft([[...we(ke,$.x,$.z),$.y,.034],L(4.11,1.98,.182,.029),L(4.16,2.26,.192,.026),L(4.01,2.53,.243,.022),L(3.86,2.81,.269,.019),L(3.49,3.01,.291,.016),L(3.16,3.24,.312,.012),L(2.64,3.14,.29,.008),L(2.01,3.28,.32,.005)]),Q=Yt(31672207),X=Yt(3167391);for(const[lt,ht]of[[Z.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[Z.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[U.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[Z.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const nt=Ft([[...we(ke,lt.x,lt.z),lt.y,.019],...ht.map(([ot,O,tt],it)=>L(ot,O,tt,.016-.003*it))]);for(let ot=0;ot<13;ot++){const O=nt.getPoint((ot+.6)/13),[tt,it]=we(D,O.x,O.z),[rt,ct]=pt(D,Math.max(1.31,tt+y(X,-.225,.17)),it-y(X,.01,.178)),ft=new at(rt,O.y+y(X,-.1,.236),ct);if(st(O,ft,.005),!(ot<3||X()<.23))for(let vt=0;vt<Math.ceil(23*_);vt++){const xt=O.clone().lerp(ft,y(X,.23,1));Me(p,xt.x,xt.y,xt.z,y(X,.55,2.6),vt*2.4+ot,X()-.5,y(X,.056,.108),t0(X,1).multiplyScalar(y(X,.58,1.16)))}}}Ft([L(3.57,yo-.01,.329,.029),L(3.81,.91,.297,.023),L(3.92,1.24,.318,.02),L(3.9,1.58,.295,.026),[...we(ke,$.x,$.z),$.y,.027]]);for(const[lt,ht]of[[$,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[$,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[Z.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[U.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[Z.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[Z.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[Z.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const nt=lt.y>2.4,ot=Ft([[...we(ke,lt.x,lt.z),lt.y,nt?.019:.008],...ht.map(([O,tt],it)=>L(O,tt,tt>3.3?.448:.312,.004+(nt?.014:.004)*(1-(it+1)/ht.length)))]);for(let O=0;O<ht.length*2;O++){const tt=ot.getPoint((O+1)/(2*ht.length)),[it,rt]=we(D,tt.x,tt.z),[ct,ft]=pt(D,Math.min(4.47,Math.max(nt?1.27:3.58,it+(O%2?1:-1)*y(Q,.095,.273))),rt-y(Q,.043,.109)),vt=new at(ct,Math.min(4.02,tt.y+y(Q,-.084,.23)),ft);if(st(tt,vt,nt?.006:.003),!nt)continue;const xt=Math.ceil(14*_);for(let bt=0;bt<xt;bt++){const Et=tt.clone().lerp(vt,(bt+.5)/xt);Me(i,Et.x,Et.y,Et.z,y(Q,.43,2.5),O+bt*2.4,Q()*6,y(Q,.054,.104),t0(Q,1).multiplyScalar(.73)),it<1.72&&bt>=xt-4&&Me(u,Et.x,Et.y,Et.z,Q()*6,bt*2.4,Q()*6,y(Q,.039,.064),Wo(Q).multiplyScalar(.68))}}}for(const[lt,ht,nt]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const ot=U.getPoint(lt),[O,tt]=we(D,ot.x,ot.z),it=(ct,ft,vt)=>{const[xt,bt]=pt(D,O+ct,tt-vt);return new at(xt,Math.min(3.34,ot.y+ft),bt)},rt=it(.66*ht,.45*nt,.044);st(ot,rt,.005);for(let ct=0;ct<6;ct++){const ft=it(ht+y(Q,-.11,.11),nt+y(Q,-.13,.09),y(Q,.05,.17));st(rt,ft,.003);for(let vt=0;vt<Math.ceil(9*_);vt++){const xt=rt.clone().lerp(ft,Q());Me(h,xt.x,xt.y,xt.z,y(Q,.78,2.4),vt*2.4+ct,Q()*6.28,y(Q,.067,.106),t0(Q,1))}if(lt>.84)for(let vt=0;vt<5;vt++){const xt=ft.clone().lerp(rt,y(Q,0,.29));Me(u,xt.x,xt.y,xt.z,Q()*6,2.4*vt,Q()*6,y(Q,.041,.063),new ge(.58,.038,.171).multiplyScalar(y(Q,.74,1.29)))}}}for(let lt=0;lt<22;lt++){const ht=Z.getPoint(.46+.54*lt/22),[nt,ot]=we(D,ht.x,ht.z),O=(ft,vt,xt)=>{const[bt,Et]=pt(D,Math.min(4.24,nt+ft),ot-xt);return new at(bt,Math.min(3.36,ht.y+vt),Et)},tt=lt%3===0?1:-1,it=nt>3.72?.21:.45,rt=O(tt*y(J,.04,.18),y(J,.055,.27),y(J,.025,.075));st(ht,rt,.006);const ct=lt>7&&J()<.35;for(let ft=0;ft<4;ft++){const vt=O(tt*y(J,.13,it),y(J,nt>3?.15:-.14,.52),y(J,.045,.171));st(rt,vt,.003);const xt=Math.ceil(10*_);for(let bt=0;bt<xt;bt++){const Et=rt.clone().lerp(vt,(bt+.72)/xt);Me(h,Et.x,Et.y,Et.z,y(Y,.45,2.57),bt*2.4+lt,Y()*6.28,y(Y,.064,.105),t0(Y,1)),ct&&bt>=xt-2&&Me(u,Et.x,Et.y,Et.z,Y()*6,bt*2.4,Y()*6,y(Y,.033,.054),Wo(Y))}}}}{const D=Yt(317029740),L=(nt,ot,O)=>{const[tt,it]=pt(qe,nt,ot);return new at(tt,O,it)},Z=(nt,ot,O)=>(T(nt.x,nt.y,nt.z,ot.x,ot.y,ot.z,O,O*.57),ot),J=(nt,ot,O)=>{const tt=D()*Math.PI*2;for(let it=0;it<5;it++){const rt=O?new ge(.145,.196,.057):new ge(.04,.086,.041);Me(p,nt.x,nt.y,nt.z,y(D,.68,2.19),tt+it*2.4,y(D,-.68,.68),ot*y(D,.67,1.19),rt.multiplyScalar(y(D,.68,1.43)))}},Y=(nt,ot,O)=>{const tt=nt.clone().lerp(ot,.58);tt.y+=.082,Z(nt,tt,.009),Z(tt,ot,.006);for(let it=0;it<9;it++){const rt=it<4?nt.clone().lerp(tt,.19+.2*it):tt.clone().lerp(ot,(it-4)*.25),ct=it*2.4+D(),ft=rt.clone().add(new at(O*Math.cos(ct),y(D,-.105,.146),O*Math.sin(ct)));if(Z(rt,ft,.003),J(ft,.125,it>6),J(ft.clone().lerp(rt,.52),.103,!1),it<3||D()<.2)continue;const vt=new ge(y(D,.42,.78),.021,y(D,.3,.62));for(let xt=0;xt<Math.ceil(6*Math.sqrt(_));xt++){const bt=ft.clone().lerp(rt,y(D,0,.46));bt.x+=y(D,-.033,.033),bt.z+=y(D,-.032,.032),Me(u,bt.x,bt.y,bt.z,y(D,.33,2.66),xt*2.4,D()*6,y(D,.029,.055),vt.clone().multiplyScalar(y(D,.66,1.34)))}}},st=L(-.152,-1.31,2.285),$=L(.064,-1.128,2.62),U=L(-.205,-1.745,2.285);for(const[nt,ot,O]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])Y(ot<-1.69?U:st,L(nt,ot,O),.139);for(const[nt,ot,O]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])Y($,L(nt,ot,O),.115);Y(L(.005,1.16,2.555),L(-.15,1.49,2.83),.15);for(let nt=0;nt<17;nt++){const ot=2.4*nt,O=L(-.38,-1.79,.013),tt=Z(O,L(-.44-.173*Math.cos(ot),-1.79+.27*Math.sin(ot),y(D,.119,.314)),.007);J(tt,.112,!0),J(tt.clone().lerp(O,.36),.1,!1)}const Q=(nt,ot,O,tt,it)=>{const rt=L(nt,ot,O),ct=Z(rt,L(nt+.019,ot-.035,O+.36*it),.023);for(let ft=0;ft<23;ft++){const vt=ft*2.4,xt=tt*y(D,.36,1),bt=L(nt+xt*Math.sin(vt),ot+xt*Math.cos(vt),O+it*y(D,.45,1));Z(ct,bt,.006);for(let Et=0;Et<4;Et++)J(bt.clone().lerp(ct,.19*Et),.105,ft%4===0)}};Q(-.49,-3.975,0,.276,.397),Q(-.55,-4.53,0,.33,.534),Q(-.43,-1.78,.015,.213,.295),Q(1.255,1.077,.318,.138,.805),Q(1.835,1.073,.318,.127,1.08),Q(2.186,1.081,.318,.13,.916),Y(U,L(-.345,-2.351,2.139),.123),Y(U,L(-.426,-1.958,2.43),.154),Y($,L(.224,-.465,2.736),.099);const X=(nt,ot,O)=>L(nt,ot+R0(-nt),O),lt=Yt(3170175),ht=(nt,ot,O)=>{const tt=nt.clone().lerp(ot,.61);tt.y+=y(lt,.024,.079),Z(nt,tt,.009),Z(tt,ot,.005);const it=Math.ceil(19*Math.sqrt(_));for(let rt=0;rt<it;rt++){const ct=tt.clone().lerp(ot,lt()),ft=Math.min(ct.y-.51,y(lt,.043,.082)),vt=new ge(.058,.078,.043).multiplyScalar(y(lt,.27,.94));Me(A0,ct.x,ct.y,ct.z,y(lt,1.37,2.66),O+y(lt,-1.25,1.25),lt()-.5,ft,vt)}};for(let nt=0;nt<9;nt++){const ot=-.52-.371*nt,O=1.77+y(D,-.045,.045),tt=Z(X(ot,O,.455),X(ot+.05,O-.026,.637),y(D,.021,.038));for(let it=0;it<(nt===5?1:4);it++){const rt=X(ot+y(lt,-.16,.1),y(lt,1.368,1.465),y(lt,.558,.686));ht(tt,rt,Math.atan2(-qe.cx,-qe.cz))}for(let it=0;it<5;it++){const rt=X(ot+y(D,-.2,.2),O+y(D,-.22,.24),y(D,.73,.88));Z(tt,rt,.014),it%2===0&&J(rt,.078,!1)}}for(let nt=0;nt<5;nt++){const ot=1.57+nt*.099,O=X(-3.55-.107*Math.sin(nt*.79),ot,.45),tt=Z(O,X(-3.671,ot+y(D,-.074,.074),y(D,.53,.608)),.028);for(let it=0;it<4;it++){const rt=Z(tt,X(y(D,-3.88,-3.61),ot+y(D,-.122,.122),y(D,.69,.79)),.016);it%2&&J(rt,.084,!1);const ct=(nt+D())*Math.PI/5,ft=X(-3.6-.318*Math.sin(ct),1.775-.315*Math.cos(ct),y(D,.55,.68));Z(tt,ft,.007),nt!==2&&it%2&&ht(tt,ft,Math.atan2(-qe.ax,-qe.az));const vt=Math.ceil((nt===2?5:16)*Math.sqrt(_));for(let xt=0;xt<vt;xt++){const bt=ft.clone().lerp(tt,y(D,0,.56));Me(A0,bt.x,bt.y,bt.z,y(D,.32,2.46),xt*2.4,D()-.5,Math.min(y(D,.056,.09),bt.y-.51),t0(D,1).multiplyScalar(y(D,.37,.83)))}}}}for(const D of[Ml,kl,I0,Ts])for(let L=0;L<D.mats.length;L++)A0.mats.push(D.mats[L]),A0.cols.push(D.cols[L]);$u({deckRow:[x0.x0+.6,Ql,x0.z1-.55],hedge:i,flower:m,cores:v,density:_,place:Me,trunk:T});const Sl=new oo(qc,t.fronds);{const D=Yt(22040816),L=(Y,st,$,U,Q)=>{const X=Hs[10],lt=Ft([0,.43,1].map(ht=>{const[nt,ot]=X.point(Y+Q*ht*ht,st+.065*ht),[O,tt]=we(ke,nt,ot);return[O,tt,So-.04+($+.04)*ht,.049-.022*ht]}),x);for(let ht=0;ht<102;ht++){const nt=ht/102,ot=U*y(D,.74,1.05)*(.77+.23*Math.sin(nt*Math.PI)),O=new H0().makeRotationFromEuler(new Or(-nt*2.68+y(D,-.13,.09),2.4*ht+D()*.19,y(D,-.18,.18),"YXZ"));O.scale(new at(ot*.082,ot,ot)),O.setPosition(lt.getPointAt(1-.18*nt/$));const tt=new ge(.27,.32,.085).multiplyScalar(y(D,.71,1.26)*(1-.48*nt));Sl.add(O,tt)}};L(3.48,1.66,1.86,.46,.08),L(3.48,1.96,1.27,.51,-.05),L(-.11,1.81,2.2,.51,-.1);const Z=Yt(22060625),J=Yt(22040813);for(const Y of[-1,1]){const st=Ge.filter(O=>O.side===Y).pop();if(!st)continue;const{joint:$,node:U}=st,Q=Y<0,X=(O,tt,it)=>(T(O.x,O.y,O.z,tt.x,tt.y,tt.z,it,it*.66),tt),lt=X($,U(-.08,4.03,.54),.021),ht=new at,nt=(O,tt,it)=>{let rt=O;for(const[ct,ft,vt]of tt){const xt=X(rt,U(ct,ft,vt),it);it*=.76;const bt=8+Math.floor(Z()*5);for(let Et=0;Et<bt;Et++){const yt=rt.clone().lerp(xt,(Et+Z())/bt),wt=(Et%2?1:-1)*y(Z,.11,.26),qt=Z()<.35,Wt=ft+y(Z,-.17,.17),gt=y(Z,.61,.96),St=X(yt,U(ct+wt*.42,Math.max(3.92,Wt),gt),.005),zt=X(St,U(Fe.clamp(ct+wt,Q?-1.1:-.74,.65),Math.max(3.85,Wt+(qt?-.2:.13)),gt+y(Z,-.13,.14)),.003),Bt=Z()<(Q?.73:.49),Rt=Math.ceil(9*Math.sqrt(_));for(let Ht=0;Ht<Rt;Ht++){const le=(Ht+.83)/Rt;le<.5?ht.lerpVectors(yt,St,le*2):ht.lerpVectors(St,zt,le*2-1);const ie=2.4*Ht+Et;for(const je of[ie,ie+Math.PI])Me(h,ht.x,ht.y,ht.z,y(J,.72,2.36),je,y(J,-.61,.61),y(J,.082,.138),t0(J,Ht<Rt/2?1:0));Bt&&Ht>=Rt-3&&Me(u,ht.x,ht.y,ht.z,J()*6,ie,J()*6,y(J,.054,.083),Wo(J))}}rt=xt}return rt},ot=nt(lt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(Q){const O=nt(ot,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);nt(O,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),nt(O,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),nt(ot,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),nt(lt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else nt(ot,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),nt(ot,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),nt(ot,[[-.08,4.54,.77],[.03,4.79,.68]],.009),nt(lt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const Pl=[0,2,3,0,3,4,0,4,5,0,5,6],Al=D=>{const L=[];for(let Z=0;Z<8*D;Z+=8)L.push(Z,Z+1,Z+3,Z,Z+3,Z+5,Z,Z+5,Z+7);return L};s.add(ze.build("pool-strelitzia")),s.add(...A0.leafBatches("elena-gate-hedge",E?2:0,V0));const pd=b.reduce((D,L)=>D+L.getAttribute("position").count,0),Lc=b.reduce((D,L)=>D+(L.index??L.getAttribute("position")).count,0);{const D=Yt(22042206);for(const[L,Z]of ve){const J=L===-178.87?1:-1,Y=new fa(1,12,3,0,Math.PI*2,0,Math.PI/2),st=Y.getAttribute("position");for(let $=0;$<st.count;$++){const U=st.getX($),Q=st.getZ($),X=st.getY($),lt=.1*Math.sin(9*U+5*Q+L)+.06*Math.cos(11*Q-4*U),ht=(U*J>0?.335:.224)*U*(1+lt),nt=(Q<0?.157:.216)*Q*(1-lt),ot=.023*X*X-.005+.035*lt*(1-X);st.setXYZ($,.919*ht+.395*nt,ot,-.395*ht+.919*nt)}Y.computeVertexNormals(),Y.translate(L,0,Z),b.push(Y),T(L,-.012,Z,L+.018,.24,Z+.013,.119,.058);for(let $=0;$<18;$++){const U=2.4*$+y(D,-.18,.18),Q=$/17,X=.045+.061*Q,lt=new ge(.16,.21,.071).lerp(new ge(.58,.36,.18),Q);Go.set(L+X*Math.sin(U),.005,Z+X*Math.cos(U));const ht=.06+Q*Q*(.93+.37*Math.sin(3*U));Uo.set(ht,U,y(D,-.42,.42),"YXZ"),J0.set(y(D,.32,.6),(.49-.35*Q)*y(D,.79,1.18),.24),J<0&&J0.multiplyScalar(1+.39*Math.min(0,Math.cos(U))),f.add(K0.compose(Go,Qo.setFromEuler(Uo),J0),lt.multiplyScalar(y(D,.62,1.23)))}}}{const D=Yt(22452679),L=new at(jc[0]-p1[0],0,jc[1]-p1[1]).normalize(),Z=new at(-L.z,0,L.x),J=new at,Y=new at,st=new at,$=Math.round(17*Math.sqrt(_));for(let U=0;U<$;U++)for(let Q=0;Q<$;Q++){const X=.656*((Q+y(D,.08,.92))/$-.5),lt=.67+.67*(U+y(D,.08,.92))/$,ht=.003+T0(X,lt);J.set(p1[0],lt,p1[1]).addScaledVector(Z,X).addScaledVector(L,ht);const nt=D()*Math.PI*2,ot=t0(D,1).multiplyScalar(.75+.58*(lt-.67));for(let O=0;O<3;O++){const tt=nt+O*2.094;Y.copy(Z).multiplyScalar(Math.cos(tt)).addScaledVector(L,-y(D,.34,.97)),Y.y=Math.sin(tt)+.22,lt<.74&&(Y.y=Math.abs(Y.y)),Y.normalize(),st.crossVectors(L,Y).normalize().applyAxisAngle(Y,y(D,-.54,.54));const it=y(D,.068,.107);K0.makeBasis(st,Y,J0.crossVectors(st,Y)).scale(J0.setScalar(it)).setPosition(J),i.add(K0,ot.clone().multiplyScalar(y(D,.72,1.46)))}}}for(;nr.length<d.mats.length;)nr.push(++Tc);d.geo.setAttribute("aSeed",new B2(Uint16Array.from(nr),1));const ud=[zl.build("patio-hibiscus-petals"),cr.build("patio-hibiscus-stamens"),...h.leafBatches("leaves",E?20:0,Pl),...i.leafBatches("hedge-leaves",E?16:0,Pl),p.build("big-leaves"),...u.leafBatches("bougainvillea",E?20:0,Al(3)),...m.leafBatches("flowers",E?24:0,Al(5)),l.build("fan-palms"),c.build("feather-palms"),g.build("feathery-trees"),f.build("blades"),d.build("lawn-tufts"),M.build("fallen-petals"),S.build("dry-leaves"),k.build("herbs"),Tt.build("elena-straps"),Sl.build("north-terrace-yuccas")];if(w.vertexCount){const D=new l0(w.build(),t.ironBlack);D.castShadow=!0,D.receiveShadow=!0,s.add(D)}for(const D of ud)D&&s.add(D);const oa=(D,L,Z)=>{if(!D.length)return;const Y=E&&(D===x||D===v||D===P||D===ta)?n4(D):void 0,st=Js(D),$=new l0(st,L);return Y&&a4($,Y),$.castShadow=!0,$.receiveShadow=!0,$.name=Z,s.add($),$};oa(x,t.bark,"trunks"),P.length&&oa(P,ac(new ge(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ta.push(...Lt),oa(ta,ac(new ge(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),oa(A,t.palmBark,"palm-trunks"),oa(G,t.foliageCore,"hedge-cores"),oa(v,t.foliageCore,"foliage-cores");const Rc=oa(b,t.soilMound,"soil-mounds");return Rc&&Lc&&Lc<Rc.geometry.index.count&&r4(Rc,pd,Lc),{group:s,obstacles:j,emitters:I}}function Js(t){const o=[],e=[],n=[],r=[];for(const a of t){const h=(a.index,a),i=o.length/3,p=h.getAttribute("position"),u=h.getAttribute("normal"),m=h.getAttribute("uv");for(let l=0;l<p.count;l++)o.push(p.getX(l),p.getY(l),p.getZ(l)),u?e.push(u.getX(l),u.getY(l),u.getZ(l)):e.push(0,1,0),m?n.push(m.getX(l),m.getY(l)):n.push(0,0);if(h.index)for(let l=0;l<h.index.count;l++)r.push(h.index.getX(l)+i);else for(let l=0;l<p.count;l++)r.push(i+l);a.dispose()}const s=new uo;return s.setAttribute("position",new P0(o,3)),s.setAttribute("normal",new P0(e,3)),s.setAttribute("uv",new P0(n,2)),s.setIndex(o.length/3>65535?new N2(r,1):new V2(r,1)),s.computeBoundingSphere(),s}let Q0=[],Na=[];function _s(t,o,e,n,r=28){const s=new wc(t.map(([a,h])=>new L0(a,h)),r);return s.translate(o,e,n),s}function Bi(t,o,e=0){for(const n of ws)if(Mn(n,t,o).d<=n.hw+e)return!0;for(const n of Ho)if(ns(n,t,o,e))return!0;return t>x0.x0-e&&t<x0.x1+e&&o>x0.z0-e&&o<x0.z1+e}function f4(){const t=[];for(const e of ws)for(const n of sf(e,e.front))t.push([Oo(n)]);t.push([Oo(E0(ke,-2.6,ms+.01,-i0-.3,i0+.3))]);for(const{side:e,bays:n}of c1)for(const r of n)t.push([Oo(E0(ke,r-za/2-.04,r+za/2+.04,e*(i0+.25),e*(i0+Y1+.12)))]);t.push([Oo(E0(ke,eo.a0,eo.a1,-eo.hw,eo.hw))]),t.push([Oo(E0(ke,zo.a0-.01,zo.a1+.3,-1.7-.32,zo.hw+.32))]),t.push([Oo(E0(po,-1,ls+1.05,-N0-.3,N0+.3))]),t.push([Oo([[x0.x0,x0.z0],[x0.x1,x0.z0],[x0.x1,x0.z1],[x0.x0,x0.z1]])]);for(const e of fc)t.push([Oo(e)]);t.push([Oo(fl)]),t.push([Oo(E0(er,-.4,4.55,-.6,.6))]),t.push([Oo(E0(to,-1.2,is+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([Oo(o)]),t}function Oo(t){const o=t.map(r=>[r[0],r[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function A2(t,o,e){for(const n of t){if(!B0(o,e,n[0]))continue;let r=!1;for(let s=1;s<n.length;s++)B0(o,e,n[s])&&(r=!0);if(!r)return!0}return!1}function qo(t){return(o,e,n,r,s,a,h)=>{const i=(e+n)/2,p=(r+s)/2,u=t.p[0]+t.d[0]*i+t.n[0]*p,m=t.p[1]+t.d[1]*i+t.n[1]*p;o.obox(u,m,t.d[0],t.d[1],Math.abs(n-e),Math.abs(s-r),a,h)}}function p4(t){const o=mo.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,n]=o.at,r=o.turn*Math.PI/180,s=Math.cos(r),a=Math.sin(r),h=o.height+.963-.82;t.painted.obox(e,n,s,-a,1.98,.96,6.19,h+.14);const i=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],p=(l,c)=>new at(e+s*l+a*c,h+.3,n-a*l+s*c),u=18;for(const l of[-.48,.48]){const c=p(l,0),f=_s(i,c.x,h,c.z,u),{position:g,normal:d,uv:v}=f.attributes,b=t.painted.vertexCount;for(let S=0;S<g.count;S++)t.painted.vertex([g.getX(S),g.getY(S),g.getZ(S)],[d.getX(S),d.getY(S),d.getZ(S)],v.getX(S),v.getY(S));const M=f.index;for(let S=0;S<M.count;S+=3)t.painted.tri(b+M.getX(S),b+M.getX(S+1),b+M.getX(S+2));f.dispose();for(const[S,k,z]of[[.41,.14,!1],[.15,1.29,!0]]){const w=Array.from({length:u},(x,P)=>{const A=2*Math.PI*P/u;return[c.x+S*Math.sin(A),c.z+S*Math.cos(A)]});t.painted.horizontal(w,h+k,z)}}const m=[p(-.48,.41),p(-.48,.5),p(.48,.5),p(.48,.41)];for(const l of m.slice(1,3))Q0.push(new fa(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<m.length;l++)Q0.push(new kn(new $2(m[l-1],m[l]),1,.022,8,!1))}function u4(t,o,e,n,r,s){const a=(c,f)=>[o.p[0]+o.d[0]*c+o.n[0]*f,o.p[1]+o.d[1]*c+o.n[1]*f],h=a(e,.02),i=a(n,.02),p=a(n,s),u=a(e,s),m=r-s*.38;t.awning.quad([h[0],r,h[1]],[u[0],m,u[1]],[p[0],m,p[1]],[i[0],r,i[1]]),t.awning.quad([u[0],m,u[1]],[u[0],m-.2,u[1]],[p[0],m-.2,p[1]],[p[0],m,p[1]]);const l=qo(o);for(const c of[e+.05,n-.05])l(t.ironB,c-.01,c+.01,0,s,m-.02,m)}function m4(t,o,e,n,r){const s=qo(o),a=r/2;gs(t,s,e,.85,n+.1,n+2.15),s(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const f of[e-a+.1,e,e+a-.1])s(t.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);s(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let f=e-a+.04;f<=e+a-.03;f+=.12)s(t.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){s(t.timber,e+f*a-.035,e+f*a+.035,0,.95,n+.95,n+1);for(let g=.08;g<.9;g+=.12)s(t.ironB,e+f*a-.009,e+f*a+.009,g-.009,g+.009,n,n+.95)}if(Gc(o))return;const h=(f,g)=>[o.p[0]+o.d[0]*f+o.n[0]*g,o.p[1]+o.d[1]*f+o.n[1]*g],i=n+2.55,p=h(e-a-.15,0),u=h(e+a+.15,0),m=h(e+a+.15,1.15),l=h(e-a-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([l[0],i-.42,l[1]],[m[0],i-.42,m[1]],[u[0],i,u[1]],[p[0],i,p[1]],[0,0],[r+.3,0],[r+.3,c],[0,c]),t.soffit.quad([p[0],i-.05,p[1]],[u[0],i-.05,u[1]],[m[0],i-.46,m[1]],[l[0],i-.46,l[1]]),s(t.terra,e-a-.15,e+a+.15,1.08,1.15,i-.5,i-.42);for(const f of[-1,1])s(t.timberDark,e+f*(a+.05)-.05,e+f*(a+.05)+.05,0,1.05,i-.5,i-.42),s(t.timberDark,e+f*(a+.05)-.04,e+f*(a+.05)+.04,0,.08,i-1.1,i-.42)}function g4(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new K1(t);return e.colorSpace=nl,e.anisotropy=4,Ue({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function xi(t,o,e,n,r=t.pane){const s=n-.51,[a,h]=pt(o,e,0);for(const i of[-.077,.077])for(const p of[-.077,.077])a0(t.ironB,o,e+i-.006,e+i+.006,p-.006,p+.006,s,s+.245);if(o===ke){Q0.push(_s([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,s+.202,h));for(const[m,l]of[[.252,.132],[.28,.084],[.345,.019]])Q0.push(new mn(l,.004,6,24).rotateX(Math.PI/2).translate(a,s+m,h));const i=E0(o,e-.074,e+.074,-.074,.074);for(let m=0;m<i.length;m++){const[l,c]=i[m],[f,g]=i[(m+1)%i.length];r.quad([l,s,c],[f,s,g],[f,s+.244,g],[l,s+.244,c])}t.ironB.horizontal(E0(o,e-.083,e+.083,-.083,.083),s+.244,!1);let p=E0(o,e-.09,e+.09,-.09,.09),u=s-.012;for(const[m,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=E0(o,e-m,e+m,-m,m);for(let f=0;f<4;++f){const g=(f+1)%4;t.ironB.quad([p[f][0],u,p[f][1]],[p[g][0],u,p[g][1]],[c[g][0],s-l,c[g][1]],[c[f][0],s-l,c[f][1]])}p=c,u=s-l}t.ironB.horizontal(p,u,!1)}else a0(t.pane,o,e-.074,e+.074,-.074,.074,s,s+.245);a0(t.ironB,o,e-.09,e+.09,-.09,.09,s-.012,s+.01),Q0.push(_s([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,s+.245,h)),o===ke?Q0.push(_s([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,s-.07,h)):Q0.push(_s([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,s-.07,h))}function I2(t,o,e,n,r,s,a,h){const i=[o.d[0]*Math.cos(a)*h+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*h+o.n[1]*Math.sin(a)],p=o.p[0]+o.d[0]*e+o.n[0]*.03,u=o.p[1]+o.d[1]*e+o.n[1]*.03,m=p+i[0]*(n/2),l=u+i[1]*(n/2),c=[i[0]*h,i[1]*h];t.timber.obox(m,l,c[0],c[1],n,.035,r,r+.06),t.timber.obox(m,l,c[0],c[1],n,.035,s-.06,s);for(const f of[-1,1])t.timber.obox(m+i[0]*f*(n/2-.025),l+i[1]*f*(n/2-.025),c[0],c[1],.05,.035,r,s);for(let f=r+.08;f<s-.08;f+=.055)t.timber.obox(m,l,c[0],c[1],n-.08,.026,f,f+.035)}function Po(t,o,e,n,r,s,a,h=t.timber){o(h,e,e+.05,a,a+.035,r,s),o(h,n-.05,n,a,a+.035,r,s),o(h,e,n,a,a+.035,r,r+.06),o(h,e,n,a,a+.035,s-.06,s);for(let p=r+.08;p<s-.08;p+=.055)o(h,e+.04,n-.04,a+.005,a+.035-.004,p,p+.035)}function uc(t,o,e,n,r,s,a,h=!1){const i=n/2+.06,p=.016,u=h?-.005:.01;for(let m=e-i+.05;m<=e+i-.04;m+=.105)o(t.ironG,m-p/2,m+p/2,a-p,a,r-.02,s+.02);for(const m of[r+.05,(r+s)/2,s-.05])o(t.ironG,e-i,e+i,a-p*1.4,a+.004,m-.012,m+.012),o(t.ironG,e-i-.01,e-i+.01,u,a,m-.01,m+.01),o(t.ironG,e+i-.01,e+i+.01,u,a,m-.01,m+.01);if(h)for(const m of[e-i,e+i])o(t.ironG,m-.008,m+.008,a-p,a,r-.02,s+.02);else for(let m=r+.2;m<s-.1;m+=.3)o(t.ironG,e-i-.008,e-i+.008,.02,a,m-.008,m+.008),o(t.ironG,e+i-.008,e+i+.008,.02,a,m-.008,m+.008);o(t.painted,e-i-.08,e+i+.08,0,a+.07,s+.03,s+.1),o(t.painted,e-i-.04,e+i+.04,0,a+.04,s+.1,s+.15),o(t.terra,e-i-.05,e+i+.05,0,a+.05,r-.1,r-.03)}function gs(t,o,e,n,r,s){const a=n/2,h=.17;o(t.glass,e-a,e+a,-.02,.006,r,s),o(t.painted,e-a-.12,e-a,0,h,r-.02,s+.12),o(t.painted,e+a,e+a+.12,0,h,r-.02,s+.12),o(t.painted,e-a-.12,e+a+.12,0,h,s,s+.12),o(t.painted,e-a-.17,e+a+.17,0,h-.03,s+.12,s+.17),o(t.timberDark,e-.02,e+.02,0,.02,r,s),o(t.timberDark,e-a,e+a,0,.02,r+(s-r)*.62,r+(s-r)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,h+.07,r-.06,r),o(t.painted,e-a-.1,e+a+.1,0,h-.02,r-.11,r-.06)}function v4(t,o,e,n,r){const s=n/2,a=2.12,h=r()<.7?t.timber:t.timberDark;o(h,e-s,e+s,-.04,0,0,a);const i=n>1.15?2:1,p=n/i;for(let u=0;u<i;u++){const m=e-s+u*p;for(let l=0;l<3;l++){const c=.18+l*.64;o(h,m+.09,m+p-.09,0,.022,c,c+.52)}o(t.ironB,m+p*(u===0?.85:.15)-.015,m+p*(u===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-s-.09,e-s,-.04,.1,0,a+.09),o(t.timberDark,e+s,e+s+.09,-.04,.1,0,a+.09),o(t.timberDark,e-s-.09,e+s+.09,-.04,.1,a,a+.09),o(t.painted,e-s-.24,e-s-.09,0,.2,0,a+.24),o(t.painted,e+s+.09,e+s+.24,0,.2,0,a+.24),o(t.painted,e-s-.24,e+s+.24,0,.2,a+.09,a+.24),o(t.terra,e-s-.05,e+s+.05,0,.34,0,.11),o(t.ceramic,e+s+.32,e+s+.54,0,.015,1.55,1.72),o(t.coir,e-s+.08,e+s-.08,.36,.86,0,.018),o(t.timberDark,e-s+.06,e+s-.06,.34,.36,0,.02),o(t.painted,e-s-.4,e-s-.32,0,.025,1.18,1.28),o(t.painted,e-s-.385,e-s-.335,0,.012,1.28,2.2),r()<.55&&(o(t.ironG,e+s+.3,e+s+.58,0,.1,1,1.32),o(t.ironB,e+s+.34,e+s+.54,.1,.106,1.24,1.26))}function $h(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let r=-2;r<=2;r++)o(t.ironB,e-.1,e+.1,0,.035,n+r*.028-.006,n+r*.028+.006)}function $i(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let r=.6;r<n-.3;r+=1.2)o(t.ironB,e-.06,e+.06,0,.05,r,r+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Uh(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function w4(t,o,e){const n=qo(o),r=(c,f,g=0)=>[o.p[0]+c*o.d[0]+g*o.n[0],f,o.p[1]+c*o.d[1]+g*o.n[1]],s=e?3.01:3.45,a=e?5.035:4.62,h=.1,i=-.17,p=e?.84:.76,u=e?.11:.98,m=u+p+(e?.3:.18),l=(c,f,g,d=g,v=o.H)=>{t.stucco.quadUV(r(f,d),r(c,g),r(c,v),r(f,v),[o.len-f,d],[o.len-c,g],[o.len-c,v],[o.len-f,v])};l(0,o.len,-.02,-.02,s),l(0,u,s),l(u+p,m,s),l(m+p,o.len,s);for(const c of[u,m]){const f=c+p;t.stucco.quad(r(c,s,i),r(c,s),r(c,a),r(c,a,i)),t.stucco.quad(r(f,s),r(f,s,i),r(f,a,i),r(f,a)),n(t.painted,c,f,i,.018,s-.036,s),t.painted.quad(r(c,s-.036),r(c,s-.036,.018),r(f,s-.036,.018),r(f,s-.036));const g=M=>a+4*h*M*(1-M);for(let M=0;M<12;M++){const S=c+p*M/12,k=c+p*(M+1)/12,z=g(M/12),w=g((M+1)/12);l(S,k,z,w),t.stucco.quad(r(S,z,i),r(S,z),r(k,w),r(k,w,i)),t.timberDark.quad(r(k,a-.04,i),r(S,a-.04,i),r(S,z,i),r(k,w,i))}t.glass.quad(r(f,s,i),r(c,s,i),r(c,a-.04,i),r(f,a-.04,i)),n(t.timberDark,c,f,i,-.08,a-.055,a-.024),t.timberDark.quad(r(c,a-.055,i),r(c,a-.055,-.08),r(f,a-.055,-.08),r(f,a-.055,i));for(const M of[c,f-.032])n(t.timberDark,M,M+.032,i,-.08,s,a-.055);const d=e?.385:.345,v=s+.014,b=a-.059;for(const M of[!1,!0]){const S=!e&&M&&c===u?80*Math.PI/180:0,k=Math.cos(S),z=Math.sin(S),w=M?f-.033-d*k:c+.033,x=-.073+d*z,P=(q,W,C)=>r(w+q*k+C*z,W,x-q*z+C*k),[A,,G]=P(0,0,0),j=qo({p:[A,G],d:[o.d[0]*k-o.n[0]*z,o.d[1]*k-o.n[1]*z],n:[o.n[0]*k+o.d[0]*z,o.n[1]*k+o.d[1]*z]}),I=M?f-.033:c+.033;for(const q of[v+.12,b-.17])n(t.ironB,I-.011,I+.011,-.092,-.052,q,q+.05);const _=.036,E=(q,W,C,N)=>{j(t.timber,q,W,-.019,.019,C,N),t.timber.quad(P(q,C,-.019),P(q,C,.019),P(W,C,.019),P(W,C,-.019))};E(0,_,v,b),E(d-_,d,v,b);const T=(v+b)/2,R=e?21:11;for(const[q,W]of[[v,v+.05],[T-.03,T+.03],[b-.05,b]])E(_,d-_,q,W);for(const q of[v+.05,T+.03])for(let W=0;W<R;W++){const C=q+.003+W*(e?.0425:.041),N=_,V=d-_;t.timber.quad(P(V,C,.015),P(N,C,.015),P(N,C+.032,-.014),P(V,C+.032,-.014)),t.timberDark.quad(P(N,C,.015),P(V,C,.015),P(V,C+.026,-.014),P(N,C+.026,-.014)),t.timberDark.quad(P(N,C+.026,-.014),P(V,C+.026,-.014),P(V,C+.032,-.014),P(N,C+.032,-.014))}}}}function x4(t,o){const e=qo(o),n=(b,M,S)=>[o.p[0]+b*o.d[0]+S*o.n[0],M,o.p[1]+b*o.d[1]+S*o.n[1]],r=(b,M,S,k,z,w,x)=>{e(b,M,S,k,z,w,x),b.quad(n(M,w,k),n(M,w,z),n(S,w,z),n(S,w,k))},s=2.96,a=5.16,h=o.len-.095,i=b=>o.len-.126*b,p=(b,M,S)=>{const k=_=>[n(0,_,0),n(o.len,_,0),n(i(.945),_,.945),n(0,_,.945)],[z,w,x,P]=k(M),[A,G,j,I]=k(S);b.quad(z,P,x,w),b.quad(A,G,j,I),b.quad(x,P,I,j),b.quad(P,z,A,I),b.quad(w,x,j,G)};p(t.painted,s-.17,s-.025),p(t.terra,s-.025,s),r(t.timberDark,0,h,.77,.895,a,a+.105),r(t.painted,0,h,.79,.946,a+.105,a+.21),r(t.painted,0,h,.93,.967,a+.116,a+.139);const u=[.19,1.31,2.52,h-.19];for(const b of u){r(t.timber,b-.05,b+.05,.78,.88,s,a-.068);for(const[M,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])r(t.timberDark,b-S,b+S,.763,.895,a+M,a+Math.min(0,M+.025))}const m=(b,M)=>{r(t.timber,b,M,.803,.863,s+.845,s+.89),r(t.timber,b,M,.807,.859,s+.055,s+.09);const S=Math.ceil((M-b)/.115);for(let k=1;k<S;k++){const z=b+(M-b)*k/S;e(t.timberDark,z-.012,z+.012,.818,.848,s+.09,s+.845)}};let l=0;for(const b of u)m(l,b-.05),l=b+.05;m(l,h);const c=.99,f=o.H-.09,g=a+.21,d=b=>n(b*o.len/i(c),f-.085,0),v=b=>n(b,g-.085,c);t.soffit.quad(d(0),v(0),v(i(c)),d(i(c)));for(let b=0;b<17;b++){const M=i(c)/17,S=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const z=(b+k/6)*M,w=(b+(k+1)/6)*M,x=S(k),P=S(k+1),A=n(z*o.len/i(c),f+x,0),G=n(w*o.len/i(c),f+P,0),j=n(w,g+P,c),I=n(z,g+x,c);t.eaveClay.quad(A,G,j,I);const _=n(z,g+x-.032,c),E=n(w,g+P-.032,c);t.eaveClay.quad(E,_,I,j),t.painted.quad(v(w),v(z),_,E),!b&&!k&&t.painted.quad(v(z),d(z),A,I),b===16&&k===5&&t.painted.quad(d(w),v(w),j,G)}}}function b4(t,o,e){const n=qo(o),r=o.len;if(r<2.4)return;const s=Math.max(1,Math.floor((r-.6)/2.7)),a=r/s,h=th.some(({facade:p})=>[o.p,o.q].every(([u,m])=>p.some(([l,c])=>Math.hypot(u-l,m-c)<.001))),i=o.H>4.5;for(let p=0;p<s;p++){const u=a*(p+.5),m=e(),l=m<.62&&e()<.55;if(!h&&m<.62?(gs(t,n,u,.8,1,2),l?(Po(t,n,u-.41,u-.01,1.01,1.99,.03,t.shutterG),Po(t,n,u+.01,u+.41,1.01,1.99,.03,t.shutterG)):(Po(t,n,u-.98,u-.56,1.01,1.99,0,t.shutterG),Po(t,n,u+.56,u+.98,1.01,1.99,0,t.shutterG))):!h&&m<.8&&(gs(t,n,u,.5,1.45,1.95),uc(t,n,u,.5,1.45,1.95,.1)),i&&e()<.85){const c=e()<.5;Uh(o.p,o.q)||(gs(t,n,u,.8,3.55,4.75),c?(Po(t,n,u-.98,u-.56,3.56,4.74,0,t.shutterG),Po(t,n,u+.56,u+.98,3.56,4.74,0,t.shutterG)):(Po(t,n,u-.41,u-.01,3.56,4.74,.03,t.timber),Po(t,n,u+.01,u+.41,3.56,4.74,.03,t.timber)))}e()<.3&&$h(t,n,u+.9,.3)}r>3&&e()<.6&&$i(t,n,r-.25,o.H)}function y4(t,o,e,n,r){t.stucco.obox(o,e,1,0,.6,.48,n,n+r),t.painted.obox(o,e,1,0,.7,.58,n+r,n+r+.06);for(const s of[-1,1])t.painted.obox(o+s*.24,e,1,0,.1,.4,n+r+.06,n+r+.3);t.terra.obox(o,e,1,0,.8,.66,n+r+.3,n+r+.36),t.roof.obox(o,e,1,0,.74,.6,n+r+.36,n+r+.44)}function M4(t,o,e,n){gs(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let r=e-.82;r<=e+.83;r+=.11)o(t.ironB,r-.007,r+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function k4(t,o,e,n,r,s){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=s.p[0]+s.d[0]*e+s.n[0]*.24,h=s.p[1]+s.d[1]*e+s.n[1]*.24;r.push({x:a,y:n+.14,z:h,hanging:!1})}function z4(t,o,e,n,r,s){const{at:a,y:h}=qr.lamp,i=h-.12,p=h+.27,u=qo(o),m=(w,x,P)=>[o.p[0]+o.d[0]*(a+w)+o.n[0]*x,P,o.p[1]+o.d[1]*(a+w)+o.n[1]*x],[l,,c]=m(0,s,i);u(t.ironB,a-.05,a+.05,0,.025,i-.32,i-.035),u(t.ironB,a-.014,a+.014,.022,s+.012,i-.109,i-.085);const f=[[.018,-.29],[s-.16,-.2],[s-.04,-.13],[s,-.16],[s-.025,-.22],[s-.076,-.2],[s-.056,-.17]].map(([w,x])=>new at(...m(0,w,i+x)));Q0.push(new kn(new Ws(f),24,.011,6,!1)),Q0.push(_s([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,i-.104,c));const g=new Ke,d=(w,x)=>[m(-w,s-w,x),m(w,s-w,x),m(w,s+w,x),m(-w,s+w,x)],v=d(.079,i),b=d(.142,p),M=d(.167,p+.03),S=d(.063,p+.164);for(let w=0;w<4;w++){const x=(w+1)%4;g.quad(v[w],v[x],b[x],b[w]),t.ironB.quad(M[w],M[x],S[x],S[w]);const P=new $2(new at(...v[w]),new at(...b[w]));Q0.push(new kn(P,1,.012,6,!1))}for(const[w,x,P]of[[.092,i-.026,i],[.17,p,p+.03],[.066,p+.164,p+.195]])u(t.ironB,a-w,a+w,s-w,s+w,x,P);Q0.push(_s([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,p+.195,c));const k=new l0(g.build(),Ue({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const z=new l0(_s([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,i,c,12),n.ceramicWhite);z.name="elena-corner-unlit-globe",e.add(k,z),r.push({x:l,y:i+.11,z:c,hanging:!1})}const S4=r3.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Ui({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function P4(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function Oh(t,o,e,n){const r=(s,a)=>new at(t.p[0]+t.d[0]*(o+s)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+s)+t.n[1]*n);for(const s of[-1,1]){const a=r(.049*s,0),h=new Ws([r(0,-.094),a,r(0,.094)]);Q0.push(new kn(h,2,.008,6,!1))}}function A4(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function I4(t,o,e){const n=So,r=n+2.035,s=.6,a=.495,h=.58,i=(m,l,c)=>[o.p[0]+m*o.d[0]+l*o.n[0],c,o.p[1]+m*o.d[1]+l*o.n[1]],p=(m,l,c,f,g)=>t.painted.quad(i(m,c,g),i(m,f,g),i(l,f,g),i(l,c,g)),u=t.timberDark.seed;for(const m of[.4,2.3]){const l=Math.min(Math.max(m,s),o.len-s);t.timberDark.seed=11,e(t.timberDark,l-a,l+a,-.006,.028,n,r),t.timberDark.seed=10;for(const f of[-1,1]){const g=l+f*a*.5;Po(t,e,g-a*.5+.004,g+a*.5-.004,n+.024,r-.018,.026,t.timberDark),e(t.timberDark,g-.242,g+.242,.058,.069,n+.87,n+.928);const d=l+f*(a+h)*.5;e(t.painted,d-.0425,d+.0425,-.006,.11,n,r+.075)}e(t.painted,l-h,l+h,-.006,.132,n,n+.025);const c=f=>r-.105*((f-l)/a)**2;for(let f=0;f<16;f++){const g=l-a+f*a/8,d=g+a/8,v=c(g),b=c(d);t.painted.quad(i(d,.11,b),i(g,.11,v),i(g,.11,r+.075),i(d,.11,r+.075)),t.painted.quad(i(d,.11,b),i(d,0,b),i(g,0,v),i(g,.11,v))}e(t.painted,l-h,l+h,-.006,.145,r+.075,r+.115),p(l-h,l+h,.11,.145,r+.075)}t.timberDark.seed=u}const Oi=bn.find(t=>t.id==="6165501UF1366N_part5").ring,Nr=Oi.slice(38,42),ga=bn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),mc=(t,o)=>t[0]===o[0]&&t[1]===o[1];function _4(t){for(let o=32;o<=36;o++)if(mc(t.p,Oi[o])&&mc(t.q,Oi[o+1]))return!0;return!1}const Hh=3.26;function E4(t,o){const e=Hh,n=e+.14,r=(d,v)=>{const b=Math.hypot(v[0]-d[0],v[1]-d[1]),M=[(v[0]-d[0])/b,(v[1]-d[1])/b],S=[M[1],-M[0]];return{p:d,q:v,d:M,n:S,len:b,H:o,kind:"pool"}},[s,a,h,i]=Nr;for(const d of[r(s,a),r(a,h),r(h,i)])t.stucco.quad([d.q[0],e,d.q[1]],[d.p[0],e,d.p[1]],[d.p[0],o,d.p[1]],[d.q[0],o,d.q[1]]),Hi(t,d);const p=r(a,h),u=qo(p),m=(d,v)=>[a[0]+d*p.d[0]+v*p.n[0],a[1]+d*p.d[1]+v*p.n[1]],l=(d,v,b)=>{const[M,S]=m(d,v);return[M,b,S]},c=(d,v,b,M,S,k)=>d.quad(l(v,M,k),l(v,S,k),l(b,S,k),l(b,M,k)),f=[s,a,h,i,m(4.18,1.94),m(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,n);for(let d=3;d<f.length;d++){const[v,b]=f[d],[M,S]=f[(d+1)%f.length];t.painted.quad([v,e,b],[M,e,S],[M,n,S],[v,n,b])}const g=(d,v,b,M,S)=>{const k=(A,G,j,I)=>[[A-.036,j],[A+.036,j],[A+.036,I],[A-.036,I]].map(([_,E])=>[d.p[0]+_*d.d[0]+E*d.n[0],G,d.p[1]+_*d.d[1]+E*d.n[1]]),z=k(v,e-.72,M+.021,M+.067),w=k(b,e,S-.021,S),x=t.timberDark,P=k(v,e-.774,M,M+.067);qo(d)(x,v-.036,v+.036,M,M+.067,e-.774,e-.72),x.quad(P[0],P[3],P[2],P[1]),x.quad(z[0],z[3],z[2],z[1]),x.quad(w[0],w[1],w[2],w[3]);for(let A=0;A<4;A++){const G=(A+1)%4;x.quad(z[A],z[G],w[G],w[A])}};g(r(ga[1],ga[2]),.0625,.306,.11,.173),g(r(ga[2],ga[3]),1.24,1.046,0,.203),u(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),c(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const d of[1,2.8]){const v=n+2.04;u(t.timberDark,d-.47,d+.47,-.003,.027,n,v);for(const b of[-1,1]){const M=d+.235*b;Po(t,u,M-.231,M+.231,n+.015,v-.012,.026,t.timberDark),u(t.timberDark,M-.23,M+.23,.059,.072,n+.86,n+.919);const S=d+b*.5;u(t.painted,S-.03,S+.03,0,.081,n,v+.06)}u(t.painted,d-.47,d+.47,0,.081,v,v+.06),c(t.painted,d-.47,d+.47,.027,.081,v)}Yh(t,p,n,1.82,.18,[.3,2,3.81])}function Yh(t,o,e,n,r,s){const a=qo(o),h=(S,k,z)=>[o.p[0]+S*o.d[0]+k*o.n[0],z,o.p[1]+S*o.d[1]+k*o.n[1]],i=(S,k,z,w,x,P)=>S.quad(h(k,w,P),h(k,x,P),h(z,x,P),h(z,w,P)),p=e+2.08,u=e+2.7,m=e+2.22,l=n+.24,c=S=>u+(m-u)*S/l,f=e+.055,g=e+.83;for(const S of s)a(t.timberDark,S-.053,S+.053,n-.053,n+.053,e,p);const d=(S,k,z,w)=>{for(const x of[f,g])a(t.timberDark,S,k,z,w,x,x+.053),i(t.timberDark,S,k,z,w,x);for(let x=1;x<=9;x++){const P=w-z>k-S?(S+k)/2:S+(k-S)*x/10,A=w-z>k-S?z+(w-z)*x/10:(z+w)/2;a(t.timberDark,P-.019,P+.019,A-.019,A+.019,f+.053,g)}};for(let S=1;S<s.length;S++)d(s[S-1]+.053,s[S]-.053,n-.032,n+.032);for(const S of[s[0],s[2]])d(S-.032,S+.032,0,n-.053);const v=r+18*.21,b=S=>c(S)-.08,M=(S,k,z,w,x,P,A)=>{const G=[[k,w],[z,w],[z,x],[k,x]],j=G.map(([E,T])=>h(E,T,P(T))),I=G.map(([E,T])=>h(E,T,A(T)));S===t.roof&&t.roof.quad(j[0],j[1],j[2],j[3]);const _=S===t.roof?t.painted:S;_.quad(I[0],I[3],I[2],I[1]);for(let E=0;E<4;E++){const T=(E+1)%4;_.quad(I[E],I[T],j[T],j[E])}};M(t.roof,r,v,0,l,c,b),M(t.timberDark,r,v,n-.07,n+.07,b,()=>p);for(let S=0;S<7;S++){const k=s[0]+(s[2]-s[0])*S/6,z=w=>b(w)-.082;M(t.timber,k-.043,k+.043,0,n-.07,b,z),M(t.timber,k-.043,k+.043,n+.07,l-.018,b,z)}for(let S=0;S<18;S++){const k=r+(S+.5)*.21,z=l+.096+.008*Math.sin(4.1*S),w=(x,P,A=0)=>{const G=Math.PI*x/8;return h(k-(.098-A)*Math.cos(G),P,c(P)-.012+(.089-A)*Math.sin(G))};for(let x=0;x<8;x++){const P=w(x,z),A=w(x+1,z),G=w(x,z,.021),j=w(x+1,z,.021),I=l-.25;t.eaveClay.quad(w(x,I),w(x+1,I),A,P),t.eaveClay.quad(G,j,w(x+1,I,.021),w(x,I,.021)),t.eaveClay.quad(P,A,j,G),t.eaveClay.quad(w(x,I,.021),w(x+1,I,.021),w(x+1,I),w(x,I))}for(const x of[0,8]){const P=w(x,z),A=w(x,z,.021),G=w(x,l),j=w(x,l,.021);x===0?t.eaveClay.quad(G,P,A,j):t.eaveClay.quad(j,A,P,G)}}}function bi(t){const[,o]=mo.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function G4(t,o){const e=qo(o),n=3.35,r=1.18,s=(o.len-18*.21)/2,a=o.len-s;e(t.painted,s,a,-.01,r,n-.15,n);const h=(i,p)=>[o.p[0]+i*o.d[0]+p*o.n[0],n-.15,o.p[1]+i*o.d[1]+p*o.n[1]];t.painted.quad(h(s,0),h(s,r),h(a,r),h(a,0)),e(t.eaveClay,s,a,r-.01,r+.022,n-.025,n+.018);for(const i of[o.len/2-1.16,o.len/2,o.len/2+1.16]){gs(t,e,i,.79,n,n+2.05);for(const p of[-1,1]){const u=i+p*.39;e(t.timberDark,u-.032,u+.032,0,.089,n,n+2.06)}e(t.timberDark,i-.02,i+.02,.025,.083,n,n+2.03),e(t.timberDark,i-.38,i+.38,.025,.083,n+.94,n+.98)}Yh(t,o,n,r-.1,s,[s+.12,o.len/2,a-.12])}function Gc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function T4(t,o,e,n){const r=So,s=2.91,a=.715,h=.935,i=(l,c,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*c,f,o.p[1]+o.d[1]*(n+l)+o.n[1]*c],p=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,r,s),t.timberDark.seed=10;for(let l=0;l<4;l++){const c=n-a+l*a/2;Po(t,e,c+.004,c+a/2-.004,r+.018,s-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+a/2-.004,.059,.069,r+.86,r+.917)}t.timberDark.seed=p;for(const l of[-1,1]){const c=n+l*a,f=n+l*h;e(t.painted,Math.min(c,f),Math.max(c,f),-.006,.345,r,3)}const u=l=>s-.1*(l/a)**2;for(let l=0;l<16;l++){const c=a*(l/8-1),f=a*((l+1)/8-1),g=u(c),d=u(f);t.painted.quad(i(f,.345,d),i(c,.345,g),i(c,.345,3),i(f,.345,3)),t.painted.quad(i(f,.345,d),i(f,0,d),i(c,0,g),i(c,.345,g))}const m=(l,c,f,g)=>{e(t.painted,n-l,n+l,0,c,f,g),t.painted.quad(i(-l,0,f),i(-l,c,f),i(l,c,f),i(l,0,f))};m(1.04,.915,3,3.105),m(1.165,1.018,3.105,3.18)}function j4(t,o,e,n){if(!Gc(o))return;const r=3.4,s=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,r,s);for(const l of[-1,1]){const c=n+l*.212;Po(t,e,c-.206,c+.206,r+.008,s-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,r+1.29,r+1.35)}const a=(l,c,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*f,c,o.p[1]+o.d[1]*(n+l)+o.n[1]*f],h=l=>s-.092*(l/.425)**2;for(let l=0;l<13;l++){const c=.85*(l/13-.5),f=.85*((l+1)/13-.5),g=h(c),d=h(f);t.painted.quad(a(f,d,.17),a(c,g,.17),a(c,s,.17),a(f,s,.17)),t.painted.quad(a(f,d,.17),a(f,d,0),a(c,g,0),a(c,g,.17))}const i=(l,c,f,g)=>{e(t.painted,n-l,n+l,0,c,f,g),t.painted.quad(a(-l,f,0),a(-l,f,c),a(l,f,c),a(l,f,0))};i(.61,.25,s+.17,s+.228),i(.533,.182,s+.228,s+.352),i(.688,.32,s+.352,s+.422);const p=(l,c,f)=>[a(-l,f,0),a(l,f,0),a(l,f,c),a(-l,f,c)],u=p(.56,.226,s+.422),m=p(.406,.136,s+.623);for(let l=1;l<4;l++){const c=(l+1)%4;t.painted.quad(u[l],u[c],m[c],m[l])}t.painted.quad(m[0],m[1],m[2],m[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)Oh(o,n-.91+l*.12,3.755,.91)}function q4(t,o){const e=mo.awnings.find(l=>l.id==="np-awning-blue-stripes"),n=qo(o),r=o.len/2,s=o.len*75/328,a=(l,c,f)=>[o.p[0]+o.d[0]*l+o.n[0]*c,f,o.p[1]+o.d[1]*l+o.n[1]*c],h=So,i=h+e.height+e.drop,p=i+.17,u=Math.min(o.H-.35,5.54);for(const[l,c]of[[h,i-.44],[p,u]]){n(t.timberDark,r-s,r+s,-.01,.024,l,c+.105);for(let b=0;b<4;b++){const M=r-s+b*s/2;Po(t,n,M+.005,M+s/2-.005,l,c,.022)}for(const b of[-1,1]){const M=r+b*(s+.105);n(t.painted,M-.105,M+.105,-.01,.155,l,c+.12)}const f=s+.21,g=b=>c+.095*(1-((b-r)/f)**2),d=l===p?.32:.21,v=l===p?.224:.2;for(let b=0;b<16;b++){const M=r-f+b*f/8,S=M+f/8,k=g(M),z=g(S),w=t.painted;w.quad(a(S,.16,z),a(M,.16,k),a(M,.16,k+.15),a(S,.16,z+.15)),w.quad(a(S,.16,z),a(S,0,z),a(M,0,k),a(M,.16,k)),w.quad(a(S,d,z+.15),a(M,d,k+.15),a(M,d,k+v),a(S,d,z+v)),w.quad(a(S,d,z+v),a(M,d,k+v),a(M,0,k+v),a(S,0,z+v)),w.quad(a(S,d,z+.15),a(S,.16,z+.15),a(M,.16,k+.15),a(M,d,k+.15))}for(const b of[-1,1]){const M=r+b*f;if(l===p){const S=(k,z,w)=>{const[x,P]=b>0?[0,k]:[k,0];t.painted.quad(a(M,x,z),a(M,P,z),a(M,P,w),a(M,x,w))};S(.16,c,c+.15),S(d,c+.15,c+v)}else n(t.painted,M-.006,M+.006,0,.21,c,c+.2)}}const m=(l,c,f,g,d,v,b)=>{n(l,c-f,c+f,g,d,v,b),l.quad(a(c-f,g,v),a(c-f,d,v),a(c+f,d,v),a(c+f,g,v))};for(const l of[-1,1]){const c=r+l*(s+.105),f=h+1.69;m(t.painted,c,.045,.15,.182,f-.02,f+.22),m(t.painted,c,.017,.18,.3,f+.18,f+.21),m(t.painted,c,.018,.271,.303,f+.14,f+.19),m(t.painted,c,.087,.202,.372,f+.112,f+.15),m(t.pane,c,.062,.225,.349,f-.107,f+.112);for(const g of[-1,1])for(const d of[-1,1]){const v=.287+d*.063;m(t.painted,c+g*.063,.009,v-.009,v+.009,f-.107,f+.112)}m(t.painted,c,.078,.21,.364,f-.14,f-.107),m(t.painted,c,.024,.263,.311,f-.19,f-.14)}m(t.painted,r,s+.26,-.01,.275,p-.1,p);for(const l of[p+.06,p+.76]){n(t.ironB,r-s-.08,r+s+.08,.215,.242,l,l+.026);for(const c of[-1,1]){const f=r+c*(s+.07);n(t.ironB,f-.012,f+.012,.14,.24,l,l+.026)}}for(let l=-8;l<=8;l++){const c=r+l*s/8;n(t.ironB,c-.009,c+.009,.219,.237,p,p+.78),l%2===0&&Math.abs(l)<8&&Oh(o,c,p+.39,.228)}}function D4(t){const o=mo.arches.find(S=>S.id==="np-alley-arch"),[e,n]=o.from,[r,s]=o.to,a=Math.hypot(r-e,s-n),h=a/2,i=o.depth/2,p=(r-e)/a,u=(s-n)/a,m=(h*h+o.rise*o.rise)/(2*o.rise),l=S=>o.height+o.rise-m+Math.sqrt(m*m-S*S),c=(p*(-184.11-r)+u*(4.2-s))/(-u*(-184.11-r)+p*(4.2-s)),f=S=>Math.max(-i,(S-h+.002)/c),g=(S,k,z)=>[e+p*(S+h)-u*k,z,n+u*(S+h)+p*k],d=t.painted,v=S=>[g(S,f(S),l(S)),g(S,i,l(S)),g(S,i,l(S)-.04),g(S,f(S),l(S)-.04)],b=Array.from({length:33},(S,k)=>a*k/32-h);b.push(h-.002-i*c),b.sort((S,k)=>S-k);let M=v(-h);d.quad(M[3],M[2],M[1],M[0]);for(const S of b.slice(1)){const k=v(S);for(let z=0;z<4;z++){const w=(z+1)%4;d.quad(M[z],M[w],k[w],k[z])}M=k}d.quad(M[0],M[1],M[2],M[3]);for(const S of[-1,1]){const k=S*(h-.05),z=.037,w=[[-z,-z],[-z,z],[z,z],[z,-z]],x=w.map(([A,G])=>g(k+A,G,-.03)),P=w.map(([A,G])=>g(k+A,G,l(k+A)-.035));for(let A=0;A<4;A++){const G=(A+1)%4;d.quad(x[A],x[G],P[G],P[A])}d.quad(P[0],P[1],P[2],P[3])}}function yi(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",r=mo.awnings.find(b=>b.id===n),[s,a]=r.wall,h=Math.hypot(a[0]-s[0],a[1]-s[1]),i=[(a[0]-s[0])/h,(a[1]-s[1])/h],p=r.out,u=qo({p:s,d:i,n:p}),m=o||e?r.depth:Math.min(1.85,r.depth),l=(o?So:1.22-.82)+r.height+r.drop,c=l-r.drop*m/r.depth,f=new Ke,g=(b,M,S)=>[s[0]+i[0]*b+p[0]*M,S,s[1]+i[1]*b+p[1]*M],d=g(0,m,c),v=g(h,m,c);if(f.quad(d,v,g(h,0,l),g(0,0,l)),o){const M=S=>.205-.015*Math.cos(S*Math.PI/4);for(let S=0;S<120;S++){const k=h*S/120,z=h*(S+1)/120;f.quadUV(g(k,m,c-M(S)),g(z,m,c-M(S+1)),g(z,m,c),g(k,m,c),[k,-M(S)],[z,-M(S+1)],[z,0],[k,0])}}else f.quad(g(0,m,c-.22),g(h,m,c-.22),v,d);u(t.painted,0,h,-.018,.065,l-.055,l+.028),u(t.painted,0,h,m-.072,m+.008,c-.04,c+.02);for(const b of[.06,h-.06])u(t.ironB,b-.014,b+.014,-.01,.046,c-.04,l),u(t.ironB,b-.014,b+.014,.045,m-.06,c-.035,c-.008);return f}function Xh(t,o,e,n,r,s,a,h){for(const f of[e,n-.05])o(h,f,f+.05,a,a+.035,r,s);for(const f of[r,s-.06])o(h,e+.05,n-.05,a,a+.035,f,f+.06);const i=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,p=e+.046,u=n-.046,m=(f,g,d)=>[t.p[0]+f*t.d[0]+(a+g)*t.n[0],d,t.p[1]+f*t.d[1]+(a+g)*t.n[1]],l=Math.round((s-r-.12)/.055),c=(s-r-.12)/l;for(let f=0;f<l;f++){const g=r+.06+f*c,d=[[.033,g],[.011,g+c],[.002,g+c],[.024,g]];for(let v=0;v<4;v++){const[b,M]=d[v],[S,k]=d[(v+1)%4],z=i?p:u,w=i?u:p;h.quad(m(z,b,M),m(w,b,M),m(w,S,k),m(z,S,k))}}}function W4(t,o,e){const[n,r]=mo.awnings.find(p=>p.id==="np-awning-grey").wall,s=((n[0]+r[0])*.5-o.p[0])*o.d[0]+((n[1]+r[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-r[0],n[1]-r[1])*.3,h=Zn,i=h+2.21;e(t.glass,s-a,s+a,-.01,.012,h,i),e(t.timberDark,s-.028,s+.028,.008,.052,h,i),e(t.timberDark,s-a,s+a,.008,.05,h,h+.095),e(t.timberDark,s-a,s+a,.008,.05,i-.074,i),e(t.painted,s-a-.08,s+a+.08,-.008,.135,h,h+.031),e(t.painted,s-a-.08,s+a+.08,-.008,.118,i,i+.093);for(const p of[-1,1]){const u=s+p*a;e(t.timberDark,u-.04,u+.04,-.008,.077,h+.03,i);const m=u-p*.05;e(t.timber,m-.012,m+.012,.01,.038,h+.095,i-.074),e(t.timberDark,m-.009,m+.009,.037,.048,h+.095,i-.074);const l=u+p*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,h+.05,i-.02),Xh(o,e,l-.184,l+.184,h+.05,i-.02,.022,t.timber);for(const c of[h+.26,i-.26])e(t.ironB,u-.054,u+.054,.036,.086,c,c+.047)}}function L4(t,o,e,n,r){const s=a=>{const h=a.map(([c,f,g])=>{const d=(v,b)=>[o.p[0]+o.d[0]*(e+v)+o.n[0]*b,c,o.p[1]+o.d[1]*(e+v)+o.n[1]*b];return[d(f,g),d(-f,g),d(-f,-.008),d(f,-.008)]}),i=t.painted,[p,u,m,l]=h[0];i.quad(l,m,u,p);for(let c=1;c<h.length;c++){const f=h[c-1],g=h[c];for(let d=0;d<3;d++)i.quad(f[d],f[d+1],g[d+1],g[d])}i.quad(...h[h.length-1])};s([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),s([[r+.17,.59,.108],[r+.29,.59,.108],[r+.34,.71,.285],[r+.39,.71,.285],[r+.42,.6,.165],[r+.6,.43,.085]])}function R4(t,o,e,n){const r=qo(o),s=o.len;if(s<1.4)return;const a=(o.p[0]+o.q[0])/2,h=(o.p[1]+o.q[1])/2,i=S4.some(({box:[l,c,f,g],facing:d})=>a>=l&&a<=f&&h>=c&&h<=g&&d[0]*o.n[0]+d[1]*o.n[1]>.5),p=Math.max(1,Math.floor((s-.6)/2.5)),u=s/p,m=o.H>4.5;for(let l=0;l<p;l++){const c=u*(l+.5),f=Ui(o),g=l===0&&f?3.62:3.4,d=A4(o),v=o.kind==="pool"&&Gc(o),b=f&&l===0||d||v?os([...Object.values(t).map(k=>k.idx),Q0]):void 0,M=e();if(M<.42?(gs(t,r,c,.95,.85,1.95),e()<.6&&(Po(t,r,c-.46,c-.01,.86,1.94,.008),Po(t,r,c+.01,c+.46,.86,1.94,.008)),uc(t,r,c,.95,.85,1.95,.26),e()<.5&&$h(t,r,c+.85,.32)):M<.62?v4(t,r,c,e()<.5?1:1.4,e):M<.78&&(gs(t,r,c,.6,1.25,1.85),uc(t,r,c,.6,1.25,1.85,.12)),o.kind==="pool"&&M<.78&&e()<.6&&!i&&!d){const k=Math.min(1,u*.42);u4(t,o,c-k,c+k,2.45,1.15)}b&&(b(),v?T4(t,o,r,c):d?I4(t,o,r):W4(t,o,r));const S=f||d?os([...Object.values(t).map(k=>k.idx),Q0]):void 0;if(m&&o.kind==="pool"&&e()<.5)i?gs(t,r,c,.85,g,5.45):m4(t,o,c,3.3,Math.min(1.9,u*.8));else if(m){const k=e();if(k<.55){gs(t,r,c,.9,3.55,4.85);const z=_2(e)*1.3+.15,w=_2(e)*1.3+.15;I2(t,o,c-.58,.46,3.55,4.85,Math.PI-z,1),I2(t,o,c+.58,.46,3.55,4.85,w,1)}else k<.75?i?gs(t,r,c,.85,g,5.45):M4(t,r,c,3.3):k<.85&&(gs(t,r,c,.9,3.55,4.85),Po(t,r,c-.46,c-.01,3.56,4.84,.06),Po(t,r,c+.01,c+.46,3.56,4.84,.06))}if(S==null||S(),m&&f&&l!==1){const k=l===0?s*39/355:.75,z=g+1.24;gs(t,r,c,k*2,g,z);for(const w of[-1,1])if(l===0){for(const P of[0,1]){const A=c+w*(P*k/2+.006),G=c+w*((P+1)*k/2-.006);Xh(o,r,Math.min(A,G),Math.max(A,G),g+.012,z-.005,.026,t.timberDark)}const x=c+w*k;r(t.timberDark,Math.min(c,x),Math.max(c,x),.056,.071,g+.58,g+.64)}else{const x=c+w*(k+.12),P=x+w*.32;r(t.timberDark,Math.min(x,P),Math.max(x,P),-.005,.012,g,z),Po(t,r,Math.min(x,P),Math.max(x,P),g,z,.012,t.timberDark)}l===2&&L4(t,o,c,g,z)}m&&o.kind==="pool"&&j4(t,o,r,c),l%3===1&&e()<.7&&k4(t,r,Math.min(s-.3,c+u*.5),2.25,n,o)}s>3&&e()<.75&&$i(t,r,.25,o.H),s>7&&e()<.5&&$i(t,r,s-.25,o.H)}function _2(t){return t()}function Hi(t,o){const e=qo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function g1(t,o,e=1){const r=Math.max(.7,Math.min(2.2,e)),s=(.55+r)*.4,a=o.H-.06,h=(f,g)=>[o.p[0]+o.d[0]*f+o.n[0]*g,o.p[1]+o.d[1]*f+o.n[1]*g],i=h(-.05,.55),p=h(o.len+.05,.55),u=h(o.len+.05,-r),m=h(-.05,-r),l=Math.hypot(.55+r,s);t.roof.quadUV([i[0],a,i[1]],[p[0],a,p[1]],[u[0],a+s,u[1]],[m[0],a+s,m[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),t.soffit.quad([p[0],a-.05,p[1]],[i[0],a-.05,i[1]],[m[0],a+s-.05,m[1]],[u[0],a+s-.05,u[1]]),t.soffit.quad([i[0],a-.05,i[1]],[p[0],a-.05,p[1]],[u[0],a+s-.05,u[1]],[m[0],a+s-.05,m[1]]);const c=qo(o);for(let f=.18;f<o.len-.1;f+=.5)c(t.timberDark,f-.04,f+.04,0,.55-.12,a-.13,a-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[f,g]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let d=.1;d<0;d+=.21){const v=new Lo(.036,.04,.05,12,1,!1);v.rotateX(Math.PI/2),v.rotateY(Math.atan2(o.n[0],o.n[1])),v.translate(f+o.d[0]*d-o.n[0]*.028,a+.018,g+o.d[1]*d-o.n[1]*.028),Na.push(v)}}c(t.stucco,-.05,o.len+.05,-r-.14,-r+.02,o.H-.1,a+s),c(t.terra,-.06,o.len+.06,-r-.12,-r+.1,a+s-.02,a+s+.07),c(t.terra,-.06,o.len+.06,-r-.08,-r+.06,a+s+.07,a+s+.12);for(const f of[-.05,o.len+.05]){const g=h(f,.55),d=h(f,-r);t.stucco.quad([g[0],a-.05,g[1]],[d[0],a-.05,d[1]],[d[0],a+s-.03,d[1]],[g[0],a-.03,g[1]]),t.stucco.quad([g[0],a-.03,g[1]],[d[0],a+s-.03,d[1]],[d[0],a-.05,d[1]],[g[0],a-.05,g[1]])}}function ra(t,o,e,n,r,s,a,h){const i=new dn;i.moveTo(-e,n),i.lineTo(-s,n),i.lineTo(-s,a),i.absarc(0,a,s,Math.PI,0,!0),i.lineTo(s,n),i.lineTo(e,n),i.lineTo(e,r),i.lineTo(-e,r),i.lineTo(-e,n);const p=new jn(i,{depth:h,bevelEnabled:!1,curveSegments:28}),[u,m]=pt(t,o,0),l=new H0().makeBasis(new at(t.az,0,-t.ax),new at(0,1,0),new at(t.ax,0,t.az));return l.setPosition(u,0,m),p.applyMatrix4(l),p}function a0(t,o,e,n,r,s,a,h){const[i,p]=pt(o,(e+n)/2,(r+s)/2);t.obox(i,p,o.ax,o.az,n-e,s-r,a,h)}function C4(t){const e=new Ke,n=new Ao;n.name="architecture";const r=new Ke,s={stucco:new Ke,painted:new Ke,glass:new Ke,timber:new Ke,timberDark:new Ke,ironG:new Ke,ironB:new Ke,terra:new Ke,eaveClay:new Ke,roof:new Ke,lantern:new Ke,ceramic:new Ke,rubber:new Ke,soffit:new Ke,pane:new Ke,awning:new Ke,shutterG:new Ke,coir:new Ke,hose:new Ke},a=[],h=[],i=[],p=[],u=r0(U0.origin,U0.along),m=[];Q0=[],Na=[];const l=f4();for(const et of F3)l.push([Oo(et)]);l.push([Oo(Fu)]);const c=bn.filter(et=>!et.passage||et.passage==="Calle Elena covered walkway").map(et=>[Oo(et.ring),...et.holes.map(Oo)]);let f=[];try{f=zi.difference(zi.union(c[0],...c.slice(1)),...l)}catch(et){console.warn("pilot: clipping failed",et),f=c.map(kt=>kt)}const g=(et,kt)=>{for(const ut of bn)if(B0(et,kt,ut.ring)){const It=fn(ut.id)/4294967296;return ut.floors>=2?5.75+It*.5:ut.floors===1?3.15+It*.3:2.6}return 5.9};for(const et of f){const kt=et[0];if(Math.abs(Vo(kt))<1.5)continue;let ut=0,It=0;for(const oe of kt)ut+=oe[0],It+=oe[1];ut/=kt.length,It/=kt.length;let Ft=g(ut,It);if(!B0(ut,It,kt)){const oe=kt[0],pe=kt[1];Ft=g((oe[0]+pe[0])/2+.01,(oe[1]+pe[1])/2+.01)}s.stucco.seed=fn(String(ut.toFixed(1)))%997/997;const Lt=Yt(fn(ut.toFixed(1)+"/"+It.toFixed(1)))()<.62,Nt=et.map((oe,pe)=>{const ue=oe.slice(0,-1),Be=Vo(ue);return(pe===0?Be>0:Be<0)?ue:ue.slice().reverse()}),ne=Nt[0],Kt=ne.findIndex(oe=>mc(oe,Nr[0])),re=Kt>=0&&[...ga,Nr[3]].every((oe,pe)=>mc(oe,ne[(Kt+pe)%ne.length]));re&&E4(s,Ft);for(const oe of Nt)for(let pe=0;pe<oe.length;pe++){const ue=re&&oe===ne&&(pe-Kt+oe.length)%oe.length<ga.length,Be=ue?Hh:Ft,xe=oe[pe],Qt=oe[(pe+1)%oe.length],We=Qt[0]-xe[0],e0=Qt[1]-xe[1],Je=Math.hypot(We,e0);if(Je<.05)continue;const v0=[We/Je,e0/Je],se=[v0[1],-v0[0]],[ye,Ge]=we(bo,(xe[0]+Qt[0])/2,(xe[1]+Qt[1])/2),Se=ye>-2&&ye<32&&Math.abs(Ge)<12?r:s.stucco,Le=Uh(xe,Qt),_e=_u(xe,Qt,Ft),Te=Nh(xe,Qt),Ce=Nu(xe,Qt);Ce?Vu(s,{p:xe,d:v0,n:se,len:Je,H:Ft},Ce,h):Le?w4(s,{p:xe,d:v0,n:se,len:Je,H:Ft},Le==="loggia"):!_e&&Te!=="traced"&&Se.quad([Qt[0],-.02,Qt[1]],[xe[0],-.02,xe[1]],[xe[0],Be,xe[1]],[Qt[0],Be,Qt[1]],0,-.02);const Oe=(xe[0]+Qt[0])/2+se[0]*.5,Re=(xe[1]+Qt[1])/2+se[1]*.5;if(N3(Oe,Re))continue;let Ne="back";for(const me of ws)Mn(me,Oe,Re).d<me.front+.6&&(Ne="lane");Oe>x0.x0&&Oe<x0.x1&&Re>x0.z0&&Re<x0.z1&&(Ne="pool");{const me=Re>68?Li:Wi,Qe=me[0]-Oe,u0=me[1]-Re,m0=Math.hypot(Qe,u0);Ne==="back"&&m0<30&&(Qe*se[0]+u0*se[1])/m0>.55&&Je>2.5&&(Ne="pool")}const Pt=ns(Ho[0],Oe,Re,.6)||ns(Ho[1],Oe,Re,.8)||ns(Ho[3],Oe,Re,.8);Pt&&(Ne="back");const ze=x3(Oe,Re)||_e||Te==="traced"?os([...Object.values(s).map(me=>me.idx),Q0,Na,h]):void 0,ve={p:xe,q:Qt,d:v0,n:se,len:Je,H:Ft,kind:Ne};let he=.2;{const me=(xe[0]+Qt[0])/2,Qe=(xe[1]+Qt[1])/2;for(;he<8&&B0(me-se[0]*he,Qe-se[1]*he,kt);)he+=.2}if(Ne==="back"&&!Pt&&oe===Nt[0]&&Je>2.4){const me=(xe[0]+Qt[0])/2+se[0]*1.6,Qe=(xe[1]+Qt[1])/2+se[1]*1.6;let m0=me>z1.x0-12&&me<z1.x1+12&&Qe>z1.z0-12&&Qe<z1.z1+12&&!A2(f,me,Qe);for(const T0 of Ho)ns(T0,me,Qe,.6)&&(m0=!1);m0&&b4(s,ve,Yt(fn("b"+xe[0].toFixed(2)+","+xe[1].toFixed(2))))}if(P4(ve))q4(s,ve),i.push({p:xe,q:Qt,n:se,top:Math.min(Ft,3.2)});else if(Ne==="lane"||Ne==="pool"){const me=Yt(fn(xe[0].toFixed(2)+","+xe[1].toFixed(2))),Qe=Ce||bi(ve)?os([...Object.values(s).map(u0=>u0.idx),Q0,h]):void 0;R4(s,ve,me,h),Qe==null||Qe(),bi(ve)&&(gs(s,qo(ve),ve.len/2,1.7,Zn,Zn+2.19),G4(s,ve)),me()<.35&&Je>2&&i.push({p:xe,q:Qt,n:se,top:Math.min(Ft,3.2),hidden:!!Ce,shadeHost:Ui(ve)})}ue||oe!==Nt[0]||(Te||bi(ve)||Ui(ve)||_4(ve)||Gc(ve)?Hi(s,ve):Lt||Ne==="lane"||Ne==="pool"?Je>.8&&g1(s,ve,he/2-.05):Le==="loggia"?x4(s,ve):Je>.3&&Hi(s,ve)),ze==null||ze()}if(Lt&&Math.abs(Vo(kt))>28&&B0(ut,It,kt)){const oe=Yt(fn("ch"+ut.toFixed(1))),pe=ut+(oe()-.5)*1.5,ue=It+(oe()-.5)*1.5;B0(pe,ue,kt)&&y4(s,pe,ue,Ft-.1,1.7+oe()*.5)}try{const oe=re?Nr.slice(0,3).concat([...ne.slice(Kt),...ne.slice(0,Kt)].slice(ga.length)):ne;s.painted.horizontal(oe,Ft,!0,void 0,Nt.slice(1))}catch{}}const d=ke,v=6.15,b=ms;s.painted.horizontal(E0(d,0,b,-i0-.26,i0+.26),wn,!1),a0(s.stucco,d,0,b,-i0-.3,i0+.3,wn,v);const{risers:M,rampLength:S,rampAcross:k}=ro.level,z=(et,kt,ut,It)=>{const Ft=E0(d,et,kt,ut,It);for(let Lt=0;Lt<4;Lt++){const[Nt,ne]=Ft[Lt],[Kt,re]=Ft[(Lt+1)%4];s.terra.quad([Nt,0,ne],[Nt,He,ne],[Kt,He,re],[Kt,0,re])}s.terra.horizontal(Ft,0,!1)};z(M[2]+.04,b,-i0,k[0]),z(ro.level.rampLength,b,k[0],i0),z(eo.a0,eo.a1,-eo.hw,eo.hw);const w=He/M.length;for(let et=0;et<2;et++){const kt=M[et];a0(s.painted,d,kt,M[et+1],-i0,k[0],0,(et+1)*w-.03),a0(s.terra,d,kt+.04,M[et+1],-i0,k[0],(et+1)*w-.03,(et+1)*w),a0(s.painted,d,kt,kt+.04,-i0,k[0],(et+1)*w-.03,(et+1)*w+.004)}a0(s.painted,d,M[2],M[2]+.04,-i0,k[0],0,He+.004);{const et=k[0],kt=i0,ut=pt(d,0,et),It=pt(d,0,kt),Ft=pt(d,S,et),Lt=pt(d,S,kt);s.rubber.quad([ut[0],.005,ut[1]],[It[0],.005,It[1]],[Lt[0],He,Lt[1]],[Ft[0],He,Ft[1]]),s.painted.quad([ut[0],0,ut[1]],[Ft[0],0,Ft[1]],[Ft[0],He,Ft[1]],[ut[0],.005,ut[1]])}const x=new Set,P=[];P.push(ra(d,-.3,i0+.3,0,v,i0-.05,1.72,.3)),P.push(ra(d,b-.3,i0+.3,He-.01,v,1.15,He+1.42,.32));for(const[et,kt]of[[b-.36,b-.3],[b+.02,b+.08]])for(const ut of[-1,1]){const It=ut<0?-i0:1.15,Ft=ut<0?-1.15:i0;a0(s.painted,d,et,kt,It,Ft,He+1.37,He+1.45),s.painted.horizontal(E0(d,et,kt,It,Ft),He+1.37,!1)}for(const et of[-1,1])a0(s.painted,d,b-.36,b+.08,et*1.15-.04,et*1.15+.04,He+1.37,He+1.45);for(const et of[-1,1])a0(s.painted,d,-.36,-.28,et*(i0-.05),et*(i0+.3),1.67,1.75);const A=eo;a0(s.stucco,d,A.a0,A.a1+.3,-A.hw-.3,-A.hw,0,3.4);const G=(et,kt,ut,It,Ft,Lt,Nt)=>{const ne=Ft>0?Math.min(ut,A.a1-.205):ut;a0(et,d,kt,ne,A.hw-Ft,A.hw-It,Lt,Nt),Lt>0&&et.horizontal(E0(d,kt,ne,A.hw-Ft,A.hw-It),Lt,!1)},j=.165;G(s.stucco,A.a0,A.a1+.3,-.3,-j,0,3.4);let I=A.a0;for(const[et,kt,ut,It]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Ft=et-kt,Lt=et+kt;G(s.stucco,I,Ft,-j,0,0,3.4),G(s.terra,Ft,Lt,-j,0,0,He+.04);const Nt=new dn;Nt.moveTo(-kt,ut),Nt.quadraticCurveTo(0,ut+2*It,kt,ut),Nt.lineTo(kt,3.4),Nt.lineTo(-kt,3.4),Nt.closePath();const ne=new jn(Nt,{depth:j,bevelEnabled:!1,curveSegments:16}),[Kt,re]=pt(d,et,A.hw);ne.applyMatrix4(new H0().makeBasis(new at(d.ax,0,d.az),new at(0,1,0),new at(d.cx,0,d.cz)).setPosition(Kt,0,re)),P.push(ne);for(let oe=0;oe<8;oe++){const pe=1.38+.084*oe;G(s.ceramic,et-.04,et+.04,-j,-j+.012,pe,pe+.081)}I=Lt}G(s.painted,11.4,12.16,0,.07,2.52,2.63),G(s.painted,11.36,12.17,0,.1,2.63,2.68),G(s.stucco,I,12.33,-j,0,0,3.4),G(s.stucco,12.71,A.a1+.3,-j,0,0,3.4),G(s.stucco,12.33,12.71,-j,0,0,.82),G(s.stucco,12.33,12.71,-j,0,2.46,3.4),G(s.timberDark,12.33,12.71,-j,-.12,.82,2.46),uc(s,G,12.52,.38,.85,2.43,.095,!0);const _=x1.opening/2+x1.pierWidth/2,E=.075,T=_-x1.pierWidth/2,R=(T+E)/2,q=He+2,W=q-He-.06,C=W/2,N=A.a1;for(const et of[-_,0,_]){const kt=et===0?E:x1.pierWidth/2;a0(s.painted,d,N-.13,N+.13,et-kt,et+kt,He,q),a0(s.painted,d,N-.17,N+.17,et-kt-.04,et+kt+.04,q-.055,q)}const V=(et,kt,ut,It,Ft,Lt,Nt=d)=>{const ne=Kt=>{const re=Math.abs(Kt),oe=re<It?re/It:1+(re-It)/(ut-It);return Ft+Lt*(.74-.26*Math.cos(oe*Math.PI))};for(const Kt of[!1,!0]){const re=new dn,oe=Kt?.36:.28;re.moveTo(-ut,Kt?ne(-ut)-.044:Ft);for(let xe=1;xe<=24;xe++){const Qt=ut*(xe/12-1);re.lineTo(Qt,Kt?ne(Qt)-.044:Ft)}for(let xe=24;xe>=0;xe--){const Qt=ut*(xe/12-1);re.lineTo(Qt,ne(Qt)-(Kt?0:.044))}re.closePath();const pe=new jn(re,{depth:oe,bevelEnabled:!1}),[ue,Be]=pt(Nt,et-oe/2,kt);pe.applyMatrix4(new H0().makeBasis(new at(-Nt.cx,0,-Nt.cz),new at(0,1,0),new at(Nt.ax,0,Nt.az)).setPosition(ue,0,Be)),P.push(pe)}};V(N,0,A.hw,R,q,.16);for(const et of[-1,1]){const kt=et*R,ut=(T-E)/2,It=kt-.0425,Ft=kt+.0425,Lt=q+.014;a0(s.ironB,d,N-.151,N-.138,It,Ft,Lt,Lt+.08),s.ironB.horizontal(E0(d,N-.151,N-.138,It,Ft),Lt,!1);const Nt=(re,oe,pe,ue)=>a0(s.ironB,d,N-oe,N+oe,kt+re-oe,kt+re+oe,He+pe,He+ue);for(const re of[-1,1]){Nt(re*(ut-.02),.019,.05,W);const oe=re*(ut-.02)*.63;Nt(oe,.011,.05,C-.042),Nt(oe,.011,C+.042,W);const[pe,ue]=pt(d,N,kt+oe),Be=new mn(.045,.01,6,16);Be.rotateY(Math.atan2(-d.cz,d.cx)).translate(pe,He+C,ue),Q0.push(Be),Nt(re*(ut-.02)*.31,.009,.05,W);for(const xe of[-1,1]){const Qt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([We,e0])=>{const[Je,v0]=pt(d,N,kt+re*We);return new at(Je,He+C+xe*e0,v0)});Q0.push(new kn(new Ws(Qt),14,.007,5,!1))}}Nt(0,.01,.05,W);const ne=kt+et*(ut-.02),Kt=kt-et*(ut-.055);a0(s.ironB,d,N-.041,N+.029,Kt-.05,Kt+.05,He+C-.15,He+C+.025);for(const re of[.17,W-.405]){a0(s.ironB,d,N-.031,N+.031,ne-.049,ne+.049,He+re,He+re+.045);const[oe,pe]=pt(d,N-.028,ne);Q0.push(_s([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],oe,He+re-.02,pe,10))}for(const re of[.05,W-.045])a0(s.ironB,d,N-.034,N+.034,kt-ut,kt+ut,He+re,He+re+.045)}const B=zo,F=He+2.25;for(const et of[-1,1]){const kt=(Ft,Lt,Nt,ne,Kt,re,oe)=>a0(Ft,d,Lt,Nt,et>0?ne:-Kt,et>0?Kt:-ne,re,oe);kt(s.stucco,B.a0,B.a1+.3,B.hw,B.hw+.3,0,F),kt(s.painted,B.a0,B.a1+.3,B.hw-.04,B.hw+.34,F,F+.07),kt(s.painted,B.a0+.3,B.a1-.3,B.path,B.path+.1,He,He+.16);const ut=pt(d,et>0?B.a0+.4:B.a1-.4,et*B.hw),It=pt(d,et>0?B.a1-.4:B.a0+.4,et*B.hw);i.push({p:ut,q:It,n:[-d.cx*et,-d.cz*et],top:F+.05});for(let Ft=B.a0+.6;Ft<B.a1-.4;Ft+=.6){const[Lt,Nt]=pt(d,Ft,et*(B.path+B.hw)/2+et*.05);p.push({x:Lt,z:Nt,nx:d.cx*et,nz:d.cz*et,width:B.hw-B.path-.12,lane:"garden",s:Ft})}}for(const et of[-1,1]){const kt=(Ft,Lt,Nt,ne,Kt,re,oe)=>a0(Ft,d,Lt,Nt,et>0?ne:-Kt,et>0?Kt:-ne,re,oe);kt(s.stucco,A.a0,A.a1+.3,A.hw,A.hw+.3,3.4,6.14),kt(s.painted,A.a0,A.a1+.32,A.hw-.025,A.hw+.32,6.14,6.22),kt(s.stucco,A.a1+.1,A.a1+.3,A.hw+.3,B.hw,0,6.14),kt(s.painted,A.a1+.08,A.a1+.32,A.hw+.32,B.hw,6.14,6.22),kt(s.stucco,B.a0,B.a1+.3,B.hw,B.hw+.3,F+.07,6.14),kt(s.painted,B.a0,B.a1+.3,B.hw-.025,B.hw+.32,6.14,6.22);const ut=A.a1-(et>0?.98:1.38),It=et>0?3.63:3.82;kt(s.timberDark,ut-.44,ut+.44,A.hw-.055,A.hw,It,5.25);for(let Ft=0;Ft<2;Ft++){const Lt=ut-.395+.405*Ft;kt(s.shutterG,Lt,Lt+.385,A.hw-.071,A.hw-.055,It+.04,5.21)}kt(s.terra,ut-.5,ut+.5,A.hw-.2,A.hw,It-.065,It),s.painted.horizontal(E0(d,ut-.5,ut+.5,et*A.hw,et*(A.hw-.2)),It-.065,!1);for(let Ft=-4;Ft<=4;Ft++)kt(s.ironB,ut+Ft*.11-.009,ut+Ft*.11+.009,A.hw-.168,A.hw-.15,It,It+.88);kt(s.ironB,ut-.46,ut+.46,A.hw-.18,A.hw-.14,It+.88,It+.915);for(const Ft of[ut-.46,ut+.44])kt(s.ironB,Ft,Ft+.02,A.hw-.14,A.hw,It+.88,It+.915)}{const ut=(It,Ft,Lt,Nt,ne,Kt)=>a0(It,d,27.85-Nt,27.85+Nt,-.52+Ft,-.52+Lt,ne,Kt);for(const It of[-1,1]){const Ft=It*.575;ut(s.painted,Math.min(.99*It,1.54*It),Math.max(.99*It,1.54*It),.14,0,2.56);for(let Lt=-3;Lt<=3;Lt++){const Nt=Ft+Lt*.135;ut(s.ironB,Nt-.013,Nt+.013,.017,.04,2.3)}for(const Lt of[.04,2.26])ut(s.ironB,Ft-.415,Ft+.415,.021,Lt,Lt+.04);if(It<0)for(let Lt=0;Lt<6;Lt++){const Nt=Ft-.405+Lt*.135;a0(s.timber,d,27.85+.028,27.85+.075,-.52+Nt,-.52+Nt+.133,0,2.3)}}ut(s.painted,-.16,.16,.14,0,2.3),ut(s.painted,-.99,.99,.14,2.3,2.56),V(27.85,-.52,1.27,.575,2.56,.16),a0(s.painted,d,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),a0(s.stucco,d,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const H=bn.find(et=>et.id==="6265201UF1366N_part2");if(H){const[et,kt]=[...H.ring].sort((xe,Qt)=>we(d,...xe)[0]-we(d,...Qt)[0]).slice(0,2).sort((xe,Qt)=>we(d,...xe)[1]-we(d,...Qt)[1]),ut=kt[0]-et[0],It=kt[1]-et[1],Ft=Math.hypot(ut,It),Lt=Ft/2,Nt=r0([(et[0]+kt[0])/2,(et[1]+kt[1])/2],[It,-ut]),ne=(xe,Qt,We,e0,Je,v0,se)=>a0(xe,Nt,Qt,We,e0,Je,v0,se),Kt=2.17,re=1.08,oe=4.22,pe=5.7,ue=6.06,Be=2.2;P.push(ra(Nt,0,Lt,0,oe,re,Kt,.32)),ne(s.stucco,.32,Be,-Lt,Lt,Kt+re,ue),s.soffit.horizontal(E0(Nt,.32,Be,-re,re),Kt+re,!1),ne(s.painted,0,.32,-Lt,Lt,pe,ue),ne(s.painted,-.035,.32,-.083,.083,oe,pe),ne(s.painted,-.055,0,-Lt,Lt,pe,pe+.07),ne(s.painted,-.052,0,-Lt,Lt,oe-.1,oe),ne(s.ironB,-.065,0,-.054,.054,3.55,3.92),ne(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),ne(s.pane,-.342,-.158,-.092,.092,3.51,3.83),ne(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),ne(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const xe of[-.092,.092])ne(s.ironB,-.353,-.329,xe-.012,xe+.012,3.51,3.83);for(const xe of[-1,1]){const Qt=(We,e0,Je,v0,se,ye,Ge)=>ne(We,e0,Je,xe>0?v0:-se,xe>0?se:-v0,ye,Ge);Qt(s.stucco,.32,Be,re,Lt,0,Kt+re),Qt(s.painted,0,.32,Lt-.16,Lt,oe,pe),Qt(s.timberDark,.12,.32,.083,Lt-.16,oe,pe);for(let We=0;We<3;We++){const e0=(Lt-.3)/3,Je=.12+We*e0;if(We===2){Qt(s.timberDark,.065,.12,Je,Je+e0-.035,oe+.06,pe-.065);for(let v0=0;v0<18;v0++){const se=oe+.092+.074*v0;Qt(s.timber,.043,.065,Je+.023,Je+e0-.058,se,se+.042)}}else Qt(s.glass,.1,.12,Je,Je+e0-.035,oe+.06,pe-.065);We<2&&Qt(s.timberDark,.085,.1,Je,Je+e0-.035,oe+.67,oe+.703)}}for(const xe of[-1,1]){const Qt=xe<0?-Lt+.16:.083,We=xe<0?-.083:Lt-.16;ne(s.painted,-.075,.12,Qt,We,oe,oe+.045),s.painted.horizontal(E0(Nt,-.075,0,Qt,We),oe,!1)}for(let xe=0;xe<16;xe++){const[Qt,We]=pt(Nt,-.589,(xe-7.5)*Ft/16),e0=new mn(.074,.012,5,9,Math.PI);e0.rotateY(Math.atan2(-Nt.cz,Nt.cx)).translate(Qt,ue-.081,We),Na.push(e0)}g1(s,{p:kt,d:[-Nt.cx,-Nt.cz],n:[-Nt.ax,-Nt.az],len:Ft,H:ue},1.7)}a0(s.painted,d,B.a1-.032,B.a1+.232,-1.7,B.hw,F,F+.055),z(B.a0,B.a1+.3,-1.7,B.hw),a0(s.painted,d,B.a1,B.a1+.2,-1.7,B.hw,He,F),i.push({p:pt(d,A.a0+.2,A.hw),q:pt(d,A.a1-.2,A.hw),n:[-d.cx,-d.cz],top:3.4}),i.push({p:pt(d,A.a1-.2,-A.hw),q:pt(d,A.a0+.2,-A.hw),n:[d.cx,d.cz],top:3.4});const K=[],dt=[],mt=new Ke,Dt=new Ke,Tt=(et,kt,ut,It)=>{const[Ft,Lt]=pt(d,et,kt),Nt=new at(-Math.sign(kt)*d.cx,0,-Math.sign(kt)*d.cz),ne=new Es().setFromUnitVectors(new at(0,1,0),Nt),Kt=_s([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);K.push(Kt.applyQuaternion(ne).translate(Ft,He+ut,Lt)),K.push(new fa(It,14,10).translate(Ft+.045*Nt.x,He+ut,Lt+.045*Nt.z))};for(const{side:et,along:kt,width:ut,height:It,bays:Ft}of c1){const Lt=(ue,Be,xe,Qt,We,e0,Je)=>a0(ue,d,Be,xe,et*i0-Math.max(et*Qt,et*We),et*i0-Math.min(et*Qt,et*We),He+e0,He+Je),Nt=kt-ut/2,ne=kt+ut/2,Kt=6.55,re=za/2,oe=Ft[0]-re,pe=Ft[1]+re;for(const[ue,Be]of[[0,oe],[Ft[0]+re,Nt-.1],[ne+.1,Ft[1]-re],[pe,Kt-.44],[Kt+.44,b]])Lt(s.painted,ue,Be,-Y1-.06,0,-He,2.65);Lt(mt,oe,pe,-.025,.016,-.04,As),Lt(s.painted,Nt-.1,ne+.1,-.3,0,It+.08,2.65),s.painted.horizontal(E0(d,Nt-.1,ne+.1,et*i0,et*(i0+.27)),He+It+.08,!1),Lt(s.terra,Nt-.1,ne+.1,-.26,-.025,0,As);for(const ue of Ft){const Be=ue-re,xe=ue+re,Qt=Y1,We=As;Lt(s.terra,Be,xe,-Qt-.04,-.025,0,We);const e0=new dn;e0.moveTo(-re,2.1),e0.quadraticCurveTo(0,2.32,re,2.1),e0.lineTo(re,2.65),e0.lineTo(-re,2.65),e0.closePath();const Je=new jn(e0,{depth:Qt+.05,bevelEnabled:!1,curveSegments:18}),[v0,se]=pt(d,ue,et*i0+Math.min(et,0)*(Qt+.05));Je.applyMatrix4(new H0().makeBasis(new at(d.ax,0,d.az),new at(0,1,0),new at(d.cx,0,d.cz)).setPosition(v0,He,se));const ye=new l0(Je,t.painted);ye.castShadow=ye.receiveShadow=!0,n.add(ye);const Ge=et>0&&ue===Ft[1],Se=Ge?s.timberDark:s.timber,Le=(_e,Te,Ce,Oe,Re,Ne,Pt)=>Lt(_e,ue+Te,ue+Ce,Oe-Qt,Re-Qt,We+Ne,We+Pt);Le(s.timberDark,-re,re,-.07,-.015,0,2.14),Le(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const _e of[-1,1])Le(s.timberDark,_e*.438-.023,_e*.438+.023,-.016,.036,0,2.045),Le(Se,_e*.373-.036,_e*.373+.036,.007,.026,.02,1.98);for(const _e of[.02,.82,1.9])Le(Se,-.34,.34,.007,.026,_e,_e+.08);for(let _e=0;_e<6;_e++){const Te=-.33+_e*.11,Ce=Se.seed;for(const[Oe,Re]of[[.1,.82],[.9,1.9]])Ge&&(Se.seed=-(Re-Oe)),Le(Se,Te,Te+.106,.008,.017,Oe,Re);Se.seed=Ce}Le(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const _e of[-.11,0,.11]){const[Te,Ce]=pt(d,ue+_e,et*(i0+Qt-.034));dt.push(new Lo(.011,.011,.36,10).translate(Te,He+We+1.36,Ce));for(const Pt of[1.19,1.53]){const[ee,ze]=pt(d,ue+_e,et*(i0+Qt-.023));Q0.push(new fa(.017,10,6).translate(ee,He+We+Pt,ze))}const[Oe,Re]=pt(d,ue,et*(i0+Qt-.051)),Ne=new Es().setFromUnitVectors(new at(0,1,0),new at(d.ax,0,d.az));dt.push(new Lo(.01,.01,.36,10).applyQuaternion(Ne).translate(Oe,He+We+1.36+_e,Re))}if(Tt(ue-.32,et*(i0+Qt-.025),We+.86,.03),Ge)Lt(s.terra,ue-.307,ue+.307,-.82,-.203,We,We+.004);else{Lt(s.painted,ue-.37,ue+.37,-.82,-.14,We,We+.004);const _e=(Te,Ce)=>{const Oe=et*(i0+Ce);Dt.horizontal(E0(d,Te-.035,Te+.035,Oe-.035,Oe+.035),He+We+.006,!0,(Re,Ne)=>{const[Pt,ee]=we(d,Re,Ne);return[.5-et*(Pt-Te)/.07,.5+et*(ee-Oe)/.07]})};for(let Te=0;Te<10;Te++)_e(ue+(Te-4.5)*.073,.18);for(const Te of[-1,1])for(let Ce=1;Ce<=8;Ce++)_e(ue+Te*.3285,.18+Ce*.073)}Lt(s.coir,ue-.29,ue+.29,-.81,-.22,We+.004,We+.019),Lt(s.painted,Be,Be+.022,-.46,-.38,1.16,1.25)}Lt(s.timberDark,Nt-.1,ne+.1,-.25,-.19,As,It+.08);for(const ue of[Nt-.1,ne])Lt(s.timberDark,ue,ue+.1,-.19,-.135,As,It),Lt(s.timber,ue+.016,ue+.084,-.135,-.128,As,It);Lt(s.timberDark,Nt-.1,ne+.1,-.19,-.135,It,It+.08),Lt(s.timber,Nt-.084,ne+.084,-.135,-.128,It,It+.064);for(const ue of[Nt,kt]){const Be=ue+ut/2;Lt(s.timberDark,ue+.004,Be-.004,-.19,-.16,As+.004,It);for(const[xe,Qt]of[[.12,.79],[.9,It-.1]]){const We=(Je,v0)=>{const se=ue+.06+Je,ye=Be-.06-Je,Ge=xe+Je,Se=Qt-Je,Le=(Te,Ce)=>{const[Oe,Re]=pt(d,Te,et*(i0+v0));return[Oe,He+Ce,Re]},_e=[Le(se,Ge),Le(ye,Ge),Le(ye,Se),Le(se,Se)];return et===1?_e.reverse():_e};let e0=We(0,.16);for(const[Je,v0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const se=We(Je,v0);for(let ye=0;ye<4;++ye){const Ge=(ye+1)%4;(Je===.028||Je===.037?s.timber:s.timberDark).quad(e0[ye],e0[Ge],se[Ge],se[ye])}e0=se}s.timber.quad(e0[0],e0[1],e0[2],e0[3],ue,xe)}}for(const ue of[-.042,.042])for(const Be of[.24,.85,1.81]){const[xe,Qt]=pt(d,kt+ue,et*(i0+.154));K.push(_s([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],xe,He+Be-.03,Qt,10))}Tt(kt+et*(ut/2-.042),et*(i0+.16),.85,.021),Lt(s.painted,Kt-.44,Kt+.44,-.3,0,0,.97),Lt(s.painted,Kt-.44,Kt+.44,-.3,0,2.08,2.65),s.painted.horizontal(E0(d,Kt-.44,Kt+.44,et*i0,et*(i0+.17)),He+2.08,!1),Lt(s.terra,Kt-.46,Kt+.46,-.25,.065,.96,1),s.terra.horizontal(E0(d,Kt-.46,Kt+.46,et*i0,et*(i0-.065)),He+.96,!1),Lt(s.timberDark,Kt-.44,Kt+.44,-.25,-.17,1,2.08),Po(s,Lt,Kt-.44,Kt,1,2.08,-.16,s.timberDark),Po(s,Lt,Kt,Kt+.44,1,2.08,-.16,s.timberDark),Lt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const ue of[5.575,5.876])Lt(s.painted,ue,ue+.029,0,.019,.17,.45);for(const ue of[.17,.422])Lt(s.painted,5.604,5.876,0,.019,ue,ue+.028);for(let ue=0;ue<10;ue++){const Be=.198+.0224*ue;Lt(s.painted,5.604,5.876,.004,.014,Be,Be+.019)}}const Ct=new l0(Js(dt),t.ironGreen);Ct.name="elena-door-grilles",Ct.castShadow=Ct.receiveShadow=!0,n.add(Ct);const jt=new l0(Js(K),t.brass);jt.name="elena-brass-knobs",n.add(jt);const Ot=ro.signs[0],[de,Gt]=pt(d,Math.min(Ot.along,S-Ot.width/2-.05),i0);m.push({x:de,z:Gt,y:He+Ot.up,nx:-d.cx,nz:-d.cz,text:Ot.text.join(" "),w:Ot.width});const ae=ro.hatch;a0(s.painted,d,ae.along-ae.width/2,ae.along+ae.width/2,i0-.025,i0,ae.up-ae.height/2,ae.up+ae.height/2);const be=new Ke;xi(s,d,ro.lantern.along,wn,be);const[te,Ut]=pt(d,ro.lantern.along,0),Ie=new l0(_s([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],te,wn-.386,Ut,16),t.ceramicWhite);Ie.name="elena-unlit-globe",n.add(Ie);{const et=pt(d,-.3,i0+.3),kt=pt(d,-.3,-i0-.3),ut=kt[0]-et[0],It=kt[1]-et[1],Ft=Math.hypot(ut,It),Lt=[ut/Ft,It/Ft];g1(s,{p:et,d:Lt,n:[Lt[1],-Lt[0]],len:Ft,H:v})}{const et=lo.gateway,kt=et.opening[1],ut=et.thickness/2,It=new dn;It.moveTo(-kt-.16,0),It.lineTo(-kt,0);const Ft=et.archCrown+.033;It.lineTo(-kt,Ft),It.lineTo(kt,Ft),It.lineTo(kt,0),It.lineTo(kt+.16,0),It.lineTo(kt+.16,et.top-.13),It.quadraticCurveTo(0,et.top+.13,-kt-.16,et.top-.13);const Lt=new jn(It,{depth:et.thickness,bevelEnabled:!1,curveSegments:24});Lt.rotateY(Math.atan2(qe.ax,qe.az));const[Nt,ne]=pt(qe,-ut,0);Lt.translate(Nt,0,ne),x.add(Lt),P.push(Lt);const Kt=(se,ye,Ge,Se)=>{const Le=new dn,_e=.145*(se/.98)**2,Te=et.top-.005-_e-Ge;Le.moveTo(-se,Te),Le.quadraticCurveTo(0,Te+2*_e,se,Te),Le.lineTo(se,Te+Se),Le.quadraticCurveTo(0,Te+Se+2*_e,-se,Te+Se);const Ce=new jn(Le,{depth:2*ye,bevelEnabled:!1,curveSegments:24}),[Oe,Re]=pt(qe,-ye,0);return Ce.rotateY(Math.atan2(qe.ax,qe.az)).translate(Oe,0,Re)},re=Js([Kt(.98,.21,0,.085),Kt(.94,.178,.059,.063)]);x.add(re),P.push(re),a0(s.ironB,qe,-.141,.01,-kt,kt,et.archCrown,Ft+.002),s.ironB.horizontal(E0(qe,-.141,.01,-kt,kt),et.archCrown,!1);const oe=s.ironB.seed;for(const[se,ye,Ge,Se]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Le=Se/2,_e=Le-Ge;a0(s.ironB,qe,se-Le,se+Le,ye-Le,ye+Le,-.004,.002),s.ironB.seed=-3170,a0(s.ironB,qe,se-_e,se+_e,ye-_e,ye+_e,.002,.004),s.ironB.seed=oe;for(const Te of[-1,1]){const Ce=se+Te*(_e-.045);a0(s.ironB,qe,Ce-.018,Ce+.018,ye-.006,ye+.006,.004,.005)}}a0(s.ironB,qe,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const se of[-.39,-.164])a0(s.ironB,qe,-3.45,-3.19,se,se+.014,.002,.005);for(let se=0;se<9;se++){const ye=-3.45+.03*se;a0(s.ironB,qe,ye,ye+.02,-.376,-.164,.002,.005)}s.ironB.seed=oe;{const se=kt+.146,ye=ut+.005;a0(s.ceramic,qe,ut-.001,ye,se-.11,se+.11,1.575,1.935);const Ge=(Se,Le,_e)=>{const[Te,Ce]=pt(qe,ye+.002,se+.081),[Oe,Re]=pt(qe,ye+.002,se+.081-Le);s.glass.quad([Te,Se,Ce],[Oe,Se,Re],[Oe,Se+_e,Re],[Te,Se+_e,Ce])};Ge(1.892,.157,.014);for(const[Se,Le]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])Ge(Se,Le,.009),Ge(Se-.019,Le*.81,.008);Ge(1.611,.169,.009)}for(const se of et.points){const ye=we(qe,se[0],se[1])[1],Ge=Math.sign(ye),Se=(he,me,Qe,u0,m0,T0,n0)=>a0(he,qe,me,Qe,Math.min(u0*Ge,m0*Ge),Math.max(u0*Ge,m0*Ge),T0,n0);Se(s.painted,-ut,ut,kt+.16,Math.abs(ye),0,et.height),Se(s.painted,-ut-.025,ut+.025,kt+.14,Math.abs(ye),1.99,2.06);for(const he of[-ut-.025,ut])s.painted.horizontal(E0(qe,he,he+.025,Ge*(kt+.14),ye),1.99,!1);const Le=qh(Ge),_e=pt(qe,Le.a,Le.c),Te=r0(_e,[Le.da*qe.ax+Le.dc*qe.cx,Le.da*qe.az+Le.dc*qe.cz]),Ce=(he,me,Qe,u0,m0)=>{a0(s.ironB,Te,he,me,-Qe,Qe,u0,m0),s.ironB.horizontal(E0(Te,he,me,-Qe,Qe),u0,!1)},Oe=.72/6,Re=1.085;Ce(0,.75,.014,.045,.076),Ce(0,.75,.014,2.094,2.125);for(const he of[.015,.735])Ce(he-.014,he+.014,.015,.073,2.097);for(const he of[Re-.335,Re+.335])Ce(.026,.724,.009,he-.006,he+.006);for(let he=1;he<=5;he++){const me=.015+Oe*he;if(he===1||he===5){Ce(me-.007,me+.007,.0055,.074,Re-.041),Ce(me-.007,me+.007,.0055,Re+.041,2.096);const[Qe,u0]=pt(Te,me,0);Q0.push(new mn(.041,.007,6,16).rotateY(-Math.atan2(Te.az,Te.ax)).translate(Qe,Re,u0))}else Ce(me-.006,me+.006,.005,.074,2.096)}for(const he of[-1,1])for(const me of[-1,1]){const Qe=u0=>{const m0=u0.map(([T0,n0])=>{const[R0,_0]=pt(Te,.375+he*T0,0);return new at(R0,Re+me*n0,_0)});Q0.push(new kn(new Ws(m0),20,.0045,5,!1))};Qe([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),Qe([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const he of[-1,1])Ce(.363,.387,.009,Re+he*.244-.017,Re+he*.244+.017);Se(s.ironB,-.14,-.101,kt-.026,kt+.002,0,et.archCrown+.003);for(const he of[.23,1.54])Se(s.ironB,-.22,-.112,kt-.037,kt+.04,he,he+.07),s.ironB.horizontal(E0(qe,-.22,-.112,Ge*(kt-.037),Ge*(kt+.04)),he,!1);const[Ne,Pt]=pt(qe,.16,Ge*1.01),[ee,ze]=pt(qe,.16,Ge*2.38);if(i.push({p:[Ne,Pt],q:[ee,ze],n:[-qe.ax,-qe.az],top:2.42,base:1.65}),Ge<0){const he=lo.walls.find(j0=>j0.id==="elena-north-patio-east"),me=he.doors[0],{from:Qe,to:u0}=lo.lane,m0=r0([qe.ox,qe.oz],[u0[0]-Qe[0],u0[1]-Qe[1]]),T0=we(m0,me.at[0],me.at[1])[0],n0=.87,R0=n0+he.thickness,_0=8.75,V0=me.width+.18,A0=T0-V0/2,I0=(j0,y0,q0,Ts,$o,Sn,h1)=>a0(j0,m0,y0,q0,-$o,-Ts,Sn,h1);I0(s.stucco,.12,_0,n0,R0,-.012,he.height),I0(s.painted,.12,_0,n0-.012,R0+.014,he.height,he.height+.045),s.painted.horizontal(E0(m0,.12,_0,-n0,.012-n0),he.height,!1),I0(e,.14,_0,.748,n0+.01,-.005,.003);for(const j0 of[T0-V0,T0]){const y0=j0-me.width/2,q0=j0+me.width/2;I0(s.timberDark,y0,q0,n0-.014,n0+.012,0,me.height);for(let $o=0;$o<9;$o++){const Sn=y0+$o*me.width/9;I0(s.timberDark,Sn+.002,Sn+me.width/9-.002,n0-.023,n0-.014,.018,me.height)}for(const $o of[y0,q0-.055])I0(s.timberDark,$o,$o+.055,n0-.036,n0-.023,.008,me.height);for(const $o of[.015,.74,me.height-.065])I0(s.timberDark,y0+.055,q0-.055,n0-.036,n0-.023,$o,$o+.058);const Ts=j0<A0?y0+.08:q0-.08;I0(s.ironB,Ts-.015,Ts+.015,n0-.068,n0-.022,.916,.95),I0(s.ironB,Ts-.028,Ts+.028,n0-.095,n0-.066,.905,.961)}for(const j0 of[A0-V0,A0,A0+V0])I0(s.painted,j0-.09,j0+.09,n0-.082,n0+.02,0,he.height+.065);I0(s.painted,A0-V0-.09,A0+V0+.09,n0-.079,n0+.03,me.height,he.height+.065),s.painted.horizontal(E0(m0,A0-V0-.09,A0+V0+.09,-n0,.079-n0),me.height,!1);const Bo=r0(pt(m0,A0,-.915),[m0.cx,m0.cz]);V(0,0,V0+.14,V0/2,he.height+.045,.25,Bo);const Io=A0+V0+.27;for(const[j0,y0,q0]of[[1.64,.105,.16],[1.38,.22,.113]])I0(s.ironB,Io-y0/2,Io+y0/2,n0-.014,n0+.003,j0-q0/2,j0+q0/2),I0(s.painted,Io-y0/2+.012,Io+y0/2-.012,n0-.018,n0-.014,j0-q0/2+.012,j0+q0/2-.012);I0(s.painted,Io-.034,Io+.034,n0-.025,n0+.002,1.035,1.145),I0(s.ironB,Io-.014,Io+.014,n0-.034,n0-.025,1.076,1.104);continue}const ve=1.36;Se(s.painted,.13,8.75,ve,ve+.18,0,2.78),Se(s.painted,.13,8.75,ve-.025,ve+.205,1.87,1.94);for(const he of[ve-.025,ve+.18])s.painted.horizontal(E0(qe,.13,8.75,he,he+.025),1.87,!1);{const m0=(y0,q0,Ts,$o,Sn,h1)=>y0.horizontal(E0(qe,q0,Ts,$o,Sn),h1,!1);Se(s.timberDark,2.55,4.17,ve-.03,ve,.62,2.02);const T0=Math.round((2.02-.65)/.049),n0=(2.02-.65)/T0;for(let y0=0;y0<T0;y0++){const q0=.635+y0*n0;Se(s.timber,2.55,4.17,ve-.045,ve-.03,q0,q0+n0-.009),m0(s.timber,2.55,4.17,ve-.045,ve-.03,q0)}const R0=2.55-.065,_0=4.17+.065;Se(s.painted,R0,_0,ve-.22,ve,.51,.6),Se(s.terra,2.55-.08,4.17+.08,ve-.24,ve,.6,.635),m0(s.painted,R0,_0,ve-.22,ve,.51),m0(s.terra,R0,_0,ve-.24,ve-.22,.6);for(const[y0,q0]of[[2.55-.08,R0],[_0,4.17+.08]])m0(s.terra,y0,q0,ve-.24,ve,.6);const V0=12,A0=.011,I0=s.ironG,Bo=2.02+.05;for(let y0=0;y0<=V0;y0++){const q0=2.55+1.62*y0/V0;Se(I0,q0-A0,q0+A0,ve-.212,ve-.19,.63,Bo)}const Io=[.7,1.46,2.04],j0=.028;for(const y0 of Io){Se(I0,2.55,4.17,ve-.22,ve-.185,y0,y0+j0),m0(I0,2.55,4.17,ve-.22,ve-.185,y0);for(const q0 of[2.55,4.17])Se(I0,q0-.01,q0+.01,ve-.185,ve,y0,y0+j0),m0(I0,q0-.01,q0+.01,ve-.185,ve,y0)}}for(const he of cc)Se(s.painted,he-.4,he+.4,.79,ve,0,.31),Se(s.coir,he-.36,he+.36,.84,ve-.05,.31,.32)}{const ye=(_e,Te,Ce,Oe,Re,Ne,Pt)=>a0(_e,qe,-Re,-Oe,-3.182+Te,-3.182+Ce,Ne,Pt);ye(s.painted,-.503,.503,.146,.204,0,2.035),ye(s.ironB,-.405,.405,.201,.21,.025,1.967);const Ge=s.timberDark.seed;s.timberDark.seed=15,ye(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const _e of[-1,1]){const Te=_e*.346;ye(s.timberDark,Te-.034,Te+.034,.227,.249,.05,1.93);const Ce=_e*.447;ye(s.painted,Ce-.043,Ce+.043,.202,.276,0,2.012)}for(const[_e,Te]of[[.05,.149],[.699,.788],[1.826,1.93]])ye(s.timberDark,-.313,.313,.228,.249,_e,Te);s.timberDark.seed=Ge,ye(s.terra,-.429,.429,.188,.359,.004,.041),ye(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[Se,Le]=pt(qe,-.278,-3.182-.327);Q0.push(new fa(.031,10,8).translate(Se,.969,Le));for(const[_e,Te,Ce,Oe]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const Re=new dn;Re.moveTo(-_e,Ce),Re.quadraticCurveTo(0,Ce+.154,_e,Ce),Re.lineTo(_e,Ce+Oe),Re.quadraticCurveTo(0,Ce+Oe+.154,-_e,Ce+Oe),Re.closePath();const Ne=new jn(Re,{depth:Te+.164,bevelEnabled:!1,curveSegments:18}),[Pt,ee]=pt(qe,-Te,-3.182);Ne.rotateY(Math.atan2(qe.ax,qe.az)).translate(Pt,0,ee),x.add(Ne),P.push(Ne)}ye(s.painted,-.452,.452,.152,.24,1.97,2.084)}const pe=Ur.walls.find(se=>se.id==="elena-north-corner-patio-wall");for(let se=0;se<2;se++){const ye=pe.points[se],Ge=pe.points[se+1],Se=Math.hypot(Ge[0]-ye[0],Ge[1]-ye[1]),Le=[(Ge[0]-ye[0])/Se,(Ge[1]-ye[1])/Se],_e=[Le[1],-Le[0]],Te={p:ye,d:Le,n:_e,H:pe.height},Ce=qo(Te);Ce(s.stucco,se===1?.012:-.12,Se,-pe.thickness,0,0,pe.height),Ce(s.painted,-.14,Se+.14,-pe.thickness-.03,.04,pe.height,pe.height+.065);const Oe=(Re,Ne=0)=>[ye[0]+Re*Le[0]+Ne*_e[0],ye[1]+Re*Le[1]+Ne*_e[1]];if(se)z4(s,Te,n,t,h,qr.lamp.out+pe.thickness/2);else{const{centre:Re,y:Ne,tileW:Pt,words:ee,gap:ze}=qr.sign,[ve,he]=Oe(Re-.04);m.push({x:ve,z:he,y:Ne,nx:_e[0],nz:_e[1],text:ee.join(" "),w:ee.join("").length*Pt+2*ze});const me=pe.doors[0],Qe=Math.hypot(me.at[0]-ye[0],me.at[1]-ye[1]);for(let u0=0;u0<10;u0++){const m0=Qe+me.width*(u0/10-.5);Ce(s.timberDark,m0,m0+me.width/10-.003,0,.046,0,me.height)}Ce(s.ironB,Qe-.07,Qe-.035,.04,.1,1.07,1.14)}for(const Re of qr.climbers.filter(Ne=>Ne.segment===se))i.push({p:Oe(Re.from),q:Oe(Re.to),n:_e,top:Re.base+Re.height-.17,base:Re.base,stemAt:se===0?.36:void 0})}const ue=U0.doorWidth/2;a0(s.painted,u,-2.5/2,U0.wallWidth/2,-.09,.09,0,U0.wallHeight+U0.rise);const Be=s.painted.seed,xe=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const se of U0.steps){a0(s.painted,u,-se.width/2,se.width/2,se.front,se.back,0,se.top-.02),a0(s.painted,u,-se.width/2+.001,se.width/2-.001,se.front+.002,se.back-.001,se.top-.02,se.top-.003);for(let ye=0;ye<6;ye++){const Ge=se.width*(ye/6-.5);a0(s.terra,u,Ge,Ge+se.width/6-.004,se.front,se.back-.004,se.top-.02,se.top)}}s.painted.seed=Be,s.terra.seed=xe;{const{height:se,ring:ye}=U0.bed,[Ge,Se]=U0.steps,[Le,_e]=we(u,ye[0][0],ye[0][1]),[Te,Ce]=we(u,...pt(g0,0,.92)),Oe=Se.width/2,Re=Ge.width/2+.14,Ne=-.18/2,Pt=(me,Qe)=>pt(u,me,Qe),ee=[Pt(Oe,Ne),Pt(Oe,Se.back),Pt(Oe,Ge.back),Pt(Re-.003,Ge.back),Pt(Re-.003,Ce-.003),Pt(Te,Ce-.003),Pt(Te,Ne)],ze=(me,Qe,u0)=>s.painted.quad([Qe[0],u0,Qe[1]],[me[0],u0,me[1]],[me[0],se,me[1]],[Qe[0],se,Qe[1]]);ze(ee[1],ee[2],Se.top-.02);for(let me=2;me<ee.length-1;me++)ze(ee[me],ee[me+1],me===2?Ge.top-.02:-.012);const ve=se-.06,he=[Pt(Re+.035,_e+.105),Pt(Re+.035,Ge.back+.035),Pt(Le+.014,Ge.back+.035),Pt(Le+.014,Ne-.11),Pt(Te-.06,Ne-.11),Pt(Te-.06,_e+.105)];s.painted.horizontal(ee,se,!0,void 0,[he]);for(let me=0;me<he.length;me++)ze(he[me],he[(me+1)%he.length],ve);s.coir.horizontal(he,ve)}{const{ring:se,height:ye}=U0.eastPlanter,[,,[Ge],[,Se],[Le]]=se.map(([me,Qe])=>we(u,me,Qe)),[_e,Te,Ce]=U0.steps,Oe=-Te.width/2,Re=-.18/2,Ne=(me,Qe)=>pt(u,me,Qe),Pt=Le+.12,ee=[Ne(Oe,Re),Ne(Oe,Ce.front),Ne(Oe,Te.back-.004),Ne(Oe,_e.back),Ne(-_e.width/2,_e.back),Ne(Ge,_e.back),Ne(Ge,Se+.03),Ne(Ge-.009,Se+.009),Ne(Ge-.03,Se),Ne(Pt,Se),Ne(Pt,-1.119),Ne(Le-.018,-1.119),Ne(Le-.018,Re),Ne(-2.5/2,Re)],ze=(me,Qe,u0)=>{for(let m0=0;m0<u0;m0++){const[T0,n0]=me[m0],[R0,_0]=me[(m0+1)%me.length],V0=Qe[m0]??-.012;V0>=ye||s.painted.quad([T0,V0,n0],[R0,V0,_0],[R0,ye,_0],[T0,ye,n0])}};ze(ee,[Ce.top,Te.top-.02,Te.top,_e.top-.02],ee.length-1);const ve=[Ne(Le+.1,Se+.12),Ne(Ge,Se+.12),Ne(Ge,Re-.09),Ne(Le+.1,Re-.09)];s.painted.horizontal(ee,ye,!0,void 0,[ve]);const he=ye-.065;ze(ve,ve.map(()=>he),ve.length),s.coir.horizontal(ve,he)}{const se=U0.rise,ye=se+U0.doorHeight,Ge=ue-.054,Se=Ge-.077,Le=s.timberDark,_e=Le.seed,Te=(me,Qe,u0)=>{const[m0,T0]=pt(u,me,Qe);return[m0,u0,T0]},Ce=[[se+.009,se+.124],[se+.67,se+.819],[ye-.168,ye-.079]];a0(Le,u,-ue,ue,-.098,-.086,se,ye);for(const[me,Qe]of[[Ce[0][1],Ce[1][0]],[Ce[1][1],Ce[2][0]]]){const u0=Qe-me,m0=He+As+.1;Le.seed=-u0;for(let T0=0;T0<4;T0++){const n0=Se*(T0*.5-1),R0=n0+Se*.5,_0=(A0,I0)=>[T0%2?.106-A0:A0,m0+(T0<2?I0:u0-I0)],V0=(A0,I0,Bo,Io,j0,y0)=>Le.quadUV(Te(A0,I0,me),Te(A0,I0,Qe),Te(Io,j0,Qe),Te(Io,j0,me),_0(Bo,0),_0(Bo,u0),_0(y0,u0),_0(y0,0));V0(n0,-.098,0,n0+.005,-.108,.003),V0(n0+.005,-.108,.003,R0-.005,-.108,.103),V0(R0-.005,-.108,.103,R0,-.098,.106)}}Le.seed=_e;for(const me of[-1,1]){const Qe=(u0,m0,T0,n0)=>a0(Le,u,me>0?u0:-m0,me>0?m0:-u0,T0,-.097,se,n0);Qe(Se,Ge,-.13,ye-.079),Qe(Ge+.009,ue,-.125,ye-.046),Qe(Ge+.017,Ge+.032,-.142,ye-.061)}a0(Le,u,-ue,ue,-.125,-.097,ye-.046,ye),a0(Le,u,-Ge-.032,Ge+.032,-.142,-.097,ye-.061,ye-.046),Le.horizontal(E0(u,-Ge-.032,Ge+.032,-.142,-.098),ye-.061,!1);for(const[me,Qe]of Ce){const u0=(m0,T0,n0,R0)=>Le.quadUV(Te(-Se,T0,m0),Te(-Se,R0,n0),Te(Se,R0,n0),Te(Se,T0,m0),[m0,0],[n0,0],[n0,2*Se],[m0,2*Se]);u0(me,-.098,me,-.124),u0(me,-.124,me+.007,-.13),u0(me+.007,-.13,Qe-.007,-.13),u0(Qe-.007,-.13,Qe,-.124),u0(Qe,-.124,Qe,-.098)}const Oe=-Ge+.041,Re=se+.81;a0(s.ironB,u,Oe-.017,Oe+.017,-.141,-.128,Re-.126,Re+.058),a0(s.ironB,u,Oe-.009,Oe+.009,-.18,-.139,Re-.009,Re+.009),a0(s.ironB,u,Oe-.012,Oe+.079,-.184,-.17,Re-.009,Re+.009);const[Ne,Pt]=pt(u,Oe+.049,-.129),ee=new at(-u.cx,0,-u.cz),ze=new Es().setFromUnitVectors(new at(0,1,0),ee),ve=_s([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Q0.push(ve.applyQuaternion(ze).translate(Ne,Re-.091,Pt));for(const me of[-ue-U0.frame.width,ue])a0(s.painted,u,me,me+U0.frame.width,-.15,.1,0,2.36);a0(s.painted,u,-ue,ue,-.15,.1,ye,2.36),s.painted.horizontal(E0(u,-ue,ue,-.15,-.125),ye,!1);const he=(me,Qe,u0,m0,T0)=>{const n0=_0=>{const V0=me*(_0/8-1),A0=.0275*(1+Math.cos(Math.PI*V0/me)),I0=(Bo,Io)=>{const[j0,y0]=pt(u,V0,Bo);return[j0,Io+A0,y0]};return[I0(Qe-.06,m0),I0(-Qe,m0),I0(-Qe,u0),I0(Qe-.06,u0)]};let R0=n0(0);s.painted.quad(R0[0],R0[1],R0[2],R0[3]);for(let _0=1;_0<=16;_0++){const V0=n0(_0);for(let A0=T0?0:1;A0<4;A0++){const I0=(A0+1)%4;s.painted.quad(R0[A0],V0[A0],V0[I0],R0[I0])}R0=V0}s.painted.quad(R0[3],R0[2],R0[1],R0[0])};he(U0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),he(U0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Qt=Ur.walls.find(se=>se.id==="cervantes-north-garden-wall-west"),[We,e0]=Qt.points,Je=r0(e0,[We[0]-e0[0],We[1]-e0[1]]),v0=Math.hypot(We[0]-e0[0],We[1]-e0[1]);a0(s.painted,Je,0,v0,-.11,.11,0,Qt.height+b0),a0(s.painted,Je,0,v0,-.14,.14,Qt.height+b0,Qt.height+b0+.065);for(const se of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])i.push({p:pt(Je,se,-.13),q:pt(Je,se+2.12,-.13),n:[-Je.cx,-Je.cz],top:2.75,base:1.25,copingTop:Qt.height+b0+.065});for(const se of[-.535,-.175])a0(s.ironB,g0,-1.015,-.665,se-.175,se+.175,0,.004),a0(e,g0,-1.004,-.676,se-.164,se+.164,.004,.006);Yo.forEach((se,ye)=>{const Ge=b0*(ye+1)/Yo.length,[Se,Le,_e,Te]=E0(g0,se,Yo[ye+1]??Fo,.02,.78),Ce=(Oe,Re,Ne=0)=>s.painted.quad([Oe[0],Ne,Oe[1]],[Re[0],Ne,Re[1]],[Re[0],Ge,Re[1]],[Oe[0],Ge,Oe[1]],0,Ne);Ce(Le,Se),Ce(Te,_e),Ce(Se,Te,b0*ye/Yo.length),ye===Yo.length-1&&Ce(_e,Le),a0(e,g0,se-.016,se+.095,.01,.78,Ge-.043,Ge+.004)})}Lu(s,t,n,m,i);const ce=po,Xt=6.05;a0(s.stucco,ce,Ps,ls,-N0-.3,-N0,0,Xt),a0(s.stucco,ce,Ps,ls,N0,N0+.3,0,Xt),a0(s.painted,ce,Ps,ls,-N0,N0,qs,qs+.25),a0(s.stucco,ce,Ps,ls,-N0-.3,N0+.3,Xt-.2,Xt),s.soffit.horizontal(E0(ce,Ps,ls,-N0,N0),qs,!1),P.push(ra(ce,Ps-.3,N0+.3,0,Xt,N0-.1,b0+1.48,.3)),P.push(ra(ce,ls-.3,N0+.3,0,Xt,1.1,b0+1.73,.3));{const[et,kt]=pt(ce,3.4,0);xi(s,ce,3.4,qs),a.push({x:et,y:qs-.39,z:kt}),h.push({x:et,y:qs-.39,z:kt,hanging:!0});const ut=pt(ce,Ps-.3,-N0-.3),It=pt(ce,Ps-.3,N0+.3),Ft=It[0]-ut[0],Lt=It[1]-ut[1],Nt=Math.hypot(Ft,Lt),ne=[Ft/Nt,Lt/Nt];g1(s,{p:ut,d:ne,n:[-ce.ax,-ce.az],len:Nt,H:Xt});const Kt=pt(ce,1.68,N0-.01);m.push({x:Kt[0],y:b0+1.74,z:Kt[1],nx:-ce.cx,nz:-ce.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const re of[-1,1]){const oe=(pe,ue,Be,xe,Qt,We,e0)=>a0(pe,ce,ue,Be,re*N0-Math.max(re*xe,re*Qt),re*N0-Math.min(re*xe,re*Qt),b0+We,b0+e0);oe(s.painted,Ps,7.1,0,.045,0,.14),oe(s.timberDark,2.24,3.96,0,.084,0,2.3),oe(s.painted,2.18,4.02,0,.26,0,.095),oe(s.terra,2.23,3.97,.08,.24,.095,.11);for(const pe of[2.33,3.11]){oe(s.timber,pe,pe+.76,.084,.11,.11,2.22);for(const[ue,Be]of[[.2,.86],[.97,2.13]])oe(s.timberDark,pe+.08,pe+.68,.11,.132,ue,Be),oe(s.timber,pe+.11,pe+.65,.132,.145,ue+.035,Be-.035)}for(const pe of[3.02,3.16])oe(s.ironB,pe,pe+.034,.11,.19,.92,.98);oe(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let pe=0;pe<18;pe++)oe(s.timber,5.16,5.88,.035,.056,1.04+.055*pe,1.08+.055*pe);oe(s.terra,5.08,5.96,0,.13,.96,1)}}{const et=ws.find(pe=>pe.id==="miguel-inner"),kt=et.pts[et.pts.length-2],ut=et.pts[et.pts.length-1],It=r0(kt,[ut[0]-kt[0],ut[1]-kt[1]]),Ft=Math.hypot(ut[0]-kt[0],ut[1]-kt[1]);P.push(ra(It,Ft-.6,2.6,0,3.6,.85,b0+2,.35));for(const pe of[-1,1]){const ue=(Qt,We,e0,Je,v0,se,ye)=>a0(Qt,to,We,e0,pe>0?Je:-v0,pe>0?v0:-Je,b0+se,b0+ye);ue(s.painted,-.36,is-.94,1.27,1.55,0,3.4),ue(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Qt of[1.14,1.85]){for(const[We,e0]of[[.12,.84],[.95,2.15]])ue(s.timber,Qt,Qt+.65,1.18,1.2,We,e0);ue(s.ironB,Qt+.53,Qt+.58,1.13,1.19,.89,.95)}ue(s.painted,1.03,2.63,1.03,1.265,0,.08);const Be=pt(to,is-1,pe*.54),xe=pt(to,is-1,pe*1.7);i.push({p:Be,q:xe,n:[-to.ax,-to.az],top:3.28,base:2.48})}s.soffit.horizontal(E0(to,-.35,is,-1.27,1.27),qs,!1),a0(s.painted,to,-.35,is,-1.4,1.4,qs,qs+.24);for(const pe of[2.55,7.35])xi(s,to,pe,qs);for(const pe of[-1,1]){const ue=1.27*pe,Be=Math.min(ue,ue-pe*.05),xe=Math.max(ue,ue-pe*.05);a0(s.timberDark,to,6.35,7.26,Be,xe,b0,b0+2.14);for(let Qt=0;Qt<3;Qt++)a0(s.timber,to,6.43,7.18,Be-.02,xe+.02,b0+.16+Qt*.63,b0+.71+Qt*.63)}P.push(ra(to,is-1.18,1.55,0,4,1.05,b0+1.68,.24));const Lt=pt(It,Ft-.6,2.6),Nt=pt(It,Ft-.6,-2.6),ne=Nt[0]-Lt[0],Kt=Nt[1]-Lt[1],re=Math.hypot(ne,Kt),oe=[ne/re,Kt/re];g1(s,{p:Lt,d:oe,n:[oe[1],-oe[0]],len:re,H:3.6})}const Ee=(et,kt)=>{const[ut,It]=we(g0,et,kt);return ut>-.95&&ut<4.3&&It<0},De=(et,kt)=>A2(f,et,kt),Xe=(et,kt)=>ns(Ho[1],et,kt,.35)||ns(Ho[2],et,kt,.35)||ns(Ho[3],et,kt,.35)||ns(Ho[0],et,kt,.1);for(const et of ws){let kt=0;for(let ut=0;ut+1<et.pts.length;ut++){const It=et.pts[ut],Ft=et.pts[ut+1],Lt=Math.hypot(Ft[0]-It[0],Ft[1]-It[1]),Nt=[(Ft[0]-It[0])/Lt,(Ft[1]-It[1])/Lt];for(const ne of[-1,1]){const Kt=[-Nt[1]*ne,Nt[0]*ne],re=.3;let oe=null,pe=null;const ue=xe=>{if(oe===null)return;const Qt=oe,We=xe,e0=It[0]+Nt[0]*((Qt+We)/2)+Kt[0]*(et.hw+.06),Je=It[1]+Nt[1]*((Qt+We)/2)+Kt[1]*(et.hw+.06),v0=ul(e0,Je);if(et.id==="cervantes"&&ne>0&&(ut===2||ut===1&&Qt>Lt-1.3)){oe=null;return}if(et.id==="cervantes"&&ut===1&&ne<0&&Math.abs(We-12.6)<.01&&Qt<11.28){const se=(Ne,Pt,ee)=>[It[0]+Nt[0]*Ne+Kt[0]*Pt,ee,It[1]+Nt[1]*Ne+Kt[1]*Pt],ye=[[Qt,.75,.87,v0+.2],[11.28,.75,.87,v0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Ne,Pt,ee,ze])=>[se(Ne,Pt,0),se(Ne,ee,0),se(Ne,Pt,ze),se(Ne,ee,ze)]),[Ge,Se,Le,_e]=ye[0];s.painted.quad(Se,Ge,Le,_e);for(let Ne=1;Ne<ye.length;Ne++){const[Pt,ee,ze,ve]=ye[Ne-1],[he,me,Qe,u0]=ye[Ne];s.painted.quad(Pt,he,Qe,ze),s.painted.quad(me,ee,ve,u0),s.painted.quad(ve,ze,Qe,u0)}const[Te,Ce,Oe,Re]=ye[ye.length-1];s.painted.quad(Te,Ce,Re,Oe),oe=null;return}if(et.id==="cervantes"&&ut===2){const se=(Ge,Se,Le)=>[It[0]+Nt[0]*Ge+Kt[0]*Se,Le,It[1]+Nt[1]*Ge+Kt[1]*Se],ye=[Qt,...Qt<Fo&&We>Fo?[Fo]:[],We];for(let Ge=1;Ge<ye.length;Ge++){const Se=ye[Ge-1],Le=ye[Ge],_e=.18+b0*Math.min(1,Se/Fo),Te=.18+b0*Math.min(1,Le/Fo),Ce=ne>0?.75:.87,Oe=1.62-Ce;s.painted.quad(se(Se,Ce,_e),se(Se,Oe,_e),se(Le,Oe,Te),se(Le,Ce,Te)),s.painted.quad(se(Se,Ce,0),se(Se,Ce,_e),se(Le,Ce,Te),se(Le,Ce,0)),s.painted.quad(se(Le,Oe,0),se(Le,Oe,Te),se(Se,Oe,_e),se(Se,Oe,0))}oe=null;return}s.painted.obox(e0,Je,Nt[0],Nt[1],We-Qt,.12,0,v0+.2),oe=null},Be=xe=>{if(pe===null)return;const Qt=pe,We=xe;if(We-Qt>.5){const e0=et.front+.13,Je=It[0]+Nt[0]*((Qt+We)/2)+Kt[0]*e0,v0=It[1]+Nt[1]*((Qt+We)/2)+Kt[1]*e0,se=ut===2&&ne<0&&Math.abs(Qt-4.2)<.01&&We===Lt,ye=et.id==="cervantes"&&(se||Ai(Je,v0))?os([s.stucco.idx,s.painted.idx]):void 0,Ge=1.85;s.stucco.obox(Je,v0,Nt[0],Nt[1],We-Qt,.26,-.02,Ge),s.painted.obox(Je,v0,Nt[0],Nt[1],We-Qt+.02,.32,Ge,Ge+.06),s.painted.obox(Je,v0,Nt[0],Nt[1],We-Qt,.2,Ge+.06,Ge+.12),ye==null||ye();const Se=[It[0]+Nt[0]*Qt+Kt[0]*et.front,It[1]+Nt[1]*Qt+Kt[1]*et.front],Le=[It[0]+Nt[0]*We+Kt[0]*et.front,It[1]+Nt[1]*We+Kt[1]*et.front];i.push({p:Se,q:Le,n:[-Kt[0],-Kt[1]],top:Ge+.1})}pe=null};for(let xe=0;xe<Lt;xe+=re){const Qt=xe+re/2,We=It[0]+Nt[0]*Qt+Kt[0]*(et.hw+.06),e0=It[1]+Nt[1]*Qt+Kt[1]*(et.hw+.06);let Je=!De(We,e0)&&!Xe(We,e0);for(const ze of ws)ze!==et&&Mn(ze,We,e0).d<ze.hw+.1&&(Je=!1);for(const ze of Ho)ns(ze,We,e0,.05)&&(Je=!1);We>x0.x0&&We<x0.x1&&e0>x0.z0&&e0<x0.z1&&(Je=!1);const v0=et.id==="pool-link"||et.id==="elena-north"&&Qt<fh+8.8,se=et.id==="cervantes"&&ne>0&&Math.abs(we(u,We,e0)[0])<.72,ye=et===uh||et===wa&&(kt+Qt>27.4||kt+Qt<(ne>0?18.6:10)),Ge=et.id==="cervantes"&&ne<0&&Ee(We,e0);(se||v0||ye||Ge)&&(Je=!1);const Se=et.id==="cervantes"&&Ai(We,e0);Je&&!Se&&oe===null&&(oe=xe),(!Je||Se)&&ue(xe);const Le=It[0]+Nt[0]*Qt+Kt[0]*(et.front+.15),_e=It[1]+Nt[1]*Qt+Kt[1]*(et.front+.15);let Te=!De(Le,_e)&&!Xe(Le,_e)&&!Bi(Le,_e,.3);for(const ze of ws)ze!==et&&Mn(ze,Le,_e).d<ze.front+.05&&(Te=!1);Math.hypot(Le+145.08,_e-52.69)<3.3&&(Te=!1),(ye||Ge||v0||et.id==="elena-north"&&ne>0&&Qt>33||et.id==="cervantes"&&ne>0&&kt+Qt>12.5)&&(Te=!1),Te&&pe===null&&(pe=xe),Te||Be(xe);const Ce=(et.hw+.15+et.front)/2,Oe=It[0]+Nt[0]*Qt+Kt[0]*Ce,Re=It[1]+Nt[1]*Qt+Kt[1]*Ce,[Ne,Pt]=we(g0,Oe,Re);!(Ne>-.8&&Ne<4.2&&Pt<-.7&&Pt>-3)&&Je&&!De(Oe,Re)&&!Bi(Oe,Re,.1)&&Math.round(Qt/re)%2===0&&p.push({x:Oe,z:Re,nx:Kt[0],nz:Kt[1],width:et.front-et.hw-.2,lane:et.id,s:kt+Qt})}ue(Lt),Be(Lt)}kt+=Lt}}{const[et,kt]=$n.outline,ut=Nt=>et[0]+(Nt-et[1])*(kt[0]-et[0])/(kt[1]-et[1]),It=x0.z1,Ft=It+.2,Lt=[[x0.x0,It],[x0.x0,Ft],[ut(Ft),Ft],[ut(It),It]];s.painted.horizontal(Lt,.5),Lt.forEach(([Nt,ne],Kt)=>{const[re,oe]=Lt[(Kt+1)%Lt.length];s.painted.quad([Nt,0,ne],[re,0,oe],[re,.5,oe],[Nt,.5,ne])})}Ru(s),Jf(s),ep(n,t);const Jt=(et,kt,ut=!0,It="")=>{if(!et.vertexCount)return;const Ft=new l0(et.build(),kt);Ft.castShadow=ut,Ft.receiveShadow=!0,Ft.name=It,n.add(Ft)};Jt(mt,Ue({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Jt(be,Ue({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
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
}`}),!1,"elena-pendant-glass"),Jt(r,Mh(),!0,"eva-whitewash"),p4(s),D4(s);const $t=Vf(s);$t.seed=3170;for(const[et,kt,ut]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const It=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];$t.horizontal(It.map(([Ft,Lt])=>pt(qe,-et-Lt*ut,-3.182+Ft*kt)),.005)}Jt($t,Bf(),!0,"north-pool-north-patios"),Jt(yi(s,!0),Ue({key:"np-awning-blue-stripes",params:{side:jo},surface:`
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
}`}),!0,"np-awning-blue-stripes"),Jt(yi(s),Ue({key:"np-awning-grey",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Jt(yi(s,!1,!0),Ue({key:"np-awning-white",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),Jt(s.stucco,t.stucco,!0,"stucco"),Jt(s.painted,t.painted,!0,"painted"),Jt(s.glass,t.glass,!1,"glass"),Jt(s.timber,t.timber,!0,"timber"),Jt(s.timberDark,t.timberDark,!0,"timberDark"),Jt(s.ironG,t.ironGreen,!0,"ironG"),Jt(s.ironB,t.ironBlack,!0,"ironB"),Jt(s.terra,t.terracotta,!0,"terra"),Jt(s.eaveClay,t.pot,!0,"eave-course"),Jt(s.roof,t.roof,!0,"roof"),Jt(s.soffit,t.painted,!1,"soffit"),Jt(s.lantern,t.lanternPane,!1,"lantern"),Jt(s.pane,t.lanternPane,!1,"lantern-panes");{const et=new fa(.032,12,8);for(const kt of a){const ut=new l0(et,t.bulb);ut.position.set(kt.x,kt.y,kt.z),ut.scale.set(1,1.35,1),n.add(ut)}}if(Q0.length){const et=new l0(Js(Q0),t.ironBlack);et.castShadow=!0,et.receiveShadow=!0,et.name="lantern-iron",n.add(et)}if(Na.length){const et=new l0(Js(Na),t.terracotta);et.castShadow=!0,et.receiveShadow=!0,et.name="tile-mouths",n.add(et)}Jt(e,t.junctionStone,!0,"elena-inserts"),Jt(Dt,g4(),!1,"elena-lion-border"),Jt(s.ceramic,t.ceramicBlue,!1,"ceramic"),Jt(s.awning,t.awning,!0,"awnings"),Jt(s.shutterG,t.timberGreen,!0,"shutters-green"),Jt(s.coir,t.coir,!1,"doormats"),Jt(s.hose,t.hose,!0,"hose"),Jt(s.rubber,t.rubber,!1,"rubber");for(const[et,kt]of P.entries()){const ut=new l0(kt,et<2||x.has(kt)?t.painted:t.stucco);ut.castShadow=!0,ut.receiveShadow=!0,n.add(ut)}return{group:n,masses:f,lanterns:h,climbers:i,beds:p,signs:m,bulbs:a}}function F4(){return{stucco:n2(),stuccoWarm:n2(new ge(1,.97,.92),"stuccoWarm"),painted:pf(),glass:wf(),timber:xr(new ge(.3,.15,.07),"timber"),timberDark:xr(new ge(.16,.085,.045),"timberDark"),timberBench:xr(new ge(.11,.07,.045),"timberBench"),ironGreen:Ri(new ge(.035,.085,.055),"ironGreen"),ironBlack:Ri(new ge(.018,.018,.02),"ironBlack"),terracotta:mf(),rubber:gf(),roof:vf(),leaves:oi("leaves",.72),bracts:oi("bracts",.6),fronds:oi("fronds",.5),bark:ac(),palmBark:ac(new ge(.24,.19,.13),"palmbark"),pot:bf(),ceramicBlue:rc(null,new ge(.55,.62,.78),"ceramicBlue"),ceramicWhite:rc(null,new ge(.8,.8,.76),"ceramicWhite"),coping:yf(),steel:zf(),poolTile:Pf(),awning:xf(),lantern:a2(7),lanternPane:Af(),bulb:a2(55),foliageCore:kf(),brass:Mf(),lawnLime:Ue({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:Ue({key:"elena-aggregate",surface:xh+`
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
}`}),lawn:Ue({key:"elena-turf",uniforms:{uPoolPlan:{value:dh()}},surface:`
${hh}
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
}`}),cushion:Ga(new ge(.72,.68,.6),"cushion"),lounger:Ga(new ge(.75,.74,.72),"loungerframe"),lifeRing:Ga(new ge(.75,.12,.06),"lifering"),lifeRingWhite:Ga(new ge(.8,.8,.78),"liferingw"),soil:Ga(new ge(.12,.08,.05),"soil"),timberGreen:xr(new ge(.035,.11,.06),"timberGreen"),coir:If(),hose:Ga(new ge(.03,.22,.06),"hose"),soilMound:_f()}}const Yi=.104,N1=.287,Zh=.066;function N4(){return Ue({key:"north-pool-coping",surface:`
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
}`})}function V4(t,o,e){const{water:n,id:r}=o,s=new Ke,a=new Ke,h=new Ke;h.horizontal(n,tf);const i=n.map(([u,m],l)=>{const[c,f]=n[(l+n.length-1)%n.length],[g,d]=n[(l+1)%n.length],v=Math.hypot(d-f,g-c);return(b,M)=>[u+(d-f)*b/v,M,m-(g-c)*b/v]});let p=0;for(let u=0;u<n.length;u++){const m=(u+1)%n.length,l=i[u],c=i[m],f=p+Math.hypot(n[u][0]-n[m][0],n[u][1]-n[m][1]);a.quadUV(l(0,-.4),c(0,-.4),c(0,0),l(0,0),[p,-.4],[f,-.4],[f,0],[p,0]);const g=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let d=1;d<g.length;d++){const v=g[d-1],b=g[d];s.quadUV(l(...v),c(...v),c(...b),l(...b),[p,0],[f,0],[f,.03],[p,.03])}p=f}for(const[u,m,l]of[[a,e.poolTile,"mosaic"],[s,r==="north"?N4():e.coping,"coping"],[h,Sf(o),"water"]]){const c=new l0(u.build(),m);c.name=r+"-"+l,c.receiveShadow=!0,c.castShadow=l==="coping",t.add(c)}}function B4(){const t=Ue({key:"north-pool-steel",uniforms:{uCourtSkyGain:p0.uSkyGain,uCourtSun:p0.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}const E2=[0,1,3.79,4.77,5.46,5.91,6.37,6.87,7.66,8.64,9.78,10.95,12,13,14.08,15.14,16.11,17,17.83,18.56,19.29,19.94,20.75,21.79,23.15,25];class $4 extends Ws{getUtoTmapping(o,e){const n=o*35,r=Math.floor(n);return n>1&&n<25&&(o=Fe.lerp(E2[r],E2[r+1],n-r)/35),super.getUtoTmapping(o,e)}}function U4(t,o,e=t.steel){const n=new Ao;n.name="pool-gardens";const r=[];for(const g of o)V4(n,g,t);const s=[],a=[],h=g=>g.id==="north"?a:s,i=(g,d,v=.022,b=Ws)=>{const M=new b(d.map(k=>new at(...k))),S=new kn(M,d.length*7,v,10,!1);return g.push(S),S},p=(g,d,v)=>{if(g===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];g.push(new wc(b.map(([M,S])=>new L0(M,S)),24).translate(d,0,v));return}g.push(new Lo(.055,.07,.028,16).translate(d,.014,v))};function u(g,d,v,b){const[M,S]=b,k=v[0]-d[0],z=v[1]-d[1],w=Math.hypot(k,z);let x=[];for(const A of[-1,1]){const[G,j]=A<0?d:v,I=M+k*A/2,_=S+z*A/2;p(g,G,j);const E=g===a?$4:Ws,T=i(g,[[G,0,j],[G,.59,j],[(G+I)/2,.79,(j+_)/2],[I,.56,_],[I,-.96,_]],.022,E);g===a&&A<0&&(x=T.parameters.path.getSpacedPoints(T.parameters.tubularSegments)),r.push({x:G,z:j,r:.09})}const P=g===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const A of P){let G=M,j=S;if(g===a){const I=x.findIndex(R=>R.y<=A),_=x[I-1],E=x[I],T=_.clone().lerp(E,(A-_.y)/(E.y-_.y));G=T.x+k/2,j=T.z+z/2}g.push(new ts(w,.028,.1).rotateY(-Math.atan2(z,k)).translate(G,A,j))}}for(const g of o)for(const d of g.ladders??[])u(h(g),...d);for(const g of o){const{steps:d}=g;if(!d)continue;const{start:[v,b],forward:[M,S]}=d;for(const k of[-.35,.35]){const z=(x,P)=>[v+x*M-k*S,P,b+x*S+k*M],w=z(-.35,0);p(h(g),w[0],w[2]),i(h(g),[w,z(-.35,.68),z(-.21,.86),z(.12,.8),z(.95,.39),z(1.11,.21),z(1.11,-.74)]),r.push({x:w[0],z:w[2],r:.08})}}for(const[g,d]of o.flatMap(v=>v.showers??[]))p(s,g,d),i(s,[[g,0,d],[g,1.8,d],[g-.03,1.99,d],[g-.19,2.13,d],[g-.33,2.13,d],[g-.36,2.09,d]],.024),s.push(new Lo(.031,.068,.046,20).translate(g-.36,2.07,d)),s.push(new Lo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(g-.041,1.04,d)),r.push({x:g,z:d,r:.07});const m=[],l=[];for(const[g,d]of o.flatMap(v=>v.covers??[]))m.push(new Lo(.14,.14,.008,48).translate(g,.004,d)),l.push(new Lo(.012,.012,.003,12).translate(g+.08,.009,d));for(const[g,d]of o.flatMap(v=>v.drains??[])){const v=new Ke;v.box(g-.19,0,d-.19,g+.19,.006,d+.19),m.push(v.build()),l.push(new Lo(.15,.15,.006,48).translate(g,.009,d));for(const b of[.054,.079,.104,.129])s.push(new mn(b,.004,6,48).rotateX(Math.PI/2).translate(g,.013,d));for(let b=0;b<4;b++)s.push(new ts(.27,.005,.008).rotateY(b*Math.PI/4).translate(g,.014,d));s.push(new Lo(.042,.042,.01,24).translate(g,.015,d))}for(const[g,d]of[[m,t.coping],[l,t.ironBlack]]){if(!g.length)continue;const v=new l0(Js(g),d);v.receiveShadow=!0,n.add(v)}const c=[],f=[];for(const g of o)for(const[d,v]of g.rings??[]){const{centre:b}=g,M=h(g),S=Math.atan2(b[0]-d,b[1]-v);p(M,d,v),M.push(new Lo(.025,.031,1.23,12).translate(d,.615,v));const k=z=>z.translate(0,0,Yi).rotateY(S).translate(d,.92,v);M.push(new ts(.042,.04,.21).rotateY(S).translate(d+.08*Math.sin(S),1.135,v+.08*Math.cos(S))),c.push(k(new mn(N1,.064,14,56)));for(let z=0;z<4;z++)f.push(k(new mn(N1,Zh,14,6,.32).rotateZ(z*Math.PI/2-.16))),f.push(k(new mn(.351,.006,6,16,Math.PI/2).rotateZ(z*Math.PI/2)));r.push({x:d,z:v,r:.13})}for(const[g,d]of[[s,t.steel],[a,e],[c,t.lifeRing],[f,t.lifeRingWhite]]){if(!g.length)continue;const v=new l0(Js(g),d);v.castShadow=v.receiveShadow=!0,n.add(v)}return{group:n,obstacles:r}}const O4=(yn.rings??[]).map(([t,o])=>{const e=Math.atan2(yn.centre[0]-t,yn.centre[1]-o),n=Math.sin(e),r=Math.cos(e);return{x:t+Yi*n,z:o+Yi*r,ax:r,az:-n}});function G2(t,o){const e=Zh+.2;for(const n of O4){const r=t-n.x,s=o-n.z;if(Math.max(Math.abs(r),Math.abs(s))>=N1+e)continue;const a=xo(r*n.ax+s*n.az,-N1,N1),h=r-a*n.ax,i=s-a*n.az,p=Math.hypot(h,i);if(p>=e)continue;if(p===0)return[t,o];const u=(e+1e-6)/p-1;return[t+h*u,o+i*u]}}function H4(t){const o=B4(),{group:e,obstacles:n}=U4(t,[yn,Sc],o);Y4({group:e,obstacles:n},t,o);const r=new Ke;r.box(-.535,0,-.435,.535,.046,.435),r.box(-.55,.046,-.45,.55,.51,.402),r.box(-.55,.046,.402,.55,.14,.45),r.box(-.55,.482,.402,.55,.51,.45);for(const u of[-.55,.48])r.box(u,.14,.402,u+.07,.482,.45);r.box(-.575,.51,-.475,.575,.555,.475),r.box(-.56,.555,-.46,.56,.57,.46);const s=Math.cos(.42),a=Math.sin(.42);for(let u=0;u<9;u++){const m=.159+.038*u,l=g=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([d,v])=>[g,m+s*d-a*v,.4275+a*d+s*v]),c=l(-.481),f=l(.481);for(let g=0;g<4;g++){const d=(g+1)%4;r.quad(c[g],f[g],f[d],c[d])}}const h=Ue({key:"north-pump",uniforms:{uApronSun:p0.uSunIntensity},surface:`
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
}`}),i=h.onBeforeCompile;h.onBeforeCompile=function(u,m){i.call(this,u,m),u.fragmentShader=u.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const p=new l0(r.build(),h);return p.position.set(-171.28,0,19.6),p.rotation.y=Fe.degToRad(40.1),p.castShadow=p.receiveShadow=!0,e.add(p),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function Y4(t,o,e){const n=[],r=(f,g,d,v=0)=>new Lo(f,f,d-g,16).translate(0,(g+d)/2,v);n.push(new Lo(.075,.085,.018,16).translate(0,.009,0),r(.032,1.04,1.12),new Lo(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new kn(new Ws([new at(0,.36,.02),new at(0,.36,.1),new at(0,.35,.118),new at(0,.31,.13)]),10,.012,10,!1));const s=new mn(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),a=new wc([new L0(.05,1.9),new L0(.058,1.9),new L0(.048,1.94),new L0(.026,1.98),new L0(.024,1.98)],20).translate(0,0,.38),h=Js([r(.024,.015,2.02),s,r(.024,1.97,2.02,.38),a]),i=r(.052,1.895,1.901,.38);for(const f of mo.showers.filter(g=>g.id.startsWith("np-shower-north-"))){const[g,d]=f.at,v=new Ao,b=Fe.degToRad(f.id==="np-shower-north-w"?-27:27),M=new l0(Js([...n,h.clone().rotateY(b)]),e),S=new l0(i.clone().rotateY(b),o.ironBlack);for(const k of[M,S])k.castShadow=k.receiveShadow=!0,v.add(k);v.name=f.id,v.position.set(g,0,d),v.rotation.y=Fe.degToRad(f.turn),t.group.add(v),t.obstacles.push({x:g,z:d,r:.085})}const p=mo.hatches.find(f=>f.id==="np-east-deck-hatch"),[u,m]=p.size,l=Ue({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${u},${m});
  vec2 edge = vec2(${u},${m})*.5-abs(q);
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
}`}),c=new l0(new Hr(u,m).rotateX(-Math.PI/2),l);c.name=p.id,c.rotation.y=Fe.degToRad(p.turn),c.position.set(p.at[0],0,p.at[1]),c.receiveShadow=!0,t.group.add(c)}const X4=`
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
}`,Z4=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function K4(t){const o=new Ao;o.name="motes";const e=[];for(const r of t){const s=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let f=0;f<r.n;f++)a[f*4]=Math.random(),a[f*4+1]=Math.random(),a[f*4+2]=Math.random(),a[f*4+3]=Math.random();const h=new uo;h.setAttribute("position",new Yr(s,3)),h.setAttribute("aSeed",new Yr(a,4));const i=r.a1-r.a0,p=r.c1-r.c0,u=new ol({vertexShader:X4,fragmentShader:Z4,uniforms:{uTime:p0.uTime,uSunColor:p0.uSunColor,tShadow:{value:null},uShadowMat:{value:new H0},uBoxMin:{value:new at(0,r.y0,0)},uBoxSize:{value:new at(i,r.y1-r.y0,p)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Jd,depthWrite:!1,transparent:!0}),m=new Qd(h,u);m.frustumCulled=!1;const[l,c]=pt(r.f,r.a0,r.c0);m.matrixAutoUpdate=!1,m.matrix.makeBasis(new at(r.f.ax,0,r.f.az),new at(0,1,0),new at(r.f.cx,0,r.f.cz)),m.matrix.setPosition(l,0,c),m.renderOrder=20,o.add(m),e.push(u)}return{group:o,bind:(r,s)=>{const a=r.shadow.map;for(const h of e)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(r.shadow.matrix),h.uniforms.uPx.value=s,h.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function J4(t,o,e){const n=new Ao;n.name="world";const r=F4(),s=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const a=uf(jf(Df)),h=new l0(Vp(Sh),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const q=new uo,W=[[1,ms,-i0,.12],[ro.level.rampLength,ms,.12,i0],[ms,eo.a1,-eo.hw,eo.hw],[zo.a0,zo.a1+.3,-1.7,zo.hw]],C=[],N=[];for(const[F,H,K,dt]of W){const mt=C.length/3;for(const[Dt,Tt]of[[F,K],[H,K],[H,dt],[F,dt]]){const[Ct,jt]=pt(ke,Dt,Tt);C.push(Ct,He,jt)}N.push(mt,mt+2,mt+1,mt,mt+3,mt+2)}if(q.setAttribute("position",new P0(C,3)),q.setAttribute("normal",new P0(C.map((F,H)=>H%3===1?1:0),3)),q.setAttribute("uv",new P0(new Array(C.length/3*2).fill(0),2)),q.setIndex(N),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let F=0;F<N.length;F+=3)[N[F+1],N[F+2]]=[N[F+2],N[F+1]];q.setIndex(N),q.computeVertexNormals()}const B=new l0(q,a);B.receiveShadow=!0,n.add(B)}await s();const i=new Ke,p=(q,W,C,N,V,B,F=B)=>{const H=(K,dt,mt)=>{const[Dt,Tt]=pt(q,K,dt);return[Dt,mt,Tt]};i.quad(H(W,N,B),H(W,V,B),H(C,V,F),H(C,N,F))},u=-1.075;p(g0,0,Fo,u,.02,0,b0);const[m,l]=pt(g0,0,u),[c,f]=pt(g0,Fo,u),g=[-g0.cx,0,-g0.cz];i.tri(i.vertex([m,0,l],g,0,0),i.vertex([c,b0,f],g,Fo,b0),i.vertex([c,0,f],g,Fo,0)),Yo.forEach((q,W)=>p(g0,q,Yo[W+1]??Fo,.02,.78,b0*(W+1)/Yo.length)),n.add(ju(r,a)),n.add(Bp(r)),n.add(Np(r,a)),n.add(Op(r,e.foliageDensity)),n.add(cu(r)),n.add(Mu(r)),p(g0,Fo,H2,-1.12,1.12,b0);const d=(q,W=!1)=>{const C=F=>we(g0,...pt(po,F,q))[1],N=W?ls:(-1.12-C(0))/(C(1)-C(0)),[V,B]=pt(po,N,q);return[V,b0+(W?.001:0),B]};i.quad(d(-N0),d(N0),d(N0,!0),d(-N0,!0)),p(xs,0,z0.end,-.64,z0.across[0],0,.5),z0.risers.forEach((q,W)=>p(xs,q+la,z0.risers[W+1]??z0.end,z0.across[0],z0.across[1],.5*(W+1)/z0.risers.length)),n.add(qu(r));const v=ws.find(q=>q.id==="miguel-inner");for(let q=1;q<v.pts.length;q++){const[W,C]=v.pts[q-1],[N,V]=v.pts[q],B=r0([W,C],[N-W,V-C]);p(B,-.07,Math.hypot(N-W,V-C)+.07,-1.15,1.15,b0+5e-4*q)}const b=(q,W)=>{const[C,N]=pt(to,-.35,q);if(W)return[C,b0+.002,N];const B=(-1.5-we(bo,C,N)[1])/(to.ax*bo.cx+to.az*bo.cz);return[C+to.ax*B,b0,N+to.az*B]};i.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),ph.draw(i);const M=new l0(i.build(),a);M.receiveShadow=!0,M.name="cervantes-upper-lane",n.add(M),o(.2,"Raising the walls");const S=C4(r);S.signs.push(...B3),n.add(S.group),n.add(Eu(r)),n.add(Gf(r,e.foliageDensity,!1)),await s(),o(.45,"Filling the pools");const k=H4(r);n.add(k.group);const z=t4(r,S);n.add(z.group),await s();const w=[...k.obstacles,...z.obstacles],x=(q,W)=>{if(Yf(q,W))return!1;const C=$5(q,W);if(C!==void 0)return C;const[N,V]=we(ke,q,W);if(N>=eo.a1-.34&&N<=zo.a1&&Math.abs(V)<zo.hw)return!1;const B=N>ms-.55?1.15:i0;let F=N>=-1.38&&N<eo.a1-.34&&Math.abs(V)<B-.22;if(Di(N,V,.22)&&(F=!0),N>=0&&N<eo.a1&&Math.abs(V)<i0&&!F)return!1;for(const Gt of ws){const ae=Mn(Gt,q,W);ae.d<=Gt.hw-.05&&ae.s>=Gt.walk[0]&&ae.s<=Gt.walk[1]&&(F=!0)}if(!F)for(const Gt of Ho)ns(Gt,q,W,-.22)&&(F=!0);!F&&q>x0.x0+.25&&q<x0.x1&&W>x0.z0+.25&&W<x0.z1-.25&&(F=!0),!F&&q>-137.65&&q<-119.7&&W>85.8&&W<99.3&&(F=sc(q,W)||q>-137.58+Math.max(0,W-89.43)*.45&&q<-121&&W>86.3&&W<98),(Kp(q,W)||au(q,W))&&(F=!0);const[H,K]=we(er,q,W);H>=-.56&&H<ca-.22&&Math.abs(K)<.31&&(F=!0);const[dt,mt]=we(xs,q,W);if(dt>=0&&dt<z0.end&&(mt<-.6||mt>z0.across[1])&&Math.abs(mt)<1.4||dt>2.4&&dt<3.7&&Math.abs(mt)>.61&&Math.abs(mt)<1.4||(F=q3(q,W)||j5(q,W)||Ol(q,W)||(C3(q,W)??F),b3(q,W)||!F&&!w3(q,W))||q<-181&&W>9&&W<25.3&&(B0(q,W,i2)||hs(q,W,i2)<.25)||W>89&&W<101&&q<-134&&q>-140&&(B0(q,W,Ni)||hs(q,W,Ni)<.22))return!1;const[Dt,Tt]=we(to,q,W);if(Dt>is-1.39&&Dt<is-.78&&Math.abs(Tt)>.8&&Math.abs(Tt)<1.8||Dt>-.78&&Dt<.1&&Math.abs(Tt)>.63&&Math.abs(Tt)<1.9)return!1;const[Ct,jt]=we(qe,q,W);if(Of(Ct,jt)||Ct>-1&&Ct<.4&&Math.abs(jt)>.51&&Math.abs(jt)<3.9)return!1;const[Ot,de]=we(po,q,W);if(Math.abs(Ot-ls+.15)<.36&&Math.abs(de)>.9&&Math.abs(de)<N0+.3||Ot>Ps-.48&&Ot<Ps+.15&&Math.abs(de)>1.14&&Math.abs(de)<1.94||K5(q,W,.38)||Z5(q,W,.38)||G2(q,W))return!1;for(const Gt of w)if(Math.hypot(q-Gt.x,W-Gt.z)<Gt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=d4(r,S,e.foliageDensity,(q,W,C)=>Bi(q,W,C),z.balls);n.add(P.group);const A=Wf(P.group,r,e.foliageDensity);for(const q of P.obstacles)w.push(q);await s();const G=[];for(const q of S.lanterns.filter(W=>W.hanging)){const W=new t3(16761993,1.3,6.5,2);W.position.set(q.x,q.y-.9,q.z),W.castShadow=!1,n.add(W),G.push(W)}const j=[];{const[q,W]=pt(ke,ms/2,0);j.push([q,W,ke.ax,ke.az,ms/2,i0,wn,2.4]);const[C,N]=pt(po,(ls+Ps)/2,0),[V,B]=pt(to,is/2,0);j.push([V,B,to.ax,to.az,is/2,1.27,qs,1.5]),j.push([C,N,po.ax,po.az,(ls-Ps)/2,N0,qs,2.2])}s1("covered passages",j.length,p0.uCoverA.value.length),j.forEach((q,W)=>{p0.uCoverA.value[W].set(q[0],q[1],q[2],q[3]),p0.uCoverB.value[W].set(q[4],q[5],q[6],q[7])});const I=j.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=eo.a0,W=zo.a1,[C,N]=pt(ke,(q+W)/2,0);I.push({cx:C,cz:N,ax:ke.ax,az:ke.az,halfLen:(W-q)/2,halfWidth:eo.hw+.2,height:3.6,density:.18})}s1("shaft air boxes",I.length,ao.air);const _=(q,W)=>{for(const C of j){const N=q-C[0],V=W-C[1],B=N*C[2]+V*C[3],F=-N*C[3]+V*C[2];if(Math.abs(B)<C[4]&&Math.abs(F)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(B))/2)}return 0},E=(q,W)=>{for(const V of kh.mats){const B=q-V.x,F=W-V.z,H=Math.cos(V.angle),K=Math.sin(V.angle);if(Math.abs(H*B+K*F)<V.along&&Math.abs(-K*B+H*F)<V.across)return"pebble"}const[C,N]=we(ke,q,W);if(Di(C,N)&&Math.abs(N)>i0)return"tile";if(C>0&&C<1.65&&N>.12&&N<i0)return"rubber";for(const V of Ho)if(ns(V,q,W)&&V.kind===2)return"glaze";if(Ol(q,W)&&Q2(q,W)[0]>=.15)return"tile";if(sc(q,W)||W>85&&q>-139)return"deck";for(const V of ws)if(Mn(V,q,W).d<V.hw&&V.kind===2)return"glaze";return"tile"},T=K4([{f:ke,a0:.2,a1:ms,c0:-i0+.05,c1:i0-.05,y0:He+.1,y1:wn-.1,n:1400},{f:ke,a0:ms,a1:zo.a1,c0:-1.7,c1:zo.hw,y0:He+.1,y1:3.3,n:1600}]);n.add(T.group),t.add(n),o(1,"Ready");const R=[...P.emitters,{x:Li[0],z:Li[1],kind:"pool"},{x:Wi[0],z:Wi[1],kind:"pool"}];return{group:n,sections:A,mats:r,arch:S,walkable:x,slide:G2,groundY:ul,surfaceAt:E,coverAt:_,airs:I,lights:G,emitters:R,motes:T}}const Q4=2.1,T2=3.8,t6=.75;class e6{constructor(o){Ae(this,"x",0);Ae(this,"z",0);Ae(this,"yaw",0);Ae(this,"pitch",0);Ae(this,"eye",1.62);Ae(this,"y",0);Ae(this,"vx",0);Ae(this,"vz",0);Ae(this,"phase",0);Ae(this,"crouchT",0);Ae(this,"yawVel",0);Ae(this,"dip",0);Ae(this,"lastGround",0);Ae(this,"onStep",null);Ae(this,"speed",0);this.env=o}teleport(o,e,n,r,s){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=s!==void 0?s-this.eye:this.lastGround}update(o,e,n){var z,w,x;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,o*8);const s=e.crouch?t6:e.run?T2:Q4,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),i=Math.cos(this.yaw),p=Math.sin(this.yaw);let u=a*e.move.y+i*e.move.x,m=h*e.move.y+p*e.move.x;const l=Math.hypot(u,m);l>1&&(u/=l,m/=l);const c=u*s,f=m*s,g=l>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*g),this.vz+=(f-this.vz)*Math.min(1,o*g);const d=this.x,v=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<b;P++){const A=this.vx*o/b,G=this.vz*o/b,j=this.x+A,I=this.z+G;if(this.env.walkable(j,I)){this.x=j,this.z=I;continue}const _=(w=(z=this.env).slide)==null?void 0:w.call(z,j,I);_&&this.env.walkable(..._)?[this.x,this.z]=_:this.env.walkable(j,this.z)?(this.x=j,this.vz*=.5):this.env.walkable(this.x,I)?(this.z=I,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const M=Math.hypot(this.x-d,this.z-v);this.speed=o>0?M/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=M*(e.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((x=this.onStep)==null||x.call(this,this.speed))}apply(o,e,n){const r=this.eye-(this.eye-1.05)*this.crouchT,s=e,a=Math.min(1,this.speed/T2),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*s*Math.min(1,this.speed/.6),i=Math.sin(this.phase)*.012*s*Math.min(1,this.speed/.6),p=Math.sin(n*1.6)*.004*s,u=Math.cos(this.yaw),m=Math.sin(this.yaw);o.position.set(this.x+u*i,this.y+r+h+p-this.dip*s,this.z+m*i),o.rotation.order="YXZ";const l=Fe.clamp(-this.yawVel*.012,-.05,.05)*s+Math.sin(this.phase*.5)*.004*s*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*s,-this.yaw,l)}}function j2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);let h=0,i=0,p=0;for(let u=0;u<n;u++){const m=Math.random()*2-1;e?(h=.99765*h+m*.099,i=.963*i+m*.2965,p=.57*p+m*1.0526,a[u]=(h+i+p+m*.1848)*.18):a[u]=m}}return r}function o6(t,o,e){const n=t.sampleRate,r=t.createBuffer(1,Math.ceil(n*.19),n),s=r.getChannelData(0),a=o.getChannelData(0),h=Math.floor(e*n*.25),i=.96+.08*Math.random(),p=.038+.023*Math.random();function u(b,M,S){const k=Math.floor(b*n),z=[[S?125:175,.019,.085],[335,.011,.054],[820,.009,.046],[1540,.006,.034],[2780,.004,.022]];for(const[w,x,P]of z){const A=Math.random()*Math.PI*2,G=2*Math.PI*w*i/n,j=Math.exp(-1/(n*x)),I=2*j*Math.cos(G);let _=M*P*Math.sin(A-G)/j,E=M*P*Math.sin(A);const T=Math.min(s.length,k+8*x*n);for(let R=k;R<T;R++){s[R]+=E*Math.min(1,(R-k)/(.001*n));const q=I*E-j*j*_;_=E,E=q}}}u(0,1,!0),u(p,.48+.15*Math.random(),!1);let m=0;const l=1-Math.exp(-2*Math.PI*2300/n),c=Math.exp(-1/(n*.009)),f=Math.exp(-1/(n*.018)),g=Math.round((p-.012)*n);let d=.16,v=.092;for(let b=0;b<s.length;b++)m+=l*(a[h+b]-m),s[b]+=m*d*Math.min(1,b/(.0015*n)),d*=c,b>=g&&(s[b]+=m*v*(b-g)/(.018*n),v*=f);return r}function q2(t,o,e){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);for(let h=0;h<n;h++){const i=h/t.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-i/o,3)*.5}for(const h of e){const i=Math.floor((h+s*.0031)*t.sampleRate);i<n&&(a[i]+=.6*(1-h/o))}}return r}class s6{constructor(o){Ae(this,"ctx",null);Ae(this,"master");Ae(this,"dry");Ae(this,"wetIn");Ae(this,"wetOut");Ae(this,"passageSend");Ae(this,"courtSend");Ae(this,"noise");Ae(this,"pink");Ae(this,"tiles",[]);Ae(this,"lastTile",0);Ae(this,"cicadas",[]);Ae(this,"pools");Ae(this,"poolGain");Ae(this,"poolPanner");Ae(this,"outside");Ae(this,"nextSong",0);Ae(this,"nextVoice",0);Ae(this,"birds");Ae(this,"whistle");Ae(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=j2(e,3),this.pink=j2(e,6,!0),this.tiles=Array.from({length:6},(h,i)=>o6(e,this.noise,i));const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const s=e.createConvolver();s.buffer=q2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=q2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(s).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,r=3,s=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=s,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const r=o.createGain();r.gain.value=.016;const s=o.createOscillator();s.frequency.value=.07;const a=o.createGain();a.gain.value=.009,s.connect(a).connect(r.gain),s.start(),e.connect(n).connect(r).connect(this.outside)}for(const[e,n,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const s=o.createBiquadFilter();s.type="lowpass",s.frequency.value=750,s.Q.value=-3;const a=o.createGain();a.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/n;const i=o.createGain();i.gain.value=.022,h.connect(i).connect(a.gain);const p=o.createGain();p.gain.value=420,h.connect(p).connect(s.frequency),h.start(),this.loop(this.pink,r).connect(s).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const s=o.createGain();s.gain.value=300,r.connect(s).connect(n.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const r of o)n.every(s=>Math.hypot(s.x-r.x,s.z-r.z)>12)&&n.push(r);for(const r of n.slice(0,7)){const s=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=e.createGain();h.gain.value=0;const i=e.createOscillator();i.type="square",i.frequency.value=55+Math.random()*60;const p=e.createGain();p.gain.value=.5,i.connect(p).connect(h.gain),i.start();const u=e.createGain();u.gain.value=0;const m=this.panner(r.x,3.5,r.z,2.5,1.4);s.connect(a).connect(h).connect(u).connect(m),m.connect(this.dry),m.connect(this.wetIn),this.cicadas.push({g:u,p:m,x:r.x,z:r.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const s=this.birds.filter(m=>{const l=Math.hypot(o-m.x,e-m.z);return l>5&&l<17}),a=s[Math.floor(Math.random()*s.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const i=.91+Math.random()*.18;let p=n.currentTime+.04;const u=(m,l,c,f,g)=>{const d=n.createOscillator();d.setPeriodicWave(this.whistle);const v=m*(.9+Math.random()*.2);d.frequency.setValueAtTime(l*i,p),d.frequency.exponentialRampToValueAtTime(c*i,p+v*.32),d.frequency.exponentialRampToValueAtTime(f*i,p+v*.86),d.frequency.exponentialRampToValueAtTime(f*i*.92,p+v);const b=n.createGain();b.gain.setValueAtTime(0,p);const M=g*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(M,p+.012),b.gain.exponentialRampToValueAtTime(M*.65,p+v*.62),b.gain.linearRampToValueAtTime(0,p+v),d.connect(b).connect(h),d.start(p),d.stop(p+v),p+=v+.008+Math.random()*.014};if(!r)u(.19,1740,2310,2100,.021),u(.1,2040,1790,1590,.016),p+=.08+Math.random()*.12,u(.13,1470,1690,2590,.019),Math.random()<.7&&u(.15,2610,2490,1780,.014);else{u(.095,2980,3550,2460,.012),p+=.1;const m=3+Math.floor(Math.random()*4);for(let l=0;l<m;l++){const c=3420-l*95;u(.062,c,c*1.15,c*.75,.012-l*.001)}}this.nextSong=p+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const r=this.ctx,s=r.currentTime,a=r.createBufferSource(),h=r.createGain(),i=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);if(o==="tile"){const l=1+Math.floor(Math.random()*(this.tiles.length-1));this.lastTile=(this.lastTile+l)%this.tiles.length,a.buffer=this.tiles[this.lastTile],a.playbackRate.value=.97+Math.random()*.06,h.gain.value=.54*i,a.connect(h).connect(this.dry),h.connect(this.wetIn),a.start(s);return}a.buffer=this.noise;const p=r.createBiquadFilter(),u=r.createBiquadFilter();let m=.06;switch(o){case"glaze":p.type="bandpass",p.frequency.value=3200,p.Q.value=1.5,m=.09;break;case"pebble":p.type="bandpass",p.frequency.value=2200,p.Q.value=.6,m=.12;break;case"rubber":p.type="lowpass",p.frequency.value=320,p.Q.value=.7,m=.08;break;case"deck":p.type="bandpass",p.frequency.value=1500,p.Q.value=1,m=.05;break;default:p.type="bandpass",p.frequency.value=2400,p.Q.value=1.1,m=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,h.gain.setValueAtTime(0,s),h.gain.linearRampToValueAtTime(.32*i,s+.004),h.gain.exponentialRampToValueAtTime(.001,s+m),a.playbackRate.value=.94+Math.random()*.12,a.connect(p).connect(u).connect(h),h.connect(this.dry),h.connect(this.wetIn),a.start(s,Math.random()*2,m+.02),o==="pebble")for(let l=1;l<3;l++){const c=r.createBufferSource();c.buffer=this.noise;const f=r.createGain();f.gain.setValueAtTime(0,s+l*.025),f.gain.linearRampToValueAtTime(.12*i,s+l*.025+.003),f.gain.exponentialRampToValueAtTime(.001,s+l*.025+.04),c.connect(p),c.connect(f).connect(this.dry),c.start(s+l*.025,Math.random()*2,.05)}}update(o,e,n,r,s,a){if(!this.ctx)return;const h=this.ctx,i=h.listener,p=h.currentTime;i.positionX&&(i.positionX.setTargetAtTime(o,p,.05),i.positionY.setTargetAtTime(e,p,.05),i.positionZ.setTargetAtTime(n,p,.05),i.forwardX.setTargetAtTime(Math.sin(r),p,.05),i.forwardY.value=0,i.forwardZ.setTargetAtTime(-Math.cos(r),p,.05),i.upX.value=0,i.upY.value=1,i.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*s,p,.3),this.courtSend.gain.setTargetAtTime(.25*(1-s),p,.3),this.cicadas.forEach((l,c)=>{const f=Math.max(0,Math.sin(a*(.09+c*.013)+c*2.1));l.g.gain.setTargetAtTime(.019*f*f*(1-.6*s),p,.5)});let u=1/0,m;for(const l of this.pools){const c=Math.hypot(o-l.x,n-l.z);c<u&&(u=c,m=l)}m&&(this.poolPanner.positionX.value=m.x,this.poolPanner.positionZ.value=m.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-u/14),p,.4),this.outside.gain.setTargetAtTime(1-s*.59,p,.32),this.enabled&&p>=this.nextSong&&this.song(o,n)}}const Kh=r0([-100.46,74.56],[45.08,-26.42]),Tn=(t,o)=>pt(Kh,t,o),_6=(t,o)=>we(Kh,t,o),n6={x0:-125,x1:-46,z0:38,z1:154};function La(t,o,e,n,r,s,a){const[h,i]=Tn(n,r);return{id:t,label:o,photo:"IMG_"+e,x:h,z:i,yaw:s,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Jh=[La("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),La("E2A","Eva · pool gate",2504,.045,0,239.6,-12),La("E2B","Eva · bench",2727,38.4,0,235,-20),La("E2C","Teodoro · inland",2493,0,40,329.6,-15),La("E2D","Eva · paving",2732,18.8,0,218,-45),La("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Er,D2]=R2.find(t=>t.id==="jorge").points,a6=r0([Er[0],Er[1]],[D2[0]-Er[0],D2[1]-Er[1]]),_1=(t,o)=>pt(a6,t,o),r6={x0:-140,x1:-15,z0:100,z1:198};function Ra(t,o,e,n,r,s,a,h){const[i,p]=_1(n,r);return{id:t,label:o,photo:"IMG_"+e,x:i,z:p,yaw:s,pitch:a,fov:62,note:h}}const Qh=[Ra("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ra("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ra("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ra("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ra("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ra("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],c6=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),i6=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],l6={x0:-130,x1:49,z0:90,z1:245},td=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...i6,...c6],gc=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:At(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function h6(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?gc[0]:gc.find(e=>e.id===o)??null}function v1(t,o,e,n,r,s,a=s+.3){const h=r0(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:h,strip:s,mouth:a,length:we(h,...n)[0],cross:we(h,...r)[0]}}const ed=[v1("elena",Tn(-24.5,0),"eva",Tn(-13,0),Tn(-16.9,0),.5),v1("elena",Tn(56,0),"eva",Tn(47,0),Tn(51.4,0),.36),v1("eva",Tn(0,76),"jorge",_1(93.415,-2),[-60.1,142.8],.34),v1("jorge",_1(39,0),"coast",_1(39,6),_1(39,2.4),4),v1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],W2=.7,d6=.4;function f6(t,o,e){return ed.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[r,s]=we(n.frame,o,e);return Math.abs(s)>n.strip?!1:t===n.a?r>=0&&r<=n.cross+W2:r>=n.cross-W2&&r<=n.length})}function p6(t,o,e){for(const n of ed){if(t!==n.a&&t!==n.b)continue;const[r,s]=we(n.frame,o,e);if(r<0||r>n.length||Math.abs(s)>n.mouth)continue;const a=t===n.a?1:-1;if((r-n.cross)*a<d6)continue;const h=Math.max(-n.strip+.05,Math.min(n.strip-.05,s));return{to:a>0?n.b:n.a,spot:pt(n.frame,r,h),back:pt(n.frame,n.cross-a*.8,h)}}return null}const[Gr,Tr]=Gd.points,jr=r0([(Gr[0]+Tr[0])/2,(Gr[1]+Tr[1])/2],[Tr[1]-Gr[1],Gr[0]-Tr[0]]);function u6(t,o,e,n){if(t!=="coast")return null;const[r,s]=we(jr,o,e),a=Math.sin(n)*jr.ax-Math.cos(n)*jr.az;return Math.abs(r)>.75||Math.abs(s)>.6||a*-Math.sign(r)<.6?null:pt(jr,-Math.sign(r)*1.1,0)}const C0=t=>document.getElementById(t);function w1(t,o){C0("loader-bar").style.width=Math.round(t*100)+"%",C0("loader-text").textContent=o}function Xi(t){const o=C0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",C0("loader").hidden=!0}const m6=()=>new Promise(t=>requestAnimationFrame(()=>t()));function g6(t,o){if(ns(Ho[1],t,o)||ns(Ho[2],t,o))return"Calle Elena · covered walkway";if(ns(Ho[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>x0.x0&&t<x0.x1&&o>x0.z0&&o<x0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(B0(t,o,Qa)||B0(t,o,t1))return"Main car park · provisional";if(t>-92&&B1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const r of ws){const s=Mn(r,t,o).d;s<n&&(n=s,e=r.name)}return e}const js={elena:{views:[...rl,...gc],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:Jh,bounds:n6,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Qh,bounds:r6,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:td,bounds:l6,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function v6(){var Ne;i3(),l3();const t=J3(),o=(Ne=t.cam)==null?void 0:Ne.toUpperCase();let e=["eva","jorge","coast"].find(Pt=>js[Pt].views.some(ee=>ee.id===o))??"elena";const n=()=>js[e].views[0];Lf();{const Pt=new URLSearchParams(location.search);Pt.get("el")&&(Ha.el=Number(Pt.get("el"))),Pt.get("az")&&(Ha.az=Number(Pt.get("az")))}u1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=C0("view"),s=new c2(t.time?{time:t.time}:{});t.quality?s.value.quality=t.quality:u1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(s.value.quality=c2.defaultQuality(!0)),(t.cam||!t.hud)&&(s.value.flashlight=!1);let a;try{a=new x5(r,()=>s.value)}catch(Pt){Xi("WebGL 2 is required. "+Pt.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){Xi("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const h=a.renderer,i=new el,p=new e3(62,16/9,.05,400);i.add(p),w1(.05,"Lighting the sky");const u=new P5(h);i.add(u.dome);const m=new o3(16777215,1);m.castShadow=!0,i.add(m,m.target),a.sun=m;const l=new s3(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),p.add(l,l.target);let c=n().shafts??1,f=n().warm??0;const g={x0:-203,x1:-137,z0:-4,z1:47};let d=!1,v=0;a.viewEV=n().ev??0;let b=Yl(s.value.time);const M=()=>js[e].bounds??(d?g:[void 0,y3,M3][v]),S=()=>{Rf(m,b.dir,Rn[s.value.quality].shadowSize,M()),h.shadowMap.needsUpdate=!0},k=()=>v>0&&s.value.time==="golden"?.85:f,z=()=>{p0.uSkyWarm.value=k(),b=Yl(s.value.time),m.color.copy(b.colour),m.intensity=p0.uSunIntensity.value,a.sunColor.copy(b.colour).multiplyScalar(p0.uSunIntensity.value/7),a.shaftGain=(s.value.time==="golden"?3.45:1)*c,a.flare=s.value.time==="midday"?.5:1,S(),u.refreshEnvironment(i);const Pt=Math.max(.1,Math.sin(b.sun.elevation*Math.PI/180)),ee=p0.uSunIntensity.value*Math.pow(Pt,.6)*.42*(1+.9*p0.uSkyWarm.value);p0.uGroundBounce.value.setRGB(b.colour.r*.4*ee,b.colour.g*.26*ee,b.colour.b*.17*ee)},w=Rn[s.value.quality];a.setQuality(w);const x=()=>Math.min(window.devicePixelRatio||1,2),P=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],A=()=>{const[Pt,ee]=P();a.fit(Pt,ee,t.w?1:x()),p.aspect=Pt/ee,p.fov=Pt<ee?78:62,p.updateProjectionMatrix()};A(),z(),w1(.15,"Building "+js[e].name),await m6();const j={elena:async()=>{var ve;const Pt=Cf().catch(he=>(console.warn("Miguel banana unavailable",he),null)),ee=await J4(i,(he,me)=>w1(.15+.7*he,me),Rn[s.value.quality]),ze=await Pt;return ze&&((ve=ee.group.getObjectByName("W1"))==null||ve.add(ze)),ee},eva:async()=>(await E1(async()=>{const{buildEva:Pt}=await import("./index-DS9Vcfzw.js");return{buildEva:Pt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(i),jorge:async()=>(await E1(async()=>{const{buildJorge:Pt}=await import("./index-CaO9T6cA.js");return{buildJorge:Pt}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(i),coast:async()=>(await E1(async()=>{const{buildCoast:Pt}=await import("./index-YD9m4ap6.js");return{buildCoast:Pt}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(i)},I={},_=async Pt=>{const ee=I[Pt];if(ee)return ee;const ze=await j[Pt](),ve=ze.walkable;return ze.walkable=(he,me)=>ve(he,me)||f6(Pt,he,me),I[Pt]=ze};let E=await _(e);a.setAirBoxes(E.airs),h.shadowMap.needsUpdate=!0;const T=new e6({walkable:(Pt,ee)=>E.walkable(Pt,ee),groundY:(Pt,ee)=>E.groundY(Pt,ee),slide:(Pt,ee)=>{var ze;return(ze=E.slide)==null?void 0:ze.call(E,Pt,ee)}});function R(Pt=!1){var Qe;const ee=e==="elena"&&(v>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),ze=v===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,ve=ee?ze?2:1:0,he=d?3:0,me=e==="elena"&&!ee&&T.x>-195-he&&T.x<-143+he&&T.z>1-he&&T.z<37+he;(ve!==v||me!==d)&&(d=me,v=ve,p0.uSkyWarm.value!==k()?z():S()),(Qe=E.sections)!=null&&Qe.update(T.x,T.z,Pt)&&(h.shadowMap.needsUpdate=!0)}const q=new s6(E.emitters);q.setEnabled(s.value.sound);let W=js[e].bounds?js[e].views.find(Pt=>Pt.id===o):K3(t.cam)??h6(t.cam)??null;const C=(Pt,ee=!0)=>{T.teleport(Pt.x,Pt.z,Pt.yaw,Pt.pitch,Pt.y),R(!0);const ze=Pt.time??"golden";ee&&(a.viewEV=Pt.ev??0);const ve=Pt.sunEl??NaN,he=Pt.sunAz??NaN;ee&&(f=Pt.warm??0);const me=ee?k():p0.uSkyWarm.value,Qe=!(Object.is(Nn.el,ve)&&Object.is(Nn.az,he))||me!==p0.uSkyWarm.value;if(p0.uSkyWarm.value=me,ee&&(c=Pt.shafts??1,a.shaftGain=(s.value.time==="golden"?3.45:1)*c,Nn.el=ve,Nn.az=he),ee&&(!t.time&&s.value.time!==ze||Qe)){t.time||(s.value.time=ze),z();const m0=document.getElementById("s-time");m0&&(m0.value=ze)}if(a.glareWorld=null,a.glareAmt=0,ee&&Pt.glare){T.apply(p,0,0),p.updateMatrixWorld();const T0=new at(Pt.glare[0]*2-1,Pt.glare[1]*2-1,.5).unproject(p).sub(p.position).normalize();a.glareWorld=p.position.clone().addScaledVector(T0,11),a.glareAmt=Pt.glare[2]}const u0=C0("compare");u0.src="photos-ref/"+Pt.photo+".jpg"},N=W??n();C(N,!!W);const V=h3(location.search),B=!!V&&E.walkable(V[0],V[1]);B&&(T.teleport(...V),a.glareWorld=null,a.glareAmt=0,R(!0));for(const Pt of document.querySelectorAll(".to-base")){const ee=()=>{Pt.href=Dl(T,(W==null?void 0:W.id)??null)};for(const ze of["pointerdown","contextmenu","focus","click"])Pt.addEventListener(ze,ee)}T.apply(p,0,0),w1(.92,"Compiling shaders"),await h.compileAsync(i,p),w1(1,"Ready"),C0("loader").hidden=!0;let F=t.autostart||!t.hud?"play":"title",K=!!W&&(!t.hud||t.autostart)&&!t.hud;const dt=new Set,mt={move:new L0,run:!1,crouch:!1,lookDX:0,lookDY:0};let Dt=!1,Tt=!1;const Ct={id:-1,x:0,y:0,cx:0,cy:0},jt={id:-1,x:0,y:0};let Ot=!1,de=0,Gt=0;const ae=.0022,be=C0("hud"),te=C0("panel"),Ut=C0("title"),Ie=Pt=>{const ee=C0("toast");ee.textContent=Pt,ee.classList.add("show"),clearTimeout(Ie.h),Ie.h=window.setTimeout(()=>ee.classList.remove("show"),1800)};let ce;const Xt=Pt=>{F=Pt,ce==null||ce.setEnabled(Pt==="play"&&t.hud),Ut.hidden=Pt!=="title",be.hidden=Pt==="title"||!t.hud,te.hidden=Pt!=="pause",Pt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Xt(F);const Ee=new URLSearchParams(location.search);if(t.hud&&Ee.get("coverageView")==="1"){const Pt=Ee.has("pose")?"pose":o||N.id,ee=B?V:[N.x,N.z],ve=Math.hypot(T.x-ee[0],T.z-ee[1])>.05||(Ee.has("pose")?!B:!!o&&!W),he=document.createElement("button");he.id="coverage-replay",he.textContent=`${ve?"Fallback":"Replay"} · ${Pt.slice(0,24)} → ${B?"pose":N.id} (${T.x.toFixed(2)}, ${T.z.toFixed(2)}) · Dismiss`,he.onclick=()=>he.remove(),be.append(he)}V&&!B&&Ie("You can't stand at that spot in Afterlight yet");const De=()=>{F==="play"&&s.value.sound&&q.start()};window.addEventListener("click",De),window.addEventListener("pointerdown",De),window.addEventListener("touchend",De,{passive:!0});const Xe=()=>{if(!(u1||!t.hud))try{const Pt=r.requestPointerLock();Pt&&typeof Pt.catch=="function"&&Pt.catch(()=>{})}catch{}};C0("explore").addEventListener("click",()=>{K=!1,Xt("play"),Xe()});const Jt=()=>Xt("pause");C0("title-gear").addEventListener("click",Jt),C0("btn-pause").addEventListener("click",Jt),C0("panel-close").addEventListener("click",()=>Xt(Ut.hidden||F!=="title"?"play":"title")),C0("btn-resume").addEventListener("click",()=>{Xt("play"),Xe()}),C0("btn-restart").addEventListener("click",()=>{C(n()),Xt("play"),Xe(),Ie(js[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&F==="play"&&!u1&&!(ce!=null&&ce.isBusy())&&Xt("pause")}),r.addEventListener("click",()=>{F==="play"&&!document.pointerLockElement&&Xe()}),window.addEventListener("keydown",Pt=>{var ee,ze;F==="map"||ce!=null&&ce.isBusy()||(Pt.repeat||De(),dt.add(Pt.code),Pt.code==="Escape"&&(F==="pause"?(Xt("play"),Xe()):F==="play"&&Xt("pause")),F==="play"&&(Pt.code==="KeyF"&&!Pt.shiftKey&&(s.set("flashlight",!s.value.flashlight),Ie(s.value.flashlight?"Torch on":"Torch off")),Pt.code==="KeyF"&&Pt.shiftKey&&((ze=(ee=document.documentElement).requestFullscreen)==null||ze.call(ee)),Pt.code==="KeyG"&&(s.set("bounce",!s.value.bounce),Ie(s.value.bounce?"Bounced light on":"Bounced light off")),Pt.code==="KeyC"&&(Dt=!Dt),Pt.code==="KeyP"&&oe()))}),window.addEventListener("keyup",Pt=>dt.delete(Pt.code)),window.addEventListener("blur",()=>dt.clear()),document.addEventListener("mousemove",Pt=>{F==="play"&&(document.pointerLockElement===r?(mt.lookDX+=Pt.movementX*ae,mt.lookDY+=Pt.movementY*ae):Ot&&(mt.lookDX+=(Pt.clientX-de)*ae*1.4,mt.lookDY+=(Pt.clientY-Gt)*ae*1.4,de=Pt.clientX,Gt=Pt.clientY))}),r.addEventListener("mousedown",Pt=>{Ot=!0,de=Pt.clientX,Gt=Pt.clientY}),window.addEventListener("mouseup",()=>Ot=!1);const $t=C0("stick"),et=$t.querySelector("i");$t.addEventListener("touchstart",Pt=>{const ee=Pt.changedTouches[0],ze=$t.getBoundingClientRect();Ct.id=ee.identifier,Ct.cx=ze.left+ze.width/2,Ct.cy=ze.top+ze.height/2,Ct.x=(ee.clientX-Ct.cx)/(ze.width/2),Ct.y=(ee.clientY-Ct.cy)/(ze.height/2),Pt.preventDefault()},{passive:!1});const kt=Pt=>{for(const ee of Array.from(Pt.changedTouches))if(ee.identifier===Ct.id){const ze=$t.getBoundingClientRect();let ve=(ee.clientX-Ct.cx)/(ze.width/2),he=(ee.clientY-Ct.cy)/(ze.height/2);const me=Math.hypot(ve,he);me>1&&(ve/=me,he/=me),Ct.x=ve,Ct.y=he,et.style.transform="translate("+ve*34+"px,"+he*34+"px)"}else ee.identifier===jt.id&&(mt.lookDX+=(ee.clientX-jt.x)*.0048,mt.lookDY+=(ee.clientY-jt.y)*.0048,jt.x=ee.clientX,jt.y=ee.clientY);Pt.preventDefault()},ut=Pt=>{for(const ee of Array.from(Pt.changedTouches))ee.identifier===Ct.id&&(Ct.id=-1,Ct.x=Ct.y=0,et.style.transform=""),ee.identifier===jt.id&&(jt.id=-1)};r.addEventListener("touchstart",Pt=>{if(F!=="play")return;const ee=Pt.changedTouches[0];jt.id<0&&(jt.id=ee.identifier,jt.x=ee.clientX,jt.y=ee.clientY),Pt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",kt,{passive:!1}),window.addEventListener("touchend",ut),window.addEventListener("touchcancel",ut),C0("btn-crouch").addEventListener("click",()=>Dt=!Dt),C0("btn-run").addEventListener("click",()=>{Tt=!Tt,C0("btn-run").classList.toggle("on",Tt)}),C0("btn-torch").addEventListener("click",()=>s.set("flashlight",!s.value.flashlight));const It=[["exposure",Pt=>(Pt>=0?"+":"")+Pt.toFixed(1)+" EV"],["bodycam",Pt=>Math.round(Pt*100)+"%"],["motion",Pt=>Math.round(Pt*100)+"%"],["sharpness",Pt=>Math.round(Pt*100)+"%"]];for(const[Pt,ee]of It){const ze=C0("s-"+Pt),ve=C0("o-"+Pt);ze.value=String(s.value[Pt]),ve.textContent=ee(Number(ze.value)),ze.addEventListener("input",()=>{s.set(Pt,Number(ze.value)),ve.textContent=ee(Number(ze.value))})}const Ft=C0("s-quality"),Lt=()=>Ft.querySelectorAll("button").forEach(Pt=>Pt.classList.toggle("on",Pt.dataset.q===s.value.quality));Lt(),Ft.querySelectorAll("button").forEach(Pt=>Pt.addEventListener("click",()=>{const ee=Pt.dataset.q;s.set("quality",ee),a.setQuality(Rn[ee]),A(),z(),Lt(),Ie(Rn[ee].label)}));const Nt=C0("s-time");Nt.value=s.value.time,Nt.addEventListener("change",()=>{s.set("time",Nt.value),z()});const ne=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-coverage","coverage"],["t-grain","grain"]];for(const[Pt,ee]of ne){const ze=C0(Pt);ze.checked=!!s.value[ee],ze.addEventListener("change",()=>s.set(ee,ze.checked))}s.on((Pt,ee)=>{for(const[ze,ve]of ne)ve===ee&&(C0(ze).checked=!!Pt[ve]);ee==="sound"&&(q.setEnabled(Pt.sound),Pt.sound&&q.start())});const Kt=C0("photo-views");for(const Pt of[...rl,...gc,...td,...Qh,...Jh]){const ee=document.createElement("button");ee.innerHTML="<b>"+Pt.id+"</b>"+Pt.label,ee.title=Pt.note+" ("+Pt.photo+")",ee.addEventListener("click",()=>{Xt("play"),Xe();const ze=Object.keys(js).find(ve=>js[ve].views.includes(Pt));ze===e?C(Pt):Je(ze,()=>C(Pt))}),Kt.appendChild(ee)}const re=C0("t-compare");re.addEventListener("change",()=>C0("compare").hidden=!re.checked);const oe=()=>{a.render(i,p,{time:performance.now()/1e3,dt:1/60});const Pt=r.toDataURL("image/jpeg",.92),ee=document.createElement("a"),ze=new Date,ve=he=>String(he).padStart(2,"0");ee.download="villacana-"+ze.getFullYear()+"-"+ve(ze.getMonth()+1)+"-"+ve(ze.getDate())+"T"+ve(ze.getHours())+"-"+ve(ze.getMinutes())+"-"+ve(ze.getSeconds())+".jpg",ee.href=Pt,ee.click(),Ie("Still saved")};C0("btn-save").addEventListener("click",oe);const pe=()=>{dt.clear(),Ot=!1,Ct.id=jt.id=-1,Ct.x=Ct.y=mt.lookDX=mt.lookDY=0,et.style.transform=""},ue=t.hud&&p3(()=>{if(xe||ce!=null&&ce.isBusy()||F!=="play"&&F!=="pause")return;const Pt=F;if(pe(),T.speed){const{x:ee,y:ze,z:ve,yaw:he,pitch:me}=T;T.teleport(ee,ve,0,0),Object.assign(T,{y:ze,yaw:he,pitch:me,speed:0})}return Xt("map"),()=>Xt(Pt)});t.hud&&(ce=c3({source:"afterlight",scene:i,camera:p,canvas:r,ignoreObject:u.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(d3(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(Dl(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:pe,draw:()=>a.render(i,p,{time:performance.now()/1e3,dt:1/60}),onBusyChange:Pt=>{Pt&&document.pointerLockElement&&document.exitPointerLock()}}),ce.setEnabled(F==="play")),window.addEventListener("resize",A);const Be=C0("veil");let xe=!1,Qt=0;const We=Pt=>new Promise(ee=>setTimeout(ee,Pt)),e0=async(Pt,ee)=>{if(!xe){xe=!0,Qt=performance.now(),Be.textContent=Pt,Be.classList.add("on");try{await We(200),await ee()}finally{xe=!1,Be.classList.remove("on")}}},Je=(Pt,ee,ze)=>e0(I[Pt]?"":"Opening "+js[Pt].name,async()=>{let ve;try{const he=!I[Pt];ve=await _(Pt),he&&q.add(ve.emitters)}catch(he){console.warn("Could not open "+Pt,he),ze==null||ze(),Ie("Could not open "+js[Pt].name+". Check your connection");return}i.remove(E.group),i.add(ve.group),E=ve,e=Pt,W=n(),d=!1,v=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(E.airs),z(),ee(),R(!0),T.apply(p,0,0),await h.compileAsync(i,p),h.shadowMap.needsUpdate=!0}),v0=(Pt,ee)=>T.teleport(Pt,ee,T.yaw*180/Math.PI,T.pitch*180/Math.PI),se=()=>{if(xe)return;const Pt=p6(e,T.x,T.z);if(Pt){Je(Pt.to,()=>v0(...Pt.spot),()=>v0(...Pt.back));return}const ee=u6(e,T.x,T.z,T.yaw);ee&&e0("",()=>v0(...ee))};let ye=performance.now(),Ge=0,Se=0,Le=0,_e=0,Te="",Ce=0;const Oe={camera:p,pipeline:a,scene:i,store:s,player:T,frames:0,fps:0,openPanel:Jt,goHero:C,updateSections:R,get world(){return E},get region(){return e},get moving(){return xe},builds:()=>I};window.__pilot=Oe;const Re=Pt=>{const ee=Math.min(.1,(Pt-ye)/1e3);if(ye=Pt,F==="map"||xe&&Be.classList.contains("on")&&Pt-Qt>200){requestAnimationFrame(Re);return}const ze=Pt/1e3;p0.uTime.value=ze;const ve=s.value;if(p0.uBounce.value+=((ve.bounce?1:0)-p0.uBounce.value)*Math.min(1,ee*6),l.intensity=ve.flashlight?14:0,xe)T.speed=0;else if(F==="play"&&!K){const he=me=>dt.has(me)?1:0;mt.move.set(he("KeyD")-he("KeyA")+Ct.x,he("KeyW")+he("ArrowUp")-he("KeyS")-he("ArrowDown")-Ct.y),mt.lookDX+=(he("ArrowRight")-he("ArrowLeft"))*ee*1.8,mt.run=dt.has("ShiftLeft")||dt.has("ShiftRight")||Tt||Math.hypot(Ct.x,Ct.y)>.95,mt.crouch=Dt,T.update(ee,mt,ve.motion),se()}else F==="title"&&(mt.lookDX=Math.sin(ze*.15)*6e-4,mt.lookDY=0,mt.move.set(0,0),T.update(ee,mt,ve.motion));if(mt.lookDX=0,mt.lookDY=0,T.apply(p,K?0:ve.motion,ze),R(),u.follow(p),q.update(p.position.x,p.position.y,p.position.z,T.yaw,E.coverAt(T.x,T.z),ze),ue&&ue(ve.coverage===!0&&F!=="title",T.x,T.z),F==="play"&&t.hud){const he=js[e].place??g6(T.x,T.z);he!==Te&&(Te=he,Ce=ze,C0("place").textContent=he),C0("place").style.opacity=ze-Ce<3.5?"1":"0"}E.motes.group.visible=ve.shafts,E.motes.bind(m,a.height/(2*Math.tan(p.fov*Math.PI/360))),a.render(i,p,{time:ze,dt:ee}),Ge++,_e++,Le+=ee,Le>1&&(Se=_e/Le,_e=0,Le=0),Oe.frames=Ge,Oe.fps=Math.round(Se),requestAnimationFrame(Re)};T.onStep=Pt=>q.step(E.surfaceAt(T.x,T.z),Pt,mt.crouch),requestAnimationFrame(Re)}v6().catch(t=>Xi(String(t&&t.message?t.message:t)));export{Ke as M,Kh as a,K4 as b,a6 as c,_1 as d,ih as e,U4 as f,F4 as g,_6 as l,Yt as m,zc as p,Zt as r,F0 as x};
