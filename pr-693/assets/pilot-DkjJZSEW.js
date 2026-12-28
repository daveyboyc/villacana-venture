const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BBUdLcCL.js","./materials-DPM7PZj-.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BOP7ItLt.js","./middle_pool-CVzC9WeP.js","./geom-nXPzhRTs.js","./materials-CcpwP1j7.js","./slice-buildings-BuDLngGO.js","./main-pool-lawn-CkFlwMXK.js","./silvia-paving-R_2R8Rv3.js","./notes-tool-Bb3gMJXl.js","./notes-export-BFSnyJ-K.js","./play-notes-store-C9-3gUoS.js","./notes-tool-C438SVc1.css","./catalog-DbRJHL2V.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-CZrqb5fM.js","./index-C0MPcIBf.js","./ground_plan_main_pool-C-axVUsf.js","./dali_car_park_details-D97tIVtr.js"])))=>i.map(i=>d[i]);
var ld=Object.defineProperty;var hd=(t,o,e)=>o in t?ld(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var Se=(t,o,e)=>hd(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{N as Bi,O as I0,P as s0,Q as pt,R as ve,S as Xo,T as _1,U as _2,s as dd,V as C0,W as gs,X as bn,Y as bo,K as Ka,Z as fd,$ as Ma,a0 as go,a1 as H1,a2 as Dr,a3 as pd,a4 as ud,a5 as $i,a6 as Bo,a7 as Yn,m as Va,a8 as Ks,a9 as Ui,n as lo,aa as G2,ab as ao,ac as w1,ad as O0,ae as md,af as gd,ag as Mt,ah as ka,ai as ds,aj as xo,ak as Oi,al as Tc,am as G1,an as vi,ao as ln,ap as E2,aq as nn,ar as T2,as as vd,at as j2,au as wi,av as wd,aw as xd,ax as Wr,ay as bd,az as xi,aA as Lr,aB as an,t as yd,_ as jc}from"./middle_pool-CVzC9WeP.js";import{C as ge,V as ls,a as rt,D as Md,R as Hi,H as hc,B as mo,F as G0,O as kd,S as Yi,M as a0,b as Xi,W as q2,L as F1,c as D0,d as X0,U as bi,A as zd,e as Sd,f as Pd,N as Ad,g as Id,P as _d,h as Gd,i as Ed,I as ks,j as Td,k as jd,l as qd,m as Dd,n as Kn,o as D2,p as W2,q as Wd,r as Ld,s as qo,G as _o,t as Y1,u as Re,v as zl,w as Zi,x as Qs,Q as _s,y as fn,z as Rd,E as Cd,J as Ki,K as Ro,T as jn,X as Rr,Y as Ms,Z as Cr,_ as dc,$ as Fd,a0 as Sl,a1 as Fr,a2 as fa,a3 as Qo,a4 as Nd,a5 as L2,a6 as Pl,a7 as zn,a8 as Al,a9 as gn,aa as R2,ab as Vd,ac as Bd,ad as $d,ae as Ud,af as Od,ag as Hd}from"./materials-DPM7PZj-.js";import{c as zo,d as hn,a as es,b as fc,t as Yd,e as wa,p as Xd,f as qc,g as Cn,l as Il,h as Zd,i as Ar,m as Kd}from"./notes-tool-Bb3gMJXl.js";import{a as Jd}from"./asset-DmZE65Zp.js";import{b as Qd}from"./play-notes-store-C9-3gUoS.js";import{m as t3,r as e3,b as _l,a as o3}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-BFSnyJ-K.js";const ns={axis:Bi.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},T0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:I0.end,stoneFrom:I0.across[0]}},Gl={along:8*T0.ramp.pitch-T0.gate,across:2*T0.ramp.pitch-(T0.ramp.crossPhase+1.5*T0.ramp.pitch)},ue=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:El,apron:Dc,lane:Wc}=ns,C2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${El.along.map(ue)}));
  vec2 d = p - vec2(${El.origin.map(ue)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${ue(ns.crossing)};
  pitch = apron ? ${ue(Dc.pitch)} : ${ue(Wc.pitch)};
  edge = (apron ? ${ue(Dc.edge)} : ${ue(Wc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${ue(ns.slot)} : ${ue(ns.crossing)}),
              w.y + (apron ? ${ue(Dc.crossPhase)} : ${ue(Wc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${ue(ns.slot)}) < ${ue(ns.slotHalfBand)}
      || abs(w.x-${ue(ns.crossing)}) < ${ue(ns.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Tl,ramp:s3,porch:jl}=T0,n3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${ue(Tl.phase)},0.);
  vec2 landing = (p + vec2(${ue(Gl.along)},${ue(Gl.across)}))
                  * (${ue(Tl.pitch)}/${ue(s3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${ue(jl.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${ue(jl.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,pc=`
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
`,pa=s0(ns.axis.origin,ns.axis.along),xs=(t,o)=>ve(pa,t,o),A0=(t,o)=>pt(pa,t,o),F2=30,a3=s0(zo.foot,[zo.toward[0]-zo.foot[0],zo.toward[1]-zo.foot[1]]),Ji=t=>pt(a3,F2,-t),uc=xs(...Ji(0))[0],Ja=[[2,.85],[6.4,.95],[ns.slot,.57],[ns.crossing,.57],[uc,.6]];function Ba(t){for(let o=1;o<Ja.length;o++){const[e,n]=Ja[o-1],[r,s]=Ja[o];if(t<=r)return n+(s-n)*Math.max(0,(t-e)/(r-e))}return .6}function r3(t,o){const[e,n]=xs(t,o);return e>=2&&e<uc&&Math.abs(n)<1.15?Ba(e):void 0}function c3(t,o){const[e,n]=xs(t,o);return e>=2.2&&e<uc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function yi(t,o){const[e,n]=xs(t,o);return e<25.6&&Math.abs(n)<2.3}function i3(t,o){const[e,n]=xs(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function l3(t,o){const[e,n]=xs(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function ts(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const Fn={x:-170.47,z:63.99,turn:-45,soil:.6};function N2(){const t=Bi.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const V2=-.54,us=t=>t+V2,Co={x0:-125,x1:36,z0:-86,z1:103},h3={x0:-124,x1:-14,z0:-84,z1:52},d3={x0:-56,x1:36,z0:4,z1:104},[Nr,E1]=Xo.wall.points,x1=Math.hypot(E1[0]-Nr[0],E1[1]-Nr[1]),is=s0(E1,[E1[0]-Nr[0],E1[1]-Nr[1]]);function io(t,o){return pt(is,t,-o)}function N1(t,o){const[e,n]=ve(is,t,o);return[e,-n]}const Lc=_1.frame.origin,ql=_1.frame.toward,Xn=s0(Lc,[ql[0]-Lc[0],ql[1]-Lc[1]]);function vn(t,o){return pt(Xn,t,o)}function f3(t,o){return ve(Xn,t,o)}const mc=t=>{const o=_2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Qa=_2.mainParkingRing,Vr=mc("picasso"),V1=mc("picasso-beach-lane"),Bn=mc("picasso-access"),Br=mc("bolivia"),T1=V1[0],$r=V1[V1.length-1],$a=Math.hypot($r[0]-T1[0],$r[1]-T1[1]),Ua=s0(T1,[$r[0]-T1[0],$r[1]-T1[1]]);function Cs(t,o){return pt(Ua,t,-o)}function B2(t,o){const[e,n]=ve(Ua,t,o);return[e,-n]}const t1=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Os=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],Ur=Xo.island.centre,$2=Xo.island.radius,Dl=Math.atan2(-Xn.cz,-Xn.cx),Wl=Math.atan2(-is.az,-is.ax),[Rc,Ll]=Xo.centreRow.points,Mi=s0(Rc,[Ll[0]-Rc[0],Ll[1]-Rc[1]]),p3=Math.atan2(Mi.az,Mi.ax),[Cc,Rl]=Xo.southRow.points,u3=s0(Cc,[Rl[0]-Cc[0],Rl[1]-Cc[1]]),U2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=vn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Dl,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=vn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Dl,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,r]=pt(Mi,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:r,angle:p3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Wl,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Wl,length:3.9,width:1.72,height:1.46,seed:.78}],B1=hn.centreRowPalms.items.map(t=>t.at),m3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],g3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],v3=es.parterre.corners,ki=bn.mouth.bollard;function _t(t,o){let e=dd(t,o)+V2;const[n,r]=xs(t,o);if(n>=122&&n<=130&&Math.abs(r)<=4){const s=bo((128-n)/5,0,1);e=e+(-.27-e)*s*bo((4-Math.abs(r))/1.5,0,1)}return e}function w3(t,o){const[e,n]=xs(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Co.x0&&t<=Co.x1&&o>=Co.z0&&o<=Co.z1&&(C0(t,o,Qa)||C0(t,o,t1)||C0(t,o,Os)||gs(t,o,Bn)<=5.5||gs(t,o,Vr)<=7.5||gs(t,o,V1)<=6.5||gs(t,o,Br)<=6))}function x3(t,o){if(!w3(t,o))return;let e=_t(t,o);const[n,r]=N1(t,o);if(n>=-.8&&n<=27){const d=n>=2&&n<=10.2?-2.4:0,i=n>=14?2.6:1.65;r>=d&&r<=i&&(e+=.12*bo((27-n)/2.2,0,1))}const[s,a]=B2(t,o);if(s>=0&&s<=$a&&a>=-2.95&&a<=-1.65&&(e+=.12),C0(t,o,Os)){const[,d]=ve(u3,t,o);if(d>=1.95&&d<=3.25)e+=.28*bo((d-1.95)/1.3,0,1);else if(d>3.25){const i=bo((d-3.25)/2.4,0,1);e+=.28*(1-i)+.02*i}}return e}function b3(t,o,e=.28){for(const n of U2){const r=t-n.x,s=o-n.z,a=Math.cos(n.angle),d=Math.sin(n.angle),i=r*a+s*d,p=-r*d+s*a;if(Math.abs(i)<n.length*.5+e&&Math.abs(p)<n.width*.5+e)return!0}return!1}function y3(t,o){if(t<Co.x0||t>Co.x1||o<Co.z0||o>Co.z1)return!1;let e=!1;const[n,r]=xs(t,o);n>=122.3&&n<=141.5&&Math.abs(r)<(n<134?.68:1.55)&&(e=!0),!e&&gs(t,o,Bn)<=.85&&(e=!0),!e&&(C0(t,o,Qa)||C0(t,o,t1))&&(e=!0),!e&&C0(t,o,Os)&&(e=!0),!e&&(gs(t,o,Br)<=2.3||gs(t,o,Vr)<=2.75)&&(e=!0);const[s,a]=B2(t,o);if(!e&&s>=-1.5&&s<=$a+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[d,i]=N1(t,o);if(d>=-x1-.25&&d<=.35&&Math.abs(i)<.45)return!1;const[p,u]=f3(t,o);if(!(p>=74.7&&p<=78.3)&&p>=.5&&p<=105.5&&Math.abs(u-3.2)<.42||Math.hypot(t-Ur[0],o-Ur[1])<$2+.35)return!1;for(const[l,c]of B1)if(Math.hypot(t-l,o-c)<.85)return!1;if(C0(t,o,m3)||C0(t,o,g3)||C0(t,o,v3)||b3(t,o))return!1;for(const[l,c]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-l,v=o-c,h=f*is.ax+v*is.az,x=-f*is.az+v*is.ax;if(Math.abs(h)<.78+.28&&Math.abs(x)<.56+.28)return!1}return!(Math.hypot(t-ki[0],o-ki[1])<.48)}const j1=93.6,b1=j1-fc.end,S0=-.27,y1=-fc.across[0],ha=fc.risers.map(t=>j1-t),Oa=71.7,e1=123;function Ca(t,o){return o<y1?S0*ha.filter(e=>t>e).length/ha.length:S0*bo((t-b1)/fc.end,0,1)}function M3(t,o){const[e,n]=xs(t,o);return e>=Oa&&e<=e1&&Math.abs(n)<=.95?Ca(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?S0:x3(t,o)}function k3(t,o){const[e,n]=xs(t,o);return e>=64&&e<=e1+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||y3(t,o)}function Fc(t,o){const[e,n]=A0(t,o);return{x:e,z:n}}const z3=[[26,-.45,1.5],[29.7,-.45,1.5]],qn=s0(Ka.center,Ka.forward),wn=(t,o)=>pt(qn,t,o),O2=(t,o)=>ve(qn,t,o),{beds:S3,openings:P3,doorway:Nc,paving:zi}=fd,Si=[...zi.sections,...z3],o1=Si.slice(1).flatMap(([t,o,e],n)=>{const[r,s,a]=Si[n];return r<t?[{a:r,b:t,l:s,r:o,t:a,s:e}]:[]});function Cl(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=O2(t,o),r=.23;if(e<-7.6||e>Si.at(-1)[0]-r)return!1;if(e<.35)return Math.abs(n)<Ka.opening/2-r;const s=o1.find(d=>e<=d.b),a=(e-s.a)/(s.b-s.a);return n>s.l+(s.r-s.l)*a+r&&n<s.t+(s.s-s.t)*a-r}const H2=P3.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],r=e[1]-o[1],s=s0(o,[n,r]);return{...t,frame:s,mid:Math.hypot(n,r)*t.at}}),yo=s0([...T0.origin],[...T0.along]),po=T0.end,M1=[0,10,18,20.78,22.212226,23.61,29.5,po],hs=t=>-.88552083*Math.max(0,(t-29.5)/(po-29.5)),Js=(t,o=0)=>pt(yo,t,o+hs(t)),Vc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(T0.gate-T0.ramp.end)/13.2];function R0(t){const o=Math.max(1,M1.findIndex(e=>e>=t));return Vc[o-1]+(Vc[o]-Vc[o-1])*(t-M1[o-1])/(M1[o]-M1[o-1])}function gc(t,o){const[e,n]=ve(yo,t,o);return[e,n-hs(e)]}function A3(t,o){const[e,n]=gc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=po&&Math.abs(n)<=1)return R0(e)}function I3(t,o){const[e,n]=gc(t,o);if(!(e<-.5||e>po||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>po-.45?.61:.77)}const _3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([r,s])=>pt(yo,r,s)));function G3(t,o){const[e,n]=ve(yo,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const E3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,r])=>{const[s,a]=Js(Number(o));return{id:"W2-"+t,label:String(r),photo:"IMG_"+t,x:s,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),T3=[{s:11.45,c:-2.34,y:2.29,nx:-yo.ax,nz:-yo.az},{s:26.68,c:1.04,y:2.03,nx:-yo.cx,nz:-yo.cz}].map(({s:t,c:o,y:e,nx:n,nz:r})=>{const[s,a]=pt(yo,t,o);return{x:s,y:e,z:a,nx:n,nz:r,w:.69,text:"CALLE EVA"}}),k1={x0:-186,x1:-117,z0:10,z1:126},j3={x0:-250,x1:-100,z0:-20,z1:140},q3=36.4552,D3=-5.05,[W3,L3]=wn(-1.45,0),[R3,C3]=wn(12,.14),Qi=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-153.77,z:38.905,yaw:325,pitch:-8,fov:67,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...E3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Fc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Fc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Fc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:W3,z:L3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:R3,z:C3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function F3(t){if(!t)return null;const o=t.toUpperCase();return Qi.find(e=>e.id===o)??null}const Rn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ar={grain:.019,halo:.032,fringe:0,distort:.103},Fl={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function N3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=r=>{const s=t.get(r);return s?Number(s):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Rn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const p1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function rr(){const t=new Md(new Uint16Array(4),1,1,1);return t.format=Hi,t.type=hc,t.needsUpdate=!0,t}const h0={uTime:{value:0},uSunDir:{value:new rt(0,1,0)},uSunColor:{value:new ge(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ge(.8,.6,.4)},uSkyZenith:{value:new ge(.1,.2,.4)},uSkyMid:{value:new ge(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ge(1,.5,.2)},uSkyGround:{value:new ge(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:rr()},uProbeB:{value:rr()},uProbeC:{value:rr()},uProbeD:{value:rr()},uProbeOrigin:{value:new rt(0,0,0)},uProbeSize:{value:new rt(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ls(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ls(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ls(0,0,-100,1))},uGroundBounce:{value:new ge(.25,.14,.08)},uSkyWarm:{value:0}},tl=new mo;tl.setAttribute("position",new G0([-1,-1,0,3,-1,0,-1,3,0],3));tl.setAttribute("uv",new G0([0,0,2,0,0,2],2));const V3="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",X1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,B3=new kd(-1,1,1,-1,0,1),Y2=new Yi,el=new a0(tl,void 0);el.frustumCulled=!1;Y2.add(el);function Vs(t,o,e={}){return new Xi({vertexShader:V3,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Bs(t,o,e){el.material=o,t.setRenderTarget(e),t.render(Y2,B3)}function tn(t,o,e={}){return new q2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:hc,format:Hi,minFilter:F1,magFilter:F1,depthBuffer:!1,generateMipmaps:!1,...e})}const $3=`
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
}`,U3=`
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
}`;class O3{constructor(o,e){Se(this,"rt");Se(this,"tmp");Se(this,"gtao");Se(this,"blur");Se(this,"frame",0);this.rt=tn(o,e,{type:bi}),this.tmp=tn(o,e,{type:bi}),this.gtao=Vs($3,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new X0},uProj:{value:new X0},uRes:{value:new D0(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Vs(U3,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new D0(1/o,1/e)},uProjInv:{value:new X0}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,r){const s=this.gtao.uniforms;s.tDepth.value=n,s.tG.value=r,s.uProjInv.value.copy(e.projectionMatrixInverse),s.uProj.value.copy(e.projectionMatrix),s.uFrame.value=this.frame++%16,Bs(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Bs(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const H3=`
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
}`,Y3=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class X3{constructor(o,e){Se(this,"down",[]);Se(this,"up",[]);Se(this,"downMat");Se(this,"upMat");Se(this,"levels",5);this.downMat=Vs(H3,{tSrc:{value:null},uTexel:{value:new D0},uClamp:{value:40}}),this.upMat=Vs(Y3,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new D0},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const r=Math.pow(2,n+1);this.down.push(tn(o/r,e/r)),this.up.push(tn(o/r,e/r))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,r){let s=e,a=n,d=r;for(let m=0;m<this.levels;m++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/a,1/d),Bs(o,this.downMat,this.down[m]),s=this.down[m].texture,a=this.down[m].width,d=this.down[m].height;let i=this.down[this.levels-1].texture,p=this.down[this.levels-1].width,u=this.down[this.levels-1].height;for(let m=this.levels-1;m>=0;m--)this.upMat.uniforms.tLow.value=i,this.upMat.uniforms.tHigh.value=this.down[m].texture,this.upMat.uniforms.uTexel.value.set(1/p,1/u),this.upMat.uniforms.uMix.value=m===this.levels-1?0:.85,Bs(o,this.upMat,this.up[m]),i=this.up[m].texture,p=this.up[m].width,u=this.up[m].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Z3=`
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
}`,K3=`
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
}`,J3=`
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
}`;class Q3{constructor(o,e){Se(this,"merged");Se(this,"ldr");Se(this,"fxaa");Se(this,"merge");Se(this,"comp");this.merged=tn(o,e,{generateMipmaps:!0,minFilter:Sd}),this.ldr=tn(o,e,{type:bi}),this.fxaa=Vs(J3,{tSrc:{value:null},uRes:{value:new D0(o,e)}}),this.merge=Vs(Z3,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new X0},uShaftRes:{value:new D0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ls(0,0,0,0)},uGRes:{value:new D0(o,e)}}),this.comp=Vs(K3,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new D0(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ar.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ar.halo},uFringe:{value:ar.fringe},uDistort:{value:ar.distort},uAutoExp:{value:1},uSunUV:{value:new rt},uSunCol:{value:new ge},uFlare:{value:1},uGlare:{value:new rt},uWarm:h0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,r){this.merge.uniforms.uHazeCol.value.set(o,e,n,r)}mergeInputs(o,e,n,r,s,a,d,i,p,u=!1){const m=this.merge.uniforms;m.tDepth.value=d??null,m.uLocalDaylight.value=!!(u&&d&&(i!=null&&i.isPerspectiveCamera)&&!(i instanceof zd)&&!o.xr.isPresenting),i&&m.uLocalDaylight.value&&m.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(i.matrixWorld).multiply(i.projectionMatrixInverse),i&&(m.uNear.value=i.near,m.uFar.value=i.far),p&&m.uShaftRes.value.copy(p),m.tColor.value=e,m.tG.value=n,m.tAO.value=r,m.tShaft.value=s,m.tSSR.value=a,m.uAO.value=r?1:0,m.uShaft.value=s?1:0,m.uSSR.value=a?1:0,Bs(o,this.merge,this.merged)}finish(o,e,n,r,s){const a=this.comp.uniforms;a.uSunUV.value.copy(s.sunUV),a.uSunCol.value.copy(s.sunCol),a.uFlare.value=s.flare,s.glare?a.uGlare.value.copy(s.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=r,a.tG.value=s.gbuf,a.uCourt.value=s.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=s.ev,a.uBodycam.value=s.bodycam,a.uSharp.value=s.sharp,a.uGrain.value=s.grain,a.uTime.value=s.time,a.uTone.value=s.tone,a.uAutoExp.value=s.auto?1:0,Bs(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Bs(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const t5=`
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
}`;class e5{constructor(){Se(this,"a",tn(1,1));Se(this,"b",tn(1,1));Se(this,"mat");Se(this,"first",1);this.mat=Vs(t5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new D0(1,1)}})}get texture(){return this.a.texture}render(o,e,n,r,s,a){const d=this.mat.uniforms;d.tColor.value=e,d.tG.value=a,d.tPrev.value=this.a.texture,d.uDt.value=Math.min(s,.1),d.uFirst.value=this.first,d.uSize.value.set(n,r),this.first=0,Bs(o,this.mat,this.b);const i=this.a;this.a=this.b,this.b=i}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const no={segments:24,rectangles:8,mats:4,air:4};function s1(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Ia(t){return{value:Array.from({length:t},()=>new ls(0,0,0,0))}}function cr(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function o5(t){const o=cr(t,"section"),e=new Map;let n=0,r=0,s=0;for(const x of o.values()){e.set(x.id,cr(x.lanes,x.id+" lane")),cr(x.rectangles,x.id+" rectangle"),cr(x.mats,x.id+" mat");for(const b of x.lanes){if(b.pts.length<2)throw Error(`Empty lane ${x.id}/${b.id}`);n+=b.pts.length-1}r+=x.rectangles.length,s+=x.mats.length}s1("lane segments",n,no.segments),s1("rectangles",r,no.rectangles),s1("mats",s,no.mats);const a=Ia(no.segments),d=Ia(no.segments),i=Ia(no.rectangles),p=Ia(no.rectangles),u=Ia(no.rectangles),m=Ia(no.mats),l={value:new ls(0,0,0,0)};let c=0,f=0,v=0;for(const x of o.values()){const b=e.get(x.id);for(const M of[...b.keys()].sort()){const S=b.get(M);let k=0;for(let z=1;z<S.pts.length;z++){const[g,w]=S.pts[z-1],[P,A]=S.pts[z],E=Math.hypot(P-g,A-w);if(!(E>0&&Number.isFinite(E)&&S.hw>0))throw Error(`Invalid segment ${x.id}/${M}/${z-1}`);a.value[c].set(g,w,P,A),d.value[c++].set(S.hw,S.front,k,S.kind),k+=E}}for(const M of x.rectangles)i.value[f].set(M.f.ox,M.f.oz,M.f.ax,M.f.az),p.value[f].set(M.a0,M.a1,M.c0,M.c1),u.value[f++].set(M.kind,M.y,0,0);for(const M of x.mats)m.value[v].set(M.x,M.z,M.along,M.angle),l.value.setComponent(v++,M.across)}function h(x,b,M){var k,z;const S=(z=(k=e.get(x))==null?void 0:k.get(b))==null?void 0:z.pts;if(!(S!=null&&S[M])||!S[M+1])throw Error(`Missing paving axis ${x}/${b}/${M}`);return{value:new ls(...S[M],...S[M+1])}}return{segment:h,uniforms:{uLaneA:a,uLaneB:d,uRectA:i,uRectB:p,uRectC:u,uMatA:m,uMatAcross:l}}}const s5=`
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
}`;class n5{constructor(o,e,n,r){Se(this,"rt");Se(this,"mat");Se(this,"frame",0);Se(this,"invVP",new X0);s1("shaft air boxes",r.length,no.air),this.rt=tn(o,e);const s=Array.from({length:no.air},()=>new ls),a=Array.from({length:no.air},()=>new ls);r.forEach((d,i)=>{s[i].set(d.cx,d.cz,d.halfLen,d.halfWidth),a[i].set(d.ax,d.az,d.density,d.height)}),this.mat=Vs(s5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new X0},uCam:{value:new rt},uSunDir:{value:new rt},uSunColor:{value:new ge},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:s},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s,a){const d=r.shadow.map;if(!d)return!1;const i=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),i.tDepth.value=n,i.tShadow.value=d.texture,i.uShadowMat.value.copy(r.shadow.matrix),i.uCam.value.copy(e.position),i.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),i.uSunColor.value.copy(s),i.uFrame.value=this.frame++%32,i.uTime.value=performance.now()/1e3,i.uNear.value=e.near,i.uFar.value=e.far,i.uGain.value=a,i.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Bs(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const a5=`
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
}`;class r5{constructor(o,e,n){Se(this,"rt");Se(this,"mat");Se(this,"frame",0);this.rt=tn(o,e),this.mat=Vs(a5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new X0},uProjInv:{value:new X0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=r,a.tG.value=s,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Bs(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const c5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class i5{constructor(o,e){Se(this,"renderer");Se(this,"sceneRT");Se(this,"width",2);Se(this,"height",2);Se(this,"preset",Rn.balanced);Se(this,"caps");Se(this,"ao",null);Se(this,"shafts",null);Se(this,"ssr",null);Se(this,"bloom");Se(this,"exposure",new e5);Se(this,"comp");Se(this,"debugMat",Vs(c5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Se(this,"airs",[]);Se(this,"sun",null);Se(this,"sunColor",new ge(1,1,1));Se(this,"shaftGain",1);Se(this,"flare",1);Se(this,"glareWorld",null);Se(this,"glareAmt",0);Se(this,"glareV",new rt);Se(this,"hazeDensity",.03);Se(this,"hazeScale",1.1);Se(this,"preRender",[]);Se(this,"debug",null);Se(this,"fixedExposure",null);Se(this,"viewEV",0);Se(this,"sunUV",new rt);Se(this,"sunTmp",new rt);Se(this,"camera",null);Se(this,"shaftResV",new D0(1,1));this.settings=e;const n=new Pd({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Ad,n.outputColorSpace=Id,n.shadowMap.enabled=!0,n.shadowMap.type=_d,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const r=n.getContext(),s=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:s,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const o=h0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,r=1){let s=o*n,a=e*n;const d=this.preset.maxPixels,i=Math.min(1,Math.sqrt(d/(s*a)))*r;s=Math.max(2,Math.round(s*i)),a=Math.max(2,Math.round(a*i)),!(s===this.width&&a===this.height&&this.sceneRT)&&(this.width=s,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(s,a,!1),this.build())}build(){var p,u,m,l;const o=this.width,e=this.height,n=this.preset,r=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=r,(p=this.sceneRT)==null||p.dispose();const s=new Gd(o,e);s.type=Ed,this.sceneRT=new q2(o,e,{type:hc,format:Hi,count:2,samples:r,minFilter:F1,magFilter:F1,depthBuffer:!0,depthTexture:s,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((u=this.ao)==null||u.dispose(),this.ao=null,n.gtao!=="off"){const[c,f]=a(n.gtao==="half"?.5:1);this.ao=new O3(c,f)}(m=this.shafts)==null||m.dispose();const[d,i]=a(n.rayScale);if(this.shafts=new n5(d,i,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[c,f]=a(n.ssr==="half"?.5:1);this.ssr=new r5(c,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new X3(o,e),this.comp?this.comp.resize(o,e):this.comp=new Q3(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const r=this.renderer,s=this.settings();for(const l of this.preRender)l(r,o,e);this.camera=e,h0.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(o,e);const a=this.sceneRT.depthTexture,d=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let p=null;this.ao&&s.ao&&(this.ao.render(r,e,a,i),p=this.ao.rt.texture);let u=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let m=null;this.ssr&&s.reflections&&(this.ssr.render(r,e,d,a,i),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,d,i,p,u,m,a,e,this.shaftRes(),this.courtEnabled(s)),this.finishFrom(this.comp.merged.texture,n,s),r.setRenderTarget(null)}finishFrom(o,e,n){const r=this.renderer;if(this.bloom.render(r,o,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const s=this.debugMat.uniforms;let a=o;s.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,s.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,s.uMode.value=2,s.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],s.uMode.value=2,s.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,s.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,s.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,s.uMode.value=2,s.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],s.uMode.value=2,s.uScale.value=.3),s.tSrc.value=a,Bs(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const s=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=s.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new rt(0,0,-1).applyQuaternion(this.camera.quaternion).dot(s)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const s=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),d=new rt(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(d)>0&&Math.abs(s.x)<.95&&Math.abs(s.y)<.95&&this.glareV.set(s.x*.5+.5,s.y*.5+.5,this.glareAmt)}this.comp.finish(r,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,r=this.settings();for(const m of this.preRender)m(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const s=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let i=null;this.ao&&r.ao&&(this.ao.render(n,e,s,d),i=this.ao.rt.texture);let p=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let u=null;return this.ssr&&r.reflections&&(this.ssr.render(n,e,a,s,d),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,d,i,p,u,s,e,this.shaftRes(),this.courtEnabled(r)),this.comp.merged.texture}}const Hs=Math.PI/180;function l5(t,o,e){const r=t.getTime()/864e5+24405875e-1-2451545,s=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*Hs,d=(s+1.915*Math.sin(a)+.02*Math.sin(2*a))*Hs,i=(23.439-4e-7*r)*Hs,p=Math.asin(Math.sin(i)*Math.sin(d)),u=Math.atan2(Math.cos(i)*Math.sin(d),Math.cos(d)),l=((280.46061837+360.98564736629*r)%360+e)*Hs-u,c=o*Hs,f=Math.sin(c)*Math.sin(p)+Math.cos(c)*Math.cos(p)*Math.cos(l),v=Math.asin(f),h=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(c)-Math.tan(p)*Math.cos(c))+Math.PI;return{elevation:v/Hs,azimuth:(h/Hs%360+360)%360}}function h5(t){const o=t.elevation*Hs,e=t.azimuth*Hs;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function d5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Hs)+.15*Math.pow(o+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),s=Math.max(...r);return[r[0]/s,r[1]/s,r[2]/s]}const f5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Ha={el:NaN,az:NaN},Nn={el:NaN,az:NaN};function Nl(t){const o=f5[t],e=l5(new Date(o.when),q3,D3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Nn.el)&&Number.isFinite(Nn.az)&&(e.elevation=Nn.el,e.azimuth=Nn.az),Number.isFinite(Ha.el)&&(e.elevation=Ha.el),Number.isFinite(Ha.az)&&(e.azimuth=Ha.az);const n=h5(e),r=new rt(n[0],n[1],n[2]).normalize(),s=d5(t==="golden"?Math.min(e.elevation,h0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new ge(s[0],s[1],s[2]);return h0.uSunDir.value.copy(r),h0.uSunColor.value.copy(a),h0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),h0.uSkyHorizon.value.setRGB(...o.horizon),h0.uSkyMid.value.setRGB(...o.mid),h0.uSkyZenith.value.setRGB(...o.zenith),h0.uSkyGlow.value.setRGB(...o.glow),h0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:r,colour:a}}const p5=`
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
}`,u5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Vl=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${p5}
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
}`;function Bl(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?Vl:Vl.replace("layout(location = 1) out highp vec4 gNormal;","");return new Xi({vertexShader:u5,fragmentShader:n,defines:e,uniforms:{uSunDir:h0.uSunDir,uSunColor:h0.uSunColor,uSkyHorizon:h0.uSkyHorizon,uSkyMid:h0.uSkyMid,uSkyGain:t?h0.uSkyGain:{value:1},uExpTex:h0.uExpTex,uSkyZenith:h0.uSkyZenith,uSkyGlow:h0.uSkyGlow,uSkyGround:h0.uSkyGround,uSkyWarm:h0.uSkyWarm,uDisc:{value:60}},side:Dd,depthWrite:!1,depthTest:!1,toneMapped:!1})}class m5{constructor(o){Se(this,"dome");Se(this,"cubeRT");Se(this,"cubeCam");Se(this,"capScene",new Yi);Se(this,"pmrem");Se(this,"envRT",null);this.renderer=o;const e=new ks(1,3);this.dome=new a0(e,Bl(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new a0(e,Bl(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Td(128,{type:hc,generateMipmaps:!1}),this.cubeCam=new jd(.1,10,this.cubeRT),this.pmrem=new qd(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class He{constructor(){Se(this,"pos",[]);Se(this,"nor",[]);Se(this,"uv",[]);Se(this,"idx",[]);Se(this,"seeds",[]);Se(this,"seed",0);Se(this,"extra",{});Se(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,r,s){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,r),this.seeds.push(this.seed);for(const d of Object.keys(this.extra)){const i=this.extraSize[d],p=s&&s[d]?s[d]:new Array(i).fill(0);for(let u=0;u<i;u++)this.extra[d].push(p[u])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,r,s=0,a=0,d){const i=a1(o,e,r),p=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),u=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]),m=this.vertex(o,i,s,a,d),l=this.vertex(e,i,s+p,a,d),c=this.vertex(n,i,s+p,a+u,d),f=this.vertex(r,i,s,a+u,d);this.tri(m,l,c),this.tri(m,c,f)}quadUV(o,e,n,r,s,a,d,i){const p=a1(o,e,r),u=this.vertex(o,p,s[0],s[1]),m=this.vertex(e,p,a[0],a[1]),l=this.vertex(n,p,d[0],d[1]),c=this.vertex(r,p,i[0],i[1]);this.tri(u,m,l),this.tri(u,l,c)}box(o,e,n,r,s,a){this.quad([o,e,a],[r,e,a],[r,s,a],[o,s,a],o,e),this.quad([r,e,n],[o,e,n],[o,s,n],[r,s,n],-r,e),this.quad([r,e,a],[r,e,n],[r,s,n],[r,s,a],a,e),this.quad([o,e,n],[o,e,a],[o,s,a],[o,s,n],-n,e),this.quad([o,s,a],[r,s,a],[r,s,n],[o,s,n],o,-a),this.quad([o,e,n],[r,e,n],[r,e,a],[o,e,a],o,n)}obox(o,e,n,r,s,a,d,i){const p=-r,u=n,m=s/2,l=a/2,c=(M,S)=>[o+n*M+p*S,e+r*M+u*S],f=c(-m,-l),v=c(m,-l),h=c(m,l),x=c(-m,l),b=(M,S)=>this.quad([M[0],d,M[1]],[S[0],d,S[1]],[S[0],i,S[1]],[M[0],i,M[1]],0,d);b(v,f),b(h,v),b(x,h),b(f,x),this.quad([f[0],i,f[1]],[x[0],i,x[1]],[h[0],i,h[1]],[v[0],i,v[1]],0,0)}horizontal(o,e,n=!0,r,s=[]){const a=[...o];for(const l of s)a.push(...l);const d=o.map(l=>new D0(l[0],l[1])),i=s.map(l=>l.map(c=>new D0(c[0],c[1]))),p=Kn.triangulateShape(d,i),u=n?[0,1,0]:[0,-1,0],m=this.vertexCount;for(const l of a){const c=r?r(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],u,c[0],c[1])}for(const l of p){const c=a[l[0]],f=a[l[1]],v=a[l[2]];(f[0]-c[0])*(v[1]-c[1])-(f[1]-c[1])*(v[0]-c[0])<0===n?this.tri(m+l[0],m+l[1],m+l[2]):this.tri(m+l[0],m+l[2],m+l[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new mo;o.setAttribute("position",new G0(this.pos,3)),o.setAttribute("normal",new G0(this.nor,3)),o.setAttribute("uv",new G0(this.uv,2)),o.setAttribute("aSeed",new G0(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new G0(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new D2(this.idx,1):new W2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function a1(t,o,e){const n=o[0]-t[0],r=o[1]-t[1],s=o[2]-t[2],a=e[0]-t[0],d=e[1]-t[1],i=e[2]-t[2];let p=r*i-s*d,u=s*a-n*i,m=n*d-r*a;const l=Math.hypot(p,u,m)||1;return p/=l,u/=l,m/=l,[p,u,m]}const g5=`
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
`,v5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function ol(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=go.awnings.find(c=>c.id===e),r=H1.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,a]=t?[...n.wall].reverse():n.wall,d=a[0]-s[0],i=a[1]-s[1],p=Math.hypot(d,i),u=r+n.height+n.drop,m=t||o?n.depth:Math.min(1.85,n.depth),l=u-n.drop*m/n.depth;return{start:`vec2(${s.map(ue).join(",")})`,along:`vec2(${ue(d/p)},${ue(i/p)})`,width:ue(p),top:ue(u),reach:ue(m),lip:ue(l)}}const _a=ol(!0),Ga=ol(!1),Ys=ol(!1,!0),w5=`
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
  vec2 start = west ? ${_a.start} : (porch ? ${Ys.start} : ${Ga.start});
  vec2 along = west ? ${_a.along} : (porch ? ${Ys.along} : ${Ga.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${_a.width} : (porch ? ${Ys.width} : ${Ga.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${_a.top} : (porch ? ${Ys.top} : ${Ga.top});
  float lip = west ? ${_a.lip} : (porch ? ${Ys.lip} : ${Ga.lip});
  float reach = west ? ${_a.reach} : (porch ? ${Ys.reach} : ${Ga.reach});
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
`,x5=`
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
      vec2 axis = ${Ys.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${Ys.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${Ys.width},${Ys.width}+.10,along))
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
`;function Ve(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Wd({...o,clearcoat:1}):new Ld(o);return e.shadowSide=qo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=h0.uTime,n.uniforms.uWind=h0.uWind,n.uniforms.uSunDir=h0.uSunDir,n.uniforms.uSunColor=h0.uSunColor,n.uniforms.uBounce=h0.uBounce,n.uniforms.uProbeOn=h0.uProbeOn,n.uniforms.uProbeA=h0.uProbeA,n.uniforms.uProbeB=h0.uProbeB,n.uniforms.uProbeC=h0.uProbeC,n.uniforms.uProbeD=h0.uProbeD,n.uniforms.uProbeOrigin=h0.uProbeOrigin,n.uniforms.uProbeSize=h0.uProbeSize,n.uniforms.uPcss=h0.uPcss,n.uniforms.uFlash=h0.uFlash,n.uniforms.uCoverA=h0.uCoverA,n.uniforms.uCoverB=h0.uCoverB,n.uniforms.uGroundBounce=h0.uGroundBounce,n.uniforms.uSkyWarm=h0.uSkyWarm,t.uniforms)for(const u of Object.keys(t.uniforms))n.uniforms[u]=t.uniforms[u];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${v5}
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
          }`));const r=t.key==="stucco"||t.key==="stuccoWarm",s=r||t.key==="painted"||t.key==="timberDark"?w5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${g5}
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
      #endif`);const d=t.key==="bark"?"ELENA_BARK":t.key==="brass"||t.key==="ironBlack"||t.key==="glass"?"ELENA_FITTING":t.key==="elena-grille-shutter"?"ELENA_SHUTTER":r?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="fronds"?"ELENA_YUCCA":t.key==="bracts"?"ELENA_FLOWER":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",p=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+x5;a=a.replace("#include <lights_fragment_maps>",d?`#define ${d}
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Yt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function pn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function y(t,o,e){return o+(e-o)*t()}function r0(t,o,e){const[n,r]=A0(t,o);return new rt(n,e,r)}const q0=t=>[t.x,t.y,t.z];function Zt(t,o,e,n,r=n,s=6){const a=e.clone().sub(o).normalize(),d=a.clone().cross(Math.abs(a.y)>.9?new rt(1,0,0):new rt(0,1,0)).normalize(),i=a.clone().cross(d),p=u=>d.clone().multiplyScalar(Math.cos(u*2*Math.PI/s)).addScaledVector(i,Math.sin(u*2*Math.PI/s));for(let u=0;u<s;u++){const m=p(u),l=p(u+1);if(s>=6&&n>=.01)for(const[c,f,v]of[[o,n,-1],[e,r,1]]){const h=q0(a.clone().multiplyScalar(v)),x=t.vertex(q0(c),h,0,0),b=M=>t.vertex(q0(c.clone().addScaledVector(M,f)),h,M.dot(d)*f,M.dot(i)*f);t.tri(x,b(v>0?m:l),b(v>0?l:m))}t.quad(q0(o.clone().addScaledVector(m,n)),q0(o.clone().addScaledVector(l,n)),q0(e.clone().addScaledVector(l,r)),q0(e.clone().addScaledVector(m,r)))}}const An=(t,o,e)=>new rt(o*Math.cos(t),e,o*Math.sin(t));function vc(t,o,e,n){function r(i,p,u){e(i,p,.005,.0015,3);const m=t()*.5;for(let l=0;l<11;l++){const c=l*2.4+p.x*.9,f=l%2===0||o>=.75,v=.06+t()*.085,h=.023+t()*.025,x=.035+t()*.086,b=.045+t()*.075,M=m+.18*t();f&&n(i.clone().lerp(p,l/10),c,v,h,x,b,M)}if(u&&t()<.34)for(let l=0;l<6;l++)n(p,l*1.047,.044,.03,.055+t()*.029,.025,u)}function s(i,p,u,m,l=0){for(let c=0;c<8;c++){const f=c*2.4+p,v=i.clone().add(An(f,m*.58,u*(.34+t()*.31)));e(i,v,.017,.006,5);for(let h=0;h<5;h++){const x=f+h*.91-1.82,b=v.clone().add(An(x,m*(.34+t()*.45),u*(.08+t()*.35)));r(v,b,l)}}}function a(i,p,u,m){e(i,p,.026,.017),e(p,u,.018,.009);for(let l=0;l<8;l++){const c=u.clone().lerp(p,t()**2),f=c.clone().add(An(2.4*l,.19+t()*.24,t()*.45-.12));e(c,f,.009,.004,4);for(let v=0;v<4;v++)r(f,f.clone().add(An(v*1.57,.12+t()*.15,t()*.43-.22)),m)}}function d(i,p,u){e(i,p,.133,.085,9);for(const m of u)e(p,m,.078,.051,9);for(let m=0;m<13;m++){const l=u[m%u.length],c=l.clone().add(An(m*2.4,.23+t()*.23,.04+t()*.2)),f=c.clone().add(An(m*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,c,.042,.03),e(c,f,.03,.013);for(let v=0;v<12;v++){const h=f.clone().add(An(v*2.4,.52,t()*.83-.31));e(f,h,.014,.004,4);for(let x=0;x<6;x++)r(h,h.clone().add(An(x,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:s,tree:d}}const $l=new rt(0,1,0),ir=(t,o,e)=>new rt(o*Math.cos(t),e,o*Math.sin(t));function b5(t,o){const e=new _o;e.name="W1-planting";let n=Yt(3090);const r=new He,s=new He,a=new He;function d(h,x,b,M,S,k,z,g=2){const w=ir(x+Math.PI/2,1,0),P=ir(x,b,S);r.seed=z;const A=w.clone().multiplyScalar(8e-4);let E=[h.clone().sub(A),h,h.clone().add(A)];for(let j=1;j<=g;j++){const I=j/g,_=h.clone().addScaledVector(P,I).addScaledVector($l,-k*I*I),G=M*(.035+.965*Math.sin(I*Math.PI)**.64),T=_.clone().addScaledVector($l,-.24*G),R=[T.clone().addScaledVector(w,-G),_,T.clone().addScaledVector(w,G)];for(let q=0;q<2;q++)r.quadUV(q0(E[q]),q0(R[q]),q0(R[q+1]),q0(E[q+1]),[q/2,(j-1)/g],[q/2,I],[(q+1)/2,I],[(q+1)/2,(j-1)/g]);E=R}}const{climber:i,shrub:p,tree:u}=vc(()=>n(),o,(h,x,b,M,S)=>{if(Zt(s,h,x,Math.max(b,.007),Math.max(M,.0035),S),S===5&&h.y<.69)for(let k=1;k<=6;k++)d(h.clone().lerp(x,k/7),k*2.4+x.z,.118,.052,.095,.064,.29)},(h,x,b,M,S,k,z)=>{const g=z>.7?.93:h.y>1.55?1.57:1.17;d(h,x,b*g,M*g,S,k*g,z)});for(let h=11.82;h<25.6;h+=.245+n()*.1)p(r0(h,-1.31,.678),h,.59+.19*n(),.22);n=Yt(4094428816);for(const[h,x,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const M=r0(h,-1.76,.67);for(let S=-2;S<=2;S++){const k=M.clone().lerp(r0(h+S*.38,-1.68,.69+x),.62),z=r0(h+S*.43,-1.73+n()*.14,.67+x+n()*.37);i(M,k,z,b)}}n=Yt(3092);for(let h=-3;h<=3;h++)i(r0(28.25,-1.76,.68),r0(28.25+h*.18,-1.8,1.46),r0(28.25+h*.41,-1.69,1.87+.17*n()),.91);n=Yt(3685289768);for(const h of[19.13,23.93,24.33]){const x=r0(h,-1.4,1.43+n()*.35);Zt(s,r0(h+.09,-1.39,.67),x,.038,.023);for(let b=0;b<23;b++)d(x,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=Yt(687629809);const m=r0(7.5,-2.03,2.36);Zt(a,r0(7.26,-1.85,1.37),m,.165,.121,9);for(let h=0;h<17;h++){const x=h*2.4,b=m.clone().add(ir(x,.48,.71-h*.056));Zt(s,m,b,.026,.015);for(let M=-8;M<=8;M++)d(b,x+M*.123,.69-.003*M*M,.047,.75-h*.044,.25+n()*.31,.33+n()*.29,4)}n=Yt(2770714907);for(let h=6.57;h<8.82;h+=.31)p(r0(h,-1.3,1.38),h,.19,.24,.81);n=Yt(724199201);const l=r0(11.84,-1.65,1.31);Zt(a,r0(11.82,-1.54,.684),l,.14,.109,9);for(let h=0;h<19;h++){const x=h*2.4,b=.63+.15*n(),M=.95-.032*h;let S=l;for(let k=1;k<=20;k++){const z=k/20,g=l.clone().add(ir(x,b*z,M*z-.38*z*z));if(Zt(s,S,g,.009,.007,3),k>=3)for(const w of[-1,1])d(g,x+w*1.12,.176*Math.sin(z*2.99),.011,.088,.045,.24);S=g}}n=Yt(1164211280);for(const h of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])p(r0(h,-1.53,.68),h,(h<14?1.51:.91)+.39*n(),.35,h<13?.81:.91);n=Yt(3090);for(const h of[12.03,12.57,13.07,13.62,14.07])p(r0(h,-1.43,.68),h,1.39+n()*.38,.29);n=Yt(1925033327);const c=r0(13.43,2.26,2.57);u(r0(13.75,2.33,0),c,[r0(13.04,2.37,3.15),r0(13.79,2.13,2.96),r0(13.39,1.76,3.34)]);const f=Ve({key:"W1-garden",translucency:!0,surface:`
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
}`});f.side=qo;const v=new a0(r.build(),f);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,e.add(v);for(const[h,x,b]of[["W1-bark",s,t.bark],["W1-palmBark",a,t.palmBark]]){const M=new a0(x.build(),b);M.name=h,M.castShadow=M.receiveShadow=!0,e.add(M)}return e.userData.dispose=()=>{e.removeFromParent();for(const h of e.children)h instanceof a0&&h.geometry.dispose();f.dispose()},e}const Or=s0(A0(0,0),[22.77,45.73]),ua=(t,o=0)=>pt(Or,t,-o);function Dn(t,o){const[e,n]=ve(Or,t,o);return[e,-n]}const Wn=t=>.85-.04*bo((t-2)/42,0,1),Sn=[1.35,2.8],r1=Sn[0]-.38,Hr=t=>{const o=bo((1.56-t)/.56,0,1);return Sn[0]-(Sn[0]-r1)*o*o},X2=(t,o)=>R0(t)-.39*bo((o-1)/4.3,0,1);function y5(t,o){const[e,n]=Dn(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[r,s]=gc(t,o);if(r>=Hr(s)&&r<=Sn[1]&&s>=1&&s<=5.3)return X2(r,s);if(r<=0&&Math.abs(s)<=1)return Wn(e)}if(n<=1.85||xs(t,o)[0]<=2&&e<2)return Wn(e)}}function M5(t,o){const[e,n]=Dn(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,d]=xs(t,o);return a<2.35&&Math.abs(d)<.77}if(e<44)return!1;const[r,s]=gc(t,o);return r<=.05&&Math.abs(s)<.76||r>Hr(s)+.2&&r<Sn[1]-.2&&s>.65&&s<5.05}const yn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],k5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],sl=t=>ud.find(o=>o.id===t),H0=sl("north-pool-gateway-patio"),un=sl("north-pool-gateway-planter"),$n=sl("north-pool-gateway-west-bed"),Mo=H0.rise,Ul=H0.face.thickness,Bc=t=>(t.face.height??t.rise)+t.face.coping.height,Z1=Dr.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,z1=t=>Bo(t.outline)>0?1:-1,K1=(t,o)=>$i(t,o),as=pd(H0)[0],jo=s0(as.foot,as.up),As={r:.14,across:as.width/2+.14,front:-.06,back:as.run+.05},q1=H0.insetSteps[0],_n=K1(H0,q1.edge),Fs={...q1,run:(q1.risers-1)*q1.tread,width:_n.length},Ir=s0([(_n.a[0]+_n.b[0])/2-_n.n[0]*Fs.run,(_n.a[1]+_n.b[1])/2-_n.n[1]*Fs.run],_n.n);function Z2(t){const o=[];let e=-2;for(const n of[...t.planting.edges].sort((r,s)=>r-s)){const r=K1(t,n);n!==e+1&&o.push([r.a]),o[o.length-1].push(r.b),e=n}return o}function D1(t,o){const e=n=>{const[r,s]=t[n],[a,d]=t[n+1],i=Math.hypot(a-r,d-s);return[-(d-s)/i,(a-r)/i]};return t.map(([n,r],s)=>{const a=e(Math.max(0,s-1)),d=e(Math.min(t.length-2,s)),i=[a[0]+d[0],a[1]+d[1]],p=o*2/Math.max(i[0]**2+i[1]**2,.8);return[n+i[0]*p,r+i[1]*p]})}const z5=Z2(H0).map(t=>{const{inset:o,depth:e}=H0.planting,n=z1(H0),r=.1,s=(p,u)=>{const m=Math.hypot(u[0]-p[0],u[1]-p[1]);return[p[0]+(u[0]-p[0])*r/m,p[1]+(u[1]-p[1])*r/m]},a=t[t.length-1];Math.hypot(a[0]-$n.outline[0][0],a[1]-$n.outline[0][1])<.002&&(t=[...t,$n.outline[1]]);const d=t.length,i=[s(t[0],t[1]),...t.slice(1,-1),s(t[d-1],t[d-2])];return[...D1(i,n*(o-e/2)),...D1(i,n*(o+e/2)).reverse()]}),Pi=go.furniture.filter(t=>t.id.startsWith("station-"));go.climbers.find(t=>t.id==="gateway-patio-climber");const Yr=.14,Ya={length:1.8,width:.9},S5=go.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),Ai=Yd.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=yn.find(a=>a.id===t.building).ring,e=o[t.edge],n=o[(t.edge+1)%o.length],r=s0(e,[n[0]-e[0],n[1]-e[1]]),s=Math.hypot(n[0]-e[0],n[1]-e[1]);return{p:e,q:n,frame:r,length:s,windows:t.parts.map(a=>({at:a.along,width:a.width??.95})),door:S5.find(a=>{const[d,i]=ve(r,...a.at);return Math.abs(i)<.1&&d>0&&d<s})}}),Ii=yn.find(t=>t.id==="6265201UF1366N_part1").ring,[,W1,$1]=Ii,lr=s0(W1,[$1[0]-W1[0],$1[1]-W1[1]]),P5={frame:lr,width:ve(lr,...$1)[0],depth:(ve(lr,...Ii[5])[1]+ve(lr,...Ii[6])[1])/2},K2=(t,o)=>Math.hypot(t[0]-W1[0],t[1]-W1[1])<.001&&Math.hypot(o[0]-$1[0],o[1]-$1[1])<.001,A5=H0.edges.flatMap((t,o)=>t.kind==="house"?[K1(H0,o)]:[]),J2=(t,o)=>K2(t,o)||A5.some(e=>Yn(...t,...e.a,...e.b)<.05&&Yn(...o,...e.a,...e.b)<.05),hr=[...H0.outline,...un.outline,...$n.outline,...Z1].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),nl=(t,o)=>t>hr[0]-.5&&t<hr[2]+.5&&o>hr[1]-.5&&o<hr[3]+.5,Ol=Math.min(...Z1.map(t=>t[0]))-.3,I5=(t,o)=>nl(t,o)&&(C0(t,o,H0.outline)||C0(t,o,un.outline)||C0(t,o,$n.outline)||C0(t,o,Z1)),Q2=(t,o)=>{const[e,n]=ve(Ir,t,o);return e>=0&&e<Fs.run&&Math.abs(n)<=Fs.width/2?e:void 0};function _5(t,o){if(!nl(t,o))return;const e=Q2(t,o);if(e!==void 0)return Mo*(Math.floor(e/Fs.tread)+1)/Fs.risers;if(!C0(t,o,H0.outline))return;const[n,r]=ve(jo,t,o);if(n>=0&&n<as.run&&Math.abs(r)<=as.width/2)return as.riser*(Math.floor(n/as.stair.tread+1e-9)+1);for(const{frame:s,door:a}of Ai)if(a!=null&&a.step){const[d,i]=ve(s,t,o),[p]=ve(s,...a.at);if(i>-.36-Yr&&Math.abs(d-p)<a.width/2+.1)return Mo+a.step}return Mo}const Ln=.2,G5=H0.edges.flatMap((t,o)=>{if(t.open||o===H0.openings[0].edge||o===q1.edge)return[];const{a:e,b:n,n:r}=K1(H0,o),s=t.kind==="house"?0:Ul/2;return[{a:[e[0]+r[0]*s,e[1]+r[1]*s],b:[n[0]+r[0]*s,n[1]+r[1]*s],r:(t.kind==="house"?.14+Yr:Ul/2)+Ln}]}),E5={a:pt(jo,As.front+As.r,As.across),b:pt(jo,As.back,As.across),r:As.r+Ln},T5=[...G5,E5],$c=(t,o,e,n)=>C0(t,o,e)||e.some((r,s)=>Yn(t,o,...r,...e[(s+1)%e.length])<n);function j5(t,o){if(!nl(t,o))return;const e=C0(t,o,H0.outline)||Q2(t,o)!==void 0;if($c(t,o,$n.outline,Ln)||$c(t,o,un.outline,Ln)||T5.some(n=>Yn(t,o,...n.a,...n.b)<n.r))return!1;if(!e)return q5(t,o)?!0:void 0;if(z5.some(n=>$c(t,o,n,Ln-.05)))return!1;for(const n of Pi){const[r,s]=ve(s0(n.at,th(n.turn??0)),t,o);if(n.kind==="dining-set"){if(Math.abs(r)<Ya.length/2+.1+Ln&&Math.abs(s)<Ya.width/2+.6+Ln)return!1}else if(Math.hypot(r,s)<.28+Ln)return!1}return!0}const th=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],Hl=K1(un,35),q5=(t,o)=>C0(t,o,Z1)&&Yn(t,o,...Hl.a,...Hl.b)>1.2,dn=.5,ra=6.19;function D5(t,o){const e=[],n=([G,T],R)=>[G,R,T],r=(G,T,R)=>n(pt(t,G,T),R),s=(G,T,R)=>n(pt(o,G,T),R),a=Ks.steps.width/2,d=Ks.steps.risers[0],i=Ks.steps.end,p=Va.planter.ring,u=p.reduce((G,T,R)=>T[1]>p[G][1]?R:G,0),m=p.slice(u+1).map(G=>n(G,0)),l=m[0],c=m[m.length-1],f=r(d,-a,0),v=r(i,-a,dn),h=r(ra,-a,dn),x=r(ra,a,dn),b=s(I0.end,I0.across[1],dn),M=s(I0.end,1.05,dn),S=[-139.4,dn,99.8],k=[-141.1,0,99.8],z=r(ra+1.6,-a,0),g=(G,T,R,q)=>e.push([G,T,R],[G,R,q]);g(f,v,S,c);for(let G=1;G<m.length;G++)e.push([m[G],S,m[G-1]]);e.push([l,S,M]),g(v,h,k,S),e.push([h,z,k],[k,M,S]);const w=n(Js(po,-1),R0(po)),P=34.18,A=n(Js(P,-1),R0(P)),E=n(Js(P,-1.45),0);e.push([k,w,M],[k,E,w],[w,E,A]),g(l,M,b,s(.62,I0.across[1],0));const j=r(i,a,dn),I=r(ra,1.6,0);g(v,j,x,h),g(h,x,r(ra+1.6,a,0),z),g(j,x,I,r(d,a,0)),e.push([x,I,r(ra+1.6,a,0)]);const _=e.map(([G,T,R])=>{const q=T[0]-G[0],W=T[2]-G[2],C=R[0]-G[0],F=R[2]-G[2],B=q*F-W*C,V=T[1]-G[1],N=R[1]-G[1],H=(W*N-V*F)/B,X=(V*C-q*N)/B,ht=Math.hypot(H,1,X),bt=[H/ht,1/ht,X/ht];return{a:G,b:T,c:R,dx:q,dz:W,ex:C,ez:F,det:B,normal:bt}});return{height(G,T){if(!(G<-146||G>-135||T<87||T>102))for(const{a:R,b:q,c:W,dx:C,dz:F,ex:B,ez:V,det:N}of _){const H=((G-R[0])*V-(T-R[2])*B)/N,X=((T-R[2])*C-(G-R[0])*F)/N;if(H>=-1e-8&&X>=-1e-8&&H+X<=1+1e-8)return(1-H-X)*R[1]+H*q[1]+X*W[1]}},draw(G){for(const{a:T,b:R,c:q,det:W,normal:C}of _){const F=B=>G.vertex(B,C,B[0],B[2]);G.tri(F(T),F(W<0?R:q),F(W<0?q:R))}}}}const W5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],L5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],al=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],R5=k5;function Yl(t){const[o,e,n,r]=Ui(t);return(s,a,d=0)=>{if(s<o-d||s>n+d||a<e-d||a>r+d)return!1;if(C0(s,a,t))return!0;if(d>0){for(let i=0,p=t.length-1;i<t.length;p=i++)if(Yn(s,a,...t[p],...t[i])<d)return!0}return!1}}function eh(t){const o=t.water,e=Kn.area(o.map(([r,s])=>new D0(r,s)));if(!Number.isFinite(e)||!e||o.some(([r,s],a)=>{const[d,i]=o[(a+1)%o.length],[p,u]=o[(a+2)%o.length];return d===r&&i===s||p===r&&u===s}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:Yl(n),apron:Yl(t.deck)}}const Mn=eh({id:"north",centre:[-176.66,20.09],water:R5,deck:W5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),wc=eh({id:"middle",centre:[-128.57,91.95],water:L5,deck:al,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),C5=Mn.wet,F5=wc.wet;function Xr(t,o){return Mn.apron(t,o)||wc.apron(t,o)}function oh(t){function o(n,r){t.beginPath();for(const[s,a]of n)t.lineTo(s,a);t.closePath(),t.fillStyle=r,t.fill()}function e(n,r){t.strokeStyle=r,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function N5(t,{deck:o,water:e}){t.save();const{draw:n,edge:r}=oh(t);n(o,"#00ff00"),r(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let s=0;s<8;s++)r(.72+s*.03,"#00000e");t.restore()}let Uc;const sh=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function nh(){if(Uc)return Uc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:r}=oh(o);for(const[a,d,i,p]of[[0,-189,8,Mn],[1024,-141,80,wc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-d*e,-i*e),o.lineJoin="round",!a){const u=Dr.surfaces.find(m=>m.id==="north-pool-lawn");n(u.outline,"#004000");for(const m of Dr.surfaces)if(m.finish==="crazy-paving"){m.outline&&n(m.outline,"#400000");for(const l of m.lines??[]){o.beginPath();for(const[c,f]of l)o.lineTo(c,f);r(m.width,"#400000")}}}N5(o,p),o.restore()}const s=new Y1(t);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=F1,Uc=s,s}const[Oc,Xl]=lo.gateway.points,S1=s0(lo.lane.from,[lo.lane.to[0]-lo.lane.from[0],lo.lane.to[1]-lo.lane.from[1]]),L1=s0(Oc,[Xl[0]-Oc[0],Xl[1]-Oc[1]]),ah=-ve(L1,S1.ox,S1.oz)[1]/(L1.cx*S1.ax+L1.cz*S1.az),qe=s0(pt(S1,ah,0),[L1.cx,L1.cz]),p0=s0(zo.foot,[zo.toward[0]-zo.foot[0],zo.toward[1]-zo.foot[1]]),y0=.6,No=zo.end,Ho=zo.risers,{foot:Hc,toward:Zl}=Ks.steps,J1=s0(Hc,[Zl[0]-Hc[0],Zl[1]-Hc[1]]),wo=s0(Ma.axis.origin,Ma.axis.along),Zr={id:"elena-south",name:"Calle Elena (south)",pts:G2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},vs=s0(I0.foot,[I0.toward[0]-I0.foot[0],I0.toward[1]-I0.foot[1]]),rh=D5(J1,vs),rl=15.8,n1=[-154.45,99.4],Kr=pt(vs,rl,0),J0=s0(n1,[Kr[0]-n1[0],Kr[1]-n1[1]]),rs=Math.hypot(Kr[0]-n1[0],Kr[1]-n1[1]),ch={id:"eva-west",name:"Calle Eva",pts:[Zr.pts[Zr.pts.length-1],I0.foot,pt(vs,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},ih={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],n1],hw:.85,front:2.3,walk:[0,99],kind:2},ms=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[lo.lane.from,lo.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Zr,ih,ch],ke=s0(ao.frame.origin,ao.frame.along),fs=ao.frame.length,n0=ao.frame.halfWidth,$e=ao.level.rise,xn=$e+2.65,Ps=.087,U1=.94,za=.94,c1=ao.doors.map(t=>{const o=Math.max(t.along,ao.level.rampLength+za+.26+t.width/2),e=t.width/2+.26+za/2;return{...t,along:o,bays:[o-e,o+e]}});function _i(t,o,e=0){return Math.abs(o)<=n0+U1-e&&c1.some(n=>n.side*o>0&&n.bays.some(r=>Math.abs(r-t)<za/2-e))}const dr=w1.points.map(([t,o])=>ve(ke,t,o)),Q0={a0:fs,a1:(dr[0][0]+dr[1][0])/2,hw:Math.abs(dr[0][1]-dr[1][1])/2},V5={a0:-1.6},So={a0:Q0.a1,a1:Q0.a1+5,hw:1.7,path:.95},uo=s0([-170.75,68.45],[.3,.954]),Ss=1.15,cs=7.4,W0=1.45,Ts=y0+2.85,Gi=[-176.66,20.09],Ei=[-128.57,91.95],B5=-.16,v0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Oo=[{id:"walk-apron",f:ke,a0:V5.a0,a1:.02,c0:-n0,c1:n0,kind:1,y:0},{id:"walkway",f:ke,a0:0,a1:fs,c0:-n0,c1:n0,kind:2,y:$e},{id:"walk-court",f:ke,a0:Q0.a0,a1:Q0.a1,c0:-Q0.hw,c1:Q0.hw,kind:2,y:$e},{id:"miguel",f:uo,a0:0,a1:cs,c0:-W0,c1:W0,kind:2,y:y0},{id:"junction",f:s0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:ke,a0:So.a0,a1:So.a1-.5,c0:-.95,c1:So.path,kind:1,y:$e},{id:"miguel-return",f:J0,a0:-.25,a1:rs,c0:-1.27,c1:1.27,kind:2,y:y0}];function $5(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:r}=ao.level;return o>e[0]?Math.min(1,t/n)*$e:$e*r.filter(s=>t>=s).length/r.length}function U5(t,o){return t<0?0:t>=I0.end?.5+(y0-.5)*Math.min(1,(t-I0.end)/(rl-I0.end)):o>=I0.across[0]&&o<=I0.across[1]?.5*I0.risers.filter(e=>t>=e).length/I0.risers.length:.5*t/I0.end}function cl(t,o){const e=_5(t,o);if(e!==void 0)return e;const n=M3(t,o);if(n!==void 0)return n;const r=r3(t,o);if(r!==void 0)return r;const s=A3(t,o);if(s!==void 0)return s;const a=y5(t,o);if(a!==void 0)return a;const[d,i]=ve(ke,t,o);if(d>=0&&d<=fs&&Math.abs(i)<=n0)return $5(d,i);if(_i(d,i))return $e+Ps;if(d>fs&&d<=Q0.a1&&Math.abs(i)<=Q0.hw||d>Q0.a1&&d<=So.a1+.3&&Math.abs(i)<=So.hw+.3)return $e;const[p,u]=ve(J1,t,o);if(p>=0&&p<=Ks.steps.end&&Math.abs(u)<=Ks.steps.width/2)return dn*Ks.steps.risers.filter(S=>p>=S).length/Ks.steps.count;const m=rh.height(t,o);if(m!==void 0)return m;const[l,c]=ve(p0,t,o);if(l>0&&Math.abs(c)<2.2)return l>=No?y0:c>=zo.across[0]?y0*Ho.filter(S=>l>=S).length/Ho.length:y0*l/No;const[f,v]=ve(vs,t,o);if(f>=0&&f<rl+1.1&&Math.abs(v)<1.1)return U5(f,v);const[h,x]=ve(J0,t,o);if(h>-.5&&h<=rs&&Math.abs(x)<1.4)return y0;const[b,M]=ve(uo,t,o);return b>-1&&b<cs+1&&Math.abs(M)<2||kn(ih,t,o).d<2?y0:0}function kn(t,o,e){let n={d:1/0,s:0,side:0},r=0;for(let s=0;s+1<t.pts.length;s++){const a=t.pts[s],d=t.pts[s+1],i=d[0]-a[0],p=d[1]-a[1],u=Math.hypot(i,p);let m=((o-a[0])*i+(e-a[1])*p)/(u*u);m=Math.max(0,Math.min(1,m));const l=a[0]+i*m,c=a[1]+p*m,f=Math.hypot(o-l,e-c);f<n.d&&(n={d:f,s:r+m*u,side:Math.sign(i*(e-a[1])-p*(o-a[0]))}),r+=u}return n}function os(t,o,e,n=0){const[r,s]=ve(t.f,o,e);return r>=t.a0-n&&r<=t.a1+n&&s>=t.c0-n&&s<=t.c1+n}function E0(t,o,e,n,r){return[pt(t,o,n),pt(t,e,n),pt(t,e,r),pt(t,o,r)]}function O5(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const r=t.pts[n],s=t.pts[n+1],a=s[0]-r[0],d=s[1]-r[1],i=Math.hypot(a,d),p=a/i,u=d/i,m=-u*o,l=p*o,c=.02;if(e.push([[r[0]-p*c+m,r[1]-u*c+l],[s[0]+p*c+m,s[1]+u*c+l],[s[0]+p*c-m,s[1]+u*c-l],[r[0]-p*c-m,r[1]-u*c-l]]),n>0){const f=[];for(let v=0;v<16;v++){const h=v/16*Math.PI*2;f.push([r[0]+Math.cos(h)*o,r[1]+Math.sin(h)*o])}e.push(f)}}return e}function Vo(t,o,e,n){const r=o.map(([s,a,d])=>[s,n??a-e,d]);if(r.some((s,a)=>!(s[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(r[3],r[2],r[1],r[0]);for(let s=0;s<4;s++){const a=(s+1)%4;t.quad(r[s],r[a],o[a],o[s])}}function i1(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let m=1;m<=e;m++){const l=o[m-1],c=o[m];for(let f=0;f<4;f++){const v=(f+1)%4;t.quad(l[f],l[v],c[v],c[f])}}const[n,r,s,a]=o[0];t.quad(a,s,r,n);const[d,i,p,u]=o[e];t.quad(d,i,p,u)}function Sa(t,o){i1(t,o.map(({left:e,right:n,base:r,top:s})=>{if(!(s>r)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],r,e[1]],[e[0],s,e[1]],[n[0],s,n[1]],[n[0],r,n[1]]]}))}function oo(t,o,e,n,r,s=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[r,...s].map((m,l)=>{const c=m[0],f=m.at(-1);f&&c[0]===f[0]&&c[1]===f[1]&&(m=m.slice(0,-1));const v=Bo(m);if(!v)throw Error("Empty wall contour");return v>0==(l===0)?m:[...m].reverse()}),d=([m,l],c)=>{const[f,v]=pt(o,m,c);return[f,l,v]},i=a.map(m=>m.map(([l,c])=>new D0(l,c))),p=Kn.triangulateShape(i[0],i.slice(1)),u=a.flat();for(const m of[-1,1]){const l=t.vertexCount,c=[o.cx*m,0,o.cz*m];for(const f of u)t.vertex(d(f,m<0?e:n),c,...f);for(const[f,v,h]of p)m>0?t.tri(l+f,l+v,l+h):t.tri(l+f,l+h,l+v)}for(const m of a)m.forEach((l,c)=>{const f=m[(c+1)%m.length];t.quad(d(l,e),d(f,e),d(f,n),d(l,n))})}const H5=()=>Ve({key:"eva-mat",surface:`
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
}`}),Y5=()=>Ve({key:"eva-cover",surface:`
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
}`});function lh(t,o,e){const n=Yt(2708),r=t(Ve({key:"eva-leaf",params:{side:qo},translucency:!0,surface:`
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
}`})),s=t(o.bark),a=new rt(0,1,0),d=w=>w.toArray();function i(w,P,A,E=A*.65){E=Math.max(E,.0035);const j=P.clone().sub(w).normalize(),I=j.clone().cross(Math.abs(j.y)>.96?new rt(1,0,0):a).normalize(),_=j.clone().cross(I),G=A>.036?8:3;let T=w.clone().addScaledVector(I,A),R=P.clone().addScaledVector(I,E);for(let q=1;q<=G;q++){const W=Math.PI*2*q/G,C=I.clone().multiplyScalar(Math.cos(W)).addScaledVector(_,Math.sin(W)),F=w.clone().addScaledVector(C,A),B=P.clone().addScaledVector(C,E);s.quad(d(T),d(F),d(B),d(R)),A>.024&&(s.quad(d(w),d(F),d(F),d(T)),s.quad(d(P),d(R),d(R),d(B))),T=F,R=B}}function p(w,P,A,E,j,I=0,_=n,G=1){if(A<.001)return;const T=Math.cos(P),R=Math.sin(P),q=w.clone().add(new rt(T*A,E,R*A*G)),W=w.clone().lerp(q,.49);W.y+=A*.21,r.seed=I+_();for(const C of[-1,1]){const F=W.clone().add(new rt(R*j*C,-j*.38,-T*j*C*G)),B=w.clone().lerp(q,.81).add(new rt(R*j*C*.66,A*.08,-T*j*C*G*.66));r.quadUV(d(w),d(F),d(B),d(q),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function u(w,P,A,E=0,j=1){const I=n()*6;for(let _=0;_<A;_++){const G=P*(.51+.6*n());p(w,I+_*2.4,G,G*(n()*1.9-.96),G*(E?.43:.24),E,n,j)}}function m(w,P,A,E,j=0){const I=s.idx.length,_=r.idx.length;for(let G=0;G<E*(.55+e*.45);G++){const T=G*2.4,R=A*Math.sqrt(n()),q=w.clone().add(new rt(Math.cos(T)*R,P*(.5+n()*.51),Math.sin(T)*R));i(w,q,.009,.003);for(let W=1;W<=3;W++)u(w.clone().lerp(q,W/3),.089+A*.13,6);j&&n()<.23&&u(q,.048,7,j)}w.x>r1-A-.12&&w.x<Sn[1]+A+.12&&w.z>1&&(s.idx.length=I,r.idx.length=_)}for(const[w,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=w;A<P;A+=.14)m(new rt(A,R0(A)+.05,1.31),.35+n()*.059,.137,9);for(let A=w+.51;A<P;A+=1.26+n()*.75)m(new rt(A,R0(A)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[w,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=w;A<P;A+=.26)m(new rt(A,w>32?.66:R0(w)+.26,w>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function l(w,P,A,E,j){const I=w.clone().add(new rt(Math.cos(P)*A,A*(.31+n()),Math.sin(P)*A));if(w.x<22?(E===3&&(I.y+=.76*A),I.z=Math.max(-1.24,Math.min(I.y<2.98?-.99:.72,I.z))):I.z=Math.max(-3.19,Math.min(-2.28,I.z)),j>.035){const _=w.clone().lerp(I,.43);_.y-=.09*A,_.x+=.11*A*Math.sin(P),i(w,_,j,j*.83),i(_,I,j*.83,j*.64)}else i(w,I,j,j*.64);if(E)for(let _=0;_<3;_++)l(I,P+_*2.1+n(),A*.66,E-1,j*.56);else{const _=w.x<22?.315:.263;for(let G=0;G<4;G++)u(w.clone().lerp(I,.25*(G+1)),_,9)}}const c=new rt(31.47,.82,-3.05),f=t(o.pot);for(let w=0;w<20;w++){const P=(A,E,j)=>[c.x+Math.cos(A*Math.PI/10)*E,j,c.z+Math.sin(A*Math.PI/10)*E];f.quad(P(w,.18,.82),P(w,.265,1.24),P(w+1,.265,1.24),P(w+1,.18,.82)),f.quad(P(w,.27,1.19),P(w,.27,1.26),P(w+1,.27,1.26),P(w+1,.27,1.19)),t(o.soil).quad(P(w,0,1.24),P(w+1,.27,1.24),P(w+1,.27,1.24),P(w,.27,1.24))}const v=new rt(31.31,2.14,-2.91);i(c,v,.042);for(let w=0;w<8;w++)l(v,w*2.4,.23+.03*w,1,.018);m(new rt(31.47,1.21,-3.05),.32,.21,14);const h=new rt(17.34,.87,-1.31),x=new rt(17.04,2.73,-1.03),b=new rt(17.37,1.63,-1.26),M=[[h,.135],[h.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(x,.22),.099],[x,.078]];for(let w=0;w<12;w++){let P=function(A,E){const[j,I]=M[A],_=E*Math.PI/6;return d(j.clone().add(new rt(Math.cos(_)*I,0,Math.sin(_)*I)))};for(let A=1;A<M.length;A++)s.quad(P(A-1,w),P(A,w),P(A,w+1),P(A-1,w+1));s.quad(d(x),P(4,w+1),P(4,w+1),P(4,w))}for(const w of[-1,1]){const P=b.clone().lerp(x,w<0?.39:.68),A=P.clone().add(new rt(w*.24,.32,.055)),E=A.clone().add(new rt(w*.46,.43,.19));i(P,A,.069,.054),i(A,E,.057,.039),l(E,w<0?2.7:.31,.58,2,.039)}for(let w=0;w<12;w++)l(x,w*2.4,.32+n()*.2,2,.028);for(let w=0;w<6;w++)l(x,w*1.04,.73+n()*.36,3,.081);for(let w=0;w<5;w++){const P=new rt(8.97+n()*.77,.83,-2.98+n()*.5),A=P.clone().add(new rt(n()*.48-.24,1.1+n(),n()*.54-.27));i(P,A,.094,.063);for(let E=0;E<9;E++){const j=.5+w*.82+E*Math.PI+.24*n(),I=A.clone().add(new rt(Math.cos(j)*n()*.83,.32+n()*.76,Math.sin(j)*n()*.87));i(A,I,.03,.015);const _=.29+n()*.73,G=.53+n()*.91,T=.213+n()*.14;r.seed=.18+n()*.77;const R=Math.cos(j),q=Math.sin(j);for(const W of[-1,1]){let C=I,F=I.clone().add(new rt(q*.005*W,0,-R*.005*W));for(let B=1;B<=9;B++){const V=B/9,N=T*Math.pow(Math.sin(Math.PI*V),.56),H=.24*Math.sin(V*Math.PI),X=I.clone().add(new rt(R*_*V,G*V+H,q*_*V)),ht=X.clone().add(new rt(q*N*W,-N*(.35+.27*Math.sin(V*11+w)),-R*N*W)),bt=(B-1)/9;if(B===1||B===9||(E+3*w+B*2+W)%13!==0)r.quadUV(d(C),d(X),d(ht),d(F),[.5,bt],[.5,V],[.5+.5*W,V],[.5+.5*W,bt]);else{const Dt=F.clone().lerp(ht,.8);r.quadUV(d(C),d(X),d(Dt),d(F),[.5,bt],[.5,V],[.5+.5*W,V],[.5+.5*W,bt])}C=X,F=ht}}}}const S=Yt(2706);function k(w){let P=w;const A=3+Math.floor(S()*5);for(let E=0;E<A;E++){const j=P.clone().add(new rt(S()*.13-.065,-.108,-.027));i(P,j,.008,.006);for(let I=0;I<6;I++){const _=.086+S()*.105;p(j,I*2.4+E,_,_*(S()-.72),_*.32,0,S)}P=j}}function z(w,P,A,E,j=1){const I=(G,T,R,q=0)=>u(G,T,R,q,j),_=w.clone().lerp(P,.68);w.x>33&&_.set(34.25,2.98,-2.12),_.x-=.16,i(w,_,.032),i(_,P,.024);for(let G=0;G<6;G++){const T=.28+.12*G,R=w.clone().lerp(_,T),q=G%2?1:-1,W=R.clone().add(new rt((.09+n()*.21)*q,.21+n()*.19,(w.z>0?-.06:.06)*j));for(let C=1;C<=3;C++){const F=R.clone().lerp(W,C/4),B=F.clone().add(new rt(q*(.06+.17*n()),n()*.29-.095,(w.z>0?-1:1)*.085*j));i(F,B,.005,.002),I(B,.165,6),E&&G>2&&n()<.42&&I(B,.065,6,E)}i(R,W,.009),I(W,.177,9),I(R,.126,6)}for(const G of[-1,1]){let T=P;for(let R=1;R<=12;R++){const q=P.clone().addScaledVector(A,R*G/12);q.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+w.x)-.095*n(),i(T,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&R%2===0&&k(q);for(let W=0;W<6;W++){const C=q.clone().add(new rt(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*j));i(q,C,.004),I(C,.194,8),I(q.clone().lerp(C,.49),.154,5),E&&n()<.71&&I(C,.099,9,E)}T=q}}}for(const[w,P,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])z(new rt(w,R0(w),P),new rt(w,R0(w)+2.06,P-.04),new rt(w===16.63?1.34:w===22?1.02:1.81,0,0),A);z(new rt(27.6,.94,.94),new rt(27.6,2.78,.935),new rt(.78,0,0),1,.165),z(new rt(28.87,.86,-1.22),new rt(28.68,3.68,-1.19),new rt(1.49,0,0),1),z(new rt(33.73,.66,-2.05),new rt(34.33,3.38,-.89),new rt(0,0,1.32),1),z(new rt(11.27,.77,-5.43),new rt(11.24,2.67,-4.58),new rt(0,0,1.68),1),z(new rt(24.05,.63,1.69),new rt(24.09,2.74,2.16),new rt(0,0,.94),1);for(let w=32.2;w<34.1;w+=.13){const P=new rt(w,.68,-2.03);for(let A=0;A<13;A++)p(P,A*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let w=16.58;w<20.63;w+=.3){const P=new rt(w,R0(16.3)+.295,-1.13);for(let A=0;A<9;A++)p(P,A*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const w of[18.52,20.86]){const P=new rt(w,.65,4.1);i(P,P.clone().addScaledVector(a,2.54),.048);for(let A=0;A<10;A++)m(P.clone().addScaledVector(a,.236*A),.36,A>7?.12:.23,13)}const g=new rt(17.86,3.17,3.82);i(new rt(18,.65,3.82),g,.103,.082);for(let w=0;w<14;w++){const P=w*2.4,A=Math.cos(P),E=Math.sin(P);let j=g;for(let I=1;I<=17;I++){const _=I/17,G=g.clone().add(new rt(A*_*1.43,2.37*_-(1.1+w*.128)*_*_,E*_*1.43));i(j,G,.013*(1-_*.8));for(const T of[-1,1])p(G,P+T*1.24,.38*Math.sin(Math.PI*_)+.04,-.215*_,.032);j=G}}for(const w of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])m(new rt(w,R0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const w of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)m(new rt(w,R0(w)+.05,1.47+P*.125),.25+n()*.13,.092,7)}const X5=`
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
`,[Z5,fr]=o1,K5=`
  vec2 offsetMP=wp.xz-vec2(${ue(qn.ox)},${ue(qn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${ue(qn.ax)},${ue(qn.az)})),
               dot(offsetMP,vec2(${ue(qn.cx)},${ue(qn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${ue(Ka.paving.along[0])} && mp.x<${ue(o1[0].a)} &&
       mp.y>=${ue(Ka.paving.across[0])} && mp.y<=${ue(Ka.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${o1.map(({a:t,b:o,l:e,r:n,t:r,s})=>`
    if(mp.x>=${ue(t)} && mp.x<${ue(o)}) bounds=mix(vec2(${ue(e)},${ue(r)}),vec2(${ue(n)},${ue(s)}),(mp.x-${ue(t)})/${ue(o-t)});`).join("")}
    bool apron=mp.x>=${ue(Nc.along[0])} && mp.x<${ue(Nc.along[1])} && mp.y<${ue(Nc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${ue(zi.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${ue(fr.a)} && mp.x<${ue(fr.b)})
        right=mix(${ue(Z5.s)},right,smoothstep(${ue(fr.a)},${ue(fr.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${ue(zi.columns)}*pitch/(right-bounds.x),mp.x-${ue(o1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function Yc(t){return t.slice(1).reduce((o,[e,n],r)=>{const[s,a]=t[r];return`(${o} + ${ue(+(e-s).toFixed(4))} * westRamp(${ue(a)},${ue(n)},p.y))`},ue(t[0][0]))}const R1=H1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),hh=Dr.surfaces.find(t=>t.id==="north-pool-lawn-path"),J5=hh.lines[0].slice(7,17),Xc=R1.slice(1).map(([t,o],e)=>{const n=t-R1[e][0],r=o-R1[e][1],s=Math.hypot(n,r);return[-r/s,n/s]}),Q5=R1.map(([t,o],e)=>{const[n,r]=Xc[Math.max(0,e-1)],[s,a]=Xc[Math.min(e,Xc.length-1)],d=hh.width/(1+n*s+r*a);return[t+d*(n+s),o+d*(r+a)]}),tf=new ls(ke.ox,ke.oz,ke.ax,ke.az),dh=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Kl(t=new ge(1,1,1),o="stucco"){return Ve({key:o,uniforms:{uTint:{value:t},uWalkF:{value:tf}},surface:dh+`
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
}`})}const fh=`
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
`;function ef(){const{risers:t,stepAcross:o}=ao.level;return Ve({key:"painted",surface:dh+fh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${ue(p0.ax)},${ue(p0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${ue(p0.ox)},${ue(p0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${ue(Ho[0])} : (course < 1.5 ? ${ue(Ho[1])} : ${ue(Ho[2])});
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

  vec2 axis = vec2(${ue(ke.ax)},${ue(ke.az)});
  vec2 rel = wp.xz - vec2(${ue(ke.ox)},${ue(ke.oz)});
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
  float pitch = ${ue(t[1]-t[0])};
  float rise = ${ue($e/t.length)};
  float indexStep = floor((along - ${ue(t[0])}) / pitch + .5);
  float lip = along - (${ue(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${ue(t.length)}
      && across > ${ue(o[0])} && across < ${ue(o[1])}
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
}`})}const ph=`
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
    vec2 lo = vec2(${ue(ao.pebbleMat.along[0])},${ue(ao.pebbleMat.across[0])});
    vec2 hi = vec2(${ue(ao.pebbleMat.along[1])},${ue(ao.pebbleMat.across[1])});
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
      if (cell.x >= floor(${ue(ao.frame.length)}/.06)) {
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
`;function of(t){const o=go.hatches.find(s=>s.id==="np-east-deck-hatch"),n=Mn.ladders.flatMap(([s,a])=>[s,a]).map(s=>`vec2(${s.map(ue).join(",")})`).join(","),r=Re.degToRad(o.turn);return Ve({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:nh()}},surface:ph+C2+pc+`
uniform vec4 uLaneA[${no.segments}]; uniform vec4 uLaneB[${no.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${no.rectangles}]; uniform vec4 uRectB[${no.rectangles}]; uniform vec4 uRectC[${no.rectangles}];
uniform vec4 uMatA[${no.mats}];
${sh}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${ue(ke.ox)},${ue(ke.oz)})) < 0.01;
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
    float pathX = ${Yc(J5)};
    float vergeX = ${Yc(Q5)};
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
    kind=eva.x<${ue(T0.ramp.end)} && eva.y>=${ue(T0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${ue(T0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${ue(ns.miguelInset)};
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
    float pitch = upperEva ? ${ue(T0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${ue(ns.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${ue(ns.aggregate)} : 0.115;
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
      vec2 q = p-vec2(${o.at.map(ue).join(",")});
      vec2 cs = vec2(${ue(Math.cos(r))},${ue(Math.sin(r))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(ue).join(",")});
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
  ${X5}
  ${K5}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function sf(t="terracotta"){const o=O0.steps.map(({front:e,back:n,width:r,top:s})=>`vec4(${[e,n,r,s].map(ue).join(",")})`);return Ve({key:t,surface:ph+`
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
    vec2 d = wp.xz-vec2(${O0.origin.map(ue).join(",")});
    vec2 along = vec2(${O0.along.map(ue).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${ue(O0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${ue(O0.tile)}+.5);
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
}`})}function nf(){return Ve({key:"rubber",surface:`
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
  if (local.x>=-.001 && local.x<${ue(ao.level.rampLength)}+.001 &&
      local.y>=${ue(ao.level.rampAcross[0])}-.001 && local.y<=${ue(n0)}+.001) {
    vec2 ramp=vec2(local.x*1.029,local.y-${ue(ao.level.rampAcross[0])});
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
}`})}function af(){return Ve({key:"roof",surface:`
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
}`})}function pr(t=new ge(.28,.14,.07),o="timber"){return Ve({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${ue($e+Ps)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${ue($e+Ps)};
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
    float bottom = ${ue($e+Ps)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Ti(t,o){return Ve({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function rf(){return Ve({key:"glass",physical:!0,surface:`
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
}`})}function cf(){const t=Ve({key:"awning",surface:`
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
}`});return t.side=qo,t}function Zc(t="leaves",o=.55){const e=Ve({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=qo,e}function Jr(t=new ge(.2,.15,.11),o="bark"){return Ve({key:o,uniforms:{uBark:{value:t}},surface:`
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
}`})}function lf(){return Ve({key:"pot",surface:`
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
}`})}function Qr(t=null,o=new ge(.78,.78,.74),e="ceramic"){return Ve({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function hf(){return Ve({key:"coping",surface:`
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
}`})}function df(){return Ve({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function ff(){return Ve({key:"foliagecore",surface:`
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
}`})}function pf(){return Ve({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function uf({id:t,centre:o,depths:e,steps:n}){function r(d,i,p){const[u,m,l]=Mn.ladders[d],c=(f,v)=>`vec2(${f.toFixed(5)},${v.toFixed(5)})`;return{centre:c(l[0]+i,l[1]+p),halfSpan:c((m[0]-u[0])/2,(m[1]-u[1])/2)}}const s=r(0,-.00127,-.05865),a=r(1,-.02705,-.05985);return Ve({key:"water",uniforms:{uNorthPool:{value:t==="north"?1:0},uBasin:{value:new ls(...o,...e)},uFlight:{value:n?new ls(...n.start,...n.forward):new ls},uBend:{value:new rt(...(n==null?void 0:n.bend)??[0,0],n!=null&&n.bend?2:n?1:0)}},physical:!0,surface:`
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
}`})}function mf(){return Ve({key:"pooltile",physical:!0,surface:`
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
}`})}function Jl(t=6){return Ve({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function gf(){const t=Ve({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=qo,t}function Ea(t,o){return Ve({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function vf(){return Ve({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${ue(ke.ox)},${ue(ke.oz)});
  vec2 axis = vec2(${ue(ke.ax)},${ue(ke.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${ue(c1.find(t=>t.side>0).bays[1])}
                          : ${ue(c1.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${ue(n0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${ue($e+Ps+.019)}) < .002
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
}`})}function wf(){return Ve({key:"soilmound",surface:`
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
}`})}function xf(t,o,e){const n=t.painted,r=t.ironBlack,s=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),i1(o(n),Array.from({length:25},(u,m)=>{const l=-5.22+m*.052,c=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,c,l],[11.36,c,l],[11.36,2.69,l]]}));for(let u=0;u<12;u++){const m=-5.074+u*.079;e(s,11.51,11.55,m,m+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const u of[-5.66,-3.39]){e(n,11.65,11.78,u-.63,u+.63,4,5.92),e(s,11.63,11.66,u-.5,u+.5,4.1,5.72);for(let m=0;m<24;m++)e(s,11.592,11.633,u-.48,u+.48,4.11+m*.066,4.161+m*.066);e(n,11.55,11.79,u-.66,u+.66,5.73,5.85)}function a(u,m,l,c,f,v,h){const x=u-l/2,b=u+l/2,M=(z,g,w,P,A,E,j)=>e(z,g,w,m+(v>0?P:-A),m+(v>0?A:-P),c+E,c+j),S=h==="gate";S||M(t.glass,x,b,0,.035,0,f);for(const z of[x-.06,b])M(n,z,z+.06,-.012,S?.11:.122,-.04,f+.065);if(M(n,x-.09,b+.09,0,.11,f,f+.085),M(t.terracotta,x-.08,b+.08,0,.14,-.04,0),h==="grille"){for(let z=x;z<=b;z+=.106)M(r,z,z+.016,.118,.134,0,f);for(const z of[0,.19,f*.53,f-.18,f-.025])M(r,x,b,.104,.126,z,z+.024);for(const z of[x,b-.032])M(r,z,z+.032,.035,.14,0,f);M(s,u-.024,u+.024,.034,.06,0,f);return}const k=Math.ceil(l/.088);for(let z=0;z<k;z++){const g=x+z*l/k;M(z%5===1?t.timberBench:s,g,g+l/k-.003,.034,.063,.01,f)}for(const z of[x,u-.024,b-.048])M(s,z,z+.048,.06,.081,0,f);if(S){for(const z of[.01,f-.13])M(s,x,b,.064,.085,z,z+.112);M(t.brass,b-.14,b-.084,.064,.108,.89,1.04),M(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let z=.07;z<f-.06;z+=.06)M(s,x+.04,b-.04,.061,.09,z,z+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[u,m,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(u,m,l,1.58,1.55,1,"grille");for(const[u,m,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(u,m,l,4.19,1.56,1,"shutter");for(const[u,m]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(u,m,1.38,4.05,1.63,-1,"shutter");for(const[u,m,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,u,m,l-.22,l+.108,6.18,6.36),e(n,u,m,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const u of[11.87,12.91])e(s,u,u+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const u of[29.55,31.97]){const m=u<31;e(n,m?u-.03:32,m?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,m?u:32,m?29.68:u+.17,-1.86,-1.67,1.15,3.2),e(n,u-.03,u+.2,-1.9,-1.64,1.57,1.606)}i1(o(n),Array.from({length:43},(u,m)=>{const l=Math.cos(Math.PI*(1-m/42)),c=30.845+1.155*l,f=3.12-.63*(1-Math.sqrt(1-l*l));return[[c,f,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const u of[27.19,27.94])e(n,u,u+.06,.875,1.035,.42,.998);for(const[u,m]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,u,m,.947,1.08,.41,.91),e(n,u,m,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const u of[31.86,32.056])for(const m of[-1.44,-1.226])e(r,u,u+.02,m,m+.02,2.58,2.89);const d=Ti(new ge(.19,.082,.054),"eva-oxide");d.name="oxidised-iron";const i=Y5();i.name="cast-lid";const p=o(i);for(let u=0;u<48;u++){let m=function(f,v){const h=29.99+Math.cos(f)*.192;return[h,R0(h)+v,-.63+Math.sin(f)*.192]};const l=u*Math.PI/24,c=(u+1)*Math.PI/24;for(const f of[1,-1]){const v=f>0?.004:-.01,h=[0,f,0],x=p.vertex([29.99,R0(29.99)+v,-.63],h,0,0),b=M=>p.vertex(m(M,v),h,.192*Math.cos(M),.192*Math.sin(M));p.tri(x,b(f>0?c:l),b(f>0?l:c))}p.quad(m(l,-.01),m(l,.004),m(c,.004),m(c,-.01))}for(const[u,m,l]of[[0,9.79,-1.06],[0,r1,1.06],[Sn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=u;c<m;c+=.54){const f=Math.min(m,c+.54);e(n,c,f,l-.06,l+.06,.21,R0(c)+.114),e(n,c,f,l-.049,l+.049,R0(c)+.112,R0(c)+.124)}for(const u of[.45,26.08]){const m=R0(u);for(let l=0;l<57;l++)e(d,u-.055,u+.055,-1+l*.035,-.982+l*.035,m-.004,m+.007);for(const l of[u-.066,u+.055])e(d,l,l+.011,-1,1,m-.008,m+.008)}for(const[u,m,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=R0(u)+(u<4?.075:.007);e(d,u-l/2,u+l/2,m-l*.42,m+l*.42,c-.03,c),e(d,u-l*.46,u+l*.46,m-l*.38,m+l*.38,c,c+.004);for(let f=-5;f<=5;f++){const v=u+f*l*.075;e(d,v-.004,v+.004,m-l*.34,m+l*.34,c+.004,c+.006)}}for(const[u,m]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=R0(u),c=u===1.8?2.83:.61;if(e(t.ironGreen,u-.065,u+.065,m-.065,m+.065,l,l+c),e(t.lanternPane,u-.11,u+.11,m-.11,m+.11,l+c-.16,l+c+.042),e(r,u-.133,u+.133,m-.133,m+.133,l+c+.04,l+c+.086),c>1){for(let f=0;f<9;f++){const v=.18-.017*f;e(r,u-v,u+v,m-v,m+v,l+c+.086+f*.02,l+c+.106+f*.02)}e(t.steel,u-.16,u+.16,m-.02,m+.086,l+2.28,l+2.39)}}}const uh=()=>Ve({key:"eva-pressed-clay",surface:n3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${ue(T0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${ue(T0.face.porch)};
  bool tread=face==${ue(T0.face.tread)};
  float approach=smoothstep(${ue(T0.blendStart)},${ue(T0.end)},uv.x);
  float pitch=(porch||tread)?${ue(T0.porch.pitch)}:${ue(T0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${ue(T0.porch.halfJoint)}:mix(${ue(T0.clay.halfJoint)},${ue(T0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${ue(T0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),mh=()=>Ve({key:"eva-lime",surface:`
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
}`}),il=()=>Ve({key:"eva-earth",surface:`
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
}`});function bf(t,o=1,e=!0){const n=new _o;n.name="W2",n.position.set(yo.ox,0,yo.oz),n.rotation.y=Math.atan2(-yo.az,yo.ax);const r=uh(),s=mh(),a=il(),d=new Map;function i(g){return d.has(g)||d.set(g,new He),d.get(g)}function p(g,w,P,A,E,j,I){i(g).box(w,j,A,P,I,E)}function u(g,w,P,A,E,j=0,I=!1){const _=[w,...M1.filter(T=>T>w&&T<P),P];function G(T,R){return[T,R0(T)+j,R+(I?hs(T):0)]}for(let T=1;T<_.length;T++){const R=_[T-1],q=_[T];i(g).quadUV(G(R,A),G(R,E),G(q,E),G(q,A),[R,A],[R,E],[q,E],[q,A])}}let m=0;for(const g of T0.drains)u(r,m,g-T0.drainHalfWidth,-1,1),u(t.ironBlack,g-T0.drainHalfWidth,g+T0.drainHalfWidth,-1,1),m=g+T0.drainHalfWidth;u(r,m,po,-1,1,0,!0);const l=g=>{const[w,P]=ve(yo,...pt(vs,T0.ramp.end,-g));return[w,.5,P]};i(r).quadUV([po,R0(po),hs(po)-1],[po,R0(po),hs(po)+1],l(1.05),l(-1.05),[po,-1],[po,1],[po+T0.gate-T0.ramp.end,1.05],[po+T0.gate-T0.ramp.end,-1.05]),u(t.lawn,0,9.9,-6,-1,.07);for(const[g,w,P]of[[0,r1,3.6],[Sn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])u(a,g,w,1,P,.06);for(const[g,w,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){u(r,g,w,1,P);for(const A of[g-.11,w])p(s,A,A+.11,1.1,P,.25,R0(A)+.115)}u(r,20.78,23.61,-1.5,-1),u(r,11.45,16.3,-1.82,-1),u(r,9.9,11.45,-5.15,-1),p(s,9.79,9.9,-6,-1,.26,R0(9.9)+.12),u(a,9.9,11.45,-6,-5.15,.06),p(s,9.9,11.45,-5.25,-5.15,.26,.918),u(r,24.24,29.5,1,1.24),p(s,24.32,28.55,1.21,3.24,.3,.67);function c(g,w,P,A,E=2){p(s,g,w,P,A,0,R0((g+w)/2)+E)}c(2.9,3.12,3.6,10.1);for(const g of[6.5,10.84,15.19])c(g,g+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),p(t.timber,6.025,6.975,3.58,3.67,.73,2.69),p(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),p(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),p(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),p(s,11.92,12.94,-3.52,-1.8,2.91,6.45),p(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),p(s,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[g,w]of[[16.3,20.78],[23.61,29.54]]){p(t.painted,g,w,-1.5,-1,0,R0(g)+.29);const A=R0(g)+.29;p(a,g+.066,w-.066,-1.5+.01,-1.078,A,A+.022),p(s,g,w,-1.078,-.992,A,A+.067);for(const E of[g,w-.066])p(s,E,E+.066,-1.5,-1.078,A,A+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),p(s,29.68,32,-3.51,-1.8,3.13,6.31);function f(g,w,P,A,E,j,I=T0.face.tread){const _=i(t.terracotta),G=[[g,j,P],[g,j,A],[w,j,A],[w,j,P]],T=G.map(([q,,W])=>[q,E,W]);_.quad(T[3],T[2],T[1],T[0]);for(let q=0;q<4;q++){const W=(q+1)%4;_.quad(T[q],T[W],G[W],G[q])}const R=i(r);R.seed=I,R.quadUV([g,j,P],[g,j,A],[w,j,A],[w,j,P],[g,P],[g,A],[w,A],[w,P]),R.seed=T0.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,T0.face.porch),p(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),p(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const v=(g,w)=>[g,R0(g)+w,hs(g)-1],h=(g,w)=>[[30.82,w,-1.8],v(30.82,g),v(32,g),[32,w,-1.8]];Vo(i(t.painted),h(0,.805),0,.32);const x=H5();x.name="porch-mat",Vo(i(x),h(.015,.82),.015);for(const[g,w,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(j,I)=>[j,R0(j),I],E=j=>hs(j)-1;i(r).quadUV(A(g,P),A(g,E(g)),A(w,E(w)),A(w,P),[g,P-hs(g)],[g,-1],[w,-1],[w,P-hs(w)])}function b(g,w,P,A,E,j){const I=(_,G)=>[_,R0(_)+E,G];Vo(i(j),[I(g,A),I(g,hs(g)-1-P),I(w,hs(w)-1-P),I(w,A)],0,.25)}const M=34.18,S=(g,w)=>[g,R0(g)+.19,w];b(32.08,M-.08,0,-2.27,.17,s),Vo(i(a),[S(32.08,-2.27),S(32.08,hs(32.08)-1.081),S(M-.08,hs(M-.08)-1.081),S(M-.08,-2.27)],.02);for(const g of[32,M-.08])b(g,g+.08,0,-2.27,.24,s);const k=(g,w)=>[g,R0(g)+.24,hs(g)-1-w];Vo(i(s),[k(32.08,.081),k(32.08,0),k(M-.08,0),k(M-.08,.081)],.07),b(M,po,0,-1.96,.17,s),c(34.18,po,-2.32,-1.91,2.27);const z=po-32.94;i(s).obox(32.94+z/2,.85,.985,-.1724,z*1.024,1,0,2.78),u(r,29.5,po,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),p(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),i1(i(t.painted),Array.from({length:31},(g,w)=>{const P=24.82+w*.047,A=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,A,.98],[P,A,1.32],[P,2.66,1.32]]}));for(const g of[24.9,26.02])p(s,g,g+.11,.986,1.31,.32,2.69);for(const[g,w]of[[24.24,24.9],[26.13,28.42]])p(s,g,w,1.006,1.262,2.61,2.716);p(s,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),p(s,28.65,29.84,1.04,3.42,3.01,6.26),p(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),p(t.painted,28.65,29.84,.93,1.96,.45,.71),p(t.painted,28.65,29.84,1.22,1.96,.71,.87),p(s,28.42,28.65,1.04,3.43,.42,6.26),p(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),p(s,32.04,32.94,.46,3.42,2.7,6.26),p(t.terracotta,32.04,32.94,.43,.66,.4,.57),p(s,31.91,32.04,.46,1.02,.31,6.26),p(s,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),xf(t,i,p),e&&lh(i,t,o);for(const[g,w]of d){const P=new a0(w.build(),g);P.name=g===r?"W2-clay":g===s?"W2-lime":g===a?"W2-earth":"W2-"+(Object.keys(t).find(A=>t[A]===g)??(g.name||"leaves")),P.castShadow=P.receiveShadow=!0,n.add(P)}return n}function yf(t,o){const e=new _o;e.name="W2-planting",e.position.set(yo.ox,0,yo.oz),e.rotation.y=Math.atan2(-yo.az,yo.ax);const n=new Map;lh(a=>(n.has(a)||n.set(a,new He),n.get(a)),t,o);const r=new Set(Object.values(t)),s=Array.from(n,([a,d])=>{const i=new a0(d.build(),a);return i.name="W2-"+(Object.keys(t).find(p=>t[p]===a)??"leaves"),i.castShadow=i.receiveShadow=!0,e.add(i),i});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of s)a.geometry.dispose(),r.has(a.material)||a.material.dispose()},e}function Kc(t,o,e,n,r,s=r*.86){const[a,d]=pt(o,e,n);return{id:t,x:a,z:d,angle:Math.atan2(o.az,o.ax),along:r,across:s}}const{along:ur,across:mr}=ao.pebbleMat,gh={id:"B0",lanes:ms,rectangles:Oo,mats:[Kc("walkway",ke,(ur[0]+ur[1])/2,(mr[0]+mr[1])/2,(ur[1]-ur[0])/2,(mr[1]-mr[0])/2),Kc("inner",J0,4.85,0,.76),Kc("miguel",uo,4.9,0,.8)]};function Jc(t){return{value:new ls(t.ox,t.oz,t.ax,t.az)}}function Mf(t){const o=o5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Jc(vs),uSouth:Jc(wo),uGateway:Jc(qe),uDeck:{value:new ls(v0.x0,v0.x1,v0.z0,v0.z1)}}}function da(t,o){const e=t.map(r=>r[0]),n=t.map(r=>r[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function vh(t){return da(t.flatMap(({x0:o,x1:e,z0:n,z1:r})=>[[o,n],[e,r]]),0)}const Gn={cervantes:Ji(0),west:A0(2,0),eva:Js(0),east:Js(po),south:wn(0,0),alberto:A0(Oa,0)},ma=[{id:"B0",bounds:k1,joins:["cervantes","east","south","alberto"],surface:gh},{id:"E1",bounds:da([Gn.alberto,A0(e1,0)],6),joins:["alberto"]},{id:"W1",bounds:da([Gn.west,Gn.cervantes,A0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:da([ua(-2,-2),ua(-2,10.5),ua(53,-2),ua(53,10.5),Gn.west,Gn.eva],3),joins:["west","eva"]},{id:"W2",bounds:da([Gn.eva,Gn.east],4),joins:["eva","east"]},{id:"MP2",bounds:da(o1.flatMap(({a:t,b:o,l:e,r:n,t:r,s})=>[wn(t,e),wn(t,r),wn(o,n),wn(o,s)]),4),joins:["south"]}],P1=vh(ma.map(t=>t.bounds)),kf={x0:-245,x1:-75,z0:-35,z1:135},wh=vh([kf,j3,da([[P1.x0,P1.z0],[P1.x1,P1.z1]],12)]),zf=ma.flatMap(t=>t.surface?[t.surface]:[]);function Sf(t,o,e){const n=[{id:"W1",build:()=>b5(o,e)},{id:"W2",build:()=>yf(o,e)}],r=new Set(ma.map(a=>a.id));if(r.size!==ma.length)throw Error("Duplicate section ID");for(const[a,[d,i]]of Object.entries(Gn)){const p=ma.filter(u=>u.joins.includes(a));if(p.length!==2||p.some(({bounds:u})=>d<u.x0||d>u.x1||i<u.z0||i>u.z1))throw Error("Unpaired or uncovered join "+a)}const s=n.map(({id:a,build:d})=>{if(!r.delete(a))throw Error("Unknown or duplicate garden "+a);const i=ma.find(l=>l.id===a).bounds;let p;function u(){p==null||p.userData.dispose(),p=void 0}function m(l,c,f){const v=Math.hypot(Math.max(0,i.x0-l,l-i.x1),Math.max(0,i.z0-c,c-i.z1));if(!p&&v<=26)p=d(),t.add(p),p.updateWorldMatrix(!0,!0);else if(p&&v>(f?26:32))u();else return!1;return!0}return{update:m,release:u}});return{update(a,d,i=!1){let p=!1;for(const u of s)u.update(a,d,i)&&(p=!0);return p},dispose(){for(const a of s)a.release()}}}function Pf(){const t=zl.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;zl.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Af(t,o,e,n){const r=n??P1,s=n??wh,a=new rt((r.x0+r.x1)/2,2,(r.z0+r.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const d=a.clone().addScaledVector(o,200);t.position.copy(d),t.updateMatrixWorld();const i=t.shadow.camera;i.position.copy(d),i.lookAt(a),i.updateMatrixWorld(!0);const p=i.matrixWorldInverse.copy(i.matrixWorld).invert(),u=n?[n]:ma.map(P=>P.bounds);let m=1/0,l=-1/0,c=1/0,f=-1/0;const v=new rt;for(const P of u)for(const A of[P.x0-3,P.x1+3])for(const E of[P.z0-3,P.z1+3])for(const j of[n?-4:-.5,8])v.set(A,j,E).applyMatrix4(p),m=Math.min(m,v.x),l=Math.max(l,v.x),c=Math.min(c,v.y),f=Math.max(f,v.y);let h=1/0,x=-1/0;for(const P of[s.x0,s.x1])for(const A of[s.z0,s.z1])for(const E of[n?-4:-1,14])v.set(P,E,A).applyMatrix4(p),h=Math.min(h,-v.z),x=Math.max(x,-v.z);i.left=m,i.right=l,i.bottom=c,i.top=f,i.near=Math.max(.5,h-5),i.far=x+5,i.updateProjectionMatrix();const b=l-m,M=f-c,S=e/Math.max(b,M),k=Math.min(e,Math.max(256,Math.ceil(b*S/64)*64)),z=Math.min(e,Math.max(256,Math.ceil(M*S/64)*64));t.shadow.mapSize.set(k,z),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const g=i.far-i.near,w=Math.max(b,M)/e;return t.shadow.bias=-.05/g,t.shadow.normalBias=w*2.6,t.shadow.radius=1,h0.uPcss.value.set(g,w,2*Math.tan(.265*Math.PI/180),14),{range:g,texelM:w}}const Ql="villacana-pilot-settings-v2";class t2{constructor(o={}){Se(this,"value");Se(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Ql)??"{}")}catch{}this.value={...Fl,...e,...o},this.value.quality in Rn||(this.value.quality=Fl.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(Ql,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function If(){const{scene:t}=await new md().loadAsync(Jd("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Fn.x,Fn.soil-.012,Fn.z),t.rotation.y=Fn.turn*Math.PI/180,t.traverse(o=>{var r;if(!(o instanceof a0))return;const e=o.material,n=e.name==="banana-leaf";o.material=Ve({key:e.name,params:{side:qo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(r=e.normalMap)==null||r.dispose(),o.material.addEventListener("dispose",()=>{var s;return(s=e.emissiveMap)==null?void 0:s.dispose()}),e.dispose()}),t}const xc=H1.terraces.find(t=>t.id==="north-pool-north-patios"),Q1=H1.terraces.find(t=>t.id==="north-pool-west-terrace"),Ao=Q1.rise,e2=Q1.outline,gr=Q1.planting,Zn=xc.rise,_f=xc.planting;function xh({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:r},s)=>{const a=t[s],d=t[(s+1)%t.length],i=Math.hypot(d[0]-a[0],d[1]-a[1]),p=(d[0]-a[0])/i,u=(d[1]-a[1])/i,m=(f,v=0)=>[a[0]+p*f+u*v,a[1]+u*f-p*v],l=o.find(f=>f.edge===s),c=l?[[0,l.at],[l.at+l.width,i]]:[[0,i]];return{kind:r,point:m,dx:p,dz:u,len:i,solid:c,cut:l,rise:e}})}const bh=xh(xc),Us=xh(Q1);function Gf(t,o){const e=[],{thickness:n,coping:r}=Q1.face;for(const{point:s,kind:a,dx:d,dz:i,len:p,cut:u,rise:m}of Us){const l=(E,j,I,_,G,T,R)=>{const[q,W]=s((j+I)/2,(_+G)/2);E.obox(q,W,d,i,I-j,G-_,T,R)};if(!u){if(e.push(s(0)),a==="house")continue;l(t.stucco,-.04,p+.04,0,n,-.06,m-.005),a==="face"&&l(t.painted,-.04,p+.04,-r.overhang,n,m-.005,m+r.height);continue}const{stair:c,width:f}=u,v=m/c.risers,h=(c.risers-1)*c.tread;e.push(s(0),s(0,h),s(f,h),s(f));for(const E of[-n,f])l(t.stucco,E,E+n,0,h,-.06,m-.005),l(t.painted,E,E+n,0,h,m-.005,m+r.height);const x=(E,j,I)=>{const[_,G]=s(E,j);return[_,I,G]};for(let E=0;E<c.risers;E++){const j=E*c.tread,I=E*v,_=E===c.risers-1;l(t.terra,0,f,j,_?j+.04:h,I,I+v-(_?.004:0));const G=Math.round(f/(v*.8));o.quadUV(x(0,j-.002,I),x(f,j-.002,I),x(f,j-.002,I+v),x(0,j-.002,I+v),[0,0],[G,0],[G,1],[0,1])}const b=f-.08,M=.12,S=h+.35,k=E=>v+.9+(m-v)*(E-M)/(S-M);for(const E of[M,h/2,S]){const j=v*Math.min(c.risers,1+Math.floor(E/c.tread));l(t.ironB,b-.02,b+.02,E-.02,E+.02,j-.004,k(E)),l(t.ironB,b-.049,b+.049,E-.05,E+.05,j-.003,j+.012),l(t.ironB,b-.031,b+.031,E-.031,E+.031,j+.011,j+.037),l(t.ironB,b-.025,b+.025,E-.025,E+.025,k(E)-.067,k(E)-.036)}const z=t.ironB,g=.0225,w=E=>[x(b-g,E,k(E)-g),x(b+g,E,k(E)-g),x(b+g,E,k(E)+g),x(b-g,E,k(E)+g)],P=w(M-g),A=w(S+g);z.quad(...P),z.quad(A[3],A[2],A[1],A[0]);for(let E=0;E<4;E++){const j=(E+1)%4;z.quad(P[E],A[E],A[j],P[j])}}o.horizontal(e,Ao),jf(t,Ao,o)}function Ef(t){const o=new He,e=[],{thickness:n,coping:r}=xc.face,s=Zn;for(const{kind:a,point:d,dx:i,dz:p,solid:u,cut:m}of bh){const l=(M,S,k,z,g,w,P)=>{const[A,E]=d((S+k)/2,(z+g)/2);M.obox(A,E,i,p,k-S,g-z,w,P)};if(e.push(d(0)),a==="house")continue;for(const[M,S]of u){const k=M===0?M-.02:M,z=m&&M===0?S:S+.02;l(t.stucco,k,z,0,n,-.06,s-.005),a==="face"&&l(t.painted,k,z,-r.overhang,n,s-.005,s+r.height)}if(!m)continue;const{at:c,width:f,stair:v}=m,h=c+f,x=v.tread,b=s/v.risers;e.push(d(c),d(c,x),d(h,x),d(h)),l(t.stucco,c,h,0,x,-.06,b-.004),l(t.stucco,c,h,x,x+.04,b-.006,s-.004),o.horizontal([d(c),d(c,x),d(h,x),d(h)],b);for(const M of[0,x]){const S=M===0?b:s;l(t.painted,c,h,M-.004,M+.052,S-.018,S+.006)}for(const M of[c-n,h])l(t.stucco,M,M+n,n-.002,x,-.06,s-.005),l(t.painted,M,M+n,n,x,s-.005,s+r.height)}return o.horizontal(e,s),Gf(t,o),o}const yh=[0,.2,.7,.7],Mh=[.86,.2,1,.9],kh=[0,0,.7,.7];function Qc(t,o,e){const{at:n,turn:r=0}=go.furniture.find(c=>c.id===t),s=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=r*Math.PI/180,d=Math.cos(a),i=Math.sin(a),[p,u,m,l]=o;return`{
    vec2 q=mat2(${d},${i},${-i},${d})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${p},${u}),vec2(${m/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([c,f])=>`contact*=footprint(q-vec2(${c},${f}),vec2(${s}),.015,.455);`).join(`
`)}
    }
  }`}function ti(t,o){const{at:e,turn:n=0}=go.furniture.find(d=>d.id===t),r=n*Math.PI/180,s=Math.cos(r),a=Math.sin(r);return`{
    vec2 q=mat2(${s},${a},${-a},${s})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Tf(){return Ve({key:"north-patio-stone",surface:pc+`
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
  if(wn.y>.99 && abs(wp.y-${Ao.toFixed(3)})<.001) {
    float contact=1.;
    ${Qc("nw-terrace-table",yh,[[0,-.42]])}
    ${Qc("nw-terrace-dining",Mh,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${Qc("nw-terrace-bistro",kh,[[-.62,0],[.62,0]])}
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
}`})}function jf(t,o,e){const n=t.painted;function r(f){const{at:v,turn:h=0}=go.furniture.find(g=>g.id===f),x=h*Math.PI/180,b=Math.cos(x),M=Math.sin(x);function S(g,w,P,A,E,j){const I=v[0]+b*g+M*w,_=v[1]-M*g+b*w;if(n.obox(I,_,b,-M,P,A,o+E,o+j),E>0){const G=(T,R)=>[I+(T*b*P+R*M*A)/2,o+E,_+(R*b*A-T*M*P)/2];n.quad(G(-1,-1),G(1,-1),G(1,1),G(-1,1))}}function k(g,w,P,A){for(const I of[-1,1]){for(const _ of[-1,1])S(g+I*(P/2-.048),w+_*(A/2-.048),.041,.041,0,.728);S(g,w+I*(A/2-.048),P-.112,.032,.667,.725),S(g+I*(P/2-.048),w,.032,A-.112,.667,.725)}const E=8,j=(P-.06)/E;for(const I of[-1,1])S(g+I*(P/2-.015),w,.03,A,.725,.755),S(g,w+I*(A/2-.015),P-.06,.03,.725,.755);for(let I=0;I<E;I++)S(g+(I-3.5)*j,w,j-.004,A-.06,.726,.754)}function z(g,w,P,A=!1){const E=(j,I,_,G,T,R)=>A?S(g+I*P,w+j,G,_,T,R):S(g+j,w+I*P,_,G,T,R);for(const j of[-1,1])E(j*.205,-.2,.03,.03,0,.42),E(j*.205,.2,.03,.03,0,.865);E(0,0,.46,.46,.42,.455);for(let j=0;j<5;j++){const I=.485+j*.08;E(0,.2,.397,.022,I,I+.057)}}return{table:k,chair:z}}const s=r("nw-terrace-table");s.table(...yh),s.chair(0,-.42,-1);const[a,d]=go.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;n.obox(a,d,1,0,.43,.43,o,o+.075),n.obox(a,d,1,0,.042,.042,o+.075,o+2.54),n.obox(a,d,1,0,.076,.076,o+2.51,o+2.56);const i=(f,v,h)=>{const x=f*Math.PI/8;return[a+h*Math.cos(x),o+v,d+h*Math.sin(x)]},p=f=>i(f,f%2?1.17:1.08,f%2?.117:.169),u=f=>i(f,2.2,f%2?.054:.08),m=f=>i(f,2.52,.032);for(let f=0;f<16;f++)e.quad(p(f),p(f+1),i(f+1,1.26,.02),i(f,1.26,.02)),e.quad(p(f),u(f),u(f+1),p(f+1)),e.quad(u(f),m(f),m(f+1),u(f+1));const l=r("nw-terrace-dining");l.table(...Mh);for(const f of[-1,1])for(const v of[-.25,.25])l.chair(.86+v,.2+f*.75,f);const c=r("nw-terrace-bistro");c.table(...kh);for(const f of[-1,1])c.chair(.62*f,0,f,!0)}const{grilleStation:zh,lantern:qf,shoulderStations:Xa}=gd,Sh=-.36,Ph=[{centre:Xa[0],shift:Sh},{centre:Xa[1],shift:0},{centre:zh,shift:0}],tc=[1.3,2.2,4.7,5.6,6.5,7.4];function Ah(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(lo.gateway.opening[1]-.022),r=Math.cos(o),s=-t*Math.sin(o);return{a:e-.75*r,c:n-.75*s,da:r,dc:s}}function Df(t,o){if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,r,s,a)=>{const d=Math.max(n-t,0,t-r),i=Math.max(s-o,0,o-a);return d*d+i*i<.2*.2};if(t<-.1){const{a:n,c:r,da:s,dc:a}=Ah(o<0?-1:1),d=Math.max(0,Math.min(.75,(t-n)*s+(o-r)*a));return Math.hypot(t-n-d*s,o-r-d*a)<.216}if(o<0)return!1;for(const n of tc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}const xa=s0(lo.lane.to,[lo.lane.to[0]-lo.lane.from[0],lo.lane.to[1]-lo.lane.from[1]]),Ih=.0101,Rs=.742,Wf=(t,o)=>pt(xa,-t+Ih*o,o);function Lf(t,o){if(Math.abs(t-xa.ox)>2.1||Math.abs(o-xa.oz)>2.1)return!1;const[e,n]=ve(xa,t,o),r=-e+Ih*n;return Math.abs(n)>=1.43||Math.abs(r)>=1.43?!1:r<-.705||r>.705&&Math.abs(n)>.705}function Rf(t){const o=(e,n,r,s)=>{const a=s.map(([d,i])=>Wf(d,n*i));n<0&&a.reverse(),e.horizontal(a,r);for(let d=0;d<a.length;d++){const[i,p]=a[d],[u,m]=a[(d+1)%a.length];e.quad([i,-.012,p],[u,-.012,m],[u,r,m],[i,r,p])}};for(const e of[1,-1]){const n=e>0,r=n?5.91:1.67,s=n?7.34:1.81,a=Rs,d=.886,i=d-.006;o(t.painted,e,n?.5:.208,[[a,a],[r,a],[r,d],[d,d],[d,s],[a,s]]),n?o(t.coir,e,.385,[[i,i],[r,i],[r,2.09],[1.93,2.09],[1.93,s],[i,s]]):o(t.coir,e,.138,[[i,i],[r,i],[r,s],[i,s]])}}function Cf(t){const[,o,e]=ms.find(d=>d.id==="cervantes").pts,n=s0(o,[e[0]-o[0],e[1]-o[1]]),r=(d,i,p,u,m,l,c)=>{const[f,v,h,x]=E0(n,i,p,-m,-u),b=([M,S],k)=>[M,k,S];d.quad(b(x,l),b(h,l),b(h,c),b(x,c)),d.quad(b(v,l),b(f,l),b(f,c),b(v,c)),d.horizontal([f,v,h,x],c)};r(t.stucco,.9,6,1.9,2.16,-.02,1.85),r(t.painted,.91,5.99,1.87,2.19,1.85,1.91),ws(t.painted,n,1.85,.91,5.99,-1.9,-1.87),ws(t.painted,n,1.85,.91,5.99,-2.19,-2.16),r(t.painted,.9,6,1.93,2.13,1.91,1.97),r(t.painted,1.8,5.1,.75,.87,0,.2);const[s,a]=pt(n,3.45,-1.385);t.coir.obox(s,a,n.ax,n.az,4.55,1.045,-.01,.138)}function Ff(t){const o=new He,e=(s,a,d,i,p,u)=>{const[m,l]=pt(xa,-(s+a)/2,(d+i)/2);o.obox(m,l,xa.ax,xa.az,a-s,i-d,p,u)};o.seed=-1,e(.768,1.205,-Rs,Rs,-.006,.0015),o.seed=0,e(.9,1.06,-Rs,Rs,.0015,.003),o.seed=1,e(.9,.914,-Rs,Rs,.003,.006),e(1.046,1.06,-Rs,Rs,.003,.006);for(let s=0;s<=49;s++){const a=(s-24.5)*.03;e(.914,1.046,Math.max(-Rs,a-.008),Math.min(Rs,a+.008),.003,.006)}const n=Ve({key:"elena-corner-drain",surface:`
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
}`}),r=new a0(o.build(),n);r.name="elena-corner-drain",r.receiveShadow=!0,t.add(r)}function ws(t,o,e,n,r,s,a){t.horizontal(E0(o,n,r,s,a),e,!1)}function _h(t){const o=(n,r,s,a,d,i,p)=>{const[u,m]=pt(t,(r+s)/2,(a+d)/2);n.obox(u,m,t.ax,t.az,s-r,d-a,i,p)};return{box:o,cap:(n,r,s,[a,d,i,p],[u,m,l,c])=>{o(n,a,d,i,p,r,s),a<u&&ws(n,t,r,a,u,i,p),m<d&&ws(n,t,r,m,d,i,p),i<l&&ws(n,t,r,u,m,i,l),c<p&&ws(n,t,r,u,m,c,p)}}}function Nf(t){const{from:o,to:e}=lo.lane,n=s0(o,[e[0]-o[0],e[1]-o[1]]),{box:r,cap:s}=_h(n);r(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:d,width:i}=lo.gardenWindow,p=-1.5-i/2,u=-1.5+i/2,m=a+d;r(t.timberDark,19.675,19.715,p,u,a,m);for(let g=0;g<24;g++){const w=a+g*d/24;r(t.timberDark,19.713,19.73,p+.025,u-.025,w,w+d/24-.007),g>0&&ws(t.timberDark,n,w,19.715,19.73,p+.025,u-.025)}r(t.painted,19.66,19.84,p-.045,u+.045,a-.075,a-.021),ws(t.painted,n,a-.075,19.68,19.84,p-.045,u+.045),s(t.terra,a-.021,a+.005,[19.66,19.855,p-.053,u+.053],[19.66,19.84,p-.045,u+.045]);for(let g=0;g<=6;g++){const w=p+.02+g*(i-.04)/6;r(t.ironG,19.782,19.802,w-.009,w+.009,a,m)}for(const g of[a+.05,m-.055]){r(t.ironG,19.798,19.822,p,u,g,g+.023);for(const w of[p+.02,u-.02])r(t.ironG,19.672,19.8,w-.012,w+.012,g,g+.023)}const l=pt(n,18.55,1.16),c=pt(n,19.55,.819),f=c[0]-l[0],v=c[1]-l[1],h=Math.hypot(f,v);t.painted.obox((l[0]+c[0])/2,(l[1]+c[1])/2,f/h,v/h,h,.119,0,.202),r(t.painted,19.985,20.099,.826,1.11,0,.201);for(const g of[-1,1]){const w=g*(n0+.125),P=(A,E,j,I,_)=>{const[G,T]=pt(ke,(A+E)/2,w);t.painted.obox(G,T,ke.ax,ke.az,E-A,2*j,I,_),ws(t.painted,ke,I,A,E,w-j,w+j)};P(-.325,-.29,.153,.776,1.633),P(-.339,.014,.182,1.633,1.67),P(-.357,.043,.201,1.67,1.75),P(-.367,.049,.206,1.75,1.768)}const{station:x,offset:b}=qf,M=(g,w,P,A,E,j)=>{r(t.ironB,g,w,P,A,E,j),ws(t.ironB,n,E,g,w,P,A)};M(x-.044,x+.044,1.333,1.373,1.816,2.112);for(const g of[1.86,2.046])M(x-.018,20.076,1.35,1.389,g,g+.032);M(x-.016,x+.016,b-.016,1.35,1.971,2.001),M(x-.021,x+.021,b-.021,b+.021,1.95,2.04);const S=(g,w)=>{const P=g/28,A=P*Math.PI*1.7,E=.128-.105*P+(w<2?.009:-.009),[j,I]=pt(n,x+(w===0||w===3?.011:-.011),1.208+E*Math.cos(A));return[j,1.93-E*Math.sin(A),I]};for(let g=0;g<28;g++)for(let w=0;w<4;w++){const P=(w+1)%4;t.ironB.quad(S(g,w),S(g,P),S(g+1,P),S(g+1,w))}t.ironB.quad(S(28,0),S(28,1),S(28,2),S(28,3));const k=(g,w,P)=>M(x-g,x+g,b-g,b+g,w,P);k(.047,2.021,2.04),k(.081,2.04,2.066),k(.129,2.292,2.316),k(.032,2.36,2.381),k(.015,2.381,2.431);const z=(g,w,P,A,E,j)=>{const I=(_,G,T,R=0)=>{const q=_%4<2?1:-1,W=(_+1)%4<2?1:-1,[C,F]=pt(n,x+q*G-W*R,b+W*G+q*R);return[C,T,F]};for(let _=0;_<4;_++)if(g.quad(I(_,P,w),I(_+1,P,w),I(_+1,E,A),I(_,E,A)),j)for(const G of[_,_+1]){const T=G===_?j:-j,R=I(G,P+.002,w),q=I(G,P+.002,w,T),W=I(G,E+.002,A,T),C=I(G,E+.002,A);T>0?t.ironB.quad(R,q,W,C):t.ironB.quad(q,R,C,W)}};z(t.ceramic,2.065,.072,2.294,.112,.012),z(t.ironB,2.315,.121,2.369,.03,0),z(t.ironB,2.384,.014,2.404,.027,0),z(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((l[0]+c[0])/2+.15*n.cx,(l[1]+c[1])/2+.15*n.cz,f/h,v/h,h,.18,0,.174),r(t.coir,19.51,19.994,.864,1.34,0,.175),r(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:g,shift:w}of Ph){const[P,A]=pt(n,0,w);Vf(t,{...n,ox:P,oz:A},g,w?2.24:2.04)}Rf(t),Cf(t),r(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),r(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),r(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),r(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),r(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),r(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Vf(t,o,e,n){const{box:r,cap:s}=_h(o),a=(i,p,u,m,l,c,f)=>r(i,e+p,e+u,m,l,c,f);a(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),a(t.painted,-.565,.565,1.925,n,.34,1.82),a(t.painted,-.63,.63,1.57,2.02,.055,.37),ws(t.painted,o,.055,e-.63,e+.63,1.57,2.02),s(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),a(t.terra,-.475,.475,1.805,1.95,1.365,1.404),ws(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),ws(t.stucco,o,1.81,e-.565,e+.565,n,2.415),s(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),s(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const i of[.46,1.14,1.98,2.39]){a(t.ironG,-.557,.557,1.606,1.629,i,i+.018);for(const p of[-.548,.548])a(t.ironG,p-.01,p+.01,1.615,1.932,i,i+.018)}const d=(i,p,u)=>{const[m,l]=pt(o,e+i,p);return[m,u,l]};for(let i=0;i<11;i++){const p=(i-5)*.109,u=i%2===1,m=(c,f)=>{const v=u?20:1,h=(x,b)=>{const M=Math.PI*(4*x/v+b/2+.25);return d(p+.013*Math.cos(M),1.608+.013*Math.sin(M),c+(f-c)*x/v)};for(let x=0;x<v;x++)for(let b=0;b<4;b++)t.ironG.quad(h(x,b),h(x+1,b),h(x+1,b+1),h(x,b+1))};if(!u){m(.4,2.409);continue}m(.4,1.526),m(1.654,2.409);const l=(c,f,v)=>{const h=Math.PI*c/8;return d(p+(.045+f)*Math.cos(h),v,1.59+(.069+f)*Math.sin(h))};for(let c=0;c<16;c++){for(const f of[1.598,1.618]){const v=f===1.618?c:c+1,h=2*c+1-v;t.ironG.quad(l(v,.008,f),l(h,.008,f),l(h,-.008,f),l(v,-.008,f))}for(const f of[-.008,.008]){const v=f<0?c:c+1,h=2*c+1-v;t.ironG.quad(l(v,f,1.618),l(h,f,1.618),l(h,f,1.598),l(v,f,1.598))}}}}function Bf(t,o){const e=new He;for(const{centre:s,shift:a}of Ph){const[d,i]=pt(o,0,a),p={...o,ox:d,oz:i},u=(m,l,c,f,v,h)=>{const[x,b]=pt(p,s+m,(c+f)/2);e.obox(x,b,p.ax,p.az,l,f-c,v,h)};e.seed=-1,u(0,.88,1.896,1.95,1.4,2.425);for(const m of[-.22,.22]){e.seed=0;for(const l of[m-.194,m+.194])u(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){u(m,.35,1.852,1.905,l,l+.052);const c=s+m;l>1.404&&ws(e,p,l,c-.172,c+.172,1.852,1.896)}for(let l=0;l<22;l++){e.seed=1+l+(m>0?22:0);const c=1.456+.039*l+(l>=11?.052:0),f=(h,x,b)=>{const[M,S]=pt(p,s+m+h*.174,1.852+x);return[M,c+b,S]},v=(h,x,b,M)=>e.quad(f(1,h,x),f(-1,h,x),f(-1,b,M),f(1,b,M));v(0,0,0,.007),v(0,.007,.003,.0115),v(.003,.0115,.048,.034),v(.048,.024,0,0)}}}const n=Ve({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${Xa[0]}) < 1.;
  float u = gate ? station - ${Xa[0]} :
    (abs(station - ${Xa[1]}) < 1. ? station - ${Xa[1]} : station - ${zh});
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852 - (gate ? ${Sh} : 0.);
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
}`}),r=new a0(e.build(),n);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function $f(t,o){const{from:e,to:n}=lo.lane,r=s0(e,[n[0]-e[0],n[1]-e[1]]);Bf(t,r),Ff(t);const s=(P,A,E)=>{const[j,I]=pt(r,P,A);return new rt(j,E,I)},a=Yt(2461),d=new He,i=[],p=[],u=new rt(0,1,0),m=(P,A,E,j)=>{const I=A.clone().sub(P).normalize(),_=new rt(-r.cx,0,-r.cz).cross(I).normalize(),G=I.clone().cross(_),T=(W,C,F)=>{const B=F*Math.PI/3;return W.clone().addScaledVector(_,C*Math.cos(B)).addScaledVector(G,C*Math.sin(B)).toArray()},R=P.clone().addScaledVector(I,-E*.55),q=A.clone().addScaledVector(I,j*.55);for(let W=0;W<6;W++)d.quad(T(R,E,W),T(R,E,W+1),T(q,j,W+1),T(q,j,W))},l=(P,A)=>{m(P,A,.007,.002);for(let E=0;E<9;E++){const j=P.clone().lerp(A,.2+.1*E),I=E*2.4+a()*.5,_=new rt(Math.cos(I),a()-.53,Math.sin(I)).normalize(),G=new _s().setFromUnitVectors(u,_);G.multiply(new _s().setFromAxisAngle(u,a()*Math.PI));const T=.061+.047*a();i.push(new X0().compose(j,G,new rt(T,T,T))),p.push(new ge(.066,.147,.031).multiplyScalar(.58+a()*.83))}},c=(P,A,E)=>{const j=new Qs(P),I=6*(P.length-1),_=j.getPoints(I),G=new rt(-r.cx,0,-r.cz),T=_.map((R,q)=>{const W=j.getTangent(q/I),C=G.clone().cross(W).normalize(),F=W.clone().cross(C),B=Re.lerp(A,E,q/I)*(1+.06*Math.cos(1.2*q));return Array.from({length:10},(V,N)=>{const H=N*Math.PI/5+.016*q,X=B*(1+.09*Math.cos(3*H+.13*q));return R.clone().addScaledVector(C,X*Math.cos(H)).addScaledVector(F,X*Math.sin(H)).toArray()})});for(let R=1;R<T.length;R++){const q=T[R-1],W=T[R];for(let C=0;C<10;C++)d.quad(q[C],q[(C+1)%10],W[(C+1)%10],W[C])}return _},f=s(28.33,1.875,1.015),v=c([s(28.28,1.83,0),s(28.29,1.87,.48),s(28.31,1.89,.82),f,s(28.43,1.84,1.19),s(28.47,1.79,1.36),s(28.46,1.81,1.58),s(28.41,1.84,1.74),s(28.34,1.87,1.88)],.064,.026),h=[c([f,s(28.27,1.89,1.14),s(28.2,1.87,1.23),s(28.03,1.85,1.26),s(27.79,1.82,1.39)],.044,.019),c([v[24],s(28.49,1.77,1.24),s(28.53,1.73,1.37)],.022,.006),c([v[48],s(28.23,1.86,1.93),s(28.06,1.85,2.04),s(27.94,1.82,2.18),s(27.81,1.81,2.42)],.029,.012),c([v[43],s(28.43,1.78,1.96),s(28.39,1.76,2.11),s(28.32,1.79,2.32)],.019,.005),c([v[17],s(28.33,1.78,.99),s(28.24,1.77,1.15)],.015,.005)];for(const P of h)for(let A=0;A<7;A++){const E=P[Math.round((P.length-1)*(.13+.14*A))],j=new rt((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);l(E,E.clone().add(j).addScaledVector(new rt(r.cx,0,r.cz),-.105))}for(let P=0;P<13;P++){const A=18.65+.1*P,E=Math.max(1.04,1.32-.341*(A-18.55)),j=s(A,E,.15),I=s(A,E,.35+a()*.09);m(j,I,.016,.011);for(let _=0;_<11;_++){const G=_*2.4+a()*.3,T=s(A+.105*Math.cos(G),E+.15*Math.sin(G),.43+a()*.21);l(j.clone().lerp(I,.35+.065*_),T)}}const x=[c([h[0][12],s(28.16,1.83,1.36),s(28.22,1.81,1.51)],.024,.008),c([h[0][20],s(27.87,1.83,1.48),s(27.91,1.85,1.67),s(27.86,1.84,1.83),h[2][15]],.028,.008),c([h[2][7],s(28.15,1.82,2.08),s(28.21,1.81,2.32),s(28.16,1.8,2.53)],.015,.004)],b=new rt(-r.cx,0,-r.cz),M=new rt(r.ax,0,r.az),S=(P,A,E,j,I)=>{const _=new _s().setFromUnitVectors(u,A.normalize());_.multiply(new _s().setFromAxisAngle(u,a()*Math.PI)),i.push(new X0().compose(P,_,new rt(E*j,E,E))),p.push(I)};for(const P of[...x,h[0],h[2],h[3],v.slice(15)])for(let A=2;A<P.length;A+=3){const E=P[A],j=a()*.18+.055,I=E.clone().addScaledVector(M,(a()-.5)*.3).addScaledVector(b,.045+a()*.105).addScaledVector(u,j);m(E,I,.005,.0018);for(let _=0;_<8;_++){const G=_*2.4+A,T=M.clone().multiplyScalar(Math.cos(G)).addScaledVector(b,.4+.65*Math.sin(G)).addScaledVector(u,a()-.9),R=new ge(.042,.087,.027).lerp(new ge(.145,.182,.044),a()**3);S(E.clone().lerp(I,.16+.12*_),T,.078+.046*a(),1.24,R)}}const k=(P,A,E,j)=>{const I=s(P,1.45,A);for(let _=0;_<212;_++){const G=.5+.5*Math.cos(_*2.39996),T=a()*Math.PI*1.26-.63*Math.PI,R=1.36*G-.36,q=Math.sqrt(1-R*R),W=M.clone().multiplyScalar(q*Math.sin(T)).addScaledVector(b,q*Math.cos(T)).addScaledVector(u,.85*R),C=I.clone().addScaledVector(W,E*.87),F=I.clone().addScaledVector(W,E*(.96+.12*a())).addScaledVector(u,.015+a()*.032);m(C,F,.003,.0016);const V=j&&a()<.29?new ge(.32,.35,.076):new ge(.059,.126,.038);for(let N=0;N<5;N++){const H=2.4*N+_,X=W.clone().multiplyScalar(.6).addScaledVector(u,.24+a()*.56).addScaledVector(b,.85*Math.cos(H)).addScaledVector(M,.85*Math.sin(H)),ht=V.clone().multiplyScalar((.54+a()*.82)*(.82+.38*G));S(C.clone().lerp(F,.32+.17*N),X,.071+a()*.043,1.08,ht)}}};k(28.05,.45,.395,!0),k(29.85,.45,.395,!1);const z=new mo;z.setAttribute("position",new G0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),z.setAttribute("uv",new G0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),z.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),z.computeVertexNormals();const g=new Zi(z,o.leaves,i.length);i.forEach((P,A)=>{g.setMatrixAt(A,P),g.setColorAt(A,p[A])});const w=new a0(d.build(),o.bark);w.name="elena-grille-cane",g.name="elena-grille-leaves";for(const P of[w,g])P.castShadow=P.receiveShadow=!0,t.add(P)}const Uf=new Set(yn.map(t=>t.id)),Of=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),Ue=(t,o,e)=>[t,o,e],t0=(t,o,e)=>new rt(t,o,e);function Hf(){const t=Ve({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Gs(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function qs(t,o){return Bo(t)>0===o?t:[...t].reverse()}function Yf(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],r=t[(e+1)%t.length],s=t[(e+2)%t.length],a=(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0]);if(Math.abs(a)<1e-4)continue;const d=a>0?1:-1;if(o===0)o=d;else if(o!==d)return!1}return o!==0}function Ns(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,_t(e,n));return Number.isFinite(o)?o:-1}function Vt(t,o,e,n,r,s,a,d,i,p=d){if(s<=1e-4||a<=1e-4||i<=d)return;const u=-r,m=n,l=s*.5,c=a*.5,f=(k,z)=>[o+n*k+u*z,e+r*k+m*z],v=f(-l,-c),h=f(l,-c),x=f(l,c),b=f(-l,c),M=d-p,S=(k,z)=>t.quad(Ue(k[0],d,k[1]),Ue(z[0],d,z[1]),Ue(z[0],i,z[1]),Ue(k[0],i,k[1]),0,M);S(h,v),S(x,h),S(b,x),S(v,b),t.quad(Ue(v[0],i,v[1]),Ue(b[0],i,b[1]),Ue(x[0],i,x[1]),Ue(h[0],i,h[1])),t.quad(Ue(h[0],d,h[1]),Ue(x[0],d,x[1]),Ue(b[0],d,b[1]),Ue(v[0],d,v[1]))}function _0(t,o,e,n,r,s,a=r,d=s,i=Math.min(r,a),p=t,u=t){const m=e[0]-o[0],l=e[1]-o[1],c=Math.hypot(m,l);if(c<.01||s<=r||d<=a)return;const f=m/c,h=-(l/c)*n*.5,x=f*n*.5,b=[o[0]-h,o[1]-x],M=[o[0]+h,o[1]+x],S=[e[0]-h,e[1]-x],k=[e[0]+h,e[1]+x],z=r-i,g=a-i;p.quadUV(Ue(S[0],a,S[1]),Ue(b[0],r,b[1]),Ue(b[0],s,b[1]),Ue(S[0],d,S[1]),[0,g],[c,z],[c,s-i],[0,d-i]),u.quadUV(Ue(M[0],r,M[1]),Ue(k[0],a,k[1]),Ue(k[0],d,k[1]),Ue(M[0],s,M[1]),[0,z],[c,g],[c,d-i],[0,s-i]),t.quadUV(Ue(b[0],r,b[1]),Ue(M[0],r,M[1]),Ue(M[0],s,M[1]),Ue(b[0],s,b[1]),[0,z],[n,z],[n,s-i],[0,s-i]),t.quadUV(Ue(k[0],a,k[1]),Ue(S[0],a,S[1]),Ue(S[0],d,S[1]),Ue(k[0],d,k[1]),[0,g],[n,g],[n,d-i],[0,d-i]),t.quad(Ue(b[0],s,b[1]),Ue(M[0],s,M[1]),Ue(k[0],d,k[1]),Ue(S[0],d,S[1])),t.quad(Ue(S[0],a,S[1]),Ue(k[0],a,k[1]),Ue(M[0],r,M[1]),Ue(b[0],r,b[1]))}function B0(t,o,e,n,r,s=r,a=.08){const d=e[0]-o[0],i=e[1]-o[1],p=Math.hypot(d,i);if(p<.01)return;const u=d/p,m=i/p,l=-m,c=u,f=.02,v=[o[0]-u*f,o[1]-m*f],h=[e[0]+u*f,e[1]+m*f],x=n*.5,b=n*.34,M=a*.42;i1(t,[[Ue(v[0]-l*x,r,v[1]-c*x),Ue(v[0]-l*x,r+M,v[1]-c*x),Ue(v[0]+l*x,r+M,v[1]+c*x),Ue(v[0]+l*x,r,v[1]+c*x)],[Ue(h[0]-l*x,s,h[1]-c*x),Ue(h[0]-l*x,s+M,h[1]-c*x),Ue(h[0]+l*x,s+M,h[1]+c*x),Ue(h[0]+l*x,s,h[1]+c*x)]]),i1(t,[[Ue(v[0]-l*x,r+M,v[1]-c*x),Ue(v[0]-l*b,r+a,v[1]-c*b),Ue(v[0]+l*b,r+a,v[1]+c*b),Ue(v[0]+l*x,r+M,v[1]+c*x)],[Ue(h[0]-l*x,s+M,h[1]-c*x),Ue(h[0]-l*b,s+a,h[1]-c*b),Ue(h[0]+l*b,s+a,h[1]+c*b),Ue(h[0]+l*x,s+M,h[1]+c*x)]])}function Yo(t,o,e,n,r,s=[],a=n){const d=Gs(e),i=Bo(d);if(d.length<3||Math.abs(i)<.1||r<=n)return;const p=i>0?d:[...d].reverse(),u=s.map(Gs).filter(c=>c.length>=3&&Math.abs(Bo(c))>.05).map(c=>Bo(c)<0?c:[...c].reverse());o.horizontal(p,r,!0,void 0,u),t.horizontal(p,n,!1,void 0,u);const m=n-a,l=(c,f)=>{const h=Bo(c)>0===f?c:[...c].reverse();for(let x=0;x<h.length;x++){const b=h[x],M=h[(x+1)%h.length];Math.hypot(M[0]-b[0],M[1]-b[1])<1e-4||t.quad(Ue(M[0],n,M[1]),Ue(b[0],n,b[1]),Ue(b[0],r,b[1]),Ue(M[0],r,M[1]),0,m)}};l(p,!0);for(const c of u)l(c,!1)}function Xf(t,o,e,n,r=[]){const s=Gs(e);if(s.length<3||Math.abs(Bo(s))<.25)return;const a=qs(s,!0),d=r.map(Gs).filter(i=>i.length>=3&&Math.abs(Bo(i))>.1).map(i=>qs(i,!1));for(let i=0;i<a.length;i++){const p=a[i],u=a[(i+1)%a.length],m=u[0]-p[0],l=u[1]-p[1],c=Math.hypot(m,l);if(c<.1)continue;const f=l/c,v=-m/c,h=(p[0]+u[0])*.5+f*.06,x=(p[1]+u[1])*.5+v*.06;Vt(o,h,x,m/c,l/c,c+.16,.24,n-.06,n+.14)}if(d.length===0&&Yf(a)){const[i,p]=ka(a),u=n+.12,m=n+.72,l=a.map(([f,v])=>[Mt(f,i,.34),Mt(v,p,.34)]),c=a.map(([f,v])=>{const h=f-i,x=v-p,b=Math.hypot(h,x)||1;return[f+h/b*.14,v+x/b*.14]});for(let f=0;f<a.length;f++){const v=(f+1)%a.length;t.quad(Ue(c[v][0],u,c[v][1]),Ue(c[f][0],u,c[f][1]),Ue(l[f][0],m,l[f][1]),Ue(l[v][0],m,l[v][1]))}t.horizontal(l,m,!0)}else Yo(t,t,a,n+.02,n+.24,d)}function o2(t,o,e,n,r,s,a,d,i,p,u,m=!0){const l=o(t.base.glass),c=o(t.base.timberDark),f=o(t.plaster);Vt(l,e+a*.02,n+d*.02,r,s,p,.04,i+.04,i+u-.04),Vt(c,e+a*.032,n+d*.032,r,s,p+.06,.05,i,i+.05),Vt(c,e+a*.032,n+d*.032,r,s,p+.06,.05,i+u-.05,i+u);for(const v of[-.5,0,.5])Vt(c,e+r*(v*p)+a*.035,n+s*(v*p)+d*.035,r,s,.045,.05,i+.04,i+u-.04);if(Vt(f,e+a*.055,n+d*.055,r,s,p+.14,.11,i-.05,i+.01),m){const v=p*.44;for(const h of[-1,1]){const x=h*(p*.5+v*.5+.03);Vt(c,e+r*x+a*.04,n+s*x+d*.04,r,s,v,.04,i+.02,i+u-.02)}}}function ba(t,o,e,n,r,s,a,d,i,p,u,m,l=.035){Vt(e(t),n+d*(l*.5),r+i*(l*.5),s,a,u+.05,l,p-m*.5-.025,p+m*.5+.025),Vt(e(o),n+d*(l+.012),r+i*(l+.012),s,a,u,.024,p-m*.5,p+m*.5)}function ko(t,o,e,n,r,s,a=r,d=s){const i=e[0]-o[0],p=e[1]-o[1],u=Math.hypot(i,p);if(u<.16)return;const m=s-.08,l=d-.08;if(m<=r+.05||l<=a+.05)return;const c=Math.min(.06,u*.15),f=i/u,v=p/u,h=[o[0]+f*c,o[1]+v*c],x=[e[0]-f*c,e[1]-v*c],b=Math.max(.02,n-.22);_0(t,h,x,b,r,m,a,l)}function s2(t,o){const e=Gs(t),n=Math.abs(Bo(e));if(e.length<3||n<1)return null;const r=qs(e,!0),s=r.length,a=[];for(let i=0;i<s;i++){const p=r[(i-1+s)%s],u=r[i],m=r[(i+1)%s],l=u[0]-p[0],c=u[1]-p[1],f=Math.hypot(l,c),v=m[0]-u[0],h=m[1]-u[1],x=Math.hypot(v,h);if(f<1e-4||x<1e-4)return null;const b=-c/f,M=l/f,S=-h/x,k=v/x,z=b+S,g=M+k,w=Math.hypot(z,g);if(w<.001)a.push([u[0]+b*o,u[1]+M*o]);else{const P=z/w,A=g/w,E=P*b+A*M,j=bo(o/Math.max(.35,E),o*.5,o*2.4);a.push([u[0]+P*j,u[1]+A*j])}}if(Bo(a)<Math.max(.25,n*.2))return null;for(const i of a)if(!C0(i[0],i[1],r))return null;return a}function ya(t,o,e,n,r=.14){const s=n-.08;if(s<=e+.1)return;const a=s2(o,r)??s2(o,r*.65);if(a){Yo(t,t,a,e,s);return}const d=qs(Gs(o),!0);for(let i=0;i<d.length;i++){const p=d[i],u=d[(i+1)%d.length],m=u[0]-p[0],l=u[1]-p[1],c=Math.hypot(m,l);if(c<.6)continue;const f=-l/c,v=m/c,h=m/c,x=l/c,b=[p[0]+h*.2+f*r,p[1]+x*.2+v*r],M=[u[0]-h*.2+f*r,u[1]-x*.2+v*r];C0((b[0]+M[0])*.5,(b[1]+M[1])*.5,d)&&_0(t,b,M,.04,e,s)}}function Zf(t,o,e,n,r,s,a,d){const i=Math.hypot(n,r)||1,p=n/i,m=r/i,l=-p,c=a*.5,f=d*.5,v=Ue(o-m*c,s-f,e-l*c),h=Ue(o+m*c,s-f,e+l*c),x=Ue(o+m*c,s+f,e+l*c),b=Ue(o-m*c,s+f,e-l*c);t.quadUV(v,h,x,b,[0,0],[1,0],[1,1],[0,1])}function Un(t,o,e,n,r,s,a,d,i,p,u=.024,m,l=.025){const c=Math.hypot(s,a)||1,f=s/c,v=a/c,h=v,x=-f;if(m){const b=Math.max(.014,u-.004);Vt(o(m),n+f*(b*.5+.002),r+v*(b*.5+.002),h,x,i+l*2,b,d-p*.5-l,d+p*.5+l)}Zf(o(t.sign(e)),n+f*u,r+v*u,f,v,d,i,p)}function Kf(t,o,e,n,r,s,a){const d=Math.hypot(r,s)||1,i=r/d,p=s/d,u=-p,m=i,l=o(t.base.ironBlack),c=o(t.base.timberDark),f=1.65;for(const v of[-.72,.72]){const h=e+u*v,x=n+m*v;Vt(l,h+i*.2,x+p*.2,u,m,.055,.06,a-.06,a+.44),Vt(l,h-i*.22,x-p*.22,u,m,.055,.06,a-.06,a+.44),Vt(l,h-i*.01,x-p*.01,u,m,.05,.48,a+.41,a+.46),Vt(l,h+i*.02,x+p*.02,u,m,.045,.42,a+.61,a+.65),Vt(l,h+i*.2,x+p*.2,u,m,.045,.045,a+.44,a+.63),Zt(l,t0(h-i*.22,a+.42,x-p*.22),t0(h-i*.31,a+.86,x-p*.31),.022,.018,6)}Vt(l,e,n,u,m,f-.16,.04,a+.38,a+.42);for(const v of[.18,.06,-.06,-.18])Vt(c,e+i*v,n+p*v,u,m,f,.085,a+.44,a+.475);for(const[v,h]of[[-.24,.56],[-.27,.69],[-.3,.82]])Vt(c,e+i*v,n+p*v,u,m,f,.045,a+h-.04,a+h+.04)}function n2(t,o,e,n,r,s,a=1.36,d=1.02,i=1.32){const p=o(t.greyBin),u=o(t.base.ironBlack),m=o(t.base.steel),l=_t(e,n),c=-s,f=r,v=.1;for(const b of[-a*.38,a*.38])for(const M of[-d*.36,d*.36]){const S=e+r*b+c*M,k=n+s*b+f*M;Vt(u,S,k,r,s,.18,.08,l-.01,l+v*2)}const h=l+v*1.8,x=l+i-.14;Vt(p,e,n,r,s,a,d,h,x,l),Vt(p,e,n,r,s,a+.08,d+.08,x-.08,x+.02,l);for(const b of[-a*.28,0,a*.28])Vt(p,e+r*b,n+s*b,r,s,.06,d+.05,h+.08,x-.08,l);Vt(u,e,n,r,s,a+.04,d+.04,x+.02,x+.12),Vt(u,e,n,r,s,a-.08,d-.14,x+.12,l+i);for(const b of[-1,1])Vt(m,e+r*(b*(a*.5+.05)),n+s*(b*(a*.5+.05)),r,s,.08,.08,x-.24,x-.16)}function Jf(t,o,e,n,r,s,a,d,i,p,u){const m=o(t.plaster),l=o(t.base.glass),c=o(t.base.timberDark),f=o(t.base.ironGreen),v=p*.5,h=i+u-v,x=10;for(let M=0;M<x;M++){const S=-v+p*M/x,k=-v+p*(M+1)/x,z=(S+k)*.5,g=Math.sqrt(Math.max(0,v*v-z*z)),w=k-S+.004;Vt(l,e+r*z+a*.02,n+s*z+d*.02,r,s,w,.04,i+.03,h+g);const P=v+.07,A=Math.sqrt(Math.max(0,P*P-z*z));Vt(m,e+r*z+a*.04,n+s*z+d*.04,r,s,w+.01,.06,h+g,h+A)}Vt(m,e+a*.06,n+d*.06,r,s,p+.2,.12,i-.07,i+.02);for(const M of[-1,1])Vt(c,e+r*(M*(v+.02))+a*.03,n+s*(M*(v+.02))+d*.03,r,s,.05,.05,i,h);const b=.065;for(const M of[-.72,-.36,0,.36,.72]){const S=M*v,k=h+Math.sqrt(Math.max(0,v*v-S*S))-.02;Zt(f,t0(e+r*S+a*b,i+.01,n+s*S+d*b),t0(e+r*S+a*b,k,n+s*S+d*b),.012,.012,6)}for(const M of[i+.35,h])Zt(f,t0(e-r*v+a*b,M,n-s*v+d*b),t0(e+r*v+a*b,M,n+s*v+d*b),.012,.012,6)}function Fa(t,o,e,n,r,s,a,d,i,p,u,m=.22){const l=o(t.plaster),c=o(t.base.glass),f=o(t.base.ironBlack),v=o(t.base.timberDark),h=p*.5,x=Math.min(h,u*m),b=i+u-x,M=10;for(let S=0;S<M;S++){const k=-h+p*S/M,z=-h+p*(S+1)/M,g=(k+z)*.5,w=z-k+.004,P=g/h,A=b+x*Math.sqrt(Math.max(0,1-P*P));Vt(f,e+r*g+a*.018,n+s*g+d*.018,r,s,w,.036,i+.02,A),Vt(c,e+r*g+a*.032,n+s*g+d*.032,r,s,w,.022,i+.05,A-.03);const E=h+.08,j=g/E,I=b+(x+.08)*Math.sqrt(Math.max(0,1-j*j));Vt(l,e+r*g+a*.048,n+s*g+d*.048,r,s,w+.012,.08,A,I)}for(const S of[-1,1])Vt(l,e+r*(S*(h+.045))+a*.042,n+s*(S*(h+.045))+d*.042,r,s,.09,.075,i,b+.02),Vt(v,e+r*(S*(h-.02))+a*.038,n+s*(S*(h-.02))+d*.038,r,s,.036,.035,i+.03,b);Vt(v,e+a*.04,n+d*.04,r,s,.036,.035,i+.03,i+u-.04),Vt(l,e+a*.06,n+d*.06,r,s,p+.2,.12,i-.055,i+.015),Vt(f,e+a*.04,n+d*.04,r,s,p+.14,.04,i-.075,i-.055)}function Qf(t,o){const e=N2(),n=o(t.plaster),r=o(t.base.soil),[s,a]=e.s,d=e.wall*.5,i=e.o[0]-d,p=e.o[1]+d,u=(i+p)*.5,m=(l,c,f,v,h)=>{const x=A0(l[0],l[1]),b=A0(c[0],c[1]),M=_t(x[0],x[1]),S=_t(b[0],b[1]);_0(f,x,b,v,M-.3,M+h,S-.3,S+h)};m([s,i],[a,i],n,e.wall,e.height),m([s,p],[a,p],n,e.wall,e.height),m([s+d,i-d],[s+d,p+d],n,e.wall,e.height),m([a-d,i-d],[a-d,p+d],n,e.wall,e.height),m([s+d,u],[a-d,u],r,Math.abs(i-p)-e.wall,e.height-.06)}function tp(t,o,e){const n=o(t.base.ironBlack),r=o(t.base.steel),[s,a]=Xo.wall.points,d=us(Xo.wall.top),i=.26,p=Math.max(1,Math.round(x1/12)),u=(a[0]-s[0])/x1,m=(a[1]-s[1])/x1,l=Array.from({length:p+1},(k,z)=>{const g=z/p,w=Mt(s[0],a[0],g),P=Mt(s[1],a[1],g),A=i*.5;return{u:g*x1,g:_t(w,P),left:[w+m*A,P-u*A],right:[w-m*A,P+u*A]}}),c=(k,z,g,w,P,A)=>e.quadUV(Ue(k[0],z-.3,k[1]),Ue(w[0],P-.3,w[1]),Ue(w[0],d,w[1]),Ue(k[0],d,k[1]),[g,-.3],[A,-.3],[A,d-P],[g,d-z]);for(let k=0;k<p;k++){const z=l[k],g=l[k+1];c(g.left,g.g,g.u,z.left,z.g,z.u),c(z.right,z.g,z.u,g.right,g.g,g.u)}const f=l[0],v=l[p];c(f.left,f.g,0,f.right,f.g,i),c(v.right,v.g,0,v.left,v.g,i),B0(e,s,a,i+.08,d,d,.09);const h=Math.min(...l.map(k=>k.g))-.3;ko(o(t.plaster),s,a,i,h,d);const x=is.ax,b=is.az,M=-is.cx,S=-is.cz;for(const k of[-2.5,-3.25,-4,-4.75,-5.5]){const[z,g]=io(k,i*.5),P=_t(z,g)+.16,A=.24;Vt(e,z+M*.01,g+S*.01,x,b,A+.07,.03,P-.035,P+A+.035),Vt(n,z+M*.022,g+S*.022,x,b,A,.024,P,P+A);for(const E of[.33,.67])Vt(r,z+M*.034,g+S*.034,x,b,A-.02,.014,P+A*E-.01,P+A*E+.01)}}function ep(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=Xo.gatehouse.ring,[a,d]=ka(s),i=_t(a,d),p=Ns(s),u=i+Xo.gatehouse.height;Yo(e,e,s,p-.3,u,[],i),ya(n,s,p-.3,u,.14);const m=qs(Gs(s),!0);for(let l=0;l<m.length;l++){const c=m[l],f=m[(l+1)%m.length],v=f[0]-c[0],h=f[1]-c[1],x=Math.hypot(v,h),b=h/x,M=-v/x;Vt(r,(c[0]+f[0])*.5+b*.05,(c[1]+f[1])*.5+M*.05,v/x,h/x,x+.16,.16,u-.14,u-.03),B0(e,c,f,.3,u,u,.1)}for(const l of ds.windows){const c=s[l.face[0]],f=s[l.face[1]],v=f[0]-c[0],h=f[1]-c[1],x=Math.hypot(v,h),b=v/x,M=h/x;let S=h/x,k=-v/x;const z=Mt(c[0],f[0],l.along),g=Mt(c[1],f[1],l.along);(z-a)*S+(g-d)*k<0&&(S=-S,k=-k),Jf(t,o,z,g,b,M,S,k,i+l.sill,l.width,l.height)}{const l=ds.plaque,c=s[l.face[0]],f=s[l.face[1]],v=f[0]-c[0],h=f[1]-c[1],x=Math.hypot(v,h),b=v/x,M=h/x;let S=h/x,k=-v/x;const z=Mt(c[0],f[0],l.along),g=Mt(c[1],f[1],l.along);(z-a)*S+(g-d)*k<0&&(S=-S,k=-k),ba(t.base.ceramicWhite,t.base.ceramicBlue,o,z,g,b,M,S,k,i+l.y,l.width,l.height)}for(const l of ds.wings){const c=l.from,f=l.to,v=_t(c[0],c[1]),h=_t(f[0],f[1]);_0(e,c,f,l.thickness,v-.3,v+l.heights[0],h-.3,h+l.heights[1],Math.min(v,h)),B0(e,c,f,l.thickness+.06,v+l.heights[0],h+l.heights[1],.07),ko(n,c,f,l.thickness,v-.3,v+l.heights[0],h-.3,h+l.heights[1])}{const[l,c]=ds.plinth.at,[f,v]=ds.plinth.face,h=Math.hypot(f,v)||1,x=f/h,b=v/h,M=-b,S=x,k=_t(l,c),z=ds.plinth.width,g=ds.plinth.height,w=ds.plinth.depth;Vt(e,l,c,M,S,z,w,k-.3,k+g,k),Vt(n,l,c,M,S,z-.16,w-.16,k-.3,k+g-.06,k),Vt(e,l,c,M,S,z+.08,w+.08,k+g,k+g+.06,k),Un(t,o,"picasso",l+x*(w*.5),c+b*(w*.5),x,b,k+g-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=ds.pillar,[c,f]=[-111.8,-64.1],[v,h]=l.face,x=Math.hypot(v,h)||1,b=v/x,M=h/x,S=-M,k=b,z=_t(c,f)+.22,g=.38,w=1.55;Vt(n,c,f,S,k,g,g,z-.5,z+w,z),Vt(n,c,f,S,k,g+.07,g+.07,z+w,z+w+.055,z);const P=c+b*(g*.5),A=f+M*(g*.5);ba(t.base.ironBlack,t.base.ceramicWhite,o,P,A,S,k,b,M,z+w*.68,g*.72,.22,.018),ba(t.base.ceramicWhite,t.disabledBlue,o,P,A,S,k,b,M,z+w*.48,g*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let j=0;j+1<l.length;j++){const I=l[j],_=l[j+1],G=_t(I[0],I[1]),T=_t(_[0],_[1]),R=G+2.05,q=T+2.05;_0(e,I,_,.26,G-.35,R,T-.35,q,Math.min(G,T)),B0(e,I,_,.32,R,q,.07),ko(n,I,_,.26,G-.35,R,T-.35,q)}const c=ds.juanGrisMouth,[f,v]=c.plaque.face,h=-v,x=f,[b,M]=c.plaque.at,S=_t(b,M);Un(t,o,"juangris",b+f*.13,M+v*.13,f,v,S+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[k,z]=c.planter.at,g=_t(k,z);Vt(e,k,z,h,x,c.planter.width,c.planter.depth,g-.25,g+c.planter.height,g),Vt(o(t.base.soil),k,z,h,x,c.planter.width-.14,c.planter.depth-.14,g+c.planter.height-.04,g+c.planter.height+.02);const[w,P]=c.cctv.at,A=_t(w,P),E=o(t.base.steel);Zt(E,t0(w,A-.2,P),t0(w,A+c.cctv.poleHeight+.6,P),.025,.022,8),Vt(o(t.base.painted),w+f*.1,P+v*.1,h,x,.14,.16,A+c.cctv.poleHeight+.48,A+c.cctv.poleHeight+.6)}{const l=o(t.base.ironBlack),c=o(t.base.glass),f=[-108.34,-73.47],v=.918,h=-.397,x=-.397,b=-.918,M=-x,S=-b,k=(X,ht)=>[f[0]+v*X+x*ht,f[1]+h*X+b*ht],z=k(4,4.4),g=k(30.5,4.4),w=_t(z[0],z[1]),P=_t(g[0],g[1]);_0(e,z,g,.26,w-.7,w+1.25,P-.7,P+1.25,Math.min(w,P)),B0(e,z,g,.32,w+1.25,P+1.25,.06),ko(n,z,g,.26,w-.7,w+1.25,P-.7,P+1.25);const A=k(17.5,11.05),E=_t(A[0],A[1]),j=24,I=8.5,_=7.4;Vt(e,A[0],A[1],v,h,j,I,E-1,E+_,E),Vt(n,A[0],A[1],v,h,j-.32,I-.32,E-1,E+_-.1,E);const G=k(17.5-j*.5,6.8),T=k(17.5+j*.5,6.8),R=k(17.5-j*.5,15.3),q=k(17.5+j*.5,15.3),W=E+_+.42;for(const[X,ht]of[[G,T],[T,q],[q,R],[R,G]])_0(e,X,ht,.3,E+_-.05,W),B0(e,X,ht,.38,W,W,.07);const C=k(25.2,11.4),F=_+1.35;Vt(e,C[0],C[1],v,h,7.2,7.6,E+_-.2,E+F,E),Vt(e,C[0],C[1],v,h,7.46,7.86,E+F,E+F+.08,E);const B=k(22.6,6.8),V=_t(B[0],B[1]);Vt(l,B[0]+M*.03,B[1]+S*.03,v,h,2.35,.08,V-.05,V+2.55),Vt(e,B[0]+M*.08,B[1]+S*.08,v,h,2.65,.14,V+2.55,V+2.75),Vt(l,B[0]+M*.03,B[1]+S*.03,v,h,1.85,.08,V+3.45,V+5.75),Vt(c,B[0]+M*.05,B[1]+S*.05,v,h,1.68,.04,V+3.5,V+5.68),Vt(e,B[0]+M*.34,B[1]+S*.34,v,h,2.25,.68,V+3.28,V+3.45);const N=[B[0]-v*1.05+M*.62,B[1]-h*1.05+S*.62],H=[B[0]+v*1.05+M*.62,B[1]+h*1.05+S*.62];Zt(l,t0(N[0],V+4.42,N[1]),t0(H[0],V+4.42,H[1]),.022,.022,6);for(let X=0;X<=6;X++){const ht=X/6,bt=Mt(N[0],H[0],ht),Dt=Mt(N[1],H[1],ht);Zt(l,t0(bt,V+3.45,Dt),t0(bt,V+4.42,Dt),.012,.012,5)}for(const X of[10.5,16.5]){const ht=k(X,6.8);Fa(t,o,ht[0],ht[1],v,h,M,S,E+4.15,1.25,1.35,.16)}}}function op(t,o,e){const n=o(t.plaster),r=o(t.binDado),s=o(t.concrete),a=o(t.base.timberGreen),d=o(t.base.ironGreen),i=o(t.base.ironBlack),p=o(t.base.steel),u=o(t.base.lifeRing),m=o(t.base.glass),l=o(t.base.painted),c=xo.binYard,f=c.front[0],v=c.front[1],h=c.northEnd[1],x=c.southEnd[1],b=c.roadFace[0],M=c.roadFace[1],S=_t((f[0]+v[0])*.5,(f[1]+v[1])*.5),k=S+2.65,z=c.thickness;Yo(s,s,[f,v,h,b,M],S-.3,S+.02,[],S);{const[P,A]=io(-11,-1.6),[E,j]=io(-3,-1.6);_0(i,[P,A],[E,j],.12,S-.02,S+.03)}const w=(P,A,E)=>{const j=Math.hypot(A[0]-P[0],A[1]-P[1])||1;return[P[0]+(A[0]-P[0])*E/j,P[1]+(A[1]-P[1])*E/j]};{const P=Math.hypot(v[0]-f[0],v[1]-f[1]),A=(v[0]-f[0])/P,E=(v[1]-f[1])/P,j=E,I=-A,_=c.doorway.at-c.doorway.width*.5,G=c.doorway.at+c.doorway.width*.5,T=S+c.doorway.height,R=w(f,v,_),q=w(f,v,G);_0(e,f,R,z,S-.3,k,S-.3,k,S,e,r),_0(e,q,v,z,S-.3,k,S-.3,k,S,e,r),_0(e,R,q,z,T,k,T,k,S,e,r),B0(e,f,v,z+.06,k,k,.07),ko(n,f,R,z,S-.3,k),ko(n,q,v,z,S-.3,k),ko(n,R,q,z,T,k);const W=w(f,v,c.doorway.at);Vt(i,W[0],W[1],A,E,c.doorway.width,.08,S-.05,T);for(const F of[-1,1]){const B=F*(c.doorway.width*.25);Vt(a,W[0]+A*B+j*.03,W[1]+E*B+I*.03,A,E,c.doorway.width*.48,.05,S+.02,T-.02),Vt(p,W[0]+A*(F*.08)+j*.065,W[1]+E*(F*.08)+I*.065,A,E,.025,.035,S+.95,S+1.15)}const C=(F,B)=>{const[V,N]=w(f,v,F);return[V+j*(z*.5),N+I*(z*.5),S+B]};{const[F,B,V]=C(5.5,1.93);Un(t,o,"rubbish",F,B,j,I,V,.72,.92,.026,t.base.steel,.018)}{const[F,B,V]=C(7.6,1.69);Un(t,o,"moto-p",F,B,j,I,V,.54,.54,.022,t.base.ceramicWhite,.008)}{const[F,B,V]=C(8.9,1.28);Vt(u,F+j*.09,B+I*.09,A,E,.37,.18,V-.38,V+.38),Vt(m,F+j*.185,B+I*.185,A,E,.16,.02,V+.04,V+.24);const[N,H,X]=C(8.95,2.06);Un(t,o,"extintor",N,H,j,I,X,.26,.34,.022,t.base.ceramicWhite,.008)}for(const F of[6.3,7.35,8.4]){const[B,V]=w(f,v,F),N=_t(B,V),H=.76,X=.16,ht=B+j*(z*.5),bt=V+I*(z*.5);Vt(i,ht+j*.009,bt+I*.009,A,E,H,.02,N+.005,N+X),Vt(e,ht+j*.02,bt+I*.02,A,E,H+.16,.032,N+X,N+X+.04);for(const Dt of[-1,1])Vt(e,ht+A*(Dt*(H*.5+.045))+j*.02,bt+E*(Dt*(H*.5+.045))+I*.02,A,E,.09,.032,N-.02,N+X+.04)}{const[F,B,V]=C(3.24,1.97);Vt(l,F+j*.06,B+I*.06,A,E,.3,.12,V-.23,V+.23),Vt(u,F+j*.115,B+I*.115,A,E,.2,.02,V-.15,V+.15)}{const[F,B]=w(f,v,9.1);Vt(e,F+j*(z*.5+.25),B+I*(z*.5+.25),A,E,1,.5,S-.25,S+.45,S),Vt(o(t.base.soil),F+j*(z*.5+.25),B+I*(z*.5+.25),A,E,.86,.36,S+.41,S+.46)}}{const P=Math.min(_t(v[0],v[1]),_t(h[0],h[1]));_0(e,v,h,z,P-.3,k,P-.3,k,S,e,r),B0(e,v,h,z+.06,k,k,.07),ko(n,v,h,z,P-.3,k)}{const P=_t(f[0],f[1]),A=_t(x[0],x[1]);_0(e,f,x,z,P-.3,k,A-.3,k,S,r,e),B0(e,f,x,z+.06,k,k,.07),ko(n,f,x,z,P-.3,k,A-.3,k)}{const P=b[0]-h[0],A=b[1]-h[1],E=Math.hypot(P,A),j=P/E,I=A/E,_=-I,G=j,T=[h[0]+_*.16,h[1]+G*.16],R=[b[0]+_*.16,b[1]+G*.16];_0(r,T,R,.06,S-.05,Math.min(k,us(Xo.wall.top)),S-.05,Math.min(k,us(Xo.wall.top)),S,r,r);const[q,W]=io(-.75,-.2);ba(t.base.ironBlack,t.base.ceramicWhite,o,q,W,j,I,_,G,S+1.45,.7,.68)}{const P=Math.hypot(M[0]-b[0],M[1]-b[1]),A=(M[0]-b[0])/P,E=(M[1]-b[1])/P,j=E,I=-A,_=Math.min(_t(b[0],b[1]),_t(M[0],M[1])),G=c.streetDoor,T=Math.max(.02,G.at-G.width*.5),R=Math.min(P-.02,G.at+G.width*.5),q=w(b,M,T),W=w(b,M,R),C=_+G.height;T>.05&&(_0(e,b,q,z,_-.3,k,_-.3,k,S,e,r),ko(n,b,q,z,_-.3,k)),P-R>.05&&(_0(e,W,M,z,_-.3,k,_-.3,k,S,e,r),ko(n,W,M,z,_-.3,k)),_0(e,q,W,z,C,k,C,k,S,e,r),B0(e,b,M,z+.06,k,k,.07),ko(n,q,W,z,C,k);const F=w(b,M,G.at);Vt(i,F[0],F[1],A,E,G.width,.08,_-.05,C),Vt(a,F[0]+j*(z*.5+.04),F[1]+I*(z*.5+.04),A,E,G.width+.1,.06,_+.02,C+.02);for(let H=-3;H<=3;H++){const X=H*(G.width/7);Vt(d,F[0]+A*X+j*(z*.5+.075),F[1]+E*X+I*(z*.5+.075),A,E,.03,.018,_+.04,C)}const B=[b[0]-A*1.65+j*(z*.5+.09),b[1]-E*1.65+I*(z*.5+.09)],V=[M[0]-A*.35+j*(z*.5+.09),M[1]-E*.35+I*(z*.5+.09)];_0(i,B,V,.14,C+.02,C+.14);for(const H of[-.52,.52])Vt(p,F[0]+A*H+j*(z*.5+.08),F[1]+E*H+I*(z*.5+.08),A,E,.09,.08,C-.04,C+.09);const N=w(b,M,1.9);Vt(l,N[0]+j*(z*.5+.04),N[1]+I*(z*.5+.04),A,E,.14,.08,_+1.15,_+1.38),Vt(i,N[0]+j*(z*.5+.07),N[1]+I*(z*.5+.07),A,E,.16,.14,_+2.38,_+2.52)}{const P=f,A=[-41.6,30.35],E=_t(P[0],P[1]),j=_t(A[0],A[1]),I=2.05,_=1.55;_0(e,P,A,.24,E-.3,E+I,j-.3,j+_,Math.min(E,j)),B0(e,P,A,.3,E+I,j+_,.07),ko(n,P,A,.24,E-.3,E+I,j-.3,j+_);const G=A[0]-P[0],T=A[1]-P[1],R=Math.hypot(G,T),q=G/R,W=T/R,C=-W,F=q,B=o(t.base.pot),V=o(t.base.soil),N=o(t.leaf);N.seed=.65;for(let H=0;H<5;H++){const X=.14+H*.18,ht=Mt(P[0],A[0],X)+C*.2,bt=Mt(P[1],A[1],X)+F*.2,Pt=_t(ht,bt)+1.05+H%2*.26;Vt(B,ht,bt,q,W,.2,.16,Pt-.16,Pt-.04),Vt(B,ht,bt,q,W,.26,.2,Pt-.04,Pt+.06),Vt(V,ht,bt,q,W,.21,.15,Pt+.04,Pt+.08),Vt(N,ht+C*.02,bt+F*.02,q,W,.24,.18,Pt+.07,Pt+.24)}}}function sp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.maroonMetal),a=o(t.base.ironBlack),d=o(t.base.ironGreen),i=o(t.greyBin),p=o(t.base.steel),u=o(t.base.timberDark),m=o(t.base.timberBench),l=o(t.base.painted),c=xo.recess.points,f=us(xo.recess.top);for(let v=0;v+1<c.length;v++){const h=c[v],x=c[v+1],b=_t(h[0],h[1]),M=_t(x[0],x[1]);_0(e,h,x,xo.recess.thickness,b-.3,f,M-.3,f,Math.min(b,M)),B0(e,h,x,xo.recess.thickness+.06,f,f,.07)}{const v=c[0],h=c[1],x=h[0]-v[0],b=h[1]-v[1],M=Math.hypot(x,b),S=x/M,k=b/M,z=k,g=-S,w=[v[0]+S*.65+z*.34,v[1]+k*.65+g*.34],P=[h[0]-S*.75+z*.34,h[1]-k*.75+g*.34],A=_t(w[0],w[1])+.12,E=_t(P[0],P[1])+.12,j=.44;_0(e,w,P,.42,A-.3,A+j,E-.3,E+j,Math.min(A,E)),B0(e,w,P,.5,A+j,E+j,.07),ko(n,w,P,.42,A-.3,A+j,E-.3,E+j);for(const I of[.16,.22]){const _=v[0]+S*.155+z*I,G=v[1]+k*.155+g*I;Zt(l,t0(_,A-.1,G),t0(_,f-.04,G),.02,.02,8)}}{const v=xo.buildings[0],h=v.ring,x=us(v.top),b=Ns(h),[M,S]=ka(h),k=_t(M,S)+.12;Yo(n,n,h,b-.3,x,[],k);const z=qs(Gs(h),!0),g=z.map(([X,ht])=>{const bt=X-M,Dt=ht-S,Pt=Math.hypot(bt,Dt)||1;return[X+bt/Pt*.18,ht+Dt/Pt*.18]}),w=z.map(([X,ht])=>[Mt(X,M,.32),Mt(ht,S,.32)]);Yo(r,r,g,x-.06,x+.05);for(let X=0;X<g.length;X++){const ht=(X+1)%g.length;r.quad(Ue(g[ht][0],x+.05,g[ht][1]),Ue(g[X][0],x+.05,g[X][1]),Ue(w[X][0],x+.24,w[X][1]),Ue(w[ht][0],x+.24,w[ht][1]))}r.horizontal(w,x+.24,!0);const P=h[3],A=h[2],E=A[0]-P[0],j=A[1]-P[1],I=Math.hypot(E,j),_=E/I,G=j/I,T=G,R=-_,q=Math.min(_t(P[0],P[1]),_t(A[0],A[1]))+.12,W=(X,ht,bt,Dt)=>{const Pt=P[0]+_*X,Nt=P[1]+G*X,Wt=Math.min(q+bt,x-.16);Vt(a,Pt+T*.02,Nt+R*.02,_,G,ht+.08,.05,q,Wt+.04,q),Vt(s,Pt+T*.036,Nt+R*.036,_,G,ht,.04,q+.02,Wt,q),Dt&&Vt(a,Pt+T*.058,Nt+R*.058,_,G,.03,.02,q+.02,Wt),ba(t.base.ironBlack,t.yellowBin,o,Pt+_*(ht*.26)+T*.055,Nt+G*(ht*.26)+R*.055,_,G,T,R,(q+Wt)*.56,.18,.22,.018)};W(1.42,1.78,2.04,!0),W(3.38,.94,1.88,!1);const C=h[0],F=h[1],B=1.15,V=8,N=[.06,.35,.65,.94],H=[];for(const X of N){const ht=[Mt(P[0],A[0],X),Mt(P[1],A[1],X)],bt=[Mt(C[0],F[0],X),Mt(C[1],F[1],X)],Dt=[];for(let Pt=0;Pt<=V;Pt++){const Nt=Pt/V,Wt=x+.1+Math.sin(Nt*Math.PI)*B;Dt.push(t0(Mt(ht[0],bt[0],Nt),Wt,Mt(ht[1],bt[1],Nt)))}H.push(Dt);for(let Pt=0;Pt<V;Pt++)Zt(d,Dt[Pt],Dt[Pt+1],.018,.018,6)}for(let X=1;X<V;X++)for(let ht=0;ht+1<H.length;ht++)Zt(d,H[ht][X],H[ht+1][X],.01,.01,5)}{const[v,h]=xo.serviceGate.points,x=Math.min(_t(v[0],v[1]),_t(h[0],h[1]))+.12,b=x+xo.serviceGate.height,M=h[0]-v[0],S=h[1]-v[1],k=Math.hypot(M,S),z=M/k,g=S/k,w=g,P=-z,A=(v[0]+h[0])*.5,E=(v[1]+h[1])*.5;Vt(i,A,E,z,g,k,.08,x-.2,b),Vt(a,A+w*.045,E+P*.045,z,g,.035,.025,x,b),Vt(p,A+w*.045,E+P*.045,z,g,k+.06,.03,b-.05,b+.02)}{const v=xo.buildings[1],h=v.ring,x=us(v.top),b=Ns(h),[M,S]=ka(h),k=_t(M,S)+.12;Yo(n,n,h,b-.3,x,[],k);const z=qs(Gs(h),!0);for(let q=0;q<z.length;q++)B0(n,z[q],z[(q+1)%z.length],.24,x,x,.06);const g=h[3],w=h[2],P=w[0]-g[0],A=w[1]-g[1],E=Math.hypot(P,A),j=P/E,I=A/E,_=I,G=-j,T=(g[0]+w[0])*.5,R=(g[1]+w[1])*.5;Vt(a,T+_*.02,R+G*.02,j,I,.86,.04,k+.4,x-.25),Vt(i,T+_*.036,R+G*.036,j,I,.78,.03,k+.44,x-.29)}{const[v,h]=xo.slattedGate.points,x=_t(v[0],v[1]),b=_t(h[0],h[1]),M=xo.slattedGate.height,S=h[0]-v[0],k=h[1]-v[1],z=Math.hypot(S,k),g=S/z,w=k/z,P=w,A=-g;_0(u,v,h,.08,x-.3,x+M,b-.3,b+M);const E=4;for(let I=0;I<=E;I++){const _=I/E,G=Mt(v[0],h[0],_),T=Mt(v[1],h[1],_),R=Mt(x,b,_);Vt(a,G,T,g,w,.09,.14,R-.3,R+M+.04)}const j=15;for(let I=0;I<j;I++){const _=.12+I/j*(M-.2),G=[v[0]+P*.055,v[1]+A*.055],T=[h[0]+P*.055,h[1]+A*.055];_0(m,G,T,.03,x+_,x+_+.09,b+_,b+_+.09)}}}function np(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.sandstone),d=o(t.concrete),i=o(t.base.ironBlack),p=o(t.base.ironGreen),u=o(t.base.steel),m=o(t.base.glass),l=o(t.base.timberDark),c=o(t.breezeBlock),f=Oi.buildings,v=k=>f.find(z=>z.id===k),h=xo.hotelWing.ring,x=us(xo.hotelWing.top),b=Ns(h);Yo(e,r,h,b-.35,x,[],b),ya(n,h,b-.35,x,.14);{const k=h[2],z=h[1],g=z[0]-k[0],w=z[1]-k[1],P=Math.hypot(g,w),A=g/P,E=w/P,j=-E,I=A;Vt(s,(k[0]+z[0])*.5+j*.08,(k[1]+z[1])*.5+I*.08,A,E,P+.2,.24,x-.14,x+.08);{const R=[k[0]+A*6+j*.14,k[1]+E*6+I*.14],q=[k[0]+A*27+j*.14,k[1]+E*27+I*.14],W=_t(R[0],R[1]),C=_t(q[0],q[1]);_0(a,R,q,.26,W-.3,W+.72,C-.3,C+.72,Math.min(W,C)),B0(d,R,q,.32,W+.72,C+.72,.05)}const _=Tc.features.find(R=>R.id==="picasso-stone-plinth");if(_){const[R,q]=_.points,W=_t(R[0],R[1]),C=_t(q[0],q[1]);_0(a,R,q,.24,W-.3,W+_.height,C-.3,C+_.height,Math.min(W,C)),B0(d,R,q,.3,W+_.height,C+_.height,.05)}{const R=Tc.ramp.ring,q=Ns(R),W=q+Tc.ramp.rise,C=R[0],F=R[1],B=R[3],V=4;for(let X=0;X<V;X++){const ht=X/V,bt=(X+1)/V,Dt=Mt(q+.16,W,bt),Pt=[Mt(C[0],F[0],ht),Mt(C[1],F[1],ht)],Nt=[Mt(C[0],F[0],bt),Mt(C[1],F[1],bt)],Wt=[Mt(B[0],R[2][0],bt),Mt(B[1],R[2][1],bt)],Ht=[Mt(B[0],R[2][0],ht),Mt(B[1],R[2][1],ht)];Vo(d,[Ue(Pt[0],Dt,Pt[1]),Ue(Ht[0],Dt,Ht[1]),Ue(Wt[0],Dt,Wt[1]),Ue(Nt[0],Dt,Nt[1])],0,q-.25)}const N=t0(C[0],q+.96,C[1]),H=t0(F[0],W+.96,F[1]);Zt(i,N,H,.02,.02,8),Zt(i,t0(C[0],q+.52,C[1]),t0(F[0],W+.52,F[1]),.014,.014,6);for(let X=0;X<=3;X++){const ht=X/3,bt=Mt(C[0],F[0],ht),Dt=Mt(C[1],F[1],ht),Pt=Mt(q,W,ht);Zt(i,t0(bt,Pt-.1,Dt),t0(bt,Pt+.96,Dt),.018,.018,6)}}const G=I,T=-j;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=k[0]+A*R,W=k[1]+E*R,C=x-1.06,F=1.65,B=1.1,V=F*.5,N=B*.5;Vt(e,q+j*.032,W+I*.032,A,E,F+.14,.06,C+N,C+N+.055),Vt(e,q+j*.032,W+I*.032,A,E,F+.14,.06,C-N-.055,C-N);for(const ht of[-1,1])Vt(e,q+A*(ht*(V+.035))+j*.032,W+E*(ht*(V+.035))+I*.032,A,E,.07,.06,C-N,C+N);const H=q+j*.024,X=W+I*.024;c.quadUV(Ue(H-G*V,C-N,X-T*V),Ue(H+G*V,C-N,X+T*V),Ue(H+G*V,C+N,X+T*V),Ue(H-G*V,C+N,X-T*V),[0,0],[F,0],[F,B],[0,B])}{const W=_t(-18.6,36.2),C=5.25;Vt(d,-18.6,36.2,A,E,.34,.34,W-.2,W+.18),Zt(p,t0(-18.6,W+.14,36.2),t0(-18.6,W+1.4,36.2),.07,.056,8),Zt(u,t0(-18.6,W+1.38,36.2),t0(-18.6,W+C,36.2),.054,.038,8);const F=t0(-18.6+j*.85,W+C+.24,36.2+I*.85);Zt(u,t0(-18.6,W+C-.06,36.2),F,.024,.018,6),Vt(i,F.x+j*.14,F.z+I*.14,A,E,.22,.36,F.y-.04,F.y+.06),Vt(o(t.base.ceramicWhite),F.x+j*.14,F.z+I*.14,A,E,.16,.26,F.y-.06,F.y-.035)}}const M=v("6465301UF1366N_part2");if(M){const k=M.ring,z=Ns(k),g=us(3.15);Yo(e,e,k,z-.35,g,[],z),ya(n,k,z-.35,g,.14);const w=qs(Gs(k),!0),[P,A]=ka(w),E=w.map(([_,G])=>{const T=_-P,R=G-A,q=Math.hypot(T,R)||1;return[_+T/q*.34,G+R/q*.34]});Yo(e,d,E,g-.18,g+.06);const j=k[7],I=k[0];Zt(u,t0(j[0],g+.95,j[1]),t0(I[0],g+.95,I[1]),.02,.02,6);for(let _=0;_<=5;_++){const G=_/5,T=Mt(j[0],I[0],G),R=Mt(j[1],I[1],G);Zt(u,t0(T,g,R),t0(T,g+.95,R),.016,.016,6)}if(w.length>=4){const _=w[2],G=w[3],T=G[0]-_[0],R=G[1]-_[1],q=Math.hypot(T,R)||1,W=T/q,C=R/q,F=R/q,B=-T/q;{const V=Mt(_[0],G[0],.35),N=Mt(_[1],G[1],.35),H=_t(V,N),X=1.56,ht=2.08;Vt(i,V+F*.018,N+B*.018,W,C,X+.08,.036,H-.05,H+ht+.04),Vt(u,V+F*.032,N+B*.032,W,C,X,.032,H+.01,H+ht-.01);const bt=11;for(let Dt=0;Dt<bt;Dt++){const Pt=Mt(-X*.46,X*.46,Dt/(bt-1));Vt(Dt%2===0?o(t.base.painted):u,V+W*Pt+F*.052,N+C*Pt+B*.052,W,C,.045,.016,H+.03,H+ht-.03)}Vt(i,V+F*.058,N+B*.058,W,C,.024,.016,H+.02,H+ht-.02),Vt(i,V+W*.08+F*.068,N+C*.08+B*.068,W,C,.035,.03,H+.96,H+1.12)}{const V=Mt(_[0],G[0],.78),N=Mt(_[1],G[1],.78),H=_t(V,N),X=.72,ht=.86,bt=H+.52;Vt(i,V+F*.018,N+B*.018,W,C,X+.05,.034,bt-.025,bt+ht+.025);for(let Dt=0;Dt<9;Dt++){const Pt=Mt(bt+.05,bt+ht-.05,Dt/8);Vt(u,V+F*.038,N+B*.038,W,C,X-.02,.022,Pt-.018,Pt+.018)}}}{const _=is.ax,G=is.az;n2(t,o,-10.1,49.2,_,G,1.38,1.04,1.34),n2(t,o,-9.1,50.6,_,G,1.38,1.04,1.34)}}const S=v("6465301UF1366N_part4");if(S){const k=S.ring,z=Ns(k),g=us(12.8);Yo(e,d,k,z-.4,g,[],z),ya(n,k,z-.4,g,.16);const w=qs(Gs(k),!0);for(let T=0;T<w.length;T++){const R=w[T],q=w[(T+1)%w.length];_0(e,R,q,.32,g-.05,g+.55),B0(s,R,q,.4,g+.55,g+.55,.08)}const P=(T,R,q,W,C,F)=>{const B=R[0]-T[0],V=R[1]-T[1],N=Math.hypot(B,V),H=B/N,X=V/N,ht=[us(4.1),us(6.95),us(9.8)],bt=(N-1.6)/C;for(const Nt of ht){const Wt=(T[0]+R[0])*.5+q*(F*.5),Ht=(T[1]+R[1])*.5+W*(F*.5);Vt(e,Wt,Ht,H,X,N-.25,F,Nt-.24,Nt),Vt(d,Wt,Ht,H,X,N-.4,F-.08,Nt-.27,Nt-.235);const fe=Nt+.09,qt=Nt+1.04,he=T[0]+H*.3+q*(F-.06),be=T[1]+X*.3+W*(F-.06),ae=R[0]-H*.3+q*(F-.06),Ut=R[1]-X*.3+W*(F-.06);Zt(u,t0(he,qt,be),t0(ae,qt,Ut),.024,.024,6),Zt(u,t0(he,fe,be),t0(ae,fe,Ut),.016,.016,6);const Ge=Math.floor((N-.6)/.28);for(let ie=0;ie<=Ge;ie++){const oe=ie/Ge,Ie=Mt(he,ae,oe),De=Mt(be,Ut,oe),we=ie%12===0?.02:.01;Zt(u,t0(Ie,Nt,De),t0(Ie,qt,De),we,we,4)}for(let ie=0;ie<=C;ie++){const oe=.8+ie*bt,Ie=T[0]+H*oe+q*(F*.48),De=T[1]+X*oe+W*(F*.48);if(Vt(e,Ie,De,H,X,.2,F*.94,Nt,Nt+2.68),Vt(n,Ie,De,H,X,.05,F*.75,Nt+.06,Nt+2.55),ie<C){const we=.8+(ie+.5)*bt,re=T[0]+H*we,Qt=T[1]+X*we,et=bt*.74;Vt(d,re+q*.018,Qt+W*.018,H,X,bt-.22,.035,Nt,Nt+2.64),Vt(i,re+q*.032,Qt+W*.032,H,X,et+.04,.04,Nt+.01,Nt+2.24),Vt(m,re+q*.056,Qt+W*.056,H,X,et-.04,.025,Nt+.04,Nt+2.19),Vt(l,re+q*.072,Qt+W*.072,H,X,et+.06,.055,Nt+2.18,Nt+2.25),Vt(l,re+q*.072,Qt+W*.072,H,X,et+.06,.055,Nt,Nt+.05);for(const zt of[-.5,-.16,.16,.5])Vt(l,re+H*(zt*et)+q*.074,Qt+X*(zt*et)+W*.074,H,X,.052,.055,Nt+.04,Nt+2.2)}}}const Dt=(T[0]+R[0])*.5+q*(F*.52),Pt=(T[1]+R[1])*.5+W*(F*.52);Vt(e,Dt,Pt,H,X,N-.15,F+.12,g-.26,g),Vt(d,Dt,Pt,H,X,N-.3,F,g-.29,g-.255)},A=[-20.86,10.89],E=[11.55,48.76],j=Math.hypot(E[0]-A[0],E[1]-A[1]);P(A,E,-37.87/j,(E[0]-A[0])/j,11,1.65);const I=[-20,10.16],_=[-9.34,1.2],G=Math.hypot(_[0]-I[0],_[1]-I[1]);P(I,_,(_[1]-I[1])/G,-10.66/G,3,1.35)}}function ap(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.base.ironBlack),a=o(t.base.steel),d=o(t.base.painted),i=o(t.base.timberDark),p=o(t.base.awning);{const[u,m]=bn.tower.centre,l=bn.tower.turn*Math.PI/180,c=Math.cos(l),f=Math.sin(l),v=us(bn.tower.top),h=_t(u,m),x=h-.55,b=2.7*.5,M=2.15*.5,S=(G,T,R)=>[u+G*c-T*f,R,m+G*f+T*c],k=[[-1,-1],[1,-1],[1,1],[-1,1]],z=k.map(([G,T])=>S(G*b,T*b,x)),g=k.map(([G,T])=>S(G*M,T*M,v));for(let G=0;G<4;G++){const T=(G+1)%4;e.quadUV(z[T],z[G],g[G],g[T],[0,x-h],[2.7,x-h],[2.42,v-h],[.28,v-h])}e.quad(g[0],g[3],g[2],g[1]),e.quad(z[0],z[1],z[2],z[3]),Vt(n,u,m,c,f,1.85,1.85,x,v-.12,h),Vt(e,u,m,c,f,2.3,2.3,v-.16,v+.06);const w=v-1.56,P=v-.34,A=((w+P)*.5-x)/(v-x),E=Mt(b,M,A),j=[{nx:f,nz:-c,tx:c,tz:f},{nx:c,nz:f,tx:-f,tz:c},{nx:-f,nz:c,tx:-c,tz:-f},{nx:-c,nz:-f,tx:f,tz:-c}];for(const G of j)for(const T of[-.36,0,.36]){const R=u+G.nx*(E+.012)+G.tx*T,q=m+G.nz*(E+.012)+G.tz*T;Vt(s,R+G.nx*.008,q+G.nz*.008,G.tx,G.tz,.13,.036,w,P);for(const W of[-1,1])Vt(e,R+G.tx*(W*.088)+G.nx*.032,q+G.tz*(W*.088)+G.nz*.032,G.tx,G.tz,.048,.075,w-.04,P+.04);Vt(e,R+G.nx*.034,q+G.nz*.034,G.tx,G.tz,.224,.078,P,P+.05),Vt(e,R+G.nx*.034,q+G.nz*.034,G.tx,G.tz,.224,.078,w-.05,w)}const I=v+2.85;Vt(a,u,m,c,f,.24,.24,v+.04,v+.12),Zt(a,t0(u,v+.06,m),t0(u,I,m),.032,.018,8);const _=(G,T,R,q,W)=>{const C=-R,F=T;Zt(a,t0(u-T*q*.4,G,m-R*q*.4),t0(u+T*q*.6,G,m+R*q*.6),.014,.012,6);for(let B=0;B<W;B++){const V=B/(W-1),N=u+T*Mt(-q*.38,q*.56,V),H=m+R*Mt(-q*.38,q*.56,V),X=Mt(.44,.19,V);Zt(a,t0(N-C*X,G,H-F*X),t0(N+C*X,G,H+F*X),.009,.009,5)}};_(v+1.88,c,f,1.35,6),_(v+2.58,-f,c,1.05,5)}{const u=G1.ninetyMiles,m=u.ring,l=us(u.top),c=Ns(m);Yo(e,e,m,c-.55,l,[],c),ya(n,m,c-.55,l,.14);const f=qs(Gs(m),!0);for(let G=0;G<f.length;G++){const T=f[G],R=f[(G+1)%f.length];B0(e,T,R,.28,l,l,.08)}const v=m[0],h=m[1],x=h[0]-v[0],b=h[1]-v[1],M=Math.hypot(x,b),S=x/M,k=b/M,[z,g]=ka(m);let w=b/M,P=-x/M;((v[0]+h[0])*.5-z)*w+((v[1]+h[1])*.5-g)*P<0&&(w=-w,P=-P);const A=G1.sign,E=v[0]+S*A.along,j=v[1]+k*A.along;Un(t,o,"90miles",E,j,w,P,l-A.below-A.height*.5,A.width,A.height,.032,t.base.ironBlack,.02);const I=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],_=[2.45,2.2,2];for(let G=0;G+1<I.length;G++){const T=I[G],R=I[G+1],q=_t(T[0],T[1]),W=_t(R[0],R[1]),C=_[G];_0(e,T,R,.26,q-.55,q+C,W-.55,W+C,Math.min(q,W)),B0(e,T,R,.32,q+C,W+C,.07),ko(n,T,R,.26,q-.55,q+C,W-.55,W+C);const F=R[0]-T[0],B=R[1]-T[1],V=Math.hypot(F,B),N=F/V,H=B/V,X=H,ht=-N,bt=(T[0]+R[0])*.5,Dt=(T[1]+R[1])*.5,Pt=(q+W)*.5;if(G===0){Vt(s,bt+X*.132,Dt+ht*.132,N,H,1.42,.045,Pt-.08,Pt+2.1);for(const be of[-1,1])Vt(d,bt+N*(be*.33)+X*.15,Dt+H*(be*.33)+ht*.15,N,H,.62,.036,Pt-.02,Pt+2.04);Vt(e,bt+X*.165,Dt+ht*.165,N,H,1.56,.075,Pt+2.1,Pt+2.2);const Nt=1.45,Wt=.98,Ht=[bt-N*Nt+X*.14,Dt-H*Nt+ht*.14],fe=[bt+N*Nt+X*.14,Dt+H*Nt+ht*.14],qt=[fe[0]+X*Wt,fe[1]+ht*Wt],he=[Ht[0]+X*Wt,Ht[1]+ht*Wt];Vo(p,[Ue(Ht[0],Pt+2.38,Ht[1]),Ue(fe[0],Pt+2.38,fe[1]),Ue(qt[0],Pt+2.04,qt[1]),Ue(he[0],Pt+2.04,he[1])],.055),_0(p,he,qt,.035,Pt+1.88,Pt+2.04),Zt(s,t0(he[0],Pt+2,he[1]),t0(qt[0],Pt+2,qt[1]),.018,.018,6);for(const[be,ae]of[[Ht,he],[fe,qt]])Zt(s,t0(be[0],Pt+2.06,be[1]),t0(ae[0],Pt+2,ae[1]),.014,.014,6),Zt(s,t0(be[0],Pt+1.72,be[1]),t0(ae[0],Pt+2,ae[1]),.012,.012,6)}else G===1&&(Vt(s,bt+X*.132,Dt+ht*.132,N,H,1.08,.05,Pt-.08,Pt+1.92),Vt(i,bt+X*.15,Dt+ht*.15,N,H,.98,.04,Pt-.02,Pt+1.88))}}{const u=G1.gardenWall,m=u.points;for(let l=0;l+1<m.length;l++){const c=m[l],f=m[l+1],v=_t(c[0],c[1]),h=_t(f[0],f[1]);_0(e,c,f,u.thickness,v-.45,v+u.height,h-.45,h+u.height,Math.min(v,h)),B0(e,c,f,u.thickness+.06,v+u.height,h+u.height,.07),ko(n,c,f,u.thickness,v-.45,v+u.height,h-.45,h+u.height)}for(const l of[m[0],m[m.length-1]]){const c=_t(l[0],l[1]);Vt(e,l[0],l[1],1,0,.34,.34,c-.45,c+u.height+.12,c),Vt(r,l[0],l[1],1,0,.4,.4,c+u.height+.12,c+u.height+.18)}}}function rp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.concrete),a=o(t.sandstone),d=o(t.base.ironGreen),i=o(t.base.ironBlack),p=o(t.base.painted);{const m=bn.eastTerrace,l=m.ring,c=[l[2],l[1],l[0]];for(let q=0;q+1<c.length;q++){const W=c[q],C=c[q+1],F=Math.hypot(C[0]-W[0],C[1]-W[1]),B=Math.max(1,Math.round(F/5));for(let V=0;V<B;V++){const N=[Mt(W[0],C[0],V/B),Mt(W[1],C[1],V/B)],H=[Mt(W[0],C[0],(V+1)/B),Mt(W[1],C[1],(V+1)/B)],X=_t(N[0],N[1]),ht=_t(H[0],H[1]);_0(e,N,H,m.wallThickness,X-.35,X+m.wallHeight,ht-.35,ht+m.wallHeight,Math.min(X,ht)),B0(r,N,H,m.wallThickness+.08,X+m.wallHeight,ht+m.wallHeight,.07),ko(n,N,H,m.wallThickness,X-.35,X+m.wallHeight,ht-.35,ht+m.wallHeight)}}const f=Ns(l);Yo(s,s,l,f-.3,f+.14);const v=Oi.buildings.find(q=>q.id==="6465801UF1366N_part3"),h=l[3],x=l[4],M=(_t(h[0],h[1])+_t(x[0],x[1]))*.5+3.6;if(v){const q=Ns(v.ring);Yo(e,e,v.ring,q-.35,M,[],q),ya(n,v.ring,q-.35,M,.14)}const S=x[0]-h[0],k=x[1]-h[1],z=Math.hypot(S,k),g=S/z,w=k/z,P=-w,A=g,E=1.8,j=.2,I=[h[0]-g*.2,h[1]-w*.2],_=[x[0]+g*.2,x[1]+w*.2],G=[_[0]+P*E,_[1]+A*E],T=[I[0]+P*E,I[1]+A*E];Vo(n,[Ue(I[0],M,I[1]),Ue(T[0],M,T[1]),Ue(G[0],M,G[1]),Ue(_[0],M,_[1])],j);const R=M-j;for(let q=.9;q<=z-.5;q+=2.6){const W=[h[0]+g*q-P*.08,h[1]+w*q-A*.08],C=[h[0]+g*q+P*(E-.14),h[1]+w*q+A*(E-.14)];_0(n,W,C,.22,R-.34,R+.02,R-.22,R+.02)}}const u=Cs(34.65,-2.78);{const m=vi.points,l=[m[0],m[1],u],c=vi.thickness,f=(v,h,x,b,M,S,k)=>{const z=_t(v[0],v[1])+.12,g=v[0]+b*(c*.5),w=v[1]+M*(c*.5);Vt(i,g+b*.012,w+M*.012,h,x,S+.08,.03,z-.04,z+k+.04),Vt(e,g+b*.04,w+M*.04,h,x,S+.22,.075,z+k+.03,z+k+.13);for(const P of[-1,1]){Vt(e,g+h*(P*(S*.5+.065))+b*.038,w+x*(P*(S*.5+.065))+M*.038,h,x,.09,.07,z-.04,z+k+.06);const A=g+h*(P*S*.25)+b*.025,E=w+x*(P*S*.25)+M*.025;Vt(p,A,E,h,x,S*.47,.035,z,z+k);for(const[j,I]of[[.14,k*.44],[k*.52,k-.14]])Vt(i,A+b*.018,E+M*.018,h,x,S*.34,.012,z+j,z+I),Vt(p,A+b*.022,E+M*.022,h,x,S*.3,.014,z+j+.025,z+I-.025)}Vt(i,g+b*.044,w+M*.044,h,x,.018,.012,z,z+k)};for(let v=0;v+1<l.length;v++){const h=l[v],x=l[v+1],b=x[0]-h[0],M=x[1]-h[1],S=Math.hypot(b,M),k=b/S,z=M/S,g=z,w=-k,P=Math.max(2,Math.round(S/4.2));for(let A=0;A<P;A++){const E=[Mt(h[0],x[0],A/P),Mt(h[1],x[1],A/P)],j=[Mt(h[0],x[0],(A+1)/P),Mt(h[1],x[1],(A+1)/P)],I=_t((E[0]+j[0])*.5,(E[1]+j[1])*.5),_=v===1&&A===P-1?2.38:v===1?2.22:2.12,G=I+_,T=Math.min(_t(E[0],E[1]),_t(j[0],j[1]));_0(e,E,j,c,T-.45,G,T-.45,G,T),B0(e,E,j,c+.08,G,G,.08),ko(n,E,j,c,T-.45,G);const R=_t(E[0],E[1]);Vt(e,E[0]+g*.09,E[1]+w*.09,k,z,.38,c+.2,R-.45,G+.1,R),Vt(e,E[0]+g*.09,E[1]+w*.09,k,z,.44,c+.26,G+.1,G+.16)}if(v===l.length-2){const A=_t(x[0],x[1]),E=2.46;Vt(e,x[0]+g*.08,x[1]+w*.08,k,z,.46,c+.24,A-.45,A+E,A),Vt(e,x[0]+g*.08,x[1]+w*.08,k,z,.52,c+.3,A+E,A+E+.08,A);const j=[x[0]-g*4.2,x[1]-w*4.2],I=_t(j[0],j[1]);_0(e,x,j,.28,A-.45,A+2.25,I-.45,I+2.25,Math.min(A,I)),B0(e,x,j,.34,A+2.25,I+2.25,.07),ko(n,x,j,.28,A-.45,A+2.25,I-.45,I+2.25)}v===1&&(f([Mt(h[0],x[0],.72),Mt(h[1],x[1],.72)],k,z,g,w,1.62,1.98),f([Mt(h[0],x[0],.28),Mt(h[1],x[1],.28)],k,z,g,w,1.5,1.88))}}{const m=Cs(35.65,-2.92),l=[u,m,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,f=1.38;for(let v=0;v+1<l.length;v++){const h=l[v],x=l[v+1],b=_t(h[0],h[1]),M=_t(x[0],x[1]),S=Math.min(b,M);_0(a,h,x,.34,b-.4,b+c,M-.4,M+c,S),B0(s,h,x,.4,b+c,M+c,.06);const k=Math.hypot(x[0]-h[0],x[1]-h[1]),z=b+c+.06+f,g=M+c+.06+f,w=b+c+.14,P=M+c+.14;Zt(d,t0(h[0],z,h[1]),t0(x[0],g,x[1]),.022,.022,6),Zt(d,t0(h[0],w,h[1]),t0(x[0],P,x[1]),.018,.018,6);const A=Math.max(1,Math.round(k/2.2));for(let j=0;j<=A;j++){const I=j/A,_=Mt(h[0],x[0],I),G=Mt(h[1],x[1],I),T=Mt(b+c+.04,M+c+.04,I),R=Mt(z+.04,g+.04,I);Vt(d,_,G,1,0,.055,.055,T,R)}const E=Math.max(2,Math.floor(k/.15));for(let j=1;j<E;j++){const I=j/E,_=Mt(h[0],x[0],I),G=Mt(h[1],x[1],I),T=Mt(w,P,I),R=Mt(z,g,I);Zt(d,t0(_,T,G),t0(_,R,G),.01,.01,4)}}}}function cp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.concrete),d=o(t.greyBin),i=o(t.base.glass),p=o(t.base.timberDark),u=o(t.base.timber),m=o(t.azulejo),l=o(t.base.ironBlack),c=o(t.base.ironGreen),f=o(t.base.steel),v=o(t.base.lawn),h=Oi.buildings;for(const x of h){if(!x.floors||x.floors<=0||!x.ring||x.ring.length<3||Uf.has(x.id)||Of.has(x.id))continue;const b=Gs(x.ring);if(b.length<3||Math.abs(Bo(b))<1)continue;const[M,S,k,z]=Ui(b),[g,w]=ka(b),P=g>=-118&&k>=-118,A=g>=-136&&w<=-25;if(!P&&!A||M>44||z<-85||S>106)continue;const E=Ns(b),j=_t(g,w),I=x.floors>=5,_=x.id==="6364501UF1366S_part5",G=x.id==="6365201UF1366N_part2",T=x.id==="6265501UF1366N_part4",R=x.id==="6265501UF1366N_part5",q=I?bo(x.floors,5,11)*3.05:T?3.45:x.floors===1?3.25:6.15,W=j+q,C=_||T||R,F=T||R||_||G||I,B=F?e:n;if(Yo(B,I?a:C?B:r,b,E-.45,W,x.holes??[],E),F&&ya(n,b,E-.45,W,.14),I){const V=qs(b,!0);for(let N=0;N<V.length;N++){const H=V[N],X=V[(N+1)%V.length];_0(e,H,X,.34,W-.05,W+.7),B0(e,H,X,.4,W+.7,W+.7,.07);const ht=X[0]-H[0],bt=X[1]-H[1],Dt=Math.hypot(ht,bt);if(Dt<4.5)continue;const Pt=ht/Dt,Nt=bt/Dt,Wt=bt/Dt,Ht=-ht/Dt,fe=Math.min(x.floors,10),qt=1.25,he=Math.max(2,Math.floor((Dt-1.2)/3.8)),be=(Dt-1.2)/he;for(let ae=1;ae<fe;ae++){const Ut=j+ae*3.05;Vt(e,(H[0]+X[0])*.5+Wt*(qt*.5),(H[1]+X[1])*.5+Ht*(qt*.5),Pt,Nt,Dt-.5,qt,Ut-.2,Ut+.04),Vt(a,(H[0]+X[0])*.5+Wt*(qt*.5),(H[1]+X[1])*.5+Ht*(qt*.5),Pt,Nt,Dt-.65,qt-.08,Ut-.23,Ut-.195);const Ge=H[0]+Pt*.45+Wt*(qt-.06),ie=H[1]+Nt*.45+Ht*(qt-.06),oe=X[0]-Pt*.45+Wt*(qt-.06),Ie=X[1]-Nt*.45+Ht*(qt-.06);Zt(f,t0(Ge,Ut+1.04,ie),t0(oe,Ut+1.04,Ie),.022,.022,5),Zt(f,t0(Ge,Ut+.12,ie),t0(oe,Ut+.12,Ie),.015,.015,5);const De=Math.max(4,Math.floor((Dt-.9)/.55));for(let we=0;we<=De;we++){const re=we/De,Qt=Mt(Ge,oe,re),et=Mt(ie,Ie,re);Zt(f,t0(Qt,Ut+.04,et),t0(Qt,Ut+1.04,et),.011,.011,4)}for(let we=0;we<=he;we++){const re=.6+we*be;if(Vt(e,H[0]+Pt*re+Wt*(qt*.48),H[1]+Nt*re+Ht*(qt*.48),Pt,Nt,.18,qt*.92,Ut+.04,Ut+2.86),we<he){const Qt=.6+(we+.5)*be,et=H[0]+Pt*Qt,zt=H[1]+Nt*Qt,mt=be*.72;Vt(a,et+Wt*.016,zt+Ht*.016,Pt,Nt,be-.2,.032,Ut+.04,Ut+2.8),Vt(l,et+Wt*.03,zt+Ht*.03,Pt,Nt,mt,.036,Ut+.06,Ut+2.26),Vt(i,et+Wt*.052,zt+Ht*.052,Pt,Nt,mt-.08,.024,Ut+.1,Ut+2.22),Vt(p,et+Wt*.066,zt+Ht*.066,Pt,Nt,mt+.04,.045,Ut+2.2,Ut+2.27);for(const Et of[-.5,0,.5])Vt(p,et+Pt*(Et*mt)+Wt*.066,zt+Nt*(Et*mt)+Ht*.066,Pt,Nt,.05,.045,Ut+.08,Ut+2.22)}}}}}else{const V=qs(b,!0);if(C)for(let N=0;N<V.length;N++){const H=V[N],X=V[(N+1)%V.length];_0(e,H,X,.28,W-.05,W+.34),B0(e,H,X,.34,W+.34,W+.34,.07)}else Xf(r,s,b,W,x.holes??[]);for(let N=0;N<V.length;N++){if(_&&(N===4||N===8||N===19)||G&&(N===0||N===6)||T||R)continue;const H=V[N],X=V[(N+1)%V.length],ht=X[0]-H[0],bt=X[1]-H[1],Dt=Math.hypot(ht,bt);if(Dt<3.6)continue;const Pt=(H[0]+X[0])*.5,Nt=(H[1]+X[1])*.5;if(Pt<-122||Pt>34||Nt<-75||Nt>92)continue;const Wt=ht/Dt,Ht=bt/Dt,fe=bt/Dt,qt=-ht/Dt,he=_t(Pt,Nt),be=Math.min(3,Math.max(1,Math.floor((Dt-1.2)/3.4)));for(let ae=0;ae<be;ae++){const Ut=(ae+.5)/be,Ge=Mt(H[0],X[0],Ut),ie=Mt(H[1],X[1],Ut),oe=_t(Ge,ie);o2(t,o,Ge,ie,Wt,Ht,fe,qt,oe+1.05,1.05,1.2,!0),x.floors>=2&&o2(t,o,Ge,ie,Wt,Ht,fe,qt,oe+3.95,1.05,1.2,!0)}Dt>5&&N===0&&ba(t.base.timberDark,t.base.ceramicWhite,o,H[0]+Wt*.75,H[1]+Ht*.75,Wt,Ht,fe,qt,he+1.55,.24,.18,.025)}if(T){const N=V[0],H=V[1],X=H[0]-N[0],ht=H[1]-N[1],bt=Math.hypot(X,ht)||1,Dt=X/bt,Pt=ht/bt,Nt=ht/bt,Wt=-X/bt;{const Ht=Mt(N[0],H[0],.84),fe=Mt(N[1],H[1],.84),qt=_t(Ht,fe),he=1.02,be=2.08;Vt(l,Ht+Nt*.02,fe+Wt*.02,Dt,Pt,he+.08,.04,qt-.05,qt+be+.04),Vt(u,Ht+Nt*.036,fe+Wt*.036,Dt,Pt,he,.04,qt,qt+be);for(const ae of[-.46,0,.46])Vt(p,Ht+Dt*(ae*he)+Nt*.056,fe+Pt*(ae*he)+Wt*.056,Dt,Pt,.045,.018,qt+.02,qt+be-.02);Vt(f,Ht-Dt*.36+Nt*.068,fe-Pt*.36+Wt*.068,Dt,Pt,.03,.035,qt+.98,qt+1.12),ba(t.base.ironBlack,t.base.ceramicWhite,o,Ht-Dt*.72,fe-Pt*.72,Dt,Pt,Nt,Wt,qt+1.56,.22,.16,.02),Vt(l,Ht-Dt*.72+Nt*.08,fe-Pt*.72+Wt*.08,Dt,Pt,.14,.14,qt+1.78,qt+2.04)}{const Ht=Mt(N[0],H[0],.48),fe=Mt(N[1],H[1],.48);Fa(t,o,Ht,fe,Dt,Pt,Nt,Wt,_t(Ht,fe)+1.02,1.56,1.16,.16);const qt=Mt(N[0],H[0],.16),he=Mt(N[1],H[1],.16);Fa(t,o,qt,he,Dt,Pt,Nt,Wt,_t(qt,he)+1.04,.9,1.08,.24)}{const Ht=Mt(N[0],H[0],.52)-Nt*1.4,fe=Mt(N[1],H[1],.52)-Wt*1.4,qt=2.45;Vt(e,Ht,fe,Dt,Pt,3.6,3.2,W-.1,W+qt,j),Vt(n,Ht,fe,Dt,Pt,3.3,2.9,W-.1,W+qt-.08,j),Vt(e,Ht,fe,Dt,Pt,3.74,3.34,W+qt,W+qt+.07,j),Fa(t,o,Ht+Nt*1.6,fe+Wt*1.6,Dt,Pt,Nt,Wt,W+.72,.78,1.02,.32)}if(V.length>=8){const Ht=V[7],fe=V[0],qt=fe[0]-Ht[0],he=fe[1]-Ht[1],be=Math.hypot(qt,he)||1,ae=qt/be,Ut=he/be,Ge=he/be,ie=-qt/be,oe=(Ht[0]+fe[0])*.5,Ie=(Ht[1]+fe[1])*.5;Fa(t,o,oe,Ie,ae,Ut,Ge,ie,_t(oe,Ie)+1.05,1.15,1.12,.22)}}if(R)for(let N=0;N<V.length;N++){const H=V[N],X=V[(N+1)%V.length],ht=X[0]-H[0],bt=X[1]-H[1],Dt=Math.hypot(ht,bt);if(Dt<3)continue;const Pt=ht/Dt,Nt=bt/Dt,Wt=bt/Dt,Ht=-ht/Dt;if(Wt<.25&&Ht>-.25)continue;const fe=(H[0]+X[0])*.5,qt=(H[1]+X[1])*.5,he=_t(fe,qt);Fa(t,o,fe,qt,Pt,Nt,Wt,Ht,he+3.85,1.05,1.18,.24)}if(G){const N=wa.southGableWall,[H,X]=N.wallStart,[ht,bt]=N.wallEnd,Dt=ht-H,Pt=bt-X,Nt=Math.hypot(Dt,Pt)||1,Wt=Dt/Nt,Ht=Pt/Nt,fe=Pt/Nt,qt=-Dt/Nt,he=-fe,be=-qt,ae=o(t.base.painted),Ut=N.window,Ge=Mt(H,ht,Ut.t),ie=Mt(X,bt,Ut.t),oe=_t(Ge,ie),Ie=Ut.width*.5,De=oe+Ut.sillHeight,we=oe+Ut.springHeight,re=Ut.archTopHeight-Ut.springHeight,Qt=10;for(let mt=0;mt<Qt;mt++){const Et=-Ie+Ut.width*mt/Qt,Rt=-Ie+Ut.width*(mt+1)/Qt,Lt=(Et+Rt)*.5,Bt=Rt-Et+.004,Xt=Lt/Ie,se=we+re*Math.sqrt(Math.max(0,1-Xt*Xt));Vt(i,Ge+Wt*Lt+fe*.015,ie+Ht*Lt+qt*.015,Wt,Ht,Bt,.03,De+.01,se);const ce=Ie+.07,te=Lt/ce,me=we+(re+.08)*Math.sqrt(Math.max(0,1-te*te));Vt(e,Ge+Wt*Lt+fe*.025,ie+Ht*Lt+qt*.025,Wt,Ht,Bt+.012,.05,se,me)}Vt(e,Ge+fe*.045,ie+qt*.045,Wt,Ht,Ut.width+.14,.09,De-.05,De+.01);const et=Ut.grilleDepth,zt=we+.04;for(let mt=0;mt<Ut.verticalBars;mt++){const Et=Mt(-Ie,Ie,mt/(Ut.verticalBars-1)),Rt=Ge+Wt*Et+fe*et,Lt=ie+Ht*Et+qt*et;Zt(l,t0(Rt,De+.01,Lt),t0(Rt,zt,Lt),.01,.01,6)}for(let mt=0;mt<Ut.horizontalBars;mt++){const Et=Mt(De+.06,zt-.06,mt/(Ut.horizontalBars-1));Zt(l,t0(Ge-Wt*(Ie+.015)+fe*et,Et,ie-Ht*(Ie+.015)+qt*et),t0(Ge+Wt*(Ie+.015)+fe*et,Et,ie+Ht*(Ie+.015)+qt*et),.011,.011,6)}for(const mt of[-1,1])for(const Et of[De+.12,zt-.1]){const Rt=Ge+Wt*(mt*Ie),Lt=ie+Ht*(mt*Ie);Zt(l,t0(Rt,Et,Lt),t0(Rt+fe*et,Et,Lt+qt*et),.009,.009,5)}{const mt=Mt(H,ht,.91),Et=Mt(X,bt,.91),Rt=_t(mt,Et),Lt=Rt+.44,Bt=Rt+1.04;Vt(ae,mt+fe*.011,Et+qt*.011,Wt,Ht,.44,.022,Lt-.01,Bt+.01),Vt(l,mt+fe*.014,Et+qt*.014,Wt,Ht,.38,.024,Lt+.025,Bt-.025),Vt(ae,mt+fe*.018,Et+qt*.018,Wt,Ht,.35,.028,Lt+.038,Bt-.038),Vt(f,mt-Wt*.12+fe*.033,Et-Ht*.12+qt*.033,Wt,Ht,.03,.01,(Lt+Bt)*.5-.028,(Lt+Bt)*.5+.028)}{const mt=N.downpipe,Et=Mt(H,ht,mt.t)+fe*mt.offsetFromWall,Rt=Mt(X,bt,mt.t)+qt*mt.offsetFromWall,Lt=_t(Et,Rt);Zt(ae,t0(Et,Lt+mt.bottomHeight,Rt),t0(Et,Lt+mt.topHeight,Rt),mt.radius,mt.radius,10),Zt(ae,t0(Et,Lt+mt.topHeight-.1,Rt),t0(Et,Lt+mt.topHeight+.02,Rt),mt.radius*1.15,mt.radius*1.55,10);for(const Bt of[.14,.52,.88]){const Xt=Lt+Mt(mt.bottomHeight,mt.topHeight,Bt);Zt(ae,t0(Et,Xt-.015,Rt),t0(Et,Xt+.015,Rt),mt.radius*1.18,mt.radius*1.18,10)}}for(let Et=0;Et<6;Et++){const Rt=[Mt(H,ht,Et/6)+fe*.015,Mt(X,bt,Et/6)+qt*.015],Lt=[Mt(H,ht,(Et+1)/6)+fe*.015,Mt(X,bt,(Et+1)/6)+qt*.015],Bt=_t(Rt[0],Rt[1]),Xt=_t(Lt[0],Lt[1]);_0(d,Rt,Lt,.03,Bt-.06,Bt+.14,Xt-.06,Xt+.14,Math.min(Bt,Xt))}{const mt=[H+he*.14,X+be*.14],Et=[ht+he*.14,bt+be*.14];B0(e,mt,Et,.34,W+.06,W+.06,.14);const Rt=Math.floor((Nt-.6)/.22);for(let Lt=0;Lt<=Rt;Lt++){const Bt=.04+.92*(Lt/Math.max(1,Rt)),Xt=Mt(H,ht,Bt),se=Mt(X,bt,Bt);Zt(s,t0(Xt+he*.24,W+.14,se+be*.24),t0(Xt+he*.95,W+.34,se+be*.95),.085,.08,6)}}{const mt=Mt(H,ht,.56)+he*1.15,Et=Mt(X,bt,.56)+be*1.15,Rt=W-.05,Lt=W+1.08;Vt(e,mt,Et,Wt,Ht,1.18,.64,Rt,Lt,j),Vt(n,mt,Et,Wt,Ht,.9,.36,Rt,Lt-.08,j),Vt(e,mt,Et,Wt,Ht,1.24,.7,Lt-.08,Lt+.04,j);const Bt=Lt+.04,Xt=Bt+.36,se=.44,ce=.52;Vt(l,mt,Et,Wt,Ht,se*.62,ce*.78,Bt,Bt+.22);const te=6;for(let me=0;me<te;me++){const pe=me/te,Ye=(me+1)/te,Me=(pe+Ye)*.5,Kt=se*(1-Me*.85),Le=Mt(Bt,Xt,pe),Je=Mt(Bt,Xt,Ye)+.015;for(const Ze of[-1,1]){const g0=Ze*(Kt*.5);Vt(s,mt+Wt*g0,Et+Ht*g0,Wt,Ht,.075,ce,Le,Je)}}Zt(s,t0(mt-he*(ce*.52),Xt+.02,Et-be*(ce*.52)),t0(mt+he*(ce*.52),Xt+.02,Et+be*(ce*.52)),.055,.055,6)}{const mt=A0(136.15,-1.9),Et=A0(139.55,-1.9),Rt=A0(136.15,-4.1),Lt=A0(139.55,-4.1),Bt=.44,Xt=_t(mt[0],mt[1]),se=_t(Et[0],Et[1]),ce=_t(Rt[0],Rt[1]);_0(e,mt,Et,.28,Xt-.35,Xt+Bt,se-.35,se+Bt,Math.min(Xt,se)),B0(e,mt,Et,.34,Xt+Bt,se+Bt,.055),ko(n,mt,Et,.28,Xt-.35,Xt+Bt,se-.35,se+Bt),_0(e,mt,Rt,.28,Xt-.35,Xt+Bt,ce-.35,ce+Bt,Math.min(Xt,ce)),B0(e,mt,Rt,.34,Xt+Bt,ce+Bt,.055),ko(n,mt,Rt,.28,Xt-.35,Xt+Bt,ce-.35,ce+Bt);const te=Math.min(Xt,se,ce)+Bt-.04;Yo(v,v,[mt,Et,Lt,Rt],te-.35,te);const[me,pe]=wa.junctionLantern.at,Ye=_t(me,pe);Vt(e,me,pe,Wt,Ht,.54,.54,Ye-.3,Ye+Bt+.02,Ye),Vt(c,me,pe,Wt,Ht,.28,.28,Ye+Bt+.01,Ye+Bt+.06);for(const Me of[-.1,.1])for(const Kt of[-.1,.1]){const Le=me+Wt*Me-Ht*Kt,Je=pe+Ht*Me+Wt*Kt;Zt(f,t0(Le,Ye+Bt+.05,Je),t0(Le,Ye+Bt+.085,Je),.013,.013,6)}}}}}{const x=[-62.95,53.61],b=[-49.77,45.71],M=b[0]-x[0],S=b[1]-x[1],k=Math.hypot(M,S),z=M/k,g=S/k,w=g,P=-z,A=Mt(x[0],b[0],.72),E=Mt(x[1],b[1],.72),j=_t(A,E),I=2.6,_=.55,G=j+2.05,T=.98;for(const qt of[-1,1]){const he=A+z*(qt*(T+.24))+w*(_*.5),be=E+g*(qt*(T+.24))+P*(_*.5);Vt(e,he,be,z,g,.48,_,j-.3,j+3.2,j)}const R=10;for(let qt=0;qt<R;qt++){const he=Mt(-T,T,qt/R),be=Mt(-T,T,(qt+1)/R),ae=(he+be)*.5,Ut=G+Math.sqrt(Math.max(0,T*T-ae*ae));Vt(e,A+z*ae+w*(_*.5),E+g*ae+P*(_*.5),z,g,be-he+.02,_,Ut,j+3.2,j)}Vt(e,A+w*(_*.52),E+P*(_*.52),z,g,I+.14,_+.1,j+3.18,j+3.3,j),Vt(i,A+w*.06,E+P*.06,z,g,1.72,.05,j+.04,j+2.38),Vt(p,A+w*.09,E+P*.09,z,g,.07,.06,j+.04,j+2.38),Vt(p,A+w*.09,E+P*.09,z,g,1.8,.06,j+2.36,j+2.44);for(const qt of[-1,1])Vt(p,A+z*(qt*.88)+w*.09,E+g*(qt*.88)+P*.09,z,g,.07,.06,j+.04,j+2.38);const q=Mt(x[0],b[0],.48),W=Mt(x[1],b[1],.48),C=_t(q,W);Un(t,o,"oficinas-board",q,W,w,P,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[qt,he,be,ae]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Ut=Mt(x[0],b[0],qt),Ge=Mt(x[1],b[1],qt),ie=_t(Ut,Ge);Vt(i,Ut+w*.03,Ge+P*.03,z,g,he-.14,.04,ie+be+.06,ie+ae-.06),Vt(p,Ut+w*.05,Ge+P*.05,z,g,he,.06,ie+ae-.08,ie+ae),Vt(p,Ut+w*.05,Ge+P*.05,z,g,he,.06,ie+be,ie+be+.08);for(const oe of[-1,1])Vt(p,Ut+z*(oe*(he*.5-.04))+w*.05,Ge+g*(oe*(he*.5-.04))+P*.05,z,g,.08,.06,ie+be,ie+ae);Vt(e,Ut+w*.16,Ge+P*.16,z,g,he+.36,.26,ie+ae+.04,ie+ae+.16,ie)}const F=[-49.37,46.04],B=[-45.29,43.53],V=B[0]-F[0],N=B[1]-F[1],H=Math.hypot(V,N),X=V/H,ht=N/H,bt=ht,Dt=-X,Pt=Mt(F[0],B[0],.5),Nt=Mt(F[1],B[1],.5),Wt=_t(Pt,Nt);Vt(i,Pt+bt*.04,Nt+Dt*.04,X,ht,1.45,.05,Wt+.05,Wt+2.25),Vt(p,Pt+bt*.06,Nt+Dt*.06,X,ht,1.55,.06,Wt+2.22,Wt+2.3),Vt(p,Pt+bt*.06,Nt+Dt*.06,X,ht,.07,.06,Wt+.05,Wt+2.25),Un(t,o,"comunidad",Pt,Nt,bt,Dt,Wt+2.86,2.45,.56,.03,t.base.timberDark,.02);const Ht=-47.6,fe=35.8;Kf(t,o,Ht,fe,-.45,-.89,_t(Ht,fe)+.04)}{const x=ln.frame.origin,b=ln.frame.toward,M=s0(x,[b[0]-x[0],b[1]-x[1]]),S=(I,_)=>pt(M,I,-_),k=M.ax,z=M.az,g=.62,w=1.05,P=ln.wall.thickness,A=ln.wall.pierWidth,E=(I,_)=>{const[G,T]=S(I,_),R=_t(G,T);Vt(n,G,T,k,z,A,A,R-.28,R+w,R),Vt(n,G,T,k,z,A+.06,A+.06,R+w,R+w+.05)},j=(I,_,G,T,R,q)=>{const W=S(I,_),C=S(G,T);if(Math.hypot(C[0]-W[0],C[1]-W[1])<.15)return;const F=_t(W[0],W[1]),B=_t(C[0],C[1]);_0(n,W,C,q,F-.28,F+R,B-.28,B+R,Math.min(F,B)),B0(n,W,C,q+.05,F+R,B+R,.05)};for(const I of ln.patios){const _=I.kind==="verge",G=_?ln.wall.vergeHeight:g,T=_?ln.wall.vergeThickness:P,R="gate"in I&&Array.isArray(I.gate)?I.gate:null;if(R){const[q,W]=R;q-I.s0>.35&&j(I.s0,I.oFront,q-A*.4,I.oFront,G,T),I.s1-W>.35&&j(W+A*.4,I.oFront,I.s1,I.oFront,G,T),E(q,I.oFront),E(W,I.oFront);const C=S(q+A*.45,I.oFront),F=S(W-A*.45,I.oFront),B=Math.min(_t(C[0],C[1]),_t(F[0],F[1]));if(Math.hypot(F[0]-C[0],F[1]-C[1])>.3){_0(p,C,F,.045,B+.22,B+.29),_0(p,C,F,.045,B+.78,B+.85);const N=7;for(let H=0;H<N;H++){const X=(H+.5)/N,ht=Mt(C[0],F[0],X),bt=Mt(C[1],F[1],X);Vt(u,ht,bt,k,z,.065,.032,B+.06,B+.96)}}}else j(I.s0,I.oFront,I.s1,I.oFront,G,T);if(_||(E(I.s0,I.oFront),E(I.s1,I.oFront)),I.northWall&&j(I.s0,I.oFront,I.s0,I.oBack,g+.25,P),I.southWall&&j(I.s1,I.oFront,I.s1,I.oBack,g+.25,P),I.bench&&R){const q=R[0]>(I.s0+I.s1)*.5?I.s0+1.35:I.s1-1.35,[W,C]=S(q,I.oFront-.55),F=_t(W,C);Vt(n,W,C,k,z,1.15,.42,F-.22,F+.46,F),Vt(m,W,C,k,z,1.18,.44,F+.46,F+.5)}}}}function ip(t,o){const e=o(Hf());tp(t,o,e),Qf(t,o),ep(t,o,e),op(t,o,e),sp(t,o,e),np(t,o,e),ap(t,o,e),rp(t,o,e),cp(t,o,e)}const Gh=()=>Ve({key:"e1-clay",surface:C2+`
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
}`});function In(t,o,e,n,r){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quad(o,e,n,r):t.quad(o,r,n,e)}function ec(t,o,e,n,r,s,a,d,i){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quadUV(o,e,n,r,s,a,d,i):t.quadUV(o,r,n,e,s,i,d,a)}function ga(t,o,e,n,r,s,a,d,i,p){const u=a1(o,e,r);u[0]*p[0]+u[1]*p[1]+u[2]*p[2]>=0?t.quadUV(o,e,n,r,s,a,d,i):t.quadUV(o,r,n,e,s,i,d,a)}function Z0(t,o,e,n){const[r,s,a,d]=o,p=(s[2]-r[2])*(d[0]-r[0])-(s[0]-r[0])*(d[2]-r[2])>=0?[r,s,a,d]:[r,d,a,s],u=Math.min(p[0][1],p[1][1],p[2][1],p[3][1]),m=n!==void 0?Math.min(n,u-.02):void 0;Vo(t,p,Math.max(.02,e),m)}function ji(t,o,e,n,r,s,a){const d=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(d)<1e-8)return;const[i,p,u,m,l,c]=d>0?[o,e,n,r,s,a]:[o,n,e,r,a,s],f=a1(i,p,u),v=t.vertex(i,f,m[0],m[1]),h=t.vertex(p,f,l[0],l[1]),x=t.vertex(u,f,c[0],c[1]);t.tri(v,h,x)}function vr(t,o,e,n){if(t.length<3)return[];const r=[],s=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const d=t[a],i=t[(a+t.length-1)%t.length],p=s(d),u=s(i);if(p!==u){const m=d[o]-i[o],l=Math.abs(m)>1e-12?(e-i[o])/m:0,c=o===0?1:0,f=[0,0];f[o]=e,f[c]=i[c]+l*(d[c]-i[c]),r.push(f)}p&&r.push(d)}return r}function Go(t,o,e,n,r=[],s=(a,d)=>[a,d]){const a=v=>v.length>1&&v[0][0]===v[v.length-1][0]&&v[0][1]===v[v.length-1][1]?v.slice(0,-1):[...v],d=a(o);if(d.length<3)return;const i=r.map(a).filter(v=>v.length>=3),p=[...d,...i.flat()],u=Kn.triangulateShape(d.map(([v,h])=>new D0(v,h)),i.map(v=>v.map(([h,x])=>new D0(h,x)))),[m,l]=Ui(d),c=Math.floor(m/e)*e,f=Math.floor(l/e)*e;for(const[v,h,x]of u){const b=[p[v],p[h],p[x]],M=Math.min(b[0][0],b[1][0],b[2][0]),S=Math.max(b[0][0],b[1][0],b[2][0]),k=Math.min(b[0][1],b[1][1],b[2][1]),z=Math.max(b[0][1],b[1][1],b[2][1]),g=Math.floor((M-c)/e),w=Math.floor((S-c)/e),P=Math.floor((k-f)/e),A=Math.floor((z-f)/e);for(let E=g;E<=w;E++){const j=c+E*e,I=j+e;let _=vr(b,0,j,!0);if(_=vr(_,0,I,!1),!(_.length<3))for(let G=P;G<=A;G++){const T=f+G*e,R=T+e;let q=vr(_,1,T,!0);if(q=vr(q,1,R,!1),q.length<3)continue;const W=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],C=s(q[0][0],q[0][1]);for(let F=1;F+1<q.length;F++){const B=q[F],V=q[F+1],N=[B[0],n(B[0],B[1]),B[1]],H=[V[0],n(V[0],V[1]),V[1]];ji(t,W,N,H,C,s(B[0],B[1]),s(V[0],V[1]))}}}}}function Eo(t,o,e,n,r,s,a,d,i,p){const u=Math.max(1,Math.ceil(Math.abs(n-e)/a)),m=Math.max(1,Math.ceil(Math.abs(s-r)/d));for(let l=0;l<u;l++){const c=Mt(e,n,l/u),f=Mt(e,n,(l+1)/u);for(let v=0;v<m;v++){const h=Mt(r,s,v/m),x=Mt(r,s,(v+1)/m),[b,M]=pt(o,c,h),[S,k]=pt(o,c,x),[z,g]=pt(o,f,x),[w,P]=pt(o,f,h),A=[b,i(b,M),M],E=[S,i(S,k),k],j=[z,i(z,g),g],I=[w,i(w,P),P],_=p?p(c,h,b,M):[c,h],G=p?p(c,x,S,k):[c,x],T=p?p(f,x,z,g):[f,x],R=p?p(f,h,w,P):[f,h];ec(t,A,E,j,I,_,G,T,R)}}}function O1(t,o,e=!1){const n=[],r=e?t.length:t.length-1;let s=0;for(let a=0;a<r;a++){const d=t[a],i=t[(a+1)%t.length],p=Math.hypot(i[0]-d[0],i[1]-d[1]);if(p<1e-5)continue;const u=Math.max(1,Math.ceil(p/o));for(let m=0;m<u;m++){const l=m/u;n.push({p:[Mt(d[0],i[0],l),Mt(d[1],i[1],l)],s:s+p*l})}s+=p}return!e&&t.length>0&&n.push({p:t[t.length-1],s}),n}function bc(t,o){const e=t.length,n=[];for(let r=0;r<e;r++){const s=t[o?(r-1+e)%e:Math.max(0,r-1)],a=t[r],d=t[o?(r+1)%e:Math.min(e-1,r+1)];let i=a[0]-s[0],p=a[1]-s[1];const u=Math.hypot(i,p);u>1e-6&&(i/=u,p/=u);let m=d[0]-a[0],l=d[1]-a[1];const c=Math.hypot(m,l);c>1e-6&&(m/=c,l/=c);let f=u>1e-6&&c>1e-6?i+m:c>1e-6?m:i,v=u>1e-6&&c>1e-6?p+l:c>1e-6?l:p;const h=Math.hypot(f,v)||1;f/=h,v/=h;const x=-v,b=f;let M=1;if(u>1e-6&&c>1e-6){const S=-p,k=i,z=x*S+b*k;M=z>.35?bo(1/z,1,1.4):1.4}n.push({nx:x,nz:b,scale:M})}return n}function a2(t,o,e,n,r,s,a,d=0,i){const p=O1(o,r,!1);if(p.length<2)return;const u=bc(p.map(c=>c.p),!1),m=[];for(let c=0;c<=s;c++)m.push(Mt(-e,n,c/s));const l=p.map((c,f)=>{const v=u[f];return m.map(h=>{const x=c.p[0]+v.nx*h*v.scale,b=c.p[1]+v.nz*h*v.scale;return[x,a(x,b),b]})});for(let c=0;c+1<l.length;c++){const f=p[c].s,v=p[c+1].s;for(let h=0;h<s;h++){const x=m[h],b=m[h+1];ec(t,l[c][h],l[c][h+1],l[c+1][h+1],l[c+1][h],[f,x],[f,b],[v,b],[v,x])}if(d>0){const h=i??t,x=l[c][0],b=l[c+1][0],M=u[c],S=[-M.nx,0,-M.nz];ga(h,[x[0],x[1]-d,x[2]],[b[0],b[1]-d,b[2]],b,x,[f,0],[v,0],[v,d],[f,d],S);const k=l[c][s],z=l[c+1][s],g=[M.nx,0,M.nz];ga(h,[k[0],k[1]-d,k[2]],[z[0],z[1]-d,z[2]],z,k,[f,0],[v,0],[v,d],[f,d],g)}}}function Eh(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:r,right:s,base:a,top:d})=>{const i=Math.max(d,a+.04);return[[r[0],a,r[1]],[r[0],i,r[1]],[s[0],i,s[1]],[s[0],a,s[1]]]});for(let r=0;r<e;r++){const s=n[r],a=n[(r+1)%e];for(let d=0;d<4;d++){const i=(d+1)%4;t.quad(s[d],s[i],a[i],a[d])}}}function ys(t,o,e,n,r,s,a,d=.85){const i=O1(o,d,a);if(i.length<(a?3:2))return;const p=i.map(c=>c.p),u=bc(p,a),m=e*.5,l=p.map((c,f)=>{const v=u[f],h=v.nx*m*v.scale,x=v.nz*m*v.scale,b=[c[0]-h,c[1]-x],M=[c[0]+h,c[1]+x],S=s(b[0],b[1]),k=s(M[0],M[1]),z=Math.min(S,k)-r,g=Math.max(Math.max(S,k)+n,z+.04);return{left:b,right:M,base:z,top:g}});a?Eh(t,l):Sa(t,l)}function r2(t,o,e,n,r,s){for(let a=0;a<s;a++){const d=a/s*Math.PI*2,i=(a+1)/s*Math.PI*2,p=Math.cos(d),u=Math.sin(d),m=Math.cos(i),l=Math.sin(i);for(let c=0;c+1<r.length;c++){const[f,v]=r[c],[h,x]=r[c+1];if(Math.hypot(h-f,x-v)<1e-5)continue;const b=[o+f*p,e+v,n+f*u],M=[o+h*p,e+x,n+h*u],S=[o+h*m,e+x,n+h*l],k=[o+f*m,e+v,n+f*l];if(f<1e-5&&h>1e-5){const z=a1(b,S,M),g=t.vertex(b,z,0,v),w=t.vertex(S,z,i*h,x),P=t.vertex(M,z,d*h,x);t.tri(g,w,P)}else if(h<1e-5&&f>1e-5){const z=a1(b,M,k),g=t.vertex(b,z,d*f,v),w=t.vertex(M,z,0,x),P=t.vertex(k,z,i*f,v);t.tri(g,w,P)}else t.quadUV(b,M,S,k,[d*f,v],[d*h,x],[i*h,x],[i*f,v])}}}function c2(t,o,e,n,r,s){const a=[0,1,0],d=t.vertex([o,e,n],a,o,n),i=t.vertexCount;for(let p=0;p<s;p++){const u=p/s*Math.PI*2,m=o+Math.cos(u)*r,l=n+Math.sin(u)*r;t.vertex([m,e,l],a,m,l)}for(let p=0;p<s;p++){const u=(p+1)%s;t.tri(d,i+u,i+p)}}function Wo(t){const o=E2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function ei(t,o){const e=Bo(t)<0,n=bc(t,!0),r=e?-1:1;return t.map((s,a)=>[s[0]+n[a].nx*o*r*n[a].scale,s[1]+n[a].nz*o*r*n[a].scale])}function Ls(t,o,e,n,r){const s=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(s.length<3)return;const a=Bo(s)<0,d=O1(s,e,!0),i=d.length;for(let p=0;p<i;p++){const u=d[p].p,m=d[(p+1)%i].p,l=m[0]-u[0],c=m[1]-u[1],f=Math.hypot(l,c);if(f<1e-5)continue;const v=a?1:-1,h=[-c/f*v,0,l/f*v],x=n(u[0],u[1]),b=n(m[0],m[1]),M=d[p].s,S=p+1<i?d[p+1].s:M+f;ga(t,[u[0],x-r,u[1]],[m[0],b-r,m[1]],[m[0],b,m[1]],[u[0],x,u[1]],[M,0],[S,0],[S,r],[M,r],h)}}function lp(t,o,e){if(C0(t,o,e))return 0;let n=1/0;const r=e.length;for(let s=0;s<r;s++){const a=e[s],d=e[(s+1)%r];n=Math.min(n,Yn(t,o,a[0],a[1],d[0],d[1]))}return n}function hp(t){const[o,e]=vn(t,0),n=Xn.cx,r=Xn.cz;for(let s=0;s+1<Bn.length;s++){const[a,d]=Bn[s],[i,p]=Bn[s+1],u=i-a,m=p-d,l=n*m-r*u;if(Math.abs(l)<1e-9)continue;const c=((a-o)*m-(d-e)*u)/l,f=((a-o)*r-(d-e)*n)/l;if(f>=-1e-4&&f<=1+1e-4)return c}return 8}function dp(t,o,e){const n=Gh(),r=B1.every(([s,a])=>Number.isFinite(s)&&Number.isFinite(a))?B1:hn.centreRowPalms.items.map(s=>s.at);{const s=o(n),a=o(t.base.junctionStone),d=o(t.base.ironBlack),i=o(t.concrete),p=o(t.base.lawn),u=M=>M<=134.58?-.95:M<=135.8?Mt(-.95,-2.18,nn(134.58,135.8,M)):M<=140.1?-2.18:Mt(-2.18,-2.02,nn(140.1,140.5,M)),m=M=>M<=134?.95:M<=135.8?Mt(.95,2.02,nn(134,135.8,M)):M<=140.1?2.02:Mt(2.02,1.9,nn(140.1,140.5,M)),l=M=>Mt(0,.006,nn(123,124.2,M)),c=(M,S,k=0)=>{const[z,g]=A0(M,S);return[z,_t(z,g)+k,g]},f=[],v=(M,S,k)=>{const z=Math.max(1,Math.ceil((S-M)/k));for(let g=0;g<z;g++)f.push(Mt(M,S,g/z))};v(123,134,.5),v(134,134.58,.3),v(134.58,135.8,.3),v(135.8,140.1,.45),v(140.1,140.5,.25),f.push(140.5);for(let M=0;M+1<f.length;M++){const S=f[M],k=f[M+1],z=u(S),g=m(S),w=u(k),P=m(k),A=l(S),E=l(k),j=[z,z*.5,0,g*.5,g],I=[w,w*.5,0,P*.5,P];for(let q=0;q<4;q++)In(s,c(S,j[q],A),c(S,j[q+1],A),c(k,I[q+1],E),c(k,I[q],E));const _=c(S,z,A),G=c(k,w,E),T=c(S,g,A),R=c(k,P,E);s.quad([G[0],G[1]-.45,G[2]],[_[0],_[1]-.45,_[2]],_,G),s.quad([T[0],T[1]-.45,T[2]],[R[0],R[1]-.45,R[2]],R,T)}{const S=l(140.5),k=c(140.5,u(140.5),S),z=c(140.5,m(140.5),S);s.quad([z[0],z[1]-.45,z[2]],[k[0],k[1]-.45,k[2]],k,z)}const h=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const M of h)for(let S=0;S<M.segs;S++){const k=Mt(M.o0,M.o1,S/M.segs),z=Mt(M.o0,M.o1,(S+1)/M.segs);Z0(a,[c(M.s0,k,.011),c(M.s0,z,.011),c(M.s1,z,.011),c(M.s1,k,.011)],.04)}const x=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const M of x){const S=M.ls*.5,k=M.lo*.5;Z0(d,[c(M.s-S,M.o-k,.012),c(M.s-S,M.o+k,.012),c(M.s+S,M.o+k,.012),c(M.s+S,M.o-k,.012)],.03);const z=S-.035,g=k-.035,w=M.kind==="concrete"?i:d,P=M.kind==="concrete"?.015:.014;Z0(w,[c(M.s-z,M.o-g,P),c(M.s-z,M.o+g,P),c(M.s+z,M.o+g,P),c(M.s+z,M.o-g,P)],.025)}const b=(M,S,k,z,g,w)=>{for(let P=0;P<g;P++){const A=Mt(M,S,P/g),E=Mt(M,S,(P+1)/g);for(let j=0;j<w;j++){const I=Mt(k,z,j/w),_=Mt(k,z,(j+1)/w);In(p,c(A,I,.004),c(A,_,.004),c(E,_,.004),c(E,I,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const s=o(n),a=o(t.base.painted),d=o(t.base.junctionStone),i=o(t.base.lawn),p=o(t.plaster);a2(s,Bn,.95,.95,1,2,(b,M)=>_t(b,M)+.003,.45,p);for(const b of Xd.flights){if(b.id==="picasso-path-cervantes-steps")continue;const M=b.foot,S=b.toward,k=s0(M,[S[0]-M[0],S[1]-M[1]]),z=0,g=b.risers,[w,P]=pt(k,z,0),[A,E]=pt(k,b.end,0),j=_t(w,P),I=_t(A,E),_=Math.max(.05,I-j),G=Math.min(j,I)-.25,T=-.95,R=b.across[1],q=(N,H,X)=>{const[ht,bt]=pt(k,N,H);return[ht,X,bt]};if(g[0]>z+.02){const N=j+.006;Z0(s,[q(z,T,N),q(z,R,N),q(g[0],R,N),q(g[0],T,N)],.032,N-.032),Z0(a,[q(z,T,N-.032),q(z,R,N-.032),q(g[0],R,N-.032),q(g[0],T,N-.032)],.1,G)}g.forEach((N,H)=>{const X=H+1<g.length?g[H+1]:b.end,[ht,bt]=pt(k,X,(T+R)*.5),Dt=j+_*(H+1)/g.length+.008,Pt=H+1===g.length?I+.008:Math.max(Dt,_t(ht,bt)+.008),Nt=Pt-.032;Z0(a,[q(N,T,Nt),q(N,R,Nt),q(X,R,Nt),q(X,T,Nt)],.1,G);const Wt=Math.min(N+.085,X);Z0(d,[q(N,T,Pt),q(N,R,Pt),q(Wt,R,Pt),q(Wt,T,Pt)],.032,Nt),X>Wt+.005&&Z0(s,[q(Wt,T,Pt),q(Wt,R,Pt),q(X,R,Pt),q(X,T,Pt)],.032,Nt)});const W=R,C=.95,F=8,B=Math.max(.1,b.end-z),V=N=>{const H=bo((N-z)/B,0,1),[X,ht]=pt(k,N,(W+C)*.5),bt=Mt(j,I,H);return H<=.001||H>=.999?bt+.006:Math.max(bt,_t(X,ht))+.008};for(let N=0;N<F;N++){const H=Mt(z,b.end,N/F),X=Mt(z,b.end,(N+1)/F),ht=V(H),bt=V(X);Z0(s,[q(H,W,ht),q(H,C,ht),q(X,C,bt),q(X,W,bt)],.038),Z0(a,[q(H,W,ht-.038),q(H,C,ht-.038),q(X,C,bt-.038),q(X,W,bt-.038)],.1,G)}}const{offset:u,thickness:m,coping:l,below:c}=_1.wall,f=_1.lawnBelowPath;for(const[b,M]of _1.spans){const S=Math.max(2,Math.ceil((M-b)/1)),k=Array.from({length:S+1},(z,g)=>{const w=Mt(b,M,g/S),P=hp(w),A=vn(w,P),E=vn(w,u),j=vn(w,u+m),I=vn(w,Math.max(u+m+.3,P-.95)),_=_t(A[0],A[1])-f,G=_t(E[0],E[1]),T=Math.min(G,_)-c,R=Math.max(_,G+.08)+l;return{outer:E,inner:j,edge:I,lawnY:_,footY:T,wallTopY:R}});Sa(p,k.map(z=>({left:z.outer,right:z.inner,base:z.footY,top:z.wallTopY})));for(let z=0;z+1<k.length;z++){const g=k[z],w=k[z+1],P=[(g.inner[0]+g.edge[0])*.5,(g.inner[1]+g.edge[1])*.5],A=[(w.inner[0]+w.edge[0])*.5,(w.inner[1]+w.edge[1])*.5];In(i,[g.inner[0],g.lawnY,g.inner[1]],[P[0],g.lawnY,P[1]],[A[0],w.lawnY,A[1]],[w.inner[0],w.lawnY,w.inner[1]]),In(i,[P[0],g.lawnY,P[1]],[g.edge[0],g.lawnY,g.edge[1]],[w.edge[0],w.lawnY,w.edge[1]],[A[0],w.lawnY,A[1]])}for(const z of[k[0],k[k.length-1]]){const g=O1([z.inner,z.edge],1,!1).map(P=>P.p),w=bc(g,!1);Sa(p,g.map((P,A)=>{const E=w[A].nx*.09,j=w[A].nz*.09,I=Math.min(_t(P[0],P[1]),z.lawnY)-c;return{left:[P[0]-E,P[1]-j],right:[P[0]+E,P[1]+j],base:I,top:Math.max(z.lawnY+l,I+.08)}}))}}const v=Wo("picasso-west-lawn-strip");Go(i,v,1.5,(b,M)=>_t(b,M)+.04),ys(p,v,.12,.06,.45,_t,!0,1);const h=Wo("picasso-west-brick-path"),x=o(t.base.terracotta);Go(x,h,1.5,(b,M)=>_t(b,M)+.012),Ls(x,h,1.5,(b,M)=>_t(b,M)+.012,.45);{const b=[h[1],h[2],h[3]],M=o(t.concrete),S=o(t.base.pot);ys(M,b,.18,.018,.22,_t,!1,.8);const k=.09,z=.11,g=.094;for(let w=0;w+1<b.length;w++){const P=b[w],A=b[w+1],E=Math.hypot(A[0]-P[0],A[1]-P[1]);if(E<.05)continue;const j=s0(P,[A[0]-P[0],A[1]-P[1]]),I=Math.max(1,Math.floor(E/z));for(let _=0;_<I;_++){const G=(_+.5)*(E/I)-g*.5,T=G+g,R=(q,W)=>{const[C,F]=pt(j,q,W);return[C,_t(C,F)+.03,F]};Z0(S,[R(G,-k),R(G,k),R(T,k),R(T,-k)],.06)}}}}{const s=o(t.asphalt),a=o(t.asphaltStripe),d=o(t.disabledBlue),i=o(t.concrete),p=o(t.plaster),u=o(t.base.soil),m=o(t.base.lawn),l=o(t.base.terracotta);Go(s,Qa,2,(E,j)=>_t(E,j)),Ls(s,Qa,2,(E,j)=>_t(E,j),.45),Go(s,t1,2,(E,j)=>_t(E,j)-.002),Ls(s,t1,2,(E,j)=>_t(E,j)-.002,.45);const c=(E,j)=>_t(E,j)+.016,f=.11;for(const[E,j]of[[2,74],[79,97.5]]){Eo(a,Xn,E,j,2.95-f*.5,2.95+f*.5,1.2,.2,c);const I=Math.round((j-E)/2.5);for(let _=0;_<=I;_++){const G=_===I?j:E+_*2.5;Eo(a,Xn,G-f*.5,G+f*.5,2.95-4.8,2.95,.2,1.2,c)}}const[v,h]=Xo.centreRow.points,x=Math.hypot(h[0]-v[0],h[1]-v[1]),b=s0(v,[h[0]-v[0],h[1]-v[1]]),M=r.map(([E,j])=>ve(b,E,j)[0]),S=(E,j)=>M.some(I=>Math.abs(E-I)<j),k=Math.ceil(x/1);for(let E=0;E<k;E++){const j=Mt(0,x,E/k),I=Mt(0,x,(E+1)/k);S((j+I)*.5,.65)||Eo(a,b,j,I,-.06,.06,1,.2,c)}const z=Math.floor(x/2.5);for(let E=0;E<=z;E++){const j=Math.min(x,E*2.5);S(j,.85)||(Eo(a,b,j-f*.5,j+f*.5,-4.8,0,.2,1.2,c),Eo(a,b,j-f*.5,j+f*.5,0,4.8,.2,1.2,c))}const[g,w]=Xo.southRow.points,P=s0(g,[w[0]-g[0],w[1]-g[1]]),A=[0,3.2,6.4,8.9,11.4,14];Eo(a,P,0,14,2.2-f*.5,2.2+f*.5,1,.2,c);for(const E of A)Eo(a,P,E-f*.5,E+f*.5,-2.5,2.2,.2,1.2,c);for(const[E,j]of[[0,3.2],[3.2,6.4]]){const I=(E+j)*.5,_=-.25,G=.68;Eo(d,P,I-G,I+G,_-G,_+G,G,G,c);const T=(C,F)=>_t(C,F)+.02,R=.09;Eo(a,P,I-G-R,I+G+R,_-G-R,_-G,G,.1,T),Eo(a,P,I-G-R,I+G+R,_+G,_+G+R,G,.1,T),Eo(a,P,I-G-R,I-G,_-G,_+G,.1,G,T),Eo(a,P,I+G,I+G+R,_-G,_+G,.1,G,T);const q=(C,F)=>{const[B,V]=pt(P,I-C,_+F);return[B,T(B,V),V]},W=(C,F,B,V)=>{In(a,q(C,B),q(F,B),q(F,V),q(C,V))};{const N=q(-.1,.34);for(let H=0;H<8;H++){const X=H/8*Math.PI*2,ht=(H+1)/8*Math.PI*2,bt=q(-.1+Math.cos(X)*.075,.34+Math.sin(X)*.075),Dt=q(-.1+Math.cos(ht)*.075,.34+Math.sin(ht)*.075);ji(a,N,bt,Dt,[N[0],N[2]],[bt[0],bt[2]],[Dt[0],Dt[2]])}}W(-.14,-.055,-.04,.23),W(-.08,.16,.07,.145),W(-.14,.21,-.06,.02),In(a,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),W(.26,.4,-.34,-.265);{const N=115*Math.PI/180,H=348*Math.PI/180,X=12;for(let ht=0;ht<X;ht++){const bt=Mt(N,H,ht/X),Dt=Mt(N,H,(ht+1)/X),Pt=Math.cos(bt),Nt=Math.sin(bt),Wt=Math.cos(Dt),Ht=Math.sin(Dt);In(a,q(-.1+Pt*.14,-.17+Nt*.14),q(-.1+Pt*.22,-.17+Nt*.22),q(-.1+Wt*.22,-.17+Ht*.22),q(-.1+Wt*.14,-.17+Ht*.14))}}}{const G=B=>-.32*Math.sin(bo((B-1.5)/7,0,1)*Math.PI),T=B=>{const[V,N]=pt(P,B,1.95),H=_t(V,N)+.008,X=2.38+G(B),ht=Math.max(X+.92,3.28),[bt,Dt]=pt(P,B,X),[Pt,Nt]=pt(P,B,ht),Wt=Math.max(_t(bt,Dt)+.28,_t(Pt,Nt)+.16);return{yFoot:H,yTop:Wt}},R=T(2.452),q=T(3.948),W=Math.min(R.yFoot,q.yFoot)-.14,C=(B,V,N,H)=>{const[X,ht]=pt(P,B,V);return[X,Mt(H.yFoot,H.yTop,N),ht]},F=4;for(let B=0;B<F;B++){const V=B/F,N=(B+1)/F,H=Mt(1.95,3.25,V),X=Mt(1.95,3.25,N);Z0(i,[C(2.452,H,V,R),C(2.452,X,N,R),C(3.948,X,N,q),C(3.948,H,V,q)],.14,W)}}{const[E,j]=xo.binYard.front,I=s0(E,[j[0]-E[0],j[1]-E[1]]);Eo(a,I,5.2,7.3,-2.35,-2.25,1,.1,c),Eo(a,I,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const j=$2,_=j-.24,[G,T]=Ur,R=Array.from({length:36},(F,B)=>{const V=B/36*Math.PI*2,N=Math.cos(V),H=Math.sin(V),X=[G+N*j,T+H*j],ht=[G+N*_,T+H*_],bt=_t(X[0],X[1]),Dt=_t(ht[0],ht[1]);return{left:X,right:ht,base:Math.min(bt,Dt)-.12,top:Math.max(bt,Dt)+.18}});Eh(p,R);const q=3,W=(F,B)=>{const V=B/36*Math.PI*2,N=G+Math.cos(V)*F,H=T+Math.sin(V)*F;return[N,_t(N,H)+.14,H]},C=[G,_t(G,T)+.14,T];for(let F=0;F<36;F++){const B=(F+1)%36,V=(_+.02)/q,N=W(V,F),H=W(V,B);ji(u,C,H,N,[G,T],[H[0],H[2]],[N[0],N[2]]);for(let X=1;X<q;X++){const ht=(_+.02)*X/q,bt=(_+.02)*(X+1)/q;In(u,W(ht,F),W(bt,F),W(bt,B),W(ht,B))}}}for(const[E,j]of r){const I={ox:E,oz:j,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},_=.44,G=[pt(I,-_,-_),pt(I,_,-_),pt(I,_,_),pt(I,-_,_)];ys(p,G,.12,.16,.1,_t,!0,.5);const T=.4,R=_t(E,j)+.13,q=(W,C)=>{const[F,B]=pt(I,W,C);return[F,R,B]};Z0(u,[q(-T,-T),q(-T,T),q(T,T),q(T,-T)],.14)}{const E=Wo("picasso-gatehouse-island"),j=Wo("picasso-gatehouse-lawn");Go(l,E,1.5,(_,G)=>_t(_,G)+.15),ys(p,E,.18,.165,.12,_t,!0,.8),Go(m,j,1.2,(_,G)=>_t(_,G)+.195),ys(p,j,.14,.215,.08,_t,!0,.8);const I=Wo("picasso-entry-planter");Go(u,I,1,(_,G)=>_t(_,G)+.22),ys(p,I,.18,.25,.12,_t,!0,.7)}}{const s=o(t.azulejo),a=o(t.base.terracotta),d=o(t.plaster),i=o(t.base.soil),p=o(t.gravel),u=o(t.base.coping),m=o(t.base.poolTile),[l,c]=Xo.southRow.points,f=s0(l,[c[0]-l[0],c[1]-l[1]]),v=[-f.cx,0,-f.cz],h=-1.2,x=2.45,b=3.95,M=13.4,S=G=>{const T=bo((G-1.5)/7,0,1);return-.32*Math.sin(T*Math.PI)},k=G=>{const T=2.38+S(G),R=T+.44,q=Math.max(R+.48,3.28),[W,C]=pt(f,G,T),[F,B]=pt(f,G,R),[V,N]=pt(f,G,q),H=_t(W,C),X=Math.max(H+.28,_t(V,N)+.16),ht=(H+X)*.5;return{c1:T,c2:R,c3:q,x1:W,z1:C,x2:F,z2:B,x3:V,z3:N,y0:H,y1:ht,y2:X}},z=[[h,x,8],[b,M,20]];for(const[G,T,R]of z){for(let q=0;q<R;q++){const W=Mt(G,T,q/R),C=Mt(G,T,(q+1)/R),F=k(W),B=k(C);ga(s,[F.x1,F.y0-.02,F.z1],[B.x1,B.y0-.02,B.z1],[B.x1,B.y1-.025,B.z1],[F.x1,F.y1-.025,F.z1],[W,0],[C,0],[C,.154],[W,.154],v);const[V,N]=pt(f,W,F.c1-.02),[H,X]=pt(f,C,B.c1-.02);Z0(a,[[V,F.y1,N],[F.x2,F.y1,F.z2],[B.x2,B.y1,B.z2],[H,B.y1,X]],.032),ga(s,[F.x2,F.y1,F.z2],[B.x2,B.y1,B.z2],[B.x2,B.y2-.025,B.z2],[F.x2,F.y2-.025,F.z2],[W,0],[C,0],[C,.154],[W,.154],v);const[ht,bt]=pt(f,W,F.c2-.02),[Dt,Pt]=pt(f,C,B.c2-.02);Z0(a,[[ht,F.y2,bt],[F.x3,F.y2,F.z3],[B.x3,B.y2,B.z3],[Dt,B.y2,Pt]],.035)}for(const[q,W]of[[G,G+.06],[T-.06,T]]){const C=k(q),F=k(W),B=Math.min(C.y0,F.y0)-.14,V=(N,H,X)=>{const[ht,bt]=pt(f,N,H);return[ht,X,bt]};Z0(d,[V(q,C.c1+.004,C.y1-.025),V(q,C.c2+.004,C.y1-.025),V(W,F.c2+.004,F.y1-.025),V(W,F.c1+.004,F.y1-.025)],.12,B),Z0(d,[V(q,C.c2+.004,C.y2-.025),V(q,C.c3,C.y2-.025),V(W,F.c3,F.y2-.025),V(W,F.c2+.004,F.y2-.025)],.14,B)}}const g=es.parterre.corners,w=Wo("picasso-formal-garden-courtyard"),[P]=ve(f,Os[0][0],Os[0][1]),[A]=ve(f,Os[1][0],Os[1][1]),E=[pt(f,P,3.25),pt(f,A,3.25),w[1],w[0],w[10],w[9],Os[3],Os[4]],j=(G,T)=>{const[R,q]=ve(f,G,T),W=_t(G,T);if(R>=h-.5&&R<=M+.5&&q<5.65){const C=k(bo(R,h,M)),F=Math.max(.02,C.y2-_t(C.x3,C.z3));return W+Mt(F,.02,nn(3.25,5.65,q))}return W+.02};Go(a,E,1.8,j),Ls(a,E,1.8,j,.45),Go(a,w,1.8,(G,T)=>_t(G,T)+.02,[g]),Ls(a,w,1.8,(G,T)=>_t(G,T)+.02,.45);const I=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];ys(d,I,.2,.24,.12,_t,!0,.7),Go(i,ei(I,.08),1,(G,T)=>_t(G,T)+.18);const _=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];ys(d,_,.2,.24,.12,_t,!0,.7),Go(i,ei(_,.08),1,(G,T)=>_t(G,T)+.18),ys(d,g,es.parterre.kerb.width,es.parterre.kerb.height,.14,_t,!0,.9),Go(p,ei(g,es.parterre.kerb.width*.45),1.5,(G,T)=>_t(G,T)+.04);{const{centre:G,outerRadius:T,rimHeight:R,tierHeight:q}=es.parterre.fountain,[W,C]=G,F=_t(W,C)+.04,B=T-.2,V=[[T+.04,-.1],[T,R-.06],[T+.05,R-.05],[T+.05,R],[B-.02,R],[B-.02,R-.06],[B,R-.06],[B,.08]];r2(u,W,F,C,V,32),c2(m,W,F+R-.08,C,B-.01,32),r2(u,W,F,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),c2(m,W,F+.92,C,.56,24)}}{const s=o(t.asphalt),a=o(t.concrete),d=o(t.laneConcrete),i=o(t.base.junctionStone),p=o(t.base.ironBlack),u=o(t.castIronGrate),m=o(t.base.terracotta),l=[Br[0],...Vr];a2(s,l,3.2,3.2,1.5,4,_t,.45),Eo(s,is,0,24,-12,-3,2,2.25,(M,S)=>_t(M,S)-.005,(M,S,k,z)=>[k,z]);const c=Wo("picasso-hotel-apron");Go(s,c,2,(M,S)=>_t(M,S)-.004),Ls(s,c,2,(M,S)=>_t(M,S)-.004,.45);const f=Wo("picasso-beach-road-forecourt");Go(s,f,2,(M,S)=>_t(M,S)-.004),Ls(s,f,2,(M,S)=>_t(M,S)-.004,.45);{const M=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],S=(k,z)=>{const[g]=N1(k,z),[w,P]=io(bo(g,24,68),7.2);return Math.min(_t(k,z),_t(w,P)+.08)-.007};Go(s,M,1.5,S),Ls(s,M,1.5,S,.55)}const v=Wo("picasso-service-pavement");Go(a,v,1.2,(M,S)=>_t(M,S)+.12),Ls(a,v,1.2,(M,S)=>_t(M,S)+.12,.48);const h=[v[0],v[14],v[13],v[12]];ys(i,h,.14,.125,.45,_t,!1,.8);{const M=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],S=[];for(let g=0;g+1<M.length;g++){const[w,P,A,E]=M[g],[j,I,_,G]=M[g+1],T=Math.max(2,Math.ceil((j-w)/1.4));for(let R=0;R<T;R++){const q=R/T,W=(R+1)/T,C=Mt(w,j,q),F=Mt(w,j,W),B=Mt(P,I,q),V=Mt(P,I,W),N=Mt(A,_,q),H=Mt(A,_,W),X=_t(...io(C,B))+Mt(E,G,q),ht=_t(...io(F,V))+Mt(E,G,W),[bt,Dt]=io(C,B),[Pt,Nt]=io(F,V),[Wt,Ht]=io(C,N),[fe,qt]=io(F,H);g===0&&R===0&&S.push([bt,Dt]),S.push([Pt,Nt]),Z0(a,[[Wt,X,Ht],[bt,X,Dt],[Pt,ht,Nt],[fe,ht,qt]],.52)}}ys(i,S,.14,.09,.48,_t,!1,.8);const k=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],z=[];for(let g=0;g+1<k.length;g++){const w=k[g],P=k[g+1],A=Math.hypot(P[0]-w[0],P[1]-w[1]);if(A<.05)continue;const E=s0(w,[P[0]-w[0],P[1]-w[1]]),j=Math.max(2,Math.ceil(A/1.4));for(let I=0;I<j;I++){const _=Mt(0,A,I/j),G=Mt(0,A,(I+1)/j),[T,R]=pt(E,_,-.78),[q,W]=pt(E,G,-.78),[C,F]=pt(E,_,.3),[B,V]=pt(E,G,.3),N=_t(T,R)+.06,H=_t(q,W)+.06;I===0&&z.push([T,R]),z.push([q,W]),Z0(a,[[C,N,F],[T,N,R],[q,H,W],[B,H,V]],.52)}}ys(i,z,.14,.07,.48,_t,!1,.8)}{const M=xo.binStoreDetails.street.ramp,S=.13,k=S+M.width,z=4,g=(w,P,A)=>{const[E,j]=io(w,P);return[E,_t(E,j)+A,j]};for(let w=0;w<z;w++){const P=Mt(M.to,M.from,w/z),A=Mt(M.to,M.from,(w+1)/z),E=Mt(.01,M.rise,w/z),j=Mt(.01,M.rise,(w+1)/z);Z0(a,[g(P,k,E),g(P,S,E),g(A,S,j),g(A,k,j)],.14)}Z0(a,[g(0,k,M.rise),g(0,S,M.rise),g(1.55,S,M.rise),g(1.55,k,M.rise)],.14)}const x=Wo("picasso-beach-lane-concrete");Go(a,x,1.6,(M,S)=>_t(M,S)-.008),Ls(a,x,1.6,(M,S)=>_t(M,S)-.008,.45),Eo(d,Ua,0,$a,-1.7,1.7,1,.85,(M,S)=>_t(M,S)+.004,(M,S)=>[M,-S]);{const M=$a-.55,S=Math.ceil(M/1),k=(z,g,w)=>{const[P,A]=Cs(z,g);return[P,_t(P,A)+w,A]};for(let z=0;z<S;z++){const g=Mt(0,M,z/S),w=Mt(0,M,(z+1)/S);Z0(a,[k(g,-1.65,.12),k(g,-2.95,.12),k(w,-2.95,.12),k(w,-1.65,.12)],.48)}ys(i,[Cs(0,-1.65),Cs(M,-1.65)],.14,.125,.45,_t,!1,1)}const b=(M,S,k,z)=>{const g=k*.5,w=z*.5,P=S-g,A=S+g,E=M-w,j=M+w,I=(H,X)=>_t(...Cs(H,X)),[_,G,T,R]=[I(E,P),I(E,A),I(j,P),I(j,A)],q=(H,X,ht)=>{const[bt,Dt]=Cs(H,X),Pt=(X-P)/(A-P);return[bt,Mt(Mt(_,G,Pt),Mt(T,R,Pt),(H-E)/(j-E))+ht,Dt]},W=.035,C=Math.max(4,Math.round(k/.5));Z0(p,[q(E,A,.008),q(E,P,.008),q(j,P,.008),q(j,A,.008)],.045),Z0(p,[q(E,A,.015),q(E,P,.015),q(E+W,P,.015),q(E+W,A,.015)],.04),Z0(p,[q(j-W,A,.015),q(j-W,P,.015),q(j,P,.015),q(j,A,.015)],.04),Z0(p,[q(E,P+W,.015),q(E,P,.015),q(j,P,.015),q(j,P+W,.015)],.04),Z0(p,[q(E,A,.015),q(E,A-W,.015),q(j,A-W,.015),q(j,A,.015)],.04);const F=P+W,B=A-W,V=E+W,N=j-W;for(let H=0;H<C;H++){const X=Mt(F,B,H/C),ht=Mt(F,B,(H+1)/C),bt=H/C*k,Dt=(H+1)/C*k;ec(u,q(V,X,.016),q(V,ht,.016),q(N,ht,.016),q(N,X,.016),[bt,0],[Dt,0],[Dt,.5],[bt,.5])}};b(16,0,3.3,.38);{const[M,S]=bn.mouth.grate.centre,[k,z]=ve(Ua,M,S);b(k,-z,bn.mouth.grate.length,bn.mouth.grate.width)}Eo(m,Ua,34.95,$a,-5.5,6.5,.55,.85,(M,S)=>_t(M,S)-.02,(M,S,k,z)=>[k,z]),Eo(m,Ua,$a,40,-5.5,6.5,.85,.85,(M,S)=>_t(M,S)+.003,(M,S,k,z)=>[k,z]),Ls(m,[Cs(34.95,5.5),Cs(34.95,-6.5),Cs(40,-6.5),Cs(40,5.5)],1.5,(M,S)=>_t(M,S)-.02,.45)}{const s=o(e),a=[Br[0],...Vr],d=[A0(123,0),A0(140.5,0)],i=Wo("picasso-service-pavement"),p=[Qa,t1,Os,Wo("picasso-formal-garden-courtyard"),i,Wo("picasso-hotel-apron"),Wo("picasso-beach-road-forecourt"),Wo("picasso-beach-lane-concrete"),Wo("picasso-west-lawn-strip"),Wo("picasso-west-brick-path")],u=(S,k)=>{let z=Math.min(Math.max(0,gs(S,k,a)-3.2),Math.max(0,gs(S,k,Bn)-1),Math.max(0,gs(S,k,V1)-3),Math.max(0,gs(S,k,d)-2.2));if(z>0){for(const T of p)if(z=Math.min(z,lp(S,k,T)),z===0)break}const g=nn(-112,-118,S)*nn(-32,-38,k),w=Mt(.1,.12,g);let P=z<=4?.35:Mt(.35,w,nn(4,8,z)),A=_t(S,k);const[E,j]=N1(S,k),I=S>=-15&&S<=12&&k>=45&&k<=78,_=E>=20&&E<=78&&j>=-4&&j<=8;if((I||_)&&(P=Math.max(P,.45),_||j<=9.5)){const[T,R]=io(bo(E,20,74),7.5);A=Math.min(A,_t(T,R))}let G=A-P;return k>=100&&S>=10?G=Math.min(G,-2.65):k>=102.5&&S>=-60&&(G=Math.min(G,-2.05)),G},m=A0(123,-6),l=A0(123,3),c=Math.max(-75,A0(123,0)[0]+18),f=[m,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Co.z0],[Co.x1,Co.z0],[Co.x1,Co.z1],[-84,Co.z1],[-84,34],l];Go(s,f,2,u,[i]);const v=(S,k,z)=>{const g=O1(S,k,!1),w=(P,A,E,j,I,_,G,T,R)=>{const q=Math.max(I,G),W=Math.max(_,T),C=Math.min(I,G)-.04,F=Math.min(_,T)-.04,V=I+_>=G+T?R:[-R[0],0,-R[2]];ga(s,[P[0],C,P[1]],[A[0],F,A[1]],[A[0],W,A[1]],[P[0],q,P[1]],[E,C],[j,F],[j,W],[E,q],V)};for(let P=0;P+1<g.length;P++){const A=g[P].p,E=g[P+1].p,j=g[P].s,I=g[P+1].s,_=E[0]-A[0],G=E[1]-A[1],T=Math.hypot(_,G);if(T<1e-5)continue;const R=[-G/T,0,_/T],q=u(A[0],A[1]),W=u(E[0],E[1]),C=z(A[0],A[1]),F=z(E[0],E[1]),B=q-C,V=W-F;if(B*V<-1e-6){const N=-B/(V-B),H=[Mt(A[0],E[0],N),Mt(A[1],E[1],N)],X=Mt(j,I,N),ht=Mt(q,W,N);w(A,H,j,X,q,ht,C,ht,R),w(H,E,X,I,ht,W,ht,F,R)}else w(A,E,j,I,q,W,C,F,R)}};v([[-145,-35],[-118,-35],m],1,()=>0),v([l,[-84,34],[-84,Co.z1],[c,Co.z1]],1,()=>0);const h=-.27-.014,x=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=x.map(S=>A0(123,S)),M=S=>S<=-5?Mt(0,h,bo(S+6,0,1)):S>=2?Mt(h,0,bo(S-2,0,1)):h;for(let S=0;S+1<x.length;S++){const k=x[S],z=x[S+1],g=b[S],w=b[S+1],P=w[0]-g[0],A=w[1]-g[1],E=Math.hypot(P,A);if(E<1e-5)continue;const j=[-A/E,0,P/E],I=u(g[0],g[1]),_=u(w[0],w[1]),G=M(k),T=M(z),R=I-G,q=_-T,W=(C,F,B,V,N,H,X,ht)=>{const bt=Math.max(N,X),Dt=Math.max(H,ht),Pt=Math.min(N,X)-.04,Nt=Math.min(H,ht)-.04,Wt=N+H>=X+ht?j:[-j[0],0,-j[2]];ga(s,[C[0],Pt,C[1]],[F[0],Nt,F[1]],[F[0],Dt,F[1]],[C[0],bt,C[1]],[B,Pt],[V,Nt],[V,Dt],[B,bt],Wt)};if(R*q<-1e-6){const C=-R/(q-R),F=[Mt(g[0],w[0],C),Mt(g[1],w[1],C)],B=Mt(k,z,C),V=Mt(I,_,C);W(g,F,k,B,I,V,G,V),W(F,w,B,z,V,_,V,T)}else W(g,w,k,z,I,_,G,T)}}{const s=o(t.sea),a=-120,d=220,i=106,p=330,u=-2.6,m=1.2,l=12,c=8;for(let f=0;f<l;f++){const v=Mt(a,d,f/l),h=Mt(a,d,(f+1)/l);for(let x=0;x<c;x++){const b=Mt(i,p,x/c),M=Mt(i,p,(x+1)/c),S=Mt(u,m,x/c),k=Mt(u,m,(x+1)/c);ec(s,[v,S,b],[h,S,b],[h,k,M],[v,k,M],[v,b],[h,b],[h,M],[v,M])}}}}const vo=`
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
`;function fp(t){if(typeof document>"u")return Ve({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(a,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let d=64;d<o.width;d+=64)n.beginPath(),n.moveTo(d,8),n.lineTo(d,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const r=new Y1(o);r.anisotropy=4,r.needsUpdate=!0;const s=Ve({key:`x3-sign-${t}`,uniforms:{uSign:{value:r}},surface:vo+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return s.name=`x3-sign-${t}`,s}function pp(t){const o=new Map,e=A=>{let E=o.get(A);return E||(E=fp(A),o.set(A,E)),E},n=Ve({key:"x3-asphalt",surface:vo+`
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
}`}),r=Ve({key:"x3-stripe",surface:vo+`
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
}`}),s=Ve({key:"x3-blue-paint",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=Ve({key:"x3-concrete",surface:vo+`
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
}`}),d=Ve({key:"x3-lane-concrete",surface:vo+`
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
}`}),i=Ve({key:"x3-azulejo",surface:vo+`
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
}`}),p=Ve({key:"x3-gravel",surface:vo+`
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
}`}),u=Ve({key:"x3-bin-dado",surface:vo+`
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
}`}),m=Ve({key:"x3-plaster",surface:vo+`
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
}`}),l=Ve({key:"x3-sandstone",surface:vo+`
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
}`}),c=Ve({key:"x3-red-stripe",surface:vo+`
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
}`}),f=Ve({key:"x3-blue-bollard",surface:vo+`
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
}`}),v=Ve({key:"x3-car-paint",surface:vo+`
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
}`}),h=Ve({key:"x3-car-glass",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),x=Ve({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),b=Ve({key:"x3-yellow-bin",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),M=Ve({key:"x3-green-igloo",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),S=Ve({key:"x3-grey-bin",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),k=Ve({key:"x3-maroon-metal",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),z=Ve({key:"x3-foliage",params:{side:qo},translucency:!0,surface:vo+`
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
}`}),g=Ve({key:"x3-sea",surface:`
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
}`}),w=Ve({key:"x3-breeze-block",surface:vo+`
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
}`}),P=Ve({key:"x3-cast-grate",surface:vo+`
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
}`});return{base:t,asphalt:n,asphaltStripe:r,disabledBlue:s,concrete:a,laneConcrete:d,azulejo:i,gravel:p,binDado:u,plaster:m,sandstone:l,redStripe:c,blueBollard:f,carPaint:v,carGlass:h,tyre:x,yellowBin:b,greenIgloo:M,greyBin:S,maroonMetal:k,leaf:z,sea:g,breezeBlock:w,castIronGrate:P,sign:e}}const Gt=(t,o,e)=>new rt(t,o,e);function up(t,o,e){let n=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[a,d]=e[s],[i,p]=e[s+1],u=i-a,m=p-d,l=u*u+m*m,c=l>1e-9?Math.max(0,Math.min(1,((t-a)*u+(o-d)*m)/l)):0,f=a+u*c,v=d+m*c,h=(t-f)*(t-f)+(o-v)*(o-v);h<r&&(r=h,n=[f,v])}return n}function oi(t,o){const[e,n]=up(t,o,Bn);return _t(e,n)-.03}function Y0(t,o,e,n,r,s,a,d,i,p,u){const m=-r,l=n,c=(f,v,h)=>[o+n*f+m*h,v,e+r*f+l*h];t.quad(c(s,p,i),c(a,p,i),c(a,u,i),c(s,u,i)),t.quad(c(a,p,d),c(s,p,d),c(s,u,d),c(a,u,d)),t.quad(c(a,p,i),c(a,p,d),c(a,u,d),c(a,u,i)),t.quad(c(s,p,d),c(s,p,i),c(s,u,i),c(s,u,d)),t.quad(c(s,u,i),c(a,u,i),c(a,u,d),c(s,u,d)),t.quad(c(s,p,d),c(a,p,d),c(a,p,i),c(s,p,i))}function ss(t,o,e){const[n,r,s,a]=o,[d,i,p,u]=e;t.quad(a,s,p,u),t.quad(r,n,d,i),t.quad(s,r,i,p),t.quad(n,a,u,d),t.quad(u,p,i,d),t.quad(n,r,s,a)}function yc(t,o,e,n,r,s,a,d){const i=new rt(-Math.sin(e),0,Math.cos(e)).multiplyScalar(r*.5),p=o.clone().add(new rt(Math.cos(e)*n,s-a,Math.sin(e)*n)),u=o.clone().lerp(p,.48);u.y+=a*.28,t.seed=d,t.quad(q0(o),q0(u.clone().add(i)),q0(p),q0(u.sub(i)))}function so(t,o,e,n,r,s,a,d){const i=e.clone().normalize(),p=Math.abs(i.y)>.92?Gt(1,0,0):Gt(0,1,0),u=i.clone().cross(p).normalize(),m=u.clone().cross(i).normalize(),l=Math.cos(s),c=Math.sin(s),f=u.clone().multiplyScalar(l).addScaledVector(m,c).multiplyScalar(r*.5),v=m.clone().multiplyScalar(l).addScaledVector(u,-c),h=o.clone().addScaledVector(i,n),x=o.clone().addScaledVector(i,n*.48).addScaledVector(v,a);t.seed=d,t.quad(q0(o),q0(x.clone().add(f)),q0(h),q0(x.clone().sub(f)))}function oc(t,o,e,n,r,s,a,d,i,p,u){const m=n.clone().addScaledVector(r,s);Zt(t,n,m,.011,.004,4);for(let l=0;l<i;l++){const c=.25+.75*l/Math.max(1,i-1),f=n.clone().lerp(m,c),v=l*2.39996+e()*.55,h=a*y(e,.78,1.22),x=d*y(e,.8,1.2),b=h*y(e,.22,.65),M=h*y(e,.16,.44);yc(o,f,v,h,x,b,M,y(e,p,u))}}function rn(t,o,e,n,r,s,a,d=18,i){const p=i??_t(r,s),u=n()*Math.PI*2,m=y(n,.18,.52),l=11;let c=Gt(r,p-.18,s);for(let h=1;h<=l;h++){const x=h/l,b=Math.sin(x*Math.PI*.78)*m,M=Gt(r+Math.cos(u)*b,p-.18+(a+.18)*x,s+Math.sin(u)*b),S=Mt(.29,.145,(h-1)/l)*(h===1?1.12:1),k=Mt(.29,.145,x)*(1+.05*(h%2*2-1));Zt(t,c,M,S,k,7),c=M}const f=c.clone().add(Gt(0,.34,0));Zt(t,c.clone().add(Gt(0,-.18,0)),f,.21,.16,7);for(let h=0;h<6;h++){const x=h/6*Math.PI*2+n()*.3,b=c.clone().add(Gt(Math.cos(x)*.14,-.08,Math.sin(x)*.14)),M=c.clone().add(Gt(Math.cos(x)*.44,-.68-n()*.28,Math.sin(x)*.44));Zt(t,b,M,.036,.012,4)}const v=c.clone().add(Gt(0,.18,0));for(let h=0;h<d;h++){const x=h<5?0:h<12?1:2,b=h*2.39996+n()*.28,M=Math.cos(b),S=Math.sin(b),k=-S,z=M,g=(x===0?1.85:x===1?2.55:2.35)*y(n,.88,1.14),w=x===0?1.35:x===1?.72:.12,P=x===0?-.15:x===1?-.85:-1.55,A=5;let E=v.clone();for(let j=1;j<=A;j++){const I=j/A,_=Math.sin(I*Math.PI*.85)*w+I*I*P,G=v.clone().add(Gt(M*g*I,_,S*g*I));Zt(o,E,G,Mt(.028,.008,(j-1)/A),Mt(.028,.005,I),4);const T=j===1?1:2;for(let R=0;R<T;R++){const q=(R+.5)/T,W=(j-1+q)/A;if(W<.16)continue;const C=E.clone().lerp(G,q),F=Math.sin(Math.min(1,(W-.12)/.88)*Math.PI),B=(.36+.44*F)*y(n,.88,1.12),V=.055+.03*F,N=y(n,.55,.88);for(const H of[-1,1]){const X=Gt(k*H*.76+M*.48,.24-.55*W,z*H*.76+S*.48).normalize(),ht=C.clone().addScaledVector(X,B*.52);ht.y+=.05;const bt=C.clone().addScaledVector(X,B);bt.y-=B*.36;const Dt=Gt(M*V*.5,.02,S*V*.5);e.seed=N,e.quad(q0(C),q0(ht.clone().add(Dt)),q0(bt),q0(ht.clone().sub(Dt)))}}E=G}}}function Ta(t,o,e,n,r,s,a,d=0){const i=_t(r,s)+d,p=1.05*a,u=Gt(r,i-.16-d,s),m=Gt(r+y(n,-.06,.06),i+p,s+y(n,-.06,.06));Zt(t,u,m,.19*a,.15*a,7);const l=13;for(let c=0;c<l;c++){const f=c*2.39996+n()*.25,v=c<4?.88:c<9?.52:.16,h=(.72+n()*.28)*a,x=Math.cos(f),b=Math.sin(f),M=m.clone().add(Gt(x*h*Math.cos(v),Math.sin(v)*h,b*h*Math.cos(v)));Zt(o,m,M,.022*a,.014*a,4);const S=(.62+n()*.16)*a;for(let k=-3;k<=3;k++){const z=f+k*.26,g=S*(1-Math.abs(k)*.07),w=(.24-Math.abs(k)*.04)*a,P=(.28+Math.abs(k)*.05)*a;yc(e,M,z,g,.095*a,w,P,y(n,.42,.78))}}}function mp(t,o,e,n,r,s,a=.16){const d=_t(n,r),i=d+a,p=Gt(n,i+.68,r);Zt(t,Gt(n,d-.15,r),p,.19,.135,8);const u=Gt(n,i+s,r);Zt(o,p.clone().add(Gt(0,-.06,0)),u,.115,.062,6);for(let m=0;m<18;m++){const l=m*2.39996+y(e,-.18,.18),c=m/18,f=Gt(n+Math.cos(l)*.05,i+.56+c*.55,r+Math.sin(l)*.05),v=.28+y(e,.14,.62),h=n+Math.cos(l)*v,x=r+Math.sin(l)*v,b=Gt(h,f.y+y(e,.16,.34),x),M=i+s*y(e,.62,.98),S=Gt(h+Math.cos(l)*.05,M,x+Math.sin(l)*.05);if(Zt(o,f,b,.088,.072,6),Zt(o,b,S,.074,.042,6),m%2===0){const k=b.clone().lerp(S,.38),z=k.x+Math.cos(l+.35)*.22,g=k.z+Math.sin(l+.35)*.22,w=Gt(z,k.y+.16,g),P=Gt(z,M-y(e,.12,.36),g);Zt(o,k,w,.058,.048,6),Zt(o,w,P,.05,.03,6)}}}function si(t,o,e,n,r,s,a=0){const d=_t(n,r),i=Gt(n,d+a+.42*s,r);Zt(t,Gt(n,d-.14,r),i,.085*s,.065*s,6);for(let p=0;p<20;p++){const u=p/20,m=p*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(u-.5)))*s,c=(.58*u-.06)*s,f=.07*s,v=i.clone().add(Gt(0,(u-.5)*.14*s,0));yc(o,v,m,l,.075*s,c,f,y(e,.32,.65))}}function sc(t,o,e,n,r,s=20,a=1,d=1){const i=r.length;if(i<2)return;const p=[];for(let l=0;l<i;l++){const c=r[Math.max(0,l-1)],f=r[Math.min(i-1,l+1)],v=f[0]-c[0],h=f[1]-c[1],x=Math.hypot(v,h)||1;p.push([h/x,-v/x])}const u=s+1,m=t.vertexCount;for(let l=0;l<i;l++){const[c,f]=r[l],[v,h]=p[l],x=d>1e-6?Math.max(0,Math.min(1,f/d)):0;for(let b=0;b<=s;b++){const M=b/s*Math.PI*2,S=Math.cos(M),k=Math.sin(M),z=b/s*a;t.vertex([o+S*c,e+f,n+k*c],c<1e-5?[0,h>=0?1:-1,0]:[S*v,h,k*v],z,x)}}for(let l=0;l+1<i;l++)for(let c=0;c<s;c++){const f=m+l*u+c,v=m+l*u+c+1,h=m+(l+1)*u+c,x=m+(l+1)*u+c+1;t.tri(v,f,h),t.tri(v,h,x)}}function ja(t,o,e,n,r,s,a,d=10,i=6){const p=d+1,u=t.vertexCount;for(let m=0;m<=i;m++){const l=-Math.PI*.5+m/i*Math.PI,c=Math.cos(l),f=Math.sin(l);for(let v=0;v<=d;v++){const h=v/d*Math.PI*2,x=Math.cos(h),b=Math.sin(h),M=x*c,S=f,k=b*c;t.vertex([o+M*r,e+S*s,n+k*a],[M,S,k],v/d,m/i)}}for(let m=0;m<i;m++)for(let l=0;l<d;l++){const c=u+m*p+l,f=u+m*p+l+1,v=u+(m+1)*p+l,h=u+(m+1)*p+l+1;t.tri(f,c,v),t.tri(f,v,h)}}function gp(t,o,e=2){let n=t.map(r=>[r[0],r[1]]);for(let r=0;r<e&&!(n.length<3);r++){const s=[];o||s.push(n[0]);const a=o?n.length:n.length-1;for(let d=0;d<a;d++){const i=n[d],p=n[(d+1)%n.length];s.push([i[0]*.75+p[0]*.25,i[1]*.75+p[1]*.25]),s.push([i[0]*.25+p[0]*.75,i[1]*.25+p[1]*.75])}o||s.push(n[n.length-1]),n=s}return n}function Za(t,o,e,n,r,s,a,d=0,i=.12,p=.38,u=2,m){const l=u>0?gp(n,a,u):[...n],c=l.length;if(c<(a?3:2))return;const v=r*.82*.5,h=s*.93,x=Math.min(.1,h*.2),b=Math.min(.075,v*.28),M=[];for(let g=0;g<c;g++){const w=l[a?(g-1+c)%c:Math.max(0,g-1)],P=l[g],A=l[a?(g+1)%c:Math.min(c-1,g+1)];let E=P[0]-w[0],j=P[1]-w[1];const I=Math.hypot(E,j);I>1e-6&&(E/=I,j/=I);let _=A[0]-P[0],G=A[1]-P[1];const T=Math.hypot(_,G);T>1e-6&&(_/=T,G/=T);let R=I>1e-6&&T>1e-6?E+_:T>1e-6?_:E,q=I>1e-6&&T>1e-6?j+G:T>1e-6?G:j;const W=Math.hypot(R,q)||1;R/=W,q/=W;const C=-q,F=R;let B=1;if(I>1e-6&&T>1e-6){const V=C*-j+F*E;B=V>.4?Math.min(1.35,1/V):1.35}M.push({rx:C,rz:F,scale:B})}const S=l.map(([g,w])=>_t(g,w)),k=(g,w,P)=>[l[g][0]+M[g].rx*w*M[g].scale,P,l[g][1]+M[g].rz*w*M[g].scale],z=a?c:c-1;for(let g=0;g<z;g++){const w=(g+1)%c,P=S[g]-.14,A=S[w]-.14,E=S[g]+d+h,j=S[w]+d+h,I=E-x,_=j-x;t.quad(k(g,v,P),k(w,v,A),k(w,v*.96,_),k(g,v*.96,I)),t.quad(k(g,v*.96,I),k(w,v*.96,_),k(w,v-b,j),k(g,v-b,E)),t.quad(k(w,-v,A),k(g,-v,P),k(g,-v*.96,I),k(w,-v*.96,_)),t.quad(k(w,-v*.96,_),k(g,-v*.96,I),k(g,-(v-b),E),k(w,-(v-b),j)),t.quad(k(g,-(v-b),E),k(g,v-b,E),k(w,v-b,j),k(w,-(v-b),j)),t.quad(k(g,v,P),k(g,-v,P),k(w,-v,A),k(w,v,A))}if(!a)for(const g of[0,c-1]){const w=g===0?v:-v,P=S[g]-.14,A=S[g]+d+h,E=A-x,j=Math.sign(w)*(v-b);t.quad(k(g,-w,P),k(g,w,P),k(g,w*.96,E),k(g,-w*.96,E)),t.quad(k(g,-w*.96,E),k(g,w*.96,E),k(g,j,A),k(g,-j,A))}for(let g=0;g<z;g++){const w=l[g],P=l[(g+1)%c],A=P[0]-w[0],E=P[1]-w[1],j=Math.hypot(A,E);if(j<.04)continue;const I=A/j,_=E/j,G=-_,T=I,R=(m==null?void 0:m.columns[g])??Math.max(1,Math.round(j/.19)),q=(m==null?void 0:m.leafScale)??1;for(let W=0;W<R;W++){const C=(W+.5+y(e,-.22,.22))/R,F=w[0]+A*C,B=w[1]+E*C,V=_t(F,B)+d,N=s>.9?4:3;for(const H of[-1,1])for(let X=0;X<N;X++){const ht=(X+.5+y(e,-.2,.2))/N,bt=V+s*(.08+.84*ht),Dt=H*v*(X===N-1?.88:.98),Pt=Gt(F+G*Dt,bt,B+T*Dt),Nt=Gt(G*H*y(e,.45,.95)+I*y(e,-.75,.75),y(e,-.22,.62),T*H*y(e,.45,.95)+_*y(e,-.75,.75));so(o,Pt,Nt,y(e,.12,.19)*q,y(e,.08,.13)*q,y(e,-1.1,1.1),.02,y(e,i,p))}for(const H of[-.6,0,.6]){const X=H*v+y(e,-.04,.04),ht=Gt(F+G*X,V+s*y(e,.88,.97),B+T*X),bt=Gt(G*y(e,-.65,.65)+I*y(e,-.75,.75),y(e,.28,.8),T*y(e,-.65,.65)+_*y(e,-.75,.75));so(o,ht,bt,y(e,.13,.2)*q,y(e,.09,.14)*q,y(e,-1.2,1.2),.022,y(e,i,p))}}}}function vp(t,o,e){const n=N2(),[r,s]=n.s,[a,d]=n.o,i=(a+d)/2,p=(a-d)/2,u=s-p,m=(a-d)*.8,l=n.height-.04;Za(t,o,e,[A0(r+n.wall,i),A0((r+s)/2,i),A0(s-n.wall,i)],m,1.24,!1,l,.16,.44,0,{columns:[17,16],leafScale:.7}),Za(t,o,e,[A0(u,i),A0(u,-3.1),A0(u,-4.85)],m,.94,!1,l,.1,.34,0,{columns:[9,9],leafScale:.7})}function qa(t,o,e,n,r,s,a=0){const d=_t(n,r)+a,i=Gt(n,d-.14,r),p=16;for(let u=0;u<p;u++){const m=u<6?0:u<12?1:2,l=u*2.39996+y(e,-.22,.22),c=(m===0?.22:m===1?.52:.76)*s*y(e,.82,1.18),f=(m===0?1.42:m===1?1.12:.78)*s*y(e,.86,1.14),v=Math.cos(l),h=Math.sin(l),x=Gt(n+v*c,d+f,r+h*c);Zt(t,i,x,.026*s,.015*s,5);const b=(m===0?.78:m===1?.88:.74)*s*y(e,.88,1.14),M=(.28+.08*(1-m*.2))*s*y(e,.88,1.14),S=Gt(v*.82,m===0?.72:m===1?.42:.16,h*.82).normalize(),k=x.clone().addScaledVector(S,b*.54),z=Gt(v*.94,m===0?.24:m===1?-.14:-.36,h*.94).normalize(),g=y(e,.44,.82);so(o,x,S,b*.62,M,y(e,-.35,.35),.045*s,g),so(o,k,z,b*.58,M*.86,y(e,-.45,.45),.035*s,g+.04)}}function wr(t,o,e,n,r,s,a,d,i=0,p=.14,u=.38,m=_t){const l=d?r.length:r.length-1,c=s*.76,f=a*.9;for(let v=0;v<l;v++){const h=r[v],x=r[(v+1)%r.length],b=x[0]-h[0],M=x[1]-h[1],S=Math.hypot(b,M);if(S<.05)continue;const k=b/S,g=-(M/S),w=k,P=Math.max(1,Math.ceil(S/1.2));for(let j=0;j<P;j++){const I=j/P,_=(j+1)/P,G=h[0]+b*I,T=h[1]+M*I,R=h[0]+b*_,q=h[1]+M*_,W=m(G,T),C=m(R,q),F=c*.5,B=[[G-g*F,W-.12,T-w*F],[R-g*F,C-.12,q-w*F],[R+g*F,C-.12,q+w*F],[G+g*F,W-.12,T+w*F]],V=[[G-g*F*.94,W+i+f,T-w*F*.94],[R-g*F*.94,C+i+f,q-w*F*.94],[R+g*F*.94,C+i+f,q+w*F*.94],[G+g*F*.94,W+i+f,T+w*F*.94]];ss(t,B,V)}const E=Math.max(1,Math.round(S/.42));for(let j=0;j<E;j++){const I=(j+.5)/E,_=h[0]+b*I+(n()-.5)*.06,G=h[1]+M*I+(n()-.5)*.06,T=m(_,G),R=T+i,q=Gt(_,T-.12,G),W=Gt(_,R+a*y(n,.78,.88),G);Zt(o,q,W,.018,.008,4),oc(o,e,n,W.clone(),Gt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,p,u);for(const C of[-1,1]){const F=R+a*y(n,.36,.72),B=Gt(_,F,G),V=Gt(g*C,y(n,.08,.45),w*C).normalize();oc(o,e,n,B,V,s*.44,.21,.11,4,p,u)}}}}function i2(t,o,e,n,r,s,a,d,i=36,p=0,u=.14,m=.4){const c=a*.84*.5,f=d*.94,v=Math.min(.11,f*.18),h=Math.min(.085,c*.24),x=[],b=[],M=[];for(let I=0;I<i;I++){const _=I/i*Math.PI*2,G=Math.cos(_),T=Math.sin(_);x.push(G),b.push(T),M.push(_t(n+G*s,r+T*s))}const S=(I,_,G)=>[n+x[I]*_,G,r+b[I]*_],k=s+c,z=s+c*.98,g=s+c-h,w=Math.max(.2,s-c),P=Math.max(.2,s-c*.98),A=Math.max(.2,s-c+h);for(let I=0;I<i;I++){const _=(I+1)%i,G=M[I]-.12,T=M[_]-.12,R=M[I]+p+f,q=M[_]+p+f,W=R-v,C=q-v;t.quad(S(_,k,T),S(I,k,G),S(I,z,W),S(_,z,C)),t.quad(S(_,z,C),S(I,z,W),S(I,g,R),S(_,g,q)),t.quad(S(I,w,G),S(_,w,T),S(_,P,C),S(I,P,W)),t.quad(S(I,P,W),S(_,P,C),S(_,A,q),S(I,A,R)),t.quad(S(I,A,R),S(_,A,q),S(_,g,q),S(I,g,R)),t.quad(S(_,w,T),S(I,w,G),S(I,k,G),S(_,k,T))}const E=2*Math.PI*s,j=Math.max(i*2,Math.round(E/.21));for(let I=0;I<j;I++){const _=(I+y(e,-.25,.25))/j*Math.PI*2,G=Math.cos(_),T=Math.sin(_),R=-T,q=G,W=_t(n+G*s,r+T*s)+p;for(let C=0;C<3;C++){const F=(C+.5+y(e,-.18,.18))/3,B=W+d*(.14+.78*F),V=s+c*(C===2?.88:.96),N=Gt(n+G*V,B,r+T*V);for(let H=0;H<2;H++){const X=y(e,-.85,.85),ht=Gt(G*y(e,.45,.95)+R*X,y(e,-.25,.65),T*y(e,.45,.95)+q*X);so(o,N,ht,y(e,.16,.24),y(e,.11,.16),y(e,-1.1,1.1),y(e,.015,.035),y(e,u,m))}}for(let C=0;C<2;C++){const F=W+d*(.34+.42*C+y(e,-.06,.06)),B=Math.max(.2,s-c*.94),V=Gt(n+G*B,F,r+T*B),N=y(e,-.75,.75),H=Gt(-G*y(e,.45,.9)+R*N,y(e,-.15,.55),-T*y(e,.45,.9)+q*N);so(o,V,H,y(e,.16,.23),y(e,.11,.16),y(e,-1,1),.025,y(e,u,m))}for(const C of[-c*.62,0,c*.62]){const F=s+C+y(e,-.05,.05),B=Gt(n+G*F,W+d*y(e,.88,.96),r+T*F),V=Gt(G*y(e,-.65,.65)+R*y(e,-.75,.75),y(e,.28,.78),T*y(e,-.65,.65)+q*y(e,-.75,.75));so(o,B,V,y(e,.17,.25),y(e,.12,.17),y(e,-1.2,1.2),.025,y(e,u,m))}}}function cn(t,o,e,n,r,s,a,d,i,p=.24,u=5,m){const l=m??_t(n,r),c=s*y(e,.34,.42),f=Gt(n,l-.18,r),v=Gt(n+y(e,-.14,.14),l+c*.55,r+y(e,-.14,.14)),h=Gt(n+y(e,-.22,.22),l+c,r+y(e,-.22,.22));Zt(t,f,v,p*1.15,p*.92,8),Zt(t,v,h,p*.92,p*.74,8);for(let x=0;x<u;x++){const b=x/u*Math.PI*2+y(e,-.35,.35),M=a*y(e,.35,.56),S=(s-c)*y(e,.44,.65),k=h.clone().add(Gt(Math.cos(b)*M,S,Math.sin(b)*M));Zt(t,h,k,p*.52,p*.32,7);for(let z=0;z<3;z++){const g=b+(z-1)*.65+y(e,-.22,.22),w=a*y(e,.32,.55),P=(s-c)*y(e,.18,.46),A=k.clone().add(Gt(Math.cos(g)*w,P,Math.sin(g)*w));Zt(t,k,A,p*.28,p*.11,5);for(let E=0;E<4;E++){const j=g+(E-1.5)*.85+e()*.3,I=Gt(Math.cos(j),y(e,-.15,.58),Math.sin(j)).normalize(),_=k.clone().lerp(A,.55+.45*(E/3));oc(t,o,e,_,I,y(e,.65,1.15),y(e,.42,.68),y(e,.24,.38),7,d,i)}}}}function wp(t,o,e,n,r,s,a,d=.34){const i=_t(n,r),p=s*y(e,.33,.39),u=Gt(n,i-.22,r),m=Gt(n+y(e,-.12,.12),i+p*.54,r+y(e,-.12,.12)),l=Gt(n+y(e,-.18,.18),i+p,r+y(e,-.18,.18));Zt(t,u,m,d*1.18,d*.94,8),Zt(t,m,l,d*.94,d*.78,8);const c=(h,x,b)=>{for(let M=0;M<b;M++){const S=M*2.39996+e()*.65,k=y(e,-.45,.72),z=x*y(e,.08,.68),g=Math.cos(k),w=Gt(Math.cos(S)*g,Math.sin(k),Math.sin(S)*g),P=h.clone().addScaledVector(w,z),A=w.clone().add(Gt(y(e,-.35,.35),y(e,-.25,.42),y(e,-.35,.35))),E=y(e,.45,.75),j=E*y(e,.68,.86);so(o,P,A,E,j,y(e,-1.25,1.25),E*y(e,.08,.18),y(e,1.55,1.98))}},f=7;for(let h=0;h<f;h++){const x=h/f*Math.PI*2+y(e,-.24,.24),b=h%3===0,M=a*y(e,b?.3:.42,b?.5:.64),S=(s-p)*y(e,b?.48:.28,b?.68:.52),k=l.clone().add(Gt(Math.cos(x)*M,S,Math.sin(x)*M));Zt(t,l,k,d*.54,d*.32,7);for(let z=0;z<4;z++){const g=x+(z-1.5)*.54+y(e,-.18,.18),w=a*y(e,.32,.56),P=(s-p)*y(e,b?.16:.04,b?.44:.34),A=k.clone().add(Gt(Math.cos(g)*w,P,Math.sin(g)*w));A.y=Math.max(i+4.35,A.y),Zt(t,k,A,d*.28,d*.11,5);const E=k.clone().lerp(A,.58);c(E,.95,10);for(let j=0;j<3;j++){const I=g+(j-1)*.72+y(e,-.22,.22),_=y(e,.85,1.45),G=y(e,-.18,.78),T=k.clone().lerp(A,.7+.3*(j/2)),R=T.clone().add(Gt(Math.cos(I)*_,G,Math.sin(I)*_));R.y=Math.max(i+4.15,R.y),Zt(t,T,R,.036,.012,4),c(R,1.05,14)}}}const v=i+s*.76;for(let h=0;h<18;h++){const x=h*2.39996+e()*.4,b=a*y(e,.14,.72),M=v+(1-b/(a*.85)*.55)*s*.19+y(e,-.4,.45);c(Gt(n+Math.cos(x)*b,M,r+Math.sin(x)*b),1.15,10)}}function Fo(t,o,e,n,r=3,s=0,a=0){if(o.length<2)return;const d=[],i=[],p=o.length;for(let g=0;g+1<p;g++){const w=o[Math.max(0,g-1)],P=o[g],A=o[g+1],E=o[Math.min(p-1,g+2)],j=e[Math.max(0,g-1)],I=e[g],_=e[g+1],G=e[Math.min(p-1,g+2)],T=g===p-2?r+1:r;for(let R=0;R<T;R++){const q=R/r,W=q*q,C=W*q,F=(B,V,N,H)=>.5*(2*V+(-B+N)*q+(2*B-5*V+4*N-H)*W+(-B+3*V-3*N+H)*C);d.push(Gt(F(w.x,P.x,A.x,E.x),F(w.y,P.y,A.y,E.y),F(w.z,P.z,A.z,E.z))),i.push(Math.max(.004,F(j,I,_,G)))}}const u=d.length,m=n+1,l=[];for(let g=0;g<u;g++){const w=d[Math.max(0,g-1)],P=d[Math.min(u-1,g+1)];l.push(P.clone().sub(w).normalize())}const c=[],f=[],v=l[0],h=Math.abs(v.y)>.92?Gt(1,0,0):Gt(0,1,0);let x=v.clone().cross(h).normalize();for(let g=0;g<u;g++){const w=l[g],P=x.clone().addScaledVector(w,-x.dot(w));x=P.lengthSq()>1e-8?P.normalize():w.clone().cross(Math.abs(w.y)>.9?Gt(1,0,0):Gt(0,1,0)).normalize();const A=w.clone().cross(x).normalize();c.push(x.clone()),f.push(A)}const b=[],M=[],S=[0];for(let g=1;g<u;g++)S.push(S[g-1]+d[g].distanceTo(d[g-1]));for(let g=0;g<u;g++){const w=g/Math.max(1,u-1),P=g===0?i[1]-i[0]:g===u-1?i[u-1]-i[u-2]:(i[g+1]-i[g-1])*.5,A=g===0?Math.max(1e-4,S[1]-S[0]):g===u-1?Math.max(1e-4,S[u-1]-S[u-2]):Math.max(1e-4,(S[g+1]-S[g-1])*.5),E=P/A,j=[],I=[];for(let _=0;_<=n;_++){const G=_/n*Math.PI*2,T=Math.cos(G),R=Math.sin(G),q=c[g].clone().multiplyScalar(T).addScaledVector(f[g],R),W=s>0?1+s*(.62*Math.sin(G*5+a+w*4.2)+.38*Math.cos(G*3-a*1.3+w*6.5)):1,C=i[g]*W,F=d[g].clone().addScaledVector(q,C),B=q.clone().addScaledVector(l[g],-E).normalize();j.push(q0(F)),I.push(q0(B))}b.push(j),M.push(I)}const k=t.vertexCount;for(let g=0;g<u;g++){const w=S[g];for(let P=0;P<=n;P++)t.vertex(b[g][P],M[g][P],P/n*(2*Math.PI*i[g]),w)}for(let g=0;g+1<u;g++)for(let w=0;w<n;w++){const P=k+g*m+w,A=k+g*m+w+1,E=k+(g+1)*m+w,j=k+(g+1)*m+w+1;t.tri(P,A,j),t.tri(P,j,E)}const z=(g,w)=>{const P=w?l[g]:l[g].clone().negate(),A=q0(P),E=d[g].clone().addScaledVector(P,w?i[g]*.25:0),j=t.vertex(q0(E),A,0,0),I=t.vertexCount;for(let _=0;_<n;_++)t.vertex(b[g][_],A,0,0);for(let _=0;_<n;_++){const G=(_+1)%n;w?t.tri(j,I+_,I+G):t.tri(j,I+G,I+_)}};z(0,!1),z(u-1,!0)}function u1(t,o,e,n,r,s,a){const d=n.clone().normalize(),i=e.clone(),p=e.clone().addScaledVector(d,.1),u=e.clone().addScaledVector(d,.23),m=e.clone().addScaledVector(d,.34),l=e.clone().addScaledVector(d,.41);Fo(t,[i,p,u,m,l],[r,s*.96,s*1.12,s*.88,s*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const f=c/5*Math.PI*2+y(o,-.28,.28),v=u.clone().add(Gt(Math.cos(f)*s*.32,-.03,Math.sin(f)*s*.32)),h=v.clone().add(Gt(Math.cos(f)*s*.56,y(o,.02,.09),Math.sin(f)*s*.56)),x=h.clone().add(Gt(Math.cos(f)*s*.22,.05,Math.sin(f)*s*.22));Fo(t,[v,h,x],[s*.46,s*.4,s*.14],10,2,.08,c)}for(let c=0;c<a;c++){const f=c/a*Math.PI*2+y(o,-.32,.32),v=s*y(o,.22,.68),h=m.clone().add(Gt(Math.cos(f)*v,y(o,-.05,.04),Math.sin(f)*v)),x=y(o,.22,.42),b=y(o,.06,.18),M=h.clone().add(Gt(Math.cos(f)*b*.68,x*.52,Math.sin(f)*b*.68)),S=M.clone().add(Gt(Math.cos(f+y(o,-.3,.3))*b*.36,x*.48,Math.sin(f+y(o,-.3,.3))*b*.36)),k=y(o,.02,.03);if(Fo(t,[h,M,S],[k,k*.58,.007],8,2),c%2===0){const z=f+(c%4===0?.65:-.65),g=y(o,.14,.24),w=M.clone().add(Gt(Math.cos(z)*g*.55,g*.84,Math.sin(z)*g*.55));Fo(t,[M,M.clone().lerp(w,.55),w],[k*.55,k*.35,.006],6,1)}}}function xp(t,o,e,n){const r=_t(e,n),s=(f,v,h)=>Gt(e+f,r+v,n+h),a=[s(0,-.2,0),s(.014,.16,-.01),s(.044,.66,-.026),s(.056,1.24,-.016),s(.02,1.76,.016),s(-.02,2.18,.028)];Fo(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const v=f/5*Math.PI*2+y(o,-.22,.22),h=s(Math.cos(v)*.26,-.18,Math.sin(v)*.26),x=s(Math.cos(v)*.18,.12,Math.sin(v)*.18),b=s(Math.cos(v)*.09,.48,Math.sin(v)*.09);Fo(t,[h,x,b],[.105,.078,.032],10,2)}const i=a[a.length-1];Fo(t,[s(-.08,1.84,.05),s(-.22,1.96,.1),s(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const p=[i.clone().add(Gt(.04,-.04,-.02)),s(.24,2.66,-.15),s(.42,3.2,-.27),s(.48,3.68,-.34),s(.46,4.04,-.34)];Fo(t,p,[.158,.136,.122,.114,.124],12,3,.05,.9),u1(t,o,p[4],Gt(.06,1,-.05),.124,.182,8);const u=[p[2].clone(),s(.64,3.38,-.18),s(.79,3.68,-.09)];Fo(t,u,[.106,.092,.1],12,2,.06,2.1),u1(t,o,u[2],Gt(.26,.95,.14),.1,.154,7);const m=[i.clone().add(Gt(-.04,-.04,.02)),s(-.24,2.62,.14),s(-.38,3.16,.25),s(-.44,3.64,.3),s(-.4,3.98,.29)];Fo(t,m,[.152,.132,.118,.11,.12],12,3,.05,1.7),u1(t,o,m[4],Gt(-.08,1,.06),.12,.176,8);const l=[i.clone().add(Gt(-.1,.08,.06)),s(-.46,2.64,.28),s(-.76,3,.45),s(-.84,3.44,.49)];Fo(t,l,[.122,.102,.092,.1],12,3,.06,2.8),u1(t,o,l[3],Gt(-.18,.98,.12),.1,.152,7);const c=[i.clone().add(Gt(-.02,0,-.04)),s(-.08,2.74,-.34),s(-.14,3.28,-.56),s(-.12,3.72,-.62)];Fo(t,c,[.132,.112,.1,.108],12,3,.05,3.6),u1(t,o,c[3],Gt(-.04,.98,-.18),.108,.156,7)}function bp(t,o,e,n,r,s,a){const d=_t(r,s),i=[Gt(r,d-.2,s),Gt(r,d+a*.35,s),Gt(r,d+a*.72,s),Gt(r,d+a,s)];Fo(t,i,[.3,.22,.12,.028],12,3);const p=19;for(let m=0;m<p;m++){const l=m/(p-1),c=d+Mt(2.4,a-.18,l),f=Mt(3.45,.38,Math.pow(l,.9)),v=m<7?8:m<14?7:6,h=m*.68;for(let x=0;x<6;x++){const b=h+x/6*Math.PI*2+y(n,-.18,.18),M=Gt(r+Math.cos(b)*.14,c-.04,s+Math.sin(b)*.14),S=Gt(Math.cos(b)*.85,.52,Math.sin(b)*.85);so(e,M,S,Mt(.64,.28,l),Mt(.24,.13,l),y(n,-.45,.45),.035,y(n,.08,.24))}for(let x=0;x<v;x++){const b=h+x/v*Math.PI*2+y(n,-.07,.07),M=Math.cos(b),S=Math.sin(b),k=-S,z=M,g=Gt(r,c,s),w=Gt(r+M*f*.56,c-f*.06,s+S*f*.56),P=Gt(r+M*f,c+f*.19,s+S*f);Zt(t,g,w,Mt(.052,.02,l),Mt(.032,.012,l),5),Zt(o,g.clone().lerp(w,.18),w.clone().add(Gt(0,.03,0)),Mt(.14,.06,l),Mt(.11,.045,l),6),Zt(o,w.clone().add(Gt(0,.03,0)),P.clone().add(Gt(0,.04,0)),Mt(.11,.045,l),Mt(.042,.018,l),6);const A=Math.max(5,Math.round(f*4.2));for(let E=1;E<=A;E++){const j=E/A,I=j<.56?g.clone().lerp(w,j/.56):w.clone().lerp(P,(j-.56)/.44),_=Mt(1,.58,j*.72)*Mt(1,.48,l);for(const G of[-1,1]){const T=Gt(M*.64+k*G*.74,y(n,.24,.58),S*.64+z*G*.74);so(e,I,T,y(n,.34,.48)*_,y(n,.14,.2)*_,y(n,-.55,.55),.03,y(n,.08,.3));const R=Gt(M*.42+k*G*.46,y(n,.72,1.08),S*.42+z*G*.46);so(e,I.clone().add(Gt(0,.03,0)),R,y(n,.24,.36)*_,y(n,.11,.16)*_,y(n,-.7,.7),.025,y(n,.1,.34))}}for(let E=0;E<4;E++){const j=Gt(M*.78+k*(E-1.5)*.36,y(n,.55,.98),S*.78+z*(E-1.5)*.36);so(e,P,j,Mt(.38,.2,l),Mt(.15,.09,l),y(n,-.45,.45),.025,y(n,.1,.32))}}}const u=Gt(r,d+a-.22,s);Zt(o,u,u.clone().add(Gt(0,.65,0)),.075,.014,6);for(let m=0;m<10;m++){const l=m*2.39996+n()*.22,c=u.clone().add(Gt(Math.cos(l)*.05,m*.06,Math.sin(l)*.05)),f=Gt(Math.cos(l)*.32,1,Math.sin(l)*.32);so(e,c,f,y(n,.26,.38),y(n,.1,.15),y(n,-.45,.45),.02,y(n,.08,.28))}}function yp(t,o,e,n,r,s,a,d,i){const p=_t(n,r),u=y(e,-.07,.07),m=y(e,-.07,.07),l=e()*Math.PI*2,c=10,f=[0,.16,.38,.58,.75,.87,.94],v=[.94,.98,.94,.82,.64,.38,.18],h=[];for(let g=0;g<f.length;g++){const w=f[g],P=g===0?p-.22:p+s*w,A=n+u*w,E=r+m*w,j=a*v[g],I=[];for(let _=0;_<c;_++){const G=_/c*Math.PI*2+l*.25,T=1+.08*Math.sin(G*2+l+w*3.1)+.05*Math.cos(G*3-l*1.4+w*4.5),R=j*T;I.push([A+Math.cos(G)*R,P,E+Math.sin(G)*R])}h.push(I)}for(let g=0;g+1<h.length;g++){const w=h[g],P=h[g+1];for(let A=0;A<c;A++){const E=(A+1)%c;t.quad(w[E],w[A],P[A],P[E])}}const x=[n+u*.97,p+s*.97,r+m*.97],b=h[h.length-1],M=[0,1,0],S=t.vertex(x,M,0,0);for(let g=0;g<c;g++){const w=(g+1)%c,P=t.vertex(b[w],M,0,0),A=t.vertex(b[g],M,0,0);t.tri(S,P,A)}const k=12;for(let g=0;g<k;g++){const w=.06+g/(k-1)*.88,P=p+s*w,A=n+u*w,E=r+m*w,j=w<.36?Mt(.95,.98,w/.36):Mt(.98,.22,Math.pow((w-.36)/.64,1.25)),I=a*j,_=8;for(let G=0;G<_;G++){const T=l+g*.48+G/_*Math.PI*2+y(e,-.18,.18),R=Math.cos(T),q=Math.sin(T),C=R*d+q*i>-.15?4:1,F=Gt(A+R*I*.9,P,E+q*I*.9),B=-q,V=R;for(let N=0;N<C;N++){const H=F.clone().add(Gt(B*y(e,-.16,.16)+R*y(e,-.04,.05),y(e,-.2,.22),V*y(e,-.16,.16)+q*y(e,-.04,.05))),X=Gt(R*y(e,.36,.72)+B*y(e,-.34,.34),y(e,.65,1.08),q*y(e,.36,.72)+V*y(e,-.34,.34)),ht=Mt(.37,.23,w)*y(e,.84,1.18),bt=ht*y(e,.44,.58);so(o,H,X,ht,bt,y(e,-.75,.75),ht*.09,y(e,.1,.46))}}}const z=Gt(n+u*.94,p+s*.92,r+m*.94);for(let g=0;g<12;g++){const w=g*2.39996+e()*.35,P=a*y(e,.06,.24),A=z.clone().add(Gt(Math.cos(w)*P,y(e,-.14,.16),Math.sin(w)*P)),E=Gt(Math.cos(w)*y(e,.28,.55),y(e,.75,1.05),Math.sin(w)*y(e,.28,.55)),j=y(e,.23,.33);so(o,A,E,j,j*y(e,.46,.6),y(e,-.8,.8),j*.09,y(e,.12,.44))}}function l2(t,o,e,n,r,s=0){const a=o(t.base.ironGreen),d=o(t.base.steel),i=o(t.base.ceramicWhite),p=_t(e,n)+s;Zt(a,Gt(e,p-.18-s,n),Gt(e,p+.04,n),.075,.075,8),Y0(a,e,n,1,0,-.14,.14,-.14,.14,p-.02,p+.035);for(const f of[-.1,.1])for(const v of[-.1,.1])Zt(d,Gt(e+f,p+.03,n+v),Gt(e+f,p+.055,n+v),.012,.012,6);const u=p+r-.56;Zt(a,Gt(e,p+.035,n),Gt(e,p+.52,n),.095,.068,10),Zt(a,Gt(e,p+.52,n),Gt(e,u,n),.056,.038,10),Zt(a,Gt(e,p+.49,n),Gt(e,p+.55,n),.088,.078,10);const m=u+.09,l=m+.28,c=l+.19;Zt(a,Gt(e,u,n),Gt(e,m,n),.065,.14,6),Zt(i,Gt(e,m,n),Gt(e,l,n),.135,.195,6);for(let f=0;f<6;f++){const v=f/6*Math.PI*2;Zt(a,Gt(e+Math.cos(v)*.142,m,n+Math.sin(v)*.142),Gt(e+Math.cos(v)*.202,l,n+Math.sin(v)*.202),.011,.011,4)}Zt(a,Gt(e,l,n),Gt(e,c,n),.25,.025,6),Zt(a,Gt(e,c,n),Gt(e,c+.08,n),.024,.008,6)}function h2(t,o,e,n,r=.87){const s=o(t.redStripe),a=o(t.base.ironBlack),d=_t(e,n);sc(a,e,d,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const i=.074;sc(s,e,d,n,[[i,.01],[i,r*.34],[i,r*.69],[i,r-.042],[i*.94,r-.022],[i*.72,r-.007],[i*.36,r],[0,r+.004]],20,1,r)}function d2(t,o,e,n,r=0){const s=o(t.base.painted),a=o(t.base.lifeRing),d=o(t.redStripe),i=o(t.base.ironBlack),p=o(t.base.steel),u=n[0]-e[0],m=n[1]-e[1],l=Math.hypot(u,m)||1,c=u/l,f=m/l,v=_t(e[0],e[1]),h=_t(n[0],n[1]);Y0(i,e[0],e[1],c,f,-.21,.21,-.19,.19,v-.12,v+.08),Y0(s,e[0],e[1],c,f,-.19,.19,-.17,.17,v+.08,v+1.04),Y0(a,e[0],e[1],c,f,-.2,.2,-.18,.18,v+1.04,v+1.12),Zt(p,Gt(e[0]-f*.17,v+.95,e[1]+c*.17),Gt(e[0]-f*.25,v+.95,e[1]+c*.25),.075,.068,12);const x=-f,b=c,M=.21,S=Gt(e[0]+x*M+c*.05,v+.95,e[1]+b*M+f*.05),k=Gt(n[0]+x*M-c*.02,h+.95,n[1]+b*M-f*.02),z=S.distanceTo(k),g=e[0]+x*M,w=v+.95,P=e[1]+b*M,A=r*Math.PI/180,E=Math.cos(A),j=Math.sin(A),I=r>0?0:(h-v)/Math.max(.1,z),_=(bt,Dt,Pt)=>[g+c*(bt*E-Dt*j)+x*Pt,w+bt*j+Dt*E+bt*I,P+f*(bt*E-Dt*j)+b*Pt],G=2,T=2+z+.04,R=_(-.04,-.045,-.024),q=_(z,-.045,-.024),W=_(z,-.045,.024),C=_(-.04,-.045,.024),F=_(-.04,.045,-.024),B=_(z,.045,-.024),V=_(z,.045,.024),N=_(-.04,.045,.024);d.quadUV(C,W,V,N,[G,0],[T,0],[T,.09],[G,.09]),d.quadUV(q,R,F,B,[T,0],[G,0],[G,.09],[T,.09]),d.quadUV(N,V,B,F,[G,0],[T,0],[T,.05],[G,.05]),d.quadUV(R,q,W,C,[G,0],[T,0],[T,.05],[G,.05]),d.quadUV(W,q,B,V,[T,0],[T+.05,0],[T+.05,.09],[T,.09]),d.quadUV(R,C,N,F,[G,0],[G+.05,0],[G+.05,.09],[G,.09]);const H=n[0]+x*M,X=n[1]+b*M,ht=_t(H,X);Y0(p,H,X,c,f,-.11,.11,-.11,.11,ht-.1,ht+.025),Y0(a,H,X,c,f,-.04,.04,-.04,.04,ht+.025,ht+.91),Zt(a,Gt(H,ht+.9,X),Gt(H+x*.075,ht+1.03,X+b*.075),.018,.014,6),Zt(a,Gt(H,ht+.9,X),Gt(H-x*.075,ht+1.03,X-b*.075),.018,.014,6),Y0(i,H,X,c,f,-.09,-.04,-.04,.04,ht+.52,ht+.64)}function Mp(t,o,e){const n=o(t.carPaint),r=o(t.carGlass),s=o(t.tyre),a=o(t.base.steel),d=o(t.base.ironBlack),i=o(t.base.ceramicWhite),p=o(t.base.lifeRing),u=e.length,m=e.width,l=e.height,c=Math.cos(e.angle),f=Math.sin(e.angle),v=-f,h=c,x=u*.31,b=_t(e.x-c*x,e.z-f*x),M=_t(e.x+c*x,e.z+f*x),S=ae=>Mt(b,M,ae/(2*x)+.5),k=(ae,Ut,Ge)=>[e.x+c*ae+v*Ge,S(ae)+Ut,e.z+f*ae+h*Ge],z=(ae,Ut,Ge,ie,oe)=>[k(ae,oe,Ge),k(Ut,oe,Ge),k(Ut,oe,ie),k(ae,oe,ie)],g=(ae,Ut,Ge=!0)=>{const ie=Ut.length,oe=Ut[0].length,Ie=Array.from({length:ie},()=>Array.from({length:oe},()=>[0,0,0])),De=(Qt,et,zt)=>{const mt=Ut[Qt+1][et],Et=Ut[Qt][et],Rt=Ut[Qt+1][zt],Lt=Et[0]-mt[0],Bt=Et[1]-mt[1],Xt=Et[2]-mt[2],se=Rt[0]-mt[0],ce=Rt[1]-mt[1],te=Rt[2]-mt[2],me=Bt*te-Xt*ce,pe=Xt*se-Lt*te,Ye=Lt*ce-Bt*se;for(const[Me,Kt]of[[Qt+1,et],[Qt,et],[Qt,zt],[Qt+1,zt]])Ie[Me][Kt][0]+=me,Ie[Me][Kt][1]+=pe,Ie[Me][Kt][2]+=Ye};for(let Qt=0;Qt+1<ie;Qt++)for(let et=0;et+1<oe;et++)De(Qt,et,et+1);const we=ae.vertexCount;for(let Qt=0;Qt<ie;Qt++)for(let et=0;et<oe;et++){const zt=Ie[Qt][et],mt=Math.hypot(zt[0],zt[1],zt[2])||1;ae.vertex(Ut[Qt][et],[zt[0]/mt,zt[1]/mt,zt[2]/mt],Qt/Math.max(1,ie-1),et/Math.max(1,oe-1))}for(let Qt=0;Qt+1<ie;Qt++)for(let et=0;et+1<oe;et++){const zt=we+(Qt+1)*oe+et,mt=we+Qt*oe+et,Et=we+Qt*oe+(et+1),Rt=we+(Qt+1)*oe+(et+1);ae.tri(zt,mt,Et),ae.tri(zt,Et,Rt)}if(Ge)for(let Qt=0;Qt+1<ie;Qt++)ae.quad(Ut[Qt+1][oe-1],Ut[Qt][oe-1],Ut[Qt][0],Ut[Qt+1][0]);const re=(Qt,et)=>{let zt=0,mt=0,Et=0;for(const se of Qt)zt+=se[0],mt+=se[1],Et+=se[2];const Rt=[zt/oe,mt/oe,Et/oe],Lt=et?[c,0,f]:[-c,0,-f],Bt=ae.vertex(Rt,Lt,0,0),Xt=ae.vertexCount;for(let se=0;se<oe;se++){const ce=et?ie-1:0,te=Ie[ce][se],me=Math.hypot(te[0],te[1],te[2])||1;let pe=Lt[0]*.65+te[0]/me*.35,Ye=Lt[1]*.65+te[1]/me*.35,Me=Lt[2]*.65+te[2]/me*.35;const Kt=Math.hypot(pe,Ye,Me)||1;ae.vertex(Qt[se],[pe/Kt,Ye/Kt,Me/Kt],0,0)}for(let se=0;se<oe;se++){const ce=(se+1)%oe;et?ae.tri(Bt,Xt+se,Xt+ce):ae.tri(Bt,Xt+ce,Xt+se)}};re(Ut[0],!1),re(Ut[ie-1],!0)},w=(ae,Ut,Ge,ie,oe,Ie,De,we,re,Qt,et,zt,mt)=>[k(ae,Ut,-Ge),k(ae,ie,-oe),k(ae,Ie,-De),k(ae,we,-re),k(ae,Qt,-et),k(ae,zt,-mt),k(ae,zt,mt),k(ae,Qt,et),k(ae,we,re),k(ae,Ie,De),k(ae,ie,oe),k(ae,Ut,Ge)],P=l>1.53,A=l<=1.47,E=P?.325:.295,j=.2,I=m*.5,_=u*.5,G=P?.24:.2,T=P?.92:.83,R=P?.86:.76,q=P?.66:.57,W=P?.92:A?.86:.81;for(const ae of[-1,1]){const Ut=ae*x,Ge=S(Ut)+E;for(const ie of[-1,1]){const oe=ie*(I-.018),Ie=oe-ie*j,De=Gt(e.x+c*Ut+v*Ie,Ge,e.z+f*Ut+h*Ie),we=Gt(e.x+c*Ut+v*oe,Ge,e.z+f*Ut+h*oe);Zt(s,De,we,E,E,18);const re=oe+ie*.016,Qt=Ie-ie*.035;Zt(d,Gt(e.x+c*Ut+v*Qt,Ge+.022,e.z+f*Ut+h*Qt),Gt(e.x+c*Ut+v*re,Ge+.022,e.z+f*Ut+h*re),E*1.13,E*1.09,16);const et=Gt(e.x+c*Ut+v*(oe-ie*.006),Ge,e.z+f*Ut+h*(oe-ie*.006)),zt=Gt(e.x+c*Ut+v*(oe+ie*.015),Ge,e.z+f*Ut+h*(oe+ie*.015));Zt(a,et,zt,E*.68,E*.6,16);const mt=Gt(e.x+c*Ut+v*(oe+ie*.022),Ge,e.z+f*Ut+h*(oe+ie*.022));Zt(d,zt,mt,E*.22,E*.16,10)}}ss(d,z(-_+.14,_-.14,-I+.16,I-.16,G-.04),z(-_+.1,_-.1,-I+.1,I-.1,G+.08)),n.seed=e.seed;const C=_*.43,F=A||P?-_+.28:-_*.64,B=Mt(C,_-.22,.38),V=Mt(C,_-.16,.74),N=[w(-_,G+.1,I*.64,G+.17,I*.76,.52,I*.81,W-.16,I*.78,W-.06,I*.7,W-.03,I*.48),w(-_+.13,G+.03,I*.82,G+.09,I*.93,.55,I*.97,W-.09,I*.94,W-.01,I*.86,W+.02,I*.66),w(F,G,I*.89,G+.06,I*.97,.56,I,T-.08,I*.98,T,I*.91,T+.03,I*.72),w(Mt(F,C,.34),G,I*.9,G+.06,I*.98,.55,I,T-.08,I*.98,T,I*.91,T+.025,I*.74),w(Mt(F,C,.72),G,I*.9,G+.06,I*.98,.55,I,T-.08,I*.97,T-.01,I*.9,T+.02,I*.72),w(C,G,I*.89,G+.06,I*.97,.54,I,R-.06,I*.96,R+.01,I*.88,R+.055,I*.62),w(B,G+.01,I*.88,G+.07,I*.96,.51,I*.98,Mt(R,q,.3)-.05,I*.93,Mt(R,q,.28),I*.84,Mt(R,q,.24)+.048,I*.56),w(V,G+.02,I*.84,G+.08,I*.92,.47,I*.94,Mt(R,q,.74)-.04,I*.88,Mt(R,q,.74)+.01,I*.78,Mt(R,q,.72)+.045,I*.5),w(_-.13,G+.04,I*.76,G+.1,I*.86,.44,I*.89,q-.02,I*.82,q+.025,I*.72,q+.04,I*.44),w(_,G+.09,I*.58,G+.15,I*.69,.41,I*.74,q-.07,I*.68,q-.03,I*.58,q-.015,I*.34)];g(n,N,!0);const H=_*.06,X=P?-_+.34:A?-_+.42:-_*.44,ht=Mt(X,H,.52),bt=P?-_+.14:A?-_+.16:-_*.64,Dt=C-.01,Pt=I*.88,Nt=I*.69,Wt=I*.5,Ht=l-.06,fe=(ae,Ut,Ge,ie,oe,Ie,De)=>[k(ae,Ut,-oe),k(ae,Ge,-Ie),k(ae,ie,-De),k(ae,ie,De),k(ae,Ge,Ie),k(ae,Ut,oe)],qt=Mt(T,Ht,.54),he=Mt(Pt,Nt,.46)+.025;g(r,[fe(bt,T-.02,T+.04,T+.08,Pt*.82,Pt*.78,Pt*.7),fe(Mt(bt,X,.65),T-.02,Mt(T,Ht,.48),Mt(T,Ht,.82),Pt*.94,he*.94,Nt*.96),fe(X+.06,T-.02,qt,Ht-.008,Pt,he,Nt),fe(ht,T-.02,qt+.01,Ht+.006,Pt,he+.01,Nt+.008),fe(H-.04,T-.02,qt,Ht-.01,Pt*.98,he*.98,Nt*.98),fe(Mt(H,Dt,.58),T-.02,Mt(T,Ht,.36),Mt(T,Ht,.56),Pt*.94,Pt*.86,Nt*.95),fe(Dt,T-.02,T+.03,T+.06,Pt*.84,Pt*.78,Pt*.68)],!1);const be=(ae,Ut,Ge,ie,oe)=>[k(ae,Ut-.018,-ie),k(ae,Ut,-ie*.94),k(ae,Mt(Ut,Ge,.68),-Mt(ie,oe,.55)),k(ae,Ge,-oe),k(ae,Ge,oe),k(ae,Mt(Ut,Ge,.68),Mt(ie,oe,.55)),k(ae,Ut,ie*.94),k(ae,Ut-.018,ie)];g(n,[be(X-.04,Ht-.018,l-.038,Nt*.98,Wt*.92),be(X+.18,Ht+.002,l-.006,Nt+.014,Wt+.02),be(ht,Ht+.012,l+.008,Nt+.018,Wt+.025),be(H-.16,Ht+.004,l-.008,Nt+.012,Wt+.015),be(H+.04,Ht-.02,l-.044,Nt*.97,Wt*.9)],!0);for(const ae of[-1,1]){const Ut=ae*(Pt*.85),Ge=ae*(Nt*.96),ie=ae*(Pt*.96),oe=ae*(Nt*.98);Zt(n,Gt(...k(Dt,T-.01,Ut)),Gt(...k(H,Ht,Ge)),.032,.026,8);const Ie=Mt(X,H,.5);Zt(d,Gt(...k(Ie,T-.01,ie)),Gt(...k(Ie,Ht,oe)),.03,.026,8),Zt(n,Gt(...k(bt+.05,T-.01,ie)),Gt(...k(X+.04,Ht,oe)),.052,.042,8);const De=C-.16,we=Gt(...k(De,T+.01,ae*(I*.91))),re=Gt(...k(De-.03,T+.048,ae*(I+.1)));Zt(d,we,re,.016,.014,6);const Qt=Math.min(ae*(I+.03),ae*(I+.14)),et=Math.max(ae*(I+.03),ae*(I+.14)),zt=Math.min(ae*(I+.045),ae*(I+.125)),mt=Math.max(ae*(I+.045),ae*(I+.125));ss(n,z(De-.08,De+.02,Qt,et,T+.018),z(De-.06,De+.01,zt,mt,T+.095))}ss(d,z(_-.09,_-.002,-.44,.44,G+.08),z(_-.1,_+.004,-.4,.4,G+.18)),ss(d,z(_-.09,_+.005,-.33,.33,q-.155),z(_-.11,_-.008,-.3,.3,q-.055));for(const ae of[-1,1]){const Ut=ae*.33,Ge=ae*(I*.77),ie=ae*(I*.95),oe=Math.min(Ut,Ge),Ie=Math.max(Ut,Ge),De=q-.135,we=q-.048;ss(d,z(_-.11,_+.002,oe,Ie,De-.014),z(_-.13,_-.012,oe,Ie,we+.014));const re=ae>0?[k(_+.008,De,Ut),k(_-.045,De+.01,Ge)]:[k(_-.045,De+.01,Ge),k(_+.008,De,Ut)],Qt=ae>0?[k(_-.012,we,Ut),k(_-.07,we+.015,Ge)]:[k(_-.07,we+.015,Ge),k(_-.012,we,Ut)];i.quad(re[1],re[0],Qt[0],Qt[1]);const et=k(_-.045,De+.01,Ge),zt=k(_-.23,De+.042,ie),mt=k(_-.07,we+.015,Ge),Et=k(_-.26,we+.048,ie);ae>0?i.quad(zt,et,mt,Et):i.quad(et,zt,Et,mt);const Rt=ae*(I*.81),Lt=ae*(I*.965),Bt=W-.21,Xt=W-.09,se=Math.min(Ut,Rt),ce=Math.max(Ut,Rt);ss(d,z(-_-.006,-_+.08,se,ce,Bt-.012),z(-_+.006,-_+.095,se,ce,Xt+.012));const te=k(-_-.01,Bt,Ut),me=k(-_+.042,Bt+.01,Rt),pe=k(-_+.01,Xt,Ut),Ye=k(-_+.064,Xt+.01,Rt);ae>0?p.quad(te,me,Ye,pe):p.quad(me,te,pe,Ye);const Me=k(-_+.23,Bt+.025,Lt),Kt=k(-_+.24,Xt+.025,Lt);ae>0?p.quad(me,Me,Kt,Ye):p.quad(Me,me,Ye,Kt)}ss(d,z(-_-.002,-_+.09,-I*.6,I*.6,G+.08),z(-_+.008,-_+.1,-I*.64,I*.64,G+.17)),ss(i,z(_-.025,_+.01,-.23,.23,G+.16),z(_-.03,_+.008,-.23,.23,G+.255)),ss(i,z(-_-.01,-_+.025,-.23,.23,G+.2),z(-_-.008,-_+.03,-.23,.23,G+.295))}function xr(t,o,e,n,r,s,a,d,i,p,u){const m=e(t),l=e(o.base.ironBlack),c=e(o.tyre),f=-a,v=s,h=u??_t(n,r),x=d*.5,b=i*.5;for(const S of[-1,1])for(const k of[-1,1]){const z=n+s*S*(x-.16)+f*k*(b-.16),g=r+a*S*(x-.16)+v*k*(b-.16);Zt(c,Gt(z-s*.03,h+.1,g-a*.03),Gt(z+s*.03,h+.1,g+a*.03),.1,.1,8)}const M=(S,k,z)=>[n+s*S+f*z,h+k,r+a*S+v*z];ss(m,[M(-x+.07,.18,-b+.07),M(x-.07,.18,-b+.07),M(x-.07,.18,b-.07),M(-x+.07,.18,b-.07)],[M(-x+.02,p-.16,-b+.02),M(x-.02,p-.16,-b+.02),M(x-.02,p-.16,b-.02),M(-x+.02,p-.16,b-.02)]),Y0(m,n,r,s,a,-x-.02,x+.02,-b-.02,b+.02,h+p-.16,h+p-.08),ss(m,[M(-x,p-.08,-b),M(x,p-.08,-b),M(x,p-.08,b),M(-x,p-.08,b)],[M(-x+.1,p,-b+.08),M(x-.1,p,-b+.08),M(x-.1,p,b-.08),M(-x+.1,p,b-.08)]);for(const S of[-1,1])Zt(l,Gt(n+s*S*(x-.02),h+p*.56,r+a*S*(x-.02)),Gt(n+s*S*(x+.07),h+p*.56,r+a*S*(x+.07)),.032,.028,6);Y0(l,n,r,s,a,-x*.6,x*.6,b+.01,b+.05,h+p-.14,h+p-.1)}function kp(t,o,e,n,r,s){const a=o(t.greenIgloo),d=o(t.base.ironBlack),i=o(t.base.steel),p=_t(e,n);Zt(d,Gt(e,p-.08,n),Gt(e,p+.1,n),.74,.72,12);const u=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<u.length;f++)Zt(a,Gt(e,p+u[f][0],n),Gt(e,p+u[f+1][0],n),u[f][1],u[f+1][1],12);Zt(i,Gt(e,p+1.63,n),Gt(e,p+1.78,n),.06,.04,8);const m=Math.hypot(r,s)||1,l=r/m,c=s/m;Zt(d,Gt(e+l*.56,p+1.16,n+c*.56),Gt(e+l*.69,p+1.2,n+c*.69),.14,.13,10)}function zp(t,o,e,n,r,s){const a=o(t.base.timberBench),d=o(t.base.ironBlack),i=_t(e,n),p=Math.hypot(r,s)||1,u=r/p,l=s/p,c=-u,f=1.55;for(let v=0;v<4;v++){const h=-.15+v*.105;Y0(a,e,n,l,c,-f*.5,f*.5,h-.044,h+.044,i+.425,i+.458)}for(let v=0;v<3;v++){const h=-.22-v*.025,x=i+.54+v*.115;Y0(a,e,n,l,c,-f*.5,f*.5,h-.016,h+.016,x,x+.088)}for(const v of[-f*.5+.14,f*.5-.14])Y0(d,e,n,l,c,v-.024,v+.024,.15,.2,i-.08,i+.44),Y0(d,e,n,l,c,v-.024,v+.024,-.25,-.2,i-.08,i+.86),Y0(d,e,n,l,c,v-.02,v+.02,-.22,.19,i+.39,i+.43),Y0(d,e,n,l,c,v-.022,v+.022,-.22,.18,i+.61,i+.645),Y0(d,e,n,l,c,v-.018,v+.018,.14,.18,i+.43,i+.62)}function Sp(t,o,e,n,r,s){const a=o(t.base.steel),d=o(t.base.ceramicWhite),i=o(t.base.ironBlack),p=o(t.carGlass),u=_t(e,n),m=Math.hypot(r,s)||1,l=r/m,c=s/m,f=c,v=-l,h=3.25;Zt(a,Gt(e,u-.15,n),Gt(e,u+h,n),.042,.036,10);const x=u+.84,b=u+2.28;Y0(a,e,n,f,v,-.37,.37,.04,.072,x-.02,b+.02),Y0(d,e,n,f,v,-.34,.34,.072,.08,x,b),Y0(d,e,n,f,v,-.34,.34,.032,.04,x,b),Y0(i,e,n,f,v,-.055,.055,.02,.14,u+2.7,u+2.79);const M=u+h;Zt(i,Gt(e,M-.02,n),Gt(e+l*.42,M+.13,n+c*.42),.034,.028,6);const S=e+l*.44,k=n+c*.44,z=M+.14,g=(w,P,A)=>[S+f*w+l*A,z+P+A*.3,k+v*w+c*A];ss(i,[g(-.14,-.025,-.34),g(.14,-.025,-.34),g(.14,-.025,.34),g(-.14,-.025,.34)],[g(-.14,.025,-.34),g(.14,.025,-.34),g(.14,.025,.34),g(-.14,.025,.34)]),ss(p,[g(-.12,.025,-.31),g(.12,.025,-.31),g(.12,.025,.31),g(-.12,.025,.31)],[g(-.12,.034,-.31),g(.12,.034,-.31),g(.12,.034,.31),g(-.12,.034,.31)]),ss(d,[g(-.1,-.034,.02),g(.1,-.034,.02),g(.1,-.034,.3),g(-.1,-.034,.3)],[g(-.1,-.024,.02),g(.1,-.024,.02),g(.1,-.024,.3),g(-.1,-.024,.3)])}function Pp(t,o,e,n,r,s){const a=o(t.base.steel),d=o(t.disabledBlue),i=o(t.sign("wheelchair")),p=_t(e,n),u=Math.hypot(r,s)||1,m=r/u,l=s/u,c=l,f=-m,v=2.15;Zt(a,Gt(e,p-.14,n),Gt(e,p+v,n),.032,.03,12);const h=.25,x=p+v-.5,b=p+v;Y0(a,e,n,c,f,-h,h,.024,.042,x,b),Y0(d,e,n,c,f,-.242,h-.008,.042,.05,x+.008,b-.008);const M=(k,z,g)=>[e+c*k+m*g,z,n+f*k+l*g],S=h-.008;i.quadUV(M(-S,x+.008,.052),M(S,x+.008,.052),M(S,b-.008,.052),M(-S,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Ap(t,o){var p;const e=Yt(39601),n=o(t.base.bark),r=o(t.base.palmBark),s=o(t.base.timberGreen),a=o(t.base.foliageCore),d=o(t.leaf),i=vc(e,.55,(u,m,l,c,f)=>Zt(n,u,m,l,c,f),(u,m,l,c,f,v,h)=>yc(d,u,m,l,c,f,v,h));{const[u,m]=Ur,l=.16;i2(a,d,e,u,m,4.45,.85,.78,36,l,.14,.4);const c=hn.island.tallPalm;rn(r,s,d,e,c.x,c.z,c.height,18);const f=hn.island.euphorbia;mp(n,s,e,f.x,f.z,f.height,l);for(const v of hn.island.plants){const[h,x]=v.at;Ta(r,s,d,e,h,x,v.scale,l)}for(const[v,h,x]of[[u+1.55,m-1.25,.95],[u-1.35,m+1.85,.85],[u+2,m+.15,.8]])si(n,d,e,v,h,x,l)}{const u=hn.centreRowPalms.items,m=[9.6,10.6,9.1,11,8.6,10.1];for(let z=0;z<B1.length;z++){const[g,w]=B1[z],P=(p=u[z])==null?void 0:p.at,A=Number.isFinite(g)?g:P?P[0]:-80,E=Number.isFinite(w)?w:P?P[1]:-30;rn(r,s,d,e,A,E,m[z%m.length],16)}vp(a,d,e);const l=wa.junctionLawn,[c,f]=A0(l.pollardedTree.s,l.pollardedTree.o);xp(n,e,c,f);{const[z,g]=A0(129.6,-6.4),w=_t(z,g),P=(_,G,T)=>Gt(z+_,w+G,g+T);Fo(n,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=P(.02,1.85,-.06),E=[.2,1.85,3.45,5.05];for(const _ of E){const G=y(e,.95,1.35),T=A.clone().add(Gt(Math.cos(_)*G*.55,y(e,.45,.72),Math.sin(_)*G*.55)),R=A.clone().add(Gt(Math.cos(_)*G,y(e,.95,1.32),Math.sin(_)*G));Fo(n,[A,T,R],[.095,.062,.028],8,2),ja(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const W=q*2.39996+e()*.4,C=y(e,-.25,.85),F=Math.cos(C),B=Gt(Math.cos(W)*F,Math.sin(C),Math.sin(W)*F),V=R.clone().addScaledVector(B,y(e,.12,.58)),N=y(e,.24,.36);so(d,V,B,N,N*.58,y(e,-1,1),.03,y(e,.38,.78))}}ja(a,z,w+3.2,g,.92,.42,.92,10,6);for(let _=0;_<26;_++){const G=_*2.39996+e()*.35,T=y(e,.15,1.45),R=Gt(z+Math.cos(G)*T,w+y(e,2.85,3.68),g+Math.sin(G)*T),q=Gt(Math.cos(G)*.75,y(e,.1,.85),Math.sin(G)*.75),W=y(e,.24,.38);so(d,R,q,W,W*.56,y(e,-1.1,1.1),.03,y(e,.4,.8))}const[j,I]=A0(129.1,-7.2);qa(s,d,e,j,I,.52)}const[v,h]=A0(l.featheryTree.s,l.featheryTree.o);cn(n,d,e,v,h,4.6,2.1,.34,.74,.18,5);const[x,b]=A0(l.birdOfParadise.s,l.birdOfParadise.o);qa(s,d,e,x,b,.8);const[M,S]=wa.junctionLantern.at,k=Math.max(.14,oi(M,S)+.055-_t(M,S));l2(t,o,M,S,wa.junctionLantern.height,k);for(const z of hn.westStripTrees.items){const[g,w]=z.at,P=oi(g,w);z.kind==="palm"?rn(r,s,d,e,g,w,9.4*z.scale,16,P):cn(n,d,e,g,w,5.8*z.scale,2.5*z.scale,.26,.64,.19,4,P)}for(const[z,g]of[[10,24],[32,46],[54,68],[82,95]])wr(a,n,d,e,[vn(z,3.65),vn(g,3.65)],.55,.65,!1,0,.16,.38,oi)}{const u=o(t.plaster),m=o(t.base.timberDark),l=o(t.base.ironBlack),c=-42.75,f=-41.25,v=7.75,[h,x]=io(0,0),[b,M]=io(0,-1),S=Math.hypot(b-h,M-x)||1,k=(b-h)/S,z=(M-x)/S,g=(G,T)=>{const R=Math.abs(T-G),q=[],W=Math.max(2,Math.round(R/4));for(let N=0;N<=W;N++)q.push(io(Mt(G,T,N/W),v));Za(a,d,e,q,1.04,3.65,!1,0,.1,.42,0);const C=G+.4,F=T-.4;if(F<=C)return;const V=Math.max(2,Math.round((F-C)/1.18)+1);for(let N=0;N<V;N++){const H=V>1?N/(V-1):.5,X=Mt(C,F,H),ht=N===0||N===V-1,bt=ht?.04:y(e,0,.16),[Dt,Pt]=io(X,v+bt),Nt=5.1+.55*Math.sin(X*.14+.5)+.32*Math.cos(X*.33)+y(e,-.28,.34),Wt=Math.max(4.35,Math.min(6.1,Nt)),Ht=ht?.6:y(e,.6,.7);yp(a,d,e,Dt,Pt,Wt,Ht,k,z)}};g(-98,c-.38),g(f+.38,-11.2);{const G=io(c,v),T=io(f,v),R=T[0]-G[0],q=T[1]-G[1],W=Math.hypot(R,q)||1,C=R/W,F=q/W,B=io((c+f)*.5,v),V=_t(B[0],B[1]);for(const H of[c-.18,f+.18]){const[X,ht]=io(H,v-.1),bt=_t(X,ht);Y0(u,X,ht,C,F,-.18,.18,-.2,.2,bt-.16,bt+2.28),Y0(u,X,ht,C,F,-.22,.22,-.24,.24,bt+2.28,bt+2.36)}const N=9;for(let H=0;H<N;H++){const X=Mt(-W*.48,W*.48,H/N),ht=Mt(-W*.48,W*.48,(H+.86)/N);Y0(m,B[0],B[1],C,F,X,ht,-.028,.028,V+.05,V+2.02)}Y0(m,B[0],B[1],C,F,-W*.49,W*.49,-.045,.045,V+.35,V+.47),Y0(m,B[0],B[1],C,F,-W*.49,W*.49,-.045,.045,V+1.56,V+1.68),Y0(l,B[0],B[1],C,F,W*.34,W*.46,-.06,.06,V+1.02,V+1.12)}const w=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[G,T,R,q]of w)wp(n,d,e,G,T,R,q,.34);for(const G of hn.eastRoadTrees.items.slice(0,4)){const[T,R]=G.at;cn(n,d,e,T,R,9.2*G.scale,3.1*G.scale,.22,.52,.24,5)}const[P,A]=[-100.4,-70.6];rn(r,s,d,e,P,A,11.2,18,_t(P,A)+.195);const[E,j]=io(2.6,-5.6),[I,_]=io(8.2,-4.4);rn(r,s,d,e,E,j,11.8,18),rn(r,s,d,e,I,_,10.6,16)}{const u=es.parterre.corners,[m,l,c,f]=u,v=(m[0]+l[0]+c[0]+f[0])/4,h=(m[1]+l[1]+c[1]+f[1])/4,x=l[0]-m[0],b=l[1]-m[1],M=Math.hypot(x,b)||1,S=x/M,k=b/M,z=f[0]-m[0],g=f[1]-m[1],w=Math.hypot(z,g)||1,P=z/w,A=g/w,E=M*.5,j=w*.5,I=(we,re)=>[v+S*we+P*re,h+k*we+A*re],_=es.parterre.hedge.inset,G=E-_,T=j-_;wr(a,n,d,e,[I(-G,-T),I(G,-T),I(G,T),I(-G,T)],.55,.65,!0,.04,.14,.36);const[R,q]=es.parterre.fountain.centre;i2(a,d,e,R,q,es.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const we of[-1,1])for(const re of[-1,1]){const Qt=[I(we*(G-1.15),re*(T-1.25)),I(we*.9,re*(T-1.25)),I(we*.9,re*3.8),I(we*(G-1.15),re*1.6)];wr(a,n,d,e,Qt,.32,.44,!0,.04,.14,.38);const[et,zt]=I(we*(G-2),re*(T-2.3));i.shrub(Gt(et,_t(et,zt)-.1,zt),we*2+re,.52,.55,1.68)}const[W,C]=es.parterre.nwCorner.topiaryAt,F=_t(W,C);Zt(n,Gt(W,F-.14,C),Gt(W,F+.55,C),.13,.1,8),Zt(a,Gt(W,F+.42,C),Gt(W,F+1.38,C),.56,.54,12);for(let we=0;we<18;we++){const re=we/18*Math.PI*2,Qt=F+.48+we%3*.32;oc(n,d,e,Gt(W,Qt,C),Gt(Math.cos(re),.25,Math.sin(re)).normalize(),.52,.22,.12,4,.12,.34)}const[B,V]=es.parterre.nwCorner.yuccaAt;si(n,d,e,B,V,.72);const N=.18;Za(a,d,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,N,.12,.38,2),Za(a,d,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,N,.12,.38,2);for(const we of hn.southEnd.plants){const[re,Qt]=we.at;we.kind==="norfolk_pine"?bp(n,a,d,e,re,Qt,13.5):we.kind==="fan_palm"?Ta(r,s,d,e,re,Qt,we.scale,N):we.kind==="bird_of_paradise"?qa(s,d,e,re,Qt,we.scale*1.12,N):rn(r,s,d,e,re,Qt,9.2*we.scale,16,_t(re,Qt)+N)}qa(s,d,e,-47.4,32.2,1.18,N),qa(s,d,e,-48.6,33.3,1.05,N),Ta(r,s,d,e,-49.7,33.6,.88,N),Ta(r,s,d,e,-55.4,34.6,.86,N),si(n,d,e,-47,32.5,.78,N);const ht=es.courtyard;cn(n,d,e,ht.shadeTree.at[0],ht.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),rn(r,s,d,e,ht.officePalm.at[0],ht.officePalm.at[1],10.6,16);for(const we of ht.southPalms)Ta(r,s,d,e,we.at[0],we.at[1],we.scale);const[bt,Dt]=xo.binYard.front,Pt=Dt[0]-bt[0],Nt=Dt[1]-bt[1],Wt=Math.hypot(Pt,Nt)||1,Ht=Pt/Wt,fe=Nt/Wt,qt=-.8547,he=.5191,be=(we,re)=>[bt[0]+Ht*we+qt*re,bt[1]+fe*we+he*re],ae=_t((bt[0]+Dt[0])*.5,(bt[1]+Dt[1])*.5),Ut=ae+2.72;for(const[we,re]of[[3.75,.34],[10.4,-.32]]){const[Qt,et]=be(we,re),[zt,mt]=be(we+.15,re*.6),[Et,Rt]=be(we+.3,.02),Lt=Gt(Qt,_t(Qt,et)-.16,et),Bt=Gt(zt,ae+1.35,mt),Xt=Gt(Et,Ut+.12,Rt);Fo(n,[Lt,Bt,Xt],[.09,.068,.05],10,2)}{const[re,Qt]=be(.25,.04);let et=Gt(re,Ut+.12,Qt);for(let zt=1;zt<=12;zt++){const mt=Mt(.25,13.85,zt/12),[Et,Rt]=be(mt,.05+.08*Math.sin(mt*1.1)),Lt=Gt(Et,Ut+.12+.07*Math.cos(mt*1.4),Rt);Zt(n,et,Lt,.042,.034,6),et=Lt}}const Ge=36;for(let we=0;we<Ge;we++){const re=we/(Ge-1),Qt=Mt(.28,13.82,re),[et,zt]=be(Qt,.1+.07*Math.sin(Qt*1.35)),mt=Math.exp(-Math.pow((Qt-4.8)/2.6,2))*.14,Et=.8+.15*Math.sin(Qt*.85+.3)+.1*Math.cos(Qt*1.95-.6)+mt+y(e,-.05,.05),Rt=Math.max(.62,Math.min(1.12,Et)),Lt=y(e,.44,.62);ja(a,et+qt*.06,Ut+Rt*.36,zt+he*.06,.34,Rt*.42,.34,8,5);for(let Xt=0;Xt<32;Xt++){const se=Xt*2.39996+e()*.45,ce=y(e,-.12,.96),te=Math.cos(ce),me=Gt(Math.cos(se)*te,Math.sin(ce),Math.sin(se)*te),pe=y(e,-.34,.34),Ye=y(e,-.32,Lt*.82),Me=y(e,.02,Rt*.92),Kt=Gt(et+Ht*pe+qt*Ye,Ut+Me,zt+fe*pe+he*Ye),Le=Xt%6===0,Je=Le?y(e,.12,.17):y(e,.14,.2);so(d,Kt,me,Je,Je*y(e,.62,.78),y(e,-1.3,1.3),Je*.13,Le?y(e,1.06,1.44):y(e,.22,.62))}const Bt=.44+.08*Math.sin(Qt*1.4+.9)+y(e,-.05,.06);for(let Xt=0;Xt<16;Xt++){const se=(Xt+y(e,.05,.95))/16,ce=-se*Bt,te=Mt(.4,.16,se)+y(e,-.05,.07),me=y(e,-.26,.26),pe=Gt(et+Ht*me+qt*te,Ut+.14+ce,zt+fe*me+he*te),Ye=Gt(qt*y(e,.32,.78)+Ht*y(e,-.45,.45),y(e,-.96,-.22),he*y(e,.32,.78)+fe*y(e,-.45,.45)),Me=Xt%6===1,Kt=Me?y(e,.11,.16):y(e,.13,.19);so(d,pe,Ye,Kt,Kt*y(e,.6,.76),y(e,-1.1,1.1),Kt*.13,Me?y(e,1.06,1.44):y(e,.22,.6))}for(let Xt=0;Xt<7;Xt++){const se=(Xt+.5)/7,ce=Gt(et-qt*y(e,.18,.36)+Ht*y(e,-.22,.22),Ut+.14-se*.36,zt-he*y(e,.18,.36)+fe*y(e,-.22,.22)),te=Gt(-qt*.55+Ht*y(e,-.35,.35),y(e,-.75,.15),-he*.55+fe*y(e,-.35,.35)),me=Xt===0,pe=y(e,.13,.19);so(d,ce,te,pe,pe*.68,y(e,-1,1),pe*.12,me?y(e,1.08,1.42):y(e,.24,.56))}}const ie=xo.binStoreDetails.front.shrub;wr(a,n,d,e,[be(ie.from,.48),be(ie.to,.48)],ie.depth,ie.height,!1,0,.12,.34);const oe=xo.binStoreDetails.front.planter,[Ie,De]=be(oe.t,.375);i.shrub(Gt(Ie,ae+.42,De),9.1,oe.plantHeight,.42,1.24)}{const[u,m]=Xo.barriers;d2(t,o,u.pivot,u.restPost,0),u.bollard&&h2(t,o,u.bollard[0],u.bollard[1],.87),d2(t,o,m.pivot,m.restPost,68);const[l,c]=ds.lantern.at;l2(t,o,l,c,3.55,.05);{const oe=ln.frame.origin,Ie=ln.frame.toward,De=s0(oe,[Ie[0]-oe[0],Ie[1]-oe[1]]),we=(re,Qt)=>pt(De,re,1.25);Za(a,d,e,[we(.85),we(3.55),we(6.2)],.54,.72,!1,.58,.14,.38,0)}{const oe=ds.juanGrisMouth.planter,[Ie,De]=oe.at,we=_t(Ie,De);i.climber(Gt(Ie,we+oe.height-.12,De),Gt(Ie-.15,we+1.05,De-.1),Gt(Ie-.42,we+1.78,De-.2),1.26);for(let re=0;re<26;re++){const Qt=re/26,et=Gt(Ie-Qt*.48+y(e,-.18,.18),we+oe.height+.16+Qt*1.18,De-Qt*.22+y(e,-.12,.18)),zt=Gt(y(e,-.6,.6),y(e,-.35,.75),y(e,.2,.9)),mt=re%4===0,Et=mt?y(e,.11,.16):y(e,.12,.18);so(d,et,zt,Et,Et*.68,y(e,-1.1,1.1),.02,mt?y(e,1.06,1.44):y(e,.24,.58))}}{cn(n,d,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const oe=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[Ie,De]=ds.juanGrisMouth.plaque.face;for(let re=0;re+1<oe.length;re++){const Qt=oe[re],et=oe[re+1],zt=4;for(let mt=0;mt<zt;mt++){const Et=(mt+.5)/zt,Rt=Mt(Qt[0],et[0],Et)-Ie*.14,Lt=Mt(Qt[1],et[1],Et)-De*.14,Bt=_t(Rt,Lt)+1.96;ja(a,Rt,Bt+.18,Lt,.28,.22,.28,7,4);for(let Xt=0;Xt<19;Xt++){const se=Xt%4===0,ce=Gt(Rt+y(e,-.35,.35)+Ie*y(e,-.22,.28),Bt+y(e,-.22,.52),Lt+y(e,-.35,.35)+De*y(e,-.22,.28)),te=Gt(Ie*y(e,-.2,.85)+y(e,-.4,.4),y(e,-.45,.85),De*y(e,-.2,.85)+y(e,-.4,.4)),me=se?y(e,.12,.17):y(e,.13,.2);so(d,ce,te,me,me*.7,y(e,-1.2,1.2),me*.12,se?y(e,1.06,1.44):y(e,.22,.6))}}}const we=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[re,Qt,et]of we)rn(r,s,d,e,re,Qt,et,16);cn(n,d,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),cn(n,d,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,v=.22;for(const oe of ds.planting){const[Ie,De]=oe.at;oe.kind==="bird_of_paradise"?qa(s,d,e,Ie,De,oe.scale,f):oe.kind==="cycad"?Ta(r,s,d,e,Ie,De,oe.scale*.65,f):oe.kind==="feathery_tree"?cn(n,d,e,Ie,De,5.4*oe.scale,2.3*oe.scale,.32,.68,.17,4,_t(Ie,De)+f):oe.kind==="bougainvillea"&&i.shrub(Gt(Ie,_t(Ie,De)+v-.04,De),Ie,1.2*oe.scale,.85*oe.scale,1.28)}{const oe=E2.surfaces.find(re=>re.id==="picasso-entry-planter"),Ie=(oe==null?void 0:oe.outline)??[],De=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],we=o(t.base.bark);for(const[re,Qt,et]of De){const zt=_t(re,Qt)+v;ja(we,re,zt+.02,Qt,et*.92,.075,et*.92,8,4),ja(a,re,zt+et*.32,Qt,et*.72,et*.42,et*.72,8,5);for(let mt=0;mt<22;mt++){const Et=mt*2.39996+e()*.5,Rt=et*y(e,.1,.95),Lt=zt+y(e,.05,et*.88),Bt=Gt(re+Math.cos(Et)*Rt,Lt,Qt+Math.sin(Et)*Rt),Xt=Gt(Math.cos(Et)*y(e,.35,.95),y(e,.25,.95),Math.sin(Et)*y(e,.35,.95)),se=mt%5===0,ce=se?y(e,.09,.14):y(e,.11,.18);so(d,Bt,Xt,ce,ce*.72,y(e,-1.1,1.1),.02,se?y(e,1.08,1.44):y(e,.16,.56))}}for(const[re,Qt]of Ie){const et=Mt(re,-112,.28),zt=Mt(Qt,-64.3,.28);if(Math.hypot(et- -111.8,zt- -64.1)<.42)continue;const mt=_t(et,zt)+v;for(let Et=0;Et<8;Et++){const Rt=Et*2.39996+e()*.4,Lt=Gt(et+Math.cos(Rt)*.14,mt+y(e,.04,.18),zt+Math.sin(Rt)*.14),Bt=Gt(Math.cos(Rt)*.7,y(e,.3,.9),Math.sin(Rt)*.7),Xt=y(e,.1,.16);so(d,Lt,Bt,Xt,Xt*.7,y(e,-1,1),.018,Et===0?y(e,1.1,1.42):y(e,.18,.54))}}}for(const oe of U2)Mp(t,o,oe);const[h,x]=Xo.southRow.points,b=s0(h,[x[0]-h[0],x[1]-h[1]]),[M,S]=pt(b,6.35,2.05);Pp(t,o,M,S,-b.cx,-b.cz);const[k,z]=pt(b,-1.55,1.85);h2(t,o,k,z,.87);const[g,w]=es.parterre.nwCorner.benchAt;zp(t,o,g,w,-.85,.52);const[P,A]=es.parterre.nwCorner.signAt;Sp(t,o,P,A,-.52,-.85);const[E,j]=xo.binYard.front,I=j[0]-E[0],_=j[1]-E[1],G=Math.hypot(I,_)||1,T=I/G,R=_/G,q=xo.frame.east,W=_t((E[0]+j[0])*.5,(E[1]+j[1])*.5)+.02,C=xo.binStoreDetails.containers,[F,B,V]=C.size;for(let oe=0;oe<C.count;oe++){const Ie=Mt(C.from,C.to,oe/Math.max(1,C.count-1)),De=E[0]+T*Ie+q[0]*C.inward,we=E[1]+R*Ie+q[1]*C.inward;xr(t.yellowBin,t,o,De,we,T,R,F,B,V,W)}{const oe=o(t.base.ironBlack),Ie=o(t.base.ceramicWhite),De=xo.binStoreDetails.inside.lantern,we=-11.5+De.fromNorthWall,[re,Qt]=io(we,-.14),[et,zt]=io(we,-.14-De.out),mt=Math.min(W+De.y,W+2.35);Y0(oe,re,Qt,T,R,-.05,.05,-.02,.02,mt-.34,mt+.08),Zt(oe,Gt(re,mt,Qt),Gt(et,mt,zt),.018,.016,6),Zt(oe,Gt(re,mt-.3,Qt),Gt(Mt(re,et,.72),mt,Mt(Qt,zt,.72)),.013,.012,5),Zt(oe,Gt(et,mt,zt),Gt(et,mt+.08,zt),.04,.1,6),Zt(Ie,Gt(et,mt+.08,zt),Gt(et,mt+.32,zt),.1,.15,6),Zt(oe,Gt(et,mt+.32,zt),Gt(et,mt+.48,zt),.19,.02,6)}const N=[-34.24,9.81],H=[-5.33,43.75],X=Math.hypot(H[0]-N[0],H[1]-N[1])||1,ht=(H[0]-N[0])/X,bt=(H[1]-N[1])/X,Dt=-bt,Pt=ht,Nt=(oe,Ie)=>[N[0]+ht*oe+Dt*Ie,N[1]+bt*oe+Pt*Ie];for(const oe of[17.4,19.3]){const[Ie,De]=Nt(oe,1.05);kp(t,o,Ie,De,Dt,Pt)}const[Wt,Ht]=Nt(21.4,1);xr(t.disabledBlue,t,o,Wt,Ht,ht,bt,1.32,1.04,1.44);const[fe,qt]=Nt(23.1,1);xr(t.yellowBin,t,o,fe,qt,ht,bt,1.32,1.04,1.44);const[he,be,ae]=G1.containers.size,Ut=Math.atan2(49.6-48.9,-6.6- -8),Ge=Math.cos(Ut),ie=Math.sin(Ut);for(const[oe,Ie]of G1.containers.centres)xr(t.greyBin,t,o,oe,Ie,Ge,ie,he,be,ae);{const[oe,Ie]=ki,De=_t(oe,Ie),we=o(t.blueBollard),re=o(t.base.ironBlack);sc(re,oe,De,Ie,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Qt=.78,et=.136;sc(we,oe,De,Ie,[[et,.015],[et,Qt*.36],[et,Qt*.52],[et,Qt*.64],[et,Qt*.8],[et,Qt-.048],[et*.94,Qt-.024],[et*.72,Qt-.008],[et*.36,Qt],[0,Qt+.004]],20,1,Qt);const zt=bn.eastTerrace.ring,mt=zt[3],Et=zt[4],Rt=Et[0]-mt[0],Lt=Et[1]-mt[1],Bt=Math.hypot(Rt,Lt)||1,Xt=Rt/Bt,se=Lt/Bt,ce=-se,te=Xt,me=(_t(mt[0],mt[1])+_t(Et[0],Et[1]))*.5,pe=me+3.6,Ye=[.81,.84,.87,.9,.93,.955,.98];for(let _e=0;_e<Ye.length;_e++){const je=Ye[_e],wt=mt[0]+Rt*je+ce*1.45,$t=mt[1]+Lt*je+te*1.45,Jt=Gt(wt,pe+y(e,.05,.28),$t),de=y(e,.85,1.55),Ce=y(e,.25,.82),c0=y(e,-.4,.4),x0=Gt(wt+ce*de*.52+Xt*c0*.5,Jt.y-Ce*.32,$t+te*de*.52+se*c0*.5),Qe=Gt(wt+ce*de+Xt*c0,Math.max(me+2.65,Jt.y-Ce),$t+te*de+se*c0);Fo(n,[Jt,x0,Qe],[.016,.01,.005],6,2);for(let Oe=0;Oe<18;Oe++){const Pe=.16+.84*(Oe/17),e0=Pe<.5?Jt.clone().lerp(x0,Pe*2):x0.clone().lerp(Qe,(Pe-.5)*2),f0=Oe%2===0?1:-1,u0=Gt(ce*y(e,.45,.9)+Xt*f0*y(e,.25,.72),y(e,-.75,.15),te*y(e,.45,.9)+se*f0*y(e,.25,.72)),b0=y(e,.12,.19);so(d,e0,u0,b0,b0*y(e,.24,.34),y(e,-.9,.9),.014,y(e,.34,.68))}}{const _e=mt[0]+Rt*.68-ce*2.8,je=mt[1]+Lt*.68-te*2.8;cn(n,d,e,_e,je,7.6,2.5,.1,.34,.24,5)}const Me=vi.points,Kt=Me[1],Le=Me[2],Je=Le[0]-Kt[0],Ze=Le[1]-Kt[1],g0=Math.hypot(Je,Ze)||1,ee=Je/g0,xe=Ze/g0,Te=xe,ze=-ee,We=1.95;for(let _e=0;_e<12;_e++){const je=Mt(.42,.94,_e/11),wt=Kt[0]+Je*je-Te*.48,$t=Kt[1]+Ze*je-ze*.48,de=_t(wt,$t)+We,Ce=y(e,.32,.86),c0=Gt(wt+Te*.26,de+Ce*.55,$t+ze*.26);Zt(n,Gt(wt,de-.5,$t),c0,.022,.01,5);for(let x0=0;x0<14;x0++){const Qe=x0*2.39996+e()*.5,Oe=Gt(wt+ee*y(e,-.35,.35)+Te*y(e,-.05,.42),de+y(e,-.04,Ce),$t+xe*y(e,-.35,.35)+ze*y(e,-.05,.42)),Pe=Gt(Te*y(e,.2,.85)+ee*Math.cos(Qe)*.55,y(e,.15,.95),ze*y(e,.2,.85)+xe*Math.cos(Qe)*.55),e0=x0===0&&_e%2===0,f0=y(e,.11,.18);so(d,Oe,Pe,f0,f0*y(e,.42,.64),y(e,-1,1),.018,e0?y(e,1.08,1.42):y(e,.18,.58))}}}}}function Ip(t,o){const e=new _o;e.name="X3";const n=pp(t),r=new Map;function s(a){let d=r.get(a);return d||(d=new He,r.set(a,d)),d}dp(n,s,o),ip(n,s),Ap(n,s);for(const[a,d]of r){if(d.vertexCount===0)continue;const i=new a0(d.build(),a);i.receiveShadow=!0,i.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",i.name="X3-"+(a.name||"mesh"),e.add(i)}return e}function _p(t,o){const e=Yt(2446),n=o(t.bark),r=o(Ve({key:"e1-garden",params:{side:qo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),s=vc(e,.65,(l,c,f,v,h)=>Zt(n,l,c,f,v,h),(l,c,f,v,h,x,b)=>{const M=new rt(-Math.sin(c),0,Math.cos(c)).multiplyScalar(v*.5),S=l.clone().add(new rt(Math.cos(c)*f,h-x,Math.sin(c)*f)),k=l.clone().lerp(S,.48);k.y+=x*.26,r.seed=b,r.quad(q0(l),q0(k.clone().add(M)),q0(S),q0(k.sub(M)))}),{pollardedTree:a,floweringShrub:d,lantern:i}=wa.furtherNorthLawn,p=r0(a.s,a.o,S0+1.78);Zt(n,r0(a.s,a.o,S0),p,.21,.16,9);for(let l=0;l<7;l++){const c=r0(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),S0+2.25+e()*.44);Zt(n,p,c,.11,.064,8),s.shrub(c,l,.42,.21)}s.shrub(r0(d.s,d.o,S0),d.s,d.height,d.radius,1.2);for(const l of[-1,1])s.climber(r0(104.2+l*.83,-4.35,S0),r0(104.2+l*.76,-4.38,1.43),r0(104.2+l*1.63,-4.39,1.83),1.25);const u=o(t.ironGreen);Zt(u,r0(i.s,i.o,S0),r0(i.s,i.o,i.height+S0),.048,.033,10),Zt(u,r0(i.s,i.o,i.height+S0),r0(i.s,i.o,i.height+S0+.08),.09,.2,8),Zt(o(t.ceramicWhite),r0(i.s,i.o,i.height+S0+.08),r0(i.s,i.o,i.height+S0+.35),.15,.21,8),Zt(u,r0(i.s,i.o,i.height+S0+.35),r0(i.s,i.o,i.height+S0+.55),.26,.017,8);const m=o(t.timberGreen);for(const l of wa.candelabraCacti.items){const c=r0(l.s,l.o,.88);Zt(n,r0(l.s,l.o,-.36),c,l.trunkRadius,l.trunkRadius*.68,9);for(let f=0;f<22;f++){const v=f*2.4,h=(.12+.32*e())*l.spread,x=l.s+Math.cos(v)*h,b=l.o+Math.sin(v)*h*.68,M=r0(x,b,1.5+e()*.61),S=r0(x,b,l.height-.9*e());Zt(m,c,M,.105,.086,6),Zt(m,M,S,.091,.045,6);const k=r0(x+.19*Math.cos(v),b+.19*Math.sin(v),M.y+.35);Zt(m,M,k,.071,.056,6),Zt(m,k,r0(x+.19*Math.cos(v),b+.19*Math.sin(v),S.y-.26),.055,.027,6)}}return s}function Gp(t,o){const e=new _o;e.name="E1";const n=new Map;function r(f){return n.has(f)||n.set(f,new He),n.get(f)}function s(f,v,h){const[x,b]=A0(f,v);return[x,h,b]}function a(f,v,h,x,b,M,S,k=S){Vo(r(f),[s(v,x,S),s(v,b,S),s(h,b,k),s(h,x,k)],0,M)}const d=r(o),i=[[Oa,0],[Oa+.5,-.012],[90.8,-.012],[93.1,S0-.014],[e1,S0-.014]];for(let f=1;f<i.length;f++){const[v,h]=i[f-1],[x,b]=i[f];d.quad(s(v,-6,0),s(v,-5,h),s(x,-5,b),s(x,-6,0)),d.quad(s(v,-5,h),s(v,2,h),s(x,2,b),s(x,-5,b)),d.quad(s(v,2,h),s(v,3,0),s(x,3,0),s(x,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const p=Gh();a(p,Oa,b1,-.95,.95,-.4,0),a(p,b1,j1,y1,.95,-.4,0,S0);for(const[f,v]of[b1,ha[1],ha[0]].entries()){const h=[ha[1],ha[0],j1][f],x=Ca((v+h)/2,-.4);a(t.stucco,v,h,-.95,y1,-.4,x-.032);const b=f===2?h:h-.085;a(p,v,b,-.95,y1,x-.032,x),b<h&&a(t.junctionStone,b,h,-.95,y1,x-.032,x)}a(p,j1,96.6,-.95,.95,-.4,S0),a(p,94.6,96.6,-2,-.95,-.4,S0),a(p,96.6,e1,-.95,.95,-.4,S0),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,S0);const u=qc.gardenWall;a(t.stucco,...Da(u.s),-4.76,-4.54,-.4,S0+u.heightStart,S0+u.heightEnd),a(t.stucco,...Da(u.s),-4.23,-4.07,-.4,S0+.15,S0+.38),a(t.stucco,Oa,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Ca(93,.6));for(const f of[83.5,90]){a(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)a(t.timber,f-.45+v*.114,f-.344+v*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const v=u.door.s-.575+f*.048,h=x=>Math.sqrt(Math.max(0,x*x-(v+.024-u.door.s)**2));a(t.painted,v,v+.048,-4.55,-4.46,S0,S0+1.58+h(.58)),Math.abs(v+.024-u.door.s)<.46&&a(t.timberDark,v,v+.047,-4.47,-4.44,S0,S0+1.49+h(.46))}const m=_p(t,r);for(const f of Bi.planters){const[v,h]=f.s;if(v<71||h>e1)continue;const[x,b]=[...f.o].sort((k,z)=>k-z),M=k=>Math.max(Ca(k,x),Ca(k,b),Ca(k,.5))+f.height,S=[v,b1,...ha.slice().reverse(),h].filter(k=>k>=v&&k<=h);for(let k=1;k<S.length;k++){const z=S[k-1],g=S[k];a(t.painted,z,g,x,b,-.4,M(z),M(g));const w=Math.min(.055,(b-x)*.2);a(t.soil,z+.025,g-.025,x+w,b-w,-.38,M(z)+.006,M(g)+.006);const P=f.height>.3||f.id==="cervantes-alberto-corner-bed";P&&f.coping!=="brick"&&a(t.foliageCore,z+.008,g-.008,x+.074,b-.074,Math.min(M(z),M(g)),M(z)+.89,M(g)+.89);const A=Math.ceil((g-z)/.5);for(let E=0;E<A;E++){const j=(E+.5)/A,I=z+(g-z)*j,_=r0(I,(x+b)/2,M(z)*(1-j)+M(g)*j);m.shrub(_,I,f.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(b-x)*.4),P?0:1.25)}}f.coping==="brick"&&a(t.terracotta,v,h,x-.015,x+.135,M(v),M(v)+.038)}const l=qc.seatPillar;a(t.stucco,...Da(l.s),-1.8,-.95,-.4,S0+l.seatHeight),a(t.stucco,...Da(l.s),-1.8,-1.37,S0+l.seatHeight,S0+l.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,S0+l.pillarHeight,S0+l.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,S0+.54,S0+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,S0+.57,S0+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,S0+1.15,S0+1.36);const c=qc.brickSteps;for(let f=0;f<c.risers;f++){const v=-.95-f*.28,h=S0+c.totalRise*(f+1)/c.risers;a(t.painted,...Da(c.s),v-.28,v,-.4,h-.036);for(let x=0;x<6;x++){const b=c.s[0]+x*.126;a(t.terracotta,b,b+.124,v-.28,v+.015,h-.036,h)}}a(t.terracotta,...Da(c.s),-2.18,-1.79,-.4,S0+c.totalRise);for(const[f,v]of n){const h=new a0(v.build(),f);h.receiveShadow=!0,h.castShadow=f!==o,h.name="E1-"+f.name,e.add(h)}return e.add(Ip(t,o)),e}function Da(t){return[t[0],t[1]]}function Ep({x0:t,x1:o,z0:e,z1:n}){const[r,s]=A0(71.7,-6),[a,d]=A0(123,-6),[i,p]=A0(123,3),[u,m]=A0(71.7,3),l=Math.min(n,Co.z1),c=new fn([[t,-n],[t,-e],[-118,-e],[a,-d],[r,-s],[u,-m],[i,-p],[-84,-34],[-84,-l],[o,-l],[o,-n]].map(([f,v])=>new D0(f,v)));return new Rd(c).rotateX(-Math.PI/2)}function Tp(t){const o=new _o;o.name="D2";const e=Ve({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function r(b){return n.has(b)||n.set(b,new He),n.get(b)}function s(b,M,S=Wn(b)){const[k,z]=ua(b,M);return[k,S,z]}const a=[[-70,2],[-2,2],[...Dn(...A0(2,-1.03))],[...Dn(...A0(2,1.03))],[2,6.49],[44,6.49],[...Dn(...Js(0,-1))],[...Dn(...Js(0,1))],[...Dn(...Js(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[M,S]=a[b-1],[k,z]=a[b];r(e).quadUV(s(M,-2.4),s(k,-2.4),s(k,z),s(M,S),[M,-2.4],[k,-2.4],[k,z],[M,S]),r(t.stucco).quad(s(M,S),s(k,z),s(k,z,0),s(M,S,0))}function d(b,M,S,k,z,g,w){const[P,A]=ua((M+S)/2,(k+z)/2);r(b).obox(P,A,Or.ax,Or.az,S-M,z-k,g,w)}for(let b=-70;b<105;b++){const M=Wn(b);d(t.painted,b,b+1,-2.46,-2.19,0,M+.12),d(t.stucco,b,b+1,-2.65,-2.4,M+.1,M+.42),d(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),M+.4,M+1.96+.05*Math.sin(b))}const i=Yt(2269),p=new Zi(new ks(1,1),t.foliageCore,352),u=new Cd;for(let b=0;b<16;b++){const M=-64+b*11+i()*3,S=6+i()*5;d(t.bark,M-.17,M+.17,-5.78,-5.44,0,S);for(let k=0;k<22;k++){const z=k*2.4,[g,w]=ua(M+Math.min(2.4,k*.23)*Math.sin(z),-5.6+Math.min(2.4,k*.23)*Math.cos(z));u.position.set(g,S-1.6+i()*3.6,w),u.scale.set(1.1+i(),1.35+i()*1.7,1.1+i()),u.rotation.set(.22*i(),z,.33*i()),u.updateMatrix(),p.setMatrixAt(b*22+k,u.matrix)}}p.name="D2-west-screen",p.castShadow=p.receiveShadow=!0,o.add(p);for(const[b,M]of[[-160,-24],[50,180]])r(t.lawn).quad(s(b,-35,-.12),s(M,-35,-.12),s(M,48,-.12),s(b,48,-.12));for(const[b,M]of[[-70,-2],[51,105]])r(t.lawn).quad(s(b,2),s(M,2),s(M,6.5),s(b,6.5));for(const b of[-69,103])d(t.lawn,b-1,b+1,2,14,0,.78),d(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const M=Wn(b);if(d(t.painted,b,b+1,6.46,6.58,0,M+.1),b>=3&&b<40){const S=k=>Wn(k)-.23*bo((35.5-k)/16,0,1);Vo(r(t.lawn),[s(b,6.58,M+.04),s(b+1,6.58,Wn(b+1)+.04),s(b+1,9.1,S(b+1)),s(b,9.1,S(b))],0,0)}}for(const[b,M]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=Dn(b,M),k=6.78,z=Wn(S);d(t.stucco,S-.14,S+.14,k-.14,k+.14,z-.04,z+.052);const g=(w,P,A,E)=>d(w,S-P,S+P,k-P,k+P,z+A,z+E);g(t.ironBlack,.1,0,.29),g(t.ironBlack,.049,.27,2.65),g(t.ironBlack,.17,2.65,2.72),g(t.lanternPane,.135,2.72,3.09);for(const w of[-.14,.14])for(const P of[-.14,.14])d(t.ironBlack,S+w-.013,S+w+.013,k+P-.013,k+P+.013,z+2.72,z+3.09);g(t.ironBlack,.2,3.09,3.15),g(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const M=(P,A,E)=>{const[j,I]=A0(P,A*b);return[j,E,I]},S=b<0?-2:2,k=M(2,1.08,.87),z=M(6.4,1.1,.94),g=s(S,6.49,.89),w=s(S,2,.87);if(b>0){const P=M(6.4,2.22,.938);Vo(r(t.lawn),[k,g,P,z],0,0)}else Vo(r(t.lawn),[w,k,z,g],0,0)}const[m,l]=Sn,c=r(uh());function f(b,M,S=X2(b,M)){const[k,z]=Js(b,M);return[k,S,z]}const v=r(t.painted),h=r(il()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<x.length;b++){const M=x[b-1],S=x[b],k=Hr(M),z=Hr(S);if(c.quadUV(f(k,M),f(z,S),f(l,S),f(l,M),[k,M],[z,S],[l,S],[l,M]),S<=3.6){const g=(w,P)=>f(w,P,.88-.001*w);h.quad(g(r1,M),g(r1,S),g(z,S),b===1?g(z,S):g(k,M))}for(const[g,w]of[[k-.1,z-.1],[l,l]]){const P=(A,E)=>f(A,E,.93);v.quad(P(g,M),P(w,S),P(w+.1,S),P(g+.1,M)),v.quad(f(g,M,0),f(w,S,0),P(w,S),P(g,M)),v.quad(P(g+.1,M),P(w+.1,S),f(w+.1,S,0),f(g+.1,M,0)),b===1&&v.quad(f(g,M,0),P(g,M),P(g+.1,M),f(g+.1,M,0)),b===x.length-1&&v.quad(P(w,S),f(w,S,0),f(w+.1,S,0),P(w+.1,S))}}Vo(r(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),Vo(r(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(m-.1,5.3,.83),f(m-.1,3.6,.83)],0,0),r(t.stucco).quad(f(m,5.3),f(m,5.3,0),f(l,5.3,0),f(l,5.3)),h.quad(f(0,3.6,.88),f(0,3.6,0),f(m-.1,3.6,0),f(m-.1,3.6,.88)),h.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[b,M]of n){const S=new a0(M.build(),b);S.name="D2-"+b.name,S.receiveShadow=!0,S.castShadow=b!==e&&M!==c,o.add(S)}return o}function jp(t,o,e,n){const r=t.outline,s=r.length;function a(b,M){return r.map(([S,k],z)=>{const g=r[(z+s-1)%s],w=r[(z+1)%s],[P,A]=wn(S-b*Math.sign(w[1]-g[1]),k+b*Math.sign(w[0]-g[0]));return[P,M,A]})}const d=t.height,i=t.wall,p=d-.052,u=a(.012,0),m=a(.012,d-.04),l=a(0,d-.04),c=a(0,d),f=a(i,d),v=a(i,p);function h(b,M,S){for(let k=0;k<s;k++){const z=(k+1)%s;b.quad(M[k],S[k],S[z],M[z])}}h(o,u,m),h(e,m,l),h(e,l,c),h(e,c,f),h(o,f,v);function x(b,M,S){const k=M.map(z=>b.vertex(z,[0,S,0],z[0],z[2]));for(const[z,g,w]of Kn.triangulateShape(M.map(([P,,A])=>new D0(P,A)),[]))b.tri(k[z],k[S>0?w:g],k[S>0?g:w])}return x(n,v,1),x(o,u,-1),p}function qp(t,o,e,n){const{width:r,bottom:s,height:a,projection:d,bars:i,mid:p,frame:u}=t;function m(v,h,x,b,M,S,k){const z=(g,w)=>{const[P,A]=pt(u,p+g,-w);return[P,k,A]};Vo(v,[z(h,M),z(h,b),z(x,b),z(x,M)],k-S)}const l=r/2,c=d,f=s+a;m(n,-l-.07,l+.07,0,c+.035,s-.055,s),m(o,-l,l,0,.038,s,f);for(const v of[-l,0,l])m(o,v-.025,v+.025,.038,.073,s,f);for(let v=s+.045;v<f-.05;v+=.088)for(const h of[-1,1]){const x=h*l/2;m(o,x-l/2+.028,x+l/2-.028,.038,.06,v,v+.078)}for(let v=0;v<i;v++){const h=-l+v*r/(i-1);m(e,h-.012,h+.012,c-.012,c+.012,s,f)}for(const v of[-1,1]){const h=v*l;m(e,h-.012,h+.012,c/2-.012,c/2+.012,s,f);for(const x of[s+.04,s+.48,f-.1])m(e,h-.016,h+.016,.065,c-.012,x,x+.03)}for(const v of[s+.04,s+.48,f-.1])m(e,-l-.025,l+.025,c+.012,c+.04,v,v+.03)}function Dp(t,o){const e=new _o;e.name="MP2";const n=new Map;function r(u){return n.has(u)||n.set(u,new He),n.get(u)}const s=new He,a=r("bark");function d(u,m,l,c,f,v,h){const x=new rt(Math.cos(m),0,Math.sin(m)),b=new rt(-x.z,0,x.x);s.seed=h;const M=(S,k)=>q0(u.clone().addScaledVector(x,l*S).addScaledVector(b,c*k).add(new rt(0,f*S-v*S*S-.26*c*Math.abs(k),0)));for(const S of[-1,1])s.quad(M(0,0),M(.48,0),M(.48,S),M(0,S*.03)),s.quad(M(.48,0),M(1,0),M(1,S*.035),M(.48,S))}for(const u of S3){const m=jp(u,r("stucco"),r("coping"),r("soilMound")),l=u.planting;for(let c=0,f=l.along[0];f<=l.along[1]+1e-6;f+=l.spacing,c++){const v=Yt(pn(u.id+"-"+c)),[h,x]=wn(f,l.across),b=new rt(h,m-.009,x);if(l.kind==="mixed"&&c%2)for(let M=0;M<30;M++)d(b,M*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const M=vc(v,o,(k,z,g,w,P)=>Zt(a,k,z,g,w,P),d),S=l.scale*(u.id==="south-lane-right-far-bed"&&c===0?.42:.68);M.shrub(b,v()*6.28,l.scale*l.heightScale*(.93+.16*v()),S)}}}for(const u of H2)qp(u,r("timberDark"),r("ironBlack"),r("terracotta"));const i=Ve({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});i.side=qo;function p(u,m,l){const c=new a0(m.build(),l);c.name="MP2-"+u,c.castShadow=c.receiveShadow=!0,e.add(c)}p("leaves",s,i);for(const[u,m]of n)p(u,m,t[u]);return e.userData.dispose=()=>{e.removeFromParent();for(const u of e.children)u instanceof a0&&u.geometry.dispose();i.dispose()},e}const Th=t=>{const o=wd.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},ll=t=>{const o=Th(t),e=o.outline;return o.hard?e:xd(e,!0,o.corners??.3,o.corners??.3)},f2=t=>[...t,t[0]],Mc=Th("middle-pool-north-path"),hl=Mc.lines.map(t=>T2(t)),dl=Mc.width/2,Wp=vd(hl.map(t=>j2(t,dl)),Mc.joins,.2),Lp=wi.difference([f2(ll("middle-pool-north-lawn"))],[f2(al)]).map(t=>t.map(o=>o.slice(0,-1))),Rp=ll("middle-pool-north-garden"),Cp=ll("middle-pool-north-front-patio"),Fp=(t,o)=>hl.some(e=>gs(t,o,e)<dl-.12),ca=H1.terraces.find(t=>t.id==="middle-pool-north-terrace"),js={ring:ca.outline,level:ca.rise,wall:ca.outline.slice(0,ca.planting.edges.length+1),wallHeight:ca.face.height,wallThickness:ca.face.thickness};function Np(t,o,e){const n=[];let r=0;return t.forEach((s,a)=>{a&&(r+=Math.hypot(s[0]-t[a-1][0],s[1]-t[a-1][1])),r>=o&&r<=e&&n.push(s)}),n}function jh(t,o){const e=Wr(t,o),n=Wr(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const Vp=Mc.edges.filter(t=>t.kind==="hedge").map(t=>({line:jh(Np(hl[t.line],t.span[0],t.span[1]),dl+t.width/2),height:t.height,depth:t.width})),Bp={line:jh(js.wall,ca.planting.inset),height:js.wallHeight+.45,depth:.8},$p=[...Vp,Bp].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),r=t.filter((s,a)=>a%n===0||a===t.length-1);return r.slice(1).map((s,a)=>{const d=r[a],i=Math.hypot(s[0]-d[0],s[1]-d[1]),p=(s[0]-d[0])/i*.15,u=(s[1]-d[1])/i*.15,m=a===0?0:1,l=a===r.length-2?0:1;return{from:[d[0]-p*m,d[1]-u*m],to:[s[0]+p*l,s[1]+u*l],height:o,depth:e}})}),kc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function zc(t){const[[o,e],[n,r]]=t.front,s=Math.hypot(n-o,r-e),a=(n-o)/s,d=(r-e)/s,i="mirror"in t&&t.mirror?-1:1;return([p,u])=>[o+a*p-d*u*i,e+d*p+a*u*i]}const Up=[...$p,...kc.sides.flatMap(t=>{const o=zc(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],Op=kc.sides.flatMap(t=>{const o=zc(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),Hp=kc.sides.flatMap(t=>{const o=zc(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function Yp(t){const o=new _o;o.name="MP1-patios";const e=new He,n=new He,r=new He,s=new He,a=new He,d=new He,i=new He,p=new He;for(const[b,...M]of Lp)r.horizontal(b,.012,!0,void 0,M);r.horizontal(Rp,.012),e.horizontal(Cp,.022);for(const[b,...M]of Wp)n.horizontal(b,.022,!0,void 0,M);s.horizontal(js.ring,js.level),js.ring.forEach(([b,M],S)=>{const[k,z]=js.ring[(S+1)%js.ring.length],g=js.level;a.quad([b,0,M],[b,g,M],[k,g,z],[k,0,z]),a.quad([k,0,z],[k,g,z],[b,g,M],[b,0,M])});const u=js.wall,m=Wr(u,js.wallThickness),l=Wr(u,-js.wallThickness),c=m[2][1]<l[2][1]?m:l;Sa(a,u.map((b,M)=>({left:c===m?c[M]:b,right:c===m?b:c[M],base:0,top:js.wallHeight})));for(const b of kc.sides){const M=zc(b),S=b.level;for(const k of b.patios){const z=k.ring.map(M);(k.paving==="stone"?n:e).horizontal(z,S),S>.1&&z.forEach(([g,w],P)=>{const[A,E]=z[(P+1)%z.length];a.quad([g,0,w],[g,S,w],[A,S,E],[A,0,E]),a.quad([A,0,E],[A,S,E],[g,S,w],[g,0,w])})}for(const k of b.lawns)r.horizontal(k.map(M),S-.008);"path"in b&&n.horizontal(j2(T2(b.path),b.pathWidth/2),S+.004);for(const k of b.walls){const z=k.points.map(M),g=k.thickness/2;Sa(a,z.map(([w,P],A)=>{const[E,j]=z[Math.max(0,A-1)],[I,_]=z[Math.min(z.length-1,A+1)],G=Math.hypot(I-E,_-j),T=-(_-j)/G*g,R=(I-E)/G*g;return{left:[w-T,P-R],right:[w+T,P+R],base:0,top:k.height}}))}for(const k of b.furniture){const[z,g]=M(k.at),[w,P]=M([k.at[0]+1,k.at[1]]);f(k,z,S,g,Math.atan2(P-g,w-z)+(k.turn??0))}}function f(b,M,S,k,z){const g=Math.cos(z),w=Math.sin(z),P=(j,I)=>[M+g*j-w*I,k+w*j+g*I],A=(j,I,_)=>{const[G,T]=P(j,I);return new rt(G,S+_,T)},E=(j,I,_,G,T,R,q,W=0)=>j.obox(...P(I,_),Math.cos(z+W),Math.sin(z+W),G,T,S+R,S+q);if(b.kind==="table"){E(p,0,0,1.3,.8,.71,.745);for(const I of[-.57,.57])for(const _ of[-.33,.33])E(i,I,_,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,b.chairs).forEach(([I,_,G])=>{const T=Math.cos(G);E(p,I,_,.45,.42,.42,.45);for(const R of[-.21,.21])E(i,I+R,_+.19*T,.035,.035,0,.42),E(i,I+R,_-.2*T,.035,.035,0,.88),E(i,I+R,_,.045,.42,.62,.65);for(const R of[.58,.7,.8])E(p,I,_-.2*T,.4,.022,R,R+.075)})}else if(b.kind==="recliner"){d.seed=.3;const j=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let I=1;I<j.length;I++){const[_,G]=j[I-1],[T,R]=j[I],q=[A(_,-.24,G),A(_,.24,G),A(T,.24,R),A(T,-.24,R)].map(W=>[W.x,W.y,W.z]);d.quad(q[0],q[1],q[2],q[3]),d.quad(q[3],q[2],q[1],q[0]);for(const W of[-.26,.26])Zt(i,A(_,W,G),A(T,W,R),.014)}for(const I of[-.28,.28])Zt(i,A(-.42,I,.01),A(.3,I,.62),.014),Zt(i,A(.4,I,.01),A(-.4,I,.62),.014),Zt(i,A(-.42,I,.63),A(.32,I,.63),.02)}else if(b.kind==="covered"){const[j,I,_]=b.size,G=d;G.seed=b.color==="green"?2:.3;const T=(W,C)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([F,B])=>{const V=A(F*j*W/2,B*I*W/2,C);return[V.x,V.y,V.z]}),R=[T(.97,.02),T(1.03,_*.45),T(1,_-.04),T(.9,_)],q=W=>{G.quad(W[0],W[1],W[2],W[3]),G.quad(W[3],W[2],W[1],W[0])};for(let W=1;W<R.length;W++)for(let C=0;C<4;C++)q([R[W-1][C],R[W-1][(C+1)%4],R[W][(C+1)%4],R[W][C]]);q(R[3])}else if(b.kind==="mat")for(let j=0;j<12;j++)d.seed=j%2?1:0,E(d,-.55+j*.1,0,.1,.85,.004,.016);else if(b.kind==="light")E(i,0,0,.11,.11,0,.3),E(a,0,0,.13,.13,.3,.44),E(i,0,0,.17,.17,.44,.475);else if(b.kind==="meter-box")E(a,0,0,.95,.42,0,.98),E(e,0,0,1.05,.52,.98,1.03),E(i,0,.215,.4,.012,.5,.72);else if(b.kind==="parasol"){d.seed=b.color==="orange"?3:b.color==="dark"?0:b.color==="cream"?.7:1;const j=8,I=2.62;E(i,0,0,.42,.42,0,.07),Zt(p,A(0,0,.05),A(0,0,I+.06),.021);const _=(T,R)=>Array.from({length:j+1},(q,W)=>{const C=A(Math.cos(W*2*Math.PI/j)*T,Math.sin(W*2*Math.PI/j)*T,R);return[C.x,C.y,C.z]}),G=b.closed?[_(.03,I),_(.1,2.2),_(.14,1.45),_(.07,1.3)]:[_(.03,I),_(1.4,2.12),_(1.4,1.98)];for(let T=1;T<G.length;T++)for(let R=0;R<j;R++){const[q,W,C,F]=[G[T-1][R],G[T-1][R+1],G[T][R+1],G[T][R]];d.quad(q,W,C,F),d.quad(F,C,W,q)}if(!b.closed)for(let T=0;T<j;T++){const[R,q,W]=G[1][T];Zt(p,A(0,0,1.95),new rt(R,q-.02,W).lerp(A(0,0,I-.04),.45),.009)}}}const v=Ve({key:"patio-stone",surface:`${pc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),h=Ve({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),x=(b,M,S,k=!0)=>{if(!M.idx.length)return;const z=new a0(M.build(),S);z.name="MP1-patio-"+b,z.castShadow=k,z.receiveShadow=!0,o.add(z)};return x("tiles",e,t.terracotta,!1),x("stone",n,v,!1),x("lawns",r,t.lawn,!1),x("walls",a,t.painted),x("soil",s,il(),!1),x("cloth",d,h),x("frames",i,t.lounger),x("wood",p,t.timber),o}const Xp="6265801UF1366N_part5",Zp=.515,Kp=.17,Jp=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Qp=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],tu={u:[.35,1.85],top:7.5,over:{y:6}},eu={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},ou=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Xs={building:Xp,patio:Zp,recess:Kp,fronts:Jp,steps:Qp,corner:tu,balcony:eu,vines:ou},su=Xs.fronts,nu=yn.find(t=>t.id===Xs.building).ring,nc=t=>nu[t];function A1([t,o]){const[e,n]=nc(t),[r,s]=nc(o),a=Math.hypot(r-e,s-n),d=(r-e)/a,i=(s-n)/a,p=t<o?1:-1;return{len:a,at:(u,m,l)=>[e+d*u+i*p*l,m,n+i*u-d*p*l]}}const br=(t,o,e)=>{const[n,r]=nc(o),[s,a]=nc(e),d=(s-n)**2+(a-r)**2,i=((t[0]-n)*(s-n)+(t[1]-r)*(a-r))/d;return i>-.02&&i<1.02&&Math.hypot(t[0]-n-i*(s-n),t[1]-r-i*(a-r))<.06},au=[...Xs.fronts,...Xs.steps].map(t=>t.corners),ru=[[44,45],[53,55]];function qh(t,o){const e=n=>br(t,n[0],n[1])&&br(o,n[0],n[1]);return au.some(e)?"traced":ru.some(e)||br(t,54,52)&&!br(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const cu=Xs.vines.map(t=>{const o=A1(t.corners),[e,,n]=o.at(0,0,0),[r,,s]=o.at(0,0,1);return{...t,path:t.path.map(([a,d])=>o.at(a,d,.06)),out:[r-e,s-n]}});function iu([t,o,,e],n,r=0){const a=(t+o)/2,d=(o-t)/2;return Array.from({length:15},(i,p)=>{const u=1-2*p/14;return[a+(d-r)*u,e-r-n*u*u]})}function lu(t){var z;const o=new _o;o.name="MP1-west-fronts";const e=new He,n=new He,r=new He,s=new He,a=new He,d=new He,i=new He,p=new He,u=new He,m=(g,w,P,A,E,j,I,_)=>{const[G,,T]=w.at((P+A)/2,0,(E+j)/2),[R,,q]=w.at(0,0,0),[W,,C]=w.at(1,0,0);g.obox(G,T,W-R,C-q,A-P,Math.abs(j-E),I,_);const F=[[P,E],[A,E],[A,j],[P,j]].map(([X,ht])=>w.at(X,I,ht)),[B,V,,N]=F;(V[2]-B[2])*(N[0]-B[0])-(V[0]-B[0])*(N[2]-B[2])<0||F.reverse(),g.quad(F[0],F[1],F[2],F[3])},l=(g,w,P,A,E=[])=>{const j=[P,...E].flat(),I=q=>q.map(([W,C])=>new D0(W,C)),_=w.at(0,0,0),G=w.at(0,0,1),T=[G[0]-_[0],0,G[2]-_[2]],R=j.map(([q,W])=>g.vertex(w.at(q,W,A),T,q,W));for(const[q,W,C]of Kn.triangulateShape(I(P),E.map(I))){const[F,B,V]=[q,W,C].map(H=>new rt(...w.at(j[H][0],j[H][1],A))),N=B.sub(F).cross(V.sub(F)).dot(new rt(...T))>0;g.tri(R[q],R[N?W:C],R[N?C:W])}},c=(g,w,P)=>{for(let A=1;A<w.length;A++)g.quad(w[A-1],w[A],P[A],P[A-1]),g.quad(P[A-1],P[A],w[A],w[A-1])},f=g=>{const[w,P,A]=g.opening;return[[w,A],[P,A],...iu(g.opening,g.sag)]},v=(g,w,P)=>{const[A,E,j,I]=w.opening,_=(A+E)/2,G=(E-A)/2,T=W=>I-w.sag*((W-_)/G)**2;if(l(s,g,f(w),-P+.005),w.kind==="window"){for(const W of[A,E-.045])m(r,g,W,W+.045,-P,-P+.05,j,T(W+.02));m(r,g,A,E,-P,-P+.05,j,j+.05),m(r,g,A,E,-P,-P+.05,I-w.sag-.02,I-.01),m(i,g,A-.03,E+.03,-P,.03,j-.045,j);return}const R=w.leaves??2,q=(E-A)/R;for(let W=0;W<R;W++){if(w.ajar&&W>0&&W<R-1||w.ajar&&R===2&&W===0)continue;const C=A+W*q+.008,F=C+q-.016,B=-P+.02,V=.04,N=Math.min(T(C),T(F));for(const bt of[C,F-.06])m(r,g,bt,bt+.06,B,B+V,j+.01,Math.min(T(bt),T(bt+.06)));const H=Array.from({length:7},(bt,Dt)=>C+(F-C)*Dt/6);l(r,g,[[C,N-.1],[F,N-.1],...H.slice().reverse().map(bt=>[bt,T(bt)])],B+V);const X=N-j,ht=X>1.6?[.01,X*.42,X-.12]:[.01,X*.5,X-.12];for(const bt of ht)m(r,g,C,F,B,B+V,j+bt,j+bt+.08);for(let bt=j+.12;bt<N-.1;bt+=.055)m(r,g,C+.05,F-.05,B+.004,B+V-.01,bt,bt+.037)}},h=(g,w,P,A)=>{const E=(j,I,_)=>Array.from({length:17},(G,T)=>{const R=2*T/16-1;return g.at((w[0]+w[1])/2+R*((w[1]-w[0])/2+_),P+j+A*(1-R*R),I)});for(const[j,I,_]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(n,E(j,_,_),E(I,_,_)),c(n,E(j,0,_),E(j,_,_)),c(n,E(I,0,_),E(I,_,_))},x=(g,w,P,A)=>{const E=(I,_,G)=>new rt(...g.at(I,G,_));m(n,g,w[0],w[1],0,A+.03,P[0]-.09,P[0]),m(i,g,w[0]-.01,w[1]+.01,0,A+.04,P[0],P[0]+.02);for(const I of[P[0]+.08,P[1]]){Zt(a,E(w[0],A,I),E(w[1],A,I),.011);for(const _ of w)Zt(a,E(_,0,I),E(_,A,I),.011)}const j=Math.round((w[1]-w[0])/.1);for(let I=0;I<=j;I++){const _=w[0]+(w[1]-w[0])*I/j;Zt(a,E(_,A,P[0]+.02),E(_,A,P[1]),.007)}},b=(g,w,P)=>{m(n,g,w-.055,w+.055,0,.03,P-.05,P+.42),m(u,g,w-.06,w+.06,.06,.18,P+.04,P+.28);for(const A of[-.065,.05])for(const E of[.055,.17])m(n,g,w+A,w+A+.015,E,E+.015,P+.02,P+.3);m(n,g,w-.08,w+.08,.03,.2,P+.28,P+.32),m(n,g,w-.045,w+.045,.07,.165,P+.32,P+.38),m(n,g,w-.075,w+.075,.03,.195,P,P+.035)};for(const g of su){const w=A1(g.corners),P=g.from??0,A=(z=g.panels)==null?void 0:z[0],E=I=>A&&I.opening[3]<A.y[1]?A.out:0,j=g.openings.filter(I=>!E(I));if(e.seed=.4,l(e,w,[[P,-.02],[w.len,-.02],[w.len,g.top],[P,g.top]],0,j.map(f)),m(e,w,P,w.len,-.28,-.005,Math.max(5.6,...g.openings.map(I=>I.opening[3]+.04)),g.top-.001),A){const I=g.openings.filter(T=>E(T)>0),[_,G]=A.u;l(e,w,[[_,A.y[0]],[G,A.y[0]],[G,A.y[1]],[_,A.y[1]]],A.out,I.map(f)),c(e,[w.at(G,A.y[0],0),w.at(G,A.y[1],0),w.at(_,A.y[1],0),w.at(_,A.y[0],0)],[w.at(G,A.y[0],A.out),w.at(G,A.y[1],A.out),w.at(_,A.y[1],A.out),w.at(_,A.y[0],A.out)]);for(const T of A.bands)m(n,w,_,G+.05,0,A.out+.05,T,T+.05),m(n,w,_,G+.03,0,A.out+.025,T-.035,T)}for(const I of g.openings){const _=E(I),G=Xs.recess,T=[...f(I),f(I)[0]],R=_?_-.012:G;c(e,T.map(([q,W])=>w.at(q,W,_)),T.map(([q,W])=>w.at(q,W,_-R))),v({len:w.len,at:(q,W,C)=>w.at(q,W,C+_)},I,R)}if(g.windowHood){const{u:[I,_],y:G,cornice:T,top:R}=g.windowHood,q=g.openings[0].opening;for(const[F,B]of[[I,q[0]-.03],[q[1]+.03,_]])m(n,w,F,B,0,.06,G[0],G[1]);m(n,w,I,_,0,.06,q[3]+.05,G[1]),m(n,w,I-.04,_+.04,0,.1,G[1],G[1]+.05),m(n,w,I-.03,_+.03,0,.05,G[1]+.05,T),m(n,w,I-.17,_+.17,0,.22,T,T+.05);const W=(F,B)=>w.at(F,T+.05,B),C=(F,B)=>w.at(F,R,B);c(n,[W(I-.13,0),W(I-.13,.18),W(_+.13,.18),W(_+.13,0)],[C(I,0),C(I,.05),C(_,.05),C(_,0)]),m(n,w,I-.02,_+.02,0,.08,R,R+.04)}if(g.awning){const{u:[I,_],y:G,drop:T,out:R}=g.awning,q=(A==null?void 0:A.out)??0;m(n,w,I,_,q,q+.12,G-.02,G+.08);const W=(F,B,V)=>w.at(F,V,B);c(p,[W(I,q+.04,G),W(_,q+.04,G)],[W(I,q+R,G-T*.5),W(_,q+R,G-T*.5)]);const C=Array.from({length:57},(F,B)=>I+(_-I)*B/56);c(p,C.map(F=>W(F,q+R,G-T*.5)),C.map((F,B)=>W(F,q+R,G-T*.82-.07*Math.abs(Math.sin(B*Math.PI/8)))))}if(g.column){const{u:I,y:[_,G]}=g.column,T=R=>new rt(...w.at(I,R,.02));Zt(n,T(_),T(G-.1),.085,.075,14);for(const[R,q]of[[0,.1],[G-_-.16,.095],[G-_-.08,.115]])Zt(n,T(_+R),T(_+R+.05),q,q,14)}g.sill&&m(i,w,g.sill.u[0],g.sill.u[1],-.1,.05,g.sill.y-.05,g.sill.y);for(const I of g.doorHoods??[]){h(w,I.u,I.y,I.rise);const _=g.openings[g.openings.length-1].opening;for(const[G,T]of[[I.u[0]+.06,_[0]-.04],[_[1]+.04,I.u[1]-.06]])m(n,w,G,T,0,.045,Xs.patio,I.y+.02)}for(const I of g.railings??[])x(w,I.u,I.y,I.out);if(g.cornice){const{u:[I,_],y:G,out:T}=g.cornice;for(const[R,q]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])m(n,w,I,_,0,T+q-.06,G+R,G+R+.06)}for(const[I,_]of g.lanterns??[])b({len:w.len,at:(G,T,R)=>w.at(G,T,R+((A==null?void 0:A.out)??0))},I,_)}for(const g of Xs.steps){const w=A1(g.corners);l(e,w,[[0,-.02],[w.len,-.02],[w.len,g.top],[0,g.top]],0);const P=g.corners[0]===50?[0,2.6]:g.corners[0]===48?[-1.9,w.len]:[0,1.2];m(e,w,P[0],P[1],-.26,-.002,5.6,g.top-.002)}{const{u:[g,w],top:P,over:A}=Xs.corner,E=A1([54,52]);m(e,E,g,w,-2.1,-.004,-.02,P-.002),m(e,E,g,w,-4.2,-2.1,A.y,P-.002)}{const g=Xs.balcony,w=A1(g.corners),[P,A]=g.u,E=(N,H,X)=>new rt(...w.at(N,H,X)),j=-.68;m(n,w,P,A,j,g.out+.06,g.deck[0],g.deck[1]),m(n,w,P-.02,A+.02,.02,g.out+.1,g.deck[1]-.06,g.deck[1]-.005);for(const N of g.posts)m(r,w,N-.05,N+.05,g.out-.1,g.out,g.deck[1],g.beam),m(r,w,N-.18,N+.18,g.out-.095,g.out-.005,g.beam-.09,g.beam),m(r,w,N-.11,N+.11,g.out-.095,g.out-.005,g.beam-.17,g.beam-.09);m(r,w,P-.05,A+.05,g.out-.12,g.out+.02,g.beam,g.beam+.13),m(r,w,P,A,g.out-.09,g.out-.01,g.rail-.06,g.rail),m(r,w,P,A,g.out-.08,g.out-.02,g.deck[1]+.07,g.deck[1]+.12);for(let N=P+.13;N<A-.05;N+=.135)m(r,w,N-.02,N+.02,g.out-.07,g.out-.03,g.deck[1]+.1,g.rail-.04);for(const N of[P+.03,A-.03]){m(r,w,N-.03,N+.03,0,g.out-.05,g.rail-.06,g.rail),m(r,w,N-.05,N+.05,j,g.out,g.beam,g.beam+.13);for(let H=.1;H<g.out-.12;H+=.135)m(r,w,N-.02,N+.02,H,H+.04,g.deck[1],g.rail-.04)}for(const N of g.braces)Zt(r,E(N,g.braceFoot,j+.03),E(N,g.deck[0]+.02,.1),.05,.05,6);const I=g.roof,[_,G]=I.u,[T,R]=I.eave,q=j-.02,W=Math.hypot(T-q,I.ridge-R),C=(N,H,X)=>w.at(N,X,H),F=.21,B=Math.round((G-_)/F),V=7;for(let N=0;N<B;N++){const H=_+(N+.5)*(G-_)/B;for(let X=0;X<V;X++){const ht=X/V,bt=(X+1.12)/V,Dt=(Pt,Nt)=>E(H,R+(I.ridge-R)*Pt+Nt,T+(q-T)*Pt);d.seed=(N*7+X*13)%17/17,Zt(d,Dt(ht,.05),Dt(Math.min(1,bt),.02),.088,.07,10)}}d.quadUV(C(_,T,R),C(G,T,R),C(G,q,I.ridge),C(_,q,I.ridge),[0,0],[G-_,0],[G-_,W],[0,W]),d.quadUV(C(G,T,R),C(_,T,R),C(_,q,I.ridge),C(G,q,I.ridge),[0,0],[G-_,0],[G-_,W],[0,W]),c(n,[C(_,T-.04,R-.03),C(G,T-.04,R-.03)],[C(_,j,g.beam+.1),C(G,j,g.beam+.1)]),m(n,w,_,G,T-.08,T-.02,R-.09,R);for(const N of[_,G])c(n,[C(N,T-.02,R-.09),C(N,q,R-.09)],[C(N,T-.02,R),C(N,q,I.ridge)]);Zt(d,E(_,I.ridge+.03,q+.04),E(G,I.ridge+.03,q+.04),.1,.1,10)}const M=Ve({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});M.side=qo;const S=Ve({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),k=(g,w,P,A=!0)=>{if(!w.idx.length)return;const E=new a0(w.build(),P);E.name="MP1-west-"+g,E.castShadow=A,E.receiveShadow=!0,o.add(E)};return k("walls",e,t.stucco),k("mouldings",n,t.painted),k("shutters",r,t.timber),k("glass",s,t.glass,!1),k("iron",a,t.ironBlack),k("tiles",d,S),k("sills",i,t.terracotta),k("awning",p,M),k("lanterns",u,t.glass,!1),o}const p2=new rt,u2=new rt,m2=new rt;function On(t,o,e,n){const r=(a,d)=>d.set(t.pos[a*3],t.pos[a*3+1],t.pos[a*3+2]),s=r(o,new rt);r(e,p2).sub(s),r(n,u2).sub(s),m2.set(t.nor[o*3]+t.nor[e*3]+t.nor[n*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[n*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[n*3+2]),p2.cross(u2).dot(m2)<0?t.tri(o,n,e):t.tri(o,e,n)}function yr(t,[o,e],n,r,s=14,a=0,d=Math.PI*2){const i=t.vertexCount;let p=0;r.forEach(([m,l],c)=>{const[f,v]=r[Math.max(0,c-1)],[h,x]=r[Math.min(r.length-1,c+1)],b=Math.hypot(h-f,x-v)||1,M=(x-v)/b,S=-(h-f)/b;c&&(p+=Math.hypot(m-f,l-v));for(let k=0;k<=s;k++){const z=a+(d-a)*k/s;t.vertex([o+Math.cos(z)*m,n+l,e+Math.sin(z)*m],[Math.cos(z)*M,S,Math.sin(z)*M],(m||.01)*z,p)}});const u=s+1;for(let m=1;m<r.length;m++)for(let l=0;l<s;l++){const c=i+(m-1)*u+l,f=i+m*u+l;r[m-1][0]>0&&On(t,c,c+1,f),r[m][0]>0&&On(t,c+1,f+1,f)}}function g2(t,o,e,n,r,s){const d=[0,1,2,3].map(c=>{const f=c*Math.PI/6;return[.03-Math.cos(f)*.03,r-.03+Math.sin(f)*.03]}),i=[[0,n],...d,...d.map(([c,f])=>[e-c,f]).reverse(),[e,n]],p=o.slice(1).map((c,f)=>{const v=o[f],h=Math.hypot(c[0]-v[0],c[1]-v[1]);return[(c[0]-v[0])/h,(c[1]-v[1])/h]}),u=([c,f])=>[-f*s,c*s];let m=0;const l=[];p.forEach((c,f)=>{const v=Math.hypot(o[f+1][0]-o[f][0],o[f+1][1]-o[f][1]),h=[f,f+1].map((x,b)=>{const M=b?p[f+1]:p[f-1],S=u(c),k=M?u(M):S,z=M&&c[0]*M[0]+c[1]*M[1]>.8,g=[S[0]+k[0],S[1]+k[1]],w=2/Math.max(g[0]**2+g[1]**2,.8),P=[g[0]*w,g[1]*w],A=Math.hypot(...g),E=z?[g[0]/A,g[1]/A]:S;return i.map(([j,I],_)=>{const[G,T]=i[Math.max(0,_-1)],[R,q]=i[Math.min(i.length-1,_+1)],W=Math.hypot(R-G,q-T),C=-(q-T)/W,F=(R-G)/W,B=[o[x][0]+P[0]*j,I,o[x][1]+P[1]*j];return{at:B,id:t.vertex(B,[E[0]*C,F,E[1]*C],m+b*v,I)}})});f||l.push(h[0].map(x=>x.at)),f===p.length-1&&l.push(h[1].map(x=>x.at));for(let x=1;x<i.length;x++){const[b,M,S,k]=[h[0][x-1].id,h[1][x-1].id,h[1][x].id,h[0][x].id];On(t,b,M,S),On(t,b,S,k)}m+=v}),l.forEach((c,f)=>{const v=f?p[p.length-1]:[-p[0][0],-p[0][1]],h=c.map(x=>t.vertex(x,[v[0],0,v[1]],0,x[1]));for(let x=1;x<h.length-1;x++)On(t,h[0],h[x],h[x+1])})}function hu(t,o,e,n){const r=o.reduce((m,l)=>m+l[0],0)/o.length,s=o.reduce((m,l)=>m+l[1],0)/o.length,a=[[0,e,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],d=t.vertexCount;for(const[m,l,c]of a)o.forEach(([f,v],h)=>{const[x,b]=o[(h+o.length-1)%o.length],[M,S]=o[(h+1)%o.length];let k=S-b,z=-(M-x);const g=Math.hypot(k,z);k*(f-r)+z*(v-s)<0&&(k=-k,z=-z);const w=Math.sqrt(1-c*c);t.vertex([f-k/g*m,l,v-z/g*m],[k/g*w,c,z/g*w],h*.03,l)});const i=o.length;for(let m=1;m<a.length;m++)for(let l=0;l<i;l++){const c=(l+1)%i,f=d+(m-1)*i,v=d+m*i;On(t,f+l,f+c,v+l),On(t,f+c,v+c,v+l)}const p=t.vertex([r,n,s],[0,1,0],0,0),u=d+(a.length-1)*i;for(let m=0;m<i;m++)On(t,p,u+m,u+(m+1)%i)}function fo(t,o,e,n,r,s,a,d){t.obox(...pt(o,(e+n)/2,(r+s)/2),o.ax,o.az,n-e,s-r,a,d)}function zs(t,o,e,n,r,s=0){const a=e/2+s,d=o+n+s,i=(a*a+r*r)/(2*r),p=Math.asin(a/i);return[[t-a,o],...Array.from({length:15},(u,m)=>{const l=-p+2*p*m/14;return[t+Math.sin(l)*i,d-i+Math.cos(l)*i]}),[t+a,o]]}function du(t,o,e,n,r){const s=e/2,a=(s*s+n*n)/(2*n),d=Math.asin(s/a),i=p=>Array.from({length:17},(u,m)=>{const l=-d+2*d*m/16;return[t+Math.sin(l)*p,o-a+Math.cos(l)*p]});return[...i(a),...i(a+r).reverse()]}function _r(t,o,e,n,r,s,a,d){const p=[[r,r+.1],...d?[[d-.045,d+.045]]:[],[s-.06,s]];for(const[m,l]of[[e,e+.055],[n-.055,n]])fo(t,o,m,l,a,a+.035,r,s);for(const[m,l]of p)fo(t,o,e+.055,n-.055,a+.003,a+.035,m,l);const u=(m,l,c)=>{const[f,v]=pt(o,m,l);return[f,c,v]};for(let m=1;m<p.length;m++){const l=p[m-1][1],c=p[m][0],f=Math.round((c-l)/.046),v=(c-l)/f;for(let h=0;h<f;h++){const x=l+h*v,b=e+.055,M=n-.055;t.quad(u(M,a+.006,x),u(b,a+.006,x),u(b,a+.03,x+v*1.05),u(M,a+.03,x+v*1.05)),t.quad(u(M,a+.016,x-.011),u(b,a+.016,x-.011),u(b,a+.006,x),u(M,a+.006,x))}}}function fu(t,o,e,n){const{frame:r,width:s,depth:a}=P5,d=Mo+2.72,i=.27,p=k=>6.09+.56*k,u=(k,z,g,w)=>[[k,g],[z,g],[z,w],[k,w]],m=(k,z,g)=>{const[w,P]=pt(r,k,z);return[w,g,P]};function l(k,z,g,w,P,A){const I=Array.from({length:k},(G,T)=>s*(T+.5)/k),_=I.map(G=>zs(G,P,.91,A,.14));oo(t,r,z,z+.26,u(0,s,g,w),_);for(const G of I){oo(o,r,z+.14,z+.19,zs(G,P,.91,A,.14,.01));for(const[T,R]of[[G-.91/2,G-.005],[G+.005,G+.91/2]])_r(o,r,T,R,P+.01,P+A-.14,z+.1,P+A*.52)}}l(2,0,-.02,d-.18,Mo,2.14),l(3,i,d-.02,p(i)-.035,d+.035,2.6),oo(t,r,-.22,a+.12,u(-.025,s+.025,d-.21,d)),oo(t,r,-.265,-.205,u(-.06,s+.06,d-.11,d-.035));const c=s0(pt(r,s,0),[r.cx,r.cz]);for(const k of[0,s-.105])oo(t,c,k,k+.105,[[.02,d],[i+.02,d],[i+.02,p(i)],[.02,p(.02)]]);oo(t,c,-.08,.06,u(i,1.05,d-.02,p(i)-.055));for(const k of[.11,s/2,s-.11])oo(o,c,k-.035,k+.035,[[-.2,d-.21],[0,d-.77],[0,d-.21]]);const f=-.105;for(const k of[d+.09,d+1.01]){oo(o,r,f-.038,f+.038,u(.055,s-.055,k,k+.055));for(const z of[.09,s-.09])fo(o,r,z-.032,z+.032,f,.06,k,k+.055)}for(let k=0;k<=24;k++){const z=.09+(s-.18)*k/24,g=k%8===0,w=g?.043:.022;fo(o,r,z-w,z+w,f-w,f+w,g?d:d+.13,g?p(f)-.12:d+1.02)}const v=-.34,h=(k,z,g,w,P,A)=>oo(o,c,g,w,[[k,p(k)+A-P],[z,p(z)+A-P],[z,p(z)+A],[k,p(k)+A]]);h(v,i+.035,-.09,s+.09,.085,0),h(f-.065,f+.065,.015,s-.015,.12,-.08),oo(t,r,v-.025,v+.02,u(-.1,s+.1,p(v)-.09,p(v)+.01));const x=e.seed;e.seed=n;const b=16,M=2,S=(i-v)/M;for(let k=0;k<b;k++){const z=(s+.18)*(k+.5)/b-.09;for(let g=0;g<M;g++){const w=(P,A,E)=>{const j=Math.PI*A/8,I=(P?.088:.111)-E,_=v+g*S+(P?S+.012:-.053);return m(z-I*Math.cos(j),_,p(_)+.003+I*Math.sin(j))};for(let P=0;P<8;P++)e.quad(w(!1,P,0),w(!0,P,0),w(!0,P+1,0),w(!1,P+1,0)),e.quad(w(!1,P,0),w(!1,P+1,0),w(!1,P+1,.016),w(!1,P,.016)),g===0&&e.quad(w(!1,P,.016),w(!1,P+1,.016),w(!0,P+1,.016),w(!0,P,.016))}}e.seed=x}const pu=0,ni=1,uu=2,mu=3,ai=4,ri=5,v2=6,Gr=[];function gu(t,o,e){return J2(t,o)?(Gr.push({p:t,q:o,height:e}),!0):!1}function ci(t,o,e,n){const r=a=>n*ve(o,...a)[1]-e-.02,s=[];for(let a=0;a<t.length;a++){const d=t[a],i=t[(a+1)%t.length],p=r(d),u=r(i);if(p>=0&&s.push(d),p*u<0){const m=p/(p-u);s.push([d[0]+(i[0]-d[0])*m,d[1]+(i[1]-d[1])*m])}}return s}function vu(t){const o=new _o;o.name="NP1-gateway-patio";const e=new He,n=new He,r=new He,s=new He,a=new He,d=new He,i=new He;n.horizontal(Z1,.012);for(const k of[H0,un])n.horizontal(k.outline,.008);n.horizontal(bd(H0),Mo);const p=r.seed;r.seed=3172,r.horizontal(ci(un.outline,jo,as.width/2,-1),un.rise+.012),r.seed=p;for(const k of Z2(H0)){const z=z1(H0),g=H0.face.thickness,w=[...D1(k,z*(g-.02)),...D1(k,z*1.12).reverse()],P=ci(w,jo,As.across,1),A=Math.sign(ve(Ir,...k[0])[1]);r.horizontal(ci(P,Ir,Fs.width/2,A),Mo+.012)}const u=.055;e.seed=3171,m(jo,as.stair.risers,as.stair.tread,as.width,0),m(Ir,Fs.risers,Fs.tread,Fs.width,.01),e.seed=3170;for(const k of[H0,un])for(const z of ii(k))k===H0&&Math.hypot(z[0][0]-k.outline[1][0],z[0][1]-k.outline[1][1])<.001&&(z[0]=pt(jo,.025,As.across)),g2(e,z,k.face.thickness,-.03,Bc(k),z1(k));{const{r:k,across:z,front:g,back:w}=As,P=g+k,A=Bc(H0),E=(_,G)=>pt(jo,_,z+G),j=e.vertexCount,I=Array.from({length:17},(_,G)=>E(P-k*Math.sin(G*Math.PI/16),-k*Math.cos(G*Math.PI/16)));hu(e,[...I,E(w,k),E(w,-k)],-.03,A);for(let _=3*j;_<e.pos.length;_+=3){const G=ve(jo,e.pos[_],e.pos[_+2])[0];if(G>=P||e.pos[_+1]<0)continue;const T=Math.min(1,(P-G)/k),R=Math.sqrt(1-T*T);e.pos[_+1]-=k*(1-R);const q=new rt(e.nor[_],e.nor[_+1],e.nor[_+2]),W=T/Math.max(R,.01);q.set(q.x-W*q.y*jo.ax,q.y,q.z-W*q.y*jo.az).normalize(),e.nor[_]=q.x,e.nor[_+1]=q.y,e.nor[_+2]=q.z}}{const k=$n,[z,g,w,P]=k.outline,A=k.face.thickness;g2(e,[z,g],A,-.03,Bc(k),z1(k));const E=D1([z,g],z1(k)*(A-.02)),j=k.rise+.012;r.horizontal([...E,w,P],j);for(const[I,_]of[[E[1],w],[w,P],[P,E[0]]])e.quad([I[0],-.03,I[1]],[_[0],-.03,_[1]],[_[0],j,_[1]],[I[0],j,I[1]])}H0.edges.forEach((k,z)=>{if(k.kind!=="end"||k.open||z===Fs.edge)return;const{a:g,b:w,n:P}=$i(H0,z),A=H0.face.thickness;e.obox((g[0]+w[0])/2+P[0]*A/2,(g[1]+w[1])/2+P[1]*A/2,(w[0]-g[0])/Math.hypot(w[0]-g[0],w[1]-g[1]),(w[1]-g[1])/Math.hypot(w[0]-g[0],w[1]-g[1]),Math.hypot(w[0]-g[0],w[1]-g[1]),A,-.03,Mo-.004)}),e.seed=0;for(const{p:k,q:z,height:g}of Gr)!K2(k,z)&&!Ai.some(w=>Wa(w,k)&&Wa(w,z))&&oo(e,s0(k,[z[0]-k[0],z[1]-k[1]]),0,.2,na(0,Math.hypot(z[0]-k[0],z[1]-k[1])+.15,-.02,g));Ai.forEach(l),fu(e,s,i,ni);for(const k of Pi)f(k);function m(k,z,g,w,P){const A=w/2-P,E=Mo/z,j=(z-1)*g;for(let I=0;I<z;I++){const _=I*g,G=E*(I+1),T=I===z-1,R=k===jo&&I===0,q=T?j+.001:_+g+.02,W=Array.from({length:9},(F,B)=>[_-.022-.012*Math.sin(B*2.7+I*1.9)-(B%8?0:-.014),-A+2*A*B/8]);if(R){const F=[[q,-A],[.21,-A-.055],[.105,-A-.12]];for(let V=0;V<=6;V++){const N=Math.PI*V/12;F.push([.068-.085*Math.sin(N),-A-.065-.085*Math.cos(N)])}W.unshift(...F);const B=[...W,[q,A]].map(([V,N])=>pt(k,V+.012,N));for(let V=1;V<B.length;V++){const[N,H]=B[V-1],[X,ht]=B[V];e.quad([N,-.03,H],[X,-.03,ht],[X,G-u,ht],[N,G-u,H])}n.horizontal([[.22,-A],[-.11,-A],[-.11,-A-.28],[.22,-A-.28]].map(([V,N])=>pt(k,V,N)),.014)}else fo(e,k,_,T?j+.05:j,-A,A,I?E*I-.01:-.03,G-u);const C=[...W,[q,A],...R?[]:[[q,-A]]].map(([F,B])=>pt(k,F,B));n.horizontal(C,G),R&&n.horizontal(C,G-u,!1);for(let F=0;F<(R?W.length:W.length-1);F++){const[B,V]=[C[F],C[F+1]];n.quad([B[0],G-u,B[1]],[V[0],G-u,V[1]],[V[0],G,V[1]],[B[0],G,B[1]]),n.quad([V[0],G-u,V[1]],[B[0],G-u,B[1]],[B[0],G,B[1]],[V[0],G,V[1]])}}}function l(k,z){const{length:g,door:w}=k,{ax:P,az:A,cx:E,cz:j,ox:I,oz:_}=k.frame,G=s0([I-E*Yr,_-j*Yr],[P,A]),T=Gr.find(Wt=>Wa(k,Wt.p)&&Wa(k,Wt.q)),R=Math.max(((T==null?void 0:T.height)??6)+1.45,7.4),q=.34,W=Math.min(0,...Gr.filter(Wt=>Wa(k,Wt.p)&&Wa(k,Wt.q)).map(Wt=>ve(G,...Wt.p)[0])),C=Mo+3.88,F=k.windows.map(Wt=>({...Wt,height:1.36,rise:.17})),B=F.map(Wt=>zs(Wt.at,C,Wt.width,Wt.height,Wt.rise));let V=Mo,N=0;w&&(N=ve(G,...w.at)[0],V=Mo+(w.step??0),B.push(zs(N,V,w.width,w.height,w.rise))),oo(e,G,0,q,na(W,g,-.02,R),B),fo(e,G,W,g,-.03,q+.02,R,R+.05);for(const Wt of F){const[Ht,fe,qt]=[Wt.at-Wt.width/2,Wt.at+Wt.width/2,C+Wt.height-Wt.rise];oo(s,G,.11,.16,zs(Wt.at,C,Wt.width,Wt.height,Wt.rise,.01));for(const[he,be]of[[Ht,Wt.at-.004],[Wt.at+.004,fe]])_r(s,G,he,be,C+.01,qt+.02,.07,C+.6);i.seed=ni,fo(i,G,Ht-.06,fe+.06,-.03,.1,C-.025,C)}if(F.length===2){const Wt=(F[0].at+F[1].at)/2,Ht=pt(G,Wt,.015);yr(e,Ht,C,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),fo(e,G,Wt-.085,Wt+.085,-.075,.03,C+1.05,C+1.11)}if(!w)return;const H=F.length===1,X=H?-.12:0,ht=w.lanterns.map(Wt=>N-Wt);if(H){const Wt=Math.min(...ht)-.2,Ht=Math.max(...ht)+.2,fe=F[0];oo(e,G,X,0,na(Wt,Ht,-.02,C-.1),[zs(N,V,w.width,w.height,w.rise)]);for(const[be,ae,Ut]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])oo(e,G,X-Ut,.004,na(Wt-Ut,Ht+Ut,C+be,C+ae));const qt=fe.width/2,he=C+fe.height;oo(e,G,-.045,0,na(fe.at-qt-.13,fe.at+qt+.13,C-.04,he+.52),[zs(fe.at,C,fe.width,fe.height,fe.rise)]);for(const[be,ae,Ut]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])oo(e,G,-.045-Ut,.004,na(fe.at-qt-.13-Ut,fe.at+qt+.13+Ut,he+be,he+ae))}w.surround&&oo(e,G,-.04,0,zs(N,Mo,w.width,w.height,w.rise,w.surround),[zs(N,V,w.width,w.height,w.rise)]),w.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([Wt,Ht],fe)=>oo(e,G,-.04-Wt,0,du(N,V+w.height+(w.surround??0)+.1+Ht,w.hood+fe*.05,w.rise,fe===2?.045:.052)));const bt=N-w.width/2,Dt=N+w.width/2,Pt=V+w.height-w.rise,Nt=.2;if(w.leaves==="louvred"){oo(s,G,Nt,Nt+.05,zs(N,V,w.width,w.height,w.rise,.01));for(let Wt=0;Wt<4;Wt++)_r(s,G,bt+w.width*Wt/4+.003,bt+w.width*(Wt+1)/4-.003,V+.015,Pt+.02,Nt-.04,V+.96);fo(s,G,bt,Dt,Nt-.045,Nt,Pt+.02,Pt+.06)}else{oo(d,G,Nt+.06,Nt+.1,zs(N,V,w.width,w.height,w.rise,.01)),oo(a,G,Nt,Nt+.055,zs(N,V,w.width,w.height,w.rise,.01),[na(bt+.08,Dt-.08,V+.005,Pt-.05)]);for(const[Wt,Ht]of[[bt+.08,N-.004],[N+.004,Dt-.08]]){for(const[fe,qt]of[[Wt,Wt+.085],[Ht-.085,Ht]])fo(a,G,fe,qt,Nt+.012,Nt+.06,V+.02,Pt-.05);for(const[fe,qt]of[[V+.02,V+.3],[V+.95,V+1.01],[Pt-.14,Pt-.05]])fo(a,G,Wt,Ht,Nt+.016,Nt+.06,fe,qt)}i.seed=ri;for(const Wt of[N-.05,N+.05])fo(i,G,Wt-.012,Wt+.012,Nt-.03,Nt+.012,V+.98,V+1.1);for(const Wt of[-1,1]){const Ht=pt(G,Wt<0?bt+.045:Dt-.045,Nt-.02),fe=pt(G,Wt<0?bt+.19:Dt-.19,X-.16),qt=s0(Wt<0?Ht:fe,Wt<0?[fe[0]-Ht[0],fe[1]-Ht[1]]:[Ht[0]-fe[0],Ht[1]-fe[1]]),he=Math.hypot(fe[0]-Ht[0],fe[1]-Ht[1]),be=s0(pt(qt,he,0),[-qt.ax,-qt.az]);for(const ae of[qt,be])_r(a,ae,0,he,V+.015,Pt-.04,-.04,V+.86);fo(a,qt,.01,he-.01,-.005,.005,V+.015,Pt-.04)}}if(w.step){const Wt=w.width/2+.08;fo(e,G,N-Wt,N+Wt,-.34,.02,Mo-.01,V-.03),i.seed=pu,fo(i,G,N-Wt-.01,N+Wt+.01,-.36,Nt+.05,V-.03,V+.006)}for(const Wt of ht)c(G,Wt,H&&Wt>Math.min(...ht)-.2?X:0,Mo+1.62);z===0&&yr(e,pt(G,g-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function c(k,z,g,w){const P=pt(k,z,g-.115);fo(e,k,z-.03,z+.03,g-.08,g,w+.06,w+.12),fo(e,k,z-.045,z+.045,g-.015,g,w-.12,w+.2),yr(e,P,w,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),i.seed=ri;for(let A=0;A<8;A++){const E=(A+.5)*Math.PI/4;i.obox(P[0]+Math.cos(E)*.0705,P[1]+Math.sin(E)*.0705,-Math.sin(E),Math.cos(E),.024,.008,w-.12,w+.1)}}function f(k){const z=s0(k.at,th(k.turn??0)),g=Mo,w=(A,E,j)=>{const[I,_]=pt(z,A,E);return new rt(I,g+j,_)},P=(A,E,j,I)=>{const[_,G,T,R]=[A,E,j,I].map(q=>[q.x,q.y,q.z]);i.quad(_,G,T,R),i.quad(R,T,G,_)};if(k.kind==="dining-set"){const A=Ya.length/2,E=Ya.width/2;for(let I=0;I<7;I++){const _=-E+Ya.width*I/7+.0025,G=-E+Ya.width*(I+1)/7-.0025;i.seed=mu+I*.05,fo(i,z,-A,A,_,G,g+.713,g+.74);const T=(R,q)=>w(R,q,.713).toArray();i.quad(T(-A,_),T(A,_),T(A,G),T(-A,G))}i.seed=ai;for(const I of[-E+.09,E-.09])fo(i,z,-A+.05,A-.05,I-.02,I+.02,g+.66,g+.714);for(const I of[-A+.08,A-.08]){fo(i,z,I-.02,I+.02,-E+.09,E-.09,g+.66,g+.714);for(const _ of[-E+.09,E-.09])fo(i,z,I-.025,I+.025,_-.025,_+.025,g,g+.714)}const j=(k.seats??6)/2;for(const I of[-1,1])for(let _=0;_<j;_++){const G=(_-(j-1)/2)*.6,T=W=>I*(E+.06+W),R=.24,q=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let W=1;W<q.length;W++){const[C,F]=q[W-1],[B,V]=q[W];i.seed=v2,P(w(G-R+.02,T(C),F),w(G+R-.02,T(C),F),w(G+R-.02,T(B),V),w(G-R+.02,T(B),V)),i.seed=ai;for(const N of[-R,R])Zt(i,w(G+N,T(C),F),w(G+N,T(B),V),.013)}i.seed=ai,Zt(i,w(G-R,T(.56),.95),w(G+R,T(.56),.95),.013);for(const W of[-R,R])Zt(i,w(G+W,T(.02),0),w(G+W,T(.03),.64),.014),Zt(i,w(G+W,T(.5),0),w(G+W,T(.4),.42),.014),Zt(i,w(G+W,T(0),.64),w(G+W,T(.5),.66),.018)}}else if(k.kind==="wrapped-parasol"){i.seed=uu,fo(i,z,-.25,.25,-.25,.25,g,g+.09),fo(i,z,-.21,.21,-.21,.21,g+.09,g+.14),i.seed=v2;const A=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],E=18,j=([I,_],G)=>Array.from({length:E+1},(T,R)=>{const q=R*2*Math.PI/E,W=_*(1+.1*Math.sin(q*5+G*.5)+.05*Math.sin(q*3-G));return w(Math.cos(q)*W,Math.sin(q)*W,I)});for(let I=1;I<A.length;I++){const _=j(A[I-1],I-1),G=j(A[I],I);for(let T=0;T<E;T++)P(_[T+1],_[T],G[T],G[T+1])}}else if(k.kind==="chiminea"){const A=k.at;i.seed=ni,yr(i,A,g,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),i.seed=ri;for(let G=0;G<3;G++){const T=G*2*Math.PI/3+.4;Zt(i,w(Math.cos(T)*.12,Math.sin(T)*.12,.25),w(Math.cos(T)*.24,Math.sin(T)*.24,0),.016)}const E=Pi.find(G=>G.kind==="dining-set").at,j=Math.hypot(E[0]-A[0],E[1]-A[1]),I=[(E[0]-A[0])/j,(E[1]-A[1])/j],_=s0([A[0]+I[0]*.205,A[1]+I[1]*.205],[-I[1],I[0]]);oo(i,_,-.03,.03,zs(0,g+.3,.2,.22,.09))}}function v(k){const z=k[0],g=k[k.length-1],w=k.map(A=>Yn(...A,...z,...g)),P=Math.max(...w);if(P>.015){const A=w.indexOf(P);return v(k.slice(0,A+1))+v(k.slice(A))}return`{
      vec2 a=vec2(${z.join(",")}), d=vec2(${g.join(",")})-a;
      vec2 q=wp.xz-a;
      toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)));
    }
`}const h=Mo/as.stair.risers,x=Ve({key:"gateway-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float facePixel=max(length(dFdx(wp)),length(dFdy(wp)));
  // IMG_3170. Continuous world-space limewash across the short
  // facets of the curved planter, with ochre splash at the foot.
  bool riser=abs(vPSeed-3171.)<.01;
  if (abs(vPSeed-3170.)<.01 || riser) {
    float foot=riser ? mod(wp.y+.006,${h})-.006 : wp.y-.012;
    float wash=vnoise(wp*8.);
    float dash=vnoise(wp*42.)-.5;
    float grit=(vnoise(wp*137.)-.5)*(1.-smoothstep(.004,.015,facePixel));
    float under=riser ? 1.-smoothstep(0.,.032,${h-u}-foot) : 0.;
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
}`}),b=Ve({key:"gateway-stone",surface:`${pc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  // The apron overlaps the path mid-slab. Use identical world space,
  // filtering and mineral pattern there, with warmer stone on the terrace.
  float pixel=max(length(dFdx(wp)),length(dFdy(wp)));
  float level=${h}*floor(wp.y/${h}+.5);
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
  s.albedo=gateStone(stone,pixel,step(${Mo-.01},level),s.rough,s.height);
  if(level<${Mo-.01}){
    vec2 flight=mat2(${jo.ax},${jo.cx},${jo.az},${jo.cz})*
                (wp.xz-vec2(${jo.ox},${jo.oz}));
    float toe=length(vec2(flight.x-${as.stair.tread}*level/${h},max(abs(flight.y)-${as.width/2},0.)));
    float pier=length(vec2(min(0.,flight.x-${As.front+As.r}),flight.y-${As.across}))-${As.r};
    toe=min(toe,pier);
    if(flight.y<0.) {
      ${ii(un).map(v).join("")}
    } else {
      ${ii(H0).map(v).join("")}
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
}`}),M=Ve({key:"gateway-pieces",surface:`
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
}`}),S=(k,z,g,w=!0)=>{if(!z.idx.length)return;const P=new a0(z.build(),g);P.name="NP1-"+k,P.castShadow=w,P.receiveShadow=!0,o.add(P)};return S("paving",n,b,!1),S("soil",r,t.soilMound,!1),S("white",e,x),S("shutters",s,t.timberDark),S("doors",a,t.timberDark),S("glass",d,t.glass,!1),S("pieces",i,M),o}const na=(t,o,e,n)=>[[t,e],[o,e],[o,n],[t,n]],Wa=(t,o)=>{const[e,n]=ve(t.frame,...o);return Math.abs(n)<.05&&e>-.4&&e<t.length+.05};function ii(t){const o=[],e=t.edges.map((a,d)=>a.kind==="face"&&!t.openings.some(i=>i.edge===d)),n=e.length,r=e.findIndex((a,d)=>a&&!e[(d+n-1)%n]);let s=!1;for(let a=0;a<n;a++){const d=(r+a)%n;if(!e[d]){s=!1;continue}const{a:i,b:p}=$i(t,d);s||o.push([i]),o[o.length-1].push(p),s=!0}return o}const qi=.026,Dh=46,Vn=Dh*qi/2;function wu(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const r=new Y1(e);r.colorSpace=Ki;const s=Qr(r,new ge(.95,.94,.89),"W1-letters"),a=[],d=[],i=[];let p=13.21,u=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){p-=.09;continue}n.fillText(c,(u+.5)*116,149,88),o("ironBlack",p-.04,p+.04,.97,.991,1.976,2.15);for(const[v,h]of[[0,1],[1,1],[0,0],[1,0]])a.push(...q0(r0(p+(.5-v)*.079,.968,2.063+(h-.5)*.167))),d.push((u+v)*116/1536,h);const f=u*4;i.push(f,f+2,f+1,f+2,f+3,f+1),p-=.085,u++}const m=new mo;m.setAttribute("position",new G0(a,3)),m.setAttribute("uv",new G0(d,2)),m.setAttribute("aSeed",new G0(new Array(a.length/3).fill(0),1)),m.setIndex(i),m.computeVertexNormals(),s.side=qo;const l=new a0(m,s);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function xu(t,o,e,n){const r=e("ironBlack"),s=e("ironGreen");function a(p,u,m,l){const c=l/2;o("lanternPane",p-c*.82,p+c*.82,u-c*.82,u+c*.82,m,m+l*1.32);for(const v of[-1,1])for(const h of[-1,1]){const x=r0(p+v*c*.78,u+h*c*.78,m),b=r0(p+v*c,u+h*c,m+l*1.35);Zt(r,x,b,.01),Zt(r,b,r0(p,u,m+l*1.87),.018)}o("ironBlack",p-c*.86,p+c*.86,u-c*.86,u+c*.86,m-.014,m+.014),o("ironBlack",p-c*1.15,p+c*1.15,u-c*1.15,u+c*1.15,m+l*1.31,m+l*1.36);const f=(v,h,x)=>q0(r0(p+(v===0||v===3?-h:h),u+(v<2?-h:h),m+l*x));for(let v=0;v<4;v++){const h=(v+1)%4;r.quad(f(h,c*1.15,1.36),f(v,c*1.15,1.36),f(v,.018,1.86),f(h,.018,1.86))}Zt(r,r0(p,u,m+l*1.72),r0(p,u,m+l*2.07),.035,.012)}function d(p,u,m,l,c){const f=p-m/2,v=p+m/2;o("painted",f-.055,v+.055,u-.19,u+.08,l-.19,l),o("terracotta",f-.05,v+.05,u-.205,u+.12,l,l+.032),o("painted",f-.07,v+.07,u-.18,u+.08,c,c+.085),o("painted",f-.105,v+.105,u-.21,u+.04,c+.085,c+.14);const h=Math.round(m/.109);for(let x=0;x<=h;x++){const b=f+x*m/h;o("ironGreen",b-.009,b+.009,u-.169,u-.15,l+.03,c)}for(const x of[l+.08,l+.48,l+.56,c-.55,c-.47,c-.04]){o("ironGreen",f-.012,v+.012,u-.178,u-.153,x,x+.021);for(const b of[f,v])o("ironGreen",b-.011,b+.011,u-.16,u+.06,x,x+.021)}}n.forEach(({s:p,face:u,width:m,sill:l,head:c},f)=>{if(f)for(const h of[-1,1]){const x=p+h*m*.25;o("timberBench",x-m*.245,x+m*.245,u+.077,u+.122,l,c);for(const b of[-1,1]){const M=x+b*(m*.25-.032);o("timberDark",M-.029,M+.029,u+.047,u+.079,l,c)}for(let b=l+.09;b<c-.05;b+=.055)o("timberDark",x-m*.25+.061,x+m*.25-.061,u+.064,u+.08,b,b+.043)}if(!f){o("timberBench",p-.405,p+.405,u+.092,u+.122,l,c),o("timber",p-.322,p+.322,u+.07,u+.092,l+.092,c-.1),o("timberBench",p-.295,p+.295,u+.062,u+.07,l+.123,c-.128);for(const x of[-1,1]){const b=p+x*.37;o("timberDark",b-.036,b+.036,u+.035,u+.1,l,c)}for(let x=0;x<48;x++){const b=p-.48+x*.02;o("painted",b,b+.02,u-.064,u+.014,l-.15-.045*Math.sin(Math.PI*(x%12)/12),l)}o("terracotta",p-.5,p+.5,u-.052,u+.119,l-.044,l+.011);for(const x of[-1,1]){const b=p+x*(m/2+.055);o("painted",b-.055,b+.055,u-.047,u+.02,l-.14,c+.043)}const h=[[p-Vn,c]];for(let x=0;x<Dh;x++){const b=x*qi-Vn,M=p+((x+1)*qi-Vn),S=2.59+.122*Math.cos(5.1*b);h.push([p+b,S],[M,S]),o("painted",p+b,M,.804,1.32,S-.006,S+.065),o("coping",p+b,M,.846,.99,S-.043,S-.005)}h.push([p+Vn,c]),oo(e("stucco"),pa,.985,1.26,h);return}o("stucco",p-m/2,p+m/2,u,u+.047,l,l+.49),o("stucco",p-m/2,p+m/2,u,u+.047,c-.23,c),o("terracotta",p-m/2,p+m/2,u-.02,u+.06,l+.49,l+.515),o("stucco",p-m/2-.035,p+m/2+.035,u-.148,u+.005,0,l-.19),o("painted",p-m/2-.05,p+m/2+.05,u-.175,u-.14,0,.756),d(p,u,m,l,c),o("timberDark",p-.48,p+.48,u-.011,u+.025,4.18,5.54),d(p,u,.96,4.18,5.54);const v=p+.99;o("ironBlack",v-.05,v+.05,u-.045,u+.02,2.42,2.86),Zt(r,r0(v,u,2.56),r0(v,u-.45,2.56),.017);for(let h=0;h<22;h++){const x=b=>r0(v,u-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));Zt(r,x(h*.237),x((h+1)*.237),.008)}for(const h of[.093,.303]){const x=b=>r0(v,u-h+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)Zt(r,x(.3*b),x(.3*(b+1)),.006)}a(v,u-.44,2.565,.225)}),wu(t,o);for(const[p,u,m]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",p,u,m-.032,m,3.52,3.6),o("stucco",p,u,m-.12,1.93,6.23,6.36),o("coping",p,u,m-.19,m-.12,6.29,6.36);const l=Math.ceil((u-p)/.166);for(let c=0;c<l;c++){const f=p+(c+.5)*(u-p)/l;Zt(e("roof"),r0(f,m-.2,6.39),r0(f,1.95,6.54),.083,.071,10)}}Zt(e("painted"),r0(19.63,1.046,.59),r0(19.63,1.046,6.28),.044);for(const p of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,p,p+.029),Zt(s,r0(19.63,1.046,p),r0(19.63,1.046,p+.029),.05,.05,10);for(let p=0;p<30;p++){const u=-1.93+p*.031,m=2.02+.14*Math.sin(p*Math.PI/30);o("stucco",8.84,9.16,u,u+.031,1.97,m),o("painted",8.8,9.2,u,u+.031,m-.01,m+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Zt(s,r0(9.58,-1.88,1.05),r0(9.58,-1.88,3.58),.057,.034,10),Zt(s,r0(9.58,-1.88,1.05),r0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let p=0;p<=30;p++){const u=-.905+p*.0314;o("steel",10.046,10.152,u,u+.006,.577,.581)}for(let p=0;p<3;p++)for(let u=0;u<2;u++)o("ironBlack",10.11+p*.06,10.14+p*.06,-1.26+.11*u,-1.17+.11*u,.578,.581);function i(p,u,m,l,c,f){const v=(b,M)=>q0(r0(b,M,Ba(b)+f)),h=[v(u,l),v(u,c),v(m,c),v(m,l)];e(p).quad(h[0],h[1],h[2],h[3]);const x=f<=.005?f+.001:f-.0049;for(let b=0;b<4;b++){const M=h[b],S=h[(b+1)%4];e(p).quad([M[0],M[1]-x,M[2]],[S[0],S[1]-x,S[2]],S,M)}}i("ironBlack",8.51,8.89,-.514,-.124,.003),i("pot",8.52,8.88,-.503,-.137,.005);for(let p=0;p<19;p++)i("terracotta",8.535+.018*p,8.539+.018*p,-.49,-.15,.006);i("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[p,u,m,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=u-l/2,f=u+l/2,v=p-m/2,h=p+m/2;if(i("ironBlack",v,h,c,f,.003),i(p<15?"coping":"ironGreen",v+.012,h-.012,c+.012,f-.012,.005),p>15){for(let x=c+.025;x<f-.018;x+=.016)i("ironBlack",v+.018,h-.018,x,x+.005,.0065);if(p<29)for(let x=v+.025;x<h-.018;x+=.022)i("ironBlack",x,x+.004,c+.018,f-.018,.0075);for(const x of[-.019,.019])i("ironBlack",p-.01,p+.01,u+x-.015,u+x+.015,.009)}else i("ironBlack",p-.013,p+.013,u-.011,u+.011,.007)}}const w2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function bu(t,o){const e=new _o;e.name="W1";const n=new Map;function r(f){return n.has(f)||n.set(f,new He),n.get(f)}const s=(f,v,h)=>{const[x,b]=f===uc?Ji(v):A0(f,v);return[x,h,b]},a=(f,v,h,x,b,M,S)=>{if(f==="coping"){Vo(r(f),[s(v,x,S),s(v,b,S),s(h,b,S),s(h,x,S)],S-M);return}const[k,z]=A0((v+h)/2,(x+b)/2);M>0&&r(f).quad(s(v,x,M),s(h,x,M),s(h,b,M),s(v,b,M)),r(f).obox(k,z,pa.ax,pa.az,h-v,b-x,M,S)};function d(f,v,h,x=!0){const b=new a0(v.build(),h);b.name=f,b.receiveShadow=!0,b.castShadow=x,e.add(b)}const i=new He;for(let f=1;f<Ja.length;f++){const[v,h]=Ja[f-1],[x,b]=Ja[f],M=f===4?1.12:1.03;i.quad(s(v,-M,h),s(v,M,h),s(x,M,b),s(x,-M,b));for(const S of[-1,1]){if(S<0&&v===10.1)continue;const k=M*S,z=[s(v,k,0),s(x,k,0),s(x,k,b),s(v,k,h)];S<0&&z.reverse(),r("stucco").quad(z[0],z[1],z[2],z[3])}}const p=r("stucco");i.quad(s(10.1,-1.5,.57),s(10.1,-1.03,.57),s(11.5,-1.03,.57),s(11.5,-1.5,.57)),p.quad(s(11.5,-1.5,0),s(10.1,-1.5,0),s(10.1,-1.5,.57),s(11.5,-1.5,.57));function u(f,v,h,x){p.quad(s(f,v,0),s(f,h,0),s(f,h,x),s(f,v,x))}u(2,-1.03,1.03,.85),u(11.5,-1.12,-1.5,.57),u(11.5,1.03,1.12,.57),d("W1-paving",i,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const v=f<0?-1.08:.99,h=v+.09,x=r("painted"),b=Ba(2)+.023,M=Ba(6.4)+.023;x.quad(s(2,v,b),s(2,h,b),s(6.4,h,M),s(6.4,v,M));for(const[S,k,z]of[[2,6.4,h],[6.4,2,v]])x.quad(s(S,z,0),s(k,z,0),s(k,z,Ba(k)+.023),s(S,z,Ba(S)+.023));x.quad(s(2,v,0),s(2,h,0),s(2,h,b),s(2,v,b)),x.quad(s(6.4,h,0),s(6.4,v,0),s(6.4,v,M),s(6.4,h,M))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const m=(f,v,h,x)=>({left:A0(f,v),right:A0(f,h),base:0,top:x});Sa(r("painted"),[m(11.5,-.99,-.91,.707),m(24.95,-.99,-.91,.707),m(25.78,-.878,-.758,.8)]),Sa(r("soil"),[m(11.5,-1.9,-.94,.69),m(24.95,-1.9,-.94,.69),m(25.78,-1.9,-.82,.69),m(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(f,v,h,x){const{s:b,face:M,width:S,sill:k,head:z}=w2[f],g=b-S/2,w=b+S/2,P=f===0?1.26:1.91;f===0?oo(r("stucco"),pa,M,P,[[v,0],[h,0],[h,x],[b+Vn,x],[b+Vn,z],[w,z],[w,k],[g,k],[g,z],[b-Vn,z],[b-Vn,x],[v,x]]):oo(r("stucco"),pa,M,P,[[v,0],[h,0],[h,x],[v,x]],[[[g,k],[w,k],[w,z],[g,z]]]),a("timberDark",g,w,M+.12,M+.18,k,z),f&&a("painted",v,h,M-.05,M,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new a0(new Ro(.48,1.05,Fn.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(Fn.x,Fn.soil/2,Fn.z),c.receiveShadow=!0,e.add(c),xu(e,a,r,w2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var v;f instanceof a0&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((v=f.material.map)==null||v.dispose(),f.material.dispose()))})};for(const[f,v]of n)d("W1-"+f,v,t[f]);return e}const ia=.051;function yu(t){const o=new _o;o.name="Eva-steps",o.position.set(vs.ox,0,vs.oz),o.rotation.y=Math.atan2(-vs.az,vs.ax);const e=new He,n=new He,[r,s]=I0.across;I0.risers.forEach((i,p)=>{const u=I0.risers[p+1]??I0.end,m=.5*(p+1)/I0.risers.length,l=m-ia;e.box(i,0,r,u,l,s),n.box(i,l,r,i+ia,m,s),n.quad([i+ia,l,r],[i+ia,m,r],[u,m,r],[u,l,r]),n.quad([u,l,s],[u,m,s],[i+ia,m,s],[i+ia,l,s]),n.quad([u,l,r],[u,m,r],[u,m,s],[u,l,s])});function a(i,p,u){const m=(v,h)=>e.vertex([v,h,i],[0,0,u],v,h),l=m(0,0),c=m(p,0),f=m(p,.5*p/I0.end);e.tri(l,u>0?c:f,u>0?f:c)}a(-.64,I0.end,-1),a(r,I0.risers[0],1);for(const[i,p]of[[-1.05,-.64],[s,1.05]])e.quad([I0.end,0,i],[I0.end,0,p],[I0.end,.5,p],[I0.end,.5,i]);const d=Ve({key:"eva-stone",surface:`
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
}`});for(const i of[new a0(e.build(),t.painted),new a0(n.build(),d)])i.name=i.material===d?"Eva-stone":"Eva-risers",i.castShadow=i.receiveShadow=!0,o.add(i);return o}const ac=xi.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Mu="elena-south-lawn-west-wall",la=(t,o)=>s0(t,[o[0]-t[0],o[1]-t[1]]),Er=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function En(t){return(o,e,n,r,s,a,d)=>{const[i,p]=pt(t,(e+n)/2,(r+s)/2);o.obox(i,p,t.ax,t.az,Math.abs(n-e),Math.abs(s-r),a,d)}}function li(t,o,e,n){for(let r=1;r<o.length;r++){const s=o[r-1],a=o[r];En(la(s,a))(t,-.012,Er(s,a)+.012,-e/2,e/2,0,n)}}function hi(t,o,e,n,r=!1,s=!1,a){const d=e/2,i=Math.min(.02,d*.68),p=o.map(([c,f])=>new D0(c,f)),u=[],m=(c,f,v=0)=>{const h=[];a!==void 0&&(v=Math.max(v,a-n));const x=(b,M,S,k)=>h.push(t.vertex([c.x-f.y*b,M>0?M+v:0,c.y+f.x*b],[-f.y*S,k,f.x*S],b,M));x(-d,0,-1,0);for(const b of[-1,1])for(let M=0;M<=5;M++){const S=(b<0?M:5-M)*Math.PI/10;x(b*(d-i+i*Math.cos(S)),n-i+i*Math.sin(S),b*Math.cos(S),Math.sin(S))}x(d,0,1,0),u.push(h)},l=p.length;p.forEach((c,f)=>{const v=c.clone().sub(p[(f+l-1)%l]).normalize(),h=p[(f+1)%l].clone().sub(c).normalize();if(!r&&(f===0||f===l-1)){if(m(c,f===0?h:v,s&&f===0?y0:0),s&&f===0){const k=ve(p0,c.x,c.y)[0],z=h.x*p0.ax+h.y*p0.az;m(c.clone().addScaledVector(h,(No-k)/z),h,y0)}return}const x=Math.atan2(v.cross(h),v.dot(h));if(Math.abs(x)<.001){m(c,h);return}const b=d+.006,M=c.clone().addScaledVector(v,-b*Math.tan(Math.abs(x)/2)),S=M.clone().addScaledVector(new D0(-v.y,v.x),Math.sign(x)*b);for(let k=0;k<=10;k++){const z=x*k/10,g=M.clone().rotateAround(S,z),w=s&&f===1?y0*ve(p0,g.x,g.y)[0]/No:0;m(g,new D0(Math.cos(v.angle()+z),Math.sin(v.angle()+z)),w)}}),r&&u.push(u[0]);for(let c=1;c<u.length;c++){const f=u[c-1],v=u[c];for(let h=1;h<f.length;h++)t.tri(f[h-1],f[h],v[h]),t.tri(f[h-1],v[h],v[h-1])}if(!r)for(const c of[u[0].slice().reverse(),u[u.length-1]]){const f=c.map(x=>t.pos.slice(x*3,x*3+3)),v=new rt().subVectors(new rt(...f[1]),new rt(...f[0])).cross(new rt().subVectors(new rt(...f[f.length-1]),new rt(...f[0]))).normalize(),h=f.map(x=>t.vertex(x,[v.x,v.y,v.z],0,x[1]));for(let x=2;x<h.length;x++)t.tri(h[0],h[x-1],h[x])}}function ku(t){const{s:o,o:e}=Cn.lamp,n=(s,a)=>pt(wo,o+s,e+a),r=(s,a,d=16,i=[0,0])=>{const p=a.map(([m,l])=>Array.from({length:d},(c,f)=>{const v=.081+(m-2.802)*.045/.333,h=(f+.5)*2*Math.PI/d,x=d===4?Math.SQRT2:1,[b,M]=n(l*x*Math.cos(h)+i[0]*v,l*x*Math.sin(h)+i[1]*v);return[b,m,M]})),u=(m,l)=>s.horizontal(p[m].map(([c,,f])=>[c,f]),a[m][0],l);u(0,!1);for(let m=1;m<p.length;m++)for(let l=0;l<d;l++){const c=(l+1)%d;s.quad(p[m-1][l],p[m][l],p[m][c],p[m-1][c])}u(p.length-1,!0)};r(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),r(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),r(t.glass,[[2.802,.081],[3.135,.126]],4);for(const s of[-1,1])for(const a of[-1,1])r(t.ironB,[[2.797,.008],[3.14,.009]],4,[s,a]);r(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),r(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function zu(t,o,e,n,r){const s=new He;for(const qt of ac)s.horizontal(qt,.098);const a=new a0(s.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const d=new He;for(const qt of xi.borders){const he=qt.id==="cervantes-elena-lawn-1-curb",be=he?[ac[0][3],...qt.points]:qt.points;hi(d,be,.106,.145,!1,he)}const i=xi.regions.find(qt=>qt.id==="cervantes-lawn-door-path");t.terra.horizontal(i.ring,.006);for(const qt of Ma.planters)hi(d,qt.ring,qt.wall,qt.height,!0);const p=s0(O0.origin,O0.along),u=O0.steps[0],[m,l]=ve(p0,...pt(p,u.width/2+.07,u.back)),c=.235,f=(O0.bed.height-c)*No/y0;hi(d,[[5.02,.85],[f,.85],[m,.85],[m,l]].map(([qt,he])=>pt(p0,qt,he)),.14,c,!1,!0,O0.bed.height);const h=new a0(d.build(),o.lawnLime);h.name="elena-lawn-lime",h.receiveShadow=h.castShadow=!0,e.add(h);const x=(qt,he,be,ae,Ut)=>{const Ge=En(qt),ie=he-be/2,oe=he+be/2,Ie=Math.sign(Ut);for(let De=0;De<10;De++){const we=ie+be*De/10;Ge(t.timberDark,we,we+be/10-.004,Ut,Ut+Ie*.033,.07,ae)}for(const De of[ie-.09,oe])Ge(t.painted,De,De+.09,Ut,Ut+Ie*.085,0,ae+.12);Ge(t.painted,ie-.1,oe+.1,Ut,Ut+Ie*.12,ae,ae+.12),Ge(t.terra,ie-.04,oe+.04,Ut,Ut+Ie*.2,0,.1),Ge(t.ironB,oe-.17,oe-.08,Ut+Ie*.03,Ut+Ie*.094,1,1.046)};for(const qt of Lr.walls.filter(he=>he.id.startsWith("elena-south-")))for(let he=1;he<qt.points.length;he++){const be=qt.points[he-1],ae=qt.points[he],Ut=la(be,ae),Ge=Er(be,ae),ie=qt.thickness/2,oe=En(Ut),Ie=qt.id==="elena-south-mouth-patio-wall"&&he===1,De=Ie?.765:0,we=Ie?.142:0;if(Ie&&oe(t.painted,0,Ge,-ie,ie,0,we),oe(t.painted,De,Ge,-ie,ie,we,qt.height),oe(t.painted,De-.025,Ge+.025,-ie-.03,ie+.03,qt.height,qt.height+.065),Ie){const re=ie+.03;t.painted.horizontal([pt(Ut,De-.025,-re),pt(Ut,Ge+.025,-re),pt(Ut,Ge+.025,re),pt(Ut,De-.025,re)],qt.height,!1)}for(const re of qt.doors){const[Qt]=ve(Ut,re.at[0],re.at[1]);Qt>0&&Qt<Ge&&x(Ut,Qt,re.width,re.height,-ie)}for(const re of Cn.climbers.filter(Qt=>Qt.wall===qt.id&&Qt.segment===he-1)){const Qt=re.side==="west"?1:-1;r.push({p:pt(Ut,re.from,Qt*ie),q:pt(Ut,re.to,Qt*ie),n:[Qt*Ut.cx,Qt*Ut.cz],top:re.height+.24,base:re.height*.46})}if(qt.id===Mu&&he===1){const re=Cn.sign;[...re.plaques].reverse().forEach((Qt,et)=>{const[zt,mt]=pt(Ut,re.from+re.plaqueWidth/2+et*(re.plaqueWidth+re.gap),-ie);n.push({x:zt,z:mt,y:re.y,nx:-Ut.cx,nz:-Ut.cz,text:Qt,w:re.plaqueWidth,h:re.plaqueHeight,darkTiles:!0})})}}for(const qt of Cn.facade){const he=En(la(qt.face[0],qt.face[1]));for(const be of qt.boxes)he(t.painted,be.along[0],be.along[1],-be.out[1],-be.out[0],be.y[0],be.y[1])}const b=Ma.planters.find(qt=>qt.id==="elena-south-east-bed-mouth");t.coir.horizontal(b.ring,.108),ku(t);const{wall:M,pergola:S,steps:k}=Ks,[z,g]=M.points,w=la(z,g);li(t.painted,M.points,M.thickness,M.height),li(t.painted,M.points,M.thickness+.05,.14),x(w,M.door.along,M.door.width,M.door.height,M.thickness/2);const[P,A]=S.points,E=la(P,A),j=Er(P,A),I=En(E),_=S.depth/2,G=S.width/2;for(const qt of[0,j])I(t.ironG,qt-G/2,qt+G/2,-.05,.05,0,S.height),I(t.ironG,qt-G,qt+G,-.08,.08,0,.18),I(t.painted,qt-G,qt+G,-_,_,S.height-.1,S.height+.04);const T=new fn;T.moveTo(-.1,0),T.quadraticCurveTo(j/2,.36,j+.1,0),T.lineTo(j+.1,.13),T.quadraticCurveTo(j/2,.49,-.1,.13),T.closePath();const R=new jn(T,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(E.az,E.ax));for(const qt of[-_,0,_-.094]){const he=new a0(R,o.painted),[be,ae]=pt(E,0,qt);he.position.set(be,S.height,ae),he.castShadow=he.receiveShadow=!0,e.add(he)}for(let qt=0;qt<=12;qt++){const he=qt/12,be=S.height+.105+.18*(1-(2*he-1)**2);I(t.timberDark,he*j-.022,he*j+.022,-_-.06,_+.06,be,be+.05)}const q=Va.planter,W=Di;li(t.painted,[...W,W[0]],q.wall,q.height),t.coir.horizontal(W,q.height-.025);const C=En(J1);C(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((qt,he)=>{const be=k.risers[he+1]??k.end,ae=dn*(he+1)/k.count;C(t.painted,qt,be,-.41,.41,0,ae),C(t.terra,qt+.065,be,-.39,.39,ae,ae+.004)});const F=En(vs),B=an.gatewayAlong,V=an.opening/2,N=.51+an.height;for(const qt of[-1,1]){F(t.painted,B-.15,B+.15,qt*V,qt*(V+an.pierWidth),0,N);for(let he=0;he<=9;he++){const be=B-.95+he*.09;F(t.ironG,be-.01,be+.01,qt*.816,qt*.842,.54,N-.08)}for(const he of[.54,.73,1.52,N-.3,N-.1])F(t.ironG,B-.97,B-.12,qt*.807,qt*.85,he,he+.03)}F(t.painted,B-.15,B+.15,-V-an.pierWidth,V+an.pierWidth,N,N+an.headHeight),F(t.painted,B-.2,B+.2,-V-.33,V+.33,N+an.headHeight,N+an.headHeight+.07);const H=Va.gateway,[X,ht]=H.points,bt=la(X,ht),Dt=En(bt),Pt=la(Va.lane.from,Va.lane.to),Nt=-ve(Pt,...X)[1]/(bt.ax*Pt.cx+bt.az*Pt.cz),[Wt,Ht]=H.opening.map(qt=>Nt+qt),fe=H.pier;Dt(t.painted,0,Wt,-.125,.125,0,H.height),Dt(t.painted,Ht,Er(X,ht),-.125,.125,0,H.height);for(const qt of[Wt-fe.width,Ht])Dt(t.painted,qt,qt+fe.width,-.37/2,fe.depth/2,0,fe.height);Dt(t.painted,Wt,Ht,-.125,.125,H.height,fe.height),Dt(t.painted,Wt-.46,Ht+.46,-.23,.23,fe.height,fe.height+.1);for(let qt=0;qt<14;qt++)Dt(t.ironB,Ht-.042,Ht,.11+qt*.106,.126+qt*.106,.05,1.95);for(const qt of[.05,.88,1.92])Dt(t.ironB,Ht-.046,Ht,.11,1.51,qt,qt+.04)}const Di=[...Va.planter.ring,...Ks.cap.ring.slice(1,-1).reverse()];function Su(t){const o=n0+.3,e=n0+U1+.12,n=za/2+.04;for(const{side:r,bays:s}of c1){const a=(d,i,p,u,m,l,c)=>{const[f,v]=pt(ke,(i+p)/2,r*(u+m)/2);d.obox(f,v,ke.ax,ke.az,p-i,m-u,l,c),l>0&&d.horizontal(E0(ke,i,p,r*u,r*m),l,!1)};for(const d of s)a(t.stucco,d-n-.005,d+n+.005,o-.005,e+.005,xn-.005,5.8),a(t.stucco,d-n-.005,d+n+.005,e-.06,e+.005,0,xn);a(t.stucco,.003,1.02,o-.005,n0+1.005,xn-.005,5.76),a(t.painted,-.32,.035,n0-.115,o+.018,0,.74),a(t.painted,-.33,.048,n0-.126,o+.028,.74,.776)}}const x2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],di=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],Pu=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:x2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:x2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:di},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:di},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:di}],Au=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function Iu(t,o){const e=(n,[r,s])=>{const a=n.to[0]-n.from[0],d=n.to[1]-n.from[1],i=Math.hypot(a,d),p=((r-n.from[0])*a+(s-n.from[1])*d)/i;return p>-.05&&p<i+.05&&Math.abs((r-n.from[0])*d-(s-n.from[1])*a)/i<.12};return Pu.find(n=>e(n,t)&&e(n,o))}function _u(t,o,e,n){const r=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),s=[(e.to[0]-e.from[0])/r,(e.to[1]-e.from[1])/r],a=s[0]*o.d[0]+s[1]*o.d[1]>0,d=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],i=h=>d+(a?h:-h),p=(h,x,b)=>[o.p[0]+o.d[0]*h+o.n[0]*x,b,o.p[1]+o.d[1]*h+o.n[1]*x],u=(h,x,b,M,S,k,z)=>{const[g,,w]=p((x+b)/2,(M+S)/2,0);h.obox(g,w,o.d[0],o.d[1],Math.abs(b-x),Math.abs(S-M),k,z)},m=(h,x,b,M=[])=>{const S=h.vertexCount,k=[x,...M].flat(),z=[o.n[0],0,o.n[1]];for(const[w,P]of k)h.vertex(p(w,b,P),z,w,P);const g=w=>w.map(([P,A])=>new D0(P,A));for(const[w,P,A]of Kn.triangulateShape(g(x),M.map(g))){const[E,j,I]=[k[w],k[P],k[A]];(j[0]-E[0])*(I[1]-E[1])-(j[1]-E[1])*(I[0]-E[0])>0?h.tri(S+w,S+A,S+P):h.tri(S+w,S+P,S+A)}},l=h=>Math.min(.24,h*.16),c=(h,x=0)=>{const b=i(h.u),M=h.width/2+x,S=l(h.width),k=[[b-M,h.y],[b+M,h.y]];for(let z=0;z<=14;z++){const g=1-z/7;k.push([b+g*M,h.top+x-S*g*g])}return k},f=h=>i(h)>=0&&i(h)<o.len,v=e.openings.filter(h=>i(h.u)-h.width/2>0&&i(h.u)+h.width/2<o.len);m(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,v.map(h=>c(h)));for(const h of v){const x=c(h),b=i(h.u),M=h.width/2,S=l(h.width);x.forEach(([g,w],P)=>{const[A,E]=x[(P+1)%x.length],j=[p(g,0,w),p(A,0,E),p(A,-.17,E),p(g,-.17,w)];t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])}),m(h.kind==="window"?t.glass:t.timberDark,x,-.17+.01);const k=g=>h.top-S*((g-b)/M)**2,z=-.17+.02;if(h.kind==="window"){u(t.timberDark,b-.03,b+.03,z,z+.03,h.y,h.top-.01);for(const g of[.28,.54,.8])u(t.timberDark,b-M,b+M,z,z+.025,h.y+(h.top-h.y)*g,h.y+(h.top-h.y)*g+.03);for(const g of[-1,1])u(t.timberDark,b+g*(M+.02)-.02,b+g*(M+.02)+.02,0,.42,h.y+.02,h.top-S),u(t.timberDark,b+g*(M-.03)-.03,b+g*(M-.03)+.03,z,z+.04,h.y,h.top-S);u(t.timberDark,b-M-.05,b+M+.05,0,.09,h.y-.06,h.y)}else{const g=h.width>1.4?4:2,w=h.width/g;for(let P=0;P<g;P++){const A=b-M+P*w+.012,E=A+w-.024,j=Math.min(k(A),k(E))-.03;for(const[I,_]of[[A,A+.055],[E-.055,E]])u(t.timber,I,_,z,z+.04,h.y+.02,j);for(const I of[h.y+.02,h.y+(j-h.y)*.46,j-.08])u(t.timber,A,E,z,z+.038,I,I+.08);if(h.kind==="door")for(const[I,_]of[[.12,.44],[.55,.94]])u(t.timber,A+.1,E-.1,z,z+.03,h.y+(j-h.y)*I,h.y+(j-h.y)*_);else for(let I=h.y+.13;I<j-.09;I+=.058)u(t.timber,A+.05,E-.05,z+.004,z+.03,I,I+.036)}h.y<.3&&u(t.timberDark,b+.03,b+.06,z+.04,z+.08,1.02,1.12),h.y<.3?u(t.terra,b-M,b+M,-.17,.02,0,h.y+.005):u(t.painted,b-M-.08,b+M+.08,0,.09,h.y-.07,h.y)}if(h.hood){const w=M+.3,P=Array.from({length:17},(A,E)=>{const j=2*E/16-1;return[b+j*w,h.top+.36-S*1.1*j*j]});for(let A=0;A<16;A++)for(const[E,j,I]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[_,G]=P[A],[T,R]=P[A+1],q=W=>{t.painted.quad(W[0],W[1],W[2],W[3]),t.painted.quad(W[3],W[2],W[1],W[0])};q([p(_,E,G+j),p(T,E,R+j),p(T,E,R+I),p(_,E,G+I)]),q([p(_,0,G+I),p(T,0,R+I),p(T,E,R+I),p(_,E,G+I)]),q([p(_,0,G+j),p(T,0,R+j),p(T,E,R+j),p(_,E,G+j)])}}if(h.rail){const g=h.y,w=M+.12;u(t.painted,b-w,b+w,0,.24,g-.09,g),u(t.ironB,b-w,b+w,.2,.23,g+.93,g+.96);for(let P=b-w;P<=b+w+.01;P+=.115)u(t.ironB,P-.007,P+.007,.208,.222,g,g+.93);for(const P of[-1,1])u(t.ironB,b+P*w-.01,b+P*w+.01,0,.23,g+.93,g+.96)}}if(e.bay&&f((e.bay.from+e.bay.to)/2)){const{from:h,to:x,top:b}=e.bay,[M,S]=[i(h),i(x)].sort((w,P)=>w-P),k=e.openings.find(w=>w.y<.3&&w.u>h&&w.u<x),z=[[M,0],[M,b],[S,b],[S,0]],g=c(k,.02).slice(2);m(t.stucco,[...z,[i(k.u)+k.width/2+.02,0],...g,[i(k.u)-k.width/2-.02,0]],.09);for(const w of[M,S])for(const P of[!1,!0]){const A=[p(w,0,0),p(w,.09,0),p(w,.09,b),p(w,0,b)];P&&A.reverse(),t.stucco.quad(A[0],A[1],A[2],A[3])}for(const[w,P,A]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])u(t.painted,M-w+.09,S+w-.09,0,w,b+P,b+A)}if(e.balcony&&f((e.balcony.from+e.balcony.to)/2)){const{from:h,to:x,floor:b,depth:M}=e.balcony,[S,k]=[i(h),i(x)].sort((G,T)=>G-T);u(t.timberDark,S,k,0,M,b-.1,b),u(t.painted,S-.04,k+.04,0,M+.05,b-.2,b-.1);const z=o.H-.42;for(const G of[S+.07,k-.07]){u(t.timberDark,G-.055,G+.055,M-.13,M-.02,b,z),Zt(t.timberDark,new rt(...p(G,.01,b-.95)),new rt(...p(G,M*.62,b-.2)),.05),u(t.timberDark,G-.03,G+.03,0,M-.1,b+.88,b+.94);for(let T=.1;T<M-.15;T+=.125)u(t.timberDark,G-.016,G+.016,T,T+.032,b,b+.88)}u(t.timberDark,S,k,M-.11,M-.04,b+.88,b+.94);for(let G=S+.17;G<k-.12;G+=.125)u(t.timberDark,G-.016,G+.016,M-.09,M-.058,b,b+.88);u(t.timberDark,S,k,M-.14,M,z,z+.14);const g=M+.3,w=z+.16,P=o.H+.02,A=Math.hypot(g,P-w),E=k-S+.3,j=[p(S-.15,g,w),p(k+.15,g,w)],I=[p(k+.15,0,P),p(S-.15,0,P)];t.roof.quadUV(j[1],j[0],I[1],I[0],[E,0],[0,0],[0,A],[E,A]),t.roof.quadUV(j[0],j[1],I[0],I[1],[0,0],[E,0],[E,A],[0,A]);const _=G=>[G[0],G[1]-.05,G[2]];t.soffit.quad(_(j[0]),_(j[1]),_(I[0]),_(I[1])),t.soffit.quad(_(I[1]),_(I[0]),_(j[1]),_(j[0])),u(t.eaveClay,S-.15,k+.15,g-.05,g+.03,w-.07,w+.05)}for(const[h,x]of e.lamps){if(!f(h))continue;const b=i(h);u(t.painted,b-.07,b+.07,0,.03,x-.02,x+.34),u(t.lantern,b-.055,b+.055,.04,.15,x+.03,x+.27);for(const k of[-1,1])for(const z of[.035,.145])u(t.painted,b+k*.06-.01,b+k*.06+.01,z,z+.018,x,x+.3);u(t.painted,b-.085,b+.085,.02,.18,x+.29,x+.33),u(t.painted,b-.075,b+.075,.025,.17,x-.02,x+.02);const[M,,S]=p(b,.1,0);n.push({x:M,y:x+.15,z:S,hanging:!1})}}function Gu(t,o,e,n){const r=Math.min(1,o),s=new X0,a=new rt,d=new Rr,i=new _s,p=new rt,u=new ge;function m(q,W,C,F,B,V){const N=V();for(let H=0;H<5;H++){const X=H%2?-1:1,ht=C+(H<2?.38:H<4?.02:-.46),bt=W+X*(H<2?1.25:H<4?.59:.13);d.set(ht,bt,X*y(V,.12,.56),"YXZ");const Dt=F*y(V,.82,1.12)*(H===4?.78:1);s.compose(q,i.setFromEuler(d),a.set(1.16*Dt,Dt,Dt)),u.setRGB(.044+N*.048,.116+N*.056,.027+N*.01),t.add(s,u.multiplyScalar(B*(.74+.13*H)*y(V,.84,1.14)))}}const l=Yt(2459);for(const q of e.slice(-6,-4)){const W=q.getAttribute("position");for(let C=0;C<240*r;C++){p.fromBufferAttribute(W,Math.floor(l()*W.count));const[F,B]=ve(ke,p.x,p.z),V=p.y-$e;if(F>8.43||V<.62||Math.abs(B)<.57||Math.abs(B)>1.48)continue;const N=Re.smoothstep(V,.73,1.26),H=Math.atan2(p.x-ke.ox-ke.ax*8.25-ke.cx*Math.sign(B),p.z-ke.oz-ke.az*8.25-ke.cz*Math.sign(B));m(p,H,1.45-.77*N,y(l,.058,.093),.46+.84*N,l)}}const{from:c,to:f}=lo.lane,v=s0(c,[f[0]-c[0],f[1]-c[1]]),h=Yt(2974),x=Math.atan2(-v.cx,-v.cz);for(let q=0;q<13;q++){const W=18.65+.1*q,C=Math.max(1.04,1.32-.341*(W-18.55)),[F,B]=pt(v,W,C);for(let V=0;V<9*r;V++){const N=.29+.345*((V*.618+h()*.23)%1),H=y(h,.105,.177)*(N>.56?.67:1),[X,ht]=pt(v,W+y(h,-.065,.065),C-H);n(F,Math.min(.32,N-.024),B,X,N,ht,.004,.0015);const bt=x+y(h,-.54,.54);m(p.set(X,N,ht),bt,1.88-1.78*N,y(h,.061,.087),.22+1.52*N,h),m(p.lerp(new rt(F,Math.min(.32,N-.024),B),.25),bt+.68,1.34,.074,.23+.88*N,h)}}const b=Yt(297419),[M,S]=pt(v,19.85,1.04),k=Math.atan2(v.ax,v.az),z=new rt(M,.265,S);for(let q=0;q<Math.ceil(32*Math.sqrt(r));q++){const W=(q*.618+b()*.14)%1,C=.255+.338*W,F=y(b,.89,1.005),B=y(b,19.936,19.98)-.045*W*W,[V,N]=pt(v,B,F);n(M,z.y,S,V,C,N,.005,.0017),m(p.set(V,C,N),k,1.46-.81*W,y(b,.071,.087),.67+.67*W,b),m(p.lerp(z,.32),x,1.26,.079,.53+.41*W,b)}const g=lo.walls.find(q=>q.id==="elena-north-patio-east"),w=g.doors[0],P=s0([qe.ox,qe.oz],[v.ax,v.az]),A=ve(P,w.at[0],w.at[1])[0],E=(q,W,C)=>{const[F,B]=pt(P,A+q,-W);return new rt(F,g.height+C,B)},j=(q,W,C)=>n(q.x,q.y,q.z,W.x,W.y,W.z,C,.65*C),I=Yt(297418),_=Yt(297436),G=[E(-.68,1.18,.43),E(-.21,1.13,.5),E(.27,1.17,.433),E(.65,1.15,.435),E(1.14,1.13,.245),E(1.58,1.14,.35),E(1.97,1.15,.23),E(2.41,1.13,.37)];j(E(1.27,1.17,-.19),G[4],.034);for(let q=1;q<G.length;q++){j(G[q-1],G[q],.022);for(let W=0;W<7;W++){const C=G[q-1].clone().lerp(G[q],(W+I())/7),F=q<=4,B=C.clone().addScaledVector(new rt(v.ax,0,v.az),y(I,-.12,.12));B.y+=y(I,.035,.18);const V=B.clone().addScaledVector(new rt(v.cx,0,v.cz),y(I,.08,.245));V.y=Math.max(g.height+(F?.435:.19),B.y+y(I,-.27,.18)),j(C,B,.009),j(B,V,.006);for(let N=0;N<Math.ceil(7*Math.sqrt(r));N++){p.copy(B).lerp(V,_());const H=Re.smoothstep(p.y-g.height,.24,.69);m(p,x+Math.PI+y(_,-1.54,1.54),y(_,.78,1.99),y(_,.085,.118),.72+.9*H,_)}}}const T=Yt(297419),R=[E(-1.7,1.04,.391),E(-1.13,1.01,.46),E(-.73,1.04,.405),E(-.22,1.06,.42),E(.29,1.015,.401),E(.796,1.02,.39),E(.87,.98,.16),E(1.18,.96,.111),E(1.51,1.035,.189),E(1.94,.955,.12),E(2.22,.96,.192),E(2.53,1.028,.117)];j(G[4],R[7],.029);for(let q=1;q<R.length;q++){const W=R[q-1],C=R[q];j(W,C,.015);for(let F=0;F<7;F++){const B=W.clone().lerp(C,(F+.5)/7),[V]=ve(P,B.x,B.z),N=V<A+.795,H=N?.38:.123,X=E(V-A+y(T,-.039,.039),y(T,.912,1.22),H+y(T,0,N?.125:.207));j(B,X,.007);for(let ht=0;ht<Math.ceil(5*Math.sqrt(r));ht++){p.copy(B).lerp(X,(ht+1)/5);const bt=Math.min(.093,(p.y-g.height-(N?.3:.055))*.8);m(p,x+Math.PI+y(T,-1.25,1.25),y(T,.61,2.21),bt,y(T,.75,1.4),T)}}}}function Eu(t){const o=t.place,{trunk:e}=t,n=Math.sqrt(t.density),[r,s,a]=t.deckRow,d=[[r,a-.29],[r,a+.29],[s,a+.29],[s,a-.29]];i(qu(d,2),.09,.82,Yt(31671),0,!0);function i(p,u,m,l,c,f=!1){const v=Du(p,.17),h=v.length,x=9,b=.13,M=N=>{if(N>x-4){const X=(N-x+4)*Math.PI/6;return[m-b+Math.sin(X)*b,(1-Math.cos(X))*b]}const H=N/(x-3);return[u+(m-b-u)*H,.13*(1-Re.smoothstep(H,0,.45))]},S=(N,H)=>{const[X,ht]=M(N),[bt,Dt]=v[H%h],[Pt,Nt]=jr(v,H%h),Wt=.024*Math.sin(bt*4.1+X*3.4)+.02*Math.sin(Dt*6.3-X*5)+.012*Math.sin((bt+Dt)*13+X*9);return new rt(bt-Pt*(ht+Wt),X+(N?Wt*.8:0),Dt-Nt*(ht+Wt))},k=[],z=(N,H,X)=>k.push(...N.toArray(),...H.toArray(),...X.toArray()),g=Tr(v)>0;for(let N=0;N<x-1;N++)for(let H=0;H<h;H++){const[X,ht,bt,Dt]=[S(N,H),S(N,H+1),S(N+1,H+1),S(N+1,H)];g?(z(X,bt,ht),z(X,Dt,bt)):(z(X,ht,bt),z(X,bt,Dt))}const w=v.map((N,H)=>S(x-1,H));for(const[N,H,X]of Kn.triangulateShape(w.map(ht=>new D0(ht.x,ht.z)),[]))(w[H].z-w[N].z)*(w[X].x-w[N].x)-(w[H].x-w[N].x)*(w[X].z-w[N].z)>0?z(w[N],w[H],w[X]):z(w[N],w[X],w[H]);const P=new mo;P.setAttribute("position",new G0(k,3)),P.computeVertexNormals();const A=P.clone(),E=A.getAttribute("position"),j=A.getAttribute("normal");for(let N=0;N<E.count;N++)E.setXYZ(N,E.getX(N)-j.getX(N)*.03,E.getY(N)-j.getY(N)*.03,E.getZ(N)-j.getZ(N)*.03);t.cores.push(A);const I=new Ms,_=new rt,G=new rt,T=new rt,R=new rt,q=new rt,W=new rt,C=new X0,F=new ge;for(let N=0;N<k.length;N+=9){I.a.fromArray(k,N),I.b.fromArray(k,N+3),I.c.fromArray(k,N+6),I.getNormal(_);const H=Math.floor(I.getArea()*(f?180:720)*n+l());for(let X=0;X<H;X++){G.lerpVectors(I.a,I.b,l()).lerp(I.c,1-Math.sqrt(l())),T.set(0,1,0),Math.abs(_.y)>.9&&T.set(1,0,0),T.cross(_).normalize().applyAxisAngle(_,l()*Math.PI);const ht=Re.smoothstep(G.y,u+.15,m),bt=l()<.1+.3*ht*(.4+_.y);F.setRGB(y(l,.045,.085),y(l,.13,.215),y(l,.03,.055)).multiplyScalar((.42+.42*ht+.12*c)*(.75+.5*Tu(G))),bt&&F.multiply(new ge(1.75,1.4,.95));for(const Dt of[-1,1]){R.copy(T).multiplyScalar(Dt).addScaledVector(_,y(l,.18,.75)),R.y+=y(l,-.45,.2)*(1-Math.abs(_.y)),R.normalize(),q.crossVectors(R,_).normalize().applyAxisAngle(R,y(l,-.6,.6)),C.makeBasis(q,R,W.crossVectors(q,R));const Pt=y(l,.045,.074)+y(l,.008,.032)*c;C.scale(W.set(Pt*1.15,Pt,Pt)).setPosition(G),t.hedge.add(C,F.clone().multiplyScalar(y(l,.8,1.2)))}}}for(let N=0;N<Math.abs(Tr(v))*26*n;N++){const H=Math.floor(l()*h),X=S(x-1,H),[ht,bt]=jr(v,H),Dt=y(l,-.05,.5),Pt=y(l,.03,.11);for(let Nt=0;Nt<5;Nt++)o(t.hedge,X.x-ht*Dt,X.y+Pt*Nt/5,X.z-bt*Dt,y(l,-.9,.9),Nt*2.4+N,y(l,-.7,.7),y(l,.035,.06),new ge(.1,.2,.05).multiplyScalar(y(l,.6,1.1)))}const B=ju(v,-.22);for(let N=0;N<h;N+=2){const[H,X]=B[N],[ht,bt]=v[(N+1)%h];e(H+y(l,-.04,.04),u-.12,X+y(l,-.04,.04),(H+ht)/2,u+y(l,.1,.24),(X+bt)/2,y(l,.008,.017),.005)}if(f)return;const V=Math.round(Tr(v)*(g?1:-1)*1.6);for(let N=0;N<V;N++){const H=Math.floor(l()*h),X=l()<.6,ht=S(X?x-1:x-4,H),[bt,Dt]=jr(v,H),Pt=X?y(l,0,.35):-.03;for(let Nt=0;Nt<2;Nt++)o(t.flower,ht.x-bt*Pt,ht.y+(X?.035:0),ht.z-Dt*Pt,y(l,-.5,.5)+(X?-1.2:0),Math.atan2(bt,Dt),l()*6,y(l,.045,.062),new ge(.68,.018,.022))}}}const Tu=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),Tr=t=>t.reduce((o,[e,n],r)=>{const[s,a]=t[(r+1)%t.length];return o+e*a-s*n},0)/2;function jr(t,o){const[e,n]=t[(o+t.length-1)%t.length],[r,s]=t[(o+1)%t.length],a=Math.hypot(r-e,s-n)||1,d=Tr(t)>0?1:-1;return[(s-n)/a*d,-(r-e)/a*d]}const ju=(t,o)=>t.map(([e,n],r)=>{const[s,a]=jr(t,r);return[e+s*o,n+a*o]});function qu(t,o){for(let e=0;e<o;e++)t=t.flatMap(([n,r],s)=>{const[a,d]=t[(s+1)%t.length],i=Math.min(.25,.14/Math.hypot(a-n,d-r));return[[n+(a-n)*i,r+(d-r)*i],[a+(n-a)*i,d+(r-d)*i]]});return t}function Du(t,o){const e=t.map(([i,p],u)=>{const[m,l]=t[(u+1)%t.length];return Math.hypot(m-i,l-p)}),n=e.reduce((i,p)=>i+p,0),r=Math.round(n/o),s=[];let a=0,d=0;for(let i=0;i<r;i++){const p=i*n/r;for(;d+e[a]<p;)d+=e[a++];const u=(p-d)/e[a],[m,l]=t[a],[c,f]=t[(a+1)%t.length];s.push([m+(c-m)*u,l+(f-l)*u])}return s}const Wu=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.15,14.3]]].map(t=>t.map(([o,e])=>pt(qe,o,e))),Wh=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function Lu(t,o,e=!1){const r=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=r;const a=s.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,r);const d=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let p=1;p<d;p++)a.beginPath(),a.moveTo(p/d*512,0),a.lineTo(p/d*512,r),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=r*.06,a.strokeRect(r*.07,r*.07,512-r*.14,r-r*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(r*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,r*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,r);let p=0;for(const u of t.split(" ")){const m=u.length*34;a.fillStyle="#14181e",a.fillRect(p,15,m,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(u,p+m/2,50,m-6),p+=m+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const p=512/t.length;a.clearRect(0,0,512,r),a.font="bold "+Math.round(r*.81)+"px Georgia, serif",[...t].forEach((u,m)=>{u!==" "&&(a.fillStyle="#181923",a.fillRect(m*p+1,0,p-2,r),a.fillStyle="#fffced",a.fillText(u,(m+.5)*p,r*.54,p-5))})}const i=new Y1(s);return i.colorSpace=Ki,i.anisotropy=4,i}function mn(t,o=18){return new dc(t.map(([e,n])=>new D0(e,n)),o)}const rc=[-.57,-.834];function Ru(t,o,e){const n=(l,c,f,v,...h)=>{const x=new _o;x.name=l,x.position.set(c,cl(c,f),f);for(const b of h)b.castShadow=b.receiveShadow=!0,x.add(b);o.add(x),e.push({x:c,z:f,r:v})},r=go.bollards.find(l=>l.id==="np-bollard-east"),s=mn([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),a=mn([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(r.id,r.at[0]+.191,r.at[1],.12,new a0(s,t.ironGreen),new a0(a,t.ceramicWhite));const i=Wh.find(l=>l.id==="o13"),p=new He;for(let l=0;l<27;l++){const c=l*2*Math.PI/27,f=Math.sin(c),v=-Math.cos(c);p.seed=l/27,p.obox(.22*f,.22*v,-v,f,.039,.028,l%9===0?-.015:.16,.747)}const u=mn([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),m=mn([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",i.x+rc[0],i.z+rc[1],.24,new a0(p.build(),t.timberBench),new a0(u,t.ironBlack),new a0(m,t.steel))}function Cu(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new He,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),r=o.vertex([0,.009,0],[0,1,0],0,0);let s=[];for(const[i,p,u]of t){const m=u*Math.PI/180,l=Array.from({length:e},(c,f)=>{const v=2*Math.PI*f/e,h=Math.cos(v),x=Math.sin(v),b=h*i/1e3,M=x*i/1e3;return o.vertex([b,p/1e3,M],[h*Math.sin(m),Math.cos(m),x*Math.sin(m)],b,M)});for(let c=0;c<e;c++){const f=(c+1)%e;s.length?(o.tri(s[c],l[c],l[f]),o.tri(s[c],l[f],s[f])):o.tri(n,l[c],l[f])}s=l}for(let i=0;i<e;i++)o.tri(r,s[(i+1)%e],s[i]);const a=Ve({key:"elena-lawn-cover",surface:`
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
}`}),d=new a0(o.build(),a);return d.name="elena-lawn-cover",d.position.set(-154.68,.098,61.42),d.receiveShadow=!0,d}function Fu(t,o){const e=(u,m,l=t.painted)=>{const c=go.furniture.find(v=>v.id===u),f=new a0(m.build(),l);f.name=u+(l===t.painted?"":"-canopy"),f.rotation.y=(c.turn??0)*Math.PI/180,f.position.set(c.at[0],Zn,c.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function n(u,m,l,c,f=!1){const v=l+c*.21;for(const h of[m-.21,m+.21]){for(const x of[v,l-c*.21])u.box(h-.015,0,x-.015,h+.015,x===v?.85:f?.62:.42,x+.015);f&&u.box(h-.02,.62,l-.23,h+.02,.66,l+.23)}u.box(m-.23,.42,l-.23,m+.23,.46,l+.23);for(let h=0;h<4;h++){const x=.515+.097*h;u.box(m-.225,x,v-.016,m+.225,x+.072,v+.016)}}const r=new He,s=new He;r.box(-.9,.725,-.45,.9,.755,.45);for(const u of[-1,1]){for(const m of[-.84,.84])r.box(m-.02,0,u*.39-.02,m+.02,.725,u*.39+.02);for(const m of[-.55,0,.55])n(r,m,u*.75,u)}n(s,0,0,1,!0),e("np-patio-dining-a",r),e("np-patio-armchair",s);const a=new He,d=new He;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const i=.79;for(let u=0;u<4;u++){const m=u*Math.PI/2,l=Math.cos(m),c=Math.sin(m),f=(v,h,x)=>[v*l-x*c,h,v*c+x*l];d.quad(f(-i,2.33,i),f(i,2.33,i),f(.03,2.77,.03),f(-.03,2.77,.03)),d.quad(f(-i,2.24,i),f(i,2.24,i),f(i,2.33,i),f(-i,2.33,i))}e("np-patio-parasol",a);const p=Ve({key:"np-patio-canvas",params:{side:qo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",d,p)}function Nu(t,o){const e=new _o;e.name="props";const n=[],r=[];for(const M of o.signs){const S=M.h??(M.text.length<=3?.18:.22),k=new Cr(M.w,S),z=Qr(Lu(M.text,M.w,M.darkTiles),new ge(.8,.8,.76),"sign-"+M.text.replace(/\s/g,"")),g=new a0(k,z);g.position.set(M.x+M.nx*.012,M.y,M.z+M.nz*.012),g.lookAt(M.x+M.nx,M.y,M.z+M.nz),e.add(g)}const s=mn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=mn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),d=mn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),i=mn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),p=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],u=mn(p,32),m=u.getIndex().array,l=(p.length-1)*6,c=[],f=[];for(let M=0;M<m.length;M+=l){const S=M+l;c.push(...m.subarray(M,S-6)),f.push(...m.subarray(S-6,S))}u.setIndex(c.concat(f)),u.clearGroups(),u.addGroup(0,c.length,0),u.addGroup(c.length,f.length,1);const v=Ve({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${$e.toFixed(4)};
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
    }`}),h=(M,S,k,z,g="none",w=!1,P=0)=>{const A=P?new a0(u,[v,t.soil]):new a0(w?d:z?s:a,w?t.ceramicBlue:t.pot);P&&!z&&A.scale.set(.66,.64,.66),A.position.set(M,S+(P?.012*(z?1:.7):.03),k);const E=new a0(i,P?v:t.pot);E.position.set(M,S,k),E.scale.setScalar(z?1:.7),E.receiveShadow=!0,e.add(E),A.rotation.y=M*3.1,A.castShadow=!0,A.receiveShadow=!0,e.add(A);const j=z?.5:w?.55:.31;n.push({x:M,y:S+j+(P&&z?.47-P*.055:z?.45:.26),z:k,r:P&&z?.46:z?.48:.28,n:z?520:180,flower:g,hall:!!P}),r.push({x:M,z:k,r:z?.38:.25})};for(const M of[-1,1]){const[S,k]=pt(ke,8.25,M);h(S,$e,k,!0,"none",!1,M)}const x=new He,b=new He;for(const[M,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,z]=pt(ke,M,S),g=(w,P,A,E,j,I,_)=>{const[G,T]=pt(ke,M+P,S+A);w.obox(G,T,ke.ax,ke.az,E,j,$e+I,$e+_)};g(x,0,0,.677,.395,0,.255),g(b,0,0,.636,.357,.255,.292);for(const w of[-1,1])g(x,w*.33,0,.04,.42,.255,.314),g(x,0,w*.19,.62,.04,.255,.314);r.push({x:k,z,r:.25}),n.push({x:k,y:$e+.57,z,r:.28,n:180,flower:"none",hall:!0});for(let w=0;w<3;w++){const[P,A]=pt(ke,M+.24*w,S);n.push({x:P,y:$e+.81+w*.23+(S>0?.12:0),z:A,r:.34+.03*w,n:235,hall:!0})}}for(const M of[new a0(x.build(),t.painted),new a0(b.build(),t.soil)])M.castShadow=M.receiveShadow=!0,M.name="elena-hedge-bed",e.add(M);for(const[M,S,k]of[[1.78,-W0+.35,!0],[1.68,W0-.35,!0],[5.6,-W0+.3,!1]]){const[z,g]=pt(uo,M,S);h(z,y0,g,k,"none",!k)}for(const M of[-1,1]){const[S,k]=pt(J0,rs-1.72,M*.86);h(S,y0,k,!1,"red")}h(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),h(-146,0,47.6,!1,"red");{const M=new He,[S,k]=pt(uo,5.75,W0-.28),z=uo.ax,g=uo.az;for(let P=-2;P<=2;P++)M.obox(S+uo.cx*P*.082,k+uo.cz*P*.082,z,g,1.5,.074,.42,.46);for(const P of[.55,.67,.79])M.obox(S+uo.cx*.17,k+uo.cz*.17,z,g,1.5,.045,P,P+.105);for(const P of[-.65,.65])M.obox(S+z*P,k+g*P,z,g,.06,.4,0,.42),M.obox(S+z*P+uo.cx*.17,k+g*P+uo.cz*.17,z,g,.05,.05,.42,.9);const w=new a0(M.build().translate(0,y0,0),t.timberBench);w.castShadow=!0,w.receiveShadow=!0,e.add(w),r.push({x:S+z*.5,z:k+g*.5,r:.35},{x:S-z*.5,z:k-g*.5,r:.35})}return Fu(t,e),e.add(Cu()),Ru(t,e,r),{group:e,balls:n,obstacles:r}}class eo{constructor(o,e,n=!0){Se(this,"mats",[]);Se(this,"cols",[]);Se(this,"clipped");this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new Zi(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,n){var s;const r=[];if(e){const a=new Map;for(let d=0;d<this.mats.length;d++){if((s=this.clipped)!=null&&s.has(this.mats[d]))continue;const i=this.mats[d].elements,p=Math.floor(i[12]/e)+","+Math.floor(i[14]/e);let u=a.get(p);u||a.set(p,u=[]),u.push(d)}for(const d of a.values()){const i=this.geo.clone();i.setAttribute("aSeed",new L2(Float32Array.from(d,m=>m+1),1));const p=new eo(i,this.mat,this.cast);for(const m of d)p.mats.push(this.mats[m]),p.cols.push(this.cols[m]);i.computeBoundingSphere(),i.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const u=p.build(o);n&&Vu(u,n),r.push(u)}}else{const a=this.build(o);a&&r.push(a)}return r}}const l1=new X0,Hn=new Fd;function Vu(t,o){const e=t.geometry,n=e.index.count;e.setIndex([...e.index.array,...o]);const r=()=>e.setDrawRange(0,n);r(),t.onBeforeShadow=r,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const s=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const d=new rt;t.onBeforeRender=(i,p,u)=>{if(l1.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),Hn.setFromProjectionMatrix(l1),!Hn.intersectsBox(s)){t.count=0;return}const m=t.boundingSphere;d.setFromMatrixPosition(u.matrixWorld),d.distanceToSquared(m.center)>(m.radius+4.5)**2?e.setDrawRange(n,o.length):r()}}function Bu(t){const o=new Map,e=new Al,n=new rt;for(const s of t){e.setFromBufferAttribute(s.getAttribute("position")),e.getCenter(n);const a=Math.floor(n.x/4),d=Math.floor(n.z/4),p=4*(Math.floor(a/2)*1024+Math.floor(d/2))+2*(a&1)+(d&1);let u=o.get(p);u||(u={box:new Al,pieces:[]},o.set(p,u)),u.box.union(e),u.pieces.push(s)}t.length=0;let r=0;return[...o.keys()].sort((s,a)=>s-a).map(s=>{const{box:a,pieces:d}=o.get(s),i=r;for(const p of d)t.push(p),r+=(p.index??p.getAttribute("position")).count;return{start:i,end:r,box:a.expandByScalar(.001)}})}function $u(t,o){const e=t.geometry,n=()=>e.setDrawRange(0,e.index.count);n(),t.onBeforeShadow=n,t.onAfterRender=n,t.onBeforeRender=(r,s,a)=>{l1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(t.matrixWorld),Hn.setFromProjectionMatrix(l1);let d=0,i=o.length-1;for(;d<=i&&!Hn.intersectsBox(o[d].box);)d++;if(d>i){e.setDrawRange(0,0);return}for(;i>d&&!Hn.intersectsBox(o[i].box);)i--;const p=o[d].start;e.setDrawRange(p,o[i].end-p)}}function Uu(t,o,e){const n=t.geometry,r=n.index.count,s=n.getAttribute("position").array,a=(u,m)=>{const l=new mo;return l.setAttribute("position",new Fr(s.subarray(u,m),3)),l.computeBoundingSphere(),l.boundingSphere},d=a(0,o*3),i=a(o*3,s.length),p=()=>n.setDrawRange(0,r);p(),t.onBeforeShadow=p,t.onAfterRender=p,t.onBeforeRender=(u,m,l)=>{l1.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(t.matrixWorld),Hn.setFromProjectionMatrix(l1);const c=Hn.intersectsSphere(d)?0:e,f=Hn.intersectsSphere(i)?r:e;n.setDrawRange(c,f-c)}}function Mr(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],r=[];for(const[d,i]of o)e.push(d,i,-Math.abs(d)*.35),n.push(d/t+.5,i),r.push(0,0,1);const s=[];for(let d=1;d<o.length-1;d++)s.push(0,d,d+1);const a=new mo;return a.setAttribute("position",new G0(e,3)),a.setAttribute("normal",new G0(r,3)),a.setAttribute("uv",new G0(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function fi(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],r=[];for(const[d,i]of e)n.push(d,i,-Math.abs(d)*o-i*i*.12),r.push(d/t+.5,i);const s=[];for(let d=1;d<e.length-1;d++)s.push(0,d,d+1);const a=new mo;return a.setAttribute("position",new G0(n,3)),a.setAttribute("uv",new G0(r,2)),a.setIndex(s),a.computeVertexNormals(),a}function Ou(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[s,[a,d,i]]of n.entries())for(let p=0;p<=6;p++){const u=p/3-1,m=d*u+a*.19,l=a*(1-.15*u*u*a+.019*Math.sin(8*u)*a),c=i+a*(.066*u+.085*u*u+.033*Math.cos(9*u)*a);if(t.push(Math.cos(m)*l,c,Math.sin(m)*l),o.push(p/6,a),s&&p){const f=s*7+p;e.push(f-8,f-7,f,f-8,f,f-1)}}const r=new mo;return r.setAttribute("position",new G0(t,3)),r.setAttribute("uv",new G0(o,2)),r.setIndex(e),r.computeVertexNormals(),r}function pi(t=3){const o=[],e=[],n=[];for(let s=0;s<t;s++){const a=s/t*Math.PI*2,d=o.length/3,i=[[0,0,0]];for(let p=0;p<=6;p++){const u=(p/6-.5)*1.6,m=1-Math.abs(u)*.3,l=a+u*.55;i.push([Math.cos(l)*m,Math.sin(l)*m,.25+Math.abs(u)*.1])}for(const p of i)o.push(p[0],p[2],p[1]),e.push(.5+p[0]*.5,.5+p[1]*.5);for(let p=1;p<i.length-1;p++)n.push(d,d+p,d+p+1)}const r=new mo;return r.setAttribute("position",new G0(o,3)),r.setAttribute("uv",new G0(e,2)),r.setIndex(n),r.computeVertexNormals(),r}function Hu(t=22,o=.75){const e=[],n=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let i=0;i<t;i++){const p=(i/(t-1)-.5)*Math.PI*1.25,u=Math.sin(p),m=Math.cos(p),l=o*(.94+.06*Math.cos(8.4*i)),c=e.length/3,f=h=>-h*h*(.14+.04*Math.sin(4*i))*(.6+Math.abs(p)),v=4;for(let h=0;h<=v;h++){const x=h/v,b=x*l,M=[.003,.021,.018,.014,.004][h],S=u*b,k=.55+m*b,z=f(x)+Math.abs(u)*.05*x;e.push(S-m*M,k+u*M,z,S,k,z+M*.52,S+m*M,k-u*M,z-M*.15),n.push(0,x,.5,x,1,x)}for(let h=0;h<v;h++)for(let x=0;x<2;x++){const b=c+h*3+x;r.push(b,b+1,b+4,b,b+4,b+3)}}const d=new mo;return d.setAttribute("position",new G0(e,3)),d.setAttribute("uv",new G0(n,2)),d.setIndex(r),d.computeVertexNormals(),d}function Yu(t=2.6,o=34){const e=[],n=[],r=[],s=p=>new rt(0,t*(.42*Math.sin(p*Math.PI*.62)-.3*p*p),-p*t),a=p=>s(Math.min(1,p+.01)).sub(s(Math.max(0,p-.01))).normalize();{const u=e.length/3;for(let m=0;m<=14;m++){const l=m/14,c=s(l),f=.035*(1-l*.8);e.push(c.x-f,c.y+.01,c.z,c.x+f,c.y+.01,c.z),n.push(.45,l,.55,l)}for(let m=0;m<14;m++){const l=u+m*2;r.push(l,l+1,l+3,l,l+3,l+2)}}const d=new rt(0,1,0);for(let p=0;p<o;p++){const u=.1+p/o*.88,m=s(u),l=a(u);for(const c of[-1,1]){const f=(.7*Math.sin(Math.min(1,u*1.05+.08)*Math.PI)+.14)*(.9+.2*((p*7+(c>0?3:0))%5)/5),v=new rt(c*.78,.3-u*.35,0).addScaledVector(l,.5).normalize(),h=e.length/3,x=3;for(let b=0;b<=x;b++){const M=b/x,S=m.clone().addScaledVector(v,f*M).addScaledVector(d,-.22*f*M*M),k=.042*(1-M*.75);e.push(S.x-l.x*k,S.y-l.y*k,S.z-l.z*k,S.x+l.x*k,S.y+l.y*k+.004,S.z+l.z*k),n.push(0,M,1,M)}for(let b=0;b<x;b++){const M=h+b*2;r.push(M,M+1,M+3,M,M+3,M+2)}}}const i=new mo;return i.setAttribute("position",new G0(e,3)),i.setAttribute("uv",new G0(n,2)),i.setIndex(r),i.computeVertexNormals(),i}function Xu(){const t=[],o=[],e=[],n=a=>new rt(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),r=new rt(0,1,0);for(let a=0;a<6;a++){const d=a===5?.12:a%2?1:-1,i=n(.12+a*.176),p=new rt(d*.85,.12,a===5?-1:-.55).normalize(),u=.3-.012*a,m=new rt().crossVectors(p,r).normalize();for(let l=0;l<6;l++){const c=(l+1)/6,f=i.clone().addScaledVector(p,u*c).addScaledVector(r,-.17*c*c),v=.098*(1-.45*Math.abs(c-.45));for(const h of[-1,1]){const x=m.clone().multiplyScalar(h).addScaledVector(p,.35).addScaledVector(r,-.22).normalize(),b=p.clone().multiplyScalar(v*.24),M=t.length/3,S=f.clone().addScaledVector(x,v*.5),k=f.clone().addScaledVector(x,v);for(const z of[f,S.clone().add(b),k,S.clone().sub(b)])t.push(z.x,z.y,z.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(M,M+1,M+2,M,M+2,M+3)}}}const s=new mo;return s.setAttribute("position",new G0(t,3)),s.setAttribute("uv",new G0(o,2)),s.setIndex(e),s.computeVertexNormals(),s}const ro=new X0,Jo=new _s,$o=new Rr,To=new rt,co=new rt;function ye(t,o,e,n,r,s,a,d,i){$o.set(r,s,a,"YXZ"),Jo.setFromEuler($o),To.set(o,e,n),co.set(d,d,d),ro.compose(To,Jo,co),t.add(ro,i)}function Ke(t,o=0){return o===1?new ge(y(t,.04,.075),y(t,.12,.2),y(t,.03,.055)):o===2?new ge(y(t,.09,.15),y(t,.18,.27),y(t,.045,.08)):new ge(y(t,.05,.11),y(t,.15,.27),y(t,.03,.065))}function Lo(t){return new ge(y(t,.55,.78),y(t,.015,.05),y(t,.2,.36))}function Zu(t,o,e,n,r=[]){var yl,Ml;const s=new _o;s.name="foliage";const a=Yt(20261212),d=new eo(Mr(),t.leaves),i=new eo(Mr(.55),t.leaves),p=new eo(Mr(.7),t.leaves),u=new eo(pi(3),t.bracts),m=new eo(pi(5),t.bracts,!1),l=new eo(Hu(),t.fronds),c=new eo(Yu(),t.fronds),f=new eo(fi(.16),t.fronds),v=new eo(Xu(),t.leaves),h=new eo(fi(.05,.2),t.leaves,!1),x=[],b=[],M=new eo(pi(3),t.bracts,!1),S=new eo(Mr(.5),t.bark,!1),k=new eo(fi(.035,.15),t.leaves,!0),z=Yt(4242),g=new He,w=[],P=[],A=[],E=[],j=[],I=[],_=Math.max(.3,e),G=_===.5;if(G)for(const D of[t.fronds,t.bark])D.defines={...D.defines,GATE_PLANT_AO:1};const T=(D,L,Z,J,K,nt,$,U,Q=w)=>{const Y=Math.hypot(J-D,K-L,nt-Z),ct=new Ro(U,$,Y,7,1,!0);ct.translate(0,Y/2,0);const ft=new rt(J-D,K-L,nt-Z).normalize();ct.applyQuaternion(new _s().setFromUnitVectors(new rt(0,1,0),ft)),ct.translate(D,L,Z),Q.push(ct)},R=(D,L)=>.055*Math.sin(18*D.x+13*D.y+22*D.z+L),q=(D,L,Z,J,K)=>{const nt=new ks(J,J>.3?2:1),$=nt.getAttribute("position");for(let U=0;U<$.count;U++){const Q=new rt().fromBufferAttribute($,U),Y=1+R(Q,D);$.setXYZ(U,Q.x*Y,Q.y*Y*K,Q.z*Y)}nt.translate(D,L,Z),x.push(nt)},W=(D,L,Z,J,K,nt,$=d,U=.09,Q,Y=a)=>{q(D,L,Z,J*.94,.85);const ct=Math.round(K*_);for(let ft=0;ft<ct;ft++){const at=Y()*2-1,tt=Y()*Math.PI*2,O=J*(.79+.14*Math.cbrt(Y())),ot=Math.sqrt(1-at*at)*Math.cos(tt),it=Math.sqrt(1-at*at)*Math.sin(tt),lt=D+ot*O,st=L+at*O*.85,dt=Z+it*O;if(!(st<.02))if(Q&&Y()<Q.frac)ye(Q.sc,lt,st,dt,Y()*6,Y()*6,Y()*6,Q.size*y(Y,.7,1.3),Q.col());else{const gt=Math.atan2(ot,it);ye($,lt,st,dt,Math.acos(Math.max(-1,Math.min(1,at)))+y(Y,-.5,.5),gt+y(Y,-.6,.6),y(Y,-.6,.6),U*y(Y,.75,1.25),Ke(Y,nt))}}};for(const D of r){const L=D.hall||D.retired?ts([d.mats,d.cols,m.mats,m.cols,x]):void 0;W(D.x,D.y,D.z,D.r,Math.round(D.n*1.6),1,d,.092,D.flower==="red"?{col:()=>new ge(.72,y(a,.01,.05),.03),frac:.14,sc:m,size:.032}:void 0),L==null||L()}const C=Yt(2520),F=(D,L,Z,J,K,nt,$,U)=>{const Q=$e+(J+Z)/2,[Y,ct]=pt(ke,D,L),ft=$e+Z+.04;T(Y,$e+(D===8.25?.43:.28),ct,Y,ft,ct,.029,.019);for(const lt of[-1,1]){const[st,dt]=pt(ke,D+K*lt*.45,L+nt*lt*.4);T(Y,ft,ct,st,Q,dt,.017,.007)}const at=new ks(1,4),tt=at.getAttribute("position"),O=lt=>Math.sign(lt)*Math.pow(Math.abs(lt),D===8.25?.72:.51);for(let lt=0;lt<tt.count;lt++){const st=tt.getX(lt),dt=tt.getY(lt),gt=tt.getZ(lt),vt=Math.sin(st*7+dt*6+gt*5+D*L),xt=D===8.25?1+.095*vt+.075*Math.cos(10*gt-5*st+L)+.08*dt:1+.047*vt,[Tt,At]=pt(ke,D+O(st)*K*xt,L+$*dt+O(gt)*nt*xt*(.94+.1*dt));tt.setXYZ(lt,Tt,Q+(O(dt)*xt+$*gt*2)*(J-Z)/2,At)}at.computeVertexNormals(),x.push(at);const ot=new rt,it=new rt;for(let lt=0;lt<U*_;lt++){const st=Math.floor(C()*tt.count/3)*3;ot.fromBufferAttribute(tt,st).lerp(it.fromBufferAttribute(tt,st+1),C()),ot.lerp(it.fromBufferAttribute(tt,st+2),C()**2);const dt=Math.atan2(ot.x-Y,ot.z-ct)+y(C,-.85,.85),gt=Math.PI/2-(ot.y-Q)*1.8+y(C,-.7,.7),vt=Re.smoothstep((ot.y-Q)/(J-Z),.11,.46),xt=Ke(C,1).multiplyScalar(y(C,.55,1.22)+(ot.y-Q)*.45);D===8.25&&xt.multiplyScalar(.57+.23*vt),xt.multiply(new ge(.71+1.85*vt,.77+1.21*vt,.78+.24*vt)),ye(d,ot.x,ot.y,ot.z,gt,dt,C()*6.28,y(C,.055,lt%9===0?.19:.12),xt)}};F(8.25,-1,.49,1.36,.41,.42,-.065,1450),F(8.25,1,.47,1.16,.42,.47,.087,1450),F(9.55,-.91,.34,1.22,.72,.31,-.02,1300),F(10.08,.92,.35,1.37,.73,.37,.02,1550),F(11.15,-.93,.35,1.36,.73,.3,.015,1300),F(11.55,.94,.35,1.48,.68,.36,-.03,1500),Gu(i,_,x,T);const B=Yt(2202),[V,N]=pt(ke,9.66,-.94),H=$e+1.99,[X,ht]=pt(ke,9.636,-.93);T(X,$e+.28,ht,V,H,N,.055,.034);const bt=new Cr(1,1,1,9),Dt=bt.getAttribute("position");for(let D=0;D<Dt.count;D++){const L=Math.floor(D/2)/9;Dt.setXYZ(D,Dt.getX(D)*.043*(1-L**3),.26*L-1.06*L*L,.45*(1-(1-L)**2))}bt.computeVertexNormals();const Pt=new eo(bt,t.fronds),Nt=Yt(2519);for(let D=0;D<86;D++){const L=D%5===0,Z=L?y(Nt,-1.65,-1.16):y(Nt,-.41,.18),J=D*2.4,K=y(Nt,-.42,.42),nt=L?y(Nt,.39,.69):y(Nt,.7,1.14),U=-(ke.cx*Math.sin(J)+ke.cz*Math.cos(J))*(.45*Math.cos(Z)-.8*Math.sin(Z)),Q=(Q0.hw-.97)/Math.max(.01,U);ye(Pt,V,H,N,Z,J,K,Math.min(nt,Q),Ke(Nt,2).multiplyScalar(y(Nt,.32,1.02)))}for(let D=0;D<290;D++)B();for(const D of[-1,1]){const[L,Z]=pt(ke,D<0?11.15:11.55,D*.94),J=$e+2.44;T(L,$e+.25,Z,L,J,Z,.046,.025);for(let K=0;K<8;K++){const nt=K===0,$=y(B,10,12.8),U=D*y(B,.23,1),Q=y(B,3.24,3.61),[Y,ct]=nt?pt(ke,D<0?10.48:11.06,D<0?-.17:.09):pt(ke,$,U),ft=nt?D<0?3.5:3.38:Q;T(L,J,Z,Y,ft,ct,.021,.006),W(Y,ft,ct,y(B,.24,.43),240,2,d,.12,{col:()=>Lo(B),frac:.027,sc:u,size:.054},B)}}const Wt=Yt(2521);for(const D of[-1,1]){const[L,Z]=pt(ke,D<0?11.15:11.55,D*.94),[J,K]=pt(ke,D<0?10.35:10.83,D*.17),nt=$e+2.75;T(L,$e+2.44,Z,J,nt,K,.018,.009);for(let $=0;$<7;$++){const U=.22+.13*$,Q=[L+(J-L)*U,nt-.31*(1-U),Z+(K-Z)*U],Y=D<0?10.5:11,[ct,ft]=pt(ke,Y+y(Wt,-.32,.32),D*(.64-.79*U+y(Wt,-.14,.14))),at=y(Wt,2.82,3.13);T(...Q,ct,at,ft,.008,.002);for(let tt=0;tt<56*_;tt++){const O=y(Wt,.18,1);ye(d,Q[0]+O*(ct-Q[0]),Q[1]+O*(at-Q[1]),Q[2]+O*(ft-Q[2]),y(Wt,.3,2.95),tt*2.4,Wt()*6.28,y(Wt,.068,.145),Ke(Wt,2).multiplyScalar(y(Wt,.7,1.65)))}}}for(const D of[-1,1]){const L=So.a0+(D<0?1.7:1.1),[Z,J]=pt(ke,L,D*(So.path+.14)),K=$e+.49;T(Z,$e,J,Z,K,J,.032,.019);for(let nt=0;nt<5;nt++){const[$,U]=pt(ke,L+y(B,-.35,.35),D*y(B,.5,1.02)),Q=K+y(B,.08,D<0?.86:.49);T(Z,K,J,$,Q,U,.014,.005),W($,Q,U,y(B,.18,.32),118,2,d,.115,void 0,B)}}const Ht=Yt(3164),{from:fe,to:qt}=lo.lane,he=s0(qt,[qt[0]-fe[0],qt[1]-fe[1]]),be=s0(fe,[qt[0]-fe[0],qt[1]-fe[1]]),ae=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Ut=[];for(const[D,[L,Z,J,K]]of ae.entries()){const[nt,$]=pt(he,-L,Z),U=J+y(Ht,-.04,.04);T(nt,0,$,nt,U,$,.078,.055);const Q=D===1||D===3;if(Q){Ut.push(new rt(nt,U,$));const Y=new Sl(.055,7,-Math.PI/2);w.push(Y.rotateX(-Math.PI/2).translate(nt,U,$))}for(let Y=0;Y<19;Y++){const ct=(Y<6?.15:.66)+Ht()*.61,ft=K*y(Ht,.64,1.04),at=Ke(Ht,2);Q&&at.multiplyScalar(Y<6?.71:.52),ye(l,nt,U,$,-ct,2.4*Y+D,.19*Math.sin(3*D+Y),ft,at)}}const Ge=Yt(28002967);for(const{x:D,y:L,z:Z}of Ut){const J=Ge()*Math.PI*2;for(let K=0;K<24;K++){const nt=K/23,$=1.07+1.43*nt+y(Ge,-.18,.18),U=J+2.4*K+y(Ge,-.24,.24),Q=y(Ge,-.5,.5),Y=y(Ge,.33,.435),ct=Ke(Ge,2).multiplyScalar(y(Ge,.37,.65));ct.r*=1+.37*nt,ye(l,D,L,Z,-$,U,Q,Y,ct)}}const ie=2*tc.length*3*32;for(let D=0;D<ie*5;D++)Ht();const oe=new Float32Array(f.geo.getAttribute("position").count);f.geo.setAttribute("aSeed",new Fr(oe.fill(384),1));const Ie=Il.trees[0],[De,we]=Ie.point,re=ts([d.mats,d.cols,x]);W(De,1.65,we,.65,820,1,d,.08),re(),j.push({x:De,z:we,r:.14});const Qt=(D=!1)=>ts([...[d,i,p,u,m,l,c,f,h,M,S,k].flatMap(L=>[L.mats,L.cols]),...D?[]:[j,I],x,b,w,A,E,g.idx]),et=s0(O0.origin,O0.along),zt=o.beds;let mt=!1,Et=!1;for(let D=0;D<zt.length;D++){const L=zt[D];if(L.width<.3)continue;const[Z,J]=ve(wo,L.x,L.z),K=Z>.7&&Z<2.2&&J<0&&J>-1.55,[nt,$]=ve(ke,L.x,L.z),U=L.lane==="elena-north"&&(Math.abs(nt+2.86)<.12&&Math.abs($)<2.42||L.nx<0&&Math.abs(L.s-23.85)<.1),[Q,Y]=ve(et,L.x,L.z),ct=L.lane==="cervantes"&&Math.abs(Q-.72)<.1&&Math.abs(Y+.6)<.1,ft=L.lane==="cervantes"&&Math.abs(Q+1.08)<.1&&Math.abs(Y+.6)<.1,at=Math.abs(J+1.643)<.04,tt=L.lane==="cervantes"&&Math.abs(Z-1.44)<.04&&(at||Math.abs(J+2.243)<.04),[O,ot]=ve(p0,L.x,L.z),it=L.lane==="cervantes"&&O>-6.71&&O<-4.59&&Math.abs(ot-1.397)<.01;it&&(mt=!0);const lt=L.lane==="cervantes"&&O>-7.31&&O<-3.98&&Math.abs(ot+1.403)<.01;lt&&(Et=!0);const st=it||lt?ts([x,d.mats,d.cols,p.mats,p.cols,m.mats,m.cols,f.mats,f.cols]):tt?ts([x,d.mats,d.cols,m.mats,m.cols]):ct||ft?ts([x,b,d.mats,d.cols,m.mats,m.cols]):U?Qt(!0):L.lane==="cervantes"&&(K||yi(L.x,L.z))?Qt():void 0,gt=L.lane==="cervantes"&&Math.abs(Y+.6)<.1&&Q>-1.8&&Q<-1.4?ts([x,b,d.mats,d.cols,m.mats,m.cols]):void 0,xt=L.lane==="elena-north"&&L.nx<0&&L.s>25&&L.s<27?{cores:x.length,soil:b.length,batches:[d,i,p,f,m,k].map(yt=>({batch:yt,first:yt.mats.length}))}:void 0,Tt=zt[D-1];Tt&&Tt.lane===L.lane&&Math.hypot(Tt.x-L.x,Tt.z-L.z)<.9;const At=Math.floor(L.s/6.5)+(L.nx>0?100:0),ut=Yt(At*7919+L.lane.length*31)(),jt=L.width;{const yt=Math.min(.42,jt*.55),kt=[new ge(.85,.8,.72),new ge(.75,.22,.42),new ge(.45,.3,.75),new ge(.9,.55,.08)][Math.floor(Yt(At*31+7)()*4)];jt>.8&&D%3===1&&W(L.x,.45,L.z,Math.min(.5,jt*.4),180,0,d,.08),W(L.x,.18,L.z,yt,150,0,d,.07,{col:()=>kt.clone().multiplyScalar(y(a,.8,1.1)),frac:.16,sc:m,size:.026})}{const yt=L.lane==="garden"?$e:0,kt=-L.nz,St=L.nx;if(D%2===0&&jt>.35){const Ct=new fa(1,12,6,0,Math.PI*2,0,Math.PI/2);Ct.scale(Math.min(.6,jt*.6),.2+.06*z(),.45),Ct.rotateY(Math.atan2(L.nx,L.nz)),Ct.translate(L.x,yt+.08,L.z),b.push(Ct);const Ft=Yt(D*977+At)();if(Ft<.5){const Ot=Math.min(.62,jt*.5)*y(z,.85,1.15);if(W(L.x,yt+.14+Ot*.75,L.z,Ot,560,0,d,.095,z()<.35?{col:()=>new ge(.9,.86,.8),frac:.06,sc:m,size:.02}:void 0,z),L.lane==="elena-north"&&L.nx<0&&Math.abs(L.s-29.25)<.1){const ne=Yt(2461),le=new rt(0,1,0);for(let Ae=0;Ae<Math.round(560*Math.sqrt(_));Ae++){const Be=y(ne,-.63,1),Ne=ne()*Math.PI*2,Ee=Math.sqrt(1-Be*Be),Fe=new rt(Ee*Math.cos(Ne),Be,Ee*Math.sin(Ne)),Xe=Fe.clone().multiplyScalar(.94*Ot);Xe.multiplyScalar(.94+R(Xe,L.x));const i0=new rt(L.x+Xe.x,yt+.14+Ot*.75+.85*Xe.y,L.z+Xe.z);for(let m0=0;m0<4;m0++){const l0=Ne+2.4*m0,w0=Fe.clone().add(new rt(.71*Math.cos(l0),y(ne,-.28,.68),.71*Math.sin(l0))).normalize();Jo.setFromUnitVectors(le,w0).multiply(new _s().setFromAxisAngle(le,ne()*Math.PI)),co.setScalar(y(ne,.082,.132)),i.add(ro.compose(i0,Jo,co),Ke(ne,1).multiplyScalar(y(ne,.72,1.62)))}}}}else if(Ft<.72){const Ot=Ft>.56,ne=Math.round(120*_);for(let le=0;le<ne;le++){const Ae=z()*Math.PI*2,Be=Math.sqrt(z())*Math.min(.32,jt*.4),Ne=L.x+Math.cos(Ae)*Be,Ee=L.z+Math.sin(Ae)*Be,Fe=y(z,.5,.9)*(1-Be*.8),Xe=new ge(y(z,.12,.2),y(z,.2,.28),y(z,.12,.18));ye(k,Ne,yt+.1,Ee,y(z,-.35,.35)+(Be>.2?.2:0),z()*6.3,y(z,-.3,.3),Fe,Xe),Ot&&z()<.45&&ye(m,Ne+y(z,-.03,.03),yt+.1+Fe*.95,Ee+y(z,-.03,.03),z()*6,z()*6,z()*6,.022,new ge(y(z,.32,.42),y(z,.2,.26),y(z,.62,.78)))}}else{for(let ne=0;ne<16;ne++){const le=ne/16*Math.PI*2+z()*.3,Ae=ne<5?y(z,.15,.4):y(z,.6,1.15),Be=new ge(y(z,.17,.22),y(z,.26,.32),y(z,.22,.27));ye(f,L.x,yt+.16,L.z,-Ae,le,0,y(z,.75,1),Be)}j.push({x:L.x,z:L.z,r:.3})}}const It=Math.round(y(z,2,6)*_);for(let Ct=0;Ct<It;Ct++){const Ft=jt/2+.16+Math.pow(z(),2)*.4,Ot=y(z,-.35,.35),ne=L.x-L.nx*Ft+kt*Ot,le=L.z-L.nz*Ft+St*Ot;z()<.7?ye(M,ne,yt+.004,le,-Math.PI/2+y(z,-.2,.2),z()*6.3,0,y(z,.025,.04),Lo(z)):ye(S,ne,yt+.006,le,-Math.PI/2+y(z,-.25,.25),z()*6.3,0,y(z,.05,.08),new ge(y(z,.45,.6),y(z,.3,.4),y(z,.12,.18)))}}if(ut<.2){const yt=.75+.35*Yt(At*13)(),kt=new Qo(.62,yt,Math.min(jt,.95)*.9);kt.lookAt(new rt(L.nx,0,L.nz)),kt.translate(L.x,yt/2,L.z),x.push(kt);const St=340;for(let It=0;It<St*_;It++){const Ct=a(),Ft=y(a,-.3,.3),Ot=Math.min(jt,.95)*.45,ne=Ct<.35?y(a,-Ot,Ot):(Ct<.7?-1:1)*(Ot-.002),le=L.x-L.nz*Ft+L.nx*ne,Ae=L.z+L.nx*Ft+L.nz*ne,Be=Ct<.35?yt-.002:y(a,.05,yt);ye(i,le,Be,Ae,y(a,-1.5,1.5),a()*6.3,y(a,-1,1),.065*y(a,.8,1.2),Ke(a,1))}}else if(ut<.62){if(D%2===0){const yt=Math.min(.55,jt*.55),kt=ut<.52;W(L.x,yt*.95,L.z,yt,160,0,d,.07,kt?{col:()=>new ge(y(a,.3,.4),y(a,.45,.55),y(a,.75,.9)),frac:.22,sc:m,size:.018}:{col:()=>new ge(.75,y(a,.02,.06),.04),frac:.08,sc:m,size:.025})}}else if(ut<.8){if(D%2===0){const yt=Math.round(16*_);for(let kt=0;kt<yt;kt++){const St=a()*Math.PI*2,It=y(a,.3,1.1);ye(p,L.x+y(a,-.2,.2),y(a,.05,.3),L.z+y(a,-.2,.2),-It,St,0,y(a,.22,.38),Ke(a,0))}}}else if(ut<.88&&D%6===0&&jt>.6){for(let yt=0;yt<3;yt++){const kt=yt/3*Math.PI*2+a(),St=y(a,.38,.5);W(L.x+Math.cos(kt)*.22,St*.95+y(a,0,.25),L.z+Math.sin(kt)*.22,St,200,0,d,.075,{col:()=>new ge(.9,.86,.78),frac:.05,sc:m,size:.02})}j.push({x:L.x,z:L.z,r:.35})}else W(L.x,.18,L.z,.3,90,0,d,.07);if(xt){const yt=new X0().makeBasis(new rt(be.ax,0,be.az),new rt(0,1,0),new rt(be.cx,0,be.cz)),kt=yt.clone().setPosition(L.x,0,L.z).invert(),[St,It]=pt(be,L.s,1.2),Ct=ne=>yt.clone().setPosition(St,0,It).scale(new rt(1,1,ne)).multiply(kt),Ft=Ct(.4),Ot=Ct(.28);for(const{batch:ne,first:le}of xt.batches)for(let Ae=le;Ae<ne.mats.length;Ae++)ne.mats[Ae].premultiply(ne===f?Ot:Ft);for(let ne=xt.cores;ne<x.length;ne++)x[ne].applyMatrix4(Ft);for(let ne=xt.soil;ne<b.length;ne++)b[ne].applyMatrix4(Ft)}if(gt){gt();const yt=Yt(25392463),kt=Yt(24632539),St=(Be,Ne,Ee)=>{const[Fe,Xe]=pt(et,Be,Ne);return new rt(Fe,Ee,Xe)},It=new Qo(2,2,2,12,9,6).toNonIndexed(),Ct=It.getAttribute("position"),Ft=new rt,Ot=new rt;for(let Be=0;Be<Ct.count;Be++){Ft.fromBufferAttribute(Ct,Be),Ot.copy(Ft).clampScalar(-.73,.73),Ft.sub(Ot).setLength(.27).add(Ot);const{x:Ne,y:Ee,z:Fe}=Ft,i0=.356+(1.125-.071*Ne+.029*Math.sin(6*Ne+2*Fe)+.015*Math.sin(13*Ne-4*Fe)-.356)*(.5+.5*Ee),m0=Re.smoothstep(i0,.51,.67),l0=-.872+.153*Fe+m0*(.061*Fe-.055+.013*Math.sin(8*Ne+5*Ee)),w0=St(-2.074+.49*Ne+.008*Math.sin(5*Ee+3*Fe),l0,i0);Ct.setXYZ(Be,w0.x,w0.y,w0.z)}It.computeVertexNormals(),x.push(It);const ne=new Ms,le=new rt,Ae=new rt;for(let Be=0;Be<Ct.count;Be+=3){ne.setFromAttributeAndIndices(Ct,Be,Be+1,Be+2).getNormal(le);const Ee=-(le.x*et.cx+le.z*et.cz)<-.65?530:2450,Fe=Math.floor(ne.getArea()*Ee*Math.sqrt(_)+yt());for(let Xe=0;Xe<Fe;Xe++){if(Ae.lerpVectors(ne.a,ne.b,yt()).lerp(ne.c,1-Math.sqrt(yt())),Ae.y<.54)continue;const i0=Ke(yt,1).multiplyScalar(y(yt,.78,1.52)+.43*le.y);i0.r*=1.45,i0.b*=.78;const m0=y(yt,.038,.067)*Re.smoothstep(Ae.y,.53,.613);ye(i,Ae.x,Ae.y,Ae.z,y(yt,.25,2.7),yt()*6.28,yt()*6.28,m0,i0)}}for(const Be of[-1.76,-1.974,-2.21,-2.406]){const Ne=St(Be,-.473,.369),Ee=St(Be-.03,-.527,.908);T(Ne.x,Ne.y,Ne.z,Ee.x,Ee.y,Ee.z,.014,.008);for(let Fe=0;Fe<5;Fe++){const Xe=St(Be+y(kt,-.114,.106),y(kt,-.639,-.412),y(kt,1.102,1.316));T(Ee.x,Ee.y,Ee.z,Xe.x,Xe.y,Xe.z,.006,.002);for(let i0=0;i0<40*_;i0++)Ae.lerpVectors(Ee,Xe,Math.sqrt(kt())),ye(d,Ae.x,Ae.y,Ae.z,y(kt,.18,2.4),i0*2.4,kt()*6.28,y(kt,.045,.083),Ke(kt,2).multiplyScalar(y(kt,.73,1.37)));if(Fe%2===0)for(let i0=0;i0<5;i0++)Ae.lerpVectors(Ee,Xe,y(kt,.91,1)),ye(m,Ae.x,Ae.y,Ae.z,kt()*3,i0*2.4,kt()*6.28,y(kt,.016,.026),new ge(.39,.51,.92))}}}if(st==null||st(),tt){const yt=Yt(at?22652539:25392265),kt=new ks(1,3),St=kt.getAttribute("position"),It=Ne=>Math.sign(Ne)*Math.pow(Math.abs(Ne),.69);for(let Ne=0;Ne<St.count;Ne++){const Ee=It(St.getX(Ne)),Fe=It(St.getY(Ne)),Xe=It(St.getZ(Ne)),i0=.013*Math.sin(10*Xe+4*Ee)+.009*Math.cos(9*Ee-3*Xe),m0=(at?.248-.094*Xe:.435-.047*Xe)+i0,l0=at?-.122+Xe*.198:Xe*.368,w0=at?-.012:.096,[V0,to]=pt(wo,Z+Ee*((at?.327:.389)+i0),J+l0);St.setXYZ(Ne,V0,w0+(.5+.5*Fe)*(m0-w0),to)}kt.computeVertexNormals(),x.push(kt);const Ct=new Ms,Ft=new rt,Ot=new rt,ne=new rt,le=new rt,Ae=new rt,Be=new X0;for(let Ne=0;Ne<St.count;Ne+=3){Ct.setFromAttributeAndIndices(St,Ne,Ne+1,Ne+2).getNormal(Ft);const Ee=-Ft.x*wo.ax-Ft.z*wo.az,Fe=Math.floor(2350*Math.sqrt(_)*Ct.getArea()*Math.max(.12,Ee,.88*Ft.y)+yt());for(let Xe=0;Xe<Fe;Xe++){if(Ot.lerpVectors(Ct.a,Ct.b,yt()).lerp(Ct.c,1-Math.sqrt(yt())),Ot.y<(at?.124:.185))continue;ne.set(0,1,0),Math.abs(Ft.y)>.94&&ne.set(1,0,0),ne.cross(Ft).normalize().applyAxisAngle(Ft,yt()*6.28).addScaledVector(Ft,y(yt,.31,1.03)).normalize(),le.crossVectors(ne,Ft).normalize().applyAxisAngle(ne,y(yt,-.68,.68)),Be.makeBasis(le,ne,Ae.crossVectors(le,ne));const i0=Ke(yt,2).multiplyScalar(y(yt,1.05,1.93)+.55*Math.max(0,Ft.y));i0.r*=1.38,i0.b*=.71;const[,m0]=ve(wo,Ot.x,Ot.z),l0=Math.min(y(yt,.048,.076),.82*(-1.53-m0));i.add(Be.scale(Ae.set(1.18*l0,l0,l0)).setPosition(Ot),i0)}}}}if(mt){const D=Yt(24632539),L=new Qo(2,2,2,22,8,6).toNonIndexed(),Z=L.getAttribute("position"),J=new rt,K=new rt;for(let Y=0;Y<Z.count;Y++){J.fromBufferAttribute(Z,Y),K.copy(J).clampScalar(-.73,.73),J.sub(K).setLength(.27).add(K);const{x:ct,y:ft,z:at}=J,O=.36+(1.22-.032*ct+.047*Math.sin(6*ct+1.8*at)+.026*Math.sin(14*ct-3*at)-.36)*(.5+.5*ft),ot=Re.smoothstep(O,.515,.695),it=1.172+.202*at+ot*(.043*at-.036+.018*Math.sin(9*ct+4*ft)),[lt,st]=pt(p0,-5.55+1.285*ct,it);Z.setXYZ(Y,lt,O,st)}L.computeVertexNormals(),x.push(L);const nt=new Ms,$=new rt;for(let Y=0;Y<Z.count;Y+=3){nt.setFromAttributeAndIndices(Z,Y,Y+1,Y+2).getNormal($);const ft=-$.x*p0.cx-$.z*p0.cz<-.6?320:1900,at=Math.floor(ft*nt.getArea()*Math.sqrt(_)+D());for(let tt=0;tt<at;tt++){if(J.lerpVectors(nt.a,nt.b,D()).lerp(nt.c,1-Math.sqrt(D())),J.y<.528)continue;const O=Ke(D,2).multiplyScalar(y(D,.63,1.31)+.26*$.y);O.b*=.76;const ot=y(D,.042,.074)*Re.smoothstep(J.y,.52,.61);ye(i,J.x,J.y,J.z,y(D,.24,2.58),D()*6.28,D()*6.28,ot,O)}}const U=Yt(28002463),Q=Yt(24552463);for(const Y of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[ct,ft]=pt(p0,Y,1.56),[at,tt]=pt(p0,Y+.026,1.48);T(ct,.364,ft,at,1.018,tt,.016,.009);for(let O=0;O<5;O++){const[ot,it]=pt(p0,Y+y(U,-.145,.114),y(U,1.34,1.56)),lt=y(U,1.23,1.446);T(at,1.018,tt,ot,lt,it,.006,.002);for(let st=0;st<Math.round(31*_);st++){const dt=Math.sqrt(Q());ye(d,at+dt*(ot-at),1.018+dt*(lt-1.018),tt+dt*(it-tt),y(Q,.2,2.41),st*2.4,Q()*6,y(Q,.041,.079),Ke(Q,2))}if(O===1||O===4)for(let st=0;st<4;st++)ye(m,ot,lt,it,U()*6,st*2.4,U()*6,y(U,.014,.024),new ge(.37,.49,.85))}}}if(Et){const D=Yt(24642265),L=Yt(25392464),Z=new Qo(2,2,2,30,7,6).toNonIndexed(),J=Z.getAttribute("position"),K=new rt,nt=new rt,$=O=>.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<J.count;O++){K.fromBufferAttribute(J,O),nt.copy(K).clampScalar(-.62,.62),K.sub(nt).setLength(.38).add(nt);const{x:ot,y:it,z:lt}=K,st=-5.635+1.96*ot,dt=$(st)+.041*Math.sin(8*st+3*lt)+.019*Math.cos(13*st-7*lt),gt=-.013+(.5+.5*it)*(dt+.013),vt=-1.363+.294*lt+.048*Math.sin(4*st+it)+.023*Math.sin(10*st+4*it)-.04*it*it,[xt,Tt]=pt(p0,st,vt);J.setXYZ(O,xt,gt,Tt)}Z.computeVertexNormals(),x.push(Z);const U=new Ms,Q=new rt,Y=new rt,ct=new rt,ft=new rt,at=new X0;for(let O=0;O<J.count;O+=3){U.setFromAttributeAndIndices(J,O,O+1,O+2).getNormal(Q);const ot=Q.x*p0.cx+Q.z*p0.cz,it=1730*Math.max(.125,ot,.86*Q.y),lt=Math.floor(U.getArea()*it*Math.sqrt(_)+L());for(let st=0;st<lt;st++){if(K.lerpVectors(U.a,U.b,L()).lerp(U.c,1-Math.sqrt(L())),K.y<.128)continue;Y.set(0,1,0),Math.abs(Q.y)>.94&&Y.set(1,0,0),Y.cross(Q).normalize().applyAxisAngle(Q,L()*6.28).addScaledVector(Q,y(L,.29,1.19)).normalize(),ct.crossVectors(Y,Q).normalize().applyAxisAngle(Y,y(L,-.68,.68)),at.makeBasis(ct,Y,ft.crossVectors(ct,Y));const dt=y(L,.056,.092),gt=Ke(L,2).multiplyScalar(y(L,.85,1.57)+.43*Q.y);gt.b*=.81,i.add(at.scale(ft.set(1.18*dt,dt,dt)).setPosition(K),gt)}}const tt=Yt(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[ot,it]=pt(p0,O,-1.402),[lt,st]=pt(p0,O+.023,-1.264),dt=.67*$(O);T(ot,-.012,it,lt,dt,st,.014,.008);for(let gt=0;gt<5;gt++){const vt=O+y(D,-.17,.16),[xt,Tt]=pt(p0,vt,y(D,-1.325,-1.018)),At=$(vt)+y(D,.02,.168);T(lt,dt,st,xt,At,Tt,.006,.002);for(let ut=0;ut<Math.round(24*_);ut++){const jt=Math.sqrt(tt());ye(d,lt+jt*(xt-lt),dt+jt*(At-dt),st+jt*(Tt-st),y(tt,.18,2.24),ut*2.4,tt()*6,y(tt,.046,.085),Ke(tt,2).multiplyScalar(y(tt,.91,1.57)))}if(gt===1||gt===4)for(let ut=0;ut<5;ut++)ye(m,xt,At,Tt,D()*6,ut*2.4,D()*6,y(D,.014,.025),new ge(.75,y(D,.059,.153),.034))}}}const Rt=(D,L=P,Z=!1)=>{const J=new Qs(D.map(([ft,at,tt])=>{const[O,ot]=pt(ke,ft,at);return new rt(O,tt,ot)})),K=J.getLength(),nt=D.length*(Z?6:3),$=Z?32:10,U=new zn(J,nt,1,$),Q=U.getAttribute("position"),Y=U.getAttribute("normal"),ct=new rt;for(let ft=0;ft<=nt;ft++){const at=ft/nt;J.getPointAt(at,ct);const tt=J.getUtoTmapping(at,at*K)*(D.length-1),O=Math.min(D.length-2,Math.floor(tt)),ot=Re.lerp(D[O][3],D[O+1][3],tt-O);for(let it=0;it<=$;it++){const lt=ft*($+1)+it,st=2*Math.PI*it/$,dt=Z?.04*Math.sin(7*st+4*at+.32*Math.sin(18*at))+.022*Math.cos(13*st-5*at)+.013*Math.sin(8*st+61*at):0,gt=ot*(1+.075*Math.sin(6*Math.PI*it/$+3*at)+dt);Q.setXYZ(lt,ct.x+gt*Y.getX(lt),ct.y+gt*Y.getY(lt),ct.z+gt*Y.getZ(lt))}}if(Z){U.computeVertexNormals();for(let ft=0;ft<=nt;ft++){const at=ft*($+1);ct.fromBufferAttribute(Y,at).add(new rt().fromBufferAttribute(Y,at+$)).normalize();for(const tt of[at,at+$])Y.setXYZ(tt,ct.x,ct.y,ct.z)}}return L.push(U),J},Lt=[],Bt=D=>Rt(D.map(([L,Z,J,K])=>{const[nt,$]=ve(ke,De+L,we+Z);return[nt,$,J,K]}),Lt);Bt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const Xt=[],se=(D,L,Z,J)=>{const K=new ks(1,1),nt=K.getAttribute("position");for(let $=0;$<nt.count;$++){const U=nt.getX($),Q=nt.getZ($),Y=nt.getY($),ct=J*(1+.08*Math.sin(5*U+3*Q+12*D)+.06*Math.cos(6*Q-4*Y));nt.setXYZ($,De+D+U*ct,Z+Y*ct*1.25,we+L+Q*ct)}Xt.push(K),x.push(K)};se(.013,.014,1.83,.175);const ce=Yt(23422540);for(let D=0;D<7;D++){const L=D*2.4,Z=Math.sin(L),J=Math.cos(L);D<3&&Bt([[0,.006,.228,.028],[Z*.075,J*.075,.119,.026],[Z*.125,J*.125,.067,.009]]);const K=y(ce,1.42,1.68);Bt([[.014,.01,1.01+D*.018,.033],[Z*.148,J*.148,1.18+D*.024,.021],[Z*.32,J*.32,K,.008]]),se(Z*.302,J*.302,K+.106,.127+.01*Math.cos(3*L))}const te=new ks(1,5).getAttribute("position");for(let D=0;D<te.count;D++){const L=te.getX(D),Z=te.getY(D),J=te.getZ(D),K=.475+.024*Math.sin(10*L+4*J)+.017*Math.cos(13*J-7*Z)+.03*Z;te.setXYZ(D,De+L*K,1.71+Z*K*.91,we+J*K)}const me=new Ms,pe=new rt,Ye=new rt,Me=Math.min(1,Math.sqrt(.5/_)),Kt=new rt,Le=new rt;for(let D=0;D<Math.round(650*_);D++){const L=3*Math.floor(ce()*te.count/3);Kt.fromBufferAttribute(te,L).lerp(Le.fromBufferAttribute(te,L+1),ce()),Kt.lerp(Le.fromBufferAttribute(te,L+2),1-Math.sqrt(ce()));const Z=Math.atan2(Kt.x-De,Kt.z-we),J=Math.acos(Re.clamp((Kt.y-1.71)/.48,-1,1)),K=Kt.clone().add(new rt(Kt.x-De,Kt.y-1.71,Kt.z-we).normalize().multiplyScalar(y(ce,.044,.103)));let nt=1/0;for(const $ of Xt){const U=$.getAttribute("position");for(let Q=0;Q<U.count;Q+=3){me.setFromAttributeAndIndices(U,Q,Q+1,Q+2).closestPointToPoint(K,pe);const Y=pe.distanceToSquared(K);Y<nt&&(nt=Y,Ye.copy(pe))}}K.sub(Ye).clampLength(0,.142).add(Ye),T(Ye.x,Ye.y,Ye.z,K.x,K.y,K.z,.0035,.0016,Lt);for(let $=0;$<4;$++){Le.lerpVectors(Ye,K,($+1)/4);const U=Ke(ce,2).multiplyScalar(y(ce,.61,1.44));U.r*=1.38,ye(d,Le.x,Le.y,Le.z,J*.4+y(ce,-1.02,1.02),Z+y(ce,-1.1,1.1),ce()*6.28,y(ce,.056,.091)*Me,U)}}const Je=Yt(268623);for(const[D,L,Z,J]of[[23.94,1.095,.33,.155],[24.11,1.16,.4,.186],[24.34,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[K,nt]=pt(be,D,L);T(K,0,nt,K,Z,nt,.018,.008,P),W(K,Z,nt,J,155,1,i,.071,void 0,Je)}const Ze=Yt(268625);for(let D=0;D<12;D++){const[L,Z]=pt(be,24.83+.2*D,y(Ze,-1.24,-1.19));for(let J=0;J<24;J++){const K=2.4*J+D,nt=y(Ze,-2.39,-1.68),$=Math.sin(K)*be.cx+Math.cos(K)*be.cz,U=y(Ze,.39,.53)*(1-.29*Math.max(0,$)),Q=new ge(.24,.31,.088).multiplyScalar(y(Ze,.65,1.36));ye(Pt,L,.01,Z,nt,K,y(Ze,-.2,.2),U,Q)}}{const D=Yt(2538),L=Yt(2456),Z=Yt(24581),J=Yt(24582),K=(Q,Y,ct)=>{const ft=Q+y(Z,-.026,.026),at=Y?-2.522+y(L,-.01,.01):(Math.abs(ft)<.62?-3.207:-3.155)+y(Z,-.009,.011),[tt,O]=pt(ke,at+.009*ft,ft),ot=Y?y(D,.158,.177):y(D,.135,.235),it=Y?ot*ct:.053+.086*ct;T(tt,0,O,tt,it,O,.012,.006,P);const lt=Y?i:d,st=lt.mats.length,dt=Y?.58:.4,gt=Y?.89:.84;W(tt,ot,O,Y?y(L,.146,.162):.17,Y?91:48,1,lt,.048,void 0,D);const vt=Math.atan2(ke.az,ke.ax);x[x.length-1].translate(-tt,-ot,-O).rotateY(vt).scale(dt,Y?ct*.87:.34,gt).rotateY(-vt).translate(tt,it,O);const xt=[];for(const At of[-1,1]){const ut=new rt(tt,it*y(Z,.54,.81),O),jt=Math.min(y(Z,.131,.178),2.48-At*ft),yt=(It,Ct,Ft)=>new rt(tt+It*ke.ax+At*Ct*ke.cx,Ft,O+It*ke.az+At*Ct*ke.cz),kt=yt(Y?.058+At*.015:At*.023,jt*.53,it*y(Z,1.02,1.35)),St=yt(Y?.046:At*.017,jt,it*y(Z,1.14,1.52));for(const It of[new Pl(ut,kt),new Pl(kt,St)]){const{start:Ct,end:Ft}=It;T(Ct.x,Ct.y,Ct.z,Ft.x,Ft.y,Ft.z,Ct===ut?.005:.003,Ct===ut?.003:.0013,P),xt.push(It)}}const Tt=new rt;for(let At=st;At<lt.mats.length;At++){const ut=lt.mats[At],jt=At-st;jt%9===8?Tt.set(tt,it*y(J,.76,1),O):xt[jt%4].at(y(J,.08,1),Tt),ut.setPosition(Tt);const yt=Math.min(Y?1.03:1.2,Tt.y/.066);ut.scale(Tt.setScalar(yt));const kt=Re.smoothstep(ut.elements[13],it*.65,it*1.28);lt.cols[At].multiplyScalar(.57+.82*kt),lt.cols[At].r*=1.21+.55*kt}};for(let Q=0;Q<22;Q++){const Y=2.39-Q*.226+y(L,-.016,.016),ct=Re.smoothstep(Math.abs(Y),.54,1.64);K(Y,!0,y(L,.15,.34)+.42*ct),K(Y,!1,y(L,.28,.62))}const nt=Yt(22032),$=Yt(25381),U=new rt;for(const[Q,Y,ct]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[ft,at]=pt(ke,y(nt,-2.955,-2.84),.36+(Y-.36)*.36),[tt,O]=pt(ke,Q,Y);T(ft,0,at,tt,ct,O,.014,.003,P);for(let ot=0;ot<6;ot++){const it=.38+ot*.101,lt=new rt(ft+(tt-ft)*it,ct*it,at+(O-at)*it),st=y(nt,-.115,.095),dt=(ot%2?-1:1)*y(nt,.085,.19),gt=lt.clone().add(new rt(st*ke.ax+dt*ke.cx,y(nt,.075,.185),st*ke.az+dt*ke.cz));T(lt.x,lt.y,lt.z,gt.x,gt.y,gt.z,.004,.0015,P);for(let vt=0;vt<Math.round(52*_);vt++){U.lerpVectors(lt,gt,y($,.17,1));const xt=Ke($,2).multiplyScalar(y($,.53,1.14));xt.b*=1.29,ye(d,U.x,U.y,U.z,y($,.35,2.18),vt*2.4+ot,y($,-.65,.65),y($,.046,.093),xt)}}}}{((J,K,nt,$,U)=>{for(let Q=0;Q<U*_;Q++){const Y=z()*K,ft=(z()<.5?-1:1)*(nt-.03-Math.pow(z(),3)*.4),at=J.ox+J.ax*Y+J.cx*ft,tt=J.oz+J.az*Y+J.cz*ft;z()<.62?ye(M,at,$+.006,tt,-Math.PI/2+y(z,-.45,.45),z()*6.3,y(z,-.3,.3),y(z,.04,.065),Lo(z).multiplyScalar(y(z,.85,1.25))):ye(S,at,$+.012,tt,-Math.PI/2+y(z,-.6,.6),z()*6.3,y(z,-.6,.6),y(z,.07,.11),new ge(y(z,.42,.58),y(z,.28,.38),y(z,.1,.16)))}})(uo,cs,W0,y0,64);const L=Yt(60613);((J,K,nt,$,U,Q)=>{for(let Y=0;Y<Q;Y++){const ct=y(L,K,nt),at=(Y%2===0?-1:1)*($-y(L,.28,.8)),tt=Math.round(y(L,7,15));for(let O=0;O<tt;O++){const ot=Math.pow(L(),.7)*y(L,.16,.32),it=L()*Math.PI*2,lt=ct+Math.cos(it)*ot*1.6,st=Math.max(-$+.22,Math.min($-.22,at+Math.sin(it)*ot)),dt=J.ox+J.ax*lt+J.cx*st,gt=J.oz+J.az*lt+J.cz*st;if(L()<.72)ye(M,dt,U+.006+O*4e-4,gt,-Math.PI/2+y(L,-.3,.3),L()*6.3,y(L,-.25,.25),y(L,.075,.11),Lo(L).multiplyScalar(y(L,1,1.3)));else{const xt=L()<.5?new ge(y(L,.5,.62),y(L,.33,.42),y(L,.1,.15)):new ge(y(L,.32,.42),y(L,.2,.26),y(L,.08,.12));ye(S,dt,U+.02,gt,-Math.PI/2+y(L,-.7,.7),L()*6.3,y(L,-.9,.9),y(L,.11,.16),xt)}}}})(uo,1,cs-.3,W0,y0,3)}const g0=[],ee=()=>{if(!g0.length)return;const D=Yt(31702974),L=new rt,Z=Math.atan2(-qe.ax,-qe.az);for(let J=0;J<Math.round(1888*_);J++){const[K,nt]=g0[J%g0.length];L.lerpVectors(K,nt,y(D,.06,1));const[$,U]=ve(qe,L.x,L.z),Q=Math.min(.79+$,-.18-$,-U-.97),Y=Math.min(y(D,.122,.202),.83*Q),ct=(D()<.21?new ge(.117,.17,.072):new ge(.057,.094,.053)).multiplyScalar(y(D,.72,1.56)),ft=Z+y(D,-1.3,1.3);$o.set(y(D,.92,2.97),ft,y(D,-1.06,1.06),"YXZ"),co.set(Y*y(D,1.46,1.87),Y,Y),d.add(ro.compose(L,Jo.setFromEuler($o),co),ct)}},xe=(D,L,Z)=>{const J=D<0,K=Yt(J?2363:2974),nt=Yt(J?29742363:23632974),$=(ct,ft,at)=>{const[tt,O]=pt(qe,ct,D*ft);return new rt(tt,at,O)},U=[],Q=(ct,ft,at,tt=0)=>{T(ct.x,ct.y,ct.z,ft.x,ft.y,ft.z,at,at*.72);for(let O=0;O<tt;O++){const ot=ct.clone().lerp(ft,(O+y(K,.27,.99))/tt),[it,lt]=ve(qe,ot.x,ot.z),st=it>.301,dt=lt*D<1.048,gt=lt*D+y(K,dt?-.185:-.121,.132),vt=!J&&ot.y<2.64&&!dt?Math.max(1.159,gt):gt,xt=it+y(K,-.087,.104),Tt=st?ot.y-y(K,.05,.151):dt?Math.max(lo.gateway.top+.155-.145*(vt/.98)**2,ot.y+y(K,.036,.104)+.065*Math.sin(8*lt)**4):ot.y+y(K,-.108,.143),At=$(st?y(K,.32,.383):!J&&vt>1.19?Math.min(xt,-.03):xt,vt,Tt);T(ot.x,ot.y,ot.z,At.x,At.y,At.z,.0034,.0014),U.push([ot,At,K()<.4&&At.y>2.25])}return ft};if(J){const ct=Q($(-.198,1.74,0),$(-.202,1.81,.52),.043),ft=Q(ct,$(-.216,1.762,.937),.031),at=Q(ft,$(-.213,1.32,1.32),.021),tt=Q(at,$(-.223,1.22,1.87),.013),O=Q(tt,$(-.152,1.31,2.285),.011),ot=Q(ft,$(-.224,1.914,1.56),.022),it=Q(ot,$(-.205,1.745,2.285),.013),lt=Yt(31702363),st=(ut,jt,yt)=>{const kt=Q(ut,$(y(lt,-.509,-.431),jt,yt),.011);for(let St=0;St<8;St++){const It=St*2.4+lt(),Ct=$(y(lt,-.611,-.376),Math.max(1.089,jt+y(lt,.184,.342)*Math.cos(It)),yt+y(lt,.174,.331)*Math.sin(It)),Ft=ut.clone().lerp(kt,y(lt,.71,1));g0.push([Ft,Q(Ft,Ct,.005)])}};st(at,1.41,1.597),st(tt,1.306,1.911),st(O,1.772,2.134),st(it,2.254,2.112),st(ot,1.858,1.711),st(ot,2.276,1.473),st(ot,2.649,1.884),st(ft,2.115,1.034);const dt=Q(ct,$(-.291,2.11,.753),.023),gt=Q(dt,$(-.32,2.387,1.052),.015),vt=Q(gt,$(-.244,2.566,1.665),.011);st(gt,2.37,1.085),st(vt,2.535,1.637),st(it,2.034,1.927),st(at,1.706,1.551),Q(it,$(.05,1.376,2.37),.009,8),Q(it,$(.13,2.153,2.28),.008,7);const xt=Q(O,$(.064,1.128,2.62),.01,6),Tt=Q(xt,$(.241,1.462,2.435),.008,6);Q(Tt,$(.277,1.124,2.205),.006,7),Q(xt,$(-.021,1.345,2.712),.007,5);let At=xt;for(const ut of[.932,.745,.556,.367,.178,-.011,-.2]){const jt=lo.gateway.top+.08-.145*(ut/.98)**2;At=Q(At,$(.187+.012*Math.sin(ut*6),ut,jt+.009),.009,3),ut===.745&&Q(At,$(.383,.619,2.629),.004,3)}}else{const ct=Q($(-.191,1.43,0),$(-.192,1.356,.72),.023),ft=Q(ct,$(-.193,1.536,1.53),.018),at=Q(ft,$(-.22,1.295,2.231),.013),tt=Q(at,$(.005,1.16,2.555),.011,8);Q(tt,$(.091,1.167,2.353),.008,5),Q(tt,$(.015,1.576,2.68),.009,6);const O=Q(tt,$(.176,.924,2.516),.007,2),ot=Q(O,$(.197,.705,2.567),.006,3);Q(ot,$(.337,.34,2.65),.005,2),Q(at,$(-.122,1.77,2.448),.008,6),Q(at,$(.025,1.181,2.289),.007,6)}const Y=new rt;for(let ct=0;ct<L;ct++){const[ft,at]=U[ct%U.length];Y.lerpVectors(ft,at,y(nt,.195,1));const tt=Ke(nt,ct%5?1:2).multiplyScalar(y(nt,.62,1.28)),[O,ot]=ve(qe,Y.x,Y.z),it=Math.abs(ot)<1.106&&O<.329,lt=it?y(nt,.66,1.257):y(nt,.45,2.67);ye(d,Y.x,Y.y,Y.z,lt,ct*2.4,y(nt,-.39,.39),y(nt,.059,it?.105:.128),tt)}for(let ct=0;ct<Z;ct++){const[ft,at,tt]=U[ct%U.length],O=tt&&nt()<(J?.67:.48);Y.lerpVectors(ft,at,y(nt,O?.78:.68,1));const ot=O?new ge(y(nt,.26,.55),y(nt,.012,.04),y(nt,.17,.38)):Ke(nt,1).multiplyScalar(y(nt,.44,1));ye(u,Y.x,Y.y,Y.z,nt()*6,nt()*6,nt()*6,y(nt,.021,O?.043:.05),ot)}},Te=[];for(const D of o.climbers){const L=D.q[0]-D.p[0],Z=D.q[1]-D.p[1],J=Math.hypot(L,Z);if(J<1)continue;const K=L/J,nt=Z/J,[$,U]=xs(...D.p),Q=$>29&&$<29.6&&U<-1.7&&U>-2.1,Y=D.p[0]===-184.28&&D.p[1]===9.32&&D.q[0]===-187.71&&D.q[1]===11.38;if(D.shadeHost){const st=go.climbers.find(St=>St.id==="np-bougainvillea-3"),[dt,gt]=st.at,vt=(St,It,Ct)=>new rt(dt+K*St+D.n[0]*Ct,It,gt+nt*St+D.n[1]*Ct),xt=(St,It,Ct)=>T(St.x,St.y,St.z,It.x,It.y,It.z,Ct,.8*Ct),Tt=Yt(42205),At=Yt(42204);let ut=vt(0,Zn-.05,.08);const jt=vt(-.04,1.04,.41);xt(ut,jt,.039),ut=jt;const yt=st.from,kt=19;for(let St=0;St<=kt;St++){const It=St/kt,Ct=yt+It*(st.height-yt-.19),Ft=vt(.102*Math.sin(9*It),Ct,.425+.028*Math.sin(19*It));xt(ut,Ft,.037-.027*It),ut=Ft;for(const Ot of[-1,1]){const ne=Re.smoothstep(Ct,3.69,4.15),le=Ot<0?.52:.58,Ae=Re.lerp(le,st.spread*.5-.11,ne),Be=y(Tt,-.12,.18),Ne=vt(Ot*y(Tt,.04,Ae*.57),Ct+Be,.49);xt(Ft,Ne,.012);const Ee=Ct>3.7?.63:.23;for(let Fe=0;Fe<7;Fe++){const Xe=Math.min(.14+ne*.15,st.height-Ct-.03),i0=vt(Ot*y(Tt,.02,Ae),Ct+y(Tt,-.21,Xe),y(Tt,.49,.8));xt(Ne,i0,.005);const m0=Tt()<Ee;for(let l0=0;l0<Math.ceil(14*_);l0++){const w0=l0%4===0?Ft.clone().lerp(Ne,At()):Ne.clone().lerp(i0,At());ye(d,w0.x,w0.y,w0.z,At()*6,l0*2.4,At()*6,y(At,.082,.152),Ke(At,1)),m0&&l0%2===0&&(w0.lerp(i0,y(At,.72,.97)),ye(u,w0.x,w0.y,w0.z,At()*6,l0*2.4,At()*6,y(At,.041,.069),Lo(At)))}}}}}const ct=D.shadeHost||Y||$>8&&$<26.1&&Math.abs(U)<2.3||Q||D.hidden||J2(D.p,D.q)||qh(D.p,D.q)==="traced"?Qt():void 0,[ft,at]=ve(ke,...D.p),tt=Math.hypot(ft+3.384,at-2.459)<.05&&Math.abs(J-17.1)<.05&&Math.abs(D.top-1.95)<.01,[O,ot]=ve(wo,...D.p),it=Math.abs(O-1.205)<.02&&Math.abs(ot+1.261)<.02,lt=Math.max(1,Math.floor(J/3.2));for(let st=0;st<lt;st++){if(a()>.8&&D.base===void 0)continue;const dt=(st+.5)*(J/lt)+(D.base===void 0?y(a,-.6,.6):0),gt=D.base===void 0?y(a,1.4,2.6):J,vt=D.p[0]+K*(D.stemAt??dt)+D.n[0]*.12,xt=D.p[1]+nt*(D.stemAt??dt)+D.n[1]*.12;if(n(vt,xt,.05))continue;const Tt=tt&&st===0?Qt():void 0,At=D.top===2.42&&D.base===1.65&&Math.abs(ve(qe,...D.p)[0]-.16)<.001,ut=d.mats.length,jt=u.mats.length,yt=At?ts([w,d.mats,d.cols,u.mats,u.cols]):void 0,kt=0;T(vt-D.n[0]*.06,kt,xt-D.n[1]*.06,vt-D.n[0]*.04,D.top*.7,xt-D.n[1]*.04,.045,.028);for(let It=0;It<2;It++){const Ct=y(a,-.5,.5);a(),T(vt-D.n[0]*.04,D.top*.45,xt-D.n[1]*.04,vt+K*Ct-D.n[0]*.03,D.top-y(a,.3,.6),xt+nt*Ct-D.n[1]*.03,.018,.01)}const St=Math.round(gt*62*_);for(let It=0;It<St;It++){const Ct=y(a,-.5,.5)*gt,Ft=Math.pow(a(),.7),Ot=D.top+.2-Ft*(D.base===void 0?Math.min(2.4,D.top*.85):D.top-D.base)*(.55+.45*Math.cos(Ct*1.4));if(Ot<.25)continue;const ne=.08+y(a,0,.3)*(1-Ft*.6)+(Ot>D.top-.25?y(a,-.35,.05):0),le=y(a,.14,.26),Ae=a(),Be=Math.round(y(a,14,26)),Ne=Lo(a);Ae<.25&&Ne.setRGB(y(a,.42,.55),y(a,.01,.03),y(a,.08,.14));for(let Ee=0;Ee<Be+14;Ee++){const Fe=y(a,-1,1)*le,Xe=y(a,-1,.6)*le,i0=y(a,-.4,1)*le,m0=D.p[0]+K*(dt+Ct+Fe)+D.n[0]*(ne+i0),l0=Ot+Xe,w0=D.p[1]+nt*(dt+Ct+Fe)+D.n[1]*(ne+i0);if(l0<.15||n(m0,w0,-.05)&&l0<2)continue;const V0=it&&ve(wo,m0,w0)[0]<1.99?ts([d.mats,d.cols,u.mats,u.cols]):void 0;if(Ee<Be){const to=Ne.clone().multiplyScalar(y(a,.8,1.15));ye(u,m0,l0,w0,a()*6,a()*6,a()*6,y(a,.045,.07),to)}else ye(d,m0,l0,w0,a()*6,a()*6,a()*6,y(a,.08,.12),Ke(a,1));V0==null||V0()}}if(yt){const It=d.mats.length-ut,Ct=u.mats.length-jt;yt(),xe(Math.sign(ve(qe,...D.p)[1]),It,Ct)}for(const It of[1.2,2,2.8]){if(D.base!==void 0||It>D.top-.15||It<kt+.3)continue;const Ct=D.p[0]+K*dt+D.n[0]*.035,Ft=D.p[1]+nt*dt+D.n[1]*.035,[Ot,ne]=ve(be,Ct,Ft),le=Math.abs(K*be.ax+nt*be.az)*(gt/2+.2);ne>1.5&&ne<2.6&&Ot+le>26.8&&Ot-le<31.1||g.obox(Ct,Ft,K,nt,gt+.4,.008,It-.004,It+.004)}Tt==null||Tt(),I.push({x:vt,z:xt,kind:"cicada"})}if(tt){const st=Yt(2203),dt=Yt(22033),gt=Math.atan2(D.n[0],D.n[1]),vt=(xt,Tt,At,ut=!1)=>{const jt=Rt(xt.map(([kt,St],It)=>{const[Ct,Ft]=ve(ke,D.p[0]+K*kt+D.n[0]*.094,D.p[1]+nt*kt+D.n[1]*.094);return[Ct,Ft,St,Tt*.79**It]})),yt=xt[0][0]>2.5;for(let kt=At;kt<xt.length;kt++)for(let St=0;St<4;St++){const It=jt.getPoint((kt-1+(St+.85)/4)/(xt.length-1)),Ct=(St%2?-1:1)*y(dt,.041,.133),Ft=y(dt,.014,.06),Ot=It.clone().add(new rt(K*Ct+D.n[0]*Ft,y(dt,-.17,.08),nt*Ct+D.n[1]*Ft));T(It.x,It.y,It.z,Ot.x,Ot.y,Ot.z,.005,.0018,P);for(let ne=0;ne<Math.round(17*_);ne++){const{x:le,y:Ae,z:Be}=It.clone().lerp(Ot,st());ut&&ne%5===0&&ye(u,le,Ae,Be,st()*6,st()*6,st()*6,.051,Lo(st));const Ne=ne%3?2.68:.42;ye(d,le,Ae,Be,Ne+y(st,-.24,.24),gt+y(st,-.42,.42),y(st,-1.18,1.18),y(st,.094,yt?.188:.158),Ke(st,1).multiplyScalar(y(st,.21,yt?.57:.76)))}}};vt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),vt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),vt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),vt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),vt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),vt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),vt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),vt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),vt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),vt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),vt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),vt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(ct==null||ct(),Y)for(const st of[1,-1]){const dt=st<0,gt=dt?"np-bougainvillea-1":"np-bougainvillea-2",vt=go.climbers.find(It=>It.id===gt),[xt,Tt]=vt.at,At=Yt(pn(gt)),ut=Yt(pn(gt+"-leaves")),jt=(It,Ct,Ft)=>new rt(xt+K*st*It+D.n[0]*Ft,Ct,Tt+nt*st*It+D.n[1]*Ft),yt=(It,Ct,Ft)=>T(It.x,It.y,It.z,Ct.x,Ct.y,Ct.z,Ft,.78*Ft);let kt=jt(0,Ao-.04,.108);const St=22;for(let It=0;It<St;It++){const Ct=.58+(vt.height-.72)*It/(St-1);if(Ct<Ao+.32)continue;const Ft=Ct>2.67&&Ct<3.98,Ot=Ft?(dt?.024:-.114)+.018*Math.sin(It*1.44):.095+.05*Math.sin(It*.81),ne=jt(Ot,Ct,.12+.02*Math.cos(It));if(yt(kt,ne,.038-.025*It/St),kt=ne,Ft){Te.push({joint:ne,side:st,node:jt});continue}const le=Ct>3.98,Ae=le?dt?.98:.85:.52,Be=jt(y(At,.08,Ae*.67),Ct+.05,le?.35:.28);yt(ne,Be,.011);const Ne=Ct>(dt?3.9:3.1)||Ct>1.7&&At()<.19;for(let Ee=0;Ee<(le?28:14);Ee++){const Fe=jt(y(At,.03,Ae),Ct+y(At,-.17,le?.23:.14),le?y(At,.46,.82):y(At,.32,.67));yt(Be,Fe,.004);for(let Xe=0;Xe<Math.ceil(10*_);Xe++){const i0=Be.clone().lerp(Fe,ut());if(ye(d,i0.x,i0.y,i0.z,ut()*6,ut()*6,ut()*6,y(ut,.075,.124),Ke(ut,1)),Ne&&Xe%2===0){const m0=Be.clone().lerp(Fe,y(ut,.72,1));ye(u,m0.x,m0.y,m0.z,ut()*6,ut()*6,ut()*6,y(ut,.044,.061),Lo(ut))}}}}}}const ze=(D,L,Z,J,K)=>{const nt=D===-168.46&&L===11.7&&!Xr(D,L);if(!nt&&n(D,L,.3))return;const $=Yt(Math.round(D*1009+L*1709)),U=Yt(Math.round(L*1777+D*379)),Q=new rt(D+y($,-.14,.14),Z*.49,L+y($,-.14,.14)),Y=D===-193.2&&L===20.6?Ao-.04:nt?-.02:0;T(D,Y,L,Q.x,Q.y,Q.z,.16,.11);const ct=K?6:5;for(let ft=0;ft<=ct;ft++){const at=ft*2*Math.PI/ct+y($,-.25,.25),tt=ft===ct?0:J*y($,.36,.52),O=new rt(D+Math.cos(at)*tt,Z*(ft===ct?.87:y($,.65,.78)),L+Math.sin(at)*tt);nt&&(O.y=4.56+.42*(O.y-4.56)),T(Q.x,Q.y,Q.z,O.x,O.y,O.z,.084,.043);for(let ot=0;ot<6;ot++){const it=at+ot*2.4,lt=J*y($,.11,.27),st=O.clone().add(new rt(lt*Math.cos(it),J*y($,-.025,.21),lt*Math.sin(it)));T(O.x,O.y,O.z,st.x,st.y,st.z,.034,.012);const dt=J*y($,.14,.21);q(st.x,st.y,st.z,dt*(nt?.68:.82),nt?.71:.84);for(let gt=0;gt<18;gt++){const vt=gt*2.4+it,xt=(gt+.5)/9-1,Tt=Math.sqrt(1-xt*xt),At=new rt(Math.cos(vt)*Tt,xt*.84,Math.sin(vt)*Tt).multiplyScalar(dt),ut=st.clone().addScaledVector(At,.53),jt=st.clone().add(At);nt&&(jt.y-=.19*Tt*Tt),T(st.x,st.y,st.z,jt.x,jt.y,jt.z,.011,.004);for(let yt=0;yt<Math.ceil(6+6*_);yt++){const kt=jt.clone().lerp(ut,U()*.42);ye(d,kt.x,kt.y,kt.z,y(U,.55,2.25),Math.PI/2-vt+y(U,-1.35,1.35),y(U,-.75,.75),y(U,.1,.18),nt?Ke(U,2).multiplyScalar(1.28):Ke(U,ot%3===0?2:0))}}}}j.push({x:D,z:L,r:.3}),I.push({x:D,z:L,kind:"cicada"})},We=(D,L,Z,J,K)=>{const nt=Yt(Math.round(D*1009+L*1709)),$=Yt(Math.round(L*1777+D*379)),U=(tt,O,ot,it)=>T(tt.x,tt.y,tt.z,O.x,O.y,O.z,ot,it,P),Q=new rt(D,0,L),Y=new rt(D+K[0],Z*.4,L+K[1]),ct=Q.clone().lerp(Y,.5).add(new rt(-K[0]*.12,0,-K[1]*.12));U(Q,ct,.17,.145),U(ct,Y,.145,.125);const ft=(tt,O,ot,it,lt)=>{const st=Ke($,lt?0:2).multiplyScalar(1.4);ye(v,tt.x,tt.y,tt.z,ot,O,y($,-.45,.45),it*y($,.85,1.25),st)},at=7;for(let tt=0;tt<at;tt++){const O=tt===at-1,ot=tt*2*Math.PI/(at-1)+y(nt,-.25,.25),it=(dt,gt,vt=ot)=>new rt(Y.x+Math.cos(vt)*dt*J,gt*Z,Y.z+Math.sin(vt)*dt*J),lt=it(O?.05:.2,y(nt,.56,.61)),st=it(O?.1:y(nt,.42,.5),y(nt,.72,.8));U(Y,lt,.082,.056),U(lt,st,.056,.032);for(let dt=0;dt<7;dt++){const gt=ot+(O?dt*.9:(dt-3)*.23)+y(nt,-.1,.1),vt=O?y(nt,.12,.4):dt%2?y(nt,.52,.72):y(nt,.74,.93),xt=it(vt,.97-.4*vt*vt+y(nt,-.07,.06),gt),Tt=lt.clone().lerp(st,y(nt,.45,1)),At=Tt.clone().lerp(xt,.55).add(new rt(0,.05*Z,0));U(Tt,At,.024,.015),U(At,xt,.015,.006);const ut=Math.ceil(10+8*_);for(let jt=0;jt<ut;jt++){const yt=Math.sqrt((jt+.5)/ut),kt=yt<.5?Tt.clone().lerp(At,yt*2):At.clone().lerp(xt,yt*2-1);ft(kt,-Math.PI/2-gt+y($,-1.5,1.5)*(1.25-.6*yt),y($,-.55,.3)-.4*yt,1.55,jt%3===0)}}}j.push({x:D,z:L,r:.3}),I.push({x:D,z:L,kind:"cicada"})},_e=(D,L,Z)=>{const J=D+y(a,-.4,.4),K=L+y(a,-.4,.4);T(D,0,L,J,Z,K,.26,.2,A),T(J,Z-.6,K,J,Z+.15,K,.3,.34,A);const nt=26;for(let $=0;$<nt;$++){const U=$%3===0,Q=U?y(a,.35,.75):y(a,-.45,.1),Y=$*2.399+a()*.25;ye(c,J,Z+(U?.12:0),K,Q,Y,y(a,-.15,.15),(U?.75:1)*y(a,.9,1.15),Ke(a,2))}j.push({x:D,z:L,r:.35})},je=(D,L,Z)=>{T(D,0,L,D,Z*.3,L,.12,.1);const J=new Ro(.06,.5,Z-.7,10,6),K=J.getAttribute("position");for(let $=0;$<K.count;$++){const U=K.getY($)/(Z-.7)+.5,Q=Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*.5+.04,Y=Math.atan2(K.getZ($),K.getX($)),ct=Q*(.9+.15*Math.sin(Y*5+U*9));K.setXYZ($,Math.cos(Y)*ct,K.getY($),Math.sin(Y)*ct)}J.computeVertexNormals(),J.translate(D,.7+(Z-.7)/2,L),x.push(J);const nt=Math.round(1700*_);for(let $=0;$<nt;$++){const U=a(),Q=.6+U*(Z-.6),Y=.55*Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,ct=a()*Math.PI*2;ye(i,D+Math.cos(ct)*Y,Q,L+Math.sin(ct)*Y,y(a,-1.2,0),ct+Math.PI/2,y(a,-.5,.5),y(a,.13,.18),Ke(a,1))}},[wt,$t]=pt(ke,-2.93,-.24);if(!n(wt,$t,.3)){const D=Yt(22031),L=Y=>{const ct=Rt(Y),ft=P[P.length-1],{radialSegments:at,tubularSegments:tt}=ft.parameters,O=ft.getAttribute("position"),ot=O.count-at-1,it=new mo,lt=[];for(let st=1;st<at-1;st++)lt.push(0,st+1,st);return it.setFromPoints(Array.from({length:at},(st,dt)=>new rt().fromBufferAttribute(O,ot+dt))),it.setIndex(lt),it.computeVertexNormals(),P.push(it),{limb:ct,steps:tt,tube:ft}},{tube:Z}=L([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),J=Z.getAttribute("position"),K=Z.getAttribute("normal"),nt=Z.getAttribute("uv");for(let Y=0;Y<J.count;Y++){const ct=J.getY(Y),ft=K.getX(Y),at=K.getZ(Y),tt=ft*ke.cx+at*ke.cz,O=ft*ke.ax+at*ke.az;if(nt.setXY(Y,-2+.112*O,.112*tt),ct<=.01||ct>=1.95)continue;const ot=(st,dt)=>1-Re.smoothstep(Math.abs(ct-st),0,dt),it=.025*ot(.68,.66)-.017*ot(1.42,.49),lt=.021*ot(.11,.21)+.009*ot(.79,.17)+(.009+.021*Math.max(0,O+.35*tt))*ot(1.26,.24)+.012*ot(1.8,.15);J.setXYZ(Y,J.getX(Y)+ft*lt+ke.cx*it,ct,J.getZ(Y)+at*lt+ke.cz*it)}L([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),L([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),L([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),L([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const $=Yt(22034),U=new rt,Q=(Y,ct,ft)=>{const{limb:at,steps:tt}=L([Y,ct,ft]),O=[];for(let it=0;it<11;it++){const lt=at.getPointAt(1-Math.floor((10-it)/2)/tt),st=it*2.4+D(),dt=y(D,.083,.235),gt=lt.clone().add(new rt(dt*Math.sin(st),y(D,-.08,.2),dt*Math.cos(st)));T(lt.x,lt.y,lt.z,gt.x,gt.y,gt.z,.009,.003,P),O.push([lt,gt])}const ot=Math.round(162*_)+Math.round(59*_);for(let it=0;it<ot;it++){const[lt,st]=O[it%O.length];U.lerpVectors(lt,st,y($,.56,1));const dt=Math.atan2(st.x-lt.x,st.z-lt.z)+2.4*Math.floor(it/O.length),gt=Re.smoothstep(U.y,2.58,3.32),vt=Ke($,1).multiplyScalar(y($,.24,.55)+.19*gt);vt.r*=1.1,vt.b*=1.94,ye(d,U.x,U.y,U.z,y($,.9,2.67),dt,y($,-.72,.72),y($,.13,.222),vt)}};Q([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),Q([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),Q([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),Q([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),Q([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),Q([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),Q([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),Q([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),Q([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),Q([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}ze(-149.3,37,4.6,2.6,!0),ze(-147.2,42.8,4.2,2.4,!0),ze(-168.46,11.7,6,3.4,!1),ze(-163,15.9,5.2,3,!1);{const Z=25*Math.PI/180,J=($,U,Q)=>new rt(-175.35+$*Math.cos(Z)+Q*Math.sin(Z),Zn+U,7-$*Math.sin(Z)+Q*Math.cos(Z)),K=($,U=!1)=>{const Q=$.map(([vt,xt,Tt])=>J(vt,xt,Tt)),Y=Q.length-1,ct=24,ft=[],at=[],tt=new rt,O=new rt(0,1,0),ot=(vt,xt,Tt,At,ut=!1)=>{const jt=new rt(1,0,0).cross(xt).normalize(),yt=xt.clone().cross(jt),kt=ft.length;for(let St=0;St<ct;St++){const It=2*Math.PI*St/ct,Ct=It+.24*At+.09*Math.sin(3*At);tt.copy(yt).multiplyScalar(Math.cos(It)).addScaledVector(jt,Math.sin(It));const Ft=Math.pow(.5+.5*Math.cos(7*Ct+Math.sin(3*It)),4),Ot=Math.hypot(2.65*Math.sin(.5*(It-1.25-.42*Math.sin(At))),4.3*(At-Y*.62)),ne=.16*(1-Re.smoothstep(Ot,.05,.59)),le=.037*Math.sin(3*Ct)+.023*Math.sin(5*Ct+.8),Ae=U?(1-Re.smoothstep(At,.12,.97))*(.14+.105*Math.cos(5*Ct)):0,Be=U?0:Re.smoothstep(At,Y-.95,Y-.1)*(1-Re.smoothstep(At,Y+.22,Y+.75))*(.36+.115*Math.sin(4*It+Q[Y].x)+.08*Math.cos(7*Ct))*Math.max(0,1+Math.min(0,tt.z)*3),Ne=Tt*((ut?1:.935+le-.128*Ft-ne)+Ae+Be);if(ft.push(vt.clone().addScaledVector(tt,Ne)),!kt)continue;const Ee=kt+St,Fe=kt+(St+1)%ct;at.push(Ee-ct,Ee,Fe,Ee-ct,Fe,Fe-ct)}};for(let vt=0;vt<=Y*6;vt++){const xt=vt/6,Tt=Math.min(Y-1,Math.floor(xt)),At=Q[Tt].clone().lerp(Q[Tt+1],xt-Tt),ut=Q[Tt+1].clone().sub(Q[Tt]).normalize();vt===Y*6?ut.copy(O):Tt>0&&vt%6===0&&ut.add(Q[Tt].clone().sub(Q[Tt-1]).normalize()).normalize();const jt=Re.lerp($[Tt][3],$[Tt+1][3],xt-Tt);ot(At,ut,jt,xt)}const it=Q[Y],lt=$[Y][3],st=(vt,xt)=>ot(it.clone().addScaledVector(O,vt*lt),O,xt*lt,Y+vt,!0);U?(st(.45,.835),st(.86,.49)):(st(.38,.9),st(.7,.71),st(.77,.59),st(.69,.49));const dt=new mo().setFromPoints(ft);dt.setIndex(at),dt.computeVertexNormals(),w.push(dt);const gt=(vt,xt)=>{const Tt=new mo().setFromPoints(vt),At=[];for(let ut=1;ut<ct-1;ut++)At.push(0,xt?ut:ut+1,xt?ut+1:ut);return Tt.setIndex(At),Tt.computeVertexNormals(),Tt};if(w.push(gt(ft.slice(0,ct),!0)),(U?w:Lt).push(gt(ft.slice(-ct),!1)),!U&&lt>.12){const vt=it.x<-175.35,xt=new rt(vt?-.62:.37,vt?.04:.21,1).normalize(),Tt=it.clone().lerp(Q[Y-1],vt?.28:.13),At=Tt.clone().addScaledVector(xt,1.59*lt),ut=At.clone().addScaledVector(xt,.13*lt);T(Tt.x,Tt.y,Tt.z,At.x,At.y,At.z,.86*lt,.61*lt),T(At.x,At.y,At.z,ut.x,ut.y,ut.z,.61*lt,.44*lt);const jt=new Sl(.53*lt,14);jt.applyQuaternion(new _s().setFromUnitVectors(new rt(0,0,1),xt));const yt=At.clone().addScaledVector(xt,.09*lt);Lt.push(jt.translate(yt.x,yt.y,yt.z))}};K([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),K([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),K([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),K([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),K([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const nt=Yt(122205);for(const[$,U,Q,Y]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const ct=J($,U,Q);for(let ft=0;ft<16;ft++){const at=ft*2.4;ye(d,ct.x+Y*.68*Math.cos(at),ct.y+Y*.68,ct.z+Y*.68*Math.sin(at),y(nt,.2,1.4),at,0,y(nt,.07,.14),Ke(nt,2))}}j.push({x:-175.35,z:7,r:.3}),I.push({x:-175.35,z:7,kind:"cicada"})}ze(-158.37,62.56,4,2.2,!0),ze(-139,47,5,3,!1),ze(-166.5,79.7,4.2,2.4,!0);const Jt=Qt();_e(-188.4,75.6,9),Jt();for(const[D,L,Z]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])_e(D,L,Z);const de=Qt();_e(-190,12,10),je(-187.5,22,9),je(-187,18,8.5),de(),ze(-193.2,20.6,5.7,3.6,!1);for(const[D,L,Z]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])je(D,L,Z);const Ce=(D,L,Z)=>{for(let K=0;K<34;K++){const nt=K/34,$=.15+nt*1.15,U=new ge(y(a,.1,.14),y(a,.2,.25),y(a,.15,.19));ye(f,D,.04,L,-$,K*2.399+a()*.2,0,Z*(1.05-nt*.45)*y(a,.9,1.1),U)}j.push({x:D,z:L,r:.35*Z+.2})},c0=new mo;{const D=[],L=[],Z=[],J=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],K=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const nt of[-1,1]){let $=-1;for(let U=0;U<J.length;U++){const Q=J[U],Y=nt<0?U===4||U===8:U===6||U===9;for(const ct of Y?[-1,1]:[0]){const ft=D.length/3;for(const at of[0,.48,1]){const tt=nt*at,O=tt*K[U],ot=Q*(1-Q),it=Q+ot*at*.18+ct*at*at*.014,lt=.39*Q*Q*Q+ot*(.23*at*at+.07*tt*Math.sin(19*Q))+.014*ct*at*at+.007*(1-at)*Q;D.push(O,it,lt),L.push(2.5+.5*tt,Q)}if($>=0&&ct!==1)for(let at=0;at<2;at++){const tt=$+at,O=ft+at;nt>0?Z.push(tt,tt+1,O,O,tt+1,O+1):Z.push(tt,O,tt+1,O,O+1,tt+1)}$=ft}}}c0.setAttribute("position",new G0(D,3)),c0.setAttribute("uv",new G0(L,2)),c0.setIndex(Z),c0.computeVertexNormals(),c0.computeBoundingSphere(),c0.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const x0=new eo(c0,t.leaves),Qe=[],Oe=(D,L,Z=1,J=!1)=>{J&&Qe.push([D,L]);for(let K=0;K<12;K++){const nt=a()*6.3,$=y(a,.1,.6);if(J){const U=y(a,-.3,.3),Q=y(a,.5,.75)*Z,Y=Ke(a,0),ct=K/11,ft=.29*$+.42*ct,at=(.73-.45*ct+.19*U)*Z*(D===-178.87?1:.77),tt=Math.sin(ft)*at,O=D+Math.sin(nt)*tt,ot=Math.cos(ft)*at,it=L+Math.cos(nt)*tt;if(T(D,0,L,O,ot,it,.012*Z,.005*Z),ye(f,D,.01,L,ft+.11,nt,0,at*.75,Y.clone().lerp(new ge(.18,.13,.045),ct).multiplyScalar(.68)),K===7||K===10)continue;$o.set(ft+.65*ct*ct,nt+1.5*U,U,"YXZ"),co.set(.49+.16*ct,.69-.33*ct,.19+.58*ct).multiplyScalar(Q);const lt=new ge(.37,.43,.23).lerp(new ge(.51,.45,.16),ct);x0.add(ro.compose(To.set(O,ot,it),Jo.setFromEuler($o),co),Y.lerp(lt,.81).multiplyScalar(.87+U));continue}T(D,0,L,D+Math.sin(nt)*Math.sin($)*.5*Z,Math.cos($)*.5*Z,L+Math.cos(nt)*Math.sin($)*.5*Z,.012*Z,.01*Z),ye(f,D+Math.sin(nt)*Math.sin($)*.5*Z,Math.cos($)*.5*Z,L+Math.cos(nt)*Math.sin($)*.5*Z,-$-.2,nt,y(a,-.3,.3),y(a,.5,.75)*Z,Ke(a,0))}for(let K=0;K<4;K++){const nt=D+y(a,-.25,.25),$=y(a,.85,1.1)*Z,U=L+y(a,-.25,.25);T(D,0,L,nt,$,U,.009*Z,.005*Z),ye(m,nt,$,U,0,a()*6,1.4,.06,new ge(.8,.28,.03))}j.push({x:D,z:L,r:.4})},Pe=Qt();_e(-169.9,11.6,5.4),Pe();const e0=Qt();_e(-169.7,28.4,4.3),e0(),Oe(-178.87,26.5,2.4,!0),Oe(-178.15,26.19,2.1,!0);const f0=Qt();Oe(-172.2,28.4),f0(),Ce(-178,28.1,.75);const u0=Qt();Ce(-183.1,12.5,.9),u0(),Ce(-169.4,12.2,.7);const b0=(D,L,Z,J,K,nt,$=0,U=0)=>{const Q=Math.hypot(Z-D,J-L),Y=(Z-D)/Q,ct=(J-L)/Q,ft=new Qo(Q-$,K-.08,nt-.1);if(U>0){const tt=ft.getAttribute("position");for(let O=0;O<tt.count;O++)tt.getX(O)<0&&tt.setX(O,tt.getX(O)+U)}ft.rotateY(-Math.atan2(ct,Y)),ft.translate((D+Z-$*Y)/2,(K-.08)/2,(L+J-$*ct)/2),x.push(ft);const at=Math.round(Q*nt*260*_);for(let tt=0;tt<at;tt++){const O=y(a,0,Q-$),ot=a();let it=y(a,-.5,.5)*nt,lt=y(a,.05,K);ot<.4?lt=K+y(a,-.04,.02):it=(ot<.7?-.5:.5)*nt+y(a,-.03,.03);const st=O<U?ts([i.mats,i.cols]):void 0;ye(i,D+Y*O-ct*it,lt,L+ct*O+Y*it,y(a,-1.5,1.5),a()*6.3,y(a,-1,1),.07*y(a,.8,1.2),Ke(a,1)),st==null||st()}for(let tt=.3;tt<Q-$;tt+=.6)j.push({x:D+Y*tt,z:L+ct*tt,r:nt*.5+.05})};for(const[D,L,Z]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const J=D<=.2?Qt(!0):void 0,K=D===3.1?4.75-D:0;b0(...pt(p0,D,1.23),...pt(p0,L,1.23),Z,.59,0,K);for(let nt=D+.28;nt<L;nt+=.47){const[$,U]=pt(p0,nt,1.11),Q=nt<D+K?Qt(!0):void 0;W($,Z-.1,U,.24,95,0,d,.072,{col:()=>new ge(.36,.45,.84),frac:.24,sc:m,size:.043}),Q==null||Q()}J==null||J()}{const D=Yt(22862540),L=new Qo(2,2,2,27,9,6).toNonIndexed(),Z=L.getAttribute("position");for(let gt=0;gt<Z.count;gt++){const vt=Z.getX(gt),xt=Z.getY(gt),Tt=Z.getZ(gt),At=Re.smoothstep(xt,.35,1),ut=1-Re.smoothstep(vt,-1,-.74),jt=1.63+1.49*vt+ut*(.093*Tt*Tt+.06*At),yt=Re.smoothstep(jt,2.02,3.1),kt=1.29-.15*ut+.044*Math.sin(jt*5+Tt)+.024*Math.cos(13*jt-Tt)-.047*Tt*Tt,St=Re.lerp(kt,1.46,yt),It=xt===-1?-.01:.24+(St-.24)*(.5+.5*xt),Ct=Re.clamp(.235+.2*jt,.425,.835),Ft=1-Re.smoothstep(It-Ct,.03,.35),Ot=1.284+Tt*(.235-.042*At-.046*ut)+.013*Math.sin(9*jt+xt),ne=Re.lerp(Ot,1.23+.245*Tt,yt),le=Re.lerp(ne,.984+.009*Math.sin(13*jt),Ft*Math.max(0,-Tt)),[Ae,Be]=pt(p0,jt,le);Z.setXYZ(gt,Ae,It,Be)}L.computeVertexNormals(),x.push(L);const J=new rt,K=new rt,nt=new rt,$=new rt,U=new rt,Q=new rt,Y=new rt,ct=new X0,ft=new rt,at=new rt,tt=Yt(25402286),O=Yt(22862541),ot=new Ms(J,K,nt);for(let gt=0;gt<Z.count;gt+=3){J.fromBufferAttribute(Z,gt),K.fromBufferAttribute(Z,gt+1),nt.fromBufferAttribute(Z,gt+2),ot.getNormal($);const vt=-$.x*p0.cx-$.z*p0.cz,xt=-$.x*p0.ax-$.z*p0.az,Tt=Math.max(.08,vt,xt*1.52,$.y*.55),At=Math.floor(685*Math.sqrt(_)*ot.getArea()*Tt+D());for(let ut=0;ut<At;ut++){Y.lerpVectors(J,K,D()).lerp(nt,1-Math.sqrt(D()));const[jt,yt]=ve(p0,Y.x,Y.z);if(Y.y<Math.min(.87,Math.max(.45,.26+.2*jt)))continue;Q.set(0,1,0),Math.abs($.y)>.94&&Q.set(1,0,0),Q.cross($).normalize().applyAxisAngle($,tt()*Math.PI);const kt=Re.smoothstep(Y.y,.58,1.37),St=Re.smoothstep(jt,2.16,3.1),It=Re.smoothstep(jt,.31,2.95)*(.36+.64*kt),Ct=Ke(tt,tt()<.26+.55*It?2:1).multiplyScalar((y(tt,.86,1.51)+.28*kt)*(1+.19*It));Ct.r*=1+.28*kt+.21*It,Ct.b*=1-.14*kt-.17*It;for(const Ft of[-1,1]){U.copy(Q).multiplyScalar(Ft).addScaledVector($,y(tt,.27,.83)),U.y+=y(tt,-.21,.16)+.25*kt,U.normalize(),ft.crossVectors(U,$).normalize().applyAxisAngle(U,y(tt,-.62,.62)),ct.makeBasis(ft,U,at.crossVectors(ft,U));const Ot=.89*(yt-.921);ct.scale(at.setScalar(Math.min(Ot,y(tt,.049-.01*St,.09-.025*St)))).setPosition(Y),i.add(ct,Ct.clone().multiplyScalar(y(tt,.79,1.18)))}if(Y.y>1.01&&yt<1.26&&O()<.031){const Ft=new ge(.35,.48,.91).multiplyScalar(y(O,.81,1.13));for(let Ot=0;Ot<4;Ot++)ye(m,Y.x,Y.y,Y.z,O()*6,Ot*2.4,O()*6,y(O,.024,.043),Ft)}}}const it=new Qo(2,2,2,20,9,5).toNonIndexed(),lt=it.getAttribute("position");for(let gt=0;gt<lt.count;gt++){const vt=lt.getX(gt),xt=lt.getY(gt),Tt=lt.getZ(gt),At=4.033+.941*vt,ut=Re.smoothstep(At,3.1,3.44),jt=Re.smoothstep(At,3.77,4.38),yt=jt*Math.sin(Math.PI*Re.clamp((At-3.77)/1.31,0,1)),kt=Tt*Tt*Re.smoothstep(xt,.48,1),It=.588+(1.46+ut*(.029+.019*Math.sin(At*9+Tt)-.043*kt)+yt*(.21-.109*kt+.016*Math.cos(21*At))-.588)*(.5+.5*xt),Ct=Re.smoothstep(It,.845,1.22),Ot=1.23+(.245+ut*(.009*Math.sin(At*11+xt)-.046*kt)+yt*(.02-.08*xt*xt))*Tt+ut*(.042-.018*jt)*(1-Ct),[ne,le]=pt(p0,At,Ot);lt.setXYZ(gt,ne,It,le)}it.computeVertexNormals(),x.push(it);const st=Yt(22862544),dt=Yt(22862555);for(let gt=0;gt<lt.count;gt+=3){ot.setFromAttributeAndIndices(lt,gt,gt+1,gt+2),ot.getNormal($);const vt=-$.x*p0.cx-$.z*p0.cz,xt=Math.max(0,vt,$.y*.36),Tt=Math.floor(1990*Math.sqrt(_)*ot.getArea()*xt+st());for(let At=0;At<Tt;At++){Y.lerpVectors(J,K,st()).lerp(nt,1-Math.sqrt(st()));const[ut,jt]=ve(p0,Y.x,Y.z);if(Y.y<.865)continue;const yt=Re.smoothstep(ut,3.82,4.49),kt=y(st,.042,.067)+yt*y(st,.009,.032),St=Math.min(kt,.88*(5.02-ut),.88*(jt-.922));if(St<.029)continue;Q.set(0,1,0),Math.abs($.y)>.94&&Q.set(1,0,0),Q.cross($).normalize().applyAxisAngle($,st()*6.28),U.copy(Q).addScaledVector($,y(st,.36,1.12)),U.y+=y(st,-.17,.56),U.normalize(),ft.crossVectors(U,$).normalize().applyAxisAngle(U,y(st,-.58,.58)),ct.makeBasis(ft,U,at.crossVectors(ft,U)),ct.scale(at.setScalar(St)).setPosition(Y);const It=Re.smoothstep(Y.y,.86,1.45),Ct=Re.smoothstep(ut+.055*Math.sin(18*Y.y),4.13,4.97),Ft=Ke(st,st()<.81-.19*yt?2:0);Ft.r*=1.31+.19*It-.09*yt,Ft.b*=.78-.09*It+.12*yt,Ft.multiplyScalar((y(st,.94,1.82)+It*.42)*(.8+.2*It)*(1-.35*Ct)),i.add(ct,Ft),vt>.55&&dt()<yt*(.13+.32*Ct)*It&&(U.applyAxisAngle($,y(dt,1.45,3.17)),ft.crossVectors(U,$).normalize(),ct.makeBasis(ft,U,at.crossVectors(ft,U)),ct.scale(at.setScalar(St*y(dt,.72,.98))).setPosition(Y),i.add(ct,Ft.multiplyScalar(y(dt,1.15,1.45))))}}}const d0=D=>.091+.51*Re.smoothstep(D,2.02,4.04),M0=Yt(31702363),$0=[],z0=new eo(new mo,t.leaves),F0=new eo(z0.geo,t.leaves),P0=(D,L,Z,J,K)=>{const nt=Math.sin(17*D.x+11*D.y-6*D.z)*Math.cos(9*D.z+13*D.y),$=Re.smoothstep(.54*Z-.46*nt,.31,.91),U=J?new ge(.083,.117,.068):new ge(.068,.093,.045);if(L?U.lerp(J?new ge(.222,.272,.108):new ge(.184,.213,.076),.49+.34*Z+.15*nt):(U.lerp(J?new ge(.135,.147,.071):new ge(.099,.102,.048),$),Z<.17&&U.multiplyScalar(.66)),K!==void 0){const Q=Re.smoothstep(K,.012,.059),Y=(L?.79:.51)+(L?.38:.71)*Q;U.r*=Y*(.88+.12*Q),U.g*=Y,U.b*=Y*(1.17-.17*Q)}return U.multiplyScalar(.61+.74*Z+.15*nt)},Ds=D=>Re.smoothstep(Math.sin(13*D.x-8*D.z+9*D.y)*Math.cos(12*D.y+7*D.z)+.41*Math.cos(24*D.z-15*D.x-17*D.y)+.24*Math.sin(38*D.y+27*D.x),.24,1.06),U0=Yt(317016),N0=Yt(316716),k0=Yt(317018),L0=new eo(z0.geo,t.leaves),Ws=(D,L,Z,J,K=1)=>{const nt=(ft,at,tt,O)=>{T(ft.x,ft.y,ft.z,at.x,at.y,at.z,tt,O,P);const ot=P[P.length-1].getAttribute("uv");for(let it=0;it<ot.count;it++)ot.setX(it,ot.getX(it)+2)},$=new rt(0,1,0).projectOnPlane(L).normalize().applyAxisAngle(L,y(J,-1.42,1.42)),U=D.clone().addScaledVector($,K*y(J,.023,.057)).addScaledVector(L,K*y(J,.026,.043)),Q=K*y(U0,.48,1.06),Y=D.clone().lerp(U,y(U0,.29,.73)).addScaledVector(L,K*y(U0,-.007,.012));nt(D,Y,.0048*Q,.0037*Q),nt(Y,U,.0037*Q,.0029*Q);const ct=J()<.5?-1:1;for(const ft of[ct,-ct]){const at=$.clone().applyAxisAngle(L,ft*y(J,.25,1.2)),tt=U.clone().addScaledVector(at,K*y(J,.022,.052)).addScaledVector(L,K*y(J,.001,.014)),O=ft===ct?U:Y.clone().lerp(U,y(U0,0,1));nt(O,tt,.00275*Q,.0011*Q);const ot=at.applyAxisAngle(L,ft*y(J,-.68,.92)).addScaledVector(L,y(J,.18,.66)).normalize(),it=new rt().crossVectors(ot,L).normalize().applyAxisAngle(ot,y(J,-.61,.61)),lt=K*y(J,.032,.064);if(ro.makeBasis(it,ot,it.clone().cross(ot)).scale(co.set(lt*y(J,.78,1.19),lt,lt)).setPosition(tt),F0.add(ro,P0(tt,J()<.31,J(),Z)),U0()<.74){const st=O.clone().lerp(tt,y(U0,.14,.74)),dt=ot.clone().applyAxisAngle(L,ft*y(U0,.92,2.46)),gt=st.clone().addScaledVector(dt,K*y(U0,.004,.016));nt(st,gt,.00155*Q,84e-5*Q),it.crossVectors(dt,L).normalize().applyAxisAngle(dt,y(U0,-1,1));const vt=K*y(U0,.026,.056);ro.makeBasis(it,dt,it.clone().cross(dt)).scale(co.set(vt*y(U0,.79,1.35),vt,vt)).setPosition(gt),F0.add(ro,P0(gt,U0()<.23,U0(),Z).multiplyScalar(.83))}}};{const D=z0.geo,L=[0,0,0],Z=[-.008,.361,.061],J=[.009,.696,.013],K=[.023,1,-.174],nt=[L,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],K],$=[L,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],K],U=[],Q=[],Y=[];for(const ut of[nt,$]){const jt=U.length/3;for(const St of[...ut,Z,J]){const It=St===L||St===Z||St===J||St===K;U.push(...St),Q.push(It?2.5:ut===nt?2:3,St[1])}const yt=jt+ut.length;for(const[St,It,Ct]of[[yt,jt,jt+3],[yt,jt+3,jt+7],[yt,jt+7,yt+1],[yt+1,jt+7,jt+10]])ut===nt?$0.push(St,Ct,It):$0.push(St,It,Ct);const kt=(St,It,Ct)=>{ut===nt?Y.push(St,Ct,It):Y.push(St,It,Ct)};for(let St=jt;St<yt-1;St++){const It=ut[St-jt][1]<.5;kt(It?yt:yt+1,St,St+1),It&&ut[St-jt+1][1]>=.5&&kt(yt,St+1,yt+1)}}D.setAttribute("position",new G0(U,3)),D.setAttribute("uv",new G0(Q,2)),D.setIndex(Y),D.computeVertexNormals();const ct=Qt();b0(...pt(qe,-.3,-1.6),...pt(qe,-3.7,-1.6),.74,.68),ct();const[ft,at]=pt(qe,-.44,-1.79);j.push({x:ft,z:at,r:.31});const tt=i.mats.length;b0(...pt(qe,-.3,1.6),...pt(qe,-3.7,1.6),1.1,.68),(yl=x.pop())==null||yl.dispose();const O=new Qo(2,2,2,32,7,8).toNonIndexed(),ot=O.getAttribute("position"),it=new Float32Array(ot.count);G&&(z0.clipped=new Set);for(let ut=0;ut<ot.count;ut++){const jt=ot.getX(ut),yt=ot.getY(ut),kt=ot.getZ(ut),St=.5+.5*yt,It=Re.smoothstep(jt,.76,1),Ft=(.292+.08*Re.smoothstep(St,.03,.21)+.021*Math.sin(31*jt+7*kt-6*yt)*Math.cos(15*yt+9*kt))*(1-.19*St**7),Ot=(.375-.156*Re.smoothstep(St,.07,.27))*(1-jt)/2+1.8*(1+jt)+It*Ft*Math.sqrt(Math.max(0,1-kt*kt)),ne=1.84-.047*Ot-.074*kt*kt+.042*Math.sin(5*Ot+kt)-.038*It,le=.572+.043*Math.cos(6*Ot+2*kt)+.066*It+.02*Math.sin(17*Ot+3*kt);if(St===0){const Ee=Re.smoothstep(kt,-.12,.74),Fe=Math.min(Math.abs(Ot-1.26)/.19,Math.abs(Ot-2.41)/.23,Math.abs(Ot-3.08)/.17),Xe=1-Re.smoothstep(Fe,.12,1),i0=.653+.027*Math.sin(22*Ot+3*kt),m0=(1-Re.smoothstep(Math.abs(kt+.5),0,.6))*(1-Re.smoothstep(Fe,1,1.75));it[ut]=Math.max(0,i0-le)*Ee*Xe-(le-.458)*m0}const Ae=Re.lerp(le,ne,St),[Be,Ne]=pt(qe,-Ot,1.775+d0(Ot)-kt*Ft+.008*Math.sin(11*Ot+yt));ot.setXYZ(ut,Be,Ae,Ne)}x.push(O);const lt=new Ms,st=new rt,dt=new rt,gt=new rt,vt=new rt,xt=new rt(0,1,0),Tt=Yt(3170024);let At=tt;for(let ut=0;ut<ot.count;ut+=3){if(lt.a.fromBufferAttribute(ot,ut),lt.b.fromBufferAttribute(ot,ut+1),lt.c.fromBufferAttribute(ot,ut+2),lt.getNormal(st),st.y<-.6)continue;const jt=-(st.x*qe.cx+st.z*qe.cz),yt=-(st.x*qe.ax+st.z*qe.az),kt=Math.max(.28,jt,yt,st.y*.73),St=Math.floor(1080*Math.sqrt(_)*kt*lt.getArea()+M0());for(let It=0;It<St;It++){const Ct=M0(),Ft=1-Math.sqrt(M0());if(dt.lerpVectors(lt.a,lt.b,Ct).lerp(lt.c,Ft),dt.y<.542)continue;const[Ot,ne]=ve(qe,dt.x,dt.z),le=ne-d0(-Ot);if(Ot>-.32)continue;const Ae=Math.sin(12*Ot+7*le-9*dt.y)*Math.cos(14*dt.y+7*Ot)+.46*Math.sin(25*Ot+18*le+13*dt.y),Be=M0()<.145+.095*Ae;vt.copy(Math.abs(st.y)>.95?new rt(1,0,0):xt).cross(st).normalize().applyAxisAngle(st,Ae*2.1+y(M0,-1.46,1.46)),gt.copy(vt).addScaledVector(st,y(M0,.45,1.35)),gt.y+=Be?.68:y(M0,-.89,.07),gt.normalize(),vt.crossVectors(gt,st).normalize().applyAxisAngle(gt,y(M0,-.58,.58));const Ne=Math.min(.14,le-1.26,2.32-le),Ee=Ds(dt),Fe=Math.min((Be?y(M0,.023,.061):y(M0,.038,.1))*(1-.48*Ee),Math.max(0,Ne)/1.1,(dt.y-.508)/1.1),Xe=Re.lerp(Re.lerp(it[ut],it[ut+1],Ct),it[ut+2],Ft),i0=Xe?dt.clone().setY(dt.y+Xe):dt,m0=new X0().makeBasis(vt,gt,vt.clone().cross(gt)).scale(new rt(Fe*y(M0,.71,1.32),Fe,Fe*y(M0,.59,1.36))).setPosition(i0),l0=P0(dt,Be,M0(),!1,Fe*gt.dot(st)),w0=Re.smoothstep(le,1.66,2.04)*(1-Math.max(0,st.y));if(l0.multiplyScalar((.86+.27*Ae+.19*(dt.y-1))*(1-.33*w0)*(1-.42*Ee)),jt>.52&&dt.y>.65&&dt.y<1.58&&k0()<.48+.38*Ee){const V0=gt.clone().projectOnPlane(st).normalize(),to=Math.min(.068,Ne*.85);for(let ho=0;ho<2;ho++){V0.applyAxisAngle(st,y(k0,1.76,3.52));const Po=V0.clone().addScaledVector(st,y(k0,.14,.42)).normalize(),$s=Po.clone().cross(st).normalize().applyAxisAngle(Po,y(k0,-.66,.66)),on=to*y(k0,.54,1);ro.makeBasis($s,Po,$s.clone().cross(Po)).scale(co.set(on*y(k0,.56,.97),on,on*.65)).setPosition(i0),L0.add(ro,P0(dt,!1,k0(),!1).multiplyScalar(y(k0,.31,.73))),Xe>.008&&(ho||on<.054)&&((Ml=z0.clipped)==null||Ml.add(L0.mats[L0.mats.length-1]))}}At<i.mats.length?(F0.add(m0,l0),i.mats[At]=m0.scale(co.set(.54,.46,.54)).setPosition(i0.clone().addScaledVector(st,-.013)),i.cols[At++]=l0.multiplyScalar(.36)):z0.add(m0,l0),(jt>.66||yt>.66)&&dt.y>.71&&dt.y<1.48&&Ot<-.54&&le>1.34&&le<2.15&&Tt()<.027+.16*Ee&&Ws(i0,st,!1,Tt,Math.min(1,(le-1.26)/.2,(2.32-le)/.2))}}for(let ut=0;ut<ot.count;ut++)it[ut]&&ot.setY(ut,ot.getY(ut)+it[ut]);O.computeVertexNormals()}const Zo=Qt(!0);b0(v0.x0+.6,v0.z1-.55,v0.x1-2.2,v0.z1-.55,.85,.7,v0.x1-2.2-Ol),Zo();const Pn=Qt();b0(v0.x0+.5,v0.z0+.8,v0.x0+.5,v0.z1-2.6,.95,.7),Pn();const h1=Qt();b0(v0.x0+1.2,v0.z0+.5,v0.x1-3,v0.z0+.5,.8,.6),h1();const Xh=(D,L,Z)=>{const{point:J,rise:K,dx:nt,dz:$}=Us[D],{inset:U,depth:Q=.7,height:Y=.9}=gr,ct=Z-L,ft=2.31*D,at=dt=>{const gt=dt+ft;return Y+.047*Math.sin(4.1*gt)+.039*Math.sin(7.6*gt+ft)+.024*Math.sin(15.1*gt)+(D>=4?.047:0)},tt=(dt,gt)=>Q*.41+Math.sin(Math.PI*gt)*(.072+.044*Math.sin(5.1*dt+ft)+.021*Math.cos(12*dt+3*gt))-.072*gt**6,O=new Qo(ct,1,1,Math.ceil(ct/.14),5,4),ot=O.getAttribute("position");for(let dt=0;dt<ot.count;dt++){const gt=ot.getX(dt)+ct/2+L,vt=ot.getY(dt)+.5,xt=ot.getZ(dt)*2,Tt=xt>0?tt(gt,vt):Q*.41-.039*vt**5;ot.setY(dt,vt*(at(gt)-.044-.072*xt**4)),ot.setZ(dt,xt*Tt)}O.computeVertexNormals(),O.rotateY(-Math.atan2($,nt));const[it,lt]=J((L+Z)/2,U);x.push(O.translate(it,K,lt));const st=Yt(2206e3+D);for(let dt=0;dt<ct*650*_;dt++){const gt=y(st,L,Z),vt=st(),xt=vt<.32,Tt=xt?1:y(st,.14,.98),At=xt?y(st,-1,1):vt<.86?1:-1,ut=At*(At>0?tt(gt,Tt):Q*.41-.039*Tt**5),[jt,yt]=J(gt,U-ut-y(st,-.012,.049)),kt=Tt*(at(gt)-.072*At**4)+y(st,-.032,.021),St=.5+.3*Math.sin(3.8*gt+ft)+.2*Math.sin(10.9*gt+ft),It=Ke(st,st()<.13+.52*St?2:1);It.r*=1.23+.32*St,It.g*=.68+.21*St,It.multiplyScalar((.54+.68*Tt)*(.68+.69*St)),ye(i,jt,K+kt,yt,st()*6,dt*2.4,st()*6,y(st,.064,.11),It)}};for(const[D,L]of[[_f,bh],[gr,Us]]){const Z=L===Us,J=Yt(Z?22062204:22052204),{inset:K,depth:nt=.7,height:$=.9}=D;for(const U of D.edges){const{solid:Q,len:Y,dx:ct,dz:ft,rise:at,point:tt}=L[U];for(const[O,ot]of Q){const it=O+(Z&&U===4?.48:O>0?.12:U===0?.15:-.08),lt=ot-(Z?U===2?.48:U===8?.84:-.08:ot<Y||U===1?.12:U===6?.15:-.08);if(Z){Xh(U,it,lt);continue}const[st,dt]=tt((it+lt)/2,K),gt=new Qo(lt-it,$-.075,nt-.12);gt.rotateY(-Math.atan2(ft,ct)),x.push(gt.translate(st,at+($-.075)/2,dt));for(let vt=0;vt<(lt-it)*650*_;vt++){const xt=y(J,it,lt),Tt=J(),At=$+.025*Math.sin(xt*6)+.013*Math.sin(xt*11),ut=Tt<.38?At+y(J,-.036,.02):y(J,.09,At),jt=Tt<.38?y(J,-.5,.5):Tt<.82?-.46:.46,[yt,kt]=tt(xt,K+nt*jt+y(J,-.025,.025)),St=Ke(J,J()<.22?2:1).multiplyScalar(.64+.52*ut);ye(i,yt,at+ut,kt,J()*6,vt*2.4,J()*6,y(J,.052,.092),St)}}}}{const D=(ut,jt,yt)=>{const[kt,St]=pt(qe,ut,jt);return new rt(kt,yt,St)},L=(ut,jt,yt)=>{const kt=new Qs(ut),St=Math.max(48,3*yt),It=[{p:ut[0],radius:jt[0]}];for(let Ee=1;Ee<ut.length;Ee++){const Fe=Math.max(1,Math.ceil(ut[Ee].distanceTo(ut[Ee-1])/.076));for(let Xe=1;Xe<=Fe;Xe++)It.push({p:kt.getPoint((Ee-1+Xe/Fe)/(ut.length-1)),radius:Re.lerp(jt[Ee-1],jt[Ee],Xe/Fe)})}const Ct=It.length-1,Ft=[],Ot=[],ne=[],le=(jt[0]+jt[jt.length-1])*.5;for(let Ee=0;Ee<=Ct;Ee++){const{p:Fe,radius:Xe}=It[Ee],i0=Ee===0||Ee===Ct?0:Math.max(0,Math.min(.008,.22*(Fe.y-It[Ee-1].p.y),.22*(It[Ee+1].p.y-Fe.y)));for(let m0=0;m0<St;m0++){const l0=m0*2*Math.PI/St,w0=Fe.y+i0*Math.sin(3*l0+Ee*.5),V0=.047*Math.sin(5*l0+w0*1.1)+.034*Math.cos(9*l0-w0*1.2),to=Math.max(0,Math.sin(16*w0+2*l0))**3,ho=12*l0+1.24*Math.sin(4*l0+w0*1.61)+.63*Math.cos(7*l0-w0*2.4),Po=Re.smoothstep(Math.cos(ho),-.22,.95),$s=Math.sin(6*l0+31*w0+1.25*Math.sin(9*l0-w0*4.3)),on=Math.min(.011,.082*Xe)*Po*(.8+.2*Math.sin(5*l0+3*w0)),nr=Xe*(1+V0+.064*to-.018)-on-.0035*Math.max(0,$s)**4;if(ne.push(-2+le*Math.cos(l0),le*Math.sin(l0)),Ft.push(Fe.x+nr*Math.cos(l0),w0,Fe.z+nr*Math.sin(l0)),Ee===Ct)continue;const sa=Ee*St+m0,sn=Ee*St+(m0+1)%St;Ot.push(sa,sa+St,sn,sn,sa+St,sn+St)}}const Ae=Ct*St,Be=Ae+St;Ft.push(...ut[0].toArray(),...ut[ut.length-1].toArray());for(let Ee=0;Ee<St;Ee++){const Fe=(Ee+1)%St;Ot.push(Be,Ee,Fe,Be+1,Ae+Fe,Ae+Ee)}const Ne=new mo;Ne.setAttribute("position",new G0(Ft,3)),ne.push(-2,0,-2,0),Ne.setAttribute("uv",new G0(ne,2)),Ne.setIndex(Ot),Ne.computeVertexNormals(),w.push(Ne)},Z=D(-6.022,1.554,2.236),J=D(-5.93,1.078,2.84),K=D(-5.75,.55,3.5),nt=D(-5.88,.046,4.39),$=D(-5.49,1.26,3.946);L([D(-7.567,1.724,-.051),D(-7.28,1.66,.6),D(-6.78,1.619,1.25),D(-6.36,1.58,1.75),Z,J,K],[.202,.177,.161,.146,.142,.123,.109],20),L([J,D(-5.993,.71,3.491),nt],[.086,.072,.054],12),L([Z,D(-5.711,1.624,2.903),D(-5.638,1.463,3.268),$],[.107,.092,.074,.056],12);const U=D(-7.55,1.96,1.67),Q=D(-7.37,2.73,3.28),Y=D(-7.95,2.06,4.07),ct=D(-7.97,1.13,3.37),ft=D(-7.82,1.97,1.56),at=D(-7.88,2.49,2.997);L([D(-7.57,1.84,-.046),D(-7.52,1.89,.71),U,D(-7.53,2.35,2.49),Q],[.156,.126,.109,.093,.074],16),L([U,D(-7.72,2.02,2.72),Y],[.088,.074,.053],12),L([D(-7.64,1.72,-.03),D(-7.79,1.61,1.03),D(-7.86,1.53,2.13),ct],[.131,.102,.081,.067],14),L([D(-7.59,1.75,.17),D(-7.77,1.84,.73),ft,D(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),L([D(-7.56,1.83,.36),D(-7.46,1.74,.92),D(-7.42,1.77,1.49)],[.132,.102,.087],10),L([D(-7.13,1.65,.791),D(-6.995,1.74,1.018),D(-6.956,1.799,1.294)],[.125,.097,.082],10),L([U,D(-7.749,2.224,2.215),at],[.097,.085,.057],12);const tt=[],O=[],ot=[],it=[.016,.031,.038,.03,.014,5e-4],lt=it.length-1,st=(lt+1)*3;for(let ut=0;ut<=lt;ut++){const jt=ut/lt,yt=jt*1.06,kt=it[ut],St=Math.sin(yt)/1.06,It=(1-Math.cos(yt))/1.06,Ct=.56*Math.sin(5.65*jt-.84)-.11*Math.sin(11.8*jt);for(const le of[-1,0,1]){const Ae=kt*((.84-.61*jt)*Math.abs(le)+le*Ct),Be=kt*(1-.22*Math.max(0,le*Ct)+.085*le*Math.sin(9.5*jt));tt.push(le*Be,St+Ae*Math.sin(yt),It-Ae*Math.cos(yt)),O.push(2.5+le*.5,jt)}if(ut===lt)continue;const Ft=ut*3,Ot=Ft+2,ne=st+ut;ot.push(Ft,Ft+1,Ft+4,Ft,Ft+4,Ft+3,ne,Ot,Ot+3,ne,Ot+3,ne+1)}for(let ut=0;ut<=lt;ut++){const jt=ut*9+3;tt.push(tt[jt],tt[jt+1],tt[jt+2]),O.push(2.5,ut/lt)}const dt=new mo;dt.setAttribute("position",new G0(tt,3)),dt.setAttribute("uv",new G0(O,2)),dt.setIndex(ot),dt.computeVertexNormals();const gt=new eo(dt,t.fronds),vt=Yt(31702974),xt=Yt(31690317),Tt=Math.max(.8,_),At=(ut,jt,yt,kt)=>{const St=vt()*6.28;yt=Math.ceil(yt*(1.22+.26*Tt));for(let It=0;It<yt;It++){const Ct=It/(yt-1),Ft=Re.smoothstep(Ct,.45,.83),Ot=St+It*2.39996+y(vt,-.095,.095),ne=y(vt,-.19,.19)+.079+1.96*Ct+.63*Ft,le=.18+.82*Re.smoothstep(Ct,.06,.54)-.43*Ft,Ae=Math.min(1,kt*1.18)*y(vt,.74,1.16),Be=Re.smoothstep(Ct+y(xt,-.119,.119),.3,.96),Ee=Ct>.94&&vt()<.17?new ge(.092,.061,.034):new ge(.14,.205,.053).lerp(new ge(.03,.045,.026),Be);Ee.multiplyScalar(y(vt,.57,1.55)*(1-.28*Ct));const Fe=.022*Ae;To.lerpVectors(ut,jt,.18*Ct*Ct*Ae/ut.distanceTo(jt)),To.x+=Math.sin(Ot)*Fe,To.z+=Math.cos(Ot)*Fe;let Xe=kt*y(vt,.83,1.12)*(1-.25*(1-Ct)**5+.28*Ft);if($o.set(ne,Ot,y(vt,-.28,.28),"YXZ"),Jo.setFromEuler($o),ut!==ft&&To.y-Xe<2.09&&Ft>.35){const i0=new rt;for(let m0=0;m0<=lt;m0++){i0.fromArray(tt,m0*9+3).multiply(co.set(Ae,Xe,Xe*le)).applyQuaternion(Jo).add(To);const[l0,w0]=ve(qe,i0.x,i0.z);if(l0>-6.64-.75*Math.max(0,w0-2.4)||l0<-8.58||w0<2.05||w0>3.23){Xe=To.y-2.09;break}}}ro.compose(To,Jo,co.set(Ae,Xe,Xe*le)),gt.add(ro,Ee)}};At(K,J,159,1.16),At(nt,D(-5.993,.71,3.491),154,1.19),At($,D(-5.638,1.463,3.268),131,1.06),At(Q,D(-7.53,2.35,2.49),165,1.17),At(Y,D(-7.72,2.02,2.72),148,1.19),At(ct,D(-7.86,1.53,2.13),146,1.079),At(at,D(-7.749,2.224,2.215),104,.846),At(ft,D(-7.77,1.84,.73),30,.46),s.add(gt.build("north-garden-yucca"))}const tr=[];let Pc=0;{const D=20*Math.PI/180,L=Math.cos(D),Z=Math.sin(D),J=ms.find(nt=>nt.id==="pool-link"),K=Math.round(9e3*_);for(let nt=0;nt<K;nt++){const $=y(a,v0.x0+.9,v0.x1-.3),U=y(a,v0.z0+.9,v0.z1-1);if(Xr($,U))continue;const Q=new ge(y(a,.05,.1),y(a,.12,.2),y(a,.025,.045)),Y=y(a,-.35,.35),ct=a()*6.3,ft=y(a,-.3,.3),at=y(a,.06,.11);if(I5($,U))continue;const tt=$+169.65,O=U-18.1;if(Math.abs(L*tt-Z*O)<.59+.06&&Math.abs(Z*tt+L*O)<.42+.06)continue;const ot=Re.smoothstep(Math.hypot($+169,U-20),1.6,3.4),[it,lt]=ve(qe,$,U),st=Re.smoothstep(Math.max(it+6.4,-it-10.7,lt-15.9,1.7-lt),0,1.7),dt=at*Math.min(.36+.64*ot,.13+.87*st);Pc++,!(kn(J,$,U).d<J.hw+.36+.7*dt)&&(tr.push(Pc),ye(h,$,0,U,Y,ct,ft,dt,Q))}}for(const D of Il.trees.slice(1)){const[L,Z]=D.point;T(L,0,Z,L,D.trunk+.54,Z,.065,.04),W(L,D.trunk+D.crownHeight/2,Z,D.crown/2,960,1,d,.076),j.push({x:L,z:Z,r:.15})}for(const D of Cn.cypresses)je(D.at[0],D.at[1],D.height);for(const D of Ma.planters){const L=D.id===Cn.lamp.bed?Qt(!0):void 0,Z=(D.o[0]+D.o[1])/2;b0(...pt(wo,D.s[0],Z),...pt(wo,D.s[1],Z),D.planting.height,.34);for(let J=D.s[0]+.2;J<D.s[1];J+=.37){const[K,nt]=pt(wo,J,Z),$=D.id==="elena-south-east-bed-mouth"&&J<1.8,U=y(Ht,1.14,1.38);W(K,$?U-.075:U,nt,$?.159:.245,126,0,d,.068,{col:()=>new ge(.85,.15,.025),frac:.12,sc:m,size:.044})}L==null||L()}{const D=Yt(23302358),L=Yt(23302367),Z=new Qo(2,2,2,32,10,4).toNonIndexed(),J=Z.getAttribute("position");for(let At=0;At<J.count;At++){const ut=J.getX(At),jt=J.getY(At),yt=J.getZ(At),kt=1-Re.smoothstep(ut,-1,-.72),St=Re.smoothstep(jt,.38,1),It=3.51+1.64*ut+kt*.07*yt*yt-.035*(1-kt)*St,Ft=.097+(1.28-.94*kt+.042*Math.cos(6*It+yt)+.026*Math.sin(15*It)-.042*yt*yt-.097)*(.5+.5*jt),Ot=Re.smoothstep(Ft,.16,.39),ne=.012*Math.sin(11*It+5*jt),le=-1.125+.072*yt+Ot*(.041-.014*St+ne+yt*(.047-.021*St-.021*kt)),[Ae,Be]=pt(wo,It,le);J.setXYZ(At,Ae,Ft,Be)}Z.computeVertexNormals(),x.push(Z);const K=new Ms,nt=new rt,$=new rt;for(let At=0;At<J.count;At+=3){K.setFromAttributeAndIndices(J,At,At+1,At+2),K.getNormal(nt);const ut=nt.x*wo.cx+nt.z*wo.cz,jt=Math.max(ut,Math.abs(nt.x*wo.ax+nt.z*wo.az),nt.y,0),yt=Math.floor(K.getArea()*jt*2130*Math.sqrt(_)+D());for(let kt=0;kt<yt;kt++){$.lerpVectors(K.a,K.b,D()).lerp(K.c,1-Math.sqrt(D()));const[,St]=ve(wo,$.x,$.z),It=Math.min(y(D,.052,.085),.87*(St+1.222),.87*($.y-.153));if(It<.036)continue;const Ct=Ke(D,D()<.24?2:0).multiplyScalar(y(D,.86,1.53)+.32*$.y);if(ye(i,$.x,$.y,$.z,y(D,.34,2.57),D()*6.28,D()*6.28,It,Ct),$.y>1.13&&ut>.2&&L()<.012)for(let Ft=0;Ft<4;Ft++)ye(m,$.x,$.y,$.z,L()*6,Ft*2.4,L()*6,.036,new ge(.87,.081,.018))}}const U=Yt(23302196),Q=Cn.lamp,Y=f.geo.getAttribute("position");for(const[At,ut,jt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let yt=0;yt<46;yt++){const[kt,St]=pt(wo,At+y(U,-.036,.036),ut+y(U,-.018,.018)),It=y(U,.54,1.18)*jt;$o.set(-y(U,.16,1.08),2.4*yt,y(U,-.3,.3),"YXZ"),ro.compose(To.set(kt,.104,St),Jo.setFromEuler($o),co.setScalar(It));let Ct=!0;for(let Ft=0;Ft<Y.count;Ft++){$.fromBufferAttribute(Y,Ft).applyMatrix4(ro);const[Ot,ne]=ve(wo,$.x,$.z),le=.094*It*Math.abs(Y.getY(Ft));if(ne-le<-1.239||ne+le>-.856||Math.hypot(Ot-Q.s,ne-Q.o)<.096+le||$.y-le<.168&&(Ot-le<.982||ne-le<-1.218||ne+le>-1.032)){Ct=!1;break}}Ct&&f.add(ro,Ke(U,2).multiplyScalar(y(U,.71,1.85)))}const ct=Yt(2265067);for(let At=0;At<24;At++){const[ut,jt]=pt(wo,1.143+y(ct,-.012,.012),-1.541+y(ct,-.012,.012)),yt=y(ct,.19,1.03);ye(f,ut,-.001,jt,-yt,.55+y(ct,-.23,.305),y(ct,-.09,.09),y(ct,.073,.114)+.033*yt,Ke(ct,2).multiplyScalar(y(ct,.82,1.68)))}const ft=(At,ut,jt)=>{const[yt,kt]=pt(wo,At,ut);return new rt(yt,jt,kt)},at=Yt(22872330),tt=new rt,O=(At,ut,jt,yt)=>T(At.x,At.y,At.z,ut.x,ut.y,ut.z,jt,yt),ot=[1.848,-1.073,1.288];let it=ft(1.88,-1.146,.096);for(const[At,ut,jt,yt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...ot,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const kt=ft(At,ut,jt);O(it,kt,.015,.011),it=kt;for(let St=0;St<4;St++){const It=At-yt*(1-.45*St),Ct=St===0?-.963:y(at,-1.09,-.976),Ft=ft(It,Ct,jt+y(at,-.075,.156));O(kt,Ft,.007,.003);for(let Ot=0;Ot<Math.round(48*_);Ot++)tt.lerpVectors(kt,Ft,at()),ye(d,tt.x,tt.y,tt.z,at()*3,2.4*Ot,at()*6,y(at,.038,.081),Ke(at).multiplyScalar(y(at,.92,1.64)));if(St===0&&(jt<.4||jt>1.2))for(let Ot=0;Ot<9;Ot++)tt.lerpVectors(kt,Ft,y(at,.7,1)),ye(m,tt.x,tt.y,tt.z,2.4*Ot,at()*6,at()*6,y(at,.023,.043),new ge(.92,y(at,.035,.14),.012))}}const lt=Yt(22872358),st=(At,ut,jt,yt=1)=>{const kt=new rt,St=new rt,It=new rt,Ct=new rt,Ft=new rt,Ot=new X0;let ne=lt()*Math.PI;for(const[le,Ae,Be]of ut){const Ne=ft(le,Ae,Be);O(At,Ne,jt,.76*jt),jt*=.76,kt.subVectors(Ne,At).normalize();const Ee=.011/(_*At.distanceTo(Ne));for(let Fe=Ee*lt();Fe<1;Fe+=Ee*y(lt,.49,1.69)){tt.lerpVectors(At,Ne,Fe),ne+=y(lt,.88,2.18),St.set(0,1,0),Math.abs(kt.y)>.93&&St.set(1,0,0),St.cross(kt).normalize().applyAxisAngle(kt,ne);const Xe=yt*y(lt,.039,.067)*(.83+Math.min(.25,55*jt));for(const i0 of[-1,1]){It.copy(St).multiplyScalar(i0).applyAxisAngle(kt,y(lt,-.35,.35)),It.addScaledVector(kt,y(lt,.16,.85)),It.y+=y(lt,-.24,.42),It.normalize(),Ct.crossVectors(It,kt).normalize().applyAxisAngle(It,y(lt,-.89,.89)),Ot.makeBasis(Ct,It,Ft.crossVectors(Ct,It)),Ot.scale(Ft.setScalar(Xe*y(lt,.72,1.07))).setPosition(tt);const m0=Ke(lt,lt()<.3?2:0).multiplyScalar(y(lt,.79,1.53));d.add(Ot,m0)}}At=Ne}return At},dt=st(ft(...ot),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),gt=st(dt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),vt=st(dt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);st(gt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),st(gt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const xt=st(ft(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Tt=st(xt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);st(xt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),st(xt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),st(Tt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),st(Tt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),st(Tt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),st(vt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),st(vt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const D of ac){const[L,Z,J,K]=D;for(let nt=0;nt<3800*_;nt++){const $=a(),U=a(),Q=ot=>(1-U)*(L[ot]+(Z[ot]-L[ot])*$)+U*(K[ot]+(J[ot]-K[ot])*$),Y=Q(0),ct=Q(1),ft=y(a,-.38,.38),at=a()*6.28,tt=y(a,.035,.076),O=Ke(a,2);Math.hypot(Y+154.68,ct-61.42)<.445||ye(h,Y,.098,ct,ft,at,0,tt,O)}}{const D=Yt(23422539);for(let L=0;L<3;L++){const Z=L*2.4;for(let J=0;J<5;J++){const K=Z+y(D,-.35,.39),nt=.094+.016*J+y(D,-.007,.007),$=new ks(1,0);$.scale(y(D,.013,.027),y(D,.007,.014),y(D,.021,.043)),$.rotateY(K+y(D,-.82,.82)),$.translate(De+nt*Math.sin(K),.095,we+nt*Math.cos(K)),b.push($)}}for(let L=0;L<37;L++){const Z=D()*Math.PI*2,J=y(D,.137,.257),K=De+J*Math.sin(Z),nt=we+J*Math.cos(Z),$=D()<.39,U=Math.floor(y(D,3,8));for(let Q=0;Q<U;Q++){const Y=$?new ge(.29,.19,.058):Ke(D,2),ct=y(D,.022,.047);$o.set(y(D,.43,1.26),Z+Q*2.4,y(D,-.21,.21),"YXZ"),To.set(K+y(D,-.009,.009),.097,nt+y(D,-.009,.009)),co.set(ct*y(D,1.55,2.65),ct,ct),h.add(ro.compose(To,Jo.setFromEuler($o),co),Y.multiplyScalar(y(D,.61,1.32)))}}}for(const D of[-1,1]){const[L,Z]=pt(J0,-1.55,D*1.34);for(let nt=0;nt<24;nt++)ye(p,L,y0+.08,Z,-y(Ht,.14,.83),nt*2.4,0,y(Ht,.65,1.42),Ke(Ht,0));const[J,K]=pt(J0,rs-1.65,D*.83);g.obox(J,K,1,0,.013,.013,2.82,3.46),W(J,2.78,K,.36,325,1,d,.075);for(let nt=0;nt<6;nt++){const $=nt*2.39;for(let U=0;U<11;U++)ye(d,J+Math.cos($)*.22,2.73-U*.05,K+Math.sin($)*.22,2.1,$+U,0,.135,Ke(Ht,0))}}_e(-122.57,81.95,7.1),ze(-138.07,82.45,4.3,2.2,!0),ze(-142.07,86.45,5.7,3.4,!1),ze(-139.07,98.45,5.5,2.6,!1);for(const[D,L]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Oe(D,L,2.6);b0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let D=0;D<32;D++){const L=D/32,Z=-138.39+L*3.68,J=90.36+L*8.22;W(Z,y(Ht,1.27,1.48),J,y(Ht,.21,.32),90,1,d,.085,{col:()=>new ge(.71,.024,.04),frac:.085,sc:m,size:.057})}b0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let D=0;D<9;D++)W(-134.95-D*.2,1.37,98.66+D*.12,.235,80,1,d,.08,{col:()=>new ge(.71,.024,.04),frac:.09,sc:m,size:.055});const Zh=Qt();b0(-135.95,83.3,-125,82.1,1.15,.65),b0(-124.9,82.1,-118.3,83.5,1.14,.69),Zh(),b0(-118.2,86.22,-117.1,93.57,1.04,.85);const Kh=Qt();b0(-118.6,94.7,-127.7,100.67,.87,.62,.74),Kh();for(const[D,L]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])Oe(D,L,2.38);const Jh=Qt();ze(-112.4,84.9,5.7,3.3,!1),_e(-111.8,89.3,8.7),je(-115.2,86.8,5.4),Jh();const bs=Yt(23612202);for(const D of[-1,1]){const L=($,U,Q)=>{const[Y,ct]=pt(ke,So.a0+$,D*U);return[Y,$e+Q,ct]},Z=L(.58,1.18,0),J=L(.26,1.09,1.19),K=L(.205,.99,2.28);T(...Z,...J,.031,.019),T(...J,...K,.019,.013);const nt=D>0?6:3;for(let $=0;$<nt;$++){const U=.24+.77*$/(nt-1),Q=D>0&&($===2||$===4||$===5),Y=L(.095,U+.08,2.47+bs()*.055),ct=L(-.21,U,Q?2.74+bs()*.26:2.45+bs()*.12);T(...K,...Y,.01,.007),T(...Y,...ct,.007,.004);const ft=L(-.25,U-.08,ct[1]-$e-.16);T(...ct,...ft,.004,.002);for(const[at,tt]of[[Y,ct],[ct,ft]])for(let O=0;O<29*_;O++){const ot=bs(),it=at[0]+ot*(tt[0]-at[0]),lt=at[1]+ot*(tt[1]-at[1]),st=at[2]+ot*(tt[2]-at[2]);ye(d,it,lt,st,bs()*3,O*2.4,bs()*6,y(bs,.064,.125),Ke(bs,1).multiplyScalar(y(bs,.78,1.68))),Q&&O%4===0&&ye(u,it,lt,st,bs()*6,bs()*6,bs()*6,.078,Lo(bs))}}}const Jn=Yt(2361),d1=(D,L,Z=.065)=>{const[J,K]=pt(ke,So.a1-Z,D);return[J,$e+L,K]},fl=d1(-.74,.65),pl=d1(-.49,1.06);T(...d1(-1.09,0,.2),...fl,.026,.018),T(...fl,...pl,.018,.012);for(const D of[-.96,-.69,-.38,-.16,.31,.72,.94]){const L=d1(D*.78-.13,y(Jn,1.43,1.89)),Z=d1(D,y(Jn,1.94,2.24),.1);T(...pl,...L,.008,.005),T(...L,...Z,.005,.002);for(let J=0;J<42*_;J++){const K=Jn(),nt=L[0]+K*(Z[0]-L[0]),$=L[1]+K*(Z[1]-L[1]),U=L[2]+K*(Z[2]-L[2]);ye(d,nt,$,U,Jn()*3,J*2.4,Jn()*6,y(Jn,.055,.098),Ke(Jn,1))}}const Pa=(D,L,Z,J,K,nt,$)=>{const U=L<0||D<0,Q=U?.138:.385,Y=Yt($),ct=new ks(1,3),ft=ct.getAttribute("position"),at=it=>Math.sign(it)*Math.pow(Math.abs(it),U?.47:.86),tt=Q+K*.42;for(let it=0;it<ft.count;it++){const lt=ft.getX(it),st=ft.getY(it),dt=ft.getZ(it),gt=Math.sin(8*lt+4*st+12*dt+$),vt=L+J*at(dt),[xt,Tt]=pt(he,-D+Z*at(lt)+.0101*vt,vt);ft.setXYZ(it,xt,tt+K*at(st)*(.58+.045*gt),Tt)}ct.computeVertexNormals(),x.push(ct);const O=new rt,ot=new rt;for(let it=0;it<nt*_;it++){const lt=3*Math.floor(Y()*ft.count/3);if(O.fromBufferAttribute(ft,lt).lerp(ot.fromBufferAttribute(ft,lt+1),Y()),O.lerp(ot.fromBufferAttribute(ft,lt+2),1-Math.sqrt(Y())),O.y<(U?.198:Q+.004))continue;const st=Re.smoothstep(O.y,tt,Q+K),dt=Ke(Y,1).multiplyScalar(y(Y,.65,1.28)+.46*st);U||dt.multiplyScalar(.68),dt.r*=1.18+.3*st,ye(i,O.x,O.y,O.z,y(Y,.25,1.82),it*2.4,Y()*6.28,y(Y,.036,U?.063:.074),dt)}};Pa(1.128,-1.347,.162,.382,.235,2950,28001),Pa(1.38,-1.128,.205,.161,.224,1820,28002),Pa(1.17,1.27,.16,.22,.13,400,29671),Pa(1.46,1.55,.21,.18,.16,460,29672),Pa(1.23,1.91,.19,.22,.19,510,29673);for(const[D,[L,Z,J,K]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Pa(-1.15,L,J,Z,K,610,21970+D);const en=Yt(2197),Qn=Yt(2799),ta=[],ea=(D,L,Z)=>{const[J,K]=pt(he,D+.0101*L,L);return new rt(J,Z,K)},er=(D,L,Z)=>{T(D.x,D.y,D.z,L.x,L.y,L.z,Z?.005:.009,.002,Z?w:ta);const J=new rt,K=Math.round((Z?16:24)*_);for(let nt=0;nt<K;nt++){J.lerpVectors(D,L,.09+.91*(nt+1)/K);const $=Z?y(Qn,.22,1.44):y(Qn,1.32,2.68),U=Z?y(Qn,.031,.068):y(Qn,.075,.148),Q=Ke(Qn,1).multiplyScalar(y(Qn,.54,1.26));Z?Q.multiply(new ge(1.74,1.11,1.44)):Q.multiply(new ge(1.48,1.23,1.06)),ye(Z?i:d,J.x,J.y,J.z,$,2.4*nt,Qn()*6.28,U,Q)}};for(let D=0;D<28;D++){const L=-1.53+D*.112,Z=ea(1.15,L,.115),J=ea(y(en,1.1,1.19),L,y(en,.19,.28));T(Z.x,Z.y,Z.z,J.x,J.y,J.z,.014,.009);for(let K=0;K<6;K++){const nt=ea(y(en,1.01,1.3),L+y(en,-.096,.096),y(en,.34,.43)+.027*Math.cos(D*.45));er(J,nt,!0)}}const Aa=D=>Rt(D.map(([L,Z,J,K])=>{const nt=ea(L,Z,J),[$,U]=ve(ke,nt.x,nt.z);return[$,U,J,K]}),ta),Qh=[Aa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Aa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Aa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Aa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Aa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Aa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const f1=Yt(21972799);for(const[D,L]of Qh.entries()){const Z=D===0?11:31;for(let J=0;J<Z;J++){const K=L.getPointAt((D===0?.59:.38)+(D===0?.41:.62)*J/(Z-1)),[nt,$]=ve(he,K.x,K.z),U=ea(y(en,1.38,1.66),$+y(en,-.13,.13),K.y+y(en,-.33,.26));er(K,U,!1);const Q=K.clone().lerp(U,.64);er(Q,ea(nt-.0101*$-.12,$+y(en,-.16,.16),U.y+.14),!1);const Y=2+Math.floor(4*f1());for(let ct=0;ct<Y;ct++){const ft=K.clone().lerp(U,y(f1,.22,.98)),at=ea(y(f1,1.26,1.62),$+y(f1,-.12,.12),ft.y+y(f1,-.23,.09));er(ft,at,!1)}}}{const D=Lr.walls.find(tt=>tt.id===Cn.sign.wall),[L,Z]=D.points,J=s0(L,[Z[0]-L[0],Z[1]-L[1]]),K=(tt,O,ot)=>{const[it,lt]=pt(J,tt,-D.thickness/2-ot);return new rt(it,O,lt)},nt=Yt(23422286),$=Yt(22862342),U=(tt,O,ot,it,lt)=>{T(tt.x,tt.y,tt.z,O.x,O.y,O.z,ot,it);const st=new rt;for(let dt=0;dt<Math.round(lt*_);dt++){st.lerpVectors(tt,O,nt());const gt=Ke(nt,1).multiplyScalar(y(nt,.85,1.72));ye(d,st.x,st.y,st.z,y(nt,.44,2.62),dt*2.4,y(nt,-.8,.8),y(nt,.041,.083),gt)}},Q=K(1.76,.064,.29),Y=K(1.65,.52,.139),ct=K(1.71,.93,.115),ft=K(1.44,1.34,.136);U(Q,Y,.026,.019,8),U(Y,ct,.019,.014,16),U(ct,ft,.014,.009,25);const at=[[ft,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ft,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[ct,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[Y,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[tt,O]of at){let ot=tt;for(const[it,[lt,st]]of O.entries()){const dt=K(lt,st,y(nt,.11,.195));U(ot,dt,.009-.0014*it,.006-.001*it,it===0?19:10);const gt=K(lt+.04,st+y(nt,-.07,.054),y(nt,.2,.26));U(dt,gt,.003,.001,12);const vt=st>1?5:3;for(let xt=0;xt<vt;xt++){const Tt=ot.clone().lerp(dt,(xt+.5)/vt),[At]=ve(J,Tt.x,Tt.z),ut=K(At+y($,-.035,.075),Math.min(1.51,Tt.y+y($,-.108,.072)),y($,.206,.312));U(Tt,ut,.003,.001,29)}ot=dt}}for(let tt=0;tt<52;tt++){const O=K(y(nt,1.42,1.95),.07,y(nt,.255,.36)),ot=K(y(nt,1.16,2.17),y(nt,.24,.56),y(nt,.15,.56));U(O,ot,.007,.002,23)}}{const D=Yt(228719),L=Yt(228759),Z=new ks(1,2),J=Z.getAttribute("position"),K=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),.65);for(let tt=0;tt<J.count;tt++){const O=K(J.getX(tt)),ot=K(J.getY(tt)),it=K(J.getZ(tt)),[lt,st]=pt(et,-1.014+.29*O,-.952+.052*it),dt=.348-.045*O+.014*Math.sin(7*O+3*it);J.setXYZ(tt,lt,.052+(.5+.5*ot)*(dt-.052),st)}Z.computeVertexNormals(),x.push(Z);for(const[tt,O]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let ot=0;ot<9;ot++){const[it,lt]=pt(et,tt+y(D,-.021,.021),y(D,-.974,-.935)),st=ot%3-1,[dt,gt]=pt(et,tt+y(D,-.038,.043),-.948+st*.047+y(D,-.013,.013)),vt=O+y(D,-.032,.023)-.022*Math.abs(st);T(it,0,lt,dt,vt,gt,.003,.001);for(let xt=0;xt<3;xt++)ye(d,dt,vt,gt,y(D,.46,1.37),ot*1.84+xt*2.14,y(D,-.49,.49),y(D,.029,.048),Ke(D,2))}const nt=new Ms,$=new rt,U=new rt,Q=new rt,Y=new rt,ct=new rt,ft=new X0,at=Yt(228764);for(let tt=0;tt<J.count;tt+=3){nt.setFromAttributeAndIndices(J,tt,tt+1,tt+2).getNormal(U);const O=-U.x*et.cx-U.z*et.cz,ot=U.x*et.ax+U.z*et.az,it=Math.max(.09,O,-ot,.87*U.y),lt=Math.floor(5400*Math.sqrt(_)*nt.getArea()*it+L());for(let st=0;st<lt;st++){$.lerpVectors(nt.a,nt.b,L()).lerp(nt.c,1-Math.sqrt(L()));const dt=$.y<.177;if(dt&&($.y<.074||O<.15))continue;const gt=dt?at:L;Q.set(0,1,0),Math.abs(U.y)>.95&&Q.set(1,0,0),Q.cross(U).normalize().applyAxisAngle(U,gt()*6.28).addScaledVector(U,y(gt,.29,.96)).normalize(),Y.crossVectors(Q,U).normalize().applyAxisAngle(Q,y(gt,-.64,.64)),ft.makeBasis(Y,Q,ct.crossVectors(Y,Q));const[vt,xt]=ve(et,$.x,$.z),Tt=Math.min(y(gt,.037,.059),.88*(vt+1.356),.88*(-.818-xt)),At=Ke(gt,2).multiplyScalar(y(gt,.65,1.31)+.48*Re.smoothstep($.y,.21,.39));At.r*=1.23,At.b*=.63,d.add(ft.scale(ct.setScalar(Tt)).setPosition($),At)}}}{const D=Yt(23582367),L=Yt(21962245),Z=(O,ot,it)=>{const[lt,st]=pt(et,O,ot);return new rt(lt,it,st)},J=O=>{Rt(O.map(([st,dt,gt,vt])=>{const[xt,Tt]=ve(ke,...pt(et,st,dt));return[xt,Tt,gt,vt]}),ta);const[ot,it,lt]=O[O.length-1];return Z(ot,it,lt)},K=(O,ot,it,lt)=>T(O.x,O.y,O.z,ot.x,ot.y,ot.z,it,lt,ta);J([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const nt=J([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),$=J([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),U=J([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Q=[[nt,-.862,.51,2.72],[nt,-.96,.73,2.98],[nt,-1.18,.64,3.18],[nt,-1.29,.91,2.92],[nt,-1.33,.37,3.14],[U,-1.13,1.09,3.22],[U,-1.39,.82,3.435],[U,-1.63,.51,3.43],[U,-1.71,1.1,3.16],[U,-1.89,.81,3.448],[$,-1.66,.56,2.81],[$,-1.93,.42,3.15],[$,-2.18,.59,3.01],[$,-2.12,.88,3.31],[$,-2.02,1.09,2.94],[$,-1.99,.56,2.76],[nt,-1.21,.65,2.635],[U,-1.66,.69,3.2],[$,-1.99,.59,3.3]],Y=new rt;for(const[O,ot,it,lt]of Q){const st=Z(ot,it,lt);K(O,st,y(D,.009,.015),.006);for(let dt=0;dt<12;dt++){const gt=dt*2.4+y(D,-.44,.44),vt=y(D,.072,.213),xt=O.clone().lerp(st,y(D,.26,.98)),Tt=lt+y(D,-.12,.186),At=Math.max(Math.min(Tt,xt.y)<2.98?.444:.22,it+vt*Math.cos(gt)),ut=Z(ot+vt*Math.sin(gt),At,Tt);K(xt,ut,.004,.002);const jt=Re.smoothstep(Tt,2.68,3.49),yt=Math.round(42*_);for(let kt=0;kt<yt;kt++){const St=Math.sqrt((kt+L())/yt);Y.lerpVectors(xt,ut,St);const It=jt*St,Ct=Ke(L,L()<.39+.61*It?2:1).multiplyScalar(y(L,.73,1.48)+It*1.17);Ct.r*=1.05+.51*It,ye(d,Y.x,Y.y,Y.z,y(L,.38,2.65)-.29*It,gt+2.4*kt,L()*6.28,y(L,.05,.091),Ct)}}}const ct=Z(-1.64,.36,3.124),ft=Z(-1.48,-.05,3.018),at=Z(-1.454,-.247,2.862);K(U,ct,.014,.011),K(ct,ft,.011,.009),K(ft,at,.009,.008);const tt=Yt(21962248);for(const[O,ot,it,lt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const st=Z(O,ot,it);K(at,st,.007,.004);for(let dt=0;dt<7;dt++){const gt=2.4*dt,vt=at.clone().lerp(st,y(tt,.31,.98)),xt=Z(O+lt*Math.cos(gt),ot+.038*Math.sin(gt),it+y(tt,-.107,.073));K(vt,xt,.003,.0015);const Tt=Math.round(34*_);for(let At=0;At<Tt;At++){Y.lerpVectors(vt,xt,Math.sqrt((At+tt())/Tt));const ut=Ke(tt,tt()<.39?2:1).multiplyScalar(y(tt,.73,1.48));ye(d,Y.x,Y.y,Y.z,y(tt,.87,2.73),gt+At*2.4,tt()*6.28,y(tt,.043,.079),ut)}}}}{const D=Yt(21962287),L=Yt(22872197),Z=(at,tt,O)=>{const[ot,it]=pt(et,at,-O);return new rt(ot,tt,it)},J=(at,tt,O,ot)=>T(at.x,at.y,at.z,tt.x,tt.y,tt.z,O,ot),K=Z(1.13,.31,.34),nt=Z(1.19,1.39,.27),$=Z(1.04,1.67,.236),U=Z(.82,2.08,.268);J(K,nt,.032,.022),J(nt,$,.022,.016),J($,U,.016,.011);const Q=[[U,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[U,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[$,[[.81,1.92],[.69,1.86],[.65,1.61]]],[nt,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[U,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[U,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[$,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[at,tt]of Q){let O=at;for(const[ot,[it,lt]]of tt.entries()){const st=Z(it,lt,y(D,.295,.359));J(O,st,.011-.0015*ot,.009-.0014*ot);const dt=lt>2.3?10:4;for(let gt=0;gt<dt;gt++){const vt=O.clone().lerp(st,(gt+.5)/dt),xt=Z(it+y(D,-.018,.098),lt+y(D,Math.abs(it)<.46?-.01:-.075,.132),y(D,.326,.459));J(vt,xt,.004,.0018);const Tt=new rt;for(let ut=0;ut<Math.round(9*_);ut++)Tt.lerpVectors(vt,xt,L()),ye(d,Tt.x,Tt.y,Tt.z,y(L,.42,2.41),ut*2.4,L()*6.28,y(L,.048,.103),Ke(L,1));if(gt%4===0)continue;const At=Lo(L);for(let ut=0;ut<Math.round(13*_);ut++)Tt.lerpVectors(vt,xt,y(L,.42,1)),ye(u,Tt.x,Tt.y,Tt.z,L()*6,L()*6,L()*6,y(L,.027,.059),At.clone().multiplyScalar(y(L,.65,1.34)))}O=st}}const Y=Yt(228741),ct=Yt(219641),ft=[[U,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[U,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[$,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[$,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[U,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[U,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[U,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[at,tt]of ft){let O=at;for(const[ot,it]of tt){const lt=Z(ot,it,y(Y,.355,.452));J(O,lt,O===at?.016:.01,.007);for(let st=0;st<8;st++){const dt=O.clone().lerp(lt,(st+.5)/8),[gt]=ve(et,dt.x,dt.z),vt=y(Y,-.132,.205),xt=Z(gt+y(Y,-.094,.094),Math.max(Math.abs(gt)<.6?2.56:0,dt.y+vt),y(Y,.367,.592));J(dt,xt,.004,.0015);const Tt=new rt;for(let At=0;At<Math.round(24*_);At++)Tt.lerpVectors(dt,xt,ct()),ye(d,Tt.x,Tt.y,Tt.z,y(ct,.32,2.7),At*2.4,ct()*6,y(ct,.046,.091),Ke(ct).multiplyScalar(y(ct,.86,1.72)));if(Y()<.17)for(let At=0;At<6;At++)Tt.lerpVectors(dt,xt,y(ct,.7,1)),ye(u,Tt.x,Tt.y,Tt.z,ct()*6,ct()*6,ct()*6,y(ct,.026,.051),Lo(ct))}O=lt}}}{const D=Yt(22872196),L=new ks(1,7),Z=L.getAttribute("position"),J=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<Z.count;O++){const ot=Z.getX(O),it=Z.getY(O),lt=Z.getZ(O),st=.014*Math.sin(13*ot+9*lt+8*it),dt=J(it),gt=.068*Math.sin(5*ot+1.7*lt)+.044*Math.cos(8*lt-3*ot),vt=.86+.545*dt+(.5+.5*dt)*gt,xt=Re.smoothstep(dt,-.96,-.08),Tt=Re.smoothstep(vt,.427,.62),At=Tt*Re.smoothstep(ot,-.14,.75),ut=1.145+.125*xt+J(ot)*(.47+.111*xt+st-.055*dt*dt)+At*(.269-.062*dt+.026*Math.cos(8*lt+4*it)),jt=-.56-.04*xt+J(lt)*(.291+.024*xt+st-.052*dt*dt)-Tt*(.042+.029*Math.max(0,-lt))-.026*At,[yt,kt]=pt(et,ut,jt);Z.setXYZ(O,yt,vt,kt)}L.computeVertexNormals(),x.push(L);const K=new rt,nt=new rt,$=O=>{const ot=3*Math.floor(O()*Z.count/3);K.fromBufferAttribute(Z,ot).lerp(nt.fromBufferAttribute(Z,ot+1),O()),K.lerp(nt.fromBufferAttribute(Z,ot+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*_);O++){if($(D),K.y<.522)continue;const ot=Re.smoothstep(K.y,.34,1.4),it=Ke(D,2).multiplyScalar(y(D,.75,1.46)+ot*.69);ye(d,K.x,K.y,K.z,y(D,.12,2.36),O*2.4,D()*6.28,y(D,.052,.082),it)}const U=Yt(22872143);for(let O=0;O<38;O++){const ot=.783+.835*(O+U())/38,it=.303*Re.smoothstep(ot,1.4,1.61),[lt,st]=pt(et,ot,y(U,-.909,-.849)),[dt,gt]=pt(et,ot+it+y(U,-.07,.117),y(U,-.995,-.944)),vt=y(U,.524,.736),xt=.471;T(lt,.349,st,lt,xt,st,.006,.004),T(lt,xt,st,dt,vt,gt,.004,.002);for(let Tt=0;Tt<Math.round(37*_);Tt++){const At=U(),ut=Ke(U,U()<.44?2:0).multiplyScalar(y(U,.82,1.51));ye(i,lt+At*(dt-lt),xt+At*(vt-xt),st+At*(gt-st),y(U,.31,2.24),Tt*2.4,U()*6,Math.min(.82*(xt+At*(vt-xt)-.425),y(U,.043,.079)),ut)}}const Q=Yt(25402196),Y=Yt(21962286);for(let O=0;O<340;O++){$(Y);const[ot,it]=ve(et,K.x,K.z);if(K.y<.76||ot>.89||it>-.51)continue;const[lt,st]=pt(et,Math.max(.592,ot-y(Y,.08,.175)),it-.066),dt=K.y+y(Y,-.018,.131);T(K.x,K.y,K.z,lt,dt,st,.005,.002);for(let gt=0;gt<Math.round(15*_);gt++){const vt=Y();ye(i,K.x+(lt-K.x)*vt,K.y+(dt-K.y)*vt,K.z+(st-K.z)*vt,y(Y,.27,2.1),gt*2.4,Y()*6,y(Y,.045,.073),Ke(Y,2))}if(O%2)for(let gt=0;gt<5;gt++)ye(i,lt,dt,st,Y()*6,gt*2.4,Y()*6,y(Y,.023,.045),Ke(Q,2))}const ct=Yt(21962327);for(let O=0;O<192;O++){$(ct);const[ot,it]=ve(et,K.x,K.z);if(K.y<.55||it>-.77&&K.y<1.25)continue;const[lt,st]=pt(et,ot+y(ct,-.024,.024),Math.max(-1.023,it-(it<-.77?.044:.016))),dt=K.y+y(ct,.012,.061);T(K.x,K.y,K.z,lt,dt,st,.004,.002);const gt=3+Math.floor(ct()*4),vt=it<-.83&&ot>.89&&dt>.77&&dt<1.24&&(ot>1.58||O%2===0),xt=Math.abs(ot-.85)<.035&&dt>1.3&&dt<1.4&&it>-.86&&it<-.68||Math.abs(ot-1.71)<.08&&dt>1.37&&it>-.8&&it<-.71;for(let Tt=0;Tt<gt;Tt++){const At=y(ct,.68,1.25),ut=vt?new ge(.49*At,.63*At,.99*At):Ke(Q,2).multiplyScalar(At);xt&&ut.setRGB(.42*At,.56*At,.95*At),ye(vt?m:i,lt,dt,st,y(ct,.15,2.45),Tt*2.4+O,ct()*6.28,y(ct,.021,.044),ut)}}const ft=Yt(22872146),at=new Nd,tt=new Ms;at.direction.set(et.cx,0,et.cz);for(const[O,ot]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[it,lt]=pt(et,O+y(ft,-.036,.051),-1.12);at.origin.set(it,ot-.052,lt);let st=1/0;for(let xt=0;xt<Z.count;xt+=3)tt.setFromAttributeAndIndices(Z,xt,xt+1,xt+2),at.intersectTriangle(tt.a,tt.b,tt.c,!1,nt)&&(st=Math.min(st,nt.distanceTo(at.origin)));if(!Number.isFinite(st))continue;at.at(st,K);const[dt,gt]=pt(et,O,y(ft,-1.026,-1.011));T(K.x,K.y,K.z,dt,ot,gt,.0038,.002);for(let xt=0;xt<8;xt++){const Tt=(xt+ft())*.096,At=Ke(ft,2).multiplyScalar(y(ft,.83,1.38));ye(i,K.x+Tt*(dt-K.x),K.y+Tt*(ot-K.y),K.z+Tt*(gt-K.z),y(ft,.33,2.18),xt*2.4,ft()*6,y(ft,.029,.046),At)}const vt=4+Math.floor(4*ft());for(let xt=0;xt<vt;xt++){const Tt=2.4*xt,At=.025*Math.sqrt(xt/vt),[ut,jt]=pt(et,O+At*Math.cos(Tt),-1.036),yt=ot+At*Math.sin(Tt);T(dt,ot,gt,ut,yt,jt,.0016,.001);const kt=y(ft,.89,1.38);ye(m,ut,yt,jt,y(ft,.69,1.84),y(ft,-.43,1.44),Tt,y(ft,.016,.027),new ge(.46*kt,.61*kt,1.04*kt))}}}{const D=et,L=Yt(21962287),Z=Yt(2287591),J=new ks(1,4),K=J.getAttribute("position"),nt=ot=>Math.sign(ot)*Math.pow(Math.abs(ot),.66);for(let ot=0;ot<K.count;ot++){const it=K.getX(ot),lt=K.getY(ot),st=K.getZ(ot),dt=.018*Math.sin(7*it+9*st+5*lt),gt=1-.24*Re.smoothstep(lt,-.36,.91),[vt,xt]=pt(D,-1-.035*lt+nt(it)*(.251+dt)*gt,-.43+nt(st)*(.134+dt)*gt);K.setXYZ(ot,vt,.815+nt(lt)*(.462+dt)-.044*it+.028*st,xt)}J.computeVertexNormals(),x.push(J);const $=J.getAttribute("normal"),U=new rt,Q=new rt,Y=new rt,ct=new rt,ft=new rt,at=new rt,tt=new X0,O=new Ms;for(let ot=0;ot<K.count;ot+=3){O.setFromAttributeAndIndices(K,ot,ot+1,ot+2),Y.fromBufferAttribute($,ot);const it=-Y.x*D.cx-Y.z*D.cz,lt=.18+.82*Re.smoothstep(it,-.45,.68),st=Math.floor(O.getArea()*lt*2950*Math.sqrt(_)+L());for(let dt=0;dt<st;dt++){if(U.lerpVectors(O.a,O.b,L()).lerp(O.c,1-Math.sqrt(L())),U.y<.458)continue;ct.set(0,1,0),Math.abs(Y.y)>.94&&ct.set(1,0,0),ct.cross(Y).normalize().applyAxisAngle(Y,L()*Math.PI);const gt=Re.smoothstep(U.y+y(L,-.108,.108),.68,1.32),vt=Re.smoothstep(.55*Y.y+.36*it+y(Z,-.42,.42),-.25,.93),xt=Ke(L,2).multiplyScalar(y(L,.58,1.12)+.72*vt+.19*gt);xt.r*=1.08+.34*vt,xt.b*=.61,U.y>1.17&&L()<.1&&xt.setRGB(.37,.13,.036);for(const Tt of[-1,1]){ft.copy(ct).multiplyScalar(Tt).applyAxisAngle(Y,y(Z,-.51,.51)).addScaledVector(Y,y(L,.26,1.08)),ft.y+=y(L,-.27,.31)+.54*gt,ft.normalize(),at.crossVectors(ft,Y).normalize().applyAxisAngle(ft,y(L,-.78,.78)),tt.makeBasis(at,ft,Q.crossVectors(at,ft));const At=y(L,.03,.051+.007*gt)*(.93+.18*vt)*Re.smoothstep(U.y,.39,.49);tt.scale(Q.set(At*y(Z,.68,1.05),At,At)).setPosition(U),i.add(tt,xt.clone().multiplyScalar(y(L,.64,1.26)))}}}}b0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const D of Up)b0(...D.from,...D.to,D.height,D.depth);for(const{at:[D,L],radius:Z,height:J}of Hp){const K=Math.max(2,Math.round((J-Z)/(Z*.4)));for(let nt=0;nt<K;nt++)W(D,Z*.8+(J-Z*1.65)*nt/(K-1),L,Z*(.88+.12*Math.sin(Math.PI*(nt+.6)/K)),230,0,d,.085);j.push({x:D,z:L,r:Z*.8})}for(const D of Op)D.pollard?ze(...D.at,D.height,D.crown,!0):We(...D.at,D.height,D.crown,D.lean);const Ko=Yt(2680);for(const D of cu){const L=new Qs(D.path.map(K=>new rt(...K)));for(let K=0;K<12;K++){const nt=L.getPoint(K/12),$=L.getPoint((K+1)/12);T(nt.x,nt.y,nt.z,$.x,$.y,$.z,.03-K*.0018,.0282-K*.0018)}const[Z,J]=D.out;for(let K=0;K<D.leaves*_;K++){const nt=Math.pow(Ko(),.75),$=L.getPoint(nt),U=Ko()*Math.PI*2,Q=D.spread*Math.sqrt(Ko())*(.65+.35*Math.sin(nt*23)),Y=Math.cos(U)*Q,ct=Ko()*Math.min(.42,D.spread*.7),ft=$.x-J*Y+Z*ct,at=$.y+Math.sin(U)*Q,tt=$.z+Z*Y+J*ct;at<.55||(Ko()<D.pink?ye(u,ft,at,tt,Ko()*6,Ko()*6,Ko()*6,y(Ko,.05,.08),Lo(Ko)):ye(d,ft,at,tt,Ko()*6,Ko()*6,Ko()*6,y(Ko,.1,.16),Ke(Ko)))}}{const D=Yt(220654),L=Yt(220454),Z=(U,Q,Y)=>(T(U.x,U.y,U.z,Q.x,Q.y,Q.z,Y,Y*.5),Q),J=new rt,K=(U,Q,Y=!1,ct=1)=>{Z(U,Q,.004);const ft=L()*Math.PI*2,at=Math.ceil(5*Math.sqrt(_));for(let tt=0;tt<at;tt++){J.lerpVectors(U,Q,(tt+.55)/at);for(let O=0;O<3;O++){const ot=Ke(L,2).multiplyScalar(ct*y(L,.86,1.48));ot.r*=1.18,ye(d,J.x,J.y,J.z,y(L,.51,1.83),ft+2.094*O+1.04*tt,y(L,-.54,.54),y(L,.075,.138),ot)}}if(Y){const tt=new ge(.85,.046,.068);for(let O=0;O<4;O++)J.lerpVectors(U,Q,1-.053*O),ye(m,J.x,J.y,J.z,y(L,.4,1.6),ft+2.4*O,.18,y(L,.023,.035),tt.clone().multiplyScalar(y(L,.81,1.25)))}},{inset:nt,height:$=.9}=gr;for(const U of gr.edges){const{len:Q,point:Y}=Us[U],ct=Q-(U===2?.7:U===8?1.06:.18);for(let ft=U===4?.7:.25;ft<ct;ft+=y(D,.12,.28)){const[at,tt]=Y(ft,nt+y(D,-.16,.16)),O=new rt(at,Ao+$-.17,tt),ot=U===6?Q-ft:U===7?ft:2,it=.27+.73*Re.smoothstep(ot,.17,.98),lt=(U===2&&ft>.52?.26:.15)*D(),st=Z(O,O.clone().add(new rt(.03,(.16+lt)*it,.01)),.009);for(let dt=0;dt<6;dt++){const gt=dt*2.4+ft,vt=dt%2===0,xt=vt?O.clone().lerp(st,.26+.1*dt):st,Tt=xt.clone().add(new rt(.13*Math.cos(gt),(y(D,.04,.19)+(vt?.06:0))*it,.13*Math.sin(gt)));K(xt,Tt,!1,vt?.66:.93)}}}for(const U of go.shrubs){if(U.kind!=="oleander")continue;const[Q,Y]=U.at,ct=U.scale,ft=new rt(Q,Ao-.02,Y);for(let at=0;at<11;at++){const tt=at*2.4,O=ct*y(D,.06,.36),ot=Z(ft,new rt(Q+O*Math.cos(tt),Ao+ct*y(D,.89,1.33),Y+O*Math.sin(tt)),.017);q(ot.x,ot.y,ot.z,.16*ct,1.15);for(let it=0;it<12;it++){const lt=tt+it*2.4,st=ct*y(D,.09,.27),dt=ot.clone().add(new rt(st*Math.cos(lt),ct*y(D,.05,.3),st*Math.sin(lt)));K(ot,dt,D()<.14)}}}for(const U of[2,4]){const{point:Q,len:Y}=Us[U],ct=Yt(220600+U),ft=(at,tt,O)=>{const[ot,it]=Q(U===2?Y-at:at,nt+tt);return new rt(ot,Ao+O,it)};for(let at=0;at<15;at++){const tt=at*2.4,O=.2+.046*at,ot=Z(ft(.62,0,O-.09),ft(.5,.14*Math.sin(tt),O+.052),.008);for(let it=0;it<6;it++){const lt=O+y(ct,.08,.23);K(ot,ft(y(ct,.43,.55),y(ct,-.21,.21),lt))}}}}{const D=Yt(22060409),L=Yt(22060410),Z=(ut,jt,yt,kt)=>{const[St,It]=Us[ut].point(jt,yt);return new rt(St,Ao+kt,It)},J=(ut,jt,yt)=>(T(ut.x,ut.y,ut.z,jt.x,jt.y,jt.z,yt,yt*.65),jt),K=new ge(.75,.031,.038),nt=new ge(.51,.57,.96),$=(ut,jt,yt,kt,St)=>{J(ut,jt,.0045);const It=Math.ceil(5*Math.sqrt(_)),Ct=new rt,Ft=Ke(L,L()<.55?2:1).multiplyScalar(y(L,.79,1.46));Ft.r*=1.31,Ft.g*=.77;for(let Ot=0;Ot<It;Ot++){Ct.lerpVectors(ut,jt,(Ot+.7)/It);for(const ne of[-1,1])ye(i,Ct.x,Ct.y,Ct.z,kt+y(L,-.46,.46),yt+ne*y(L,.31,1.22),y(L,-.55,.55),y(L,.068,.099),Ft.clone().multiplyScalar(y(L,.83,1.32)));St&&Ot>=It-3&&ye(m,Ct.x,Ct.y,Ct.z,y(L,.64,1.66),yt+y(L,-1.3,1.3),Ot*1.4,y(L,.025,.046),St)}};for(const[ut,jt,yt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:kt,dz:St}=Us[ut],It=Math.atan2(-St,kt),Ct=Z(ut,jt,.43,y(D,.27,.51)),Ft=J(Ct,Z(ut,jt,.075,y(D,.213,.285)),.011),Ot=y(D,-.074,.074),ne=J(Ft,Z(ut,jt+Ot,-.104,.182),.008);for(const le of[-1,0,1]){const Ae=jt+Ot+le*y(D,.062,.126),Be=.06+yt+(le===0?0:y(D,.015,.074));$(ne,Z(ut,Ae,-.15,Be),It+le*.75,y(D,1.43,2.46)+(.075-yt)*4)}}const U=go.shrubs.find(ut=>ut.id==="np-terrace-oleander-1"),[Q,Y]=U.at,ct=Yt(22061125),ft=new rt(Q,Ao-.02,Y);for(let ut=0;ut<11;ut++){const jt=ut*2.4,yt=y(ct,.1,.355),kt=y(ct,1.31,1.87),St=(Ot,ne)=>new rt(Q+Ot*Math.cos(jt),Ao+ne,Y+Ot*Math.sin(jt)),It=J(ft,St(yt*.45,.79),.023),Ct=J(It,St(yt,kt-.3),.015),Ft=J(Ct,St(yt*.91,kt),.009);for(let Ot=0;Ot<12;Ot++){const ne=Ct.clone().lerp(Ft,Ot/11),le=jt+Ot*2.4,Ae=y(ct,.1,.207),Be=ne.clone().add(new rt(Ae*Math.cos(le),y(ct,.033,.208),Ae*Math.sin(le)));$(ne,Be,Math.PI/2-le,y(ct,.46,1.53),Ot>5&&ct()<.26?K:void 0)}}const at=Us[16],tt=Math.atan2(at.dz,-at.dx),O=(ut,jt,yt=.32)=>Z(16,at.len+ut,yt,jt);let ot=O(.37,-.02);const it=Yt(22060438);for(let ut=1;ut<=11;ut++){const jt=1.91*(ut+y(it,-.23,.16))/11,yt=ot;ot=J(yt,O(.37+.063*Math.sin(ut*1.6),jt),.026-.0014*ut);for(let kt=0;kt<5;kt++){const St=(ut*5+kt)*2.4,It=y(it,.68,1),Ct=yt.clone().lerp(ot,y(it,.08,.97)),Ft=.37+.215*It*Math.cos(St),Ot=.39+.133*It*Math.sin(St),ne=Math.min(1.95,Ct.y-Ao+y(it,.06,.26)),le=O(Ft,ne,Ot);$(Ct,le,tt+St,.81);for(const Ae of[-1,1]){const Be=O(Ft+Ae*y(it,.036,.084),Math.min(2.04,ne+y(it,-.075,.174)),Ot+y(it,-.035,.047));$(le,Be,tt+St+Ae*.83,y(it,.48,1.88),ut>3&&it()<.44?nt:void 0)}}}for(let ut=1;ut<=9;ut++){const jt=.37-.16*ut;ot=J(ot,O(jt,2.025+.024*Math.sin(ut)),.011);for(let yt=0;yt<5;yt++){const kt=O(jt+y(D,-.11,.08),y(D,1.78,2.04),y(D,.285,.47));$(ot,kt,tt+y(D,-1.51,1.51),2.16,D()<.24?nt:void 0)}}const lt=Yt(22060960),st=Yt(22060961),dt=O(.54,-.025,.59),gt=new ge(.93,.92,.92);for(const[ut,jt,yt,kt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const St=J(dt,O(ut,jt,yt),.012+.018*kt);q(St.x,St.y,St.z,kt*.72,1.23);const It=y(lt,-.087,.085);for(let Ct=0;Ct<17;Ct++){const Ft=Ct*2.4+jt*7,Ot=y(lt,-.6,1),ne=kt*Math.sqrt(1-Ot*Ot)*y(lt,1.04,1.38),le=O(ut+ne*Math.cos(Ft)+It*Ot,jt+kt*Ot*1.38,yt+ne*Math.sin(Ft)),Ae=jt>.36&&lt()<(jt>1?.64:.29);if($(St,le,tt+Ft,y(lt,.48,1.54),Ae?lt()<.35?gt:nt:void 0),Ae&&Ot>-.35){const Be=le.clone().sub(St).normalize(),Ne=st()<.42?4:2;for(let Ee=0;Ee<Ne;Ee++){const Fe=Ft+Ee*2.4,Xe=le.clone().addScaledVector(Be,y(st,.024,.041));Xe.x+=.021*Math.cos(Fe),Xe.z+=.021*Math.sin(Fe),Xe.y+=y(st,-.012,.012),J(le,Xe,.0018),ye(m,Xe.x,Xe.y,Xe.z,y(st,.62,1.63),Fe,y(st,-.55,.55),y(st,.028,.042),st()<.49?gt:nt)}}}}const vt=Yt(22040670);for(const{joint:ut,side:jt,node:yt}of Te){const kt=ut.y>3.81,St=ut.y<2.87,It=jt<0?.024:-.114,Ct=J(ut,yt(It,ut.y+.063,.28),.013);if(kt||St){const Ft=J(Ct,yt(.16,ut.y+.034,.47),.009),Ot=kt?.134:.107;q(Ft.x,Ft.y,Ft.z,Ot,.92);for(let ne=0;ne<19;ne++){const le=ne*2.4,Ae=yt(.21+.162*Math.cos(le),ut.y+y(vt,-.034,.144),.52+.172*Math.sin(le));$(Ft,Ae,le,y(vt,.5,1.79))}}for(let Ft=0;Ft<12;Ft++){const Ot=y(vt,-.052,.207),ne=kt||St?y(vt,.064,.42):It+y(vt,-.032,.022),le=yt(ne,ut.y+Ot,y(vt,.35,.62));J(Ct,le,.005);const Ae=Math.ceil(8*Math.sqrt(_)),Be=(kt||ut.y>3.46||St)&&vt()<(kt?.72:.28),Ne=Ft*2.4;for(let Ee=0;Ee<Ae;Ee++){const Fe=Ct.clone().lerp(le,(Ee+.72)/Ae);ye(i,Fe.x,Fe.y,Fe.z,y(L,.48,1.91),Ne+2.4*Ee,y(L,-.63,.63),y(L,.058,.088),Ke(L,1)),Ee%2===0&&ye(i,Fe.x,Fe.y,Fe.z,y(L,.9,2.19),Ne+2.4*Ee+Math.PI,y(L,-.55,.55),y(L,.059,.087),Ke(L,2)),Be&&Ee>=Ae-3&&ye(u,Fe.x,Fe.y,Fe.z,L()*6,Ne+2.4*Ee,L()*6,y(L,.04,.059),Lo(L))}}}const xt=Yt(22060755),Tt=Z(0,.47,.48,-.025),At=J(Tt,Z(0,.38,.44,.31),.024);for(const[ut,jt,yt,kt]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const St=J(At,Z(0,Math.max(.09,ut*.82),.22,Math.max(.3,yt*.83)),.014),It=J(St,Z(0,ut,jt,.27+Math.max(0,yt*.66)),.009),Ct=J(It,Z(0,ut,jt,yt),.007);for(let Ft=0;Ft<12;Ft++){const Ot=Ft<4?St.clone().lerp(It,(Ft+1)/4):It.clone().lerp(Ct,(Ft-3)/8),ne=Ft*2.4+ut*3,le=y(xt,.086,.164),Ae=Ot.clone().add(new rt(le*Math.cos(ne),y(xt,-.095,.17),le*Math.sin(ne)));if(Ae.y<Ao+.17&&(jt<0?Ae.x=Math.max(Ae.x,Z(0,ut,-.085,0).x):Ae.z=Math.max(Ae.z,Z(0,-.09,jt,0).z)),$(Ot,Ae,ne,y(xt,.46,2.43)),xt()<kt){const Be=Lo(xt);for(let Ne=0;Ne<5;Ne++){const Ee=Ot.clone().lerp(Ae,.6+.1*Ne);ye(u,Ee.x,Ee.y,Ee.z,xt()*6,Ne*2.4,xt()*6,y(xt,.038,.064),Be)}}}}}const Ac=new Cr(1,1,2,6),Ic=Ac.getAttribute("position");for(let D=0;D<Ic.count;D++){const L=Math.floor(D/3)/6,Z=Ic.getX(D)*(.54+.65*Math.sin(Math.PI*L))*(1-.98*L**5);Ic.setXYZ(D,Z,L,-.19*L*L+.018*Math.abs(Z))}Ac.computeVertexNormals();{const D=Yt(29742363),L=Yt(22012972),Z=(it,lt,st)=>{const[dt,gt]=pt(qe,it,lt);return new rt(dt,st,gt)},J=(it,lt)=>it+lt>2.45&&it-lt<4.27||it+lt>6.31&&it-lt<8.11,K=new rt,nt=Math.round(6+7*_);for(const it of tc){const lt=it>6?.713:it<3?.69:.644;for(const st of[-.3,0,.3]){const dt=it+st,gt=J(dt,.32)?.968:1.015,vt=Z(dt,gt,.316),xt=Z(dt,gt,y(D,.363,.384)),Tt=Z(dt+y(D,-.033,.033),gt,y(D,.495,.527));T(vt.x,vt.y,vt.z,xt.x,xt.y,xt.z,.015,.012),T(xt.x,xt.y,xt.z,Tt.x,Tt.y,Tt.z,.012,.007);const At=y(D,.83,1.27),ut=lt+y(D,-.018,.023)+(dt>7.59?.084:0);for(const[jt,yt,kt]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[ut,.975,2]]){const St=jt<.48?xt:Tt;for(const It of[-.154,-.052,.052,.154]){const Ct=dt+It+y(D,-.022,.022),Ft=Z(Ct,yt+y(D,-.014,.014),jt+y(D,-1,1)*(kt?.031:.008));T(St.x,St.y,St.z,Ft.x,Ft.y,Ft.z,.0045,.0017);const Ot=L()*Math.PI*2;for(let ne=0;ne<nt;ne++){K.lerpVectors(St,Ft,y(L,.59,1));const[le,Ae]=ve(qe,K.x,K.z),Ne=J(le,.17)?yt>1.1?.498-K.y:1.111-Ae:1.34-Ae,Ee=.89*Math.min(Ae-.797,Ne),Fe=y(L,.095,.133)*Math.pow(.5/_,.27),Xe=Ke(L,2).multiplyScalar(At*(.77+.21*kt)*y(L,.78,1.33));Xe.r*=1.27;const i0=kt?y(L,.61,1.98)-.14*kt:y(L,.62,1.69);ye(i,K.x,K.y,K.z,i0,Ot+ne*2.4,y(L,-.44,.44),Math.min(Fe,Ee,(K.y-.322)*(kt?2.35:4.45)),Xe)}}}}}const $=(it,lt,st,dt,gt)=>{const vt=Z(lt,st,dt);return T(it.x,it.y,it.z,vt.x,vt.y,vt.z,gt,gt*.72),vt},U=Yt(31722974),Q=Yt(31712363),Y=(it,lt,st,dt,gt)=>{const vt=$(it,lt,st,dt,.014);for(let xt=0;xt<10;xt++){const Tt=it.clone().lerp(vt,y(U,.44,1)),[At,ut]=ve(qe,Tt.x,Tt.z),jt=xt*2.4+y(U,-.4,.4),yt=$(Tt,At+Math.cos(jt)*gt,Re.clamp(ut+Math.sin(jt)*.096,.948,J(At,.32)?.961:1.159),Tt.y+y(U,-.09,.155),.004),kt=yt.y>1.41&&Q()<.33,St=y(Q,.109,.151)*(kt?.82:1),It=y(Q,.69,1.22),Ct=7+Math.round(2*_);for(let Ft=0;Ft<Ct;Ft++){const Ot=jt+(Ft+y(Q,-.17,.17))*Math.PI*2/Ct,ne=kt?Ke(Q,2).multiplyScalar(1.63):new ge(.039,.095,.058);ne.multiplyScalar(It*y(Q,.78,1.25));const le=y(Q,1.05,2.07)-(kt?.54:0);ye(p,yt.x,yt.y,yt.z,le,Ot,y(Q,-.19,.19),St*y(Q,.81,1),ne)}}},ct=$(Z(5.773,1.144,.316),5.773,1.144,.64,.047),ft=$(ct,6.045,.942,.918,.037),at=$(ft,5.893,1.104,1.18,.028),tt=$(at,5.985,1.077,1.57,.022),O=$(ft,6.264,.96,1.21,.025),ot=$(O,6.372,.951,1.568,.019);Y(ct,5.59,1.079,.844,.134),Y(ft,5.648,1.04,.939,.121),Y(at,5.664,1.096,1.369,.134),Y(tt,5.728,1.109,1.765,.134),Y(tt,6.111,1.026,1.685,.143),Y(ot,6.243,.954,1.831,.132),Y(ot,6.521,.958,1.725,.135),Y(O,6.495,.948,1.324,.127),Y(O,6.124,1.022,1.323,.141)}ee();const or=Wh.find(D=>D.id==="o13");j.push({x:or.x,z:or.z,r:.3});const[td,ed]=ve(qe,or.x+rc[0],or.z+rc[1]),ul=(D,L)=>Math.hypot(D+td,L-ed)-.28,_c=(D,L)=>D-6.46-.75*Math.max(0,L-2.4);(()=>{const D=Yt(3170755),L=Yt(3170756),Z=(Q,Y,ct)=>{const[ft,at]=pt(qe,-Q,Y);return new rt(ft,ct,at)},J=(Q,Y,ct)=>(T(Q.x,Q.y,Q.z,Y.x,Y.y,Y.z,ct,ct*.43),Y),K=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],nt=Yt(3170180),$=Yt(3169075),U=new rt;for(const[Q,Y,ct]of K){const ft=Y>2.2,at=J(Z(Q,Y,-.009),Z(Q,Y,ct*.21),.008),tt=D()*Math.PI*2,O=D()>.45,ot=(it,lt)=>Math.min(lt-1.185-.038*it,_c(it,lt)*.8,ul(it,lt),3.36-lt,8.78-it,ft?lt-2.09:Math.hypot(7.28-it,Math.max(0,1.66-lt))-.255);for(let it=0;it<12;it++){const lt=tt+it*2.4,st=y($,.145,.224),dt=Q+Math.cos(lt)*st,gt=Y+Math.sin(lt)*st;if(ot(dt,gt)<.044)continue;const vt=J(at,Z(.38*Q+.62*dt,.38*Y+.62*gt,ct*y($,.28,.56)),.005),xt=J(vt,Z(dt,gt,y($,.016,.082)),.003),Tt=Math.ceil(12*Math.sqrt(_));for(let At=0;At<Tt;At++){U.lerpVectors(vt,xt,(At+$())/Tt);const[ut,jt]=ve(qe,U.x,U.z),yt=Math.min(.85*ot(-ut,jt),U.y+.024,y($,.072,.127));if(yt<.023)continue;const kt=Ke($,2).multiplyScalar(y($,.36,.73));kt.g*=.79,ye(p,U.x,U.y,U.z,y($,.75,2.61),lt+At*2.4,$()-.5,yt,kt)}}for(let it=0;it<10;it++){const lt=tt+it*2.4,st=Q<7&&Y<1.68&&it%3===1,dt=y(D,.128,.215)+(st?.058:0),gt=Q+dt*Math.cos(lt),vt=Math.max(6.53,ft?gt:Math.min(st?7.012:6.964,gt)),xt=Math.max(ft?2.17:1.221+.038*vt,Y+dt*Math.sin(lt));if(ul(vt,xt)<.087||_c(vt,xt)<.095)continue;const Tt=it%3!==0,At=ct*y(D,Tt?.84:.34,Tt?1.09:.71)+(Tt?.031:0),ut=J(at,Z(vt,xt,At),.0036);for(let jt=0;jt<13;jt++){U.lerpVectors(at,ut,y(L,.19,Tt?.93:.99));const[yt,kt]=ve(qe,U.x,U.z),St=Math.min(ot(-yt,kt),U.y);if(St<=.018)continue;const It=Ke(L,1).multiplyScalar(y(L,.81,1.54));It.r*=1.61,It.g*=.81,It.b*=1.22,ye(p,U.x,U.y,U.z,y(L,.51,2.13),lt+jt*2.4,y(L,-.65,.65),Math.min(.86*St,y(L,.082,.143)),It)}if(L()<(Tt?O?.97:.82:.45)){const jt=(O?new ge(1.35,.238,1.34):new ge(.89,.104,.91)).multiplyScalar(y(L,.78,1.04)),yt=y(L,.024,.037);ye(m,ut.x,ut.y,ut.z,y(L,.12,.66),lt,y(L,-.46,.46),yt,jt.clone().multiplyScalar(.31));for(let kt=0;kt<4;kt++){const St=lt+1.57*kt,It=yt*.44,Ct=Re.smoothstep(Math.cos(St+3*vt-2*xt),.12,.92),Ft=jt.clone().lerp(new ge(1.92,.94,1.72),.86*Ct);ye(m,ut.x+It*Math.sin(St),ut.y+.011,ut.z+It*Math.cos(St),y(nt,.41,1.19),St,.25,yt*.66,Ft.multiplyScalar(y(nt,.76,1.35)))}(st||it%4===1)&&nt()>.29&&(U.lerpVectors(at,ut,y(nt,.68,.83)),ye(m,U.x,U.y,U.z,y(nt,.21,.73),lt,.35,y(nt,.022,.034),jt.clone().multiplyScalar(.68)))}}}})();{const D=Yt(31692207);for(const[L,Z,J]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[K,nt]=pt(qe,-L,Z);T(K,-.018,nt,K,.11,nt,.083,.062);for(let $=0;$<33;$++){const U=$/32,Q=U*1.42+y(D,.12,.24),Y=$*2.4,ct=qe.cx*Math.sin(Y)+qe.cz*Math.cos(Y),ft=-qe.ax*Math.sin(Y)-qe.az*Math.cos(Y),at=Math.min(ct<0?(Z-2.13)/-ct:1,ft<.75*Math.max(ct,0)?_c(L,Z)/(.75*Math.max(ct,0)-ft):1),tt=Math.min(J*y(D,.81,1.06),at*.81);$o.set(Q,Y,y(D,-.24,.24),"YXZ"),ro.compose(To.set(K,.104-.06*U,nt),Jo.setFromEuler($o),co.set(tt*1.94,tt,tt));const O=new ge(.126,.227,.181).lerp(new ge(.095,.12,.048),U**3);f.add(ro,O.multiplyScalar(y(D,.68,1.34)))}}}const ml=new eo(z0.geo,t.leaves),gl=new eo(z0.geo,t.leaves),vl=new eo(Ou(),t.bracts,!1),sr=new eo(new ks(1),t.bracts,!1),od=(D,L,Z,J)=>{const K=new _s().setFromEuler(new Rr(L,Z,0,"YXZ")),nt=D.x*11+D.z*7,$=(U,Q,Y,ct,ft,at,tt,O,ot)=>{To.set(Q,Y,ct).multiplyScalar(J).applyQuaternion(K).add(D),Jo.setFromAxisAngle(co.set(0,1,0),ft).premultiply(K),U.add(ro.compose(To,Jo,co.set(at,tt,O).multiplyScalar(J)),ot)};$(m,0,.11,0,nt,.29,.2,.29,new ge(.187,.004,.018));for(let U=0;U<5;U++){const Q=nt+U*Math.PI*2/5,Y=Math.sin(3*Q);$(vl,0,0,0,Q,.953+.047*Y,.95+.21*Math.cos(Q),.98+.063*Y,new ge(.8,.017,.032).multiplyScalar(.93+.21*Y))}$(sr,0,.016,0,0,.143,.097,.143,new ge(.18,.003,.012)),$(sr,0,.397,0,0,.046,.47,.046,new ge(.97,.12,.043));for(let U=0;U<12;U++){const Q=nt+U*2.4;$(sr,.053*Math.sin(Q),.52+U*.021,.053*Math.cos(Q),Q,.042,.049,.055,U>9?new ge(1.26,.13,.034):new ge(1.42,.77,.088))}};for(const[D,L]of Wu.entries()){const Z=G?.8:_,J=Yt(31692017+D),K=St=>.29+.71*Re.smoothstep(St,.55,1.13),nt=Yt(31692207+D),$=Yt(22073169+D),U=Yt(31691701+D),Q=Yt(3169123+D),Y=new rt,ct=new rt,ft=new rt,at=L.map(([St,It])=>new D0(St,It)),tt=at.slice(1).map((St,It)=>St.clone().sub(at[It]).normalize()),O=at.map((St,It)=>{const Ct=tt[Math.max(It-1,0)],Ft=tt[Math.min(It,tt.length-1)],Ot=1/(1+Ct.dot(Ft));return new D0(-Ct.y-Ft.y,Ct.x+Ft.x).multiplyScalar(Ot)}),ot=[{p:at[0],offset:O[0],s:0}];let it=0;for(let St=0;St<tt.length;St++){const It=at[St].distanceTo(at[St+1]),Ct=Math.ceil(It/.094);for(let Ft=1;Ft<=Ct;Ft++)ot.push({p:at[St].clone().lerp(at[St+1],Ft/Ct),offset:O[St].clone().lerp(O[St+1],Ft/Ct),s:it+It*Ft/Ct});it+=It}const lt=Yt(31690344+D),st=Array.from({length:Math.ceil(it/.54)+2},()=>lt()),dt=ot.map(({s:St})=>{const It=St/.54,Ct=Math.floor(It),Ft=Re.lerp(st[Ct],st[Ct+1],Re.smoothstep(It-Ct,0,1));return{open:Ft,height:.491+Ft**3*(D?.104:.152)+y(lt,-.014,.024),lean:y(lt,-.025,.025)}}),gt=Yt(31690917+D),vt=Yt(31690918+D),xt=(St,It,Ct,Ft)=>T(St.x,St.y,St.z,It.x,It.y,It.z,Ct,Ft,P);for(let St=1;St<ot.length;St+=2+Math.floor(3*gt())){const{p:It,offset:Ct,s:Ft}=ot[St],Ot=Ct.clone().normalize(),ne=(Fe,Xe,i0)=>{const m0=Re.clamp(Fe,-Ft-.038,it-Ft+.038);return new rt(It.x+m0*Ot.y+Xe*Ot.x,i0,It.y-m0*Ot.x+Xe*Ot.y)},le=ne(0,y(gt,-.072,.072),.442),Ae=ne(y(gt,-.057,.057),y(gt,-.082,.082),y(gt,.5,.6)),Be=y(gt,.025,.041);xt(le,Ae,Be,Be*.84);const{open:Ne,height:Ee}=dt[St];for(let Fe=0;Fe<5;Fe++){const Xe=Fe*2.4+Ft+y(gt,-.52,.52),i0=Math.sin(Xe),m0=Math.cos(Xe),l0=ne(i0*.146,m0*.138,y(gt,.558,.711)),w0=ne(i0*.251,m0*.164,y(gt,.946,1.075));xt(Ae,l0,Be*.53,.011),xt(l0,w0,.011,.006);const V0=ne(i0*.32-m0*.091,m0*.22+i0*.063,Math.max(.539,Ee+y(vt,-.04,.226)));xt(l0,V0,.009,.004);for(let to=0;to<2;to++){const ho=l0.clone().lerp(V0,y(vt,.48,1)),Po=y(vt,.155,.262)*(to===0||m0>0?1:-1),$s=i0*.287+y(vt,-.19,.18),on=ne($s,Po,Math.max(.515,V0.y+y(vt,-.166,.123)));if(xt(ho,on,.005,.002),vt()<Ne*.37)continue;const nr=Math.ceil((16-5*Ne)*Math.sqrt(Z));for(let sa=0;sa<nr;sa++){const sn=ho.clone().lerp(on,y(vt,.29,1)),ad=Math.min(sn.y-.468,y(vt,.061,.103)),rd=y(vt,.48,2.79),cd=vt()-.5,kl=Ke(vt,2).multiplyScalar(y(vt,.18,.47)).lerp(new ge(.036,.039,.027),.41);if(G){const id=-(Ot.x*qe.ax+Ot.y*qe.az)*Po;if(J()>(id>.02?1:.61))continue;kl.multiplyScalar(K(sn.y))}ye(i,sn.x,sn.y,sn.z,rd,Xe+sa*2.4,cd,ad,kl)}}}}const Tt=new Qo(2,2,2,ot.length-1,8,8).toNonIndexed(),At=Tt.getAttribute("position"),ut=new Float32Array(At.count);for(let St=0;St<At.count;St++){const It=Math.round((At.getX(St)+1)*.5*(ot.length-1)),{p:Ct,offset:Ft,s:Ot}=ot[It],ne=.5*(At.getY(St)+1),le=At.getZ(St),Ae=Math.min(Ot,it-Ot);ut[St]=Ae;const Be=1-Re.smoothstep(Ae,0,.32),Ne=Re.smoothstep(ne,0,.28),{height:Ee,lean:Fe,open:Xe}=dt[It],i0=Ee+.042*le*le+le*(Fe+.034*Xe),m0=.134+Fe*(1-ne)+Ne*(.109+.015*Math.sin(8*Ot+2*le)+.012*Math.sin(25*Ot+9*ne)-.029*ne**7),l0=m0*Math.sqrt(Math.max(0,1-le*le))*Be,w0=(D===0&&Ot<it*.5?.098:.153)*(1-Re.smoothstep(Ae,0,.68)),V0=Ot<it*.5?w0-l0:l0-w0,to=Ot<it*.5?tt[0]:tt[tt.length-1],ho=1.382+.031*Math.sin(3.42*Ot+D)+.022*Math.cos(10*Ot+le)-.054*le**6-.046*Be;At.setXYZ(St,Ct.x+to.x*V0+Ft.x*le*m0,i0+(ho-i0)*ne,Ct.y+to.y*V0+Ft.y*le*m0)}Tt.computeVertexNormals(),x.push(Tt);const jt=new Ms,yt=new rt,kt=new rt;for(let St=0;St<At.count;St+=3){jt.setFromAttributeAndIndices(At,St,St+1,St+2),jt.getNormal(yt);const It=-(yt.x*qe.ax+yt.z*qe.az),Ct=It>.63&&Math.abs(yt.y)<.69&&Math.min(ut[St],ut[St+1],ut[St+2])>.28,Ft=Math.floor(jt.getArea()*(yt.y<-.6||It<-.33?154:694)*Z+nt());for(let Ot=0;Ot<Ft;Ot++){kt.lerpVectors(jt.a,jt.b,nt()).lerp(jt.c,1-Math.sqrt(nt()));const ne=.5+.3*Math.sin(4*kt.x+6*kt.z)+.2*Math.cos(10*kt.z+7*kt.x),le=Math.sin(14*kt.x+7*kt.z-13*kt.y),Ae=nt()<.067+.12*ne+.163*Math.max(0,yt.y),Be=P0(kt,Ae,nt(),!0),Ne=Ct?Ds(kt):0;Be.multiplyScalar((.27+.47*kt.y)*(.52+.86*ne)*(.92+.15*le)*(1-.44*Ne));const Ee=Ct?Math.cos(8*kt.x-10*kt.z+5*kt.y)*Math.sin(14*kt.y+6*kt.z):0,Fe=(Ae?.84:1.79)+.44*le+y(nt,-.61,.61)+Ee*.45,Xe=Math.atan2(yt.x,yt.z)+.78*le+y(nt,-.89,.89),i0=Math.min(kt.y-.47,(Ae?y(nt,.028,.066):y(nt,.039,.087))*(1-.39*Ne)),m0=y(nt,-.93,.93);if(G&&Be.multiplyScalar(K(kt.y)),(!G||Ae||It>.43||yt.y>.46||J()<.36)&&ye(It>.43||Ae?z0:i,kt.x,kt.y,kt.z,Fe,Xe,m0,i0,Be),Ct&&kt.y>.604&&kt.y<1.34){kt.y>.68&&kt.y<1.23&&Q()<.048+.19*Ne&&Ws(kt,yt,!0,Q);const l0=U()<.5?-1:1,w0=U()<.41?2:1;for(let V0=0;V0<w0;V0++){const to=l0*(V0?-1:1)*y(U,1.08,2.77);Y.set(0,1,0).projectOnPlane(yt).normalize().applyAxisAngle(yt,to).addScaledVector(yt,y(U,.44,.91)).normalize(),ct.crossVectors(Y,yt).normalize().applyAxisAngle(Y,y(U,-.52,.52)),ft.crossVectors(ct,Y);const ho=y(U,.044,.093)*(1-.47*Ne)*(1+.21*Ee);ro.makeBasis(ct,Y,ft).scale(co.set(ho*y(U,.76,1.34),ho,ho*(1+.38*le))).setPosition(kt);const Po=P0(kt,U()<.11,U(),!0);if(G){if(V0&&ho<.079)continue;Po.multiplyScalar(K(kt.y))}ml.add(ro,Po.multiplyScalar((.38+.4*kt.y)*(.61+.67*ne)*(1-.37*Ne)))}}if(Ct&&kt.y>.68&&kt.y<.87&&N0()<.12+.23*Ee){const l0=new rt(yt.x*.47,-1,yt.z*.47).addScaledVector(new rt(yt.z,0,-yt.x),y(N0,-.69,.69)).normalize(),w0=kt.clone().addScaledVector(l0,y(N0,.068,.139));xt(kt,w0,.0033,.0012);for(let V0=0;V0<6;V0++){const to=kt.clone().lerp(w0,(V0+1)/6),ho=l0.clone().applyAxisAngle(yt,(V0%2?1:-1)*y(N0,.24,1.36)),Po=ho.clone().cross(yt).normalize().applyAxisAngle(ho,y(N0,-.67,.67)),$s=Math.min(y(N0,.042,.086),(to.y-.478)*.88);ro.makeBasis(Po,ho,Po.clone().cross(ho)).scale(co.set($s*y(N0,.84,1.18),$s,$s)).setPosition(to),L0.add(ro,P0(to,!1,N0(),!0).multiplyScalar(G?.78*K(to.y):.78))}}if(!D&&kt.y>1.09&&yt.y>.26&&$()<.008){const l0=kt.clone().addScaledVector(yt,.065),w0=Math.atan2(yt.x,yt.z),V0=new rt(Math.cos(w0),0,-Math.sin(w0)),to=kt.clone().lerp(l0,.48).addScaledVector(V0,.009);xt(kt,to,.005,.004),xt(to,l0,.004,.003);for(const ho of[-1,1]){const Po=to.clone().addScaledVector(V0,.023*ho).addScaledVector(yt,.011);xt(to,Po,.0027,.0014),ye(gl,Po.x,Po.y,Po.z,1.29,w0+ho*1.24,.18*ho,.043,new ge(.092,.137,.046))}od(l0,y($,.48,1.37),w0,y($,.044,.062))}}}}{const D=s0([-165.46,31.77],[3.83,-2.46]),L=(ct,ft,at,tt)=>[...ve(ke,...pt(D,ct,-at)),ft,tt],Z=Rt([L(3.49,Mo-.01,.289,.052),L(3.63,.91,.291,.045),L(3.71,1.31,.248,.039),L(3.96,1.77,.24,.046),L(3.86,2.11,.225,.037),L(3.73,2.48,.254,.043),L(3.38,2.68,.29,.031),L(3.11,2.77,.291,.027),L(2.86,2.79,.281,.023),L(2.72,2.96,.274,.019),L(2.23,3.04,.28,.015),L(1.9,3.18,.31,.009),L(1.47,2.95,.27,.004)]),J=Yt(31673169),K=Yt(31673170),nt=(ct,ft,at)=>T(ct.x,ct.y,ct.z,ft.x,ft.y,ft.z,at,at*.48,P),$=Z.getPoint(.25),U=Rt([[...ve(ke,$.x,$.z),$.y,.034],L(4.11,1.98,.182,.029),L(4.16,2.26,.192,.026),L(4.01,2.53,.243,.022),L(3.86,2.81,.269,.019),L(3.49,3.01,.291,.016),L(3.16,3.24,.312,.012),L(2.64,3.14,.29,.008),L(2.01,3.28,.32,.005)]),Q=Yt(31672207),Y=Yt(3167391);for(const[ct,ft]of[[Z.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[Z.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[U.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[Z.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const at=Rt([[...ve(ke,ct.x,ct.z),ct.y,.019],...ft.map(([tt,O,ot],it)=>L(tt,O,ot,.016-.003*it))]);for(let tt=0;tt<13;tt++){const O=at.getPoint((tt+.6)/13),[ot,it]=ve(D,O.x,O.z),[lt,st]=pt(D,Math.max(1.31,ot+y(Y,-.225,.17)),it-y(Y,.01,.178)),dt=new rt(lt,O.y+y(Y,-.1,.236),st);if(nt(O,dt,.005),!(tt<3||Y()<.23))for(let gt=0;gt<Math.ceil(23*_);gt++){const vt=O.clone().lerp(dt,y(Y,.23,1));ye(p,vt.x,vt.y,vt.z,y(Y,.55,2.6),gt*2.4+tt,Y()-.5,y(Y,.056,.108),Ke(Y,1).multiplyScalar(y(Y,.58,1.16)))}}}Rt([L(3.57,Mo-.01,.329,.029),L(3.81,.91,.297,.023),L(3.92,1.24,.318,.02),L(3.9,1.58,.295,.026),[...ve(ke,$.x,$.z),$.y,.027]]);for(const[ct,ft]of[[$,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[$,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[Z.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[U.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[Z.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[Z.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[Z.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const at=ct.y>2.4,tt=Rt([[...ve(ke,ct.x,ct.z),ct.y,at?.019:.008],...ft.map(([O,ot],it)=>L(O,ot,ot>3.3?.448:.312,.004+(at?.014:.004)*(1-(it+1)/ft.length)))]);for(let O=0;O<ft.length*2;O++){const ot=tt.getPoint((O+1)/(2*ft.length)),[it,lt]=ve(D,ot.x,ot.z),[st,dt]=pt(D,Math.min(4.47,Math.max(at?1.27:3.58,it+(O%2?1:-1)*y(Q,.095,.273))),lt-y(Q,.043,.109)),gt=new rt(st,Math.min(4.02,ot.y+y(Q,-.084,.23)),dt);if(nt(ot,gt,at?.006:.003),!at)continue;const vt=Math.ceil(14*_);for(let xt=0;xt<vt;xt++){const Tt=ot.clone().lerp(gt,(xt+.5)/vt);ye(i,Tt.x,Tt.y,Tt.z,y(Q,.43,2.5),O+xt*2.4,Q()*6,y(Q,.054,.104),Ke(Q,1).multiplyScalar(.73)),it<1.72&&xt>=vt-4&&ye(u,Tt.x,Tt.y,Tt.z,Q()*6,xt*2.4,Q()*6,y(Q,.039,.064),Lo(Q).multiplyScalar(.68))}}}for(const[ct,ft,at]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const tt=U.getPoint(ct),[O,ot]=ve(D,tt.x,tt.z),it=(st,dt,gt)=>{const[vt,xt]=pt(D,O+st,ot-gt);return new rt(vt,Math.min(3.34,tt.y+dt),xt)},lt=it(.66*ft,.45*at,.044);nt(tt,lt,.005);for(let st=0;st<6;st++){const dt=it(ft+y(Q,-.11,.11),at+y(Q,-.13,.09),y(Q,.05,.17));nt(lt,dt,.003);for(let gt=0;gt<Math.ceil(9*_);gt++){const vt=lt.clone().lerp(dt,Q());ye(d,vt.x,vt.y,vt.z,y(Q,.78,2.4),gt*2.4+st,Q()*6.28,y(Q,.067,.106),Ke(Q,1))}if(ct>.84)for(let gt=0;gt<5;gt++){const vt=dt.clone().lerp(lt,y(Q,0,.29));ye(u,vt.x,vt.y,vt.z,Q()*6,2.4*gt,Q()*6,y(Q,.041,.063),new ge(.58,.038,.171).multiplyScalar(y(Q,.74,1.29)))}}}for(let ct=0;ct<22;ct++){const ft=Z.getPoint(.46+.54*ct/22),[at,tt]=ve(D,ft.x,ft.z),O=(dt,gt,vt)=>{const[xt,Tt]=pt(D,Math.min(4.24,at+dt),tt-vt);return new rt(xt,Math.min(3.36,ft.y+gt),Tt)},ot=ct%3===0?1:-1,it=at>3.72?.21:.45,lt=O(ot*y(J,.04,.18),y(J,.055,.27),y(J,.025,.075));nt(ft,lt,.006);const st=ct>7&&J()<.35;for(let dt=0;dt<4;dt++){const gt=O(ot*y(J,.13,it),y(J,at>3?.15:-.14,.52),y(J,.045,.171));nt(lt,gt,.003);const vt=Math.ceil(10*_);for(let xt=0;xt<vt;xt++){const Tt=lt.clone().lerp(gt,(xt+.72)/vt);ye(d,Tt.x,Tt.y,Tt.z,y(K,.45,2.57),xt*2.4+ct,K()*6.28,y(K,.064,.105),Ke(K,1)),st&&xt>=vt-2&&ye(u,Tt.x,Tt.y,Tt.z,K()*6,xt*2.4,K()*6,y(K,.033,.054),Lo(K))}}}}{const D=Yt(317029740),L=(at,tt,O)=>{const[ot,it]=pt(qe,at,tt);return new rt(ot,O,it)},Z=(at,tt,O)=>(T(at.x,at.y,at.z,tt.x,tt.y,tt.z,O,O*.57),tt),J=(at,tt,O)=>{const ot=D()*Math.PI*2;for(let it=0;it<5;it++){const lt=O?new ge(.145,.196,.057):new ge(.04,.086,.041);ye(p,at.x,at.y,at.z,y(D,.68,2.19),ot+it*2.4,y(D,-.68,.68),tt*y(D,.67,1.19),lt.multiplyScalar(y(D,.68,1.43)))}},K=(at,tt,O)=>{const ot=at.clone().lerp(tt,.58);ot.y+=.082,Z(at,ot,.009),Z(ot,tt,.006);for(let it=0;it<9;it++){const lt=it<4?at.clone().lerp(ot,.19+.2*it):ot.clone().lerp(tt,(it-4)*.25),st=it*2.4+D(),dt=lt.clone().add(new rt(O*Math.cos(st),y(D,-.105,.146),O*Math.sin(st)));if(Z(lt,dt,.003),J(dt,.125,it>6),J(dt.clone().lerp(lt,.52),.103,!1),it<3||D()<.2)continue;const gt=new ge(y(D,.42,.78),.021,y(D,.3,.62));for(let vt=0;vt<Math.ceil(6*Math.sqrt(_));vt++){const xt=dt.clone().lerp(lt,y(D,0,.46));xt.x+=y(D,-.033,.033),xt.z+=y(D,-.032,.032),ye(u,xt.x,xt.y,xt.z,y(D,.33,2.66),vt*2.4,D()*6,y(D,.029,.055),gt.clone().multiplyScalar(y(D,.66,1.34)))}}},nt=L(-.152,-1.31,2.285),$=L(.064,-1.128,2.62),U=L(-.205,-1.745,2.285);for(const[at,tt,O]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])K(tt<-1.69?U:nt,L(at,tt,O),.139);for(const[at,tt,O]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])K($,L(at,tt,O),.115);K(L(.005,1.16,2.555),L(-.15,1.49,2.83),.15);for(let at=0;at<17;at++){const tt=2.4*at,O=L(-.38,-1.79,.013),ot=Z(O,L(-.44-.173*Math.cos(tt),-1.79+.27*Math.sin(tt),y(D,.119,.314)),.007);J(ot,.112,!0),J(ot.clone().lerp(O,.36),.1,!1)}const Q=(at,tt,O,ot,it)=>{const lt=L(at,tt,O),st=Z(lt,L(at+.019,tt-.035,O+.36*it),.023);for(let dt=0;dt<23;dt++){const gt=dt*2.4,vt=ot*y(D,.36,1),xt=L(at+vt*Math.sin(gt),tt+vt*Math.cos(gt),O+it*y(D,.45,1));Z(st,xt,.006);for(let Tt=0;Tt<4;Tt++)J(xt.clone().lerp(st,.19*Tt),.105,dt%4===0)}};Q(-.49,-3.975,0,.276,.397),Q(-.55,-4.53,0,.33,.534),Q(-.43,-1.78,.015,.213,.295),Q(1.255,1.077,.318,.138,.805),Q(1.835,1.073,.318,.127,1.08),Q(2.186,1.081,.318,.13,.916),K(U,L(-.345,-2.351,2.139),.123),K(U,L(-.426,-1.958,2.43),.154),K($,L(.224,-.465,2.736),.099);const Y=(at,tt,O)=>L(at,tt+d0(-at),O),ct=Yt(3170175),ft=(at,tt,O)=>{const ot=at.clone().lerp(tt,.61);ot.y+=y(ct,.024,.079),Z(at,ot,.009),Z(ot,tt,.005);const it=Math.ceil(19*Math.sqrt(_));for(let lt=0;lt<it;lt++){const st=ot.clone().lerp(tt,ct()),dt=Math.min(st.y-.51,y(ct,.043,.082)),gt=new ge(.058,.078,.043).multiplyScalar(y(ct,.27,.94));ye(z0,st.x,st.y,st.z,y(ct,1.37,2.66),O+y(ct,-1.25,1.25),ct()-.5,dt,gt)}};for(let at=0;at<9;at++){const tt=-.52-.371*at,O=1.77+y(D,-.045,.045),ot=Y(tt,O,.455),it=Y(tt+.05,O-.026,.637),lt=y(D,.021,.038);T(ot.x,ot.y,ot.z,it.x,it.y,it.z,lt,lt*.57,P);for(let st=0;st<(at===5?1:4);st++){const dt=Y(tt+y(ct,-.16,.1),y(ct,1.368,1.465),y(ct,.558,.686));ft(it,dt,Math.atan2(-qe.cx,-qe.cz))}for(let st=0;st<5;st++){const dt=Y(tt+y(D,-.2,.2),O+y(D,-.22,.24),y(D,.73,.88)),gt=ot.clone().lerp(it,st<3?.27+.13*st+.09*Math.sin(at*3+st):1);T(gt.x,gt.y,gt.z,dt.x,dt.y,dt.z,.014,.008,P),st%2===0&&J(dt,.078,!1)}}for(let at=0;at<5;at++){const tt=1.57+at*.099,O=Y(-3.55-.107*Math.sin(at*.79),tt,.45),ot=Z(O,Y(-3.671,tt+y(D,-.074,.074),y(D,.53,.608)),.028);for(let it=0;it<4;it++){const lt=Z(ot,Y(y(D,-3.88,-3.61),tt+y(D,-.122,.122),y(D,.69,.79)),.016);it%2&&J(lt,.084,!1);const st=(at+D())*Math.PI/5,dt=Y(-3.6-.318*Math.sin(st),1.775-.315*Math.cos(st),y(D,.55,.68));Z(ot,dt,.007),at!==2&&it%2&&ft(ot,dt,Math.atan2(-qe.ax,-qe.az));const gt=Math.ceil((at===2?5:16)*Math.sqrt(_));for(let vt=0;vt<gt;vt++){const xt=dt.clone().lerp(ot,y(D,0,.56));ye(z0,xt.x,xt.y,xt.z,y(D,.32,2.46),vt*2.4,D()-.5,Math.min(y(D,.056,.09),xt.y-.51),Ke(D,1).multiplyScalar(y(D,.37,.83)))}}}}for(const D of[ml,gl,F0,L0])for(let L=0;L<D.mats.length;L++)z0.mats.push(D.mats[L]),z0.cols.push(D.cols[L]);Eu({deckRow:[v0.x0+.6,Ol,v0.z1-.55],hedge:i,flower:m,cores:x,density:_,place:ye,trunk:T});const wl=new eo(Ac,t.fronds);{const D=Yt(22040816),L=(K,nt,$,U,Q)=>{const Y=Us[10],ct=Rt([0,.43,1].map(ft=>{const[at,tt]=Y.point(K+Q*ft*ft,nt+.065*ft),[O,ot]=ve(ke,at,tt);return[O,ot,Ao-.04+($+.04)*ft,.049-.022*ft]}),w);for(let ft=0;ft<102;ft++){const at=ft/102,tt=U*y(D,.74,1.05)*(.77+.23*Math.sin(at*Math.PI)),O=new X0().makeRotationFromEuler(new Rr(-at*2.68+y(D,-.13,.09),2.4*ft+D()*.19,y(D,-.18,.18),"YXZ"));O.scale(new rt(tt*.082,tt,tt)),O.setPosition(ct.getPointAt(1-.18*at/$));const ot=new ge(.27,.32,.085).multiplyScalar(y(D,.71,1.26)*(1-.48*at));wl.add(O,ot)}};L(3.48,1.66,1.86,.46,.08),L(3.48,1.96,1.27,.51,-.05),L(-.11,1.81,2.2,.51,-.1);const Z=Yt(22060625),J=Yt(22040813);for(const K of[-1,1]){const nt=Te.filter(O=>O.side===K).pop();if(!nt)continue;const{joint:$,node:U}=nt,Q=K<0,Y=(O,ot,it)=>(T(O.x,O.y,O.z,ot.x,ot.y,ot.z,it,it*.66),ot),ct=Y($,U(-.08,4.03,.54),.021),ft=new rt,at=(O,ot,it)=>{let lt=O;for(const[st,dt,gt]of ot){const vt=Y(lt,U(st,dt,gt),it);it*=.76;const xt=8+Math.floor(Z()*5);for(let Tt=0;Tt<xt;Tt++){const At=lt.clone().lerp(vt,(Tt+Z())/xt),ut=(Tt%2?1:-1)*y(Z,.11,.26),jt=Z()<.35,yt=dt+y(Z,-.17,.17),kt=y(Z,.61,.96),St=Y(At,U(st+ut*.42,Math.max(3.92,yt),kt),.005),It=Y(St,U(Re.clamp(st+ut,Q?-1.1:-.74,.65),Math.max(3.85,yt+(jt?-.2:.13)),kt+y(Z,-.13,.14)),.003),Ct=Z()<(Q?.73:.49),Ft=Math.ceil(9*Math.sqrt(_));for(let Ot=0;Ot<Ft;Ot++){const ne=(Ot+.83)/Ft;ne<.5?ft.lerpVectors(At,St,ne*2):ft.lerpVectors(St,It,ne*2-1);const le=2.4*Ot+Tt;for(const Ae of[le,le+Math.PI])ye(d,ft.x,ft.y,ft.z,y(J,.72,2.36),Ae,y(J,-.61,.61),y(J,.082,.138),Ke(J,Ot<Ft/2?1:0));Ct&&Ot>=Ft-3&&ye(u,ft.x,ft.y,ft.z,J()*6,le,J()*6,y(J,.054,.083),Lo(J))}}lt=vt}return lt},tt=at(ct,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(Q){const O=at(tt,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);at(O,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),at(O,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),at(tt,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),at(ct,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else at(tt,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),at(tt,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),at(tt,[[-.08,4.54,.77],[.03,4.79,.68]],.009),at(ct,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const xl=[0,2,3,0,3,4,0,4,5,0,5,6],bl=D=>{const L=[];for(let Z=0;Z<8*D;Z+=8)L.push(Z,Z+1,Z+3,Z,Z+3,Z+5,Z,Z+5,Z+7);return L};s.add(x0.build("pool-strelitzia")),s.add(...z0.leafBatches("elena-gate-hedge",G?2:0,$0));const sd=b.reduce((D,L)=>D+L.getAttribute("position").count,0),Gc=b.reduce((D,L)=>D+(L.index??L.getAttribute("position")).count,0);{const D=Yt(22042206);for(const[L,Z]of Qe){const J=L===-178.87?1:-1,K=new fa(1,12,3,0,Math.PI*2,0,Math.PI/2),nt=K.getAttribute("position");for(let $=0;$<nt.count;$++){const U=nt.getX($),Q=nt.getZ($),Y=nt.getY($),ct=.1*Math.sin(9*U+5*Q+L)+.06*Math.cos(11*Q-4*U),ft=(U*J>0?.335:.224)*U*(1+ct),at=(Q<0?.157:.216)*Q*(1-ct),tt=.023*Y*Y-.005+.035*ct*(1-Y);nt.setXYZ($,.919*ft+.395*at,tt,-.395*ft+.919*at)}K.computeVertexNormals(),K.translate(L,0,Z),b.push(K),T(L,-.012,Z,L+.018,.24,Z+.013,.119,.058);for(let $=0;$<18;$++){const U=2.4*$+y(D,-.18,.18),Q=$/17,Y=.045+.061*Q,ct=new ge(.16,.21,.071).lerp(new ge(.58,.36,.18),Q);To.set(L+Y*Math.sin(U),.005,Z+Y*Math.cos(U));const ft=.06+Q*Q*(.93+.37*Math.sin(3*U));$o.set(ft,U,y(D,-.42,.42),"YXZ"),co.set(y(D,.32,.6),(.49-.35*Q)*y(D,.79,1.18),.24),J<0&&co.multiplyScalar(1+.39*Math.min(0,Math.cos(U))),f.add(ro.compose(To,Jo.setFromEuler($o),co),ct.multiplyScalar(y(D,.62,1.23)))}}}for(;tr.length<h.mats.length;)tr.push(++Pc);h.geo.setAttribute("aSeed",new L2(Uint16Array.from(tr),1));const nd=[vl.build("patio-hibiscus-petals"),sr.build("patio-hibiscus-stamens"),...d.leafBatches("leaves",G?20:0,xl),...i.leafBatches("hedge-leaves",G?16:0,xl),p.build("big-leaves"),...u.leafBatches("bougainvillea",G?20:0,bl(3)),...m.leafBatches("flowers",G?24:0,bl(5)),l.build("fan-palms"),c.build("feather-palms"),v.build("feathery-trees"),f.build("blades"),h.build("lawn-tufts"),M.build("fallen-petals"),S.build("dry-leaves"),k.build("herbs"),Pt.build("elena-straps"),wl.build("north-terrace-yuccas")];if(g.vertexCount){const D=new a0(g.build(),t.ironBlack);D.castShadow=!0,D.receiveShadow=!0,s.add(D)}for(const D of nd)D&&s.add(D);const oa=(D,L,Z)=>{if(!D.length)return;const K=G&&(D===w||D===x||D===P||D===ta)?Bu(D):void 0,nt=Zs(D),$=new a0(nt,L);return K&&$u($,K),$.castShadow=!0,$.receiveShadow=!0,$.name=Z,s.add($),$};oa(w,t.bark,"trunks"),P.length&&oa(P,Jr(new ge(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ta.push(...Lt),oa(ta,Jr(new ge(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),oa(A,t.palmBark,"palm-trunks"),oa(E,t.foliageCore,"hedge-cores"),oa(x,t.foliageCore,"foliage-cores");const Ec=oa(b,t.soilMound,"soil-mounds");return Ec&&Gc&&Gc<Ec.geometry.index.count&&Uu(Ec,sd,Gc),{group:s,obstacles:j,emitters:I}}function Zs(t){const o=[],e=[],n=[],r=[];for(const a of t){const d=(a.index,a),i=o.length/3,p=d.getAttribute("position"),u=d.getAttribute("normal"),m=d.getAttribute("uv");for(let l=0;l<p.count;l++)o.push(p.getX(l),p.getY(l),p.getZ(l)),u?e.push(u.getX(l),u.getY(l),u.getZ(l)):e.push(0,1,0),m?n.push(m.getX(l),m.getY(l)):n.push(0,0);if(d.index)for(let l=0;l<d.index.count;l++)r.push(d.index.getX(l)+i);else for(let l=0;l<p.count;l++)r.push(i+l);a.dispose()}const s=new mo;return s.setAttribute("position",new G0(o,3)),s.setAttribute("normal",new G0(e,3)),s.setAttribute("uv",new G0(n,2)),s.setIndex(o.length/3>65535?new D2(r,1):new W2(r,1)),s.computeBoundingSphere(),s}let K0=[],Na=[];function Is(t,o,e,n,r=28){const s=new dc(t.map(([a,d])=>new D0(a,d)),r);return s.translate(o,e,n),s}function Wi(t,o,e=0){for(const n of ms)if(kn(n,t,o).d<=n.hw+e)return!0;for(const n of Oo)if(os(n,t,o,e))return!0;return t>v0.x0-e&&t<v0.x1+e&&o>v0.z0-e&&o<v0.z1+e}function Ku(){const t=[];for(const e of ms)for(const n of O5(e,e.front))t.push([Uo(n)]);t.push([Uo(E0(ke,-2.6,fs+.01,-n0-.3,n0+.3))]);for(const{side:e,bays:n}of c1)for(const r of n)t.push([Uo(E0(ke,r-za/2-.04,r+za/2+.04,e*(n0+.25),e*(n0+U1+.12)))]);t.push([Uo(E0(ke,Q0.a0,Q0.a1,-Q0.hw,Q0.hw))]),t.push([Uo(E0(ke,So.a0-.01,So.a1+.3,-1.7-.32,So.hw+.32))]),t.push([Uo(E0(uo,-1,cs+1.05,-W0-.3,W0+.3))]),t.push([Uo([[v0.x0,v0.z0],[v0.x1,v0.z0],[v0.x1,v0.z1],[v0.x0,v0.z1]])]);for(const e of ac)t.push([Uo(e)]);t.push([Uo(al)]),t.push([Uo(E0(J1,-.4,4.55,-.6,.6))]),t.push([Uo(E0(J0,-1.2,rs+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([Uo(o)]),t}function Uo(t){const o=t.map(r=>[r[0],r[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function b2(t,o,e){for(const n of t){if(!C0(o,e,n[0]))continue;let r=!1;for(let s=1;s<n.length;s++)C0(o,e,n[s])&&(r=!0);if(!r)return!0}return!1}function Do(t){return(o,e,n,r,s,a,d)=>{const i=(e+n)/2,p=(r+s)/2,u=t.p[0]+t.d[0]*i+t.n[0]*p,m=t.p[1]+t.d[1]*i+t.n[1]*p;o.obox(u,m,t.d[0],t.d[1],Math.abs(n-e),Math.abs(s-r),a,d)}}function Ju(t){const o=go.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,n]=o.at,r=o.turn*Math.PI/180,s=Math.cos(r),a=Math.sin(r),d=o.height+.963-.82;t.painted.obox(e,n,s,-a,1.98,.96,6.19,d+.14);const i=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],p=(l,c)=>new rt(e+s*l+a*c,d+.3,n-a*l+s*c),u=18;for(const l of[-.48,.48]){const c=p(l,0),f=Is(i,c.x,d,c.z,u),{position:v,normal:h,uv:x}=f.attributes,b=t.painted.vertexCount;for(let S=0;S<v.count;S++)t.painted.vertex([v.getX(S),v.getY(S),v.getZ(S)],[h.getX(S),h.getY(S),h.getZ(S)],x.getX(S),x.getY(S));const M=f.index;for(let S=0;S<M.count;S+=3)t.painted.tri(b+M.getX(S),b+M.getX(S+1),b+M.getX(S+2));f.dispose();for(const[S,k,z]of[[.41,.14,!1],[.15,1.29,!0]]){const g=Array.from({length:u},(w,P)=>{const A=2*Math.PI*P/u;return[c.x+S*Math.sin(A),c.z+S*Math.cos(A)]});t.painted.horizontal(g,d+k,z)}}const m=[p(-.48,.41),p(-.48,.5),p(.48,.5),p(.48,.41)];for(const l of m.slice(1,3))K0.push(new fa(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<m.length;l++)K0.push(new zn(new R2(m[l-1],m[l]),1,.022,8,!1))}function Qu(t,o,e,n,r,s){const a=(c,f)=>[o.p[0]+o.d[0]*c+o.n[0]*f,o.p[1]+o.d[1]*c+o.n[1]*f],d=a(e,.02),i=a(n,.02),p=a(n,s),u=a(e,s),m=r-s*.38;t.awning.quad([d[0],r,d[1]],[u[0],m,u[1]],[p[0],m,p[1]],[i[0],r,i[1]]),t.awning.quad([u[0],m,u[1]],[u[0],m-.2,u[1]],[p[0],m-.2,p[1]],[p[0],m,p[1]]);const l=Do(o);for(const c of[e+.05,n-.05])l(t.ironB,c-.01,c+.01,0,s,m-.02,m)}function t4(t,o,e,n,r){const s=Do(o),a=r/2;ps(t,s,e,.85,n+.1,n+2.15),s(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const f of[e-a+.1,e,e+a-.1])s(t.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);s(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let f=e-a+.04;f<=e+a-.03;f+=.12)s(t.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){s(t.timber,e+f*a-.035,e+f*a+.035,0,.95,n+.95,n+1);for(let v=.08;v<.9;v+=.12)s(t.ironB,e+f*a-.009,e+f*a+.009,v-.009,v+.009,n,n+.95)}if(Sc(o))return;const d=(f,v)=>[o.p[0]+o.d[0]*f+o.n[0]*v,o.p[1]+o.d[1]*f+o.n[1]*v],i=n+2.55,p=d(e-a-.15,0),u=d(e+a+.15,0),m=d(e+a+.15,1.15),l=d(e-a-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([l[0],i-.42,l[1]],[m[0],i-.42,m[1]],[u[0],i,u[1]],[p[0],i,p[1]],[0,0],[r+.3,0],[r+.3,c],[0,c]),t.soffit.quad([p[0],i-.05,p[1]],[u[0],i-.05,u[1]],[m[0],i-.46,m[1]],[l[0],i-.46,l[1]]),s(t.terra,e-a-.15,e+a+.15,1.08,1.15,i-.5,i-.42);for(const f of[-1,1])s(t.timberDark,e+f*(a+.05)-.05,e+f*(a+.05)+.05,0,1.05,i-.5,i-.42),s(t.timberDark,e+f*(a+.05)-.04,e+f*(a+.05)+.04,0,.08,i-1.1,i-.42)}function e4(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new Y1(t);return e.colorSpace=Ki,e.anisotropy=4,Ve({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function ui(t,o,e,n,r=t.pane){const s=n-.51,[a,d]=pt(o,e,0);for(const i of[-.077,.077])for(const p of[-.077,.077])o0(t.ironB,o,e+i-.006,e+i+.006,p-.006,p+.006,s,s+.245);if(o===ke){K0.push(Is([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,s+.202,d));for(const[m,l]of[[.252,.132],[.28,.084],[.345,.019]])K0.push(new gn(l,.004,6,24).rotateX(Math.PI/2).translate(a,s+m,d));const i=E0(o,e-.074,e+.074,-.074,.074);for(let m=0;m<i.length;m++){const[l,c]=i[m],[f,v]=i[(m+1)%i.length];r.quad([l,s,c],[f,s,v],[f,s+.244,v],[l,s+.244,c])}t.ironB.horizontal(E0(o,e-.083,e+.083,-.083,.083),s+.244,!1);let p=E0(o,e-.09,e+.09,-.09,.09),u=s-.012;for(const[m,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=E0(o,e-m,e+m,-m,m);for(let f=0;f<4;++f){const v=(f+1)%4;t.ironB.quad([p[f][0],u,p[f][1]],[p[v][0],u,p[v][1]],[c[v][0],s-l,c[v][1]],[c[f][0],s-l,c[f][1]])}p=c,u=s-l}t.ironB.horizontal(p,u,!1)}else o0(t.pane,o,e-.074,e+.074,-.074,.074,s,s+.245);o0(t.ironB,o,e-.09,e+.09,-.09,.09,s-.012,s+.01),K0.push(Is([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,s+.245,d)),o===ke?K0.push(Is([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,s-.07,d)):K0.push(Is([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,s-.07,d))}function y2(t,o,e,n,r,s,a,d){const i=[o.d[0]*Math.cos(a)*d+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*d+o.n[1]*Math.sin(a)],p=o.p[0]+o.d[0]*e+o.n[0]*.03,u=o.p[1]+o.d[1]*e+o.n[1]*.03,m=p+i[0]*(n/2),l=u+i[1]*(n/2),c=[i[0]*d,i[1]*d];t.timber.obox(m,l,c[0],c[1],n,.035,r,r+.06),t.timber.obox(m,l,c[0],c[1],n,.035,s-.06,s);for(const f of[-1,1])t.timber.obox(m+i[0]*f*(n/2-.025),l+i[1]*f*(n/2-.025),c[0],c[1],.05,.035,r,s);for(let f=r+.08;f<s-.08;f+=.055)t.timber.obox(m,l,c[0],c[1],n-.08,.026,f,f+.035)}function Io(t,o,e,n,r,s,a,d=t.timber){o(d,e,e+.05,a,a+.035,r,s),o(d,n-.05,n,a,a+.035,r,s),o(d,e,n,a,a+.035,r,r+.06),o(d,e,n,a,a+.035,s-.06,s);for(let p=r+.08;p<s-.08;p+=.055)o(d,e+.04,n-.04,a+.005,a+.035-.004,p,p+.035)}function cc(t,o,e,n,r,s,a,d=!1){const i=n/2+.06,p=.016,u=d?-.005:.01;for(let m=e-i+.05;m<=e+i-.04;m+=.105)o(t.ironG,m-p/2,m+p/2,a-p,a,r-.02,s+.02);for(const m of[r+.05,(r+s)/2,s-.05])o(t.ironG,e-i,e+i,a-p*1.4,a+.004,m-.012,m+.012),o(t.ironG,e-i-.01,e-i+.01,u,a,m-.01,m+.01),o(t.ironG,e+i-.01,e+i+.01,u,a,m-.01,m+.01);if(d)for(const m of[e-i,e+i])o(t.ironG,m-.008,m+.008,a-p,a,r-.02,s+.02);else for(let m=r+.2;m<s-.1;m+=.3)o(t.ironG,e-i-.008,e-i+.008,.02,a,m-.008,m+.008),o(t.ironG,e+i-.008,e+i+.008,.02,a,m-.008,m+.008);o(t.painted,e-i-.08,e+i+.08,0,a+.07,s+.03,s+.1),o(t.painted,e-i-.04,e+i+.04,0,a+.04,s+.1,s+.15),o(t.terra,e-i-.05,e+i+.05,0,a+.05,r-.1,r-.03)}function ps(t,o,e,n,r,s){const a=n/2,d=.17;o(t.glass,e-a,e+a,-.02,.006,r,s),o(t.painted,e-a-.12,e-a,0,d,r-.02,s+.12),o(t.painted,e+a,e+a+.12,0,d,r-.02,s+.12),o(t.painted,e-a-.12,e+a+.12,0,d,s,s+.12),o(t.painted,e-a-.17,e+a+.17,0,d-.03,s+.12,s+.17),o(t.timberDark,e-.02,e+.02,0,.02,r,s),o(t.timberDark,e-a,e+a,0,.02,r+(s-r)*.62,r+(s-r)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,d+.07,r-.06,r),o(t.painted,e-a-.1,e+a+.1,0,d-.02,r-.11,r-.06)}function o4(t,o,e,n,r){const s=n/2,a=2.12,d=r()<.7?t.timber:t.timberDark;o(d,e-s,e+s,-.04,0,0,a);const i=n>1.15?2:1,p=n/i;for(let u=0;u<i;u++){const m=e-s+u*p;for(let l=0;l<3;l++){const c=.18+l*.64;o(d,m+.09,m+p-.09,0,.022,c,c+.52)}o(t.ironB,m+p*(u===0?.85:.15)-.015,m+p*(u===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-s-.09,e-s,-.04,.1,0,a+.09),o(t.timberDark,e+s,e+s+.09,-.04,.1,0,a+.09),o(t.timberDark,e-s-.09,e+s+.09,-.04,.1,a,a+.09),o(t.painted,e-s-.24,e-s-.09,0,.2,0,a+.24),o(t.painted,e+s+.09,e+s+.24,0,.2,0,a+.24),o(t.painted,e-s-.24,e+s+.24,0,.2,a+.09,a+.24),o(t.terra,e-s-.05,e+s+.05,0,.34,0,.11),o(t.ceramic,e+s+.32,e+s+.54,0,.015,1.55,1.72),o(t.coir,e-s+.08,e+s-.08,.36,.86,0,.018),o(t.timberDark,e-s+.06,e+s-.06,.34,.36,0,.02),o(t.painted,e-s-.4,e-s-.32,0,.025,1.18,1.28),o(t.painted,e-s-.385,e-s-.335,0,.012,1.28,2.2),r()<.55&&(o(t.ironG,e+s+.3,e+s+.58,0,.1,1,1.32),o(t.ironB,e+s+.34,e+s+.54,.1,.106,1.24,1.26))}function Lh(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let r=-2;r<=2;r++)o(t.ironB,e-.1,e+.1,0,.035,n+r*.028-.006,n+r*.028+.006)}function Li(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let r=.6;r<n-.3;r+=1.2)o(t.ironB,e-.06,e+.06,0,.05,r,r+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Rh(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function s4(t,o,e){const n=Do(o),r=(c,f,v=0)=>[o.p[0]+c*o.d[0]+v*o.n[0],f,o.p[1]+c*o.d[1]+v*o.n[1]],s=e?3.01:3.45,a=e?5.035:4.62,d=.1,i=-.17,p=e?.84:.76,u=e?.11:.98,m=u+p+(e?.3:.18),l=(c,f,v,h=v,x=o.H)=>{t.stucco.quadUV(r(f,h),r(c,v),r(c,x),r(f,x),[o.len-f,h],[o.len-c,v],[o.len-c,x],[o.len-f,x])};l(0,o.len,-.02,-.02,s),l(0,u,s),l(u+p,m,s),l(m+p,o.len,s);for(const c of[u,m]){const f=c+p;t.stucco.quad(r(c,s,i),r(c,s),r(c,a),r(c,a,i)),t.stucco.quad(r(f,s),r(f,s,i),r(f,a,i),r(f,a)),n(t.painted,c,f,i,.018,s-.036,s),t.painted.quad(r(c,s-.036),r(c,s-.036,.018),r(f,s-.036,.018),r(f,s-.036));const v=M=>a+4*d*M*(1-M);for(let M=0;M<12;M++){const S=c+p*M/12,k=c+p*(M+1)/12,z=v(M/12),g=v((M+1)/12);l(S,k,z,g),t.stucco.quad(r(S,z,i),r(S,z),r(k,g),r(k,g,i)),t.timberDark.quad(r(k,a-.04,i),r(S,a-.04,i),r(S,z,i),r(k,g,i))}t.glass.quad(r(f,s,i),r(c,s,i),r(c,a-.04,i),r(f,a-.04,i)),n(t.timberDark,c,f,i,-.08,a-.055,a-.024),t.timberDark.quad(r(c,a-.055,i),r(c,a-.055,-.08),r(f,a-.055,-.08),r(f,a-.055,i));for(const M of[c,f-.032])n(t.timberDark,M,M+.032,i,-.08,s,a-.055);const h=e?.385:.345,x=s+.014,b=a-.059;for(const M of[!1,!0]){const S=!e&&M&&c===u?80*Math.PI/180:0,k=Math.cos(S),z=Math.sin(S),g=M?f-.033-h*k:c+.033,w=-.073+h*z,P=(q,W,C)=>r(g+q*k+C*z,W,w-q*z+C*k),[A,,E]=P(0,0,0),j=Do({p:[A,E],d:[o.d[0]*k-o.n[0]*z,o.d[1]*k-o.n[1]*z],n:[o.n[0]*k+o.d[0]*z,o.n[1]*k+o.d[1]*z]}),I=M?f-.033:c+.033;for(const q of[x+.12,b-.17])n(t.ironB,I-.011,I+.011,-.092,-.052,q,q+.05);const _=.036,G=(q,W,C,F)=>{j(t.timber,q,W,-.019,.019,C,F),t.timber.quad(P(q,C,-.019),P(q,C,.019),P(W,C,.019),P(W,C,-.019))};G(0,_,x,b),G(h-_,h,x,b);const T=(x+b)/2,R=e?21:11;for(const[q,W]of[[x,x+.05],[T-.03,T+.03],[b-.05,b]])G(_,h-_,q,W);for(const q of[x+.05,T+.03])for(let W=0;W<R;W++){const C=q+.003+W*(e?.0425:.041),F=_,B=h-_;t.timber.quad(P(B,C,.015),P(F,C,.015),P(F,C+.032,-.014),P(B,C+.032,-.014)),t.timberDark.quad(P(F,C,.015),P(B,C,.015),P(B,C+.026,-.014),P(F,C+.026,-.014)),t.timberDark.quad(P(F,C+.026,-.014),P(B,C+.026,-.014),P(B,C+.032,-.014),P(F,C+.032,-.014))}}}}function n4(t,o){const e=Do(o),n=(b,M,S)=>[o.p[0]+b*o.d[0]+S*o.n[0],M,o.p[1]+b*o.d[1]+S*o.n[1]],r=(b,M,S,k,z,g,w)=>{e(b,M,S,k,z,g,w),b.quad(n(M,g,k),n(M,g,z),n(S,g,z),n(S,g,k))},s=2.96,a=5.16,d=o.len-.095,i=b=>o.len-.126*b,p=(b,M,S)=>{const k=_=>[n(0,_,0),n(o.len,_,0),n(i(.945),_,.945),n(0,_,.945)],[z,g,w,P]=k(M),[A,E,j,I]=k(S);b.quad(z,P,w,g),b.quad(A,E,j,I),b.quad(w,P,I,j),b.quad(P,z,A,I),b.quad(g,w,j,E)};p(t.painted,s-.17,s-.025),p(t.terra,s-.025,s),r(t.timberDark,0,d,.77,.895,a,a+.105),r(t.painted,0,d,.79,.946,a+.105,a+.21),r(t.painted,0,d,.93,.967,a+.116,a+.139);const u=[.19,1.31,2.52,d-.19];for(const b of u){r(t.timber,b-.05,b+.05,.78,.88,s,a-.068);for(const[M,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])r(t.timberDark,b-S,b+S,.763,.895,a+M,a+Math.min(0,M+.025))}const m=(b,M)=>{r(t.timber,b,M,.803,.863,s+.845,s+.89),r(t.timber,b,M,.807,.859,s+.055,s+.09);const S=Math.ceil((M-b)/.115);for(let k=1;k<S;k++){const z=b+(M-b)*k/S;e(t.timberDark,z-.012,z+.012,.818,.848,s+.09,s+.845)}};let l=0;for(const b of u)m(l,b-.05),l=b+.05;m(l,d);const c=.99,f=o.H-.09,v=a+.21,h=b=>n(b*o.len/i(c),f-.085,0),x=b=>n(b,v-.085,c);t.soffit.quad(h(0),x(0),x(i(c)),h(i(c)));for(let b=0;b<17;b++){const M=i(c)/17,S=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const z=(b+k/6)*M,g=(b+(k+1)/6)*M,w=S(k),P=S(k+1),A=n(z*o.len/i(c),f+w,0),E=n(g*o.len/i(c),f+P,0),j=n(g,v+P,c),I=n(z,v+w,c);t.eaveClay.quad(A,E,j,I);const _=n(z,v+w-.032,c),G=n(g,v+P-.032,c);t.eaveClay.quad(G,_,I,j),t.painted.quad(x(g),x(z),_,G),!b&&!k&&t.painted.quad(x(z),h(z),A,I),b===16&&k===5&&t.painted.quad(h(g),x(g),j,E)}}}function a4(t,o,e){const n=Do(o),r=o.len;if(r<2.4)return;const s=Math.max(1,Math.floor((r-.6)/2.7)),a=r/s,d=H2.some(({facade:p})=>[o.p,o.q].every(([u,m])=>p.some(([l,c])=>Math.hypot(u-l,m-c)<.001))),i=o.H>4.5;for(let p=0;p<s;p++){const u=a*(p+.5),m=e(),l=m<.62&&e()<.55;if(!d&&m<.62?(ps(t,n,u,.8,1,2),l?(Io(t,n,u-.41,u-.01,1.01,1.99,.03,t.shutterG),Io(t,n,u+.01,u+.41,1.01,1.99,.03,t.shutterG)):(Io(t,n,u-.98,u-.56,1.01,1.99,0,t.shutterG),Io(t,n,u+.56,u+.98,1.01,1.99,0,t.shutterG))):!d&&m<.8&&(ps(t,n,u,.5,1.45,1.95),cc(t,n,u,.5,1.45,1.95,.1)),i&&e()<.85){const c=e()<.5;Rh(o.p,o.q)||(ps(t,n,u,.8,3.55,4.75),c?(Io(t,n,u-.98,u-.56,3.56,4.74,0,t.shutterG),Io(t,n,u+.56,u+.98,3.56,4.74,0,t.shutterG)):(Io(t,n,u-.41,u-.01,3.56,4.74,.03,t.timber),Io(t,n,u+.01,u+.41,3.56,4.74,.03,t.timber)))}e()<.3&&Lh(t,n,u+.9,.3)}r>3&&e()<.6&&Li(t,n,r-.25,o.H)}function r4(t,o,e,n,r){t.stucco.obox(o,e,1,0,.6,.48,n,n+r),t.painted.obox(o,e,1,0,.7,.58,n+r,n+r+.06);for(const s of[-1,1])t.painted.obox(o+s*.24,e,1,0,.1,.4,n+r+.06,n+r+.3);t.terra.obox(o,e,1,0,.8,.66,n+r+.3,n+r+.36),t.roof.obox(o,e,1,0,.74,.6,n+r+.36,n+r+.44)}function c4(t,o,e,n){ps(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let r=e-.82;r<=e+.83;r+=.11)o(t.ironB,r-.007,r+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function i4(t,o,e,n,r,s){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=s.p[0]+s.d[0]*e+s.n[0]*.24,d=s.p[1]+s.d[1]*e+s.n[1]*.24;r.push({x:a,y:n+.14,z:d,hanging:!1})}function l4(t,o,e,n,r,s){const{at:a,y:d}=Ar.lamp,i=d-.12,p=d+.27,u=Do(o),m=(g,w,P)=>[o.p[0]+o.d[0]*(a+g)+o.n[0]*w,P,o.p[1]+o.d[1]*(a+g)+o.n[1]*w],[l,,c]=m(0,s,i);u(t.ironB,a-.05,a+.05,0,.025,i-.32,i-.035),u(t.ironB,a-.014,a+.014,.022,s+.012,i-.109,i-.085);const f=[[.018,-.29],[s-.16,-.2],[s-.04,-.13],[s,-.16],[s-.025,-.22],[s-.076,-.2],[s-.056,-.17]].map(([g,w])=>new rt(...m(0,g,i+w)));K0.push(new zn(new Qs(f),24,.011,6,!1)),K0.push(Is([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,i-.104,c));const v=new He,h=(g,w)=>[m(-g,s-g,w),m(g,s-g,w),m(g,s+g,w),m(-g,s+g,w)],x=h(.079,i),b=h(.142,p),M=h(.167,p+.03),S=h(.063,p+.164);for(let g=0;g<4;g++){const w=(g+1)%4;v.quad(x[g],x[w],b[w],b[g]),t.ironB.quad(M[g],M[w],S[w],S[g]);const P=new R2(new rt(...x[g]),new rt(...b[g]));K0.push(new zn(P,1,.012,6,!1))}for(const[g,w,P]of[[.092,i-.026,i],[.17,p,p+.03],[.066,p+.164,p+.195]])u(t.ironB,a-g,a+g,s-g,s+g,w,P);K0.push(Is([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,p+.195,c));const k=new a0(v.build(),Ve({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:qo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const z=new a0(Is([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,i,c,12),n.ceramicWhite);z.name="elena-corner-unlit-globe",e.add(k,z),r.push({x:l,y:i+.11,z:c,hanging:!1})}const h4=Zd.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Ri({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function d4(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function Ch(t,o,e,n){const r=(s,a)=>new rt(t.p[0]+t.d[0]*(o+s)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+s)+t.n[1]*n);for(const s of[-1,1]){const a=r(.049*s,0),d=new Qs([r(0,-.094),a,r(0,.094)]);K0.push(new zn(d,2,.008,6,!1))}}function f4(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function p4(t,o,e){const n=Ao,r=n+2.035,s=.6,a=.495,d=.58,i=(m,l,c)=>[o.p[0]+m*o.d[0]+l*o.n[0],c,o.p[1]+m*o.d[1]+l*o.n[1]],p=(m,l,c,f,v)=>t.painted.quad(i(m,c,v),i(m,f,v),i(l,f,v),i(l,c,v)),u=t.timberDark.seed;for(const m of[.4,2.3]){const l=Math.min(Math.max(m,s),o.len-s);t.timberDark.seed=11,e(t.timberDark,l-a,l+a,-.006,.028,n,r),t.timberDark.seed=10;for(const f of[-1,1]){const v=l+f*a*.5;Io(t,e,v-a*.5+.004,v+a*.5-.004,n+.024,r-.018,.026,t.timberDark),e(t.timberDark,v-.242,v+.242,.058,.069,n+.87,n+.928);const h=l+f*(a+d)*.5;e(t.painted,h-.0425,h+.0425,-.006,.11,n,r+.075)}e(t.painted,l-d,l+d,-.006,.132,n,n+.025);const c=f=>r-.105*((f-l)/a)**2;for(let f=0;f<16;f++){const v=l-a+f*a/8,h=v+a/8,x=c(v),b=c(h);t.painted.quad(i(h,.11,b),i(v,.11,x),i(v,.11,r+.075),i(h,.11,r+.075)),t.painted.quad(i(h,.11,b),i(h,0,b),i(v,0,x),i(v,.11,x))}e(t.painted,l-d,l+d,-.006,.145,r+.075,r+.115),p(l-d,l+d,.11,.145,r+.075)}t.timberDark.seed=u}const Ci=yn.find(t=>t.id==="6165501UF1366N_part5").ring,qr=Ci.slice(38,42),va=yn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),ic=(t,o)=>t[0]===o[0]&&t[1]===o[1];function u4(t){for(let o=32;o<=36;o++)if(ic(t.p,Ci[o])&&ic(t.q,Ci[o+1]))return!0;return!1}const Fh=3.26;function m4(t,o){const e=Fh,n=e+.14,r=(h,x)=>{const b=Math.hypot(x[0]-h[0],x[1]-h[1]),M=[(x[0]-h[0])/b,(x[1]-h[1])/b],S=[M[1],-M[0]];return{p:h,q:x,d:M,n:S,len:b,H:o,kind:"pool"}},[s,a,d,i]=qr;for(const h of[r(s,a),r(a,d),r(d,i)])t.stucco.quad([h.q[0],e,h.q[1]],[h.p[0],e,h.p[1]],[h.p[0],o,h.p[1]],[h.q[0],o,h.q[1]]),Fi(t,h);const p=r(a,d),u=Do(p),m=(h,x)=>[a[0]+h*p.d[0]+x*p.n[0],a[1]+h*p.d[1]+x*p.n[1]],l=(h,x,b)=>{const[M,S]=m(h,x);return[M,b,S]},c=(h,x,b,M,S,k)=>h.quad(l(x,M,k),l(x,S,k),l(b,S,k),l(b,M,k)),f=[s,a,d,i,m(4.18,1.94),m(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,n);for(let h=3;h<f.length;h++){const[x,b]=f[h],[M,S]=f[(h+1)%f.length];t.painted.quad([x,e,b],[M,e,S],[M,n,S],[x,n,b])}const v=(h,x,b,M,S)=>{const k=(A,E,j,I)=>[[A-.036,j],[A+.036,j],[A+.036,I],[A-.036,I]].map(([_,G])=>[h.p[0]+_*h.d[0]+G*h.n[0],E,h.p[1]+_*h.d[1]+G*h.n[1]]),z=k(x,e-.72,M+.021,M+.067),g=k(b,e,S-.021,S),w=t.timberDark,P=k(x,e-.774,M,M+.067);Do(h)(w,x-.036,x+.036,M,M+.067,e-.774,e-.72),w.quad(P[0],P[3],P[2],P[1]),w.quad(z[0],z[3],z[2],z[1]),w.quad(g[0],g[1],g[2],g[3]);for(let A=0;A<4;A++){const E=(A+1)%4;w.quad(z[A],z[E],g[E],g[A])}};v(r(va[1],va[2]),.0625,.306,.11,.173),v(r(va[2],va[3]),1.24,1.046,0,.203),u(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),c(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const h of[1,2.8]){const x=n+2.04;u(t.timberDark,h-.47,h+.47,-.003,.027,n,x);for(const b of[-1,1]){const M=h+.235*b;Io(t,u,M-.231,M+.231,n+.015,x-.012,.026,t.timberDark),u(t.timberDark,M-.23,M+.23,.059,.072,n+.86,n+.919);const S=h+b*.5;u(t.painted,S-.03,S+.03,0,.081,n,x+.06)}u(t.painted,h-.47,h+.47,0,.081,x,x+.06),c(t.painted,h-.47,h+.47,.027,.081,x)}Nh(t,p,n,1.82,.18,[.3,2,3.81])}function Nh(t,o,e,n,r,s){const a=Do(o),d=(S,k,z)=>[o.p[0]+S*o.d[0]+k*o.n[0],z,o.p[1]+S*o.d[1]+k*o.n[1]],i=(S,k,z,g,w,P)=>S.quad(d(k,g,P),d(k,w,P),d(z,w,P),d(z,g,P)),p=e+2.08,u=e+2.7,m=e+2.22,l=n+.24,c=S=>u+(m-u)*S/l,f=e+.055,v=e+.83;for(const S of s)a(t.timberDark,S-.053,S+.053,n-.053,n+.053,e,p);const h=(S,k,z,g)=>{for(const w of[f,v])a(t.timberDark,S,k,z,g,w,w+.053),i(t.timberDark,S,k,z,g,w);for(let w=1;w<=9;w++){const P=g-z>k-S?(S+k)/2:S+(k-S)*w/10,A=g-z>k-S?z+(g-z)*w/10:(z+g)/2;a(t.timberDark,P-.019,P+.019,A-.019,A+.019,f+.053,v)}};for(let S=1;S<s.length;S++)h(s[S-1]+.053,s[S]-.053,n-.032,n+.032);for(const S of[s[0],s[2]])h(S-.032,S+.032,0,n-.053);const x=r+18*.21,b=S=>c(S)-.08,M=(S,k,z,g,w,P,A)=>{const E=[[k,g],[z,g],[z,w],[k,w]],j=E.map(([G,T])=>d(G,T,P(T))),I=E.map(([G,T])=>d(G,T,A(T)));S===t.roof&&t.roof.quad(j[0],j[1],j[2],j[3]);const _=S===t.roof?t.painted:S;_.quad(I[0],I[3],I[2],I[1]);for(let G=0;G<4;G++){const T=(G+1)%4;_.quad(I[G],I[T],j[T],j[G])}};M(t.roof,r,x,0,l,c,b),M(t.timberDark,r,x,n-.07,n+.07,b,()=>p);for(let S=0;S<7;S++){const k=s[0]+(s[2]-s[0])*S/6,z=g=>b(g)-.082;M(t.timber,k-.043,k+.043,0,n-.07,b,z),M(t.timber,k-.043,k+.043,n+.07,l-.018,b,z)}for(let S=0;S<18;S++){const k=r+(S+.5)*.21,z=l+.096+.008*Math.sin(4.1*S),g=(w,P,A=0)=>{const E=Math.PI*w/8;return d(k-(.098-A)*Math.cos(E),P,c(P)-.012+(.089-A)*Math.sin(E))};for(let w=0;w<8;w++){const P=g(w,z),A=g(w+1,z),E=g(w,z,.021),j=g(w+1,z,.021),I=l-.25;t.eaveClay.quad(g(w,I),g(w+1,I),A,P),t.eaveClay.quad(E,j,g(w+1,I,.021),g(w,I,.021)),t.eaveClay.quad(P,A,j,E),t.eaveClay.quad(g(w,I,.021),g(w+1,I,.021),g(w+1,I),g(w,I))}for(const w of[0,8]){const P=g(w,z),A=g(w,z,.021),E=g(w,l),j=g(w,l,.021);w===0?t.eaveClay.quad(E,P,A,j):t.eaveClay.quad(j,A,P,E)}}}function mi(t){const[,o]=go.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function g4(t,o){const e=Do(o),n=3.35,r=1.18,s=(o.len-18*.21)/2,a=o.len-s;e(t.painted,s,a,-.01,r,n-.15,n);const d=(i,p)=>[o.p[0]+i*o.d[0]+p*o.n[0],n-.15,o.p[1]+i*o.d[1]+p*o.n[1]];t.painted.quad(d(s,0),d(s,r),d(a,r),d(a,0)),e(t.eaveClay,s,a,r-.01,r+.022,n-.025,n+.018);for(const i of[o.len/2-1.16,o.len/2,o.len/2+1.16]){ps(t,e,i,.79,n,n+2.05);for(const p of[-1,1]){const u=i+p*.39;e(t.timberDark,u-.032,u+.032,0,.089,n,n+2.06)}e(t.timberDark,i-.02,i+.02,.025,.083,n,n+2.03),e(t.timberDark,i-.38,i+.38,.025,.083,n+.94,n+.98)}Nh(t,o,n,r-.1,s,[s+.12,o.len/2,a-.12])}function Sc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function v4(t,o,e,n){const r=Ao,s=2.91,a=.715,d=.935,i=(l,c,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*c,f,o.p[1]+o.d[1]*(n+l)+o.n[1]*c],p=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,r,s),t.timberDark.seed=10;for(let l=0;l<4;l++){const c=n-a+l*a/2;Io(t,e,c+.004,c+a/2-.004,r+.018,s-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+a/2-.004,.059,.069,r+.86,r+.917)}t.timberDark.seed=p;for(const l of[-1,1]){const c=n+l*a,f=n+l*d;e(t.painted,Math.min(c,f),Math.max(c,f),-.006,.345,r,3)}const u=l=>s-.1*(l/a)**2;for(let l=0;l<16;l++){const c=a*(l/8-1),f=a*((l+1)/8-1),v=u(c),h=u(f);t.painted.quad(i(f,.345,h),i(c,.345,v),i(c,.345,3),i(f,.345,3)),t.painted.quad(i(f,.345,h),i(f,0,h),i(c,0,v),i(c,.345,v))}const m=(l,c,f,v)=>{e(t.painted,n-l,n+l,0,c,f,v),t.painted.quad(i(-l,0,f),i(-l,c,f),i(l,c,f),i(l,0,f))};m(1.04,.915,3,3.105),m(1.165,1.018,3.105,3.18)}function w4(t,o,e,n){if(!Sc(o))return;const r=3.4,s=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,r,s);for(const l of[-1,1]){const c=n+l*.212;Io(t,e,c-.206,c+.206,r+.008,s-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,r+1.29,r+1.35)}const a=(l,c,f)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*f,c,o.p[1]+o.d[1]*(n+l)+o.n[1]*f],d=l=>s-.092*(l/.425)**2;for(let l=0;l<13;l++){const c=.85*(l/13-.5),f=.85*((l+1)/13-.5),v=d(c),h=d(f);t.painted.quad(a(f,h,.17),a(c,v,.17),a(c,s,.17),a(f,s,.17)),t.painted.quad(a(f,h,.17),a(f,h,0),a(c,v,0),a(c,v,.17))}const i=(l,c,f,v)=>{e(t.painted,n-l,n+l,0,c,f,v),t.painted.quad(a(-l,f,0),a(-l,f,c),a(l,f,c),a(l,f,0))};i(.61,.25,s+.17,s+.228),i(.533,.182,s+.228,s+.352),i(.688,.32,s+.352,s+.422);const p=(l,c,f)=>[a(-l,f,0),a(l,f,0),a(l,f,c),a(-l,f,c)],u=p(.56,.226,s+.422),m=p(.406,.136,s+.623);for(let l=1;l<4;l++){const c=(l+1)%4;t.painted.quad(u[l],u[c],m[c],m[l])}t.painted.quad(m[0],m[1],m[2],m[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)Ch(o,n-.91+l*.12,3.755,.91)}function x4(t,o){const e=go.awnings.find(l=>l.id==="np-awning-blue-stripes"),n=Do(o),r=o.len/2,s=o.len*75/328,a=(l,c,f)=>[o.p[0]+o.d[0]*l+o.n[0]*c,f,o.p[1]+o.d[1]*l+o.n[1]*c],d=Ao,i=d+e.height+e.drop,p=i+.17,u=Math.min(o.H-.35,5.54);for(const[l,c]of[[d,i-.44],[p,u]]){n(t.timberDark,r-s,r+s,-.01,.024,l,c+.105);for(let b=0;b<4;b++){const M=r-s+b*s/2;Io(t,n,M+.005,M+s/2-.005,l,c,.022)}for(const b of[-1,1]){const M=r+b*(s+.105);n(t.painted,M-.105,M+.105,-.01,.155,l,c+.12)}const f=s+.21,v=b=>c+.095*(1-((b-r)/f)**2),h=l===p?.32:.21,x=l===p?.224:.2;for(let b=0;b<16;b++){const M=r-f+b*f/8,S=M+f/8,k=v(M),z=v(S),g=t.painted;g.quad(a(S,.16,z),a(M,.16,k),a(M,.16,k+.15),a(S,.16,z+.15)),g.quad(a(S,.16,z),a(S,0,z),a(M,0,k),a(M,.16,k)),g.quad(a(S,h,z+.15),a(M,h,k+.15),a(M,h,k+x),a(S,h,z+x)),g.quad(a(S,h,z+x),a(M,h,k+x),a(M,0,k+x),a(S,0,z+x)),g.quad(a(S,h,z+.15),a(S,.16,z+.15),a(M,.16,k+.15),a(M,h,k+.15))}for(const b of[-1,1]){const M=r+b*f;if(l===p){const S=(k,z,g)=>{const[w,P]=b>0?[0,k]:[k,0];t.painted.quad(a(M,w,z),a(M,P,z),a(M,P,g),a(M,w,g))};S(.16,c,c+.15),S(h,c+.15,c+x)}else n(t.painted,M-.006,M+.006,0,.21,c,c+.2)}}const m=(l,c,f,v,h,x,b)=>{n(l,c-f,c+f,v,h,x,b),l.quad(a(c-f,v,x),a(c-f,h,x),a(c+f,h,x),a(c+f,v,x))};for(const l of[-1,1]){const c=r+l*(s+.105),f=d+1.69;m(t.painted,c,.045,.15,.182,f-.02,f+.22),m(t.painted,c,.017,.18,.3,f+.18,f+.21),m(t.painted,c,.018,.271,.303,f+.14,f+.19),m(t.painted,c,.087,.202,.372,f+.112,f+.15),m(t.pane,c,.062,.225,.349,f-.107,f+.112);for(const v of[-1,1])for(const h of[-1,1]){const x=.287+h*.063;m(t.painted,c+v*.063,.009,x-.009,x+.009,f-.107,f+.112)}m(t.painted,c,.078,.21,.364,f-.14,f-.107),m(t.painted,c,.024,.263,.311,f-.19,f-.14)}m(t.painted,r,s+.26,-.01,.275,p-.1,p);for(const l of[p+.06,p+.76]){n(t.ironB,r-s-.08,r+s+.08,.215,.242,l,l+.026);for(const c of[-1,1]){const f=r+c*(s+.07);n(t.ironB,f-.012,f+.012,.14,.24,l,l+.026)}}for(let l=-8;l<=8;l++){const c=r+l*s/8;n(t.ironB,c-.009,c+.009,.219,.237,p,p+.78),l%2===0&&Math.abs(l)<8&&Ch(o,c,p+.39,.228)}}function b4(t){const o=go.arches.find(S=>S.id==="np-alley-arch"),[e,n]=o.from,[r,s]=o.to,a=Math.hypot(r-e,s-n),d=a/2,i=o.depth/2,p=(r-e)/a,u=(s-n)/a,m=(d*d+o.rise*o.rise)/(2*o.rise),l=S=>o.height+o.rise-m+Math.sqrt(m*m-S*S),c=(p*(-184.11-r)+u*(4.2-s))/(-u*(-184.11-r)+p*(4.2-s)),f=S=>Math.max(-i,(S-d+.002)/c),v=(S,k,z)=>[e+p*(S+d)-u*k,z,n+u*(S+d)+p*k],h=t.painted,x=S=>[v(S,f(S),l(S)),v(S,i,l(S)),v(S,i,l(S)-.04),v(S,f(S),l(S)-.04)],b=Array.from({length:33},(S,k)=>a*k/32-d);b.push(d-.002-i*c),b.sort((S,k)=>S-k);let M=x(-d);h.quad(M[3],M[2],M[1],M[0]);for(const S of b.slice(1)){const k=x(S);for(let z=0;z<4;z++){const g=(z+1)%4;h.quad(M[z],M[g],k[g],k[z])}M=k}h.quad(M[0],M[1],M[2],M[3]);for(const S of[-1,1]){const k=S*(d-.05),z=.037,g=[[-z,-z],[-z,z],[z,z],[z,-z]],w=g.map(([A,E])=>v(k+A,E,-.03)),P=g.map(([A,E])=>v(k+A,E,l(k+A)-.035));for(let A=0;A<4;A++){const E=(A+1)%4;h.quad(w[A],w[E],P[E],P[A])}h.quad(P[0],P[1],P[2],P[3])}}function gi(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",r=go.awnings.find(b=>b.id===n),[s,a]=r.wall,d=Math.hypot(a[0]-s[0],a[1]-s[1]),i=[(a[0]-s[0])/d,(a[1]-s[1])/d],p=r.out,u=Do({p:s,d:i,n:p}),m=o||e?r.depth:Math.min(1.85,r.depth),l=(o?Ao:1.22-.82)+r.height+r.drop,c=l-r.drop*m/r.depth,f=new He,v=(b,M,S)=>[s[0]+i[0]*b+p[0]*M,S,s[1]+i[1]*b+p[1]*M],h=v(0,m,c),x=v(d,m,c);if(f.quad(h,x,v(d,0,l),v(0,0,l)),o){const M=S=>.205-.015*Math.cos(S*Math.PI/4);for(let S=0;S<120;S++){const k=d*S/120,z=d*(S+1)/120;f.quadUV(v(k,m,c-M(S)),v(z,m,c-M(S+1)),v(z,m,c),v(k,m,c),[k,-M(S)],[z,-M(S+1)],[z,0],[k,0])}}else f.quad(v(0,m,c-.22),v(d,m,c-.22),x,h);u(t.painted,0,d,-.018,.065,l-.055,l+.028),u(t.painted,0,d,m-.072,m+.008,c-.04,c+.02);for(const b of[.06,d-.06])u(t.ironB,b-.014,b+.014,-.01,.046,c-.04,l),u(t.ironB,b-.014,b+.014,.045,m-.06,c-.035,c-.008);return f}function Vh(t,o,e,n,r,s,a,d){for(const f of[e,n-.05])o(d,f,f+.05,a,a+.035,r,s);for(const f of[r,s-.06])o(d,e+.05,n-.05,a,a+.035,f,f+.06);const i=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,p=e+.046,u=n-.046,m=(f,v,h)=>[t.p[0]+f*t.d[0]+(a+v)*t.n[0],h,t.p[1]+f*t.d[1]+(a+v)*t.n[1]],l=Math.round((s-r-.12)/.055),c=(s-r-.12)/l;for(let f=0;f<l;f++){const v=r+.06+f*c,h=[[.033,v],[.011,v+c],[.002,v+c],[.024,v]];for(let x=0;x<4;x++){const[b,M]=h[x],[S,k]=h[(x+1)%4],z=i?p:u,g=i?u:p;d.quad(m(z,b,M),m(g,b,M),m(g,S,k),m(z,S,k))}}}function y4(t,o,e){const[n,r]=go.awnings.find(p=>p.id==="np-awning-grey").wall,s=((n[0]+r[0])*.5-o.p[0])*o.d[0]+((n[1]+r[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-r[0],n[1]-r[1])*.3,d=Zn,i=d+2.21;e(t.glass,s-a,s+a,-.01,.012,d,i),e(t.timberDark,s-.028,s+.028,.008,.052,d,i),e(t.timberDark,s-a,s+a,.008,.05,d,d+.095),e(t.timberDark,s-a,s+a,.008,.05,i-.074,i),e(t.painted,s-a-.08,s+a+.08,-.008,.135,d,d+.031),e(t.painted,s-a-.08,s+a+.08,-.008,.118,i,i+.093);for(const p of[-1,1]){const u=s+p*a;e(t.timberDark,u-.04,u+.04,-.008,.077,d+.03,i);const m=u-p*.05;e(t.timber,m-.012,m+.012,.01,.038,d+.095,i-.074),e(t.timberDark,m-.009,m+.009,.037,.048,d+.095,i-.074);const l=u+p*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,d+.05,i-.02),Vh(o,e,l-.184,l+.184,d+.05,i-.02,.022,t.timber);for(const c of[d+.26,i-.26])e(t.ironB,u-.054,u+.054,.036,.086,c,c+.047)}}function M4(t,o,e,n,r){const s=a=>{const d=a.map(([c,f,v])=>{const h=(x,b)=>[o.p[0]+o.d[0]*(e+x)+o.n[0]*b,c,o.p[1]+o.d[1]*(e+x)+o.n[1]*b];return[h(f,v),h(-f,v),h(-f,-.008),h(f,-.008)]}),i=t.painted,[p,u,m,l]=d[0];i.quad(l,m,u,p);for(let c=1;c<d.length;c++){const f=d[c-1],v=d[c];for(let h=0;h<3;h++)i.quad(f[h],f[h+1],v[h+1],v[h])}i.quad(...d[d.length-1])};s([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),s([[r+.17,.59,.108],[r+.29,.59,.108],[r+.34,.71,.285],[r+.39,.71,.285],[r+.42,.6,.165],[r+.6,.43,.085]])}function k4(t,o,e,n){const r=Do(o),s=o.len;if(s<1.4)return;const a=(o.p[0]+o.q[0])/2,d=(o.p[1]+o.q[1])/2,i=h4.some(({box:[l,c,f,v],facing:h})=>a>=l&&a<=f&&d>=c&&d<=v&&h[0]*o.n[0]+h[1]*o.n[1]>.5),p=Math.max(1,Math.floor((s-.6)/2.5)),u=s/p,m=o.H>4.5;for(let l=0;l<p;l++){const c=u*(l+.5),f=Ri(o),v=l===0&&f?3.62:3.4,h=f4(o),x=o.kind==="pool"&&Sc(o),b=f&&l===0||h||x?ts([...Object.values(t).map(k=>k.idx),K0]):void 0,M=e();if(M<.42?(ps(t,r,c,.95,.85,1.95),e()<.6&&(Io(t,r,c-.46,c-.01,.86,1.94,.008),Io(t,r,c+.01,c+.46,.86,1.94,.008)),cc(t,r,c,.95,.85,1.95,.26),e()<.5&&Lh(t,r,c+.85,.32)):M<.62?o4(t,r,c,e()<.5?1:1.4,e):M<.78&&(ps(t,r,c,.6,1.25,1.85),cc(t,r,c,.6,1.25,1.85,.12)),o.kind==="pool"&&M<.78&&e()<.6&&!i&&!h){const k=Math.min(1,u*.42);Qu(t,o,c-k,c+k,2.45,1.15)}b&&(b(),x?v4(t,o,r,c):h?p4(t,o,r):y4(t,o,r));const S=f||h?ts([...Object.values(t).map(k=>k.idx),K0]):void 0;if(m&&o.kind==="pool"&&e()<.5)i?ps(t,r,c,.85,v,5.45):t4(t,o,c,3.3,Math.min(1.9,u*.8));else if(m){const k=e();if(k<.55){ps(t,r,c,.9,3.55,4.85);const z=M2(e)*1.3+.15,g=M2(e)*1.3+.15;y2(t,o,c-.58,.46,3.55,4.85,Math.PI-z,1),y2(t,o,c+.58,.46,3.55,4.85,g,1)}else k<.75?i?ps(t,r,c,.85,v,5.45):c4(t,r,c,3.3):k<.85&&(ps(t,r,c,.9,3.55,4.85),Io(t,r,c-.46,c-.01,3.56,4.84,.06),Io(t,r,c+.01,c+.46,3.56,4.84,.06))}if(S==null||S(),m&&f&&l!==1){const k=l===0?s*39/355:.75,z=v+1.24;ps(t,r,c,k*2,v,z);for(const g of[-1,1])if(l===0){for(const P of[0,1]){const A=c+g*(P*k/2+.006),E=c+g*((P+1)*k/2-.006);Vh(o,r,Math.min(A,E),Math.max(A,E),v+.012,z-.005,.026,t.timberDark)}const w=c+g*k;r(t.timberDark,Math.min(c,w),Math.max(c,w),.056,.071,v+.58,v+.64)}else{const w=c+g*(k+.12),P=w+g*.32;r(t.timberDark,Math.min(w,P),Math.max(w,P),-.005,.012,v,z),Io(t,r,Math.min(w,P),Math.max(w,P),v,z,.012,t.timberDark)}l===2&&M4(t,o,c,v,z)}m&&o.kind==="pool"&&w4(t,o,r,c),l%3===1&&e()<.7&&i4(t,r,Math.min(s-.3,c+u*.5),2.25,n,o)}s>3&&e()<.75&&Li(t,r,.25,o.H),s>7&&e()<.5&&Li(t,r,s-.25,o.H)}function M2(t){return t()}function Fi(t,o){const e=Do(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function m1(t,o,e=1){const r=Math.max(.7,Math.min(2.2,e)),s=(.55+r)*.4,a=o.H-.06,d=(f,v)=>[o.p[0]+o.d[0]*f+o.n[0]*v,o.p[1]+o.d[1]*f+o.n[1]*v],i=d(-.05,.55),p=d(o.len+.05,.55),u=d(o.len+.05,-r),m=d(-.05,-r),l=Math.hypot(.55+r,s);t.roof.quadUV([i[0],a,i[1]],[p[0],a,p[1]],[u[0],a+s,u[1]],[m[0],a+s,m[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),t.soffit.quad([p[0],a-.05,p[1]],[i[0],a-.05,i[1]],[m[0],a+s-.05,m[1]],[u[0],a+s-.05,u[1]]),t.soffit.quad([i[0],a-.05,i[1]],[p[0],a-.05,p[1]],[u[0],a+s-.05,u[1]],[m[0],a+s-.05,m[1]]);const c=Do(o);for(let f=.18;f<o.len-.1;f+=.5)c(t.timberDark,f-.04,f+.04,0,.55-.12,a-.13,a-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[f,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let h=.1;h<0;h+=.21){const x=new Ro(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(f+o.d[0]*h-o.n[0]*.028,a+.018,v+o.d[1]*h-o.n[1]*.028),Na.push(x)}}c(t.stucco,-.05,o.len+.05,-r-.14,-r+.02,o.H-.1,a+s),c(t.terra,-.06,o.len+.06,-r-.12,-r+.1,a+s-.02,a+s+.07),c(t.terra,-.06,o.len+.06,-r-.08,-r+.06,a+s+.07,a+s+.12);for(const f of[-.05,o.len+.05]){const v=d(f,.55),h=d(f,-r);t.stucco.quad([v[0],a-.05,v[1]],[h[0],a-.05,h[1]],[h[0],a+s-.03,h[1]],[v[0],a-.03,v[1]]),t.stucco.quad([v[0],a-.03,v[1]],[h[0],a+s-.03,h[1]],[h[0],a-.05,h[1]],[v[0],a-.05,v[1]])}}function aa(t,o,e,n,r,s,a,d){const i=new fn;i.moveTo(-e,n),i.lineTo(-s,n),i.lineTo(-s,a),i.absarc(0,a,s,Math.PI,0,!0),i.lineTo(s,n),i.lineTo(e,n),i.lineTo(e,r),i.lineTo(-e,r),i.lineTo(-e,n);const p=new jn(i,{depth:d,bevelEnabled:!1,curveSegments:28}),[u,m]=pt(t,o,0),l=new X0().makeBasis(new rt(t.az,0,-t.ax),new rt(0,1,0),new rt(t.ax,0,t.az));return l.setPosition(u,0,m),p.applyMatrix4(l),p}function o0(t,o,e,n,r,s,a,d){const[i,p]=pt(o,(e+n)/2,(r+s)/2);t.obox(i,p,o.ax,o.az,n-e,s-r,a,d)}function z4(t){const e=new He,n=new _o;n.name="architecture";const r=new He,s={stucco:new He,painted:new He,glass:new He,timber:new He,timberDark:new He,ironG:new He,ironB:new He,terra:new He,eaveClay:new He,roof:new He,lantern:new He,ceramic:new He,rubber:new He,soffit:new He,pane:new He,awning:new He,shutterG:new He,coir:new He,hose:new He},a=[],d=[],i=[],p=[],u=s0(O0.origin,O0.along),m=[];K0=[],Na=[];const l=Ku();for(const et of _3)l.push([Uo(et)]);l.push([Uo(Au)]);const c=yn.filter(et=>!et.passage||et.passage==="Calle Elena covered walkway").map(et=>[Uo(et.ring),...et.holes.map(Uo)]);let f=[];try{f=wi.difference(wi.union(c[0],...c.slice(1)),...l)}catch(et){console.warn("pilot: clipping failed",et),f=c.map(zt=>zt)}const v=(et,zt)=>{for(const mt of yn)if(C0(et,zt,mt.ring)){const Et=pn(mt.id)/4294967296;return mt.floors>=2?5.75+Et*.5:mt.floors===1?3.15+Et*.3:2.6}return 5.9};for(const et of f){const zt=et[0];if(Math.abs(Bo(zt))<1.5)continue;let mt=0,Et=0;for(const te of zt)mt+=te[0],Et+=te[1];mt/=zt.length,Et/=zt.length;let Rt=v(mt,Et);if(!C0(mt,Et,zt)){const te=zt[0],me=zt[1];Rt=v((te[0]+me[0])/2+.01,(te[1]+me[1])/2+.01)}s.stucco.seed=pn(String(mt.toFixed(1)))%997/997;const Lt=Yt(pn(mt.toFixed(1)+"/"+Et.toFixed(1)))()<.62,Bt=et.map((te,me)=>{const pe=te.slice(0,-1),Ye=Bo(pe);return(me===0?Ye>0:Ye<0)?pe:pe.slice().reverse()}),Xt=Bt[0],se=Xt.findIndex(te=>ic(te,qr[0])),ce=se>=0&&[...va,qr[3]].every((te,me)=>ic(te,Xt[(se+me)%Xt.length]));ce&&m4(s,Rt);for(const te of Bt)for(let me=0;me<te.length;me++){const pe=ce&&te===Xt&&(me-se+te.length)%te.length<va.length,Ye=pe?Fh:Rt,Me=te[me],Kt=te[(me+1)%te.length],Le=Kt[0]-Me[0],Je=Kt[1]-Me[1],Ze=Math.hypot(Le,Je);if(Ze<.05)continue;const g0=[Le/Ze,Je/Ze],ee=[g0[1],-g0[0]],[xe,Te]=ve(yo,(Me[0]+Kt[0])/2,(Me[1]+Kt[1])/2),ze=xe>-2&&xe<32&&Math.abs(Te)<12?r:s.stucco,We=Rh(Me,Kt),_e=gu(Me,Kt,Rt),je=qh(Me,Kt),wt=Iu(Me,Kt);wt?_u(s,{p:Me,d:g0,n:ee,len:Ze,H:Rt},wt,d):We?s4(s,{p:Me,d:g0,n:ee,len:Ze,H:Rt},We==="loggia"):!_e&&je!=="traced"&&ze.quad([Kt[0],-.02,Kt[1]],[Me[0],-.02,Me[1]],[Me[0],Ye,Me[1]],[Kt[0],Ye,Kt[1]],0,-.02);const $t=(Me[0]+Kt[0])/2+ee[0]*.5,Jt=(Me[1]+Kt[1])/2+ee[1]*.5;if(G3($t,Jt))continue;let de="back";for(const Pe of ms)kn(Pe,$t,Jt).d<Pe.front+.6&&(de="lane");$t>v0.x0&&$t<v0.x1&&Jt>v0.z0&&Jt<v0.z1&&(de="pool");{const Pe=Jt>68?Ei:Gi,e0=Pe[0]-$t,f0=Pe[1]-Jt,u0=Math.hypot(e0,f0);de==="back"&&u0<30&&(e0*ee[0]+f0*ee[1])/u0>.55&&Ze>2.5&&(de="pool")}const Ce=os(Oo[0],$t,Jt,.6)||os(Oo[1],$t,Jt,.8)||os(Oo[3],$t,Jt,.8);Ce&&(de="back");const x0=i3($t,Jt)||_e||je==="traced"?ts([...Object.values(s).map(Pe=>Pe.idx),K0,Na,d]):void 0,Qe={p:Me,q:Kt,d:g0,n:ee,len:Ze,H:Rt,kind:de};let Oe=.2;{const Pe=(Me[0]+Kt[0])/2,e0=(Me[1]+Kt[1])/2;for(;Oe<8&&C0(Pe-ee[0]*Oe,e0-ee[1]*Oe,zt);)Oe+=.2}if(de==="back"&&!Ce&&te===Bt[0]&&Ze>2.4){const Pe=(Me[0]+Kt[0])/2+ee[0]*1.6,e0=(Me[1]+Kt[1])/2+ee[1]*1.6;let u0=Pe>k1.x0-12&&Pe<k1.x1+12&&e0>k1.z0-12&&e0<k1.z1+12&&!b2(f,Pe,e0);for(const b0 of Oo)os(b0,Pe,e0,.6)&&(u0=!1);u0&&a4(s,Qe,Yt(pn("b"+Me[0].toFixed(2)+","+Me[1].toFixed(2))))}if(d4(Qe))x4(s,Qe),i.push({p:Me,q:Kt,n:ee,top:Math.min(Rt,3.2)});else if(de==="lane"||de==="pool"){const Pe=Yt(pn(Me[0].toFixed(2)+","+Me[1].toFixed(2))),e0=wt||mi(Qe)?ts([...Object.values(s).map(f0=>f0.idx),K0,d]):void 0;k4(s,Qe,Pe,d),e0==null||e0(),mi(Qe)&&(ps(s,Do(Qe),Qe.len/2,1.7,Zn,Zn+2.19),g4(s,Qe)),Pe()<.35&&Ze>2&&i.push({p:Me,q:Kt,n:ee,top:Math.min(Rt,3.2),hidden:!!wt,shadeHost:Ri(Qe)})}pe||te!==Bt[0]||(je||mi(Qe)||Ri(Qe)||u4(Qe)||Sc(Qe)?Fi(s,Qe):Lt||de==="lane"||de==="pool"?Ze>.8&&m1(s,Qe,Oe/2-.05):We==="loggia"?n4(s,Qe):Ze>.3&&Fi(s,Qe)),x0==null||x0()}if(Lt&&Math.abs(Bo(zt))>28&&C0(mt,Et,zt)){const te=Yt(pn("ch"+mt.toFixed(1))),me=mt+(te()-.5)*1.5,pe=Et+(te()-.5)*1.5;C0(me,pe,zt)&&r4(s,me,pe,Rt-.1,1.7+te()*.5)}try{const te=ce?qr.slice(0,3).concat([...Xt.slice(se),...Xt.slice(0,se)].slice(va.length)):Xt;s.painted.horizontal(te,Rt,!0,void 0,Bt.slice(1))}catch{}}const h=ke,x=6.15,b=fs;s.painted.horizontal(E0(h,0,b,-n0-.26,n0+.26),xn,!1),o0(s.stucco,h,0,b,-n0-.3,n0+.3,xn,x);const{risers:M,rampLength:S,rampAcross:k}=ao.level,z=(et,zt,mt,Et)=>{const Rt=E0(h,et,zt,mt,Et);for(let Lt=0;Lt<4;Lt++){const[Bt,Xt]=Rt[Lt],[se,ce]=Rt[(Lt+1)%4];s.terra.quad([Bt,0,Xt],[Bt,$e,Xt],[se,$e,ce],[se,0,ce])}s.terra.horizontal(Rt,0,!1)};z(M[2]+.04,b,-n0,k[0]),z(ao.level.rampLength,b,k[0],n0),z(Q0.a0,Q0.a1,-Q0.hw,Q0.hw);const g=$e/M.length;for(let et=0;et<2;et++){const zt=M[et];o0(s.painted,h,zt,M[et+1],-n0,k[0],0,(et+1)*g-.03),o0(s.terra,h,zt+.04,M[et+1],-n0,k[0],(et+1)*g-.03,(et+1)*g),o0(s.painted,h,zt,zt+.04,-n0,k[0],(et+1)*g-.03,(et+1)*g+.004)}o0(s.painted,h,M[2],M[2]+.04,-n0,k[0],0,$e+.004);{const et=k[0],zt=n0,mt=pt(h,0,et),Et=pt(h,0,zt),Rt=pt(h,S,et),Lt=pt(h,S,zt);s.rubber.quad([mt[0],.005,mt[1]],[Et[0],.005,Et[1]],[Lt[0],$e,Lt[1]],[Rt[0],$e,Rt[1]]),s.painted.quad([mt[0],0,mt[1]],[Rt[0],0,Rt[1]],[Rt[0],$e,Rt[1]],[mt[0],.005,mt[1]])}const w=new Set,P=[];P.push(aa(h,-.3,n0+.3,0,x,n0-.05,1.72,.3)),P.push(aa(h,b-.3,n0+.3,$e-.01,x,1.15,$e+1.42,.32));for(const[et,zt]of[[b-.36,b-.3],[b+.02,b+.08]])for(const mt of[-1,1]){const Et=mt<0?-n0:1.15,Rt=mt<0?-1.15:n0;o0(s.painted,h,et,zt,Et,Rt,$e+1.37,$e+1.45),s.painted.horizontal(E0(h,et,zt,Et,Rt),$e+1.37,!1)}for(const et of[-1,1])o0(s.painted,h,b-.36,b+.08,et*1.15-.04,et*1.15+.04,$e+1.37,$e+1.45);for(const et of[-1,1])o0(s.painted,h,-.36,-.28,et*(n0-.05),et*(n0+.3),1.67,1.75);const A=Q0;o0(s.stucco,h,A.a0,A.a1+.3,-A.hw-.3,-A.hw,0,3.4);const E=(et,zt,mt,Et,Rt,Lt,Bt)=>{const Xt=Rt>0?Math.min(mt,A.a1-.205):mt;o0(et,h,zt,Xt,A.hw-Rt,A.hw-Et,Lt,Bt),Lt>0&&et.horizontal(E0(h,zt,Xt,A.hw-Rt,A.hw-Et),Lt,!1)},j=.165;E(s.stucco,A.a0,A.a1+.3,-.3,-j,0,3.4);let I=A.a0;for(const[et,zt,mt,Et]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Rt=et-zt,Lt=et+zt;E(s.stucco,I,Rt,-j,0,0,3.4),E(s.terra,Rt,Lt,-j,0,0,$e+.04);const Bt=new fn;Bt.moveTo(-zt,mt),Bt.quadraticCurveTo(0,mt+2*Et,zt,mt),Bt.lineTo(zt,3.4),Bt.lineTo(-zt,3.4),Bt.closePath();const Xt=new jn(Bt,{depth:j,bevelEnabled:!1,curveSegments:16}),[se,ce]=pt(h,et,A.hw);Xt.applyMatrix4(new X0().makeBasis(new rt(h.ax,0,h.az),new rt(0,1,0),new rt(h.cx,0,h.cz)).setPosition(se,0,ce)),P.push(Xt);for(let te=0;te<8;te++){const me=1.38+.084*te;E(s.ceramic,et-.04,et+.04,-j,-j+.012,me,me+.081)}I=Lt}E(s.painted,11.4,12.16,0,.07,2.52,2.63),E(s.painted,11.36,12.17,0,.1,2.63,2.68),E(s.stucco,I,12.33,-j,0,0,3.4),E(s.stucco,12.71,A.a1+.3,-j,0,0,3.4),E(s.stucco,12.33,12.71,-j,0,0,.82),E(s.stucco,12.33,12.71,-j,0,2.46,3.4),E(s.timberDark,12.33,12.71,-j,-.12,.82,2.46),cc(s,E,12.52,.38,.85,2.43,.095,!0);const _=w1.opening/2+w1.pierWidth/2,G=.075,T=_-w1.pierWidth/2,R=(T+G)/2,q=$e+2,W=q-$e-.06,C=W/2,F=A.a1;for(const et of[-_,0,_]){const zt=et===0?G:w1.pierWidth/2;o0(s.painted,h,F-.13,F+.13,et-zt,et+zt,$e,q),o0(s.painted,h,F-.17,F+.17,et-zt-.04,et+zt+.04,q-.055,q)}const B=(et,zt,mt,Et,Rt,Lt,Bt=h)=>{const Xt=se=>{const ce=Math.abs(se),te=ce<Et?ce/Et:1+(ce-Et)/(mt-Et);return Rt+Lt*(.74-.26*Math.cos(te*Math.PI))};for(const se of[!1,!0]){const ce=new fn,te=se?.36:.28;ce.moveTo(-mt,se?Xt(-mt)-.044:Rt);for(let Me=1;Me<=24;Me++){const Kt=mt*(Me/12-1);ce.lineTo(Kt,se?Xt(Kt)-.044:Rt)}for(let Me=24;Me>=0;Me--){const Kt=mt*(Me/12-1);ce.lineTo(Kt,Xt(Kt)-(se?0:.044))}ce.closePath();const me=new jn(ce,{depth:te,bevelEnabled:!1}),[pe,Ye]=pt(Bt,et-te/2,zt);me.applyMatrix4(new X0().makeBasis(new rt(-Bt.cx,0,-Bt.cz),new rt(0,1,0),new rt(Bt.ax,0,Bt.az)).setPosition(pe,0,Ye)),P.push(me)}};B(F,0,A.hw,R,q,.16);for(const et of[-1,1]){const zt=et*R,mt=(T-G)/2,Et=zt-.0425,Rt=zt+.0425,Lt=q+.014;o0(s.ironB,h,F-.151,F-.138,Et,Rt,Lt,Lt+.08),s.ironB.horizontal(E0(h,F-.151,F-.138,Et,Rt),Lt,!1);const Bt=(ce,te,me,pe)=>o0(s.ironB,h,F-te,F+te,zt+ce-te,zt+ce+te,$e+me,$e+pe);for(const ce of[-1,1]){Bt(ce*(mt-.02),.019,.05,W);const te=ce*(mt-.02)*.63;Bt(te,.011,.05,C-.042),Bt(te,.011,C+.042,W);const[me,pe]=pt(h,F,zt+te),Ye=new gn(.045,.01,6,16);Ye.rotateY(Math.atan2(-h.cz,h.cx)).translate(me,$e+C,pe),K0.push(Ye),Bt(ce*(mt-.02)*.31,.009,.05,W);for(const Me of[-1,1]){const Kt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Le,Je])=>{const[Ze,g0]=pt(h,F,zt+ce*Le);return new rt(Ze,$e+C+Me*Je,g0)});K0.push(new zn(new Qs(Kt),14,.007,5,!1))}}Bt(0,.01,.05,W);const Xt=zt+et*(mt-.02),se=zt-et*(mt-.055);o0(s.ironB,h,F-.041,F+.029,se-.05,se+.05,$e+C-.15,$e+C+.025);for(const ce of[.17,W-.405]){o0(s.ironB,h,F-.031,F+.031,Xt-.049,Xt+.049,$e+ce,$e+ce+.045);const[te,me]=pt(h,F-.028,Xt);K0.push(Is([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],te,$e+ce-.02,me,10))}for(const ce of[.05,W-.045])o0(s.ironB,h,F-.034,F+.034,zt-mt,zt+mt,$e+ce,$e+ce+.045)}const V=So,N=$e+2.25;for(const et of[-1,1]){const zt=(Rt,Lt,Bt,Xt,se,ce,te)=>o0(Rt,h,Lt,Bt,et>0?Xt:-se,et>0?se:-Xt,ce,te);zt(s.stucco,V.a0,V.a1+.3,V.hw,V.hw+.3,0,N),zt(s.painted,V.a0,V.a1+.3,V.hw-.04,V.hw+.34,N,N+.07),zt(s.painted,V.a0+.3,V.a1-.3,V.path,V.path+.1,$e,$e+.16);const mt=pt(h,et>0?V.a0+.4:V.a1-.4,et*V.hw),Et=pt(h,et>0?V.a1-.4:V.a0+.4,et*V.hw);i.push({p:mt,q:Et,n:[-h.cx*et,-h.cz*et],top:N+.05});for(let Rt=V.a0+.6;Rt<V.a1-.4;Rt+=.6){const[Lt,Bt]=pt(h,Rt,et*(V.path+V.hw)/2+et*.05);p.push({x:Lt,z:Bt,nx:h.cx*et,nz:h.cz*et,width:V.hw-V.path-.12,lane:"garden",s:Rt})}}for(const et of[-1,1]){const zt=(Rt,Lt,Bt,Xt,se,ce,te)=>o0(Rt,h,Lt,Bt,et>0?Xt:-se,et>0?se:-Xt,ce,te);zt(s.stucco,A.a0,A.a1+.3,A.hw,A.hw+.3,3.4,6.14),zt(s.painted,A.a0,A.a1+.32,A.hw-.025,A.hw+.32,6.14,6.22),zt(s.stucco,A.a1+.1,A.a1+.3,A.hw+.3,V.hw,0,6.14),zt(s.painted,A.a1+.08,A.a1+.32,A.hw+.32,V.hw,6.14,6.22),zt(s.stucco,V.a0,V.a1+.3,V.hw,V.hw+.3,N+.07,6.14),zt(s.painted,V.a0,V.a1+.3,V.hw-.025,V.hw+.32,6.14,6.22);const mt=A.a1-(et>0?.98:1.38),Et=et>0?3.63:3.82;zt(s.timberDark,mt-.44,mt+.44,A.hw-.055,A.hw,Et,5.25);for(let Rt=0;Rt<2;Rt++){const Lt=mt-.395+.405*Rt;zt(s.shutterG,Lt,Lt+.385,A.hw-.071,A.hw-.055,Et+.04,5.21)}zt(s.terra,mt-.5,mt+.5,A.hw-.2,A.hw,Et-.065,Et),s.painted.horizontal(E0(h,mt-.5,mt+.5,et*A.hw,et*(A.hw-.2)),Et-.065,!1);for(let Rt=-4;Rt<=4;Rt++)zt(s.ironB,mt+Rt*.11-.009,mt+Rt*.11+.009,A.hw-.168,A.hw-.15,Et,Et+.88);zt(s.ironB,mt-.46,mt+.46,A.hw-.18,A.hw-.14,Et+.88,Et+.915);for(const Rt of[mt-.46,mt+.44])zt(s.ironB,Rt,Rt+.02,A.hw-.14,A.hw,Et+.88,Et+.915)}{const mt=(Et,Rt,Lt,Bt,Xt,se)=>o0(Et,h,27.85-Bt,27.85+Bt,-.52+Rt,-.52+Lt,Xt,se);for(const Et of[-1,1]){const Rt=Et*.575;mt(s.painted,Math.min(.99*Et,1.54*Et),Math.max(.99*Et,1.54*Et),.14,0,2.56);for(let Lt=-3;Lt<=3;Lt++){const Bt=Rt+Lt*.135;mt(s.ironB,Bt-.013,Bt+.013,.017,.04,2.3)}for(const Lt of[.04,2.26])mt(s.ironB,Rt-.415,Rt+.415,.021,Lt,Lt+.04);if(Et<0)for(let Lt=0;Lt<6;Lt++){const Bt=Rt-.405+Lt*.135;o0(s.timber,h,27.85+.028,27.85+.075,-.52+Bt,-.52+Bt+.133,0,2.3)}}mt(s.painted,-.16,.16,.14,0,2.3),mt(s.painted,-.99,.99,.14,2.3,2.56),B(27.85,-.52,1.27,.575,2.56,.16),o0(s.painted,h,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),o0(s.stucco,h,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const H=yn.find(et=>et.id==="6265201UF1366N_part2");if(H){const[et,zt]=[...H.ring].sort((Me,Kt)=>ve(h,...Me)[0]-ve(h,...Kt)[0]).slice(0,2).sort((Me,Kt)=>ve(h,...Me)[1]-ve(h,...Kt)[1]),mt=zt[0]-et[0],Et=zt[1]-et[1],Rt=Math.hypot(mt,Et),Lt=Rt/2,Bt=s0([(et[0]+zt[0])/2,(et[1]+zt[1])/2],[Et,-mt]),Xt=(Me,Kt,Le,Je,Ze,g0,ee)=>o0(Me,Bt,Kt,Le,Je,Ze,g0,ee),se=2.17,ce=1.08,te=4.22,me=5.7,pe=6.06,Ye=2.2;P.push(aa(Bt,0,Lt,0,te,ce,se,.32)),Xt(s.stucco,.32,Ye,-Lt,Lt,se+ce,pe),s.soffit.horizontal(E0(Bt,.32,Ye,-ce,ce),se+ce,!1),Xt(s.painted,0,.32,-Lt,Lt,me,pe),Xt(s.painted,-.035,.32,-.083,.083,te,me),Xt(s.painted,-.055,0,-Lt,Lt,me,me+.07),Xt(s.painted,-.052,0,-Lt,Lt,te-.1,te),Xt(s.ironB,-.065,0,-.054,.054,3.55,3.92),Xt(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Xt(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Xt(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Xt(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Me of[-.092,.092])Xt(s.ironB,-.353,-.329,Me-.012,Me+.012,3.51,3.83);for(const Me of[-1,1]){const Kt=(Le,Je,Ze,g0,ee,xe,Te)=>Xt(Le,Je,Ze,Me>0?g0:-ee,Me>0?ee:-g0,xe,Te);Kt(s.stucco,.32,Ye,ce,Lt,0,se+ce),Kt(s.painted,0,.32,Lt-.16,Lt,te,me),Kt(s.timberDark,.12,.32,.083,Lt-.16,te,me);for(let Le=0;Le<3;Le++){const Je=(Lt-.3)/3,Ze=.12+Le*Je;if(Le===2){Kt(s.timberDark,.065,.12,Ze,Ze+Je-.035,te+.06,me-.065);for(let g0=0;g0<18;g0++){const ee=te+.092+.074*g0;Kt(s.timber,.043,.065,Ze+.023,Ze+Je-.058,ee,ee+.042)}}else Kt(s.glass,.1,.12,Ze,Ze+Je-.035,te+.06,me-.065);Le<2&&Kt(s.timberDark,.085,.1,Ze,Ze+Je-.035,te+.67,te+.703)}}for(const Me of[-1,1]){const Kt=Me<0?-Lt+.16:.083,Le=Me<0?-.083:Lt-.16;Xt(s.painted,-.075,.12,Kt,Le,te,te+.045),s.painted.horizontal(E0(Bt,-.075,0,Kt,Le),te,!1)}for(let Me=0;Me<16;Me++){const[Kt,Le]=pt(Bt,-.589,(Me-7.5)*Rt/16),Je=new gn(.074,.012,5,9,Math.PI);Je.rotateY(Math.atan2(-Bt.cz,Bt.cx)).translate(Kt,pe-.081,Le),Na.push(Je)}m1(s,{p:zt,d:[-Bt.cx,-Bt.cz],n:[-Bt.ax,-Bt.az],len:Rt,H:pe},1.7)}o0(s.painted,h,V.a1-.032,V.a1+.232,-1.7,V.hw,N,N+.055),z(V.a0,V.a1+.3,-1.7,V.hw),o0(s.painted,h,V.a1,V.a1+.2,-1.7,V.hw,$e,N),i.push({p:pt(h,A.a0+.2,A.hw),q:pt(h,A.a1-.2,A.hw),n:[-h.cx,-h.cz],top:3.4}),i.push({p:pt(h,A.a1-.2,-A.hw),q:pt(h,A.a0+.2,-A.hw),n:[h.cx,h.cz],top:3.4});const X=[],ht=[],bt=new He,Dt=new He,Pt=(et,zt,mt,Et)=>{const[Rt,Lt]=pt(h,et,zt),Bt=new rt(-Math.sign(zt)*h.cx,0,-Math.sign(zt)*h.cz),Xt=new _s().setFromUnitVectors(new rt(0,1,0),Bt),se=Is([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);X.push(se.applyQuaternion(Xt).translate(Rt,$e+mt,Lt)),X.push(new fa(Et,14,10).translate(Rt+.045*Bt.x,$e+mt,Lt+.045*Bt.z))};for(const{side:et,along:zt,width:mt,height:Et,bays:Rt}of c1){const Lt=(pe,Ye,Me,Kt,Le,Je,Ze)=>o0(pe,h,Ye,Me,et*n0-Math.max(et*Kt,et*Le),et*n0-Math.min(et*Kt,et*Le),$e+Je,$e+Ze),Bt=zt-mt/2,Xt=zt+mt/2,se=6.55,ce=za/2,te=Rt[0]-ce,me=Rt[1]+ce;for(const[pe,Ye]of[[0,te],[Rt[0]+ce,Bt-.1],[Xt+.1,Rt[1]-ce],[me,se-.44],[se+.44,b]])Lt(s.painted,pe,Ye,-U1-.06,0,-$e,2.65);Lt(bt,te,me,-.025,.016,-.04,Ps),Lt(s.painted,Bt-.1,Xt+.1,-.3,0,Et+.08,2.65),s.painted.horizontal(E0(h,Bt-.1,Xt+.1,et*n0,et*(n0+.27)),$e+Et+.08,!1),Lt(s.terra,Bt-.1,Xt+.1,-.26,-.025,0,Ps);for(const pe of Rt){const Ye=pe-ce,Me=pe+ce,Kt=U1,Le=Ps;Lt(s.terra,Ye,Me,-Kt-.04,-.025,0,Le);const Je=new fn;Je.moveTo(-ce,2.1),Je.quadraticCurveTo(0,2.32,ce,2.1),Je.lineTo(ce,2.65),Je.lineTo(-ce,2.65),Je.closePath();const Ze=new jn(Je,{depth:Kt+.05,bevelEnabled:!1,curveSegments:18}),[g0,ee]=pt(h,pe,et*n0+Math.min(et,0)*(Kt+.05));Ze.applyMatrix4(new X0().makeBasis(new rt(h.ax,0,h.az),new rt(0,1,0),new rt(h.cx,0,h.cz)).setPosition(g0,$e,ee));const xe=new a0(Ze,t.painted);xe.castShadow=xe.receiveShadow=!0,n.add(xe);const Te=et>0&&pe===Rt[1],ze=Te?s.timberDark:s.timber,We=(_e,je,wt,$t,Jt,de,Ce)=>Lt(_e,pe+je,pe+wt,$t-Kt,Jt-Kt,Le+de,Le+Ce);We(s.timberDark,-ce,ce,-.07,-.015,0,2.14),We(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const _e of[-1,1])We(s.timberDark,_e*.438-.023,_e*.438+.023,-.016,.036,0,2.045),We(ze,_e*.373-.036,_e*.373+.036,.007,.026,.02,1.98);for(const _e of[.02,.82,1.9])We(ze,-.34,.34,.007,.026,_e,_e+.08);for(let _e=0;_e<6;_e++){const je=-.33+_e*.11,wt=ze.seed;for(const[$t,Jt]of[[.1,.82],[.9,1.9]])Te&&(ze.seed=-(Jt-$t)),We(ze,je,je+.106,.008,.017,$t,Jt);ze.seed=wt}We(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const _e of[-.11,0,.11]){const[je,wt]=pt(h,pe+_e,et*(n0+Kt-.034));ht.push(new Ro(.011,.011,.36,10).translate(je,$e+Le+1.36,wt));for(const Ce of[1.19,1.53]){const[c0,x0]=pt(h,pe+_e,et*(n0+Kt-.023));K0.push(new fa(.017,10,6).translate(c0,$e+Le+Ce,x0))}const[$t,Jt]=pt(h,pe,et*(n0+Kt-.051)),de=new _s().setFromUnitVectors(new rt(0,1,0),new rt(h.ax,0,h.az));ht.push(new Ro(.01,.01,.36,10).applyQuaternion(de).translate($t,$e+Le+1.36+_e,Jt))}if(Pt(pe-.32,et*(n0+Kt-.025),Le+.86,.03),Te)Lt(s.terra,pe-.307,pe+.307,-.82,-.203,Le,Le+.004);else{Lt(s.painted,pe-.37,pe+.37,-.82,-.14,Le,Le+.004);const _e=(je,wt)=>{const $t=et*(n0+wt);Dt.horizontal(E0(h,je-.035,je+.035,$t-.035,$t+.035),$e+Le+.006,!0,(Jt,de)=>{const[Ce,c0]=ve(h,Jt,de);return[.5-et*(Ce-je)/.07,.5+et*(c0-$t)/.07]})};for(let je=0;je<10;je++)_e(pe+(je-4.5)*.073,.18);for(const je of[-1,1])for(let wt=1;wt<=8;wt++)_e(pe+je*.3285,.18+wt*.073)}Lt(s.coir,pe-.29,pe+.29,-.81,-.22,Le+.004,Le+.019),Lt(s.painted,Ye,Ye+.022,-.46,-.38,1.16,1.25)}Lt(s.timberDark,Bt-.1,Xt+.1,-.25,-.19,Ps,Et+.08);for(const pe of[Bt-.1,Xt])Lt(s.timberDark,pe,pe+.1,-.19,-.135,Ps,Et),Lt(s.timber,pe+.016,pe+.084,-.135,-.128,Ps,Et);Lt(s.timberDark,Bt-.1,Xt+.1,-.19,-.135,Et,Et+.08),Lt(s.timber,Bt-.084,Xt+.084,-.135,-.128,Et,Et+.064);for(const pe of[Bt,zt]){const Ye=pe+mt/2;Lt(s.timberDark,pe+.004,Ye-.004,-.19,-.16,Ps+.004,Et);for(const[Me,Kt]of[[.12,.79],[.9,Et-.1]]){const Le=(Ze,g0)=>{const ee=pe+.06+Ze,xe=Ye-.06-Ze,Te=Me+Ze,ze=Kt-Ze,We=(je,wt)=>{const[$t,Jt]=pt(h,je,et*(n0+g0));return[$t,$e+wt,Jt]},_e=[We(ee,Te),We(xe,Te),We(xe,ze),We(ee,ze)];return et===1?_e.reverse():_e};let Je=Le(0,.16);for(const[Ze,g0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const ee=Le(Ze,g0);for(let xe=0;xe<4;++xe){const Te=(xe+1)%4;(Ze===.028||Ze===.037?s.timber:s.timberDark).quad(Je[xe],Je[Te],ee[Te],ee[xe])}Je=ee}s.timber.quad(Je[0],Je[1],Je[2],Je[3],pe,Me)}}for(const pe of[-.042,.042])for(const Ye of[.24,.85,1.81]){const[Me,Kt]=pt(h,zt+pe,et*(n0+.154));X.push(Is([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Me,$e+Ye-.03,Kt,10))}Pt(zt+et*(mt/2-.042),et*(n0+.16),.85,.021),Lt(s.painted,se-.44,se+.44,-.3,0,0,.97),Lt(s.painted,se-.44,se+.44,-.3,0,2.08,2.65),s.painted.horizontal(E0(h,se-.44,se+.44,et*n0,et*(n0+.17)),$e+2.08,!1),Lt(s.terra,se-.46,se+.46,-.25,.065,.96,1),s.terra.horizontal(E0(h,se-.46,se+.46,et*n0,et*(n0-.065)),$e+.96,!1),Lt(s.timberDark,se-.44,se+.44,-.25,-.17,1,2.08),Io(s,Lt,se-.44,se,1,2.08,-.16,s.timberDark),Io(s,Lt,se,se+.44,1,2.08,-.16,s.timberDark),Lt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const pe of[5.575,5.876])Lt(s.painted,pe,pe+.029,0,.019,.17,.45);for(const pe of[.17,.422])Lt(s.painted,5.604,5.876,0,.019,pe,pe+.028);for(let pe=0;pe<10;pe++){const Ye=.198+.0224*pe;Lt(s.painted,5.604,5.876,.004,.014,Ye,Ye+.019)}}const Nt=new a0(Zs(ht),t.ironGreen);Nt.name="elena-door-grilles",Nt.castShadow=Nt.receiveShadow=!0,n.add(Nt);const Wt=new a0(Zs(X),t.brass);Wt.name="elena-brass-knobs",n.add(Wt);const Ht=ao.signs[0],[fe,qt]=pt(h,Math.min(Ht.along,S-Ht.width/2-.05),n0);m.push({x:fe,z:qt,y:$e+Ht.up,nx:-h.cx,nz:-h.cz,text:Ht.text.join(" "),w:Ht.width});const he=ao.hatch;o0(s.painted,h,he.along-he.width/2,he.along+he.width/2,n0-.025,n0,he.up-he.height/2,he.up+he.height/2);const be=new He;ui(s,h,ao.lantern.along,xn,be);const[ae,Ut]=pt(h,ao.lantern.along,0),Ge=new a0(Is([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],ae,xn-.386,Ut,16),t.ceramicWhite);Ge.name="elena-unlit-globe",n.add(Ge);{const et=pt(h,-.3,n0+.3),zt=pt(h,-.3,-n0-.3),mt=zt[0]-et[0],Et=zt[1]-et[1],Rt=Math.hypot(mt,Et),Lt=[mt/Rt,Et/Rt];m1(s,{p:et,d:Lt,n:[Lt[1],-Lt[0]],len:Rt,H:x})}{const et=lo.gateway,zt=et.opening[1],mt=et.thickness/2,Et=new fn;Et.moveTo(-zt-.16,0),Et.lineTo(-zt,0);const Rt=et.archCrown+.033;Et.lineTo(-zt,Rt),Et.lineTo(zt,Rt),Et.lineTo(zt,0),Et.lineTo(zt+.16,0),Et.lineTo(zt+.16,et.top-.13),Et.quadraticCurveTo(0,et.top+.13,-zt-.16,et.top-.13);const Lt=new jn(Et,{depth:et.thickness,bevelEnabled:!1,curveSegments:24});Lt.rotateY(Math.atan2(qe.ax,qe.az));const[Bt,Xt]=pt(qe,-mt,0);Lt.translate(Bt,0,Xt),w.add(Lt),P.push(Lt);const se=(ee,xe,Te,ze)=>{const We=new fn,_e=.145*(ee/.98)**2,je=et.top-.005-_e-Te;We.moveTo(-ee,je),We.quadraticCurveTo(0,je+2*_e,ee,je),We.lineTo(ee,je+ze),We.quadraticCurveTo(0,je+ze+2*_e,-ee,je+ze);const wt=new jn(We,{depth:2*xe,bevelEnabled:!1,curveSegments:24}),[$t,Jt]=pt(qe,-xe,0);return wt.rotateY(Math.atan2(qe.ax,qe.az)).translate($t,0,Jt)},ce=Zs([se(.98,.21,0,.085),se(.94,.178,.059,.063)]);w.add(ce),P.push(ce),o0(s.ironB,qe,-.141,.01,-zt,zt,et.archCrown,Rt+.002),s.ironB.horizontal(E0(qe,-.141,.01,-zt,zt),et.archCrown,!1);const te=s.ironB.seed;for(const[ee,xe,Te,ze]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const We=ze/2,_e=We-Te;o0(s.ironB,qe,ee-We,ee+We,xe-We,xe+We,-.004,.002),s.ironB.seed=-3170,o0(s.ironB,qe,ee-_e,ee+_e,xe-_e,xe+_e,.002,.004),s.ironB.seed=te;for(const je of[-1,1]){const wt=ee+je*(_e-.045);o0(s.ironB,qe,wt-.018,wt+.018,xe-.006,xe+.006,.004,.005)}}o0(s.ironB,qe,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const ee of[-.39,-.164])o0(s.ironB,qe,-3.45,-3.19,ee,ee+.014,.002,.005);for(let ee=0;ee<9;ee++){const xe=-3.45+.03*ee;o0(s.ironB,qe,xe,xe+.02,-.376,-.164,.002,.005)}s.ironB.seed=te;{const ee=zt+.146,xe=mt+.005;o0(s.ceramic,qe,mt-.001,xe,ee-.11,ee+.11,1.575,1.935);const Te=(ze,We,_e)=>{const[je,wt]=pt(qe,xe+.002,ee+.081),[$t,Jt]=pt(qe,xe+.002,ee+.081-We);s.glass.quad([je,ze,wt],[$t,ze,Jt],[$t,ze+_e,Jt],[je,ze+_e,wt])};Te(1.892,.157,.014);for(const[ze,We]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])Te(ze,We,.009),Te(ze-.019,We*.81,.008);Te(1.611,.169,.009)}for(const ee of et.points){const xe=ve(qe,ee[0],ee[1])[1],Te=Math.sign(xe),ze=(Oe,Pe,e0,f0,u0,b0,d0)=>o0(Oe,qe,Pe,e0,Math.min(f0*Te,u0*Te),Math.max(f0*Te,u0*Te),b0,d0);ze(s.painted,-mt,mt,zt+.16,Math.abs(xe),0,et.height),ze(s.painted,-mt-.025,mt+.025,zt+.14,Math.abs(xe),1.99,2.06);for(const Oe of[-mt-.025,mt])s.painted.horizontal(E0(qe,Oe,Oe+.025,Te*(zt+.14),xe),1.99,!1);const We=Ah(Te),_e=pt(qe,We.a,We.c),je=s0(_e,[We.da*qe.ax+We.dc*qe.cx,We.da*qe.az+We.dc*qe.cz]),wt=(Oe,Pe,e0,f0,u0)=>{o0(s.ironB,je,Oe,Pe,-e0,e0,f0,u0),s.ironB.horizontal(E0(je,Oe,Pe,-e0,e0),f0,!1)},$t=.72/6,Jt=1.085;wt(0,.75,.014,.045,.076),wt(0,.75,.014,2.094,2.125);for(const Oe of[.015,.735])wt(Oe-.014,Oe+.014,.015,.073,2.097);for(const Oe of[Jt-.335,Jt+.335])wt(.026,.724,.009,Oe-.006,Oe+.006);for(let Oe=1;Oe<=5;Oe++){const Pe=.015+$t*Oe;if(Oe===1||Oe===5){wt(Pe-.007,Pe+.007,.0055,.074,Jt-.041),wt(Pe-.007,Pe+.007,.0055,Jt+.041,2.096);const[e0,f0]=pt(je,Pe,0);K0.push(new gn(.041,.007,6,16).rotateY(-Math.atan2(je.az,je.ax)).translate(e0,Jt,f0))}else wt(Pe-.006,Pe+.006,.005,.074,2.096)}for(const Oe of[-1,1])for(const Pe of[-1,1]){const e0=f0=>{const u0=f0.map(([b0,d0])=>{const[M0,$0]=pt(je,.375+Oe*b0,0);return new rt(M0,Jt+Pe*d0,$0)});K0.push(new zn(new Qs(u0),20,.0045,5,!1))};e0([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),e0([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const Oe of[-1,1])wt(.363,.387,.009,Jt+Oe*.244-.017,Jt+Oe*.244+.017);ze(s.ironB,-.14,-.101,zt-.026,zt+.002,0,et.archCrown+.003);for(const Oe of[.23,1.54])ze(s.ironB,-.22,-.112,zt-.037,zt+.04,Oe,Oe+.07),s.ironB.horizontal(E0(qe,-.22,-.112,Te*(zt-.037),Te*(zt+.04)),Oe,!1);const[de,Ce]=pt(qe,.16,Te*1.01),[c0,x0]=pt(qe,.16,Te*2.38);if(i.push({p:[de,Ce],q:[c0,x0],n:[-qe.ax,-qe.az],top:2.42,base:1.65}),Te<0){const Oe=lo.walls.find(N0=>N0.id==="elena-north-patio-east"),Pe=Oe.doors[0],{from:e0,to:f0}=lo.lane,u0=s0([qe.ox,qe.oz],[f0[0]-e0[0],f0[1]-e0[1]]),b0=ve(u0,Pe.at[0],Pe.at[1])[0],d0=.87,M0=d0+Oe.thickness,$0=8.75,z0=Pe.width+.18,F0=b0-z0/2,P0=(N0,k0,L0,Ws,Zo,Pn,h1)=>o0(N0,u0,k0,L0,-Zo,-Ws,Pn,h1);P0(s.stucco,.12,$0,d0,M0,-.012,Oe.height),P0(s.painted,.12,$0,d0-.012,M0+.014,Oe.height,Oe.height+.045),s.painted.horizontal(E0(u0,.12,$0,-d0,.012-d0),Oe.height,!1),P0(e,.14,$0,.748,d0+.01,-.005,.003);for(const N0 of[b0-z0,b0]){const k0=N0-Pe.width/2,L0=N0+Pe.width/2;P0(s.timberDark,k0,L0,d0-.014,d0+.012,0,Pe.height);for(let Zo=0;Zo<9;Zo++){const Pn=k0+Zo*Pe.width/9;P0(s.timberDark,Pn+.002,Pn+Pe.width/9-.002,d0-.023,d0-.014,.018,Pe.height)}for(const Zo of[k0,L0-.055])P0(s.timberDark,Zo,Zo+.055,d0-.036,d0-.023,.008,Pe.height);for(const Zo of[.015,.74,Pe.height-.065])P0(s.timberDark,k0+.055,L0-.055,d0-.036,d0-.023,Zo,Zo+.058);const Ws=N0<F0?k0+.08:L0-.08;P0(s.ironB,Ws-.015,Ws+.015,d0-.068,d0-.022,.916,.95),P0(s.ironB,Ws-.028,Ws+.028,d0-.095,d0-.066,.905,.961)}for(const N0 of[F0-z0,F0,F0+z0])P0(s.painted,N0-.09,N0+.09,d0-.082,d0+.02,0,Oe.height+.065);P0(s.painted,F0-z0-.09,F0+z0+.09,d0-.079,d0+.03,Pe.height,Oe.height+.065),s.painted.horizontal(E0(u0,F0-z0-.09,F0+z0+.09,-d0,.079-d0),Pe.height,!1);const Ds=s0(pt(u0,F0,-.915),[u0.cx,u0.cz]);B(0,0,z0+.14,z0/2,Oe.height+.045,.25,Ds);const U0=F0+z0+.27;for(const[N0,k0,L0]of[[1.64,.105,.16],[1.38,.22,.113]])P0(s.ironB,U0-k0/2,U0+k0/2,d0-.014,d0+.003,N0-L0/2,N0+L0/2),P0(s.painted,U0-k0/2+.012,U0+k0/2-.012,d0-.018,d0-.014,N0-L0/2+.012,N0+L0/2-.012);P0(s.painted,U0-.034,U0+.034,d0-.025,d0+.002,1.035,1.145),P0(s.ironB,U0-.014,U0+.014,d0-.034,d0-.025,1.076,1.104);continue}const Qe=1.36;ze(s.painted,.13,8.75,Qe,Qe+.18,0,2.78),ze(s.painted,.13,8.75,Qe-.025,Qe+.205,1.87,1.94);for(const Oe of[Qe-.025,Qe+.18])s.painted.horizontal(E0(qe,.13,8.75,Oe,Oe+.025),1.87,!1);{const u0=(k0,L0,Ws,Zo,Pn,h1)=>k0.horizontal(E0(qe,L0,Ws,Zo,Pn),h1,!1);ze(s.timberDark,2.55,4.17,Qe-.03,Qe,.62,2.02);const b0=Math.round((2.02-.65)/.049),d0=(2.02-.65)/b0;for(let k0=0;k0<b0;k0++){const L0=.635+k0*d0;ze(s.timber,2.55,4.17,Qe-.045,Qe-.03,L0,L0+d0-.009),u0(s.timber,2.55,4.17,Qe-.045,Qe-.03,L0)}const M0=2.55-.065,$0=4.17+.065;ze(s.painted,M0,$0,Qe-.22,Qe,.51,.6),ze(s.terra,2.55-.08,4.17+.08,Qe-.24,Qe,.6,.635),u0(s.painted,M0,$0,Qe-.22,Qe,.51),u0(s.terra,M0,$0,Qe-.24,Qe-.22,.6);for(const[k0,L0]of[[2.55-.08,M0],[$0,4.17+.08]])u0(s.terra,k0,L0,Qe-.24,Qe,.6);const z0=12,F0=.011,P0=s.ironG,Ds=2.02+.05;for(let k0=0;k0<=z0;k0++){const L0=2.55+1.62*k0/z0;ze(P0,L0-F0,L0+F0,Qe-.212,Qe-.19,.63,Ds)}const U0=[.7,1.46,2.04],N0=.028;for(const k0 of U0){ze(P0,2.55,4.17,Qe-.22,Qe-.185,k0,k0+N0),u0(P0,2.55,4.17,Qe-.22,Qe-.185,k0);for(const L0 of[2.55,4.17])ze(P0,L0-.01,L0+.01,Qe-.185,Qe,k0,k0+N0),u0(P0,L0-.01,L0+.01,Qe-.185,Qe,k0)}}for(const Oe of tc)ze(s.painted,Oe-.4,Oe+.4,.79,Qe,0,.31),ze(s.coir,Oe-.36,Oe+.36,.84,Qe-.05,.31,.32)}{const xe=(_e,je,wt,$t,Jt,de,Ce)=>o0(_e,qe,-Jt,-$t,-3.182+je,-3.182+wt,de,Ce);xe(s.painted,-.503,.503,.146,.204,0,2.035),xe(s.ironB,-.405,.405,.201,.21,.025,1.967);const Te=s.timberDark.seed;s.timberDark.seed=15,xe(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const _e of[-1,1]){const je=_e*.346;xe(s.timberDark,je-.034,je+.034,.227,.249,.05,1.93);const wt=_e*.447;xe(s.painted,wt-.043,wt+.043,.202,.276,0,2.012)}for(const[_e,je]of[[.05,.149],[.699,.788],[1.826,1.93]])xe(s.timberDark,-.313,.313,.228,.249,_e,je);s.timberDark.seed=Te,xe(s.terra,-.429,.429,.188,.359,.004,.041),xe(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[ze,We]=pt(qe,-.278,-3.182-.327);K0.push(new fa(.031,10,8).translate(ze,.969,We));for(const[_e,je,wt,$t]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const Jt=new fn;Jt.moveTo(-_e,wt),Jt.quadraticCurveTo(0,wt+.154,_e,wt),Jt.lineTo(_e,wt+$t),Jt.quadraticCurveTo(0,wt+$t+.154,-_e,wt+$t),Jt.closePath();const de=new jn(Jt,{depth:je+.164,bevelEnabled:!1,curveSegments:18}),[Ce,c0]=pt(qe,-je,-3.182);de.rotateY(Math.atan2(qe.ax,qe.az)).translate(Ce,0,c0),w.add(de),P.push(de)}xe(s.painted,-.452,.452,.152,.24,1.97,2.084)}const me=Lr.walls.find(ee=>ee.id==="elena-north-corner-patio-wall");for(let ee=0;ee<2;ee++){const xe=me.points[ee],Te=me.points[ee+1],ze=Math.hypot(Te[0]-xe[0],Te[1]-xe[1]),We=[(Te[0]-xe[0])/ze,(Te[1]-xe[1])/ze],_e=[We[1],-We[0]],je={p:xe,d:We,n:_e,H:me.height},wt=Do(je);wt(s.stucco,ee===1?.012:-.12,ze,-me.thickness,0,0,me.height),wt(s.painted,-.14,ze+.14,-me.thickness-.03,.04,me.height,me.height+.065);const $t=(Jt,de=0)=>[xe[0]+Jt*We[0]+de*_e[0],xe[1]+Jt*We[1]+de*_e[1]];if(ee)l4(s,je,n,t,d,Ar.lamp.out+me.thickness/2);else{const{centre:Jt,y:de,tileW:Ce,words:c0,gap:x0}=Ar.sign,[Qe,Oe]=$t(Jt-.04);m.push({x:Qe,z:Oe,y:de,nx:_e[0],nz:_e[1],text:c0.join(" "),w:c0.join("").length*Ce+2*x0});const Pe=me.doors[0],e0=Math.hypot(Pe.at[0]-xe[0],Pe.at[1]-xe[1]);for(let f0=0;f0<10;f0++){const u0=e0+Pe.width*(f0/10-.5);wt(s.timberDark,u0,u0+Pe.width/10-.003,0,.046,0,Pe.height)}wt(s.ironB,e0-.07,e0-.035,.04,.1,1.07,1.14)}for(const Jt of Ar.climbers.filter(de=>de.segment===ee))i.push({p:$t(Jt.from),q:$t(Jt.to),n:_e,top:Jt.base+Jt.height-.17,base:Jt.base,stemAt:ee===0?.36:void 0})}const pe=O0.doorWidth/2;o0(s.painted,u,-2.5/2,O0.wallWidth/2,-.09,.09,0,O0.wallHeight+O0.rise);const Ye=s.painted.seed,Me=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const ee of O0.steps){o0(s.painted,u,-ee.width/2,ee.width/2,ee.front,ee.back,0,ee.top-.02),o0(s.painted,u,-ee.width/2+.001,ee.width/2-.001,ee.front+.002,ee.back-.001,ee.top-.02,ee.top-.003);for(let xe=0;xe<6;xe++){const Te=ee.width*(xe/6-.5);o0(s.terra,u,Te,Te+ee.width/6-.004,ee.front,ee.back-.004,ee.top-.02,ee.top)}}s.painted.seed=Ye,s.terra.seed=Me;{const{height:ee,ring:xe}=O0.bed,[Te,ze]=O0.steps,[We,_e]=ve(u,xe[0][0],xe[0][1]),[je,wt]=ve(u,...pt(p0,0,.92)),$t=ze.width/2,Jt=Te.width/2+.14,de=-.18/2,Ce=(Pe,e0)=>pt(u,Pe,e0),c0=[Ce($t,de),Ce($t,ze.back),Ce($t,Te.back),Ce(Jt-.003,Te.back),Ce(Jt-.003,wt-.003),Ce(je,wt-.003),Ce(je,de)],x0=(Pe,e0,f0)=>s.painted.quad([e0[0],f0,e0[1]],[Pe[0],f0,Pe[1]],[Pe[0],ee,Pe[1]],[e0[0],ee,e0[1]]);x0(c0[1],c0[2],ze.top-.02);for(let Pe=2;Pe<c0.length-1;Pe++)x0(c0[Pe],c0[Pe+1],Pe===2?Te.top-.02:-.012);const Qe=ee-.06,Oe=[Ce(Jt+.035,_e+.105),Ce(Jt+.035,Te.back+.035),Ce(We+.014,Te.back+.035),Ce(We+.014,de-.11),Ce(je-.06,de-.11),Ce(je-.06,_e+.105)];s.painted.horizontal(c0,ee,!0,void 0,[Oe]);for(let Pe=0;Pe<Oe.length;Pe++)x0(Oe[Pe],Oe[(Pe+1)%Oe.length],Qe);s.coir.horizontal(Oe,Qe)}{const{ring:ee,height:xe}=O0.eastPlanter,[,,[Te],[,ze],[We]]=ee.map(([Pe,e0])=>ve(u,Pe,e0)),[_e,je,wt]=O0.steps,$t=-je.width/2,Jt=-.18/2,de=(Pe,e0)=>pt(u,Pe,e0),Ce=We+.12,c0=[de($t,Jt),de($t,wt.front),de($t,je.back-.004),de($t,_e.back),de(-_e.width/2,_e.back),de(Te,_e.back),de(Te,ze+.03),de(Te-.009,ze+.009),de(Te-.03,ze),de(Ce,ze),de(Ce,-1.119),de(We-.018,-1.119),de(We-.018,Jt),de(-2.5/2,Jt)],x0=(Pe,e0,f0)=>{for(let u0=0;u0<f0;u0++){const[b0,d0]=Pe[u0],[M0,$0]=Pe[(u0+1)%Pe.length],z0=e0[u0]??-.012;z0>=xe||s.painted.quad([b0,z0,d0],[M0,z0,$0],[M0,xe,$0],[b0,xe,d0])}};x0(c0,[wt.top,je.top-.02,je.top,_e.top-.02],c0.length-1);const Qe=[de(We+.1,ze+.12),de(Te,ze+.12),de(Te,Jt-.09),de(We+.1,Jt-.09)];s.painted.horizontal(c0,xe,!0,void 0,[Qe]);const Oe=xe-.065;x0(Qe,Qe.map(()=>Oe),Qe.length),s.coir.horizontal(Qe,Oe)}{const ee=O0.rise,xe=ee+O0.doorHeight,Te=pe-.054,ze=Te-.077,We=s.timberDark,_e=We.seed,je=(Pe,e0,f0)=>{const[u0,b0]=pt(u,Pe,e0);return[u0,f0,b0]},wt=[[ee+.009,ee+.124],[ee+.67,ee+.819],[xe-.168,xe-.079]];o0(We,u,-pe,pe,-.098,-.086,ee,xe);for(const[Pe,e0]of[[wt[0][1],wt[1][0]],[wt[1][1],wt[2][0]]]){const f0=e0-Pe,u0=$e+Ps+.1;We.seed=-f0;for(let b0=0;b0<4;b0++){const d0=ze*(b0*.5-1),M0=d0+ze*.5,$0=(F0,P0)=>[b0%2?.106-F0:F0,u0+(b0<2?P0:f0-P0)],z0=(F0,P0,Ds,U0,N0,k0)=>We.quadUV(je(F0,P0,Pe),je(F0,P0,e0),je(U0,N0,e0),je(U0,N0,Pe),$0(Ds,0),$0(Ds,f0),$0(k0,f0),$0(k0,0));z0(d0,-.098,0,d0+.005,-.108,.003),z0(d0+.005,-.108,.003,M0-.005,-.108,.103),z0(M0-.005,-.108,.103,M0,-.098,.106)}}We.seed=_e;for(const Pe of[-1,1]){const e0=(f0,u0,b0,d0)=>o0(We,u,Pe>0?f0:-u0,Pe>0?u0:-f0,b0,-.097,ee,d0);e0(ze,Te,-.13,xe-.079),e0(Te+.009,pe,-.125,xe-.046),e0(Te+.017,Te+.032,-.142,xe-.061)}o0(We,u,-pe,pe,-.125,-.097,xe-.046,xe),o0(We,u,-Te-.032,Te+.032,-.142,-.097,xe-.061,xe-.046),We.horizontal(E0(u,-Te-.032,Te+.032,-.142,-.098),xe-.061,!1);for(const[Pe,e0]of wt){const f0=(u0,b0,d0,M0)=>We.quadUV(je(-ze,b0,u0),je(-ze,M0,d0),je(ze,M0,d0),je(ze,b0,u0),[u0,0],[d0,0],[d0,2*ze],[u0,2*ze]);f0(Pe,-.098,Pe,-.124),f0(Pe,-.124,Pe+.007,-.13),f0(Pe+.007,-.13,e0-.007,-.13),f0(e0-.007,-.13,e0,-.124),f0(e0,-.124,e0,-.098)}const $t=-Te+.041,Jt=ee+.81;o0(s.ironB,u,$t-.017,$t+.017,-.141,-.128,Jt-.126,Jt+.058),o0(s.ironB,u,$t-.009,$t+.009,-.18,-.139,Jt-.009,Jt+.009),o0(s.ironB,u,$t-.012,$t+.079,-.184,-.17,Jt-.009,Jt+.009);const[de,Ce]=pt(u,$t+.049,-.129),c0=new rt(-u.cx,0,-u.cz),x0=new _s().setFromUnitVectors(new rt(0,1,0),c0),Qe=Is([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);K0.push(Qe.applyQuaternion(x0).translate(de,Jt-.091,Ce));for(const Pe of[-pe-O0.frame.width,pe])o0(s.painted,u,Pe,Pe+O0.frame.width,-.15,.1,0,2.36);o0(s.painted,u,-pe,pe,-.15,.1,xe,2.36),s.painted.horizontal(E0(u,-pe,pe,-.15,-.125),xe,!1);const Oe=(Pe,e0,f0,u0,b0)=>{const d0=$0=>{const z0=Pe*($0/8-1),F0=.0275*(1+Math.cos(Math.PI*z0/Pe)),P0=(Ds,U0)=>{const[N0,k0]=pt(u,z0,Ds);return[N0,U0+F0,k0]};return[P0(e0-.06,u0),P0(-e0,u0),P0(-e0,f0),P0(e0-.06,f0)]};let M0=d0(0);s.painted.quad(M0[0],M0[1],M0[2],M0[3]);for(let $0=1;$0<=16;$0++){const z0=d0($0);for(let F0=b0?0:1;F0<4;F0++){const P0=(F0+1)%4;s.painted.quad(M0[F0],z0[F0],z0[P0],M0[P0])}M0=z0}s.painted.quad(M0[3],M0[2],M0[1],M0[0])};Oe(O0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),Oe(O0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Kt=Lr.walls.find(ee=>ee.id==="cervantes-north-garden-wall-west"),[Le,Je]=Kt.points,Ze=s0(Je,[Le[0]-Je[0],Le[1]-Je[1]]),g0=Math.hypot(Le[0]-Je[0],Le[1]-Je[1]);o0(s.painted,Ze,0,g0,-.11,.11,0,Kt.height+y0),o0(s.painted,Ze,0,g0,-.14,.14,Kt.height+y0,Kt.height+y0+.065);for(const ee of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])i.push({p:pt(Ze,ee,-.13),q:pt(Ze,ee+2.12,-.13),n:[-Ze.cx,-Ze.cz],top:2.75,base:1.25});for(const ee of[-.535,-.175])o0(s.ironB,p0,-1.015,-.665,ee-.175,ee+.175,0,.004),o0(e,p0,-1.004,-.676,ee-.164,ee+.164,.004,.006);Ho.forEach((ee,xe)=>{const Te=y0*(xe+1)/Ho.length,[ze,We,_e,je]=E0(p0,ee,Ho[xe+1]??No,.02,.78),wt=($t,Jt,de=0)=>s.painted.quad([$t[0],de,$t[1]],[Jt[0],de,Jt[1]],[Jt[0],Te,Jt[1]],[$t[0],Te,$t[1]],0,de);wt(We,ze),wt(je,_e),wt(ze,je,y0*xe/Ho.length),xe===Ho.length-1&&wt(_e,We),o0(e,p0,ee-.016,ee+.095,.01,.78,Te-.043,Te+.004)})}zu(s,t,n,m,i);const ie=uo,oe=6.05;o0(s.stucco,ie,Ss,cs,-W0-.3,-W0,0,oe),o0(s.stucco,ie,Ss,cs,W0,W0+.3,0,oe),o0(s.painted,ie,Ss,cs,-W0,W0,Ts,Ts+.25),o0(s.stucco,ie,Ss,cs,-W0-.3,W0+.3,oe-.2,oe),s.soffit.horizontal(E0(ie,Ss,cs,-W0,W0),Ts,!1),P.push(aa(ie,Ss-.3,W0+.3,0,oe,W0-.1,y0+1.48,.3)),P.push(aa(ie,cs-.3,W0+.3,0,oe,1.1,y0+1.73,.3));{const[et,zt]=pt(ie,3.4,0);ui(s,ie,3.4,Ts),a.push({x:et,y:Ts-.39,z:zt}),d.push({x:et,y:Ts-.39,z:zt,hanging:!0});const mt=pt(ie,Ss-.3,-W0-.3),Et=pt(ie,Ss-.3,W0+.3),Rt=Et[0]-mt[0],Lt=Et[1]-mt[1],Bt=Math.hypot(Rt,Lt),Xt=[Rt/Bt,Lt/Bt];m1(s,{p:mt,d:Xt,n:[-ie.ax,-ie.az],len:Bt,H:oe});const se=pt(ie,1.68,W0-.01);m.push({x:se[0],y:y0+1.74,z:se[1],nx:-ie.cx,nz:-ie.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const ce of[-1,1]){const te=(me,pe,Ye,Me,Kt,Le,Je)=>o0(me,ie,pe,Ye,ce*W0-Math.max(ce*Me,ce*Kt),ce*W0-Math.min(ce*Me,ce*Kt),y0+Le,y0+Je);te(s.painted,Ss,7.1,0,.045,0,.14),te(s.timberDark,2.24,3.96,0,.084,0,2.3),te(s.painted,2.18,4.02,0,.26,0,.095),te(s.terra,2.23,3.97,.08,.24,.095,.11);for(const me of[2.33,3.11]){te(s.timber,me,me+.76,.084,.11,.11,2.22);for(const[pe,Ye]of[[.2,.86],[.97,2.13]])te(s.timberDark,me+.08,me+.68,.11,.132,pe,Ye),te(s.timber,me+.11,me+.65,.132,.145,pe+.035,Ye-.035)}for(const me of[3.02,3.16])te(s.ironB,me,me+.034,.11,.19,.92,.98);te(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let me=0;me<18;me++)te(s.timber,5.16,5.88,.035,.056,1.04+.055*me,1.08+.055*me);te(s.terra,5.08,5.96,0,.13,.96,1)}}{const et=ms.find(me=>me.id==="miguel-inner"),zt=et.pts[et.pts.length-2],mt=et.pts[et.pts.length-1],Et=s0(zt,[mt[0]-zt[0],mt[1]-zt[1]]),Rt=Math.hypot(mt[0]-zt[0],mt[1]-zt[1]);P.push(aa(Et,Rt-.6,2.6,0,3.6,.85,y0+2,.35));for(const me of[-1,1]){const pe=(Kt,Le,Je,Ze,g0,ee,xe)=>o0(Kt,J0,Le,Je,me>0?Ze:-g0,me>0?g0:-Ze,y0+ee,y0+xe);pe(s.painted,-.36,rs-.94,1.27,1.55,0,3.4),pe(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Kt of[1.14,1.85]){for(const[Le,Je]of[[.12,.84],[.95,2.15]])pe(s.timber,Kt,Kt+.65,1.18,1.2,Le,Je);pe(s.ironB,Kt+.53,Kt+.58,1.13,1.19,.89,.95)}pe(s.painted,1.03,2.63,1.03,1.265,0,.08);const Ye=pt(J0,rs-1,me*.54),Me=pt(J0,rs-1,me*1.7);i.push({p:Ye,q:Me,n:[-J0.ax,-J0.az],top:3.28,base:2.48})}s.soffit.horizontal(E0(J0,-.35,rs,-1.27,1.27),Ts,!1),o0(s.painted,J0,-.35,rs,-1.4,1.4,Ts,Ts+.24);for(const me of[2.55,7.35])ui(s,J0,me,Ts);for(const me of[-1,1]){const pe=1.27*me,Ye=Math.min(pe,pe-me*.05),Me=Math.max(pe,pe-me*.05);o0(s.timberDark,J0,6.35,7.26,Ye,Me,y0,y0+2.14);for(let Kt=0;Kt<3;Kt++)o0(s.timber,J0,6.43,7.18,Ye-.02,Me+.02,y0+.16+Kt*.63,y0+.71+Kt*.63)}P.push(aa(J0,rs-1.18,1.55,0,4,1.05,y0+1.68,.24));const Lt=pt(Et,Rt-.6,2.6),Bt=pt(Et,Rt-.6,-2.6),Xt=Bt[0]-Lt[0],se=Bt[1]-Lt[1],ce=Math.hypot(Xt,se),te=[Xt/ce,se/ce];m1(s,{p:Lt,d:te,n:[te[1],-te[0]],len:ce,H:3.6})}const Ie=(et,zt)=>{const[mt,Et]=ve(p0,et,zt);return mt>-.95&&mt<4.3&&Et<0},De=(et,zt)=>b2(f,et,zt),we=(et,zt)=>os(Oo[1],et,zt,.35)||os(Oo[2],et,zt,.35)||os(Oo[3],et,zt,.35)||os(Oo[0],et,zt,.1);for(const et of ms){let zt=0;for(let mt=0;mt+1<et.pts.length;mt++){const Et=et.pts[mt],Rt=et.pts[mt+1],Lt=Math.hypot(Rt[0]-Et[0],Rt[1]-Et[1]),Bt=[(Rt[0]-Et[0])/Lt,(Rt[1]-Et[1])/Lt];for(const Xt of[-1,1]){const se=[-Bt[1]*Xt,Bt[0]*Xt],ce=.3;let te=null,me=null;const pe=Me=>{if(te===null)return;const Kt=te,Le=Me,Je=Et[0]+Bt[0]*((Kt+Le)/2)+se[0]*(et.hw+.06),Ze=Et[1]+Bt[1]*((Kt+Le)/2)+se[1]*(et.hw+.06),g0=cl(Je,Ze);if(et.id==="cervantes"&&Xt>0&&(mt===2||mt===1&&Kt>Lt-1.3)){te=null;return}if(et.id==="cervantes"&&mt===1&&Xt<0&&Math.abs(Le-12.6)<.01&&Kt<11.28){const ee=(de,Ce,c0)=>[Et[0]+Bt[0]*de+se[0]*Ce,c0,Et[1]+Bt[1]*de+se[1]*Ce],xe=[[Kt,.75,.87,g0+.2],[11.28,.75,.87,g0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([de,Ce,c0,x0])=>[ee(de,Ce,0),ee(de,c0,0),ee(de,Ce,x0),ee(de,c0,x0)]),[Te,ze,We,_e]=xe[0];s.painted.quad(ze,Te,We,_e);for(let de=1;de<xe.length;de++){const[Ce,c0,x0,Qe]=xe[de-1],[Oe,Pe,e0,f0]=xe[de];s.painted.quad(Ce,Oe,e0,x0),s.painted.quad(Pe,c0,Qe,f0),s.painted.quad(Qe,x0,e0,f0)}const[je,wt,$t,Jt]=xe[xe.length-1];s.painted.quad(je,wt,Jt,$t),te=null;return}if(et.id==="cervantes"&&mt===2){const ee=(Te,ze,We)=>[Et[0]+Bt[0]*Te+se[0]*ze,We,Et[1]+Bt[1]*Te+se[1]*ze],xe=[Kt,...Kt<No&&Le>No?[No]:[],Le];for(let Te=1;Te<xe.length;Te++){const ze=xe[Te-1],We=xe[Te],_e=.18+y0*Math.min(1,ze/No),je=.18+y0*Math.min(1,We/No),wt=Xt>0?.75:.87,$t=1.62-wt;s.painted.quad(ee(ze,wt,_e),ee(ze,$t,_e),ee(We,$t,je),ee(We,wt,je)),s.painted.quad(ee(ze,wt,0),ee(ze,wt,_e),ee(We,wt,je),ee(We,wt,0)),s.painted.quad(ee(We,$t,0),ee(We,$t,je),ee(ze,$t,_e),ee(ze,$t,0))}te=null;return}s.painted.obox(Je,Ze,Bt[0],Bt[1],Le-Kt,.12,0,g0+.2),te=null},Ye=Me=>{if(me===null)return;const Kt=me,Le=Me;if(Le-Kt>.5){const Je=et.front+.13,Ze=Et[0]+Bt[0]*((Kt+Le)/2)+se[0]*Je,g0=Et[1]+Bt[1]*((Kt+Le)/2)+se[1]*Je,ee=mt===2&&Xt<0&&Math.abs(Kt-4.2)<.01&&Le===Lt,xe=et.id==="cervantes"&&(ee||yi(Ze,g0))?ts([s.stucco.idx,s.painted.idx]):void 0,Te=1.85;s.stucco.obox(Ze,g0,Bt[0],Bt[1],Le-Kt,.26,-.02,Te),s.painted.obox(Ze,g0,Bt[0],Bt[1],Le-Kt+.02,.32,Te,Te+.06),s.painted.obox(Ze,g0,Bt[0],Bt[1],Le-Kt,.2,Te+.06,Te+.12),xe==null||xe();const ze=[Et[0]+Bt[0]*Kt+se[0]*et.front,Et[1]+Bt[1]*Kt+se[1]*et.front],We=[Et[0]+Bt[0]*Le+se[0]*et.front,Et[1]+Bt[1]*Le+se[1]*et.front];i.push({p:ze,q:We,n:[-se[0],-se[1]],top:Te+.1})}me=null};for(let Me=0;Me<Lt;Me+=ce){const Kt=Me+ce/2,Le=Et[0]+Bt[0]*Kt+se[0]*(et.hw+.06),Je=Et[1]+Bt[1]*Kt+se[1]*(et.hw+.06);let Ze=!De(Le,Je)&&!we(Le,Je);for(const x0 of ms)x0!==et&&kn(x0,Le,Je).d<x0.hw+.1&&(Ze=!1);for(const x0 of Oo)os(x0,Le,Je,.05)&&(Ze=!1);Le>v0.x0&&Le<v0.x1&&Je>v0.z0&&Je<v0.z1&&(Ze=!1);const g0=et.id==="pool-link"||et.id==="elena-north"&&Kt<ah+8.8,ee=et.id==="cervantes"&&Xt>0&&Math.abs(ve(u,Le,Je)[0])<.72,xe=et===ch||et===Zr&&(zt+Kt>27.4||zt+Kt<(Xt>0?18.6:10)),Te=et.id==="cervantes"&&Xt<0&&Ie(Le,Je);(ee||g0||xe||Te)&&(Ze=!1);const ze=et.id==="cervantes"&&yi(Le,Je);Ze&&!ze&&te===null&&(te=Me),(!Ze||ze)&&pe(Me);const We=Et[0]+Bt[0]*Kt+se[0]*(et.front+.15),_e=Et[1]+Bt[1]*Kt+se[1]*(et.front+.15);let je=!De(We,_e)&&!we(We,_e)&&!Wi(We,_e,.3);for(const x0 of ms)x0!==et&&kn(x0,We,_e).d<x0.front+.05&&(je=!1);Math.hypot(We+145.08,_e-52.69)<3.3&&(je=!1),(xe||Te||g0||et.id==="elena-north"&&Xt>0&&Kt>33||et.id==="cervantes"&&Xt>0&&zt+Kt>12.5)&&(je=!1),je&&me===null&&(me=Me),je||Ye(Me);const wt=(et.hw+.15+et.front)/2,$t=Et[0]+Bt[0]*Kt+se[0]*wt,Jt=Et[1]+Bt[1]*Kt+se[1]*wt,[de,Ce]=ve(p0,$t,Jt);!(de>-.8&&de<4.2&&Ce<-.7&&Ce>-3)&&Ze&&!De($t,Jt)&&!Wi($t,Jt,.1)&&Math.round(Kt/ce)%2===0&&p.push({x:$t,z:Jt,nx:se[0],nz:se[1],width:et.front-et.hw-.2,lane:et.id,s:zt+Kt})}pe(Lt),Ye(Lt)}zt+=Lt}}{const[et,zt]=$n.outline,mt=Bt=>et[0]+(Bt-et[1])*(zt[0]-et[0])/(zt[1]-et[1]),Et=v0.z1,Rt=Et+.2,Lt=[[v0.x0,Et],[v0.x0,Rt],[mt(Rt),Rt],[mt(Et),Et]];s.painted.horizontal(Lt,.5),Lt.forEach(([Bt,Xt],se)=>{const[ce,te]=Lt[(se+1)%Lt.length];s.painted.quad([Bt,0,Xt],[ce,0,te],[ce,.5,te],[Bt,.5,Xt])})}Su(s),Nf(s),$f(n,t);const re=(et,zt,mt=!0,Et="")=>{if(!et.vertexCount)return;const Rt=new a0(et.build(),zt);Rt.castShadow=mt,Rt.receiveShadow=!0,Rt.name=Et,n.add(Rt)};re(bt,Ve({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),re(be,Ve({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:qo},surface:`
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
  vec2 centre = axis*(${ao.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),re(r,mh(),!0,"eva-whitewash"),Ju(s),b4(s);const Qt=Ef(s);Qt.seed=3170;for(const[et,zt,mt]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const Et=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];Qt.horizontal(Et.map(([Rt,Lt])=>pt(qe,-et-Lt*mt,-3.182+Rt*zt)),.005)}re(Qt,Tf(),!0,"north-pool-north-patios"),re(gi(s,!0),Ve({key:"np-awning-blue-stripes",params:{side:qo},surface:`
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
}`}),!0,"np-awning-blue-stripes"),re(gi(s),Ve({key:"np-awning-grey",params:{side:qo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),re(gi(s,!1,!0),Ve({key:"np-awning-white",params:{side:qo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),re(s.stucco,t.stucco,!0,"stucco"),re(s.painted,t.painted,!0,"painted"),re(s.glass,t.glass,!1,"glass"),re(s.timber,t.timber,!0,"timber"),re(s.timberDark,t.timberDark,!0,"timberDark"),re(s.ironG,t.ironGreen,!0,"ironG"),re(s.ironB,t.ironBlack,!0,"ironB"),re(s.terra,t.terracotta,!0,"terra"),re(s.eaveClay,t.pot,!0,"eave-course"),re(s.roof,t.roof,!0,"roof"),re(s.soffit,t.painted,!1,"soffit"),re(s.lantern,t.lanternPane,!1,"lantern"),re(s.pane,t.lanternPane,!1,"lantern-panes");{const et=new fa(.032,12,8);for(const zt of a){const mt=new a0(et,t.bulb);mt.position.set(zt.x,zt.y,zt.z),mt.scale.set(1,1.35,1),n.add(mt)}}if(K0.length){const et=new a0(Zs(K0),t.ironBlack);et.castShadow=!0,et.receiveShadow=!0,et.name="lantern-iron",n.add(et)}if(Na.length){const et=new a0(Zs(Na),t.terracotta);et.castShadow=!0,et.receiveShadow=!0,et.name="tile-mouths",n.add(et)}re(e,t.junctionStone,!0,"elena-inserts"),re(Dt,e4(),!1,"elena-lion-border"),re(s.ceramic,t.ceramicBlue,!1,"ceramic"),re(s.awning,t.awning,!0,"awnings"),re(s.shutterG,t.timberGreen,!0,"shutters-green"),re(s.coir,t.coir,!1,"doormats"),re(s.hose,t.hose,!0,"hose"),re(s.rubber,t.rubber,!1,"rubber");for(const[et,zt]of P.entries()){const mt=new a0(zt,et<2||w.has(zt)?t.painted:t.stucco);mt.castShadow=!0,mt.receiveShadow=!0,n.add(mt)}return{group:n,masses:f,lanterns:d,climbers:i,beds:p,signs:m,bulbs:a}}function S4(){return{stucco:Kl(),stuccoWarm:Kl(new ge(1,.97,.92),"stuccoWarm"),painted:ef(),glass:rf(),timber:pr(new ge(.3,.15,.07),"timber"),timberDark:pr(new ge(.16,.085,.045),"timberDark"),timberBench:pr(new ge(.11,.07,.045),"timberBench"),ironGreen:Ti(new ge(.035,.085,.055),"ironGreen"),ironBlack:Ti(new ge(.018,.018,.02),"ironBlack"),terracotta:sf(),rubber:nf(),roof:af(),leaves:Zc("leaves",.72),bracts:Zc("bracts",.6),fronds:Zc("fronds",.5),bark:Jr(),palmBark:Jr(new ge(.24,.19,.13),"palmbark"),pot:lf(),ceramicBlue:Qr(null,new ge(.55,.62,.78),"ceramicBlue"),ceramicWhite:Qr(null,new ge(.8,.8,.76),"ceramicWhite"),coping:hf(),steel:pf(),poolTile:mf(),awning:cf(),lantern:Jl(7),lanternPane:gf(),bulb:Jl(55),foliageCore:ff(),brass:df(),lawnLime:Ve({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:Ve({key:"elena-aggregate",surface:fh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${p0.ox},${p0.oz});
  vec2 axis = vec2(${p0.ax},${p0.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${Ho[0]} : (course < 2.5 ? ${Ho[1]} : ${Ho[2]});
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
}`}),lawn:Ve({key:"elena-turf",uniforms:{uPoolPlan:{value:nh()}},surface:`
${sh}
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
}`}),cushion:Ea(new ge(.72,.68,.6),"cushion"),lounger:Ea(new ge(.75,.74,.72),"loungerframe"),lifeRing:Ea(new ge(.75,.12,.06),"lifering"),lifeRingWhite:Ea(new ge(.8,.8,.78),"liferingw"),soil:Ea(new ge(.12,.08,.05),"soil"),timberGreen:pr(new ge(.035,.11,.06),"timberGreen"),coir:vf(),hose:Ea(new ge(.03,.22,.06),"hose"),soilMound:wf()}}const Ni=.104,C1=.287,Bh=.066;function P4(){return Ve({key:"north-pool-coping",surface:`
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
}`})}function A4(t,o,e){const{water:n,id:r}=o,s=new He,a=new He,d=new He;d.horizontal(n,B5);const i=n.map(([u,m],l)=>{const[c,f]=n[(l+n.length-1)%n.length],[v,h]=n[(l+1)%n.length],x=Math.hypot(h-f,v-c);return(b,M)=>[u+(h-f)*b/x,M,m-(v-c)*b/x]});let p=0;for(let u=0;u<n.length;u++){const m=(u+1)%n.length,l=i[u],c=i[m],f=p+Math.hypot(n[u][0]-n[m][0],n[u][1]-n[m][1]);a.quadUV(l(0,-.4),c(0,-.4),c(0,0),l(0,0),[p,-.4],[f,-.4],[f,0],[p,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let h=1;h<v.length;h++){const x=v[h-1],b=v[h];s.quadUV(l(...x),c(...x),c(...b),l(...b),[p,0],[f,0],[f,.03],[p,.03])}p=f}for(const[u,m,l]of[[a,e.poolTile,"mosaic"],[s,r==="north"?P4():e.coping,"coping"],[d,uf(o),"water"]]){const c=new a0(u.build(),m);c.name=r+"-"+l,c.receiveShadow=!0,c.castShadow=l==="coping",t.add(c)}}function I4(){const t=Ve({key:"north-pool-steel",uniforms:{uCourtSkyGain:h0.uSkyGain,uCourtSun:h0.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function _4(t,o,e=t.steel){const n=new _o;n.name="pool-gardens";const r=[];for(const v of o)A4(n,v,t);const s=[],a=[],d=v=>v.id==="north"?a:s,i=(v,h,x=.022)=>{const b=new Qs(h.map(S=>new rt(...S))),M=new zn(b,h.length*7,x,10,!1);return v.push(M),M},p=(v,h,x)=>{if(v===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];v.push(new dc(b.map(([M,S])=>new D0(M,S)),24).translate(h,0,x));return}v.push(new Ro(.055,.07,.028,16).translate(h,.014,x))};function u(v,h,x,b){const[M,S]=b,k=x[0]-h[0],z=x[1]-h[1],g=Math.hypot(k,z);let w=[];for(const A of[-1,1]){const[E,j]=A<0?h:x,I=M+k*A/2,_=S+z*A/2;p(v,E,j);const G=i(v,[[E,0,j],[E,.59,j],[(E+I)/2,.79,(j+_)/2],[I,.56,_],[I,-.96,_]]);v===a&&A<0&&(w=G.parameters.path.getSpacedPoints(G.parameters.tubularSegments)),r.push({x:E,z:j,r:.09})}const P=v===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const A of P){let E=M,j=S;if(v===a){const I=w.findIndex(R=>R.y<=A),_=w[I-1],G=w[I],T=_.clone().lerp(G,(A-_.y)/(G.y-_.y));E=T.x+k/2,j=T.z+z/2}v.push(new Qo(g,.028,.1).rotateY(-Math.atan2(z,k)).translate(E,A,j))}}for(const v of o)for(const h of v.ladders??[])u(d(v),...h);for(const v of o){const{steps:h}=v;if(!h)continue;const{start:[x,b],forward:[M,S]}=h;for(const k of[-.35,.35]){const z=(w,P)=>[x+w*M-k*S,P,b+w*S+k*M],g=z(-.35,0);p(d(v),g[0],g[2]),i(d(v),[g,z(-.35,.68),z(-.21,.86),z(.12,.8),z(.95,.39),z(1.11,.21),z(1.11,-.74)]),r.push({x:g[0],z:g[2],r:.08})}}for(const[v,h]of o.flatMap(x=>x.showers??[]))p(s,v,h),i(s,[[v,0,h],[v,1.8,h],[v-.03,1.99,h],[v-.19,2.13,h],[v-.33,2.13,h],[v-.36,2.09,h]],.024),s.push(new Ro(.031,.068,.046,20).translate(v-.36,2.07,h)),s.push(new Ro(.027,.03,.07,16).rotateZ(Math.PI/2).translate(v-.041,1.04,h)),r.push({x:v,z:h,r:.07});const m=[],l=[];for(const[v,h]of o.flatMap(x=>x.covers??[]))m.push(new Ro(.14,.14,.008,48).translate(v,.004,h)),l.push(new Ro(.012,.012,.003,12).translate(v+.08,.009,h));for(const[v,h]of o.flatMap(x=>x.drains??[])){const x=new He;x.box(v-.19,0,h-.19,v+.19,.006,h+.19),m.push(x.build()),l.push(new Ro(.15,.15,.006,48).translate(v,.009,h));for(const b of[.054,.079,.104,.129])s.push(new gn(b,.004,6,48).rotateX(Math.PI/2).translate(v,.013,h));for(let b=0;b<4;b++)s.push(new Qo(.27,.005,.008).rotateY(b*Math.PI/4).translate(v,.014,h));s.push(new Ro(.042,.042,.01,24).translate(v,.015,h))}for(const[v,h]of[[m,t.coping],[l,t.ironBlack]]){if(!v.length)continue;const x=new a0(Zs(v),h);x.receiveShadow=!0,n.add(x)}const c=[],f=[];for(const v of o)for(const[h,x]of v.rings??[]){const{centre:b}=v,M=d(v),S=Math.atan2(b[0]-h,b[1]-x);p(M,h,x),M.push(new Ro(.025,.031,1.23,12).translate(h,.615,x));const k=z=>z.translate(0,0,Ni).rotateY(S).translate(h,.92,x);M.push(new Qo(.042,.04,.21).rotateY(S).translate(h+.08*Math.sin(S),1.135,x+.08*Math.cos(S))),c.push(k(new gn(C1,.064,14,56)));for(let z=0;z<4;z++)f.push(k(new gn(C1,Bh,14,6,.32).rotateZ(z*Math.PI/2-.16))),f.push(k(new gn(.351,.006,6,16,Math.PI/2).rotateZ(z*Math.PI/2)));r.push({x:h,z:x,r:.13})}for(const[v,h]of[[s,t.steel],[a,e],[c,t.lifeRing],[f,t.lifeRingWhite]]){if(!v.length)continue;const x=new a0(Zs(v),h);x.castShadow=x.receiveShadow=!0,n.add(x)}return{group:n,obstacles:r}}const G4=(Mn.rings??[]).map(([t,o])=>{const e=Math.atan2(Mn.centre[0]-t,Mn.centre[1]-o),n=Math.sin(e),r=Math.cos(e);return{x:t+Ni*n,z:o+Ni*r,ax:r,az:-n}});function k2(t,o){const e=Bh+.2;for(const n of G4){const r=t-n.x,s=o-n.z;if(Math.max(Math.abs(r),Math.abs(s))>=C1+e)continue;const a=bo(r*n.ax+s*n.az,-C1,C1),d=r-a*n.ax,i=s-a*n.az,p=Math.hypot(d,i);if(p>=e)continue;if(p===0)return[t,o];const u=(e+1e-6)/p-1;return[t+d*u,o+i*u]}}function E4(t){const o=I4(),{group:e,obstacles:n}=_4(t,[Mn,wc],o);T4({group:e,obstacles:n},t,o);const r=new He;r.box(-.535,0,-.435,.535,.046,.435),r.box(-.55,.046,-.45,.55,.51,.402),r.box(-.55,.046,.402,.55,.14,.45),r.box(-.55,.482,.402,.55,.51,.45);for(const u of[-.55,.48])r.box(u,.14,.402,u+.07,.482,.45);r.box(-.575,.51,-.475,.575,.555,.475),r.box(-.56,.555,-.46,.56,.57,.46);const s=Math.cos(.42),a=Math.sin(.42);for(let u=0;u<9;u++){const m=.159+.038*u,l=v=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([h,x])=>[v,m+s*h-a*x,.4275+a*h+s*x]),c=l(-.481),f=l(.481);for(let v=0;v<4;v++){const h=(v+1)%4;r.quad(c[v],f[v],f[h],c[h])}}const d=Ve({key:"north-pump",uniforms:{uApronSun:h0.uSunIntensity},surface:`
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
}`}),i=d.onBeforeCompile;d.onBeforeCompile=function(u,m){i.call(this,u,m),u.fragmentShader=u.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const p=new a0(r.build(),d);return p.position.set(-171.28,0,19.6),p.rotation.y=Re.degToRad(40.1),p.castShadow=p.receiveShadow=!0,e.add(p),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function T4(t,o,e){const n=[],r=(f,v,h,x=0)=>new Ro(f,f,h-v,16).translate(0,(v+h)/2,x);n.push(new Ro(.075,.085,.018,16).translate(0,.009,0),r(.032,1.04,1.12),new Ro(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new zn(new Qs([new rt(0,.36,.02),new rt(0,.36,.1),new rt(0,.35,.118),new rt(0,.31,.13)]),10,.012,10,!1));const s=new gn(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),a=new dc([new D0(.05,1.9),new D0(.058,1.9),new D0(.048,1.94),new D0(.026,1.98),new D0(.024,1.98)],20).translate(0,0,.38),d=Zs([r(.024,.015,2.02),s,r(.024,1.97,2.02,.38),a]),i=r(.052,1.895,1.901,.38);for(const f of go.showers.filter(v=>v.id.startsWith("np-shower-north-"))){const[v,h]=f.at,x=new _o,b=Re.degToRad(f.id==="np-shower-north-w"?-27:27),M=new a0(Zs([...n,d.clone().rotateY(b)]),e),S=new a0(i.clone().rotateY(b),o.ironBlack);for(const k of[M,S])k.castShadow=k.receiveShadow=!0,x.add(k);x.name=f.id,x.position.set(v,0,h),x.rotation.y=Re.degToRad(f.turn),t.group.add(x),t.obstacles.push({x:v,z:h,r:.085})}const p=go.hatches.find(f=>f.id==="np-east-deck-hatch"),[u,m]=p.size,l=Ve({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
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
}`}),c=new a0(new Cr(u,m).rotateX(-Math.PI/2),l);c.name=p.id,c.rotation.y=Re.degToRad(p.turn),c.position.set(p.at[0],0,p.at[1]),c.receiveShadow=!0,t.group.add(c)}const j4=`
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
}`,q4=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function D4(t){const o=new _o;o.name="motes";const e=[];for(const r of t){const s=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let f=0;f<r.n;f++)a[f*4]=Math.random(),a[f*4+1]=Math.random(),a[f*4+2]=Math.random(),a[f*4+3]=Math.random();const d=new mo;d.setAttribute("position",new Fr(s,3)),d.setAttribute("aSeed",new Fr(a,4));const i=r.a1-r.a0,p=r.c1-r.c0,u=new Xi({vertexShader:j4,fragmentShader:q4,uniforms:{uTime:h0.uTime,uSunColor:h0.uSunColor,tShadow:{value:null},uShadowMat:{value:new X0},uBoxMin:{value:new rt(0,r.y0,0)},uBoxSize:{value:new rt(i,r.y1-r.y0,p)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Vd,depthWrite:!1,transparent:!0}),m=new Bd(d,u);m.frustumCulled=!1;const[l,c]=pt(r.f,r.a0,r.c0);m.matrixAutoUpdate=!1,m.matrix.makeBasis(new rt(r.f.ax,0,r.f.az),new rt(0,1,0),new rt(r.f.cx,0,r.f.cz)),m.matrix.setPosition(l,0,c),m.renderOrder=20,o.add(m),e.push(u)}return{group:o,bind:(r,s)=>{const a=r.shadow.map;for(const d of e)d.uniforms.tShadow.value=a?a.texture:null,d.uniforms.uShadowMat.value.copy(r.shadow.matrix),d.uniforms.uPx.value=s,d.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,d.visible=!!a}}}async function W4(t,o,e){const n=new _o;n.name="world";const r=S4(),s=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const a=of(Mf(zf)),d=new a0(Ep(wh),a);d.receiveShadow=!0,d.name="ground",n.add(d);{const q=new mo,W=[[1,fs,-n0,.12],[ao.level.rampLength,fs,.12,n0],[fs,Q0.a1,-Q0.hw,Q0.hw],[So.a0,So.a1+.3,-1.7,So.hw]],C=[],F=[];for(const[N,H,X,ht]of W){const bt=C.length/3;for(const[Dt,Pt]of[[N,X],[H,X],[H,ht],[N,ht]]){const[Nt,Wt]=pt(ke,Dt,Pt);C.push(Nt,$e,Wt)}F.push(bt,bt+2,bt+1,bt,bt+3,bt+2)}if(q.setAttribute("position",new G0(C,3)),q.setAttribute("normal",new G0(C.map((N,H)=>H%3===1?1:0),3)),q.setAttribute("uv",new G0(new Array(C.length/3*2).fill(0),2)),q.setIndex(F),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let N=0;N<F.length;N+=3)[F[N+1],F[N+2]]=[F[N+2],F[N+1]];q.setIndex(F),q.computeVertexNormals()}const V=new a0(q,a);V.receiveShadow=!0,n.add(V)}await s();const i=new He,p=(q,W,C,F,B,V,N=V)=>{const H=(X,ht,bt)=>{const[Dt,Pt]=pt(q,X,ht);return[Dt,bt,Pt]};i.quad(H(W,F,V),H(W,B,V),H(C,B,N),H(C,F,N))},u=-1.075;p(p0,0,No,u,.02,0,y0);const[m,l]=pt(p0,0,u),[c,f]=pt(p0,No,u),v=[-p0.cx,0,-p0.cz];i.tri(i.vertex([m,0,l],v,0,0),i.vertex([c,y0,f],v,No,y0),i.vertex([c,0,f],v,No,0)),Ho.forEach((q,W)=>p(p0,q,Ho[W+1]??No,.02,.78,y0*(W+1)/Ho.length)),n.add(bu(r,a)),n.add(Tp(r)),n.add(Gp(r,a)),n.add(Dp(r,e.foliageDensity)),n.add(Yp(r)),n.add(lu(r)),p(p0,No,F2,-1.12,1.12,y0);const h=(q,W=!1)=>{const C=N=>ve(p0,...pt(uo,N,q))[1],F=W?cs:(-1.12-C(0))/(C(1)-C(0)),[B,V]=pt(uo,F,q);return[B,y0+(W?.001:0),V]};i.quad(h(-W0),h(W0),h(W0,!0),h(-W0,!0)),p(vs,0,I0.end,-.64,I0.across[0],0,.5),I0.risers.forEach((q,W)=>p(vs,q+ia,I0.risers[W+1]??I0.end,I0.across[0],I0.across[1],.5*(W+1)/I0.risers.length)),n.add(yu(r));const x=ms.find(q=>q.id==="miguel-inner");for(let q=1;q<x.pts.length;q++){const[W,C]=x.pts[q-1],[F,B]=x.pts[q],V=s0([W,C],[F-W,B-C]);p(V,-.07,Math.hypot(F-W,B-C)+.07,-1.15,1.15,y0+5e-4*q)}const b=(q,W)=>{const[C,F]=pt(J0,-.35,q);if(W)return[C,y0+.002,F];const V=(-1.5-ve(yo,C,F)[1])/(J0.ax*yo.cx+J0.az*yo.cz);return[C+J0.ax*V,y0,F+J0.az*V]};i.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),rh.draw(i);const M=new a0(i.build(),a);M.receiveShadow=!0,M.name="cervantes-upper-lane",n.add(M),o(.2,"Raising the walls");const S=z4(r);S.signs.push(...T3),n.add(S.group),n.add(vu(r)),n.add(bf(r,e.foliageDensity,!1)),await s(),o(.45,"Filling the pools");const k=E4(r);n.add(k.group);const z=Nu(r,S);n.add(z.group),await s();const g=[...k.obstacles,...z.obstacles],w=(q,W)=>{if(Lf(q,W))return!1;const C=j5(q,W);if(C!==void 0)return C;const[F,B]=ve(ke,q,W);if(F>=Q0.a1-.34&&F<=So.a1&&Math.abs(B)<So.hw)return!1;const V=F>fs-.55?1.15:n0;let N=F>=-1.38&&F<Q0.a1-.34&&Math.abs(B)<V-.22;if(_i(F,B,.22)&&(N=!0),F>=0&&F<Q0.a1&&Math.abs(B)<n0&&!N)return!1;for(const qt of ms){const he=kn(qt,q,W);he.d<=qt.hw-.05&&he.s>=qt.walk[0]&&he.s<=qt.walk[1]&&(N=!0)}if(!N)for(const qt of Oo)os(qt,q,W,-.22)&&(N=!0);!N&&q>v0.x0+.25&&q<v0.x1&&W>v0.z0+.25&&W<v0.z1-.25&&(N=!0),!N&&q>-137.65&&q<-119.7&&W>85.8&&W<99.3&&(N=Xr(q,W)||q>-137.58+Math.max(0,W-89.43)*.45&&q<-121&&W>86.3&&W<98),Fp(q,W)&&(N=!0);const[H,X]=ve(J1,q,W);H>=-.56&&H<ra-.22&&Math.abs(X)<.31&&(N=!0);const[ht,bt]=ve(vs,q,W);if(ht>=0&&ht<I0.end&&(bt<-.6||bt>I0.across[1])&&Math.abs(bt)<1.4||ht>2.4&&ht<3.7&&Math.abs(bt)>.61&&Math.abs(bt)<1.4||(N=k3(q,W)||M5(q,W)||Cl(q,W)||(I3(q,W)??N),l3(q,W)||!N&&!c3(q,W))||q<-181&&W>9&&W<25.3&&(C0(q,W,e2)||gs(q,W,e2)<.25)||W>89&&W<101&&q<-134&&q>-140&&(C0(q,W,Di)||gs(q,W,Di)<.22))return!1;const[Dt,Pt]=ve(J0,q,W);if(Dt>rs-1.39&&Dt<rs-.78&&Math.abs(Pt)>.8&&Math.abs(Pt)<1.8||Dt>-.78&&Dt<.1&&Math.abs(Pt)>.63&&Math.abs(Pt)<1.9)return!1;const[Nt,Wt]=ve(qe,q,W);if(Df(Nt,Wt)||Nt>-1&&Nt<.4&&Math.abs(Wt)>.51&&Math.abs(Wt)<3.9)return!1;const[Ht,fe]=ve(uo,q,W);if(Math.abs(Ht-cs+.15)<.36&&Math.abs(fe)>.9&&Math.abs(fe)<W0+.3||Ht>Ss-.48&&Ht<Ss+.15&&Math.abs(fe)>1.14&&Math.abs(fe)<1.94||F5(q,W,.38)||C5(q,W,.38)||k2(q,W))return!1;for(const qt of g)if(Math.hypot(q-qt.x,W-qt.z)<qt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=Zu(r,S,e.foliageDensity,(q,W,C)=>Wi(q,W,C),z.balls);n.add(P.group);const A=Sf(P.group,r,e.foliageDensity);for(const q of P.obstacles)g.push(q);await s();const E=[];for(const q of S.lanterns.filter(W=>W.hanging)){const W=new $d(16761993,1.3,6.5,2);W.position.set(q.x,q.y-.9,q.z),W.castShadow=!1,n.add(W),E.push(W)}const j=[];{const[q,W]=pt(ke,fs/2,0);j.push([q,W,ke.ax,ke.az,fs/2,n0,xn,2.4]);const[C,F]=pt(uo,(cs+Ss)/2,0),[B,V]=pt(J0,rs/2,0);j.push([B,V,J0.ax,J0.az,rs/2,1.27,Ts,1.5]),j.push([C,F,uo.ax,uo.az,(cs-Ss)/2,W0,Ts,2.2])}s1("covered passages",j.length,h0.uCoverA.value.length),j.forEach((q,W)=>{h0.uCoverA.value[W].set(q[0],q[1],q[2],q[3]),h0.uCoverB.value[W].set(q[4],q[5],q[6],q[7])});const I=j.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=Q0.a0,W=So.a1,[C,F]=pt(ke,(q+W)/2,0);I.push({cx:C,cz:F,ax:ke.ax,az:ke.az,halfLen:(W-q)/2,halfWidth:Q0.hw+.2,height:3.6,density:.18})}s1("shaft air boxes",I.length,no.air);const _=(q,W)=>{for(const C of j){const F=q-C[0],B=W-C[1],V=F*C[2]+B*C[3],N=-F*C[3]+B*C[2];if(Math.abs(V)<C[4]&&Math.abs(N)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(V))/2)}return 0},G=(q,W)=>{for(const B of gh.mats){const V=q-B.x,N=W-B.z,H=Math.cos(B.angle),X=Math.sin(B.angle);if(Math.abs(H*V+X*N)<B.along&&Math.abs(-X*V+H*N)<B.across)return"pebble"}const[C,F]=ve(ke,q,W);if(_i(C,F)&&Math.abs(F)>n0)return"tile";if(C>0&&C<1.65&&F>.12&&F<n0)return"rubber";for(const B of Oo)if(os(B,q,W)&&B.kind===2)return"glaze";if(Cl(q,W)&&O2(q,W)[0]>=.15)return"tile";if(Xr(q,W)||W>85&&q>-139)return"deck";for(const B of ms)if(kn(B,q,W).d<B.hw&&B.kind===2)return"glaze";return"tile"},T=D4([{f:ke,a0:.2,a1:fs,c0:-n0+.05,c1:n0-.05,y0:$e+.1,y1:xn-.1,n:1400},{f:ke,a0:fs,a1:So.a1,c0:-1.7,c1:So.hw,y0:$e+.1,y1:3.3,n:1600}]);n.add(T.group),t.add(n),o(1,"Ready");const R=[...P.emitters,{x:Ei[0],z:Ei[1],kind:"pool"},{x:Gi[0],z:Gi[1],kind:"pool"}];return{group:n,sections:A,mats:r,arch:S,walkable:w,slide:k2,groundY:cl,surfaceAt:G,coverAt:_,airs:I,lights:E,emitters:R,motes:T}}const L4=2.1,z2=3.8,R4=.75;class C4{constructor(o){Se(this,"x",0);Se(this,"z",0);Se(this,"yaw",0);Se(this,"pitch",0);Se(this,"eye",1.62);Se(this,"y",0);Se(this,"vx",0);Se(this,"vz",0);Se(this,"phase",0);Se(this,"crouchT",0);Se(this,"yawVel",0);Se(this,"dip",0);Se(this,"lastGround",0);Se(this,"onStep",null);Se(this,"speed",0);this.env=o}teleport(o,e,n,r,s){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=s!==void 0?s-this.eye:this.lastGround}update(o,e,n){var z,g,w;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,o*8);const s=e.crouch?R4:e.run?z2:L4,a=Math.sin(this.yaw),d=-Math.cos(this.yaw),i=Math.cos(this.yaw),p=Math.sin(this.yaw);let u=a*e.move.y+i*e.move.x,m=d*e.move.y+p*e.move.x;const l=Math.hypot(u,m);l>1&&(u/=l,m/=l);const c=u*s,f=m*s,v=l>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*v),this.vz+=(f-this.vz)*Math.min(1,o*v);const h=this.x,x=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<b;P++){const A=this.vx*o/b,E=this.vz*o/b,j=this.x+A,I=this.z+E;if(this.env.walkable(j,I)){this.x=j,this.z=I;continue}const _=(g=(z=this.env).slide)==null?void 0:g.call(z,j,I);_&&this.env.walkable(..._)?[this.x,this.z]=_:this.env.walkable(j,this.z)?(this.x=j,this.vz*=.5):this.env.walkable(this.x,I)?(this.z=I,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const M=Math.hypot(this.x-h,this.z-x);this.speed=o>0?M/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=M*(e.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((w=this.onStep)==null||w.call(this,this.speed))}apply(o,e,n){const r=this.eye-(this.eye-1.05)*this.crouchT,s=e,a=Math.min(1,this.speed/z2),d=Math.abs(Math.sin(this.phase))*(.022+.03*a)*s*Math.min(1,this.speed/.6),i=Math.sin(this.phase)*.012*s*Math.min(1,this.speed/.6),p=Math.sin(n*1.6)*.004*s,u=Math.cos(this.yaw),m=Math.sin(this.yaw);o.position.set(this.x+u*i,this.y+r+d+p-this.dip*s,this.z+m*i),o.rotation.order="YXZ";const l=Re.clamp(-this.yawVel*.012,-.05,.05)*s+Math.sin(this.phase*.5)*.004*s*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*s,-this.yaw,l)}}function S2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);let d=0,i=0,p=0;for(let u=0;u<n;u++){const m=Math.random()*2-1;e?(d=.99765*d+m*.099,i=.963*i+m*.2965,p=.57*p+m*1.0526,a[u]=(d+i+p+m*.1848)*.18):a[u]=m}}return r}function F4(t,o,e){const n=t.sampleRate,r=t.createBuffer(1,Math.ceil(n*.19),n),s=r.getChannelData(0),a=o.getChannelData(0),d=Math.floor(e*n*.25),i=.96+.08*Math.random(),p=.038+.023*Math.random();function u(b,M,S){const k=Math.floor(b*n),z=[[S?125:175,.019,.085],[335,.011,.054],[820,.009,.046],[1540,.006,.034],[2780,.004,.022]];for(const[g,w,P]of z){const A=Math.random()*Math.PI*2,E=2*Math.PI*g*i/n,j=Math.exp(-1/(n*w)),I=2*j*Math.cos(E);let _=M*P*Math.sin(A-E)/j,G=M*P*Math.sin(A);const T=Math.min(s.length,k+8*w*n);for(let R=k;R<T;R++){s[R]+=G*Math.min(1,(R-k)/(.001*n));const q=I*G-j*j*_;_=G,G=q}}}u(0,1,!0),u(p,.48+.15*Math.random(),!1);let m=0;const l=1-Math.exp(-2*Math.PI*2300/n),c=Math.exp(-1/(n*.009)),f=Math.exp(-1/(n*.018)),v=Math.round((p-.012)*n);let h=.16,x=.092;for(let b=0;b<s.length;b++)m+=l*(a[d+b]-m),s[b]+=m*h*Math.min(1,b/(.0015*n)),h*=c,b>=v&&(s[b]+=m*x*(b-v)/(.018*n),x*=f);return r}function P2(t,o,e){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);for(let d=0;d<n;d++){const i=d/t.sampleRate;a[d]=(Math.random()*2-1)*Math.pow(1-i/o,3)*.5}for(const d of e){const i=Math.floor((d+s*.0031)*t.sampleRate);i<n&&(a[i]+=.6*(1-d/o))}}return r}class N4{constructor(o){Se(this,"ctx",null);Se(this,"master");Se(this,"dry");Se(this,"wetIn");Se(this,"wetOut");Se(this,"passageSend");Se(this,"courtSend");Se(this,"noise");Se(this,"pink");Se(this,"tiles",[]);Se(this,"lastTile",0);Se(this,"cicadas",[]);Se(this,"pools");Se(this,"poolGain");Se(this,"poolPanner");Se(this,"outside");Se(this,"nextSong",0);Se(this,"nextVoice",0);Se(this,"birds");Se(this,"whistle");Se(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=S2(e,3),this.pink=S2(e,6,!0),this.tiles=Array.from({length:6},(d,i)=>F4(e,this.noise,i));const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const s=e.createConvolver();s.buffer=P2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=P2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(s).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,r=3,s=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=s,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const r=o.createGain();r.gain.value=.016;const s=o.createOscillator();s.frequency.value=.07;const a=o.createGain();a.gain.value=.009,s.connect(a).connect(r.gain),s.start(),e.connect(n).connect(r).connect(this.outside)}for(const[e,n,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const s=o.createBiquadFilter();s.type="lowpass",s.frequency.value=750,s.Q.value=-3;const a=o.createGain();a.gain.value=.037;const d=o.createOscillator();d.frequency.value=1/n;const i=o.createGain();i.gain.value=.022,d.connect(i).connect(a.gain);const p=o.createGain();p.gain.value=420,d.connect(p).connect(s.frequency),d.start(),this.loop(this.pink,r).connect(s).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const s=o.createGain();s.gain.value=300,r.connect(s).connect(n.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const r of o)n.every(s=>Math.hypot(s.x-r.x,s.z-r.z)>12)&&n.push(r);for(const r of n.slice(0,7)){const s=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const d=e.createGain();d.gain.value=0;const i=e.createOscillator();i.type="square",i.frequency.value=55+Math.random()*60;const p=e.createGain();p.gain.value=.5,i.connect(p).connect(d.gain),i.start();const u=e.createGain();u.gain.value=0;const m=this.panner(r.x,3.5,r.z,2.5,1.4);s.connect(a).connect(d).connect(u).connect(m),m.connect(this.dry),m.connect(this.wetIn),this.cicadas.push({g:u,p:m,x:r.x,z:r.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const s=this.birds.filter(m=>{const l=Math.hypot(o-m.x,e-m.z);return l>5&&l<17}),a=s[Math.floor(Math.random()*s.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const d=this.panner(a.x,4.4,a.z,8,.65);d.connect(this.outside);const i=.91+Math.random()*.18;let p=n.currentTime+.04;const u=(m,l,c,f,v)=>{const h=n.createOscillator();h.setPeriodicWave(this.whistle);const x=m*(.9+Math.random()*.2);h.frequency.setValueAtTime(l*i,p),h.frequency.exponentialRampToValueAtTime(c*i,p+x*.32),h.frequency.exponentialRampToValueAtTime(f*i,p+x*.86),h.frequency.exponentialRampToValueAtTime(f*i*.92,p+x);const b=n.createGain();b.gain.setValueAtTime(0,p);const M=v*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(M,p+.012),b.gain.exponentialRampToValueAtTime(M*.65,p+x*.62),b.gain.linearRampToValueAtTime(0,p+x),h.connect(b).connect(d),h.start(p),h.stop(p+x),p+=x+.008+Math.random()*.014};if(!r)u(.19,1740,2310,2100,.021),u(.1,2040,1790,1590,.016),p+=.08+Math.random()*.12,u(.13,1470,1690,2590,.019),Math.random()<.7&&u(.15,2610,2490,1780,.014);else{u(.095,2980,3550,2460,.012),p+=.1;const m=3+Math.floor(Math.random()*4);for(let l=0;l<m;l++){const c=3420-l*95;u(.062,c,c*1.15,c*.75,.012-l*.001)}}this.nextSong=p+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const r=this.ctx,s=r.currentTime,a=r.createBufferSource(),d=r.createGain(),i=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);if(o==="tile"){const l=1+Math.floor(Math.random()*(this.tiles.length-1));this.lastTile=(this.lastTile+l)%this.tiles.length,a.buffer=this.tiles[this.lastTile],a.playbackRate.value=.97+Math.random()*.06,d.gain.value=.54*i,a.connect(d).connect(this.dry),d.connect(this.wetIn),a.start(s);return}a.buffer=this.noise;const p=r.createBiquadFilter(),u=r.createBiquadFilter();let m=.06;switch(o){case"glaze":p.type="bandpass",p.frequency.value=3200,p.Q.value=1.5,m=.09;break;case"pebble":p.type="bandpass",p.frequency.value=2200,p.Q.value=.6,m=.12;break;case"rubber":p.type="lowpass",p.frequency.value=320,p.Q.value=.7,m=.08;break;case"deck":p.type="bandpass",p.frequency.value=1500,p.Q.value=1,m=.05;break;default:p.type="bandpass",p.frequency.value=2400,p.Q.value=1.1,m=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,d.gain.setValueAtTime(0,s),d.gain.linearRampToValueAtTime(.32*i,s+.004),d.gain.exponentialRampToValueAtTime(.001,s+m),a.playbackRate.value=.94+Math.random()*.12,a.connect(p).connect(u).connect(d),d.connect(this.dry),d.connect(this.wetIn),a.start(s,Math.random()*2,m+.02),o==="pebble")for(let l=1;l<3;l++){const c=r.createBufferSource();c.buffer=this.noise;const f=r.createGain();f.gain.setValueAtTime(0,s+l*.025),f.gain.linearRampToValueAtTime(.12*i,s+l*.025+.003),f.gain.exponentialRampToValueAtTime(.001,s+l*.025+.04),c.connect(p),c.connect(f).connect(this.dry),c.start(s+l*.025,Math.random()*2,.05)}}update(o,e,n,r,s,a){if(!this.ctx)return;const d=this.ctx,i=d.listener,p=d.currentTime;i.positionX&&(i.positionX.setTargetAtTime(o,p,.05),i.positionY.setTargetAtTime(e,p,.05),i.positionZ.setTargetAtTime(n,p,.05),i.forwardX.setTargetAtTime(Math.sin(r),p,.05),i.forwardY.value=0,i.forwardZ.setTargetAtTime(-Math.cos(r),p,.05),i.upX.value=0,i.upY.value=1,i.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*s,p,.3),this.courtSend.gain.setTargetAtTime(.25*(1-s),p,.3),this.cicadas.forEach((l,c)=>{const f=Math.max(0,Math.sin(a*(.09+c*.013)+c*2.1));l.g.gain.setTargetAtTime(.019*f*f*(1-.6*s),p,.5)});let u=1/0,m;for(const l of this.pools){const c=Math.hypot(o-l.x,n-l.z);c<u&&(u=c,m=l)}m&&(this.poolPanner.positionX.value=m.x,this.poolPanner.positionZ.value=m.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-u/14),p,.4),this.outside.gain.setTargetAtTime(1-s*.59,p,.32),this.enabled&&p>=this.nextSong&&this.song(o,n)}}const $h=s0([-100.46,74.56],[45.08,-26.42]),Tn=(t,o)=>pt($h,t,o),p6=(t,o)=>ve($h,t,o),V4={x0:-125,x1:-46,z0:38,z1:154};function La(t,o,e,n,r,s,a){const[d,i]=Tn(n,r);return{id:t,label:o,photo:"IMG_"+e,x:d,z:i,yaw:s,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Uh=[La("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),La("E2A","Eva · pool gate",2504,.045,0,239.6,-12),La("E2B","Eva · bench",2727,38.4,0,235,-20),La("E2C","Teodoro · inland",2493,0,40,329.6,-15),La("E2D","Eva · paving",2732,18.8,0,218,-45),La("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[kr,A2]=G2.find(t=>t.id==="jorge").points,B4=s0([kr[0],kr[1]],[A2[0]-kr[0],A2[1]-kr[1]]),I1=(t,o)=>pt(B4,t,o),$4={x0:-140,x1:-15,z0:100,z1:198};function Ra(t,o,e,n,r,s,a,d){const[i,p]=I1(n,r);return{id:t,label:o,photo:"IMG_"+e,x:i,z:p,yaw:s,pitch:a,fov:62,note:d}}const Oh=[Ra("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ra("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ra("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ra("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ra("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ra("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],U4=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),O4=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],H4={x0:-130,x1:49,z0:90,z1:245},Hh=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...O4,...U4],lc=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:_t(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Y4(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?lc[0]:lc.find(e=>e.id===o)??null}function g1(t,o,e,n,r,s,a=s+.3){const d=s0(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:d,strip:s,mouth:a,length:ve(d,...n)[0],cross:ve(d,...r)[0]}}const Yh=[g1("elena",Tn(-24.5,0),"eva",Tn(-13,0),Tn(-16.9,0),.5),g1("elena",Tn(56,0),"eva",Tn(47,0),Tn(51.4,0),.36),g1("eva",Tn(0,76),"jorge",I1(93.415,-2),[-60.1,142.8],.34),g1("jorge",I1(39,0),"coast",I1(39,6),I1(39,2.4),4),g1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],I2=.7,X4=.4;function Z4(t,o,e){return Yh.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[r,s]=ve(n.frame,o,e);return Math.abs(s)>n.strip?!1:t===n.a?r>=0&&r<=n.cross+I2:r>=n.cross-I2&&r<=n.length})}function K4(t,o,e){for(const n of Yh){if(t!==n.a&&t!==n.b)continue;const[r,s]=ve(n.frame,o,e);if(r<0||r>n.length||Math.abs(s)>n.mouth)continue;const a=t===n.a?1:-1;if((r-n.cross)*a<X4)continue;const d=Math.max(-n.strip+.05,Math.min(n.strip-.05,s));return{to:a>0?n.b:n.a,spot:pt(n.frame,r,d),back:pt(n.frame,n.cross-a*.8,d)}}return null}const[zr,Sr]=yd.points,Pr=s0([(zr[0]+Sr[0])/2,(zr[1]+Sr[1])/2],[Sr[1]-zr[1],zr[0]-Sr[0]]);function J4(t,o,e,n){if(t!=="coast")return null;const[r,s]=ve(Pr,o,e),a=Math.sin(n)*Pr.ax-Math.cos(n)*Pr.az;return Math.abs(r)>.75||Math.abs(s)>.6||a*-Math.sign(r)<.6?null:pt(Pr,-Math.sign(r)*1.1,0)}const j0=t=>document.getElementById(t);function v1(t,o){j0("loader-bar").style.width=Math.round(t*100)+"%",j0("loader-text").textContent=o}function Vi(t){const o=j0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",j0("loader").hidden=!0}const Q4=()=>new Promise(t=>requestAnimationFrame(()=>t()));function t6(t,o){if(os(Oo[1],t,o)||os(Oo[2],t,o))return"Calle Elena · covered walkway";if(os(Oo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>v0.x0&&t<v0.x1&&o>v0.z0&&o<v0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(C0(t,o,Qa)||C0(t,o,t1))return"Main car park · provisional";if(t>-92&&N1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const r of ms){const s=kn(r,t,o).d;s<n&&(n=s,e=r.name)}return e}const Es={elena:{views:[...Qi,...lc],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:Uh,bounds:V4,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Oh,bounds:$4,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:Hh,bounds:H4,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function e6(){var je;Qd(),t3();const t=N3(),o=(je=t.cam)==null?void 0:je.toUpperCase();let e=["eva","jorge","coast"].find(wt=>Es[wt].views.some($t=>$t.id===o))??"elena";const n=()=>Es[e].views[0];Pf();{const wt=new URLSearchParams(location.search);wt.get("el")&&(Ha.el=Number(wt.get("el"))),wt.get("az")&&(Ha.az=Number(wt.get("az")))}p1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=j0("view"),s=new t2(t.time?{time:t.time}:{});t.quality?s.value.quality=t.quality:p1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(s.value.quality=t2.defaultQuality(!0)),(t.cam||!t.hud)&&(s.value.flashlight=!1);let a;try{a=new i5(r,()=>s.value)}catch(wt){Vi("WebGL 2 is required. "+wt.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){Vi("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const d=a.renderer,i=new Yi,p=new Ud(62,16/9,.05,400);i.add(p),v1(.05,"Lighting the sky");const u=new m5(d);i.add(u.dome);const m=new Od(16777215,1);m.castShadow=!0,i.add(m,m.target),a.sun=m;const l=new Hd(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),p.add(l,l.target);let c=n().shafts??1,f=n().warm??0;const v={x0:-203,x1:-137,z0:-4,z1:47};let h=!1,x=0;a.viewEV=n().ev??0;let b=Nl(s.value.time);const M=()=>Es[e].bounds??(h?v:[void 0,h3,d3][x]),S=()=>{Af(m,b.dir,Rn[s.value.quality].shadowSize,M()),d.shadowMap.needsUpdate=!0},k=()=>x>0&&s.value.time==="golden"?.85:f,z=()=>{h0.uSkyWarm.value=k(),b=Nl(s.value.time),m.color.copy(b.colour),m.intensity=h0.uSunIntensity.value,a.sunColor.copy(b.colour).multiplyScalar(h0.uSunIntensity.value/7),a.shaftGain=(s.value.time==="golden"?3.45:1)*c,a.flare=s.value.time==="midday"?.5:1,S(),u.refreshEnvironment(i);const wt=Math.max(.1,Math.sin(b.sun.elevation*Math.PI/180)),$t=h0.uSunIntensity.value*Math.pow(wt,.6)*.42*(1+.9*h0.uSkyWarm.value);h0.uGroundBounce.value.setRGB(b.colour.r*.4*$t,b.colour.g*.26*$t,b.colour.b*.17*$t)},g=Rn[s.value.quality];a.setQuality(g);const w=()=>Math.min(window.devicePixelRatio||1,2),P=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],A=()=>{const[wt,$t]=P();a.fit(wt,$t,t.w?1:w()),p.aspect=wt/$t,p.fov=wt<$t?78:62,p.updateProjectionMatrix()};A(),z(),v1(.15,"Building "+Es[e].name),await Q4();const j={elena:async()=>{var de;const wt=If().catch(Ce=>(console.warn("Miguel banana unavailable",Ce),null)),$t=await W4(i,(Ce,c0)=>v1(.15+.7*Ce,c0),Rn[s.value.quality]),Jt=await wt;return Jt&&((de=$t.group.getObjectByName("W1"))==null||de.add(Jt)),$t},eva:async()=>(await jc(async()=>{const{buildEva:wt}=await import("./index-BBUdLcCL.js");return{buildEva:wt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(i),jorge:async()=>(await jc(async()=>{const{buildJorge:wt}=await import("./index-CZrqb5fM.js");return{buildJorge:wt}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(i),coast:async()=>(await jc(async()=>{const{buildCoast:wt}=await import("./index-C0MPcIBf.js");return{buildCoast:wt}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(i)},I={},_=async wt=>{const $t=I[wt];if($t)return $t;const Jt=await j[wt](),de=Jt.walkable;return Jt.walkable=(Ce,c0)=>de(Ce,c0)||Z4(wt,Ce,c0),I[wt]=Jt};let G=await _(e);a.setAirBoxes(G.airs),d.shadowMap.needsUpdate=!0;const T=new C4({walkable:(wt,$t)=>G.walkable(wt,$t),groundY:(wt,$t)=>G.groundY(wt,$t),slide:(wt,$t)=>{var Jt;return(Jt=G.slide)==null?void 0:Jt.call(G,wt,$t)}});function R(wt=!1){var x0;const $t=e==="elena"&&(x>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),Jt=x===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,de=$t?Jt?2:1:0,Ce=h?3:0,c0=e==="elena"&&!$t&&T.x>-195-Ce&&T.x<-143+Ce&&T.z>1-Ce&&T.z<37+Ce;(de!==x||c0!==h)&&(h=c0,x=de,h0.uSkyWarm.value!==k()?z():S()),(x0=G.sections)!=null&&x0.update(T.x,T.z,wt)&&(d.shadowMap.needsUpdate=!0)}const q=new N4(G.emitters);q.setEnabled(s.value.sound);let W=Es[e].bounds?Es[e].views.find(wt=>wt.id===o):F3(t.cam)??Y4(t.cam)??null;const C=(wt,$t=!0)=>{T.teleport(wt.x,wt.z,wt.yaw,wt.pitch,wt.y),R(!0);const Jt=wt.time??"golden";$t&&(a.viewEV=wt.ev??0);const de=wt.sunEl??NaN,Ce=wt.sunAz??NaN;$t&&(f=wt.warm??0);const c0=$t?k():h0.uSkyWarm.value,x0=!(Object.is(Nn.el,de)&&Object.is(Nn.az,Ce))||c0!==h0.uSkyWarm.value;if(h0.uSkyWarm.value=c0,$t&&(c=wt.shafts??1,a.shaftGain=(s.value.time==="golden"?3.45:1)*c,Nn.el=de,Nn.az=Ce),$t&&(!t.time&&s.value.time!==Jt||x0)){t.time||(s.value.time=Jt),z();const Oe=document.getElementById("s-time");Oe&&(Oe.value=Jt)}if(a.glareWorld=null,a.glareAmt=0,$t&&wt.glare){T.apply(p,0,0),p.updateMatrixWorld();const Pe=new rt(wt.glare[0]*2-1,wt.glare[1]*2-1,.5).unproject(p).sub(p.position).normalize();a.glareWorld=p.position.clone().addScaledVector(Pe,11),a.glareAmt=wt.glare[2]}const Qe=j0("compare");Qe.src="photos-ref/"+wt.photo+".jpg"};C(W??n(),!!W);const F=e3(location.search),B=!!F&&G.walkable(F[0],F[1]);B&&(T.teleport(...F),a.glareWorld=null,a.glareAmt=0,R(!0));for(const wt of document.querySelectorAll(".to-base")){const $t=()=>{wt.href=_l(T,(W==null?void 0:W.id)??null)};for(const Jt of["pointerdown","contextmenu","focus","click"])wt.addEventListener(Jt,$t)}T.apply(p,0,0),v1(.92,"Compiling shaders"),await d.compileAsync(i,p),v1(1,"Ready"),j0("loader").hidden=!0;let V=t.autostart||!t.hud?"play":"title",H=!!W&&(!t.hud||t.autostart)&&!t.hud;const X=new Set,ht={move:new D0,run:!1,crouch:!1,lookDX:0,lookDY:0};let bt=!1,Dt=!1;const Pt={id:-1,x:0,y:0,cx:0,cy:0},Nt={id:-1,x:0,y:0};let Wt=!1,Ht=0,fe=0;const qt=.0022,he=j0("hud"),be=j0("panel"),ae=j0("title"),Ut=wt=>{const $t=j0("toast");$t.textContent=wt,$t.classList.add("show"),clearTimeout(Ut.h),Ut.h=window.setTimeout(()=>$t.classList.remove("show"),1800)};let Ge;const ie=wt=>{V=wt,Ge==null||Ge.setEnabled(wt==="play"&&t.hud),ae.hidden=wt!=="title",he.hidden=wt==="title"||!t.hud,be.hidden=wt!=="pause",wt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};ie(V),F&&!B&&Ut("You can't stand at that spot in Afterlight yet");const oe=()=>{V==="play"&&s.value.sound&&q.start()};window.addEventListener("click",oe),window.addEventListener("pointerdown",oe),window.addEventListener("touchend",oe,{passive:!0});const Ie=()=>{if(!(p1||!t.hud))try{const wt=r.requestPointerLock();wt&&typeof wt.catch=="function"&&wt.catch(()=>{})}catch{}};j0("explore").addEventListener("click",()=>{H=!1,ie("play"),Ie()});const De=()=>ie("pause");j0("title-gear").addEventListener("click",De),j0("btn-pause").addEventListener("click",De),j0("panel-close").addEventListener("click",()=>ie(ae.hidden||V!=="title"?"play":"title")),j0("btn-resume").addEventListener("click",()=>{ie("play"),Ie()}),j0("btn-restart").addEventListener("click",()=>{C(n()),ie("play"),Ie(),Ut(Es[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&V==="play"&&!p1&&!(Ge!=null&&Ge.isBusy())&&ie("pause")}),r.addEventListener("click",()=>{V==="play"&&!document.pointerLockElement&&Ie()}),window.addEventListener("keydown",wt=>{var $t,Jt;Ge!=null&&Ge.isBusy()||(wt.repeat||oe(),X.add(wt.code),wt.code==="Escape"&&(V==="pause"?(ie("play"),Ie()):V==="play"&&ie("pause")),V==="play"&&(wt.code==="KeyF"&&!wt.shiftKey&&(s.set("flashlight",!s.value.flashlight),Ut(s.value.flashlight?"Torch on":"Torch off")),wt.code==="KeyF"&&wt.shiftKey&&((Jt=($t=document.documentElement).requestFullscreen)==null||Jt.call($t)),wt.code==="KeyG"&&(s.set("bounce",!s.value.bounce),Ut(s.value.bounce?"Bounced light on":"Bounced light off")),wt.code==="KeyC"&&(bt=!bt),wt.code==="KeyP"&&se()))}),window.addEventListener("keyup",wt=>X.delete(wt.code)),window.addEventListener("blur",()=>X.clear()),document.addEventListener("mousemove",wt=>{V==="play"&&(document.pointerLockElement===r?(ht.lookDX+=wt.movementX*qt,ht.lookDY+=wt.movementY*qt):Wt&&(ht.lookDX+=(wt.clientX-Ht)*qt*1.4,ht.lookDY+=(wt.clientY-fe)*qt*1.4,Ht=wt.clientX,fe=wt.clientY))}),r.addEventListener("mousedown",wt=>{Wt=!0,Ht=wt.clientX,fe=wt.clientY}),window.addEventListener("mouseup",()=>Wt=!1);const we=j0("stick"),re=we.querySelector("i");we.addEventListener("touchstart",wt=>{const $t=wt.changedTouches[0],Jt=we.getBoundingClientRect();Pt.id=$t.identifier,Pt.cx=Jt.left+Jt.width/2,Pt.cy=Jt.top+Jt.height/2,Pt.x=($t.clientX-Pt.cx)/(Jt.width/2),Pt.y=($t.clientY-Pt.cy)/(Jt.height/2),wt.preventDefault()},{passive:!1});const Qt=wt=>{for(const $t of Array.from(wt.changedTouches))if($t.identifier===Pt.id){const Jt=we.getBoundingClientRect();let de=($t.clientX-Pt.cx)/(Jt.width/2),Ce=($t.clientY-Pt.cy)/(Jt.height/2);const c0=Math.hypot(de,Ce);c0>1&&(de/=c0,Ce/=c0),Pt.x=de,Pt.y=Ce,re.style.transform="translate("+de*34+"px,"+Ce*34+"px)"}else $t.identifier===Nt.id&&(ht.lookDX+=($t.clientX-Nt.x)*.0048,ht.lookDY+=($t.clientY-Nt.y)*.0048,Nt.x=$t.clientX,Nt.y=$t.clientY);wt.preventDefault()},et=wt=>{for(const $t of Array.from(wt.changedTouches))$t.identifier===Pt.id&&(Pt.id=-1,Pt.x=Pt.y=0,re.style.transform=""),$t.identifier===Nt.id&&(Nt.id=-1)};r.addEventListener("touchstart",wt=>{if(V!=="play")return;const $t=wt.changedTouches[0];Nt.id<0&&(Nt.id=$t.identifier,Nt.x=$t.clientX,Nt.y=$t.clientY),wt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Qt,{passive:!1}),window.addEventListener("touchend",et),window.addEventListener("touchcancel",et),j0("btn-crouch").addEventListener("click",()=>bt=!bt),j0("btn-run").addEventListener("click",()=>{Dt=!Dt,j0("btn-run").classList.toggle("on",Dt)}),j0("btn-torch").addEventListener("click",()=>s.set("flashlight",!s.value.flashlight));const zt=[["exposure",wt=>(wt>=0?"+":"")+wt.toFixed(1)+" EV"],["bodycam",wt=>Math.round(wt*100)+"%"],["motion",wt=>Math.round(wt*100)+"%"],["sharpness",wt=>Math.round(wt*100)+"%"]];for(const[wt,$t]of zt){const Jt=j0("s-"+wt),de=j0("o-"+wt);Jt.value=String(s.value[wt]),de.textContent=$t(Number(Jt.value)),Jt.addEventListener("input",()=>{s.set(wt,Number(Jt.value)),de.textContent=$t(Number(Jt.value))})}const mt=j0("s-quality"),Et=()=>mt.querySelectorAll("button").forEach(wt=>wt.classList.toggle("on",wt.dataset.q===s.value.quality));Et(),mt.querySelectorAll("button").forEach(wt=>wt.addEventListener("click",()=>{const $t=wt.dataset.q;s.set("quality",$t),a.setQuality(Rn[$t]),A(),z(),Et(),Ut(Rn[$t].label)}));const Rt=j0("s-time");Rt.value=s.value.time,Rt.addEventListener("change",()=>{s.set("time",Rt.value),z()});const Lt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[wt,$t]of Lt){const Jt=j0(wt);Jt.checked=!!s.value[$t],Jt.addEventListener("change",()=>s.set($t,Jt.checked))}s.on((wt,$t)=>{for(const[Jt,de]of Lt)de===$t&&(j0(Jt).checked=!!wt[de]);$t==="sound"&&(q.setEnabled(wt.sound),wt.sound&&q.start())});const Bt=j0("photo-views");for(const wt of[...Qi,...lc,...Hh,...Oh,...Uh]){const $t=document.createElement("button");$t.innerHTML="<b>"+wt.id+"</b>"+wt.label,$t.title=wt.note+" ("+wt.photo+")",$t.addEventListener("click",()=>{ie("play"),Ie();const Jt=Object.keys(Es).find(de=>Es[de].views.includes(wt));Jt===e?C(wt):Me(Jt,()=>C(wt))}),Bt.appendChild($t)}const Xt=j0("t-compare");Xt.addEventListener("change",()=>j0("compare").hidden=!Xt.checked);const se=()=>{a.render(i,p,{time:performance.now()/1e3,dt:1/60});const wt=r.toDataURL("image/jpeg",.92),$t=document.createElement("a"),Jt=new Date,de=Ce=>String(Ce).padStart(2,"0");$t.download="villacana-"+Jt.getFullYear()+"-"+de(Jt.getMonth()+1)+"-"+de(Jt.getDate())+"T"+de(Jt.getHours())+"-"+de(Jt.getMinutes())+"-"+de(Jt.getSeconds())+".jpg",$t.href=wt,$t.click(),Ut("Still saved")};j0("btn-save").addEventListener("click",se),t.hud&&(Ge=Kd({source:"afterlight",scene:i,camera:p,canvas:r,ignoreObject:u.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(o3(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(_l(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:()=>{X.clear(),Wt=!1,Pt.id=Nt.id=-1,Pt.x=Pt.y=0},draw:()=>a.render(i,p,{time:performance.now()/1e3,dt:1/60}),onBusyChange:wt=>{wt&&document.pointerLockElement&&document.exitPointerLock()}}),Ge.setEnabled(V==="play")),window.addEventListener("resize",A);const ce=j0("veil");let te=!1,me=0;const pe=wt=>new Promise($t=>setTimeout($t,wt)),Ye=async(wt,$t)=>{if(!te){te=!0,me=performance.now(),ce.textContent=wt,ce.classList.add("on");try{await pe(200),await $t()}finally{te=!1,ce.classList.remove("on")}}},Me=(wt,$t,Jt)=>Ye(I[wt]?"":"Opening "+Es[wt].name,async()=>{let de;try{const Ce=!I[wt];de=await _(wt),Ce&&q.add(de.emitters)}catch(Ce){console.warn("Could not open "+wt,Ce),Jt==null||Jt(),Ut("Could not open "+Es[wt].name+". Check your connection");return}i.remove(G.group),i.add(de.group),G=de,e=wt,W=n(),h=!1,x=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(G.airs),z(),$t(),R(!0),T.apply(p,0,0),await d.compileAsync(i,p),d.shadowMap.needsUpdate=!0}),Kt=(wt,$t)=>T.teleport(wt,$t,T.yaw*180/Math.PI,T.pitch*180/Math.PI),Le=()=>{if(te)return;const wt=K4(e,T.x,T.z);if(wt){Me(wt.to,()=>Kt(...wt.spot),()=>Kt(...wt.back));return}const $t=J4(e,T.x,T.z,T.yaw);$t&&Ye("",()=>Kt(...$t))};let Je=performance.now(),Ze=0,g0=0,ee=0,xe=0,Te="",ze=0;const We={camera:p,pipeline:a,scene:i,store:s,player:T,frames:0,fps:0,openPanel:De,goHero:C,updateSections:R,get world(){return G},get region(){return e},get moving(){return te},builds:()=>I};window.__pilot=We;const _e=wt=>{const $t=Math.min(.1,(wt-Je)/1e3);if(Je=wt,te&&ce.classList.contains("on")&&wt-me>200){requestAnimationFrame(_e);return}const Jt=wt/1e3;h0.uTime.value=Jt;const de=s.value;if(h0.uBounce.value+=((de.bounce?1:0)-h0.uBounce.value)*Math.min(1,$t*6),l.intensity=de.flashlight?14:0,te)T.speed=0;else if(V==="play"&&!H){const Ce=c0=>X.has(c0)?1:0;ht.move.set(Ce("KeyD")-Ce("KeyA")+Pt.x,Ce("KeyW")+Ce("ArrowUp")-Ce("KeyS")-Ce("ArrowDown")-Pt.y),ht.lookDX+=(Ce("ArrowRight")-Ce("ArrowLeft"))*$t*1.8,ht.run=X.has("ShiftLeft")||X.has("ShiftRight")||Dt||Math.hypot(Pt.x,Pt.y)>.95,ht.crouch=bt,T.update($t,ht,de.motion),Le()}else V==="title"&&(ht.lookDX=Math.sin(Jt*.15)*6e-4,ht.lookDY=0,ht.move.set(0,0),T.update($t,ht,de.motion));if(ht.lookDX=0,ht.lookDY=0,T.apply(p,H?0:de.motion,Jt),R(),u.follow(p),q.update(p.position.x,p.position.y,p.position.z,T.yaw,G.coverAt(T.x,T.z),Jt),V==="play"&&t.hud){const Ce=Es[e].place??t6(T.x,T.z);Ce!==Te&&(Te=Ce,ze=Jt,j0("place").textContent=Ce),j0("place").style.opacity=Jt-ze<3.5?"1":"0"}G.motes.group.visible=de.shafts,G.motes.bind(m,a.height/(2*Math.tan(p.fov*Math.PI/360))),a.render(i,p,{time:Jt,dt:$t}),Ze++,xe++,ee+=$t,ee>1&&(g0=xe/ee,xe=0,ee=0),We.frames=Ze,We.fps=Math.round(g0),requestAnimationFrame(_e)};T.onStep=wt=>q.step(G.surfaceAt(T.x,T.z),wt,ht.crouch),requestAnimationFrame(_e)}e6().catch(t=>Vi(String(t&&t.message?t.message:t)));export{He as M,$h as a,D4 as b,B4 as c,I1 as d,eh as e,_4 as f,S4 as g,p6 as l,Yt as m,vc as p,Zt as r,q0 as x};
