const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Chtc4oPe.js","./materials-DPM7PZj-.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BOP7ItLt.js","./middle_pool-CVzC9WeP.js","./geom-nXPzhRTs.js","./materials-BFER1D4z.js","./slice-buildings-Q7fJu743.js","./main-pool-lawn-CkFlwMXK.js","./silvia-paving-R_2R8Rv3.js","./notes-tool-lqU9YZ_X.js","./notes-export-BFSnyJ-K.js","./play-notes-store-C9-3gUoS.js","./notes-tool-C438SVc1.css","./catalog-DbRJHL2V.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-CggRRd6q.js","./index-BWsy_4-t.js","./ground_plan_main_pool-C-axVUsf.js","./dali_car_park_details-D97tIVtr.js"])))=>i.map(i=>d[i]);
var id=Object.defineProperty;var ld=(t,o,e)=>o in t?id(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var Se=(t,o,e)=>ld(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{N as Bi,O as I0,P as a0,Q as pt,R as me,S as Yo,T as _1,U as I2,s as hd,V as R0,W as gs,X as wn,Y as xo,K as Za,Z as dd,$ as ya,a0 as mo,a1 as H1,a2 as qr,a3 as fd,a4 as pd,a5 as $i,a6 as Vo,a7 as On,m as Na,a8 as Zs,a9 as Ui,n as io,aa as _2,ab as no,ac as w1,ad as O0,ae as ud,af as md,ag as zt,ah as Ma,ai as ds,aj as wo,ak as Oi,al as Tc,am as G1,an as vi,ao as rn,ap as G2,aq as on,ar as E2,as as gd,at as T2,au as wi,av as vd,aw as wd,ax as Wr,ay as xd,az as xi,aA as Lr,aB as sn,t as bd,_ as jc}from"./middle_pool-CVzC9WeP.js";import{C as ue,V as ls,a as it,D as yd,R as Hi,H as hc,B as uo,F as G0,O as Md,S as Yi,M as c0,b as Xi,W as j2,L as F1,c as q0,d as X0,U as bi,A as kd,e as zd,f as Sd,N as Pd,g as Ad,P as Id,h as _d,i as Gd,I as ks,j as Ed,k as Td,l as jd,m as Dd,n as Xn,o as D2,p as q2,q as qd,r as Wd,s as jo,G as Io,t as Y1,u as Ve,v as kl,w as Zi,x as Js,Q as _s,y as hn,z as Ld,E as Rd,J as Ki,K as Lo,T as En,X as Rr,Y as Ms,Z as Cr,_ as dc,$ as Cd,a0 as zl,a1 as Fr,a2 as da,a3 as Qo,a4 as Fd,a5 as W2,a6 as Sl,a7 as Mn,a8 as Pl,a9 as un,aa as L2,ab as Nd,ac as Vd,ad as Bd,ae as $d,af as Ud,ag as Od}from"./materials-DPM7PZj-.js";import{c as ko,d as cn,a as es,b as fc,t as Hd,e as va,p as Yd,f as Dc,g as Ln,l as Al,h as Xd,i as Ar,m as Zd}from"./notes-tool-lqU9YZ_X.js";import{a as Kd}from"./asset-DmZE65Zp.js";import{b as Jd}from"./play-notes-store-C9-3gUoS.js";import{m as Qd,r as t3,b as Il,a as e3}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-BFSnyJ-K.js";const ns={axis:Bi.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},T0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:I0.end,stoneFrom:I0.across[0]}},_l={along:8*T0.ramp.pitch-T0.gate,across:2*T0.ramp.pitch-(T0.ramp.crossPhase+1.5*T0.ramp.pitch)},he=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Gl,apron:qc,lane:Wc}=ns,R2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Gl.along.map(he)}));
  vec2 d = p - vec2(${Gl.origin.map(he)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${he(ns.crossing)};
  pitch = apron ? ${he(qc.pitch)} : ${he(Wc.pitch)};
  edge = (apron ? ${he(qc.edge)} : ${he(Wc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${he(ns.slot)} : ${he(ns.crossing)}),
              w.y + (apron ? ${he(qc.crossPhase)} : ${he(Wc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${he(ns.slot)}) < ${he(ns.slotHalfBand)}
      || abs(w.x-${he(ns.crossing)}) < ${he(ns.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:El,ramp:o3,porch:Tl}=T0,s3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${he(El.phase)},0.);
  vec2 landing = (p + vec2(${he(_l.along)},${he(_l.across)}))
                  * (${he(El.pitch)}/${he(o3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${he(Tl.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${he(Tl.insert)}) return clay;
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
`,fa=a0(ns.axis.origin,ns.axis.along),xs=(t,o)=>me(fa,t,o),P0=(t,o)=>pt(fa,t,o),C2=30,n3=a0(ko.foot,[ko.toward[0]-ko.foot[0],ko.toward[1]-ko.foot[1]]),Ji=t=>pt(n3,C2,-t),uc=xs(...Ji(0))[0],Ka=[[2,.85],[6.4,.95],[ns.slot,.57],[ns.crossing,.57],[uc,.6]];function Va(t){for(let o=1;o<Ka.length;o++){const[e,n]=Ka[o-1],[r,s]=Ka[o];if(t<=r)return n+(s-n)*Math.max(0,(t-e)/(r-e))}return .6}function a3(t,o){const[e,n]=xs(t,o);return e>=2&&e<uc&&Math.abs(n)<1.15?Va(e):void 0}function r3(t,o){const[e,n]=xs(t,o);return e>=2.2&&e<uc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function yi(t,o){const[e,n]=xs(t,o);return e<25.6&&Math.abs(n)<2.3}function c3(t,o){const[e,n]=xs(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function i3(t,o){const[e,n]=xs(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function ts(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const Rn={x:-170.47,z:63.99,turn:-45,soil:.6};function F2(){const t=Bi.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const N2=-.54,us=t=>t+N2,Ro={x0:-125,x1:36,z0:-86,z1:103},l3={x0:-124,x1:-14,z0:-84,z1:52},h3={x0:-56,x1:36,z0:4,z1:104},[Nr,E1]=Yo.wall.points,x1=Math.hypot(E1[0]-Nr[0],E1[1]-Nr[1]),is=a0(E1,[E1[0]-Nr[0],E1[1]-Nr[1]]);function co(t,o){return pt(is,t,-o)}function N1(t,o){const[e,n]=me(is,t,o);return[e,-n]}const Lc=_1.frame.origin,jl=_1.frame.toward,Hn=a0(Lc,[jl[0]-Lc[0],jl[1]-Lc[1]]);function mn(t,o){return pt(Hn,t,o)}function d3(t,o){return me(Hn,t,o)}const mc=t=>{const o=I2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Ja=I2.mainParkingRing,Vr=mc("picasso"),V1=mc("picasso-beach-lane"),Nn=mc("picasso-access"),Br=mc("bolivia"),T1=V1[0],$r=V1[V1.length-1],Ba=Math.hypot($r[0]-T1[0],$r[1]-T1[1]),$a=a0(T1,[$r[0]-T1[0],$r[1]-T1[1]]);function Ns(t,o){return pt($a,t,-o)}function V2(t,o){const[e,n]=me($a,t,o);return[e,-n]}const Qa=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Us=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],Ur=Yo.island.centre,B2=Yo.island.radius,Dl=Math.atan2(-Hn.cz,-Hn.cx),ql=Math.atan2(-is.az,-is.ax),[Rc,Wl]=Yo.centreRow.points,Mi=a0(Rc,[Wl[0]-Rc[0],Wl[1]-Rc[1]]),f3=Math.atan2(Mi.az,Mi.ax),[Cc,Ll]=Yo.southRow.points,p3=a0(Cc,[Ll[0]-Cc[0],Ll[1]-Cc[1]]),$2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=mn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Dl,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=mn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Dl,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,r]=pt(Mi,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:r,angle:f3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:ql,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:ql,length:3.9,width:1.72,height:1.46,seed:.78}],B1=cn.centreRowPalms.items.map(t=>t.at),u3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],m3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],g3=es.parterre.corners,ki=wn.mouth.bollard;function _t(t,o){let e=hd(t,o)+N2;const[n,r]=xs(t,o);if(n>=122&&n<=130&&Math.abs(r)<=4){const s=xo((128-n)/5,0,1);e=e+(-.27-e)*s*xo((4-Math.abs(r))/1.5,0,1)}return e}function v3(t,o){const[e,n]=xs(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Ro.x0&&t<=Ro.x1&&o>=Ro.z0&&o<=Ro.z1&&(R0(t,o,Ja)||R0(t,o,Qa)||R0(t,o,Us)||gs(t,o,Nn)<=5.5||gs(t,o,Vr)<=7.5||gs(t,o,V1)<=6.5||gs(t,o,Br)<=6))}function w3(t,o){if(!v3(t,o))return;let e=_t(t,o);const[n,r]=N1(t,o);if(n>=-.8&&n<=27){const d=n>=2&&n<=10.2?-2.4:0,l=n>=14?2.6:1.65;r>=d&&r<=l&&(e+=.12*xo((27-n)/2.2,0,1))}const[s,a]=V2(t,o);if(s>=0&&s<=Ba&&a>=-2.95&&a<=-1.65&&(e+=.12),R0(t,o,Us)){const[,d]=me(p3,t,o);if(d>=1.95&&d<=3.25)e+=.28*xo((d-1.95)/1.3,0,1);else if(d>3.25){const l=xo((d-3.25)/2.4,0,1);e+=.28*(1-l)+.02*l}}return e}function x3(t,o,e=.28){for(const n of $2){const r=t-n.x,s=o-n.z,a=Math.cos(n.angle),d=Math.sin(n.angle),l=r*a+s*d,m=-r*d+s*a;if(Math.abs(l)<n.length*.5+e&&Math.abs(m)<n.width*.5+e)return!0}return!1}function b3(t,o){if(t<Ro.x0||t>Ro.x1||o<Ro.z0||o>Ro.z1)return!1;let e=!1;const[n,r]=xs(t,o);n>=122.3&&n<=141.5&&Math.abs(r)<(n<134?.68:1.55)&&(e=!0),!e&&gs(t,o,Nn)<=.85&&(e=!0),!e&&(R0(t,o,Ja)||R0(t,o,Qa))&&(e=!0),!e&&R0(t,o,Us)&&(e=!0),!e&&(gs(t,o,Br)<=2.3||gs(t,o,Vr)<=2.75)&&(e=!0);const[s,a]=V2(t,o);if(!e&&s>=-1.5&&s<=Ba+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[d,l]=N1(t,o);if(d>=-x1-.25&&d<=.35&&Math.abs(l)<.45)return!1;const[m,g]=d3(t,o);if(!(m>=74.7&&m<=78.3)&&m>=.5&&m<=105.5&&Math.abs(g-3.2)<.42||Math.hypot(t-Ur[0],o-Ur[1])<B2+.35)return!1;for(const[c,i]of B1)if(Math.hypot(t-c,o-i)<.85)return!1;if(R0(t,o,u3)||R0(t,o,m3)||R0(t,o,g3)||x3(t,o))return!1;for(const[c,i]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-c,v=o-i,h=f*is.ax+v*is.az,x=-f*is.az+v*is.ax;if(Math.abs(h)<.78+.28&&Math.abs(x)<.56+.28)return!1}return!(Math.hypot(t-ki[0],o-ki[1])<.48)}const j1=93.6,b1=j1-fc.end,z0=-.27,y1=-fc.across[0],la=fc.risers.map(t=>j1-t),Ua=71.7,t1=123;function Ra(t,o){return o<y1?z0*la.filter(e=>t>e).length/la.length:z0*xo((t-b1)/fc.end,0,1)}function y3(t,o){const[e,n]=xs(t,o);return e>=Ua&&e<=t1&&Math.abs(n)<=.95?Ra(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?z0:w3(t,o)}function M3(t,o){const[e,n]=xs(t,o);return e>=64&&e<=t1+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||b3(t,o)}function Fc(t,o){const[e,n]=P0(t,o);return{x:e,z:n}}const k3=[[26,-.45,1.5],[29.7,-.45,1.5]],Tn=a0(Za.center,Za.forward),gn=(t,o)=>pt(Tn,t,o),U2=(t,o)=>me(Tn,t,o),{beds:z3,openings:S3,doorway:Nc,paving:zi}=dd,Si=[...zi.sections,...k3],e1=Si.slice(1).flatMap(([t,o,e],n)=>{const[r,s,a]=Si[n];return r<t?[{a:r,b:t,l:s,r:o,t:a,s:e}]:[]});function Rl(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=U2(t,o),r=.23;if(e<-7.6||e>Si.at(-1)[0]-r)return!1;if(e<.35)return Math.abs(n)<Za.opening/2-r;const s=e1.find(d=>e<=d.b),a=(e-s.a)/(s.b-s.a);return n>s.l+(s.r-s.l)*a+r&&n<s.t+(s.s-s.t)*a-r}const O2=S3.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],r=e[1]-o[1],s=a0(o,[n,r]);return{...t,frame:s,mid:Math.hypot(n,r)*t.at}}),bo=a0([...T0.origin],[...T0.along]),fo=T0.end,M1=[0,10,18,20.78,22.212226,23.61,29.5,fo],hs=t=>-.88552083*Math.max(0,(t-29.5)/(fo-29.5)),Ks=(t,o=0)=>pt(bo,t,o+hs(t)),Vc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(T0.gate-T0.ramp.end)/13.2];function L0(t){const o=Math.max(1,M1.findIndex(e=>e>=t));return Vc[o-1]+(Vc[o]-Vc[o-1])*(t-M1[o-1])/(M1[o]-M1[o-1])}function gc(t,o){const[e,n]=me(bo,t,o);return[e,n-hs(e)]}function P3(t,o){const[e,n]=gc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=fo&&Math.abs(n)<=1)return L0(e)}function A3(t,o){const[e,n]=gc(t,o);if(!(e<-.5||e>fo||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>fo-.45?.61:.77)}const I3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([r,s])=>pt(bo,r,s)));function _3(t,o){const[e,n]=me(bo,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const G3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,r])=>{const[s,a]=Ks(Number(o));return{id:"W2-"+t,label:String(r),photo:"IMG_"+t,x:s,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),E3=[{s:11.45,c:-2.34,y:2.29,nx:-bo.ax,nz:-bo.az},{s:26.68,c:1.04,y:2.03,nx:-bo.cx,nz:-bo.cz}].map(({s:t,c:o,y:e,nx:n,nz:r})=>{const[s,a]=pt(bo,t,o);return{x:s,y:e,z:a,nx:n,nz:r,w:.69,text:"CALLE EVA"}}),k1={x0:-186,x1:-117,z0:10,z1:126},T3={x0:-250,x1:-100,z0:-20,z1:140},j3=36.4552,D3=-5.05,[q3,W3]=gn(-1.45,0),[L3,R3]=gn(12,.14),Qi=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-153.77,z:38.905,yaw:325,pitch:-8,fov:67,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...G3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Fc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Fc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Fc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:q3,z:W3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:L3,z:R3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function C3(t){if(!t)return null;const o=t.toUpperCase();return Qi.find(e=>e.id===o)??null}const Wn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ar={grain:.019,halo:.032,fringe:0,distort:.103},Cl={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function F3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=r=>{const s=t.get(r);return s?Number(s):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Wn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const p1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function rr(){const t=new yd(new Uint16Array(4),1,1,1);return t.format=Hi,t.type=hc,t.needsUpdate=!0,t}const l0={uMaterialReview:{value:!1},uTime:{value:0},uSunDir:{value:new it(0,1,0)},uSunColor:{value:new ue(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ue(.8,.6,.4)},uSkyZenith:{value:new ue(.1,.2,.4)},uSkyMid:{value:new ue(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ue(1,.5,.2)},uSkyGround:{value:new ue(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:rr()},uProbeB:{value:rr()},uProbeC:{value:rr()},uProbeD:{value:rr()},uProbeOrigin:{value:new it(0,0,0)},uProbeSize:{value:new it(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ls(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ls(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ls(0,0,-100,1))},uGroundBounce:{value:new ue(.25,.14,.08)},uSkyWarm:{value:0}},tl=new uo;tl.setAttribute("position",new G0([-1,-1,0,3,-1,0,-1,3,0],3));tl.setAttribute("uv",new G0([0,0,2,0,0,2],2));const N3="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",l1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,V3=new Md(-1,1,1,-1,0,1),H2=new Yi,el=new c0(tl,void 0);el.frustumCulled=!1;H2.add(el);function Ds(t,o,e={}){return new Xi({vertexShader:N3,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function qs(t,o,e){el.material=o,t.setRenderTarget(e),t.render(H2,V3)}function Qs(t,o,e={}){return new j2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:hc,format:Hi,minFilter:F1,magFilter:F1,depthBuffer:!1,generateMipmaps:!1,...e})}const B3=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${l1}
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
}`,$3=`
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
}`;class U3{constructor(o,e){Se(this,"rt");Se(this,"tmp");Se(this,"gtao");Se(this,"blur");Se(this,"frame",0);this.rt=Qs(o,e,{type:bi}),this.tmp=Qs(o,e,{type:bi}),this.gtao=Ds(B3,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new X0},uProj:{value:new X0},uRes:{value:new q0(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ds($3,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new q0(1/o,1/e)},uProjInv:{value:new X0}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,r){const s=this.gtao.uniforms;s.tDepth.value=n,s.tG.value=r,s.uProjInv.value.copy(e.projectionMatrixInverse),s.uProj.value.copy(e.projectionMatrix),s.uFrame.value=this.frame++%16,qs(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),qs(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const O3=`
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
}`,H3=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class Y3{constructor(o,e){Se(this,"down",[]);Se(this,"up",[]);Se(this,"downMat");Se(this,"upMat");Se(this,"levels",5);this.downMat=Ds(O3,{tSrc:{value:null},uTexel:{value:new q0},uClamp:{value:40}}),this.upMat=Ds(H3,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new q0},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const r=Math.pow(2,n+1);this.down.push(Qs(o/r,e/r)),this.up.push(Qs(o/r,e/r))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,r){let s=e,a=n,d=r;for(let u=0;u<this.levels;u++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/a,1/d),qs(o,this.downMat,this.down[u]),s=this.down[u].texture,a=this.down[u].width,d=this.down[u].height;let l=this.down[this.levels-1].texture,m=this.down[this.levels-1].width,g=this.down[this.levels-1].height;for(let u=this.levels-1;u>=0;u--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[u].texture,this.upMat.uniforms.uTexel.value.set(1/m,1/g),this.upMat.uniforms.uMix.value=u===this.levels-1?0:.85,qs(o,this.upMat,this.up[u]),l=this.up[u].texture,m=this.up[u].width,g=this.up[u].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const X3=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${l1}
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
}`,Z3=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${l1}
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
}`,K3=`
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
}`;class J3{constructor(o,e){Se(this,"merged");Se(this,"ldr");Se(this,"fxaa");Se(this,"merge");Se(this,"comp");this.merged=Qs(o,e,{generateMipmaps:!0,minFilter:zd}),this.ldr=Qs(o,e,{type:bi}),this.fxaa=Ds(K3,{tSrc:{value:null},uRes:{value:new q0(o,e)}}),this.merge=Ds(X3,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new X0},uShaftRes:{value:new q0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ls(0,0,0,0)},uGRes:{value:new q0(o,e)}}),this.comp=Ds(Z3,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new q0(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ar.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ar.halo},uFringe:{value:ar.fringe},uDistort:{value:ar.distort},uAutoExp:{value:1},uSunUV:{value:new it},uSunCol:{value:new ue},uFlare:{value:1},uGlare:{value:new it},uWarm:l0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,r){this.merge.uniforms.uHazeCol.value.set(o,e,n,r)}mergeInputs(o,e,n,r,s,a,d,l,m,g=!1){const u=this.merge.uniforms;u.tDepth.value=d??null,u.uLocalDaylight.value=!!(g&&d&&(l!=null&&l.isPerspectiveCamera)&&!(l instanceof kd)&&!o.xr.isPresenting),l&&u.uLocalDaylight.value&&u.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(l.matrixWorld).multiply(l.projectionMatrixInverse),l&&(u.uNear.value=l.near,u.uFar.value=l.far),m&&u.uShaftRes.value.copy(m),u.tColor.value=e,u.tG.value=n,u.tAO.value=r,u.tShaft.value=s,u.tSSR.value=a,u.uAO.value=r?1:0,u.uShaft.value=s?1:0,u.uSSR.value=a?1:0,qs(o,this.merge,this.merged)}finish(o,e,n,r,s){const a=this.comp.uniforms;a.uSunUV.value.copy(s.sunUV),a.uSunCol.value.copy(s.sunCol),a.uFlare.value=s.flare,s.glare?a.uGlare.value.copy(s.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=r,a.tG.value=s.gbuf,a.uCourt.value=s.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=s.ev,a.uBodycam.value=s.bodycam,a.uSharp.value=s.sharp,a.uGrain.value=s.grain,a.uTime.value=s.time,a.uTone.value=s.tone,a.uAutoExp.value=s.auto?1:0,qs(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,qs(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const Q3=`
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
}`;class t5{constructor(){Se(this,"a",Qs(1,1));Se(this,"b",Qs(1,1));Se(this,"mat");Se(this,"first",1);this.mat=Ds(Q3,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new q0(1,1)}})}get texture(){return this.a.texture}render(o,e,n,r,s,a){const d=this.mat.uniforms;d.tColor.value=e,d.tG.value=a,d.tPrev.value=this.a.texture,d.uDt.value=Math.min(s,.1),d.uFirst.value=this.first,d.uSize.value.set(n,r),this.first=0,qs(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const so={segments:24,rectangles:8,mats:4,air:4};function o1(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Aa(t){return{value:Array.from({length:t},()=>new ls(0,0,0,0))}}function cr(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function e5(t){const o=cr(t,"section"),e=new Map;let n=0,r=0,s=0;for(const x of o.values()){e.set(x.id,cr(x.lanes,x.id+" lane")),cr(x.rectangles,x.id+" rectangle"),cr(x.mats,x.id+" mat");for(const b of x.lanes){if(b.pts.length<2)throw Error(`Empty lane ${x.id}/${b.id}`);n+=b.pts.length-1}r+=x.rectangles.length,s+=x.mats.length}o1("lane segments",n,so.segments),o1("rectangles",r,so.rectangles),o1("mats",s,so.mats);const a=Aa(so.segments),d=Aa(so.segments),l=Aa(so.rectangles),m=Aa(so.rectangles),g=Aa(so.rectangles),u=Aa(so.mats),c={value:new ls(0,0,0,0)};let i=0,f=0,v=0;for(const x of o.values()){const b=e.get(x.id);for(const y of[...b.keys()].sort()){const k=b.get(y);let z=0;for(let S=1;S<k.pts.length;S++){const[p,M]=k.pts[S-1],[P,A]=k.pts[S],G=Math.hypot(P-p,A-M);if(!(G>0&&Number.isFinite(G)&&k.hw>0))throw Error(`Invalid segment ${x.id}/${y}/${S-1}`);a.value[i].set(p,M,P,A),d.value[i++].set(k.hw,k.front,z,k.kind),z+=G}}for(const y of x.rectangles)l.value[f].set(y.f.ox,y.f.oz,y.f.ax,y.f.az),m.value[f].set(y.a0,y.a1,y.c0,y.c1),g.value[f++].set(y.kind,y.y,0,0);for(const y of x.mats)u.value[v].set(y.x,y.z,y.along,y.angle),c.value.setComponent(v++,y.across)}function h(x,b,y){var z,S;const k=(S=(z=e.get(x))==null?void 0:z.get(b))==null?void 0:S.pts;if(!(k!=null&&k[y])||!k[y+1])throw Error(`Missing paving axis ${x}/${b}/${y}`);return{value:new ls(...k[y],...k[y+1])}}return{segment:h,uniforms:{uLaneA:a,uLaneB:d,uRectA:l,uRectB:m,uRectC:g,uMatA:u,uMatAcross:c}}}const o5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${so.air}]; uniform vec4 uAirB[${so.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${l1}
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
  for (int i = 0; i < ${so.air}; i++) {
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
  for (int i = 0; i < ${so.air}; i++) {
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
}`;class s5{constructor(o,e,n,r){Se(this,"rt");Se(this,"mat");Se(this,"frame",0);Se(this,"invVP",new X0);o1("shaft air boxes",r.length,so.air),this.rt=Qs(o,e);const s=Array.from({length:so.air},()=>new ls),a=Array.from({length:so.air},()=>new ls);r.forEach((d,l)=>{s[l].set(d.cx,d.cz,d.halfLen,d.halfWidth),a[l].set(d.ax,d.az,d.density,d.height)}),this.mat=Ds(o5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new X0},uCam:{value:new it},uSunDir:{value:new it},uSunColor:{value:new ue},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:s},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s,a){const d=r.shadow.map;if(!d)return!1;const l=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),l.tDepth.value=n,l.tShadow.value=d.texture,l.uShadowMat.value.copy(r.shadow.matrix),l.uCam.value.copy(e.position),l.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),l.uSunColor.value.copy(s),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=e.near,l.uFar.value=e.far,l.uGain.value=a,l.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,qs(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const n5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${l1}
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
}`;class a5{constructor(o,e,n){Se(this,"rt");Se(this,"mat");Se(this,"frame",0);this.rt=Qs(o,e),this.mat=Ds(n5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new X0},uProjInv:{value:new X0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=r,a.tG.value=s,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,qs(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}function r5(){return Ds(`
    ${l1}
    varying vec2 vUv;
    uniform sampler2D tSurface, tNormal, tDepth, tAO;
    uniform bool clay, hasAO;
    void main(){
      float depth = texture2D(tDepth,vUv).r;
      vec4 g = texture2D(tNormal,vUv);
      vec3 n = octDec(g.xy);
      vec3 color = texture2D(tSurface,vUv).rgb;
      if(clay){
        float key = max(0., dot(n,normalize(vec3(-.55,.8,.45))));
        float fill = .12 + .14 * (n.y*.5+.5);
        float ao = hasAO ? texture2D(tAO,vUv).r : 1.;
        color = vec3(1.,.975,.94) * (fill + .48*key + .13*g.a) * mix(.45,1.,ao);
      }
      if(depth >= 1.) color = vec3(.57,.65,.71);
      gl_FragColor = vec4(pow(clamp(color,0.,1.),vec3(1./2.2)),1.);
    }`,{tSurface:{value:null},tNormal:{value:null},tDepth:{value:null},tAO:{value:null},clay:{value:!1},hasAO:{value:!1}})}const c5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class i5{constructor(o,e){Se(this,"renderer");Se(this,"sceneRT");Se(this,"width",2);Se(this,"height",2);Se(this,"preset",Wn.balanced);Se(this,"caps");Se(this,"ao",null);Se(this,"shafts",null);Se(this,"ssr",null);Se(this,"bloom");Se(this,"exposure",new t5);Se(this,"comp");Se(this,"debugMat",Ds(c5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Se(this,"airs",[]);Se(this,"sun",null);Se(this,"sunColor",new ue(1,1,1));Se(this,"shaftGain",1);Se(this,"flare",1);Se(this,"glareWorld",null);Se(this,"glareAmt",0);Se(this,"glareV",new it);Se(this,"hazeDensity",.03);Se(this,"hazeScale",1.1);Se(this,"preRender",[]);Se(this,"view","finished");Se(this,"inspection",r5());Se(this,"debug",null);Se(this,"fixedExposure",null);Se(this,"viewEV",0);Se(this,"sunUV",new it);Se(this,"sunTmp",new it);Se(this,"camera",null);Se(this,"shaftResV",new q0(1,1));this.settings=e;const n=new Sd({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Pd,n.outputColorSpace=Ad,n.shadowMap.enabled=!0,n.shadowMap.type=Id,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const r=n.getContext(),s=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:s,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const o=l0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,r=1){let s=o*n,a=e*n;const d=this.preset.maxPixels,l=Math.min(1,Math.sqrt(d/(s*a)))*r;s=Math.max(2,Math.round(s*l)),a=Math.max(2,Math.round(a*l)),!(s===this.width&&a===this.height&&this.sceneRT)&&(this.width=s,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(s,a,!1),this.build())}build(){var m,g,u,c;const o=this.width,e=this.height,n=this.preset,r=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=r,(m=this.sceneRT)==null||m.dispose();const s=new _d(o,e);s.type=Gd,this.sceneRT=new j2(o,e,{type:hc,format:Hi,count:2,samples:r,minFilter:F1,magFilter:F1,depthBuffer:!0,depthTexture:s,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=i=>[Math.max(2,Math.round(o*i)),Math.max(2,Math.round(e*i))];if((g=this.ao)==null||g.dispose(),this.ao=null,n.gtao!=="off"){const[i,f]=a(n.gtao==="half"?.5:1);this.ao=new U3(i,f)}(u=this.shafts)==null||u.dispose();const[d,l]=a(n.rayScale);if(this.shafts=new s5(d,l,n.steps,this.airs),(c=this.ssr)==null||c.dispose(),this.ssr=null,n.ssr!=="off"){const[i,f]=a(n.ssr==="half"?.5:1);this.ssr=new a5(i,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new Y3(o,e),this.comp?this.comp.resize(o,e):this.comp=new J3(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const r=this.renderer,s=this.settings();for(const c of this.preRender)c(r,o,e);this.camera=e,l0.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),l0.uMaterialReview.value=this.view==="material";try{r.render(o,e)}finally{l0.uMaterialReview.value=!1}const a=this.sceneRT.depthTexture,d=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let m=null;if(this.ao&&s.ao&&(this.ao.render(r,e,a,l),m=this.ao.rt.texture),this.view!=="finished"){const c=this.inspection.uniforms;c.tSurface.value=d,c.tNormal.value=l,c.tDepth.value=a,c.tAO.value=m,c.hasAO.value=!!m,c.clay.value=this.view==="clay",qs(r,this.inspection,null);return}let g=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(g=this.shafts.rt.texture);let u=null;this.ssr&&s.reflections&&(this.ssr.render(r,e,d,a,l),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,d,l,m,g,u,a,e,this.shaftRes(),this.courtEnabled(s)),this.finishFrom(this.comp.merged.texture,n,s),r.setRenderTarget(null)}finishFrom(o,e,n){const r=this.renderer;if(this.bloom.render(r,o,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const s=this.debugMat.uniforms;let a=o;s.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,s.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,s.uMode.value=2,s.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],s.uMode.value=2,s.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,s.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,s.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,s.uMode.value=2,s.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],s.uMode.value=2,s.uScale.value=.3),s.tSrc.value=a,qs(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const s=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=s.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new it(0,0,-1).applyQuaternion(this.camera.quaternion).dot(s)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const s=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),d=new it(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(d)>0&&Math.abs(s.x)<.95&&Math.abs(s.y)<.95&&this.glareV.set(s.x*.5+.5,s.y*.5+.5,this.glareAmt)}this.comp.finish(r,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,r=this.settings();for(const u of this.preRender)u(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const s=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(n,e,s,d),l=this.ao.rt.texture);let m=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let g=null;return this.ssr&&r.reflections&&(this.ssr.render(n,e,a,s,d),g=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,d,l,m,g,s,e,this.shaftRes(),this.courtEnabled(r)),this.comp.merged.texture}}const Os=Math.PI/180;function l5(t,o,e){const r=t.getTime()/864e5+24405875e-1-2451545,s=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*Os,d=(s+1.915*Math.sin(a)+.02*Math.sin(2*a))*Os,l=(23.439-4e-7*r)*Os,m=Math.asin(Math.sin(l)*Math.sin(d)),g=Math.atan2(Math.cos(l)*Math.sin(d),Math.cos(d)),c=((280.46061837+360.98564736629*r)%360+e)*Os-g,i=o*Os,f=Math.sin(i)*Math.sin(m)+Math.cos(i)*Math.cos(m)*Math.cos(c),v=Math.asin(f),h=Math.atan2(Math.sin(c),Math.cos(c)*Math.sin(i)-Math.tan(m)*Math.cos(i))+Math.PI;return{elevation:v/Os,azimuth:(h/Os%360+360)%360}}function h5(t){const o=t.elevation*Os,e=t.azimuth*Os;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function d5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Os)+.15*Math.pow(o+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),s=Math.max(...r);return[r[0]/s,r[1]/s,r[2]/s]}const f5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Oa={el:NaN,az:NaN},Cn={el:NaN,az:NaN};function Fl(t){const o=f5[t],e=l5(new Date(o.when),j3,D3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Cn.el)&&Number.isFinite(Cn.az)&&(e.elevation=Cn.el,e.azimuth=Cn.az),Number.isFinite(Oa.el)&&(e.elevation=Oa.el),Number.isFinite(Oa.az)&&(e.azimuth=Oa.az);const n=h5(e),r=new it(n[0],n[1],n[2]).normalize(),s=d5(t==="golden"?Math.min(e.elevation,l0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new ue(s[0],s[1],s[2]);return l0.uSunDir.value.copy(r),l0.uSunColor.value.copy(a),l0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),l0.uSkyHorizon.value.setRGB(...o.horizon),l0.uSkyMid.value.setRGB(...o.mid),l0.uSkyZenith.value.setRGB(...o.zenith),l0.uSkyGlow.value.setRGB(...o.glow),l0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:r,colour:a}}const p5=`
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
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Nl=`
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
}`;function Vl(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?Nl:Nl.replace("layout(location = 1) out highp vec4 gNormal;","");return new Xi({vertexShader:u5,fragmentShader:n,defines:e,uniforms:{uSunDir:l0.uSunDir,uSunColor:l0.uSunColor,uSkyHorizon:l0.uSkyHorizon,uSkyMid:l0.uSkyMid,uSkyGain:t?l0.uSkyGain:{value:1},uExpTex:l0.uExpTex,uSkyZenith:l0.uSkyZenith,uSkyGlow:l0.uSkyGlow,uSkyGround:l0.uSkyGround,uSkyWarm:l0.uSkyWarm,uDisc:{value:60}},side:Dd,depthWrite:!1,depthTest:!1,toneMapped:!1})}class m5{constructor(o){Se(this,"dome");Se(this,"cubeRT");Se(this,"cubeCam");Se(this,"capScene",new Yi);Se(this,"pmrem");Se(this,"envRT",null);this.renderer=o;const e=new ks(1,3);this.dome=new c0(e,Vl(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new c0(e,Vl(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Ed(128,{type:hc,generateMipmaps:!1}),this.cubeCam=new Td(.1,10,this.cubeRT),this.pmrem=new jd(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ke{constructor(){Se(this,"pos",[]);Se(this,"nor",[]);Se(this,"uv",[]);Se(this,"idx",[]);Se(this,"seeds",[]);Se(this,"seed",0);Se(this,"extra",{});Se(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,r,s){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,r),this.seeds.push(this.seed);for(const d of Object.keys(this.extra)){const l=this.extraSize[d],m=s&&s[d]?s[d]:new Array(l).fill(0);for(let g=0;g<l;g++)this.extra[d].push(m[g])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,r,s=0,a=0,d){const l=n1(o,e,r),m=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),g=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]),u=this.vertex(o,l,s,a,d),c=this.vertex(e,l,s+m,a,d),i=this.vertex(n,l,s+m,a+g,d),f=this.vertex(r,l,s,a+g,d);this.tri(u,c,i),this.tri(u,i,f)}quadUV(o,e,n,r,s,a,d,l){const m=n1(o,e,r),g=this.vertex(o,m,s[0],s[1]),u=this.vertex(e,m,a[0],a[1]),c=this.vertex(n,m,d[0],d[1]),i=this.vertex(r,m,l[0],l[1]);this.tri(g,u,c),this.tri(g,c,i)}box(o,e,n,r,s,a){this.quad([o,e,a],[r,e,a],[r,s,a],[o,s,a],o,e),this.quad([r,e,n],[o,e,n],[o,s,n],[r,s,n],-r,e),this.quad([r,e,a],[r,e,n],[r,s,n],[r,s,a],a,e),this.quad([o,e,n],[o,e,a],[o,s,a],[o,s,n],-n,e),this.quad([o,s,a],[r,s,a],[r,s,n],[o,s,n],o,-a),this.quad([o,e,n],[r,e,n],[r,e,a],[o,e,a],o,n)}obox(o,e,n,r,s,a,d,l){const m=-r,g=n,u=s/2,c=a/2,i=(y,k)=>[o+n*y+m*k,e+r*y+g*k],f=i(-u,-c),v=i(u,-c),h=i(u,c),x=i(-u,c),b=(y,k)=>this.quad([y[0],d,y[1]],[k[0],d,k[1]],[k[0],l,k[1]],[y[0],l,y[1]],0,d);b(v,f),b(h,v),b(x,h),b(f,x),this.quad([f[0],l,f[1]],[x[0],l,x[1]],[h[0],l,h[1]],[v[0],l,v[1]],0,0)}horizontal(o,e,n=!0,r,s=[]){const a=[...o];for(const c of s)a.push(...c);const d=o.map(c=>new q0(c[0],c[1])),l=s.map(c=>c.map(i=>new q0(i[0],i[1]))),m=Xn.triangulateShape(d,l),g=n?[0,1,0]:[0,-1,0],u=this.vertexCount;for(const c of a){const i=r?r(c[0],c[1]):[c[0],c[1]];this.vertex([c[0],e,c[1]],g,i[0],i[1])}for(const c of m){const i=a[c[0]],f=a[c[1]],v=a[c[2]];(f[0]-i[0])*(v[1]-i[1])-(f[1]-i[1])*(v[0]-i[0])<0===n?this.tri(u+c[0],u+c[1],u+c[2]):this.tri(u+c[0],u+c[2],u+c[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new uo;o.setAttribute("position",new G0(this.pos,3)),o.setAttribute("normal",new G0(this.nor,3)),o.setAttribute("uv",new G0(this.uv,2)),o.setAttribute("aSeed",new G0(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new G0(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new D2(this.idx,1):new q2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function n1(t,o,e){const n=o[0]-t[0],r=o[1]-t[1],s=o[2]-t[2],a=e[0]-t[0],d=e[1]-t[1],l=e[2]-t[2];let m=r*l-s*d,g=s*a-n*l,u=n*d-r*a;const c=Math.hypot(m,g,u)||1;return m/=c,g/=c,u/=c,[m,g,u]}const g5=`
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
uniform bool uMaterialReview;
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
`;function ol(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=mo.awnings.find(i=>i.id===e),r=H1.terraces.find(i=>i.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,a]=t?[...n.wall].reverse():n.wall,d=a[0]-s[0],l=a[1]-s[1],m=Math.hypot(d,l),g=r+n.height+n.drop,u=t||o?n.depth:Math.min(1.85,n.depth),c=g-n.drop*u/n.depth;return{start:`vec2(${s.map(he).join(",")})`,along:`vec2(${he(d/m)},${he(l/m)})`,width:he(m),top:he(g),reach:he(u),lip:he(c)}}const Ia=ol(!0),_a=ol(!1),Hs=ol(!1,!0),w5=`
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
  vec2 start = west ? ${Ia.start} : (porch ? ${Hs.start} : ${_a.start});
  vec2 along = west ? ${Ia.along} : (porch ? ${Hs.along} : ${_a.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${Ia.width} : (porch ? ${Hs.width} : ${_a.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${Ia.top} : (porch ? ${Hs.top} : ${_a.top});
  float lip = west ? ${Ia.lip} : (porch ? ${Hs.lip} : ${_a.lip});
  float reach = west ? ${Ia.reach} : (porch ? ${Hs.reach} : ${_a.reach});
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
      vec2 axis = ${Hs.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${Hs.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${Hs.width},${Hs.width}+.10,along))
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
`;function Be(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new qd({...o,clearcoat:1}):new Wd(o);return e.shadowSide=jo,e.onBeforeCompile=n=>{if(n.uniforms.uMaterialReview=l0.uMaterialReview,n.uniforms.uTime=l0.uTime,n.uniforms.uWind=l0.uWind,n.uniforms.uSunDir=l0.uSunDir,n.uniforms.uSunColor=l0.uSunColor,n.uniforms.uBounce=l0.uBounce,n.uniforms.uProbeOn=l0.uProbeOn,n.uniforms.uProbeA=l0.uProbeA,n.uniforms.uProbeB=l0.uProbeB,n.uniforms.uProbeC=l0.uProbeC,n.uniforms.uProbeD=l0.uProbeD,n.uniforms.uProbeOrigin=l0.uProbeOrigin,n.uniforms.uProbeSize=l0.uProbeSize,n.uniforms.uPcss=l0.uPcss,n.uniforms.uFlash=l0.uFlash,n.uniforms.uCoverA=l0.uCoverA,n.uniforms.uCoverB=l0.uCoverB,n.uniforms.uGroundBounce=l0.uGroundBounce,n.uniforms.uSkyWarm=l0.uSkyWarm,t.uniforms)for(const g of Object.keys(t.uniforms))n.uniforms[g]=t.uniforms[g];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      #endif`);const d=t.key==="bark"?"ELENA_BARK":t.key==="brass"||t.key==="ironBlack"||t.key==="glass"?"ELENA_FITTING":t.key==="elena-grille-shutter"?"ELENA_SHUTTER":r?"ELENA_LIME":t.key==="painted"?"ELENA_JAMB":t.key==="terracotta"?"ELENA_LANDING":t.key==="timberDark"?"ELENA_RAIL":t.key==="fronds"?"ELENA_YUCCA":t.key==="bracts"?"ELENA_FLOWER":t.key==="leaves"||t.key==="foliagecore"?"ELENA_UNDERPLANT":t.key==="ground"||t.key==="elena-corner-drain"?"ELENA_CROSSING":"",m=(t.key==="painted"||t.key==="ground"||t.key==="elena-aggregate"?`#define ELENA_RISE
`:"")+x5;a=a.replace("#include <lights_fragment_maps>",d?`#define ${d}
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
      if (uMaterialReview) outgoingLight = diffuseColor.rgb;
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Ut(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function dn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function w(t,o,e){return o+(e-o)*t()}function i0(t,o,e){const[n,r]=P0(t,o);return new it(n,e,r)}const D0=t=>[t.x,t.y,t.z];function Yt(t,o,e,n,r=n,s=6){const a=e.clone().sub(o).normalize(),d=a.clone().cross(Math.abs(a.y)>.9?new it(1,0,0):new it(0,1,0)).normalize(),l=a.clone().cross(d),m=g=>d.clone().multiplyScalar(Math.cos(g*2*Math.PI/s)).addScaledVector(l,Math.sin(g*2*Math.PI/s));for(let g=0;g<s;g++){const u=m(g),c=m(g+1);if(s>=6&&n>=.01)for(const[i,f,v]of[[o,n,-1],[e,r,1]]){const h=D0(a.clone().multiplyScalar(v)),x=t.vertex(D0(i),h,0,0),b=y=>t.vertex(D0(i.clone().addScaledVector(y,f)),h,y.dot(d)*f,y.dot(l)*f);t.tri(x,b(v>0?u:c),b(v>0?c:u))}t.quad(D0(o.clone().addScaledVector(u,n)),D0(o.clone().addScaledVector(c,n)),D0(e.clone().addScaledVector(c,r)),D0(e.clone().addScaledVector(u,r)))}}const Sn=(t,o,e)=>new it(o*Math.cos(t),e,o*Math.sin(t));function vc(t,o,e,n){function r(l,m,g){e(l,m,.005,.0015,3);const u=t()*.5;for(let c=0;c<11;c++){const i=c*2.4+m.x*.9,f=c%2===0||o>=.75,v=.06+t()*.085,h=.023+t()*.025,x=.035+t()*.086,b=.045+t()*.075,y=u+.18*t();f&&n(l.clone().lerp(m,c/10),i,v,h,x,b,y)}if(g&&t()<.34)for(let c=0;c<6;c++)n(m,c*1.047,.044,.03,.055+t()*.029,.025,g)}function s(l,m,g,u,c=0){for(let i=0;i<8;i++){const f=i*2.4+m,v=l.clone().add(Sn(f,u*.58,g*(.34+t()*.31)));e(l,v,.017,.006,5);for(let h=0;h<5;h++){const x=f+h*.91-1.82,b=v.clone().add(Sn(x,u*(.34+t()*.45),g*(.08+t()*.35)));r(v,b,c)}}}function a(l,m,g,u){e(l,m,.026,.017),e(m,g,.018,.009);for(let c=0;c<8;c++){const i=g.clone().lerp(m,t()**2),f=i.clone().add(Sn(2.4*c,.19+t()*.24,t()*.45-.12));e(i,f,.009,.004,4);for(let v=0;v<4;v++)r(f,f.clone().add(Sn(v*1.57,.12+t()*.15,t()*.43-.22)),u)}}function d(l,m,g){e(l,m,.133,.085,9);for(const u of g)e(m,u,.078,.051,9);for(let u=0;u<13;u++){const c=g[u%g.length],i=c.clone().add(Sn(u*2.4,.23+t()*.23,.04+t()*.2)),f=i.clone().add(Sn(u*2.4+.38,.39+t()*.64,.11+t()*.84));e(c,i,.042,.03),e(i,f,.03,.013);for(let v=0;v<12;v++){const h=f.clone().add(Sn(v*2.4,.52,t()*.83-.31));e(f,h,.014,.004,4);for(let x=0;x<6;x++)r(h,h.clone().add(Sn(x,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:s,tree:d}}const Bl=new it(0,1,0),ir=(t,o,e)=>new it(o*Math.cos(t),e,o*Math.sin(t));function b5(t,o){const e=new Io;e.name="W1-planting";let n=Ut(3090);const r=new Ke,s=new Ke,a=new Ke;function d(h,x,b,y,k,z,S,p=2){const M=ir(x+Math.PI/2,1,0),P=ir(x,b,k);r.seed=S;const A=M.clone().multiplyScalar(8e-4);let G=[h.clone().sub(A),h,h.clone().add(A)];for(let T=1;T<=p;T++){const _=T/p,I=h.clone().addScaledVector(P,_).addScaledVector(Bl,-z*_*_),E=y*(.035+.965*Math.sin(_*Math.PI)**.64),D=I.clone().addScaledVector(Bl,-.24*E),R=[D.clone().addScaledVector(M,-E),I,D.clone().addScaledVector(M,E)];for(let j=0;j<2;j++)r.quadUV(D0(G[j]),D0(R[j]),D0(R[j+1]),D0(G[j+1]),[j/2,(T-1)/p],[j/2,_],[(j+1)/2,_],[(j+1)/2,(T-1)/p]);G=R}}const{climber:l,shrub:m,tree:g}=vc(()=>n(),o,(h,x,b,y,k)=>{if(Yt(s,h,x,Math.max(b,.007),Math.max(y,.0035),k),k===5&&h.y<.69)for(let z=1;z<=6;z++)d(h.clone().lerp(x,z/7),z*2.4+x.z,.118,.052,.095,.064,.29)},(h,x,b,y,k,z,S)=>{const p=S>.7?.93:h.y>1.55?1.57:1.17;d(h,x,b*p,y*p,k,z*p,S)});for(let h=11.82;h<25.6;h+=.245+n()*.1)m(i0(h,-1.31,.678),h,.59+.19*n(),.22);n=Ut(4094428816);for(const[h,x,b]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const y=i0(h,-1.76,.67);for(let k=-2;k<=2;k++){const z=y.clone().lerp(i0(h+k*.38,-1.68,.69+x),.62),S=i0(h+k*.43,-1.73+n()*.14,.67+x+n()*.37);l(y,z,S,b)}}n=Ut(3092);for(let h=-3;h<=3;h++)l(i0(28.25,-1.76,.68),i0(28.25+h*.18,-1.8,1.46),i0(28.25+h*.41,-1.69,1.87+.17*n()),.91);n=Ut(3685289768);for(const h of[19.13,23.93,24.33]){const x=i0(h,-1.4,1.43+n()*.35);Yt(s,i0(h+.09,-1.39,.67),x,.038,.023);for(let b=0;b<23;b++)d(x,b*2.4,.3+n()*.25,.078,.26+n()*.48,.14+b*.04,.735,8)}n=Ut(687629809);const u=i0(7.5,-2.03,2.36);Yt(a,i0(7.26,-1.85,1.37),u,.165,.121,9);for(let h=0;h<17;h++){const x=h*2.4,b=u.clone().add(ir(x,.48,.71-h*.056));Yt(s,u,b,.026,.015);for(let y=-8;y<=8;y++)d(b,x+y*.123,.69-.003*y*y,.047,.75-h*.044,.25+n()*.31,.33+n()*.29,4)}n=Ut(2770714907);for(let h=6.57;h<8.82;h+=.31)m(i0(h,-1.3,1.38),h,.19,.24,.81);n=Ut(724199201);const c=i0(11.84,-1.65,1.31);Yt(a,i0(11.82,-1.54,.684),c,.14,.109,9);for(let h=0;h<19;h++){const x=h*2.4,b=.63+.15*n(),y=.95-.032*h;let k=c;for(let z=1;z<=20;z++){const S=z/20,p=c.clone().add(ir(x,b*S,y*S-.38*S*S));if(Yt(s,k,p,.009,.007,3),z>=3)for(const M of[-1,1])d(p,x+M*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);k=p}}n=Ut(1164211280);for(const h of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])m(i0(h,-1.53,.68),h,(h<14?1.51:.91)+.39*n(),.35,h<13?.81:.91);n=Ut(3090);for(const h of[12.03,12.57,13.07,13.62,14.07])m(i0(h,-1.43,.68),h,1.39+n()*.38,.29);n=Ut(1925033327);const i=i0(13.43,2.26,2.57);g(i0(13.75,2.33,0),i,[i0(13.04,2.37,3.15),i0(13.79,2.13,2.96),i0(13.39,1.76,3.34)]);const f=Be({key:"W1-garden",translucency:!0,surface:`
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
}`});f.side=jo;const v=new c0(r.build(),f);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,e.add(v);for(const[h,x,b]of[["W1-bark",s,t.bark],["W1-palmBark",a,t.palmBark]]){const y=new c0(x.build(),b);y.name=h,y.castShadow=y.receiveShadow=!0,e.add(y)}return e.userData.dispose=()=>{e.removeFromParent();for(const h of e.children)h instanceof c0&&h.geometry.dispose();f.dispose()},e}const Or=a0(P0(0,0),[22.77,45.73]),pa=(t,o=0)=>pt(Or,t,-o);function jn(t,o){const[e,n]=me(Or,t,o);return[e,-n]}const Dn=t=>.85-.04*xo((t-2)/42,0,1),kn=[1.35,2.8],a1=kn[0]-.38,Hr=t=>{const o=xo((1.56-t)/.56,0,1);return kn[0]-(kn[0]-a1)*o*o},Y2=(t,o)=>L0(t)-.39*xo((o-1)/4.3,0,1);function y5(t,o){const[e,n]=jn(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[r,s]=gc(t,o);if(r>=Hr(s)&&r<=kn[1]&&s>=1&&s<=5.3)return Y2(r,s);if(r<=0&&Math.abs(s)<=1)return Dn(e)}if(n<=1.85||xs(t,o)[0]<=2&&e<2)return Dn(e)}}function M5(t,o){const[e,n]=jn(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,d]=xs(t,o);return a<2.35&&Math.abs(d)<.77}if(e<44)return!1;const[r,s]=gc(t,o);return r<=.05&&Math.abs(s)<.76||r>Hr(s)+.2&&r<kn[1]-.2&&s>.65&&s<5.05}const xn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],k5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],sl=t=>pd.find(o=>o.id===t),H0=sl("north-pool-gateway-patio"),fn=sl("north-pool-gateway-planter"),Vn=sl("north-pool-gateway-west-bed"),yo=H0.rise,$l=H0.face.thickness,Bc=t=>(t.face.height??t.rise)+t.face.coping.height,X1=qr.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,z1=t=>Vo(t.outline)>0?1:-1,Z1=(t,o)=>$i(t,o),as=fd(H0)[0],To=a0(as.foot,as.up),As={r:.14,across:as.width/2+.14,front:-.06,back:as.run+.05},D1=H0.insetSteps[0],An=Z1(H0,D1.edge),Vs={...D1,run:(D1.risers-1)*D1.tread,width:An.length},Ir=a0([(An.a[0]+An.b[0])/2-An.n[0]*Vs.run,(An.a[1]+An.b[1])/2-An.n[1]*Vs.run],An.n);function X2(t){const o=[];let e=-2;for(const n of[...t.planting.edges].sort((r,s)=>r-s)){const r=Z1(t,n);n!==e+1&&o.push([r.a]),o[o.length-1].push(r.b),e=n}return o}function q1(t,o){const e=n=>{const[r,s]=t[n],[a,d]=t[n+1],l=Math.hypot(a-r,d-s);return[-(d-s)/l,(a-r)/l]};return t.map(([n,r],s)=>{const a=e(Math.max(0,s-1)),d=e(Math.min(t.length-2,s)),l=[a[0]+d[0],a[1]+d[1]],m=o*2/Math.max(l[0]**2+l[1]**2,.8);return[n+l[0]*m,r+l[1]*m]})}const z5=X2(H0).map(t=>{const{inset:o,depth:e}=H0.planting,n=z1(H0),r=.1,s=(m,g)=>{const u=Math.hypot(g[0]-m[0],g[1]-m[1]);return[m[0]+(g[0]-m[0])*r/u,m[1]+(g[1]-m[1])*r/u]},a=t[t.length-1];Math.hypot(a[0]-Vn.outline[0][0],a[1]-Vn.outline[0][1])<.002&&(t=[...t,Vn.outline[1]]);const d=t.length,l=[s(t[0],t[1]),...t.slice(1,-1),s(t[d-1],t[d-2])];return[...q1(l,n*(o-e/2)),...q1(l,n*(o+e/2)).reverse()]}),Pi=mo.furniture.filter(t=>t.id.startsWith("station-"));mo.climbers.find(t=>t.id==="gateway-patio-climber");const Yr=.14,Ha={length:1.8,width:.9},S5=mo.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),Ai=Hd.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=xn.find(a=>a.id===t.building).ring,e=o[t.edge],n=o[(t.edge+1)%o.length],r=a0(e,[n[0]-e[0],n[1]-e[1]]),s=Math.hypot(n[0]-e[0],n[1]-e[1]);return{p:e,q:n,frame:r,length:s,windows:t.parts.map(a=>({at:a.along,width:a.width??.95})),door:S5.find(a=>{const[d,l]=me(r,...a.at);return Math.abs(l)<.1&&d>0&&d<s})}}),Ii=xn.find(t=>t.id==="6265201UF1366N_part1").ring,[,W1,$1]=Ii,lr=a0(W1,[$1[0]-W1[0],$1[1]-W1[1]]),P5={frame:lr,width:me(lr,...$1)[0],depth:(me(lr,...Ii[5])[1]+me(lr,...Ii[6])[1])/2},Z2=(t,o)=>Math.hypot(t[0]-W1[0],t[1]-W1[1])<.001&&Math.hypot(o[0]-$1[0],o[1]-$1[1])<.001,A5=H0.edges.flatMap((t,o)=>t.kind==="house"?[Z1(H0,o)]:[]),K2=(t,o)=>Z2(t,o)||A5.some(e=>On(...t,...e.a,...e.b)<.05&&On(...o,...e.a,...e.b)<.05),hr=[...H0.outline,...fn.outline,...Vn.outline,...X1].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),nl=(t,o)=>t>hr[0]-.5&&t<hr[2]+.5&&o>hr[1]-.5&&o<hr[3]+.5,Ul=Math.min(...X1.map(t=>t[0]))-.3,I5=(t,o)=>nl(t,o)&&(R0(t,o,H0.outline)||R0(t,o,fn.outline)||R0(t,o,Vn.outline)||R0(t,o,X1)),J2=(t,o)=>{const[e,n]=me(Ir,t,o);return e>=0&&e<Vs.run&&Math.abs(n)<=Vs.width/2?e:void 0};function _5(t,o){if(!nl(t,o))return;const e=J2(t,o);if(e!==void 0)return yo*(Math.floor(e/Vs.tread)+1)/Vs.risers;if(!R0(t,o,H0.outline))return;const[n,r]=me(To,t,o);if(n>=0&&n<as.run&&Math.abs(r)<=as.width/2)return as.riser*(Math.floor(n/as.stair.tread+1e-9)+1);for(const{frame:s,door:a}of Ai)if(a!=null&&a.step){const[d,l]=me(s,t,o),[m]=me(s,...a.at);if(l>-.36-Yr&&Math.abs(d-m)<a.width/2+.1)return yo+a.step}return yo}const qn=.2,G5=H0.edges.flatMap((t,o)=>{if(t.open||o===H0.openings[0].edge||o===D1.edge)return[];const{a:e,b:n,n:r}=Z1(H0,o),s=t.kind==="house"?0:$l/2;return[{a:[e[0]+r[0]*s,e[1]+r[1]*s],b:[n[0]+r[0]*s,n[1]+r[1]*s],r:(t.kind==="house"?.14+Yr:$l/2)+qn}]}),E5={a:pt(To,As.front+As.r,As.across),b:pt(To,As.back,As.across),r:As.r+qn},T5=[...G5,E5],$c=(t,o,e,n)=>R0(t,o,e)||e.some((r,s)=>On(t,o,...r,...e[(s+1)%e.length])<n);function j5(t,o){if(!nl(t,o))return;const e=R0(t,o,H0.outline)||J2(t,o)!==void 0;if($c(t,o,Vn.outline,qn)||$c(t,o,fn.outline,qn)||T5.some(n=>On(t,o,...n.a,...n.b)<n.r))return!1;if(!e)return D5(t,o)?!0:void 0;if(z5.some(n=>$c(t,o,n,qn-.05)))return!1;for(const n of Pi){const[r,s]=me(a0(n.at,Q2(n.turn??0)),t,o);if(n.kind==="dining-set"){if(Math.abs(r)<Ha.length/2+.1+qn&&Math.abs(s)<Ha.width/2+.6+qn)return!1}else if(Math.hypot(r,s)<.28+qn)return!1}return!0}const Q2=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],Ol=Z1(fn,35),D5=(t,o)=>R0(t,o,X1)&&On(t,o,...Ol.a,...Ol.b)>1.2,ln=.5,aa=6.19;function q5(t,o){const e=[],n=([E,D],R)=>[E,R,D],r=(E,D,R)=>n(pt(t,E,D),R),s=(E,D,R)=>n(pt(o,E,D),R),a=Zs.steps.width/2,d=Zs.steps.risers[0],l=Zs.steps.end,m=Na.planter.ring,g=m.reduce((E,D,R)=>D[1]>m[E][1]?R:E,0),u=m.slice(g+1).map(E=>n(E,0)),c=u[0],i=u[u.length-1],f=r(d,-a,0),v=r(l,-a,ln),h=r(aa,-a,ln),x=r(aa,a,ln),b=s(I0.end,I0.across[1],ln),y=s(I0.end,1.05,ln),k=[-139.4,ln,99.8],z=[-141.1,0,99.8],S=r(aa+1.6,-a,0),p=(E,D,R,j)=>e.push([E,D,R],[E,R,j]);p(f,v,k,i);for(let E=1;E<u.length;E++)e.push([u[E],k,u[E-1]]);e.push([c,k,y]),p(v,h,z,k),e.push([h,S,z],[z,y,k]);const M=n(Ks(fo,-1),L0(fo)),P=34.18,A=n(Ks(P,-1),L0(P)),G=n(Ks(P,-1.45),0);e.push([z,M,y],[z,G,M],[M,G,A]),p(c,y,b,s(.62,I0.across[1],0));const T=r(l,a,ln),_=r(aa,1.6,0);p(v,T,x,h),p(h,x,r(aa+1.6,a,0),S),p(T,x,_,r(d,a,0)),e.push([x,_,r(aa+1.6,a,0)]);const I=e.map(([E,D,R])=>{const j=D[0]-E[0],q=D[2]-E[2],C=R[0]-E[0],F=R[2]-E[2],N=j*F-q*C,$=D[1]-E[1],V=R[1]-E[1],Y=(q*V-$*F)/N,H=($*C-j*V)/N,dt=Math.hypot(Y,1,H),yt=[Y/dt,1/dt,H/dt];return{a:E,b:D,c:R,dx:j,dz:q,ex:C,ez:F,det:N,normal:yt}});return{height(E,D){if(!(E<-146||E>-135||D<87||D>102))for(const{a:R,b:j,c:q,dx:C,dz:F,ex:N,ez:$,det:V}of I){const Y=((E-R[0])*$-(D-R[2])*N)/V,H=((D-R[2])*C-(E-R[0])*F)/V;if(Y>=-1e-8&&H>=-1e-8&&Y+H<=1+1e-8)return(1-Y-H)*R[1]+Y*j[1]+H*q[1]}},draw(E){for(const{a:D,b:R,c:j,det:q,normal:C}of I){const F=N=>E.vertex(N,C,N[0],N[2]);E.tri(F(D),F(q<0?R:j),F(q<0?j:R))}}}}const W5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],L5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],al=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],R5=k5;function Hl(t){const[o,e,n,r]=Ui(t);return(s,a,d=0)=>{if(s<o-d||s>n+d||a<e-d||a>r+d)return!1;if(R0(s,a,t))return!0;if(d>0){for(let l=0,m=t.length-1;l<t.length;m=l++)if(On(s,a,...t[m],...t[l])<d)return!0}return!1}}function th(t){const o=t.water,e=Xn.area(o.map(([r,s])=>new q0(r,s)));if(!Number.isFinite(e)||!e||o.some(([r,s],a)=>{const[d,l]=o[(a+1)%o.length],[m,g]=o[(a+2)%o.length];return d===r&&l===s||m===r&&g===s}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:Hl(n),apron:Hl(t.deck)}}const bn=th({id:"north",centre:[-176.66,20.09],water:R5,deck:W5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),wc=th({id:"middle",centre:[-128.57,91.95],water:L5,deck:al,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),C5=bn.wet,F5=wc.wet;function Xr(t,o){return bn.apron(t,o)||wc.apron(t,o)}function eh(t){function o(n,r){t.beginPath();for(const[s,a]of n)t.lineTo(s,a);t.closePath(),t.fillStyle=r,t.fill()}function e(n,r){t.strokeStyle=r,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function N5(t,{deck:o,water:e}){t.save();const{draw:n,edge:r}=eh(t);n(o,"#00ff00"),r(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let s=0;s<8;s++)r(.72+s*.03,"#00000e");t.restore()}let Uc;const oh=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function sh(){if(Uc)return Uc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:r}=eh(o);for(const[a,d,l,m]of[[0,-189,8,bn],[1024,-141,80,wc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-d*e,-l*e),o.lineJoin="round",!a){const g=qr.surfaces.find(u=>u.id==="north-pool-lawn");n(g.outline,"#004000");for(const u of qr.surfaces)if(u.finish==="crazy-paving"){u.outline&&n(u.outline,"#400000");for(const c of u.lines??[]){o.beginPath();for(const[i,f]of c)o.lineTo(i,f);r(u.width,"#400000")}}}N5(o,m),o.restore()}const s=new Y1(t);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=F1,Uc=s,s}const[Oc,Yl]=io.gateway.points,S1=a0(io.lane.from,[io.lane.to[0]-io.lane.from[0],io.lane.to[1]-io.lane.from[1]]),L1=a0(Oc,[Yl[0]-Oc[0],Yl[1]-Oc[1]]),nh=-me(L1,S1.ox,S1.oz)[1]/(L1.cx*S1.ax+L1.cz*S1.az),qe=a0(pt(S1,nh,0),[L1.cx,L1.cz]),m0=a0(ko.foot,[ko.toward[0]-ko.foot[0],ko.toward[1]-ko.foot[1]]),y0=.6,Fo=ko.end,Oo=ko.risers,{foot:Hc,toward:Xl}=Zs.steps,K1=a0(Hc,[Xl[0]-Hc[0],Xl[1]-Hc[1]]),vo=a0(ya.axis.origin,ya.axis.along),Zr={id:"elena-south",name:"Calle Elena (south)",pts:_2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},vs=a0(I0.foot,[I0.toward[0]-I0.foot[0],I0.toward[1]-I0.foot[1]]),ah=q5(K1,vs),rl=15.8,s1=[-154.45,99.4],Kr=pt(vs,rl,0),J0=a0(s1,[Kr[0]-s1[0],Kr[1]-s1[1]]),rs=Math.hypot(Kr[0]-s1[0],Kr[1]-s1[1]),rh={id:"eva-west",name:"Calle Eva",pts:[Zr.pts[Zr.pts.length-1],I0.foot,pt(vs,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},ch={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],s1],hw:.85,front:2.3,walk:[0,99],kind:2},ms=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[io.lane.from,io.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Zr,ch,rh],Pe=a0(no.frame.origin,no.frame.along),fs=no.frame.length,r0=no.frame.halfWidth,He=no.level.rise,vn=He+2.65,Ps=.087,U1=.94,ka=.94,r1=no.doors.map(t=>{const o=Math.max(t.along,no.level.rampLength+ka+.26+t.width/2),e=t.width/2+.26+ka/2;return{...t,along:o,bays:[o-e,o+e]}});function _i(t,o,e=0){return Math.abs(o)<=r0+U1-e&&r1.some(n=>n.side*o>0&&n.bays.some(r=>Math.abs(r-t)<ka/2-e))}const dr=w1.points.map(([t,o])=>me(Pe,t,o)),Q0={a0:fs,a1:(dr[0][0]+dr[1][0])/2,hw:Math.abs(dr[0][1]-dr[1][1])/2},V5={a0:-1.6},zo={a0:Q0.a1,a1:Q0.a1+5,hw:1.7,path:.95},po=a0([-170.75,68.45],[.3,.954]),Ss=1.15,cs=7.4,W0=1.45,Ts=y0+2.85,Gi=[-176.66,20.09],Ei=[-128.57,91.95],B5=-.16,g0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Uo=[{id:"walk-apron",f:Pe,a0:V5.a0,a1:.02,c0:-r0,c1:r0,kind:1,y:0},{id:"walkway",f:Pe,a0:0,a1:fs,c0:-r0,c1:r0,kind:2,y:He},{id:"walk-court",f:Pe,a0:Q0.a0,a1:Q0.a1,c0:-Q0.hw,c1:Q0.hw,kind:2,y:He},{id:"miguel",f:po,a0:0,a1:cs,c0:-W0,c1:W0,kind:2,y:y0},{id:"junction",f:a0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:Pe,a0:zo.a0,a1:zo.a1-.5,c0:-.95,c1:zo.path,kind:1,y:He},{id:"miguel-return",f:J0,a0:-.25,a1:rs,c0:-1.27,c1:1.27,kind:2,y:y0}];function $5(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:r}=no.level;return o>e[0]?Math.min(1,t/n)*He:He*r.filter(s=>t>=s).length/r.length}function U5(t,o){return t<0?0:t>=I0.end?.5+(y0-.5)*Math.min(1,(t-I0.end)/(rl-I0.end)):o>=I0.across[0]&&o<=I0.across[1]?.5*I0.risers.filter(e=>t>=e).length/I0.risers.length:.5*t/I0.end}function cl(t,o){const e=_5(t,o);if(e!==void 0)return e;const n=y3(t,o);if(n!==void 0)return n;const r=a3(t,o);if(r!==void 0)return r;const s=P3(t,o);if(s!==void 0)return s;const a=y5(t,o);if(a!==void 0)return a;const[d,l]=me(Pe,t,o);if(d>=0&&d<=fs&&Math.abs(l)<=r0)return $5(d,l);if(_i(d,l))return He+Ps;if(d>fs&&d<=Q0.a1&&Math.abs(l)<=Q0.hw||d>Q0.a1&&d<=zo.a1+.3&&Math.abs(l)<=zo.hw+.3)return He;const[m,g]=me(K1,t,o);if(m>=0&&m<=Zs.steps.end&&Math.abs(g)<=Zs.steps.width/2)return ln*Zs.steps.risers.filter(k=>m>=k).length/Zs.steps.count;const u=ah.height(t,o);if(u!==void 0)return u;const[c,i]=me(m0,t,o);if(c>0&&Math.abs(i)<2.2)return c>=Fo?y0:i>=ko.across[0]?y0*Oo.filter(k=>c>=k).length/Oo.length:y0*c/Fo;const[f,v]=me(vs,t,o);if(f>=0&&f<rl+1.1&&Math.abs(v)<1.1)return U5(f,v);const[h,x]=me(J0,t,o);if(h>-.5&&h<=rs&&Math.abs(x)<1.4)return y0;const[b,y]=me(po,t,o);return b>-1&&b<cs+1&&Math.abs(y)<2||yn(ch,t,o).d<2?y0:0}function yn(t,o,e){let n={d:1/0,s:0,side:0},r=0;for(let s=0;s+1<t.pts.length;s++){const a=t.pts[s],d=t.pts[s+1],l=d[0]-a[0],m=d[1]-a[1],g=Math.hypot(l,m);let u=((o-a[0])*l+(e-a[1])*m)/(g*g);u=Math.max(0,Math.min(1,u));const c=a[0]+l*u,i=a[1]+m*u,f=Math.hypot(o-c,e-i);f<n.d&&(n={d:f,s:r+u*g,side:Math.sign(l*(e-a[1])-m*(o-a[0]))}),r+=g}return n}function os(t,o,e,n=0){const[r,s]=me(t.f,o,e);return r>=t.a0-n&&r<=t.a1+n&&s>=t.c0-n&&s<=t.c1+n}function E0(t,o,e,n,r){return[pt(t,o,n),pt(t,e,n),pt(t,e,r),pt(t,o,r)]}function O5(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const r=t.pts[n],s=t.pts[n+1],a=s[0]-r[0],d=s[1]-r[1],l=Math.hypot(a,d),m=a/l,g=d/l,u=-g*o,c=m*o,i=.02;if(e.push([[r[0]-m*i+u,r[1]-g*i+c],[s[0]+m*i+u,s[1]+g*i+c],[s[0]+m*i-u,s[1]+g*i-c],[r[0]-m*i-u,r[1]-g*i-c]]),n>0){const f=[];for(let v=0;v<16;v++){const h=v/16*Math.PI*2;f.push([r[0]+Math.cos(h)*o,r[1]+Math.sin(h)*o])}e.push(f)}}return e}function No(t,o,e,n){const r=o.map(([s,a,d])=>[s,n??a-e,d]);if(r.some((s,a)=>!(s[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(r[3],r[2],r[1],r[0]);for(let s=0;s<4;s++){const a=(s+1)%4;t.quad(r[s],r[a],o[a],o[s])}}function c1(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let u=1;u<=e;u++){const c=o[u-1],i=o[u];for(let f=0;f<4;f++){const v=(f+1)%4;t.quad(c[f],c[v],i[v],i[f])}}const[n,r,s,a]=o[0];t.quad(a,s,r,n);const[d,l,m,g]=o[e];t.quad(d,l,m,g)}function za(t,o){c1(t,o.map(({left:e,right:n,base:r,top:s})=>{if(!(s>r)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],r,e[1]],[e[0],s,e[1]],[n[0],s,n[1]],[n[0],r,n[1]]]}))}function eo(t,o,e,n,r,s=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[r,...s].map((u,c)=>{const i=u[0],f=u.at(-1);f&&i[0]===f[0]&&i[1]===f[1]&&(u=u.slice(0,-1));const v=Vo(u);if(!v)throw Error("Empty wall contour");return v>0==(c===0)?u:[...u].reverse()}),d=([u,c],i)=>{const[f,v]=pt(o,u,i);return[f,c,v]},l=a.map(u=>u.map(([c,i])=>new q0(c,i))),m=Xn.triangulateShape(l[0],l.slice(1)),g=a.flat();for(const u of[-1,1]){const c=t.vertexCount,i=[o.cx*u,0,o.cz*u];for(const f of g)t.vertex(d(f,u<0?e:n),i,...f);for(const[f,v,h]of m)u>0?t.tri(c+f,c+v,c+h):t.tri(c+f,c+h,c+v)}for(const u of a)u.forEach((c,i)=>{const f=u[(i+1)%u.length];t.quad(d(c,e),d(f,e),d(f,n),d(c,n))})}const H5=()=>Be({key:"eva-mat",surface:`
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
}`}),Y5=()=>Be({key:"eva-cover",surface:`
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
}`});function ih(t,o,e){const n=Ut(2708),r=t(Be({key:"eva-leaf",params:{side:jo},translucency:!0,surface:`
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
}`})),s=t(o.bark),a=new it(0,1,0),d=M=>M.toArray();function l(M,P,A,G=A*.65){G=Math.max(G,.0035);const T=P.clone().sub(M).normalize(),_=T.clone().cross(Math.abs(T.y)>.96?new it(1,0,0):a).normalize(),I=T.clone().cross(_),E=A>.036?8:3;let D=M.clone().addScaledVector(_,A),R=P.clone().addScaledVector(_,G);for(let j=1;j<=E;j++){const q=Math.PI*2*j/E,C=_.clone().multiplyScalar(Math.cos(q)).addScaledVector(I,Math.sin(q)),F=M.clone().addScaledVector(C,A),N=P.clone().addScaledVector(C,G);s.quad(d(D),d(F),d(N),d(R)),A>.024&&(s.quad(d(M),d(F),d(F),d(D)),s.quad(d(P),d(R),d(R),d(N))),D=F,R=N}}function m(M,P,A,G,T,_=0,I=n,E=1){if(A<.001)return;const D=Math.cos(P),R=Math.sin(P),j=M.clone().add(new it(D*A,G,R*A*E)),q=M.clone().lerp(j,.49);q.y+=A*.21,r.seed=_+I();for(const C of[-1,1]){const F=q.clone().add(new it(R*T*C,-T*.38,-D*T*C*E)),N=M.clone().lerp(j,.81).add(new it(R*T*C*.66,A*.08,-D*T*C*E*.66));r.quadUV(d(M),d(F),d(N),d(j),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function g(M,P,A,G=0,T=1){const _=n()*6;for(let I=0;I<A;I++){const E=P*(.51+.6*n());m(M,_+I*2.4,E,E*(n()*1.9-.96),E*(G?.43:.24),G,n,T)}}function u(M,P,A,G,T=0){const _=s.idx.length,I=r.idx.length;for(let E=0;E<G*(.55+e*.45);E++){const D=E*2.4,R=A*Math.sqrt(n()),j=M.clone().add(new it(Math.cos(D)*R,P*(.5+n()*.51),Math.sin(D)*R));l(M,j,.009,.003);for(let q=1;q<=3;q++)g(M.clone().lerp(j,q/3),.089+A*.13,6);T&&n()<.23&&g(j,.048,7,T)}M.x>a1-A-.12&&M.x<kn[1]+A+.12&&M.z>1&&(s.idx.length=_,r.idx.length=I)}for(const[M,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=M;A<P;A+=.14)u(new it(A,L0(A)+.05,1.31),.35+n()*.059,.137,9);for(let A=M+.51;A<P;A+=1.26+n()*.75)u(new it(A,L0(A)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[M,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=M;A<P;A+=.26)u(new it(A,M>32?.66:L0(M)+.26,M>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function c(M,P,A,G,T){const _=M.clone().add(new it(Math.cos(P)*A,A*(.31+n()),Math.sin(P)*A));if(M.x<22?(G===3&&(_.y+=.76*A),_.z=Math.max(-1.24,Math.min(_.y<2.98?-.99:.72,_.z))):_.z=Math.max(-3.19,Math.min(-2.28,_.z)),T>.035){const I=M.clone().lerp(_,.43);I.y-=.09*A,I.x+=.11*A*Math.sin(P),l(M,I,T,T*.83),l(I,_,T*.83,T*.64)}else l(M,_,T,T*.64);if(G)for(let I=0;I<3;I++)c(_,P+I*2.1+n(),A*.66,G-1,T*.56);else{const I=M.x<22?.315:.263;for(let E=0;E<4;E++)g(M.clone().lerp(_,.25*(E+1)),I,9)}}const i=new it(31.47,.82,-3.05),f=t(o.pot);for(let M=0;M<20;M++){const P=(A,G,T)=>[i.x+Math.cos(A*Math.PI/10)*G,T,i.z+Math.sin(A*Math.PI/10)*G];f.quad(P(M,.18,.82),P(M,.265,1.24),P(M+1,.265,1.24),P(M+1,.18,.82)),f.quad(P(M,.27,1.19),P(M,.27,1.26),P(M+1,.27,1.26),P(M+1,.27,1.19)),t(o.soil).quad(P(M,0,1.24),P(M+1,.27,1.24),P(M+1,.27,1.24),P(M,.27,1.24))}const v=new it(31.31,2.14,-2.91);l(i,v,.042);for(let M=0;M<8;M++)c(v,M*2.4,.23+.03*M,1,.018);u(new it(31.47,1.21,-3.05),.32,.21,14);const h=new it(17.34,.87,-1.31),x=new it(17.04,2.73,-1.03),b=new it(17.37,1.63,-1.26),y=[[h,.135],[h.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(x,.22),.099],[x,.078]];for(let M=0;M<12;M++){let P=function(A,G){const[T,_]=y[A],I=G*Math.PI/6;return d(T.clone().add(new it(Math.cos(I)*_,0,Math.sin(I)*_)))};for(let A=1;A<y.length;A++)s.quad(P(A-1,M),P(A,M),P(A,M+1),P(A-1,M+1));s.quad(d(x),P(4,M+1),P(4,M+1),P(4,M))}for(const M of[-1,1]){const P=b.clone().lerp(x,M<0?.39:.68),A=P.clone().add(new it(M*.24,.32,.055)),G=A.clone().add(new it(M*.46,.43,.19));l(P,A,.069,.054),l(A,G,.057,.039),c(G,M<0?2.7:.31,.58,2,.039)}for(let M=0;M<12;M++)c(x,M*2.4,.32+n()*.2,2,.028);for(let M=0;M<6;M++)c(x,M*1.04,.73+n()*.36,3,.081);for(let M=0;M<5;M++){const P=new it(8.97+n()*.77,.83,-2.98+n()*.5),A=P.clone().add(new it(n()*.48-.24,1.1+n(),n()*.54-.27));l(P,A,.094,.063);for(let G=0;G<9;G++){const T=.5+M*.82+G*Math.PI+.24*n(),_=A.clone().add(new it(Math.cos(T)*n()*.83,.32+n()*.76,Math.sin(T)*n()*.87));l(A,_,.03,.015);const I=.29+n()*.73,E=.53+n()*.91,D=.213+n()*.14;r.seed=.18+n()*.77;const R=Math.cos(T),j=Math.sin(T);for(const q of[-1,1]){let C=_,F=_.clone().add(new it(j*.005*q,0,-R*.005*q));for(let N=1;N<=9;N++){const $=N/9,V=D*Math.pow(Math.sin(Math.PI*$),.56),Y=.24*Math.sin($*Math.PI),H=_.clone().add(new it(R*I*$,E*$+Y,j*I*$)),dt=H.clone().add(new it(j*V*q,-V*(.35+.27*Math.sin($*11+M)),-R*V*q)),yt=(N-1)/9;if(N===1||N===9||(G+3*M+N*2+q)%13!==0)r.quadUV(d(C),d(H),d(dt),d(F),[.5,yt],[.5,$],[.5+.5*q,$],[.5+.5*q,yt]);else{const qt=F.clone().lerp(dt,.8);r.quadUV(d(C),d(H),d(qt),d(F),[.5,yt],[.5,$],[.5+.5*q,$],[.5+.5*q,yt])}C=H,F=dt}}}}const k=Ut(2706);function z(M){let P=M;const A=3+Math.floor(k()*5);for(let G=0;G<A;G++){const T=P.clone().add(new it(k()*.13-.065,-.108,-.027));l(P,T,.008,.006);for(let _=0;_<6;_++){const I=.086+k()*.105;m(T,_*2.4+G,I,I*(k()-.72),I*.32,0,k)}P=T}}function S(M,P,A,G,T=1){const _=(E,D,R,j=0)=>g(E,D,R,j,T),I=M.clone().lerp(P,.68);M.x>33&&I.set(34.25,2.98,-2.12),I.x-=.16,l(M,I,.032),l(I,P,.024);for(let E=0;E<6;E++){const D=.28+.12*E,R=M.clone().lerp(I,D),j=E%2?1:-1,q=R.clone().add(new it((.09+n()*.21)*j,.21+n()*.19,(M.z>0?-.06:.06)*T));for(let C=1;C<=3;C++){const F=R.clone().lerp(q,C/4),N=F.clone().add(new it(j*(.06+.17*n()),n()*.29-.095,(M.z>0?-1:1)*.085*T));l(F,N,.005,.002),_(N,.165,6),G&&E>2&&n()<.42&&_(N,.065,6,G)}l(R,q,.009),_(q,.177,9),_(R,.126,6)}for(const E of[-1,1]){let D=P;for(let R=1;R<=12;R++){const j=P.clone().addScaledVector(A,R*E/12);j.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+M.x)-.095*n(),l(D,j,.014),j.z>3&&j.x>7.45&&j.x<14.2&&R%2===0&&z(j);for(let q=0;q<6;q++){const C=j.clone().add(new it(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*T));l(j,C,.004),_(C,.194,8),_(j.clone().lerp(C,.49),.154,5),G&&n()<.71&&_(C,.099,9,G)}D=j}}}for(const[M,P,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new it(M,L0(M),P),new it(M,L0(M)+2.06,P-.04),new it(M===16.63?1.34:M===22?1.02:1.81,0,0),A);S(new it(27.6,.94,.94),new it(27.6,2.78,.935),new it(.78,0,0),1,.165),S(new it(28.87,.86,-1.22),new it(28.68,3.68,-1.19),new it(1.49,0,0),1),S(new it(33.73,.66,-2.05),new it(34.33,3.38,-.89),new it(0,0,1.32),1),S(new it(11.27,.77,-5.43),new it(11.24,2.67,-4.58),new it(0,0,1.68),1),S(new it(24.05,.63,1.69),new it(24.09,2.74,2.16),new it(0,0,.94),1);for(let M=32.2;M<34.1;M+=.13){const P=new it(M,.68,-2.03);for(let A=0;A<13;A++)m(P,A*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let M=16.58;M<20.63;M+=.3){const P=new it(M,L0(16.3)+.295,-1.13);for(let A=0;A<9;A++)m(P,A*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const M of[18.52,20.86]){const P=new it(M,.65,4.1);l(P,P.clone().addScaledVector(a,2.54),.048);for(let A=0;A<10;A++)u(P.clone().addScaledVector(a,.236*A),.36,A>7?.12:.23,13)}const p=new it(17.86,3.17,3.82);l(new it(18,.65,3.82),p,.103,.082);for(let M=0;M<14;M++){const P=M*2.4,A=Math.cos(P),G=Math.sin(P);let T=p;for(let _=1;_<=17;_++){const I=_/17,E=p.clone().add(new it(A*I*1.43,2.37*I-(1.1+M*.128)*I*I,G*I*1.43));l(T,E,.013*(1-I*.8));for(const D of[-1,1])m(E,P+D*1.24,.38*Math.sin(Math.PI*I)+.04,-.215*I,.032);T=E}}for(const M of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])u(new it(M,L0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const M of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)u(new it(M,L0(M)+.05,1.47+P*.125),.25+n()*.13,.092,7)}const X5=`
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
`,[Z5,fr]=e1,K5=`
  vec2 offsetMP=wp.xz-vec2(${he(Tn.ox)},${he(Tn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${he(Tn.ax)},${he(Tn.az)})),
               dot(offsetMP,vec2(${he(Tn.cx)},${he(Tn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${he(Za.paving.along[0])} && mp.x<${he(e1[0].a)} &&
       mp.y>=${he(Za.paving.across[0])} && mp.y<=${he(Za.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${e1.map(({a:t,b:o,l:e,r:n,t:r,s})=>`
    if(mp.x>=${he(t)} && mp.x<${he(o)}) bounds=mix(vec2(${he(e)},${he(r)}),vec2(${he(n)},${he(s)}),(mp.x-${he(t)})/${he(o-t)});`).join("")}
    bool apron=mp.x>=${he(Nc.along[0])} && mp.x<${he(Nc.along[1])} && mp.y<${he(Nc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${he(zi.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${he(fr.a)} && mp.x<${he(fr.b)})
        right=mix(${he(Z5.s)},right,smoothstep(${he(fr.a)},${he(fr.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${he(zi.columns)}*pitch/(right-bounds.x),mp.x-${he(e1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function Yc(t){return t.slice(1).reduce((o,[e,n],r)=>{const[s,a]=t[r];return`(${o} + ${he(+(e-s).toFixed(4))} * westRamp(${he(a)},${he(n)},p.y))`},he(t[0][0]))}const R1=H1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),lh=qr.surfaces.find(t=>t.id==="north-pool-lawn-path"),J5=lh.lines[0].slice(7,17),Xc=R1.slice(1).map(([t,o],e)=>{const n=t-R1[e][0],r=o-R1[e][1],s=Math.hypot(n,r);return[-r/s,n/s]}),Q5=R1.map(([t,o],e)=>{const[n,r]=Xc[Math.max(0,e-1)],[s,a]=Xc[Math.min(e,Xc.length-1)],d=lh.width/(1+n*s+r*a);return[t+d*(n+s),o+d*(r+a)]}),tf=new ls(Pe.ox,Pe.oz,Pe.ax,Pe.az),hh=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Zl(t=new ue(1,1,1),o="stucco"){return Be({key:o,uniforms:{uTint:{value:t},uWalkF:{value:tf}},surface:hh+`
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
}`})}const dh=`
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
`;function ef(){const{risers:t,stepAcross:o}=no.level;return Be({key:"painted",surface:hh+dh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${he(m0.ax)},${he(m0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${he(m0.ox)},${he(m0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${he(Oo[0])} : (course < 1.5 ? ${he(Oo[1])} : ${he(Oo[2])});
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

  vec2 axis = vec2(${he(Pe.ax)},${he(Pe.az)});
  vec2 rel = wp.xz - vec2(${he(Pe.ox)},${he(Pe.oz)});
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
  float pitch = ${he(t[1]-t[0])};
  float rise = ${he(He/t.length)};
  float indexStep = floor((along - ${he(t[0])}) / pitch + .5);
  float lip = along - (${he(t[0])} + indexStep * pitch);
  float drop = (indexStep + 1.) * rise + .004 - wp.y;
  float detail = 1. - smoothstep(.005,.018,pfwidth(q));
  if (indexStep >= 0. && indexStep < ${he(t.length)}
      && across > ${he(o[0])} && across < ${he(o[1])}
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
}`})}const fh=`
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
    vec2 lo = vec2(${he(no.pebbleMat.along[0])},${he(no.pebbleMat.across[0])});
    vec2 hi = vec2(${he(no.pebbleMat.along[1])},${he(no.pebbleMat.across[1])});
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
      if (cell.x >= floor(${he(no.frame.length)}/.06)) {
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
`;function of(t){const o=mo.hatches.find(s=>s.id==="np-east-deck-hatch"),n=bn.ladders.flatMap(([s,a])=>[s,a]).map(s=>`vec2(${s.map(he).join(",")})`).join(","),r=Ve.degToRad(o.turn);return Be({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:sh()}},surface:fh+R2+pc+`
uniform vec4 uLaneA[${so.segments}]; uniform vec4 uLaneB[${so.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${so.rectangles}]; uniform vec4 uRectB[${so.rectangles}]; uniform vec4 uRectC[${so.rectangles}];
uniform vec4 uMatA[${so.mats}];
${oh}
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
  for (int i = 0; i < ${so.segments}; i++) {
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
  for (int i = 0; i < ${so.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${he(Pe.ox)},${he(Pe.oz)})) < 0.01;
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
    kind=eva.x<${he(T0.ramp.end)} && eva.y>=${he(T0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${he(T0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${he(ns.miguelInset)};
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
    float pitch = upperEva ? ${he(T0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${he(ns.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${he(ns.aggregate)} : 0.115;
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
      vec2 q = p-vec2(${o.at.map(he).join(",")});
      vec2 cs = vec2(${he(Math.cos(r))},${he(Math.sin(r))});
      vec2 d = abs(mat2(cs,vec2(-cs.y,cs.x))*q)-.5*vec2(${o.size.map(he).join(",")});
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
  for (int i = 0; i < ${so.mats}; i++) {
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
}`})}function sf(t="terracotta"){const o=O0.steps.map(({front:e,back:n,width:r,top:s})=>`vec4(${[e,n,r,s].map(he).join(",")})`);return Be({key:t,surface:fh+`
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
    vec2 d = wp.xz-vec2(${O0.origin.map(he).join(",")});
    vec2 along = vec2(${O0.along.map(he).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${he(O0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${he(O0.tile)}+.5);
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
}`})}function nf(){return Be({key:"rubber",surface:`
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
  if (local.x>=-.001 && local.x<${he(no.level.rampLength)}+.001 &&
      local.y>=${he(no.level.rampAcross[0])}-.001 && local.y<=${he(r0)}+.001) {
    vec2 ramp=vec2(local.x*1.029,local.y-${he(no.level.rampAcross[0])});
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
}`})}function af(){return Be({key:"roof",surface:`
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
}`})}function pr(t=new ue(.28,.14,.07),o="timber"){return Be({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${he(He+Ps)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${he(He+Ps)};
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
    float bottom = ${he(He+Ps)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Ti(t,o){return Be({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function rf(){return Be({key:"glass",physical:!0,surface:`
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
}`})}function cf(){const t=Be({key:"awning",surface:`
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
}`});return t.side=jo,t}function Zc(t="leaves",o=.55){const e=Be({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=jo,e}function Jr(t=new ue(.2,.15,.11),o="bark"){return Be({key:o,uniforms:{uBark:{value:t}},surface:`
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
}`})}function lf(){return Be({key:"pot",surface:`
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
}`})}function Qr(t=null,o=new ue(.78,.78,.74),e="ceramic"){return Be({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function hf(){return Be({key:"coping",surface:`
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
}`})}function df(){return Be({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function ff(){return Be({key:"foliagecore",surface:`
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
}`})}function pf(){return Be({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function uf({id:t,centre:o,depths:e,steps:n}){function r(d,l,m){const[g,u,c]=bn.ladders[d],i=(f,v)=>`vec2(${f.toFixed(5)},${v.toFixed(5)})`;return{centre:i(c[0]+l,c[1]+m),halfSpan:i((u[0]-g[0])/2,(u[1]-g[1])/2)}}const s=r(0,-.00127,-.05865),a=r(1,-.02705,-.05985);return Be({key:"water",uniforms:{uNorthPool:{value:t==="north"?1:0},uBasin:{value:new ls(...o,...e)},uFlight:{value:n?new ls(...n.start,...n.forward):new ls},uBend:{value:new it(...(n==null?void 0:n.bend)??[0,0],n!=null&&n.bend?2:n?1:0)}},physical:!0,surface:`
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
}`})}function mf(){return Be({key:"pooltile",physical:!0,surface:`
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
}`})}function Kl(t=6){return Be({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function gf(){const t=Be({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=jo,t}function Ga(t,o){return Be({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function vf(){return Be({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${he(Pe.ox)},${he(Pe.oz)});
  vec2 axis = vec2(${he(Pe.ax)},${he(Pe.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${he(r1.find(t=>t.side>0).bays[1])}
                          : ${he(r1.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${he(r0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${he(He+Ps+.019)}) < .002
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
}`})}function wf(){return Be({key:"soilmound",surface:`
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
}`})}function xf(t,o,e){const n=t.painted,r=t.ironBlack,s=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),c1(o(n),Array.from({length:25},(g,u)=>{const c=-5.22+u*.052,i=2.98-.4*(c+4.6)**2;return[[11.72,2.69,c],[11.72,i,c],[11.36,i,c],[11.36,2.69,c]]}));for(let g=0;g<12;g++){const u=-5.074+g*.079;e(s,11.51,11.55,u,u+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const g of[-5.66,-3.39]){e(n,11.65,11.78,g-.63,g+.63,4,5.92),e(s,11.63,11.66,g-.5,g+.5,4.1,5.72);for(let u=0;u<24;u++)e(s,11.592,11.633,g-.48,g+.48,4.11+u*.066,4.161+u*.066);e(n,11.55,11.79,g-.66,g+.66,5.73,5.85)}function a(g,u,c,i,f,v,h){const x=g-c/2,b=g+c/2,y=(S,p,M,P,A,G,T)=>e(S,p,M,u+(v>0?P:-A),u+(v>0?A:-P),i+G,i+T),k=h==="gate";k||y(t.glass,x,b,0,.035,0,f);for(const S of[x-.06,b])y(n,S,S+.06,-.012,k?.11:.122,-.04,f+.065);if(y(n,x-.09,b+.09,0,.11,f,f+.085),y(t.terracotta,x-.08,b+.08,0,.14,-.04,0),h==="grille"){for(let S=x;S<=b;S+=.106)y(r,S,S+.016,.118,.134,0,f);for(const S of[0,.19,f*.53,f-.18,f-.025])y(r,x,b,.104,.126,S,S+.024);for(const S of[x,b-.032])y(r,S,S+.032,.035,.14,0,f);y(s,g-.024,g+.024,.034,.06,0,f);return}const z=Math.ceil(c/.088);for(let S=0;S<z;S++){const p=x+S*c/z;y(S%5===1?t.timberBench:s,p,p+c/z-.003,.034,.063,.01,f)}for(const S of[x,g-.024,b-.048])y(s,S,S+.048,.06,.081,0,f);if(k){for(const S of[.01,f-.13])y(s,x,b,.064,.085,S,S+.112);y(t.brass,b-.14,b-.084,.064,.108,.89,1.04),y(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let S=.07;S<f-.06;S+=.06)y(s,x+.04,b-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[g,u,c]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(g,u,c,1.58,1.55,1,"grille");for(const[g,u,c]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(g,u,c,4.19,1.56,1,"shutter");for(const[g,u]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(g,u,1.38,4.05,1.63,-1,"shutter");for(const[g,u,c]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,g,u,c-.22,c+.108,6.18,6.36),e(n,g,u,c-.16,c+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const g of[11.87,12.91])e(s,g,g+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const g of[29.55,31.97]){const u=g<31;e(n,u?g-.03:32,u?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,u?g:32,u?29.68:g+.17,-1.86,-1.67,1.15,3.2),e(n,g-.03,g+.2,-1.9,-1.64,1.57,1.606)}c1(o(n),Array.from({length:43},(g,u)=>{const c=Math.cos(Math.PI*(1-u/42)),i=30.845+1.155*c,f=3.12-.63*(1-Math.sqrt(1-c*c));return[[i,f,-2.08],[i,3.15,-2.08],[i,3.15,-1.765],[i,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const g of[27.19,27.94])e(n,g,g+.06,.875,1.035,.42,.998);for(const[g,u]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,g,u,.947,1.08,.41,.91),e(n,g,u,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const g of[31.86,32.056])for(const u of[-1.44,-1.226])e(r,g,g+.02,u,u+.02,2.58,2.89);const d=Ti(new ue(.19,.082,.054),"eva-oxide");d.name="oxidised-iron";const l=Y5();l.name="cast-lid";const m=o(l);for(let g=0;g<48;g++){let u=function(f,v){const h=29.99+Math.cos(f)*.192;return[h,L0(h)+v,-.63+Math.sin(f)*.192]};const c=g*Math.PI/24,i=(g+1)*Math.PI/24;for(const f of[1,-1]){const v=f>0?.004:-.01,h=[0,f,0],x=m.vertex([29.99,L0(29.99)+v,-.63],h,0,0),b=y=>m.vertex(u(y,v),h,.192*Math.cos(y),.192*Math.sin(y));m.tri(x,b(f>0?i:c),b(f>0?c:i))}m.quad(u(c,-.01),u(c,.004),u(i,.004),u(i,-.01))}for(const[g,u,c]of[[0,9.79,-1.06],[0,a1,1.06],[kn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let i=g;i<u;i+=.54){const f=Math.min(u,i+.54);e(n,i,f,c-.06,c+.06,.21,L0(i)+.114),e(n,i,f,c-.049,c+.049,L0(i)+.112,L0(i)+.124)}for(const g of[.45,26.08]){const u=L0(g);for(let c=0;c<57;c++)e(d,g-.055,g+.055,-1+c*.035,-.982+c*.035,u-.004,u+.007);for(const c of[g-.066,g+.055])e(d,c,c+.011,-1,1,u-.008,u+.008)}for(const[g,u,c]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const i=L0(g)+(g<4?.075:.007);e(d,g-c/2,g+c/2,u-c*.42,u+c*.42,i-.03,i),e(d,g-c*.46,g+c*.46,u-c*.38,u+c*.38,i,i+.004);for(let f=-5;f<=5;f++){const v=g+f*c*.075;e(d,v-.004,v+.004,u-c*.34,u+c*.34,i+.004,i+.006)}}for(const[g,u]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const c=L0(g),i=g===1.8?2.83:.61;if(e(t.ironGreen,g-.065,g+.065,u-.065,u+.065,c,c+i),e(t.lanternPane,g-.11,g+.11,u-.11,u+.11,c+i-.16,c+i+.042),e(r,g-.133,g+.133,u-.133,u+.133,c+i+.04,c+i+.086),i>1){for(let f=0;f<9;f++){const v=.18-.017*f;e(r,g-v,g+v,u-v,u+v,c+i+.086+f*.02,c+i+.106+f*.02)}e(t.steel,g-.16,g+.16,u-.02,u+.086,c+2.28,c+2.39)}}}const ph=()=>Be({key:"eva-pressed-clay",surface:s3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${he(T0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${he(T0.face.porch)};
  bool tread=face==${he(T0.face.tread)};
  float approach=smoothstep(${he(T0.blendStart)},${he(T0.end)},uv.x);
  float pitch=(porch||tread)?${he(T0.porch.pitch)}:${he(T0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${he(T0.porch.halfJoint)}:mix(${he(T0.clay.halfJoint)},${he(T0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${he(T0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),uh=()=>Be({key:"eva-lime",surface:`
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
}`}),il=()=>Be({key:"eva-earth",surface:`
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
}`});function bf(t,o=1,e=!0){const n=new Io;n.name="W2",n.position.set(bo.ox,0,bo.oz),n.rotation.y=Math.atan2(-bo.az,bo.ax);const r=ph(),s=uh(),a=il(),d=new Map;function l(p){return d.has(p)||d.set(p,new Ke),d.get(p)}function m(p,M,P,A,G,T,_){l(p).box(M,T,A,P,_,G)}function g(p,M,P,A,G,T=0,_=!1){const I=[M,...M1.filter(D=>D>M&&D<P),P];function E(D,R){return[D,L0(D)+T,R+(_?hs(D):0)]}for(let D=1;D<I.length;D++){const R=I[D-1],j=I[D];l(p).quadUV(E(R,A),E(R,G),E(j,G),E(j,A),[R,A],[R,G],[j,G],[j,A])}}let u=0;for(const p of T0.drains)g(r,u,p-T0.drainHalfWidth,-1,1),g(t.ironBlack,p-T0.drainHalfWidth,p+T0.drainHalfWidth,-1,1),u=p+T0.drainHalfWidth;g(r,u,fo,-1,1,0,!0);const c=p=>{const[M,P]=me(bo,...pt(vs,T0.ramp.end,-p));return[M,.5,P]};l(r).quadUV([fo,L0(fo),hs(fo)-1],[fo,L0(fo),hs(fo)+1],c(1.05),c(-1.05),[fo,-1],[fo,1],[fo+T0.gate-T0.ramp.end,1.05],[fo+T0.gate-T0.ramp.end,-1.05]),g(t.lawn,0,9.9,-6,-1,.07);for(const[p,M,P]of[[0,a1,3.6],[kn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])g(a,p,M,1,P,.06);for(const[p,M,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){g(r,p,M,1,P);for(const A of[p-.11,M])m(s,A,A+.11,1.1,P,.25,L0(A)+.115)}g(r,20.78,23.61,-1.5,-1),g(r,11.45,16.3,-1.82,-1),g(r,9.9,11.45,-5.15,-1),m(s,9.79,9.9,-6,-1,.26,L0(9.9)+.12),g(a,9.9,11.45,-6,-5.15,.06),m(s,9.9,11.45,-5.25,-5.15,.26,.918),g(r,24.24,29.5,1,1.24),m(s,24.32,28.55,1.21,3.24,.3,.67);function i(p,M,P,A,G=2){m(s,p,M,P,A,0,L0((p+M)/2)+G)}i(2.9,3.12,3.6,10.1);for(const p of[6.5,10.84,15.19])i(p,p+.19,3.71,10.4,1.86);i(2.9,6.025,3.49,3.71),i(6.975,15.19,3.49,3.71),i(15.19,15.41,3.6,4.72),i(15.19,18.9,4.51,4.73),i(20.5,24.25,4.51,4.73),m(t.timber,6.025,6.975,3.58,3.67,.73,2.69),m(t.timber,18.9,20.5,4.54,4.65,.6,2.68),i(11.66,11.86,-6.35,-1.801,5.7),i(11.45,11.69,-6.2,-5.075),i(11.45,11.69,-4.125,-1.78),m(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),i(11.69,11.92,-3.52,-1.8,5.68),i(12.94,16.3,-3.52,-1.8,5.68),m(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),m(s,11.92,12.94,-3.52,-1.8,2.91,6.45),m(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),i(16.3,20.78,-3.51,-1.5,5.65),i(23.61,29.54,-3.51,-1.49,5.72),m(s,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[p,M]of[[16.3,20.78],[23.61,29.54]]){m(t.painted,p,M,-1.5,-1,0,L0(p)+.29);const A=L0(p)+.29;m(a,p+.066,M-.066,-1.5+.01,-1.078,A,A+.022),m(s,p,M,-1.078,-.992,A,A+.067);for(const G of[p,M-.066])m(s,G,G+.066,-1.5,-1.078,A,A+.067)}i(29.54,29.68,-3.51,-1.8,5.77),i(32,34.2,-3.51,-2.27,5.77),m(s,29.68,32,-3.51,-1.8,3.13,6.31);function f(p,M,P,A,G,T,_=T0.face.tread){const I=l(t.terracotta),E=[[p,T,P],[p,T,A],[M,T,A],[M,T,P]],D=E.map(([j,,q])=>[j,G,q]);I.quad(D[3],D[2],D[1],D[0]);for(let j=0;j<4;j++){const q=(j+1)%4;I.quad(D[j],D[q],E[q],E[j])}const R=l(r);R.seed=_,R.quadUV([p,T,P],[p,T,A],[M,T,A],[M,T,P],[p,P],[p,A],[M,A],[M,P]),R.seed=T0.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,T0.face.porch),m(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),m(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const v=(p,M)=>[p,L0(p)+M,hs(p)-1],h=(p,M)=>[[30.82,M,-1.8],v(30.82,p),v(32,p),[32,M,-1.8]];No(l(t.painted),h(0,.805),0,.32);const x=H5();x.name="porch-mat",No(l(x),h(.015,.82),.015);for(const[p,M,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(T,_)=>[T,L0(T),_],G=T=>hs(T)-1;l(r).quadUV(A(p,P),A(p,G(p)),A(M,G(M)),A(M,P),[p,P-hs(p)],[p,-1],[M,-1],[M,P-hs(M)])}function b(p,M,P,A,G,T){const _=(I,E)=>[I,L0(I)+G,E];No(l(T),[_(p,A),_(p,hs(p)-1-P),_(M,hs(M)-1-P),_(M,A)],0,.25)}const y=34.18,k=(p,M)=>[p,L0(p)+.19,M];b(32.08,y-.08,0,-2.27,.17,s),No(l(a),[k(32.08,-2.27),k(32.08,hs(32.08)-1.081),k(y-.08,hs(y-.08)-1.081),k(y-.08,-2.27)],.02);for(const p of[32,y-.08])b(p,p+.08,0,-2.27,.24,s);const z=(p,M)=>[p,L0(p)+.24,hs(p)-1-M];No(l(s),[z(32.08,.081),z(32.08,0),z(y-.08,0),z(y-.08,.081)],.07),b(y,fo,0,-1.96,.17,s),i(34.18,fo,-2.32,-1.91,2.27);const S=fo-32.94;l(s).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),g(r,29.5,fo,1,1.5,0,!0),i(24.24,25.01,1.04,1.23,2.08),i(26.02,28.65,1.04,1.23,2.08),i(24.24,24.44,1.23,3.43,2.08),i(24.24,28.65,3.14,3.43,5.68),m(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),c1(l(t.painted),Array.from({length:31},(p,M)=>{const P=24.82+M*.047,A=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,A,.98],[P,A,1.32],[P,2.66,1.32]]}));for(const p of[24.9,26.02])m(s,p,p+.11,.986,1.31,.32,2.69);for(const[p,M]of[[24.24,24.9],[26.13,28.42]])m(s,p,M,1.006,1.262,2.61,2.716);m(s,24.207,24.47,1.262,3.19,2.61,2.716),i(29.84,32.04,.99,3.43,5.68),m(s,28.65,29.84,1.04,3.42,3.01,6.26),m(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),m(t.painted,28.65,29.84,.93,1.96,.45,.71),m(t.painted,28.65,29.84,1.22,1.96,.71,.87),m(s,28.42,28.65,1.04,3.43,.42,6.26),m(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),m(s,32.04,32.94,.46,3.42,2.7,6.26),m(t.terracotta,32.04,32.94,.43,.66,.4,.57),m(s,31.91,32.04,.46,1.02,.31,6.26),m(s,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),xf(t,l,m),e&&ih(l,t,o);for(const[p,M]of d){const P=new c0(M.build(),p);P.name=p===r?"W2-clay":p===s?"W2-lime":p===a?"W2-earth":"W2-"+(Object.keys(t).find(A=>t[A]===p)??(p.name||"leaves")),P.castShadow=P.receiveShadow=!0,n.add(P)}return n}function yf(t,o){const e=new Io;e.name="W2-planting",e.position.set(bo.ox,0,bo.oz),e.rotation.y=Math.atan2(-bo.az,bo.ax);const n=new Map;ih(a=>(n.has(a)||n.set(a,new Ke),n.get(a)),t,o);const r=new Set(Object.values(t)),s=Array.from(n,([a,d])=>{const l=new c0(d.build(),a);return l.name="W2-"+(Object.keys(t).find(m=>t[m]===a)??"leaves"),l.castShadow=l.receiveShadow=!0,e.add(l),l});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of s)a.geometry.dispose(),r.has(a.material)||a.material.dispose()},e}function Kc(t,o,e,n,r,s=r*.86){const[a,d]=pt(o,e,n);return{id:t,x:a,z:d,angle:Math.atan2(o.az,o.ax),along:r,across:s}}const{along:ur,across:mr}=no.pebbleMat,mh={id:"B0",lanes:ms,rectangles:Uo,mats:[Kc("walkway",Pe,(ur[0]+ur[1])/2,(mr[0]+mr[1])/2,(ur[1]-ur[0])/2,(mr[1]-mr[0])/2),Kc("inner",J0,4.85,0,.76),Kc("miguel",po,4.9,0,.8)]};function Jc(t){return{value:new ls(t.ox,t.oz,t.ax,t.az)}}function Mf(t){const o=e5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Jc(vs),uSouth:Jc(vo),uGateway:Jc(qe),uDeck:{value:new ls(g0.x0,g0.x1,g0.z0,g0.z1)}}}function ha(t,o){const e=t.map(r=>r[0]),n=t.map(r=>r[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function gh(t){return ha(t.flatMap(({x0:o,x1:e,z0:n,z1:r})=>[[o,n],[e,r]]),0)}const In={cervantes:Ji(0),west:P0(2,0),eva:Ks(0),east:Ks(fo),south:gn(0,0),alberto:P0(Ua,0)},ua=[{id:"B0",bounds:k1,joins:["cervantes","east","south","alberto"],surface:mh},{id:"E1",bounds:ha([In.alberto,P0(t1,0)],6),joins:["alberto"]},{id:"W1",bounds:ha([In.west,In.cervantes,P0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:ha([pa(-2,-2),pa(-2,10.5),pa(53,-2),pa(53,10.5),In.west,In.eva],3),joins:["west","eva"]},{id:"W2",bounds:ha([In.eva,In.east],4),joins:["eva","east"]},{id:"MP2",bounds:ha(e1.flatMap(({a:t,b:o,l:e,r:n,t:r,s})=>[gn(t,e),gn(t,r),gn(o,n),gn(o,s)]),4),joins:["south"]}],P1=gh(ua.map(t=>t.bounds)),kf={x0:-245,x1:-75,z0:-35,z1:135},vh=gh([kf,T3,ha([[P1.x0,P1.z0],[P1.x1,P1.z1]],12)]),zf=ua.flatMap(t=>t.surface?[t.surface]:[]);function Sf(t,o,e){const n=[{id:"W1",build:()=>b5(o,e)},{id:"W2",build:()=>yf(o,e)}],r=new Set(ua.map(a=>a.id));if(r.size!==ua.length)throw Error("Duplicate section ID");for(const[a,[d,l]]of Object.entries(In)){const m=ua.filter(g=>g.joins.includes(a));if(m.length!==2||m.some(({bounds:g})=>d<g.x0||d>g.x1||l<g.z0||l>g.z1))throw Error("Unpaired or uncovered join "+a)}const s=n.map(({id:a,build:d})=>{if(!r.delete(a))throw Error("Unknown or duplicate garden "+a);const l=ua.find(c=>c.id===a).bounds;let m;function g(){m==null||m.userData.dispose(),m=void 0}function u(c,i,f){const v=Math.hypot(Math.max(0,l.x0-c,c-l.x1),Math.max(0,l.z0-i,i-l.z1));if(!m&&v<=26)m=d(),t.add(m),m.updateWorldMatrix(!0,!0);else if(m&&v>(f?26:32))g();else return!1;return!0}return{update:u,release:g}});return{update(a,d,l=!1){let m=!1;for(const g of s)g.update(a,d,l)&&(m=!0);return m},dispose(){for(const a of s)a.release()}}}function Pf(){const t=kl.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;kl.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Af(t,o,e,n){const r=n??P1,s=n??vh,a=new it((r.x0+r.x1)/2,2,(r.z0+r.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const d=a.clone().addScaledVector(o,200);t.position.copy(d),t.updateMatrixWorld();const l=t.shadow.camera;l.position.copy(d),l.lookAt(a),l.updateMatrixWorld(!0);const m=l.matrixWorldInverse.copy(l.matrixWorld).invert(),g=n?[n]:ua.map(P=>P.bounds);let u=1/0,c=-1/0,i=1/0,f=-1/0;const v=new it;for(const P of g)for(const A of[P.x0-3,P.x1+3])for(const G of[P.z0-3,P.z1+3])for(const T of[n?-4:-.5,8])v.set(A,T,G).applyMatrix4(m),u=Math.min(u,v.x),c=Math.max(c,v.x),i=Math.min(i,v.y),f=Math.max(f,v.y);let h=1/0,x=-1/0;for(const P of[s.x0,s.x1])for(const A of[s.z0,s.z1])for(const G of[n?-4:-1,14])v.set(P,G,A).applyMatrix4(m),h=Math.min(h,-v.z),x=Math.max(x,-v.z);l.left=u,l.right=c,l.bottom=i,l.top=f,l.near=Math.max(.5,h-5),l.far=x+5,l.updateProjectionMatrix();const b=c-u,y=f-i,k=e/Math.max(b,y),z=Math.min(e,Math.max(256,Math.ceil(b*k/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(y*k/64)*64));t.shadow.mapSize.set(z,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const p=l.far-l.near,M=Math.max(b,y)/e;return t.shadow.bias=-.05/p,t.shadow.normalBias=M*2.6,t.shadow.radius=1,l0.uPcss.value.set(p,M,2*Math.tan(.265*Math.PI/180),14),{range:p,texelM:M}}const Jl="villacana-pilot-settings-v2";class Ql{constructor(o={}){Se(this,"value");Se(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Jl)??"{}")}catch{}this.value={...Cl,...e,...o},this.value.quality in Wn||(this.value.quality=Cl.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(Jl,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function If(){const{scene:t}=await new ud().loadAsync(Kd("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Rn.x,Rn.soil-.012,Rn.z),t.rotation.y=Rn.turn*Math.PI/180,t.traverse(o=>{var r;if(!(o instanceof c0))return;const e=o.material,n=e.name==="banana-leaf";o.material=Be({key:e.name,params:{side:jo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(r=e.normalMap)==null||r.dispose(),o.material.addEventListener("dispose",()=>{var s;return(s=e.emissiveMap)==null?void 0:s.dispose()}),e.dispose()}),t}const xc=H1.terraces.find(t=>t.id==="north-pool-north-patios"),J1=H1.terraces.find(t=>t.id==="north-pool-west-terrace"),Po=J1.rise,t2=J1.outline,gr=J1.planting,Yn=xc.rise,_f=xc.planting;function wh({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:r},s)=>{const a=t[s],d=t[(s+1)%t.length],l=Math.hypot(d[0]-a[0],d[1]-a[1]),m=(d[0]-a[0])/l,g=(d[1]-a[1])/l,u=(f,v=0)=>[a[0]+m*f+g*v,a[1]+g*f-m*v],c=o.find(f=>f.edge===s),i=c?[[0,c.at],[c.at+c.width,l]]:[[0,l]];return{kind:r,point:u,dx:m,dz:g,len:l,solid:i,cut:c,rise:e}})}const xh=wh(xc),$s=wh(J1);function Gf(t,o){const e=[],{thickness:n,coping:r}=J1.face;for(const{point:s,kind:a,dx:d,dz:l,len:m,cut:g,rise:u}of $s){const c=(G,T,_,I,E,D,R)=>{const[j,q]=s((T+_)/2,(I+E)/2);G.obox(j,q,d,l,_-T,E-I,D,R)};if(!g){if(e.push(s(0)),a==="house")continue;c(t.stucco,-.04,m+.04,0,n,-.06,u-.005),a==="face"&&c(t.painted,-.04,m+.04,-r.overhang,n,u-.005,u+r.height);continue}const{stair:i,width:f}=g,v=u/i.risers,h=(i.risers-1)*i.tread;e.push(s(0),s(0,h),s(f,h),s(f));for(const G of[-n,f])c(t.stucco,G,G+n,0,h,-.06,u-.005),c(t.painted,G,G+n,0,h,u-.005,u+r.height);const x=(G,T,_)=>{const[I,E]=s(G,T);return[I,_,E]};for(let G=0;G<i.risers;G++){const T=G*i.tread,_=G*v,I=G===i.risers-1;c(t.terra,0,f,T,I?T+.04:h,_,_+v-(I?.004:0));const E=Math.round(f/(v*.8));o.quadUV(x(0,T-.002,_),x(f,T-.002,_),x(f,T-.002,_+v),x(0,T-.002,_+v),[0,0],[E,0],[E,1],[0,1])}const b=f-.08,y=.12,k=h+.35,z=G=>v+.9+(u-v)*(G-y)/(k-y);for(const G of[y,h/2,k]){const T=v*Math.min(i.risers,1+Math.floor(G/i.tread));c(t.ironB,b-.02,b+.02,G-.02,G+.02,T-.004,z(G)),c(t.ironB,b-.049,b+.049,G-.05,G+.05,T-.003,T+.012),c(t.ironB,b-.031,b+.031,G-.031,G+.031,T+.011,T+.037),c(t.ironB,b-.025,b+.025,G-.025,G+.025,z(G)-.067,z(G)-.036)}const S=t.ironB,p=.0225,M=G=>[x(b-p,G,z(G)-p),x(b+p,G,z(G)-p),x(b+p,G,z(G)+p),x(b-p,G,z(G)+p)],P=M(y-p),A=M(k+p);S.quad(...P),S.quad(A[3],A[2],A[1],A[0]);for(let G=0;G<4;G++){const T=(G+1)%4;S.quad(P[G],A[G],A[T],P[T])}}o.horizontal(e,Po),jf(t,Po,o)}function Ef(t){const o=new Ke,e=[],{thickness:n,coping:r}=xc.face,s=Yn;for(const{kind:a,point:d,dx:l,dz:m,solid:g,cut:u}of xh){const c=(y,k,z,S,p,M,P)=>{const[A,G]=d((k+z)/2,(S+p)/2);y.obox(A,G,l,m,z-k,p-S,M,P)};if(e.push(d(0)),a==="house")continue;for(const[y,k]of g){const z=y===0?y-.02:y,S=u&&y===0?k:k+.02;c(t.stucco,z,S,0,n,-.06,s-.005),a==="face"&&c(t.painted,z,S,-r.overhang,n,s-.005,s+r.height)}if(!u)continue;const{at:i,width:f,stair:v}=u,h=i+f,x=v.tread,b=s/v.risers;e.push(d(i),d(i,x),d(h,x),d(h)),c(t.stucco,i,h,0,x,-.06,b-.004),c(t.stucco,i,h,x,x+.04,b-.006,s-.004),o.horizontal([d(i),d(i,x),d(h,x),d(h)],b);for(const y of[0,x]){const k=y===0?b:s;c(t.painted,i,h,y-.004,y+.052,k-.018,k+.006)}for(const y of[i-n,h])c(t.stucco,y,y+n,n-.002,x,-.06,s-.005),c(t.painted,y,y+n,n,x,s-.005,s+r.height)}return o.horizontal(e,s),Gf(t,o),o}const bh=[0,.2,.7,.7],yh=[.86,.2,1,.9],Mh=[0,0,.7,.7];function Qc(t,o,e){const{at:n,turn:r=0}=mo.furniture.find(i=>i.id===t),s=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=r*Math.PI/180,d=Math.cos(a),l=Math.sin(a),[m,g,u,c]=o;return`{
    vec2 q=mat2(${d},${l},${-l},${d})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${m},${g}),vec2(${u/2-.048},${c/2-.048}),.0205,.755);
      ${e.map(([i,f])=>`contact*=footprint(q-vec2(${i},${f}),vec2(${s}),.015,.455);`).join(`
`)}
    }
  }`}function ti(t,o){const{at:e,turn:n=0}=mo.furniture.find(d=>d.id===t),r=n*Math.PI/180,s=Math.cos(r),a=Math.sin(r);return`{
    vec2 q=mat2(${s},${a},${-a},${s})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Tf(){return Be({key:"north-patio-stone",surface:pc+`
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
  if(wn.y>.99 && abs(wp.y-${Yn.toFixed(3)})<.001) {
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
    ${Qc("nw-terrace-table",bh,[[0,-.42]])}
    ${Qc("nw-terrace-dining",yh,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${Qc("nw-terrace-bistro",Mh,[[-.62,0],[.62,0]])}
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
}`})}function jf(t,o,e){const n=t.painted;function r(f){const{at:v,turn:h=0}=mo.furniture.find(p=>p.id===f),x=h*Math.PI/180,b=Math.cos(x),y=Math.sin(x);function k(p,M,P,A,G,T){const _=v[0]+b*p+y*M,I=v[1]-y*p+b*M;if(n.obox(_,I,b,-y,P,A,o+G,o+T),G>0){const E=(D,R)=>[_+(D*b*P+R*y*A)/2,o+G,I+(R*b*A-D*y*P)/2];n.quad(E(-1,-1),E(1,-1),E(1,1),E(-1,1))}}function z(p,M,P,A){for(const _ of[-1,1]){for(const I of[-1,1])k(p+_*(P/2-.048),M+I*(A/2-.048),.041,.041,0,.728);k(p,M+_*(A/2-.048),P-.112,.032,.667,.725),k(p+_*(P/2-.048),M,.032,A-.112,.667,.725)}const G=8,T=(P-.06)/G;for(const _ of[-1,1])k(p+_*(P/2-.015),M,.03,A,.725,.755),k(p,M+_*(A/2-.015),P-.06,.03,.725,.755);for(let _=0;_<G;_++)k(p+(_-3.5)*T,M,T-.004,A-.06,.726,.754)}function S(p,M,P,A=!1){const G=(T,_,I,E,D,R)=>A?k(p+_*P,M+T,E,I,D,R):k(p+T,M+_*P,I,E,D,R);for(const T of[-1,1])G(T*.205,-.2,.03,.03,0,.42),G(T*.205,.2,.03,.03,0,.865);G(0,0,.46,.46,.42,.455);for(let T=0;T<5;T++){const _=.485+T*.08;G(0,.2,.397,.022,_,_+.057)}}return{table:z,chair:S}}const s=r("nw-terrace-table");s.table(...bh),s.chair(0,-.42,-1);const[a,d]=mo.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;n.obox(a,d,1,0,.43,.43,o,o+.075),n.obox(a,d,1,0,.042,.042,o+.075,o+2.54),n.obox(a,d,1,0,.076,.076,o+2.51,o+2.56);const l=(f,v,h)=>{const x=f*Math.PI/8;return[a+h*Math.cos(x),o+v,d+h*Math.sin(x)]},m=f=>l(f,f%2?1.17:1.08,f%2?.117:.169),g=f=>l(f,2.2,f%2?.054:.08),u=f=>l(f,2.52,.032);for(let f=0;f<16;f++)e.quad(m(f),m(f+1),l(f+1,1.26,.02),l(f,1.26,.02)),e.quad(m(f),g(f),g(f+1),m(f+1)),e.quad(g(f),u(f),u(f+1),g(f+1));const c=r("nw-terrace-dining");c.table(...yh);for(const f of[-1,1])for(const v of[-.25,.25])c.chair(.86+v,.2+f*.75,f);const i=r("nw-terrace-bistro");i.table(...Mh);for(const f of[-1,1])i.chair(.62*f,0,f,!0)}const{grilleStation:kh,lantern:Df,shoulderStations:Ya}=md,zh=-.36,Sh=[{centre:Ya[0],shift:zh},{centre:Ya[1],shift:0},{centre:kh,shift:0}],tc=[1.3,2.2,4.7,5.6,6.5,7.4];function Ph(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(io.gateway.opening[1]-.022),r=Math.cos(o),s=-t*Math.sin(o);return{a:e-.75*r,c:n-.75*s,da:r,dc:s}}function qf(t,o){if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,r,s,a)=>{const d=Math.max(n-t,0,t-r),l=Math.max(s-o,0,o-a);return d*d+l*l<.2*.2};if(t<-.1){const{a:n,c:r,da:s,dc:a}=Ph(o<0?-1:1),d=Math.max(0,Math.min(.75,(t-n)*s+(o-r)*a));return Math.hypot(t-n-d*s,o-r-d*a)<.216}if(o<0)return!1;for(const n of tc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}const wa=a0(io.lane.to,[io.lane.to[0]-io.lane.from[0],io.lane.to[1]-io.lane.from[1]]),Ah=.0101,Fs=.742,Wf=(t,o)=>pt(wa,-t+Ah*o,o);function Lf(t,o){if(Math.abs(t-wa.ox)>2.1||Math.abs(o-wa.oz)>2.1)return!1;const[e,n]=me(wa,t,o),r=-e+Ah*n;return Math.abs(n)>=1.43||Math.abs(r)>=1.43?!1:r<-.705||r>.705&&Math.abs(n)>.705}function Rf(t){const o=(e,n,r,s)=>{const a=s.map(([d,l])=>Wf(d,n*l));n<0&&a.reverse(),e.horizontal(a,r);for(let d=0;d<a.length;d++){const[l,m]=a[d],[g,u]=a[(d+1)%a.length];e.quad([l,-.012,m],[g,-.012,u],[g,r,u],[l,r,m])}};for(const e of[1,-1]){const n=e>0,r=n?5.91:1.67,s=n?7.34:1.81,a=Fs,d=.886,l=d-.006;o(t.painted,e,n?.5:.208,[[a,a],[r,a],[r,d],[d,d],[d,s],[a,s]]),n?o(t.coir,e,.385,[[l,l],[r,l],[r,2.09],[1.93,2.09],[1.93,s],[l,s]]):o(t.coir,e,.138,[[l,l],[r,l],[r,s],[l,s]])}}function Cf(t){const[,o,e]=ms.find(d=>d.id==="cervantes").pts,n=a0(o,[e[0]-o[0],e[1]-o[1]]),r=(d,l,m,g,u,c,i)=>{const[f,v,h,x]=E0(n,l,m,-u,-g),b=([y,k],z)=>[y,z,k];d.quad(b(x,c),b(h,c),b(h,i),b(x,i)),d.quad(b(v,c),b(f,c),b(f,i),b(v,i)),d.horizontal([f,v,h,x],i)};r(t.stucco,.9,6,1.9,2.16,-.02,1.85),r(t.painted,.91,5.99,1.87,2.19,1.85,1.91),ws(t.painted,n,1.85,.91,5.99,-1.9,-1.87),ws(t.painted,n,1.85,.91,5.99,-2.19,-2.16),r(t.painted,.9,6,1.93,2.13,1.91,1.97),r(t.painted,1.8,5.1,.75,.87,0,.2);const[s,a]=pt(n,3.45,-1.385);t.coir.obox(s,a,n.ax,n.az,4.55,1.045,-.01,.138)}function Ff(t){const o=new Ke,e=(s,a,d,l,m,g)=>{const[u,c]=pt(wa,-(s+a)/2,(d+l)/2);o.obox(u,c,wa.ax,wa.az,a-s,l-d,m,g)};o.seed=-1,e(.768,1.205,-Fs,Fs,-.006,.0015),o.seed=0,e(.9,1.06,-Fs,Fs,.0015,.003),o.seed=1,e(.9,.914,-Fs,Fs,.003,.006),e(1.046,1.06,-Fs,Fs,.003,.006);for(let s=0;s<=49;s++){const a=(s-24.5)*.03;e(.914,1.046,Math.max(-Fs,a-.008),Math.min(Fs,a+.008),.003,.006)}const n=Be({key:"elena-corner-drain",surface:`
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
}`}),r=new c0(o.build(),n);r.name="elena-corner-drain",r.receiveShadow=!0,t.add(r)}function ws(t,o,e,n,r,s,a){t.horizontal(E0(o,n,r,s,a),e,!1)}function Ih(t){const o=(n,r,s,a,d,l,m)=>{const[g,u]=pt(t,(r+s)/2,(a+d)/2);n.obox(g,u,t.ax,t.az,s-r,d-a,l,m)};return{box:o,cap:(n,r,s,[a,d,l,m],[g,u,c,i])=>{o(n,a,d,l,m,r,s),a<g&&ws(n,t,r,a,g,l,m),u<d&&ws(n,t,r,u,d,l,m),l<c&&ws(n,t,r,g,u,l,c),i<m&&ws(n,t,r,g,u,i,m)}}}function Nf(t){const{from:o,to:e}=io.lane,n=a0(o,[e[0]-o[0],e[1]-o[1]]),{box:r,cap:s}=Ih(n);r(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:d,width:l}=io.gardenWindow,m=-1.5-l/2,g=-1.5+l/2,u=a+d;r(t.timberDark,19.675,19.715,m,g,a,u);for(let p=0;p<24;p++){const M=a+p*d/24;r(t.timberDark,19.713,19.73,m+.025,g-.025,M,M+d/24-.007),p>0&&ws(t.timberDark,n,M,19.715,19.73,m+.025,g-.025)}r(t.painted,19.66,19.84,m-.045,g+.045,a-.075,a-.021),ws(t.painted,n,a-.075,19.68,19.84,m-.045,g+.045),s(t.terra,a-.021,a+.005,[19.66,19.855,m-.053,g+.053],[19.66,19.84,m-.045,g+.045]);for(let p=0;p<=6;p++){const M=m+.02+p*(l-.04)/6;r(t.ironG,19.782,19.802,M-.009,M+.009,a,u)}for(const p of[a+.05,u-.055]){r(t.ironG,19.798,19.822,m,g,p,p+.023);for(const M of[m+.02,g-.02])r(t.ironG,19.672,19.8,M-.012,M+.012,p,p+.023)}const c=pt(n,18.55,1.16),i=pt(n,19.55,.819),f=i[0]-c[0],v=i[1]-c[1],h=Math.hypot(f,v);t.painted.obox((c[0]+i[0])/2,(c[1]+i[1])/2,f/h,v/h,h,.119,0,.202),r(t.painted,19.985,20.099,.826,1.11,0,.201);for(const p of[-1,1]){const M=p*(r0+.125),P=(A,G,T,_,I)=>{const[E,D]=pt(Pe,(A+G)/2,M);t.painted.obox(E,D,Pe.ax,Pe.az,G-A,2*T,_,I),ws(t.painted,Pe,_,A,G,M-T,M+T)};P(-.325,-.29,.153,.776,1.633),P(-.339,.014,.182,1.633,1.67),P(-.357,.043,.201,1.67,1.75),P(-.367,.049,.206,1.75,1.768)}const{station:x,offset:b}=Df,y=(p,M,P,A,G,T)=>{r(t.ironB,p,M,P,A,G,T),ws(t.ironB,n,G,p,M,P,A)};y(x-.044,x+.044,1.333,1.373,1.816,2.112);for(const p of[1.86,2.046])y(x-.018,20.076,1.35,1.389,p,p+.032);y(x-.016,x+.016,b-.016,1.35,1.971,2.001),y(x-.021,x+.021,b-.021,b+.021,1.95,2.04);const k=(p,M)=>{const P=p/28,A=P*Math.PI*1.7,G=.128-.105*P+(M<2?.009:-.009),[T,_]=pt(n,x+(M===0||M===3?.011:-.011),1.208+G*Math.cos(A));return[T,1.93-G*Math.sin(A),_]};for(let p=0;p<28;p++)for(let M=0;M<4;M++){const P=(M+1)%4;t.ironB.quad(k(p,M),k(p,P),k(p+1,P),k(p+1,M))}t.ironB.quad(k(28,0),k(28,1),k(28,2),k(28,3));const z=(p,M,P)=>y(x-p,x+p,b-p,b+p,M,P);z(.047,2.021,2.04),z(.081,2.04,2.066),z(.129,2.292,2.316),z(.032,2.36,2.381),z(.015,2.381,2.431);const S=(p,M,P,A,G,T)=>{const _=(I,E,D,R=0)=>{const j=I%4<2?1:-1,q=(I+1)%4<2?1:-1,[C,F]=pt(n,x+j*E-q*R,b+q*E+j*R);return[C,D,F]};for(let I=0;I<4;I++)if(p.quad(_(I,P,M),_(I+1,P,M),_(I+1,G,A),_(I,G,A)),T)for(const E of[I,I+1]){const D=E===I?T:-T,R=_(E,P+.002,M),j=_(E,P+.002,M,D),q=_(E,G+.002,A,D),C=_(E,G+.002,A);D>0?t.ironB.quad(R,j,q,C):t.ironB.quad(j,R,C,q)}};S(t.ceramic,2.065,.072,2.294,.112,.012),S(t.ironB,2.315,.121,2.369,.03,0),S(t.ironB,2.384,.014,2.404,.027,0),S(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((c[0]+i[0])/2+.15*n.cx,(c[1]+i[1])/2+.15*n.cz,f/h,v/h,h,.18,0,.174),r(t.coir,19.51,19.994,.864,1.34,0,.175),r(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:p,shift:M}of Sh){const[P,A]=pt(n,0,M);Vf(t,{...n,ox:P,oz:A},p,M?2.24:2.04)}Rf(t),Cf(t),r(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),r(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),r(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),r(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),r(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),r(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Vf(t,o,e,n){const{box:r,cap:s}=Ih(o),a=(l,m,g,u,c,i,f)=>r(l,e+m,e+g,u,c,i,f);a(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),a(t.painted,-.565,.565,1.925,n,.34,1.82),a(t.painted,-.63,.63,1.57,2.02,.055,.37),ws(t.painted,o,.055,e-.63,e+.63,1.57,2.02),s(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),a(t.terra,-.475,.475,1.805,1.95,1.365,1.404),ws(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),ws(t.stucco,o,1.81,e-.565,e+.565,n,2.415),s(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),s(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const l of[.46,1.14,1.98,2.39]){a(t.ironG,-.557,.557,1.606,1.629,l,l+.018);for(const m of[-.548,.548])a(t.ironG,m-.01,m+.01,1.615,1.932,l,l+.018)}const d=(l,m,g)=>{const[u,c]=pt(o,e+l,m);return[u,g,c]};for(let l=0;l<11;l++){const m=(l-5)*.109,g=l%2===1,u=(i,f)=>{const v=g?20:1,h=(x,b)=>{const y=Math.PI*(4*x/v+b/2+.25);return d(m+.013*Math.cos(y),1.608+.013*Math.sin(y),i+(f-i)*x/v)};for(let x=0;x<v;x++)for(let b=0;b<4;b++)t.ironG.quad(h(x,b),h(x+1,b),h(x+1,b+1),h(x,b+1))};if(!g){u(.4,2.409);continue}u(.4,1.526),u(1.654,2.409);const c=(i,f,v)=>{const h=Math.PI*i/8;return d(m+(.045+f)*Math.cos(h),v,1.59+(.069+f)*Math.sin(h))};for(let i=0;i<16;i++){for(const f of[1.598,1.618]){const v=f===1.618?i:i+1,h=2*i+1-v;t.ironG.quad(c(v,.008,f),c(h,.008,f),c(h,-.008,f),c(v,-.008,f))}for(const f of[-.008,.008]){const v=f<0?i:i+1,h=2*i+1-v;t.ironG.quad(c(v,f,1.618),c(h,f,1.618),c(h,f,1.598),c(v,f,1.598))}}}}function Bf(t,o){const e=new Ke;for(const{centre:s,shift:a}of Sh){const[d,l]=pt(o,0,a),m={...o,ox:d,oz:l},g=(u,c,i,f,v,h)=>{const[x,b]=pt(m,s+u,(i+f)/2);e.obox(x,b,m.ax,m.az,c,f-i,v,h)};e.seed=-1,g(0,.88,1.896,1.95,1.4,2.425);for(const u of[-.22,.22]){e.seed=0;for(const c of[u-.194,u+.194])g(c,.044,1.853,1.904,1.403,2.43);for(const c of[1.403,1.889,2.377]){g(u,.35,1.852,1.905,c,c+.052);const i=s+u;c>1.404&&ws(e,m,c,i-.172,i+.172,1.852,1.896)}for(let c=0;c<22;c++){e.seed=1+c+(u>0?22:0);const i=1.456+.039*c+(c>=11?.052:0),f=(h,x,b)=>{const[y,k]=pt(m,s+u+h*.174,1.852+x);return[y,i+b,k]},v=(h,x,b,y)=>e.quad(f(1,h,x),f(-1,h,x),f(-1,b,y),f(1,b,y));v(0,0,0,.007),v(0,.007,.003,.0115),v(.003,.0115,.048,.034),v(.048,.024,0,0)}}}const n=Be({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${Ya[0]}) < 1.;
  float u = gate ? station - ${Ya[0]} :
    (abs(station - ${Ya[1]}) < 1. ? station - ${Ya[1]} : station - ${kh});
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852 - (gate ? ${zh} : 0.);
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
}`}),r=new c0(e.build(),n);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function $f(t,o){const{from:e,to:n}=io.lane,r=a0(e,[n[0]-e[0],n[1]-e[1]]);Bf(t,r),Ff(t);const s=(P,A,G)=>{const[T,_]=pt(r,P,A);return new it(T,G,_)},a=Ut(2461),d=new Ke,l=[],m=[],g=new it(0,1,0),u=(P,A,G,T)=>{const _=A.clone().sub(P).normalize(),I=new it(-r.cx,0,-r.cz).cross(_).normalize(),E=_.clone().cross(I),D=(q,C,F)=>{const N=F*Math.PI/3;return q.clone().addScaledVector(I,C*Math.cos(N)).addScaledVector(E,C*Math.sin(N)).toArray()},R=P.clone().addScaledVector(_,-G*.55),j=A.clone().addScaledVector(_,T*.55);for(let q=0;q<6;q++)d.quad(D(R,G,q),D(R,G,q+1),D(j,T,q+1),D(j,T,q))},c=(P,A)=>{u(P,A,.007,.002);for(let G=0;G<9;G++){const T=P.clone().lerp(A,.2+.1*G),_=G*2.4+a()*.5,I=new it(Math.cos(_),a()-.53,Math.sin(_)).normalize(),E=new _s().setFromUnitVectors(g,I);E.multiply(new _s().setFromAxisAngle(g,a()*Math.PI));const D=.061+.047*a();l.push(new X0().compose(T,E,new it(D,D,D))),m.push(new ue(.066,.147,.031).multiplyScalar(.58+a()*.83))}},i=(P,A,G)=>{const T=new Js(P),_=6*(P.length-1),I=T.getPoints(_),E=new it(-r.cx,0,-r.cz),D=I.map((R,j)=>{const q=T.getTangent(j/_),C=E.clone().cross(q).normalize(),F=q.clone().cross(C),N=Ve.lerp(A,G,j/_)*(1+.06*Math.cos(1.2*j));return Array.from({length:10},($,V)=>{const Y=V*Math.PI/5+.016*j,H=N*(1+.09*Math.cos(3*Y+.13*j));return R.clone().addScaledVector(C,H*Math.cos(Y)).addScaledVector(F,H*Math.sin(Y)).toArray()})});for(let R=1;R<D.length;R++){const j=D[R-1],q=D[R];for(let C=0;C<10;C++)d.quad(j[C],j[(C+1)%10],q[(C+1)%10],q[C])}return I},f=s(28.33,1.875,1.015),v=i([s(28.28,1.83,0),s(28.29,1.87,.48),s(28.31,1.89,.82),f,s(28.43,1.84,1.19),s(28.47,1.79,1.36),s(28.46,1.81,1.58),s(28.41,1.84,1.74),s(28.34,1.87,1.88)],.064,.026),h=[i([f,s(28.27,1.89,1.14),s(28.2,1.87,1.23),s(28.03,1.85,1.26),s(27.79,1.82,1.39)],.044,.019),i([v[24],s(28.49,1.77,1.24),s(28.53,1.73,1.37)],.022,.006),i([v[48],s(28.23,1.86,1.93),s(28.06,1.85,2.04),s(27.94,1.82,2.18),s(27.81,1.81,2.42)],.029,.012),i([v[43],s(28.43,1.78,1.96),s(28.39,1.76,2.11),s(28.32,1.79,2.32)],.019,.005),i([v[17],s(28.33,1.78,.99),s(28.24,1.77,1.15)],.015,.005)];for(const P of h)for(let A=0;A<7;A++){const G=P[Math.round((P.length-1)*(.13+.14*A))],T=new it((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);c(G,G.clone().add(T).addScaledVector(new it(r.cx,0,r.cz),-.105))}for(let P=0;P<13;P++){const A=18.65+.1*P,G=Math.max(1.04,1.32-.341*(A-18.55)),T=s(A,G,.15),_=s(A,G,.35+a()*.09);u(T,_,.016,.011);for(let I=0;I<11;I++){const E=I*2.4+a()*.3,D=s(A+.105*Math.cos(E),G+.15*Math.sin(E),.43+a()*.21);c(T.clone().lerp(_,.35+.065*I),D)}}const x=[i([h[0][12],s(28.16,1.83,1.36),s(28.22,1.81,1.51)],.024,.008),i([h[0][20],s(27.87,1.83,1.48),s(27.91,1.85,1.67),s(27.86,1.84,1.83),h[2][15]],.028,.008),i([h[2][7],s(28.15,1.82,2.08),s(28.21,1.81,2.32),s(28.16,1.8,2.53)],.015,.004)],b=new it(-r.cx,0,-r.cz),y=new it(r.ax,0,r.az),k=(P,A,G,T,_)=>{const I=new _s().setFromUnitVectors(g,A.normalize());I.multiply(new _s().setFromAxisAngle(g,a()*Math.PI)),l.push(new X0().compose(P,I,new it(G*T,G,G))),m.push(_)};for(const P of[...x,h[0],h[2],h[3],v.slice(15)])for(let A=2;A<P.length;A+=3){const G=P[A],T=a()*.18+.055,_=G.clone().addScaledVector(y,(a()-.5)*.3).addScaledVector(b,.045+a()*.105).addScaledVector(g,T);u(G,_,.005,.0018);for(let I=0;I<8;I++){const E=I*2.4+A,D=y.clone().multiplyScalar(Math.cos(E)).addScaledVector(b,.4+.65*Math.sin(E)).addScaledVector(g,a()-.9),R=new ue(.042,.087,.027).lerp(new ue(.145,.182,.044),a()**3);k(G.clone().lerp(_,.16+.12*I),D,.078+.046*a(),1.24,R)}}const z=(P,A,G,T)=>{const _=s(P,1.45,A);for(let I=0;I<212;I++){const E=.5+.5*Math.cos(I*2.39996),D=a()*Math.PI*1.26-.63*Math.PI,R=1.36*E-.36,j=Math.sqrt(1-R*R),q=y.clone().multiplyScalar(j*Math.sin(D)).addScaledVector(b,j*Math.cos(D)).addScaledVector(g,.85*R),C=_.clone().addScaledVector(q,G*.87),F=_.clone().addScaledVector(q,G*(.96+.12*a())).addScaledVector(g,.015+a()*.032);u(C,F,.003,.0016);const $=T&&a()<.29?new ue(.32,.35,.076):new ue(.059,.126,.038);for(let V=0;V<5;V++){const Y=2.4*V+I,H=q.clone().multiplyScalar(.6).addScaledVector(g,.24+a()*.56).addScaledVector(b,.85*Math.cos(Y)).addScaledVector(y,.85*Math.sin(Y)),dt=$.clone().multiplyScalar((.54+a()*.82)*(.82+.38*E));k(C.clone().lerp(F,.32+.17*V),H,.071+a()*.043,1.08,dt)}}};z(28.05,.45,.395,!0),z(29.85,.45,.395,!1);const S=new uo;S.setAttribute("position",new G0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),S.setAttribute("uv",new G0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),S.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),S.computeVertexNormals();const p=new Zi(S,o.leaves,l.length);l.forEach((P,A)=>{p.setMatrixAt(A,P),p.setColorAt(A,m[A])});const M=new c0(d.build(),o.bark);M.name="elena-grille-cane",p.name="elena-grille-leaves";for(const P of[M,p])P.castShadow=P.receiveShadow=!0,t.add(P)}const Uf=new Set(xn.map(t=>t.id)),Of=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),Xe=(t,o,e)=>[t,o,e],s0=(t,o,e)=>new it(t,o,e);function Hf(){const t=Be({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Gs(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Ws(t,o){return Vo(t)>0===o?t:[...t].reverse()}function Yf(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],r=t[(e+1)%t.length],s=t[(e+2)%t.length],a=(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0]);if(Math.abs(a)<1e-4)continue;const d=a>0?1:-1;if(o===0)o=d;else if(o!==d)return!1}return o!==0}function Bs(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,_t(e,n));return Number.isFinite(o)?o:-1}function Vt(t,o,e,n,r,s,a,d,l,m=d){if(s<=1e-4||a<=1e-4||l<=d)return;const g=-r,u=n,c=s*.5,i=a*.5,f=(z,S)=>[o+n*z+g*S,e+r*z+u*S],v=f(-c,-i),h=f(c,-i),x=f(c,i),b=f(-c,i),y=d-m,k=(z,S)=>t.quad(Xe(z[0],d,z[1]),Xe(S[0],d,S[1]),Xe(S[0],l,S[1]),Xe(z[0],l,z[1]),0,y);k(h,v),k(x,h),k(b,x),k(v,b),t.quad(Xe(v[0],l,v[1]),Xe(b[0],l,b[1]),Xe(x[0],l,x[1]),Xe(h[0],l,h[1])),t.quad(Xe(h[0],d,h[1]),Xe(x[0],d,x[1]),Xe(b[0],d,b[1]),Xe(v[0],d,v[1]))}function _0(t,o,e,n,r,s,a=r,d=s,l=Math.min(r,a),m=t,g=t){const u=e[0]-o[0],c=e[1]-o[1],i=Math.hypot(u,c);if(i<.01||s<=r||d<=a)return;const f=u/i,h=-(c/i)*n*.5,x=f*n*.5,b=[o[0]-h,o[1]-x],y=[o[0]+h,o[1]+x],k=[e[0]-h,e[1]-x],z=[e[0]+h,e[1]+x],S=r-l,p=a-l;m.quadUV(Xe(k[0],a,k[1]),Xe(b[0],r,b[1]),Xe(b[0],s,b[1]),Xe(k[0],d,k[1]),[0,p],[i,S],[i,s-l],[0,d-l]),g.quadUV(Xe(y[0],r,y[1]),Xe(z[0],a,z[1]),Xe(z[0],d,z[1]),Xe(y[0],s,y[1]),[0,S],[i,p],[i,d-l],[0,s-l]),t.quadUV(Xe(b[0],r,b[1]),Xe(y[0],r,y[1]),Xe(y[0],s,y[1]),Xe(b[0],s,b[1]),[0,S],[n,S],[n,s-l],[0,s-l]),t.quadUV(Xe(z[0],a,z[1]),Xe(k[0],a,k[1]),Xe(k[0],d,k[1]),Xe(z[0],d,z[1]),[0,p],[n,p],[n,d-l],[0,d-l]),t.quad(Xe(b[0],s,b[1]),Xe(y[0],s,y[1]),Xe(z[0],d,z[1]),Xe(k[0],d,k[1])),t.quad(Xe(k[0],a,k[1]),Xe(z[0],a,z[1]),Xe(y[0],r,y[1]),Xe(b[0],r,b[1]))}function B0(t,o,e,n,r,s=r,a=.08){const d=e[0]-o[0],l=e[1]-o[1],m=Math.hypot(d,l);if(m<.01)return;const g=d/m,u=l/m,c=-u,i=g,f=.02,v=[o[0]-g*f,o[1]-u*f],h=[e[0]+g*f,e[1]+u*f],x=n*.5,b=n*.34,y=a*.42;c1(t,[[Xe(v[0]-c*x,r,v[1]-i*x),Xe(v[0]-c*x,r+y,v[1]-i*x),Xe(v[0]+c*x,r+y,v[1]+i*x),Xe(v[0]+c*x,r,v[1]+i*x)],[Xe(h[0]-c*x,s,h[1]-i*x),Xe(h[0]-c*x,s+y,h[1]-i*x),Xe(h[0]+c*x,s+y,h[1]+i*x),Xe(h[0]+c*x,s,h[1]+i*x)]]),c1(t,[[Xe(v[0]-c*x,r+y,v[1]-i*x),Xe(v[0]-c*b,r+a,v[1]-i*b),Xe(v[0]+c*b,r+a,v[1]+i*b),Xe(v[0]+c*x,r+y,v[1]+i*x)],[Xe(h[0]-c*x,s+y,h[1]-i*x),Xe(h[0]-c*b,s+a,h[1]-i*b),Xe(h[0]+c*b,s+a,h[1]+i*b),Xe(h[0]+c*x,s+y,h[1]+i*x)]])}function Ho(t,o,e,n,r,s=[],a=n){const d=Gs(e),l=Vo(d);if(d.length<3||Math.abs(l)<.1||r<=n)return;const m=l>0?d:[...d].reverse(),g=s.map(Gs).filter(i=>i.length>=3&&Math.abs(Vo(i))>.05).map(i=>Vo(i)<0?i:[...i].reverse());o.horizontal(m,r,!0,void 0,g),t.horizontal(m,n,!1,void 0,g);const u=n-a,c=(i,f)=>{const h=Vo(i)>0===f?i:[...i].reverse();for(let x=0;x<h.length;x++){const b=h[x],y=h[(x+1)%h.length];Math.hypot(y[0]-b[0],y[1]-b[1])<1e-4||t.quad(Xe(y[0],n,y[1]),Xe(b[0],n,b[1]),Xe(b[0],r,b[1]),Xe(y[0],r,y[1]),0,u)}};c(m,!0);for(const i of g)c(i,!1)}function Xf(t,o,e,n,r=[]){const s=Gs(e);if(s.length<3||Math.abs(Vo(s))<.25)return;const a=Ws(s,!0),d=r.map(Gs).filter(l=>l.length>=3&&Math.abs(Vo(l))>.1).map(l=>Ws(l,!1));for(let l=0;l<a.length;l++){const m=a[l],g=a[(l+1)%a.length],u=g[0]-m[0],c=g[1]-m[1],i=Math.hypot(u,c);if(i<.1)continue;const f=c/i,v=-u/i,h=(m[0]+g[0])*.5+f*.06,x=(m[1]+g[1])*.5+v*.06;Vt(o,h,x,u/i,c/i,i+.16,.24,n-.06,n+.14)}if(d.length===0&&Yf(a)){const[l,m]=Ma(a),g=n+.12,u=n+.72,c=a.map(([f,v])=>[zt(f,l,.34),zt(v,m,.34)]),i=a.map(([f,v])=>{const h=f-l,x=v-m,b=Math.hypot(h,x)||1;return[f+h/b*.14,v+x/b*.14]});for(let f=0;f<a.length;f++){const v=(f+1)%a.length;t.quad(Xe(i[v][0],g,i[v][1]),Xe(i[f][0],g,i[f][1]),Xe(c[f][0],u,c[f][1]),Xe(c[v][0],u,c[v][1]))}t.horizontal(c,u,!0)}else Ho(t,t,a,n+.02,n+.24,d)}function e2(t,o,e,n,r,s,a,d,l,m,g,u=!0){const c=o(t.base.glass),i=o(t.base.timberDark),f=o(t.plaster);Vt(c,e+a*.02,n+d*.02,r,s,m,.04,l+.04,l+g-.04),Vt(i,e+a*.032,n+d*.032,r,s,m+.06,.05,l,l+.05),Vt(i,e+a*.032,n+d*.032,r,s,m+.06,.05,l+g-.05,l+g);for(const v of[-.5,0,.5])Vt(i,e+r*(v*m)+a*.035,n+s*(v*m)+d*.035,r,s,.045,.05,l+.04,l+g-.04);if(Vt(f,e+a*.055,n+d*.055,r,s,m+.14,.11,l-.05,l+.01),u){const v=m*.44;for(const h of[-1,1]){const x=h*(m*.5+v*.5+.03);Vt(i,e+r*x+a*.04,n+s*x+d*.04,r,s,v,.04,l+.02,l+g-.02)}}}function xa(t,o,e,n,r,s,a,d,l,m,g,u,c=.035){Vt(e(t),n+d*(c*.5),r+l*(c*.5),s,a,g+.05,c,m-u*.5-.025,m+u*.5+.025),Vt(e(o),n+d*(c+.012),r+l*(c+.012),s,a,g,.024,m-u*.5,m+u*.5)}function Mo(t,o,e,n,r,s,a=r,d=s){const l=e[0]-o[0],m=e[1]-o[1],g=Math.hypot(l,m);if(g<.16)return;const u=s-.08,c=d-.08;if(u<=r+.05||c<=a+.05)return;const i=Math.min(.06,g*.15),f=l/g,v=m/g,h=[o[0]+f*i,o[1]+v*i],x=[e[0]-f*i,e[1]-v*i],b=Math.max(.02,n-.22);_0(t,h,x,b,r,u,a,c)}function o2(t,o){const e=Gs(t),n=Math.abs(Vo(e));if(e.length<3||n<1)return null;const r=Ws(e,!0),s=r.length,a=[];for(let l=0;l<s;l++){const m=r[(l-1+s)%s],g=r[l],u=r[(l+1)%s],c=g[0]-m[0],i=g[1]-m[1],f=Math.hypot(c,i),v=u[0]-g[0],h=u[1]-g[1],x=Math.hypot(v,h);if(f<1e-4||x<1e-4)return null;const b=-i/f,y=c/f,k=-h/x,z=v/x,S=b+k,p=y+z,M=Math.hypot(S,p);if(M<.001)a.push([g[0]+b*o,g[1]+y*o]);else{const P=S/M,A=p/M,G=P*b+A*y,T=xo(o/Math.max(.35,G),o*.5,o*2.4);a.push([g[0]+P*T,g[1]+A*T])}}if(Vo(a)<Math.max(.25,n*.2))return null;for(const l of a)if(!R0(l[0],l[1],r))return null;return a}function ba(t,o,e,n,r=.14){const s=n-.08;if(s<=e+.1)return;const a=o2(o,r)??o2(o,r*.65);if(a){Ho(t,t,a,e,s);return}const d=Ws(Gs(o),!0);for(let l=0;l<d.length;l++){const m=d[l],g=d[(l+1)%d.length],u=g[0]-m[0],c=g[1]-m[1],i=Math.hypot(u,c);if(i<.6)continue;const f=-c/i,v=u/i,h=u/i,x=c/i,b=[m[0]+h*.2+f*r,m[1]+x*.2+v*r],y=[g[0]-h*.2+f*r,g[1]-x*.2+v*r];R0((b[0]+y[0])*.5,(b[1]+y[1])*.5,d)&&_0(t,b,y,.04,e,s)}}function Zf(t,o,e,n,r,s,a,d){const l=Math.hypot(n,r)||1,m=n/l,u=r/l,c=-m,i=a*.5,f=d*.5,v=Xe(o-u*i,s-f,e-c*i),h=Xe(o+u*i,s-f,e+c*i),x=Xe(o+u*i,s+f,e+c*i),b=Xe(o-u*i,s+f,e-c*i);t.quadUV(v,h,x,b,[0,0],[1,0],[1,1],[0,1])}function Bn(t,o,e,n,r,s,a,d,l,m,g=.024,u,c=.025){const i=Math.hypot(s,a)||1,f=s/i,v=a/i,h=v,x=-f;if(u){const b=Math.max(.014,g-.004);Vt(o(u),n+f*(b*.5+.002),r+v*(b*.5+.002),h,x,l+c*2,b,d-m*.5-c,d+m*.5+c)}Zf(o(t.sign(e)),n+f*g,r+v*g,f,v,d,l,m)}function Kf(t,o,e,n,r,s,a){const d=Math.hypot(r,s)||1,l=r/d,m=s/d,g=-m,u=l,c=o(t.base.ironBlack),i=o(t.base.timberDark),f=1.65;for(const v of[-.72,.72]){const h=e+g*v,x=n+u*v;Vt(c,h+l*.2,x+m*.2,g,u,.055,.06,a-.06,a+.44),Vt(c,h-l*.22,x-m*.22,g,u,.055,.06,a-.06,a+.44),Vt(c,h-l*.01,x-m*.01,g,u,.05,.48,a+.41,a+.46),Vt(c,h+l*.02,x+m*.02,g,u,.045,.42,a+.61,a+.65),Vt(c,h+l*.2,x+m*.2,g,u,.045,.045,a+.44,a+.63),Yt(c,s0(h-l*.22,a+.42,x-m*.22),s0(h-l*.31,a+.86,x-m*.31),.022,.018,6)}Vt(c,e,n,g,u,f-.16,.04,a+.38,a+.42);for(const v of[.18,.06,-.06,-.18])Vt(i,e+l*v,n+m*v,g,u,f,.085,a+.44,a+.475);for(const[v,h]of[[-.24,.56],[-.27,.69],[-.3,.82]])Vt(i,e+l*v,n+m*v,g,u,f,.045,a+h-.04,a+h+.04)}function s2(t,o,e,n,r,s,a=1.36,d=1.02,l=1.32){const m=o(t.greyBin),g=o(t.base.ironBlack),u=o(t.base.steel),c=_t(e,n),i=-s,f=r,v=.1;for(const b of[-a*.38,a*.38])for(const y of[-d*.36,d*.36]){const k=e+r*b+i*y,z=n+s*b+f*y;Vt(g,k,z,r,s,.18,.08,c-.01,c+v*2)}const h=c+v*1.8,x=c+l-.14;Vt(m,e,n,r,s,a,d,h,x,c),Vt(m,e,n,r,s,a+.08,d+.08,x-.08,x+.02,c);for(const b of[-a*.28,0,a*.28])Vt(m,e+r*b,n+s*b,r,s,.06,d+.05,h+.08,x-.08,c);Vt(g,e,n,r,s,a+.04,d+.04,x+.02,x+.12),Vt(g,e,n,r,s,a-.08,d-.14,x+.12,c+l);for(const b of[-1,1])Vt(u,e+r*(b*(a*.5+.05)),n+s*(b*(a*.5+.05)),r,s,.08,.08,x-.24,x-.16)}function Jf(t,o,e,n,r,s,a,d,l,m,g){const u=o(t.plaster),c=o(t.base.glass),i=o(t.base.timberDark),f=o(t.base.ironGreen),v=m*.5,h=l+g-v,x=10;for(let y=0;y<x;y++){const k=-v+m*y/x,z=-v+m*(y+1)/x,S=(k+z)*.5,p=Math.sqrt(Math.max(0,v*v-S*S)),M=z-k+.004;Vt(c,e+r*S+a*.02,n+s*S+d*.02,r,s,M,.04,l+.03,h+p);const P=v+.07,A=Math.sqrt(Math.max(0,P*P-S*S));Vt(u,e+r*S+a*.04,n+s*S+d*.04,r,s,M+.01,.06,h+p,h+A)}Vt(u,e+a*.06,n+d*.06,r,s,m+.2,.12,l-.07,l+.02);for(const y of[-1,1])Vt(i,e+r*(y*(v+.02))+a*.03,n+s*(y*(v+.02))+d*.03,r,s,.05,.05,l,h);const b=.065;for(const y of[-.72,-.36,0,.36,.72]){const k=y*v,z=h+Math.sqrt(Math.max(0,v*v-k*k))-.02;Yt(f,s0(e+r*k+a*b,l+.01,n+s*k+d*b),s0(e+r*k+a*b,z,n+s*k+d*b),.012,.012,6)}for(const y of[l+.35,h])Yt(f,s0(e-r*v+a*b,y,n-s*v+d*b),s0(e+r*v+a*b,y,n+s*v+d*b),.012,.012,6)}function Ca(t,o,e,n,r,s,a,d,l,m,g,u=.22){const c=o(t.plaster),i=o(t.base.glass),f=o(t.base.ironBlack),v=o(t.base.timberDark),h=m*.5,x=Math.min(h,g*u),b=l+g-x,y=10;for(let k=0;k<y;k++){const z=-h+m*k/y,S=-h+m*(k+1)/y,p=(z+S)*.5,M=S-z+.004,P=p/h,A=b+x*Math.sqrt(Math.max(0,1-P*P));Vt(f,e+r*p+a*.018,n+s*p+d*.018,r,s,M,.036,l+.02,A),Vt(i,e+r*p+a*.032,n+s*p+d*.032,r,s,M,.022,l+.05,A-.03);const G=h+.08,T=p/G,_=b+(x+.08)*Math.sqrt(Math.max(0,1-T*T));Vt(c,e+r*p+a*.048,n+s*p+d*.048,r,s,M+.012,.08,A,_)}for(const k of[-1,1])Vt(c,e+r*(k*(h+.045))+a*.042,n+s*(k*(h+.045))+d*.042,r,s,.09,.075,l,b+.02),Vt(v,e+r*(k*(h-.02))+a*.038,n+s*(k*(h-.02))+d*.038,r,s,.036,.035,l+.03,b);Vt(v,e+a*.04,n+d*.04,r,s,.036,.035,l+.03,l+g-.04),Vt(c,e+a*.06,n+d*.06,r,s,m+.2,.12,l-.055,l+.015),Vt(f,e+a*.04,n+d*.04,r,s,m+.14,.04,l-.075,l-.055)}function Qf(t,o){const e=F2(),n=o(t.plaster),r=o(t.base.soil),[s,a]=e.s,d=e.wall*.5,l=e.o[0]-d,m=e.o[1]+d,g=(l+m)*.5,u=(c,i,f,v,h)=>{const x=P0(c[0],c[1]),b=P0(i[0],i[1]),y=_t(x[0],x[1]),k=_t(b[0],b[1]);_0(f,x,b,v,y-.3,y+h,k-.3,k+h)};u([s,l],[a,l],n,e.wall,e.height),u([s,m],[a,m],n,e.wall,e.height),u([s+d,l-d],[s+d,m+d],n,e.wall,e.height),u([a-d,l-d],[a-d,m+d],n,e.wall,e.height),u([s+d,g],[a-d,g],r,Math.abs(l-m)-e.wall,e.height-.06)}function tp(t,o,e){const n=o(t.base.ironBlack),r=o(t.base.steel),[s,a]=Yo.wall.points,d=us(Yo.wall.top),l=.26,m=Math.max(1,Math.round(x1/12)),g=(a[0]-s[0])/x1,u=(a[1]-s[1])/x1,c=Array.from({length:m+1},(z,S)=>{const p=S/m,M=zt(s[0],a[0],p),P=zt(s[1],a[1],p),A=l*.5;return{u:p*x1,g:_t(M,P),left:[M+u*A,P-g*A],right:[M-u*A,P+g*A]}}),i=(z,S,p,M,P,A)=>e.quadUV(Xe(z[0],S-.3,z[1]),Xe(M[0],P-.3,M[1]),Xe(M[0],d,M[1]),Xe(z[0],d,z[1]),[p,-.3],[A,-.3],[A,d-P],[p,d-S]);for(let z=0;z<m;z++){const S=c[z],p=c[z+1];i(p.left,p.g,p.u,S.left,S.g,S.u),i(S.right,S.g,S.u,p.right,p.g,p.u)}const f=c[0],v=c[m];i(f.left,f.g,0,f.right,f.g,l),i(v.right,v.g,0,v.left,v.g,l),B0(e,s,a,l+.08,d,d,.09);const h=Math.min(...c.map(z=>z.g))-.3;Mo(o(t.plaster),s,a,l,h,d);const x=is.ax,b=is.az,y=-is.cx,k=-is.cz;for(const z of[-2.5,-3.25,-4,-4.75,-5.5]){const[S,p]=co(z,l*.5),P=_t(S,p)+.16,A=.24;Vt(e,S+y*.01,p+k*.01,x,b,A+.07,.03,P-.035,P+A+.035),Vt(n,S+y*.022,p+k*.022,x,b,A,.024,P,P+A);for(const G of[.33,.67])Vt(r,S+y*.034,p+k*.034,x,b,A-.02,.014,P+A*G-.01,P+A*G+.01)}}function ep(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=Yo.gatehouse.ring,[a,d]=Ma(s),l=_t(a,d),m=Bs(s),g=l+Yo.gatehouse.height;Ho(e,e,s,m-.3,g,[],l),ba(n,s,m-.3,g,.14);const u=Ws(Gs(s),!0);for(let c=0;c<u.length;c++){const i=u[c],f=u[(c+1)%u.length],v=f[0]-i[0],h=f[1]-i[1],x=Math.hypot(v,h),b=h/x,y=-v/x;Vt(r,(i[0]+f[0])*.5+b*.05,(i[1]+f[1])*.5+y*.05,v/x,h/x,x+.16,.16,g-.14,g-.03),B0(e,i,f,.3,g,g,.1)}for(const c of ds.windows){const i=s[c.face[0]],f=s[c.face[1]],v=f[0]-i[0],h=f[1]-i[1],x=Math.hypot(v,h),b=v/x,y=h/x;let k=h/x,z=-v/x;const S=zt(i[0],f[0],c.along),p=zt(i[1],f[1],c.along);(S-a)*k+(p-d)*z<0&&(k=-k,z=-z),Jf(t,o,S,p,b,y,k,z,l+c.sill,c.width,c.height)}{const c=ds.plaque,i=s[c.face[0]],f=s[c.face[1]],v=f[0]-i[0],h=f[1]-i[1],x=Math.hypot(v,h),b=v/x,y=h/x;let k=h/x,z=-v/x;const S=zt(i[0],f[0],c.along),p=zt(i[1],f[1],c.along);(S-a)*k+(p-d)*z<0&&(k=-k,z=-z),xa(t.base.ceramicWhite,t.base.ceramicBlue,o,S,p,b,y,k,z,l+c.y,c.width,c.height)}for(const c of ds.wings){const i=c.from,f=c.to,v=_t(i[0],i[1]),h=_t(f[0],f[1]);_0(e,i,f,c.thickness,v-.3,v+c.heights[0],h-.3,h+c.heights[1],Math.min(v,h)),B0(e,i,f,c.thickness+.06,v+c.heights[0],h+c.heights[1],.07),Mo(n,i,f,c.thickness,v-.3,v+c.heights[0],h-.3,h+c.heights[1])}{const[c,i]=ds.plinth.at,[f,v]=ds.plinth.face,h=Math.hypot(f,v)||1,x=f/h,b=v/h,y=-b,k=x,z=_t(c,i),S=ds.plinth.width,p=ds.plinth.height,M=ds.plinth.depth;Vt(e,c,i,y,k,S,M,z-.3,z+p,z),Vt(n,c,i,y,k,S-.16,M-.16,z-.3,z+p-.06,z),Vt(e,c,i,y,k,S+.08,M+.08,z+p,z+p+.06,z),Bn(t,o,"picasso",c+x*(M*.5),i+b*(M*.5),x,b,z+p-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const c=ds.pillar,[i,f]=[-111.8,-64.1],[v,h]=c.face,x=Math.hypot(v,h)||1,b=v/x,y=h/x,k=-y,z=b,S=_t(i,f)+.22,p=.38,M=1.55;Vt(n,i,f,k,z,p,p,S-.5,S+M,S),Vt(n,i,f,k,z,p+.07,p+.07,S+M,S+M+.055,S);const P=i+b*(p*.5),A=f+y*(p*.5);xa(t.base.ironBlack,t.base.ceramicWhite,o,P,A,k,z,b,y,S+M*.68,p*.72,.22,.018),xa(t.base.ceramicWhite,t.disabledBlue,o,P,A,k,z,b,y,S+M*.48,p*.66,.13,.018)}{const c=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let T=0;T+1<c.length;T++){const _=c[T],I=c[T+1],E=_t(_[0],_[1]),D=_t(I[0],I[1]),R=E+2.05,j=D+2.05;_0(e,_,I,.26,E-.35,R,D-.35,j,Math.min(E,D)),B0(e,_,I,.32,R,j,.07),Mo(n,_,I,.26,E-.35,R,D-.35,j)}const i=ds.juanGrisMouth,[f,v]=i.plaque.face,h=-v,x=f,[b,y]=i.plaque.at,k=_t(b,y);Bn(t,o,"juangris",b+f*.13,y+v*.13,f,v,k+i.plaque.y+.14,i.plaque.width,i.plaque.height,.025,t.base.ceramicWhite,.012);const[z,S]=i.planter.at,p=_t(z,S);Vt(e,z,S,h,x,i.planter.width,i.planter.depth,p-.25,p+i.planter.height,p),Vt(o(t.base.soil),z,S,h,x,i.planter.width-.14,i.planter.depth-.14,p+i.planter.height-.04,p+i.planter.height+.02);const[M,P]=i.cctv.at,A=_t(M,P),G=o(t.base.steel);Yt(G,s0(M,A-.2,P),s0(M,A+i.cctv.poleHeight+.6,P),.025,.022,8),Vt(o(t.base.painted),M+f*.1,P+v*.1,h,x,.14,.16,A+i.cctv.poleHeight+.48,A+i.cctv.poleHeight+.6)}{const c=o(t.base.ironBlack),i=o(t.base.glass),f=[-108.34,-73.47],v=.918,h=-.397,x=-.397,b=-.918,y=-x,k=-b,z=(H,dt)=>[f[0]+v*H+x*dt,f[1]+h*H+b*dt],S=z(4,4.4),p=z(30.5,4.4),M=_t(S[0],S[1]),P=_t(p[0],p[1]);_0(e,S,p,.26,M-.7,M+1.25,P-.7,P+1.25,Math.min(M,P)),B0(e,S,p,.32,M+1.25,P+1.25,.06),Mo(n,S,p,.26,M-.7,M+1.25,P-.7,P+1.25);const A=z(17.5,11.05),G=_t(A[0],A[1]),T=24,_=8.5,I=7.4;Vt(e,A[0],A[1],v,h,T,_,G-1,G+I,G),Vt(n,A[0],A[1],v,h,T-.32,_-.32,G-1,G+I-.1,G);const E=z(17.5-T*.5,6.8),D=z(17.5+T*.5,6.8),R=z(17.5-T*.5,15.3),j=z(17.5+T*.5,15.3),q=G+I+.42;for(const[H,dt]of[[E,D],[D,j],[j,R],[R,E]])_0(e,H,dt,.3,G+I-.05,q),B0(e,H,dt,.38,q,q,.07);const C=z(25.2,11.4),F=I+1.35;Vt(e,C[0],C[1],v,h,7.2,7.6,G+I-.2,G+F,G),Vt(e,C[0],C[1],v,h,7.46,7.86,G+F,G+F+.08,G);const N=z(22.6,6.8),$=_t(N[0],N[1]);Vt(c,N[0]+y*.03,N[1]+k*.03,v,h,2.35,.08,$-.05,$+2.55),Vt(e,N[0]+y*.08,N[1]+k*.08,v,h,2.65,.14,$+2.55,$+2.75),Vt(c,N[0]+y*.03,N[1]+k*.03,v,h,1.85,.08,$+3.45,$+5.75),Vt(i,N[0]+y*.05,N[1]+k*.05,v,h,1.68,.04,$+3.5,$+5.68),Vt(e,N[0]+y*.34,N[1]+k*.34,v,h,2.25,.68,$+3.28,$+3.45);const V=[N[0]-v*1.05+y*.62,N[1]-h*1.05+k*.62],Y=[N[0]+v*1.05+y*.62,N[1]+h*1.05+k*.62];Yt(c,s0(V[0],$+4.42,V[1]),s0(Y[0],$+4.42,Y[1]),.022,.022,6);for(let H=0;H<=6;H++){const dt=H/6,yt=zt(V[0],Y[0],dt),qt=zt(V[1],Y[1],dt);Yt(c,s0(yt,$+3.45,qt),s0(yt,$+4.42,qt),.012,.012,5)}for(const H of[10.5,16.5]){const dt=z(H,6.8);Ca(t,o,dt[0],dt[1],v,h,y,k,G+4.15,1.25,1.35,.16)}}}function op(t,o,e){const n=o(t.plaster),r=o(t.binDado),s=o(t.concrete),a=o(t.base.timberGreen),d=o(t.base.ironGreen),l=o(t.base.ironBlack),m=o(t.base.steel),g=o(t.base.lifeRing),u=o(t.base.glass),c=o(t.base.painted),i=wo.binYard,f=i.front[0],v=i.front[1],h=i.northEnd[1],x=i.southEnd[1],b=i.roadFace[0],y=i.roadFace[1],k=_t((f[0]+v[0])*.5,(f[1]+v[1])*.5),z=k+2.65,S=i.thickness;Ho(s,s,[f,v,h,b,y],k-.3,k+.02,[],k);{const[P,A]=co(-11,-1.6),[G,T]=co(-3,-1.6);_0(l,[P,A],[G,T],.12,k-.02,k+.03)}const M=(P,A,G)=>{const T=Math.hypot(A[0]-P[0],A[1]-P[1])||1;return[P[0]+(A[0]-P[0])*G/T,P[1]+(A[1]-P[1])*G/T]};{const P=Math.hypot(v[0]-f[0],v[1]-f[1]),A=(v[0]-f[0])/P,G=(v[1]-f[1])/P,T=G,_=-A,I=i.doorway.at-i.doorway.width*.5,E=i.doorway.at+i.doorway.width*.5,D=k+i.doorway.height,R=M(f,v,I),j=M(f,v,E);_0(e,f,R,S,k-.3,z,k-.3,z,k,e,r),_0(e,j,v,S,k-.3,z,k-.3,z,k,e,r),_0(e,R,j,S,D,z,D,z,k,e,r),B0(e,f,v,S+.06,z,z,.07),Mo(n,f,R,S,k-.3,z),Mo(n,j,v,S,k-.3,z),Mo(n,R,j,S,D,z);const q=M(f,v,i.doorway.at);Vt(l,q[0],q[1],A,G,i.doorway.width,.08,k-.05,D);for(const F of[-1,1]){const N=F*(i.doorway.width*.25);Vt(a,q[0]+A*N+T*.03,q[1]+G*N+_*.03,A,G,i.doorway.width*.48,.05,k+.02,D-.02),Vt(m,q[0]+A*(F*.08)+T*.065,q[1]+G*(F*.08)+_*.065,A,G,.025,.035,k+.95,k+1.15)}const C=(F,N)=>{const[$,V]=M(f,v,F);return[$+T*(S*.5),V+_*(S*.5),k+N]};{const[F,N,$]=C(5.5,1.93);Bn(t,o,"rubbish",F,N,T,_,$,.72,.92,.026,t.base.steel,.018)}{const[F,N,$]=C(7.6,1.69);Bn(t,o,"moto-p",F,N,T,_,$,.54,.54,.022,t.base.ceramicWhite,.008)}{const[F,N,$]=C(8.9,1.28);Vt(g,F+T*.09,N+_*.09,A,G,.37,.18,$-.38,$+.38),Vt(u,F+T*.185,N+_*.185,A,G,.16,.02,$+.04,$+.24);const[V,Y,H]=C(8.95,2.06);Bn(t,o,"extintor",V,Y,T,_,H,.26,.34,.022,t.base.ceramicWhite,.008)}for(const F of[6.3,7.35,8.4]){const[N,$]=M(f,v,F),V=_t(N,$),Y=.76,H=.16,dt=N+T*(S*.5),yt=$+_*(S*.5);Vt(l,dt+T*.009,yt+_*.009,A,G,Y,.02,V+.005,V+H),Vt(e,dt+T*.02,yt+_*.02,A,G,Y+.16,.032,V+H,V+H+.04);for(const qt of[-1,1])Vt(e,dt+A*(qt*(Y*.5+.045))+T*.02,yt+G*(qt*(Y*.5+.045))+_*.02,A,G,.09,.032,V-.02,V+H+.04)}{const[F,N,$]=C(3.24,1.97);Vt(c,F+T*.06,N+_*.06,A,G,.3,.12,$-.23,$+.23),Vt(g,F+T*.115,N+_*.115,A,G,.2,.02,$-.15,$+.15)}{const[F,N]=M(f,v,9.1);Vt(e,F+T*(S*.5+.25),N+_*(S*.5+.25),A,G,1,.5,k-.25,k+.45,k),Vt(o(t.base.soil),F+T*(S*.5+.25),N+_*(S*.5+.25),A,G,.86,.36,k+.41,k+.46)}}{const P=Math.min(_t(v[0],v[1]),_t(h[0],h[1]));_0(e,v,h,S,P-.3,z,P-.3,z,k,e,r),B0(e,v,h,S+.06,z,z,.07),Mo(n,v,h,S,P-.3,z)}{const P=_t(f[0],f[1]),A=_t(x[0],x[1]);_0(e,f,x,S,P-.3,z,A-.3,z,k,r,e),B0(e,f,x,S+.06,z,z,.07),Mo(n,f,x,S,P-.3,z,A-.3,z)}{const P=b[0]-h[0],A=b[1]-h[1],G=Math.hypot(P,A),T=P/G,_=A/G,I=-_,E=T,D=[h[0]+I*.16,h[1]+E*.16],R=[b[0]+I*.16,b[1]+E*.16];_0(r,D,R,.06,k-.05,Math.min(z,us(Yo.wall.top)),k-.05,Math.min(z,us(Yo.wall.top)),k,r,r);const[j,q]=co(-.75,-.2);xa(t.base.ironBlack,t.base.ceramicWhite,o,j,q,T,_,I,E,k+1.45,.7,.68)}{const P=Math.hypot(y[0]-b[0],y[1]-b[1]),A=(y[0]-b[0])/P,G=(y[1]-b[1])/P,T=G,_=-A,I=Math.min(_t(b[0],b[1]),_t(y[0],y[1])),E=i.streetDoor,D=Math.max(.02,E.at-E.width*.5),R=Math.min(P-.02,E.at+E.width*.5),j=M(b,y,D),q=M(b,y,R),C=I+E.height;D>.05&&(_0(e,b,j,S,I-.3,z,I-.3,z,k,e,r),Mo(n,b,j,S,I-.3,z)),P-R>.05&&(_0(e,q,y,S,I-.3,z,I-.3,z,k,e,r),Mo(n,q,y,S,I-.3,z)),_0(e,j,q,S,C,z,C,z,k,e,r),B0(e,b,y,S+.06,z,z,.07),Mo(n,j,q,S,C,z);const F=M(b,y,E.at);Vt(l,F[0],F[1],A,G,E.width,.08,I-.05,C),Vt(a,F[0]+T*(S*.5+.04),F[1]+_*(S*.5+.04),A,G,E.width+.1,.06,I+.02,C+.02);for(let Y=-3;Y<=3;Y++){const H=Y*(E.width/7);Vt(d,F[0]+A*H+T*(S*.5+.075),F[1]+G*H+_*(S*.5+.075),A,G,.03,.018,I+.04,C)}const N=[b[0]-A*1.65+T*(S*.5+.09),b[1]-G*1.65+_*(S*.5+.09)],$=[y[0]-A*.35+T*(S*.5+.09),y[1]-G*.35+_*(S*.5+.09)];_0(l,N,$,.14,C+.02,C+.14);for(const Y of[-.52,.52])Vt(m,F[0]+A*Y+T*(S*.5+.08),F[1]+G*Y+_*(S*.5+.08),A,G,.09,.08,C-.04,C+.09);const V=M(b,y,1.9);Vt(c,V[0]+T*(S*.5+.04),V[1]+_*(S*.5+.04),A,G,.14,.08,I+1.15,I+1.38),Vt(l,V[0]+T*(S*.5+.07),V[1]+_*(S*.5+.07),A,G,.16,.14,I+2.38,I+2.52)}{const P=f,A=[-41.6,30.35],G=_t(P[0],P[1]),T=_t(A[0],A[1]),_=2.05,I=1.55;_0(e,P,A,.24,G-.3,G+_,T-.3,T+I,Math.min(G,T)),B0(e,P,A,.3,G+_,T+I,.07),Mo(n,P,A,.24,G-.3,G+_,T-.3,T+I);const E=A[0]-P[0],D=A[1]-P[1],R=Math.hypot(E,D),j=E/R,q=D/R,C=-q,F=j,N=o(t.base.pot),$=o(t.base.soil),V=o(t.leaf);V.seed=.65;for(let Y=0;Y<5;Y++){const H=.14+Y*.18,dt=zt(P[0],A[0],H)+C*.2,yt=zt(P[1],A[1],H)+F*.2,Pt=_t(dt,yt)+1.05+Y%2*.26;Vt(N,dt,yt,j,q,.2,.16,Pt-.16,Pt-.04),Vt(N,dt,yt,j,q,.26,.2,Pt-.04,Pt+.06),Vt($,dt,yt,j,q,.21,.15,Pt+.04,Pt+.08),Vt(V,dt+C*.02,yt+F*.02,j,q,.24,.18,Pt+.07,Pt+.24)}}}function sp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.maroonMetal),a=o(t.base.ironBlack),d=o(t.base.ironGreen),l=o(t.greyBin),m=o(t.base.steel),g=o(t.base.timberDark),u=o(t.base.timberBench),c=o(t.base.painted),i=wo.recess.points,f=us(wo.recess.top);for(let v=0;v+1<i.length;v++){const h=i[v],x=i[v+1],b=_t(h[0],h[1]),y=_t(x[0],x[1]);_0(e,h,x,wo.recess.thickness,b-.3,f,y-.3,f,Math.min(b,y)),B0(e,h,x,wo.recess.thickness+.06,f,f,.07)}{const v=i[0],h=i[1],x=h[0]-v[0],b=h[1]-v[1],y=Math.hypot(x,b),k=x/y,z=b/y,S=z,p=-k,M=[v[0]+k*.65+S*.34,v[1]+z*.65+p*.34],P=[h[0]-k*.75+S*.34,h[1]-z*.75+p*.34],A=_t(M[0],M[1])+.12,G=_t(P[0],P[1])+.12,T=.44;_0(e,M,P,.42,A-.3,A+T,G-.3,G+T,Math.min(A,G)),B0(e,M,P,.5,A+T,G+T,.07),Mo(n,M,P,.42,A-.3,A+T,G-.3,G+T);for(const _ of[.16,.22]){const I=v[0]+k*.155+S*_,E=v[1]+z*.155+p*_;Yt(c,s0(I,A-.1,E),s0(I,f-.04,E),.02,.02,8)}}{const v=wo.buildings[0],h=v.ring,x=us(v.top),b=Bs(h),[y,k]=Ma(h),z=_t(y,k)+.12;Ho(n,n,h,b-.3,x,[],z);const S=Ws(Gs(h),!0),p=S.map(([H,dt])=>{const yt=H-y,qt=dt-k,Pt=Math.hypot(yt,qt)||1;return[H+yt/Pt*.18,dt+qt/Pt*.18]}),M=S.map(([H,dt])=>[zt(H,y,.32),zt(dt,k,.32)]);Ho(r,r,p,x-.06,x+.05);for(let H=0;H<p.length;H++){const dt=(H+1)%p.length;r.quad(Xe(p[dt][0],x+.05,p[dt][1]),Xe(p[H][0],x+.05,p[H][1]),Xe(M[H][0],x+.24,M[H][1]),Xe(M[dt][0],x+.24,M[dt][1]))}r.horizontal(M,x+.24,!0);const P=h[3],A=h[2],G=A[0]-P[0],T=A[1]-P[1],_=Math.hypot(G,T),I=G/_,E=T/_,D=E,R=-I,j=Math.min(_t(P[0],P[1]),_t(A[0],A[1]))+.12,q=(H,dt,yt,qt)=>{const Pt=P[0]+I*H,At=P[1]+E*H,$t=Math.min(j+yt,x-.16);Vt(a,Pt+D*.02,At+R*.02,I,E,dt+.08,.05,j,$t+.04,j),Vt(s,Pt+D*.036,At+R*.036,I,E,dt,.04,j+.02,$t,j),qt&&Vt(a,Pt+D*.058,At+R*.058,I,E,.03,.02,j+.02,$t),xa(t.base.ironBlack,t.yellowBin,o,Pt+I*(dt*.26)+D*.055,At+E*(dt*.26)+R*.055,I,E,D,R,(j+$t)*.56,.18,.22,.018)};q(1.42,1.78,2.04,!0),q(3.38,.94,1.88,!1);const C=h[0],F=h[1],N=1.15,$=8,V=[.06,.35,.65,.94],Y=[];for(const H of V){const dt=[zt(P[0],A[0],H),zt(P[1],A[1],H)],yt=[zt(C[0],F[0],H),zt(C[1],F[1],H)],qt=[];for(let Pt=0;Pt<=$;Pt++){const At=Pt/$,$t=x+.1+Math.sin(At*Math.PI)*N;qt.push(s0(zt(dt[0],yt[0],At),$t,zt(dt[1],yt[1],At)))}Y.push(qt);for(let Pt=0;Pt<$;Pt++)Yt(d,qt[Pt],qt[Pt+1],.018,.018,6)}for(let H=1;H<$;H++)for(let dt=0;dt+1<Y.length;dt++)Yt(d,Y[dt][H],Y[dt+1][H],.01,.01,5)}{const[v,h]=wo.serviceGate.points,x=Math.min(_t(v[0],v[1]),_t(h[0],h[1]))+.12,b=x+wo.serviceGate.height,y=h[0]-v[0],k=h[1]-v[1],z=Math.hypot(y,k),S=y/z,p=k/z,M=p,P=-S,A=(v[0]+h[0])*.5,G=(v[1]+h[1])*.5;Vt(l,A,G,S,p,z,.08,x-.2,b),Vt(a,A+M*.045,G+P*.045,S,p,.035,.025,x,b),Vt(m,A+M*.045,G+P*.045,S,p,z+.06,.03,b-.05,b+.02)}{const v=wo.buildings[1],h=v.ring,x=us(v.top),b=Bs(h),[y,k]=Ma(h),z=_t(y,k)+.12;Ho(n,n,h,b-.3,x,[],z);const S=Ws(Gs(h),!0);for(let j=0;j<S.length;j++)B0(n,S[j],S[(j+1)%S.length],.24,x,x,.06);const p=h[3],M=h[2],P=M[0]-p[0],A=M[1]-p[1],G=Math.hypot(P,A),T=P/G,_=A/G,I=_,E=-T,D=(p[0]+M[0])*.5,R=(p[1]+M[1])*.5;Vt(a,D+I*.02,R+E*.02,T,_,.86,.04,z+.4,x-.25),Vt(l,D+I*.036,R+E*.036,T,_,.78,.03,z+.44,x-.29)}{const[v,h]=wo.slattedGate.points,x=_t(v[0],v[1]),b=_t(h[0],h[1]),y=wo.slattedGate.height,k=h[0]-v[0],z=h[1]-v[1],S=Math.hypot(k,z),p=k/S,M=z/S,P=M,A=-p;_0(g,v,h,.08,x-.3,x+y,b-.3,b+y);const G=4;for(let _=0;_<=G;_++){const I=_/G,E=zt(v[0],h[0],I),D=zt(v[1],h[1],I),R=zt(x,b,I);Vt(a,E,D,p,M,.09,.14,R-.3,R+y+.04)}const T=15;for(let _=0;_<T;_++){const I=.12+_/T*(y-.2),E=[v[0]+P*.055,v[1]+A*.055],D=[h[0]+P*.055,h[1]+A*.055];_0(u,E,D,.03,x+I,x+I+.09,b+I,b+I+.09)}}}function np(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.sandstone),d=o(t.concrete),l=o(t.base.ironBlack),m=o(t.base.ironGreen),g=o(t.base.steel),u=o(t.base.glass),c=o(t.base.timberDark),i=o(t.breezeBlock),f=Oi.buildings,v=z=>f.find(S=>S.id===z),h=wo.hotelWing.ring,x=us(wo.hotelWing.top),b=Bs(h);Ho(e,r,h,b-.35,x,[],b),ba(n,h,b-.35,x,.14);{const z=h[2],S=h[1],p=S[0]-z[0],M=S[1]-z[1],P=Math.hypot(p,M),A=p/P,G=M/P,T=-G,_=A;Vt(s,(z[0]+S[0])*.5+T*.08,(z[1]+S[1])*.5+_*.08,A,G,P+.2,.24,x-.14,x+.08);{const R=[z[0]+A*6+T*.14,z[1]+G*6+_*.14],j=[z[0]+A*27+T*.14,z[1]+G*27+_*.14],q=_t(R[0],R[1]),C=_t(j[0],j[1]);_0(a,R,j,.26,q-.3,q+.72,C-.3,C+.72,Math.min(q,C)),B0(d,R,j,.32,q+.72,C+.72,.05)}const I=Tc.features.find(R=>R.id==="picasso-stone-plinth");if(I){const[R,j]=I.points,q=_t(R[0],R[1]),C=_t(j[0],j[1]);_0(a,R,j,.24,q-.3,q+I.height,C-.3,C+I.height,Math.min(q,C)),B0(d,R,j,.3,q+I.height,C+I.height,.05)}{const R=Tc.ramp.ring,j=Bs(R),q=j+Tc.ramp.rise,C=R[0],F=R[1],N=R[3],$=4;for(let H=0;H<$;H++){const dt=H/$,yt=(H+1)/$,qt=zt(j+.16,q,yt),Pt=[zt(C[0],F[0],dt),zt(C[1],F[1],dt)],At=[zt(C[0],F[0],yt),zt(C[1],F[1],yt)],$t=[zt(N[0],R[2][0],yt),zt(N[1],R[2][1],yt)],Nt=[zt(N[0],R[2][0],dt),zt(N[1],R[2][1],dt)];No(d,[Xe(Pt[0],qt,Pt[1]),Xe(Nt[0],qt,Nt[1]),Xe($t[0],qt,$t[1]),Xe(At[0],qt,At[1])],0,j-.25)}const V=s0(C[0],j+.96,C[1]),Y=s0(F[0],q+.96,F[1]);Yt(l,V,Y,.02,.02,8),Yt(l,s0(C[0],j+.52,C[1]),s0(F[0],q+.52,F[1]),.014,.014,6);for(let H=0;H<=3;H++){const dt=H/3,yt=zt(C[0],F[0],dt),qt=zt(C[1],F[1],dt),Pt=zt(j,q,dt);Yt(l,s0(yt,Pt-.1,qt),s0(yt,Pt+.96,qt),.018,.018,6)}}const E=_,D=-T;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const j=z[0]+A*R,q=z[1]+G*R,C=x-1.06,F=1.65,N=1.1,$=F*.5,V=N*.5;Vt(e,j+T*.032,q+_*.032,A,G,F+.14,.06,C+V,C+V+.055),Vt(e,j+T*.032,q+_*.032,A,G,F+.14,.06,C-V-.055,C-V);for(const dt of[-1,1])Vt(e,j+A*(dt*($+.035))+T*.032,q+G*(dt*($+.035))+_*.032,A,G,.07,.06,C-V,C+V);const Y=j+T*.024,H=q+_*.024;i.quadUV(Xe(Y-E*$,C-V,H-D*$),Xe(Y+E*$,C-V,H+D*$),Xe(Y+E*$,C+V,H+D*$),Xe(Y-E*$,C+V,H-D*$),[0,0],[F,0],[F,N],[0,N])}{const q=_t(-18.6,36.2),C=5.25;Vt(d,-18.6,36.2,A,G,.34,.34,q-.2,q+.18),Yt(m,s0(-18.6,q+.14,36.2),s0(-18.6,q+1.4,36.2),.07,.056,8),Yt(g,s0(-18.6,q+1.38,36.2),s0(-18.6,q+C,36.2),.054,.038,8);const F=s0(-18.6+T*.85,q+C+.24,36.2+_*.85);Yt(g,s0(-18.6,q+C-.06,36.2),F,.024,.018,6),Vt(l,F.x+T*.14,F.z+_*.14,A,G,.22,.36,F.y-.04,F.y+.06),Vt(o(t.base.ceramicWhite),F.x+T*.14,F.z+_*.14,A,G,.16,.26,F.y-.06,F.y-.035)}}const y=v("6465301UF1366N_part2");if(y){const z=y.ring,S=Bs(z),p=us(3.15);Ho(e,e,z,S-.35,p,[],S),ba(n,z,S-.35,p,.14);const M=Ws(Gs(z),!0),[P,A]=Ma(M),G=M.map(([I,E])=>{const D=I-P,R=E-A,j=Math.hypot(D,R)||1;return[I+D/j*.34,E+R/j*.34]});Ho(e,d,G,p-.18,p+.06);const T=z[7],_=z[0];Yt(g,s0(T[0],p+.95,T[1]),s0(_[0],p+.95,_[1]),.02,.02,6);for(let I=0;I<=5;I++){const E=I/5,D=zt(T[0],_[0],E),R=zt(T[1],_[1],E);Yt(g,s0(D,p,R),s0(D,p+.95,R),.016,.016,6)}if(M.length>=4){const I=M[2],E=M[3],D=E[0]-I[0],R=E[1]-I[1],j=Math.hypot(D,R)||1,q=D/j,C=R/j,F=R/j,N=-D/j;{const $=zt(I[0],E[0],.35),V=zt(I[1],E[1],.35),Y=_t($,V),H=1.56,dt=2.08;Vt(l,$+F*.018,V+N*.018,q,C,H+.08,.036,Y-.05,Y+dt+.04),Vt(g,$+F*.032,V+N*.032,q,C,H,.032,Y+.01,Y+dt-.01);const yt=11;for(let qt=0;qt<yt;qt++){const Pt=zt(-H*.46,H*.46,qt/(yt-1));Vt(qt%2===0?o(t.base.painted):g,$+q*Pt+F*.052,V+C*Pt+N*.052,q,C,.045,.016,Y+.03,Y+dt-.03)}Vt(l,$+F*.058,V+N*.058,q,C,.024,.016,Y+.02,Y+dt-.02),Vt(l,$+q*.08+F*.068,V+C*.08+N*.068,q,C,.035,.03,Y+.96,Y+1.12)}{const $=zt(I[0],E[0],.78),V=zt(I[1],E[1],.78),Y=_t($,V),H=.72,dt=.86,yt=Y+.52;Vt(l,$+F*.018,V+N*.018,q,C,H+.05,.034,yt-.025,yt+dt+.025);for(let qt=0;qt<9;qt++){const Pt=zt(yt+.05,yt+dt-.05,qt/8);Vt(g,$+F*.038,V+N*.038,q,C,H-.02,.022,Pt-.018,Pt+.018)}}}{const I=is.ax,E=is.az;s2(t,o,-10.1,49.2,I,E,1.38,1.04,1.34),s2(t,o,-9.1,50.6,I,E,1.38,1.04,1.34)}}const k=v("6465301UF1366N_part4");if(k){const z=k.ring,S=Bs(z),p=us(12.8);Ho(e,d,z,S-.4,p,[],S),ba(n,z,S-.4,p,.16);const M=Ws(Gs(z),!0);for(let D=0;D<M.length;D++){const R=M[D],j=M[(D+1)%M.length];_0(e,R,j,.32,p-.05,p+.55),B0(s,R,j,.4,p+.55,p+.55,.08)}const P=(D,R,j,q,C,F)=>{const N=R[0]-D[0],$=R[1]-D[1],V=Math.hypot(N,$),Y=N/V,H=$/V,dt=[us(4.1),us(6.95),us(9.8)],yt=(V-1.6)/C;for(const At of dt){const $t=(D[0]+R[0])*.5+j*(F*.5),Nt=(D[1]+R[1])*.5+q*(F*.5);Vt(e,$t,Nt,Y,H,V-.25,F,At-.24,At),Vt(d,$t,Nt,Y,H,V-.4,F-.08,At-.27,At-.235);const pe=At+.09,Wt=At+1.04,ce=D[0]+Y*.3+j*(F-.06),we=D[1]+H*.3+q*(F-.06),te=R[0]-Y*.3+j*(F-.06),Ht=R[1]-H*.3+q*(F-.06);Yt(g,s0(ce,Wt,we),s0(te,Wt,Ht),.024,.024,6),Yt(g,s0(ce,pe,we),s0(te,pe,Ht),.016,.016,6);const Re=Math.floor((V-.6)/.28);for(let le=0;le<=Re;le++){const Qt=le/Re,ye=zt(ce,te,Qt),_e=zt(we,Ht,Qt),ge=le%12===0?.02:.01;Yt(g,s0(ye,At,_e),s0(ye,Wt,_e),ge,ge,4)}for(let le=0;le<=C;le++){const Qt=.8+le*yt,ye=D[0]+Y*Qt+j*(F*.48),_e=D[1]+H*Qt+q*(F*.48);if(Vt(e,ye,_e,Y,H,.2,F*.94,At,At+2.68),Vt(n,ye,_e,Y,H,.05,F*.75,At+.06,At+2.55),le<C){const ge=.8+(le+.5)*yt,se=D[0]+Y*ge,Xt=D[1]+H*ge,et=yt*.74;Vt(d,se+j*.018,Xt+q*.018,Y,H,yt-.22,.035,At,At+2.64),Vt(l,se+j*.032,Xt+q*.032,Y,H,et+.04,.04,At+.01,At+2.24),Vt(u,se+j*.056,Xt+q*.056,Y,H,et-.04,.025,At+.04,At+2.19),Vt(c,se+j*.072,Xt+q*.072,Y,H,et+.06,.055,At+2.18,At+2.25),Vt(c,se+j*.072,Xt+q*.072,Y,H,et+.06,.055,At,At+.05);for(const St of[-.5,-.16,.16,.5])Vt(c,se+Y*(St*et)+j*.074,Xt+H*(St*et)+q*.074,Y,H,.052,.055,At+.04,At+2.2)}}}const qt=(D[0]+R[0])*.5+j*(F*.52),Pt=(D[1]+R[1])*.5+q*(F*.52);Vt(e,qt,Pt,Y,H,V-.15,F+.12,p-.26,p),Vt(d,qt,Pt,Y,H,V-.3,F,p-.29,p-.255)},A=[-20.86,10.89],G=[11.55,48.76],T=Math.hypot(G[0]-A[0],G[1]-A[1]);P(A,G,-37.87/T,(G[0]-A[0])/T,11,1.65);const _=[-20,10.16],I=[-9.34,1.2],E=Math.hypot(I[0]-_[0],I[1]-_[1]);P(_,I,(I[1]-_[1])/E,-10.66/E,3,1.35)}}function ap(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.base.ironBlack),a=o(t.base.steel),d=o(t.base.painted),l=o(t.base.timberDark),m=o(t.base.awning);{const[g,u]=wn.tower.centre,c=wn.tower.turn*Math.PI/180,i=Math.cos(c),f=Math.sin(c),v=us(wn.tower.top),h=_t(g,u),x=h-.55,b=2.7*.5,y=2.15*.5,k=(E,D,R)=>[g+E*i-D*f,R,u+E*f+D*i],z=[[-1,-1],[1,-1],[1,1],[-1,1]],S=z.map(([E,D])=>k(E*b,D*b,x)),p=z.map(([E,D])=>k(E*y,D*y,v));for(let E=0;E<4;E++){const D=(E+1)%4;e.quadUV(S[D],S[E],p[E],p[D],[0,x-h],[2.7,x-h],[2.42,v-h],[.28,v-h])}e.quad(p[0],p[3],p[2],p[1]),e.quad(S[0],S[1],S[2],S[3]),Vt(n,g,u,i,f,1.85,1.85,x,v-.12,h),Vt(e,g,u,i,f,2.3,2.3,v-.16,v+.06);const M=v-1.56,P=v-.34,A=((M+P)*.5-x)/(v-x),G=zt(b,y,A),T=[{nx:f,nz:-i,tx:i,tz:f},{nx:i,nz:f,tx:-f,tz:i},{nx:-f,nz:i,tx:-i,tz:-f},{nx:-i,nz:-f,tx:f,tz:-i}];for(const E of T)for(const D of[-.36,0,.36]){const R=g+E.nx*(G+.012)+E.tx*D,j=u+E.nz*(G+.012)+E.tz*D;Vt(s,R+E.nx*.008,j+E.nz*.008,E.tx,E.tz,.13,.036,M,P);for(const q of[-1,1])Vt(e,R+E.tx*(q*.088)+E.nx*.032,j+E.tz*(q*.088)+E.nz*.032,E.tx,E.tz,.048,.075,M-.04,P+.04);Vt(e,R+E.nx*.034,j+E.nz*.034,E.tx,E.tz,.224,.078,P,P+.05),Vt(e,R+E.nx*.034,j+E.nz*.034,E.tx,E.tz,.224,.078,M-.05,M)}const _=v+2.85;Vt(a,g,u,i,f,.24,.24,v+.04,v+.12),Yt(a,s0(g,v+.06,u),s0(g,_,u),.032,.018,8);const I=(E,D,R,j,q)=>{const C=-R,F=D;Yt(a,s0(g-D*j*.4,E,u-R*j*.4),s0(g+D*j*.6,E,u+R*j*.6),.014,.012,6);for(let N=0;N<q;N++){const $=N/(q-1),V=g+D*zt(-j*.38,j*.56,$),Y=u+R*zt(-j*.38,j*.56,$),H=zt(.44,.19,$);Yt(a,s0(V-C*H,E,Y-F*H),s0(V+C*H,E,Y+F*H),.009,.009,5)}};I(v+1.88,i,f,1.35,6),I(v+2.58,-f,i,1.05,5)}{const g=G1.ninetyMiles,u=g.ring,c=us(g.top),i=Bs(u);Ho(e,e,u,i-.55,c,[],i),ba(n,u,i-.55,c,.14);const f=Ws(Gs(u),!0);for(let E=0;E<f.length;E++){const D=f[E],R=f[(E+1)%f.length];B0(e,D,R,.28,c,c,.08)}const v=u[0],h=u[1],x=h[0]-v[0],b=h[1]-v[1],y=Math.hypot(x,b),k=x/y,z=b/y,[S,p]=Ma(u);let M=b/y,P=-x/y;((v[0]+h[0])*.5-S)*M+((v[1]+h[1])*.5-p)*P<0&&(M=-M,P=-P);const A=G1.sign,G=v[0]+k*A.along,T=v[1]+z*A.along;Bn(t,o,"90miles",G,T,M,P,c-A.below-A.height*.5,A.width,A.height,.032,t.base.ironBlack,.02);const _=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],I=[2.45,2.2,2];for(let E=0;E+1<_.length;E++){const D=_[E],R=_[E+1],j=_t(D[0],D[1]),q=_t(R[0],R[1]),C=I[E];_0(e,D,R,.26,j-.55,j+C,q-.55,q+C,Math.min(j,q)),B0(e,D,R,.32,j+C,q+C,.07),Mo(n,D,R,.26,j-.55,j+C,q-.55,q+C);const F=R[0]-D[0],N=R[1]-D[1],$=Math.hypot(F,N),V=F/$,Y=N/$,H=Y,dt=-V,yt=(D[0]+R[0])*.5,qt=(D[1]+R[1])*.5,Pt=(j+q)*.5;if(E===0){Vt(s,yt+H*.132,qt+dt*.132,V,Y,1.42,.045,Pt-.08,Pt+2.1);for(const we of[-1,1])Vt(d,yt+V*(we*.33)+H*.15,qt+Y*(we*.33)+dt*.15,V,Y,.62,.036,Pt-.02,Pt+2.04);Vt(e,yt+H*.165,qt+dt*.165,V,Y,1.56,.075,Pt+2.1,Pt+2.2);const At=1.45,$t=.98,Nt=[yt-V*At+H*.14,qt-Y*At+dt*.14],pe=[yt+V*At+H*.14,qt+Y*At+dt*.14],Wt=[pe[0]+H*$t,pe[1]+dt*$t],ce=[Nt[0]+H*$t,Nt[1]+dt*$t];No(m,[Xe(Nt[0],Pt+2.38,Nt[1]),Xe(pe[0],Pt+2.38,pe[1]),Xe(Wt[0],Pt+2.04,Wt[1]),Xe(ce[0],Pt+2.04,ce[1])],.055),_0(m,ce,Wt,.035,Pt+1.88,Pt+2.04),Yt(s,s0(ce[0],Pt+2,ce[1]),s0(Wt[0],Pt+2,Wt[1]),.018,.018,6);for(const[we,te]of[[Nt,ce],[pe,Wt]])Yt(s,s0(we[0],Pt+2.06,we[1]),s0(te[0],Pt+2,te[1]),.014,.014,6),Yt(s,s0(we[0],Pt+1.72,we[1]),s0(te[0],Pt+2,te[1]),.012,.012,6)}else E===1&&(Vt(s,yt+H*.132,qt+dt*.132,V,Y,1.08,.05,Pt-.08,Pt+1.92),Vt(l,yt+H*.15,qt+dt*.15,V,Y,.98,.04,Pt-.02,Pt+1.88))}}{const g=G1.gardenWall,u=g.points;for(let c=0;c+1<u.length;c++){const i=u[c],f=u[c+1],v=_t(i[0],i[1]),h=_t(f[0],f[1]);_0(e,i,f,g.thickness,v-.45,v+g.height,h-.45,h+g.height,Math.min(v,h)),B0(e,i,f,g.thickness+.06,v+g.height,h+g.height,.07),Mo(n,i,f,g.thickness,v-.45,v+g.height,h-.45,h+g.height)}for(const c of[u[0],u[u.length-1]]){const i=_t(c[0],c[1]);Vt(e,c[0],c[1],1,0,.34,.34,i-.45,i+g.height+.12,i),Vt(r,c[0],c[1],1,0,.4,.4,i+g.height+.12,i+g.height+.18)}}}function rp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.concrete),a=o(t.sandstone),d=o(t.base.ironGreen),l=o(t.base.ironBlack),m=o(t.base.painted);{const u=wn.eastTerrace,c=u.ring,i=[c[2],c[1],c[0]];for(let j=0;j+1<i.length;j++){const q=i[j],C=i[j+1],F=Math.hypot(C[0]-q[0],C[1]-q[1]),N=Math.max(1,Math.round(F/5));for(let $=0;$<N;$++){const V=[zt(q[0],C[0],$/N),zt(q[1],C[1],$/N)],Y=[zt(q[0],C[0],($+1)/N),zt(q[1],C[1],($+1)/N)],H=_t(V[0],V[1]),dt=_t(Y[0],Y[1]);_0(e,V,Y,u.wallThickness,H-.35,H+u.wallHeight,dt-.35,dt+u.wallHeight,Math.min(H,dt)),B0(r,V,Y,u.wallThickness+.08,H+u.wallHeight,dt+u.wallHeight,.07),Mo(n,V,Y,u.wallThickness,H-.35,H+u.wallHeight,dt-.35,dt+u.wallHeight)}}const f=Bs(c);Ho(s,s,c,f-.3,f+.14);const v=Oi.buildings.find(j=>j.id==="6465801UF1366N_part3"),h=c[3],x=c[4],y=(_t(h[0],h[1])+_t(x[0],x[1]))*.5+3.6;if(v){const j=Bs(v.ring);Ho(e,e,v.ring,j-.35,y,[],j),ba(n,v.ring,j-.35,y,.14)}const k=x[0]-h[0],z=x[1]-h[1],S=Math.hypot(k,z),p=k/S,M=z/S,P=-M,A=p,G=1.8,T=.2,_=[h[0]-p*.2,h[1]-M*.2],I=[x[0]+p*.2,x[1]+M*.2],E=[I[0]+P*G,I[1]+A*G],D=[_[0]+P*G,_[1]+A*G];No(n,[Xe(_[0],y,_[1]),Xe(D[0],y,D[1]),Xe(E[0],y,E[1]),Xe(I[0],y,I[1])],T);const R=y-T;for(let j=.9;j<=S-.5;j+=2.6){const q=[h[0]+p*j-P*.08,h[1]+M*j-A*.08],C=[h[0]+p*j+P*(G-.14),h[1]+M*j+A*(G-.14)];_0(n,q,C,.22,R-.34,R+.02,R-.22,R+.02)}}const g=Ns(34.65,-2.78);{const u=vi.points,c=[u[0],u[1],g],i=vi.thickness,f=(v,h,x,b,y,k,z)=>{const S=_t(v[0],v[1])+.12,p=v[0]+b*(i*.5),M=v[1]+y*(i*.5);Vt(l,p+b*.012,M+y*.012,h,x,k+.08,.03,S-.04,S+z+.04),Vt(e,p+b*.04,M+y*.04,h,x,k+.22,.075,S+z+.03,S+z+.13);for(const P of[-1,1]){Vt(e,p+h*(P*(k*.5+.065))+b*.038,M+x*(P*(k*.5+.065))+y*.038,h,x,.09,.07,S-.04,S+z+.06);const A=p+h*(P*k*.25)+b*.025,G=M+x*(P*k*.25)+y*.025;Vt(m,A,G,h,x,k*.47,.035,S,S+z);for(const[T,_]of[[.14,z*.44],[z*.52,z-.14]])Vt(l,A+b*.018,G+y*.018,h,x,k*.34,.012,S+T,S+_),Vt(m,A+b*.022,G+y*.022,h,x,k*.3,.014,S+T+.025,S+_-.025)}Vt(l,p+b*.044,M+y*.044,h,x,.018,.012,S,S+z)};for(let v=0;v+1<c.length;v++){const h=c[v],x=c[v+1],b=x[0]-h[0],y=x[1]-h[1],k=Math.hypot(b,y),z=b/k,S=y/k,p=S,M=-z,P=Math.max(2,Math.round(k/4.2));for(let A=0;A<P;A++){const G=[zt(h[0],x[0],A/P),zt(h[1],x[1],A/P)],T=[zt(h[0],x[0],(A+1)/P),zt(h[1],x[1],(A+1)/P)],_=_t((G[0]+T[0])*.5,(G[1]+T[1])*.5),I=v===1&&A===P-1?2.38:v===1?2.22:2.12,E=_+I,D=Math.min(_t(G[0],G[1]),_t(T[0],T[1]));_0(e,G,T,i,D-.45,E,D-.45,E,D),B0(e,G,T,i+.08,E,E,.08),Mo(n,G,T,i,D-.45,E);const R=_t(G[0],G[1]);Vt(e,G[0]+p*.09,G[1]+M*.09,z,S,.38,i+.2,R-.45,E+.1,R),Vt(e,G[0]+p*.09,G[1]+M*.09,z,S,.44,i+.26,E+.1,E+.16)}if(v===c.length-2){const A=_t(x[0],x[1]),G=2.46;Vt(e,x[0]+p*.08,x[1]+M*.08,z,S,.46,i+.24,A-.45,A+G,A),Vt(e,x[0]+p*.08,x[1]+M*.08,z,S,.52,i+.3,A+G,A+G+.08,A);const T=[x[0]-p*4.2,x[1]-M*4.2],_=_t(T[0],T[1]);_0(e,x,T,.28,A-.45,A+2.25,_-.45,_+2.25,Math.min(A,_)),B0(e,x,T,.34,A+2.25,_+2.25,.07),Mo(n,x,T,.28,A-.45,A+2.25,_-.45,_+2.25)}v===1&&(f([zt(h[0],x[0],.72),zt(h[1],x[1],.72)],z,S,p,M,1.62,1.98),f([zt(h[0],x[0],.28),zt(h[1],x[1],.28)],z,S,p,M,1.5,1.88))}}{const u=Ns(35.65,-2.92),c=[g,u,[23.2,98.8],[18.5,99.6],[11.5,102]],i=.78,f=1.38;for(let v=0;v+1<c.length;v++){const h=c[v],x=c[v+1],b=_t(h[0],h[1]),y=_t(x[0],x[1]),k=Math.min(b,y);_0(a,h,x,.34,b-.4,b+i,y-.4,y+i,k),B0(s,h,x,.4,b+i,y+i,.06);const z=Math.hypot(x[0]-h[0],x[1]-h[1]),S=b+i+.06+f,p=y+i+.06+f,M=b+i+.14,P=y+i+.14;Yt(d,s0(h[0],S,h[1]),s0(x[0],p,x[1]),.022,.022,6),Yt(d,s0(h[0],M,h[1]),s0(x[0],P,x[1]),.018,.018,6);const A=Math.max(1,Math.round(z/2.2));for(let T=0;T<=A;T++){const _=T/A,I=zt(h[0],x[0],_),E=zt(h[1],x[1],_),D=zt(b+i+.04,y+i+.04,_),R=zt(S+.04,p+.04,_);Vt(d,I,E,1,0,.055,.055,D,R)}const G=Math.max(2,Math.floor(z/.15));for(let T=1;T<G;T++){const _=T/G,I=zt(h[0],x[0],_),E=zt(h[1],x[1],_),D=zt(M,P,_),R=zt(S,p,_);Yt(d,s0(I,D,E),s0(I,R,E),.01,.01,4)}}}}function cp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.concrete),d=o(t.greyBin),l=o(t.base.glass),m=o(t.base.timberDark),g=o(t.base.timber),u=o(t.azulejo),c=o(t.base.ironBlack),i=o(t.base.ironGreen),f=o(t.base.steel),v=o(t.base.lawn),h=Oi.buildings;for(const x of h){if(!x.floors||x.floors<=0||!x.ring||x.ring.length<3||Uf.has(x.id)||Of.has(x.id))continue;const b=Gs(x.ring);if(b.length<3||Math.abs(Vo(b))<1)continue;const[y,k,z,S]=Ui(b),[p,M]=Ma(b),P=p>=-118&&z>=-118,A=p>=-136&&M<=-25;if(!P&&!A||y>44||S<-85||k>106)continue;const G=Bs(b),T=_t(p,M),_=x.floors>=5,I=x.id==="6364501UF1366S_part5",E=x.id==="6365201UF1366N_part2",D=x.id==="6265501UF1366N_part4",R=x.id==="6265501UF1366N_part5",j=_?xo(x.floors,5,11)*3.05:D?3.45:x.floors===1?3.25:6.15,q=T+j,C=I||D||R,F=D||R||I||E||_,N=F?e:n;if(Ho(N,_?a:C?N:r,b,G-.45,q,x.holes??[],G),F&&ba(n,b,G-.45,q,.14),_){const $=Ws(b,!0);for(let V=0;V<$.length;V++){const Y=$[V],H=$[(V+1)%$.length];_0(e,Y,H,.34,q-.05,q+.7),B0(e,Y,H,.4,q+.7,q+.7,.07);const dt=H[0]-Y[0],yt=H[1]-Y[1],qt=Math.hypot(dt,yt);if(qt<4.5)continue;const Pt=dt/qt,At=yt/qt,$t=yt/qt,Nt=-dt/qt,pe=Math.min(x.floors,10),Wt=1.25,ce=Math.max(2,Math.floor((qt-1.2)/3.8)),we=(qt-1.2)/ce;for(let te=1;te<pe;te++){const Ht=T+te*3.05;Vt(e,(Y[0]+H[0])*.5+$t*(Wt*.5),(Y[1]+H[1])*.5+Nt*(Wt*.5),Pt,At,qt-.5,Wt,Ht-.2,Ht+.04),Vt(a,(Y[0]+H[0])*.5+$t*(Wt*.5),(Y[1]+H[1])*.5+Nt*(Wt*.5),Pt,At,qt-.65,Wt-.08,Ht-.23,Ht-.195);const Re=Y[0]+Pt*.45+$t*(Wt-.06),le=Y[1]+At*.45+Nt*(Wt-.06),Qt=H[0]-Pt*.45+$t*(Wt-.06),ye=H[1]-At*.45+Nt*(Wt-.06);Yt(f,s0(Re,Ht+1.04,le),s0(Qt,Ht+1.04,ye),.022,.022,5),Yt(f,s0(Re,Ht+.12,le),s0(Qt,Ht+.12,ye),.015,.015,5);const _e=Math.max(4,Math.floor((qt-.9)/.55));for(let ge=0;ge<=_e;ge++){const se=ge/_e,Xt=zt(Re,Qt,se),et=zt(le,ye,se);Yt(f,s0(Xt,Ht+.04,et),s0(Xt,Ht+1.04,et),.011,.011,4)}for(let ge=0;ge<=ce;ge++){const se=.6+ge*we;if(Vt(e,Y[0]+Pt*se+$t*(Wt*.48),Y[1]+At*se+Nt*(Wt*.48),Pt,At,.18,Wt*.92,Ht+.04,Ht+2.86),ge<ce){const Xt=.6+(ge+.5)*we,et=Y[0]+Pt*Xt,St=Y[1]+At*Xt,ut=we*.72;Vt(a,et+$t*.016,St+Nt*.016,Pt,At,we-.2,.032,Ht+.04,Ht+2.8),Vt(c,et+$t*.03,St+Nt*.03,Pt,At,ut,.036,Ht+.06,Ht+2.26),Vt(l,et+$t*.052,St+Nt*.052,Pt,At,ut-.08,.024,Ht+.1,Ht+2.22),Vt(m,et+$t*.066,St+Nt*.066,Pt,At,ut+.04,.045,Ht+2.2,Ht+2.27);for(const Et of[-.5,0,.5])Vt(m,et+Pt*(Et*ut)+$t*.066,St+At*(Et*ut)+Nt*.066,Pt,At,.05,.045,Ht+.08,Ht+2.22)}}}}}else{const $=Ws(b,!0);if(C)for(let V=0;V<$.length;V++){const Y=$[V],H=$[(V+1)%$.length];_0(e,Y,H,.28,q-.05,q+.34),B0(e,Y,H,.34,q+.34,q+.34,.07)}else Xf(r,s,b,q,x.holes??[]);for(let V=0;V<$.length;V++){if(I&&(V===4||V===8||V===19)||E&&(V===0||V===6)||D||R)continue;const Y=$[V],H=$[(V+1)%$.length],dt=H[0]-Y[0],yt=H[1]-Y[1],qt=Math.hypot(dt,yt);if(qt<3.6)continue;const Pt=(Y[0]+H[0])*.5,At=(Y[1]+H[1])*.5;if(Pt<-122||Pt>34||At<-75||At>92)continue;const $t=dt/qt,Nt=yt/qt,pe=yt/qt,Wt=-dt/qt,ce=_t(Pt,At),we=Math.min(3,Math.max(1,Math.floor((qt-1.2)/3.4)));for(let te=0;te<we;te++){const Ht=(te+.5)/we,Re=zt(Y[0],H[0],Ht),le=zt(Y[1],H[1],Ht),Qt=_t(Re,le);e2(t,o,Re,le,$t,Nt,pe,Wt,Qt+1.05,1.05,1.2,!0),x.floors>=2&&e2(t,o,Re,le,$t,Nt,pe,Wt,Qt+3.95,1.05,1.2,!0)}qt>5&&V===0&&xa(t.base.timberDark,t.base.ceramicWhite,o,Y[0]+$t*.75,Y[1]+Nt*.75,$t,Nt,pe,Wt,ce+1.55,.24,.18,.025)}if(D){const V=$[0],Y=$[1],H=Y[0]-V[0],dt=Y[1]-V[1],yt=Math.hypot(H,dt)||1,qt=H/yt,Pt=dt/yt,At=dt/yt,$t=-H/yt;{const Nt=zt(V[0],Y[0],.84),pe=zt(V[1],Y[1],.84),Wt=_t(Nt,pe),ce=1.02,we=2.08;Vt(c,Nt+At*.02,pe+$t*.02,qt,Pt,ce+.08,.04,Wt-.05,Wt+we+.04),Vt(g,Nt+At*.036,pe+$t*.036,qt,Pt,ce,.04,Wt,Wt+we);for(const te of[-.46,0,.46])Vt(m,Nt+qt*(te*ce)+At*.056,pe+Pt*(te*ce)+$t*.056,qt,Pt,.045,.018,Wt+.02,Wt+we-.02);Vt(f,Nt-qt*.36+At*.068,pe-Pt*.36+$t*.068,qt,Pt,.03,.035,Wt+.98,Wt+1.12),xa(t.base.ironBlack,t.base.ceramicWhite,o,Nt-qt*.72,pe-Pt*.72,qt,Pt,At,$t,Wt+1.56,.22,.16,.02),Vt(c,Nt-qt*.72+At*.08,pe-Pt*.72+$t*.08,qt,Pt,.14,.14,Wt+1.78,Wt+2.04)}{const Nt=zt(V[0],Y[0],.48),pe=zt(V[1],Y[1],.48);Ca(t,o,Nt,pe,qt,Pt,At,$t,_t(Nt,pe)+1.02,1.56,1.16,.16);const Wt=zt(V[0],Y[0],.16),ce=zt(V[1],Y[1],.16);Ca(t,o,Wt,ce,qt,Pt,At,$t,_t(Wt,ce)+1.04,.9,1.08,.24)}{const Nt=zt(V[0],Y[0],.52)-At*1.4,pe=zt(V[1],Y[1],.52)-$t*1.4,Wt=2.45;Vt(e,Nt,pe,qt,Pt,3.6,3.2,q-.1,q+Wt,T),Vt(n,Nt,pe,qt,Pt,3.3,2.9,q-.1,q+Wt-.08,T),Vt(e,Nt,pe,qt,Pt,3.74,3.34,q+Wt,q+Wt+.07,T),Ca(t,o,Nt+At*1.6,pe+$t*1.6,qt,Pt,At,$t,q+.72,.78,1.02,.32)}if($.length>=8){const Nt=$[7],pe=$[0],Wt=pe[0]-Nt[0],ce=pe[1]-Nt[1],we=Math.hypot(Wt,ce)||1,te=Wt/we,Ht=ce/we,Re=ce/we,le=-Wt/we,Qt=(Nt[0]+pe[0])*.5,ye=(Nt[1]+pe[1])*.5;Ca(t,o,Qt,ye,te,Ht,Re,le,_t(Qt,ye)+1.05,1.15,1.12,.22)}}if(R)for(let V=0;V<$.length;V++){const Y=$[V],H=$[(V+1)%$.length],dt=H[0]-Y[0],yt=H[1]-Y[1],qt=Math.hypot(dt,yt);if(qt<3)continue;const Pt=dt/qt,At=yt/qt,$t=yt/qt,Nt=-dt/qt;if($t<.25&&Nt>-.25)continue;const pe=(Y[0]+H[0])*.5,Wt=(Y[1]+H[1])*.5,ce=_t(pe,Wt);Ca(t,o,pe,Wt,Pt,At,$t,Nt,ce+3.85,1.05,1.18,.24)}if(E){const V=va.southGableWall,[Y,H]=V.wallStart,[dt,yt]=V.wallEnd,qt=dt-Y,Pt=yt-H,At=Math.hypot(qt,Pt)||1,$t=qt/At,Nt=Pt/At,pe=Pt/At,Wt=-qt/At,ce=-pe,we=-Wt,te=o(t.base.painted),Ht=V.window,Re=zt(Y,dt,Ht.t),le=zt(H,yt,Ht.t),Qt=_t(Re,le),ye=Ht.width*.5,_e=Qt+Ht.sillHeight,ge=Qt+Ht.springHeight,se=Ht.archTopHeight-Ht.springHeight,Xt=10;for(let ut=0;ut<Xt;ut++){const Et=-ye+Ht.width*ut/Xt,Ct=-ye+Ht.width*(ut+1)/Xt,Lt=(Et+Ct)*.5,Bt=Ct-Et+.004,Ot=Lt/ye,ne=ge+se*Math.sqrt(Math.max(0,1-Ot*Ot));Vt(l,Re+$t*Lt+pe*.015,le+Nt*Lt+Wt*.015,$t,Nt,Bt,.03,_e+.01,ne);const re=ye+.07,oe=Lt/re,fe=ge+(se+.08)*Math.sqrt(Math.max(0,1-oe*oe));Vt(e,Re+$t*Lt+pe*.025,le+Nt*Lt+Wt*.025,$t,Nt,Bt+.012,.05,ne,fe)}Vt(e,Re+pe*.045,le+Wt*.045,$t,Nt,Ht.width+.14,.09,_e-.05,_e+.01);const et=Ht.grilleDepth,St=ge+.04;for(let ut=0;ut<Ht.verticalBars;ut++){const Et=zt(-ye,ye,ut/(Ht.verticalBars-1)),Ct=Re+$t*Et+pe*et,Lt=le+Nt*Et+Wt*et;Yt(c,s0(Ct,_e+.01,Lt),s0(Ct,St,Lt),.01,.01,6)}for(let ut=0;ut<Ht.horizontalBars;ut++){const Et=zt(_e+.06,St-.06,ut/(Ht.horizontalBars-1));Yt(c,s0(Re-$t*(ye+.015)+pe*et,Et,le-Nt*(ye+.015)+Wt*et),s0(Re+$t*(ye+.015)+pe*et,Et,le+Nt*(ye+.015)+Wt*et),.011,.011,6)}for(const ut of[-1,1])for(const Et of[_e+.12,St-.1]){const Ct=Re+$t*(ut*ye),Lt=le+Nt*(ut*ye);Yt(c,s0(Ct,Et,Lt),s0(Ct+pe*et,Et,Lt+Wt*et),.009,.009,5)}{const ut=zt(Y,dt,.91),Et=zt(H,yt,.91),Ct=_t(ut,Et),Lt=Ct+.44,Bt=Ct+1.04;Vt(te,ut+pe*.011,Et+Wt*.011,$t,Nt,.44,.022,Lt-.01,Bt+.01),Vt(c,ut+pe*.014,Et+Wt*.014,$t,Nt,.38,.024,Lt+.025,Bt-.025),Vt(te,ut+pe*.018,Et+Wt*.018,$t,Nt,.35,.028,Lt+.038,Bt-.038),Vt(f,ut-$t*.12+pe*.033,Et-Nt*.12+Wt*.033,$t,Nt,.03,.01,(Lt+Bt)*.5-.028,(Lt+Bt)*.5+.028)}{const ut=V.downpipe,Et=zt(Y,dt,ut.t)+pe*ut.offsetFromWall,Ct=zt(H,yt,ut.t)+Wt*ut.offsetFromWall,Lt=_t(Et,Ct);Yt(te,s0(Et,Lt+ut.bottomHeight,Ct),s0(Et,Lt+ut.topHeight,Ct),ut.radius,ut.radius,10),Yt(te,s0(Et,Lt+ut.topHeight-.1,Ct),s0(Et,Lt+ut.topHeight+.02,Ct),ut.radius*1.15,ut.radius*1.55,10);for(const Bt of[.14,.52,.88]){const Ot=Lt+zt(ut.bottomHeight,ut.topHeight,Bt);Yt(te,s0(Et,Ot-.015,Ct),s0(Et,Ot+.015,Ct),ut.radius*1.18,ut.radius*1.18,10)}}for(let Et=0;Et<6;Et++){const Ct=[zt(Y,dt,Et/6)+pe*.015,zt(H,yt,Et/6)+Wt*.015],Lt=[zt(Y,dt,(Et+1)/6)+pe*.015,zt(H,yt,(Et+1)/6)+Wt*.015],Bt=_t(Ct[0],Ct[1]),Ot=_t(Lt[0],Lt[1]);_0(d,Ct,Lt,.03,Bt-.06,Bt+.14,Ot-.06,Ot+.14,Math.min(Bt,Ot))}{const ut=[Y+ce*.14,H+we*.14],Et=[dt+ce*.14,yt+we*.14];B0(e,ut,Et,.34,q+.06,q+.06,.14);const Ct=Math.floor((At-.6)/.22);for(let Lt=0;Lt<=Ct;Lt++){const Bt=.04+.92*(Lt/Math.max(1,Ct)),Ot=zt(Y,dt,Bt),ne=zt(H,yt,Bt);Yt(s,s0(Ot+ce*.24,q+.14,ne+we*.24),s0(Ot+ce*.95,q+.34,ne+we*.95),.085,.08,6)}}{const ut=zt(Y,dt,.56)+ce*1.15,Et=zt(H,yt,.56)+we*1.15,Ct=q-.05,Lt=q+1.08;Vt(e,ut,Et,$t,Nt,1.18,.64,Ct,Lt,T),Vt(n,ut,Et,$t,Nt,.9,.36,Ct,Lt-.08,T),Vt(e,ut,Et,$t,Nt,1.24,.7,Lt-.08,Lt+.04,T);const Bt=Lt+.04,Ot=Bt+.36,ne=.44,re=.52;Vt(c,ut,Et,$t,Nt,ne*.62,re*.78,Bt,Bt+.22);const oe=6;for(let fe=0;fe<oe;fe++){const ie=fe/oe,$e=(fe+1)/oe,Me=(ie+$e)*.5,Kt=ne*(1-Me*.85),We=zt(Bt,Ot,ie),t0=zt(Bt,Ot,$e)+.015;for(const Je of[-1,1]){const v0=Je*(Kt*.5);Vt(s,ut+$t*v0,Et+Nt*v0,$t,Nt,.075,re,We,t0)}}Yt(s,s0(ut-ce*(re*.52),Ot+.02,Et-we*(re*.52)),s0(ut+ce*(re*.52),Ot+.02,Et+we*(re*.52)),.055,.055,6)}{const ut=P0(136.15,-1.9),Et=P0(139.55,-1.9),Ct=P0(136.15,-4.1),Lt=P0(139.55,-4.1),Bt=.44,Ot=_t(ut[0],ut[1]),ne=_t(Et[0],Et[1]),re=_t(Ct[0],Ct[1]);_0(e,ut,Et,.28,Ot-.35,Ot+Bt,ne-.35,ne+Bt,Math.min(Ot,ne)),B0(e,ut,Et,.34,Ot+Bt,ne+Bt,.055),Mo(n,ut,Et,.28,Ot-.35,Ot+Bt,ne-.35,ne+Bt),_0(e,ut,Ct,.28,Ot-.35,Ot+Bt,re-.35,re+Bt,Math.min(Ot,re)),B0(e,ut,Ct,.34,Ot+Bt,re+Bt,.055),Mo(n,ut,Ct,.28,Ot-.35,Ot+Bt,re-.35,re+Bt);const oe=Math.min(Ot,ne,re)+Bt-.04;Ho(v,v,[ut,Et,Lt,Ct],oe-.35,oe);const[fe,ie]=va.junctionLantern.at,$e=_t(fe,ie);Vt(e,fe,ie,$t,Nt,.54,.54,$e-.3,$e+Bt+.02,$e),Vt(i,fe,ie,$t,Nt,.28,.28,$e+Bt+.01,$e+Bt+.06);for(const Me of[-.1,.1])for(const Kt of[-.1,.1]){const We=fe+$t*Me-Nt*Kt,t0=ie+Nt*Me+$t*Kt;Yt(f,s0(We,$e+Bt+.05,t0),s0(We,$e+Bt+.085,t0),.013,.013,6)}}}}}{const x=[-62.95,53.61],b=[-49.77,45.71],y=b[0]-x[0],k=b[1]-x[1],z=Math.hypot(y,k),S=y/z,p=k/z,M=p,P=-S,A=zt(x[0],b[0],.72),G=zt(x[1],b[1],.72),T=_t(A,G),_=2.6,I=.55,E=T+2.05,D=.98;for(const Wt of[-1,1]){const ce=A+S*(Wt*(D+.24))+M*(I*.5),we=G+p*(Wt*(D+.24))+P*(I*.5);Vt(e,ce,we,S,p,.48,I,T-.3,T+3.2,T)}const R=10;for(let Wt=0;Wt<R;Wt++){const ce=zt(-D,D,Wt/R),we=zt(-D,D,(Wt+1)/R),te=(ce+we)*.5,Ht=E+Math.sqrt(Math.max(0,D*D-te*te));Vt(e,A+S*te+M*(I*.5),G+p*te+P*(I*.5),S,p,we-ce+.02,I,Ht,T+3.2,T)}Vt(e,A+M*(I*.52),G+P*(I*.52),S,p,_+.14,I+.1,T+3.18,T+3.3,T),Vt(l,A+M*.06,G+P*.06,S,p,1.72,.05,T+.04,T+2.38),Vt(m,A+M*.09,G+P*.09,S,p,.07,.06,T+.04,T+2.38),Vt(m,A+M*.09,G+P*.09,S,p,1.8,.06,T+2.36,T+2.44);for(const Wt of[-1,1])Vt(m,A+S*(Wt*.88)+M*.09,G+p*(Wt*.88)+P*.09,S,p,.07,.06,T+.04,T+2.38);const j=zt(x[0],b[0],.48),q=zt(x[1],b[1],.48),C=_t(j,q);Bn(t,o,"oficinas-board",j,q,M,P,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[Wt,ce,we,te]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Ht=zt(x[0],b[0],Wt),Re=zt(x[1],b[1],Wt),le=_t(Ht,Re);Vt(l,Ht+M*.03,Re+P*.03,S,p,ce-.14,.04,le+we+.06,le+te-.06),Vt(m,Ht+M*.05,Re+P*.05,S,p,ce,.06,le+te-.08,le+te),Vt(m,Ht+M*.05,Re+P*.05,S,p,ce,.06,le+we,le+we+.08);for(const Qt of[-1,1])Vt(m,Ht+S*(Qt*(ce*.5-.04))+M*.05,Re+p*(Qt*(ce*.5-.04))+P*.05,S,p,.08,.06,le+we,le+te);Vt(e,Ht+M*.16,Re+P*.16,S,p,ce+.36,.26,le+te+.04,le+te+.16,le)}const F=[-49.37,46.04],N=[-45.29,43.53],$=N[0]-F[0],V=N[1]-F[1],Y=Math.hypot($,V),H=$/Y,dt=V/Y,yt=dt,qt=-H,Pt=zt(F[0],N[0],.5),At=zt(F[1],N[1],.5),$t=_t(Pt,At);Vt(l,Pt+yt*.04,At+qt*.04,H,dt,1.45,.05,$t+.05,$t+2.25),Vt(m,Pt+yt*.06,At+qt*.06,H,dt,1.55,.06,$t+2.22,$t+2.3),Vt(m,Pt+yt*.06,At+qt*.06,H,dt,.07,.06,$t+.05,$t+2.25),Bn(t,o,"comunidad",Pt,At,yt,qt,$t+2.86,2.45,.56,.03,t.base.timberDark,.02);const Nt=-47.6,pe=35.8;Kf(t,o,Nt,pe,-.45,-.89,_t(Nt,pe)+.04)}{const x=rn.frame.origin,b=rn.frame.toward,y=a0(x,[b[0]-x[0],b[1]-x[1]]),k=(_,I)=>pt(y,_,-I),z=y.ax,S=y.az,p=.62,M=1.05,P=rn.wall.thickness,A=rn.wall.pierWidth,G=(_,I)=>{const[E,D]=k(_,I),R=_t(E,D);Vt(n,E,D,z,S,A,A,R-.28,R+M,R),Vt(n,E,D,z,S,A+.06,A+.06,R+M,R+M+.05)},T=(_,I,E,D,R,j)=>{const q=k(_,I),C=k(E,D);if(Math.hypot(C[0]-q[0],C[1]-q[1])<.15)return;const F=_t(q[0],q[1]),N=_t(C[0],C[1]);_0(n,q,C,j,F-.28,F+R,N-.28,N+R,Math.min(F,N)),B0(n,q,C,j+.05,F+R,N+R,.05)};for(const _ of rn.patios){const I=_.kind==="verge",E=I?rn.wall.vergeHeight:p,D=I?rn.wall.vergeThickness:P,R="gate"in _&&Array.isArray(_.gate)?_.gate:null;if(R){const[j,q]=R;j-_.s0>.35&&T(_.s0,_.oFront,j-A*.4,_.oFront,E,D),_.s1-q>.35&&T(q+A*.4,_.oFront,_.s1,_.oFront,E,D),G(j,_.oFront),G(q,_.oFront);const C=k(j+A*.45,_.oFront),F=k(q-A*.45,_.oFront),N=Math.min(_t(C[0],C[1]),_t(F[0],F[1]));if(Math.hypot(F[0]-C[0],F[1]-C[1])>.3){_0(m,C,F,.045,N+.22,N+.29),_0(m,C,F,.045,N+.78,N+.85);const V=7;for(let Y=0;Y<V;Y++){const H=(Y+.5)/V,dt=zt(C[0],F[0],H),yt=zt(C[1],F[1],H);Vt(g,dt,yt,z,S,.065,.032,N+.06,N+.96)}}}else T(_.s0,_.oFront,_.s1,_.oFront,E,D);if(I||(G(_.s0,_.oFront),G(_.s1,_.oFront)),_.northWall&&T(_.s0,_.oFront,_.s0,_.oBack,p+.25,P),_.southWall&&T(_.s1,_.oFront,_.s1,_.oBack,p+.25,P),_.bench&&R){const j=R[0]>(_.s0+_.s1)*.5?_.s0+1.35:_.s1-1.35,[q,C]=k(j,_.oFront-.55),F=_t(q,C);Vt(n,q,C,z,S,1.15,.42,F-.22,F+.46,F),Vt(u,q,C,z,S,1.18,.44,F+.46,F+.5)}}}}function ip(t,o){const e=o(Hf());tp(t,o,e),Qf(t,o),ep(t,o,e),op(t,o,e),sp(t,o,e),np(t,o,e),ap(t,o,e),rp(t,o,e),cp(t,o,e)}const _h=()=>Be({key:"e1-clay",surface:R2+`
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
}`});function Pn(t,o,e,n,r){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quad(o,e,n,r):t.quad(o,r,n,e)}function ec(t,o,e,n,r,s,a,d,l){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quadUV(o,e,n,r,s,a,d,l):t.quadUV(o,r,n,e,s,l,d,a)}function ma(t,o,e,n,r,s,a,d,l,m){const g=n1(o,e,r);g[0]*m[0]+g[1]*m[1]+g[2]*m[2]>=0?t.quadUV(o,e,n,r,s,a,d,l):t.quadUV(o,r,n,e,s,l,d,a)}function Z0(t,o,e,n){const[r,s,a,d]=o,m=(s[2]-r[2])*(d[0]-r[0])-(s[0]-r[0])*(d[2]-r[2])>=0?[r,s,a,d]:[r,d,a,s],g=Math.min(m[0][1],m[1][1],m[2][1],m[3][1]),u=n!==void 0?Math.min(n,g-.02):void 0;No(t,m,Math.max(.02,e),u)}function ji(t,o,e,n,r,s,a){const d=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(d)<1e-8)return;const[l,m,g,u,c,i]=d>0?[o,e,n,r,s,a]:[o,n,e,r,a,s],f=n1(l,m,g),v=t.vertex(l,f,u[0],u[1]),h=t.vertex(m,f,c[0],c[1]),x=t.vertex(g,f,i[0],i[1]);t.tri(v,h,x)}function vr(t,o,e,n){if(t.length<3)return[];const r=[],s=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const d=t[a],l=t[(a+t.length-1)%t.length],m=s(d),g=s(l);if(m!==g){const u=d[o]-l[o],c=Math.abs(u)>1e-12?(e-l[o])/u:0,i=o===0?1:0,f=[0,0];f[o]=e,f[i]=l[i]+c*(d[i]-l[i]),r.push(f)}m&&r.push(d)}return r}function _o(t,o,e,n,r=[],s=(a,d)=>[a,d]){const a=v=>v.length>1&&v[0][0]===v[v.length-1][0]&&v[0][1]===v[v.length-1][1]?v.slice(0,-1):[...v],d=a(o);if(d.length<3)return;const l=r.map(a).filter(v=>v.length>=3),m=[...d,...l.flat()],g=Xn.triangulateShape(d.map(([v,h])=>new q0(v,h)),l.map(v=>v.map(([h,x])=>new q0(h,x)))),[u,c]=Ui(d),i=Math.floor(u/e)*e,f=Math.floor(c/e)*e;for(const[v,h,x]of g){const b=[m[v],m[h],m[x]],y=Math.min(b[0][0],b[1][0],b[2][0]),k=Math.max(b[0][0],b[1][0],b[2][0]),z=Math.min(b[0][1],b[1][1],b[2][1]),S=Math.max(b[0][1],b[1][1],b[2][1]),p=Math.floor((y-i)/e),M=Math.floor((k-i)/e),P=Math.floor((z-f)/e),A=Math.floor((S-f)/e);for(let G=p;G<=M;G++){const T=i+G*e,_=T+e;let I=vr(b,0,T,!0);if(I=vr(I,0,_,!1),!(I.length<3))for(let E=P;E<=A;E++){const D=f+E*e,R=D+e;let j=vr(I,1,D,!0);if(j=vr(j,1,R,!1),j.length<3)continue;const q=[j[0][0],n(j[0][0],j[0][1]),j[0][1]],C=s(j[0][0],j[0][1]);for(let F=1;F+1<j.length;F++){const N=j[F],$=j[F+1],V=[N[0],n(N[0],N[1]),N[1]],Y=[$[0],n($[0],$[1]),$[1]];ji(t,q,V,Y,C,s(N[0],N[1]),s($[0],$[1]))}}}}}function Go(t,o,e,n,r,s,a,d,l,m){const g=Math.max(1,Math.ceil(Math.abs(n-e)/a)),u=Math.max(1,Math.ceil(Math.abs(s-r)/d));for(let c=0;c<g;c++){const i=zt(e,n,c/g),f=zt(e,n,(c+1)/g);for(let v=0;v<u;v++){const h=zt(r,s,v/u),x=zt(r,s,(v+1)/u),[b,y]=pt(o,i,h),[k,z]=pt(o,i,x),[S,p]=pt(o,f,x),[M,P]=pt(o,f,h),A=[b,l(b,y),y],G=[k,l(k,z),z],T=[S,l(S,p),p],_=[M,l(M,P),P],I=m?m(i,h,b,y):[i,h],E=m?m(i,x,k,z):[i,x],D=m?m(f,x,S,p):[f,x],R=m?m(f,h,M,P):[f,h];ec(t,A,G,T,_,I,E,D,R)}}}function O1(t,o,e=!1){const n=[],r=e?t.length:t.length-1;let s=0;for(let a=0;a<r;a++){const d=t[a],l=t[(a+1)%t.length],m=Math.hypot(l[0]-d[0],l[1]-d[1]);if(m<1e-5)continue;const g=Math.max(1,Math.ceil(m/o));for(let u=0;u<g;u++){const c=u/g;n.push({p:[zt(d[0],l[0],c),zt(d[1],l[1],c)],s:s+m*c})}s+=m}return!e&&t.length>0&&n.push({p:t[t.length-1],s}),n}function bc(t,o){const e=t.length,n=[];for(let r=0;r<e;r++){const s=t[o?(r-1+e)%e:Math.max(0,r-1)],a=t[r],d=t[o?(r+1)%e:Math.min(e-1,r+1)];let l=a[0]-s[0],m=a[1]-s[1];const g=Math.hypot(l,m);g>1e-6&&(l/=g,m/=g);let u=d[0]-a[0],c=d[1]-a[1];const i=Math.hypot(u,c);i>1e-6&&(u/=i,c/=i);let f=g>1e-6&&i>1e-6?l+u:i>1e-6?u:l,v=g>1e-6&&i>1e-6?m+c:i>1e-6?c:m;const h=Math.hypot(f,v)||1;f/=h,v/=h;const x=-v,b=f;let y=1;if(g>1e-6&&i>1e-6){const k=-m,z=l,S=x*k+b*z;y=S>.35?xo(1/S,1,1.4):1.4}n.push({nx:x,nz:b,scale:y})}return n}function n2(t,o,e,n,r,s,a,d=0,l){const m=O1(o,r,!1);if(m.length<2)return;const g=bc(m.map(i=>i.p),!1),u=[];for(let i=0;i<=s;i++)u.push(zt(-e,n,i/s));const c=m.map((i,f)=>{const v=g[f];return u.map(h=>{const x=i.p[0]+v.nx*h*v.scale,b=i.p[1]+v.nz*h*v.scale;return[x,a(x,b),b]})});for(let i=0;i+1<c.length;i++){const f=m[i].s,v=m[i+1].s;for(let h=0;h<s;h++){const x=u[h],b=u[h+1];ec(t,c[i][h],c[i][h+1],c[i+1][h+1],c[i+1][h],[f,x],[f,b],[v,b],[v,x])}if(d>0){const h=l??t,x=c[i][0],b=c[i+1][0],y=g[i],k=[-y.nx,0,-y.nz];ma(h,[x[0],x[1]-d,x[2]],[b[0],b[1]-d,b[2]],b,x,[f,0],[v,0],[v,d],[f,d],k);const z=c[i][s],S=c[i+1][s],p=[y.nx,0,y.nz];ma(h,[z[0],z[1]-d,z[2]],[S[0],S[1]-d,S[2]],S,z,[f,0],[v,0],[v,d],[f,d],p)}}}function Gh(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:r,right:s,base:a,top:d})=>{const l=Math.max(d,a+.04);return[[r[0],a,r[1]],[r[0],l,r[1]],[s[0],l,s[1]],[s[0],a,s[1]]]});for(let r=0;r<e;r++){const s=n[r],a=n[(r+1)%e];for(let d=0;d<4;d++){const l=(d+1)%4;t.quad(s[d],s[l],a[l],a[d])}}}function ys(t,o,e,n,r,s,a,d=.85){const l=O1(o,d,a);if(l.length<(a?3:2))return;const m=l.map(i=>i.p),g=bc(m,a),u=e*.5,c=m.map((i,f)=>{const v=g[f],h=v.nx*u*v.scale,x=v.nz*u*v.scale,b=[i[0]-h,i[1]-x],y=[i[0]+h,i[1]+x],k=s(b[0],b[1]),z=s(y[0],y[1]),S=Math.min(k,z)-r,p=Math.max(Math.max(k,z)+n,S+.04);return{left:b,right:y,base:S,top:p}});a?Gh(t,c):za(t,c)}function a2(t,o,e,n,r,s){for(let a=0;a<s;a++){const d=a/s*Math.PI*2,l=(a+1)/s*Math.PI*2,m=Math.cos(d),g=Math.sin(d),u=Math.cos(l),c=Math.sin(l);for(let i=0;i+1<r.length;i++){const[f,v]=r[i],[h,x]=r[i+1];if(Math.hypot(h-f,x-v)<1e-5)continue;const b=[o+f*m,e+v,n+f*g],y=[o+h*m,e+x,n+h*g],k=[o+h*u,e+x,n+h*c],z=[o+f*u,e+v,n+f*c];if(f<1e-5&&h>1e-5){const S=n1(b,k,y),p=t.vertex(b,S,0,v),M=t.vertex(k,S,l*h,x),P=t.vertex(y,S,d*h,x);t.tri(p,M,P)}else if(h<1e-5&&f>1e-5){const S=n1(b,y,z),p=t.vertex(b,S,d*f,v),M=t.vertex(y,S,0,x),P=t.vertex(z,S,l*f,v);t.tri(p,M,P)}else t.quadUV(b,y,k,z,[d*f,v],[d*h,x],[l*h,x],[l*f,v])}}}function r2(t,o,e,n,r,s){const a=[0,1,0],d=t.vertex([o,e,n],a,o,n),l=t.vertexCount;for(let m=0;m<s;m++){const g=m/s*Math.PI*2,u=o+Math.cos(g)*r,c=n+Math.sin(g)*r;t.vertex([u,e,c],a,u,c)}for(let m=0;m<s;m++){const g=(m+1)%s;t.tri(d,l+g,l+m)}}function qo(t){const o=G2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function ei(t,o){const e=Vo(t)<0,n=bc(t,!0),r=e?-1:1;return t.map((s,a)=>[s[0]+n[a].nx*o*r*n[a].scale,s[1]+n[a].nz*o*r*n[a].scale])}function Cs(t,o,e,n,r){const s=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(s.length<3)return;const a=Vo(s)<0,d=O1(s,e,!0),l=d.length;for(let m=0;m<l;m++){const g=d[m].p,u=d[(m+1)%l].p,c=u[0]-g[0],i=u[1]-g[1],f=Math.hypot(c,i);if(f<1e-5)continue;const v=a?1:-1,h=[-i/f*v,0,c/f*v],x=n(g[0],g[1]),b=n(u[0],u[1]),y=d[m].s,k=m+1<l?d[m+1].s:y+f;ma(t,[g[0],x-r,g[1]],[u[0],b-r,u[1]],[u[0],b,u[1]],[g[0],x,g[1]],[y,0],[k,0],[k,r],[y,r],h)}}function lp(t,o,e){if(R0(t,o,e))return 0;let n=1/0;const r=e.length;for(let s=0;s<r;s++){const a=e[s],d=e[(s+1)%r];n=Math.min(n,On(t,o,a[0],a[1],d[0],d[1]))}return n}function hp(t){const[o,e]=mn(t,0),n=Hn.cx,r=Hn.cz;for(let s=0;s+1<Nn.length;s++){const[a,d]=Nn[s],[l,m]=Nn[s+1],g=l-a,u=m-d,c=n*u-r*g;if(Math.abs(c)<1e-9)continue;const i=((a-o)*u-(d-e)*g)/c,f=((a-o)*r-(d-e)*n)/c;if(f>=-1e-4&&f<=1+1e-4)return i}return 8}function dp(t,o,e){const n=_h(),r=B1.every(([s,a])=>Number.isFinite(s)&&Number.isFinite(a))?B1:cn.centreRowPalms.items.map(s=>s.at);{const s=o(n),a=o(t.base.junctionStone),d=o(t.base.ironBlack),l=o(t.concrete),m=o(t.base.lawn),g=y=>y<=134.58?-.95:y<=135.8?zt(-.95,-2.18,on(134.58,135.8,y)):y<=140.1?-2.18:zt(-2.18,-2.02,on(140.1,140.5,y)),u=y=>y<=134?.95:y<=135.8?zt(.95,2.02,on(134,135.8,y)):y<=140.1?2.02:zt(2.02,1.9,on(140.1,140.5,y)),c=y=>zt(0,.006,on(123,124.2,y)),i=(y,k,z=0)=>{const[S,p]=P0(y,k);return[S,_t(S,p)+z,p]},f=[],v=(y,k,z)=>{const S=Math.max(1,Math.ceil((k-y)/z));for(let p=0;p<S;p++)f.push(zt(y,k,p/S))};v(123,134,.5),v(134,134.58,.3),v(134.58,135.8,.3),v(135.8,140.1,.45),v(140.1,140.5,.25),f.push(140.5);for(let y=0;y+1<f.length;y++){const k=f[y],z=f[y+1],S=g(k),p=u(k),M=g(z),P=u(z),A=c(k),G=c(z),T=[S,S*.5,0,p*.5,p],_=[M,M*.5,0,P*.5,P];for(let j=0;j<4;j++)Pn(s,i(k,T[j],A),i(k,T[j+1],A),i(z,_[j+1],G),i(z,_[j],G));const I=i(k,S,A),E=i(z,M,G),D=i(k,p,A),R=i(z,P,G);s.quad([E[0],E[1]-.45,E[2]],[I[0],I[1]-.45,I[2]],I,E),s.quad([D[0],D[1]-.45,D[2]],[R[0],R[1]-.45,R[2]],R,D)}{const k=c(140.5),z=i(140.5,g(140.5),k),S=i(140.5,u(140.5),k);s.quad([S[0],S[1]-.45,S[2]],[z[0],z[1]-.45,z[2]],z,S)}const h=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const y of h)for(let k=0;k<y.segs;k++){const z=zt(y.o0,y.o1,k/y.segs),S=zt(y.o0,y.o1,(k+1)/y.segs);Z0(a,[i(y.s0,z,.011),i(y.s0,S,.011),i(y.s1,S,.011),i(y.s1,z,.011)],.04)}const x=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const y of x){const k=y.ls*.5,z=y.lo*.5;Z0(d,[i(y.s-k,y.o-z,.012),i(y.s-k,y.o+z,.012),i(y.s+k,y.o+z,.012),i(y.s+k,y.o-z,.012)],.03);const S=k-.035,p=z-.035,M=y.kind==="concrete"?l:d,P=y.kind==="concrete"?.015:.014;Z0(M,[i(y.s-S,y.o-p,P),i(y.s-S,y.o+p,P),i(y.s+S,y.o+p,P),i(y.s+S,y.o-p,P)],.025)}const b=(y,k,z,S,p,M)=>{for(let P=0;P<p;P++){const A=zt(y,k,P/p),G=zt(y,k,(P+1)/p);for(let T=0;T<M;T++){const _=zt(z,S,T/M),I=zt(z,S,(T+1)/M);Pn(m,i(A,_,.004),i(A,I,.004),i(G,I,.004),i(G,_,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const s=o(n),a=o(t.base.painted),d=o(t.base.junctionStone),l=o(t.base.lawn),m=o(t.plaster);n2(s,Nn,.95,.95,1,2,(b,y)=>_t(b,y)+.003,.45,m);for(const b of Yd.flights){if(b.id==="picasso-path-cervantes-steps")continue;const y=b.foot,k=b.toward,z=a0(y,[k[0]-y[0],k[1]-y[1]]),S=0,p=b.risers,[M,P]=pt(z,S,0),[A,G]=pt(z,b.end,0),T=_t(M,P),_=_t(A,G),I=Math.max(.05,_-T),E=Math.min(T,_)-.25,D=-.95,R=b.across[1],j=(V,Y,H)=>{const[dt,yt]=pt(z,V,Y);return[dt,H,yt]};if(p[0]>S+.02){const V=T+.006;Z0(s,[j(S,D,V),j(S,R,V),j(p[0],R,V),j(p[0],D,V)],.032,V-.032),Z0(a,[j(S,D,V-.032),j(S,R,V-.032),j(p[0],R,V-.032),j(p[0],D,V-.032)],.1,E)}p.forEach((V,Y)=>{const H=Y+1<p.length?p[Y+1]:b.end,[dt,yt]=pt(z,H,(D+R)*.5),qt=T+I*(Y+1)/p.length+.008,Pt=Y+1===p.length?_+.008:Math.max(qt,_t(dt,yt)+.008),At=Pt-.032;Z0(a,[j(V,D,At),j(V,R,At),j(H,R,At),j(H,D,At)],.1,E);const $t=Math.min(V+.085,H);Z0(d,[j(V,D,Pt),j(V,R,Pt),j($t,R,Pt),j($t,D,Pt)],.032,At),H>$t+.005&&Z0(s,[j($t,D,Pt),j($t,R,Pt),j(H,R,Pt),j(H,D,Pt)],.032,At)});const q=R,C=.95,F=8,N=Math.max(.1,b.end-S),$=V=>{const Y=xo((V-S)/N,0,1),[H,dt]=pt(z,V,(q+C)*.5),yt=zt(T,_,Y);return Y<=.001||Y>=.999?yt+.006:Math.max(yt,_t(H,dt))+.008};for(let V=0;V<F;V++){const Y=zt(S,b.end,V/F),H=zt(S,b.end,(V+1)/F),dt=$(Y),yt=$(H);Z0(s,[j(Y,q,dt),j(Y,C,dt),j(H,C,yt),j(H,q,yt)],.038),Z0(a,[j(Y,q,dt-.038),j(Y,C,dt-.038),j(H,C,yt-.038),j(H,q,yt-.038)],.1,E)}}const{offset:g,thickness:u,coping:c,below:i}=_1.wall,f=_1.lawnBelowPath;for(const[b,y]of _1.spans){const k=Math.max(2,Math.ceil((y-b)/1)),z=Array.from({length:k+1},(S,p)=>{const M=zt(b,y,p/k),P=hp(M),A=mn(M,P),G=mn(M,g),T=mn(M,g+u),_=mn(M,Math.max(g+u+.3,P-.95)),I=_t(A[0],A[1])-f,E=_t(G[0],G[1]),D=Math.min(E,I)-i,R=Math.max(I,E+.08)+c;return{outer:G,inner:T,edge:_,lawnY:I,footY:D,wallTopY:R}});za(m,z.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<z.length;S++){const p=z[S],M=z[S+1],P=[(p.inner[0]+p.edge[0])*.5,(p.inner[1]+p.edge[1])*.5],A=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5];Pn(l,[p.inner[0],p.lawnY,p.inner[1]],[P[0],p.lawnY,P[1]],[A[0],M.lawnY,A[1]],[M.inner[0],M.lawnY,M.inner[1]]),Pn(l,[P[0],p.lawnY,P[1]],[p.edge[0],p.lawnY,p.edge[1]],[M.edge[0],M.lawnY,M.edge[1]],[A[0],M.lawnY,A[1]])}for(const S of[z[0],z[z.length-1]]){const p=O1([S.inner,S.edge],1,!1).map(P=>P.p),M=bc(p,!1);za(m,p.map((P,A)=>{const G=M[A].nx*.09,T=M[A].nz*.09,_=Math.min(_t(P[0],P[1]),S.lawnY)-i;return{left:[P[0]-G,P[1]-T],right:[P[0]+G,P[1]+T],base:_,top:Math.max(S.lawnY+c,_+.08)}}))}}const v=qo("picasso-west-lawn-strip");_o(l,v,1.5,(b,y)=>_t(b,y)+.04),ys(m,v,.12,.06,.45,_t,!0,1);const h=qo("picasso-west-brick-path"),x=o(t.base.terracotta);_o(x,h,1.5,(b,y)=>_t(b,y)+.012),Cs(x,h,1.5,(b,y)=>_t(b,y)+.012,.45);{const b=[h[1],h[2],h[3]],y=o(t.concrete),k=o(t.base.pot);ys(y,b,.18,.018,.22,_t,!1,.8);const z=.09,S=.11,p=.094;for(let M=0;M+1<b.length;M++){const P=b[M],A=b[M+1],G=Math.hypot(A[0]-P[0],A[1]-P[1]);if(G<.05)continue;const T=a0(P,[A[0]-P[0],A[1]-P[1]]),_=Math.max(1,Math.floor(G/S));for(let I=0;I<_;I++){const E=(I+.5)*(G/_)-p*.5,D=E+p,R=(j,q)=>{const[C,F]=pt(T,j,q);return[C,_t(C,F)+.03,F]};Z0(k,[R(E,-z),R(E,z),R(D,z),R(D,-z)],.06)}}}}{const s=o(t.asphalt),a=o(t.asphaltStripe),d=o(t.disabledBlue),l=o(t.concrete),m=o(t.plaster),g=o(t.base.soil),u=o(t.base.lawn),c=o(t.base.terracotta);_o(s,Ja,2,(G,T)=>_t(G,T)),Cs(s,Ja,2,(G,T)=>_t(G,T),.45),_o(s,Qa,2,(G,T)=>_t(G,T)-.002),Cs(s,Qa,2,(G,T)=>_t(G,T)-.002,.45);const i=(G,T)=>_t(G,T)+.016,f=.11;for(const[G,T]of[[2,74],[79,97.5]]){Go(a,Hn,G,T,2.95-f*.5,2.95+f*.5,1.2,.2,i);const _=Math.round((T-G)/2.5);for(let I=0;I<=_;I++){const E=I===_?T:G+I*2.5;Go(a,Hn,E-f*.5,E+f*.5,2.95-4.8,2.95,.2,1.2,i)}}const[v,h]=Yo.centreRow.points,x=Math.hypot(h[0]-v[0],h[1]-v[1]),b=a0(v,[h[0]-v[0],h[1]-v[1]]),y=r.map(([G,T])=>me(b,G,T)[0]),k=(G,T)=>y.some(_=>Math.abs(G-_)<T),z=Math.ceil(x/1);for(let G=0;G<z;G++){const T=zt(0,x,G/z),_=zt(0,x,(G+1)/z);k((T+_)*.5,.65)||Go(a,b,T,_,-.06,.06,1,.2,i)}const S=Math.floor(x/2.5);for(let G=0;G<=S;G++){const T=Math.min(x,G*2.5);k(T,.85)||(Go(a,b,T-f*.5,T+f*.5,-4.8,0,.2,1.2,i),Go(a,b,T-f*.5,T+f*.5,0,4.8,.2,1.2,i))}const[p,M]=Yo.southRow.points,P=a0(p,[M[0]-p[0],M[1]-p[1]]),A=[0,3.2,6.4,8.9,11.4,14];Go(a,P,0,14,2.2-f*.5,2.2+f*.5,1,.2,i);for(const G of A)Go(a,P,G-f*.5,G+f*.5,-2.5,2.2,.2,1.2,i);for(const[G,T]of[[0,3.2],[3.2,6.4]]){const _=(G+T)*.5,I=-.25,E=.68;Go(d,P,_-E,_+E,I-E,I+E,E,E,i);const D=(C,F)=>_t(C,F)+.02,R=.09;Go(a,P,_-E-R,_+E+R,I-E-R,I-E,E,.1,D),Go(a,P,_-E-R,_+E+R,I+E,I+E+R,E,.1,D),Go(a,P,_-E-R,_-E,I-E,I+E,.1,E,D),Go(a,P,_+E,_+E+R,I-E,I+E,.1,E,D);const j=(C,F)=>{const[N,$]=pt(P,_-C,I+F);return[N,D(N,$),$]},q=(C,F,N,$)=>{Pn(a,j(C,N),j(F,N),j(F,$),j(C,$))};{const V=j(-.1,.34);for(let Y=0;Y<8;Y++){const H=Y/8*Math.PI*2,dt=(Y+1)/8*Math.PI*2,yt=j(-.1+Math.cos(H)*.075,.34+Math.sin(H)*.075),qt=j(-.1+Math.cos(dt)*.075,.34+Math.sin(dt)*.075);ji(a,V,yt,qt,[V[0],V[2]],[yt[0],yt[2]],[qt[0],qt[2]])}}q(-.14,-.055,-.04,.23),q(-.08,.16,.07,.145),q(-.14,.21,-.06,.02),Pn(a,j(.14,-.02),j(.22,-.02),j(.34,-.34),j(.26,-.34)),q(.26,.4,-.34,-.265);{const V=115*Math.PI/180,Y=348*Math.PI/180,H=12;for(let dt=0;dt<H;dt++){const yt=zt(V,Y,dt/H),qt=zt(V,Y,(dt+1)/H),Pt=Math.cos(yt),At=Math.sin(yt),$t=Math.cos(qt),Nt=Math.sin(qt);Pn(a,j(-.1+Pt*.14,-.17+At*.14),j(-.1+Pt*.22,-.17+At*.22),j(-.1+$t*.22,-.17+Nt*.22),j(-.1+$t*.14,-.17+Nt*.14))}}}{const E=N=>-.32*Math.sin(xo((N-1.5)/7,0,1)*Math.PI),D=N=>{const[$,V]=pt(P,N,1.95),Y=_t($,V)+.008,H=2.38+E(N),dt=Math.max(H+.92,3.28),[yt,qt]=pt(P,N,H),[Pt,At]=pt(P,N,dt),$t=Math.max(_t(yt,qt)+.28,_t(Pt,At)+.16);return{yFoot:Y,yTop:$t}},R=D(2.452),j=D(3.948),q=Math.min(R.yFoot,j.yFoot)-.14,C=(N,$,V,Y)=>{const[H,dt]=pt(P,N,$);return[H,zt(Y.yFoot,Y.yTop,V),dt]},F=4;for(let N=0;N<F;N++){const $=N/F,V=(N+1)/F,Y=zt(1.95,3.25,$),H=zt(1.95,3.25,V);Z0(l,[C(2.452,Y,$,R),C(2.452,H,V,R),C(3.948,H,V,j),C(3.948,Y,$,j)],.14,q)}}{const[G,T]=wo.binYard.front,_=a0(G,[T[0]-G[0],T[1]-G[1]]);Go(a,_,5.2,7.3,-2.35,-2.25,1,.1,i),Go(a,_,7.25,7.35,-2.75,-1.9,.1,.5,i)}{const T=B2,I=T-.24,[E,D]=Ur,R=Array.from({length:36},(F,N)=>{const $=N/36*Math.PI*2,V=Math.cos($),Y=Math.sin($),H=[E+V*T,D+Y*T],dt=[E+V*I,D+Y*I],yt=_t(H[0],H[1]),qt=_t(dt[0],dt[1]);return{left:H,right:dt,base:Math.min(yt,qt)-.12,top:Math.max(yt,qt)+.18}});Gh(m,R);const j=3,q=(F,N)=>{const $=N/36*Math.PI*2,V=E+Math.cos($)*F,Y=D+Math.sin($)*F;return[V,_t(V,Y)+.14,Y]},C=[E,_t(E,D)+.14,D];for(let F=0;F<36;F++){const N=(F+1)%36,$=(I+.02)/j,V=q($,F),Y=q($,N);ji(g,C,Y,V,[E,D],[Y[0],Y[2]],[V[0],V[2]]);for(let H=1;H<j;H++){const dt=(I+.02)*H/j,yt=(I+.02)*(H+1)/j;Pn(g,q(dt,F),q(yt,F),q(yt,N),q(dt,N))}}}for(const[G,T]of r){const _={ox:G,oz:T,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},I=.44,E=[pt(_,-I,-I),pt(_,I,-I),pt(_,I,I),pt(_,-I,I)];ys(m,E,.12,.16,.1,_t,!0,.5);const D=.4,R=_t(G,T)+.13,j=(q,C)=>{const[F,N]=pt(_,q,C);return[F,R,N]};Z0(g,[j(-D,-D),j(-D,D),j(D,D),j(D,-D)],.14)}{const G=qo("picasso-gatehouse-island"),T=qo("picasso-gatehouse-lawn");_o(c,G,1.5,(I,E)=>_t(I,E)+.15),ys(m,G,.18,.165,.12,_t,!0,.8),_o(u,T,1.2,(I,E)=>_t(I,E)+.195),ys(m,T,.14,.215,.08,_t,!0,.8);const _=qo("picasso-entry-planter");_o(g,_,1,(I,E)=>_t(I,E)+.22),ys(m,_,.18,.25,.12,_t,!0,.7)}}{const s=o(t.azulejo),a=o(t.base.terracotta),d=o(t.plaster),l=o(t.base.soil),m=o(t.gravel),g=o(t.base.coping),u=o(t.base.poolTile),[c,i]=Yo.southRow.points,f=a0(c,[i[0]-c[0],i[1]-c[1]]),v=[-f.cx,0,-f.cz],h=-1.2,x=2.45,b=3.95,y=13.4,k=E=>{const D=xo((E-1.5)/7,0,1);return-.32*Math.sin(D*Math.PI)},z=E=>{const D=2.38+k(E),R=D+.44,j=Math.max(R+.48,3.28),[q,C]=pt(f,E,D),[F,N]=pt(f,E,R),[$,V]=pt(f,E,j),Y=_t(q,C),H=Math.max(Y+.28,_t($,V)+.16),dt=(Y+H)*.5;return{c1:D,c2:R,c3:j,x1:q,z1:C,x2:F,z2:N,x3:$,z3:V,y0:Y,y1:dt,y2:H}},S=[[h,x,8],[b,y,20]];for(const[E,D,R]of S){for(let j=0;j<R;j++){const q=zt(E,D,j/R),C=zt(E,D,(j+1)/R),F=z(q),N=z(C);ma(s,[F.x1,F.y0-.02,F.z1],[N.x1,N.y0-.02,N.z1],[N.x1,N.y1-.025,N.z1],[F.x1,F.y1-.025,F.z1],[q,0],[C,0],[C,.154],[q,.154],v);const[$,V]=pt(f,q,F.c1-.02),[Y,H]=pt(f,C,N.c1-.02);Z0(a,[[$,F.y1,V],[F.x2,F.y1,F.z2],[N.x2,N.y1,N.z2],[Y,N.y1,H]],.032),ma(s,[F.x2,F.y1,F.z2],[N.x2,N.y1,N.z2],[N.x2,N.y2-.025,N.z2],[F.x2,F.y2-.025,F.z2],[q,0],[C,0],[C,.154],[q,.154],v);const[dt,yt]=pt(f,q,F.c2-.02),[qt,Pt]=pt(f,C,N.c2-.02);Z0(a,[[dt,F.y2,yt],[F.x3,F.y2,F.z3],[N.x3,N.y2,N.z3],[qt,N.y2,Pt]],.035)}for(const[j,q]of[[E,E+.06],[D-.06,D]]){const C=z(j),F=z(q),N=Math.min(C.y0,F.y0)-.14,$=(V,Y,H)=>{const[dt,yt]=pt(f,V,Y);return[dt,H,yt]};Z0(d,[$(j,C.c1+.004,C.y1-.025),$(j,C.c2+.004,C.y1-.025),$(q,F.c2+.004,F.y1-.025),$(q,F.c1+.004,F.y1-.025)],.12,N),Z0(d,[$(j,C.c2+.004,C.y2-.025),$(j,C.c3,C.y2-.025),$(q,F.c3,F.y2-.025),$(q,F.c2+.004,F.y2-.025)],.14,N)}}const p=es.parterre.corners,M=qo("picasso-formal-garden-courtyard"),[P]=me(f,Us[0][0],Us[0][1]),[A]=me(f,Us[1][0],Us[1][1]),G=[pt(f,P,3.25),pt(f,A,3.25),M[1],M[0],M[10],M[9],Us[3],Us[4]],T=(E,D)=>{const[R,j]=me(f,E,D),q=_t(E,D);if(R>=h-.5&&R<=y+.5&&j<5.65){const C=z(xo(R,h,y)),F=Math.max(.02,C.y2-_t(C.x3,C.z3));return q+zt(F,.02,on(3.25,5.65,j))}return q+.02};_o(a,G,1.8,T),Cs(a,G,1.8,T,.45),_o(a,M,1.8,(E,D)=>_t(E,D)+.02,[p]),Cs(a,M,1.8,(E,D)=>_t(E,D)+.02,.45);const _=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];ys(d,_,.2,.24,.12,_t,!0,.7),_o(l,ei(_,.08),1,(E,D)=>_t(E,D)+.18);const I=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];ys(d,I,.2,.24,.12,_t,!0,.7),_o(l,ei(I,.08),1,(E,D)=>_t(E,D)+.18),ys(d,p,es.parterre.kerb.width,es.parterre.kerb.height,.14,_t,!0,.9),_o(m,ei(p,es.parterre.kerb.width*.45),1.5,(E,D)=>_t(E,D)+.04);{const{centre:E,outerRadius:D,rimHeight:R,tierHeight:j}=es.parterre.fountain,[q,C]=E,F=_t(q,C)+.04,N=D-.2,$=[[D+.04,-.1],[D,R-.06],[D+.05,R-.05],[D+.05,R],[N-.02,R],[N-.02,R-.06],[N,R-.06],[N,.08]];a2(g,q,F,C,$,32),r2(u,q,F+R-.08,C,N-.01,32),a2(g,q,F,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,j],[0,j]],24),r2(u,q,F+.92,C,.56,24)}}{const s=o(t.asphalt),a=o(t.concrete),d=o(t.laneConcrete),l=o(t.base.junctionStone),m=o(t.base.ironBlack),g=o(t.castIronGrate),u=o(t.base.terracotta),c=[Br[0],...Vr];n2(s,c,3.2,3.2,1.5,4,_t,.45),Go(s,is,0,24,-12,-3,2,2.25,(y,k)=>_t(y,k)-.005,(y,k,z,S)=>[z,S]);const i=qo("picasso-hotel-apron");_o(s,i,2,(y,k)=>_t(y,k)-.004),Cs(s,i,2,(y,k)=>_t(y,k)-.004,.45);const f=qo("picasso-beach-road-forecourt");_o(s,f,2,(y,k)=>_t(y,k)-.004),Cs(s,f,2,(y,k)=>_t(y,k)-.004,.45);{const y=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],k=(z,S)=>{const[p]=N1(z,S),[M,P]=co(xo(p,24,68),7.2);return Math.min(_t(z,S),_t(M,P)+.08)-.007};_o(s,y,1.5,k),Cs(s,y,1.5,k,.55)}const v=qo("picasso-service-pavement");_o(a,v,1.2,(y,k)=>_t(y,k)+.12),Cs(a,v,1.2,(y,k)=>_t(y,k)+.12,.48);const h=[v[0],v[14],v[13],v[12]];ys(l,h,.14,.125,.45,_t,!1,.8);{const y=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],k=[];for(let p=0;p+1<y.length;p++){const[M,P,A,G]=y[p],[T,_,I,E]=y[p+1],D=Math.max(2,Math.ceil((T-M)/1.4));for(let R=0;R<D;R++){const j=R/D,q=(R+1)/D,C=zt(M,T,j),F=zt(M,T,q),N=zt(P,_,j),$=zt(P,_,q),V=zt(A,I,j),Y=zt(A,I,q),H=_t(...co(C,N))+zt(G,E,j),dt=_t(...co(F,$))+zt(G,E,q),[yt,qt]=co(C,N),[Pt,At]=co(F,$),[$t,Nt]=co(C,V),[pe,Wt]=co(F,Y);p===0&&R===0&&k.push([yt,qt]),k.push([Pt,At]),Z0(a,[[$t,H,Nt],[yt,H,qt],[Pt,dt,At],[pe,dt,Wt]],.52)}}ys(l,k,.14,.09,.48,_t,!1,.8);const z=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let p=0;p+1<z.length;p++){const M=z[p],P=z[p+1],A=Math.hypot(P[0]-M[0],P[1]-M[1]);if(A<.05)continue;const G=a0(M,[P[0]-M[0],P[1]-M[1]]),T=Math.max(2,Math.ceil(A/1.4));for(let _=0;_<T;_++){const I=zt(0,A,_/T),E=zt(0,A,(_+1)/T),[D,R]=pt(G,I,-.78),[j,q]=pt(G,E,-.78),[C,F]=pt(G,I,.3),[N,$]=pt(G,E,.3),V=_t(D,R)+.06,Y=_t(j,q)+.06;_===0&&S.push([D,R]),S.push([j,q]),Z0(a,[[C,V,F],[D,V,R],[j,Y,q],[N,Y,$]],.52)}}ys(l,S,.14,.07,.48,_t,!1,.8)}{const y=wo.binStoreDetails.street.ramp,k=.13,z=k+y.width,S=4,p=(M,P,A)=>{const[G,T]=co(M,P);return[G,_t(G,T)+A,T]};for(let M=0;M<S;M++){const P=zt(y.to,y.from,M/S),A=zt(y.to,y.from,(M+1)/S),G=zt(.01,y.rise,M/S),T=zt(.01,y.rise,(M+1)/S);Z0(a,[p(P,z,G),p(P,k,G),p(A,k,T),p(A,z,T)],.14)}Z0(a,[p(0,z,y.rise),p(0,k,y.rise),p(1.55,k,y.rise),p(1.55,z,y.rise)],.14)}const x=qo("picasso-beach-lane-concrete");_o(a,x,1.6,(y,k)=>_t(y,k)-.008),Cs(a,x,1.6,(y,k)=>_t(y,k)-.008,.45),Go(d,$a,0,Ba,-1.7,1.7,1,.85,(y,k)=>_t(y,k)+.004,(y,k)=>[y,-k]);{const y=Ba-.55,k=Math.ceil(y/1),z=(S,p,M)=>{const[P,A]=Ns(S,p);return[P,_t(P,A)+M,A]};for(let S=0;S<k;S++){const p=zt(0,y,S/k),M=zt(0,y,(S+1)/k);Z0(a,[z(p,-1.65,.12),z(p,-2.95,.12),z(M,-2.95,.12),z(M,-1.65,.12)],.48)}ys(l,[Ns(0,-1.65),Ns(y,-1.65)],.14,.125,.45,_t,!1,1)}const b=(y,k,z,S)=>{const p=z*.5,M=S*.5,P=k-p,A=k+p,G=y-M,T=y+M,_=(Y,H)=>_t(...Ns(Y,H)),[I,E,D,R]=[_(G,P),_(G,A),_(T,P),_(T,A)],j=(Y,H,dt)=>{const[yt,qt]=Ns(Y,H),Pt=(H-P)/(A-P);return[yt,zt(zt(I,E,Pt),zt(D,R,Pt),(Y-G)/(T-G))+dt,qt]},q=.035,C=Math.max(4,Math.round(z/.5));Z0(m,[j(G,A,.008),j(G,P,.008),j(T,P,.008),j(T,A,.008)],.045),Z0(m,[j(G,A,.015),j(G,P,.015),j(G+q,P,.015),j(G+q,A,.015)],.04),Z0(m,[j(T-q,A,.015),j(T-q,P,.015),j(T,P,.015),j(T,A,.015)],.04),Z0(m,[j(G,P+q,.015),j(G,P,.015),j(T,P,.015),j(T,P+q,.015)],.04),Z0(m,[j(G,A,.015),j(G,A-q,.015),j(T,A-q,.015),j(T,A,.015)],.04);const F=P+q,N=A-q,$=G+q,V=T-q;for(let Y=0;Y<C;Y++){const H=zt(F,N,Y/C),dt=zt(F,N,(Y+1)/C),yt=Y/C*z,qt=(Y+1)/C*z;ec(g,j($,H,.016),j($,dt,.016),j(V,dt,.016),j(V,H,.016),[yt,0],[qt,0],[qt,.5],[yt,.5])}};b(16,0,3.3,.38);{const[y,k]=wn.mouth.grate.centre,[z,S]=me($a,y,k);b(z,-S,wn.mouth.grate.length,wn.mouth.grate.width)}Go(u,$a,34.95,Ba,-5.5,6.5,.55,.85,(y,k)=>_t(y,k)-.02,(y,k,z,S)=>[z,S]),Go(u,$a,Ba,40,-5.5,6.5,.85,.85,(y,k)=>_t(y,k)+.003,(y,k,z,S)=>[z,S]),Cs(u,[Ns(34.95,5.5),Ns(34.95,-6.5),Ns(40,-6.5),Ns(40,5.5)],1.5,(y,k)=>_t(y,k)-.02,.45)}{const s=o(e),a=[Br[0],...Vr],d=[P0(123,0),P0(140.5,0)],l=qo("picasso-service-pavement"),m=[Ja,Qa,Us,qo("picasso-formal-garden-courtyard"),l,qo("picasso-hotel-apron"),qo("picasso-beach-road-forecourt"),qo("picasso-beach-lane-concrete"),qo("picasso-west-lawn-strip"),qo("picasso-west-brick-path")],g=(k,z)=>{let S=Math.min(Math.max(0,gs(k,z,a)-3.2),Math.max(0,gs(k,z,Nn)-1),Math.max(0,gs(k,z,V1)-3),Math.max(0,gs(k,z,d)-2.2));if(S>0){for(const D of m)if(S=Math.min(S,lp(k,z,D)),S===0)break}const p=on(-112,-118,k)*on(-32,-38,z),M=zt(.1,.12,p);let P=S<=4?.35:zt(.35,M,on(4,8,S)),A=_t(k,z);const[G,T]=N1(k,z),_=k>=-15&&k<=12&&z>=45&&z<=78,I=G>=20&&G<=78&&T>=-4&&T<=8;if((_||I)&&(P=Math.max(P,.45),I||T<=9.5)){const[D,R]=co(xo(G,20,74),7.5);A=Math.min(A,_t(D,R))}let E=A-P;return z>=100&&k>=10?E=Math.min(E,-2.65):z>=102.5&&k>=-60&&(E=Math.min(E,-2.05)),E},u=P0(123,-6),c=P0(123,3),i=Math.max(-75,P0(123,0)[0]+18),f=[u,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Ro.z0],[Ro.x1,Ro.z0],[Ro.x1,Ro.z1],[-84,Ro.z1],[-84,34],c];_o(s,f,2,g,[l]);const v=(k,z,S)=>{const p=O1(k,z,!1),M=(P,A,G,T,_,I,E,D,R)=>{const j=Math.max(_,E),q=Math.max(I,D),C=Math.min(_,E)-.04,F=Math.min(I,D)-.04,$=_+I>=E+D?R:[-R[0],0,-R[2]];ma(s,[P[0],C,P[1]],[A[0],F,A[1]],[A[0],q,A[1]],[P[0],j,P[1]],[G,C],[T,F],[T,q],[G,j],$)};for(let P=0;P+1<p.length;P++){const A=p[P].p,G=p[P+1].p,T=p[P].s,_=p[P+1].s,I=G[0]-A[0],E=G[1]-A[1],D=Math.hypot(I,E);if(D<1e-5)continue;const R=[-E/D,0,I/D],j=g(A[0],A[1]),q=g(G[0],G[1]),C=S(A[0],A[1]),F=S(G[0],G[1]),N=j-C,$=q-F;if(N*$<-1e-6){const V=-N/($-N),Y=[zt(A[0],G[0],V),zt(A[1],G[1],V)],H=zt(T,_,V),dt=zt(j,q,V);M(A,Y,T,H,j,dt,C,dt,R),M(Y,G,H,_,dt,q,dt,F,R)}else M(A,G,T,_,j,q,C,F,R)}};v([[-145,-35],[-118,-35],u],1,()=>0),v([c,[-84,34],[-84,Ro.z1],[i,Ro.z1]],1,()=>0);const h=-.27-.014,x=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=x.map(k=>P0(123,k)),y=k=>k<=-5?zt(0,h,xo(k+6,0,1)):k>=2?zt(h,0,xo(k-2,0,1)):h;for(let k=0;k+1<x.length;k++){const z=x[k],S=x[k+1],p=b[k],M=b[k+1],P=M[0]-p[0],A=M[1]-p[1],G=Math.hypot(P,A);if(G<1e-5)continue;const T=[-A/G,0,P/G],_=g(p[0],p[1]),I=g(M[0],M[1]),E=y(z),D=y(S),R=_-E,j=I-D,q=(C,F,N,$,V,Y,H,dt)=>{const yt=Math.max(V,H),qt=Math.max(Y,dt),Pt=Math.min(V,H)-.04,At=Math.min(Y,dt)-.04,$t=V+Y>=H+dt?T:[-T[0],0,-T[2]];ma(s,[C[0],Pt,C[1]],[F[0],At,F[1]],[F[0],qt,F[1]],[C[0],yt,C[1]],[N,Pt],[$,At],[$,qt],[N,yt],$t)};if(R*j<-1e-6){const C=-R/(j-R),F=[zt(p[0],M[0],C),zt(p[1],M[1],C)],N=zt(z,S,C),$=zt(_,I,C);q(p,F,z,N,_,$,E,$),q(F,M,N,S,$,I,$,D)}else q(p,M,z,S,_,I,E,D)}}{const s=o(t.sea),a=-120,d=220,l=106,m=330,g=-2.6,u=1.2,c=12,i=8;for(let f=0;f<c;f++){const v=zt(a,d,f/c),h=zt(a,d,(f+1)/c);for(let x=0;x<i;x++){const b=zt(l,m,x/i),y=zt(l,m,(x+1)/i),k=zt(g,u,x/i),z=zt(g,u,(x+1)/i);ec(s,[v,k,b],[h,k,b],[h,z,y],[v,z,y],[v,b],[h,b],[h,y],[v,y])}}}}const go=`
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
`;function fp(t){if(typeof document>"u")return Be({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(a,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let d=64;d<o.width;d+=64)n.beginPath(),n.moveTo(d,8),n.lineTo(d,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const r=new Y1(o);r.anisotropy=4,r.needsUpdate=!0;const s=Be({key:`x3-sign-${t}`,uniforms:{uSign:{value:r}},surface:go+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return s.name=`x3-sign-${t}`,s}function pp(t){const o=new Map,e=A=>{let G=o.get(A);return G||(G=fp(A),o.set(A,G)),G},n=Be({key:"x3-asphalt",surface:go+`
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
}`}),r=Be({key:"x3-stripe",surface:go+`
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
}`}),s=Be({key:"x3-blue-paint",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=Be({key:"x3-concrete",surface:go+`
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
}`}),d=Be({key:"x3-lane-concrete",surface:go+`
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
}`}),l=Be({key:"x3-azulejo",surface:go+`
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
}`}),m=Be({key:"x3-gravel",surface:go+`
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
}`}),g=Be({key:"x3-bin-dado",surface:go+`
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
}`}),u=Be({key:"x3-plaster",surface:go+`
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
}`}),c=Be({key:"x3-sandstone",surface:go+`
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
}`}),i=Be({key:"x3-red-stripe",surface:go+`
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
}`}),f=Be({key:"x3-blue-bollard",surface:go+`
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
}`}),v=Be({key:"x3-car-paint",surface:go+`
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
}`}),h=Be({key:"x3-car-glass",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),x=Be({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),b=Be({key:"x3-yellow-bin",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),y=Be({key:"x3-green-igloo",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),k=Be({key:"x3-grey-bin",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),z=Be({key:"x3-maroon-metal",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=Be({key:"x3-foliage",params:{side:jo},translucency:!0,surface:go+`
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
}`}),p=Be({key:"x3-sea",surface:`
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
}`}),M=Be({key:"x3-breeze-block",surface:go+`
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
}`}),P=Be({key:"x3-cast-grate",surface:go+`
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
}`});return{base:t,asphalt:n,asphaltStripe:r,disabledBlue:s,concrete:a,laneConcrete:d,azulejo:l,gravel:m,binDado:g,plaster:u,sandstone:c,redStripe:i,blueBollard:f,carPaint:v,carGlass:h,tyre:x,yellowBin:b,greenIgloo:y,greyBin:k,maroonMetal:z,leaf:S,sea:p,breezeBlock:M,castIronGrate:P,sign:e}}const Gt=(t,o,e)=>new it(t,o,e);function up(t,o,e){let n=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[a,d]=e[s],[l,m]=e[s+1],g=l-a,u=m-d,c=g*g+u*u,i=c>1e-9?Math.max(0,Math.min(1,((t-a)*g+(o-d)*u)/c)):0,f=a+g*i,v=d+u*i,h=(t-f)*(t-f)+(o-v)*(o-v);h<r&&(r=h,n=[f,v])}return n}function oi(t,o){const[e,n]=up(t,o,Nn);return _t(e,n)-.03}function Y0(t,o,e,n,r,s,a,d,l,m,g){const u=-r,c=n,i=(f,v,h)=>[o+n*f+u*h,v,e+r*f+c*h];t.quad(i(s,m,l),i(a,m,l),i(a,g,l),i(s,g,l)),t.quad(i(a,m,d),i(s,m,d),i(s,g,d),i(a,g,d)),t.quad(i(a,m,l),i(a,m,d),i(a,g,d),i(a,g,l)),t.quad(i(s,m,d),i(s,m,l),i(s,g,l),i(s,g,d)),t.quad(i(s,g,l),i(a,g,l),i(a,g,d),i(s,g,d)),t.quad(i(s,m,d),i(a,m,d),i(a,m,l),i(s,m,l))}function ss(t,o,e){const[n,r,s,a]=o,[d,l,m,g]=e;t.quad(a,s,m,g),t.quad(r,n,d,l),t.quad(s,r,l,m),t.quad(n,a,g,d),t.quad(g,m,l,d),t.quad(n,r,s,a)}function yc(t,o,e,n,r,s,a,d){const l=new it(-Math.sin(e),0,Math.cos(e)).multiplyScalar(r*.5),m=o.clone().add(new it(Math.cos(e)*n,s-a,Math.sin(e)*n)),g=o.clone().lerp(m,.48);g.y+=a*.28,t.seed=d,t.quad(D0(o),D0(g.clone().add(l)),D0(m),D0(g.sub(l)))}function oo(t,o,e,n,r,s,a,d){const l=e.clone().normalize(),m=Math.abs(l.y)>.92?Gt(1,0,0):Gt(0,1,0),g=l.clone().cross(m).normalize(),u=g.clone().cross(l).normalize(),c=Math.cos(s),i=Math.sin(s),f=g.clone().multiplyScalar(c).addScaledVector(u,i).multiplyScalar(r*.5),v=u.clone().multiplyScalar(c).addScaledVector(g,-i),h=o.clone().addScaledVector(l,n),x=o.clone().addScaledVector(l,n*.48).addScaledVector(v,a);t.seed=d,t.quad(D0(o),D0(x.clone().add(f)),D0(h),D0(x.clone().sub(f)))}function oc(t,o,e,n,r,s,a,d,l,m,g){const u=n.clone().addScaledVector(r,s);Yt(t,n,u,.011,.004,4);for(let c=0;c<l;c++){const i=.25+.75*c/Math.max(1,l-1),f=n.clone().lerp(u,i),v=c*2.39996+e()*.55,h=a*w(e,.78,1.22),x=d*w(e,.8,1.2),b=h*w(e,.22,.65),y=h*w(e,.16,.44);yc(o,f,v,h,x,b,y,w(e,m,g))}}function nn(t,o,e,n,r,s,a,d=18,l){const m=l??_t(r,s),g=n()*Math.PI*2,u=w(n,.18,.52),c=11;let i=Gt(r,m-.18,s);for(let h=1;h<=c;h++){const x=h/c,b=Math.sin(x*Math.PI*.78)*u,y=Gt(r+Math.cos(g)*b,m-.18+(a+.18)*x,s+Math.sin(g)*b),k=zt(.29,.145,(h-1)/c)*(h===1?1.12:1),z=zt(.29,.145,x)*(1+.05*(h%2*2-1));Yt(t,i,y,k,z,7),i=y}const f=i.clone().add(Gt(0,.34,0));Yt(t,i.clone().add(Gt(0,-.18,0)),f,.21,.16,7);for(let h=0;h<6;h++){const x=h/6*Math.PI*2+n()*.3,b=i.clone().add(Gt(Math.cos(x)*.14,-.08,Math.sin(x)*.14)),y=i.clone().add(Gt(Math.cos(x)*.44,-.68-n()*.28,Math.sin(x)*.44));Yt(t,b,y,.036,.012,4)}const v=i.clone().add(Gt(0,.18,0));for(let h=0;h<d;h++){const x=h<5?0:h<12?1:2,b=h*2.39996+n()*.28,y=Math.cos(b),k=Math.sin(b),z=-k,S=y,p=(x===0?1.85:x===1?2.55:2.35)*w(n,.88,1.14),M=x===0?1.35:x===1?.72:.12,P=x===0?-.15:x===1?-.85:-1.55,A=5;let G=v.clone();for(let T=1;T<=A;T++){const _=T/A,I=Math.sin(_*Math.PI*.85)*M+_*_*P,E=v.clone().add(Gt(y*p*_,I,k*p*_));Yt(o,G,E,zt(.028,.008,(T-1)/A),zt(.028,.005,_),4);const D=T===1?1:2;for(let R=0;R<D;R++){const j=(R+.5)/D,q=(T-1+j)/A;if(q<.16)continue;const C=G.clone().lerp(E,j),F=Math.sin(Math.min(1,(q-.12)/.88)*Math.PI),N=(.36+.44*F)*w(n,.88,1.12),$=.055+.03*F,V=w(n,.55,.88);for(const Y of[-1,1]){const H=Gt(z*Y*.76+y*.48,.24-.55*q,S*Y*.76+k*.48).normalize(),dt=C.clone().addScaledVector(H,N*.52);dt.y+=.05;const yt=C.clone().addScaledVector(H,N);yt.y-=N*.36;const qt=Gt(y*$*.5,.02,k*$*.5);e.seed=V,e.quad(D0(C),D0(dt.clone().add(qt)),D0(yt),D0(dt.clone().sub(qt)))}}G=E}}}function Ea(t,o,e,n,r,s,a,d=0){const l=_t(r,s)+d,m=1.05*a,g=Gt(r,l-.16-d,s),u=Gt(r+w(n,-.06,.06),l+m,s+w(n,-.06,.06));Yt(t,g,u,.19*a,.15*a,7);const c=13;for(let i=0;i<c;i++){const f=i*2.39996+n()*.25,v=i<4?.88:i<9?.52:.16,h=(.72+n()*.28)*a,x=Math.cos(f),b=Math.sin(f),y=u.clone().add(Gt(x*h*Math.cos(v),Math.sin(v)*h,b*h*Math.cos(v)));Yt(o,u,y,.022*a,.014*a,4);const k=(.62+n()*.16)*a;for(let z=-3;z<=3;z++){const S=f+z*.26,p=k*(1-Math.abs(z)*.07),M=(.24-Math.abs(z)*.04)*a,P=(.28+Math.abs(z)*.05)*a;yc(e,y,S,p,.095*a,M,P,w(n,.42,.78))}}}function mp(t,o,e,n,r,s,a=.16){const d=_t(n,r),l=d+a,m=Gt(n,l+.68,r);Yt(t,Gt(n,d-.15,r),m,.19,.135,8);const g=Gt(n,l+s,r);Yt(o,m.clone().add(Gt(0,-.06,0)),g,.115,.062,6);for(let u=0;u<18;u++){const c=u*2.39996+w(e,-.18,.18),i=u/18,f=Gt(n+Math.cos(c)*.05,l+.56+i*.55,r+Math.sin(c)*.05),v=.28+w(e,.14,.62),h=n+Math.cos(c)*v,x=r+Math.sin(c)*v,b=Gt(h,f.y+w(e,.16,.34),x),y=l+s*w(e,.62,.98),k=Gt(h+Math.cos(c)*.05,y,x+Math.sin(c)*.05);if(Yt(o,f,b,.088,.072,6),Yt(o,b,k,.074,.042,6),u%2===0){const z=b.clone().lerp(k,.38),S=z.x+Math.cos(c+.35)*.22,p=z.z+Math.sin(c+.35)*.22,M=Gt(S,z.y+.16,p),P=Gt(S,y-w(e,.12,.36),p);Yt(o,z,M,.058,.048,6),Yt(o,M,P,.05,.03,6)}}}function si(t,o,e,n,r,s,a=0){const d=_t(n,r),l=Gt(n,d+a+.42*s,r);Yt(t,Gt(n,d-.14,r),l,.085*s,.065*s,6);for(let m=0;m<20;m++){const g=m/20,u=m*2.39996+e()*.2,c=(.58+.26*(1-Math.abs(g-.5)))*s,i=(.58*g-.06)*s,f=.07*s,v=l.clone().add(Gt(0,(g-.5)*.14*s,0));yc(o,v,u,c,.075*s,i,f,w(e,.32,.65))}}function sc(t,o,e,n,r,s=20,a=1,d=1){const l=r.length;if(l<2)return;const m=[];for(let c=0;c<l;c++){const i=r[Math.max(0,c-1)],f=r[Math.min(l-1,c+1)],v=f[0]-i[0],h=f[1]-i[1],x=Math.hypot(v,h)||1;m.push([h/x,-v/x])}const g=s+1,u=t.vertexCount;for(let c=0;c<l;c++){const[i,f]=r[c],[v,h]=m[c],x=d>1e-6?Math.max(0,Math.min(1,f/d)):0;for(let b=0;b<=s;b++){const y=b/s*Math.PI*2,k=Math.cos(y),z=Math.sin(y),S=b/s*a;t.vertex([o+k*i,e+f,n+z*i],i<1e-5?[0,h>=0?1:-1,0]:[k*v,h,z*v],S,x)}}for(let c=0;c+1<l;c++)for(let i=0;i<s;i++){const f=u+c*g+i,v=u+c*g+i+1,h=u+(c+1)*g+i,x=u+(c+1)*g+i+1;t.tri(v,f,h),t.tri(v,h,x)}}function Ta(t,o,e,n,r,s,a,d=10,l=6){const m=d+1,g=t.vertexCount;for(let u=0;u<=l;u++){const c=-Math.PI*.5+u/l*Math.PI,i=Math.cos(c),f=Math.sin(c);for(let v=0;v<=d;v++){const h=v/d*Math.PI*2,x=Math.cos(h),b=Math.sin(h),y=x*i,k=f,z=b*i;t.vertex([o+y*r,e+k*s,n+z*a],[y,k,z],v/d,u/l)}}for(let u=0;u<l;u++)for(let c=0;c<d;c++){const i=g+u*m+c,f=g+u*m+c+1,v=g+(u+1)*m+c,h=g+(u+1)*m+c+1;t.tri(f,i,v),t.tri(f,v,h)}}function gp(t,o,e=2){let n=t.map(r=>[r[0],r[1]]);for(let r=0;r<e&&!(n.length<3);r++){const s=[];o||s.push(n[0]);const a=o?n.length:n.length-1;for(let d=0;d<a;d++){const l=n[d],m=n[(d+1)%n.length];s.push([l[0]*.75+m[0]*.25,l[1]*.75+m[1]*.25]),s.push([l[0]*.25+m[0]*.75,l[1]*.25+m[1]*.75])}o||s.push(n[n.length-1]),n=s}return n}function Xa(t,o,e,n,r,s,a,d=0,l=.12,m=.38,g=2,u){const c=g>0?gp(n,a,g):[...n],i=c.length;if(i<(a?3:2))return;const v=r*.82*.5,h=s*.93,x=Math.min(.1,h*.2),b=Math.min(.075,v*.28),y=[];for(let p=0;p<i;p++){const M=c[a?(p-1+i)%i:Math.max(0,p-1)],P=c[p],A=c[a?(p+1)%i:Math.min(i-1,p+1)];let G=P[0]-M[0],T=P[1]-M[1];const _=Math.hypot(G,T);_>1e-6&&(G/=_,T/=_);let I=A[0]-P[0],E=A[1]-P[1];const D=Math.hypot(I,E);D>1e-6&&(I/=D,E/=D);let R=_>1e-6&&D>1e-6?G+I:D>1e-6?I:G,j=_>1e-6&&D>1e-6?T+E:D>1e-6?E:T;const q=Math.hypot(R,j)||1;R/=q,j/=q;const C=-j,F=R;let N=1;if(_>1e-6&&D>1e-6){const $=C*-T+F*G;N=$>.4?Math.min(1.35,1/$):1.35}y.push({rx:C,rz:F,scale:N})}const k=c.map(([p,M])=>_t(p,M)),z=(p,M,P)=>[c[p][0]+y[p].rx*M*y[p].scale,P,c[p][1]+y[p].rz*M*y[p].scale],S=a?i:i-1;for(let p=0;p<S;p++){const M=(p+1)%i,P=k[p]-.14,A=k[M]-.14,G=k[p]+d+h,T=k[M]+d+h,_=G-x,I=T-x;t.quad(z(p,v,P),z(M,v,A),z(M,v*.96,I),z(p,v*.96,_)),t.quad(z(p,v*.96,_),z(M,v*.96,I),z(M,v-b,T),z(p,v-b,G)),t.quad(z(M,-v,A),z(p,-v,P),z(p,-v*.96,_),z(M,-v*.96,I)),t.quad(z(M,-v*.96,I),z(p,-v*.96,_),z(p,-(v-b),G),z(M,-(v-b),T)),t.quad(z(p,-(v-b),G),z(p,v-b,G),z(M,v-b,T),z(M,-(v-b),T)),t.quad(z(p,v,P),z(p,-v,P),z(M,-v,A),z(M,v,A))}if(!a)for(const p of[0,i-1]){const M=p===0?v:-v,P=k[p]-.14,A=k[p]+d+h,G=A-x,T=Math.sign(M)*(v-b);t.quad(z(p,-M,P),z(p,M,P),z(p,M*.96,G),z(p,-M*.96,G)),t.quad(z(p,-M*.96,G),z(p,M*.96,G),z(p,T,A),z(p,-T,A))}for(let p=0;p<S;p++){const M=c[p],P=c[(p+1)%i],A=P[0]-M[0],G=P[1]-M[1],T=Math.hypot(A,G);if(T<.04)continue;const _=A/T,I=G/T,E=-I,D=_,R=(u==null?void 0:u.columns[p])??Math.max(1,Math.round(T/.19)),j=(u==null?void 0:u.leafScale)??1;for(let q=0;q<R;q++){const C=(q+.5+w(e,-.22,.22))/R,F=M[0]+A*C,N=M[1]+G*C,$=_t(F,N)+d,V=s>.9?4:3;for(const Y of[-1,1])for(let H=0;H<V;H++){const dt=(H+.5+w(e,-.2,.2))/V,yt=$+s*(.08+.84*dt),qt=Y*v*(H===V-1?.88:.98),Pt=Gt(F+E*qt,yt,N+D*qt),At=Gt(E*Y*w(e,.45,.95)+_*w(e,-.75,.75),w(e,-.22,.62),D*Y*w(e,.45,.95)+I*w(e,-.75,.75));oo(o,Pt,At,w(e,.12,.19)*j,w(e,.08,.13)*j,w(e,-1.1,1.1),.02,w(e,l,m))}for(const Y of[-.6,0,.6]){const H=Y*v+w(e,-.04,.04),dt=Gt(F+E*H,$+s*w(e,.88,.97),N+D*H),yt=Gt(E*w(e,-.65,.65)+_*w(e,-.75,.75),w(e,.28,.8),D*w(e,-.65,.65)+I*w(e,-.75,.75));oo(o,dt,yt,w(e,.13,.2)*j,w(e,.09,.14)*j,w(e,-1.2,1.2),.022,w(e,l,m))}}}}function vp(t,o,e){const n=F2(),[r,s]=n.s,[a,d]=n.o,l=(a+d)/2,m=(a-d)/2,g=s-m,u=(a-d)*.8,c=n.height-.04;Xa(t,o,e,[P0(r+n.wall,l),P0((r+s)/2,l),P0(s-n.wall,l)],u,1.24,!1,c,.16,.44,0,{columns:[17,16],leafScale:.7}),Xa(t,o,e,[P0(g,l),P0(g,-3.1),P0(g,-4.85)],u,.94,!1,c,.1,.34,0,{columns:[9,9],leafScale:.7})}function ja(t,o,e,n,r,s,a=0){const d=_t(n,r)+a,l=Gt(n,d-.14,r),m=16;for(let g=0;g<m;g++){const u=g<6?0:g<12?1:2,c=g*2.39996+w(e,-.22,.22),i=(u===0?.22:u===1?.52:.76)*s*w(e,.82,1.18),f=(u===0?1.42:u===1?1.12:.78)*s*w(e,.86,1.14),v=Math.cos(c),h=Math.sin(c),x=Gt(n+v*i,d+f,r+h*i);Yt(t,l,x,.026*s,.015*s,5);const b=(u===0?.78:u===1?.88:.74)*s*w(e,.88,1.14),y=(.28+.08*(1-u*.2))*s*w(e,.88,1.14),k=Gt(v*.82,u===0?.72:u===1?.42:.16,h*.82).normalize(),z=x.clone().addScaledVector(k,b*.54),S=Gt(v*.94,u===0?.24:u===1?-.14:-.36,h*.94).normalize(),p=w(e,.44,.82);oo(o,x,k,b*.62,y,w(e,-.35,.35),.045*s,p),oo(o,z,S,b*.58,y*.86,w(e,-.45,.45),.035*s,p+.04)}}function wr(t,o,e,n,r,s,a,d,l=0,m=.14,g=.38,u=_t){const c=d?r.length:r.length-1,i=s*.76,f=a*.9;for(let v=0;v<c;v++){const h=r[v],x=r[(v+1)%r.length],b=x[0]-h[0],y=x[1]-h[1],k=Math.hypot(b,y);if(k<.05)continue;const z=b/k,p=-(y/k),M=z,P=Math.max(1,Math.ceil(k/1.2));for(let T=0;T<P;T++){const _=T/P,I=(T+1)/P,E=h[0]+b*_,D=h[1]+y*_,R=h[0]+b*I,j=h[1]+y*I,q=u(E,D),C=u(R,j),F=i*.5,N=[[E-p*F,q-.12,D-M*F],[R-p*F,C-.12,j-M*F],[R+p*F,C-.12,j+M*F],[E+p*F,q-.12,D+M*F]],$=[[E-p*F*.94,q+l+f,D-M*F*.94],[R-p*F*.94,C+l+f,j-M*F*.94],[R+p*F*.94,C+l+f,j+M*F*.94],[E+p*F*.94,q+l+f,D+M*F*.94]];ss(t,N,$)}const G=Math.max(1,Math.round(k/.42));for(let T=0;T<G;T++){const _=(T+.5)/G,I=h[0]+b*_+(n()-.5)*.06,E=h[1]+y*_+(n()-.5)*.06,D=u(I,E),R=D+l,j=Gt(I,D-.12,E),q=Gt(I,R+a*w(n,.78,.88),E);Yt(o,j,q,.018,.008,4),oc(o,e,n,q.clone(),Gt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,m,g);for(const C of[-1,1]){const F=R+a*w(n,.36,.72),N=Gt(I,F,E),$=Gt(p*C,w(n,.08,.45),M*C).normalize();oc(o,e,n,N,$,s*.44,.21,.11,4,m,g)}}}}function c2(t,o,e,n,r,s,a,d,l=36,m=0,g=.14,u=.4){const i=a*.84*.5,f=d*.94,v=Math.min(.11,f*.18),h=Math.min(.085,i*.24),x=[],b=[],y=[];for(let _=0;_<l;_++){const I=_/l*Math.PI*2,E=Math.cos(I),D=Math.sin(I);x.push(E),b.push(D),y.push(_t(n+E*s,r+D*s))}const k=(_,I,E)=>[n+x[_]*I,E,r+b[_]*I],z=s+i,S=s+i*.98,p=s+i-h,M=Math.max(.2,s-i),P=Math.max(.2,s-i*.98),A=Math.max(.2,s-i+h);for(let _=0;_<l;_++){const I=(_+1)%l,E=y[_]-.12,D=y[I]-.12,R=y[_]+m+f,j=y[I]+m+f,q=R-v,C=j-v;t.quad(k(I,z,D),k(_,z,E),k(_,S,q),k(I,S,C)),t.quad(k(I,S,C),k(_,S,q),k(_,p,R),k(I,p,j)),t.quad(k(_,M,E),k(I,M,D),k(I,P,C),k(_,P,q)),t.quad(k(_,P,q),k(I,P,C),k(I,A,j),k(_,A,R)),t.quad(k(_,A,R),k(I,A,j),k(I,p,j),k(_,p,R)),t.quad(k(I,M,D),k(_,M,E),k(_,z,E),k(I,z,D))}const G=2*Math.PI*s,T=Math.max(l*2,Math.round(G/.21));for(let _=0;_<T;_++){const I=(_+w(e,-.25,.25))/T*Math.PI*2,E=Math.cos(I),D=Math.sin(I),R=-D,j=E,q=_t(n+E*s,r+D*s)+m;for(let C=0;C<3;C++){const F=(C+.5+w(e,-.18,.18))/3,N=q+d*(.14+.78*F),$=s+i*(C===2?.88:.96),V=Gt(n+E*$,N,r+D*$);for(let Y=0;Y<2;Y++){const H=w(e,-.85,.85),dt=Gt(E*w(e,.45,.95)+R*H,w(e,-.25,.65),D*w(e,.45,.95)+j*H);oo(o,V,dt,w(e,.16,.24),w(e,.11,.16),w(e,-1.1,1.1),w(e,.015,.035),w(e,g,u))}}for(let C=0;C<2;C++){const F=q+d*(.34+.42*C+w(e,-.06,.06)),N=Math.max(.2,s-i*.94),$=Gt(n+E*N,F,r+D*N),V=w(e,-.75,.75),Y=Gt(-E*w(e,.45,.9)+R*V,w(e,-.15,.55),-D*w(e,.45,.9)+j*V);oo(o,$,Y,w(e,.16,.23),w(e,.11,.16),w(e,-1,1),.025,w(e,g,u))}for(const C of[-i*.62,0,i*.62]){const F=s+C+w(e,-.05,.05),N=Gt(n+E*F,q+d*w(e,.88,.96),r+D*F),$=Gt(E*w(e,-.65,.65)+R*w(e,-.75,.75),w(e,.28,.78),D*w(e,-.65,.65)+j*w(e,-.75,.75));oo(o,N,$,w(e,.17,.25),w(e,.12,.17),w(e,-1.2,1.2),.025,w(e,g,u))}}}function an(t,o,e,n,r,s,a,d,l,m=.24,g=5,u){const c=u??_t(n,r),i=s*w(e,.34,.42),f=Gt(n,c-.18,r),v=Gt(n+w(e,-.14,.14),c+i*.55,r+w(e,-.14,.14)),h=Gt(n+w(e,-.22,.22),c+i,r+w(e,-.22,.22));Yt(t,f,v,m*1.15,m*.92,8),Yt(t,v,h,m*.92,m*.74,8);for(let x=0;x<g;x++){const b=x/g*Math.PI*2+w(e,-.35,.35),y=a*w(e,.35,.56),k=(s-i)*w(e,.44,.65),z=h.clone().add(Gt(Math.cos(b)*y,k,Math.sin(b)*y));Yt(t,h,z,m*.52,m*.32,7);for(let S=0;S<3;S++){const p=b+(S-1)*.65+w(e,-.22,.22),M=a*w(e,.32,.55),P=(s-i)*w(e,.18,.46),A=z.clone().add(Gt(Math.cos(p)*M,P,Math.sin(p)*M));Yt(t,z,A,m*.28,m*.11,5);for(let G=0;G<4;G++){const T=p+(G-1.5)*.85+e()*.3,_=Gt(Math.cos(T),w(e,-.15,.58),Math.sin(T)).normalize(),I=z.clone().lerp(A,.55+.45*(G/3));oc(t,o,e,I,_,w(e,.65,1.15),w(e,.42,.68),w(e,.24,.38),7,d,l)}}}}function wp(t,o,e,n,r,s,a,d=.34){const l=_t(n,r),m=s*w(e,.33,.39),g=Gt(n,l-.22,r),u=Gt(n+w(e,-.12,.12),l+m*.54,r+w(e,-.12,.12)),c=Gt(n+w(e,-.18,.18),l+m,r+w(e,-.18,.18));Yt(t,g,u,d*1.18,d*.94,8),Yt(t,u,c,d*.94,d*.78,8);const i=(h,x,b)=>{for(let y=0;y<b;y++){const k=y*2.39996+e()*.65,z=w(e,-.45,.72),S=x*w(e,.08,.68),p=Math.cos(z),M=Gt(Math.cos(k)*p,Math.sin(z),Math.sin(k)*p),P=h.clone().addScaledVector(M,S),A=M.clone().add(Gt(w(e,-.35,.35),w(e,-.25,.42),w(e,-.35,.35))),G=w(e,.45,.75),T=G*w(e,.68,.86);oo(o,P,A,G,T,w(e,-1.25,1.25),G*w(e,.08,.18),w(e,1.55,1.98))}},f=7;for(let h=0;h<f;h++){const x=h/f*Math.PI*2+w(e,-.24,.24),b=h%3===0,y=a*w(e,b?.3:.42,b?.5:.64),k=(s-m)*w(e,b?.48:.28,b?.68:.52),z=c.clone().add(Gt(Math.cos(x)*y,k,Math.sin(x)*y));Yt(t,c,z,d*.54,d*.32,7);for(let S=0;S<4;S++){const p=x+(S-1.5)*.54+w(e,-.18,.18),M=a*w(e,.32,.56),P=(s-m)*w(e,b?.16:.04,b?.44:.34),A=z.clone().add(Gt(Math.cos(p)*M,P,Math.sin(p)*M));A.y=Math.max(l+4.35,A.y),Yt(t,z,A,d*.28,d*.11,5);const G=z.clone().lerp(A,.58);i(G,.95,10);for(let T=0;T<3;T++){const _=p+(T-1)*.72+w(e,-.22,.22),I=w(e,.85,1.45),E=w(e,-.18,.78),D=z.clone().lerp(A,.7+.3*(T/2)),R=D.clone().add(Gt(Math.cos(_)*I,E,Math.sin(_)*I));R.y=Math.max(l+4.15,R.y),Yt(t,D,R,.036,.012,4),i(R,1.05,14)}}}const v=l+s*.76;for(let h=0;h<18;h++){const x=h*2.39996+e()*.4,b=a*w(e,.14,.72),y=v+(1-b/(a*.85)*.55)*s*.19+w(e,-.4,.45);i(Gt(n+Math.cos(x)*b,y,r+Math.sin(x)*b),1.15,10)}}function Co(t,o,e,n,r=3,s=0,a=0){if(o.length<2)return;const d=[],l=[],m=o.length;for(let p=0;p+1<m;p++){const M=o[Math.max(0,p-1)],P=o[p],A=o[p+1],G=o[Math.min(m-1,p+2)],T=e[Math.max(0,p-1)],_=e[p],I=e[p+1],E=e[Math.min(m-1,p+2)],D=p===m-2?r+1:r;for(let R=0;R<D;R++){const j=R/r,q=j*j,C=q*j,F=(N,$,V,Y)=>.5*(2*$+(-N+V)*j+(2*N-5*$+4*V-Y)*q+(-N+3*$-3*V+Y)*C);d.push(Gt(F(M.x,P.x,A.x,G.x),F(M.y,P.y,A.y,G.y),F(M.z,P.z,A.z,G.z))),l.push(Math.max(.004,F(T,_,I,E)))}}const g=d.length,u=n+1,c=[];for(let p=0;p<g;p++){const M=d[Math.max(0,p-1)],P=d[Math.min(g-1,p+1)];c.push(P.clone().sub(M).normalize())}const i=[],f=[],v=c[0],h=Math.abs(v.y)>.92?Gt(1,0,0):Gt(0,1,0);let x=v.clone().cross(h).normalize();for(let p=0;p<g;p++){const M=c[p],P=x.clone().addScaledVector(M,-x.dot(M));x=P.lengthSq()>1e-8?P.normalize():M.clone().cross(Math.abs(M.y)>.9?Gt(1,0,0):Gt(0,1,0)).normalize();const A=M.clone().cross(x).normalize();i.push(x.clone()),f.push(A)}const b=[],y=[],k=[0];for(let p=1;p<g;p++)k.push(k[p-1]+d[p].distanceTo(d[p-1]));for(let p=0;p<g;p++){const M=p/Math.max(1,g-1),P=p===0?l[1]-l[0]:p===g-1?l[g-1]-l[g-2]:(l[p+1]-l[p-1])*.5,A=p===0?Math.max(1e-4,k[1]-k[0]):p===g-1?Math.max(1e-4,k[g-1]-k[g-2]):Math.max(1e-4,(k[p+1]-k[p-1])*.5),G=P/A,T=[],_=[];for(let I=0;I<=n;I++){const E=I/n*Math.PI*2,D=Math.cos(E),R=Math.sin(E),j=i[p].clone().multiplyScalar(D).addScaledVector(f[p],R),q=s>0?1+s*(.62*Math.sin(E*5+a+M*4.2)+.38*Math.cos(E*3-a*1.3+M*6.5)):1,C=l[p]*q,F=d[p].clone().addScaledVector(j,C),N=j.clone().addScaledVector(c[p],-G).normalize();T.push(D0(F)),_.push(D0(N))}b.push(T),y.push(_)}const z=t.vertexCount;for(let p=0;p<g;p++){const M=k[p];for(let P=0;P<=n;P++)t.vertex(b[p][P],y[p][P],P/n*(2*Math.PI*l[p]),M)}for(let p=0;p+1<g;p++)for(let M=0;M<n;M++){const P=z+p*u+M,A=z+p*u+M+1,G=z+(p+1)*u+M,T=z+(p+1)*u+M+1;t.tri(P,A,T),t.tri(P,T,G)}const S=(p,M)=>{const P=M?c[p]:c[p].clone().negate(),A=D0(P),G=d[p].clone().addScaledVector(P,M?l[p]*.25:0),T=t.vertex(D0(G),A,0,0),_=t.vertexCount;for(let I=0;I<n;I++)t.vertex(b[p][I],A,0,0);for(let I=0;I<n;I++){const E=(I+1)%n;M?t.tri(T,_+I,_+E):t.tri(T,_+E,_+I)}};S(0,!1),S(g-1,!0)}function u1(t,o,e,n,r,s,a){const d=n.clone().normalize(),l=e.clone(),m=e.clone().addScaledVector(d,.1),g=e.clone().addScaledVector(d,.23),u=e.clone().addScaledVector(d,.34),c=e.clone().addScaledVector(d,.41);Co(t,[l,m,g,u,c],[r,s*.96,s*1.12,s*.88,s*.34],14,2,.1,o()*Math.PI*2);for(let i=0;i<5;i++){const f=i/5*Math.PI*2+w(o,-.28,.28),v=g.clone().add(Gt(Math.cos(f)*s*.32,-.03,Math.sin(f)*s*.32)),h=v.clone().add(Gt(Math.cos(f)*s*.56,w(o,.02,.09),Math.sin(f)*s*.56)),x=h.clone().add(Gt(Math.cos(f)*s*.22,.05,Math.sin(f)*s*.22));Co(t,[v,h,x],[s*.46,s*.4,s*.14],10,2,.08,i)}for(let i=0;i<a;i++){const f=i/a*Math.PI*2+w(o,-.32,.32),v=s*w(o,.22,.68),h=u.clone().add(Gt(Math.cos(f)*v,w(o,-.05,.04),Math.sin(f)*v)),x=w(o,.22,.42),b=w(o,.06,.18),y=h.clone().add(Gt(Math.cos(f)*b*.68,x*.52,Math.sin(f)*b*.68)),k=y.clone().add(Gt(Math.cos(f+w(o,-.3,.3))*b*.36,x*.48,Math.sin(f+w(o,-.3,.3))*b*.36)),z=w(o,.02,.03);if(Co(t,[h,y,k],[z,z*.58,.007],8,2),i%2===0){const S=f+(i%4===0?.65:-.65),p=w(o,.14,.24),M=y.clone().add(Gt(Math.cos(S)*p*.55,p*.84,Math.sin(S)*p*.55));Co(t,[y,y.clone().lerp(M,.55),M],[z*.55,z*.35,.006],6,1)}}}function xp(t,o,e,n){const r=_t(e,n),s=(f,v,h)=>Gt(e+f,r+v,n+h),a=[s(0,-.2,0),s(.014,.16,-.01),s(.044,.66,-.026),s(.056,1.24,-.016),s(.02,1.76,.016),s(-.02,2.18,.028)];Co(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const v=f/5*Math.PI*2+w(o,-.22,.22),h=s(Math.cos(v)*.26,-.18,Math.sin(v)*.26),x=s(Math.cos(v)*.18,.12,Math.sin(v)*.18),b=s(Math.cos(v)*.09,.48,Math.sin(v)*.09);Co(t,[h,x,b],[.105,.078,.032],10,2)}const l=a[a.length-1];Co(t,[s(-.08,1.84,.05),s(-.22,1.96,.1),s(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const m=[l.clone().add(Gt(.04,-.04,-.02)),s(.24,2.66,-.15),s(.42,3.2,-.27),s(.48,3.68,-.34),s(.46,4.04,-.34)];Co(t,m,[.158,.136,.122,.114,.124],12,3,.05,.9),u1(t,o,m[4],Gt(.06,1,-.05),.124,.182,8);const g=[m[2].clone(),s(.64,3.38,-.18),s(.79,3.68,-.09)];Co(t,g,[.106,.092,.1],12,2,.06,2.1),u1(t,o,g[2],Gt(.26,.95,.14),.1,.154,7);const u=[l.clone().add(Gt(-.04,-.04,.02)),s(-.24,2.62,.14),s(-.38,3.16,.25),s(-.44,3.64,.3),s(-.4,3.98,.29)];Co(t,u,[.152,.132,.118,.11,.12],12,3,.05,1.7),u1(t,o,u[4],Gt(-.08,1,.06),.12,.176,8);const c=[l.clone().add(Gt(-.1,.08,.06)),s(-.46,2.64,.28),s(-.76,3,.45),s(-.84,3.44,.49)];Co(t,c,[.122,.102,.092,.1],12,3,.06,2.8),u1(t,o,c[3],Gt(-.18,.98,.12),.1,.152,7);const i=[l.clone().add(Gt(-.02,0,-.04)),s(-.08,2.74,-.34),s(-.14,3.28,-.56),s(-.12,3.72,-.62)];Co(t,i,[.132,.112,.1,.108],12,3,.05,3.6),u1(t,o,i[3],Gt(-.04,.98,-.18),.108,.156,7)}function bp(t,o,e,n,r,s,a){const d=_t(r,s),l=[Gt(r,d-.2,s),Gt(r,d+a*.35,s),Gt(r,d+a*.72,s),Gt(r,d+a,s)];Co(t,l,[.3,.22,.12,.028],12,3);const m=19;for(let u=0;u<m;u++){const c=u/(m-1),i=d+zt(2.4,a-.18,c),f=zt(3.45,.38,Math.pow(c,.9)),v=u<7?8:u<14?7:6,h=u*.68;for(let x=0;x<6;x++){const b=h+x/6*Math.PI*2+w(n,-.18,.18),y=Gt(r+Math.cos(b)*.14,i-.04,s+Math.sin(b)*.14),k=Gt(Math.cos(b)*.85,.52,Math.sin(b)*.85);oo(e,y,k,zt(.64,.28,c),zt(.24,.13,c),w(n,-.45,.45),.035,w(n,.08,.24))}for(let x=0;x<v;x++){const b=h+x/v*Math.PI*2+w(n,-.07,.07),y=Math.cos(b),k=Math.sin(b),z=-k,S=y,p=Gt(r,i,s),M=Gt(r+y*f*.56,i-f*.06,s+k*f*.56),P=Gt(r+y*f,i+f*.19,s+k*f);Yt(t,p,M,zt(.052,.02,c),zt(.032,.012,c),5),Yt(o,p.clone().lerp(M,.18),M.clone().add(Gt(0,.03,0)),zt(.14,.06,c),zt(.11,.045,c),6),Yt(o,M.clone().add(Gt(0,.03,0)),P.clone().add(Gt(0,.04,0)),zt(.11,.045,c),zt(.042,.018,c),6);const A=Math.max(5,Math.round(f*4.2));for(let G=1;G<=A;G++){const T=G/A,_=T<.56?p.clone().lerp(M,T/.56):M.clone().lerp(P,(T-.56)/.44),I=zt(1,.58,T*.72)*zt(1,.48,c);for(const E of[-1,1]){const D=Gt(y*.64+z*E*.74,w(n,.24,.58),k*.64+S*E*.74);oo(e,_,D,w(n,.34,.48)*I,w(n,.14,.2)*I,w(n,-.55,.55),.03,w(n,.08,.3));const R=Gt(y*.42+z*E*.46,w(n,.72,1.08),k*.42+S*E*.46);oo(e,_.clone().add(Gt(0,.03,0)),R,w(n,.24,.36)*I,w(n,.11,.16)*I,w(n,-.7,.7),.025,w(n,.1,.34))}}for(let G=0;G<4;G++){const T=Gt(y*.78+z*(G-1.5)*.36,w(n,.55,.98),k*.78+S*(G-1.5)*.36);oo(e,P,T,zt(.38,.2,c),zt(.15,.09,c),w(n,-.45,.45),.025,w(n,.1,.32))}}}const g=Gt(r,d+a-.22,s);Yt(o,g,g.clone().add(Gt(0,.65,0)),.075,.014,6);for(let u=0;u<10;u++){const c=u*2.39996+n()*.22,i=g.clone().add(Gt(Math.cos(c)*.05,u*.06,Math.sin(c)*.05)),f=Gt(Math.cos(c)*.32,1,Math.sin(c)*.32);oo(e,i,f,w(n,.26,.38),w(n,.1,.15),w(n,-.45,.45),.02,w(n,.08,.28))}}function yp(t,o,e,n,r,s,a,d,l){const m=_t(n,r),g=w(e,-.07,.07),u=w(e,-.07,.07),c=e()*Math.PI*2,i=10,f=[0,.16,.38,.58,.75,.87,.94],v=[.94,.98,.94,.82,.64,.38,.18],h=[];for(let p=0;p<f.length;p++){const M=f[p],P=p===0?m-.22:m+s*M,A=n+g*M,G=r+u*M,T=a*v[p],_=[];for(let I=0;I<i;I++){const E=I/i*Math.PI*2+c*.25,D=1+.08*Math.sin(E*2+c+M*3.1)+.05*Math.cos(E*3-c*1.4+M*4.5),R=T*D;_.push([A+Math.cos(E)*R,P,G+Math.sin(E)*R])}h.push(_)}for(let p=0;p+1<h.length;p++){const M=h[p],P=h[p+1];for(let A=0;A<i;A++){const G=(A+1)%i;t.quad(M[G],M[A],P[A],P[G])}}const x=[n+g*.97,m+s*.97,r+u*.97],b=h[h.length-1],y=[0,1,0],k=t.vertex(x,y,0,0);for(let p=0;p<i;p++){const M=(p+1)%i,P=t.vertex(b[M],y,0,0),A=t.vertex(b[p],y,0,0);t.tri(k,P,A)}const z=12;for(let p=0;p<z;p++){const M=.06+p/(z-1)*.88,P=m+s*M,A=n+g*M,G=r+u*M,T=M<.36?zt(.95,.98,M/.36):zt(.98,.22,Math.pow((M-.36)/.64,1.25)),_=a*T,I=8;for(let E=0;E<I;E++){const D=c+p*.48+E/I*Math.PI*2+w(e,-.18,.18),R=Math.cos(D),j=Math.sin(D),C=R*d+j*l>-.15?4:1,F=Gt(A+R*_*.9,P,G+j*_*.9),N=-j,$=R;for(let V=0;V<C;V++){const Y=F.clone().add(Gt(N*w(e,-.16,.16)+R*w(e,-.04,.05),w(e,-.2,.22),$*w(e,-.16,.16)+j*w(e,-.04,.05))),H=Gt(R*w(e,.36,.72)+N*w(e,-.34,.34),w(e,.65,1.08),j*w(e,.36,.72)+$*w(e,-.34,.34)),dt=zt(.37,.23,M)*w(e,.84,1.18),yt=dt*w(e,.44,.58);oo(o,Y,H,dt,yt,w(e,-.75,.75),dt*.09,w(e,.1,.46))}}}const S=Gt(n+g*.94,m+s*.92,r+u*.94);for(let p=0;p<12;p++){const M=p*2.39996+e()*.35,P=a*w(e,.06,.24),A=S.clone().add(Gt(Math.cos(M)*P,w(e,-.14,.16),Math.sin(M)*P)),G=Gt(Math.cos(M)*w(e,.28,.55),w(e,.75,1.05),Math.sin(M)*w(e,.28,.55)),T=w(e,.23,.33);oo(o,A,G,T,T*w(e,.46,.6),w(e,-.8,.8),T*.09,w(e,.12,.44))}}function i2(t,o,e,n,r,s=0){const a=o(t.base.ironGreen),d=o(t.base.steel),l=o(t.base.ceramicWhite),m=_t(e,n)+s;Yt(a,Gt(e,m-.18-s,n),Gt(e,m+.04,n),.075,.075,8),Y0(a,e,n,1,0,-.14,.14,-.14,.14,m-.02,m+.035);for(const f of[-.1,.1])for(const v of[-.1,.1])Yt(d,Gt(e+f,m+.03,n+v),Gt(e+f,m+.055,n+v),.012,.012,6);const g=m+r-.56;Yt(a,Gt(e,m+.035,n),Gt(e,m+.52,n),.095,.068,10),Yt(a,Gt(e,m+.52,n),Gt(e,g,n),.056,.038,10),Yt(a,Gt(e,m+.49,n),Gt(e,m+.55,n),.088,.078,10);const u=g+.09,c=u+.28,i=c+.19;Yt(a,Gt(e,g,n),Gt(e,u,n),.065,.14,6),Yt(l,Gt(e,u,n),Gt(e,c,n),.135,.195,6);for(let f=0;f<6;f++){const v=f/6*Math.PI*2;Yt(a,Gt(e+Math.cos(v)*.142,u,n+Math.sin(v)*.142),Gt(e+Math.cos(v)*.202,c,n+Math.sin(v)*.202),.011,.011,4)}Yt(a,Gt(e,c,n),Gt(e,i,n),.25,.025,6),Yt(a,Gt(e,i,n),Gt(e,i+.08,n),.024,.008,6)}function l2(t,o,e,n,r=.87){const s=o(t.redStripe),a=o(t.base.ironBlack),d=_t(e,n);sc(a,e,d,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const l=.074;sc(s,e,d,n,[[l,.01],[l,r*.34],[l,r*.69],[l,r-.042],[l*.94,r-.022],[l*.72,r-.007],[l*.36,r],[0,r+.004]],20,1,r)}function h2(t,o,e,n,r=0){const s=o(t.base.painted),a=o(t.base.lifeRing),d=o(t.redStripe),l=o(t.base.ironBlack),m=o(t.base.steel),g=n[0]-e[0],u=n[1]-e[1],c=Math.hypot(g,u)||1,i=g/c,f=u/c,v=_t(e[0],e[1]),h=_t(n[0],n[1]);Y0(l,e[0],e[1],i,f,-.21,.21,-.19,.19,v-.12,v+.08),Y0(s,e[0],e[1],i,f,-.19,.19,-.17,.17,v+.08,v+1.04),Y0(a,e[0],e[1],i,f,-.2,.2,-.18,.18,v+1.04,v+1.12),Yt(m,Gt(e[0]-f*.17,v+.95,e[1]+i*.17),Gt(e[0]-f*.25,v+.95,e[1]+i*.25),.075,.068,12);const x=-f,b=i,y=.21,k=Gt(e[0]+x*y+i*.05,v+.95,e[1]+b*y+f*.05),z=Gt(n[0]+x*y-i*.02,h+.95,n[1]+b*y-f*.02),S=k.distanceTo(z),p=e[0]+x*y,M=v+.95,P=e[1]+b*y,A=r*Math.PI/180,G=Math.cos(A),T=Math.sin(A),_=r>0?0:(h-v)/Math.max(.1,S),I=(yt,qt,Pt)=>[p+i*(yt*G-qt*T)+x*Pt,M+yt*T+qt*G+yt*_,P+f*(yt*G-qt*T)+b*Pt],E=2,D=2+S+.04,R=I(-.04,-.045,-.024),j=I(S,-.045,-.024),q=I(S,-.045,.024),C=I(-.04,-.045,.024),F=I(-.04,.045,-.024),N=I(S,.045,-.024),$=I(S,.045,.024),V=I(-.04,.045,.024);d.quadUV(C,q,$,V,[E,0],[D,0],[D,.09],[E,.09]),d.quadUV(j,R,F,N,[D,0],[E,0],[E,.09],[D,.09]),d.quadUV(V,$,N,F,[E,0],[D,0],[D,.05],[E,.05]),d.quadUV(R,j,q,C,[E,0],[D,0],[D,.05],[E,.05]),d.quadUV(q,j,N,$,[D,0],[D+.05,0],[D+.05,.09],[D,.09]),d.quadUV(R,C,V,F,[E,0],[E+.05,0],[E+.05,.09],[E,.09]);const Y=n[0]+x*y,H=n[1]+b*y,dt=_t(Y,H);Y0(m,Y,H,i,f,-.11,.11,-.11,.11,dt-.1,dt+.025),Y0(a,Y,H,i,f,-.04,.04,-.04,.04,dt+.025,dt+.91),Yt(a,Gt(Y,dt+.9,H),Gt(Y+x*.075,dt+1.03,H+b*.075),.018,.014,6),Yt(a,Gt(Y,dt+.9,H),Gt(Y-x*.075,dt+1.03,H-b*.075),.018,.014,6),Y0(l,Y,H,i,f,-.09,-.04,-.04,.04,dt+.52,dt+.64)}function Mp(t,o,e){const n=o(t.carPaint),r=o(t.carGlass),s=o(t.tyre),a=o(t.base.steel),d=o(t.base.ironBlack),l=o(t.base.ceramicWhite),m=o(t.base.lifeRing),g=e.length,u=e.width,c=e.height,i=Math.cos(e.angle),f=Math.sin(e.angle),v=-f,h=i,x=g*.31,b=_t(e.x-i*x,e.z-f*x),y=_t(e.x+i*x,e.z+f*x),k=te=>zt(b,y,te/(2*x)+.5),z=(te,Ht,Re)=>[e.x+i*te+v*Re,k(te)+Ht,e.z+f*te+h*Re],S=(te,Ht,Re,le,Qt)=>[z(te,Qt,Re),z(Ht,Qt,Re),z(Ht,Qt,le),z(te,Qt,le)],p=(te,Ht,Re=!0)=>{const le=Ht.length,Qt=Ht[0].length,ye=Array.from({length:le},()=>Array.from({length:Qt},()=>[0,0,0])),_e=(Xt,et,St)=>{const ut=Ht[Xt+1][et],Et=Ht[Xt][et],Ct=Ht[Xt+1][St],Lt=Et[0]-ut[0],Bt=Et[1]-ut[1],Ot=Et[2]-ut[2],ne=Ct[0]-ut[0],re=Ct[1]-ut[1],oe=Ct[2]-ut[2],fe=Bt*oe-Ot*re,ie=Ot*ne-Lt*oe,$e=Lt*re-Bt*ne;for(const[Me,Kt]of[[Xt+1,et],[Xt,et],[Xt,St],[Xt+1,St]])ye[Me][Kt][0]+=fe,ye[Me][Kt][1]+=ie,ye[Me][Kt][2]+=$e};for(let Xt=0;Xt+1<le;Xt++)for(let et=0;et+1<Qt;et++)_e(Xt,et,et+1);const ge=te.vertexCount;for(let Xt=0;Xt<le;Xt++)for(let et=0;et<Qt;et++){const St=ye[Xt][et],ut=Math.hypot(St[0],St[1],St[2])||1;te.vertex(Ht[Xt][et],[St[0]/ut,St[1]/ut,St[2]/ut],Xt/Math.max(1,le-1),et/Math.max(1,Qt-1))}for(let Xt=0;Xt+1<le;Xt++)for(let et=0;et+1<Qt;et++){const St=ge+(Xt+1)*Qt+et,ut=ge+Xt*Qt+et,Et=ge+Xt*Qt+(et+1),Ct=ge+(Xt+1)*Qt+(et+1);te.tri(St,ut,Et),te.tri(St,Et,Ct)}if(Re)for(let Xt=0;Xt+1<le;Xt++)te.quad(Ht[Xt+1][Qt-1],Ht[Xt][Qt-1],Ht[Xt][0],Ht[Xt+1][0]);const se=(Xt,et)=>{let St=0,ut=0,Et=0;for(const ne of Xt)St+=ne[0],ut+=ne[1],Et+=ne[2];const Ct=[St/Qt,ut/Qt,Et/Qt],Lt=et?[i,0,f]:[-i,0,-f],Bt=te.vertex(Ct,Lt,0,0),Ot=te.vertexCount;for(let ne=0;ne<Qt;ne++){const re=et?le-1:0,oe=ye[re][ne],fe=Math.hypot(oe[0],oe[1],oe[2])||1;let ie=Lt[0]*.65+oe[0]/fe*.35,$e=Lt[1]*.65+oe[1]/fe*.35,Me=Lt[2]*.65+oe[2]/fe*.35;const Kt=Math.hypot(ie,$e,Me)||1;te.vertex(Xt[ne],[ie/Kt,$e/Kt,Me/Kt],0,0)}for(let ne=0;ne<Qt;ne++){const re=(ne+1)%Qt;et?te.tri(Bt,Ot+ne,Ot+re):te.tri(Bt,Ot+re,Ot+ne)}};se(Ht[0],!1),se(Ht[le-1],!0)},M=(te,Ht,Re,le,Qt,ye,_e,ge,se,Xt,et,St,ut)=>[z(te,Ht,-Re),z(te,le,-Qt),z(te,ye,-_e),z(te,ge,-se),z(te,Xt,-et),z(te,St,-ut),z(te,St,ut),z(te,Xt,et),z(te,ge,se),z(te,ye,_e),z(te,le,Qt),z(te,Ht,Re)],P=c>1.53,A=c<=1.47,G=P?.325:.295,T=.2,_=u*.5,I=g*.5,E=P?.24:.2,D=P?.92:.83,R=P?.86:.76,j=P?.66:.57,q=P?.92:A?.86:.81;for(const te of[-1,1]){const Ht=te*x,Re=k(Ht)+G;for(const le of[-1,1]){const Qt=le*(_-.018),ye=Qt-le*T,_e=Gt(e.x+i*Ht+v*ye,Re,e.z+f*Ht+h*ye),ge=Gt(e.x+i*Ht+v*Qt,Re,e.z+f*Ht+h*Qt);Yt(s,_e,ge,G,G,18);const se=Qt+le*.016,Xt=ye-le*.035;Yt(d,Gt(e.x+i*Ht+v*Xt,Re+.022,e.z+f*Ht+h*Xt),Gt(e.x+i*Ht+v*se,Re+.022,e.z+f*Ht+h*se),G*1.13,G*1.09,16);const et=Gt(e.x+i*Ht+v*(Qt-le*.006),Re,e.z+f*Ht+h*(Qt-le*.006)),St=Gt(e.x+i*Ht+v*(Qt+le*.015),Re,e.z+f*Ht+h*(Qt+le*.015));Yt(a,et,St,G*.68,G*.6,16);const ut=Gt(e.x+i*Ht+v*(Qt+le*.022),Re,e.z+f*Ht+h*(Qt+le*.022));Yt(d,St,ut,G*.22,G*.16,10)}}ss(d,S(-I+.14,I-.14,-_+.16,_-.16,E-.04),S(-I+.1,I-.1,-_+.1,_-.1,E+.08)),n.seed=e.seed;const C=I*.43,F=A||P?-I+.28:-I*.64,N=zt(C,I-.22,.38),$=zt(C,I-.16,.74),V=[M(-I,E+.1,_*.64,E+.17,_*.76,.52,_*.81,q-.16,_*.78,q-.06,_*.7,q-.03,_*.48),M(-I+.13,E+.03,_*.82,E+.09,_*.93,.55,_*.97,q-.09,_*.94,q-.01,_*.86,q+.02,_*.66),M(F,E,_*.89,E+.06,_*.97,.56,_,D-.08,_*.98,D,_*.91,D+.03,_*.72),M(zt(F,C,.34),E,_*.9,E+.06,_*.98,.55,_,D-.08,_*.98,D,_*.91,D+.025,_*.74),M(zt(F,C,.72),E,_*.9,E+.06,_*.98,.55,_,D-.08,_*.97,D-.01,_*.9,D+.02,_*.72),M(C,E,_*.89,E+.06,_*.97,.54,_,R-.06,_*.96,R+.01,_*.88,R+.055,_*.62),M(N,E+.01,_*.88,E+.07,_*.96,.51,_*.98,zt(R,j,.3)-.05,_*.93,zt(R,j,.28),_*.84,zt(R,j,.24)+.048,_*.56),M($,E+.02,_*.84,E+.08,_*.92,.47,_*.94,zt(R,j,.74)-.04,_*.88,zt(R,j,.74)+.01,_*.78,zt(R,j,.72)+.045,_*.5),M(I-.13,E+.04,_*.76,E+.1,_*.86,.44,_*.89,j-.02,_*.82,j+.025,_*.72,j+.04,_*.44),M(I,E+.09,_*.58,E+.15,_*.69,.41,_*.74,j-.07,_*.68,j-.03,_*.58,j-.015,_*.34)];p(n,V,!0);const Y=I*.06,H=P?-I+.34:A?-I+.42:-I*.44,dt=zt(H,Y,.52),yt=P?-I+.14:A?-I+.16:-I*.64,qt=C-.01,Pt=_*.88,At=_*.69,$t=_*.5,Nt=c-.06,pe=(te,Ht,Re,le,Qt,ye,_e)=>[z(te,Ht,-Qt),z(te,Re,-ye),z(te,le,-_e),z(te,le,_e),z(te,Re,ye),z(te,Ht,Qt)],Wt=zt(D,Nt,.54),ce=zt(Pt,At,.46)+.025;p(r,[pe(yt,D-.02,D+.04,D+.08,Pt*.82,Pt*.78,Pt*.7),pe(zt(yt,H,.65),D-.02,zt(D,Nt,.48),zt(D,Nt,.82),Pt*.94,ce*.94,At*.96),pe(H+.06,D-.02,Wt,Nt-.008,Pt,ce,At),pe(dt,D-.02,Wt+.01,Nt+.006,Pt,ce+.01,At+.008),pe(Y-.04,D-.02,Wt,Nt-.01,Pt*.98,ce*.98,At*.98),pe(zt(Y,qt,.58),D-.02,zt(D,Nt,.36),zt(D,Nt,.56),Pt*.94,Pt*.86,At*.95),pe(qt,D-.02,D+.03,D+.06,Pt*.84,Pt*.78,Pt*.68)],!1);const we=(te,Ht,Re,le,Qt)=>[z(te,Ht-.018,-le),z(te,Ht,-le*.94),z(te,zt(Ht,Re,.68),-zt(le,Qt,.55)),z(te,Re,-Qt),z(te,Re,Qt),z(te,zt(Ht,Re,.68),zt(le,Qt,.55)),z(te,Ht,le*.94),z(te,Ht-.018,le)];p(n,[we(H-.04,Nt-.018,c-.038,At*.98,$t*.92),we(H+.18,Nt+.002,c-.006,At+.014,$t+.02),we(dt,Nt+.012,c+.008,At+.018,$t+.025),we(Y-.16,Nt+.004,c-.008,At+.012,$t+.015),we(Y+.04,Nt-.02,c-.044,At*.97,$t*.9)],!0);for(const te of[-1,1]){const Ht=te*(Pt*.85),Re=te*(At*.96),le=te*(Pt*.96),Qt=te*(At*.98);Yt(n,Gt(...z(qt,D-.01,Ht)),Gt(...z(Y,Nt,Re)),.032,.026,8);const ye=zt(H,Y,.5);Yt(d,Gt(...z(ye,D-.01,le)),Gt(...z(ye,Nt,Qt)),.03,.026,8),Yt(n,Gt(...z(yt+.05,D-.01,le)),Gt(...z(H+.04,Nt,Qt)),.052,.042,8);const _e=C-.16,ge=Gt(...z(_e,D+.01,te*(_*.91))),se=Gt(...z(_e-.03,D+.048,te*(_+.1)));Yt(d,ge,se,.016,.014,6);const Xt=Math.min(te*(_+.03),te*(_+.14)),et=Math.max(te*(_+.03),te*(_+.14)),St=Math.min(te*(_+.045),te*(_+.125)),ut=Math.max(te*(_+.045),te*(_+.125));ss(n,S(_e-.08,_e+.02,Xt,et,D+.018),S(_e-.06,_e+.01,St,ut,D+.095))}ss(d,S(I-.09,I-.002,-.44,.44,E+.08),S(I-.1,I+.004,-.4,.4,E+.18)),ss(d,S(I-.09,I+.005,-.33,.33,j-.155),S(I-.11,I-.008,-.3,.3,j-.055));for(const te of[-1,1]){const Ht=te*.33,Re=te*(_*.77),le=te*(_*.95),Qt=Math.min(Ht,Re),ye=Math.max(Ht,Re),_e=j-.135,ge=j-.048;ss(d,S(I-.11,I+.002,Qt,ye,_e-.014),S(I-.13,I-.012,Qt,ye,ge+.014));const se=te>0?[z(I+.008,_e,Ht),z(I-.045,_e+.01,Re)]:[z(I-.045,_e+.01,Re),z(I+.008,_e,Ht)],Xt=te>0?[z(I-.012,ge,Ht),z(I-.07,ge+.015,Re)]:[z(I-.07,ge+.015,Re),z(I-.012,ge,Ht)];l.quad(se[1],se[0],Xt[0],Xt[1]);const et=z(I-.045,_e+.01,Re),St=z(I-.23,_e+.042,le),ut=z(I-.07,ge+.015,Re),Et=z(I-.26,ge+.048,le);te>0?l.quad(St,et,ut,Et):l.quad(et,St,Et,ut);const Ct=te*(_*.81),Lt=te*(_*.965),Bt=q-.21,Ot=q-.09,ne=Math.min(Ht,Ct),re=Math.max(Ht,Ct);ss(d,S(-I-.006,-I+.08,ne,re,Bt-.012),S(-I+.006,-I+.095,ne,re,Ot+.012));const oe=z(-I-.01,Bt,Ht),fe=z(-I+.042,Bt+.01,Ct),ie=z(-I+.01,Ot,Ht),$e=z(-I+.064,Ot+.01,Ct);te>0?m.quad(oe,fe,$e,ie):m.quad(fe,oe,ie,$e);const Me=z(-I+.23,Bt+.025,Lt),Kt=z(-I+.24,Ot+.025,Lt);te>0?m.quad(fe,Me,Kt,$e):m.quad(Me,fe,$e,Kt)}ss(d,S(-I-.002,-I+.09,-_*.6,_*.6,E+.08),S(-I+.008,-I+.1,-_*.64,_*.64,E+.17)),ss(l,S(I-.025,I+.01,-.23,.23,E+.16),S(I-.03,I+.008,-.23,.23,E+.255)),ss(l,S(-I-.01,-I+.025,-.23,.23,E+.2),S(-I-.008,-I+.03,-.23,.23,E+.295))}function xr(t,o,e,n,r,s,a,d,l,m,g){const u=e(t),c=e(o.base.ironBlack),i=e(o.tyre),f=-a,v=s,h=g??_t(n,r),x=d*.5,b=l*.5;for(const k of[-1,1])for(const z of[-1,1]){const S=n+s*k*(x-.16)+f*z*(b-.16),p=r+a*k*(x-.16)+v*z*(b-.16);Yt(i,Gt(S-s*.03,h+.1,p-a*.03),Gt(S+s*.03,h+.1,p+a*.03),.1,.1,8)}const y=(k,z,S)=>[n+s*k+f*S,h+z,r+a*k+v*S];ss(u,[y(-x+.07,.18,-b+.07),y(x-.07,.18,-b+.07),y(x-.07,.18,b-.07),y(-x+.07,.18,b-.07)],[y(-x+.02,m-.16,-b+.02),y(x-.02,m-.16,-b+.02),y(x-.02,m-.16,b-.02),y(-x+.02,m-.16,b-.02)]),Y0(u,n,r,s,a,-x-.02,x+.02,-b-.02,b+.02,h+m-.16,h+m-.08),ss(u,[y(-x,m-.08,-b),y(x,m-.08,-b),y(x,m-.08,b),y(-x,m-.08,b)],[y(-x+.1,m,-b+.08),y(x-.1,m,-b+.08),y(x-.1,m,b-.08),y(-x+.1,m,b-.08)]);for(const k of[-1,1])Yt(c,Gt(n+s*k*(x-.02),h+m*.56,r+a*k*(x-.02)),Gt(n+s*k*(x+.07),h+m*.56,r+a*k*(x+.07)),.032,.028,6);Y0(c,n,r,s,a,-x*.6,x*.6,b+.01,b+.05,h+m-.14,h+m-.1)}function kp(t,o,e,n,r,s){const a=o(t.greenIgloo),d=o(t.base.ironBlack),l=o(t.base.steel),m=_t(e,n);Yt(d,Gt(e,m-.08,n),Gt(e,m+.1,n),.74,.72,12);const g=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<g.length;f++)Yt(a,Gt(e,m+g[f][0],n),Gt(e,m+g[f+1][0],n),g[f][1],g[f+1][1],12);Yt(l,Gt(e,m+1.63,n),Gt(e,m+1.78,n),.06,.04,8);const u=Math.hypot(r,s)||1,c=r/u,i=s/u;Yt(d,Gt(e+c*.56,m+1.16,n+i*.56),Gt(e+c*.69,m+1.2,n+i*.69),.14,.13,10)}function zp(t,o,e,n,r,s){const a=o(t.base.timberBench),d=o(t.base.ironBlack),l=_t(e,n),m=Math.hypot(r,s)||1,g=r/m,c=s/m,i=-g,f=1.55;for(let v=0;v<4;v++){const h=-.15+v*.105;Y0(a,e,n,c,i,-f*.5,f*.5,h-.044,h+.044,l+.425,l+.458)}for(let v=0;v<3;v++){const h=-.22-v*.025,x=l+.54+v*.115;Y0(a,e,n,c,i,-f*.5,f*.5,h-.016,h+.016,x,x+.088)}for(const v of[-f*.5+.14,f*.5-.14])Y0(d,e,n,c,i,v-.024,v+.024,.15,.2,l-.08,l+.44),Y0(d,e,n,c,i,v-.024,v+.024,-.25,-.2,l-.08,l+.86),Y0(d,e,n,c,i,v-.02,v+.02,-.22,.19,l+.39,l+.43),Y0(d,e,n,c,i,v-.022,v+.022,-.22,.18,l+.61,l+.645),Y0(d,e,n,c,i,v-.018,v+.018,.14,.18,l+.43,l+.62)}function Sp(t,o,e,n,r,s){const a=o(t.base.steel),d=o(t.base.ceramicWhite),l=o(t.base.ironBlack),m=o(t.carGlass),g=_t(e,n),u=Math.hypot(r,s)||1,c=r/u,i=s/u,f=i,v=-c,h=3.25;Yt(a,Gt(e,g-.15,n),Gt(e,g+h,n),.042,.036,10);const x=g+.84,b=g+2.28;Y0(a,e,n,f,v,-.37,.37,.04,.072,x-.02,b+.02),Y0(d,e,n,f,v,-.34,.34,.072,.08,x,b),Y0(d,e,n,f,v,-.34,.34,.032,.04,x,b),Y0(l,e,n,f,v,-.055,.055,.02,.14,g+2.7,g+2.79);const y=g+h;Yt(l,Gt(e,y-.02,n),Gt(e+c*.42,y+.13,n+i*.42),.034,.028,6);const k=e+c*.44,z=n+i*.44,S=y+.14,p=(M,P,A)=>[k+f*M+c*A,S+P+A*.3,z+v*M+i*A];ss(l,[p(-.14,-.025,-.34),p(.14,-.025,-.34),p(.14,-.025,.34),p(-.14,-.025,.34)],[p(-.14,.025,-.34),p(.14,.025,-.34),p(.14,.025,.34),p(-.14,.025,.34)]),ss(m,[p(-.12,.025,-.31),p(.12,.025,-.31),p(.12,.025,.31),p(-.12,.025,.31)],[p(-.12,.034,-.31),p(.12,.034,-.31),p(.12,.034,.31),p(-.12,.034,.31)]),ss(d,[p(-.1,-.034,.02),p(.1,-.034,.02),p(.1,-.034,.3),p(-.1,-.034,.3)],[p(-.1,-.024,.02),p(.1,-.024,.02),p(.1,-.024,.3),p(-.1,-.024,.3)])}function Pp(t,o,e,n,r,s){const a=o(t.base.steel),d=o(t.disabledBlue),l=o(t.sign("wheelchair")),m=_t(e,n),g=Math.hypot(r,s)||1,u=r/g,c=s/g,i=c,f=-u,v=2.15;Yt(a,Gt(e,m-.14,n),Gt(e,m+v,n),.032,.03,12);const h=.25,x=m+v-.5,b=m+v;Y0(a,e,n,i,f,-h,h,.024,.042,x,b),Y0(d,e,n,i,f,-.242,h-.008,.042,.05,x+.008,b-.008);const y=(z,S,p)=>[e+i*z+u*p,S,n+f*z+c*p],k=h-.008;l.quadUV(y(-k,x+.008,.052),y(k,x+.008,.052),y(k,b-.008,.052),y(-k,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Ap(t,o){var m;const e=Ut(39601),n=o(t.base.bark),r=o(t.base.palmBark),s=o(t.base.timberGreen),a=o(t.base.foliageCore),d=o(t.leaf),l=vc(e,.55,(g,u,c,i,f)=>Yt(n,g,u,c,i,f),(g,u,c,i,f,v,h)=>yc(d,g,u,c,i,f,v,h));{const[g,u]=Ur,c=.16;c2(a,d,e,g,u,4.45,.85,.78,36,c,.14,.4);const i=cn.island.tallPalm;nn(r,s,d,e,i.x,i.z,i.height,18);const f=cn.island.euphorbia;mp(n,s,e,f.x,f.z,f.height,c);for(const v of cn.island.plants){const[h,x]=v.at;Ea(r,s,d,e,h,x,v.scale,c)}for(const[v,h,x]of[[g+1.55,u-1.25,.95],[g-1.35,u+1.85,.85],[g+2,u+.15,.8]])si(n,d,e,v,h,x,c)}{const g=cn.centreRowPalms.items,u=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<B1.length;S++){const[p,M]=B1[S],P=(m=g[S])==null?void 0:m.at,A=Number.isFinite(p)?p:P?P[0]:-80,G=Number.isFinite(M)?M:P?P[1]:-30;nn(r,s,d,e,A,G,u[S%u.length],16)}vp(a,d,e);const c=va.junctionLawn,[i,f]=P0(c.pollardedTree.s,c.pollardedTree.o);xp(n,e,i,f);{const[S,p]=P0(129.6,-6.4),M=_t(S,p),P=(I,E,D)=>Gt(S+I,M+E,p+D);Co(n,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=P(.02,1.85,-.06),G=[.2,1.85,3.45,5.05];for(const I of G){const E=w(e,.95,1.35),D=A.clone().add(Gt(Math.cos(I)*E*.55,w(e,.45,.72),Math.sin(I)*E*.55)),R=A.clone().add(Gt(Math.cos(I)*E,w(e,.95,1.32),Math.sin(I)*E));Co(n,[A,D,R],[.095,.062,.028],8,2),Ta(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let j=0;j<18;j++){const q=j*2.39996+e()*.4,C=w(e,-.25,.85),F=Math.cos(C),N=Gt(Math.cos(q)*F,Math.sin(C),Math.sin(q)*F),$=R.clone().addScaledVector(N,w(e,.12,.58)),V=w(e,.24,.36);oo(d,$,N,V,V*.58,w(e,-1,1),.03,w(e,.38,.78))}}Ta(a,S,M+3.2,p,.92,.42,.92,10,6);for(let I=0;I<26;I++){const E=I*2.39996+e()*.35,D=w(e,.15,1.45),R=Gt(S+Math.cos(E)*D,M+w(e,2.85,3.68),p+Math.sin(E)*D),j=Gt(Math.cos(E)*.75,w(e,.1,.85),Math.sin(E)*.75),q=w(e,.24,.38);oo(d,R,j,q,q*.56,w(e,-1.1,1.1),.03,w(e,.4,.8))}const[T,_]=P0(129.1,-7.2);ja(s,d,e,T,_,.52)}const[v,h]=P0(c.featheryTree.s,c.featheryTree.o);an(n,d,e,v,h,4.6,2.1,.34,.74,.18,5);const[x,b]=P0(c.birdOfParadise.s,c.birdOfParadise.o);ja(s,d,e,x,b,.8);const[y,k]=va.junctionLantern.at,z=Math.max(.14,oi(y,k)+.055-_t(y,k));i2(t,o,y,k,va.junctionLantern.height,z);for(const S of cn.westStripTrees.items){const[p,M]=S.at,P=oi(p,M);S.kind==="palm"?nn(r,s,d,e,p,M,9.4*S.scale,16,P):an(n,d,e,p,M,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,P)}for(const[S,p]of[[10,24],[32,46],[54,68],[82,95]])wr(a,n,d,e,[mn(S,3.65),mn(p,3.65)],.55,.65,!1,0,.16,.38,oi)}{const g=o(t.plaster),u=o(t.base.timberDark),c=o(t.base.ironBlack),i=-42.75,f=-41.25,v=7.75,[h,x]=co(0,0),[b,y]=co(0,-1),k=Math.hypot(b-h,y-x)||1,z=(b-h)/k,S=(y-x)/k,p=(E,D)=>{const R=Math.abs(D-E),j=[],q=Math.max(2,Math.round(R/4));for(let V=0;V<=q;V++)j.push(co(zt(E,D,V/q),v));Xa(a,d,e,j,1.04,3.65,!1,0,.1,.42,0);const C=E+.4,F=D-.4;if(F<=C)return;const $=Math.max(2,Math.round((F-C)/1.18)+1);for(let V=0;V<$;V++){const Y=$>1?V/($-1):.5,H=zt(C,F,Y),dt=V===0||V===$-1,yt=dt?.04:w(e,0,.16),[qt,Pt]=co(H,v+yt),At=5.1+.55*Math.sin(H*.14+.5)+.32*Math.cos(H*.33)+w(e,-.28,.34),$t=Math.max(4.35,Math.min(6.1,At)),Nt=dt?.6:w(e,.6,.7);yp(a,d,e,qt,Pt,$t,Nt,z,S)}};p(-98,i-.38),p(f+.38,-11.2);{const E=co(i,v),D=co(f,v),R=D[0]-E[0],j=D[1]-E[1],q=Math.hypot(R,j)||1,C=R/q,F=j/q,N=co((i+f)*.5,v),$=_t(N[0],N[1]);for(const Y of[i-.18,f+.18]){const[H,dt]=co(Y,v-.1),yt=_t(H,dt);Y0(g,H,dt,C,F,-.18,.18,-.2,.2,yt-.16,yt+2.28),Y0(g,H,dt,C,F,-.22,.22,-.24,.24,yt+2.28,yt+2.36)}const V=9;for(let Y=0;Y<V;Y++){const H=zt(-q*.48,q*.48,Y/V),dt=zt(-q*.48,q*.48,(Y+.86)/V);Y0(u,N[0],N[1],C,F,H,dt,-.028,.028,$+.05,$+2.02)}Y0(u,N[0],N[1],C,F,-q*.49,q*.49,-.045,.045,$+.35,$+.47),Y0(u,N[0],N[1],C,F,-q*.49,q*.49,-.045,.045,$+1.56,$+1.68),Y0(c,N[0],N[1],C,F,q*.34,q*.46,-.06,.06,$+1.02,$+1.12)}const M=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,D,R,j]of M)wp(n,d,e,E,D,R,j,.34);for(const E of cn.eastRoadTrees.items.slice(0,4)){const[D,R]=E.at;an(n,d,e,D,R,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[P,A]=[-100.4,-70.6];nn(r,s,d,e,P,A,11.2,18,_t(P,A)+.195);const[G,T]=co(2.6,-5.6),[_,I]=co(8.2,-4.4);nn(r,s,d,e,G,T,11.8,18),nn(r,s,d,e,_,I,10.6,16)}{const g=es.parterre.corners,[u,c,i,f]=g,v=(u[0]+c[0]+i[0]+f[0])/4,h=(u[1]+c[1]+i[1]+f[1])/4,x=c[0]-u[0],b=c[1]-u[1],y=Math.hypot(x,b)||1,k=x/y,z=b/y,S=f[0]-u[0],p=f[1]-u[1],M=Math.hypot(S,p)||1,P=S/M,A=p/M,G=y*.5,T=M*.5,_=(ge,se)=>[v+k*ge+P*se,h+z*ge+A*se],I=es.parterre.hedge.inset,E=G-I,D=T-I;wr(a,n,d,e,[_(-E,-D),_(E,-D),_(E,D),_(-E,D)],.55,.65,!0,.04,.14,.36);const[R,j]=es.parterre.fountain.centre;c2(a,d,e,R,j,es.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const ge of[-1,1])for(const se of[-1,1]){const Xt=[_(ge*(E-1.15),se*(D-1.25)),_(ge*.9,se*(D-1.25)),_(ge*.9,se*3.8),_(ge*(E-1.15),se*1.6)];wr(a,n,d,e,Xt,.32,.44,!0,.04,.14,.38);const[et,St]=_(ge*(E-2),se*(D-2.3));l.shrub(Gt(et,_t(et,St)-.1,St),ge*2+se,.52,.55,1.68)}const[q,C]=es.parterre.nwCorner.topiaryAt,F=_t(q,C);Yt(n,Gt(q,F-.14,C),Gt(q,F+.55,C),.13,.1,8),Yt(a,Gt(q,F+.42,C),Gt(q,F+1.38,C),.56,.54,12);for(let ge=0;ge<18;ge++){const se=ge/18*Math.PI*2,Xt=F+.48+ge%3*.32;oc(n,d,e,Gt(q,Xt,C),Gt(Math.cos(se),.25,Math.sin(se)).normalize(),.52,.22,.12,4,.12,.34)}const[N,$]=es.parterre.nwCorner.yuccaAt;si(n,d,e,N,$,.72);const V=.18;Xa(a,d,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,V,.12,.38,2),Xa(a,d,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,V,.12,.38,2);for(const ge of cn.southEnd.plants){const[se,Xt]=ge.at;ge.kind==="norfolk_pine"?bp(n,a,d,e,se,Xt,13.5):ge.kind==="fan_palm"?Ea(r,s,d,e,se,Xt,ge.scale,V):ge.kind==="bird_of_paradise"?ja(s,d,e,se,Xt,ge.scale*1.12,V):nn(r,s,d,e,se,Xt,9.2*ge.scale,16,_t(se,Xt)+V)}ja(s,d,e,-47.4,32.2,1.18,V),ja(s,d,e,-48.6,33.3,1.05,V),Ea(r,s,d,e,-49.7,33.6,.88,V),Ea(r,s,d,e,-55.4,34.6,.86,V),si(n,d,e,-47,32.5,.78,V);const dt=es.courtyard;an(n,d,e,dt.shadeTree.at[0],dt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),nn(r,s,d,e,dt.officePalm.at[0],dt.officePalm.at[1],10.6,16);for(const ge of dt.southPalms)Ea(r,s,d,e,ge.at[0],ge.at[1],ge.scale);const[yt,qt]=wo.binYard.front,Pt=qt[0]-yt[0],At=qt[1]-yt[1],$t=Math.hypot(Pt,At)||1,Nt=Pt/$t,pe=At/$t,Wt=-.8547,ce=.5191,we=(ge,se)=>[yt[0]+Nt*ge+Wt*se,yt[1]+pe*ge+ce*se],te=_t((yt[0]+qt[0])*.5,(yt[1]+qt[1])*.5),Ht=te+2.72;for(const[ge,se]of[[3.75,.34],[10.4,-.32]]){const[Xt,et]=we(ge,se),[St,ut]=we(ge+.15,se*.6),[Et,Ct]=we(ge+.3,.02),Lt=Gt(Xt,_t(Xt,et)-.16,et),Bt=Gt(St,te+1.35,ut),Ot=Gt(Et,Ht+.12,Ct);Co(n,[Lt,Bt,Ot],[.09,.068,.05],10,2)}{const[se,Xt]=we(.25,.04);let et=Gt(se,Ht+.12,Xt);for(let St=1;St<=12;St++){const ut=zt(.25,13.85,St/12),[Et,Ct]=we(ut,.05+.08*Math.sin(ut*1.1)),Lt=Gt(Et,Ht+.12+.07*Math.cos(ut*1.4),Ct);Yt(n,et,Lt,.042,.034,6),et=Lt}}const Re=36;for(let ge=0;ge<Re;ge++){const se=ge/(Re-1),Xt=zt(.28,13.82,se),[et,St]=we(Xt,.1+.07*Math.sin(Xt*1.35)),ut=Math.exp(-Math.pow((Xt-4.8)/2.6,2))*.14,Et=.8+.15*Math.sin(Xt*.85+.3)+.1*Math.cos(Xt*1.95-.6)+ut+w(e,-.05,.05),Ct=Math.max(.62,Math.min(1.12,Et)),Lt=w(e,.44,.62);Ta(a,et+Wt*.06,Ht+Ct*.36,St+ce*.06,.34,Ct*.42,.34,8,5);for(let Ot=0;Ot<32;Ot++){const ne=Ot*2.39996+e()*.45,re=w(e,-.12,.96),oe=Math.cos(re),fe=Gt(Math.cos(ne)*oe,Math.sin(re),Math.sin(ne)*oe),ie=w(e,-.34,.34),$e=w(e,-.32,Lt*.82),Me=w(e,.02,Ct*.92),Kt=Gt(et+Nt*ie+Wt*$e,Ht+Me,St+pe*ie+ce*$e),We=Ot%6===0,t0=We?w(e,.12,.17):w(e,.14,.2);oo(d,Kt,fe,t0,t0*w(e,.62,.78),w(e,-1.3,1.3),t0*.13,We?w(e,1.06,1.44):w(e,.22,.62))}const Bt=.44+.08*Math.sin(Xt*1.4+.9)+w(e,-.05,.06);for(let Ot=0;Ot<16;Ot++){const ne=(Ot+w(e,.05,.95))/16,re=-ne*Bt,oe=zt(.4,.16,ne)+w(e,-.05,.07),fe=w(e,-.26,.26),ie=Gt(et+Nt*fe+Wt*oe,Ht+.14+re,St+pe*fe+ce*oe),$e=Gt(Wt*w(e,.32,.78)+Nt*w(e,-.45,.45),w(e,-.96,-.22),ce*w(e,.32,.78)+pe*w(e,-.45,.45)),Me=Ot%6===1,Kt=Me?w(e,.11,.16):w(e,.13,.19);oo(d,ie,$e,Kt,Kt*w(e,.6,.76),w(e,-1.1,1.1),Kt*.13,Me?w(e,1.06,1.44):w(e,.22,.6))}for(let Ot=0;Ot<7;Ot++){const ne=(Ot+.5)/7,re=Gt(et-Wt*w(e,.18,.36)+Nt*w(e,-.22,.22),Ht+.14-ne*.36,St-ce*w(e,.18,.36)+pe*w(e,-.22,.22)),oe=Gt(-Wt*.55+Nt*w(e,-.35,.35),w(e,-.75,.15),-ce*.55+pe*w(e,-.35,.35)),fe=Ot===0,ie=w(e,.13,.19);oo(d,re,oe,ie,ie*.68,w(e,-1,1),ie*.12,fe?w(e,1.08,1.42):w(e,.24,.56))}}const le=wo.binStoreDetails.front.shrub;wr(a,n,d,e,[we(le.from,.48),we(le.to,.48)],le.depth,le.height,!1,0,.12,.34);const Qt=wo.binStoreDetails.front.planter,[ye,_e]=we(Qt.t,.375);l.shrub(Gt(ye,te+.42,_e),9.1,Qt.plantHeight,.42,1.24)}{const[g,u]=Yo.barriers;h2(t,o,g.pivot,g.restPost,0),g.bollard&&l2(t,o,g.bollard[0],g.bollard[1],.87),h2(t,o,u.pivot,u.restPost,68);const[c,i]=ds.lantern.at;i2(t,o,c,i,3.55,.05);{const Qt=rn.frame.origin,ye=rn.frame.toward,_e=a0(Qt,[ye[0]-Qt[0],ye[1]-Qt[1]]),ge=(se,Xt)=>pt(_e,se,1.25);Xa(a,d,e,[ge(.85),ge(3.55),ge(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Qt=ds.juanGrisMouth.planter,[ye,_e]=Qt.at,ge=_t(ye,_e);l.climber(Gt(ye,ge+Qt.height-.12,_e),Gt(ye-.15,ge+1.05,_e-.1),Gt(ye-.42,ge+1.78,_e-.2),1.26);for(let se=0;se<26;se++){const Xt=se/26,et=Gt(ye-Xt*.48+w(e,-.18,.18),ge+Qt.height+.16+Xt*1.18,_e-Xt*.22+w(e,-.12,.18)),St=Gt(w(e,-.6,.6),w(e,-.35,.75),w(e,.2,.9)),ut=se%4===0,Et=ut?w(e,.11,.16):w(e,.12,.18);oo(d,et,St,Et,Et*.68,w(e,-1.1,1.1),.02,ut?w(e,1.06,1.44):w(e,.24,.58))}}{an(n,d,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Qt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[ye,_e]=ds.juanGrisMouth.plaque.face;for(let se=0;se+1<Qt.length;se++){const Xt=Qt[se],et=Qt[se+1],St=4;for(let ut=0;ut<St;ut++){const Et=(ut+.5)/St,Ct=zt(Xt[0],et[0],Et)-ye*.14,Lt=zt(Xt[1],et[1],Et)-_e*.14,Bt=_t(Ct,Lt)+1.96;Ta(a,Ct,Bt+.18,Lt,.28,.22,.28,7,4);for(let Ot=0;Ot<19;Ot++){const ne=Ot%4===0,re=Gt(Ct+w(e,-.35,.35)+ye*w(e,-.22,.28),Bt+w(e,-.22,.52),Lt+w(e,-.35,.35)+_e*w(e,-.22,.28)),oe=Gt(ye*w(e,-.2,.85)+w(e,-.4,.4),w(e,-.45,.85),_e*w(e,-.2,.85)+w(e,-.4,.4)),fe=ne?w(e,.12,.17):w(e,.13,.2);oo(d,re,oe,fe,fe*.7,w(e,-1.2,1.2),fe*.12,ne?w(e,1.06,1.44):w(e,.22,.6))}}}const ge=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[se,Xt,et]of ge)nn(r,s,d,e,se,Xt,et,16);an(n,d,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),an(n,d,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,v=.22;for(const Qt of ds.planting){const[ye,_e]=Qt.at;Qt.kind==="bird_of_paradise"?ja(s,d,e,ye,_e,Qt.scale,f):Qt.kind==="cycad"?Ea(r,s,d,e,ye,_e,Qt.scale*.65,f):Qt.kind==="feathery_tree"?an(n,d,e,ye,_e,5.4*Qt.scale,2.3*Qt.scale,.32,.68,.17,4,_t(ye,_e)+f):Qt.kind==="bougainvillea"&&l.shrub(Gt(ye,_t(ye,_e)+v-.04,_e),ye,1.2*Qt.scale,.85*Qt.scale,1.28)}{const Qt=G2.surfaces.find(se=>se.id==="picasso-entry-planter"),ye=(Qt==null?void 0:Qt.outline)??[],_e=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],ge=o(t.base.bark);for(const[se,Xt,et]of _e){const St=_t(se,Xt)+v;Ta(ge,se,St+.02,Xt,et*.92,.075,et*.92,8,4),Ta(a,se,St+et*.32,Xt,et*.72,et*.42,et*.72,8,5);for(let ut=0;ut<22;ut++){const Et=ut*2.39996+e()*.5,Ct=et*w(e,.1,.95),Lt=St+w(e,.05,et*.88),Bt=Gt(se+Math.cos(Et)*Ct,Lt,Xt+Math.sin(Et)*Ct),Ot=Gt(Math.cos(Et)*w(e,.35,.95),w(e,.25,.95),Math.sin(Et)*w(e,.35,.95)),ne=ut%5===0,re=ne?w(e,.09,.14):w(e,.11,.18);oo(d,Bt,Ot,re,re*.72,w(e,-1.1,1.1),.02,ne?w(e,1.08,1.44):w(e,.16,.56))}}for(const[se,Xt]of ye){const et=zt(se,-112,.28),St=zt(Xt,-64.3,.28);if(Math.hypot(et- -111.8,St- -64.1)<.42)continue;const ut=_t(et,St)+v;for(let Et=0;Et<8;Et++){const Ct=Et*2.39996+e()*.4,Lt=Gt(et+Math.cos(Ct)*.14,ut+w(e,.04,.18),St+Math.sin(Ct)*.14),Bt=Gt(Math.cos(Ct)*.7,w(e,.3,.9),Math.sin(Ct)*.7),Ot=w(e,.1,.16);oo(d,Lt,Bt,Ot,Ot*.7,w(e,-1,1),.018,Et===0?w(e,1.1,1.42):w(e,.18,.54))}}}for(const Qt of $2)Mp(t,o,Qt);const[h,x]=Yo.southRow.points,b=a0(h,[x[0]-h[0],x[1]-h[1]]),[y,k]=pt(b,6.35,2.05);Pp(t,o,y,k,-b.cx,-b.cz);const[z,S]=pt(b,-1.55,1.85);l2(t,o,z,S,.87);const[p,M]=es.parterre.nwCorner.benchAt;zp(t,o,p,M,-.85,.52);const[P,A]=es.parterre.nwCorner.signAt;Sp(t,o,P,A,-.52,-.85);const[G,T]=wo.binYard.front,_=T[0]-G[0],I=T[1]-G[1],E=Math.hypot(_,I)||1,D=_/E,R=I/E,j=wo.frame.east,q=_t((G[0]+T[0])*.5,(G[1]+T[1])*.5)+.02,C=wo.binStoreDetails.containers,[F,N,$]=C.size;for(let Qt=0;Qt<C.count;Qt++){const ye=zt(C.from,C.to,Qt/Math.max(1,C.count-1)),_e=G[0]+D*ye+j[0]*C.inward,ge=G[1]+R*ye+j[1]*C.inward;xr(t.yellowBin,t,o,_e,ge,D,R,F,N,$,q)}{const Qt=o(t.base.ironBlack),ye=o(t.base.ceramicWhite),_e=wo.binStoreDetails.inside.lantern,ge=-11.5+_e.fromNorthWall,[se,Xt]=co(ge,-.14),[et,St]=co(ge,-.14-_e.out),ut=Math.min(q+_e.y,q+2.35);Y0(Qt,se,Xt,D,R,-.05,.05,-.02,.02,ut-.34,ut+.08),Yt(Qt,Gt(se,ut,Xt),Gt(et,ut,St),.018,.016,6),Yt(Qt,Gt(se,ut-.3,Xt),Gt(zt(se,et,.72),ut,zt(Xt,St,.72)),.013,.012,5),Yt(Qt,Gt(et,ut,St),Gt(et,ut+.08,St),.04,.1,6),Yt(ye,Gt(et,ut+.08,St),Gt(et,ut+.32,St),.1,.15,6),Yt(Qt,Gt(et,ut+.32,St),Gt(et,ut+.48,St),.19,.02,6)}const V=[-34.24,9.81],Y=[-5.33,43.75],H=Math.hypot(Y[0]-V[0],Y[1]-V[1])||1,dt=(Y[0]-V[0])/H,yt=(Y[1]-V[1])/H,qt=-yt,Pt=dt,At=(Qt,ye)=>[V[0]+dt*Qt+qt*ye,V[1]+yt*Qt+Pt*ye];for(const Qt of[17.4,19.3]){const[ye,_e]=At(Qt,1.05);kp(t,o,ye,_e,qt,Pt)}const[$t,Nt]=At(21.4,1);xr(t.disabledBlue,t,o,$t,Nt,dt,yt,1.32,1.04,1.44);const[pe,Wt]=At(23.1,1);xr(t.yellowBin,t,o,pe,Wt,dt,yt,1.32,1.04,1.44);const[ce,we,te]=G1.containers.size,Ht=Math.atan2(49.6-48.9,-6.6- -8),Re=Math.cos(Ht),le=Math.sin(Ht);for(const[Qt,ye]of G1.containers.centres)xr(t.greyBin,t,o,Qt,ye,Re,le,ce,we,te);{const[Qt,ye]=ki,_e=_t(Qt,ye),ge=o(t.blueBollard),se=o(t.base.ironBlack);sc(se,Qt,_e,ye,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Xt=.78,et=.136;sc(ge,Qt,_e,ye,[[et,.015],[et,Xt*.36],[et,Xt*.52],[et,Xt*.64],[et,Xt*.8],[et,Xt-.048],[et*.94,Xt-.024],[et*.72,Xt-.008],[et*.36,Xt],[0,Xt+.004]],20,1,Xt);const St=wn.eastTerrace.ring,ut=St[3],Et=St[4],Ct=Et[0]-ut[0],Lt=Et[1]-ut[1],Bt=Math.hypot(Ct,Lt)||1,Ot=Ct/Bt,ne=Lt/Bt,re=-ne,oe=Ot,fe=(_t(ut[0],ut[1])+_t(Et[0],Et[1]))*.5,ie=fe+3.6,$e=[.81,.84,.87,.9,.93,.955,.98];for(let Ge=0;Ge<$e.length;Ge++){const Te=$e[Ge],Ce=ut[0]+Ct*Te+re*1.45,Ue=ut[1]+Lt*Te+oe*1.45,Fe=Gt(Ce,ie+w(e,.05,.28),Ue),mt=w(e,.85,1.55),Jt=w(e,.25,.82),Ie=w(e,-.4,.4),Ye=Gt(Ce+re*mt*.52+Ot*Ie*.5,Fe.y-Jt*.32,Ue+oe*mt*.52+ne*Ie*.5),xe=Gt(Ce+re*mt+Ot*Ie,Math.max(fe+2.65,Fe.y-Jt),Ue+oe*mt+ne*Ie);Co(n,[Fe,Ye,xe],[.016,.01,.005],6,2);for(let De=0;De<18;De++){const ze=.16+.84*(De/17),e0=ze<.5?Fe.clone().lerp(Ye,ze*2):Ye.clone().lerp(xe,(ze-.5)*2),h0=De%2===0?1:-1,u0=Gt(re*w(e,.45,.9)+Ot*h0*w(e,.25,.72),w(e,-.75,.15),oe*w(e,.45,.9)+ne*h0*w(e,.25,.72)),b0=w(e,.12,.19);oo(d,e0,u0,b0,b0*w(e,.24,.34),w(e,-.9,.9),.014,w(e,.34,.68))}}{const Ge=ut[0]+Ct*.68-re*2.8,Te=ut[1]+Lt*.68-oe*2.8;an(n,d,e,Ge,Te,7.6,2.5,.1,.34,.24,5)}const Me=vi.points,Kt=Me[1],We=Me[2],t0=We[0]-Kt[0],Je=We[1]-Kt[1],v0=Math.hypot(t0,Je)||1,ae=t0/v0,ve=Je/v0,Ee=ve,ke=-ae,Le=1.95;for(let Ge=0;Ge<12;Ge++){const Te=zt(.42,.94,Ge/11),Ce=Kt[0]+t0*Te-Ee*.48,Ue=Kt[1]+Je*Te-ke*.48,mt=_t(Ce,Ue)+Le,Jt=w(e,.32,.86),Ie=Gt(Ce+Ee*.26,mt+Jt*.55,Ue+ke*.26);Yt(n,Gt(Ce,mt-.5,Ue),Ie,.022,.01,5);for(let Ye=0;Ye<14;Ye++){const xe=Ye*2.39996+e()*.5,De=Gt(Ce+ae*w(e,-.35,.35)+Ee*w(e,-.05,.42),mt+w(e,-.04,Jt),Ue+ve*w(e,-.35,.35)+ke*w(e,-.05,.42)),ze=Gt(Ee*w(e,.2,.85)+ae*Math.cos(xe)*.55,w(e,.15,.95),ke*w(e,.2,.85)+ve*Math.cos(xe)*.55),e0=Ye===0&&Ge%2===0,h0=w(e,.11,.18);oo(d,De,ze,h0,h0*w(e,.42,.64),w(e,-1,1),.018,e0?w(e,1.08,1.42):w(e,.18,.58))}}}}}function Ip(t,o){const e=new Io;e.name="X3";const n=pp(t),r=new Map;function s(a){let d=r.get(a);return d||(d=new Ke,r.set(a,d)),d}dp(n,s,o),ip(n,s),Ap(n,s);for(const[a,d]of r){if(d.vertexCount===0)continue;const l=new c0(d.build(),a);l.receiveShadow=!0,l.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",l.name="X3-"+(a.name||"mesh"),e.add(l)}return e}function _p(t,o){const e=Ut(2446),n=o(t.bark),r=o(Be({key:"e1-garden",params:{side:jo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),s=vc(e,.65,(c,i,f,v,h)=>Yt(n,c,i,f,v,h),(c,i,f,v,h,x,b)=>{const y=new it(-Math.sin(i),0,Math.cos(i)).multiplyScalar(v*.5),k=c.clone().add(new it(Math.cos(i)*f,h-x,Math.sin(i)*f)),z=c.clone().lerp(k,.48);z.y+=x*.26,r.seed=b,r.quad(D0(c),D0(z.clone().add(y)),D0(k),D0(z.sub(y)))}),{pollardedTree:a,floweringShrub:d,lantern:l}=va.furtherNorthLawn,m=i0(a.s,a.o,z0+1.78);Yt(n,i0(a.s,a.o,z0),m,.21,.16,9);for(let c=0;c<7;c++){const i=i0(a.s+.48*Math.cos(c*2.4),a.o+.46*Math.sin(c*2.4),z0+2.25+e()*.44);Yt(n,m,i,.11,.064,8),s.shrub(i,c,.42,.21)}s.shrub(i0(d.s,d.o,z0),d.s,d.height,d.radius,1.2);for(const c of[-1,1])s.climber(i0(104.2+c*.83,-4.35,z0),i0(104.2+c*.76,-4.38,1.43),i0(104.2+c*1.63,-4.39,1.83),1.25);const g=o(t.ironGreen);Yt(g,i0(l.s,l.o,z0),i0(l.s,l.o,l.height+z0),.048,.033,10),Yt(g,i0(l.s,l.o,l.height+z0),i0(l.s,l.o,l.height+z0+.08),.09,.2,8),Yt(o(t.ceramicWhite),i0(l.s,l.o,l.height+z0+.08),i0(l.s,l.o,l.height+z0+.35),.15,.21,8),Yt(g,i0(l.s,l.o,l.height+z0+.35),i0(l.s,l.o,l.height+z0+.55),.26,.017,8);const u=o(t.timberGreen);for(const c of va.candelabraCacti.items){const i=i0(c.s,c.o,.88);Yt(n,i0(c.s,c.o,-.36),i,c.trunkRadius,c.trunkRadius*.68,9);for(let f=0;f<22;f++){const v=f*2.4,h=(.12+.32*e())*c.spread,x=c.s+Math.cos(v)*h,b=c.o+Math.sin(v)*h*.68,y=i0(x,b,1.5+e()*.61),k=i0(x,b,c.height-.9*e());Yt(u,i,y,.105,.086,6),Yt(u,y,k,.091,.045,6);const z=i0(x+.19*Math.cos(v),b+.19*Math.sin(v),y.y+.35);Yt(u,y,z,.071,.056,6),Yt(u,z,i0(x+.19*Math.cos(v),b+.19*Math.sin(v),k.y-.26),.055,.027,6)}}return s}function Gp(t,o){const e=new Io;e.name="E1";const n=new Map;function r(f){return n.has(f)||n.set(f,new Ke),n.get(f)}function s(f,v,h){const[x,b]=P0(f,v);return[x,h,b]}function a(f,v,h,x,b,y,k,z=k){No(r(f),[s(v,x,k),s(v,b,k),s(h,b,z),s(h,x,z)],0,y)}const d=r(o),l=[[Ua,0],[Ua+.5,-.012],[90.8,-.012],[93.1,z0-.014],[t1,z0-.014]];for(let f=1;f<l.length;f++){const[v,h]=l[f-1],[x,b]=l[f];d.quad(s(v,-6,0),s(v,-5,h),s(x,-5,b),s(x,-6,0)),d.quad(s(v,-5,h),s(v,2,h),s(x,2,b),s(x,-5,b)),d.quad(s(v,2,h),s(v,3,0),s(x,3,0),s(x,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const m=_h();a(m,Ua,b1,-.95,.95,-.4,0),a(m,b1,j1,y1,.95,-.4,0,z0);for(const[f,v]of[b1,la[1],la[0]].entries()){const h=[la[1],la[0],j1][f],x=Ra((v+h)/2,-.4);a(t.stucco,v,h,-.95,y1,-.4,x-.032);const b=f===2?h:h-.085;a(m,v,b,-.95,y1,x-.032,x),b<h&&a(t.junctionStone,b,h,-.95,y1,x-.032,x)}a(m,j1,96.6,-.95,.95,-.4,z0),a(m,94.6,96.6,-2,-.95,-.4,z0),a(m,96.6,t1,-.95,.95,-.4,z0),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,z0);const g=Dc.gardenWall;a(t.stucco,...Da(g.s),-4.76,-4.54,-.4,z0+g.heightStart,z0+g.heightEnd),a(t.stucco,...Da(g.s),-4.23,-4.07,-.4,z0+.15,z0+.38),a(t.stucco,Ua,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Ra(93,.6));for(const f of[83.5,90]){a(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)a(t.timber,f-.45+v*.114,f-.344+v*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const v=g.door.s-.575+f*.048,h=x=>Math.sqrt(Math.max(0,x*x-(v+.024-g.door.s)**2));a(t.painted,v,v+.048,-4.55,-4.46,z0,z0+1.58+h(.58)),Math.abs(v+.024-g.door.s)<.46&&a(t.timberDark,v,v+.047,-4.47,-4.44,z0,z0+1.49+h(.46))}const u=_p(t,r);for(const f of Bi.planters){const[v,h]=f.s;if(v<71||h>t1)continue;const[x,b]=[...f.o].sort((z,S)=>z-S),y=z=>Math.max(Ra(z,x),Ra(z,b),Ra(z,.5))+f.height,k=[v,b1,...la.slice().reverse(),h].filter(z=>z>=v&&z<=h);for(let z=1;z<k.length;z++){const S=k[z-1],p=k[z];a(t.painted,S,p,x,b,-.4,y(S),y(p));const M=Math.min(.055,(b-x)*.2);a(t.soil,S+.025,p-.025,x+M,b-M,-.38,y(S)+.006,y(p)+.006);const P=f.height>.3||f.id==="cervantes-alberto-corner-bed";P&&f.coping!=="brick"&&a(t.foliageCore,S+.008,p-.008,x+.074,b-.074,Math.min(y(S),y(p)),y(S)+.89,y(p)+.89);const A=Math.ceil((p-S)/.5);for(let G=0;G<A;G++){const T=(G+.5)/A,_=S+(p-S)*T,I=i0(_,(x+b)/2,y(S)*(1-T)+y(p)*T);u.shrub(I,_,f.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(b-x)*.4),P?0:1.25)}}f.coping==="brick"&&a(t.terracotta,v,h,x-.015,x+.135,y(v),y(v)+.038)}const c=Dc.seatPillar;a(t.stucco,...Da(c.s),-1.8,-.95,-.4,z0+c.seatHeight),a(t.stucco,...Da(c.s),-1.8,-1.37,z0+c.seatHeight,z0+c.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,z0+c.pillarHeight,z0+c.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,z0+.54,z0+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,z0+.57,z0+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,z0+1.15,z0+1.36);const i=Dc.brickSteps;for(let f=0;f<i.risers;f++){const v=-.95-f*.28,h=z0+i.totalRise*(f+1)/i.risers;a(t.painted,...Da(i.s),v-.28,v,-.4,h-.036);for(let x=0;x<6;x++){const b=i.s[0]+x*.126;a(t.terracotta,b,b+.124,v-.28,v+.015,h-.036,h)}}a(t.terracotta,...Da(i.s),-2.18,-1.79,-.4,z0+i.totalRise);for(const[f,v]of n){const h=new c0(v.build(),f);h.receiveShadow=!0,h.castShadow=f!==o,h.name="E1-"+f.name,e.add(h)}return e.add(Ip(t,o)),e}function Da(t){return[t[0],t[1]]}function Ep({x0:t,x1:o,z0:e,z1:n}){const[r,s]=P0(71.7,-6),[a,d]=P0(123,-6),[l,m]=P0(123,3),[g,u]=P0(71.7,3),c=Math.min(n,Ro.z1),i=new hn([[t,-n],[t,-e],[-118,-e],[a,-d],[r,-s],[g,-u],[l,-m],[-84,-34],[-84,-c],[o,-c],[o,-n]].map(([f,v])=>new q0(f,v)));return new Ld(i).rotateX(-Math.PI/2)}function Tp(t){const o=new Io;o.name="D2";const e=Be({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function r(b){return n.has(b)||n.set(b,new Ke),n.get(b)}function s(b,y,k=Dn(b)){const[z,S]=pa(b,y);return[z,k,S]}const a=[[-70,2],[-2,2],[...jn(...P0(2,-1.03))],[...jn(...P0(2,1.03))],[2,6.49],[44,6.49],[...jn(...Ks(0,-1))],[...jn(...Ks(0,1))],[...jn(...Ks(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[y,k]=a[b-1],[z,S]=a[b];r(e).quadUV(s(y,-2.4),s(z,-2.4),s(z,S),s(y,k),[y,-2.4],[z,-2.4],[z,S],[y,k]),r(t.stucco).quad(s(y,k),s(z,S),s(z,S,0),s(y,k,0))}function d(b,y,k,z,S,p,M){const[P,A]=pa((y+k)/2,(z+S)/2);r(b).obox(P,A,Or.ax,Or.az,k-y,S-z,p,M)}for(let b=-70;b<105;b++){const y=Dn(b);d(t.painted,b,b+1,-2.46,-2.19,0,y+.12),d(t.stucco,b,b+1,-2.65,-2.4,y+.1,y+.42),d(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),y+.4,y+1.96+.05*Math.sin(b))}const l=Ut(2269),m=new Zi(new ks(1,1),t.foliageCore,352),g=new Rd;for(let b=0;b<16;b++){const y=-64+b*11+l()*3,k=6+l()*5;d(t.bark,y-.17,y+.17,-5.78,-5.44,0,k);for(let z=0;z<22;z++){const S=z*2.4,[p,M]=pa(y+Math.min(2.4,z*.23)*Math.sin(S),-5.6+Math.min(2.4,z*.23)*Math.cos(S));g.position.set(p,k-1.6+l()*3.6,M),g.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),g.rotation.set(.22*l(),S,.33*l()),g.updateMatrix(),m.setMatrixAt(b*22+z,g.matrix)}}m.name="D2-west-screen",m.castShadow=m.receiveShadow=!0,o.add(m);for(const[b,y]of[[-160,-24],[50,180]])r(t.lawn).quad(s(b,-35,-.12),s(y,-35,-.12),s(y,48,-.12),s(b,48,-.12));for(const[b,y]of[[-70,-2],[51,105]])r(t.lawn).quad(s(b,2),s(y,2),s(y,6.5),s(b,6.5));for(const b of[-69,103])d(t.lawn,b-1,b+1,2,14,0,.78),d(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const y=Dn(b);if(d(t.painted,b,b+1,6.46,6.58,0,y+.1),b>=3&&b<40){const k=z=>Dn(z)-.23*xo((35.5-z)/16,0,1);No(r(t.lawn),[s(b,6.58,y+.04),s(b+1,6.58,Dn(b+1)+.04),s(b+1,9.1,k(b+1)),s(b,9.1,k(b))],0,0)}}for(const[b,y]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[k]=jn(b,y),z=6.78,S=Dn(k);d(t.stucco,k-.14,k+.14,z-.14,z+.14,S-.04,S+.052);const p=(M,P,A,G)=>d(M,k-P,k+P,z-P,z+P,S+A,S+G);p(t.ironBlack,.1,0,.29),p(t.ironBlack,.049,.27,2.65),p(t.ironBlack,.17,2.65,2.72),p(t.lanternPane,.135,2.72,3.09);for(const M of[-.14,.14])for(const P of[-.14,.14])d(t.ironBlack,k+M-.013,k+M+.013,z+P-.013,z+P+.013,S+2.72,S+3.09);p(t.ironBlack,.2,3.09,3.15),p(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const y=(P,A,G)=>{const[T,_]=P0(P,A*b);return[T,G,_]},k=b<0?-2:2,z=y(2,1.08,.87),S=y(6.4,1.1,.94),p=s(k,6.49,.89),M=s(k,2,.87);if(b>0){const P=y(6.4,2.22,.938);No(r(t.lawn),[z,p,P,S],0,0)}else No(r(t.lawn),[M,z,S,p],0,0)}const[u,c]=kn,i=r(ph());function f(b,y,k=Y2(b,y)){const[z,S]=Ks(b,y);return[z,k,S]}const v=r(t.painted),h=r(il()),x=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<x.length;b++){const y=x[b-1],k=x[b],z=Hr(y),S=Hr(k);if(i.quadUV(f(z,y),f(S,k),f(c,k),f(c,y),[z,y],[S,k],[c,k],[c,y]),k<=3.6){const p=(M,P)=>f(M,P,.88-.001*M);h.quad(p(a1,y),p(a1,k),p(S,k),b===1?p(S,k):p(z,y))}for(const[p,M]of[[z-.1,S-.1],[c,c]]){const P=(A,G)=>f(A,G,.93);v.quad(P(p,y),P(M,k),P(M+.1,k),P(p+.1,y)),v.quad(f(p,y,0),f(M,k,0),P(M,k),P(p,y)),v.quad(P(p+.1,y),P(M+.1,k),f(M+.1,k,0),f(p+.1,y,0)),b===1&&v.quad(f(p,y,0),P(p,y),P(p+.1,y),f(p+.1,y,0)),b===x.length-1&&v.quad(P(M,k),f(M,k,0),f(M+.1,k,0),P(M+.1,k))}}No(r(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),No(r(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(u-.1,5.3,.83),f(u-.1,3.6,.83)],0,0),r(t.stucco).quad(f(u,5.3),f(u,5.3,0),f(c,5.3,0),f(c,5.3)),h.quad(f(0,3.6,.88),f(0,3.6,0),f(u-.1,3.6,0),f(u-.1,3.6,.88)),h.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[b,y]of n){const k=new c0(y.build(),b);k.name="D2-"+b.name,k.receiveShadow=!0,k.castShadow=b!==e&&y!==i,o.add(k)}return o}function jp(t,o,e,n){const r=t.outline,s=r.length;function a(b,y){return r.map(([k,z],S)=>{const p=r[(S+s-1)%s],M=r[(S+1)%s],[P,A]=gn(k-b*Math.sign(M[1]-p[1]),z+b*Math.sign(M[0]-p[0]));return[P,y,A]})}const d=t.height,l=t.wall,m=d-.052,g=a(.012,0),u=a(.012,d-.04),c=a(0,d-.04),i=a(0,d),f=a(l,d),v=a(l,m);function h(b,y,k){for(let z=0;z<s;z++){const S=(z+1)%s;b.quad(y[z],k[z],k[S],y[S])}}h(o,g,u),h(e,u,c),h(e,c,i),h(e,i,f),h(o,f,v);function x(b,y,k){const z=y.map(S=>b.vertex(S,[0,k,0],S[0],S[2]));for(const[S,p,M]of Xn.triangulateShape(y.map(([P,,A])=>new q0(P,A)),[]))b.tri(z[S],z[k>0?M:p],z[k>0?p:M])}return x(n,v,1),x(o,g,-1),m}function Dp(t,o,e,n){const{width:r,bottom:s,height:a,projection:d,bars:l,mid:m,frame:g}=t;function u(v,h,x,b,y,k,z){const S=(p,M)=>{const[P,A]=pt(g,m+p,-M);return[P,z,A]};No(v,[S(h,y),S(h,b),S(x,b),S(x,y)],z-k)}const c=r/2,i=d,f=s+a;u(n,-c-.07,c+.07,0,i+.035,s-.055,s),u(o,-c,c,0,.038,s,f);for(const v of[-c,0,c])u(o,v-.025,v+.025,.038,.073,s,f);for(let v=s+.045;v<f-.05;v+=.088)for(const h of[-1,1]){const x=h*c/2;u(o,x-c/2+.028,x+c/2-.028,.038,.06,v,v+.078)}for(let v=0;v<l;v++){const h=-c+v*r/(l-1);u(e,h-.012,h+.012,i-.012,i+.012,s,f)}for(const v of[-1,1]){const h=v*c;u(e,h-.012,h+.012,i/2-.012,i/2+.012,s,f);for(const x of[s+.04,s+.48,f-.1])u(e,h-.016,h+.016,.065,i-.012,x,x+.03)}for(const v of[s+.04,s+.48,f-.1])u(e,-c-.025,c+.025,i+.012,i+.04,v,v+.03)}function qp(t,o){const e=new Io;e.name="MP2";const n=new Map;function r(g){return n.has(g)||n.set(g,new Ke),n.get(g)}const s=new Ke,a=r("bark");function d(g,u,c,i,f,v,h){const x=new it(Math.cos(u),0,Math.sin(u)),b=new it(-x.z,0,x.x);s.seed=h;const y=(k,z)=>D0(g.clone().addScaledVector(x,c*k).addScaledVector(b,i*z).add(new it(0,f*k-v*k*k-.26*i*Math.abs(z),0)));for(const k of[-1,1])s.quad(y(0,0),y(.48,0),y(.48,k),y(0,k*.03)),s.quad(y(.48,0),y(1,0),y(1,k*.035),y(.48,k))}for(const g of z3){const u=jp(g,r("stucco"),r("coping"),r("soilMound")),c=g.planting;for(let i=0,f=c.along[0];f<=c.along[1]+1e-6;f+=c.spacing,i++){const v=Ut(dn(g.id+"-"+i)),[h,x]=gn(f,c.across),b=new it(h,u-.009,x);if(c.kind==="mixed"&&i%2)for(let y=0;y<30;y++)d(b,y*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const y=vc(v,o,(z,S,p,M,P)=>Yt(a,z,S,p,M,P),d),k=c.scale*(g.id==="south-lane-right-far-bed"&&i===0?.42:.68);y.shrub(b,v()*6.28,c.scale*c.heightScale*(.93+.16*v()),k)}}}for(const g of O2)Dp(g,r("timberDark"),r("ironBlack"),r("terracotta"));const l=Be({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=jo;function m(g,u,c){const i=new c0(u.build(),c);i.name="MP2-"+g,i.castShadow=i.receiveShadow=!0,e.add(i)}m("leaves",s,l);for(const[g,u]of n)m(g,u,t[g]);return e.userData.dispose=()=>{e.removeFromParent();for(const g of e.children)g instanceof c0&&g.geometry.dispose();l.dispose()},e}const Eh=t=>{const o=vd.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},ll=t=>{const o=Eh(t),e=o.outline;return o.hard?e:wd(e,!0,o.corners??.3,o.corners??.3)},d2=t=>[...t,t[0]],Mc=Eh("middle-pool-north-path"),hl=Mc.lines.map(t=>E2(t)),dl=Mc.width/2,Wp=gd(hl.map(t=>T2(t,dl)),Mc.joins,.2),Lp=wi.difference([d2(ll("middle-pool-north-lawn"))],[d2(al)]).map(t=>t.map(o=>o.slice(0,-1))),Rp=ll("middle-pool-north-garden"),Cp=ll("middle-pool-north-front-patio"),Fp=(t,o)=>hl.some(e=>gs(t,o,e)<dl-.12),ra=H1.terraces.find(t=>t.id==="middle-pool-north-terrace"),js={ring:ra.outline,level:ra.rise,wall:ra.outline.slice(0,ra.planting.edges.length+1),wallHeight:ra.face.height,wallThickness:ra.face.thickness};function Np(t,o,e){const n=[];let r=0;return t.forEach((s,a)=>{a&&(r+=Math.hypot(s[0]-t[a-1][0],s[1]-t[a-1][1])),r>=o&&r<=e&&n.push(s)}),n}function Th(t,o){const e=Wr(t,o),n=Wr(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const Vp=Mc.edges.filter(t=>t.kind==="hedge").map(t=>({line:Th(Np(hl[t.line],t.span[0],t.span[1]),dl+t.width/2),height:t.height,depth:t.width})),Bp={line:Th(js.wall,ra.planting.inset),height:js.wallHeight+.45,depth:.8},$p=[...Vp,Bp].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),r=t.filter((s,a)=>a%n===0||a===t.length-1);return r.slice(1).map((s,a)=>{const d=r[a],l=Math.hypot(s[0]-d[0],s[1]-d[1]),m=(s[0]-d[0])/l*.15,g=(s[1]-d[1])/l*.15,u=a===0?0:1,c=a===r.length-2?0:1;return{from:[d[0]-m*u,d[1]-g*u],to:[s[0]+m*c,s[1]+g*c],height:o,depth:e}})}),kc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function zc(t){const[[o,e],[n,r]]=t.front,s=Math.hypot(n-o,r-e),a=(n-o)/s,d=(r-e)/s,l="mirror"in t&&t.mirror?-1:1;return([m,g])=>[o+a*m-d*g*l,e+d*m+a*g*l]}const Up=[...$p,...kc.sides.flatMap(t=>{const o=zc(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],Op=kc.sides.flatMap(t=>{const o=zc(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),Hp=kc.sides.flatMap(t=>{const o=zc(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function Yp(t){const o=new Io;o.name="MP1-patios";const e=new Ke,n=new Ke,r=new Ke,s=new Ke,a=new Ke,d=new Ke,l=new Ke,m=new Ke;for(const[b,...y]of Lp)r.horizontal(b,.012,!0,void 0,y);r.horizontal(Rp,.012),e.horizontal(Cp,.022);for(const[b,...y]of Wp)n.horizontal(b,.022,!0,void 0,y);s.horizontal(js.ring,js.level),js.ring.forEach(([b,y],k)=>{const[z,S]=js.ring[(k+1)%js.ring.length],p=js.level;a.quad([b,0,y],[b,p,y],[z,p,S],[z,0,S]),a.quad([z,0,S],[z,p,S],[b,p,y],[b,0,y])});const g=js.wall,u=Wr(g,js.wallThickness),c=Wr(g,-js.wallThickness),i=u[2][1]<c[2][1]?u:c;za(a,g.map((b,y)=>({left:i===u?i[y]:b,right:i===u?b:i[y],base:0,top:js.wallHeight})));for(const b of kc.sides){const y=zc(b),k=b.level;for(const z of b.patios){const S=z.ring.map(y);(z.paving==="stone"?n:e).horizontal(S,k),k>.1&&S.forEach(([p,M],P)=>{const[A,G]=S[(P+1)%S.length];a.quad([p,0,M],[p,k,M],[A,k,G],[A,0,G]),a.quad([A,0,G],[A,k,G],[p,k,M],[p,0,M])})}for(const z of b.lawns)r.horizontal(z.map(y),k-.008);"path"in b&&n.horizontal(T2(E2(b.path),b.pathWidth/2),k+.004);for(const z of b.walls){const S=z.points.map(y),p=z.thickness/2;za(a,S.map(([M,P],A)=>{const[G,T]=S[Math.max(0,A-1)],[_,I]=S[Math.min(S.length-1,A+1)],E=Math.hypot(_-G,I-T),D=-(I-T)/E*p,R=(_-G)/E*p;return{left:[M-D,P-R],right:[M+D,P+R],base:0,top:z.height}}))}for(const z of b.furniture){const[S,p]=y(z.at),[M,P]=y([z.at[0]+1,z.at[1]]);f(z,S,k,p,Math.atan2(P-p,M-S)+(z.turn??0))}}function f(b,y,k,z,S){const p=Math.cos(S),M=Math.sin(S),P=(T,_)=>[y+p*T-M*_,z+M*T+p*_],A=(T,_,I)=>{const[E,D]=P(T,_);return new it(E,k+I,D)},G=(T,_,I,E,D,R,j,q=0)=>T.obox(...P(_,I),Math.cos(S+q),Math.sin(S+q),E,D,k+R,k+j);if(b.kind==="table"){G(m,0,0,1.3,.8,.71,.745);for(const _ of[-.57,.57])for(const I of[-.33,.33])G(l,_,I,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,b.chairs).forEach(([_,I,E])=>{const D=Math.cos(E);G(m,_,I,.45,.42,.42,.45);for(const R of[-.21,.21])G(l,_+R,I+.19*D,.035,.035,0,.42),G(l,_+R,I-.2*D,.035,.035,0,.88),G(l,_+R,I,.045,.42,.62,.65);for(const R of[.58,.7,.8])G(m,_,I-.2*D,.4,.022,R,R+.075)})}else if(b.kind==="recliner"){d.seed=.3;const T=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let _=1;_<T.length;_++){const[I,E]=T[_-1],[D,R]=T[_],j=[A(I,-.24,E),A(I,.24,E),A(D,.24,R),A(D,-.24,R)].map(q=>[q.x,q.y,q.z]);d.quad(j[0],j[1],j[2],j[3]),d.quad(j[3],j[2],j[1],j[0]);for(const q of[-.26,.26])Yt(l,A(I,q,E),A(D,q,R),.014)}for(const _ of[-.28,.28])Yt(l,A(-.42,_,.01),A(.3,_,.62),.014),Yt(l,A(.4,_,.01),A(-.4,_,.62),.014),Yt(l,A(-.42,_,.63),A(.32,_,.63),.02)}else if(b.kind==="covered"){const[T,_,I]=b.size,E=d;E.seed=b.color==="green"?2:.3;const D=(q,C)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([F,N])=>{const $=A(F*T*q/2,N*_*q/2,C);return[$.x,$.y,$.z]}),R=[D(.97,.02),D(1.03,I*.45),D(1,I-.04),D(.9,I)],j=q=>{E.quad(q[0],q[1],q[2],q[3]),E.quad(q[3],q[2],q[1],q[0])};for(let q=1;q<R.length;q++)for(let C=0;C<4;C++)j([R[q-1][C],R[q-1][(C+1)%4],R[q][(C+1)%4],R[q][C]]);j(R[3])}else if(b.kind==="mat")for(let T=0;T<12;T++)d.seed=T%2?1:0,G(d,-.55+T*.1,0,.1,.85,.004,.016);else if(b.kind==="light")G(l,0,0,.11,.11,0,.3),G(a,0,0,.13,.13,.3,.44),G(l,0,0,.17,.17,.44,.475);else if(b.kind==="meter-box")G(a,0,0,.95,.42,0,.98),G(e,0,0,1.05,.52,.98,1.03),G(l,0,.215,.4,.012,.5,.72);else if(b.kind==="parasol"){d.seed=b.color==="orange"?3:b.color==="dark"?0:b.color==="cream"?.7:1;const T=8,_=2.62;G(l,0,0,.42,.42,0,.07),Yt(m,A(0,0,.05),A(0,0,_+.06),.021);const I=(D,R)=>Array.from({length:T+1},(j,q)=>{const C=A(Math.cos(q*2*Math.PI/T)*D,Math.sin(q*2*Math.PI/T)*D,R);return[C.x,C.y,C.z]}),E=b.closed?[I(.03,_),I(.1,2.2),I(.14,1.45),I(.07,1.3)]:[I(.03,_),I(1.4,2.12),I(1.4,1.98)];for(let D=1;D<E.length;D++)for(let R=0;R<T;R++){const[j,q,C,F]=[E[D-1][R],E[D-1][R+1],E[D][R+1],E[D][R]];d.quad(j,q,C,F),d.quad(F,C,q,j)}if(!b.closed)for(let D=0;D<T;D++){const[R,j,q]=E[1][D];Yt(m,A(0,0,1.95),new it(R,j-.02,q).lerp(A(0,0,_-.04),.45),.009)}}}const v=Be({key:"patio-stone",surface:`${pc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),h=Be({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),x=(b,y,k,z=!0)=>{if(!y.idx.length)return;const S=new c0(y.build(),k);S.name="MP1-patio-"+b,S.castShadow=z,S.receiveShadow=!0,o.add(S)};return x("tiles",e,t.terracotta,!1),x("stone",n,v,!1),x("lawns",r,t.lawn,!1),x("walls",a,t.painted),x("soil",s,il(),!1),x("cloth",d,h),x("frames",l,t.lounger),x("wood",m,t.timber),o}const Xp="6265801UF1366N_part5",Zp=.515,Kp=.17,Jp=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Qp=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],tu={u:[.35,1.85],top:7.5,over:{y:6}},eu={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},ou=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Ys={building:Xp,patio:Zp,recess:Kp,fronts:Jp,steps:Qp,corner:tu,balcony:eu,vines:ou},su=Ys.fronts,nu=xn.find(t=>t.id===Ys.building).ring,nc=t=>nu[t];function A1([t,o]){const[e,n]=nc(t),[r,s]=nc(o),a=Math.hypot(r-e,s-n),d=(r-e)/a,l=(s-n)/a,m=t<o?1:-1;return{len:a,at:(g,u,c)=>[e+d*g+l*m*c,u,n+l*g-d*m*c]}}const br=(t,o,e)=>{const[n,r]=nc(o),[s,a]=nc(e),d=(s-n)**2+(a-r)**2,l=((t[0]-n)*(s-n)+(t[1]-r)*(a-r))/d;return l>-.02&&l<1.02&&Math.hypot(t[0]-n-l*(s-n),t[1]-r-l*(a-r))<.06},au=[...Ys.fronts,...Ys.steps].map(t=>t.corners),ru=[[44,45],[53,55]];function jh(t,o){const e=n=>br(t,n[0],n[1])&&br(o,n[0],n[1]);return au.some(e)?"traced":ru.some(e)||br(t,54,52)&&!br(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const cu=Ys.vines.map(t=>{const o=A1(t.corners),[e,,n]=o.at(0,0,0),[r,,s]=o.at(0,0,1);return{...t,path:t.path.map(([a,d])=>o.at(a,d,.06)),out:[r-e,s-n]}});function iu([t,o,,e],n,r=0){const a=(t+o)/2,d=(o-t)/2;return Array.from({length:15},(l,m)=>{const g=1-2*m/14;return[a+(d-r)*g,e-r-n*g*g]})}function lu(t){var S;const o=new Io;o.name="MP1-west-fronts";const e=new Ke,n=new Ke,r=new Ke,s=new Ke,a=new Ke,d=new Ke,l=new Ke,m=new Ke,g=new Ke,u=(p,M,P,A,G,T,_,I)=>{const[E,,D]=M.at((P+A)/2,0,(G+T)/2),[R,,j]=M.at(0,0,0),[q,,C]=M.at(1,0,0);p.obox(E,D,q-R,C-j,A-P,Math.abs(T-G),_,I);const F=[[P,G],[A,G],[A,T],[P,T]].map(([H,dt])=>M.at(H,_,dt)),[N,$,,V]=F;($[2]-N[2])*(V[0]-N[0])-($[0]-N[0])*(V[2]-N[2])<0||F.reverse(),p.quad(F[0],F[1],F[2],F[3])},c=(p,M,P,A,G=[])=>{const T=[P,...G].flat(),_=j=>j.map(([q,C])=>new q0(q,C)),I=M.at(0,0,0),E=M.at(0,0,1),D=[E[0]-I[0],0,E[2]-I[2]],R=T.map(([j,q])=>p.vertex(M.at(j,q,A),D,j,q));for(const[j,q,C]of Xn.triangulateShape(_(P),G.map(_))){const[F,N,$]=[j,q,C].map(Y=>new it(...M.at(T[Y][0],T[Y][1],A))),V=N.sub(F).cross($.sub(F)).dot(new it(...D))>0;p.tri(R[j],R[V?q:C],R[V?C:q])}},i=(p,M,P)=>{for(let A=1;A<M.length;A++)p.quad(M[A-1],M[A],P[A],P[A-1]),p.quad(P[A-1],P[A],M[A],M[A-1])},f=p=>{const[M,P,A]=p.opening;return[[M,A],[P,A],...iu(p.opening,p.sag)]},v=(p,M,P)=>{const[A,G,T,_]=M.opening,I=(A+G)/2,E=(G-A)/2,D=q=>_-M.sag*((q-I)/E)**2;if(c(s,p,f(M),-P+.005),M.kind==="window"){for(const q of[A,G-.045])u(r,p,q,q+.045,-P,-P+.05,T,D(q+.02));u(r,p,A,G,-P,-P+.05,T,T+.05),u(r,p,A,G,-P,-P+.05,_-M.sag-.02,_-.01),u(l,p,A-.03,G+.03,-P,.03,T-.045,T);return}const R=M.leaves??2,j=(G-A)/R;for(let q=0;q<R;q++){if(M.ajar&&q>0&&q<R-1||M.ajar&&R===2&&q===0)continue;const C=A+q*j+.008,F=C+j-.016,N=-P+.02,$=.04,V=Math.min(D(C),D(F));for(const yt of[C,F-.06])u(r,p,yt,yt+.06,N,N+$,T+.01,Math.min(D(yt),D(yt+.06)));const Y=Array.from({length:7},(yt,qt)=>C+(F-C)*qt/6);c(r,p,[[C,V-.1],[F,V-.1],...Y.slice().reverse().map(yt=>[yt,D(yt)])],N+$);const H=V-T,dt=H>1.6?[.01,H*.42,H-.12]:[.01,H*.5,H-.12];for(const yt of dt)u(r,p,C,F,N,N+$,T+yt,T+yt+.08);for(let yt=T+.12;yt<V-.1;yt+=.055)u(r,p,C+.05,F-.05,N+.004,N+$-.01,yt,yt+.037)}},h=(p,M,P,A)=>{const G=(T,_,I)=>Array.from({length:17},(E,D)=>{const R=2*D/16-1;return p.at((M[0]+M[1])/2+R*((M[1]-M[0])/2+I),P+T+A*(1-R*R),_)});for(const[T,_,I]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])i(n,G(T,I,I),G(_,I,I)),i(n,G(T,0,I),G(T,I,I)),i(n,G(_,0,I),G(_,I,I))},x=(p,M,P,A)=>{const G=(_,I,E)=>new it(...p.at(_,E,I));u(n,p,M[0],M[1],0,A+.03,P[0]-.09,P[0]),u(l,p,M[0]-.01,M[1]+.01,0,A+.04,P[0],P[0]+.02);for(const _ of[P[0]+.08,P[1]]){Yt(a,G(M[0],A,_),G(M[1],A,_),.011);for(const I of M)Yt(a,G(I,0,_),G(I,A,_),.011)}const T=Math.round((M[1]-M[0])/.1);for(let _=0;_<=T;_++){const I=M[0]+(M[1]-M[0])*_/T;Yt(a,G(I,A,P[0]+.02),G(I,A,P[1]),.007)}},b=(p,M,P)=>{u(n,p,M-.055,M+.055,0,.03,P-.05,P+.42),u(g,p,M-.06,M+.06,.06,.18,P+.04,P+.28);for(const A of[-.065,.05])for(const G of[.055,.17])u(n,p,M+A,M+A+.015,G,G+.015,P+.02,P+.3);u(n,p,M-.08,M+.08,.03,.2,P+.28,P+.32),u(n,p,M-.045,M+.045,.07,.165,P+.32,P+.38),u(n,p,M-.075,M+.075,.03,.195,P,P+.035)};for(const p of su){const M=A1(p.corners),P=p.from??0,A=(S=p.panels)==null?void 0:S[0],G=_=>A&&_.opening[3]<A.y[1]?A.out:0,T=p.openings.filter(_=>!G(_));if(e.seed=.4,c(e,M,[[P,-.02],[M.len,-.02],[M.len,p.top],[P,p.top]],0,T.map(f)),u(e,M,P,M.len,-.28,-.005,Math.max(5.6,...p.openings.map(_=>_.opening[3]+.04)),p.top-.001),A){const _=p.openings.filter(D=>G(D)>0),[I,E]=A.u;c(e,M,[[I,A.y[0]],[E,A.y[0]],[E,A.y[1]],[I,A.y[1]]],A.out,_.map(f)),i(e,[M.at(E,A.y[0],0),M.at(E,A.y[1],0),M.at(I,A.y[1],0),M.at(I,A.y[0],0)],[M.at(E,A.y[0],A.out),M.at(E,A.y[1],A.out),M.at(I,A.y[1],A.out),M.at(I,A.y[0],A.out)]);for(const D of A.bands)u(n,M,I,E+.05,0,A.out+.05,D,D+.05),u(n,M,I,E+.03,0,A.out+.025,D-.035,D)}for(const _ of p.openings){const I=G(_),E=Ys.recess,D=[...f(_),f(_)[0]],R=I?I-.012:E;i(e,D.map(([j,q])=>M.at(j,q,I)),D.map(([j,q])=>M.at(j,q,I-R))),v({len:M.len,at:(j,q,C)=>M.at(j,q,C+I)},_,R)}if(p.windowHood){const{u:[_,I],y:E,cornice:D,top:R}=p.windowHood,j=p.openings[0].opening;for(const[F,N]of[[_,j[0]-.03],[j[1]+.03,I]])u(n,M,F,N,0,.06,E[0],E[1]);u(n,M,_,I,0,.06,j[3]+.05,E[1]),u(n,M,_-.04,I+.04,0,.1,E[1],E[1]+.05),u(n,M,_-.03,I+.03,0,.05,E[1]+.05,D),u(n,M,_-.17,I+.17,0,.22,D,D+.05);const q=(F,N)=>M.at(F,D+.05,N),C=(F,N)=>M.at(F,R,N);i(n,[q(_-.13,0),q(_-.13,.18),q(I+.13,.18),q(I+.13,0)],[C(_,0),C(_,.05),C(I,.05),C(I,0)]),u(n,M,_-.02,I+.02,0,.08,R,R+.04)}if(p.awning){const{u:[_,I],y:E,drop:D,out:R}=p.awning,j=(A==null?void 0:A.out)??0;u(n,M,_,I,j,j+.12,E-.02,E+.08);const q=(F,N,$)=>M.at(F,$,N);i(m,[q(_,j+.04,E),q(I,j+.04,E)],[q(_,j+R,E-D*.5),q(I,j+R,E-D*.5)]);const C=Array.from({length:57},(F,N)=>_+(I-_)*N/56);i(m,C.map(F=>q(F,j+R,E-D*.5)),C.map((F,N)=>q(F,j+R,E-D*.82-.07*Math.abs(Math.sin(N*Math.PI/8)))))}if(p.column){const{u:_,y:[I,E]}=p.column,D=R=>new it(...M.at(_,R,.02));Yt(n,D(I),D(E-.1),.085,.075,14);for(const[R,j]of[[0,.1],[E-I-.16,.095],[E-I-.08,.115]])Yt(n,D(I+R),D(I+R+.05),j,j,14)}p.sill&&u(l,M,p.sill.u[0],p.sill.u[1],-.1,.05,p.sill.y-.05,p.sill.y);for(const _ of p.doorHoods??[]){h(M,_.u,_.y,_.rise);const I=p.openings[p.openings.length-1].opening;for(const[E,D]of[[_.u[0]+.06,I[0]-.04],[I[1]+.04,_.u[1]-.06]])u(n,M,E,D,0,.045,Ys.patio,_.y+.02)}for(const _ of p.railings??[])x(M,_.u,_.y,_.out);if(p.cornice){const{u:[_,I],y:E,out:D}=p.cornice;for(const[R,j]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])u(n,M,_,I,0,D+j-.06,E+R,E+R+.06)}for(const[_,I]of p.lanterns??[])b({len:M.len,at:(E,D,R)=>M.at(E,D,R+((A==null?void 0:A.out)??0))},_,I)}for(const p of Ys.steps){const M=A1(p.corners);c(e,M,[[0,-.02],[M.len,-.02],[M.len,p.top],[0,p.top]],0);const P=p.corners[0]===50?[0,2.6]:p.corners[0]===48?[-1.9,M.len]:[0,1.2];u(e,M,P[0],P[1],-.26,-.002,5.6,p.top-.002)}{const{u:[p,M],top:P,over:A}=Ys.corner,G=A1([54,52]);u(e,G,p,M,-2.1,-.004,-.02,P-.002),u(e,G,p,M,-4.2,-2.1,A.y,P-.002)}{const p=Ys.balcony,M=A1(p.corners),[P,A]=p.u,G=(V,Y,H)=>new it(...M.at(V,Y,H)),T=-.68;u(n,M,P,A,T,p.out+.06,p.deck[0],p.deck[1]),u(n,M,P-.02,A+.02,.02,p.out+.1,p.deck[1]-.06,p.deck[1]-.005);for(const V of p.posts)u(r,M,V-.05,V+.05,p.out-.1,p.out,p.deck[1],p.beam),u(r,M,V-.18,V+.18,p.out-.095,p.out-.005,p.beam-.09,p.beam),u(r,M,V-.11,V+.11,p.out-.095,p.out-.005,p.beam-.17,p.beam-.09);u(r,M,P-.05,A+.05,p.out-.12,p.out+.02,p.beam,p.beam+.13),u(r,M,P,A,p.out-.09,p.out-.01,p.rail-.06,p.rail),u(r,M,P,A,p.out-.08,p.out-.02,p.deck[1]+.07,p.deck[1]+.12);for(let V=P+.13;V<A-.05;V+=.135)u(r,M,V-.02,V+.02,p.out-.07,p.out-.03,p.deck[1]+.1,p.rail-.04);for(const V of[P+.03,A-.03]){u(r,M,V-.03,V+.03,0,p.out-.05,p.rail-.06,p.rail),u(r,M,V-.05,V+.05,T,p.out,p.beam,p.beam+.13);for(let Y=.1;Y<p.out-.12;Y+=.135)u(r,M,V-.02,V+.02,Y,Y+.04,p.deck[1],p.rail-.04)}for(const V of p.braces)Yt(r,G(V,p.braceFoot,T+.03),G(V,p.deck[0]+.02,.1),.05,.05,6);const _=p.roof,[I,E]=_.u,[D,R]=_.eave,j=T-.02,q=Math.hypot(D-j,_.ridge-R),C=(V,Y,H)=>M.at(V,H,Y),F=.21,N=Math.round((E-I)/F),$=7;for(let V=0;V<N;V++){const Y=I+(V+.5)*(E-I)/N;for(let H=0;H<$;H++){const dt=H/$,yt=(H+1.12)/$,qt=(Pt,At)=>G(Y,R+(_.ridge-R)*Pt+At,D+(j-D)*Pt);d.seed=(V*7+H*13)%17/17,Yt(d,qt(dt,.05),qt(Math.min(1,yt),.02),.088,.07,10)}}d.quadUV(C(I,D,R),C(E,D,R),C(E,j,_.ridge),C(I,j,_.ridge),[0,0],[E-I,0],[E-I,q],[0,q]),d.quadUV(C(E,D,R),C(I,D,R),C(I,j,_.ridge),C(E,j,_.ridge),[0,0],[E-I,0],[E-I,q],[0,q]),i(n,[C(I,D-.04,R-.03),C(E,D-.04,R-.03)],[C(I,T,p.beam+.1),C(E,T,p.beam+.1)]),u(n,M,I,E,D-.08,D-.02,R-.09,R);for(const V of[I,E])i(n,[C(V,D-.02,R-.09),C(V,j,R-.09)],[C(V,D-.02,R),C(V,j,_.ridge)]);Yt(d,G(I,_.ridge+.03,j+.04),G(E,_.ridge+.03,j+.04),.1,.1,10)}const y=Be({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});y.side=jo;const k=Be({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),z=(p,M,P,A=!0)=>{if(!M.idx.length)return;const G=new c0(M.build(),P);G.name="MP1-west-"+p,G.castShadow=A,G.receiveShadow=!0,o.add(G)};return z("walls",e,t.stucco),z("mouldings",n,t.painted),z("shutters",r,t.timber),z("glass",s,t.glass,!1),z("iron",a,t.ironBlack),z("tiles",d,k),z("sills",l,t.terracotta),z("awning",m,y),z("lanterns",g,t.glass,!1),o}const f2=new it,p2=new it,u2=new it;function $n(t,o,e,n){const r=(a,d)=>d.set(t.pos[a*3],t.pos[a*3+1],t.pos[a*3+2]),s=r(o,new it);r(e,f2).sub(s),r(n,p2).sub(s),u2.set(t.nor[o*3]+t.nor[e*3]+t.nor[n*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[n*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[n*3+2]),f2.cross(p2).dot(u2)<0?t.tri(o,n,e):t.tri(o,e,n)}function yr(t,[o,e],n,r,s=14,a=0,d=Math.PI*2){const l=t.vertexCount;let m=0;r.forEach(([u,c],i)=>{const[f,v]=r[Math.max(0,i-1)],[h,x]=r[Math.min(r.length-1,i+1)],b=Math.hypot(h-f,x-v)||1,y=(x-v)/b,k=-(h-f)/b;i&&(m+=Math.hypot(u-f,c-v));for(let z=0;z<=s;z++){const S=a+(d-a)*z/s;t.vertex([o+Math.cos(S)*u,n+c,e+Math.sin(S)*u],[Math.cos(S)*y,k,Math.sin(S)*y],(u||.01)*S,m)}});const g=s+1;for(let u=1;u<r.length;u++)for(let c=0;c<s;c++){const i=l+(u-1)*g+c,f=l+u*g+c;r[u-1][0]>0&&$n(t,i,i+1,f),r[u][0]>0&&$n(t,i+1,f+1,f)}}function m2(t,o,e,n,r,s){const d=[0,1,2,3].map(i=>{const f=i*Math.PI/6;return[.03-Math.cos(f)*.03,r-.03+Math.sin(f)*.03]}),l=[[0,n],...d,...d.map(([i,f])=>[e-i,f]).reverse(),[e,n]],m=o.slice(1).map((i,f)=>{const v=o[f],h=Math.hypot(i[0]-v[0],i[1]-v[1]);return[(i[0]-v[0])/h,(i[1]-v[1])/h]}),g=([i,f])=>[-f*s,i*s];let u=0;const c=[];m.forEach((i,f)=>{const v=Math.hypot(o[f+1][0]-o[f][0],o[f+1][1]-o[f][1]),h=[f,f+1].map((x,b)=>{const y=b?m[f+1]:m[f-1],k=g(i),z=y?g(y):k,S=y&&i[0]*y[0]+i[1]*y[1]>.8,p=[k[0]+z[0],k[1]+z[1]],M=2/Math.max(p[0]**2+p[1]**2,.8),P=[p[0]*M,p[1]*M],A=Math.hypot(...p),G=S?[p[0]/A,p[1]/A]:k;return l.map(([T,_],I)=>{const[E,D]=l[Math.max(0,I-1)],[R,j]=l[Math.min(l.length-1,I+1)],q=Math.hypot(R-E,j-D),C=-(j-D)/q,F=(R-E)/q,N=[o[x][0]+P[0]*T,_,o[x][1]+P[1]*T];return{at:N,id:t.vertex(N,[G[0]*C,F,G[1]*C],u+b*v,_)}})});f||c.push(h[0].map(x=>x.at)),f===m.length-1&&c.push(h[1].map(x=>x.at));for(let x=1;x<l.length;x++){const[b,y,k,z]=[h[0][x-1].id,h[1][x-1].id,h[1][x].id,h[0][x].id];$n(t,b,y,k),$n(t,b,k,z)}u+=v}),c.forEach((i,f)=>{const v=f?m[m.length-1]:[-m[0][0],-m[0][1]],h=i.map(x=>t.vertex(x,[v[0],0,v[1]],0,x[1]));for(let x=1;x<h.length-1;x++)$n(t,h[0],h[x],h[x+1])})}function hu(t,o,e,n){const r=o.reduce((u,c)=>u+c[0],0)/o.length,s=o.reduce((u,c)=>u+c[1],0)/o.length,a=[[0,e,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],d=t.vertexCount;for(const[u,c,i]of a)o.forEach(([f,v],h)=>{const[x,b]=o[(h+o.length-1)%o.length],[y,k]=o[(h+1)%o.length];let z=k-b,S=-(y-x);const p=Math.hypot(z,S);z*(f-r)+S*(v-s)<0&&(z=-z,S=-S);const M=Math.sqrt(1-i*i);t.vertex([f-z/p*u,c,v-S/p*u],[z/p*M,i,S/p*M],h*.03,c)});const l=o.length;for(let u=1;u<a.length;u++)for(let c=0;c<l;c++){const i=(c+1)%l,f=d+(u-1)*l,v=d+u*l;$n(t,f+c,f+i,v+c),$n(t,f+i,v+i,v+c)}const m=t.vertex([r,n,s],[0,1,0],0,0),g=d+(a.length-1)*l;for(let u=0;u<l;u++)$n(t,m,g+u,g+(u+1)%l)}function ho(t,o,e,n,r,s,a,d){t.obox(...pt(o,(e+n)/2,(r+s)/2),o.ax,o.az,n-e,s-r,a,d)}function zs(t,o,e,n,r,s=0){const a=e/2+s,d=o+n+s,l=(a*a+r*r)/(2*r),m=Math.asin(a/l);return[[t-a,o],...Array.from({length:15},(g,u)=>{const c=-m+2*m*u/14;return[t+Math.sin(c)*l,d-l+Math.cos(c)*l]}),[t+a,o]]}function du(t,o,e,n,r){const s=e/2,a=(s*s+n*n)/(2*n),d=Math.asin(s/a),l=m=>Array.from({length:17},(g,u)=>{const c=-d+2*d*u/16;return[t+Math.sin(c)*m,o-a+Math.cos(c)*m]});return[...l(a),...l(a+r).reverse()]}function _r(t,o,e,n,r,s,a,d){const m=[[r,r+.1],...d?[[d-.045,d+.045]]:[],[s-.06,s]];for(const[u,c]of[[e,e+.055],[n-.055,n]])ho(t,o,u,c,a,a+.035,r,s);for(const[u,c]of m)ho(t,o,e+.055,n-.055,a+.003,a+.035,u,c);const g=(u,c,i)=>{const[f,v]=pt(o,u,c);return[f,i,v]};for(let u=1;u<m.length;u++){const c=m[u-1][1],i=m[u][0],f=Math.round((i-c)/.046),v=(i-c)/f;for(let h=0;h<f;h++){const x=c+h*v,b=e+.055,y=n-.055;t.quad(g(y,a+.006,x),g(b,a+.006,x),g(b,a+.03,x+v*1.05),g(y,a+.03,x+v*1.05)),t.quad(g(y,a+.016,x-.011),g(b,a+.016,x-.011),g(b,a+.006,x),g(y,a+.006,x))}}}function fu(t,o,e,n){const{frame:r,width:s,depth:a}=P5,d=yo+2.72,l=.27,m=z=>6.09+.56*z,g=(z,S,p,M)=>[[z,p],[S,p],[S,M],[z,M]],u=(z,S,p)=>{const[M,P]=pt(r,z,S);return[M,p,P]};function c(z,S,p,M,P,A){const _=Array.from({length:z},(E,D)=>s*(D+.5)/z),I=_.map(E=>zs(E,P,.91,A,.14));eo(t,r,S,S+.26,g(0,s,p,M),I);for(const E of _){eo(o,r,S+.14,S+.19,zs(E,P,.91,A,.14,.01));for(const[D,R]of[[E-.91/2,E-.005],[E+.005,E+.91/2]])_r(o,r,D,R,P+.01,P+A-.14,S+.1,P+A*.52)}}c(2,0,-.02,d-.18,yo,2.14),c(3,l,d-.02,m(l)-.035,d+.035,2.6),eo(t,r,-.22,a+.12,g(-.025,s+.025,d-.21,d)),eo(t,r,-.265,-.205,g(-.06,s+.06,d-.11,d-.035));const i=a0(pt(r,s,0),[r.cx,r.cz]);for(const z of[0,s-.105])eo(t,i,z,z+.105,[[.02,d],[l+.02,d],[l+.02,m(l)],[.02,m(.02)]]);eo(t,i,-.08,.06,g(l,1.05,d-.02,m(l)-.055));for(const z of[.11,s/2,s-.11])eo(o,i,z-.035,z+.035,[[-.2,d-.21],[0,d-.77],[0,d-.21]]);const f=-.105;for(const z of[d+.09,d+1.01]){eo(o,r,f-.038,f+.038,g(.055,s-.055,z,z+.055));for(const S of[.09,s-.09])ho(o,r,S-.032,S+.032,f,.06,z,z+.055)}for(let z=0;z<=24;z++){const S=.09+(s-.18)*z/24,p=z%8===0,M=p?.043:.022;ho(o,r,S-M,S+M,f-M,f+M,p?d:d+.13,p?m(f)-.12:d+1.02)}const v=-.34,h=(z,S,p,M,P,A)=>eo(o,i,p,M,[[z,m(z)+A-P],[S,m(S)+A-P],[S,m(S)+A],[z,m(z)+A]]);h(v,l+.035,-.09,s+.09,.085,0),h(f-.065,f+.065,.015,s-.015,.12,-.08),eo(t,r,v-.025,v+.02,g(-.1,s+.1,m(v)-.09,m(v)+.01));const x=e.seed;e.seed=n;const b=16,y=2,k=(l-v)/y;for(let z=0;z<b;z++){const S=(s+.18)*(z+.5)/b-.09;for(let p=0;p<y;p++){const M=(P,A,G)=>{const T=Math.PI*A/8,_=(P?.088:.111)-G,I=v+p*k+(P?k+.012:-.053);return u(S-_*Math.cos(T),I,m(I)+.003+_*Math.sin(T))};for(let P=0;P<8;P++)e.quad(M(!1,P,0),M(!0,P,0),M(!0,P+1,0),M(!1,P+1,0)),e.quad(M(!1,P,0),M(!1,P+1,0),M(!1,P+1,.016),M(!1,P,.016)),p===0&&e.quad(M(!1,P,.016),M(!1,P+1,.016),M(!0,P+1,.016),M(!0,P,.016))}}e.seed=x}const pu=0,ni=1,uu=2,mu=3,ai=4,ri=5,g2=6,Gr=[];function gu(t,o,e){return K2(t,o)?(Gr.push({p:t,q:o,height:e}),!0):!1}function ci(t,o,e,n){const r=a=>n*me(o,...a)[1]-e-.02,s=[];for(let a=0;a<t.length;a++){const d=t[a],l=t[(a+1)%t.length],m=r(d),g=r(l);if(m>=0&&s.push(d),m*g<0){const u=m/(m-g);s.push([d[0]+(l[0]-d[0])*u,d[1]+(l[1]-d[1])*u])}}return s}function vu(t){const o=new Io;o.name="NP1-gateway-patio";const e=new Ke,n=new Ke,r=new Ke,s=new Ke,a=new Ke,d=new Ke,l=new Ke;n.horizontal(X1,.012);for(const k of[H0,fn])n.horizontal(k.outline,.008);n.horizontal(xd(H0),yo),r.horizontal(ci(fn.outline,To,as.width/2,-1),fn.rise+.012);for(const k of X2(H0)){const z=z1(H0),S=H0.face.thickness,p=[...q1(k,z*(S-.02)),...q1(k,z*1.12).reverse()],M=ci(p,To,As.across,1),P=Math.sign(me(Ir,...k[0])[1]);r.horizontal(ci(M,Ir,Vs.width/2,P),yo+.012)}const m=.055;e.seed=3171,g(To,as.stair.risers,as.stair.tread,as.width,0),g(Ir,Vs.risers,Vs.tread,Vs.width,.01),e.seed=3170;for(const k of[H0,fn])for(const z of ii(k))k===H0&&Math.hypot(z[0][0]-k.outline[1][0],z[0][1]-k.outline[1][1])<.001&&(z[0]=pt(To,.025,As.across)),m2(e,z,k.face.thickness,-.03,Bc(k),z1(k));{const{r:k,across:z,front:S,back:p}=As,M=S+k,P=Bc(H0),A=(_,I)=>pt(To,_,z+I),G=e.vertexCount,T=Array.from({length:17},(_,I)=>A(M-k*Math.sin(I*Math.PI/16),-k*Math.cos(I*Math.PI/16)));hu(e,[...T,A(p,k),A(p,-k)],-.03,P);for(let _=3*G;_<e.pos.length;_+=3){const I=me(To,e.pos[_],e.pos[_+2])[0];if(I>=M||e.pos[_+1]<0)continue;const E=Math.min(1,(M-I)/k),D=Math.sqrt(1-E*E);e.pos[_+1]-=k*(1-D);const R=new it(e.nor[_],e.nor[_+1],e.nor[_+2]),j=E/Math.max(D,.01);R.set(R.x-j*R.y*To.ax,R.y,R.z-j*R.y*To.az).normalize(),e.nor[_]=R.x,e.nor[_+1]=R.y,e.nor[_+2]=R.z}}{const k=Vn,[z,S,p,M]=k.outline,P=k.face.thickness;m2(e,[z,S],P,-.03,Bc(k),z1(k));const A=q1([z,S],z1(k)*(P-.02)),G=k.rise+.012;r.horizontal([...A,p,M],G);for(const[T,_]of[[A[1],p],[p,M],[M,A[0]]])e.quad([T[0],-.03,T[1]],[_[0],-.03,_[1]],[_[0],G,_[1]],[T[0],G,T[1]])}H0.edges.forEach((k,z)=>{if(k.kind!=="end"||k.open||z===Vs.edge)return;const{a:S,b:p,n:M}=$i(H0,z),P=H0.face.thickness;e.obox((S[0]+p[0])/2+M[0]*P/2,(S[1]+p[1])/2+M[1]*P/2,(p[0]-S[0])/Math.hypot(p[0]-S[0],p[1]-S[1]),(p[1]-S[1])/Math.hypot(p[0]-S[0],p[1]-S[1]),Math.hypot(p[0]-S[0],p[1]-S[1]),P,-.03,yo-.004)}),e.seed=0;for(const{p:k,q:z,height:S}of Gr)!Z2(k,z)&&!Ai.some(p=>qa(p,k)&&qa(p,z))&&eo(e,a0(k,[z[0]-k[0],z[1]-k[1]]),0,.2,sa(0,Math.hypot(z[0]-k[0],z[1]-k[1])+.15,-.02,S));Ai.forEach(u),fu(e,s,l,ni);for(const k of Pi)i(k);function g(k,z,S,p,M){const P=p/2-M,A=yo/z,G=(z-1)*S;for(let T=0;T<z;T++){const _=T*S,I=A*(T+1),E=T===z-1,D=k===To&&T===0,R=E?G+.001:_+S+.02,j=Array.from({length:9},(C,F)=>[_-.022-.012*Math.sin(F*2.7+T*1.9)-(F%8?0:-.014),-P+2*P*F/8]);if(D){const C=[[R,-P],[.21,-P-.055],[.105,-P-.12]];for(let N=0;N<=6;N++){const $=Math.PI*N/12;C.push([.068-.085*Math.sin($),-P-.065-.085*Math.cos($)])}j.unshift(...C);const F=[...j,[R,P]].map(([N,$])=>pt(k,N+.012,$));for(let N=1;N<F.length;N++){const[$,V]=F[N-1],[Y,H]=F[N];e.quad([$,-.03,V],[Y,-.03,H],[Y,I-m,H],[$,I-m,V])}n.horizontal([[.22,-P],[-.11,-P],[-.11,-P-.28],[.22,-P-.28]].map(([N,$])=>pt(k,N,$)),.014)}else ho(e,k,_,E?G+.05:G,-P,P,T?A*T-.01:-.03,I-m);const q=[...j,[R,P],...D?[]:[[R,-P]]].map(([C,F])=>pt(k,C,F));n.horizontal(q,I),D&&n.horizontal(q,I-m,!1);for(let C=0;C<(D?j.length:j.length-1);C++){const[F,N]=[q[C],q[C+1]];n.quad([F[0],I-m,F[1]],[N[0],I-m,N[1]],[N[0],I,N[1]],[F[0],I,F[1]]),n.quad([N[0],I-m,N[1]],[F[0],I-m,F[1]],[F[0],I,F[1]],[N[0],I,N[1]])}}}function u(k,z){const{length:S,door:p}=k,{ax:M,az:P,cx:A,cz:G,ox:T,oz:_}=k.frame,I=a0([T-A*Yr,_-G*Yr],[M,P]),E=Gr.find(At=>qa(k,At.p)&&qa(k,At.q)),D=Math.max(((E==null?void 0:E.height)??6)+1.45,7.4),R=.34,j=Math.min(0,...Gr.filter(At=>qa(k,At.p)&&qa(k,At.q)).map(At=>me(I,...At.p)[0])),q=yo+3.88,C=k.windows.map(At=>({...At,height:1.36,rise:.17})),F=C.map(At=>zs(At.at,q,At.width,At.height,At.rise));let N=yo,$=0;p&&($=me(I,...p.at)[0],N=yo+(p.step??0),F.push(zs($,N,p.width,p.height,p.rise))),eo(e,I,0,R,sa(j,S,-.02,D),F),ho(e,I,j,S,-.03,R+.02,D,D+.05);for(const At of C){const[$t,Nt,pe]=[At.at-At.width/2,At.at+At.width/2,q+At.height-At.rise];eo(s,I,.11,.16,zs(At.at,q,At.width,At.height,At.rise,.01));for(const[Wt,ce]of[[$t,At.at-.004],[At.at+.004,Nt]])_r(s,I,Wt,ce,q+.01,pe+.02,.07,q+.6);l.seed=ni,ho(l,I,$t-.06,Nt+.06,-.03,.1,q-.025,q)}if(C.length===2){const At=(C[0].at+C[1].at)/2,$t=pt(I,At,.015);yr(e,$t,q,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),ho(e,I,At-.085,At+.085,-.075,.03,q+1.05,q+1.11)}if(!p)return;const V=C.length===1,Y=V?-.12:0,H=p.lanterns.map(At=>$-At);if(V){const At=Math.min(...H)-.2,$t=Math.max(...H)+.2,Nt=C[0];eo(e,I,Y,0,sa(At,$t,-.02,q-.1),[zs($,N,p.width,p.height,p.rise)]);for(const[ce,we,te]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])eo(e,I,Y-te,.004,sa(At-te,$t+te,q+ce,q+we));const pe=Nt.width/2,Wt=q+Nt.height;eo(e,I,-.045,0,sa(Nt.at-pe-.13,Nt.at+pe+.13,q-.04,Wt+.52),[zs(Nt.at,q,Nt.width,Nt.height,Nt.rise)]);for(const[ce,we,te]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])eo(e,I,-.045-te,.004,sa(Nt.at-pe-.13-te,Nt.at+pe+.13+te,Wt+ce,Wt+we))}p.surround&&eo(e,I,-.04,0,zs($,yo,p.width,p.height,p.rise,p.surround),[zs($,N,p.width,p.height,p.rise)]),p.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([At,$t],Nt)=>eo(e,I,-.04-At,0,du($,N+p.height+(p.surround??0)+.1+$t,p.hood+Nt*.05,p.rise,Nt===2?.045:.052)));const dt=$-p.width/2,yt=$+p.width/2,qt=N+p.height-p.rise,Pt=.2;if(p.leaves==="louvred"){eo(s,I,Pt,Pt+.05,zs($,N,p.width,p.height,p.rise,.01));for(let At=0;At<4;At++)_r(s,I,dt+p.width*At/4+.003,dt+p.width*(At+1)/4-.003,N+.015,qt+.02,Pt-.04,N+.96);ho(s,I,dt,yt,Pt-.045,Pt,qt+.02,qt+.06)}else{eo(d,I,Pt+.06,Pt+.1,zs($,N,p.width,p.height,p.rise,.01)),eo(a,I,Pt,Pt+.055,zs($,N,p.width,p.height,p.rise,.01),[sa(dt+.08,yt-.08,N+.005,qt-.05)]);for(const[At,$t]of[[dt+.08,$-.004],[$+.004,yt-.08]]){for(const[Nt,pe]of[[At,At+.085],[$t-.085,$t]])ho(a,I,Nt,pe,Pt+.012,Pt+.06,N+.02,qt-.05);for(const[Nt,pe]of[[N+.02,N+.3],[N+.95,N+1.01],[qt-.14,qt-.05]])ho(a,I,At,$t,Pt+.016,Pt+.06,Nt,pe)}l.seed=ri;for(const At of[$-.05,$+.05])ho(l,I,At-.012,At+.012,Pt-.03,Pt+.012,N+.98,N+1.1);for(const At of[-1,1]){const $t=pt(I,At<0?dt+.045:yt-.045,Pt-.02),Nt=pt(I,At<0?dt+.19:yt-.19,Y-.16),pe=a0(At<0?$t:Nt,At<0?[Nt[0]-$t[0],Nt[1]-$t[1]]:[$t[0]-Nt[0],$t[1]-Nt[1]]),Wt=Math.hypot(Nt[0]-$t[0],Nt[1]-$t[1]),ce=a0(pt(pe,Wt,0),[-pe.ax,-pe.az]);for(const we of[pe,ce])_r(a,we,0,Wt,N+.015,qt-.04,-.04,N+.86);ho(a,pe,.01,Wt-.01,-.005,.005,N+.015,qt-.04)}}if(p.step){const At=p.width/2+.08;ho(e,I,$-At,$+At,-.34,.02,yo-.01,N-.03),l.seed=pu,ho(l,I,$-At-.01,$+At+.01,-.36,Pt+.05,N-.03,N+.006)}for(const At of H)c(I,At,V&&At>Math.min(...H)-.2?Y:0,yo+1.62);z===0&&yr(e,pt(I,S-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function c(k,z,S,p){const M=pt(k,z,S-.115);ho(e,k,z-.03,z+.03,S-.08,S,p+.06,p+.12),ho(e,k,z-.045,z+.045,S-.015,S,p-.12,p+.2),yr(e,M,p,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),l.seed=ri;for(let P=0;P<8;P++){const A=(P+.5)*Math.PI/4;l.obox(M[0]+Math.cos(A)*.0705,M[1]+Math.sin(A)*.0705,-Math.sin(A),Math.cos(A),.024,.008,p-.12,p+.1)}}function i(k){const z=a0(k.at,Q2(k.turn??0)),S=yo,p=(P,A,G)=>{const[T,_]=pt(z,P,A);return new it(T,S+G,_)},M=(P,A,G,T)=>{const[_,I,E,D]=[P,A,G,T].map(R=>[R.x,R.y,R.z]);l.quad(_,I,E,D),l.quad(D,E,I,_)};if(k.kind==="dining-set"){const P=Ha.length/2,A=Ha.width/2;for(let T=0;T<7;T++){const _=-A+Ha.width*T/7+.0025,I=-A+Ha.width*(T+1)/7-.0025;l.seed=mu+T*.05,ho(l,z,-P,P,_,I,S+.713,S+.74);const E=(D,R)=>p(D,R,.713).toArray();l.quad(E(-P,_),E(P,_),E(P,I),E(-P,I))}l.seed=ai;for(const T of[-A+.09,A-.09])ho(l,z,-P+.05,P-.05,T-.02,T+.02,S+.66,S+.714);for(const T of[-P+.08,P-.08]){ho(l,z,T-.02,T+.02,-A+.09,A-.09,S+.66,S+.714);for(const _ of[-A+.09,A-.09])ho(l,z,T-.025,T+.025,_-.025,_+.025,S,S+.714)}const G=(k.seats??6)/2;for(const T of[-1,1])for(let _=0;_<G;_++){const I=(_-(G-1)/2)*.6,E=j=>T*(A+.06+j),D=.24,R=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let j=1;j<R.length;j++){const[q,C]=R[j-1],[F,N]=R[j];l.seed=g2,M(p(I-D+.02,E(q),C),p(I+D-.02,E(q),C),p(I+D-.02,E(F),N),p(I-D+.02,E(F),N)),l.seed=ai;for(const $ of[-D,D])Yt(l,p(I+$,E(q),C),p(I+$,E(F),N),.013)}l.seed=ai,Yt(l,p(I-D,E(.56),.95),p(I+D,E(.56),.95),.013);for(const j of[-D,D])Yt(l,p(I+j,E(.02),0),p(I+j,E(.03),.64),.014),Yt(l,p(I+j,E(.5),0),p(I+j,E(.4),.42),.014),Yt(l,p(I+j,E(0),.64),p(I+j,E(.5),.66),.018)}}else if(k.kind==="wrapped-parasol"){l.seed=uu,ho(l,z,-.25,.25,-.25,.25,S,S+.09),ho(l,z,-.21,.21,-.21,.21,S+.09,S+.14),l.seed=g2;const P=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],A=18,G=([T,_],I)=>Array.from({length:A+1},(E,D)=>{const R=D*2*Math.PI/A,j=_*(1+.1*Math.sin(R*5+I*.5)+.05*Math.sin(R*3-I));return p(Math.cos(R)*j,Math.sin(R)*j,T)});for(let T=1;T<P.length;T++){const _=G(P[T-1],T-1),I=G(P[T],T);for(let E=0;E<A;E++)M(_[E+1],_[E],I[E],I[E+1])}}else if(k.kind==="chiminea"){const P=k.at;l.seed=ni,yr(l,P,S,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),l.seed=ri;for(let I=0;I<3;I++){const E=I*2*Math.PI/3+.4;Yt(l,p(Math.cos(E)*.12,Math.sin(E)*.12,.25),p(Math.cos(E)*.24,Math.sin(E)*.24,0),.016)}const A=Pi.find(I=>I.kind==="dining-set").at,G=Math.hypot(A[0]-P[0],A[1]-P[1]),T=[(A[0]-P[0])/G,(A[1]-P[1])/G],_=a0([P[0]+T[0]*.205,P[1]+T[1]*.205],[-T[1],T[0]]);eo(l,_,-.03,.03,zs(0,S+.3,.2,.22,.09))}}function f(k){const z=k[0],S=k[k.length-1],p=k.map(P=>On(...P,...z,...S)),M=Math.max(...p);if(M>.015){const P=p.indexOf(M);return f(k.slice(0,P+1))+f(k.slice(P))}return`{
      vec2 a=vec2(${z.join(",")}), d=vec2(${S.join(",")})-a;
      vec2 q=wp.xz-a;
      toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)));
    }
`}const v=yo/as.stair.risers,h=Be({key:"gateway-lime",surface:`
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
    float under=riser ? 1.-smoothstep(0.,.032,${v-m}-foot) : 0.;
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
}`}),x=Be({key:"gateway-stone",surface:`${pc}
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
    float toe=length(vec2(flight.x-${as.stair.tread}*level/${v},max(abs(flight.y)-${as.width/2},0.)));
    float pier=length(vec2(min(0.,flight.x-${As.front+As.r}),flight.y-${As.across}))-${As.r};
    toe=min(toe,pier);
    if(flight.y<0.) {
      ${ii(fn).map(f).join("")}
    } else {
      ${ii(H0).map(f).join("")}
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
}`}),b=Be({key:"gateway-pieces",surface:`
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
}`}),y=(k,z,S,p=!0)=>{if(!z.idx.length)return;const M=new c0(z.build(),S);M.name="NP1-"+k,M.castShadow=p,M.receiveShadow=!0,o.add(M)};return y("paving",n,x,!1),y("soil",r,t.soilMound,!1),y("white",e,h),y("shutters",s,t.timberDark),y("doors",a,t.timberDark),y("glass",d,t.glass,!1),y("pieces",l,b),o}const sa=(t,o,e,n)=>[[t,e],[o,e],[o,n],[t,n]],qa=(t,o)=>{const[e,n]=me(t.frame,...o);return Math.abs(n)<.05&&e>-.4&&e<t.length+.05};function ii(t){const o=[],e=t.edges.map((a,d)=>a.kind==="face"&&!t.openings.some(l=>l.edge===d)),n=e.length,r=e.findIndex((a,d)=>a&&!e[(d+n-1)%n]);let s=!1;for(let a=0;a<n;a++){const d=(r+a)%n;if(!e[d]){s=!1;continue}const{a:l,b:m}=$i(t,d);s||o.push([l]),o[o.length-1].push(m),s=!0}return o}const Di=.026,Dh=46,Fn=Dh*Di/2;function wu(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const r=new Y1(e);r.colorSpace=Ki;const s=Qr(r,new ue(.95,.94,.89),"W1-letters"),a=[],d=[],l=[];let m=13.21,g=0;for(const i of"CALLE DE MIGUEL"){if(i===" "){m-=.09;continue}n.fillText(i,(g+.5)*116,149,88),o("ironBlack",m-.04,m+.04,.97,.991,1.976,2.15);for(const[v,h]of[[0,1],[1,1],[0,0],[1,0]])a.push(...D0(i0(m+(.5-v)*.079,.968,2.063+(h-.5)*.167))),d.push((g+v)*116/1536,h);const f=g*4;l.push(f,f+2,f+1,f+2,f+3,f+1),m-=.085,g++}const u=new uo;u.setAttribute("position",new G0(a,3)),u.setAttribute("uv",new G0(d,2)),u.setAttribute("aSeed",new G0(new Array(a.length/3).fill(0),1)),u.setIndex(l),u.computeVertexNormals(),s.side=jo;const c=new c0(u,s);c.name="W1-sign",c.receiveShadow=!0,t.add(c)}function xu(t,o,e,n){const r=e("ironBlack"),s=e("ironGreen");function a(m,g,u,c){const i=c/2;o("lanternPane",m-i*.82,m+i*.82,g-i*.82,g+i*.82,u,u+c*1.32);for(const v of[-1,1])for(const h of[-1,1]){const x=i0(m+v*i*.78,g+h*i*.78,u),b=i0(m+v*i,g+h*i,u+c*1.35);Yt(r,x,b,.01),Yt(r,b,i0(m,g,u+c*1.87),.018)}o("ironBlack",m-i*.86,m+i*.86,g-i*.86,g+i*.86,u-.014,u+.014),o("ironBlack",m-i*1.15,m+i*1.15,g-i*1.15,g+i*1.15,u+c*1.31,u+c*1.36);const f=(v,h,x)=>D0(i0(m+(v===0||v===3?-h:h),g+(v<2?-h:h),u+c*x));for(let v=0;v<4;v++){const h=(v+1)%4;r.quad(f(h,i*1.15,1.36),f(v,i*1.15,1.36),f(v,.018,1.86),f(h,.018,1.86))}Yt(r,i0(m,g,u+c*1.72),i0(m,g,u+c*2.07),.035,.012)}function d(m,g,u,c,i){const f=m-u/2,v=m+u/2;o("painted",f-.055,v+.055,g-.19,g+.08,c-.19,c),o("terracotta",f-.05,v+.05,g-.205,g+.12,c,c+.032),o("painted",f-.07,v+.07,g-.18,g+.08,i,i+.085),o("painted",f-.105,v+.105,g-.21,g+.04,i+.085,i+.14);const h=Math.round(u/.109);for(let x=0;x<=h;x++){const b=f+x*u/h;o("ironGreen",b-.009,b+.009,g-.169,g-.15,c+.03,i)}for(const x of[c+.08,c+.48,c+.56,i-.55,i-.47,i-.04]){o("ironGreen",f-.012,v+.012,g-.178,g-.153,x,x+.021);for(const b of[f,v])o("ironGreen",b-.011,b+.011,g-.16,g+.06,x,x+.021)}}n.forEach(({s:m,face:g,width:u,sill:c,head:i},f)=>{if(f)for(const h of[-1,1]){const x=m+h*u*.25;o("timberBench",x-u*.245,x+u*.245,g+.077,g+.122,c,i);for(const b of[-1,1]){const y=x+b*(u*.25-.032);o("timberDark",y-.029,y+.029,g+.047,g+.079,c,i)}for(let b=c+.09;b<i-.05;b+=.055)o("timberDark",x-u*.25+.061,x+u*.25-.061,g+.064,g+.08,b,b+.043)}if(!f){o("timberBench",m-.405,m+.405,g+.092,g+.122,c,i),o("timber",m-.322,m+.322,g+.07,g+.092,c+.092,i-.1),o("timberBench",m-.295,m+.295,g+.062,g+.07,c+.123,i-.128);for(const x of[-1,1]){const b=m+x*.37;o("timberDark",b-.036,b+.036,g+.035,g+.1,c,i)}for(let x=0;x<48;x++){const b=m-.48+x*.02;o("painted",b,b+.02,g-.064,g+.014,c-.15-.045*Math.sin(Math.PI*(x%12)/12),c)}o("terracotta",m-.5,m+.5,g-.052,g+.119,c-.044,c+.011);for(const x of[-1,1]){const b=m+x*(u/2+.055);o("painted",b-.055,b+.055,g-.047,g+.02,c-.14,i+.043)}const h=[[m-Fn,i]];for(let x=0;x<Dh;x++){const b=x*Di-Fn,y=m+((x+1)*Di-Fn),k=2.59+.122*Math.cos(5.1*b);h.push([m+b,k],[y,k]),o("painted",m+b,y,.804,1.32,k-.006,k+.065),o("coping",m+b,y,.846,.99,k-.043,k-.005)}h.push([m+Fn,i]),eo(e("stucco"),fa,.985,1.26,h);return}o("stucco",m-u/2,m+u/2,g,g+.047,c,c+.49),o("stucco",m-u/2,m+u/2,g,g+.047,i-.23,i),o("terracotta",m-u/2,m+u/2,g-.02,g+.06,c+.49,c+.515),o("stucco",m-u/2-.035,m+u/2+.035,g-.148,g+.005,0,c-.19),o("painted",m-u/2-.05,m+u/2+.05,g-.175,g-.14,0,.756),d(m,g,u,c,i),o("timberDark",m-.48,m+.48,g-.011,g+.025,4.18,5.54),d(m,g,.96,4.18,5.54);const v=m+.99;o("ironBlack",v-.05,v+.05,g-.045,g+.02,2.42,2.86),Yt(r,i0(v,g,2.56),i0(v,g-.45,2.56),.017);for(let h=0;h<22;h++){const x=b=>i0(v,g-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));Yt(r,x(h*.237),x((h+1)*.237),.008)}for(const h of[.093,.303]){const x=b=>i0(v,g-h+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)Yt(r,x(.3*b),x(.3*(b+1)),.006)}a(v,g-.44,2.565,.225)}),wu(t,o);for(const[m,g,u]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",m,g,u-.032,u,3.52,3.6),o("stucco",m,g,u-.12,1.93,6.23,6.36),o("coping",m,g,u-.19,u-.12,6.29,6.36);const c=Math.ceil((g-m)/.166);for(let i=0;i<c;i++){const f=m+(i+.5)*(g-m)/c;Yt(e("roof"),i0(f,u-.2,6.39),i0(f,1.95,6.54),.083,.071,10)}}Yt(e("painted"),i0(19.63,1.046,.59),i0(19.63,1.046,6.28),.044);for(const m of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,m,m+.029),Yt(s,i0(19.63,1.046,m),i0(19.63,1.046,m+.029),.05,.05,10);for(let m=0;m<30;m++){const g=-1.93+m*.031,u=2.02+.14*Math.sin(m*Math.PI/30);o("stucco",8.84,9.16,g,g+.031,1.97,u),o("painted",8.8,9.2,g,g+.031,u-.01,u+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Yt(s,i0(9.58,-1.88,1.05),i0(9.58,-1.88,3.58),.057,.034,10),Yt(s,i0(9.58,-1.88,1.05),i0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let m=0;m<=30;m++){const g=-.905+m*.0314;o("steel",10.046,10.152,g,g+.006,.577,.581)}for(let m=0;m<3;m++)for(let g=0;g<2;g++)o("ironBlack",10.11+m*.06,10.14+m*.06,-1.26+.11*g,-1.17+.11*g,.578,.581);function l(m,g,u,c,i,f){const v=(b,y)=>D0(i0(b,y,Va(b)+f)),h=[v(g,c),v(g,i),v(u,i),v(u,c)];e(m).quad(h[0],h[1],h[2],h[3]);const x=f<=.005?f+.001:f-.0049;for(let b=0;b<4;b++){const y=h[b],k=h[(b+1)%4];e(m).quad([y[0],y[1]-x,y[2]],[k[0],k[1]-x,k[2]],k,y)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let m=0;m<19;m++)l("terracotta",8.535+.018*m,8.539+.018*m,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[m,g,u,c]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const i=g-c/2,f=g+c/2,v=m-u/2,h=m+u/2;if(l("ironBlack",v,h,i,f,.003),l(m<15?"coping":"ironGreen",v+.012,h-.012,i+.012,f-.012,.005),m>15){for(let x=i+.025;x<f-.018;x+=.016)l("ironBlack",v+.018,h-.018,x,x+.005,.0065);if(m<29)for(let x=v+.025;x<h-.018;x+=.022)l("ironBlack",x,x+.004,i+.018,f-.018,.0075);for(const x of[-.019,.019])l("ironBlack",m-.01,m+.01,g+x-.015,g+x+.015,.009)}else l("ironBlack",m-.013,m+.013,g-.011,g+.011,.007)}}const v2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function bu(t,o){const e=new Io;e.name="W1";const n=new Map;function r(f){return n.has(f)||n.set(f,new Ke),n.get(f)}const s=(f,v,h)=>{const[x,b]=f===uc?Ji(v):P0(f,v);return[x,h,b]},a=(f,v,h,x,b,y,k)=>{if(f==="coping"){No(r(f),[s(v,x,k),s(v,b,k),s(h,b,k),s(h,x,k)],k-y);return}const[z,S]=P0((v+h)/2,(x+b)/2);y>0&&r(f).quad(s(v,x,y),s(h,x,y),s(h,b,y),s(v,b,y)),r(f).obox(z,S,fa.ax,fa.az,h-v,b-x,y,k)};function d(f,v,h,x=!0){const b=new c0(v.build(),h);b.name=f,b.receiveShadow=!0,b.castShadow=x,e.add(b)}const l=new Ke;for(let f=1;f<Ka.length;f++){const[v,h]=Ka[f-1],[x,b]=Ka[f],y=f===4?1.12:1.03;l.quad(s(v,-y,h),s(v,y,h),s(x,y,b),s(x,-y,b));for(const k of[-1,1]){if(k<0&&v===10.1)continue;const z=y*k,S=[s(v,z,0),s(x,z,0),s(x,z,b),s(v,z,h)];k<0&&S.reverse(),r("stucco").quad(S[0],S[1],S[2],S[3])}}const m=r("stucco");l.quad(s(10.1,-1.5,.57),s(10.1,-1.03,.57),s(11.5,-1.03,.57),s(11.5,-1.5,.57)),m.quad(s(11.5,-1.5,0),s(10.1,-1.5,0),s(10.1,-1.5,.57),s(11.5,-1.5,.57));function g(f,v,h,x){m.quad(s(f,v,0),s(f,h,0),s(f,h,x),s(f,v,x))}g(2,-1.03,1.03,.85),g(11.5,-1.12,-1.5,.57),g(11.5,1.03,1.12,.57),d("W1-paving",l,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const v=f<0?-1.08:.99,h=v+.09,x=r("painted"),b=Va(2)+.023,y=Va(6.4)+.023;x.quad(s(2,v,b),s(2,h,b),s(6.4,h,y),s(6.4,v,y));for(const[k,z,S]of[[2,6.4,h],[6.4,2,v]])x.quad(s(k,S,0),s(z,S,0),s(z,S,Va(z)+.023),s(k,S,Va(k)+.023));x.quad(s(2,v,0),s(2,h,0),s(2,h,b),s(2,v,b)),x.quad(s(6.4,h,0),s(6.4,v,0),s(6.4,v,y),s(6.4,h,y))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const u=(f,v,h,x)=>({left:P0(f,v),right:P0(f,h),base:0,top:x});za(r("painted"),[u(11.5,-.99,-.91,.707),u(24.95,-.99,-.91,.707),u(25.78,-.878,-.758,.8)]),za(r("soil"),[u(11.5,-1.9,-.94,.69),u(24.95,-1.9,-.94,.69),u(25.78,-1.9,-.82,.69),u(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function c(f,v,h,x){const{s:b,face:y,width:k,sill:z,head:S}=v2[f],p=b-k/2,M=b+k/2,P=f===0?1.26:1.91;f===0?eo(r("stucco"),fa,y,P,[[v,0],[h,0],[h,x],[b+Fn,x],[b+Fn,S],[M,S],[M,z],[p,z],[p,S],[b-Fn,S],[b-Fn,x],[v,x]]):eo(r("stucco"),fa,y,P,[[v,0],[h,0],[h,x],[v,x]],[[[p,z],[M,z],[M,S],[p,S]]]),a("timberDark",p,M,y+.12,y+.18,z,S),f&&a("painted",v,h,y-.05,y,0,.81)}c(0,11.52,15.42,2.49),c(1,15.42,19.72,6.26),c(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const i=new c0(new Lo(.48,1.05,Rn.soil,20),t.soilMound);i.name="W1-Musa-bed",i.position.set(Rn.x,Rn.soil/2,Rn.z),i.receiveShadow=!0,e.add(i),xu(e,a,r,v2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var v;f instanceof c0&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((v=f.material.map)==null||v.dispose(),f.material.dispose()))})};for(const[f,v]of n)d("W1-"+f,v,t[f]);return e}const ca=.051;function yu(t){const o=new Io;o.name="Eva-steps",o.position.set(vs.ox,0,vs.oz),o.rotation.y=Math.atan2(-vs.az,vs.ax);const e=new Ke,n=new Ke,[r,s]=I0.across;I0.risers.forEach((l,m)=>{const g=I0.risers[m+1]??I0.end,u=.5*(m+1)/I0.risers.length,c=u-ca;e.box(l,0,r,g,c,s),n.box(l,c,r,l+ca,u,s),n.quad([l+ca,c,r],[l+ca,u,r],[g,u,r],[g,c,r]),n.quad([g,c,s],[g,u,s],[l+ca,u,s],[l+ca,c,s]),n.quad([g,c,r],[g,u,r],[g,u,s],[g,c,s])});function a(l,m,g){const u=(v,h)=>e.vertex([v,h,l],[0,0,g],v,h),c=u(0,0),i=u(m,0),f=u(m,.5*m/I0.end);e.tri(c,g>0?i:f,g>0?f:i)}a(-.64,I0.end,-1),a(r,I0.risers[0],1);for(const[l,m]of[[-1.05,-.64],[s,1.05]])e.quad([I0.end,0,l],[I0.end,0,m],[I0.end,.5,m],[I0.end,.5,l]);const d=Be({key:"eva-stone",surface:`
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
}`});for(const l of[new c0(e.build(),t.painted),new c0(n.build(),d)])l.name=l.material===d?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,o.add(l);return o}const ac=xi.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Mu="elena-south-lawn-west-wall",ia=(t,o)=>a0(t,[o[0]-t[0],o[1]-t[1]]),Er=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function _n(t){return(o,e,n,r,s,a,d)=>{const[l,m]=pt(t,(e+n)/2,(r+s)/2);o.obox(l,m,t.ax,t.az,Math.abs(n-e),Math.abs(s-r),a,d)}}function li(t,o,e,n){for(let r=1;r<o.length;r++){const s=o[r-1],a=o[r];_n(ia(s,a))(t,-.012,Er(s,a)+.012,-e/2,e/2,0,n)}}function hi(t,o,e,n,r=!1,s=!1,a){const d=e/2,l=Math.min(.02,d*.68),m=o.map(([i,f])=>new q0(i,f)),g=[],u=(i,f,v=0)=>{const h=[];a!==void 0&&(v=Math.max(v,a-n));const x=(b,y,k,z)=>h.push(t.vertex([i.x-f.y*b,y>0?y+v:0,i.y+f.x*b],[-f.y*k,z,f.x*k],b,y));x(-d,0,-1,0);for(const b of[-1,1])for(let y=0;y<=5;y++){const k=(b<0?y:5-y)*Math.PI/10;x(b*(d-l+l*Math.cos(k)),n-l+l*Math.sin(k),b*Math.cos(k),Math.sin(k))}x(d,0,1,0),g.push(h)},c=m.length;m.forEach((i,f)=>{const v=i.clone().sub(m[(f+c-1)%c]).normalize(),h=m[(f+1)%c].clone().sub(i).normalize();if(!r&&(f===0||f===c-1)){if(u(i,f===0?h:v,s&&f===0?y0:0),s&&f===0){const z=me(m0,i.x,i.y)[0],S=h.x*m0.ax+h.y*m0.az;u(i.clone().addScaledVector(h,(Fo-z)/S),h,y0)}return}const x=Math.atan2(v.cross(h),v.dot(h));if(Math.abs(x)<.001){u(i,h);return}const b=d+.006,y=i.clone().addScaledVector(v,-b*Math.tan(Math.abs(x)/2)),k=y.clone().addScaledVector(new q0(-v.y,v.x),Math.sign(x)*b);for(let z=0;z<=10;z++){const S=x*z/10,p=y.clone().rotateAround(k,S),M=s&&f===1?y0*me(m0,p.x,p.y)[0]/Fo:0;u(p,new q0(Math.cos(v.angle()+S),Math.sin(v.angle()+S)),M)}}),r&&g.push(g[0]);for(let i=1;i<g.length;i++){const f=g[i-1],v=g[i];for(let h=1;h<f.length;h++)t.tri(f[h-1],f[h],v[h]),t.tri(f[h-1],v[h],v[h-1])}if(!r)for(const i of[g[0].slice().reverse(),g[g.length-1]]){const f=i.map(x=>t.pos.slice(x*3,x*3+3)),v=new it().subVectors(new it(...f[1]),new it(...f[0])).cross(new it().subVectors(new it(...f[f.length-1]),new it(...f[0]))).normalize(),h=f.map(x=>t.vertex(x,[v.x,v.y,v.z],0,x[1]));for(let x=2;x<h.length;x++)t.tri(h[0],h[x-1],h[x])}}function ku(t){const{s:o,o:e}=Ln.lamp,n=(s,a)=>pt(vo,o+s,e+a),r=(s,a,d=16,l=[0,0])=>{const m=a.map(([u,c])=>Array.from({length:d},(i,f)=>{const v=.081+(u-2.802)*.045/.333,h=(f+.5)*2*Math.PI/d,x=d===4?Math.SQRT2:1,[b,y]=n(c*x*Math.cos(h)+l[0]*v,c*x*Math.sin(h)+l[1]*v);return[b,u,y]})),g=(u,c)=>s.horizontal(m[u].map(([i,,f])=>[i,f]),a[u][0],c);g(0,!1);for(let u=1;u<m.length;u++)for(let c=0;c<d;c++){const i=(c+1)%d;s.quad(m[u-1][c],m[u][c],m[u][i],m[u-1][i])}g(m.length-1,!0)};r(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),r(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),r(t.glass,[[2.802,.081],[3.135,.126]],4);for(const s of[-1,1])for(const a of[-1,1])r(t.ironB,[[2.797,.008],[3.14,.009]],4,[s,a]);r(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),r(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function zu(t,o,e,n,r){const s=new Ke;for(const Wt of ac)s.horizontal(Wt,.098);const a=new c0(s.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const d=new Ke;for(const Wt of xi.borders){const ce=Wt.id==="cervantes-elena-lawn-1-curb",we=ce?[ac[0][3],...Wt.points]:Wt.points;hi(d,we,.106,.145,!1,ce)}const l=xi.regions.find(Wt=>Wt.id==="cervantes-lawn-door-path");t.terra.horizontal(l.ring,.006);for(const Wt of ya.planters)hi(d,Wt.ring,Wt.wall,Wt.height,!0);const m=a0(O0.origin,O0.along),g=O0.steps[0],[u,c]=me(m0,...pt(m,g.width/2+.07,g.back)),i=.235,f=(O0.bed.height-i)*Fo/y0;hi(d,[[5.02,.85],[f,.85],[u,.85],[u,c]].map(([Wt,ce])=>pt(m0,Wt,ce)),.14,i,!1,!0,O0.bed.height);const h=new c0(d.build(),o.lawnLime);h.name="elena-lawn-lime",h.receiveShadow=h.castShadow=!0,e.add(h);const x=(Wt,ce,we,te,Ht)=>{const Re=_n(Wt),le=ce-we/2,Qt=ce+we/2,ye=Math.sign(Ht);for(let _e=0;_e<10;_e++){const ge=le+we*_e/10;Re(t.timberDark,ge,ge+we/10-.004,Ht,Ht+ye*.033,.07,te)}for(const _e of[le-.09,Qt])Re(t.painted,_e,_e+.09,Ht,Ht+ye*.085,0,te+.12);Re(t.painted,le-.1,Qt+.1,Ht,Ht+ye*.12,te,te+.12),Re(t.terra,le-.04,Qt+.04,Ht,Ht+ye*.2,0,.1),Re(t.ironB,Qt-.17,Qt-.08,Ht+ye*.03,Ht+ye*.094,1,1.046)};for(const Wt of Lr.walls.filter(ce=>ce.id.startsWith("elena-south-")))for(let ce=1;ce<Wt.points.length;ce++){const we=Wt.points[ce-1],te=Wt.points[ce],Ht=ia(we,te),Re=Er(we,te),le=Wt.thickness/2,Qt=_n(Ht),ye=Wt.id==="elena-south-mouth-patio-wall"&&ce===1,_e=ye?.765:0,ge=ye?.142:0;if(ye&&Qt(t.painted,0,Re,-le,le,0,ge),Qt(t.painted,_e,Re,-le,le,ge,Wt.height),Qt(t.painted,_e-.025,Re+.025,-le-.03,le+.03,Wt.height,Wt.height+.065),ye){const se=le+.03;t.painted.horizontal([pt(Ht,_e-.025,-se),pt(Ht,Re+.025,-se),pt(Ht,Re+.025,se),pt(Ht,_e-.025,se)],Wt.height,!1)}for(const se of Wt.doors){const[Xt]=me(Ht,se.at[0],se.at[1]);Xt>0&&Xt<Re&&x(Ht,Xt,se.width,se.height,-le)}for(const se of Ln.climbers.filter(Xt=>Xt.wall===Wt.id&&Xt.segment===ce-1)){const Xt=se.side==="west"?1:-1;r.push({p:pt(Ht,se.from,Xt*le),q:pt(Ht,se.to,Xt*le),n:[Xt*Ht.cx,Xt*Ht.cz],top:se.height+.24,base:se.height*.46})}if(Wt.id===Mu&&ce===1){const se=Ln.sign;[...se.plaques].reverse().forEach((Xt,et)=>{const[St,ut]=pt(Ht,se.from+se.plaqueWidth/2+et*(se.plaqueWidth+se.gap),-le);n.push({x:St,z:ut,y:se.y,nx:-Ht.cx,nz:-Ht.cz,text:Xt,w:se.plaqueWidth,h:se.plaqueHeight,darkTiles:!0})})}}for(const Wt of Ln.facade){const ce=_n(ia(Wt.face[0],Wt.face[1]));for(const we of Wt.boxes)ce(t.painted,we.along[0],we.along[1],-we.out[1],-we.out[0],we.y[0],we.y[1])}const b=ya.planters.find(Wt=>Wt.id==="elena-south-east-bed-mouth");t.coir.horizontal(b.ring,.108),ku(t);const{wall:y,pergola:k,steps:z}=Zs,[S,p]=y.points,M=ia(S,p);li(t.painted,y.points,y.thickness,y.height),li(t.painted,y.points,y.thickness+.05,.14),x(M,y.door.along,y.door.width,y.door.height,y.thickness/2);const[P,A]=k.points,G=ia(P,A),T=Er(P,A),_=_n(G),I=k.depth/2,E=k.width/2;for(const Wt of[0,T])_(t.ironG,Wt-E/2,Wt+E/2,-.05,.05,0,k.height),_(t.ironG,Wt-E,Wt+E,-.08,.08,0,.18),_(t.painted,Wt-E,Wt+E,-I,I,k.height-.1,k.height+.04);const D=new hn;D.moveTo(-.1,0),D.quadraticCurveTo(T/2,.36,T+.1,0),D.lineTo(T+.1,.13),D.quadraticCurveTo(T/2,.49,-.1,.13),D.closePath();const R=new En(D,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(G.az,G.ax));for(const Wt of[-I,0,I-.094]){const ce=new c0(R,o.painted),[we,te]=pt(G,0,Wt);ce.position.set(we,k.height,te),ce.castShadow=ce.receiveShadow=!0,e.add(ce)}for(let Wt=0;Wt<=12;Wt++){const ce=Wt/12,we=k.height+.105+.18*(1-(2*ce-1)**2);_(t.timberDark,ce*T-.022,ce*T+.022,-I-.06,I+.06,we,we+.05)}const j=Na.planter,q=qi;li(t.painted,[...q,q[0]],j.wall,j.height),t.coir.horizontal(q,j.height-.025);const C=_n(K1);C(t.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((Wt,ce)=>{const we=z.risers[ce+1]??z.end,te=ln*(ce+1)/z.count;C(t.painted,Wt,we,-.41,.41,0,te),C(t.terra,Wt+.065,we,-.39,.39,te,te+.004)});const F=_n(vs),N=sn.gatewayAlong,$=sn.opening/2,V=.51+sn.height;for(const Wt of[-1,1]){F(t.painted,N-.15,N+.15,Wt*$,Wt*($+sn.pierWidth),0,V);for(let ce=0;ce<=9;ce++){const we=N-.95+ce*.09;F(t.ironG,we-.01,we+.01,Wt*.816,Wt*.842,.54,V-.08)}for(const ce of[.54,.73,1.52,V-.3,V-.1])F(t.ironG,N-.97,N-.12,Wt*.807,Wt*.85,ce,ce+.03)}F(t.painted,N-.15,N+.15,-$-sn.pierWidth,$+sn.pierWidth,V,V+sn.headHeight),F(t.painted,N-.2,N+.2,-$-.33,$+.33,V+sn.headHeight,V+sn.headHeight+.07);const Y=Na.gateway,[H,dt]=Y.points,yt=ia(H,dt),qt=_n(yt),Pt=ia(Na.lane.from,Na.lane.to),At=-me(Pt,...H)[1]/(yt.ax*Pt.cx+yt.az*Pt.cz),[$t,Nt]=Y.opening.map(Wt=>At+Wt),pe=Y.pier;qt(t.painted,0,$t,-.125,.125,0,Y.height),qt(t.painted,Nt,Er(H,dt),-.125,.125,0,Y.height);for(const Wt of[$t-pe.width,Nt])qt(t.painted,Wt,Wt+pe.width,-.37/2,pe.depth/2,0,pe.height);qt(t.painted,$t,Nt,-.125,.125,Y.height,pe.height),qt(t.painted,$t-.46,Nt+.46,-.23,.23,pe.height,pe.height+.1);for(let Wt=0;Wt<14;Wt++)qt(t.ironB,Nt-.042,Nt,.11+Wt*.106,.126+Wt*.106,.05,1.95);for(const Wt of[.05,.88,1.92])qt(t.ironB,Nt-.046,Nt,.11,1.51,Wt,Wt+.04)}const qi=[...Na.planter.ring,...Zs.cap.ring.slice(1,-1).reverse()];function na(t,o,e,n,r,s,a,d){const l=new hn;l.moveTo(-e,n),l.lineTo(-s,n),l.lineTo(-s,a),l.absarc(0,a,s,Math.PI,0,!0),l.lineTo(s,n),l.lineTo(e,n),l.lineTo(e,r),l.lineTo(-e,r),l.lineTo(-e,n);const m=new En(l,{depth:d,bevelEnabled:!1,curveSegments:28}),[g,u]=pt(t,o,0),c=new X0().makeBasis(new it(t.az,0,-t.ax),new it(0,1,0),new it(t.ax,0,t.az));return c.setPosition(g,0,u),m.applyMatrix4(c),m}function Su(t){const o=r0+.3,e=r0+U1+.12,n=ka/2+.04;for(const{side:r,bays:s}of r1){const a=(d,l,m,g,u,c,i)=>{const[f,v]=pt(Pe,(l+m)/2,r*(g+u)/2);d.obox(f,v,Pe.ax,Pe.az,m-l,u-g,c,i),c>0&&d.horizontal(E0(Pe,l,m,r*g,r*u),c,!1)};for(const d of s)a(t.stucco,d-n-.005,d+n+.005,o-.005,e+.005,vn-.005,5.8),a(t.stucco,d-n-.005,d+n+.005,e-.06,e+.005,0,vn);a(t.stucco,.003,1.02,o-.005,r0+1.005,vn-.005,5.76),a(t.painted,-.32,.035,r0-.115,o+.018,0,.74),a(t.painted,-.33,.048,r0-.126,o+.028,.74,.776)}}const w2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],di=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],Pu=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:w2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:w2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:di},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:di},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:di}],Au=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function Iu(t,o){const e=(n,[r,s])=>{const a=n.to[0]-n.from[0],d=n.to[1]-n.from[1],l=Math.hypot(a,d),m=((r-n.from[0])*a+(s-n.from[1])*d)/l;return m>-.05&&m<l+.05&&Math.abs((r-n.from[0])*d-(s-n.from[1])*a)/l<.12};return Pu.find(n=>e(n,t)&&e(n,o))}function _u(t,o,e,n){const r=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),s=[(e.to[0]-e.from[0])/r,(e.to[1]-e.from[1])/r],a=s[0]*o.d[0]+s[1]*o.d[1]>0,d=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],l=h=>d+(a?h:-h),m=(h,x,b)=>[o.p[0]+o.d[0]*h+o.n[0]*x,b,o.p[1]+o.d[1]*h+o.n[1]*x],g=(h,x,b,y,k,z,S)=>{const[p,,M]=m((x+b)/2,(y+k)/2,0);h.obox(p,M,o.d[0],o.d[1],Math.abs(b-x),Math.abs(k-y),z,S)},u=(h,x,b,y=[])=>{const k=h.vertexCount,z=[x,...y].flat(),S=[o.n[0],0,o.n[1]];for(const[M,P]of z)h.vertex(m(M,b,P),S,M,P);const p=M=>M.map(([P,A])=>new q0(P,A));for(const[M,P,A]of Xn.triangulateShape(p(x),y.map(p))){const[G,T,_]=[z[M],z[P],z[A]];(T[0]-G[0])*(_[1]-G[1])-(T[1]-G[1])*(_[0]-G[0])>0?h.tri(k+M,k+A,k+P):h.tri(k+M,k+P,k+A)}},c=h=>Math.min(.24,h*.16),i=(h,x=0)=>{const b=l(h.u),y=h.width/2+x,k=c(h.width),z=[[b-y,h.y],[b+y,h.y]];for(let S=0;S<=14;S++){const p=1-S/7;z.push([b+p*y,h.top+x-k*p*p])}return z},f=h=>l(h)>=0&&l(h)<o.len,v=e.openings.filter(h=>l(h.u)-h.width/2>0&&l(h.u)+h.width/2<o.len);u(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,v.map(h=>i(h)));for(const h of v){const x=i(h),b=l(h.u),y=h.width/2,k=c(h.width);x.forEach(([p,M],P)=>{const[A,G]=x[(P+1)%x.length],T=[m(p,0,M),m(A,0,G),m(A,-.17,G),m(p,-.17,M)];t.painted.quad(T[0],T[1],T[2],T[3]),t.painted.quad(T[3],T[2],T[1],T[0])}),u(h.kind==="window"?t.glass:t.timberDark,x,-.17+.01);const z=p=>h.top-k*((p-b)/y)**2,S=-.17+.02;if(h.kind==="window"){g(t.timberDark,b-.03,b+.03,S,S+.03,h.y,h.top-.01);for(const p of[.28,.54,.8])g(t.timberDark,b-y,b+y,S,S+.025,h.y+(h.top-h.y)*p,h.y+(h.top-h.y)*p+.03);for(const p of[-1,1])g(t.timberDark,b+p*(y+.02)-.02,b+p*(y+.02)+.02,0,.42,h.y+.02,h.top-k),g(t.timberDark,b+p*(y-.03)-.03,b+p*(y-.03)+.03,S,S+.04,h.y,h.top-k);g(t.timberDark,b-y-.05,b+y+.05,0,.09,h.y-.06,h.y)}else{const p=h.width>1.4?4:2,M=h.width/p;for(let P=0;P<p;P++){const A=b-y+P*M+.012,G=A+M-.024,T=Math.min(z(A),z(G))-.03;for(const[_,I]of[[A,A+.055],[G-.055,G]])g(t.timber,_,I,S,S+.04,h.y+.02,T);for(const _ of[h.y+.02,h.y+(T-h.y)*.46,T-.08])g(t.timber,A,G,S,S+.038,_,_+.08);if(h.kind==="door")for(const[_,I]of[[.12,.44],[.55,.94]])g(t.timber,A+.1,G-.1,S,S+.03,h.y+(T-h.y)*_,h.y+(T-h.y)*I);else for(let _=h.y+.13;_<T-.09;_+=.058)g(t.timber,A+.05,G-.05,S+.004,S+.03,_,_+.036)}h.y<.3&&g(t.timberDark,b+.03,b+.06,S+.04,S+.08,1.02,1.12),h.y<.3?g(t.terra,b-y,b+y,-.17,.02,0,h.y+.005):g(t.painted,b-y-.08,b+y+.08,0,.09,h.y-.07,h.y)}if(h.hood){const M=y+.3,P=Array.from({length:17},(A,G)=>{const T=2*G/16-1;return[b+T*M,h.top+.36-k*1.1*T*T]});for(let A=0;A<16;A++)for(const[G,T,_]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[I,E]=P[A],[D,R]=P[A+1],j=q=>{t.painted.quad(q[0],q[1],q[2],q[3]),t.painted.quad(q[3],q[2],q[1],q[0])};j([m(I,G,E+T),m(D,G,R+T),m(D,G,R+_),m(I,G,E+_)]),j([m(I,0,E+_),m(D,0,R+_),m(D,G,R+_),m(I,G,E+_)]),j([m(I,0,E+T),m(D,0,R+T),m(D,G,R+T),m(I,G,E+T)])}}if(h.rail){const p=h.y,M=y+.12;g(t.painted,b-M,b+M,0,.24,p-.09,p),g(t.ironB,b-M,b+M,.2,.23,p+.93,p+.96);for(let P=b-M;P<=b+M+.01;P+=.115)g(t.ironB,P-.007,P+.007,.208,.222,p,p+.93);for(const P of[-1,1])g(t.ironB,b+P*M-.01,b+P*M+.01,0,.23,p+.93,p+.96)}}if(e.bay&&f((e.bay.from+e.bay.to)/2)){const{from:h,to:x,top:b}=e.bay,[y,k]=[l(h),l(x)].sort((M,P)=>M-P),z=e.openings.find(M=>M.y<.3&&M.u>h&&M.u<x),S=[[y,0],[y,b],[k,b],[k,0]],p=i(z,.02).slice(2);u(t.stucco,[...S,[l(z.u)+z.width/2+.02,0],...p,[l(z.u)-z.width/2-.02,0]],.09);for(const M of[y,k])for(const P of[!1,!0]){const A=[m(M,0,0),m(M,.09,0),m(M,.09,b),m(M,0,b)];P&&A.reverse(),t.stucco.quad(A[0],A[1],A[2],A[3])}for(const[M,P,A]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])g(t.painted,y-M+.09,k+M-.09,0,M,b+P,b+A)}if(e.balcony&&f((e.balcony.from+e.balcony.to)/2)){const{from:h,to:x,floor:b,depth:y}=e.balcony,[k,z]=[l(h),l(x)].sort((E,D)=>E-D);g(t.timberDark,k,z,0,y,b-.1,b),g(t.painted,k-.04,z+.04,0,y+.05,b-.2,b-.1);const S=o.H-.42;for(const E of[k+.07,z-.07]){g(t.timberDark,E-.055,E+.055,y-.13,y-.02,b,S),Yt(t.timberDark,new it(...m(E,.01,b-.95)),new it(...m(E,y*.62,b-.2)),.05),g(t.timberDark,E-.03,E+.03,0,y-.1,b+.88,b+.94);for(let D=.1;D<y-.15;D+=.125)g(t.timberDark,E-.016,E+.016,D,D+.032,b,b+.88)}g(t.timberDark,k,z,y-.11,y-.04,b+.88,b+.94);for(let E=k+.17;E<z-.12;E+=.125)g(t.timberDark,E-.016,E+.016,y-.09,y-.058,b,b+.88);g(t.timberDark,k,z,y-.14,y,S,S+.14);const p=y+.3,M=S+.16,P=o.H+.02,A=Math.hypot(p,P-M),G=z-k+.3,T=[m(k-.15,p,M),m(z+.15,p,M)],_=[m(z+.15,0,P),m(k-.15,0,P)];t.roof.quadUV(T[1],T[0],_[1],_[0],[G,0],[0,0],[0,A],[G,A]),t.roof.quadUV(T[0],T[1],_[0],_[1],[0,0],[G,0],[G,A],[0,A]);const I=E=>[E[0],E[1]-.05,E[2]];t.soffit.quad(I(T[0]),I(T[1]),I(_[0]),I(_[1])),t.soffit.quad(I(_[1]),I(_[0]),I(T[1]),I(T[0])),g(t.eaveClay,k-.15,z+.15,p-.05,p+.03,M-.07,M+.05)}for(const[h,x]of e.lamps){if(!f(h))continue;const b=l(h);g(t.painted,b-.07,b+.07,0,.03,x-.02,x+.34),g(t.lantern,b-.055,b+.055,.04,.15,x+.03,x+.27);for(const z of[-1,1])for(const S of[.035,.145])g(t.painted,b+z*.06-.01,b+z*.06+.01,S,S+.018,x,x+.3);g(t.painted,b-.085,b+.085,.02,.18,x+.29,x+.33),g(t.painted,b-.075,b+.075,.025,.17,x-.02,x+.02);const[y,,k]=m(b,.1,0);n.push({x:y,y:x+.15,z:k,hanging:!1})}}function Gu(t,o,e,n){const r=Math.min(1,o),s=new X0,a=new it,d=new Rr,l=new _s,m=new it,g=new ue;function u(j,q,C,F,N,$){const V=$();for(let Y=0;Y<5;Y++){const H=Y%2?-1:1,dt=C+(Y<2?.38:Y<4?.02:-.46),yt=q+H*(Y<2?1.25:Y<4?.59:.13);d.set(dt,yt,H*w($,.12,.56),"YXZ");const qt=F*w($,.82,1.12)*(Y===4?.78:1);s.compose(j,l.setFromEuler(d),a.set(1.16*qt,qt,qt)),g.setRGB(.044+V*.048,.116+V*.056,.027+V*.01),t.add(s,g.multiplyScalar(N*(.74+.13*Y)*w($,.84,1.14)))}}const c=Ut(2459);for(const j of e.slice(-6,-4)){const q=j.getAttribute("position");for(let C=0;C<240*r;C++){m.fromBufferAttribute(q,Math.floor(c()*q.count));const[F,N]=me(Pe,m.x,m.z),$=m.y-He;if(F>8.43||$<.62||Math.abs(N)<.57||Math.abs(N)>1.48)continue;const V=Ve.smoothstep($,.73,1.26),Y=Math.atan2(m.x-Pe.ox-Pe.ax*8.25-Pe.cx*Math.sign(N),m.z-Pe.oz-Pe.az*8.25-Pe.cz*Math.sign(N));u(m,Y,1.45-.77*V,w(c,.058,.093),.46+.84*V,c)}}const{from:i,to:f}=io.lane,v=a0(i,[f[0]-i[0],f[1]-i[1]]),h=Ut(2974),x=Math.atan2(-v.cx,-v.cz);for(let j=0;j<13;j++){const q=18.65+.1*j,C=Math.max(1.04,1.32-.341*(q-18.55)),[F,N]=pt(v,q,C);for(let $=0;$<9*r;$++){const V=.29+.345*(($*.618+h()*.23)%1),Y=w(h,.105,.177)*(V>.56?.67:1),[H,dt]=pt(v,q+w(h,-.065,.065),C-Y);n(F,Math.min(.32,V-.024),N,H,V,dt,.004,.0015);const yt=x+w(h,-.54,.54);u(m.set(H,V,dt),yt,1.88-1.78*V,w(h,.061,.087),.22+1.52*V,h),u(m.lerp(new it(F,Math.min(.32,V-.024),N),.25),yt+.68,1.34,.074,.23+.88*V,h)}}const b=Ut(297419),[y,k]=pt(v,19.85,1.04),z=Math.atan2(v.ax,v.az),S=new it(y,.265,k);for(let j=0;j<Math.ceil(32*Math.sqrt(r));j++){const q=(j*.618+b()*.14)%1,C=.255+.338*q,F=w(b,.89,1.005),N=w(b,19.936,19.98)-.045*q*q,[$,V]=pt(v,N,F);n(y,S.y,k,$,C,V,.005,.0017),u(m.set($,C,V),z,1.46-.81*q,w(b,.071,.087),.67+.67*q,b),u(m.lerp(S,.32),x,1.26,.079,.53+.41*q,b)}const p=io.walls.find(j=>j.id==="elena-north-patio-east"),M=p.doors[0],P=a0([qe.ox,qe.oz],[v.ax,v.az]),A=me(P,M.at[0],M.at[1])[0],G=(j,q,C)=>{const[F,N]=pt(P,A+j,-q);return new it(F,p.height+C,N)},T=(j,q,C)=>n(j.x,j.y,j.z,q.x,q.y,q.z,C,.65*C),_=Ut(297418),I=Ut(297436),E=[G(-.68,1.18,.43),G(-.21,1.13,.5),G(.27,1.17,.433),G(.65,1.15,.435),G(1.14,1.13,.245),G(1.58,1.14,.35),G(1.97,1.15,.23),G(2.41,1.13,.37)];T(G(1.27,1.17,-.19),E[4],.034);for(let j=1;j<E.length;j++){T(E[j-1],E[j],.022);for(let q=0;q<7;q++){const C=E[j-1].clone().lerp(E[j],(q+_())/7),F=j<=4,N=C.clone().addScaledVector(new it(v.ax,0,v.az),w(_,-.12,.12));N.y+=w(_,.035,.18);const $=N.clone().addScaledVector(new it(v.cx,0,v.cz),w(_,.08,.245));$.y=Math.max(p.height+(F?.435:.19),N.y+w(_,-.27,.18)),T(C,N,.009),T(N,$,.006);for(let V=0;V<Math.ceil(7*Math.sqrt(r));V++){m.copy(N).lerp($,I());const Y=Ve.smoothstep(m.y-p.height,.24,.69);u(m,x+Math.PI+w(I,-1.54,1.54),w(I,.78,1.99),w(I,.085,.118),.72+.9*Y,I)}}}const D=Ut(297419),R=[G(-1.7,1.04,.391),G(-1.13,1.01,.46),G(-.73,1.04,.405),G(-.22,1.06,.42),G(.29,1.015,.401),G(.796,1.02,.39),G(.87,.98,.16),G(1.18,.96,.111),G(1.51,1.035,.189),G(1.94,.955,.12),G(2.22,.96,.192),G(2.53,1.028,.117)];T(E[4],R[7],.029);for(let j=1;j<R.length;j++){const q=R[j-1],C=R[j];T(q,C,.015);for(let F=0;F<7;F++){const N=q.clone().lerp(C,(F+.5)/7),[$]=me(P,N.x,N.z),V=$<A+.795,Y=V?.38:.123,H=G($-A+w(D,-.039,.039),w(D,.912,1.22),Y+w(D,0,V?.125:.207));T(N,H,.007);for(let dt=0;dt<Math.ceil(5*Math.sqrt(r));dt++){m.copy(N).lerp(H,(dt+1)/5);const yt=Math.min(.093,(m.y-p.height-(V?.3:.055))*.8);u(m,x+Math.PI+w(D,-1.25,1.25),w(D,.61,2.21),yt,w(D,.75,1.4),D)}}}}function Eu(t){const o=t.place,{trunk:e}=t,n=Math.sqrt(t.density),[r,s,a]=t.deckRow,d=[[r,a-.29],[r,a+.29],[s,a+.29],[s,a-.29]];l(Du(d,2),.09,.82,Ut(31671),0,!0);function l(m,g,u,c,i,f=!1){const v=qu(m,.17),h=v.length,x=9,b=.13,y=V=>{if(V>x-4){const H=(V-x+4)*Math.PI/6;return[u-b+Math.sin(H)*b,(1-Math.cos(H))*b]}const Y=V/(x-3);return[g+(u-b-g)*Y,.13*(1-Ve.smoothstep(Y,0,.45))]},k=(V,Y)=>{const[H,dt]=y(V),[yt,qt]=v[Y%h],[Pt,At]=jr(v,Y%h),$t=.024*Math.sin(yt*4.1+H*3.4)+.02*Math.sin(qt*6.3-H*5)+.012*Math.sin((yt+qt)*13+H*9);return new it(yt-Pt*(dt+$t),H+(V?$t*.8:0),qt-At*(dt+$t))},z=[],S=(V,Y,H)=>z.push(...V.toArray(),...Y.toArray(),...H.toArray()),p=Tr(v)>0;for(let V=0;V<x-1;V++)for(let Y=0;Y<h;Y++){const[H,dt,yt,qt]=[k(V,Y),k(V,Y+1),k(V+1,Y+1),k(V+1,Y)];p?(S(H,yt,dt),S(H,qt,yt)):(S(H,dt,yt),S(H,yt,qt))}const M=v.map((V,Y)=>k(x-1,Y));for(const[V,Y,H]of Xn.triangulateShape(M.map(dt=>new q0(dt.x,dt.z)),[]))(M[Y].z-M[V].z)*(M[H].x-M[V].x)-(M[Y].x-M[V].x)*(M[H].z-M[V].z)>0?S(M[V],M[Y],M[H]):S(M[V],M[H],M[Y]);const P=new uo;P.setAttribute("position",new G0(z,3)),P.computeVertexNormals();const A=P.clone(),G=A.getAttribute("position"),T=A.getAttribute("normal");for(let V=0;V<G.count;V++)G.setXYZ(V,G.getX(V)-T.getX(V)*.03,G.getY(V)-T.getY(V)*.03,G.getZ(V)-T.getZ(V)*.03);t.cores.push(A);const _=new Ms,I=new it,E=new it,D=new it,R=new it,j=new it,q=new it,C=new X0,F=new ue;for(let V=0;V<z.length;V+=9){_.a.fromArray(z,V),_.b.fromArray(z,V+3),_.c.fromArray(z,V+6),_.getNormal(I);const Y=Math.floor(_.getArea()*(f?180:720)*n+c());for(let H=0;H<Y;H++){E.lerpVectors(_.a,_.b,c()).lerp(_.c,1-Math.sqrt(c())),D.set(0,1,0),Math.abs(I.y)>.9&&D.set(1,0,0),D.cross(I).normalize().applyAxisAngle(I,c()*Math.PI);const dt=Ve.smoothstep(E.y,g+.15,u),yt=c()<.1+.3*dt*(.4+I.y);F.setRGB(w(c,.045,.085),w(c,.13,.215),w(c,.03,.055)).multiplyScalar((.42+.42*dt+.12*i)*(.75+.5*Tu(E))),yt&&F.multiply(new ue(1.75,1.4,.95));for(const qt of[-1,1]){R.copy(D).multiplyScalar(qt).addScaledVector(I,w(c,.18,.75)),R.y+=w(c,-.45,.2)*(1-Math.abs(I.y)),R.normalize(),j.crossVectors(R,I).normalize().applyAxisAngle(R,w(c,-.6,.6)),C.makeBasis(j,R,q.crossVectors(j,R));const Pt=w(c,.045,.074)+w(c,.008,.032)*i;C.scale(q.set(Pt*1.15,Pt,Pt)).setPosition(E),t.hedge.add(C,F.clone().multiplyScalar(w(c,.8,1.2)))}}}for(let V=0;V<Math.abs(Tr(v))*26*n;V++){const Y=Math.floor(c()*h),H=k(x-1,Y),[dt,yt]=jr(v,Y),qt=w(c,-.05,.5),Pt=w(c,.03,.11);for(let At=0;At<5;At++)o(t.hedge,H.x-dt*qt,H.y+Pt*At/5,H.z-yt*qt,w(c,-.9,.9),At*2.4+V,w(c,-.7,.7),w(c,.035,.06),new ue(.1,.2,.05).multiplyScalar(w(c,.6,1.1)))}const N=ju(v,-.22);for(let V=0;V<h;V+=2){const[Y,H]=N[V],[dt,yt]=v[(V+1)%h];e(Y+w(c,-.04,.04),g-.12,H+w(c,-.04,.04),(Y+dt)/2,g+w(c,.1,.24),(H+yt)/2,w(c,.008,.017),.005)}if(f)return;const $=Math.round(Tr(v)*(p?1:-1)*1.6);for(let V=0;V<$;V++){const Y=Math.floor(c()*h),H=c()<.6,dt=k(H?x-1:x-4,Y),[yt,qt]=jr(v,Y),Pt=H?w(c,0,.35):-.03;for(let At=0;At<2;At++)o(t.flower,dt.x-yt*Pt,dt.y+(H?.035:0),dt.z-qt*Pt,w(c,-.5,.5)+(H?-1.2:0),Math.atan2(yt,qt),c()*6,w(c,.045,.062),new ue(.68,.018,.022))}}}const Tu=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),Tr=t=>t.reduce((o,[e,n],r)=>{const[s,a]=t[(r+1)%t.length];return o+e*a-s*n},0)/2;function jr(t,o){const[e,n]=t[(o+t.length-1)%t.length],[r,s]=t[(o+1)%t.length],a=Math.hypot(r-e,s-n)||1,d=Tr(t)>0?1:-1;return[(s-n)/a*d,-(r-e)/a*d]}const ju=(t,o)=>t.map(([e,n],r)=>{const[s,a]=jr(t,r);return[e+s*o,n+a*o]});function Du(t,o){for(let e=0;e<o;e++)t=t.flatMap(([n,r],s)=>{const[a,d]=t[(s+1)%t.length],l=Math.min(.25,.14/Math.hypot(a-n,d-r));return[[n+(a-n)*l,r+(d-r)*l],[a+(n-a)*l,d+(r-d)*l]]});return t}function qu(t,o){const e=t.map(([l,m],g)=>{const[u,c]=t[(g+1)%t.length];return Math.hypot(u-l,c-m)}),n=e.reduce((l,m)=>l+m,0),r=Math.round(n/o),s=[];let a=0,d=0;for(let l=0;l<r;l++){const m=l*n/r;for(;d+e[a]<m;)d+=e[a++];const g=(m-d)/e[a],[u,c]=t[a],[i,f]=t[(a+1)%t.length];s.push([u+(i-u)*g,c+(f-c)*g])}return s}const Wu=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.15,14.3]]].map(t=>t.map(([o,e])=>pt(qe,o,e))),qh=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function Lu(t,o,e=!1){const r=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=r;const a=s.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,r);const d=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let m=1;m<d;m++)a.beginPath(),a.moveTo(m/d*512,0),a.lineTo(m/d*512,r),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=r*.06,a.strokeRect(r*.07,r*.07,512-r*.14,r-r*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(r*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,r*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,r);let m=0;for(const g of t.split(" ")){const u=g.length*34;a.fillStyle="#14181e",a.fillRect(m,15,u,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(g,m+u/2,50,u-6),m+=u+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const m=512/t.length;a.clearRect(0,0,512,r),a.font="bold "+Math.round(r*.81)+"px Georgia, serif",[...t].forEach((g,u)=>{g!==" "&&(a.fillStyle="#181923",a.fillRect(u*m+1,0,m-2,r),a.fillStyle="#fffced",a.fillText(g,(u+.5)*m,r*.54,m-5))})}const l=new Y1(s);return l.colorSpace=Ki,l.anisotropy=4,l}function pn(t,o=18){return new dc(t.map(([e,n])=>new q0(e,n)),o)}const rc=[-.57,-.834];function Ru(t,o,e){const n=(c,i,f,v,...h)=>{const x=new Io;x.name=c,x.position.set(i,cl(i,f),f);for(const b of h)b.castShadow=b.receiveShadow=!0,x.add(b);o.add(x),e.push({x:i,z:f,r:v})},r=mo.bollards.find(c=>c.id==="np-bollard-east"),s=pn([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),a=pn([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(r.id,r.at[0]+.191,r.at[1],.12,new c0(s,t.ironGreen),new c0(a,t.ceramicWhite));const l=qh.find(c=>c.id==="o13"),m=new Ke;for(let c=0;c<27;c++){const i=c*2*Math.PI/27,f=Math.sin(i),v=-Math.cos(i);m.seed=c/27,m.obox(.22*f,.22*v,-v,f,.039,.028,c%9===0?-.015:.16,.747)}const g=pn([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),u=pn([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",l.x+rc[0],l.z+rc[1],.24,new c0(m.build(),t.timberBench),new c0(g,t.ironBlack),new c0(u,t.steel))}function Cu(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Ke,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),r=o.vertex([0,.009,0],[0,1,0],0,0);let s=[];for(const[l,m,g]of t){const u=g*Math.PI/180,c=Array.from({length:e},(i,f)=>{const v=2*Math.PI*f/e,h=Math.cos(v),x=Math.sin(v),b=h*l/1e3,y=x*l/1e3;return o.vertex([b,m/1e3,y],[h*Math.sin(u),Math.cos(u),x*Math.sin(u)],b,y)});for(let i=0;i<e;i++){const f=(i+1)%e;s.length?(o.tri(s[i],c[i],c[f]),o.tri(s[i],c[f],s[f])):o.tri(n,c[i],c[f])}s=c}for(let l=0;l<e;l++)o.tri(r,s[(l+1)%e],s[l]);const a=Be({key:"elena-lawn-cover",surface:`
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
}`}),d=new c0(o.build(),a);return d.name="elena-lawn-cover",d.position.set(-154.68,.098,61.42),d.receiveShadow=!0,d}function Fu(t,o){const e=(g,u,c=t.painted)=>{const i=mo.furniture.find(v=>v.id===g),f=new c0(u.build(),c);f.name=g+(c===t.painted?"":"-canopy"),f.rotation.y=(i.turn??0)*Math.PI/180,f.position.set(i.at[0],Yn,i.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function n(g,u,c,i,f=!1){const v=c+i*.21;for(const h of[u-.21,u+.21]){for(const x of[v,c-i*.21])g.box(h-.015,0,x-.015,h+.015,x===v?.85:f?.62:.42,x+.015);f&&g.box(h-.02,.62,c-.23,h+.02,.66,c+.23)}g.box(u-.23,.42,c-.23,u+.23,.46,c+.23);for(let h=0;h<4;h++){const x=.515+.097*h;g.box(u-.225,x,v-.016,u+.225,x+.072,v+.016)}}const r=new Ke,s=new Ke;r.box(-.9,.725,-.45,.9,.755,.45);for(const g of[-1,1]){for(const u of[-.84,.84])r.box(u-.02,0,g*.39-.02,u+.02,.725,g*.39+.02);for(const u of[-.55,0,.55])n(r,u,g*.75,g)}n(s,0,0,1,!0),e("np-patio-dining-a",r),e("np-patio-armchair",s);const a=new Ke,d=new Ke;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const l=.79;for(let g=0;g<4;g++){const u=g*Math.PI/2,c=Math.cos(u),i=Math.sin(u),f=(v,h,x)=>[v*c-x*i,h,v*i+x*c];d.quad(f(-l,2.33,l),f(l,2.33,l),f(.03,2.77,.03),f(-.03,2.77,.03)),d.quad(f(-l,2.24,l),f(l,2.24,l),f(l,2.33,l),f(-l,2.33,l))}e("np-patio-parasol",a);const m=Be({key:"np-patio-canvas",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",d,m)}function Nu(t,o){const e=new Io;e.name="props";const n=[],r=[];for(const y of o.signs){const k=y.h??(y.text.length<=3?.18:.22),z=new Cr(y.w,k),S=Qr(Lu(y.text,y.w,y.darkTiles),new ue(.8,.8,.76),"sign-"+y.text.replace(/\s/g,"")),p=new c0(z,S);p.position.set(y.x+y.nx*.012,y.y,y.z+y.nz*.012),p.lookAt(y.x+y.nx,y.y,y.z+y.nz),e.add(p)}const s=pn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=pn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),d=pn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=pn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),m=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],g=pn(m,32),u=g.getIndex().array,c=(m.length-1)*6,i=[],f=[];for(let y=0;y<u.length;y+=c){const k=y+c;i.push(...u.subarray(y,k-6)),f.push(...u.subarray(k-6,k))}g.setIndex(i.concat(f)),g.clearGroups(),g.addGroup(0,i.length,0),g.addGroup(i.length,f.length,1);const v=Be({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${He.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${Pe.ox},${Pe.oz}), vec2(${Pe.cx},${Pe.cz})));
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
    }`}),h=(y,k,z,S,p="none",M=!1,P=0)=>{const A=P?new c0(g,[v,t.soil]):new c0(M?d:S?s:a,M?t.ceramicBlue:t.pot);P&&!S&&A.scale.set(.66,.64,.66),A.position.set(y,k+(P?.012*(S?1:.7):.03),z);const G=new c0(l,P?v:t.pot);G.position.set(y,k,z),G.scale.setScalar(S?1:.7),G.receiveShadow=!0,e.add(G),A.rotation.y=y*3.1,A.castShadow=!0,A.receiveShadow=!0,e.add(A);const T=S?.5:M?.55:.31;n.push({x:y,y:k+T+(P&&S?.47-P*.055:S?.45:.26),z,r:P&&S?.46:S?.48:.28,n:S?520:180,flower:p,hall:!!P}),r.push({x:y,z,r:S?.38:.25})};for(const y of[-1,1]){const[k,z]=pt(Pe,8.25,y);h(k,He,z,!0,"none",!1,y)}const x=new Ke,b=new Ke;for(const[y,k]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,S]=pt(Pe,y,k),p=(M,P,A,G,T,_,I)=>{const[E,D]=pt(Pe,y+P,k+A);M.obox(E,D,Pe.ax,Pe.az,G,T,He+_,He+I)};p(x,0,0,.677,.395,0,.255),p(b,0,0,.636,.357,.255,.292);for(const M of[-1,1])p(x,M*.33,0,.04,.42,.255,.314),p(x,0,M*.19,.62,.04,.255,.314);r.push({x:z,z:S,r:.25}),n.push({x:z,y:He+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let M=0;M<3;M++){const[P,A]=pt(Pe,y+.24*M,k);n.push({x:P,y:He+.81+M*.23+(k>0?.12:0),z:A,r:.34+.03*M,n:235,hall:!0})}}for(const y of[new c0(x.build(),t.painted),new c0(b.build(),t.soil)])y.castShadow=y.receiveShadow=!0,y.name="elena-hedge-bed",e.add(y);for(const[y,k,z]of[[1.78,-W0+.35,!0],[1.68,W0-.35,!0],[5.6,-W0+.3,!1]]){const[S,p]=pt(po,y,k);h(S,y0,p,z,"none",!z)}for(const y of[-1,1]){const[k,z]=pt(J0,rs-1.72,y*.86);h(k,y0,z,!1,"red")}h(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),h(-146,0,47.6,!1,"red");{const y=new Ke,[k,z]=pt(po,5.75,W0-.28),S=po.ax,p=po.az;for(let P=-2;P<=2;P++)y.obox(k+po.cx*P*.082,z+po.cz*P*.082,S,p,1.5,.074,.42,.46);for(const P of[.55,.67,.79])y.obox(k+po.cx*.17,z+po.cz*.17,S,p,1.5,.045,P,P+.105);for(const P of[-.65,.65])y.obox(k+S*P,z+p*P,S,p,.06,.4,0,.42),y.obox(k+S*P+po.cx*.17,z+p*P+po.cz*.17,S,p,.05,.05,.42,.9);const M=new c0(y.build().translate(0,y0,0),t.timberBench);M.castShadow=!0,M.receiveShadow=!0,e.add(M),r.push({x:k+S*.5,z:z+p*.5,r:.35},{x:k-S*.5,z:z-p*.5,r:.35})}return Fu(t,e),e.add(Cu()),Ru(t,e,r),{group:e,balls:n,obstacles:r}}class to{constructor(o,e,n=!0){Se(this,"mats",[]);Se(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new Zi(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,n){const r=[];if(e){const s=new Map;for(let a=0;a<this.mats.length;a++){const d=this.mats[a].elements,l=Math.floor(d[12]/e)+","+Math.floor(d[14]/e);let m=s.get(l);m||s.set(l,m=[]),m.push(a)}for(const a of s.values()){const d=this.geo.clone();d.setAttribute("aSeed",new W2(Float32Array.from(a,g=>g+1),1));const l=new to(d,this.mat,this.cast);for(const g of a)l.mats.push(this.mats[g]),l.cols.push(this.cols[g]);d.computeBoundingSphere(),d.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const m=l.build(o);n&&Vu(m,n),r.push(m)}}else{const s=this.build(o);s&&r.push(s)}return r}}const i1=new X0,Un=new Cd;function Vu(t,o){const e=t.geometry,n=e.index.count;e.setIndex([...e.index.array,...o]);const r=()=>e.setDrawRange(0,n);r(),t.onBeforeShadow=r,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const s=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const d=new it;t.onBeforeRender=(l,m,g)=>{if(i1.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),Un.setFromProjectionMatrix(i1),!Un.intersectsBox(s)){t.count=0;return}const u=t.boundingSphere;d.setFromMatrixPosition(g.matrixWorld),d.distanceToSquared(u.center)>(u.radius+4.5)**2?e.setDrawRange(n,o.length):r()}}function Bu(t){const o=new Map,e=new Pl,n=new it;for(const s of t){e.setFromBufferAttribute(s.getAttribute("position")),e.getCenter(n);const a=Math.floor(n.x/4),d=Math.floor(n.z/4),m=4*(Math.floor(a/2)*1024+Math.floor(d/2))+2*(a&1)+(d&1);let g=o.get(m);g||(g={box:new Pl,pieces:[]},o.set(m,g)),g.box.union(e),g.pieces.push(s)}t.length=0;let r=0;return[...o.keys()].sort((s,a)=>s-a).map(s=>{const{box:a,pieces:d}=o.get(s),l=r;for(const m of d)t.push(m),r+=(m.index??m.getAttribute("position")).count;return{start:l,end:r,box:a.expandByScalar(.001)}})}function $u(t,o){const e=t.geometry,n=()=>e.setDrawRange(0,e.index.count);n(),t.onBeforeShadow=n,t.onAfterRender=n,t.onBeforeRender=(r,s,a)=>{i1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(t.matrixWorld),Un.setFromProjectionMatrix(i1);let d=0,l=o.length-1;for(;d<=l&&!Un.intersectsBox(o[d].box);)d++;if(d>l){e.setDrawRange(0,0);return}for(;l>d&&!Un.intersectsBox(o[l].box);)l--;const m=o[d].start;e.setDrawRange(m,o[l].end-m)}}function Uu(t,o,e){const n=t.geometry,r=n.index.count,s=n.getAttribute("position").array,a=(g,u)=>{const c=new uo;return c.setAttribute("position",new Fr(s.subarray(g,u),3)),c.computeBoundingSphere(),c.boundingSphere},d=a(0,o*3),l=a(o*3,s.length),m=()=>n.setDrawRange(0,r);m(),t.onBeforeShadow=m,t.onAfterRender=m,t.onBeforeRender=(g,u,c)=>{i1.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(t.matrixWorld),Un.setFromProjectionMatrix(i1);const i=Un.intersectsSphere(d)?0:e,f=Un.intersectsSphere(l)?r:e;n.setDrawRange(i,f-i)}}function Mr(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],r=[];for(const[d,l]of o)e.push(d,l,-Math.abs(d)*.35),n.push(d/t+.5,l),r.push(0,0,1);const s=[];for(let d=1;d<o.length-1;d++)s.push(0,d,d+1);const a=new uo;return a.setAttribute("position",new G0(e,3)),a.setAttribute("normal",new G0(r,3)),a.setAttribute("uv",new G0(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function fi(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],r=[];for(const[d,l]of e)n.push(d,l,-Math.abs(d)*o-l*l*.12),r.push(d/t+.5,l);const s=[];for(let d=1;d<e.length-1;d++)s.push(0,d,d+1);const a=new uo;return a.setAttribute("position",new G0(n,3)),a.setAttribute("uv",new G0(r,2)),a.setIndex(s),a.computeVertexNormals(),a}function Ou(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[s,[a,d,l]]of n.entries())for(let m=0;m<=6;m++){const g=m/3-1,u=d*g+a*.19,c=a*(1-.15*g*g*a+.019*Math.sin(8*g)*a),i=l+a*(.066*g+.085*g*g+.033*Math.cos(9*g)*a);if(t.push(Math.cos(u)*c,i,Math.sin(u)*c),o.push(m/6,a),s&&m){const f=s*7+m;e.push(f-8,f-7,f,f-8,f,f-1)}}const r=new uo;return r.setAttribute("position",new G0(t,3)),r.setAttribute("uv",new G0(o,2)),r.setIndex(e),r.computeVertexNormals(),r}function pi(t=3){const o=[],e=[],n=[];for(let s=0;s<t;s++){const a=s/t*Math.PI*2,d=o.length/3,l=[[0,0,0]];for(let m=0;m<=6;m++){const g=(m/6-.5)*1.6,u=1-Math.abs(g)*.3,c=a+g*.55;l.push([Math.cos(c)*u,Math.sin(c)*u,.25+Math.abs(g)*.1])}for(const m of l)o.push(m[0],m[2],m[1]),e.push(.5+m[0]*.5,.5+m[1]*.5);for(let m=1;m<l.length-1;m++)n.push(d,d+m,d+m+1)}const r=new uo;return r.setAttribute("position",new G0(o,3)),r.setAttribute("uv",new G0(e,2)),r.setIndex(n),r.computeVertexNormals(),r}function Hu(t=22,o=.75){const e=[],n=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let l=0;l<t;l++){const m=(l/(t-1)-.5)*Math.PI*1.25,g=Math.sin(m),u=Math.cos(m),c=o*(.94+.06*Math.cos(8.4*l)),i=e.length/3,f=h=>-h*h*(.14+.04*Math.sin(4*l))*(.6+Math.abs(m)),v=4;for(let h=0;h<=v;h++){const x=h/v,b=x*c,y=[.003,.021,.018,.014,.004][h],k=g*b,z=.55+u*b,S=f(x)+Math.abs(g)*.05*x;e.push(k-u*y,z+g*y,S,k,z,S+y*.52,k+u*y,z-g*y,S-y*.15),n.push(0,x,.5,x,1,x)}for(let h=0;h<v;h++)for(let x=0;x<2;x++){const b=i+h*3+x;r.push(b,b+1,b+4,b,b+4,b+3)}}const d=new uo;return d.setAttribute("position",new G0(e,3)),d.setAttribute("uv",new G0(n,2)),d.setIndex(r),d.computeVertexNormals(),d}function Yu(t=2.6,o=34){const e=[],n=[],r=[],s=m=>new it(0,t*(.42*Math.sin(m*Math.PI*.62)-.3*m*m),-m*t),a=m=>s(Math.min(1,m+.01)).sub(s(Math.max(0,m-.01))).normalize();{const g=e.length/3;for(let u=0;u<=14;u++){const c=u/14,i=s(c),f=.035*(1-c*.8);e.push(i.x-f,i.y+.01,i.z,i.x+f,i.y+.01,i.z),n.push(.45,c,.55,c)}for(let u=0;u<14;u++){const c=g+u*2;r.push(c,c+1,c+3,c,c+3,c+2)}}const d=new it(0,1,0);for(let m=0;m<o;m++){const g=.1+m/o*.88,u=s(g),c=a(g);for(const i of[-1,1]){const f=(.7*Math.sin(Math.min(1,g*1.05+.08)*Math.PI)+.14)*(.9+.2*((m*7+(i>0?3:0))%5)/5),v=new it(i*.78,.3-g*.35,0).addScaledVector(c,.5).normalize(),h=e.length/3,x=3;for(let b=0;b<=x;b++){const y=b/x,k=u.clone().addScaledVector(v,f*y).addScaledVector(d,-.22*f*y*y),z=.042*(1-y*.75);e.push(k.x-c.x*z,k.y-c.y*z,k.z-c.z*z,k.x+c.x*z,k.y+c.y*z+.004,k.z+c.z*z),n.push(0,y,1,y)}for(let b=0;b<x;b++){const y=h+b*2;r.push(y,y+1,y+3,y,y+3,y+2)}}}const l=new uo;return l.setAttribute("position",new G0(e,3)),l.setAttribute("uv",new G0(n,2)),l.setIndex(r),l.computeVertexNormals(),l}function Xu(){const t=[],o=[],e=[],n=a=>new it(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),r=new it(0,1,0);for(let a=0;a<6;a++){const d=a===5?.12:a%2?1:-1,l=n(.12+a*.176),m=new it(d*.85,.12,a===5?-1:-.55).normalize(),g=.3-.012*a,u=new it().crossVectors(m,r).normalize();for(let c=0;c<6;c++){const i=(c+1)/6,f=l.clone().addScaledVector(m,g*i).addScaledVector(r,-.17*i*i),v=.098*(1-.45*Math.abs(i-.45));for(const h of[-1,1]){const x=u.clone().multiplyScalar(h).addScaledVector(m,.35).addScaledVector(r,-.22).normalize(),b=m.clone().multiplyScalar(v*.24),y=t.length/3,k=f.clone().addScaledVector(x,v*.5),z=f.clone().addScaledVector(x,v);for(const S of[f,k.clone().add(b),z,k.clone().sub(b)])t.push(S.x,S.y,S.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(y,y+1,y+2,y,y+2,y+3)}}}const s=new uo;return s.setAttribute("position",new G0(t,3)),s.setAttribute("uv",new G0(o,2)),s.setIndex(e),s.computeVertexNormals(),s}const ao=new X0,Jo=new _s,Bo=new Rr,Eo=new it,ro=new it;function be(t,o,e,n,r,s,a,d,l){Bo.set(r,s,a,"YXZ"),Jo.setFromEuler(Bo),Eo.set(o,e,n),ro.set(d,d,d),ao.compose(Eo,Jo,ro),t.add(ao,l)}function Qe(t,o=0){return o===1?new ue(w(t,.04,.075),w(t,.12,.2),w(t,.03,.055)):o===2?new ue(w(t,.09,.15),w(t,.18,.27),w(t,.045,.08)):new ue(w(t,.05,.11),w(t,.15,.27),w(t,.03,.065))}function Wo(t){return new ue(w(t,.55,.78),w(t,.015,.05),w(t,.2,.36))}function Zu(t,o,e,n,r=[]){var yl;const s=new Io;s.name="foliage";const a=Ut(20261212),d=new to(Mr(),t.leaves),l=new to(Mr(.55),t.leaves),m=new to(Mr(.7),t.leaves),g=new to(pi(3),t.bracts),u=new to(pi(5),t.bracts,!1),c=new to(Hu(),t.fronds),i=new to(Yu(),t.fronds),f=new to(fi(.16),t.fronds),v=new to(Xu(),t.leaves),h=new to(fi(.05,.2),t.leaves,!1),x=[],b=[],y=new to(pi(3),t.bracts,!1),k=new to(Mr(.5),t.bark,!1),z=new to(fi(.035,.15),t.leaves,!0),S=Ut(4242),p=new Ke,M=[],P=[],A=[],G=[],T=[],_=[],I=Math.max(.3,e),E=I===.5;if(E)for(const W of[t.fronds,t.bark])W.defines={...W.defines,GATE_PLANT_AO:1};const D=(W,L,Z,J,K,ot,B,U,Q=M)=>{const X=Math.hypot(J-W,K-L,ot-Z),lt=new Lo(U,B,X,7,1,!0);lt.translate(0,X/2,0);const ht=new it(J-W,K-L,ot-Z).normalize();lt.applyQuaternion(new _s().setFromUnitVectors(new it(0,1,0),ht)),lt.translate(W,L,Z),Q.push(lt)},R=(W,L)=>.055*Math.sin(18*W.x+13*W.y+22*W.z+L),j=(W,L,Z,J,K)=>{const ot=new ks(J,J>.3?2:1),B=ot.getAttribute("position");for(let U=0;U<B.count;U++){const Q=new it().fromBufferAttribute(B,U),X=1+R(Q,W);B.setXYZ(U,Q.x*X,Q.y*X*K,Q.z*X)}ot.translate(W,L,Z),x.push(ot)},q=(W,L,Z,J,K,ot,B=d,U=.09,Q,X=a)=>{j(W,L,Z,J*.94,.85);const lt=Math.round(K*I);for(let ht=0;ht<lt;ht++){const st=X()*2-1,tt=X()*Math.PI*2,O=J*(.79+.14*Math.cbrt(X())),nt=Math.sqrt(1-st*st)*Math.cos(tt),ct=Math.sqrt(1-st*st)*Math.sin(tt),rt=W+nt*O,at=L+st*O*.85,ft=Z+ct*O;if(!(at<.02))if(Q&&X()<Q.frac)be(Q.sc,rt,at,ft,X()*6,X()*6,X()*6,Q.size*w(X,.7,1.3),Q.col());else{const vt=Math.atan2(nt,ct);be(B,rt,at,ft,Math.acos(Math.max(-1,Math.min(1,st)))+w(X,-.5,.5),vt+w(X,-.6,.6),w(X,-.6,.6),U*w(X,.75,1.25),Qe(X,ot))}}};for(const W of r){const L=W.hall||W.retired?ts([d.mats,d.cols,u.mats,u.cols,x]):void 0;q(W.x,W.y,W.z,W.r,Math.round(W.n*1.6),1,d,.092,W.flower==="red"?{col:()=>new ue(.72,w(a,.01,.05),.03),frac:.14,sc:u,size:.032}:void 0),L==null||L()}const C=Ut(2520),F=(W,L,Z,J,K,ot,B,U)=>{const Q=He+(J+Z)/2,[X,lt]=pt(Pe,W,L),ht=He+Z+.04;D(X,He+(W===8.25?.43:.28),lt,X,ht,lt,.029,.019);for(const rt of[-1,1]){const[at,ft]=pt(Pe,W+K*rt*.45,L+ot*rt*.4);D(X,ht,lt,at,Q,ft,.017,.007)}const st=new ks(1,4),tt=st.getAttribute("position"),O=rt=>Math.sign(rt)*Math.pow(Math.abs(rt),W===8.25?.72:.51);for(let rt=0;rt<tt.count;rt++){const at=tt.getX(rt),ft=tt.getY(rt),vt=tt.getZ(rt),wt=Math.sin(at*7+ft*6+vt*5+W*L),xt=W===8.25?1+.095*wt+.075*Math.cos(10*vt-5*at+L)+.08*ft:1+.047*wt,[jt,kt]=pt(Pe,W+O(at)*K*xt,L+B*ft+O(vt)*ot*xt*(.94+.1*ft));tt.setXYZ(rt,jt,Q+(O(ft)*xt+B*vt*2)*(J-Z)/2,kt)}st.computeVertexNormals(),x.push(st);const nt=new it,ct=new it;for(let rt=0;rt<U*I;rt++){const at=Math.floor(C()*tt.count/3)*3;nt.fromBufferAttribute(tt,at).lerp(ct.fromBufferAttribute(tt,at+1),C()),nt.lerp(ct.fromBufferAttribute(tt,at+2),C()**2);const ft=Math.atan2(nt.x-X,nt.z-lt)+w(C,-.85,.85),vt=Math.PI/2-(nt.y-Q)*1.8+w(C,-.7,.7),wt=Ve.smoothstep((nt.y-Q)/(J-Z),.11,.46),xt=Qe(C,1).multiplyScalar(w(C,.55,1.22)+(nt.y-Q)*.45);W===8.25&&xt.multiplyScalar(.57+.23*wt),xt.multiply(new ue(.71+1.85*wt,.77+1.21*wt,.78+.24*wt)),be(d,nt.x,nt.y,nt.z,vt,ft,C()*6.28,w(C,.055,rt%9===0?.19:.12),xt)}};F(8.25,-1,.49,1.36,.41,.42,-.065,1450),F(8.25,1,.47,1.16,.42,.47,.087,1450),F(9.55,-.91,.34,1.22,.72,.31,-.02,1300),F(10.08,.92,.35,1.37,.73,.37,.02,1550),F(11.15,-.93,.35,1.36,.73,.3,.015,1300),F(11.55,.94,.35,1.48,.68,.36,-.03,1500),Gu(l,I,x,D);const N=Ut(2202),[$,V]=pt(Pe,9.66,-.94),Y=He+1.99,[H,dt]=pt(Pe,9.636,-.93);D(H,He+.28,dt,$,Y,V,.055,.034);const yt=new Cr(1,1,1,9),qt=yt.getAttribute("position");for(let W=0;W<qt.count;W++){const L=Math.floor(W/2)/9;qt.setXYZ(W,qt.getX(W)*.043*(1-L**3),.26*L-1.06*L*L,.45*(1-(1-L)**2))}yt.computeVertexNormals();const Pt=new to(yt,t.fronds),At=Ut(2519);for(let W=0;W<86;W++){const L=W%5===0,Z=L?w(At,-1.65,-1.16):w(At,-.41,.18),J=W*2.4,K=w(At,-.42,.42),ot=L?w(At,.39,.69):w(At,.7,1.14),U=-(Pe.cx*Math.sin(J)+Pe.cz*Math.cos(J))*(.45*Math.cos(Z)-.8*Math.sin(Z)),Q=(Q0.hw-.97)/Math.max(.01,U);be(Pt,$,Y,V,Z,J,K,Math.min(ot,Q),Qe(At,2).multiplyScalar(w(At,.32,1.02)))}for(let W=0;W<290;W++)N();for(const W of[-1,1]){const[L,Z]=pt(Pe,W<0?11.15:11.55,W*.94),J=He+2.44;D(L,He+.25,Z,L,J,Z,.046,.025);for(let K=0;K<8;K++){const ot=K===0,B=w(N,10,12.8),U=W*w(N,.23,1),Q=w(N,3.24,3.61),[X,lt]=ot?pt(Pe,W<0?10.48:11.06,W<0?-.17:.09):pt(Pe,B,U),ht=ot?W<0?3.5:3.38:Q;D(L,J,Z,X,ht,lt,.021,.006),q(X,ht,lt,w(N,.24,.43),240,2,d,.12,{col:()=>Wo(N),frac:.027,sc:g,size:.054},N)}}const $t=Ut(2521);for(const W of[-1,1]){const[L,Z]=pt(Pe,W<0?11.15:11.55,W*.94),[J,K]=pt(Pe,W<0?10.35:10.83,W*.17),ot=He+2.75;D(L,He+2.44,Z,J,ot,K,.018,.009);for(let B=0;B<7;B++){const U=.22+.13*B,Q=[L+(J-L)*U,ot-.31*(1-U),Z+(K-Z)*U],X=W<0?10.5:11,[lt,ht]=pt(Pe,X+w($t,-.32,.32),W*(.64-.79*U+w($t,-.14,.14))),st=w($t,2.82,3.13);D(...Q,lt,st,ht,.008,.002);for(let tt=0;tt<56*I;tt++){const O=w($t,.18,1);be(d,Q[0]+O*(lt-Q[0]),Q[1]+O*(st-Q[1]),Q[2]+O*(ht-Q[2]),w($t,.3,2.95),tt*2.4,$t()*6.28,w($t,.068,.145),Qe($t,2).multiplyScalar(w($t,.7,1.65)))}}}for(const W of[-1,1]){const L=zo.a0+(W<0?1.7:1.1),[Z,J]=pt(Pe,L,W*(zo.path+.14)),K=He+.49;D(Z,He,J,Z,K,J,.032,.019);for(let ot=0;ot<5;ot++){const[B,U]=pt(Pe,L+w(N,-.35,.35),W*w(N,.5,1.02)),Q=K+w(N,.08,W<0?.86:.49);D(Z,K,J,B,Q,U,.014,.005),q(B,Q,U,w(N,.18,.32),118,2,d,.115,void 0,N)}}const Nt=Ut(3164),{from:pe,to:Wt}=io.lane,ce=a0(Wt,[Wt[0]-pe[0],Wt[1]-pe[1]]),we=a0(pe,[Wt[0]-pe[0],Wt[1]-pe[1]]),te=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Ht=[];for(const[W,[L,Z,J,K]]of te.entries()){const[ot,B]=pt(ce,-L,Z),U=J+w(Nt,-.04,.04);D(ot,0,B,ot,U,B,.078,.055);const Q=W===1||W===3;if(Q){Ht.push(new it(ot,U,B));const X=new zl(.055,7,-Math.PI/2);M.push(X.rotateX(-Math.PI/2).translate(ot,U,B))}for(let X=0;X<19;X++){const lt=(X<6?.15:.66)+Nt()*.61,ht=K*w(Nt,.64,1.04),st=Qe(Nt,2);Q&&st.multiplyScalar(X<6?.71:.52),be(c,ot,U,B,-lt,2.4*X+W,.19*Math.sin(3*W+X),ht,st)}}const Re=Ut(28002967);for(const{x:W,y:L,z:Z}of Ht){const J=Re()*Math.PI*2;for(let K=0;K<24;K++){const ot=K/23,B=1.07+1.43*ot+w(Re,-.18,.18),U=J+2.4*K+w(Re,-.24,.24),Q=w(Re,-.5,.5),X=w(Re,.33,.435),lt=Qe(Re,2).multiplyScalar(w(Re,.37,.65));lt.r*=1+.37*ot,be(c,W,L,Z,-B,U,Q,X,lt)}}const le=2*tc.length*3*32;for(let W=0;W<le*5;W++)Nt();const Qt=new Float32Array(f.geo.getAttribute("position").count);f.geo.setAttribute("aSeed",new Fr(Qt.fill(384),1));const ye=Al.trees[0],[_e,ge]=ye.point,se=ts([d.mats,d.cols,x]);q(_e,1.65,ge,.65,820,1,d,.08),se(),T.push({x:_e,z:ge,r:.14});const Xt=(W=!1)=>ts([...[d,l,m,g,u,c,i,f,h,y,k,z].flatMap(L=>[L.mats,L.cols]),...W?[]:[T,_],x,b,M,A,G,p.idx]),et=a0(O0.origin,O0.along),St=o.beds;let ut=!1,Et=!1;for(let W=0;W<St.length;W++){const L=St[W];if(L.width<.3)continue;const[Z,J]=me(vo,L.x,L.z),K=Z>.7&&Z<2.2&&J<0&&J>-1.55,[ot,B]=me(Pe,L.x,L.z),U=L.lane==="elena-north"&&(Math.abs(ot+2.86)<.12&&Math.abs(B)<2.42||L.nx<0&&Math.abs(L.s-23.85)<.1),[Q,X]=me(et,L.x,L.z),lt=L.lane==="cervantes"&&Math.abs(Q-.72)<.1&&Math.abs(X+.6)<.1,ht=L.lane==="cervantes"&&Math.abs(Q+1.08)<.1&&Math.abs(X+.6)<.1,st=Math.abs(J+1.643)<.04,tt=L.lane==="cervantes"&&Math.abs(Z-1.44)<.04&&(st||Math.abs(J+2.243)<.04),[O,nt]=me(m0,L.x,L.z),ct=L.lane==="cervantes"&&O>-6.71&&O<-4.59&&Math.abs(nt-1.397)<.01;ct&&(ut=!0);const rt=L.lane==="cervantes"&&O>-7.31&&O<-3.98&&Math.abs(nt+1.403)<.01;rt&&(Et=!0);const at=ct||rt?ts([x,d.mats,d.cols,m.mats,m.cols,u.mats,u.cols,f.mats,f.cols]):tt?ts([x,d.mats,d.cols,u.mats,u.cols]):lt||ht?ts([x,b,d.mats,d.cols,u.mats,u.cols]):U?Xt(!0):L.lane==="cervantes"&&(K||yi(L.x,L.z))?Xt():void 0,vt=L.lane==="cervantes"&&Math.abs(X+.6)<.1&&Q>-1.8&&Q<-1.4?ts([x,b,d.mats,d.cols,u.mats,u.cols]):void 0,xt=L.lane==="elena-north"&&L.nx<0&&L.s>25&&L.s<27?{cores:x.length,soil:b.length,batches:[d,l,m,f,u,z].map(Mt=>({batch:Mt,first:Mt.mats.length}))}:void 0,jt=St[W-1];jt&&jt.lane===L.lane&&Math.hypot(jt.x-L.x,jt.z-L.z)<.9;const kt=Math.floor(L.s/6.5)+(L.nx>0?100:0),gt=Ut(kt*7919+L.lane.length*31)(),Dt=L.width;{const Mt=Math.min(.42,Dt*.55),bt=[new ue(.85,.8,.72),new ue(.75,.22,.42),new ue(.45,.3,.75),new ue(.9,.55,.08)][Math.floor(Ut(kt*31+7)()*4)];Dt>.8&&W%3===1&&q(L.x,.45,L.z,Math.min(.5,Dt*.4),180,0,d,.08),q(L.x,.18,L.z,Mt,150,0,d,.07,{col:()=>bt.clone().multiplyScalar(w(a,.8,1.1)),frac:.16,sc:u,size:.026})}{const Mt=L.lane==="garden"?He:0,bt=-L.nz,It=L.nx;if(W%2===0&&Dt>.35){const Ft=new da(1,12,6,0,Math.PI*2,0,Math.PI/2);Ft.scale(Math.min(.6,Dt*.6),.2+.06*S(),.45),Ft.rotateY(Math.atan2(L.nx,L.nz)),Ft.translate(L.x,Mt+.08,L.z),b.push(Ft);const Rt=Ut(W*977+kt)();if(Rt<.5){const Zt=Math.min(.62,Dt*.5)*w(S,.85,1.15);if(q(L.x,Mt+.14+Zt*.75,L.z,Zt,560,0,d,.095,S()<.35?{col:()=>new ue(.9,.86,.8),frac:.06,sc:u,size:.02}:void 0,S),L.lane==="elena-north"&&L.nx<0&&Math.abs(L.s-29.25)<.1){const ee=Ut(2461),de=new it(0,1,0);for(let Ae=0;Ae<Math.round(560*Math.sqrt(I));Ae++){const Ne=w(ee,-.63,1),Oe=ee()*Math.PI*2,je=Math.sqrt(1-Ne*Ne),Ze=new it(je*Math.cos(Oe),Ne,je*Math.sin(Oe)),o0=Ze.clone().multiplyScalar(.94*Zt);o0.multiplyScalar(.94+R(o0,L.x));const p0=new it(L.x+o0.x,Mt+.14+Zt*.75+.85*o0.y,L.z+o0.z);for(let x0=0;x0<4;x0++){const d0=Oe+2.4*x0,w0=Ze.clone().add(new it(.71*Math.cos(d0),w(ee,-.28,.68),.71*Math.sin(d0))).normalize();Jo.setFromUnitVectors(de,w0).multiply(new _s().setFromAxisAngle(de,ee()*Math.PI)),ro.setScalar(w(ee,.082,.132)),l.add(ao.compose(p0,Jo,ro),Qe(ee,1).multiplyScalar(w(ee,.72,1.62)))}}}}else if(Rt<.72){const Zt=Rt>.56,ee=Math.round(120*I);for(let de=0;de<ee;de++){const Ae=S()*Math.PI*2,Ne=Math.sqrt(S())*Math.min(.32,Dt*.4),Oe=L.x+Math.cos(Ae)*Ne,je=L.z+Math.sin(Ae)*Ne,Ze=w(S,.5,.9)*(1-Ne*.8),o0=new ue(w(S,.12,.2),w(S,.2,.28),w(S,.12,.18));be(z,Oe,Mt+.1,je,w(S,-.35,.35)+(Ne>.2?.2:0),S()*6.3,w(S,-.3,.3),Ze,o0),Zt&&S()<.45&&be(u,Oe+w(S,-.03,.03),Mt+.1+Ze*.95,je+w(S,-.03,.03),S()*6,S()*6,S()*6,.022,new ue(w(S,.32,.42),w(S,.2,.26),w(S,.62,.78)))}}else{for(let ee=0;ee<16;ee++){const de=ee/16*Math.PI*2+S()*.3,Ae=ee<5?w(S,.15,.4):w(S,.6,1.15),Ne=new ue(w(S,.17,.22),w(S,.26,.32),w(S,.22,.27));be(f,L.x,Mt+.16,L.z,-Ae,de,0,w(S,.75,1),Ne)}T.push({x:L.x,z:L.z,r:.3})}}const Tt=Math.round(w(S,2,6)*I);for(let Ft=0;Ft<Tt;Ft++){const Rt=Dt/2+.16+Math.pow(S(),2)*.4,Zt=w(S,-.35,.35),ee=L.x-L.nx*Rt+bt*Zt,de=L.z-L.nz*Rt+It*Zt;S()<.7?be(y,ee,Mt+.004,de,-Math.PI/2+w(S,-.2,.2),S()*6.3,0,w(S,.025,.04),Wo(S)):be(k,ee,Mt+.006,de,-Math.PI/2+w(S,-.25,.25),S()*6.3,0,w(S,.05,.08),new ue(w(S,.45,.6),w(S,.3,.4),w(S,.12,.18)))}}if(gt<.2){const Mt=.75+.35*Ut(kt*13)(),bt=new Qo(.62,Mt,Math.min(Dt,.95)*.9);bt.lookAt(new it(L.nx,0,L.nz)),bt.translate(L.x,Mt/2,L.z),x.push(bt);const It=340;for(let Tt=0;Tt<It*I;Tt++){const Ft=a(),Rt=w(a,-.3,.3),Zt=Math.min(Dt,.95)*.45,ee=Ft<.35?w(a,-Zt,Zt):(Ft<.7?-1:1)*(Zt-.002),de=L.x-L.nz*Rt+L.nx*ee,Ae=L.z+L.nx*Rt+L.nz*ee,Ne=Ft<.35?Mt-.002:w(a,.05,Mt);be(l,de,Ne,Ae,w(a,-1.5,1.5),a()*6.3,w(a,-1,1),.065*w(a,.8,1.2),Qe(a,1))}}else if(gt<.62){if(W%2===0){const Mt=Math.min(.55,Dt*.55),bt=gt<.52;q(L.x,Mt*.95,L.z,Mt,160,0,d,.07,bt?{col:()=>new ue(w(a,.3,.4),w(a,.45,.55),w(a,.75,.9)),frac:.22,sc:u,size:.018}:{col:()=>new ue(.75,w(a,.02,.06),.04),frac:.08,sc:u,size:.025})}}else if(gt<.8){if(W%2===0){const Mt=Math.round(16*I);for(let bt=0;bt<Mt;bt++){const It=a()*Math.PI*2,Tt=w(a,.3,1.1);be(m,L.x+w(a,-.2,.2),w(a,.05,.3),L.z+w(a,-.2,.2),-Tt,It,0,w(a,.22,.38),Qe(a,0))}}}else if(gt<.88&&W%6===0&&Dt>.6){for(let Mt=0;Mt<3;Mt++){const bt=Mt/3*Math.PI*2+a(),It=w(a,.38,.5);q(L.x+Math.cos(bt)*.22,It*.95+w(a,0,.25),L.z+Math.sin(bt)*.22,It,200,0,d,.075,{col:()=>new ue(.9,.86,.78),frac:.05,sc:u,size:.02})}T.push({x:L.x,z:L.z,r:.35})}else q(L.x,.18,L.z,.3,90,0,d,.07);if(xt){const Mt=new X0().makeBasis(new it(we.ax,0,we.az),new it(0,1,0),new it(we.cx,0,we.cz)),bt=Mt.clone().setPosition(L.x,0,L.z).invert(),[It,Tt]=pt(we,L.s,1.2),Ft=ee=>Mt.clone().setPosition(It,0,Tt).scale(new it(1,1,ee)).multiply(bt),Rt=Ft(.4),Zt=Ft(.28);for(const{batch:ee,first:de}of xt.batches)for(let Ae=de;Ae<ee.mats.length;Ae++)ee.mats[Ae].premultiply(ee===f?Zt:Rt);for(let ee=xt.cores;ee<x.length;ee++)x[ee].applyMatrix4(Rt);for(let ee=xt.soil;ee<b.length;ee++)b[ee].applyMatrix4(Rt)}if(vt){vt();const Mt=Ut(25392463),bt=Ut(24632539),It=(Ne,Oe,je)=>{const[Ze,o0]=pt(et,Ne,Oe);return new it(Ze,je,o0)},Tt=new Qo(2,2,2,12,9,6).toNonIndexed(),Ft=Tt.getAttribute("position"),Rt=new it,Zt=new it;for(let Ne=0;Ne<Ft.count;Ne++){Rt.fromBufferAttribute(Ft,Ne),Zt.copy(Rt).clampScalar(-.73,.73),Rt.sub(Zt).setLength(.27).add(Zt);const{x:Oe,y:je,z:Ze}=Rt,p0=.356+(1.125-.071*Oe+.029*Math.sin(6*Oe+2*Ze)+.015*Math.sin(13*Oe-4*Ze)-.356)*(.5+.5*je),x0=Ve.smoothstep(p0,.51,.67),d0=-.872+.153*Ze+x0*(.061*Ze-.055+.013*Math.sin(8*Oe+5*je)),w0=It(-2.074+.49*Oe+.008*Math.sin(5*je+3*Ze),d0,p0);Ft.setXYZ(Ne,w0.x,w0.y,w0.z)}Tt.computeVertexNormals(),x.push(Tt);const ee=new Ms,de=new it,Ae=new it;for(let Ne=0;Ne<Ft.count;Ne+=3){ee.setFromAttributeAndIndices(Ft,Ne,Ne+1,Ne+2).getNormal(de);const je=-(de.x*et.cx+de.z*et.cz)<-.65?530:2450,Ze=Math.floor(ee.getArea()*je*Math.sqrt(I)+Mt());for(let o0=0;o0<Ze;o0++){if(Ae.lerpVectors(ee.a,ee.b,Mt()).lerp(ee.c,1-Math.sqrt(Mt())),Ae.y<.54)continue;const p0=Qe(Mt,1).multiplyScalar(w(Mt,.78,1.52)+.43*de.y);p0.r*=1.45,p0.b*=.78;const x0=w(Mt,.038,.067)*Ve.smoothstep(Ae.y,.53,.613);be(l,Ae.x,Ae.y,Ae.z,w(Mt,.25,2.7),Mt()*6.28,Mt()*6.28,x0,p0)}}for(const Ne of[-1.76,-1.974,-2.21,-2.406]){const Oe=It(Ne,-.473,.369),je=It(Ne-.03,-.527,.908);D(Oe.x,Oe.y,Oe.z,je.x,je.y,je.z,.014,.008);for(let Ze=0;Ze<5;Ze++){const o0=It(Ne+w(bt,-.114,.106),w(bt,-.639,-.412),w(bt,1.102,1.316));D(je.x,je.y,je.z,o0.x,o0.y,o0.z,.006,.002);for(let p0=0;p0<40*I;p0++)Ae.lerpVectors(je,o0,Math.sqrt(bt())),be(d,Ae.x,Ae.y,Ae.z,w(bt,.18,2.4),p0*2.4,bt()*6.28,w(bt,.045,.083),Qe(bt,2).multiplyScalar(w(bt,.73,1.37)));if(Ze%2===0)for(let p0=0;p0<5;p0++)Ae.lerpVectors(je,o0,w(bt,.91,1)),be(u,Ae.x,Ae.y,Ae.z,bt()*3,p0*2.4,bt()*6.28,w(bt,.016,.026),new ue(.39,.51,.92))}}}if(at==null||at(),tt){const Mt=Ut(st?22652539:25392265),bt=new ks(1,3),It=bt.getAttribute("position"),Tt=Oe=>Math.sign(Oe)*Math.pow(Math.abs(Oe),.69);for(let Oe=0;Oe<It.count;Oe++){const je=Tt(It.getX(Oe)),Ze=Tt(It.getY(Oe)),o0=Tt(It.getZ(Oe)),p0=.013*Math.sin(10*o0+4*je)+.009*Math.cos(9*je-3*o0),x0=(st?.248-.094*o0:.435-.047*o0)+p0,d0=st?-.122+o0*.198:o0*.368,w0=st?-.012:.096,[V0,lo]=pt(vo,Z+je*((st?.327:.389)+p0),J+d0);It.setXYZ(Oe,V0,w0+(.5+.5*Ze)*(x0-w0),lo)}bt.computeVertexNormals(),x.push(bt);const Ft=new Ms,Rt=new it,Zt=new it,ee=new it,de=new it,Ae=new it,Ne=new X0;for(let Oe=0;Oe<It.count;Oe+=3){Ft.setFromAttributeAndIndices(It,Oe,Oe+1,Oe+2).getNormal(Rt);const je=-Rt.x*vo.ax-Rt.z*vo.az,Ze=Math.floor(2350*Math.sqrt(I)*Ft.getArea()*Math.max(.12,je,.88*Rt.y)+Mt());for(let o0=0;o0<Ze;o0++){if(Zt.lerpVectors(Ft.a,Ft.b,Mt()).lerp(Ft.c,1-Math.sqrt(Mt())),Zt.y<(st?.124:.185))continue;ee.set(0,1,0),Math.abs(Rt.y)>.94&&ee.set(1,0,0),ee.cross(Rt).normalize().applyAxisAngle(Rt,Mt()*6.28).addScaledVector(Rt,w(Mt,.31,1.03)).normalize(),de.crossVectors(ee,Rt).normalize().applyAxisAngle(ee,w(Mt,-.68,.68)),Ne.makeBasis(de,ee,Ae.crossVectors(de,ee));const p0=Qe(Mt,2).multiplyScalar(w(Mt,1.05,1.93)+.55*Math.max(0,Rt.y));p0.r*=1.38,p0.b*=.71;const[,x0]=me(vo,Zt.x,Zt.z),d0=Math.min(w(Mt,.048,.076),.82*(-1.53-x0));l.add(Ne.scale(Ae.set(1.18*d0,d0,d0)).setPosition(Zt),p0)}}}}if(ut){const W=Ut(24632539),L=new Qo(2,2,2,22,8,6).toNonIndexed(),Z=L.getAttribute("position"),J=new it,K=new it;for(let X=0;X<Z.count;X++){J.fromBufferAttribute(Z,X),K.copy(J).clampScalar(-.73,.73),J.sub(K).setLength(.27).add(K);const{x:lt,y:ht,z:st}=J,O=.36+(1.22-.032*lt+.047*Math.sin(6*lt+1.8*st)+.026*Math.sin(14*lt-3*st)-.36)*(.5+.5*ht),nt=Ve.smoothstep(O,.515,.695),ct=1.172+.202*st+nt*(.043*st-.036+.018*Math.sin(9*lt+4*ht)),[rt,at]=pt(m0,-5.55+1.285*lt,ct);Z.setXYZ(X,rt,O,at)}L.computeVertexNormals(),x.push(L);const ot=new Ms,B=new it;for(let X=0;X<Z.count;X+=3){ot.setFromAttributeAndIndices(Z,X,X+1,X+2).getNormal(B);const ht=-B.x*m0.cx-B.z*m0.cz<-.6?320:1900,st=Math.floor(ht*ot.getArea()*Math.sqrt(I)+W());for(let tt=0;tt<st;tt++){if(J.lerpVectors(ot.a,ot.b,W()).lerp(ot.c,1-Math.sqrt(W())),J.y<.528)continue;const O=Qe(W,2).multiplyScalar(w(W,.63,1.31)+.26*B.y);O.b*=.76;const nt=w(W,.042,.074)*Ve.smoothstep(J.y,.52,.61);be(l,J.x,J.y,J.z,w(W,.24,2.58),W()*6.28,W()*6.28,nt,O)}}const U=Ut(28002463),Q=Ut(24552463);for(const X of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[lt,ht]=pt(m0,X,1.56),[st,tt]=pt(m0,X+.026,1.48);D(lt,.364,ht,st,1.018,tt,.016,.009);for(let O=0;O<5;O++){const[nt,ct]=pt(m0,X+w(U,-.145,.114),w(U,1.34,1.56)),rt=w(U,1.23,1.446);D(st,1.018,tt,nt,rt,ct,.006,.002);for(let at=0;at<Math.round(31*I);at++){const ft=Math.sqrt(Q());be(d,st+ft*(nt-st),1.018+ft*(rt-1.018),tt+ft*(ct-tt),w(Q,.2,2.41),at*2.4,Q()*6,w(Q,.041,.079),Qe(Q,2))}if(O===1||O===4)for(let at=0;at<4;at++)be(u,nt,rt,ct,U()*6,at*2.4,U()*6,w(U,.014,.024),new ue(.37,.49,.85))}}}if(Et){const W=Ut(24642265),L=Ut(25392464),Z=new Qo(2,2,2,30,7,6).toNonIndexed(),J=Z.getAttribute("position"),K=new it,ot=new it,B=O=>.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<J.count;O++){K.fromBufferAttribute(J,O),ot.copy(K).clampScalar(-.62,.62),K.sub(ot).setLength(.38).add(ot);const{x:nt,y:ct,z:rt}=K,at=-5.635+1.96*nt,ft=B(at)+.041*Math.sin(8*at+3*rt)+.019*Math.cos(13*at-7*rt),vt=-.013+(.5+.5*ct)*(ft+.013),wt=-1.363+.294*rt+.048*Math.sin(4*at+ct)+.023*Math.sin(10*at+4*ct)-.04*ct*ct,[xt,jt]=pt(m0,at,wt);J.setXYZ(O,xt,vt,jt)}Z.computeVertexNormals(),x.push(Z);const U=new Ms,Q=new it,X=new it,lt=new it,ht=new it,st=new X0;for(let O=0;O<J.count;O+=3){U.setFromAttributeAndIndices(J,O,O+1,O+2).getNormal(Q);const nt=Q.x*m0.cx+Q.z*m0.cz,ct=1730*Math.max(.125,nt,.86*Q.y),rt=Math.floor(U.getArea()*ct*Math.sqrt(I)+L());for(let at=0;at<rt;at++){if(K.lerpVectors(U.a,U.b,L()).lerp(U.c,1-Math.sqrt(L())),K.y<.128)continue;X.set(0,1,0),Math.abs(Q.y)>.94&&X.set(1,0,0),X.cross(Q).normalize().applyAxisAngle(Q,L()*6.28).addScaledVector(Q,w(L,.29,1.19)).normalize(),lt.crossVectors(X,Q).normalize().applyAxisAngle(X,w(L,-.68,.68)),st.makeBasis(lt,X,ht.crossVectors(lt,X));const ft=w(L,.056,.092),vt=Qe(L,2).multiplyScalar(w(L,.85,1.57)+.43*Q.y);vt.b*=.81,l.add(st.scale(ht.set(1.18*ft,ft,ft)).setPosition(K),vt)}}const tt=Ut(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[nt,ct]=pt(m0,O,-1.402),[rt,at]=pt(m0,O+.023,-1.264),ft=.67*B(O);D(nt,-.012,ct,rt,ft,at,.014,.008);for(let vt=0;vt<5;vt++){const wt=O+w(W,-.17,.16),[xt,jt]=pt(m0,wt,w(W,-1.325,-1.018)),kt=B(wt)+w(W,.02,.168);D(rt,ft,at,xt,kt,jt,.006,.002);for(let gt=0;gt<Math.round(24*I);gt++){const Dt=Math.sqrt(tt());be(d,rt+Dt*(xt-rt),ft+Dt*(kt-ft),at+Dt*(jt-at),w(tt,.18,2.24),gt*2.4,tt()*6,w(tt,.046,.085),Qe(tt,2).multiplyScalar(w(tt,.91,1.57)))}if(vt===1||vt===4)for(let gt=0;gt<5;gt++)be(u,xt,kt,jt,W()*6,gt*2.4,W()*6,w(W,.014,.025),new ue(.75,w(W,.059,.153),.034))}}}const Ct=(W,L=P,Z=!1)=>{const J=new Js(W.map(([ht,st,tt])=>{const[O,nt]=pt(Pe,ht,st);return new it(O,tt,nt)})),K=J.getLength(),ot=W.length*(Z?6:3),B=Z?32:10,U=new Mn(J,ot,1,B),Q=U.getAttribute("position"),X=U.getAttribute("normal"),lt=new it;for(let ht=0;ht<=ot;ht++){const st=ht/ot;J.getPointAt(st,lt);const tt=J.getUtoTmapping(st,st*K)*(W.length-1),O=Math.min(W.length-2,Math.floor(tt)),nt=Ve.lerp(W[O][3],W[O+1][3],tt-O);for(let ct=0;ct<=B;ct++){const rt=ht*(B+1)+ct,at=2*Math.PI*ct/B,ft=Z?.04*Math.sin(7*at+4*st+.32*Math.sin(18*st))+.022*Math.cos(13*at-5*st)+.013*Math.sin(8*at+61*st):0,vt=nt*(1+.075*Math.sin(6*Math.PI*ct/B+3*st)+ft);Q.setXYZ(rt,lt.x+vt*X.getX(rt),lt.y+vt*X.getY(rt),lt.z+vt*X.getZ(rt))}}if(Z){U.computeVertexNormals();for(let ht=0;ht<=ot;ht++){const st=ht*(B+1);lt.fromBufferAttribute(X,st).add(new it().fromBufferAttribute(X,st+B)).normalize();for(const tt of[st,st+B])X.setXYZ(tt,lt.x,lt.y,lt.z)}}return L.push(U),J},Lt=[],Bt=W=>Ct(W.map(([L,Z,J,K])=>{const[ot,B]=me(Pe,_e+L,ge+Z);return[ot,B,J,K]}),Lt);Bt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const Ot=[],ne=(W,L,Z,J)=>{const K=new ks(1,1),ot=K.getAttribute("position");for(let B=0;B<ot.count;B++){const U=ot.getX(B),Q=ot.getZ(B),X=ot.getY(B),lt=J*(1+.08*Math.sin(5*U+3*Q+12*W)+.06*Math.cos(6*Q-4*X));ot.setXYZ(B,_e+W+U*lt,Z+X*lt*1.25,ge+L+Q*lt)}Ot.push(K),x.push(K)};ne(.013,.014,1.83,.175);const re=Ut(23422540);for(let W=0;W<7;W++){const L=W*2.4,Z=Math.sin(L),J=Math.cos(L);W<3&&Bt([[0,.006,.228,.028],[Z*.075,J*.075,.119,.026],[Z*.125,J*.125,.067,.009]]);const K=w(re,1.42,1.68);Bt([[.014,.01,1.01+W*.018,.033],[Z*.148,J*.148,1.18+W*.024,.021],[Z*.32,J*.32,K,.008]]),ne(Z*.302,J*.302,K+.106,.127+.01*Math.cos(3*L))}const oe=new ks(1,5).getAttribute("position");for(let W=0;W<oe.count;W++){const L=oe.getX(W),Z=oe.getY(W),J=oe.getZ(W),K=.475+.024*Math.sin(10*L+4*J)+.017*Math.cos(13*J-7*Z)+.03*Z;oe.setXYZ(W,_e+L*K,1.71+Z*K*.91,ge+J*K)}const fe=new Ms,ie=new it,$e=new it,Me=Math.min(1,Math.sqrt(.5/I)),Kt=new it,We=new it;for(let W=0;W<Math.round(650*I);W++){const L=3*Math.floor(re()*oe.count/3);Kt.fromBufferAttribute(oe,L).lerp(We.fromBufferAttribute(oe,L+1),re()),Kt.lerp(We.fromBufferAttribute(oe,L+2),1-Math.sqrt(re()));const Z=Math.atan2(Kt.x-_e,Kt.z-ge),J=Math.acos(Ve.clamp((Kt.y-1.71)/.48,-1,1)),K=Kt.clone().add(new it(Kt.x-_e,Kt.y-1.71,Kt.z-ge).normalize().multiplyScalar(w(re,.044,.103)));let ot=1/0;for(const B of Ot){const U=B.getAttribute("position");for(let Q=0;Q<U.count;Q+=3){fe.setFromAttributeAndIndices(U,Q,Q+1,Q+2).closestPointToPoint(K,ie);const X=ie.distanceToSquared(K);X<ot&&(ot=X,$e.copy(ie))}}K.sub($e).clampLength(0,.142).add($e),D($e.x,$e.y,$e.z,K.x,K.y,K.z,.0035,.0016,Lt);for(let B=0;B<4;B++){We.lerpVectors($e,K,(B+1)/4);const U=Qe(re,2).multiplyScalar(w(re,.61,1.44));U.r*=1.38,be(d,We.x,We.y,We.z,J*.4+w(re,-1.02,1.02),Z+w(re,-1.1,1.1),re()*6.28,w(re,.056,.091)*Me,U)}}const t0=Ut(268623);for(const[W,L,Z,J]of[[23.94,1.095,.33,.155],[24.11,1.16,.4,.186],[24.34,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[K,ot]=pt(we,W,L);D(K,0,ot,K,Z,ot,.018,.008,P),q(K,Z,ot,J,155,1,l,.071,void 0,t0)}const Je=Ut(268625);for(let W=0;W<12;W++){const[L,Z]=pt(we,24.83+.2*W,w(Je,-1.24,-1.19));for(let J=0;J<24;J++){const K=2.4*J+W,ot=w(Je,-2.39,-1.68),B=Math.sin(K)*we.cx+Math.cos(K)*we.cz,U=w(Je,.39,.53)*(1-.29*Math.max(0,B)),Q=new ue(.24,.31,.088).multiplyScalar(w(Je,.65,1.36));be(Pt,L,.01,Z,ot,K,w(Je,-.2,.2),U,Q)}}{const W=Ut(2538),L=Ut(2456),Z=Ut(24581),J=Ut(24582),K=(Q,X,lt)=>{const ht=Q+w(Z,-.026,.026),st=X?-2.522+w(L,-.01,.01):(Math.abs(ht)<.62?-3.207:-3.155)+w(Z,-.009,.011),[tt,O]=pt(Pe,st+.009*ht,ht),nt=X?w(W,.158,.177):w(W,.135,.235),ct=X?nt*lt:.053+.086*lt;D(tt,0,O,tt,ct,O,.012,.006,P);const rt=X?l:d,at=rt.mats.length,ft=X?.58:.4,vt=X?.89:.84;q(tt,nt,O,X?w(L,.146,.162):.17,X?91:48,1,rt,.048,void 0,W);const wt=Math.atan2(Pe.az,Pe.ax);x[x.length-1].translate(-tt,-nt,-O).rotateY(wt).scale(ft,X?lt*.87:.34,vt).rotateY(-wt).translate(tt,ct,O);const xt=[];for(const kt of[-1,1]){const gt=new it(tt,ct*w(Z,.54,.81),O),Dt=Math.min(w(Z,.131,.178),2.48-kt*ht),Mt=(Tt,Ft,Rt)=>new it(tt+Tt*Pe.ax+kt*Ft*Pe.cx,Rt,O+Tt*Pe.az+kt*Ft*Pe.cz),bt=Mt(X?.058+kt*.015:kt*.023,Dt*.53,ct*w(Z,1.02,1.35)),It=Mt(X?.046:kt*.017,Dt,ct*w(Z,1.14,1.52));for(const Tt of[new Sl(gt,bt),new Sl(bt,It)]){const{start:Ft,end:Rt}=Tt;D(Ft.x,Ft.y,Ft.z,Rt.x,Rt.y,Rt.z,Ft===gt?.005:.003,Ft===gt?.003:.0013,P),xt.push(Tt)}}const jt=new it;for(let kt=at;kt<rt.mats.length;kt++){const gt=rt.mats[kt],Dt=kt-at;Dt%9===8?jt.set(tt,ct*w(J,.76,1),O):xt[Dt%4].at(w(J,.08,1),jt),gt.setPosition(jt);const Mt=Math.min(X?1.03:1.2,jt.y/.066);gt.scale(jt.setScalar(Mt));const bt=Ve.smoothstep(gt.elements[13],ct*.65,ct*1.28);rt.cols[kt].multiplyScalar(.57+.82*bt),rt.cols[kt].r*=1.21+.55*bt}};for(let Q=0;Q<22;Q++){const X=2.39-Q*.226+w(L,-.016,.016),lt=Ve.smoothstep(Math.abs(X),.54,1.64);K(X,!0,w(L,.15,.34)+.42*lt),K(X,!1,w(L,.28,.62))}const ot=Ut(22032),B=Ut(25381),U=new it;for(const[Q,X,lt]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[ht,st]=pt(Pe,w(ot,-2.955,-2.84),.36+(X-.36)*.36),[tt,O]=pt(Pe,Q,X);D(ht,0,st,tt,lt,O,.014,.003,P);for(let nt=0;nt<6;nt++){const ct=.38+nt*.101,rt=new it(ht+(tt-ht)*ct,lt*ct,st+(O-st)*ct),at=w(ot,-.115,.095),ft=(nt%2?-1:1)*w(ot,.085,.19),vt=rt.clone().add(new it(at*Pe.ax+ft*Pe.cx,w(ot,.075,.185),at*Pe.az+ft*Pe.cz));D(rt.x,rt.y,rt.z,vt.x,vt.y,vt.z,.004,.0015,P);for(let wt=0;wt<Math.round(52*I);wt++){U.lerpVectors(rt,vt,w(B,.17,1));const xt=Qe(B,2).multiplyScalar(w(B,.53,1.14));xt.b*=1.29,be(d,U.x,U.y,U.z,w(B,.35,2.18),wt*2.4+nt,w(B,-.65,.65),w(B,.046,.093),xt)}}}}{((J,K,ot,B,U)=>{for(let Q=0;Q<U*I;Q++){const X=S()*K,ht=(S()<.5?-1:1)*(ot-.03-Math.pow(S(),3)*.4),st=J.ox+J.ax*X+J.cx*ht,tt=J.oz+J.az*X+J.cz*ht;S()<.62?be(y,st,B+.006,tt,-Math.PI/2+w(S,-.45,.45),S()*6.3,w(S,-.3,.3),w(S,.04,.065),Wo(S).multiplyScalar(w(S,.85,1.25))):be(k,st,B+.012,tt,-Math.PI/2+w(S,-.6,.6),S()*6.3,w(S,-.6,.6),w(S,.07,.11),new ue(w(S,.42,.58),w(S,.28,.38),w(S,.1,.16)))}})(po,cs,W0,y0,64);const L=Ut(60613);((J,K,ot,B,U,Q)=>{for(let X=0;X<Q;X++){const lt=w(L,K,ot),st=(X%2===0?-1:1)*(B-w(L,.28,.8)),tt=Math.round(w(L,7,15));for(let O=0;O<tt;O++){const nt=Math.pow(L(),.7)*w(L,.16,.32),ct=L()*Math.PI*2,rt=lt+Math.cos(ct)*nt*1.6,at=Math.max(-B+.22,Math.min(B-.22,st+Math.sin(ct)*nt)),ft=J.ox+J.ax*rt+J.cx*at,vt=J.oz+J.az*rt+J.cz*at;if(L()<.72)be(y,ft,U+.006+O*4e-4,vt,-Math.PI/2+w(L,-.3,.3),L()*6.3,w(L,-.25,.25),w(L,.075,.11),Wo(L).multiplyScalar(w(L,1,1.3)));else{const xt=L()<.5?new ue(w(L,.5,.62),w(L,.33,.42),w(L,.1,.15)):new ue(w(L,.32,.42),w(L,.2,.26),w(L,.08,.12));be(k,ft,U+.02,vt,-Math.PI/2+w(L,-.7,.7),L()*6.3,w(L,-.9,.9),w(L,.11,.16),xt)}}}})(po,1,cs-.3,W0,y0,3)}const v0=[],ae=()=>{if(!v0.length)return;const W=Ut(31702974),L=new it,Z=Math.atan2(-qe.ax,-qe.az);for(let J=0;J<Math.round(1888*I);J++){const[K,ot]=v0[J%v0.length];L.lerpVectors(K,ot,w(W,.06,1));const[B,U]=me(qe,L.x,L.z),Q=Math.min(.79+B,-.18-B,-U-.97),X=Math.min(w(W,.122,.202),.83*Q),lt=(W()<.21?new ue(.117,.17,.072):new ue(.057,.094,.053)).multiplyScalar(w(W,.72,1.56)),ht=Z+w(W,-1.3,1.3);Bo.set(w(W,.92,2.97),ht,w(W,-1.06,1.06),"YXZ"),ro.set(X*w(W,1.46,1.87),X,X),d.add(ao.compose(L,Jo.setFromEuler(Bo),ro),lt)}},ve=(W,L,Z)=>{const J=W<0,K=Ut(J?2363:2974),ot=Ut(J?29742363:23632974),B=(lt,ht,st)=>{const[tt,O]=pt(qe,lt,W*ht);return new it(tt,st,O)},U=[],Q=(lt,ht,st,tt=0)=>{D(lt.x,lt.y,lt.z,ht.x,ht.y,ht.z,st,st*.72);for(let O=0;O<tt;O++){const nt=lt.clone().lerp(ht,(O+w(K,.27,.99))/tt),[ct,rt]=me(qe,nt.x,nt.z),at=ct>.301,ft=rt*W<1.048,vt=rt*W+w(K,ft?-.185:-.121,.132),wt=!J&&nt.y<2.64&&!ft?Math.max(1.159,vt):vt,xt=ct+w(K,-.087,.104),jt=at?nt.y-w(K,.05,.151):ft?Math.max(io.gateway.top+.155-.145*(wt/.98)**2,nt.y+w(K,.036,.104)+.065*Math.sin(8*rt)**4):nt.y+w(K,-.108,.143),kt=B(at?w(K,.32,.383):!J&&wt>1.19?Math.min(xt,-.03):xt,wt,jt);D(nt.x,nt.y,nt.z,kt.x,kt.y,kt.z,.0034,.0014),U.push([nt,kt,K()<.4&&kt.y>2.25])}return ht};if(J){const lt=Q(B(-.198,1.74,0),B(-.202,1.81,.52),.043),ht=Q(lt,B(-.216,1.762,.937),.031),st=Q(ht,B(-.213,1.32,1.32),.021),tt=Q(st,B(-.223,1.22,1.87),.013),O=Q(tt,B(-.152,1.31,2.285),.011),nt=Q(ht,B(-.224,1.914,1.56),.022),ct=Q(nt,B(-.205,1.745,2.285),.013),rt=Ut(31702363),at=(gt,Dt,Mt)=>{const bt=Q(gt,B(w(rt,-.509,-.431),Dt,Mt),.011);for(let It=0;It<8;It++){const Tt=It*2.4+rt(),Ft=B(w(rt,-.611,-.376),Math.max(1.089,Dt+w(rt,.184,.342)*Math.cos(Tt)),Mt+w(rt,.174,.331)*Math.sin(Tt)),Rt=gt.clone().lerp(bt,w(rt,.71,1));v0.push([Rt,Q(Rt,Ft,.005)])}};at(st,1.41,1.597),at(tt,1.306,1.911),at(O,1.772,2.134),at(ct,2.254,2.112),at(nt,1.858,1.711),at(nt,2.276,1.473),at(nt,2.649,1.884),at(ht,2.115,1.034);const ft=Q(lt,B(-.291,2.11,.753),.023),vt=Q(ft,B(-.32,2.387,1.052),.015),wt=Q(vt,B(-.244,2.566,1.665),.011);at(vt,2.37,1.085),at(wt,2.535,1.637),at(ct,2.034,1.927),at(st,1.706,1.551),Q(ct,B(.05,1.376,2.37),.009,8),Q(ct,B(.13,2.153,2.28),.008,7);const xt=Q(O,B(.064,1.128,2.62),.01,6),jt=Q(xt,B(.241,1.462,2.435),.008,6);Q(jt,B(.277,1.124,2.205),.006,7),Q(xt,B(-.021,1.345,2.712),.007,5);let kt=xt;for(const gt of[.932,.745,.556,.367,.178,-.011,-.2]){const Dt=io.gateway.top+.08-.145*(gt/.98)**2;kt=Q(kt,B(.187+.012*Math.sin(gt*6),gt,Dt+.009),.009,3),gt===.745&&Q(kt,B(.383,.619,2.629),.004,3)}}else{const lt=Q(B(-.191,1.43,0),B(-.192,1.356,.72),.023),ht=Q(lt,B(-.193,1.536,1.53),.018),st=Q(ht,B(-.22,1.295,2.231),.013),tt=Q(st,B(.005,1.16,2.555),.011,8);Q(tt,B(.091,1.167,2.353),.008,5),Q(tt,B(.015,1.576,2.68),.009,6);const O=Q(tt,B(.176,.924,2.516),.007,2),nt=Q(O,B(.197,.705,2.567),.006,3);Q(nt,B(.337,.34,2.65),.005,2),Q(st,B(-.122,1.77,2.448),.008,6),Q(st,B(.025,1.181,2.289),.007,6)}const X=new it;for(let lt=0;lt<L;lt++){const[ht,st]=U[lt%U.length];X.lerpVectors(ht,st,w(ot,.195,1));const tt=Qe(ot,lt%5?1:2).multiplyScalar(w(ot,.62,1.28)),[O,nt]=me(qe,X.x,X.z),ct=Math.abs(nt)<1.106&&O<.329,rt=ct?w(ot,.66,1.257):w(ot,.45,2.67);be(d,X.x,X.y,X.z,rt,lt*2.4,w(ot,-.39,.39),w(ot,.059,ct?.105:.128),tt)}for(let lt=0;lt<Z;lt++){const[ht,st,tt]=U[lt%U.length],O=tt&&ot()<(J?.67:.48);X.lerpVectors(ht,st,w(ot,O?.78:.68,1));const nt=O?new ue(w(ot,.26,.55),w(ot,.012,.04),w(ot,.17,.38)):Qe(ot,1).multiplyScalar(w(ot,.44,1));be(g,X.x,X.y,X.z,ot()*6,ot()*6,ot()*6,w(ot,.021,O?.043:.05),nt)}},Ee=[];for(const W of o.climbers){const L=W.q[0]-W.p[0],Z=W.q[1]-W.p[1],J=Math.hypot(L,Z);if(J<1)continue;const K=L/J,ot=Z/J,[B,U]=xs(...W.p),Q=B>29&&B<29.6&&U<-1.7&&U>-2.1,X=W.p[0]===-184.28&&W.p[1]===9.32&&W.q[0]===-187.71&&W.q[1]===11.38;if(W.shadeHost){const at=mo.climbers.find(It=>It.id==="np-bougainvillea-3"),[ft,vt]=at.at,wt=(It,Tt,Ft)=>new it(ft+K*It+W.n[0]*Ft,Tt,vt+ot*It+W.n[1]*Ft),xt=(It,Tt,Ft)=>D(It.x,It.y,It.z,Tt.x,Tt.y,Tt.z,Ft,.8*Ft),jt=Ut(42205),kt=Ut(42204);let gt=wt(0,Yn-.05,.08);const Dt=wt(-.04,1.04,.41);xt(gt,Dt,.039),gt=Dt;const Mt=at.from,bt=19;for(let It=0;It<=bt;It++){const Tt=It/bt,Ft=Mt+Tt*(at.height-Mt-.19),Rt=wt(.102*Math.sin(9*Tt),Ft,.425+.028*Math.sin(19*Tt));xt(gt,Rt,.037-.027*Tt),gt=Rt;for(const Zt of[-1,1]){const ee=Ve.smoothstep(Ft,3.69,4.15),de=Zt<0?.52:.58,Ae=Ve.lerp(de,at.spread*.5-.11,ee),Ne=w(jt,-.12,.18),Oe=wt(Zt*w(jt,.04,Ae*.57),Ft+Ne,.49);xt(Rt,Oe,.012);const je=Ft>3.7?.63:.23;for(let Ze=0;Ze<7;Ze++){const o0=Math.min(.14+ee*.15,at.height-Ft-.03),p0=wt(Zt*w(jt,.02,Ae),Ft+w(jt,-.21,o0),w(jt,.49,.8));xt(Oe,p0,.005);const x0=jt()<je;for(let d0=0;d0<Math.ceil(14*I);d0++){const w0=d0%4===0?Rt.clone().lerp(Oe,kt()):Oe.clone().lerp(p0,kt());be(d,w0.x,w0.y,w0.z,kt()*6,d0*2.4,kt()*6,w(kt,.082,.152),Qe(kt,1)),x0&&d0%2===0&&(w0.lerp(p0,w(kt,.72,.97)),be(g,w0.x,w0.y,w0.z,kt()*6,d0*2.4,kt()*6,w(kt,.041,.069),Wo(kt)))}}}}}const lt=W.shadeHost||X||B>8&&B<26.1&&Math.abs(U)<2.3||Q||W.hidden||K2(W.p,W.q)||jh(W.p,W.q)==="traced"?Xt():void 0,[ht,st]=me(Pe,...W.p),tt=Math.hypot(ht+3.384,st-2.459)<.05&&Math.abs(J-17.1)<.05&&Math.abs(W.top-1.95)<.01,[O,nt]=me(vo,...W.p),ct=Math.abs(O-1.205)<.02&&Math.abs(nt+1.261)<.02,rt=Math.max(1,Math.floor(J/3.2));for(let at=0;at<rt;at++){if(a()>.8&&W.base===void 0)continue;const ft=(at+.5)*(J/rt)+(W.base===void 0?w(a,-.6,.6):0),vt=W.base===void 0?w(a,1.4,2.6):J,wt=W.p[0]+K*(W.stemAt??ft)+W.n[0]*.12,xt=W.p[1]+ot*(W.stemAt??ft)+W.n[1]*.12;if(n(wt,xt,.05))continue;const jt=tt&&at===0?Xt():void 0,kt=W.top===2.42&&W.base===1.65&&Math.abs(me(qe,...W.p)[0]-.16)<.001,gt=d.mats.length,Dt=g.mats.length,Mt=kt?ts([M,d.mats,d.cols,g.mats,g.cols]):void 0,bt=0;D(wt-W.n[0]*.06,bt,xt-W.n[1]*.06,wt-W.n[0]*.04,W.top*.7,xt-W.n[1]*.04,.045,.028);for(let Tt=0;Tt<2;Tt++){const Ft=w(a,-.5,.5);a(),D(wt-W.n[0]*.04,W.top*.45,xt-W.n[1]*.04,wt+K*Ft-W.n[0]*.03,W.top-w(a,.3,.6),xt+ot*Ft-W.n[1]*.03,.018,.01)}const It=Math.round(vt*62*I);for(let Tt=0;Tt<It;Tt++){const Ft=w(a,-.5,.5)*vt,Rt=Math.pow(a(),.7),Zt=W.top+.2-Rt*(W.base===void 0?Math.min(2.4,W.top*.85):W.top-W.base)*(.55+.45*Math.cos(Ft*1.4));if(Zt<.25)continue;const ee=.08+w(a,0,.3)*(1-Rt*.6)+(Zt>W.top-.25?w(a,-.35,.05):0),de=w(a,.14,.26),Ae=a(),Ne=Math.round(w(a,14,26)),Oe=Wo(a);Ae<.25&&Oe.setRGB(w(a,.42,.55),w(a,.01,.03),w(a,.08,.14));for(let je=0;je<Ne+14;je++){const Ze=w(a,-1,1)*de,o0=w(a,-1,.6)*de,p0=w(a,-.4,1)*de,x0=W.p[0]+K*(ft+Ft+Ze)+W.n[0]*(ee+p0),d0=Zt+o0,w0=W.p[1]+ot*(ft+Ft+Ze)+W.n[1]*(ee+p0);if(d0<.15||n(x0,w0,-.05)&&d0<2)continue;const V0=ct&&me(vo,x0,w0)[0]<1.99?ts([d.mats,d.cols,g.mats,g.cols]):void 0;if(je<Ne){const lo=Oe.clone().multiplyScalar(w(a,.8,1.15));be(g,x0,d0,w0,a()*6,a()*6,a()*6,w(a,.045,.07),lo)}else be(d,x0,d0,w0,a()*6,a()*6,a()*6,w(a,.08,.12),Qe(a,1));V0==null||V0()}}if(Mt){const Tt=d.mats.length-gt,Ft=g.mats.length-Dt;Mt(),ve(Math.sign(me(qe,...W.p)[1]),Tt,Ft)}for(const Tt of[1.2,2,2.8]){if(W.base!==void 0||Tt>W.top-.15||Tt<bt+.3)continue;const Ft=W.p[0]+K*ft+W.n[0]*.035,Rt=W.p[1]+ot*ft+W.n[1]*.035,[Zt,ee]=me(we,Ft,Rt),de=Math.abs(K*we.ax+ot*we.az)*(vt/2+.2);ee>1.5&&ee<2.6&&Zt+de>26.8&&Zt-de<31.1||p.obox(Ft,Rt,K,ot,vt+.4,.008,Tt-.004,Tt+.004)}jt==null||jt(),_.push({x:wt,z:xt,kind:"cicada"})}if(tt){const at=Ut(2203),ft=Ut(22033),vt=Math.atan2(W.n[0],W.n[1]),wt=(xt,jt,kt,gt=!1)=>{const Dt=Ct(xt.map(([bt,It],Tt)=>{const[Ft,Rt]=me(Pe,W.p[0]+K*bt+W.n[0]*.094,W.p[1]+ot*bt+W.n[1]*.094);return[Ft,Rt,It,jt*.79**Tt]})),Mt=xt[0][0]>2.5;for(let bt=kt;bt<xt.length;bt++)for(let It=0;It<4;It++){const Tt=Dt.getPoint((bt-1+(It+.85)/4)/(xt.length-1)),Ft=(It%2?-1:1)*w(ft,.041,.133),Rt=w(ft,.014,.06),Zt=Tt.clone().add(new it(K*Ft+W.n[0]*Rt,w(ft,-.17,.08),ot*Ft+W.n[1]*Rt));D(Tt.x,Tt.y,Tt.z,Zt.x,Zt.y,Zt.z,.005,.0018,P);for(let ee=0;ee<Math.round(17*I);ee++){const{x:de,y:Ae,z:Ne}=Tt.clone().lerp(Zt,at());gt&&ee%5===0&&be(g,de,Ae,Ne,at()*6,at()*6,at()*6,.051,Wo(at));const Oe=ee%3?2.68:.42;be(d,de,Ae,Ne,Oe+w(at,-.24,.24),vt+w(at,-.42,.42),w(at,-1.18,1.18),w(at,.094,Mt?.188:.158),Qe(at,1).multiplyScalar(w(at,.21,Mt?.57:.76)))}}};wt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),wt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),wt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),wt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),wt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),wt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),wt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),wt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),wt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),wt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),wt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),wt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(lt==null||lt(),X)for(const at of[1,-1]){const ft=at<0,vt=ft?"np-bougainvillea-1":"np-bougainvillea-2",wt=mo.climbers.find(Tt=>Tt.id===vt),[xt,jt]=wt.at,kt=Ut(dn(vt)),gt=Ut(dn(vt+"-leaves")),Dt=(Tt,Ft,Rt)=>new it(xt+K*at*Tt+W.n[0]*Rt,Ft,jt+ot*at*Tt+W.n[1]*Rt),Mt=(Tt,Ft,Rt)=>D(Tt.x,Tt.y,Tt.z,Ft.x,Ft.y,Ft.z,Rt,.78*Rt);let bt=Dt(0,Po-.04,.108);const It=22;for(let Tt=0;Tt<It;Tt++){const Ft=.58+(wt.height-.72)*Tt/(It-1);if(Ft<Po+.32)continue;const Rt=Ft>2.67&&Ft<3.98,Zt=Rt?(ft?.024:-.114)+.018*Math.sin(Tt*1.44):.095+.05*Math.sin(Tt*.81),ee=Dt(Zt,Ft,.12+.02*Math.cos(Tt));if(Mt(bt,ee,.038-.025*Tt/It),bt=ee,Rt){Ee.push({joint:ee,side:at,node:Dt});continue}const de=Ft>3.98,Ae=de?ft?.98:.85:.52,Ne=Dt(w(kt,.08,Ae*.67),Ft+.05,de?.35:.28);Mt(ee,Ne,.011);const Oe=Ft>(ft?3.9:3.1)||Ft>1.7&&kt()<.19;for(let je=0;je<(de?28:14);je++){const Ze=Dt(w(kt,.03,Ae),Ft+w(kt,-.17,de?.23:.14),de?w(kt,.46,.82):w(kt,.32,.67));Mt(Ne,Ze,.004);for(let o0=0;o0<Math.ceil(10*I);o0++){const p0=Ne.clone().lerp(Ze,gt());if(be(d,p0.x,p0.y,p0.z,gt()*6,gt()*6,gt()*6,w(gt,.075,.124),Qe(gt,1)),Oe&&o0%2===0){const x0=Ne.clone().lerp(Ze,w(gt,.72,1));be(g,x0.x,x0.y,x0.z,gt()*6,gt()*6,gt()*6,w(gt,.044,.061),Wo(gt))}}}}}}const ke=(W,L,Z,J,K)=>{const ot=W===-168.46&&L===11.7&&!Xr(W,L);if(!ot&&n(W,L,.3))return;const B=Ut(Math.round(W*1009+L*1709)),U=Ut(Math.round(L*1777+W*379)),Q=new it(W+w(B,-.14,.14),Z*.49,L+w(B,-.14,.14)),X=W===-193.2&&L===20.6?Po-.04:ot?-.02:0;D(W,X,L,Q.x,Q.y,Q.z,.16,.11);const lt=K?6:5;for(let ht=0;ht<=lt;ht++){const st=ht*2*Math.PI/lt+w(B,-.25,.25),tt=ht===lt?0:J*w(B,.36,.52),O=new it(W+Math.cos(st)*tt,Z*(ht===lt?.87:w(B,.65,.78)),L+Math.sin(st)*tt);ot&&(O.y=4.56+.42*(O.y-4.56)),D(Q.x,Q.y,Q.z,O.x,O.y,O.z,.084,.043);for(let nt=0;nt<6;nt++){const ct=st+nt*2.4,rt=J*w(B,.11,.27),at=O.clone().add(new it(rt*Math.cos(ct),J*w(B,-.025,.21),rt*Math.sin(ct)));D(O.x,O.y,O.z,at.x,at.y,at.z,.034,.012);const ft=J*w(B,.14,.21);j(at.x,at.y,at.z,ft*(ot?.68:.82),ot?.71:.84);for(let vt=0;vt<18;vt++){const wt=vt*2.4+ct,xt=(vt+.5)/9-1,jt=Math.sqrt(1-xt*xt),kt=new it(Math.cos(wt)*jt,xt*.84,Math.sin(wt)*jt).multiplyScalar(ft),gt=at.clone().addScaledVector(kt,.53),Dt=at.clone().add(kt);ot&&(Dt.y-=.19*jt*jt),D(at.x,at.y,at.z,Dt.x,Dt.y,Dt.z,.011,.004);for(let Mt=0;Mt<Math.ceil(6+6*I);Mt++){const bt=Dt.clone().lerp(gt,U()*.42);be(d,bt.x,bt.y,bt.z,w(U,.55,2.25),Math.PI/2-wt+w(U,-1.35,1.35),w(U,-.75,.75),w(U,.1,.18),ot?Qe(U,2).multiplyScalar(1.28):Qe(U,nt%3===0?2:0))}}}}T.push({x:W,z:L,r:.3}),_.push({x:W,z:L,kind:"cicada"})},Le=(W,L,Z,J,K)=>{const ot=Ut(Math.round(W*1009+L*1709)),B=Ut(Math.round(L*1777+W*379)),U=(tt,O,nt,ct)=>D(tt.x,tt.y,tt.z,O.x,O.y,O.z,nt,ct,P),Q=new it(W,0,L),X=new it(W+K[0],Z*.4,L+K[1]),lt=Q.clone().lerp(X,.5).add(new it(-K[0]*.12,0,-K[1]*.12));U(Q,lt,.17,.145),U(lt,X,.145,.125);const ht=(tt,O,nt,ct,rt)=>{const at=Qe(B,rt?0:2).multiplyScalar(1.4);be(v,tt.x,tt.y,tt.z,nt,O,w(B,-.45,.45),ct*w(B,.85,1.25),at)},st=7;for(let tt=0;tt<st;tt++){const O=tt===st-1,nt=tt*2*Math.PI/(st-1)+w(ot,-.25,.25),ct=(ft,vt,wt=nt)=>new it(X.x+Math.cos(wt)*ft*J,vt*Z,X.z+Math.sin(wt)*ft*J),rt=ct(O?.05:.2,w(ot,.56,.61)),at=ct(O?.1:w(ot,.42,.5),w(ot,.72,.8));U(X,rt,.082,.056),U(rt,at,.056,.032);for(let ft=0;ft<7;ft++){const vt=nt+(O?ft*.9:(ft-3)*.23)+w(ot,-.1,.1),wt=O?w(ot,.12,.4):ft%2?w(ot,.52,.72):w(ot,.74,.93),xt=ct(wt,.97-.4*wt*wt+w(ot,-.07,.06),vt),jt=rt.clone().lerp(at,w(ot,.45,1)),kt=jt.clone().lerp(xt,.55).add(new it(0,.05*Z,0));U(jt,kt,.024,.015),U(kt,xt,.015,.006);const gt=Math.ceil(10+8*I);for(let Dt=0;Dt<gt;Dt++){const Mt=Math.sqrt((Dt+.5)/gt),bt=Mt<.5?jt.clone().lerp(kt,Mt*2):kt.clone().lerp(xt,Mt*2-1);ht(bt,-Math.PI/2-vt+w(B,-1.5,1.5)*(1.25-.6*Mt),w(B,-.55,.3)-.4*Mt,1.55,Dt%3===0)}}}T.push({x:W,z:L,r:.3}),_.push({x:W,z:L,kind:"cicada"})},Ge=(W,L,Z)=>{const J=W+w(a,-.4,.4),K=L+w(a,-.4,.4);D(W,0,L,J,Z,K,.26,.2,A),D(J,Z-.6,K,J,Z+.15,K,.3,.34,A);const ot=26;for(let B=0;B<ot;B++){const U=B%3===0,Q=U?w(a,.35,.75):w(a,-.45,.1),X=B*2.399+a()*.25;be(i,J,Z+(U?.12:0),K,Q,X,w(a,-.15,.15),(U?.75:1)*w(a,.9,1.15),Qe(a,2))}T.push({x:W,z:L,r:.35})},Te=(W,L,Z)=>{D(W,0,L,W,Z*.3,L,.12,.1);const J=new Lo(.06,.5,Z-.7,10,6),K=J.getAttribute("position");for(let B=0;B<K.count;B++){const U=K.getY(B)/(Z-.7)+.5,Q=Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*.5+.04,X=Math.atan2(K.getZ(B),K.getX(B)),lt=Q*(.9+.15*Math.sin(X*5+U*9));K.setXYZ(B,Math.cos(X)*lt,K.getY(B),Math.sin(X)*lt)}J.computeVertexNormals(),J.translate(W,.7+(Z-.7)/2,L),x.push(J);const ot=Math.round(1700*I);for(let B=0;B<ot;B++){const U=a(),Q=.6+U*(Z-.6),X=.55*Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,lt=a()*Math.PI*2;be(l,W+Math.cos(lt)*X,Q,L+Math.sin(lt)*X,w(a,-1.2,0),lt+Math.PI/2,w(a,-.5,.5),w(a,.13,.18),Qe(a,1))}},[Ce,Ue]=pt(Pe,-2.93,-.24);if(!n(Ce,Ue,.3)){const W=Ut(22031),L=X=>{const lt=Ct(X),ht=P[P.length-1],{radialSegments:st,tubularSegments:tt}=ht.parameters,O=ht.getAttribute("position"),nt=O.count-st-1,ct=new uo,rt=[];for(let at=1;at<st-1;at++)rt.push(0,at+1,at);return ct.setFromPoints(Array.from({length:st},(at,ft)=>new it().fromBufferAttribute(O,nt+ft))),ct.setIndex(rt),ct.computeVertexNormals(),P.push(ct),{limb:lt,steps:tt,tube:ht}},{tube:Z}=L([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),J=Z.getAttribute("position"),K=Z.getAttribute("normal"),ot=Z.getAttribute("uv");for(let X=0;X<J.count;X++){const lt=J.getY(X),ht=K.getX(X),st=K.getZ(X),tt=ht*Pe.cx+st*Pe.cz,O=ht*Pe.ax+st*Pe.az;if(ot.setXY(X,-2+.112*O,.112*tt),lt<=.01||lt>=1.95)continue;const nt=(at,ft)=>1-Ve.smoothstep(Math.abs(lt-at),0,ft),ct=.025*nt(.68,.66)-.017*nt(1.42,.49),rt=.021*nt(.11,.21)+.009*nt(.79,.17)+(.009+.021*Math.max(0,O+.35*tt))*nt(1.26,.24)+.012*nt(1.8,.15);J.setXYZ(X,J.getX(X)+ht*rt+Pe.cx*ct,lt,J.getZ(X)+st*rt+Pe.cz*ct)}L([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),L([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),L([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),L([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const B=Ut(22034),U=new it,Q=(X,lt,ht)=>{const{limb:st,steps:tt}=L([X,lt,ht]),O=[];for(let ct=0;ct<11;ct++){const rt=st.getPointAt(1-Math.floor((10-ct)/2)/tt),at=ct*2.4+W(),ft=w(W,.083,.235),vt=rt.clone().add(new it(ft*Math.sin(at),w(W,-.08,.2),ft*Math.cos(at)));D(rt.x,rt.y,rt.z,vt.x,vt.y,vt.z,.009,.003,P),O.push([rt,vt])}const nt=Math.round(162*I)+Math.round(59*I);for(let ct=0;ct<nt;ct++){const[rt,at]=O[ct%O.length];U.lerpVectors(rt,at,w(B,.56,1));const ft=Math.atan2(at.x-rt.x,at.z-rt.z)+2.4*Math.floor(ct/O.length),vt=Ve.smoothstep(U.y,2.58,3.32),wt=Qe(B,1).multiplyScalar(w(B,.24,.55)+.19*vt);wt.r*=1.1,wt.b*=1.94,be(d,U.x,U.y,U.z,w(B,.9,2.67),ft,w(B,-.72,.72),w(B,.13,.222),wt)}};Q([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),Q([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),Q([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),Q([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),Q([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),Q([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),Q([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),Q([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),Q([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),Q([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}ke(-149.3,37,4.6,2.6,!0),ke(-147.2,42.8,4.2,2.4,!0),ke(-168.46,11.7,6,3.4,!1),ke(-163,15.9,5.2,3,!1);{const Z=25*Math.PI/180,J=(B,U,Q)=>new it(-175.35+B*Math.cos(Z)+Q*Math.sin(Z),Yn+U,7-B*Math.sin(Z)+Q*Math.cos(Z)),K=(B,U=!1)=>{const Q=B.map(([wt,xt,jt])=>J(wt,xt,jt)),X=Q.length-1,lt=24,ht=[],st=[],tt=new it,O=new it(0,1,0),nt=(wt,xt,jt,kt,gt=!1)=>{const Dt=new it(1,0,0).cross(xt).normalize(),Mt=xt.clone().cross(Dt),bt=ht.length;for(let It=0;It<lt;It++){const Tt=2*Math.PI*It/lt,Ft=Tt+.24*kt+.09*Math.sin(3*kt);tt.copy(Mt).multiplyScalar(Math.cos(Tt)).addScaledVector(Dt,Math.sin(Tt));const Rt=Math.pow(.5+.5*Math.cos(7*Ft+Math.sin(3*Tt)),4),Zt=Math.hypot(2.65*Math.sin(.5*(Tt-1.25-.42*Math.sin(kt))),4.3*(kt-X*.62)),ee=.16*(1-Ve.smoothstep(Zt,.05,.59)),de=.037*Math.sin(3*Ft)+.023*Math.sin(5*Ft+.8),Ae=U?(1-Ve.smoothstep(kt,.12,.97))*(.14+.105*Math.cos(5*Ft)):0,Ne=U?0:Ve.smoothstep(kt,X-.95,X-.1)*(1-Ve.smoothstep(kt,X+.22,X+.75))*(.36+.115*Math.sin(4*Tt+Q[X].x)+.08*Math.cos(7*Ft))*Math.max(0,1+Math.min(0,tt.z)*3),Oe=jt*((gt?1:.935+de-.128*Rt-ee)+Ae+Ne);if(ht.push(wt.clone().addScaledVector(tt,Oe)),!bt)continue;const je=bt+It,Ze=bt+(It+1)%lt;st.push(je-lt,je,Ze,je-lt,Ze,Ze-lt)}};for(let wt=0;wt<=X*6;wt++){const xt=wt/6,jt=Math.min(X-1,Math.floor(xt)),kt=Q[jt].clone().lerp(Q[jt+1],xt-jt),gt=Q[jt+1].clone().sub(Q[jt]).normalize();wt===X*6?gt.copy(O):jt>0&&wt%6===0&&gt.add(Q[jt].clone().sub(Q[jt-1]).normalize()).normalize();const Dt=Ve.lerp(B[jt][3],B[jt+1][3],xt-jt);nt(kt,gt,Dt,xt)}const ct=Q[X],rt=B[X][3],at=(wt,xt)=>nt(ct.clone().addScaledVector(O,wt*rt),O,xt*rt,X+wt,!0);U?(at(.45,.835),at(.86,.49)):(at(.38,.9),at(.7,.71),at(.77,.59),at(.69,.49));const ft=new uo().setFromPoints(ht);ft.setIndex(st),ft.computeVertexNormals(),M.push(ft);const vt=(wt,xt)=>{const jt=new uo().setFromPoints(wt),kt=[];for(let gt=1;gt<lt-1;gt++)kt.push(0,xt?gt:gt+1,xt?gt+1:gt);return jt.setIndex(kt),jt.computeVertexNormals(),jt};if(M.push(vt(ht.slice(0,lt),!0)),(U?M:Lt).push(vt(ht.slice(-lt),!1)),!U&&rt>.12){const wt=ct.x<-175.35,xt=new it(wt?-.62:.37,wt?.04:.21,1).normalize(),jt=ct.clone().lerp(Q[X-1],wt?.28:.13),kt=jt.clone().addScaledVector(xt,1.59*rt),gt=kt.clone().addScaledVector(xt,.13*rt);D(jt.x,jt.y,jt.z,kt.x,kt.y,kt.z,.86*rt,.61*rt),D(kt.x,kt.y,kt.z,gt.x,gt.y,gt.z,.61*rt,.44*rt);const Dt=new zl(.53*rt,14);Dt.applyQuaternion(new _s().setFromUnitVectors(new it(0,0,1),xt));const Mt=kt.clone().addScaledVector(xt,.09*rt);Lt.push(Dt.translate(Mt.x,Mt.y,Mt.z))}};K([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),K([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),K([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),K([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),K([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const ot=Ut(122205);for(const[B,U,Q,X]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const lt=J(B,U,Q);for(let ht=0;ht<16;ht++){const st=ht*2.4;be(d,lt.x+X*.68*Math.cos(st),lt.y+X*.68,lt.z+X*.68*Math.sin(st),w(ot,.2,1.4),st,0,w(ot,.07,.14),Qe(ot,2))}}T.push({x:-175.35,z:7,r:.3}),_.push({x:-175.35,z:7,kind:"cicada"})}ke(-158.37,62.56,4,2.2,!0),ke(-139,47,5,3,!1),ke(-166.5,79.7,4.2,2.4,!0);const Fe=Xt();Ge(-188.4,75.6,9),Fe();for(const[W,L,Z]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])Ge(W,L,Z);const mt=Xt();Ge(-190,12,10),Te(-187.5,22,9),Te(-187,18,8.5),mt(),ke(-193.2,20.6,5.7,3.6,!1);for(const[W,L,Z]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Te(W,L,Z);const Jt=(W,L,Z)=>{for(let K=0;K<34;K++){const ot=K/34,B=.15+ot*1.15,U=new ue(w(a,.1,.14),w(a,.2,.25),w(a,.15,.19));be(f,W,.04,L,-B,K*2.399+a()*.2,0,Z*(1.05-ot*.45)*w(a,.9,1.1),U)}T.push({x:W,z:L,r:.35*Z+.2})},Ie=new uo;{const W=[],L=[],Z=[],J=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],K=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const ot of[-1,1]){let B=-1;for(let U=0;U<J.length;U++){const Q=J[U],X=ot<0?U===4||U===8:U===6||U===9;for(const lt of X?[-1,1]:[0]){const ht=W.length/3;for(const st of[0,.48,1]){const tt=ot*st,O=tt*K[U],nt=Q*(1-Q),ct=Q+nt*st*.18+lt*st*st*.014,rt=.39*Q*Q*Q+nt*(.23*st*st+.07*tt*Math.sin(19*Q))+.014*lt*st*st+.007*(1-st)*Q;W.push(O,ct,rt),L.push(2.5+.5*tt,Q)}if(B>=0&&lt!==1)for(let st=0;st<2;st++){const tt=B+st,O=ht+st;ot>0?Z.push(tt,tt+1,O,O,tt+1,O+1):Z.push(tt,O,tt+1,O,O+1,tt+1)}B=ht}}}Ie.setAttribute("position",new G0(W,3)),Ie.setAttribute("uv",new G0(L,2)),Ie.setIndex(Z),Ie.computeVertexNormals(),Ie.computeBoundingSphere(),Ie.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const Ye=new to(Ie,t.leaves),xe=[],De=(W,L,Z=1,J=!1)=>{J&&xe.push([W,L]);for(let K=0;K<12;K++){const ot=a()*6.3,B=w(a,.1,.6);if(J){const U=w(a,-.3,.3),Q=w(a,.5,.75)*Z,X=Qe(a,0),lt=K/11,ht=.29*B+.42*lt,st=(.73-.45*lt+.19*U)*Z*(W===-178.87?1:.77),tt=Math.sin(ht)*st,O=W+Math.sin(ot)*tt,nt=Math.cos(ht)*st,ct=L+Math.cos(ot)*tt;if(D(W,0,L,O,nt,ct,.012*Z,.005*Z),be(f,W,.01,L,ht+.11,ot,0,st*.75,X.clone().lerp(new ue(.18,.13,.045),lt).multiplyScalar(.68)),K===7||K===10)continue;Bo.set(ht+.65*lt*lt,ot+1.5*U,U,"YXZ"),ro.set(.49+.16*lt,.69-.33*lt,.19+.58*lt).multiplyScalar(Q);const rt=new ue(.37,.43,.23).lerp(new ue(.51,.45,.16),lt);Ye.add(ao.compose(Eo.set(O,nt,ct),Jo.setFromEuler(Bo),ro),X.lerp(rt,.81).multiplyScalar(.87+U));continue}D(W,0,L,W+Math.sin(ot)*Math.sin(B)*.5*Z,Math.cos(B)*.5*Z,L+Math.cos(ot)*Math.sin(B)*.5*Z,.012*Z,.01*Z),be(f,W+Math.sin(ot)*Math.sin(B)*.5*Z,Math.cos(B)*.5*Z,L+Math.cos(ot)*Math.sin(B)*.5*Z,-B-.2,ot,w(a,-.3,.3),w(a,.5,.75)*Z,Qe(a,0))}for(let K=0;K<4;K++){const ot=W+w(a,-.25,.25),B=w(a,.85,1.1)*Z,U=L+w(a,-.25,.25);D(W,0,L,ot,B,U,.009*Z,.005*Z),be(u,ot,B,U,0,a()*6,1.4,.06,new ue(.8,.28,.03))}T.push({x:W,z:L,r:.4})},ze=Xt();Ge(-169.9,11.6,5.4),ze();const e0=Xt();Ge(-169.7,28.4,4.3),e0(),De(-178.87,26.5,2.4,!0),De(-178.15,26.19,2.1,!0);const h0=Xt();De(-172.2,28.4),h0(),Jt(-178,28.1,.75);const u0=Xt();Jt(-183.1,12.5,.9),u0(),Jt(-169.4,12.2,.7);const b0=(W,L,Z,J,K,ot,B=0,U=0)=>{const Q=Math.hypot(Z-W,J-L),X=(Z-W)/Q,lt=(J-L)/Q,ht=new Qo(Q-B,K-.08,ot-.1);if(U>0){const tt=ht.getAttribute("position");for(let O=0;O<tt.count;O++)tt.getX(O)<0&&tt.setX(O,tt.getX(O)+U)}ht.rotateY(-Math.atan2(lt,X)),ht.translate((W+Z-B*X)/2,(K-.08)/2,(L+J-B*lt)/2),x.push(ht);const st=Math.round(Q*ot*260*I);for(let tt=0;tt<st;tt++){const O=w(a,0,Q-B),nt=a();let ct=w(a,-.5,.5)*ot,rt=w(a,.05,K);nt<.4?rt=K+w(a,-.04,.02):ct=(nt<.7?-.5:.5)*ot+w(a,-.03,.03);const at=O<U?ts([l.mats,l.cols]):void 0;be(l,W+X*O-lt*ct,rt,L+lt*O+X*ct,w(a,-1.5,1.5),a()*6.3,w(a,-1,1),.07*w(a,.8,1.2),Qe(a,1)),at==null||at()}for(let tt=.3;tt<Q-B;tt+=.6)T.push({x:W+X*tt,z:L+lt*tt,r:ot*.5+.05})};for(const[W,L,Z]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const J=W<=.2?Xt(!0):void 0,K=W===3.1?4.75-W:0;b0(...pt(m0,W,1.23),...pt(m0,L,1.23),Z,.59,0,K);for(let ot=W+.28;ot<L;ot+=.47){const[B,U]=pt(m0,ot,1.11),Q=ot<W+K?Xt(!0):void 0;q(B,Z-.1,U,.24,95,0,d,.072,{col:()=>new ue(.36,.45,.84),frac:.24,sc:u,size:.043}),Q==null||Q()}J==null||J()}{const W=Ut(22862540),L=new Qo(2,2,2,27,9,6).toNonIndexed(),Z=L.getAttribute("position");for(let vt=0;vt<Z.count;vt++){const wt=Z.getX(vt),xt=Z.getY(vt),jt=Z.getZ(vt),kt=Ve.smoothstep(xt,.35,1),gt=1-Ve.smoothstep(wt,-1,-.74),Dt=1.63+1.49*wt+gt*(.093*jt*jt+.06*kt),Mt=Ve.smoothstep(Dt,2.02,3.1),bt=1.29-.15*gt+.044*Math.sin(Dt*5+jt)+.024*Math.cos(13*Dt-jt)-.047*jt*jt,It=Ve.lerp(bt,1.46,Mt),Tt=xt===-1?-.01:.24+(It-.24)*(.5+.5*xt),Ft=Ve.clamp(.235+.2*Dt,.425,.835),Rt=1-Ve.smoothstep(Tt-Ft,.03,.35),Zt=1.284+jt*(.235-.042*kt-.046*gt)+.013*Math.sin(9*Dt+xt),ee=Ve.lerp(Zt,1.23+.245*jt,Mt),de=Ve.lerp(ee,.984+.009*Math.sin(13*Dt),Rt*Math.max(0,-jt)),[Ae,Ne]=pt(m0,Dt,de);Z.setXYZ(vt,Ae,Tt,Ne)}L.computeVertexNormals(),x.push(L);const J=new it,K=new it,ot=new it,B=new it,U=new it,Q=new it,X=new it,lt=new X0,ht=new it,st=new it,tt=Ut(25402286),O=Ut(22862541),nt=new Ms(J,K,ot);for(let vt=0;vt<Z.count;vt+=3){J.fromBufferAttribute(Z,vt),K.fromBufferAttribute(Z,vt+1),ot.fromBufferAttribute(Z,vt+2),nt.getNormal(B);const wt=-B.x*m0.cx-B.z*m0.cz,xt=-B.x*m0.ax-B.z*m0.az,jt=Math.max(.08,wt,xt*1.52,B.y*.55),kt=Math.floor(685*Math.sqrt(I)*nt.getArea()*jt+W());for(let gt=0;gt<kt;gt++){X.lerpVectors(J,K,W()).lerp(ot,1-Math.sqrt(W()));const[Dt,Mt]=me(m0,X.x,X.z);if(X.y<Math.min(.87,Math.max(.45,.26+.2*Dt)))continue;Q.set(0,1,0),Math.abs(B.y)>.94&&Q.set(1,0,0),Q.cross(B).normalize().applyAxisAngle(B,tt()*Math.PI);const bt=Ve.smoothstep(X.y,.58,1.37),It=Ve.smoothstep(Dt,2.16,3.1),Tt=Ve.smoothstep(Dt,.31,2.95)*(.36+.64*bt),Ft=Qe(tt,tt()<.26+.55*Tt?2:1).multiplyScalar((w(tt,.86,1.51)+.28*bt)*(1+.19*Tt));Ft.r*=1+.28*bt+.21*Tt,Ft.b*=1-.14*bt-.17*Tt;for(const Rt of[-1,1]){U.copy(Q).multiplyScalar(Rt).addScaledVector(B,w(tt,.27,.83)),U.y+=w(tt,-.21,.16)+.25*bt,U.normalize(),ht.crossVectors(U,B).normalize().applyAxisAngle(U,w(tt,-.62,.62)),lt.makeBasis(ht,U,st.crossVectors(ht,U));const Zt=.89*(Mt-.921);lt.scale(st.setScalar(Math.min(Zt,w(tt,.049-.01*It,.09-.025*It)))).setPosition(X),l.add(lt,Ft.clone().multiplyScalar(w(tt,.79,1.18)))}if(X.y>1.01&&Mt<1.26&&O()<.031){const Rt=new ue(.35,.48,.91).multiplyScalar(w(O,.81,1.13));for(let Zt=0;Zt<4;Zt++)be(u,X.x,X.y,X.z,O()*6,Zt*2.4,O()*6,w(O,.024,.043),Rt)}}}const ct=new Qo(2,2,2,20,9,5).toNonIndexed(),rt=ct.getAttribute("position");for(let vt=0;vt<rt.count;vt++){const wt=rt.getX(vt),xt=rt.getY(vt),jt=rt.getZ(vt),kt=4.033+.941*wt,gt=Ve.smoothstep(kt,3.1,3.44),Dt=Ve.smoothstep(kt,3.77,4.38),Mt=Dt*Math.sin(Math.PI*Ve.clamp((kt-3.77)/1.31,0,1)),bt=jt*jt*Ve.smoothstep(xt,.48,1),Tt=.588+(1.46+gt*(.029+.019*Math.sin(kt*9+jt)-.043*bt)+Mt*(.21-.109*bt+.016*Math.cos(21*kt))-.588)*(.5+.5*xt),Ft=Ve.smoothstep(Tt,.845,1.22),Zt=1.23+(.245+gt*(.009*Math.sin(kt*11+xt)-.046*bt)+Mt*(.02-.08*xt*xt))*jt+gt*(.042-.018*Dt)*(1-Ft),[ee,de]=pt(m0,kt,Zt);rt.setXYZ(vt,ee,Tt,de)}ct.computeVertexNormals(),x.push(ct);const at=Ut(22862544),ft=Ut(22862555);for(let vt=0;vt<rt.count;vt+=3){nt.setFromAttributeAndIndices(rt,vt,vt+1,vt+2),nt.getNormal(B);const wt=-B.x*m0.cx-B.z*m0.cz,xt=Math.max(0,wt,B.y*.36),jt=Math.floor(1990*Math.sqrt(I)*nt.getArea()*xt+at());for(let kt=0;kt<jt;kt++){X.lerpVectors(J,K,at()).lerp(ot,1-Math.sqrt(at()));const[gt,Dt]=me(m0,X.x,X.z);if(X.y<.865)continue;const Mt=Ve.smoothstep(gt,3.82,4.49),bt=w(at,.042,.067)+Mt*w(at,.009,.032),It=Math.min(bt,.88*(5.02-gt),.88*(Dt-.922));if(It<.029)continue;Q.set(0,1,0),Math.abs(B.y)>.94&&Q.set(1,0,0),Q.cross(B).normalize().applyAxisAngle(B,at()*6.28),U.copy(Q).addScaledVector(B,w(at,.36,1.12)),U.y+=w(at,-.17,.56),U.normalize(),ht.crossVectors(U,B).normalize().applyAxisAngle(U,w(at,-.58,.58)),lt.makeBasis(ht,U,st.crossVectors(ht,U)),lt.scale(st.setScalar(It)).setPosition(X);const Tt=Ve.smoothstep(X.y,.86,1.45),Ft=Ve.smoothstep(gt+.055*Math.sin(18*X.y),4.13,4.97),Rt=Qe(at,at()<.81-.19*Mt?2:0);Rt.r*=1.31+.19*Tt-.09*Mt,Rt.b*=.78-.09*Tt+.12*Mt,Rt.multiplyScalar((w(at,.94,1.82)+Tt*.42)*(.8+.2*Tt)*(1-.35*Ft)),l.add(lt,Rt),wt>.55&&ft()<Mt*(.13+.32*Ft)*Tt&&(U.applyAxisAngle(B,w(ft,1.45,3.17)),ht.crossVectors(U,B).normalize(),lt.makeBasis(ht,U,st.crossVectors(ht,U)),lt.scale(st.setScalar(It*w(ft,.72,.98))).setPosition(X),l.add(lt,Rt.multiplyScalar(w(ft,1.15,1.45))))}}}const f0=W=>.091+.51*Ve.smoothstep(W,2.02,4.04),M0=Ut(31702363),$0=[],A0=new to(new uo,t.leaves),C0=new to(A0.geo,t.leaves),S0=(W,L,Z,J,K)=>{const ot=Math.sin(17*W.x+11*W.y-6*W.z)*Math.cos(9*W.z+13*W.y),B=Ve.smoothstep(.54*Z-.46*ot,.31,.91),U=J?new ue(.083,.117,.068):new ue(.068,.093,.045);if(L?U.lerp(J?new ue(.222,.272,.108):new ue(.184,.213,.076),.49+.34*Z+.15*ot):(U.lerp(J?new ue(.135,.147,.071):new ue(.099,.102,.048),B),Z<.17&&U.multiplyScalar(.66)),K!==void 0){const Q=Ve.smoothstep(K,.012,.059),X=(L?.79:.51)+(L?.38:.71)*Q;U.r*=X*(.88+.12*Q),U.g*=X,U.b*=X*(1.17-.17*Q)}return U.multiplyScalar(.61+.74*Z+.15*ot)},Ls=W=>Ve.smoothstep(Math.sin(13*W.x-8*W.z+9*W.y)*Math.cos(12*W.y+7*W.z)+.41*Math.cos(24*W.z-15*W.x-17*W.y)+.24*Math.sin(38*W.y+27*W.x),.24,1.06),U0=Ut(317016),F0=Ut(316716),k0=Ut(317018),N0=new to(A0.geo,t.leaves),Rs=(W,L,Z,J,K=1)=>{const ot=(ht,st,tt,O)=>{D(ht.x,ht.y,ht.z,st.x,st.y,st.z,tt,O,P);const nt=P[P.length-1].getAttribute("uv");for(let ct=0;ct<nt.count;ct++)nt.setX(ct,nt.getX(ct)+2)},B=new it(0,1,0).projectOnPlane(L).normalize().applyAxisAngle(L,w(J,-1.42,1.42)),U=W.clone().addScaledVector(B,K*w(J,.023,.057)).addScaledVector(L,K*w(J,.026,.043)),Q=K*w(U0,.48,1.06),X=W.clone().lerp(U,w(U0,.29,.73)).addScaledVector(L,K*w(U0,-.007,.012));ot(W,X,.0048*Q,.0037*Q),ot(X,U,.0037*Q,.0029*Q);const lt=J()<.5?-1:1;for(const ht of[lt,-lt]){const st=B.clone().applyAxisAngle(L,ht*w(J,.25,1.2)),tt=U.clone().addScaledVector(st,K*w(J,.022,.052)).addScaledVector(L,K*w(J,.001,.014)),O=ht===lt?U:X.clone().lerp(U,w(U0,0,1));ot(O,tt,.00275*Q,.0011*Q);const nt=st.applyAxisAngle(L,ht*w(J,-.68,.92)).addScaledVector(L,w(J,.18,.66)).normalize(),ct=new it().crossVectors(nt,L).normalize().applyAxisAngle(nt,w(J,-.61,.61)),rt=K*w(J,.032,.064);if(ao.makeBasis(ct,nt,ct.clone().cross(nt)).scale(ro.set(rt*w(J,.78,1.19),rt,rt)).setPosition(tt),C0.add(ao,S0(tt,J()<.31,J(),Z)),U0()<.74){const at=O.clone().lerp(tt,w(U0,.14,.74)),ft=nt.clone().applyAxisAngle(L,ht*w(U0,.92,2.46)),vt=at.clone().addScaledVector(ft,K*w(U0,.004,.016));ot(at,vt,.00155*Q,84e-5*Q),ct.crossVectors(ft,L).normalize().applyAxisAngle(ft,w(U0,-1,1));const wt=K*w(U0,.026,.056);ao.makeBasis(ct,ft,ct.clone().cross(ft)).scale(ro.set(wt*w(U0,.79,1.35),wt,wt)).setPosition(vt),C0.add(ao,S0(vt,U0()<.23,U0(),Z).multiplyScalar(.83))}}};{const W=A0.geo,L=[0,0,0],Z=[-.008,.361,.061],J=[.009,.696,.013],K=[.023,1,-.174],ot=[L,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],K],B=[L,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],K],U=[],Q=[],X=[];for(const kt of[ot,B]){const gt=U.length/3;for(const bt of[...kt,Z,J]){const It=bt===L||bt===Z||bt===J||bt===K;U.push(...bt),Q.push(It?2.5:kt===ot?2:3,bt[1])}const Dt=gt+kt.length;for(const[bt,It,Tt]of[[Dt,gt,gt+3],[Dt,gt+3,gt+7],[Dt,gt+7,Dt+1],[Dt+1,gt+7,gt+10]])kt===ot?$0.push(bt,Tt,It):$0.push(bt,It,Tt);const Mt=(bt,It,Tt)=>{kt===ot?X.push(bt,Tt,It):X.push(bt,It,Tt)};for(let bt=gt;bt<Dt-1;bt++){const It=kt[bt-gt][1]<.5;Mt(It?Dt:Dt+1,bt,bt+1),It&&kt[bt-gt+1][1]>=.5&&Mt(Dt,bt+1,Dt+1)}}W.setAttribute("position",new G0(U,3)),W.setAttribute("uv",new G0(Q,2)),W.setIndex(X),W.computeVertexNormals();const lt=Xt();b0(...pt(qe,-.3,-1.6),...pt(qe,-3.7,-1.6),.74,.68),lt();const[ht,st]=pt(qe,-.44,-1.79);T.push({x:ht,z:st,r:.31});const tt=l.mats.length;b0(...pt(qe,-.3,1.6),...pt(qe,-3.7,1.6),1.1,.68),(yl=x.pop())==null||yl.dispose();const O=new Qo(2,2,2,32,7,8).toNonIndexed(),nt=O.getAttribute("position");for(let kt=0;kt<nt.count;kt++){const gt=nt.getX(kt),Dt=nt.getY(kt),Mt=nt.getZ(kt),bt=.5+.5*Dt,It=Ve.smoothstep(gt,.76,1),Ft=(.292+.08*Ve.smoothstep(bt,.03,.21)+.021*Math.sin(31*gt+7*Mt-6*Dt)*Math.cos(15*Dt+9*Mt))*(1-.19*bt**7),Rt=(.375-.156*Ve.smoothstep(bt,.07,.27))*(1-gt)/2+1.8*(1+gt)+It*Ft*Math.sqrt(Math.max(0,1-Mt*Mt)),Zt=1.84-.047*Rt-.074*Mt*Mt+.042*Math.sin(5*Rt+Mt)-.038*It,ee=.572+.043*Math.cos(6*Rt+2*Mt)+.066*It+.02*Math.sin(17*Rt+3*Mt),de=Ve.lerp(ee,Zt,bt),[Ae,Ne]=pt(qe,-Rt,1.775+f0(Rt)-Mt*Ft+.008*Math.sin(11*Rt+Dt));nt.setXYZ(kt,Ae,de,Ne)}O.computeVertexNormals(),x.push(O);const ct=new Ms,rt=new it,at=new it,ft=new it,vt=new it,wt=new it(0,1,0),xt=Ut(3170024);let jt=tt;for(let kt=0;kt<nt.count;kt+=3){if(ct.a.fromBufferAttribute(nt,kt),ct.b.fromBufferAttribute(nt,kt+1),ct.c.fromBufferAttribute(nt,kt+2),ct.getNormal(rt),rt.y<-.6)continue;const gt=-(rt.x*qe.cx+rt.z*qe.cz),Dt=-(rt.x*qe.ax+rt.z*qe.az),Mt=Math.max(.28,gt,Dt,rt.y*.73),bt=Math.floor(1080*Math.sqrt(I)*Mt*ct.getArea()+M0());for(let It=0;It<bt;It++){if(at.lerpVectors(ct.a,ct.b,M0()).lerp(ct.c,1-Math.sqrt(M0())),at.y<.542)continue;const[Tt,Ft]=me(qe,at.x,at.z),Rt=Ft-f0(-Tt);if(Tt>-.32)continue;const Zt=Math.sin(12*Tt+7*Rt-9*at.y)*Math.cos(14*at.y+7*Tt)+.46*Math.sin(25*Tt+18*Rt+13*at.y),ee=M0()<.145+.095*Zt;vt.copy(Math.abs(rt.y)>.95?new it(1,0,0):wt).cross(rt).normalize().applyAxisAngle(rt,Zt*2.1+w(M0,-1.46,1.46)),ft.copy(vt).addScaledVector(rt,w(M0,.45,1.35)),ft.y+=ee?.68:w(M0,-.89,.07),ft.normalize(),vt.crossVectors(ft,rt).normalize().applyAxisAngle(ft,w(M0,-.58,.58));const de=Math.min(.14,Rt-1.26,2.32-Rt),Ae=Ls(at),Ne=Math.min((ee?w(M0,.023,.061):w(M0,.038,.1))*(1-.48*Ae),Math.max(0,de)/1.1,(at.y-.508)/1.1),Oe=new X0().makeBasis(vt,ft,vt.clone().cross(ft)).scale(new it(Ne*w(M0,.71,1.32),Ne,Ne*w(M0,.59,1.36))).setPosition(at),je=S0(at,ee,M0(),!1,Ne*ft.dot(rt)),Ze=Ve.smoothstep(Rt,1.66,2.04)*(1-Math.max(0,rt.y));if(je.multiplyScalar((.86+.27*Zt+.19*(at.y-1))*(1-.33*Ze)*(1-.42*Ae)),gt>.52&&at.y>.65&&at.y<1.58&&k0()<.48+.38*Ae){const o0=ft.clone().projectOnPlane(rt).normalize(),p0=Math.min(.068,de*.85);for(let x0=0;x0<2;x0++){o0.applyAxisAngle(rt,w(k0,1.76,3.52));const d0=o0.clone().addScaledVector(rt,w(k0,.14,.42)).normalize(),w0=d0.clone().cross(rt).normalize().applyAxisAngle(d0,w(k0,-.66,.66)),V0=p0*w(k0,.54,1);ao.makeBasis(w0,d0,w0.clone().cross(d0)).scale(ro.set(V0*w(k0,.56,.97),V0,V0*.65)).setPosition(at),N0.add(ao,S0(at,!1,k0(),!1).multiplyScalar(w(k0,.31,.73)))}}jt<l.mats.length?(C0.add(Oe,je),l.mats[jt]=Oe.scale(ro.set(.54,.46,.54)).setPosition(at.clone().addScaledVector(rt,-.013)),l.cols[jt++]=je.multiplyScalar(.36)):A0.add(Oe,je),(gt>.66||Dt>.66)&&at.y>.71&&at.y<1.48&&Tt<-.54&&Rt>1.34&&Rt<2.15&&xt()<.027+.16*Ae&&Rs(at,rt,!1,xt,Math.min(1,(Rt-1.26)/.2,(2.32-Rt)/.2))}}}const Xo=Xt(!0);b0(g0.x0+.6,g0.z1-.55,g0.x1-2.2,g0.z1-.55,.85,.7,g0.x1-2.2-Ul),Xo();const zn=Xt();b0(g0.x0+.5,g0.z0+.8,g0.x0+.5,g0.z1-2.6,.95,.7),zn();const h1=Xt();b0(g0.x0+1.2,g0.z0+.5,g0.x1-3,g0.z0+.5,.8,.6),h1();const Yh=(W,L,Z)=>{const{point:J,rise:K,dx:ot,dz:B}=$s[W],{inset:U,depth:Q=.7,height:X=.9}=gr,lt=Z-L,ht=2.31*W,st=ft=>{const vt=ft+ht;return X+.047*Math.sin(4.1*vt)+.039*Math.sin(7.6*vt+ht)+.024*Math.sin(15.1*vt)+(W>=4?.047:0)},tt=(ft,vt)=>Q*.41+Math.sin(Math.PI*vt)*(.072+.044*Math.sin(5.1*ft+ht)+.021*Math.cos(12*ft+3*vt))-.072*vt**6,O=new Qo(lt,1,1,Math.ceil(lt/.14),5,4),nt=O.getAttribute("position");for(let ft=0;ft<nt.count;ft++){const vt=nt.getX(ft)+lt/2+L,wt=nt.getY(ft)+.5,xt=nt.getZ(ft)*2,jt=xt>0?tt(vt,wt):Q*.41-.039*wt**5;nt.setY(ft,wt*(st(vt)-.044-.072*xt**4)),nt.setZ(ft,xt*jt)}O.computeVertexNormals(),O.rotateY(-Math.atan2(B,ot));const[ct,rt]=J((L+Z)/2,U);x.push(O.translate(ct,K,rt));const at=Ut(2206e3+W);for(let ft=0;ft<lt*650*I;ft++){const vt=w(at,L,Z),wt=at(),xt=wt<.32,jt=xt?1:w(at,.14,.98),kt=xt?w(at,-1,1):wt<.86?1:-1,gt=kt*(kt>0?tt(vt,jt):Q*.41-.039*jt**5),[Dt,Mt]=J(vt,U-gt-w(at,-.012,.049)),bt=jt*(st(vt)-.072*kt**4)+w(at,-.032,.021),It=.5+.3*Math.sin(3.8*vt+ht)+.2*Math.sin(10.9*vt+ht),Tt=Qe(at,at()<.13+.52*It?2:1);Tt.r*=1.23+.32*It,Tt.g*=.68+.21*It,Tt.multiplyScalar((.54+.68*jt)*(.68+.69*It)),be(l,Dt,K+bt,Mt,at()*6,ft*2.4,at()*6,w(at,.064,.11),Tt)}};for(const[W,L]of[[_f,xh],[gr,$s]]){const Z=L===$s,J=Ut(Z?22062204:22052204),{inset:K,depth:ot=.7,height:B=.9}=W;for(const U of W.edges){const{solid:Q,len:X,dx:lt,dz:ht,rise:st,point:tt}=L[U];for(const[O,nt]of Q){const ct=O+(Z&&U===4?.48:O>0?.12:U===0?.15:-.08),rt=nt-(Z?U===2?.48:U===8?.84:-.08:nt<X||U===1?.12:U===6?.15:-.08);if(Z){Yh(U,ct,rt);continue}const[at,ft]=tt((ct+rt)/2,K),vt=new Qo(rt-ct,B-.075,ot-.12);vt.rotateY(-Math.atan2(ht,lt)),x.push(vt.translate(at,st+(B-.075)/2,ft));for(let wt=0;wt<(rt-ct)*650*I;wt++){const xt=w(J,ct,rt),jt=J(),kt=B+.025*Math.sin(xt*6)+.013*Math.sin(xt*11),gt=jt<.38?kt+w(J,-.036,.02):w(J,.09,kt),Dt=jt<.38?w(J,-.5,.5):jt<.82?-.46:.46,[Mt,bt]=tt(xt,K+ot*Dt+w(J,-.025,.025)),It=Qe(J,J()<.22?2:1).multiplyScalar(.64+.52*gt);be(l,Mt,st+gt,bt,J()*6,wt*2.4,J()*6,w(J,.052,.092),It)}}}}{const W=(gt,Dt,Mt)=>{const[bt,It]=pt(qe,gt,Dt);return new it(bt,Mt,It)},L=(gt,Dt,Mt)=>{const bt=new Js(gt),It=Math.max(48,3*Mt),Tt=[{p:gt[0],radius:Dt[0]}];for(let je=1;je<gt.length;je++){const Ze=Math.max(1,Math.ceil(gt[je].distanceTo(gt[je-1])/.076));for(let o0=1;o0<=Ze;o0++)Tt.push({p:bt.getPoint((je-1+o0/Ze)/(gt.length-1)),radius:Ve.lerp(Dt[je-1],Dt[je],o0/Ze)})}const Ft=Tt.length-1,Rt=[],Zt=[],ee=[],de=(Dt[0]+Dt[Dt.length-1])*.5;for(let je=0;je<=Ft;je++){const{p:Ze,radius:o0}=Tt[je],p0=je===0||je===Ft?0:Math.max(0,Math.min(.008,.22*(Ze.y-Tt[je-1].p.y),.22*(Tt[je+1].p.y-Ze.y)));for(let x0=0;x0<It;x0++){const d0=x0*2*Math.PI/It,w0=Ze.y+p0*Math.sin(3*d0+je*.5),V0=.047*Math.sin(5*d0+w0*1.1)+.034*Math.cos(9*d0-w0*1.2),lo=Math.max(0,Math.sin(16*w0+2*d0))**3,So=12*d0+1.24*Math.sin(4*d0+w0*1.61)+.63*Math.cos(7*d0-w0*2.4),Ko=Ve.smoothstep(Math.cos(So),-.22,.95),ea=Math.sin(6*d0+31*w0+1.25*Math.sin(9*d0-w0*4.3)),sr=Math.min(.011,.082*o0)*Ko*(.8+.2*Math.sin(5*d0+3*w0)),nr=o0*(1+V0+.064*lo-.018)-sr-.0035*Math.max(0,ea)**4;if(ee.push(-2+de*Math.cos(d0),de*Math.sin(d0)),Rt.push(Ze.x+nr*Math.cos(d0),w0,Ze.z+nr*Math.sin(d0)),je===Ft)continue;const oa=je*It+x0,en=je*It+(x0+1)%It;Zt.push(oa,oa+It,en,en,oa+It,en+It)}}const Ae=Ft*It,Ne=Ae+It;Rt.push(...gt[0].toArray(),...gt[gt.length-1].toArray());for(let je=0;je<It;je++){const Ze=(je+1)%It;Zt.push(Ne,je,Ze,Ne+1,Ae+Ze,Ae+je)}const Oe=new uo;Oe.setAttribute("position",new G0(Rt,3)),ee.push(-2,0,-2,0),Oe.setAttribute("uv",new G0(ee,2)),Oe.setIndex(Zt),Oe.computeVertexNormals(),M.push(Oe)},Z=W(-6.022,1.554,2.236),J=W(-5.93,1.078,2.84),K=W(-5.75,.55,3.5),ot=W(-5.88,.046,4.39),B=W(-5.49,1.26,3.946);L([W(-7.567,1.724,-.051),W(-7.28,1.66,.6),W(-6.78,1.619,1.25),W(-6.36,1.58,1.75),Z,J,K],[.202,.177,.161,.146,.142,.123,.109],20),L([J,W(-5.993,.71,3.491),ot],[.086,.072,.054],12),L([Z,W(-5.711,1.624,2.903),W(-5.638,1.463,3.268),B],[.107,.092,.074,.056],12);const U=W(-7.55,1.96,1.67),Q=W(-7.37,2.73,3.28),X=W(-7.95,2.06,4.07),lt=W(-7.97,1.13,3.37),ht=W(-7.82,1.97,1.56),st=W(-7.88,2.49,2.997);L([W(-7.57,1.84,-.046),W(-7.52,1.89,.71),U,W(-7.53,2.35,2.49),Q],[.156,.126,.109,.093,.074],16),L([U,W(-7.72,2.02,2.72),X],[.088,.074,.053],12),L([W(-7.64,1.72,-.03),W(-7.79,1.61,1.03),W(-7.86,1.53,2.13),lt],[.131,.102,.081,.067],14),L([W(-7.59,1.75,.17),W(-7.77,1.84,.73),ht,W(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),L([W(-7.56,1.83,.36),W(-7.46,1.74,.92),W(-7.42,1.77,1.49)],[.132,.102,.087],10),L([W(-7.13,1.65,.791),W(-6.995,1.74,1.018),W(-6.956,1.799,1.294)],[.125,.097,.082],10),L([U,W(-7.749,2.224,2.215),st],[.097,.085,.057],12);const tt=[],O=[],nt=[],ct=[.016,.031,.038,.03,.014,5e-4],rt=ct.length-1,at=(rt+1)*3;for(let gt=0;gt<=rt;gt++){const Dt=gt/rt,Mt=Dt*1.06,bt=ct[gt],It=Math.sin(Mt)/1.06,Tt=(1-Math.cos(Mt))/1.06,Ft=.56*Math.sin(5.65*Dt-.84)-.11*Math.sin(11.8*Dt);for(const de of[-1,0,1]){const Ae=bt*((.84-.61*Dt)*Math.abs(de)+de*Ft),Ne=bt*(1-.22*Math.max(0,de*Ft)+.085*de*Math.sin(9.5*Dt));tt.push(de*Ne,It+Ae*Math.sin(Mt),Tt-Ae*Math.cos(Mt)),O.push(2.5+de*.5,Dt)}if(gt===rt)continue;const Rt=gt*3,Zt=Rt+2,ee=at+gt;nt.push(Rt,Rt+1,Rt+4,Rt,Rt+4,Rt+3,ee,Zt,Zt+3,ee,Zt+3,ee+1)}for(let gt=0;gt<=rt;gt++){const Dt=gt*9+3;tt.push(tt[Dt],tt[Dt+1],tt[Dt+2]),O.push(2.5,gt/rt)}const ft=new uo;ft.setAttribute("position",new G0(tt,3)),ft.setAttribute("uv",new G0(O,2)),ft.setIndex(nt),ft.computeVertexNormals();const vt=new to(ft,t.fronds),wt=Ut(31702974),xt=Ut(31690317),jt=Math.max(.8,I),kt=(gt,Dt,Mt,bt)=>{const It=wt()*6.28;Mt=Math.ceil(Mt*(1.22+.26*jt));for(let Tt=0;Tt<Mt;Tt++){const Ft=Tt/(Mt-1),Rt=Ve.smoothstep(Ft,.45,.83),Zt=It+Tt*2.39996+w(wt,-.095,.095),ee=w(wt,-.19,.19)+.079+1.96*Ft+.63*Rt,de=.18+.82*Ve.smoothstep(Ft,.06,.54)-.43*Rt,Ae=Math.min(1,bt*1.18)*w(wt,.74,1.16),Ne=Ve.smoothstep(Ft+w(xt,-.119,.119),.3,.96),je=Ft>.94&&wt()<.17?new ue(.092,.061,.034):new ue(.14,.205,.053).lerp(new ue(.03,.045,.026),Ne);je.multiplyScalar(w(wt,.57,1.55)*(1-.28*Ft));const Ze=.022*Ae;Eo.lerpVectors(gt,Dt,.18*Ft*Ft*Ae/gt.distanceTo(Dt)),Eo.x+=Math.sin(Zt)*Ze,Eo.z+=Math.cos(Zt)*Ze;let o0=bt*w(wt,.83,1.12)*(1-.25*(1-Ft)**5+.28*Rt);if(Bo.set(ee,Zt,w(wt,-.28,.28),"YXZ"),Jo.setFromEuler(Bo),gt!==ht&&Eo.y-o0<2.09&&Rt>.35){const p0=new it;for(let x0=0;x0<=rt;x0++){p0.fromArray(tt,x0*9+3).multiply(ro.set(Ae,o0,o0*de)).applyQuaternion(Jo).add(Eo);const[d0,w0]=me(qe,p0.x,p0.z);if(d0>-6.64-.75*Math.max(0,w0-2.4)||d0<-8.58||w0<2.05||w0>3.23){o0=Eo.y-2.09;break}}}ao.compose(Eo,Jo,ro.set(Ae,o0,o0*de)),vt.add(ao,je)}};kt(K,J,159,1.16),kt(ot,W(-5.993,.71,3.491),154,1.19),kt(B,W(-5.638,1.463,3.268),131,1.06),kt(Q,W(-7.53,2.35,2.49),165,1.17),kt(X,W(-7.72,2.02,2.72),148,1.19),kt(lt,W(-7.86,1.53,2.13),146,1.079),kt(st,W(-7.749,2.224,2.215),104,.846),kt(ht,W(-7.77,1.84,.73),30,.46),s.add(vt.build("north-garden-yucca"))}const Q1=[];let Pc=0;{const W=20*Math.PI/180,L=Math.cos(W),Z=Math.sin(W),J=ms.find(ot=>ot.id==="pool-link"),K=Math.round(9e3*I);for(let ot=0;ot<K;ot++){const B=w(a,g0.x0+.9,g0.x1-.3),U=w(a,g0.z0+.9,g0.z1-1);if(Xr(B,U))continue;const Q=new ue(w(a,.05,.1),w(a,.12,.2),w(a,.025,.045)),X=w(a,-.35,.35),lt=a()*6.3,ht=w(a,-.3,.3),st=w(a,.06,.11);if(I5(B,U))continue;const tt=B+169.65,O=U-18.1;if(Math.abs(L*tt-Z*O)<.59+.06&&Math.abs(Z*tt+L*O)<.42+.06)continue;const nt=Ve.smoothstep(Math.hypot(B+169,U-20),1.6,3.4),[ct,rt]=me(qe,B,U),at=Ve.smoothstep(Math.max(ct+6.4,-ct-10.7,rt-15.9,1.7-rt),0,1.7),ft=st*Math.min(.36+.64*nt,.13+.87*at);Pc++,!(yn(J,B,U).d<J.hw+.36+.7*ft)&&(Q1.push(Pc),be(h,B,0,U,X,lt,ht,ft,Q))}}for(const W of Al.trees.slice(1)){const[L,Z]=W.point;D(L,0,Z,L,W.trunk+.54,Z,.065,.04),q(L,W.trunk+W.crownHeight/2,Z,W.crown/2,960,1,d,.076),T.push({x:L,z:Z,r:.15})}for(const W of Ln.cypresses)Te(W.at[0],W.at[1],W.height);for(const W of ya.planters){const L=W.id===Ln.lamp.bed?Xt(!0):void 0,Z=(W.o[0]+W.o[1])/2;b0(...pt(vo,W.s[0],Z),...pt(vo,W.s[1],Z),W.planting.height,.34);for(let J=W.s[0]+.2;J<W.s[1];J+=.37){const[K,ot]=pt(vo,J,Z),B=W.id==="elena-south-east-bed-mouth"&&J<1.8,U=w(Nt,1.14,1.38);q(K,B?U-.075:U,ot,B?.159:.245,126,0,d,.068,{col:()=>new ue(.85,.15,.025),frac:.12,sc:u,size:.044})}L==null||L()}{const W=Ut(23302358),L=Ut(23302367),Z=new Qo(2,2,2,32,10,4).toNonIndexed(),J=Z.getAttribute("position");for(let kt=0;kt<J.count;kt++){const gt=J.getX(kt),Dt=J.getY(kt),Mt=J.getZ(kt),bt=1-Ve.smoothstep(gt,-1,-.72),It=Ve.smoothstep(Dt,.38,1),Tt=3.51+1.64*gt+bt*.07*Mt*Mt-.035*(1-bt)*It,Rt=.097+(1.28-.94*bt+.042*Math.cos(6*Tt+Mt)+.026*Math.sin(15*Tt)-.042*Mt*Mt-.097)*(.5+.5*Dt),Zt=Ve.smoothstep(Rt,.16,.39),ee=.012*Math.sin(11*Tt+5*Dt),de=-1.125+.072*Mt+Zt*(.041-.014*It+ee+Mt*(.047-.021*It-.021*bt)),[Ae,Ne]=pt(vo,Tt,de);J.setXYZ(kt,Ae,Rt,Ne)}Z.computeVertexNormals(),x.push(Z);const K=new Ms,ot=new it,B=new it;for(let kt=0;kt<J.count;kt+=3){K.setFromAttributeAndIndices(J,kt,kt+1,kt+2),K.getNormal(ot);const gt=ot.x*vo.cx+ot.z*vo.cz,Dt=Math.max(gt,Math.abs(ot.x*vo.ax+ot.z*vo.az),ot.y,0),Mt=Math.floor(K.getArea()*Dt*2130*Math.sqrt(I)+W());for(let bt=0;bt<Mt;bt++){B.lerpVectors(K.a,K.b,W()).lerp(K.c,1-Math.sqrt(W()));const[,It]=me(vo,B.x,B.z),Tt=Math.min(w(W,.052,.085),.87*(It+1.222),.87*(B.y-.153));if(Tt<.036)continue;const Ft=Qe(W,W()<.24?2:0).multiplyScalar(w(W,.86,1.53)+.32*B.y);if(be(l,B.x,B.y,B.z,w(W,.34,2.57),W()*6.28,W()*6.28,Tt,Ft),B.y>1.13&&gt>.2&&L()<.012)for(let Rt=0;Rt<4;Rt++)be(u,B.x,B.y,B.z,L()*6,Rt*2.4,L()*6,.036,new ue(.87,.081,.018))}}const U=Ut(23302196),Q=Ln.lamp,X=f.geo.getAttribute("position");for(const[kt,gt,Dt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Mt=0;Mt<46;Mt++){const[bt,It]=pt(vo,kt+w(U,-.036,.036),gt+w(U,-.018,.018)),Tt=w(U,.54,1.18)*Dt;Bo.set(-w(U,.16,1.08),2.4*Mt,w(U,-.3,.3),"YXZ"),ao.compose(Eo.set(bt,.104,It),Jo.setFromEuler(Bo),ro.setScalar(Tt));let Ft=!0;for(let Rt=0;Rt<X.count;Rt++){B.fromBufferAttribute(X,Rt).applyMatrix4(ao);const[Zt,ee]=me(vo,B.x,B.z),de=.094*Tt*Math.abs(X.getY(Rt));if(ee-de<-1.239||ee+de>-.856||Math.hypot(Zt-Q.s,ee-Q.o)<.096+de||B.y-de<.168&&(Zt-de<.982||ee-de<-1.218||ee+de>-1.032)){Ft=!1;break}}Ft&&f.add(ao,Qe(U,2).multiplyScalar(w(U,.71,1.85)))}const lt=Ut(2265067);for(let kt=0;kt<24;kt++){const[gt,Dt]=pt(vo,1.143+w(lt,-.012,.012),-1.541+w(lt,-.012,.012)),Mt=w(lt,.19,1.03);be(f,gt,-.001,Dt,-Mt,.55+w(lt,-.23,.305),w(lt,-.09,.09),w(lt,.073,.114)+.033*Mt,Qe(lt,2).multiplyScalar(w(lt,.82,1.68)))}const ht=(kt,gt,Dt)=>{const[Mt,bt]=pt(vo,kt,gt);return new it(Mt,Dt,bt)},st=Ut(22872330),tt=new it,O=(kt,gt,Dt,Mt)=>D(kt.x,kt.y,kt.z,gt.x,gt.y,gt.z,Dt,Mt),nt=[1.848,-1.073,1.288];let ct=ht(1.88,-1.146,.096);for(const[kt,gt,Dt,Mt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...nt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const bt=ht(kt,gt,Dt);O(ct,bt,.015,.011),ct=bt;for(let It=0;It<4;It++){const Tt=kt-Mt*(1-.45*It),Ft=It===0?-.963:w(st,-1.09,-.976),Rt=ht(Tt,Ft,Dt+w(st,-.075,.156));O(bt,Rt,.007,.003);for(let Zt=0;Zt<Math.round(48*I);Zt++)tt.lerpVectors(bt,Rt,st()),be(d,tt.x,tt.y,tt.z,st()*3,2.4*Zt,st()*6,w(st,.038,.081),Qe(st).multiplyScalar(w(st,.92,1.64)));if(It===0&&(Dt<.4||Dt>1.2))for(let Zt=0;Zt<9;Zt++)tt.lerpVectors(bt,Rt,w(st,.7,1)),be(u,tt.x,tt.y,tt.z,2.4*Zt,st()*6,st()*6,w(st,.023,.043),new ue(.92,w(st,.035,.14),.012))}}const rt=Ut(22872358),at=(kt,gt,Dt,Mt=1)=>{const bt=new it,It=new it,Tt=new it,Ft=new it,Rt=new it,Zt=new X0;let ee=rt()*Math.PI;for(const[de,Ae,Ne]of gt){const Oe=ht(de,Ae,Ne);O(kt,Oe,Dt,.76*Dt),Dt*=.76,bt.subVectors(Oe,kt).normalize();const je=.011/(I*kt.distanceTo(Oe));for(let Ze=je*rt();Ze<1;Ze+=je*w(rt,.49,1.69)){tt.lerpVectors(kt,Oe,Ze),ee+=w(rt,.88,2.18),It.set(0,1,0),Math.abs(bt.y)>.93&&It.set(1,0,0),It.cross(bt).normalize().applyAxisAngle(bt,ee);const o0=Mt*w(rt,.039,.067)*(.83+Math.min(.25,55*Dt));for(const p0 of[-1,1]){Tt.copy(It).multiplyScalar(p0).applyAxisAngle(bt,w(rt,-.35,.35)),Tt.addScaledVector(bt,w(rt,.16,.85)),Tt.y+=w(rt,-.24,.42),Tt.normalize(),Ft.crossVectors(Tt,bt).normalize().applyAxisAngle(Tt,w(rt,-.89,.89)),Zt.makeBasis(Ft,Tt,Rt.crossVectors(Ft,Tt)),Zt.scale(Rt.setScalar(o0*w(rt,.72,1.07))).setPosition(tt);const x0=Qe(rt,rt()<.3?2:0).multiplyScalar(w(rt,.79,1.53));d.add(Zt,x0)}}kt=Oe}return kt},ft=at(ht(...nt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),vt=at(ft,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),wt=at(ft,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);at(vt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),at(vt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const xt=at(ht(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),jt=at(xt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);at(xt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),at(xt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),at(jt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),at(jt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),at(jt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),at(wt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),at(wt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const W of ac){const[L,Z,J,K]=W;for(let ot=0;ot<3800*I;ot++){const B=a(),U=a(),Q=nt=>(1-U)*(L[nt]+(Z[nt]-L[nt])*B)+U*(K[nt]+(J[nt]-K[nt])*B),X=Q(0),lt=Q(1),ht=w(a,-.38,.38),st=a()*6.28,tt=w(a,.035,.076),O=Qe(a,2);Math.hypot(X+154.68,lt-61.42)<.445||be(h,X,.098,lt,ht,st,0,tt,O)}}{const W=Ut(23422539);for(let L=0;L<3;L++){const Z=L*2.4;for(let J=0;J<5;J++){const K=Z+w(W,-.35,.39),ot=.094+.016*J+w(W,-.007,.007),B=new ks(1,0);B.scale(w(W,.013,.027),w(W,.007,.014),w(W,.021,.043)),B.rotateY(K+w(W,-.82,.82)),B.translate(_e+ot*Math.sin(K),.095,ge+ot*Math.cos(K)),b.push(B)}}for(let L=0;L<37;L++){const Z=W()*Math.PI*2,J=w(W,.137,.257),K=_e+J*Math.sin(Z),ot=ge+J*Math.cos(Z),B=W()<.39,U=Math.floor(w(W,3,8));for(let Q=0;Q<U;Q++){const X=B?new ue(.29,.19,.058):Qe(W,2),lt=w(W,.022,.047);Bo.set(w(W,.43,1.26),Z+Q*2.4,w(W,-.21,.21),"YXZ"),Eo.set(K+w(W,-.009,.009),.097,ot+w(W,-.009,.009)),ro.set(lt*w(W,1.55,2.65),lt,lt),h.add(ao.compose(Eo,Jo.setFromEuler(Bo),ro),X.multiplyScalar(w(W,.61,1.32)))}}}for(const W of[-1,1]){const[L,Z]=pt(J0,-1.55,W*1.34);for(let ot=0;ot<24;ot++)be(m,L,y0+.08,Z,-w(Nt,.14,.83),ot*2.4,0,w(Nt,.65,1.42),Qe(Nt,0));const[J,K]=pt(J0,rs-1.65,W*.83);p.obox(J,K,1,0,.013,.013,2.82,3.46),q(J,2.78,K,.36,325,1,d,.075);for(let ot=0;ot<6;ot++){const B=ot*2.39;for(let U=0;U<11;U++)be(d,J+Math.cos(B)*.22,2.73-U*.05,K+Math.sin(B)*.22,2.1,B+U,0,.135,Qe(Nt,0))}}Ge(-122.57,81.95,7.1),ke(-138.07,82.45,4.3,2.2,!0),ke(-142.07,86.45,5.7,3.4,!1),ke(-139.07,98.45,5.5,2.6,!1);for(const[W,L]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])De(W,L,2.6);b0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let W=0;W<32;W++){const L=W/32,Z=-138.39+L*3.68,J=90.36+L*8.22;q(Z,w(Nt,1.27,1.48),J,w(Nt,.21,.32),90,1,d,.085,{col:()=>new ue(.71,.024,.04),frac:.085,sc:u,size:.057})}b0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let W=0;W<9;W++)q(-134.95-W*.2,1.37,98.66+W*.12,.235,80,1,d,.08,{col:()=>new ue(.71,.024,.04),frac:.09,sc:u,size:.055});const Xh=Xt();b0(-135.95,83.3,-125,82.1,1.15,.65),b0(-124.9,82.1,-118.3,83.5,1.14,.69),Xh(),b0(-118.2,86.22,-117.1,93.57,1.04,.85);const Zh=Xt();b0(-118.6,94.7,-127.7,100.67,.87,.62,.74),Zh();for(const[W,L]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])De(W,L,2.38);const Kh=Xt();ke(-112.4,84.9,5.7,3.3,!1),Ge(-111.8,89.3,8.7),Te(-115.2,86.8,5.4),Kh();const bs=Ut(23612202);for(const W of[-1,1]){const L=(B,U,Q)=>{const[X,lt]=pt(Pe,zo.a0+B,W*U);return[X,He+Q,lt]},Z=L(.58,1.18,0),J=L(.26,1.09,1.19),K=L(.205,.99,2.28);D(...Z,...J,.031,.019),D(...J,...K,.019,.013);const ot=W>0?6:3;for(let B=0;B<ot;B++){const U=.24+.77*B/(ot-1),Q=W>0&&(B===2||B===4||B===5),X=L(.095,U+.08,2.47+bs()*.055),lt=L(-.21,U,Q?2.74+bs()*.26:2.45+bs()*.12);D(...K,...X,.01,.007),D(...X,...lt,.007,.004);const ht=L(-.25,U-.08,lt[1]-He-.16);D(...lt,...ht,.004,.002);for(const[st,tt]of[[X,lt],[lt,ht]])for(let O=0;O<29*I;O++){const nt=bs(),ct=st[0]+nt*(tt[0]-st[0]),rt=st[1]+nt*(tt[1]-st[1]),at=st[2]+nt*(tt[2]-st[2]);be(d,ct,rt,at,bs()*3,O*2.4,bs()*6,w(bs,.064,.125),Qe(bs,1).multiplyScalar(w(bs,.78,1.68))),Q&&O%4===0&&be(g,ct,rt,at,bs()*6,bs()*6,bs()*6,.078,Wo(bs))}}}const Zn=Ut(2361),d1=(W,L,Z=.065)=>{const[J,K]=pt(Pe,zo.a1-Z,W);return[J,He+L,K]},fl=d1(-.74,.65),pl=d1(-.49,1.06);D(...d1(-1.09,0,.2),...fl,.026,.018),D(...fl,...pl,.018,.012);for(const W of[-.96,-.69,-.38,-.16,.31,.72,.94]){const L=d1(W*.78-.13,w(Zn,1.43,1.89)),Z=d1(W,w(Zn,1.94,2.24),.1);D(...pl,...L,.008,.005),D(...L,...Z,.005,.002);for(let J=0;J<42*I;J++){const K=Zn(),ot=L[0]+K*(Z[0]-L[0]),B=L[1]+K*(Z[1]-L[1]),U=L[2]+K*(Z[2]-L[2]);be(d,ot,B,U,Zn()*3,J*2.4,Zn()*6,w(Zn,.055,.098),Qe(Zn,1))}}const Sa=(W,L,Z,J,K,ot,B)=>{const U=L<0||W<0,Q=U?.138:.385,X=Ut(B),lt=new ks(1,3),ht=lt.getAttribute("position"),st=ct=>Math.sign(ct)*Math.pow(Math.abs(ct),U?.47:.86),tt=Q+K*.42;for(let ct=0;ct<ht.count;ct++){const rt=ht.getX(ct),at=ht.getY(ct),ft=ht.getZ(ct),vt=Math.sin(8*rt+4*at+12*ft+B),wt=L+J*st(ft),[xt,jt]=pt(ce,-W+Z*st(rt)+.0101*wt,wt);ht.setXYZ(ct,xt,tt+K*st(at)*(.58+.045*vt),jt)}lt.computeVertexNormals(),x.push(lt);const O=new it,nt=new it;for(let ct=0;ct<ot*I;ct++){const rt=3*Math.floor(X()*ht.count/3);if(O.fromBufferAttribute(ht,rt).lerp(nt.fromBufferAttribute(ht,rt+1),X()),O.lerp(nt.fromBufferAttribute(ht,rt+2),1-Math.sqrt(X())),O.y<(U?.198:Q+.004))continue;const at=Ve.smoothstep(O.y,tt,Q+K),ft=Qe(X,1).multiplyScalar(w(X,.65,1.28)+.46*at);U||ft.multiplyScalar(.68),ft.r*=1.18+.3*at,be(l,O.x,O.y,O.z,w(X,.25,1.82),ct*2.4,X()*6.28,w(X,.036,U?.063:.074),ft)}};Sa(1.128,-1.347,.162,.382,.235,2950,28001),Sa(1.38,-1.128,.205,.161,.224,1820,28002),Sa(1.17,1.27,.16,.22,.13,400,29671),Sa(1.46,1.55,.21,.18,.16,460,29672),Sa(1.23,1.91,.19,.22,.19,510,29673);for(const[W,[L,Z,J,K]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Sa(-1.15,L,J,Z,K,610,21970+W);const tn=Ut(2197),Kn=Ut(2799),Jn=[],Qn=(W,L,Z)=>{const[J,K]=pt(ce,W+.0101*L,L);return new it(J,Z,K)},tr=(W,L,Z)=>{D(W.x,W.y,W.z,L.x,L.y,L.z,Z?.005:.009,.002,Z?M:Jn);const J=new it,K=Math.round((Z?16:24)*I);for(let ot=0;ot<K;ot++){J.lerpVectors(W,L,.09+.91*(ot+1)/K);const B=Z?w(Kn,.22,1.44):w(Kn,1.32,2.68),U=Z?w(Kn,.031,.068):w(Kn,.075,.148),Q=Qe(Kn,1).multiplyScalar(w(Kn,.54,1.26));Z?Q.multiply(new ue(1.74,1.11,1.44)):Q.multiply(new ue(1.48,1.23,1.06)),be(Z?l:d,J.x,J.y,J.z,B,2.4*ot,Kn()*6.28,U,Q)}};for(let W=0;W<28;W++){const L=-1.53+W*.112,Z=Qn(1.15,L,.115),J=Qn(w(tn,1.1,1.19),L,w(tn,.19,.28));D(Z.x,Z.y,Z.z,J.x,J.y,J.z,.014,.009);for(let K=0;K<6;K++){const ot=Qn(w(tn,1.01,1.3),L+w(tn,-.096,.096),w(tn,.34,.43)+.027*Math.cos(W*.45));tr(J,ot,!0)}}const Pa=W=>Ct(W.map(([L,Z,J,K])=>{const ot=Qn(L,Z,J),[B,U]=me(Pe,ot.x,ot.z);return[B,U,J,K]}),Jn),Jh=[Pa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Pa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Pa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Pa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Pa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Pa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const f1=Ut(21972799);for(const[W,L]of Jh.entries()){const Z=W===0?11:31;for(let J=0;J<Z;J++){const K=L.getPointAt((W===0?.59:.38)+(W===0?.41:.62)*J/(Z-1)),[ot,B]=me(ce,K.x,K.z),U=Qn(w(tn,1.38,1.66),B+w(tn,-.13,.13),K.y+w(tn,-.33,.26));tr(K,U,!1);const Q=K.clone().lerp(U,.64);tr(Q,Qn(ot-.0101*B-.12,B+w(tn,-.16,.16),U.y+.14),!1);const X=2+Math.floor(4*f1());for(let lt=0;lt<X;lt++){const ht=K.clone().lerp(U,w(f1,.22,.98)),st=Qn(w(f1,1.26,1.62),B+w(f1,-.12,.12),ht.y+w(f1,-.23,.09));tr(ht,st,!1)}}}{const W=Lr.walls.find(tt=>tt.id===Ln.sign.wall),[L,Z]=W.points,J=a0(L,[Z[0]-L[0],Z[1]-L[1]]),K=(tt,O,nt)=>{const[ct,rt]=pt(J,tt,-W.thickness/2-nt);return new it(ct,O,rt)},ot=Ut(23422286),B=Ut(22862342),U=(tt,O,nt,ct,rt)=>{D(tt.x,tt.y,tt.z,O.x,O.y,O.z,nt,ct);const at=new it;for(let ft=0;ft<Math.round(rt*I);ft++){at.lerpVectors(tt,O,ot());const vt=Qe(ot,1).multiplyScalar(w(ot,.85,1.72));be(d,at.x,at.y,at.z,w(ot,.44,2.62),ft*2.4,w(ot,-.8,.8),w(ot,.041,.083),vt)}},Q=K(1.76,.064,.29),X=K(1.65,.52,.139),lt=K(1.71,.93,.115),ht=K(1.44,1.34,.136);U(Q,X,.026,.019,8),U(X,lt,.019,.014,16),U(lt,ht,.014,.009,25);const st=[[ht,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ht,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[lt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[X,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[tt,O]of st){let nt=tt;for(const[ct,[rt,at]]of O.entries()){const ft=K(rt,at,w(ot,.11,.195));U(nt,ft,.009-.0014*ct,.006-.001*ct,ct===0?19:10);const vt=K(rt+.04,at+w(ot,-.07,.054),w(ot,.2,.26));U(ft,vt,.003,.001,12);const wt=at>1?5:3;for(let xt=0;xt<wt;xt++){const jt=nt.clone().lerp(ft,(xt+.5)/wt),[kt]=me(J,jt.x,jt.z),gt=K(kt+w(B,-.035,.075),Math.min(1.51,jt.y+w(B,-.108,.072)),w(B,.206,.312));U(jt,gt,.003,.001,29)}nt=ft}}for(let tt=0;tt<52;tt++){const O=K(w(ot,1.42,1.95),.07,w(ot,.255,.36)),nt=K(w(ot,1.16,2.17),w(ot,.24,.56),w(ot,.15,.56));U(O,nt,.007,.002,23)}}{const W=Ut(228719),L=Ut(228759),Z=new ks(1,2),J=Z.getAttribute("position"),K=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),.65);for(let tt=0;tt<J.count;tt++){const O=K(J.getX(tt)),nt=K(J.getY(tt)),ct=K(J.getZ(tt)),[rt,at]=pt(et,-1.014+.29*O,-.952+.052*ct),ft=.348-.045*O+.014*Math.sin(7*O+3*ct);J.setXYZ(tt,rt,.052+(.5+.5*nt)*(ft-.052),at)}Z.computeVertexNormals(),x.push(Z);for(const[tt,O]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let nt=0;nt<9;nt++){const[ct,rt]=pt(et,tt+w(W,-.021,.021),w(W,-.974,-.935)),at=nt%3-1,[ft,vt]=pt(et,tt+w(W,-.038,.043),-.948+at*.047+w(W,-.013,.013)),wt=O+w(W,-.032,.023)-.022*Math.abs(at);D(ct,0,rt,ft,wt,vt,.003,.001);for(let xt=0;xt<3;xt++)be(d,ft,wt,vt,w(W,.46,1.37),nt*1.84+xt*2.14,w(W,-.49,.49),w(W,.029,.048),Qe(W,2))}const ot=new Ms,B=new it,U=new it,Q=new it,X=new it,lt=new it,ht=new X0,st=Ut(228764);for(let tt=0;tt<J.count;tt+=3){ot.setFromAttributeAndIndices(J,tt,tt+1,tt+2).getNormal(U);const O=-U.x*et.cx-U.z*et.cz,nt=U.x*et.ax+U.z*et.az,ct=Math.max(.09,O,-nt,.87*U.y),rt=Math.floor(5400*Math.sqrt(I)*ot.getArea()*ct+L());for(let at=0;at<rt;at++){B.lerpVectors(ot.a,ot.b,L()).lerp(ot.c,1-Math.sqrt(L()));const ft=B.y<.177;if(ft&&(B.y<.074||O<.15))continue;const vt=ft?st:L;Q.set(0,1,0),Math.abs(U.y)>.95&&Q.set(1,0,0),Q.cross(U).normalize().applyAxisAngle(U,vt()*6.28).addScaledVector(U,w(vt,.29,.96)).normalize(),X.crossVectors(Q,U).normalize().applyAxisAngle(Q,w(vt,-.64,.64)),ht.makeBasis(X,Q,lt.crossVectors(X,Q));const[wt,xt]=me(et,B.x,B.z),jt=Math.min(w(vt,.037,.059),.88*(wt+1.356),.88*(-.818-xt)),kt=Qe(vt,2).multiplyScalar(w(vt,.65,1.31)+.48*Ve.smoothstep(B.y,.21,.39));kt.r*=1.23,kt.b*=.63,d.add(ht.scale(lt.setScalar(jt)).setPosition(B),kt)}}}{const W=Ut(23582367),L=Ut(21962245),Z=(O,nt,ct)=>{const[rt,at]=pt(et,O,nt);return new it(rt,ct,at)},J=O=>{Ct(O.map(([at,ft,vt,wt])=>{const[xt,jt]=me(Pe,...pt(et,at,ft));return[xt,jt,vt,wt]}),Jn);const[nt,ct,rt]=O[O.length-1];return Z(nt,ct,rt)},K=(O,nt,ct,rt)=>D(O.x,O.y,O.z,nt.x,nt.y,nt.z,ct,rt,Jn);J([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const ot=J([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),B=J([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),U=J([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Q=[[ot,-.862,.51,2.72],[ot,-.96,.73,2.98],[ot,-1.18,.64,3.18],[ot,-1.29,.91,2.92],[ot,-1.33,.37,3.14],[U,-1.13,1.09,3.22],[U,-1.39,.82,3.435],[U,-1.63,.51,3.43],[U,-1.71,1.1,3.16],[U,-1.89,.81,3.448],[B,-1.66,.56,2.81],[B,-1.93,.42,3.15],[B,-2.18,.59,3.01],[B,-2.12,.88,3.31],[B,-2.02,1.09,2.94],[B,-1.99,.56,2.76],[ot,-1.21,.65,2.635],[U,-1.66,.69,3.2],[B,-1.99,.59,3.3]],X=new it;for(const[O,nt,ct,rt]of Q){const at=Z(nt,ct,rt);K(O,at,w(W,.009,.015),.006);for(let ft=0;ft<12;ft++){const vt=ft*2.4+w(W,-.44,.44),wt=w(W,.072,.213),xt=O.clone().lerp(at,w(W,.26,.98)),jt=rt+w(W,-.12,.186),kt=Math.max(Math.min(jt,xt.y)<2.98?.444:.22,ct+wt*Math.cos(vt)),gt=Z(nt+wt*Math.sin(vt),kt,jt);K(xt,gt,.004,.002);const Dt=Ve.smoothstep(jt,2.68,3.49),Mt=Math.round(42*I);for(let bt=0;bt<Mt;bt++){const It=Math.sqrt((bt+L())/Mt);X.lerpVectors(xt,gt,It);const Tt=Dt*It,Ft=Qe(L,L()<.39+.61*Tt?2:1).multiplyScalar(w(L,.73,1.48)+Tt*1.17);Ft.r*=1.05+.51*Tt,be(d,X.x,X.y,X.z,w(L,.38,2.65)-.29*Tt,vt+2.4*bt,L()*6.28,w(L,.05,.091),Ft)}}}const lt=Z(-1.64,.36,3.124),ht=Z(-1.48,-.05,3.018),st=Z(-1.454,-.247,2.862);K(U,lt,.014,.011),K(lt,ht,.011,.009),K(ht,st,.009,.008);const tt=Ut(21962248);for(const[O,nt,ct,rt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const at=Z(O,nt,ct);K(st,at,.007,.004);for(let ft=0;ft<7;ft++){const vt=2.4*ft,wt=st.clone().lerp(at,w(tt,.31,.98)),xt=Z(O+rt*Math.cos(vt),nt+.038*Math.sin(vt),ct+w(tt,-.107,.073));K(wt,xt,.003,.0015);const jt=Math.round(34*I);for(let kt=0;kt<jt;kt++){X.lerpVectors(wt,xt,Math.sqrt((kt+tt())/jt));const gt=Qe(tt,tt()<.39?2:1).multiplyScalar(w(tt,.73,1.48));be(d,X.x,X.y,X.z,w(tt,.87,2.73),vt+kt*2.4,tt()*6.28,w(tt,.043,.079),gt)}}}}{const W=Ut(21962287),L=Ut(22872197),Z=(st,tt,O)=>{const[nt,ct]=pt(et,st,-O);return new it(nt,tt,ct)},J=(st,tt,O,nt)=>D(st.x,st.y,st.z,tt.x,tt.y,tt.z,O,nt),K=Z(1.13,.31,.34),ot=Z(1.19,1.39,.27),B=Z(1.04,1.67,.236),U=Z(.82,2.08,.268);J(K,ot,.032,.022),J(ot,B,.022,.016),J(B,U,.016,.011);const Q=[[U,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[U,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[B,[[.81,1.92],[.69,1.86],[.65,1.61]]],[ot,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[U,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[U,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[B,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[st,tt]of Q){let O=st;for(const[nt,[ct,rt]]of tt.entries()){const at=Z(ct,rt,w(W,.295,.359));J(O,at,.011-.0015*nt,.009-.0014*nt);const ft=rt>2.3?10:4;for(let vt=0;vt<ft;vt++){const wt=O.clone().lerp(at,(vt+.5)/ft),xt=Z(ct+w(W,-.018,.098),rt+w(W,Math.abs(ct)<.46?-.01:-.075,.132),w(W,.326,.459));J(wt,xt,.004,.0018);const jt=new it;for(let gt=0;gt<Math.round(9*I);gt++)jt.lerpVectors(wt,xt,L()),be(d,jt.x,jt.y,jt.z,w(L,.42,2.41),gt*2.4,L()*6.28,w(L,.048,.103),Qe(L,1));if(vt%4===0)continue;const kt=Wo(L);for(let gt=0;gt<Math.round(13*I);gt++)jt.lerpVectors(wt,xt,w(L,.42,1)),be(g,jt.x,jt.y,jt.z,L()*6,L()*6,L()*6,w(L,.027,.059),kt.clone().multiplyScalar(w(L,.65,1.34)))}O=at}}const X=Ut(228741),lt=Ut(219641),ht=[[U,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[U,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[B,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[B,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[U,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[U,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[U,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[st,tt]of ht){let O=st;for(const[nt,ct]of tt){const rt=Z(nt,ct,w(X,.355,.452));J(O,rt,O===st?.016:.01,.007);for(let at=0;at<8;at++){const ft=O.clone().lerp(rt,(at+.5)/8),[vt]=me(et,ft.x,ft.z),wt=w(X,-.132,.205),xt=Z(vt+w(X,-.094,.094),Math.max(Math.abs(vt)<.6?2.56:0,ft.y+wt),w(X,.367,.592));J(ft,xt,.004,.0015);const jt=new it;for(let kt=0;kt<Math.round(24*I);kt++)jt.lerpVectors(ft,xt,lt()),be(d,jt.x,jt.y,jt.z,w(lt,.32,2.7),kt*2.4,lt()*6,w(lt,.046,.091),Qe(lt).multiplyScalar(w(lt,.86,1.72)));if(X()<.17)for(let kt=0;kt<6;kt++)jt.lerpVectors(ft,xt,w(lt,.7,1)),be(g,jt.x,jt.y,jt.z,lt()*6,lt()*6,lt()*6,w(lt,.026,.051),Wo(lt))}O=rt}}}{const W=Ut(22872196),L=new ks(1,7),Z=L.getAttribute("position"),J=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<Z.count;O++){const nt=Z.getX(O),ct=Z.getY(O),rt=Z.getZ(O),at=.014*Math.sin(13*nt+9*rt+8*ct),ft=J(ct),vt=.068*Math.sin(5*nt+1.7*rt)+.044*Math.cos(8*rt-3*nt),wt=.86+.545*ft+(.5+.5*ft)*vt,xt=Ve.smoothstep(ft,-.96,-.08),jt=Ve.smoothstep(wt,.427,.62),kt=jt*Ve.smoothstep(nt,-.14,.75),gt=1.145+.125*xt+J(nt)*(.47+.111*xt+at-.055*ft*ft)+kt*(.269-.062*ft+.026*Math.cos(8*rt+4*ct)),Dt=-.56-.04*xt+J(rt)*(.291+.024*xt+at-.052*ft*ft)-jt*(.042+.029*Math.max(0,-rt))-.026*kt,[Mt,bt]=pt(et,gt,Dt);Z.setXYZ(O,Mt,wt,bt)}L.computeVertexNormals(),x.push(L);const K=new it,ot=new it,B=O=>{const nt=3*Math.floor(O()*Z.count/3);K.fromBufferAttribute(Z,nt).lerp(ot.fromBufferAttribute(Z,nt+1),O()),K.lerp(ot.fromBufferAttribute(Z,nt+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*I);O++){if(B(W),K.y<.522)continue;const nt=Ve.smoothstep(K.y,.34,1.4),ct=Qe(W,2).multiplyScalar(w(W,.75,1.46)+nt*.69);be(d,K.x,K.y,K.z,w(W,.12,2.36),O*2.4,W()*6.28,w(W,.052,.082),ct)}const U=Ut(22872143);for(let O=0;O<38;O++){const nt=.783+.835*(O+U())/38,ct=.303*Ve.smoothstep(nt,1.4,1.61),[rt,at]=pt(et,nt,w(U,-.909,-.849)),[ft,vt]=pt(et,nt+ct+w(U,-.07,.117),w(U,-.995,-.944)),wt=w(U,.524,.736),xt=.471;D(rt,.349,at,rt,xt,at,.006,.004),D(rt,xt,at,ft,wt,vt,.004,.002);for(let jt=0;jt<Math.round(37*I);jt++){const kt=U(),gt=Qe(U,U()<.44?2:0).multiplyScalar(w(U,.82,1.51));be(l,rt+kt*(ft-rt),xt+kt*(wt-xt),at+kt*(vt-at),w(U,.31,2.24),jt*2.4,U()*6,Math.min(.82*(xt+kt*(wt-xt)-.425),w(U,.043,.079)),gt)}}const Q=Ut(25402196),X=Ut(21962286);for(let O=0;O<340;O++){B(X);const[nt,ct]=me(et,K.x,K.z);if(K.y<.76||nt>.89||ct>-.51)continue;const[rt,at]=pt(et,Math.max(.592,nt-w(X,.08,.175)),ct-.066),ft=K.y+w(X,-.018,.131);D(K.x,K.y,K.z,rt,ft,at,.005,.002);for(let vt=0;vt<Math.round(15*I);vt++){const wt=X();be(l,K.x+(rt-K.x)*wt,K.y+(ft-K.y)*wt,K.z+(at-K.z)*wt,w(X,.27,2.1),vt*2.4,X()*6,w(X,.045,.073),Qe(X,2))}if(O%2)for(let vt=0;vt<5;vt++)be(l,rt,ft,at,X()*6,vt*2.4,X()*6,w(X,.023,.045),Qe(Q,2))}const lt=Ut(21962327);for(let O=0;O<192;O++){B(lt);const[nt,ct]=me(et,K.x,K.z);if(K.y<.55||ct>-.77&&K.y<1.25)continue;const[rt,at]=pt(et,nt+w(lt,-.024,.024),Math.max(-1.023,ct-(ct<-.77?.044:.016))),ft=K.y+w(lt,.012,.061);D(K.x,K.y,K.z,rt,ft,at,.004,.002);const vt=3+Math.floor(lt()*4),wt=ct<-.83&&nt>.89&&ft>.77&&ft<1.24&&(nt>1.58||O%2===0),xt=Math.abs(nt-.85)<.035&&ft>1.3&&ft<1.4&&ct>-.86&&ct<-.68||Math.abs(nt-1.71)<.08&&ft>1.37&&ct>-.8&&ct<-.71;for(let jt=0;jt<vt;jt++){const kt=w(lt,.68,1.25),gt=wt?new ue(.49*kt,.63*kt,.99*kt):Qe(Q,2).multiplyScalar(kt);xt&&gt.setRGB(.42*kt,.56*kt,.95*kt),be(wt?u:l,rt,ft,at,w(lt,.15,2.45),jt*2.4+O,lt()*6.28,w(lt,.021,.044),gt)}}const ht=Ut(22872146),st=new Fd,tt=new Ms;st.direction.set(et.cx,0,et.cz);for(const[O,nt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[ct,rt]=pt(et,O+w(ht,-.036,.051),-1.12);st.origin.set(ct,nt-.052,rt);let at=1/0;for(let xt=0;xt<Z.count;xt+=3)tt.setFromAttributeAndIndices(Z,xt,xt+1,xt+2),st.intersectTriangle(tt.a,tt.b,tt.c,!1,ot)&&(at=Math.min(at,ot.distanceTo(st.origin)));if(!Number.isFinite(at))continue;st.at(at,K);const[ft,vt]=pt(et,O,w(ht,-1.026,-1.011));D(K.x,K.y,K.z,ft,nt,vt,.0038,.002);for(let xt=0;xt<8;xt++){const jt=(xt+ht())*.096,kt=Qe(ht,2).multiplyScalar(w(ht,.83,1.38));be(l,K.x+jt*(ft-K.x),K.y+jt*(nt-K.y),K.z+jt*(vt-K.z),w(ht,.33,2.18),xt*2.4,ht()*6,w(ht,.029,.046),kt)}const wt=4+Math.floor(4*ht());for(let xt=0;xt<wt;xt++){const jt=2.4*xt,kt=.025*Math.sqrt(xt/wt),[gt,Dt]=pt(et,O+kt*Math.cos(jt),-1.036),Mt=nt+kt*Math.sin(jt);D(ft,nt,vt,gt,Mt,Dt,.0016,.001);const bt=w(ht,.89,1.38);be(u,gt,Mt,Dt,w(ht,.69,1.84),w(ht,-.43,1.44),jt,w(ht,.016,.027),new ue(.46*bt,.61*bt,1.04*bt))}}}{const W=et,L=Ut(21962287),Z=Ut(2287591),J=new ks(1,4),K=J.getAttribute("position"),ot=nt=>Math.sign(nt)*Math.pow(Math.abs(nt),.66);for(let nt=0;nt<K.count;nt++){const ct=K.getX(nt),rt=K.getY(nt),at=K.getZ(nt),ft=.018*Math.sin(7*ct+9*at+5*rt),vt=1-.24*Ve.smoothstep(rt,-.36,.91),[wt,xt]=pt(W,-1-.035*rt+ot(ct)*(.251+ft)*vt,-.43+ot(at)*(.134+ft)*vt);K.setXYZ(nt,wt,.815+ot(rt)*(.462+ft)-.044*ct+.028*at,xt)}J.computeVertexNormals(),x.push(J);const B=J.getAttribute("normal"),U=new it,Q=new it,X=new it,lt=new it,ht=new it,st=new it,tt=new X0,O=new Ms;for(let nt=0;nt<K.count;nt+=3){O.setFromAttributeAndIndices(K,nt,nt+1,nt+2),X.fromBufferAttribute(B,nt);const ct=-X.x*W.cx-X.z*W.cz,rt=.18+.82*Ve.smoothstep(ct,-.45,.68),at=Math.floor(O.getArea()*rt*2950*Math.sqrt(I)+L());for(let ft=0;ft<at;ft++){if(U.lerpVectors(O.a,O.b,L()).lerp(O.c,1-Math.sqrt(L())),U.y<.458)continue;lt.set(0,1,0),Math.abs(X.y)>.94&&lt.set(1,0,0),lt.cross(X).normalize().applyAxisAngle(X,L()*Math.PI);const vt=Ve.smoothstep(U.y+w(L,-.108,.108),.68,1.32),wt=Ve.smoothstep(.55*X.y+.36*ct+w(Z,-.42,.42),-.25,.93),xt=Qe(L,2).multiplyScalar(w(L,.58,1.12)+.72*wt+.19*vt);xt.r*=1.08+.34*wt,xt.b*=.61,U.y>1.17&&L()<.1&&xt.setRGB(.37,.13,.036);for(const jt of[-1,1]){ht.copy(lt).multiplyScalar(jt).applyAxisAngle(X,w(Z,-.51,.51)).addScaledVector(X,w(L,.26,1.08)),ht.y+=w(L,-.27,.31)+.54*vt,ht.normalize(),st.crossVectors(ht,X).normalize().applyAxisAngle(ht,w(L,-.78,.78)),tt.makeBasis(st,ht,Q.crossVectors(st,ht));const kt=w(L,.03,.051+.007*vt)*(.93+.18*wt)*Ve.smoothstep(U.y,.39,.49);tt.scale(Q.set(kt*w(Z,.68,1.05),kt,kt)).setPosition(U),l.add(tt,xt.clone().multiplyScalar(w(L,.64,1.26)))}}}}b0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const W of Up)b0(...W.from,...W.to,W.height,W.depth);for(const{at:[W,L],radius:Z,height:J}of Hp){const K=Math.max(2,Math.round((J-Z)/(Z*.4)));for(let ot=0;ot<K;ot++)q(W,Z*.8+(J-Z*1.65)*ot/(K-1),L,Z*(.88+.12*Math.sin(Math.PI*(ot+.6)/K)),230,0,d,.085);T.push({x:W,z:L,r:Z*.8})}for(const W of Op)W.pollard?ke(...W.at,W.height,W.crown,!0):Le(...W.at,W.height,W.crown,W.lean);const Zo=Ut(2680);for(const W of cu){const L=new Js(W.path.map(K=>new it(...K)));for(let K=0;K<12;K++){const ot=L.getPoint(K/12),B=L.getPoint((K+1)/12);D(ot.x,ot.y,ot.z,B.x,B.y,B.z,.03-K*.0018,.0282-K*.0018)}const[Z,J]=W.out;for(let K=0;K<W.leaves*I;K++){const ot=Math.pow(Zo(),.75),B=L.getPoint(ot),U=Zo()*Math.PI*2,Q=W.spread*Math.sqrt(Zo())*(.65+.35*Math.sin(ot*23)),X=Math.cos(U)*Q,lt=Zo()*Math.min(.42,W.spread*.7),ht=B.x-J*X+Z*lt,st=B.y+Math.sin(U)*Q,tt=B.z+Z*X+J*lt;st<.55||(Zo()<W.pink?be(g,ht,st,tt,Zo()*6,Zo()*6,Zo()*6,w(Zo,.05,.08),Wo(Zo)):be(d,ht,st,tt,Zo()*6,Zo()*6,Zo()*6,w(Zo,.1,.16),Qe(Zo)))}}{const W=Ut(220654),L=Ut(220454),Z=(U,Q,X)=>(D(U.x,U.y,U.z,Q.x,Q.y,Q.z,X,X*.5),Q),J=new it,K=(U,Q,X=!1,lt=1)=>{Z(U,Q,.004);const ht=L()*Math.PI*2,st=Math.ceil(5*Math.sqrt(I));for(let tt=0;tt<st;tt++){J.lerpVectors(U,Q,(tt+.55)/st);for(let O=0;O<3;O++){const nt=Qe(L,2).multiplyScalar(lt*w(L,.86,1.48));nt.r*=1.18,be(d,J.x,J.y,J.z,w(L,.51,1.83),ht+2.094*O+1.04*tt,w(L,-.54,.54),w(L,.075,.138),nt)}}if(X){const tt=new ue(.85,.046,.068);for(let O=0;O<4;O++)J.lerpVectors(U,Q,1-.053*O),be(u,J.x,J.y,J.z,w(L,.4,1.6),ht+2.4*O,.18,w(L,.023,.035),tt.clone().multiplyScalar(w(L,.81,1.25)))}},{inset:ot,height:B=.9}=gr;for(const U of gr.edges){const{len:Q,point:X}=$s[U],lt=Q-(U===2?.7:U===8?1.06:.18);for(let ht=U===4?.7:.25;ht<lt;ht+=w(W,.12,.28)){const[st,tt]=X(ht,ot+w(W,-.16,.16)),O=new it(st,Po+B-.17,tt),nt=U===6?Q-ht:U===7?ht:2,ct=.27+.73*Ve.smoothstep(nt,.17,.98),rt=(U===2&&ht>.52?.26:.15)*W(),at=Z(O,O.clone().add(new it(.03,(.16+rt)*ct,.01)),.009);for(let ft=0;ft<6;ft++){const vt=ft*2.4+ht,wt=ft%2===0,xt=wt?O.clone().lerp(at,.26+.1*ft):at,jt=xt.clone().add(new it(.13*Math.cos(vt),(w(W,.04,.19)+(wt?.06:0))*ct,.13*Math.sin(vt)));K(xt,jt,!1,wt?.66:.93)}}}for(const U of mo.shrubs){if(U.kind!=="oleander")continue;const[Q,X]=U.at,lt=U.scale,ht=new it(Q,Po-.02,X);for(let st=0;st<11;st++){const tt=st*2.4,O=lt*w(W,.06,.36),nt=Z(ht,new it(Q+O*Math.cos(tt),Po+lt*w(W,.89,1.33),X+O*Math.sin(tt)),.017);j(nt.x,nt.y,nt.z,.16*lt,1.15);for(let ct=0;ct<12;ct++){const rt=tt+ct*2.4,at=lt*w(W,.09,.27),ft=nt.clone().add(new it(at*Math.cos(rt),lt*w(W,.05,.3),at*Math.sin(rt)));K(nt,ft,W()<.14)}}}for(const U of[2,4]){const{point:Q,len:X}=$s[U],lt=Ut(220600+U),ht=(st,tt,O)=>{const[nt,ct]=Q(U===2?X-st:st,ot+tt);return new it(nt,Po+O,ct)};for(let st=0;st<15;st++){const tt=st*2.4,O=.2+.046*st,nt=Z(ht(.62,0,O-.09),ht(.5,.14*Math.sin(tt),O+.052),.008);for(let ct=0;ct<6;ct++){const rt=O+w(lt,.08,.23);K(nt,ht(w(lt,.43,.55),w(lt,-.21,.21),rt))}}}}{const W=Ut(22060409),L=Ut(22060410),Z=(gt,Dt,Mt,bt)=>{const[It,Tt]=$s[gt].point(Dt,Mt);return new it(It,Po+bt,Tt)},J=(gt,Dt,Mt)=>(D(gt.x,gt.y,gt.z,Dt.x,Dt.y,Dt.z,Mt,Mt*.65),Dt),K=new ue(.75,.031,.038),ot=new ue(.51,.57,.96),B=(gt,Dt,Mt,bt,It)=>{J(gt,Dt,.0045);const Tt=Math.ceil(5*Math.sqrt(I)),Ft=new it,Rt=Qe(L,L()<.55?2:1).multiplyScalar(w(L,.79,1.46));Rt.r*=1.31,Rt.g*=.77;for(let Zt=0;Zt<Tt;Zt++){Ft.lerpVectors(gt,Dt,(Zt+.7)/Tt);for(const ee of[-1,1])be(l,Ft.x,Ft.y,Ft.z,bt+w(L,-.46,.46),Mt+ee*w(L,.31,1.22),w(L,-.55,.55),w(L,.068,.099),Rt.clone().multiplyScalar(w(L,.83,1.32)));It&&Zt>=Tt-3&&be(u,Ft.x,Ft.y,Ft.z,w(L,.64,1.66),Mt+w(L,-1.3,1.3),Zt*1.4,w(L,.025,.046),It)}};for(const[gt,Dt,Mt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:bt,dz:It}=$s[gt],Tt=Math.atan2(-It,bt),Ft=Z(gt,Dt,.43,w(W,.27,.51)),Rt=J(Ft,Z(gt,Dt,.075,w(W,.213,.285)),.011),Zt=w(W,-.074,.074),ee=J(Rt,Z(gt,Dt+Zt,-.104,.182),.008);for(const de of[-1,0,1]){const Ae=Dt+Zt+de*w(W,.062,.126),Ne=.06+Mt+(de===0?0:w(W,.015,.074));B(ee,Z(gt,Ae,-.15,Ne),Tt+de*.75,w(W,1.43,2.46)+(.075-Mt)*4)}}const U=mo.shrubs.find(gt=>gt.id==="np-terrace-oleander-1"),[Q,X]=U.at,lt=Ut(22061125),ht=new it(Q,Po-.02,X);for(let gt=0;gt<11;gt++){const Dt=gt*2.4,Mt=w(lt,.1,.355),bt=w(lt,1.31,1.87),It=(Zt,ee)=>new it(Q+Zt*Math.cos(Dt),Po+ee,X+Zt*Math.sin(Dt)),Tt=J(ht,It(Mt*.45,.79),.023),Ft=J(Tt,It(Mt,bt-.3),.015),Rt=J(Ft,It(Mt*.91,bt),.009);for(let Zt=0;Zt<12;Zt++){const ee=Ft.clone().lerp(Rt,Zt/11),de=Dt+Zt*2.4,Ae=w(lt,.1,.207),Ne=ee.clone().add(new it(Ae*Math.cos(de),w(lt,.033,.208),Ae*Math.sin(de)));B(ee,Ne,Math.PI/2-de,w(lt,.46,1.53),Zt>5&&lt()<.26?K:void 0)}}const st=$s[16],tt=Math.atan2(st.dz,-st.dx),O=(gt,Dt,Mt=.32)=>Z(16,st.len+gt,Mt,Dt);let nt=O(.37,-.02);const ct=Ut(22060438);for(let gt=1;gt<=11;gt++){const Dt=1.91*(gt+w(ct,-.23,.16))/11,Mt=nt;nt=J(Mt,O(.37+.063*Math.sin(gt*1.6),Dt),.026-.0014*gt);for(let bt=0;bt<5;bt++){const It=(gt*5+bt)*2.4,Tt=w(ct,.68,1),Ft=Mt.clone().lerp(nt,w(ct,.08,.97)),Rt=.37+.215*Tt*Math.cos(It),Zt=.39+.133*Tt*Math.sin(It),ee=Math.min(1.95,Ft.y-Po+w(ct,.06,.26)),de=O(Rt,ee,Zt);B(Ft,de,tt+It,.81);for(const Ae of[-1,1]){const Ne=O(Rt+Ae*w(ct,.036,.084),Math.min(2.04,ee+w(ct,-.075,.174)),Zt+w(ct,-.035,.047));B(de,Ne,tt+It+Ae*.83,w(ct,.48,1.88),gt>3&&ct()<.44?ot:void 0)}}}for(let gt=1;gt<=9;gt++){const Dt=.37-.16*gt;nt=J(nt,O(Dt,2.025+.024*Math.sin(gt)),.011);for(let Mt=0;Mt<5;Mt++){const bt=O(Dt+w(W,-.11,.08),w(W,1.78,2.04),w(W,.285,.47));B(nt,bt,tt+w(W,-1.51,1.51),2.16,W()<.24?ot:void 0)}}const rt=Ut(22060960),at=Ut(22060961),ft=O(.54,-.025,.59),vt=new ue(.93,.92,.92);for(const[gt,Dt,Mt,bt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const It=J(ft,O(gt,Dt,Mt),.012+.018*bt);j(It.x,It.y,It.z,bt*.72,1.23);const Tt=w(rt,-.087,.085);for(let Ft=0;Ft<17;Ft++){const Rt=Ft*2.4+Dt*7,Zt=w(rt,-.6,1),ee=bt*Math.sqrt(1-Zt*Zt)*w(rt,1.04,1.38),de=O(gt+ee*Math.cos(Rt)+Tt*Zt,Dt+bt*Zt*1.38,Mt+ee*Math.sin(Rt)),Ae=Dt>.36&&rt()<(Dt>1?.64:.29);if(B(It,de,tt+Rt,w(rt,.48,1.54),Ae?rt()<.35?vt:ot:void 0),Ae&&Zt>-.35){const Ne=de.clone().sub(It).normalize(),Oe=at()<.42?4:2;for(let je=0;je<Oe;je++){const Ze=Rt+je*2.4,o0=de.clone().addScaledVector(Ne,w(at,.024,.041));o0.x+=.021*Math.cos(Ze),o0.z+=.021*Math.sin(Ze),o0.y+=w(at,-.012,.012),J(de,o0,.0018),be(u,o0.x,o0.y,o0.z,w(at,.62,1.63),Ze,w(at,-.55,.55),w(at,.028,.042),at()<.49?vt:ot)}}}}const wt=Ut(22040670);for(const{joint:gt,side:Dt,node:Mt}of Ee){const bt=gt.y>3.81,It=gt.y<2.87,Tt=Dt<0?.024:-.114,Ft=J(gt,Mt(Tt,gt.y+.063,.28),.013);if(bt||It){const Rt=J(Ft,Mt(.16,gt.y+.034,.47),.009),Zt=bt?.134:.107;j(Rt.x,Rt.y,Rt.z,Zt,.92);for(let ee=0;ee<19;ee++){const de=ee*2.4,Ae=Mt(.21+.162*Math.cos(de),gt.y+w(wt,-.034,.144),.52+.172*Math.sin(de));B(Rt,Ae,de,w(wt,.5,1.79))}}for(let Rt=0;Rt<12;Rt++){const Zt=w(wt,-.052,.207),ee=bt||It?w(wt,.064,.42):Tt+w(wt,-.032,.022),de=Mt(ee,gt.y+Zt,w(wt,.35,.62));J(Ft,de,.005);const Ae=Math.ceil(8*Math.sqrt(I)),Ne=(bt||gt.y>3.46||It)&&wt()<(bt?.72:.28),Oe=Rt*2.4;for(let je=0;je<Ae;je++){const Ze=Ft.clone().lerp(de,(je+.72)/Ae);be(l,Ze.x,Ze.y,Ze.z,w(L,.48,1.91),Oe+2.4*je,w(L,-.63,.63),w(L,.058,.088),Qe(L,1)),je%2===0&&be(l,Ze.x,Ze.y,Ze.z,w(L,.9,2.19),Oe+2.4*je+Math.PI,w(L,-.55,.55),w(L,.059,.087),Qe(L,2)),Ne&&je>=Ae-3&&be(g,Ze.x,Ze.y,Ze.z,L()*6,Oe+2.4*je,L()*6,w(L,.04,.059),Wo(L))}}}const xt=Ut(22060755),jt=Z(0,.47,.48,-.025),kt=J(jt,Z(0,.38,.44,.31),.024);for(const[gt,Dt,Mt,bt]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const It=J(kt,Z(0,Math.max(.09,gt*.82),.22,Math.max(.3,Mt*.83)),.014),Tt=J(It,Z(0,gt,Dt,.27+Math.max(0,Mt*.66)),.009),Ft=J(Tt,Z(0,gt,Dt,Mt),.007);for(let Rt=0;Rt<12;Rt++){const Zt=Rt<4?It.clone().lerp(Tt,(Rt+1)/4):Tt.clone().lerp(Ft,(Rt-3)/8),ee=Rt*2.4+gt*3,de=w(xt,.086,.164),Ae=Zt.clone().add(new it(de*Math.cos(ee),w(xt,-.095,.17),de*Math.sin(ee)));if(Ae.y<Po+.17&&(Dt<0?Ae.x=Math.max(Ae.x,Z(0,gt,-.085,0).x):Ae.z=Math.max(Ae.z,Z(0,-.09,Dt,0).z)),B(Zt,Ae,ee,w(xt,.46,2.43)),xt()<bt){const Ne=Wo(xt);for(let Oe=0;Oe<5;Oe++){const je=Zt.clone().lerp(Ae,.6+.1*Oe);be(g,je.x,je.y,je.z,xt()*6,Oe*2.4,xt()*6,w(xt,.038,.064),Ne)}}}}}const Ac=new Cr(1,1,2,6),Ic=Ac.getAttribute("position");for(let W=0;W<Ic.count;W++){const L=Math.floor(W/3)/6,Z=Ic.getX(W)*(.54+.65*Math.sin(Math.PI*L))*(1-.98*L**5);Ic.setXYZ(W,Z,L,-.19*L*L+.018*Math.abs(Z))}Ac.computeVertexNormals();{const W=Ut(29742363),L=Ut(22012972),Z=(ct,rt,at)=>{const[ft,vt]=pt(qe,ct,rt);return new it(ft,at,vt)},J=(ct,rt)=>ct+rt>2.45&&ct-rt<4.27||ct+rt>6.31&&ct-rt<8.11,K=new it,ot=Math.round(6+7*I);for(const ct of tc){const rt=ct>6?.713:ct<3?.69:.644;for(const at of[-.3,0,.3]){const ft=ct+at,vt=J(ft,.32)?.968:1.015,wt=Z(ft,vt,.316),xt=Z(ft,vt,w(W,.363,.384)),jt=Z(ft+w(W,-.033,.033),vt,w(W,.495,.527));D(wt.x,wt.y,wt.z,xt.x,xt.y,xt.z,.015,.012),D(xt.x,xt.y,xt.z,jt.x,jt.y,jt.z,.012,.007);const kt=w(W,.83,1.27),gt=rt+w(W,-.018,.023)+(ft>7.59?.084:0);for(const[Dt,Mt,bt]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[gt,.975,2]]){const It=Dt<.48?xt:jt;for(const Tt of[-.154,-.052,.052,.154]){const Ft=ft+Tt+w(W,-.022,.022),Rt=Z(Ft,Mt+w(W,-.014,.014),Dt+w(W,-1,1)*(bt?.031:.008));D(It.x,It.y,It.z,Rt.x,Rt.y,Rt.z,.0045,.0017);const Zt=L()*Math.PI*2;for(let ee=0;ee<ot;ee++){K.lerpVectors(It,Rt,w(L,.59,1));const[de,Ae]=me(qe,K.x,K.z),Oe=J(de,.17)?Mt>1.1?.498-K.y:1.111-Ae:1.34-Ae,je=.89*Math.min(Ae-.797,Oe),Ze=w(L,.095,.133)*Math.pow(.5/I,.27),o0=Qe(L,2).multiplyScalar(kt*(.77+.21*bt)*w(L,.78,1.33));o0.r*=1.27;const p0=bt?w(L,.61,1.98)-.14*bt:w(L,.62,1.69);be(l,K.x,K.y,K.z,p0,Zt+ee*2.4,w(L,-.44,.44),Math.min(Ze,je,(K.y-.322)*(bt?2.35:4.45)),o0)}}}}}const B=(ct,rt,at,ft,vt)=>{const wt=Z(rt,at,ft);return D(ct.x,ct.y,ct.z,wt.x,wt.y,wt.z,vt,vt*.72),wt},U=Ut(31722974),Q=Ut(31712363),X=(ct,rt,at,ft,vt)=>{const wt=B(ct,rt,at,ft,.014);for(let xt=0;xt<10;xt++){const jt=ct.clone().lerp(wt,w(U,.44,1)),[kt,gt]=me(qe,jt.x,jt.z),Dt=xt*2.4+w(U,-.4,.4),Mt=B(jt,kt+Math.cos(Dt)*vt,Ve.clamp(gt+Math.sin(Dt)*.096,.948,J(kt,.32)?.961:1.159),jt.y+w(U,-.09,.155),.004),bt=Mt.y>1.41&&Q()<.33,It=w(Q,.109,.151)*(bt?.82:1),Tt=w(Q,.69,1.22),Ft=7+Math.round(2*I);for(let Rt=0;Rt<Ft;Rt++){const Zt=Dt+(Rt+w(Q,-.17,.17))*Math.PI*2/Ft,ee=bt?Qe(Q,2).multiplyScalar(1.63):new ue(.039,.095,.058);ee.multiplyScalar(Tt*w(Q,.78,1.25));const de=w(Q,1.05,2.07)-(bt?.54:0);be(m,Mt.x,Mt.y,Mt.z,de,Zt,w(Q,-.19,.19),It*w(Q,.81,1),ee)}}},lt=B(Z(5.773,1.144,.316),5.773,1.144,.64,.047),ht=B(lt,6.045,.942,.918,.037),st=B(ht,5.893,1.104,1.18,.028),tt=B(st,5.985,1.077,1.57,.022),O=B(ht,6.264,.96,1.21,.025),nt=B(O,6.372,.951,1.568,.019);X(lt,5.59,1.079,.844,.134),X(ht,5.648,1.04,.939,.121),X(st,5.664,1.096,1.369,.134),X(tt,5.728,1.109,1.765,.134),X(tt,6.111,1.026,1.685,.143),X(nt,6.243,.954,1.831,.132),X(nt,6.521,.958,1.725,.135),X(O,6.495,.948,1.324,.127),X(O,6.124,1.022,1.323,.141)}ae();const er=qh.find(W=>W.id==="o13");T.push({x:er.x,z:er.z,r:.3});const[Qh,td]=me(qe,er.x+rc[0],er.z+rc[1]),ul=(W,L)=>Math.hypot(W+Qh,L-td)-.28,_c=(W,L)=>W-6.46-.75*Math.max(0,L-2.4);(()=>{const W=Ut(3170755),L=Ut(3170756),Z=(Q,X,lt)=>{const[ht,st]=pt(qe,-Q,X);return new it(ht,lt,st)},J=(Q,X,lt)=>(D(Q.x,Q.y,Q.z,X.x,X.y,X.z,lt,lt*.43),X),K=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],ot=Ut(3170180),B=Ut(3169075),U=new it;for(const[Q,X,lt]of K){const ht=X>2.2,st=J(Z(Q,X,-.009),Z(Q,X,lt*.21),.008),tt=W()*Math.PI*2,O=W()>.45,nt=(ct,rt)=>Math.min(rt-1.185-.038*ct,_c(ct,rt)*.8,ul(ct,rt),3.36-rt,8.78-ct,ht?rt-2.09:Math.hypot(7.28-ct,Math.max(0,1.66-rt))-.255);for(let ct=0;ct<12;ct++){const rt=tt+ct*2.4,at=w(B,.145,.224),ft=Q+Math.cos(rt)*at,vt=X+Math.sin(rt)*at;if(nt(ft,vt)<.044)continue;const wt=J(st,Z(.38*Q+.62*ft,.38*X+.62*vt,lt*w(B,.28,.56)),.005),xt=J(wt,Z(ft,vt,w(B,.016,.082)),.003),jt=Math.ceil(12*Math.sqrt(I));for(let kt=0;kt<jt;kt++){U.lerpVectors(wt,xt,(kt+B())/jt);const[gt,Dt]=me(qe,U.x,U.z),Mt=Math.min(.85*nt(-gt,Dt),U.y+.024,w(B,.072,.127));if(Mt<.023)continue;const bt=Qe(B,2).multiplyScalar(w(B,.36,.73));bt.g*=.79,be(m,U.x,U.y,U.z,w(B,.75,2.61),rt+kt*2.4,B()-.5,Mt,bt)}}for(let ct=0;ct<10;ct++){const rt=tt+ct*2.4,at=Q<7&&X<1.68&&ct%3===1,ft=w(W,.128,.215)+(at?.058:0),vt=Q+ft*Math.cos(rt),wt=Math.max(6.53,ht?vt:Math.min(at?7.012:6.964,vt)),xt=Math.max(ht?2.17:1.221+.038*wt,X+ft*Math.sin(rt));if(ul(wt,xt)<.087||_c(wt,xt)<.095)continue;const jt=ct%3!==0,kt=lt*w(W,jt?.84:.34,jt?1.09:.71)+(jt?.031:0),gt=J(st,Z(wt,xt,kt),.0036);for(let Dt=0;Dt<13;Dt++){U.lerpVectors(st,gt,w(L,.19,jt?.93:.99));const[Mt,bt]=me(qe,U.x,U.z),It=Math.min(nt(-Mt,bt),U.y);if(It<=.018)continue;const Tt=Qe(L,1).multiplyScalar(w(L,.81,1.54));Tt.r*=1.61,Tt.g*=.81,Tt.b*=1.22,be(m,U.x,U.y,U.z,w(L,.51,2.13),rt+Dt*2.4,w(L,-.65,.65),Math.min(.86*It,w(L,.082,.143)),Tt)}if(L()<(jt?O?.97:.82:.45)){const Dt=(O?new ue(1.35,.238,1.34):new ue(.89,.104,.91)).multiplyScalar(w(L,.78,1.04)),Mt=w(L,.024,.037);be(u,gt.x,gt.y,gt.z,w(L,.12,.66),rt,w(L,-.46,.46),Mt,Dt.clone().multiplyScalar(.31));for(let bt=0;bt<4;bt++){const It=rt+1.57*bt,Tt=Mt*.44,Ft=Ve.smoothstep(Math.cos(It+3*wt-2*xt),.12,.92),Rt=Dt.clone().lerp(new ue(1.92,.94,1.72),.86*Ft);be(u,gt.x+Tt*Math.sin(It),gt.y+.011,gt.z+Tt*Math.cos(It),w(ot,.41,1.19),It,.25,Mt*.66,Rt.multiplyScalar(w(ot,.76,1.35)))}(at||ct%4===1)&&ot()>.29&&(U.lerpVectors(st,gt,w(ot,.68,.83)),be(u,U.x,U.y,U.z,w(ot,.21,.73),rt,.35,w(ot,.022,.034),Dt.clone().multiplyScalar(.68)))}}}})();{const W=Ut(31692207);for(const[L,Z,J]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[K,ot]=pt(qe,-L,Z);D(K,-.018,ot,K,.11,ot,.083,.062);for(let B=0;B<33;B++){const U=B/32,Q=U*1.42+w(W,.12,.24),X=B*2.4,lt=qe.cx*Math.sin(X)+qe.cz*Math.cos(X),ht=-qe.ax*Math.sin(X)-qe.az*Math.cos(X),st=Math.min(lt<0?(Z-2.13)/-lt:1,ht<.75*Math.max(lt,0)?_c(L,Z)/(.75*Math.max(lt,0)-ht):1),tt=Math.min(J*w(W,.81,1.06),st*.81);Bo.set(Q,X,w(W,-.24,.24),"YXZ"),ao.compose(Eo.set(K,.104-.06*U,ot),Jo.setFromEuler(Bo),ro.set(tt*1.94,tt,tt));const O=new ue(.126,.227,.181).lerp(new ue(.095,.12,.048),U**3);f.add(ao,O.multiplyScalar(w(W,.68,1.34)))}}}const ml=new to(A0.geo,t.leaves),gl=new to(A0.geo,t.leaves),vl=new to(Ou(),t.bracts,!1),or=new to(new ks(1),t.bracts,!1),ed=(W,L,Z,J)=>{const K=new _s().setFromEuler(new Rr(L,Z,0,"YXZ")),ot=W.x*11+W.z*7,B=(U,Q,X,lt,ht,st,tt,O,nt)=>{Eo.set(Q,X,lt).multiplyScalar(J).applyQuaternion(K).add(W),Jo.setFromAxisAngle(ro.set(0,1,0),ht).premultiply(K),U.add(ao.compose(Eo,Jo,ro.set(st,tt,O).multiplyScalar(J)),nt)};B(u,0,.11,0,ot,.29,.2,.29,new ue(.187,.004,.018));for(let U=0;U<5;U++){const Q=ot+U*Math.PI*2/5,X=Math.sin(3*Q);B(vl,0,0,0,Q,.953+.047*X,.95+.21*Math.cos(Q),.98+.063*X,new ue(.8,.017,.032).multiplyScalar(.93+.21*X))}B(or,0,.016,0,0,.143,.097,.143,new ue(.18,.003,.012)),B(or,0,.397,0,0,.046,.47,.046,new ue(.97,.12,.043));for(let U=0;U<12;U++){const Q=ot+U*2.4;B(or,.053*Math.sin(Q),.52+U*.021,.053*Math.cos(Q),Q,.042,.049,.055,U>9?new ue(1.26,.13,.034):new ue(1.42,.77,.088))}};for(const[W,L]of Wu.entries()){const Z=E?.8:I,J=Ut(31692017+W),K=It=>.29+.71*Ve.smoothstep(It,.55,1.13),ot=Ut(31692207+W),B=Ut(22073169+W),U=Ut(31691701+W),Q=Ut(3169123+W),X=new it,lt=new it,ht=new it,st=L.map(([It,Tt])=>new q0(It,Tt)),tt=st.slice(1).map((It,Tt)=>It.clone().sub(st[Tt]).normalize()),O=st.map((It,Tt)=>{const Ft=tt[Math.max(Tt-1,0)],Rt=tt[Math.min(Tt,tt.length-1)],Zt=1/(1+Ft.dot(Rt));return new q0(-Ft.y-Rt.y,Ft.x+Rt.x).multiplyScalar(Zt)}),nt=[{p:st[0],offset:O[0],s:0}];let ct=0;for(let It=0;It<tt.length;It++){const Tt=st[It].distanceTo(st[It+1]),Ft=Math.ceil(Tt/.094);for(let Rt=1;Rt<=Ft;Rt++)nt.push({p:st[It].clone().lerp(st[It+1],Rt/Ft),offset:O[It].clone().lerp(O[It+1],Rt/Ft),s:ct+Tt*Rt/Ft});ct+=Tt}const rt=Ut(31690344+W),at=Array.from({length:Math.ceil(ct/.54)+2},()=>rt()),ft=nt.map(({s:It})=>{const Tt=It/.54,Ft=Math.floor(Tt),Rt=Ve.lerp(at[Ft],at[Ft+1],Ve.smoothstep(Tt-Ft,0,1));return{open:Rt,height:.491+Rt**3*(W?.104:.152)+w(rt,-.014,.024),lean:w(rt,-.025,.025)}}),vt=Ut(31690917+W),wt=Ut(31690918+W),xt=(It,Tt,Ft,Rt)=>D(It.x,It.y,It.z,Tt.x,Tt.y,Tt.z,Ft,Rt,P);for(let It=1;It<nt.length;It+=2+Math.floor(3*vt())){const{p:Tt,offset:Ft,s:Rt}=nt[It],Zt=Ft.clone().normalize(),ee=(Ze,o0,p0)=>{const x0=Ve.clamp(Ze,-Rt-.038,ct-Rt+.038);return new it(Tt.x+x0*Zt.y+o0*Zt.x,p0,Tt.y-x0*Zt.x+o0*Zt.y)},de=ee(0,w(vt,-.072,.072),.442),Ae=ee(w(vt,-.057,.057),w(vt,-.082,.082),w(vt,.5,.6)),Ne=w(vt,.025,.041);xt(de,Ae,Ne,Ne*.84);const{open:Oe,height:je}=ft[It];for(let Ze=0;Ze<5;Ze++){const o0=Ze*2.4+Rt+w(vt,-.52,.52),p0=Math.sin(o0),x0=Math.cos(o0),d0=ee(p0*.146,x0*.138,w(vt,.558,.711)),w0=ee(p0*.251,x0*.164,w(vt,.946,1.075));xt(Ae,d0,Ne*.53,.011),xt(d0,w0,.011,.006);const V0=ee(p0*.32-x0*.091,x0*.22+p0*.063,Math.max(.539,je+w(wt,-.04,.226)));xt(d0,V0,.009,.004);for(let lo=0;lo<2;lo++){const So=d0.clone().lerp(V0,w(wt,.48,1)),Ko=w(wt,.155,.262)*(lo===0||x0>0?1:-1),ea=p0*.287+w(wt,-.19,.18),sr=ee(ea,Ko,Math.max(.515,V0.y+w(wt,-.166,.123)));if(xt(So,sr,.005,.002),wt()<Oe*.37)continue;const nr=Math.ceil((16-5*Oe)*Math.sqrt(Z));for(let oa=0;oa<nr;oa++){const en=So.clone().lerp(sr,w(wt,.29,1)),nd=Math.min(en.y-.468,w(wt,.061,.103)),ad=w(wt,.48,2.79),rd=wt()-.5,Ml=Qe(wt,2).multiplyScalar(w(wt,.18,.47)).lerp(new ue(.036,.039,.027),.41);if(E){const cd=-(Zt.x*qe.ax+Zt.y*qe.az)*Ko;if(J()>(cd>.02?1:.61))continue;Ml.multiplyScalar(K(en.y))}be(l,en.x,en.y,en.z,ad,o0+oa*2.4,rd,nd,Ml)}}}}const jt=new Qo(2,2,2,nt.length-1,8,8).toNonIndexed(),kt=jt.getAttribute("position"),gt=new Float32Array(kt.count);for(let It=0;It<kt.count;It++){const Tt=Math.round((kt.getX(It)+1)*.5*(nt.length-1)),{p:Ft,offset:Rt,s:Zt}=nt[Tt],ee=.5*(kt.getY(It)+1),de=kt.getZ(It),Ae=Math.min(Zt,ct-Zt);gt[It]=Ae;const Ne=1-Ve.smoothstep(Ae,0,.32),Oe=Ve.smoothstep(ee,0,.28),{height:je,lean:Ze,open:o0}=ft[Tt],p0=je+.042*de*de+de*(Ze+.034*o0),x0=.134+Ze*(1-ee)+Oe*(.109+.015*Math.sin(8*Zt+2*de)+.012*Math.sin(25*Zt+9*ee)-.029*ee**7),d0=x0*Math.sqrt(Math.max(0,1-de*de))*Ne,w0=(W===0&&Zt<ct*.5?.098:.153)*(1-Ve.smoothstep(Ae,0,.68)),V0=Zt<ct*.5?w0-d0:d0-w0,lo=Zt<ct*.5?tt[0]:tt[tt.length-1],So=1.382+.031*Math.sin(3.42*Zt+W)+.022*Math.cos(10*Zt+de)-.054*de**6-.046*Ne;kt.setXYZ(It,Ft.x+lo.x*V0+Rt.x*de*x0,p0+(So-p0)*ee,Ft.y+lo.y*V0+Rt.y*de*x0)}jt.computeVertexNormals(),x.push(jt);const Dt=new Ms,Mt=new it,bt=new it;for(let It=0;It<kt.count;It+=3){Dt.setFromAttributeAndIndices(kt,It,It+1,It+2),Dt.getNormal(Mt);const Tt=-(Mt.x*qe.ax+Mt.z*qe.az),Ft=Tt>.63&&Math.abs(Mt.y)<.69&&Math.min(gt[It],gt[It+1],gt[It+2])>.28,Rt=Math.floor(Dt.getArea()*(Mt.y<-.6||Tt<-.33?154:694)*Z+ot());for(let Zt=0;Zt<Rt;Zt++){bt.lerpVectors(Dt.a,Dt.b,ot()).lerp(Dt.c,1-Math.sqrt(ot()));const ee=.5+.3*Math.sin(4*bt.x+6*bt.z)+.2*Math.cos(10*bt.z+7*bt.x),de=Math.sin(14*bt.x+7*bt.z-13*bt.y),Ae=ot()<.067+.12*ee+.163*Math.max(0,Mt.y),Ne=S0(bt,Ae,ot(),!0),Oe=Ft?Ls(bt):0;Ne.multiplyScalar((.27+.47*bt.y)*(.52+.86*ee)*(.92+.15*de)*(1-.44*Oe));const je=Ft?Math.cos(8*bt.x-10*bt.z+5*bt.y)*Math.sin(14*bt.y+6*bt.z):0,Ze=(Ae?.84:1.79)+.44*de+w(ot,-.61,.61)+je*.45,o0=Math.atan2(Mt.x,Mt.z)+.78*de+w(ot,-.89,.89),p0=Math.min(bt.y-.47,(Ae?w(ot,.028,.066):w(ot,.039,.087))*(1-.39*Oe)),x0=w(ot,-.93,.93);if(E&&Ne.multiplyScalar(K(bt.y)),(!E||Ae||Tt>.43||Mt.y>.46||J()<.36)&&be(Tt>.43||Ae?A0:l,bt.x,bt.y,bt.z,Ze,o0,x0,p0,Ne),Ft&&bt.y>.604&&bt.y<1.34){bt.y>.68&&bt.y<1.23&&Q()<.048+.19*Oe&&Rs(bt,Mt,!0,Q);const d0=U()<.5?-1:1,w0=U()<.41?2:1;for(let V0=0;V0<w0;V0++){const lo=d0*(V0?-1:1)*w(U,1.08,2.77);X.set(0,1,0).projectOnPlane(Mt).normalize().applyAxisAngle(Mt,lo).addScaledVector(Mt,w(U,.44,.91)).normalize(),lt.crossVectors(X,Mt).normalize().applyAxisAngle(X,w(U,-.52,.52)),ht.crossVectors(lt,X);const So=w(U,.044,.093)*(1-.47*Oe)*(1+.21*je);ao.makeBasis(lt,X,ht).scale(ro.set(So*w(U,.76,1.34),So,So*(1+.38*de))).setPosition(bt);const Ko=S0(bt,U()<.11,U(),!0);if(E){if(V0&&So<.079)continue;Ko.multiplyScalar(K(bt.y))}ml.add(ao,Ko.multiplyScalar((.38+.4*bt.y)*(.61+.67*ee)*(1-.37*Oe)))}}if(Ft&&bt.y>.68&&bt.y<.87&&F0()<.12+.23*je){const d0=new it(Mt.x*.47,-1,Mt.z*.47).addScaledVector(new it(Mt.z,0,-Mt.x),w(F0,-.69,.69)).normalize(),w0=bt.clone().addScaledVector(d0,w(F0,.068,.139));xt(bt,w0,.0033,.0012);for(let V0=0;V0<6;V0++){const lo=bt.clone().lerp(w0,(V0+1)/6),So=d0.clone().applyAxisAngle(Mt,(V0%2?1:-1)*w(F0,.24,1.36)),Ko=So.clone().cross(Mt).normalize().applyAxisAngle(So,w(F0,-.67,.67)),ea=Math.min(w(F0,.042,.086),(lo.y-.478)*.88);ao.makeBasis(Ko,So,Ko.clone().cross(So)).scale(ro.set(ea*w(F0,.84,1.18),ea,ea)).setPosition(lo),N0.add(ao,S0(lo,!1,F0(),!0).multiplyScalar(E?.78*K(lo.y):.78))}}if(!W&&bt.y>1.09&&Mt.y>.26&&B()<.008){const d0=bt.clone().addScaledVector(Mt,.065),w0=Math.atan2(Mt.x,Mt.z),V0=new it(Math.cos(w0),0,-Math.sin(w0)),lo=bt.clone().lerp(d0,.48).addScaledVector(V0,.009);xt(bt,lo,.005,.004),xt(lo,d0,.004,.003);for(const So of[-1,1]){const Ko=lo.clone().addScaledVector(V0,.023*So).addScaledVector(Mt,.011);xt(lo,Ko,.0027,.0014),be(gl,Ko.x,Ko.y,Ko.z,1.29,w0+So*1.24,.18*So,.043,new ue(.092,.137,.046))}ed(d0,w(B,.48,1.37),w0,w(B,.044,.062))}}}}{const W=a0([-165.46,31.77],[3.83,-2.46]),L=(lt,ht,st,tt)=>[...me(Pe,...pt(W,lt,-st)),ht,tt],Z=Ct([L(3.49,yo-.01,.289,.052),L(3.63,.91,.291,.045),L(3.71,1.31,.248,.039),L(3.96,1.77,.24,.046),L(3.86,2.11,.225,.037),L(3.73,2.48,.254,.043),L(3.38,2.68,.29,.031),L(3.11,2.77,.291,.027),L(2.86,2.79,.281,.023),L(2.72,2.96,.274,.019),L(2.23,3.04,.28,.015),L(1.9,3.18,.31,.009),L(1.47,2.95,.27,.004)]),J=Ut(31673169),K=Ut(31673170),ot=(lt,ht,st)=>D(lt.x,lt.y,lt.z,ht.x,ht.y,ht.z,st,st*.48,P),B=Z.getPoint(.25),U=Ct([[...me(Pe,B.x,B.z),B.y,.034],L(4.11,1.98,.182,.029),L(4.16,2.26,.192,.026),L(4.01,2.53,.243,.022),L(3.86,2.81,.269,.019),L(3.49,3.01,.291,.016),L(3.16,3.24,.312,.012),L(2.64,3.14,.29,.008),L(2.01,3.28,.32,.005)]),Q=Ut(31672207),X=Ut(3167391);for(const[lt,ht]of[[Z.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[Z.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[U.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[Z.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const st=Ct([[...me(Pe,lt.x,lt.z),lt.y,.019],...ht.map(([tt,O,nt],ct)=>L(tt,O,nt,.016-.003*ct))]);for(let tt=0;tt<13;tt++){const O=st.getPoint((tt+.6)/13),[nt,ct]=me(W,O.x,O.z),[rt,at]=pt(W,Math.max(1.31,nt+w(X,-.225,.17)),ct-w(X,.01,.178)),ft=new it(rt,O.y+w(X,-.1,.236),at);if(ot(O,ft,.005),!(tt<3||X()<.23))for(let vt=0;vt<Math.ceil(23*I);vt++){const wt=O.clone().lerp(ft,w(X,.23,1));be(m,wt.x,wt.y,wt.z,w(X,.55,2.6),vt*2.4+tt,X()-.5,w(X,.056,.108),Qe(X,1).multiplyScalar(w(X,.58,1.16)))}}}Ct([L(3.57,yo-.01,.329,.029),L(3.81,.91,.297,.023),L(3.92,1.24,.318,.02),L(3.9,1.58,.295,.026),[...me(Pe,B.x,B.z),B.y,.027]]);for(const[lt,ht]of[[B,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[B,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[Z.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[U.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[Z.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[Z.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[Z.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const st=lt.y>2.4,tt=Ct([[...me(Pe,lt.x,lt.z),lt.y,st?.019:.008],...ht.map(([O,nt],ct)=>L(O,nt,nt>3.3?.448:.312,.004+(st?.014:.004)*(1-(ct+1)/ht.length)))]);for(let O=0;O<ht.length*2;O++){const nt=tt.getPoint((O+1)/(2*ht.length)),[ct,rt]=me(W,nt.x,nt.z),[at,ft]=pt(W,Math.min(4.47,Math.max(st?1.27:3.58,ct+(O%2?1:-1)*w(Q,.095,.273))),rt-w(Q,.043,.109)),vt=new it(at,Math.min(4.02,nt.y+w(Q,-.084,.23)),ft);if(ot(nt,vt,st?.006:.003),!st)continue;const wt=Math.ceil(14*I);for(let xt=0;xt<wt;xt++){const jt=nt.clone().lerp(vt,(xt+.5)/wt);be(l,jt.x,jt.y,jt.z,w(Q,.43,2.5),O+xt*2.4,Q()*6,w(Q,.054,.104),Qe(Q,1).multiplyScalar(.73)),ct<1.72&&xt>=wt-4&&be(g,jt.x,jt.y,jt.z,Q()*6,xt*2.4,Q()*6,w(Q,.039,.064),Wo(Q).multiplyScalar(.68))}}}for(const[lt,ht,st]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const tt=U.getPoint(lt),[O,nt]=me(W,tt.x,tt.z),ct=(at,ft,vt)=>{const[wt,xt]=pt(W,O+at,nt-vt);return new it(wt,Math.min(3.34,tt.y+ft),xt)},rt=ct(.66*ht,.45*st,.044);ot(tt,rt,.005);for(let at=0;at<6;at++){const ft=ct(ht+w(Q,-.11,.11),st+w(Q,-.13,.09),w(Q,.05,.17));ot(rt,ft,.003);for(let vt=0;vt<Math.ceil(9*I);vt++){const wt=rt.clone().lerp(ft,Q());be(d,wt.x,wt.y,wt.z,w(Q,.78,2.4),vt*2.4+at,Q()*6.28,w(Q,.067,.106),Qe(Q,1))}if(lt>.84)for(let vt=0;vt<5;vt++){const wt=ft.clone().lerp(rt,w(Q,0,.29));be(g,wt.x,wt.y,wt.z,Q()*6,2.4*vt,Q()*6,w(Q,.041,.063),new ue(.58,.038,.171).multiplyScalar(w(Q,.74,1.29)))}}}for(let lt=0;lt<22;lt++){const ht=Z.getPoint(.46+.54*lt/22),[st,tt]=me(W,ht.x,ht.z),O=(ft,vt,wt)=>{const[xt,jt]=pt(W,Math.min(4.24,st+ft),tt-wt);return new it(xt,Math.min(3.36,ht.y+vt),jt)},nt=lt%3===0?1:-1,ct=st>3.72?.21:.45,rt=O(nt*w(J,.04,.18),w(J,.055,.27),w(J,.025,.075));ot(ht,rt,.006);const at=lt>7&&J()<.35;for(let ft=0;ft<4;ft++){const vt=O(nt*w(J,.13,ct),w(J,st>3?.15:-.14,.52),w(J,.045,.171));ot(rt,vt,.003);const wt=Math.ceil(10*I);for(let xt=0;xt<wt;xt++){const jt=rt.clone().lerp(vt,(xt+.72)/wt);be(d,jt.x,jt.y,jt.z,w(K,.45,2.57),xt*2.4+lt,K()*6.28,w(K,.064,.105),Qe(K,1)),at&&xt>=wt-2&&be(g,jt.x,jt.y,jt.z,K()*6,xt*2.4,K()*6,w(K,.033,.054),Wo(K))}}}}{const W=Ut(317029740),L=(st,tt,O)=>{const[nt,ct]=pt(qe,st,tt);return new it(nt,O,ct)},Z=(st,tt,O)=>(D(st.x,st.y,st.z,tt.x,tt.y,tt.z,O,O*.57),tt),J=(st,tt,O)=>{const nt=W()*Math.PI*2;for(let ct=0;ct<5;ct++){const rt=O?new ue(.145,.196,.057):new ue(.04,.086,.041);be(m,st.x,st.y,st.z,w(W,.68,2.19),nt+ct*2.4,w(W,-.68,.68),tt*w(W,.67,1.19),rt.multiplyScalar(w(W,.68,1.43)))}},K=(st,tt,O)=>{const nt=st.clone().lerp(tt,.58);nt.y+=.082,Z(st,nt,.009),Z(nt,tt,.006);for(let ct=0;ct<9;ct++){const rt=ct<4?st.clone().lerp(nt,.19+.2*ct):nt.clone().lerp(tt,(ct-4)*.25),at=ct*2.4+W(),ft=rt.clone().add(new it(O*Math.cos(at),w(W,-.105,.146),O*Math.sin(at)));if(Z(rt,ft,.003),J(ft,.125,ct>6),J(ft.clone().lerp(rt,.52),.103,!1),ct<3||W()<.2)continue;const vt=new ue(w(W,.42,.78),.021,w(W,.3,.62));for(let wt=0;wt<Math.ceil(6*Math.sqrt(I));wt++){const xt=ft.clone().lerp(rt,w(W,0,.46));xt.x+=w(W,-.033,.033),xt.z+=w(W,-.032,.032),be(g,xt.x,xt.y,xt.z,w(W,.33,2.66),wt*2.4,W()*6,w(W,.029,.055),vt.clone().multiplyScalar(w(W,.66,1.34)))}}},ot=L(-.152,-1.31,2.285),B=L(.064,-1.128,2.62),U=L(-.205,-1.745,2.285);for(const[st,tt,O]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])K(tt<-1.69?U:ot,L(st,tt,O),.139);for(const[st,tt,O]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])K(B,L(st,tt,O),.115);K(L(.005,1.16,2.555),L(-.15,1.49,2.83),.15);for(let st=0;st<17;st++){const tt=2.4*st,O=L(-.38,-1.79,.013),nt=Z(O,L(-.44-.173*Math.cos(tt),-1.79+.27*Math.sin(tt),w(W,.119,.314)),.007);J(nt,.112,!0),J(nt.clone().lerp(O,.36),.1,!1)}const Q=(st,tt,O,nt,ct)=>{const rt=L(st,tt,O),at=Z(rt,L(st+.019,tt-.035,O+.36*ct),.023);for(let ft=0;ft<23;ft++){const vt=ft*2.4,wt=nt*w(W,.36,1),xt=L(st+wt*Math.sin(vt),tt+wt*Math.cos(vt),O+ct*w(W,.45,1));Z(at,xt,.006);for(let jt=0;jt<4;jt++)J(xt.clone().lerp(at,.19*jt),.105,ft%4===0)}};Q(-.49,-3.975,0,.276,.397),Q(-.55,-4.53,0,.33,.534),Q(-.43,-1.78,.015,.213,.295),Q(1.255,1.077,.318,.138,.805),Q(1.835,1.073,.318,.127,1.08),Q(2.186,1.081,.318,.13,.916),K(U,L(-.345,-2.351,2.139),.123),K(U,L(-.426,-1.958,2.43),.154),K(B,L(.224,-.465,2.736),.099);const X=(st,tt,O)=>L(st,tt+f0(-st),O),lt=Ut(3170175),ht=(st,tt,O)=>{const nt=st.clone().lerp(tt,.61);nt.y+=w(lt,.024,.079),Z(st,nt,.009),Z(nt,tt,.005);const ct=Math.ceil(19*Math.sqrt(I));for(let rt=0;rt<ct;rt++){const at=nt.clone().lerp(tt,lt()),ft=Math.min(at.y-.51,w(lt,.043,.082)),vt=new ue(.058,.078,.043).multiplyScalar(w(lt,.27,.94));be(A0,at.x,at.y,at.z,w(lt,1.37,2.66),O+w(lt,-1.25,1.25),lt()-.5,ft,vt)}};for(let st=0;st<9;st++){const tt=-.52-.371*st,O=1.77+w(W,-.045,.045),nt=Z(X(tt,O,.455),X(tt+.05,O-.026,.637),w(W,.021,.038));for(let ct=0;ct<(st===5?1:4);ct++){const rt=X(tt+w(lt,-.16,.1),w(lt,1.368,1.465),w(lt,.558,.686));ht(nt,rt,Math.atan2(-qe.cx,-qe.cz))}for(let ct=0;ct<5;ct++){const rt=X(tt+w(W,-.2,.2),O+w(W,-.22,.24),w(W,.73,.88));Z(nt,rt,.014),ct%2===0&&J(rt,.078,!1)}}for(let st=0;st<5;st++){const tt=1.57+st*.099,O=X(-3.55-.107*Math.sin(st*.79),tt,.45),nt=Z(O,X(-3.671,tt+w(W,-.074,.074),w(W,.53,.608)),.028);for(let ct=0;ct<4;ct++){const rt=Z(nt,X(w(W,-3.88,-3.61),tt+w(W,-.122,.122),w(W,.69,.79)),.016);ct%2&&J(rt,.084,!1);const at=(st+W())*Math.PI/5,ft=X(-3.6-.318*Math.sin(at),1.775-.315*Math.cos(at),w(W,.55,.68));Z(nt,ft,.007),st!==2&&ct%2&&ht(nt,ft,Math.atan2(-qe.ax,-qe.az));const vt=Math.ceil((st===2?5:16)*Math.sqrt(I));for(let wt=0;wt<vt;wt++){const xt=ft.clone().lerp(nt,w(W,0,.56));be(A0,xt.x,xt.y,xt.z,w(W,.32,2.46),wt*2.4,W()-.5,Math.min(w(W,.056,.09),xt.y-.51),Qe(W,1).multiplyScalar(w(W,.37,.83)))}}}}for(const W of[ml,gl,C0,N0])for(let L=0;L<W.mats.length;L++)A0.mats.push(W.mats[L]),A0.cols.push(W.cols[L]);Eu({deckRow:[g0.x0+.6,Ul,g0.z1-.55],hedge:l,flower:u,cores:x,density:I,place:be,trunk:D});const wl=new to(Ac,t.fronds);{const W=Ut(22040816),L=(K,ot,B,U,Q)=>{const X=$s[10],lt=Ct([0,.43,1].map(ht=>{const[st,tt]=X.point(K+Q*ht*ht,ot+.065*ht),[O,nt]=me(Pe,st,tt);return[O,nt,Po-.04+(B+.04)*ht,.049-.022*ht]}),M);for(let ht=0;ht<102;ht++){const st=ht/102,tt=U*w(W,.74,1.05)*(.77+.23*Math.sin(st*Math.PI)),O=new X0().makeRotationFromEuler(new Rr(-st*2.68+w(W,-.13,.09),2.4*ht+W()*.19,w(W,-.18,.18),"YXZ"));O.scale(new it(tt*.082,tt,tt)),O.setPosition(lt.getPointAt(1-.18*st/B));const nt=new ue(.27,.32,.085).multiplyScalar(w(W,.71,1.26)*(1-.48*st));wl.add(O,nt)}};L(3.48,1.66,1.86,.46,.08),L(3.48,1.96,1.27,.51,-.05),L(-.11,1.81,2.2,.51,-.1);const Z=Ut(22060625),J=Ut(22040813);for(const K of[-1,1]){const ot=Ee.filter(O=>O.side===K).pop();if(!ot)continue;const{joint:B,node:U}=ot,Q=K<0,X=(O,nt,ct)=>(D(O.x,O.y,O.z,nt.x,nt.y,nt.z,ct,ct*.66),nt),lt=X(B,U(-.08,4.03,.54),.021),ht=new it,st=(O,nt,ct)=>{let rt=O;for(const[at,ft,vt]of nt){const wt=X(rt,U(at,ft,vt),ct);ct*=.76;const xt=8+Math.floor(Z()*5);for(let jt=0;jt<xt;jt++){const kt=rt.clone().lerp(wt,(jt+Z())/xt),gt=(jt%2?1:-1)*w(Z,.11,.26),Dt=Z()<.35,Mt=ft+w(Z,-.17,.17),bt=w(Z,.61,.96),It=X(kt,U(at+gt*.42,Math.max(3.92,Mt),bt),.005),Tt=X(It,U(Ve.clamp(at+gt,Q?-1.1:-.74,.65),Math.max(3.85,Mt+(Dt?-.2:.13)),bt+w(Z,-.13,.14)),.003),Ft=Z()<(Q?.73:.49),Rt=Math.ceil(9*Math.sqrt(I));for(let Zt=0;Zt<Rt;Zt++){const ee=(Zt+.83)/Rt;ee<.5?ht.lerpVectors(kt,It,ee*2):ht.lerpVectors(It,Tt,ee*2-1);const de=2.4*Zt+jt;for(const Ae of[de,de+Math.PI])be(d,ht.x,ht.y,ht.z,w(J,.72,2.36),Ae,w(J,-.61,.61),w(J,.082,.138),Qe(J,Zt<Rt/2?1:0));Ft&&Zt>=Rt-3&&be(g,ht.x,ht.y,ht.z,J()*6,de,J()*6,w(J,.054,.083),Wo(J))}}rt=wt}return rt},tt=st(lt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(Q){const O=st(tt,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);st(O,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),st(O,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),st(tt,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),st(lt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else st(tt,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),st(tt,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),st(tt,[[-.08,4.54,.77],[.03,4.79,.68]],.009),st(lt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const xl=[0,2,3,0,3,4,0,4,5,0,5,6],bl=W=>{const L=[];for(let Z=0;Z<8*W;Z+=8)L.push(Z,Z+1,Z+3,Z,Z+3,Z+5,Z,Z+5,Z+7);return L};s.add(Ye.build("pool-strelitzia")),s.add(...A0.leafBatches("elena-gate-hedge",E?2:0,$0));const od=b.reduce((W,L)=>W+L.getAttribute("position").count,0),Gc=b.reduce((W,L)=>W+(L.index??L.getAttribute("position")).count,0);{const W=Ut(22042206);for(const[L,Z]of xe){const J=L===-178.87?1:-1,K=new da(1,12,3,0,Math.PI*2,0,Math.PI/2),ot=K.getAttribute("position");for(let B=0;B<ot.count;B++){const U=ot.getX(B),Q=ot.getZ(B),X=ot.getY(B),lt=.1*Math.sin(9*U+5*Q+L)+.06*Math.cos(11*Q-4*U),ht=(U*J>0?.335:.224)*U*(1+lt),st=(Q<0?.157:.216)*Q*(1-lt),tt=.023*X*X-.005+.035*lt*(1-X);ot.setXYZ(B,.919*ht+.395*st,tt,-.395*ht+.919*st)}K.computeVertexNormals(),K.translate(L,0,Z),b.push(K),D(L,-.012,Z,L+.018,.24,Z+.013,.119,.058);for(let B=0;B<18;B++){const U=2.4*B+w(W,-.18,.18),Q=B/17,X=.045+.061*Q,lt=new ue(.16,.21,.071).lerp(new ue(.58,.36,.18),Q);Eo.set(L+X*Math.sin(U),.005,Z+X*Math.cos(U));const ht=.06+Q*Q*(.93+.37*Math.sin(3*U));Bo.set(ht,U,w(W,-.42,.42),"YXZ"),ro.set(w(W,.32,.6),(.49-.35*Q)*w(W,.79,1.18),.24),J<0&&ro.multiplyScalar(1+.39*Math.min(0,Math.cos(U))),f.add(ao.compose(Eo,Jo.setFromEuler(Bo),ro),lt.multiplyScalar(w(W,.62,1.23)))}}}for(;Q1.length<h.mats.length;)Q1.push(++Pc);h.geo.setAttribute("aSeed",new W2(Uint16Array.from(Q1),1));const sd=[vl.build("patio-hibiscus-petals"),or.build("patio-hibiscus-stamens"),...d.leafBatches("leaves",E?20:0,xl),...l.leafBatches("hedge-leaves",E?16:0,xl),m.build("big-leaves"),...g.leafBatches("bougainvillea",E?20:0,bl(3)),...u.leafBatches("flowers",E?24:0,bl(5)),c.build("fan-palms"),i.build("feather-palms"),v.build("feathery-trees"),f.build("blades"),h.build("lawn-tufts"),y.build("fallen-petals"),k.build("dry-leaves"),z.build("herbs"),Pt.build("elena-straps"),wl.build("north-terrace-yuccas")];if(p.vertexCount){const W=new c0(p.build(),t.ironBlack);W.castShadow=!0,W.receiveShadow=!0,s.add(W)}for(const W of sd)W&&s.add(W);const ta=(W,L,Z)=>{if(!W.length)return;const K=E&&(W===M||W===x||W===P||W===Jn)?Bu(W):void 0,ot=Xs(W),B=new c0(ot,L);return K&&$u(B,K),B.castShadow=!0,B.receiveShadow=!0,B.name=Z,s.add(B),B};ta(M,t.bark,"trunks"),P.length&&ta(P,Jr(new ue(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Jn.push(...Lt),ta(Jn,Jr(new ue(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),ta(A,t.palmBark,"palm-trunks"),ta(G,t.foliageCore,"hedge-cores"),ta(x,t.foliageCore,"foliage-cores");const Ec=ta(b,t.soilMound,"soil-mounds");return Ec&&Gc&&Gc<Ec.geometry.index.count&&Uu(Ec,od,Gc),{group:s,obstacles:T,emitters:_}}function Xs(t){const o=[],e=[],n=[],r=[];for(const a of t){const d=(a.index,a),l=o.length/3,m=d.getAttribute("position"),g=d.getAttribute("normal"),u=d.getAttribute("uv");for(let c=0;c<m.count;c++)o.push(m.getX(c),m.getY(c),m.getZ(c)),g?e.push(g.getX(c),g.getY(c),g.getZ(c)):e.push(0,1,0),u?n.push(u.getX(c),u.getY(c)):n.push(0,0);if(d.index)for(let c=0;c<d.index.count;c++)r.push(d.index.getX(c)+l);else for(let c=0;c<m.count;c++)r.push(l+c);a.dispose()}const s=new uo;return s.setAttribute("position",new G0(o,3)),s.setAttribute("normal",new G0(e,3)),s.setAttribute("uv",new G0(n,2)),s.setIndex(o.length/3>65535?new D2(r,1):new q2(r,1)),s.computeBoundingSphere(),s}let K0=[],Fa=[];function Is(t,o,e,n,r=28){const s=new dc(t.map(([a,d])=>new q0(a,d)),r);return s.translate(o,e,n),s}function Wi(t,o,e=0){for(const n of ms)if(yn(n,t,o).d<=n.hw+e)return!0;for(const n of Uo)if(os(n,t,o,e))return!0;return t>g0.x0-e&&t<g0.x1+e&&o>g0.z0-e&&o<g0.z1+e}function Ku(){const t=[];for(const e of ms)for(const n of O5(e,e.front))t.push([$o(n)]);t.push([$o(E0(Pe,-2.6,fs+.01,-r0-.3,r0+.3))]);for(const{side:e,bays:n}of r1)for(const r of n)t.push([$o(E0(Pe,r-ka/2-.04,r+ka/2+.04,e*(r0+.25),e*(r0+U1+.12)))]);t.push([$o(E0(Pe,Q0.a0,Q0.a1,-Q0.hw,Q0.hw))]),t.push([$o(E0(Pe,zo.a0-.01,zo.a1+.3,-1.7-.32,zo.hw+.32))]),t.push([$o(E0(po,-1,cs+1.05,-W0-.3,W0+.3))]),t.push([$o([[g0.x0,g0.z0],[g0.x1,g0.z0],[g0.x1,g0.z1],[g0.x0,g0.z1]])]);for(const e of ac)t.push([$o(e)]);t.push([$o(al)]),t.push([$o(E0(K1,-.4,4.55,-.6,.6))]),t.push([$o(E0(J0,-1.2,rs+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([$o(o)]),t}function $o(t){const o=t.map(r=>[r[0],r[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function x2(t,o,e){for(const n of t){if(!R0(o,e,n[0]))continue;let r=!1;for(let s=1;s<n.length;s++)R0(o,e,n[s])&&(r=!0);if(!r)return!0}return!1}function Do(t){return(o,e,n,r,s,a,d)=>{const l=(e+n)/2,m=(r+s)/2,g=t.p[0]+t.d[0]*l+t.n[0]*m,u=t.p[1]+t.d[1]*l+t.n[1]*m;o.obox(g,u,t.d[0],t.d[1],Math.abs(n-e),Math.abs(s-r),a,d)}}function Ju(t){const o=mo.roofFixtures.find(c=>c.id==="np-nw-roof-water-tanks"),[e,n]=o.at,r=o.turn*Math.PI/180,s=Math.cos(r),a=Math.sin(r),d=o.height+.963-.82;t.painted.obox(e,n,s,-a,1.98,.96,6.19,d+.14);const l=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],m=(c,i)=>new it(e+s*c+a*i,d+.3,n-a*c+s*i),g=18;for(const c of[-.48,.48]){const i=m(c,0),f=Is(l,i.x,d,i.z,g),{position:v,normal:h,uv:x}=f.attributes,b=t.painted.vertexCount;for(let k=0;k<v.count;k++)t.painted.vertex([v.getX(k),v.getY(k),v.getZ(k)],[h.getX(k),h.getY(k),h.getZ(k)],x.getX(k),x.getY(k));const y=f.index;for(let k=0;k<y.count;k+=3)t.painted.tri(b+y.getX(k),b+y.getX(k+1),b+y.getX(k+2));f.dispose();for(const[k,z,S]of[[.41,.14,!1],[.15,1.29,!0]]){const p=Array.from({length:g},(M,P)=>{const A=2*Math.PI*P/g;return[i.x+k*Math.sin(A),i.z+k*Math.cos(A)]});t.painted.horizontal(p,d+z,S)}}const u=[m(-.48,.41),m(-.48,.5),m(.48,.5),m(.48,.41)];for(const c of u.slice(1,3))K0.push(new da(.025,8,6).translate(c.x,c.y,c.z));for(let c=1;c<u.length;c++)K0.push(new Mn(new L2(u[c-1],u[c]),1,.022,8,!1))}function Qu(t,o,e,n,r,s){const a=(i,f)=>[o.p[0]+o.d[0]*i+o.n[0]*f,o.p[1]+o.d[1]*i+o.n[1]*f],d=a(e,.02),l=a(n,.02),m=a(n,s),g=a(e,s),u=r-s*.38;t.awning.quad([d[0],r,d[1]],[g[0],u,g[1]],[m[0],u,m[1]],[l[0],r,l[1]]),t.awning.quad([g[0],u,g[1]],[g[0],u-.2,g[1]],[m[0],u-.2,m[1]],[m[0],u,m[1]]);const c=Do(o);for(const i of[e+.05,n-.05])c(t.ironB,i-.01,i+.01,0,s,u-.02,u)}function t4(t,o,e,n,r){const s=Do(o),a=r/2;ps(t,s,e,.85,n+.1,n+2.15),s(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const f of[e-a+.1,e,e+a-.1])s(t.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);s(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let f=e-a+.04;f<=e+a-.03;f+=.12)s(t.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){s(t.timber,e+f*a-.035,e+f*a+.035,0,.95,n+.95,n+1);for(let v=.08;v<.9;v+=.12)s(t.ironB,e+f*a-.009,e+f*a+.009,v-.009,v+.009,n,n+.95)}if(Sc(o))return;const d=(f,v)=>[o.p[0]+o.d[0]*f+o.n[0]*v,o.p[1]+o.d[1]*f+o.n[1]*v],l=n+2.55,m=d(e-a-.15,0),g=d(e+a+.15,0),u=d(e+a+.15,1.15),c=d(e-a-.15,1.15),i=Math.hypot(1.15,.42);t.roof.quadUV([c[0],l-.42,c[1]],[u[0],l-.42,u[1]],[g[0],l,g[1]],[m[0],l,m[1]],[0,0],[r+.3,0],[r+.3,i],[0,i]),t.soffit.quad([m[0],l-.05,m[1]],[g[0],l-.05,g[1]],[u[0],l-.46,u[1]],[c[0],l-.46,c[1]]),s(t.terra,e-a-.15,e+a+.15,1.08,1.15,l-.5,l-.42);for(const f of[-1,1])s(t.timberDark,e+f*(a+.05)-.05,e+f*(a+.05)+.05,0,1.05,l-.5,l-.42),s(t.timberDark,e+f*(a+.05)-.04,e+f*(a+.05)+.04,0,.08,l-1.1,l-.42)}function e4(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new Y1(t);return e.colorSpace=Ki,e.anisotropy=4,Be({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function ui(t,o,e,n,r=t.pane){const s=n-.51,[a,d]=pt(o,e,0);for(const l of[-.077,.077])for(const m of[-.077,.077])n0(t.ironB,o,e+l-.006,e+l+.006,m-.006,m+.006,s,s+.245);if(o===Pe){K0.push(Is([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,s+.202,d));for(const[u,c]of[[.252,.132],[.28,.084],[.345,.019]])K0.push(new un(c,.004,6,24).rotateX(Math.PI/2).translate(a,s+u,d));const l=E0(o,e-.074,e+.074,-.074,.074);for(let u=0;u<l.length;u++){const[c,i]=l[u],[f,v]=l[(u+1)%l.length];r.quad([c,s,i],[f,s,v],[f,s+.244,v],[c,s+.244,i])}t.ironB.horizontal(E0(o,e-.083,e+.083,-.083,.083),s+.244,!1);let m=E0(o,e-.09,e+.09,-.09,.09),g=s-.012;for(const[u,c]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const i=E0(o,e-u,e+u,-u,u);for(let f=0;f<4;++f){const v=(f+1)%4;t.ironB.quad([m[f][0],g,m[f][1]],[m[v][0],g,m[v][1]],[i[v][0],s-c,i[v][1]],[i[f][0],s-c,i[f][1]])}m=i,g=s-c}t.ironB.horizontal(m,g,!1)}else n0(t.pane,o,e-.074,e+.074,-.074,.074,s,s+.245);n0(t.ironB,o,e-.09,e+.09,-.09,.09,s-.012,s+.01),K0.push(Is([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,s+.245,d)),o===Pe?K0.push(Is([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,s-.07,d)):K0.push(Is([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,s-.07,d))}function b2(t,o,e,n,r,s,a,d){const l=[o.d[0]*Math.cos(a)*d+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*d+o.n[1]*Math.sin(a)],m=o.p[0]+o.d[0]*e+o.n[0]*.03,g=o.p[1]+o.d[1]*e+o.n[1]*.03,u=m+l[0]*(n/2),c=g+l[1]*(n/2),i=[l[0]*d,l[1]*d];t.timber.obox(u,c,i[0],i[1],n,.035,r,r+.06),t.timber.obox(u,c,i[0],i[1],n,.035,s-.06,s);for(const f of[-1,1])t.timber.obox(u+l[0]*f*(n/2-.025),c+l[1]*f*(n/2-.025),i[0],i[1],.05,.035,r,s);for(let f=r+.08;f<s-.08;f+=.055)t.timber.obox(u,c,i[0],i[1],n-.08,.026,f,f+.035)}function Ao(t,o,e,n,r,s,a,d=t.timber){o(d,e,e+.05,a,a+.035,r,s),o(d,n-.05,n,a,a+.035,r,s),o(d,e,n,a,a+.035,r,r+.06),o(d,e,n,a,a+.035,s-.06,s);for(let m=r+.08;m<s-.08;m+=.055)o(d,e+.04,n-.04,a+.005,a+.035-.004,m,m+.035)}function cc(t,o,e,n,r,s,a,d=!1){const l=n/2+.06,m=.016,g=d?-.005:.01;for(let u=e-l+.05;u<=e+l-.04;u+=.105)o(t.ironG,u-m/2,u+m/2,a-m,a,r-.02,s+.02);for(const u of[r+.05,(r+s)/2,s-.05])o(t.ironG,e-l,e+l,a-m*1.4,a+.004,u-.012,u+.012),o(t.ironG,e-l-.01,e-l+.01,g,a,u-.01,u+.01),o(t.ironG,e+l-.01,e+l+.01,g,a,u-.01,u+.01);if(d)for(const u of[e-l,e+l])o(t.ironG,u-.008,u+.008,a-m,a,r-.02,s+.02);else for(let u=r+.2;u<s-.1;u+=.3)o(t.ironG,e-l-.008,e-l+.008,.02,a,u-.008,u+.008),o(t.ironG,e+l-.008,e+l+.008,.02,a,u-.008,u+.008);o(t.painted,e-l-.08,e+l+.08,0,a+.07,s+.03,s+.1),o(t.painted,e-l-.04,e+l+.04,0,a+.04,s+.1,s+.15),o(t.terra,e-l-.05,e+l+.05,0,a+.05,r-.1,r-.03)}function ps(t,o,e,n,r,s){const a=n/2,d=.17;o(t.glass,e-a,e+a,-.02,.006,r,s),o(t.painted,e-a-.12,e-a,0,d,r-.02,s+.12),o(t.painted,e+a,e+a+.12,0,d,r-.02,s+.12),o(t.painted,e-a-.12,e+a+.12,0,d,s,s+.12),o(t.painted,e-a-.17,e+a+.17,0,d-.03,s+.12,s+.17),o(t.timberDark,e-.02,e+.02,0,.02,r,s),o(t.timberDark,e-a,e+a,0,.02,r+(s-r)*.62,r+(s-r)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,d+.07,r-.06,r),o(t.painted,e-a-.1,e+a+.1,0,d-.02,r-.11,r-.06)}function o4(t,o,e,n,r){const s=n/2,a=2.12,d=r()<.7?t.timber:t.timberDark;o(d,e-s,e+s,-.04,0,0,a);const l=n>1.15?2:1,m=n/l;for(let g=0;g<l;g++){const u=e-s+g*m;for(let c=0;c<3;c++){const i=.18+c*.64;o(d,u+.09,u+m-.09,0,.022,i,i+.52)}o(t.ironB,u+m*(g===0?.85:.15)-.015,u+m*(g===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-s-.09,e-s,-.04,.1,0,a+.09),o(t.timberDark,e+s,e+s+.09,-.04,.1,0,a+.09),o(t.timberDark,e-s-.09,e+s+.09,-.04,.1,a,a+.09),o(t.painted,e-s-.24,e-s-.09,0,.2,0,a+.24),o(t.painted,e+s+.09,e+s+.24,0,.2,0,a+.24),o(t.painted,e-s-.24,e+s+.24,0,.2,a+.09,a+.24),o(t.terra,e-s-.05,e+s+.05,0,.34,0,.11),o(t.ceramic,e+s+.32,e+s+.54,0,.015,1.55,1.72),o(t.coir,e-s+.08,e+s-.08,.36,.86,0,.018),o(t.timberDark,e-s+.06,e+s-.06,.34,.36,0,.02),o(t.painted,e-s-.4,e-s-.32,0,.025,1.18,1.28),o(t.painted,e-s-.385,e-s-.335,0,.012,1.28,2.2),r()<.55&&(o(t.ironG,e+s+.3,e+s+.58,0,.1,1,1.32),o(t.ironB,e+s+.34,e+s+.54,.1,.106,1.24,1.26))}function Wh(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let r=-2;r<=2;r++)o(t.ironB,e-.1,e+.1,0,.035,n+r*.028-.006,n+r*.028+.006)}function Li(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let r=.6;r<n-.3;r+=1.2)o(t.ironB,e-.06,e+.06,0,.05,r,r+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Lh(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function s4(t,o,e){const n=Do(o),r=(i,f,v=0)=>[o.p[0]+i*o.d[0]+v*o.n[0],f,o.p[1]+i*o.d[1]+v*o.n[1]],s=e?3.01:3.45,a=e?5.035:4.62,d=.1,l=-.17,m=e?.84:.76,g=e?.11:.98,u=g+m+(e?.3:.18),c=(i,f,v,h=v,x=o.H)=>{t.stucco.quadUV(r(f,h),r(i,v),r(i,x),r(f,x),[o.len-f,h],[o.len-i,v],[o.len-i,x],[o.len-f,x])};c(0,o.len,-.02,-.02,s),c(0,g,s),c(g+m,u,s),c(u+m,o.len,s);for(const i of[g,u]){const f=i+m;t.stucco.quad(r(i,s,l),r(i,s),r(i,a),r(i,a,l)),t.stucco.quad(r(f,s),r(f,s,l),r(f,a,l),r(f,a)),n(t.painted,i,f,l,.018,s-.036,s),t.painted.quad(r(i,s-.036),r(i,s-.036,.018),r(f,s-.036,.018),r(f,s-.036));const v=y=>a+4*d*y*(1-y);for(let y=0;y<12;y++){const k=i+m*y/12,z=i+m*(y+1)/12,S=v(y/12),p=v((y+1)/12);c(k,z,S,p),t.stucco.quad(r(k,S,l),r(k,S),r(z,p),r(z,p,l)),t.timberDark.quad(r(z,a-.04,l),r(k,a-.04,l),r(k,S,l),r(z,p,l))}t.glass.quad(r(f,s,l),r(i,s,l),r(i,a-.04,l),r(f,a-.04,l)),n(t.timberDark,i,f,l,-.08,a-.055,a-.024),t.timberDark.quad(r(i,a-.055,l),r(i,a-.055,-.08),r(f,a-.055,-.08),r(f,a-.055,l));for(const y of[i,f-.032])n(t.timberDark,y,y+.032,l,-.08,s,a-.055);const h=e?.385:.345,x=s+.014,b=a-.059;for(const y of[!1,!0]){const k=!e&&y&&i===g?80*Math.PI/180:0,z=Math.cos(k),S=Math.sin(k),p=y?f-.033-h*z:i+.033,M=-.073+h*S,P=(j,q,C)=>r(p+j*z+C*S,q,M-j*S+C*z),[A,,G]=P(0,0,0),T=Do({p:[A,G],d:[o.d[0]*z-o.n[0]*S,o.d[1]*z-o.n[1]*S],n:[o.n[0]*z+o.d[0]*S,o.n[1]*z+o.d[1]*S]}),_=y?f-.033:i+.033;for(const j of[x+.12,b-.17])n(t.ironB,_-.011,_+.011,-.092,-.052,j,j+.05);const I=.036,E=(j,q,C,F)=>{T(t.timber,j,q,-.019,.019,C,F),t.timber.quad(P(j,C,-.019),P(j,C,.019),P(q,C,.019),P(q,C,-.019))};E(0,I,x,b),E(h-I,h,x,b);const D=(x+b)/2,R=e?21:11;for(const[j,q]of[[x,x+.05],[D-.03,D+.03],[b-.05,b]])E(I,h-I,j,q);for(const j of[x+.05,D+.03])for(let q=0;q<R;q++){const C=j+.003+q*(e?.0425:.041),F=I,N=h-I;t.timber.quad(P(N,C,.015),P(F,C,.015),P(F,C+.032,-.014),P(N,C+.032,-.014)),t.timberDark.quad(P(F,C,.015),P(N,C,.015),P(N,C+.026,-.014),P(F,C+.026,-.014)),t.timberDark.quad(P(F,C+.026,-.014),P(N,C+.026,-.014),P(N,C+.032,-.014),P(F,C+.032,-.014))}}}}function n4(t,o){const e=Do(o),n=(b,y,k)=>[o.p[0]+b*o.d[0]+k*o.n[0],y,o.p[1]+b*o.d[1]+k*o.n[1]],r=(b,y,k,z,S,p,M)=>{e(b,y,k,z,S,p,M),b.quad(n(y,p,z),n(y,p,S),n(k,p,S),n(k,p,z))},s=2.96,a=5.16,d=o.len-.095,l=b=>o.len-.126*b,m=(b,y,k)=>{const z=I=>[n(0,I,0),n(o.len,I,0),n(l(.945),I,.945),n(0,I,.945)],[S,p,M,P]=z(y),[A,G,T,_]=z(k);b.quad(S,P,M,p),b.quad(A,G,T,_),b.quad(M,P,_,T),b.quad(P,S,A,_),b.quad(p,M,T,G)};m(t.painted,s-.17,s-.025),m(t.terra,s-.025,s),r(t.timberDark,0,d,.77,.895,a,a+.105),r(t.painted,0,d,.79,.946,a+.105,a+.21),r(t.painted,0,d,.93,.967,a+.116,a+.139);const g=[.19,1.31,2.52,d-.19];for(const b of g){r(t.timber,b-.05,b+.05,.78,.88,s,a-.068);for(const[y,k]of[[-.068,.079],[-.043,.114],[-.018,.15]])r(t.timberDark,b-k,b+k,.763,.895,a+y,a+Math.min(0,y+.025))}const u=(b,y)=>{r(t.timber,b,y,.803,.863,s+.845,s+.89),r(t.timber,b,y,.807,.859,s+.055,s+.09);const k=Math.ceil((y-b)/.115);for(let z=1;z<k;z++){const S=b+(y-b)*z/k;e(t.timberDark,S-.012,S+.012,.818,.848,s+.09,s+.845)}};let c=0;for(const b of g)u(c,b-.05),c=b+.05;u(c,d);const i=.99,f=o.H-.09,v=a+.21,h=b=>n(b*o.len/l(i),f-.085,0),x=b=>n(b,v-.085,i);t.soffit.quad(h(0),x(0),x(l(i)),h(l(i)));for(let b=0;b<17;b++){const y=l(i)/17,k=z=>.038*(1-Math.cos(z*Math.PI/3));for(let z=0;z<6;z++){const S=(b+z/6)*y,p=(b+(z+1)/6)*y,M=k(z),P=k(z+1),A=n(S*o.len/l(i),f+M,0),G=n(p*o.len/l(i),f+P,0),T=n(p,v+P,i),_=n(S,v+M,i);t.eaveClay.quad(A,G,T,_);const I=n(S,v+M-.032,i),E=n(p,v+P-.032,i);t.eaveClay.quad(E,I,_,T),t.painted.quad(x(p),x(S),I,E),!b&&!z&&t.painted.quad(x(S),h(S),A,_),b===16&&z===5&&t.painted.quad(h(p),x(p),T,G)}}}function a4(t,o,e){const n=Do(o),r=o.len;if(r<2.4)return;const s=Math.max(1,Math.floor((r-.6)/2.7)),a=r/s,d=O2.some(({facade:m})=>[o.p,o.q].every(([g,u])=>m.some(([c,i])=>Math.hypot(g-c,u-i)<.001))),l=o.H>4.5;for(let m=0;m<s;m++){const g=a*(m+.5),u=e(),c=u<.62&&e()<.55;if(!d&&u<.62?(ps(t,n,g,.8,1,2),c?(Ao(t,n,g-.41,g-.01,1.01,1.99,.03,t.shutterG),Ao(t,n,g+.01,g+.41,1.01,1.99,.03,t.shutterG)):(Ao(t,n,g-.98,g-.56,1.01,1.99,0,t.shutterG),Ao(t,n,g+.56,g+.98,1.01,1.99,0,t.shutterG))):!d&&u<.8&&(ps(t,n,g,.5,1.45,1.95),cc(t,n,g,.5,1.45,1.95,.1)),l&&e()<.85){const i=e()<.5;Lh(o.p,o.q)||(ps(t,n,g,.8,3.55,4.75),i?(Ao(t,n,g-.98,g-.56,3.56,4.74,0,t.shutterG),Ao(t,n,g+.56,g+.98,3.56,4.74,0,t.shutterG)):(Ao(t,n,g-.41,g-.01,3.56,4.74,.03,t.timber),Ao(t,n,g+.01,g+.41,3.56,4.74,.03,t.timber)))}e()<.3&&Wh(t,n,g+.9,.3)}r>3&&e()<.6&&Li(t,n,r-.25,o.H)}function r4(t,o,e,n,r){t.stucco.obox(o,e,1,0,.6,.48,n,n+r),t.painted.obox(o,e,1,0,.7,.58,n+r,n+r+.06);for(const s of[-1,1])t.painted.obox(o+s*.24,e,1,0,.1,.4,n+r+.06,n+r+.3);t.terra.obox(o,e,1,0,.8,.66,n+r+.3,n+r+.36),t.roof.obox(o,e,1,0,.74,.6,n+r+.36,n+r+.44)}function c4(t,o,e,n){ps(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let r=e-.82;r<=e+.83;r+=.11)o(t.ironB,r-.007,r+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function i4(t,o,e,n,r,s){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=s.p[0]+s.d[0]*e+s.n[0]*.24,d=s.p[1]+s.d[1]*e+s.n[1]*.24;r.push({x:a,y:n+.14,z:d,hanging:!1})}function l4(t,o,e,n,r,s){const{at:a,y:d}=Ar.lamp,l=d-.12,m=d+.27,g=Do(o),u=(p,M,P)=>[o.p[0]+o.d[0]*(a+p)+o.n[0]*M,P,o.p[1]+o.d[1]*(a+p)+o.n[1]*M],[c,,i]=u(0,s,l);g(t.ironB,a-.05,a+.05,0,.025,l-.32,l-.035),g(t.ironB,a-.014,a+.014,.022,s+.012,l-.109,l-.085);const f=[[.018,-.29],[s-.16,-.2],[s-.04,-.13],[s,-.16],[s-.025,-.22],[s-.076,-.2],[s-.056,-.17]].map(([p,M])=>new it(...u(0,p,l+M)));K0.push(new Mn(new Js(f),24,.011,6,!1)),K0.push(Is([[.016,0],[.025,.015],[.025,.057],[.044,.079]],c,l-.104,i));const v=new Ke,h=(p,M)=>[u(-p,s-p,M),u(p,s-p,M),u(p,s+p,M),u(-p,s+p,M)],x=h(.079,l),b=h(.142,m),y=h(.167,m+.03),k=h(.063,m+.164);for(let p=0;p<4;p++){const M=(p+1)%4;v.quad(x[p],x[M],b[M],b[p]),t.ironB.quad(y[p],y[M],k[M],k[p]);const P=new L2(new it(...x[p]),new it(...b[p]));K0.push(new Mn(P,1,.012,6,!1))}for(const[p,M,P]of[[.092,l-.026,l],[.17,m,m+.03],[.066,m+.164,m+.195]])g(t.ironB,a-p,a+p,s-p,s+p,M,P);K0.push(Is([[.035,0],[.034,.01],[.013,.026],[0,.04]],c,m+.195,i));const z=new c0(v.build(),Be({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const S=new c0(Is([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],c,l,i,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(z,S),r.push({x:c,y:l+.11,z:i,hanging:!1})}const h4=Xd.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Ri({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function d4(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function Rh(t,o,e,n){const r=(s,a)=>new it(t.p[0]+t.d[0]*(o+s)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+s)+t.n[1]*n);for(const s of[-1,1]){const a=r(.049*s,0),d=new Js([r(0,-.094),a,r(0,.094)]);K0.push(new Mn(d,2,.008,6,!1))}}function f4(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function p4(t,o,e){const n=Po,r=n+2.035,s=.6,a=.495,d=.58,l=(u,c,i)=>[o.p[0]+u*o.d[0]+c*o.n[0],i,o.p[1]+u*o.d[1]+c*o.n[1]],m=(u,c,i,f,v)=>t.painted.quad(l(u,i,v),l(u,f,v),l(c,f,v),l(c,i,v)),g=t.timberDark.seed;for(const u of[.4,2.3]){const c=Math.min(Math.max(u,s),o.len-s);t.timberDark.seed=11,e(t.timberDark,c-a,c+a,-.006,.028,n,r),t.timberDark.seed=10;for(const f of[-1,1]){const v=c+f*a*.5;Ao(t,e,v-a*.5+.004,v+a*.5-.004,n+.024,r-.018,.026,t.timberDark),e(t.timberDark,v-.242,v+.242,.058,.069,n+.87,n+.928);const h=c+f*(a+d)*.5;e(t.painted,h-.0425,h+.0425,-.006,.11,n,r+.075)}e(t.painted,c-d,c+d,-.006,.132,n,n+.025);const i=f=>r-.105*((f-c)/a)**2;for(let f=0;f<16;f++){const v=c-a+f*a/8,h=v+a/8,x=i(v),b=i(h);t.painted.quad(l(h,.11,b),l(v,.11,x),l(v,.11,r+.075),l(h,.11,r+.075)),t.painted.quad(l(h,.11,b),l(h,0,b),l(v,0,x),l(v,.11,x))}e(t.painted,c-d,c+d,-.006,.145,r+.075,r+.115),m(c-d,c+d,.11,.145,r+.075)}t.timberDark.seed=g}const Ci=xn.find(t=>t.id==="6165501UF1366N_part5").ring,Dr=Ci.slice(38,42),ga=xn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),ic=(t,o)=>t[0]===o[0]&&t[1]===o[1];function u4(t){for(let o=32;o<=36;o++)if(ic(t.p,Ci[o])&&ic(t.q,Ci[o+1]))return!0;return!1}const Ch=3.26;function m4(t,o){const e=Ch,n=e+.14,r=(h,x)=>{const b=Math.hypot(x[0]-h[0],x[1]-h[1]),y=[(x[0]-h[0])/b,(x[1]-h[1])/b],k=[y[1],-y[0]];return{p:h,q:x,d:y,n:k,len:b,H:o,kind:"pool"}},[s,a,d,l]=Dr;for(const h of[r(s,a),r(a,d),r(d,l)])t.stucco.quad([h.q[0],e,h.q[1]],[h.p[0],e,h.p[1]],[h.p[0],o,h.p[1]],[h.q[0],o,h.q[1]]),Fi(t,h);const m=r(a,d),g=Do(m),u=(h,x)=>[a[0]+h*m.d[0]+x*m.n[0],a[1]+h*m.d[1]+x*m.n[1]],c=(h,x,b)=>{const[y,k]=u(h,x);return[y,b,k]},i=(h,x,b,y,k,z)=>h.quad(c(x,y,z),c(x,k,z),c(b,k,z),c(b,y,z)),f=[s,a,d,l,u(4.18,1.94),u(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,n);for(let h=3;h<f.length;h++){const[x,b]=f[h],[y,k]=f[(h+1)%f.length];t.painted.quad([x,e,b],[y,e,k],[y,n,k],[x,n,b])}const v=(h,x,b,y,k)=>{const z=(A,G,T,_)=>[[A-.036,T],[A+.036,T],[A+.036,_],[A-.036,_]].map(([I,E])=>[h.p[0]+I*h.d[0]+E*h.n[0],G,h.p[1]+I*h.d[1]+E*h.n[1]]),S=z(x,e-.72,y+.021,y+.067),p=z(b,e,k-.021,k),M=t.timberDark,P=z(x,e-.774,y,y+.067);Do(h)(M,x-.036,x+.036,y,y+.067,e-.774,e-.72),M.quad(P[0],P[3],P[2],P[1]),M.quad(S[0],S[3],S[2],S[1]),M.quad(p[0],p[1],p[2],p[3]);for(let A=0;A<4;A++){const G=(A+1)%4;M.quad(S[A],S[G],p[G],p[A])}};v(r(ga[1],ga[2]),.0625,.306,.11,.173),v(r(ga[2],ga[3]),1.24,1.046,0,.203),g(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),i(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const h of[1,2.8]){const x=n+2.04;g(t.timberDark,h-.47,h+.47,-.003,.027,n,x);for(const b of[-1,1]){const y=h+.235*b;Ao(t,g,y-.231,y+.231,n+.015,x-.012,.026,t.timberDark),g(t.timberDark,y-.23,y+.23,.059,.072,n+.86,n+.919);const k=h+b*.5;g(t.painted,k-.03,k+.03,0,.081,n,x+.06)}g(t.painted,h-.47,h+.47,0,.081,x,x+.06),i(t.painted,h-.47,h+.47,.027,.081,x)}Fh(t,m,n,1.82,.18,[.3,2,3.81])}function Fh(t,o,e,n,r,s){const a=Do(o),d=(k,z,S)=>[o.p[0]+k*o.d[0]+z*o.n[0],S,o.p[1]+k*o.d[1]+z*o.n[1]],l=(k,z,S,p,M,P)=>k.quad(d(z,p,P),d(z,M,P),d(S,M,P),d(S,p,P)),m=e+2.08,g=e+2.7,u=e+2.22,c=n+.24,i=k=>g+(u-g)*k/c,f=e+.055,v=e+.83;for(const k of s)a(t.timberDark,k-.053,k+.053,n-.053,n+.053,e,m);const h=(k,z,S,p)=>{for(const M of[f,v])a(t.timberDark,k,z,S,p,M,M+.053),l(t.timberDark,k,z,S,p,M);for(let M=1;M<=9;M++){const P=p-S>z-k?(k+z)/2:k+(z-k)*M/10,A=p-S>z-k?S+(p-S)*M/10:(S+p)/2;a(t.timberDark,P-.019,P+.019,A-.019,A+.019,f+.053,v)}};for(let k=1;k<s.length;k++)h(s[k-1]+.053,s[k]-.053,n-.032,n+.032);for(const k of[s[0],s[2]])h(k-.032,k+.032,0,n-.053);const x=r+18*.21,b=k=>i(k)-.08,y=(k,z,S,p,M,P,A)=>{const G=[[z,p],[S,p],[S,M],[z,M]],T=G.map(([E,D])=>d(E,D,P(D))),_=G.map(([E,D])=>d(E,D,A(D)));k===t.roof&&t.roof.quad(T[0],T[1],T[2],T[3]);const I=k===t.roof?t.painted:k;I.quad(_[0],_[3],_[2],_[1]);for(let E=0;E<4;E++){const D=(E+1)%4;I.quad(_[E],_[D],T[D],T[E])}};y(t.roof,r,x,0,c,i,b),y(t.timberDark,r,x,n-.07,n+.07,b,()=>m);for(let k=0;k<7;k++){const z=s[0]+(s[2]-s[0])*k/6,S=p=>b(p)-.082;y(t.timber,z-.043,z+.043,0,n-.07,b,S),y(t.timber,z-.043,z+.043,n+.07,c-.018,b,S)}for(let k=0;k<18;k++){const z=r+(k+.5)*.21,S=c+.096+.008*Math.sin(4.1*k),p=(M,P,A=0)=>{const G=Math.PI*M/8;return d(z-(.098-A)*Math.cos(G),P,i(P)-.012+(.089-A)*Math.sin(G))};for(let M=0;M<8;M++){const P=p(M,S),A=p(M+1,S),G=p(M,S,.021),T=p(M+1,S,.021),_=c-.25;t.eaveClay.quad(p(M,_),p(M+1,_),A,P),t.eaveClay.quad(G,T,p(M+1,_,.021),p(M,_,.021)),t.eaveClay.quad(P,A,T,G),t.eaveClay.quad(p(M,_,.021),p(M+1,_,.021),p(M+1,_),p(M,_))}for(const M of[0,8]){const P=p(M,S),A=p(M,S,.021),G=p(M,c),T=p(M,c,.021);M===0?t.eaveClay.quad(G,P,A,T):t.eaveClay.quad(T,A,P,G)}}}function mi(t){const[,o]=mo.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function g4(t,o){const e=Do(o),n=3.35,r=1.18,s=(o.len-18*.21)/2,a=o.len-s;e(t.painted,s,a,-.01,r,n-.15,n);const d=(l,m)=>[o.p[0]+l*o.d[0]+m*o.n[0],n-.15,o.p[1]+l*o.d[1]+m*o.n[1]];t.painted.quad(d(s,0),d(s,r),d(a,r),d(a,0)),e(t.eaveClay,s,a,r-.01,r+.022,n-.025,n+.018);for(const l of[o.len/2-1.16,o.len/2,o.len/2+1.16]){ps(t,e,l,.79,n,n+2.05);for(const m of[-1,1]){const g=l+m*.39;e(t.timberDark,g-.032,g+.032,0,.089,n,n+2.06)}e(t.timberDark,l-.02,l+.02,.025,.083,n,n+2.03),e(t.timberDark,l-.38,l+.38,.025,.083,n+.94,n+.98)}Fh(t,o,n,r-.1,s,[s+.12,o.len/2,a-.12])}function Sc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function v4(t,o,e,n){const r=Po,s=2.91,a=.715,d=.935,l=(c,i,f)=>[o.p[0]+o.d[0]*(n+c)+o.n[0]*i,f,o.p[1]+o.d[1]*(n+c)+o.n[1]*i],m=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,r,s),t.timberDark.seed=10;for(let c=0;c<4;c++){const i=n-a+c*a/2;Ao(t,e,i+.004,i+a/2-.004,r+.018,s-.004,.026,t.timberDark),e(t.timberDark,i+.004,i+a/2-.004,.059,.069,r+.86,r+.917)}t.timberDark.seed=m;for(const c of[-1,1]){const i=n+c*a,f=n+c*d;e(t.painted,Math.min(i,f),Math.max(i,f),-.006,.345,r,3)}const g=c=>s-.1*(c/a)**2;for(let c=0;c<16;c++){const i=a*(c/8-1),f=a*((c+1)/8-1),v=g(i),h=g(f);t.painted.quad(l(f,.345,h),l(i,.345,v),l(i,.345,3),l(f,.345,3)),t.painted.quad(l(f,.345,h),l(f,0,h),l(i,0,v),l(i,.345,v))}const u=(c,i,f,v)=>{e(t.painted,n-c,n+c,0,i,f,v),t.painted.quad(l(-c,0,f),l(-c,i,f),l(c,i,f),l(c,0,f))};u(1.04,.915,3,3.105),u(1.165,1.018,3.105,3.18)}function w4(t,o,e,n){if(!Sc(o))return;const r=3.4,s=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,r,s);for(const c of[-1,1]){const i=n+c*.212;Ao(t,e,i-.206,i+.206,r+.008,s-.006,.038,t.timberDark),e(t.timberDark,i-.204,i+.204,.071,.081,r+1.29,r+1.35)}const a=(c,i,f)=>[o.p[0]+o.d[0]*(n+c)+o.n[0]*f,i,o.p[1]+o.d[1]*(n+c)+o.n[1]*f],d=c=>s-.092*(c/.425)**2;for(let c=0;c<13;c++){const i=.85*(c/13-.5),f=.85*((c+1)/13-.5),v=d(i),h=d(f);t.painted.quad(a(f,h,.17),a(i,v,.17),a(i,s,.17),a(f,s,.17)),t.painted.quad(a(f,h,.17),a(f,h,0),a(i,v,0),a(i,v,.17))}const l=(c,i,f,v)=>{e(t.painted,n-c,n+c,0,i,f,v),t.painted.quad(a(-c,f,0),a(-c,f,i),a(c,f,i),a(c,f,0))};l(.61,.25,s+.17,s+.228),l(.533,.182,s+.228,s+.352),l(.688,.32,s+.352,s+.422);const m=(c,i,f)=>[a(-c,f,0),a(c,f,0),a(c,f,i),a(-c,f,i)],g=m(.56,.226,s+.422),u=m(.406,.136,s+.623);for(let c=1;c<4;c++){const i=(c+1)%4;t.painted.quad(g[c],g[i],u[i],u[c])}t.painted.quad(u[0],u[1],u[2],u[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let c=1;c<=13;c+=2)Rh(o,n-.91+c*.12,3.755,.91)}function x4(t,o){const e=mo.awnings.find(c=>c.id==="np-awning-blue-stripes"),n=Do(o),r=o.len/2,s=o.len*75/328,a=(c,i,f)=>[o.p[0]+o.d[0]*c+o.n[0]*i,f,o.p[1]+o.d[1]*c+o.n[1]*i],d=Po,l=d+e.height+e.drop,m=l+.17,g=Math.min(o.H-.35,5.54);for(const[c,i]of[[d,l-.44],[m,g]]){n(t.timberDark,r-s,r+s,-.01,.024,c,i+.105);for(let b=0;b<4;b++){const y=r-s+b*s/2;Ao(t,n,y+.005,y+s/2-.005,c,i,.022)}for(const b of[-1,1]){const y=r+b*(s+.105);n(t.painted,y-.105,y+.105,-.01,.155,c,i+.12)}const f=s+.21,v=b=>i+.095*(1-((b-r)/f)**2),h=c===m?.32:.21,x=c===m?.224:.2;for(let b=0;b<16;b++){const y=r-f+b*f/8,k=y+f/8,z=v(y),S=v(k),p=t.painted;p.quad(a(k,.16,S),a(y,.16,z),a(y,.16,z+.15),a(k,.16,S+.15)),p.quad(a(k,.16,S),a(k,0,S),a(y,0,z),a(y,.16,z)),p.quad(a(k,h,S+.15),a(y,h,z+.15),a(y,h,z+x),a(k,h,S+x)),p.quad(a(k,h,S+x),a(y,h,z+x),a(y,0,z+x),a(k,0,S+x)),p.quad(a(k,h,S+.15),a(k,.16,S+.15),a(y,.16,z+.15),a(y,h,z+.15))}for(const b of[-1,1]){const y=r+b*f;if(c===m){const k=(z,S,p)=>{const[M,P]=b>0?[0,z]:[z,0];t.painted.quad(a(y,M,S),a(y,P,S),a(y,P,p),a(y,M,p))};k(.16,i,i+.15),k(h,i+.15,i+x)}else n(t.painted,y-.006,y+.006,0,.21,i,i+.2)}}const u=(c,i,f,v,h,x,b)=>{n(c,i-f,i+f,v,h,x,b),c.quad(a(i-f,v,x),a(i-f,h,x),a(i+f,h,x),a(i+f,v,x))};for(const c of[-1,1]){const i=r+c*(s+.105),f=d+1.69;u(t.painted,i,.045,.15,.182,f-.02,f+.22),u(t.painted,i,.017,.18,.3,f+.18,f+.21),u(t.painted,i,.018,.271,.303,f+.14,f+.19),u(t.painted,i,.087,.202,.372,f+.112,f+.15),u(t.pane,i,.062,.225,.349,f-.107,f+.112);for(const v of[-1,1])for(const h of[-1,1]){const x=.287+h*.063;u(t.painted,i+v*.063,.009,x-.009,x+.009,f-.107,f+.112)}u(t.painted,i,.078,.21,.364,f-.14,f-.107),u(t.painted,i,.024,.263,.311,f-.19,f-.14)}u(t.painted,r,s+.26,-.01,.275,m-.1,m);for(const c of[m+.06,m+.76]){n(t.ironB,r-s-.08,r+s+.08,.215,.242,c,c+.026);for(const i of[-1,1]){const f=r+i*(s+.07);n(t.ironB,f-.012,f+.012,.14,.24,c,c+.026)}}for(let c=-8;c<=8;c++){const i=r+c*s/8;n(t.ironB,i-.009,i+.009,.219,.237,m,m+.78),c%2===0&&Math.abs(c)<8&&Rh(o,i,m+.39,.228)}}function b4(t){const o=mo.arches.find(k=>k.id==="np-alley-arch"),[e,n]=o.from,[r,s]=o.to,a=Math.hypot(r-e,s-n),d=a/2,l=o.depth/2,m=(r-e)/a,g=(s-n)/a,u=(d*d+o.rise*o.rise)/(2*o.rise),c=k=>o.height+o.rise-u+Math.sqrt(u*u-k*k),i=(m*(-184.11-r)+g*(4.2-s))/(-g*(-184.11-r)+m*(4.2-s)),f=k=>Math.max(-l,(k-d+.002)/i),v=(k,z,S)=>[e+m*(k+d)-g*z,S,n+g*(k+d)+m*z],h=t.painted,x=k=>[v(k,f(k),c(k)),v(k,l,c(k)),v(k,l,c(k)-.04),v(k,f(k),c(k)-.04)],b=Array.from({length:33},(k,z)=>a*z/32-d);b.push(d-.002-l*i),b.sort((k,z)=>k-z);let y=x(-d);h.quad(y[3],y[2],y[1],y[0]);for(const k of b.slice(1)){const z=x(k);for(let S=0;S<4;S++){const p=(S+1)%4;h.quad(y[S],y[p],z[p],z[S])}y=z}h.quad(y[0],y[1],y[2],y[3]);for(const k of[-1,1]){const z=k*(d-.05),S=.037,p=[[-S,-S],[-S,S],[S,S],[S,-S]],M=p.map(([A,G])=>v(z+A,G,-.03)),P=p.map(([A,G])=>v(z+A,G,c(z+A)-.035));for(let A=0;A<4;A++){const G=(A+1)%4;h.quad(M[A],M[G],P[G],P[A])}h.quad(P[0],P[1],P[2],P[3])}}function gi(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",r=mo.awnings.find(b=>b.id===n),[s,a]=r.wall,d=Math.hypot(a[0]-s[0],a[1]-s[1]),l=[(a[0]-s[0])/d,(a[1]-s[1])/d],m=r.out,g=Do({p:s,d:l,n:m}),u=o||e?r.depth:Math.min(1.85,r.depth),c=(o?Po:1.22-.82)+r.height+r.drop,i=c-r.drop*u/r.depth,f=new Ke,v=(b,y,k)=>[s[0]+l[0]*b+m[0]*y,k,s[1]+l[1]*b+m[1]*y],h=v(0,u,i),x=v(d,u,i);if(f.quad(h,x,v(d,0,c),v(0,0,c)),o){const y=k=>.205-.015*Math.cos(k*Math.PI/4);for(let k=0;k<120;k++){const z=d*k/120,S=d*(k+1)/120;f.quadUV(v(z,u,i-y(k)),v(S,u,i-y(k+1)),v(S,u,i),v(z,u,i),[z,-y(k)],[S,-y(k+1)],[S,0],[z,0])}}else f.quad(v(0,u,i-.22),v(d,u,i-.22),x,h);g(t.painted,0,d,-.018,.065,c-.055,c+.028),g(t.painted,0,d,u-.072,u+.008,i-.04,i+.02);for(const b of[.06,d-.06])g(t.ironB,b-.014,b+.014,-.01,.046,i-.04,c),g(t.ironB,b-.014,b+.014,.045,u-.06,i-.035,i-.008);return f}function Nh(t,o,e,n,r,s,a,d){for(const f of[e,n-.05])o(d,f,f+.05,a,a+.035,r,s);for(const f of[r,s-.06])o(d,e+.05,n-.05,a,a+.035,f,f+.06);const l=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,m=e+.046,g=n-.046,u=(f,v,h)=>[t.p[0]+f*t.d[0]+(a+v)*t.n[0],h,t.p[1]+f*t.d[1]+(a+v)*t.n[1]],c=Math.round((s-r-.12)/.055),i=(s-r-.12)/c;for(let f=0;f<c;f++){const v=r+.06+f*i,h=[[.033,v],[.011,v+i],[.002,v+i],[.024,v]];for(let x=0;x<4;x++){const[b,y]=h[x],[k,z]=h[(x+1)%4],S=l?m:g,p=l?g:m;d.quad(u(S,b,y),u(p,b,y),u(p,k,z),u(S,k,z))}}}function y4(t,o,e){const[n,r]=mo.awnings.find(m=>m.id==="np-awning-grey").wall,s=((n[0]+r[0])*.5-o.p[0])*o.d[0]+((n[1]+r[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-r[0],n[1]-r[1])*.3,d=Yn,l=d+2.21;e(t.glass,s-a,s+a,-.01,.012,d,l),e(t.timberDark,s-.028,s+.028,.008,.052,d,l),e(t.timberDark,s-a,s+a,.008,.05,d,d+.095),e(t.timberDark,s-a,s+a,.008,.05,l-.074,l),e(t.painted,s-a-.08,s+a+.08,-.008,.135,d,d+.031),e(t.painted,s-a-.08,s+a+.08,-.008,.118,l,l+.093);for(const m of[-1,1]){const g=s+m*a;e(t.timberDark,g-.04,g+.04,-.008,.077,d+.03,l);const u=g-m*.05;e(t.timber,u-.012,u+.012,.01,.038,d+.095,l-.074),e(t.timberDark,u-.009,u+.009,.037,.048,d+.095,l-.074);const c=g+m*.23;e(t.timberDark,c-.184,c+.184,-.008,.023,d+.05,l-.02),Nh(o,e,c-.184,c+.184,d+.05,l-.02,.022,t.timber);for(const i of[d+.26,l-.26])e(t.ironB,g-.054,g+.054,.036,.086,i,i+.047)}}function M4(t,o,e,n,r){const s=a=>{const d=a.map(([i,f,v])=>{const h=(x,b)=>[o.p[0]+o.d[0]*(e+x)+o.n[0]*b,i,o.p[1]+o.d[1]*(e+x)+o.n[1]*b];return[h(f,v),h(-f,v),h(-f,-.008),h(f,-.008)]}),l=t.painted,[m,g,u,c]=d[0];l.quad(c,u,g,m);for(let i=1;i<d.length;i++){const f=d[i-1],v=d[i];for(let h=0;h<3;h++)l.quad(f[h],f[h+1],v[h+1],v[h])}l.quad(...d[d.length-1])};s([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),s([[r+.17,.59,.108],[r+.29,.59,.108],[r+.34,.71,.285],[r+.39,.71,.285],[r+.42,.6,.165],[r+.6,.43,.085]])}function k4(t,o,e,n){const r=Do(o),s=o.len;if(s<1.4)return;const a=(o.p[0]+o.q[0])/2,d=(o.p[1]+o.q[1])/2,l=h4.some(({box:[c,i,f,v],facing:h})=>a>=c&&a<=f&&d>=i&&d<=v&&h[0]*o.n[0]+h[1]*o.n[1]>.5),m=Math.max(1,Math.floor((s-.6)/2.5)),g=s/m,u=o.H>4.5;for(let c=0;c<m;c++){const i=g*(c+.5),f=Ri(o),v=c===0&&f?3.62:3.4,h=f4(o),x=o.kind==="pool"&&Sc(o),b=f&&c===0||h||x?ts([...Object.values(t).map(z=>z.idx),K0]):void 0,y=e();if(y<.42?(ps(t,r,i,.95,.85,1.95),e()<.6&&(Ao(t,r,i-.46,i-.01,.86,1.94,.008),Ao(t,r,i+.01,i+.46,.86,1.94,.008)),cc(t,r,i,.95,.85,1.95,.26),e()<.5&&Wh(t,r,i+.85,.32)):y<.62?o4(t,r,i,e()<.5?1:1.4,e):y<.78&&(ps(t,r,i,.6,1.25,1.85),cc(t,r,i,.6,1.25,1.85,.12)),o.kind==="pool"&&y<.78&&e()<.6&&!l&&!h){const z=Math.min(1,g*.42);Qu(t,o,i-z,i+z,2.45,1.15)}b&&(b(),x?v4(t,o,r,i):h?p4(t,o,r):y4(t,o,r));const k=f||h?ts([...Object.values(t).map(z=>z.idx),K0]):void 0;if(u&&o.kind==="pool"&&e()<.5)l?ps(t,r,i,.85,v,5.45):t4(t,o,i,3.3,Math.min(1.9,g*.8));else if(u){const z=e();if(z<.55){ps(t,r,i,.9,3.55,4.85);const S=y2(e)*1.3+.15,p=y2(e)*1.3+.15;b2(t,o,i-.58,.46,3.55,4.85,Math.PI-S,1),b2(t,o,i+.58,.46,3.55,4.85,p,1)}else z<.75?l?ps(t,r,i,.85,v,5.45):c4(t,r,i,3.3):z<.85&&(ps(t,r,i,.9,3.55,4.85),Ao(t,r,i-.46,i-.01,3.56,4.84,.06),Ao(t,r,i+.01,i+.46,3.56,4.84,.06))}if(k==null||k(),u&&f&&c!==1){const z=c===0?s*39/355:.75,S=v+1.24;ps(t,r,i,z*2,v,S);for(const p of[-1,1])if(c===0){for(const P of[0,1]){const A=i+p*(P*z/2+.006),G=i+p*((P+1)*z/2-.006);Nh(o,r,Math.min(A,G),Math.max(A,G),v+.012,S-.005,.026,t.timberDark)}const M=i+p*z;r(t.timberDark,Math.min(i,M),Math.max(i,M),.056,.071,v+.58,v+.64)}else{const M=i+p*(z+.12),P=M+p*.32;r(t.timberDark,Math.min(M,P),Math.max(M,P),-.005,.012,v,S),Ao(t,r,Math.min(M,P),Math.max(M,P),v,S,.012,t.timberDark)}c===2&&M4(t,o,i,v,S)}u&&o.kind==="pool"&&w4(t,o,r,i),c%3===1&&e()<.7&&i4(t,r,Math.min(s-.3,i+g*.5),2.25,n,o)}s>3&&e()<.75&&Li(t,r,.25,o.H),s>7&&e()<.5&&Li(t,r,s-.25,o.H)}function y2(t){return t()}function Fi(t,o){const e=Do(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function m1(t,o,e=1){const r=Math.max(.7,Math.min(2.2,e)),s=(.55+r)*.4,a=o.H-.06,d=(f,v)=>[o.p[0]+o.d[0]*f+o.n[0]*v,o.p[1]+o.d[1]*f+o.n[1]*v],l=d(-.05,.55),m=d(o.len+.05,.55),g=d(o.len+.05,-r),u=d(-.05,-r),c=Math.hypot(.55+r,s);t.roof.quadUV([l[0],a,l[1]],[m[0],a,m[1]],[g[0],a+s,g[1]],[u[0],a+s,u[1]],[0,0],[o.len+.1,0],[o.len+.1,c],[0,c]),t.soffit.quad([m[0],a-.05,m[1]],[l[0],a-.05,l[1]],[u[0],a+s-.05,u[1]],[g[0],a+s-.05,g[1]]),t.soffit.quad([l[0],a-.05,l[1]],[m[0],a-.05,m[1]],[g[0],a+s-.05,g[1]],[u[0],a+s-.05,u[1]]);const i=Do(o);for(let f=.18;f<o.len-.1;f+=.5)i(t.timberDark,f-.04,f+.04,0,.55-.12,a-.13,a-.05);i(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),i(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[f,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let h=.1;h<0;h+=.21){const x=new Lo(.036,.04,.05,12,1,!1);x.rotateX(Math.PI/2),x.rotateY(Math.atan2(o.n[0],o.n[1])),x.translate(f+o.d[0]*h-o.n[0]*.028,a+.018,v+o.d[1]*h-o.n[1]*.028),Fa.push(x)}}i(t.stucco,-.05,o.len+.05,-r-.14,-r+.02,o.H-.1,a+s),i(t.terra,-.06,o.len+.06,-r-.12,-r+.1,a+s-.02,a+s+.07),i(t.terra,-.06,o.len+.06,-r-.08,-r+.06,a+s+.07,a+s+.12);for(const f of[-.05,o.len+.05]){const v=d(f,.55),h=d(f,-r);t.stucco.quad([v[0],a-.05,v[1]],[h[0],a-.05,h[1]],[h[0],a+s-.03,h[1]],[v[0],a-.03,v[1]]),t.stucco.quad([v[0],a-.03,v[1]],[h[0],a+s-.03,h[1]],[h[0],a-.05,h[1]],[v[0],a-.05,v[1]])}}function n0(t,o,e,n,r,s,a,d){const[l,m]=pt(o,(e+n)/2,(r+s)/2);t.obox(l,m,o.ax,o.az,n-e,s-r,a,d)}function z4(t){const e=new Ke,n=new Io;n.name="architecture";const r=new Ke,s={stucco:new Ke,painted:new Ke,glass:new Ke,timber:new Ke,timberDark:new Ke,ironG:new Ke,ironB:new Ke,terra:new Ke,eaveClay:new Ke,roof:new Ke,lantern:new Ke,ceramic:new Ke,rubber:new Ke,soffit:new Ke,pane:new Ke,awning:new Ke,shutterG:new Ke,coir:new Ke,hose:new Ke},a=[],d=[],l=[],m=[],g=a0(O0.origin,O0.along),u=[];K0=[],Fa=[];const c=Ku();for(const et of I3)c.push([$o(et)]);c.push([$o(Au)]);const i=xn.filter(et=>!et.passage||et.passage==="Calle Elena covered walkway").map(et=>[$o(et.ring),...et.holes.map($o)]);let f=[];try{f=wi.difference(wi.union(i[0],...i.slice(1)),...c)}catch(et){console.warn("pilot: clipping failed",et),f=i.map(St=>St)}const v=(et,St)=>{for(const ut of xn)if(R0(et,St,ut.ring)){const Et=dn(ut.id)/4294967296;return ut.floors>=2?5.75+Et*.5:ut.floors===1?3.15+Et*.3:2.6}return 5.9};for(const et of f){const St=et[0];if(Math.abs(Vo(St))<1.5)continue;let ut=0,Et=0;for(const oe of St)ut+=oe[0],Et+=oe[1];ut/=St.length,Et/=St.length;let Ct=v(ut,Et);if(!R0(ut,Et,St)){const oe=St[0],fe=St[1];Ct=v((oe[0]+fe[0])/2+.01,(oe[1]+fe[1])/2+.01)}s.stucco.seed=dn(String(ut.toFixed(1)))%997/997;const Lt=Ut(dn(ut.toFixed(1)+"/"+Et.toFixed(1)))()<.62,Bt=et.map((oe,fe)=>{const ie=oe.slice(0,-1),$e=Vo(ie);return(fe===0?$e>0:$e<0)?ie:ie.slice().reverse()}),Ot=Bt[0],ne=Ot.findIndex(oe=>ic(oe,Dr[0])),re=ne>=0&&[...ga,Dr[3]].every((oe,fe)=>ic(oe,Ot[(ne+fe)%Ot.length]));re&&m4(s,Ct);for(const oe of Bt)for(let fe=0;fe<oe.length;fe++){const ie=re&&oe===Ot&&(fe-ne+oe.length)%oe.length<ga.length,$e=ie?Ch:Ct,Me=oe[fe],Kt=oe[(fe+1)%oe.length],We=Kt[0]-Me[0],t0=Kt[1]-Me[1],Je=Math.hypot(We,t0);if(Je<.05)continue;const v0=[We/Je,t0/Je],ae=[v0[1],-v0[0]],[ve,Ee]=me(bo,(Me[0]+Kt[0])/2,(Me[1]+Kt[1])/2),ke=ve>-2&&ve<32&&Math.abs(Ee)<12?r:s.stucco,Le=Lh(Me,Kt),Ge=gu(Me,Kt,Ct),Te=jh(Me,Kt),Ce=Iu(Me,Kt);Ce?_u(s,{p:Me,d:v0,n:ae,len:Je,H:Ct},Ce,d):Le?s4(s,{p:Me,d:v0,n:ae,len:Je,H:Ct},Le==="loggia"):!Ge&&Te!=="traced"&&ke.quad([Kt[0],-.02,Kt[1]],[Me[0],-.02,Me[1]],[Me[0],$e,Me[1]],[Kt[0],$e,Kt[1]],0,-.02);const Ue=(Me[0]+Kt[0])/2+ae[0]*.5,Fe=(Me[1]+Kt[1])/2+ae[1]*.5;if(_3(Ue,Fe))continue;let mt="back";for(const ze of ms)yn(ze,Ue,Fe).d<ze.front+.6&&(mt="lane");Ue>g0.x0&&Ue<g0.x1&&Fe>g0.z0&&Fe<g0.z1&&(mt="pool");{const ze=Fe>68?Ei:Gi,e0=ze[0]-Ue,h0=ze[1]-Fe,u0=Math.hypot(e0,h0);mt==="back"&&u0<30&&(e0*ae[0]+h0*ae[1])/u0>.55&&Je>2.5&&(mt="pool")}const Jt=os(Uo[0],Ue,Fe,.6)||os(Uo[1],Ue,Fe,.8)||os(Uo[3],Ue,Fe,.8);Jt&&(mt="back");const Ye=c3(Ue,Fe)||Ge||Te==="traced"?ts([...Object.values(s).map(ze=>ze.idx),K0,Fa,d]):void 0,xe={p:Me,q:Kt,d:v0,n:ae,len:Je,H:Ct,kind:mt};let De=.2;{const ze=(Me[0]+Kt[0])/2,e0=(Me[1]+Kt[1])/2;for(;De<8&&R0(ze-ae[0]*De,e0-ae[1]*De,St);)De+=.2}if(mt==="back"&&!Jt&&oe===Bt[0]&&Je>2.4){const ze=(Me[0]+Kt[0])/2+ae[0]*1.6,e0=(Me[1]+Kt[1])/2+ae[1]*1.6;let u0=ze>k1.x0-12&&ze<k1.x1+12&&e0>k1.z0-12&&e0<k1.z1+12&&!x2(f,ze,e0);for(const b0 of Uo)os(b0,ze,e0,.6)&&(u0=!1);u0&&a4(s,xe,Ut(dn("b"+Me[0].toFixed(2)+","+Me[1].toFixed(2))))}if(d4(xe))x4(s,xe),l.push({p:Me,q:Kt,n:ae,top:Math.min(Ct,3.2)});else if(mt==="lane"||mt==="pool"){const ze=Ut(dn(Me[0].toFixed(2)+","+Me[1].toFixed(2))),e0=Ce||mi(xe)?ts([...Object.values(s).map(h0=>h0.idx),K0,d]):void 0;k4(s,xe,ze,d),e0==null||e0(),mi(xe)&&(ps(s,Do(xe),xe.len/2,1.7,Yn,Yn+2.19),g4(s,xe)),ze()<.35&&Je>2&&l.push({p:Me,q:Kt,n:ae,top:Math.min(Ct,3.2),hidden:!!Ce,shadeHost:Ri(xe)})}ie||oe!==Bt[0]||(Te||mi(xe)||Ri(xe)||u4(xe)||Sc(xe)?Fi(s,xe):Lt||mt==="lane"||mt==="pool"?Je>.8&&m1(s,xe,De/2-.05):Le==="loggia"?n4(s,xe):Je>.3&&Fi(s,xe)),Ye==null||Ye()}if(Lt&&Math.abs(Vo(St))>28&&R0(ut,Et,St)){const oe=Ut(dn("ch"+ut.toFixed(1))),fe=ut+(oe()-.5)*1.5,ie=Et+(oe()-.5)*1.5;R0(fe,ie,St)&&r4(s,fe,ie,Ct-.1,1.7+oe()*.5)}try{const oe=re?Dr.slice(0,3).concat([...Ot.slice(ne),...Ot.slice(0,ne)].slice(ga.length)):Ot;s.painted.horizontal(oe,Ct,!0,void 0,Bt.slice(1))}catch{}}const h=Pe,x=6.15,b=fs;s.painted.horizontal(E0(h,0,b,-r0-.26,r0+.26),vn,!1),n0(s.stucco,h,0,b,-r0-.3,r0+.3,vn,x);const{risers:y,rampLength:k,rampAcross:z}=no.level,S=(et,St,ut,Et)=>{const Ct=E0(h,et,St,ut,Et);for(let Lt=0;Lt<4;Lt++){const[Bt,Ot]=Ct[Lt],[ne,re]=Ct[(Lt+1)%4];s.terra.quad([Bt,0,Ot],[Bt,He,Ot],[ne,He,re],[ne,0,re])}s.terra.horizontal(Ct,0,!1)};S(y[2]+.04,b,-r0,z[0]),S(no.level.rampLength,b,z[0],r0),S(Q0.a0,Q0.a1,-Q0.hw,Q0.hw);const p=He/y.length;for(let et=0;et<2;et++){const St=y[et];n0(s.painted,h,St,y[et+1],-r0,z[0],0,(et+1)*p-.03),n0(s.terra,h,St+.04,y[et+1],-r0,z[0],(et+1)*p-.03,(et+1)*p),n0(s.painted,h,St,St+.04,-r0,z[0],(et+1)*p-.03,(et+1)*p+.004)}n0(s.painted,h,y[2],y[2]+.04,-r0,z[0],0,He+.004);{const et=z[0],St=r0,ut=pt(h,0,et),Et=pt(h,0,St),Ct=pt(h,k,et),Lt=pt(h,k,St);s.rubber.quad([ut[0],.005,ut[1]],[Et[0],.005,Et[1]],[Lt[0],He,Lt[1]],[Ct[0],He,Ct[1]]),s.painted.quad([ut[0],0,ut[1]],[Ct[0],0,Ct[1]],[Ct[0],He,Ct[1]],[ut[0],.005,ut[1]])}const M=new Set,P=[];P.push(na(h,-.3,r0+.3,0,x,r0-.05,1.72,.3)),P.push(na(h,b-.3,r0+.3,He-.01,x,1.15,He+1.42,.32));for(const[et,St]of[[b-.36,b-.3],[b+.02,b+.08]])for(const ut of[-1,1]){const Et=ut<0?-r0:1.15,Ct=ut<0?-1.15:r0;n0(s.painted,h,et,St,Et,Ct,He+1.37,He+1.45),s.painted.horizontal(E0(h,et,St,Et,Ct),He+1.37,!1)}for(const et of[-1,1])n0(s.painted,h,b-.36,b+.08,et*1.15-.04,et*1.15+.04,He+1.37,He+1.45);for(const et of[-1,1])n0(s.painted,h,-.36,-.28,et*(r0-.05),et*(r0+.3),1.67,1.75);const A=Q0;n0(s.stucco,h,A.a0,A.a1+.3,-A.hw-.3,-A.hw,0,3.4);const G=(et,St,ut,Et,Ct,Lt,Bt)=>{const Ot=Ct>0?Math.min(ut,A.a1-.205):ut;n0(et,h,St,Ot,A.hw-Ct,A.hw-Et,Lt,Bt),Lt>0&&et.horizontal(E0(h,St,Ot,A.hw-Ct,A.hw-Et),Lt,!1)},T=.165;G(s.stucco,A.a0,A.a1+.3,-.3,-T,0,3.4);let _=A.a0;for(const[et,St,ut,Et]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Ct=et-St,Lt=et+St;G(s.stucco,_,Ct,-T,0,0,3.4),G(s.terra,Ct,Lt,-T,0,0,He+.04);const Bt=new hn;Bt.moveTo(-St,ut),Bt.quadraticCurveTo(0,ut+2*Et,St,ut),Bt.lineTo(St,3.4),Bt.lineTo(-St,3.4),Bt.closePath();const Ot=new En(Bt,{depth:T,bevelEnabled:!1,curveSegments:16}),[ne,re]=pt(h,et,A.hw);Ot.applyMatrix4(new X0().makeBasis(new it(h.ax,0,h.az),new it(0,1,0),new it(h.cx,0,h.cz)).setPosition(ne,0,re)),P.push(Ot);for(let oe=0;oe<8;oe++){const fe=1.38+.084*oe;G(s.ceramic,et-.04,et+.04,-T,-T+.012,fe,fe+.081)}_=Lt}G(s.painted,11.4,12.16,0,.07,2.52,2.63),G(s.painted,11.36,12.17,0,.1,2.63,2.68),G(s.stucco,_,12.33,-T,0,0,3.4),G(s.stucco,12.71,A.a1+.3,-T,0,0,3.4),G(s.stucco,12.33,12.71,-T,0,0,.82),G(s.stucco,12.33,12.71,-T,0,2.46,3.4),G(s.timberDark,12.33,12.71,-T,-.12,.82,2.46),cc(s,G,12.52,.38,.85,2.43,.095,!0);const I=w1.opening/2+w1.pierWidth/2,E=.075,D=I-w1.pierWidth/2,R=(D+E)/2,j=He+2,q=j-He-.06,C=q/2,F=A.a1;for(const et of[-I,0,I]){const St=et===0?E:w1.pierWidth/2;n0(s.painted,h,F-.13,F+.13,et-St,et+St,He,j),n0(s.painted,h,F-.17,F+.17,et-St-.04,et+St+.04,j-.055,j)}const N=(et,St,ut,Et,Ct,Lt,Bt=h)=>{const Ot=ne=>{const re=Math.abs(ne),oe=re<Et?re/Et:1+(re-Et)/(ut-Et);return Ct+Lt*(.74-.26*Math.cos(oe*Math.PI))};for(const ne of[!1,!0]){const re=new hn,oe=ne?.36:.28;re.moveTo(-ut,ne?Ot(-ut)-.044:Ct);for(let Me=1;Me<=24;Me++){const Kt=ut*(Me/12-1);re.lineTo(Kt,ne?Ot(Kt)-.044:Ct)}for(let Me=24;Me>=0;Me--){const Kt=ut*(Me/12-1);re.lineTo(Kt,Ot(Kt)-(ne?0:.044))}re.closePath();const fe=new En(re,{depth:oe,bevelEnabled:!1}),[ie,$e]=pt(Bt,et-oe/2,St);fe.applyMatrix4(new X0().makeBasis(new it(-Bt.cx,0,-Bt.cz),new it(0,1,0),new it(Bt.ax,0,Bt.az)).setPosition(ie,0,$e)),P.push(fe)}};N(F,0,A.hw,R,j,.16);for(const et of[-1,1]){const St=et*R,ut=(D-E)/2,Et=St-.0425,Ct=St+.0425,Lt=j+.014;n0(s.ironB,h,F-.151,F-.138,Et,Ct,Lt,Lt+.08),s.ironB.horizontal(E0(h,F-.151,F-.138,Et,Ct),Lt,!1);const Bt=(re,oe,fe,ie)=>n0(s.ironB,h,F-oe,F+oe,St+re-oe,St+re+oe,He+fe,He+ie);for(const re of[-1,1]){Bt(re*(ut-.02),.019,.05,q);const oe=re*(ut-.02)*.63;Bt(oe,.011,.05,C-.042),Bt(oe,.011,C+.042,q);const[fe,ie]=pt(h,F,St+oe),$e=new un(.045,.01,6,16);$e.rotateY(Math.atan2(-h.cz,h.cx)).translate(fe,He+C,ie),K0.push($e),Bt(re*(ut-.02)*.31,.009,.05,q);for(const Me of[-1,1]){const Kt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([We,t0])=>{const[Je,v0]=pt(h,F,St+re*We);return new it(Je,He+C+Me*t0,v0)});K0.push(new Mn(new Js(Kt),14,.007,5,!1))}}Bt(0,.01,.05,q);const Ot=St+et*(ut-.02),ne=St-et*(ut-.055);n0(s.ironB,h,F-.041,F+.029,ne-.05,ne+.05,He+C-.15,He+C+.025);for(const re of[.17,q-.405]){n0(s.ironB,h,F-.031,F+.031,Ot-.049,Ot+.049,He+re,He+re+.045);const[oe,fe]=pt(h,F-.028,Ot);K0.push(Is([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],oe,He+re-.02,fe,10))}for(const re of[.05,q-.045])n0(s.ironB,h,F-.034,F+.034,St-ut,St+ut,He+re,He+re+.045)}const $=zo,V=He+2.25;for(const et of[-1,1]){const St=(Ct,Lt,Bt,Ot,ne,re,oe)=>n0(Ct,h,Lt,Bt,et>0?Ot:-ne,et>0?ne:-Ot,re,oe);St(s.stucco,$.a0,$.a1+.3,$.hw,$.hw+.3,0,V),St(s.painted,$.a0,$.a1+.3,$.hw-.04,$.hw+.34,V,V+.07),St(s.painted,$.a0+.3,$.a1-.3,$.path,$.path+.1,He,He+.16);const ut=pt(h,et>0?$.a0+.4:$.a1-.4,et*$.hw),Et=pt(h,et>0?$.a1-.4:$.a0+.4,et*$.hw);l.push({p:ut,q:Et,n:[-h.cx*et,-h.cz*et],top:V+.05});for(let Ct=$.a0+.6;Ct<$.a1-.4;Ct+=.6){const[Lt,Bt]=pt(h,Ct,et*($.path+$.hw)/2+et*.05);m.push({x:Lt,z:Bt,nx:h.cx*et,nz:h.cz*et,width:$.hw-$.path-.12,lane:"garden",s:Ct})}}for(const et of[-1,1]){const St=(Ct,Lt,Bt,Ot,ne,re,oe)=>n0(Ct,h,Lt,Bt,et>0?Ot:-ne,et>0?ne:-Ot,re,oe);St(s.stucco,A.a0,A.a1+.3,A.hw,A.hw+.3,3.4,6.14),St(s.painted,A.a0,A.a1+.32,A.hw-.025,A.hw+.32,6.14,6.22),St(s.stucco,A.a1+.1,A.a1+.3,A.hw+.3,$.hw,0,6.14),St(s.painted,A.a1+.08,A.a1+.32,A.hw+.32,$.hw,6.14,6.22),St(s.stucco,$.a0,$.a1+.3,$.hw,$.hw+.3,V+.07,6.14),St(s.painted,$.a0,$.a1+.3,$.hw-.025,$.hw+.32,6.14,6.22);const ut=A.a1-(et>0?.98:1.38),Et=et>0?3.63:3.82;St(s.timberDark,ut-.44,ut+.44,A.hw-.055,A.hw,Et,5.25);for(let Ct=0;Ct<2;Ct++){const Lt=ut-.395+.405*Ct;St(s.shutterG,Lt,Lt+.385,A.hw-.071,A.hw-.055,Et+.04,5.21)}St(s.terra,ut-.5,ut+.5,A.hw-.2,A.hw,Et-.065,Et),s.painted.horizontal(E0(h,ut-.5,ut+.5,et*A.hw,et*(A.hw-.2)),Et-.065,!1);for(let Ct=-4;Ct<=4;Ct++)St(s.ironB,ut+Ct*.11-.009,ut+Ct*.11+.009,A.hw-.168,A.hw-.15,Et,Et+.88);St(s.ironB,ut-.46,ut+.46,A.hw-.18,A.hw-.14,Et+.88,Et+.915);for(const Ct of[ut-.46,ut+.44])St(s.ironB,Ct,Ct+.02,A.hw-.14,A.hw,Et+.88,Et+.915)}{const ut=(Et,Ct,Lt,Bt,Ot,ne)=>n0(Et,h,27.85-Bt,27.85+Bt,-.52+Ct,-.52+Lt,Ot,ne);for(const Et of[-1,1]){const Ct=Et*.575;ut(s.painted,Math.min(.99*Et,1.54*Et),Math.max(.99*Et,1.54*Et),.14,0,2.56);for(let Lt=-3;Lt<=3;Lt++){const Bt=Ct+Lt*.135;ut(s.ironB,Bt-.013,Bt+.013,.017,.04,2.3)}for(const Lt of[.04,2.26])ut(s.ironB,Ct-.415,Ct+.415,.021,Lt,Lt+.04);if(Et<0)for(let Lt=0;Lt<6;Lt++){const Bt=Ct-.405+Lt*.135;n0(s.timber,h,27.85+.028,27.85+.075,-.52+Bt,-.52+Bt+.133,0,2.3)}}ut(s.painted,-.16,.16,.14,0,2.3),ut(s.painted,-.99,.99,.14,2.3,2.56),N(27.85,-.52,1.27,.575,2.56,.16),n0(s.painted,h,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),n0(s.stucco,h,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const Y=xn.find(et=>et.id==="6265201UF1366N_part2");if(Y){const[et,St]=[...Y.ring].sort((Me,Kt)=>me(h,...Me)[0]-me(h,...Kt)[0]).slice(0,2).sort((Me,Kt)=>me(h,...Me)[1]-me(h,...Kt)[1]),ut=St[0]-et[0],Et=St[1]-et[1],Ct=Math.hypot(ut,Et),Lt=Ct/2,Bt=a0([(et[0]+St[0])/2,(et[1]+St[1])/2],[Et,-ut]),Ot=(Me,Kt,We,t0,Je,v0,ae)=>n0(Me,Bt,Kt,We,t0,Je,v0,ae),ne=2.17,re=1.08,oe=4.22,fe=5.7,ie=6.06,$e=2.2;P.push(na(Bt,0,Lt,0,oe,re,ne,.32)),Ot(s.stucco,.32,$e,-Lt,Lt,ne+re,ie),s.soffit.horizontal(E0(Bt,.32,$e,-re,re),ne+re,!1),Ot(s.painted,0,.32,-Lt,Lt,fe,ie),Ot(s.painted,-.035,.32,-.083,.083,oe,fe),Ot(s.painted,-.055,0,-Lt,Lt,fe,fe+.07),Ot(s.painted,-.052,0,-Lt,Lt,oe-.1,oe),Ot(s.ironB,-.065,0,-.054,.054,3.55,3.92),Ot(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Ot(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Ot(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Ot(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const Me of[-.092,.092])Ot(s.ironB,-.353,-.329,Me-.012,Me+.012,3.51,3.83);for(const Me of[-1,1]){const Kt=(We,t0,Je,v0,ae,ve,Ee)=>Ot(We,t0,Je,Me>0?v0:-ae,Me>0?ae:-v0,ve,Ee);Kt(s.stucco,.32,$e,re,Lt,0,ne+re),Kt(s.painted,0,.32,Lt-.16,Lt,oe,fe),Kt(s.timberDark,.12,.32,.083,Lt-.16,oe,fe);for(let We=0;We<3;We++){const t0=(Lt-.3)/3,Je=.12+We*t0;if(We===2){Kt(s.timberDark,.065,.12,Je,Je+t0-.035,oe+.06,fe-.065);for(let v0=0;v0<18;v0++){const ae=oe+.092+.074*v0;Kt(s.timber,.043,.065,Je+.023,Je+t0-.058,ae,ae+.042)}}else Kt(s.glass,.1,.12,Je,Je+t0-.035,oe+.06,fe-.065);We<2&&Kt(s.timberDark,.085,.1,Je,Je+t0-.035,oe+.67,oe+.703)}}for(const Me of[-1,1]){const Kt=Me<0?-Lt+.16:.083,We=Me<0?-.083:Lt-.16;Ot(s.painted,-.075,.12,Kt,We,oe,oe+.045),s.painted.horizontal(E0(Bt,-.075,0,Kt,We),oe,!1)}for(let Me=0;Me<16;Me++){const[Kt,We]=pt(Bt,-.589,(Me-7.5)*Ct/16),t0=new un(.074,.012,5,9,Math.PI);t0.rotateY(Math.atan2(-Bt.cz,Bt.cx)).translate(Kt,ie-.081,We),Fa.push(t0)}m1(s,{p:St,d:[-Bt.cx,-Bt.cz],n:[-Bt.ax,-Bt.az],len:Ct,H:ie},1.7)}n0(s.painted,h,$.a1-.032,$.a1+.232,-1.7,$.hw,V,V+.055),S($.a0,$.a1+.3,-1.7,$.hw),n0(s.painted,h,$.a1,$.a1+.2,-1.7,$.hw,He,V),l.push({p:pt(h,A.a0+.2,A.hw),q:pt(h,A.a1-.2,A.hw),n:[-h.cx,-h.cz],top:3.4}),l.push({p:pt(h,A.a1-.2,-A.hw),q:pt(h,A.a0+.2,-A.hw),n:[h.cx,h.cz],top:3.4});const H=[],dt=[],yt=new Ke,qt=new Ke,Pt=(et,St,ut,Et)=>{const[Ct,Lt]=pt(h,et,St),Bt=new it(-Math.sign(St)*h.cx,0,-Math.sign(St)*h.cz),Ot=new _s().setFromUnitVectors(new it(0,1,0),Bt),ne=Is([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);H.push(ne.applyQuaternion(Ot).translate(Ct,He+ut,Lt)),H.push(new da(Et,14,10).translate(Ct+.045*Bt.x,He+ut,Lt+.045*Bt.z))};for(const{side:et,along:St,width:ut,height:Et,bays:Ct}of r1){const Lt=(ie,$e,Me,Kt,We,t0,Je)=>n0(ie,h,$e,Me,et*r0-Math.max(et*Kt,et*We),et*r0-Math.min(et*Kt,et*We),He+t0,He+Je),Bt=St-ut/2,Ot=St+ut/2,ne=6.55,re=ka/2,oe=Ct[0]-re,fe=Ct[1]+re;for(const[ie,$e]of[[0,oe],[Ct[0]+re,Bt-.1],[Ot+.1,Ct[1]-re],[fe,ne-.44],[ne+.44,b]])Lt(s.painted,ie,$e,-U1-.06,0,-He,2.65);Lt(yt,oe,fe,-.025,.016,-.04,Ps),Lt(s.painted,Bt-.1,Ot+.1,-.3,0,Et+.08,2.65),s.painted.horizontal(E0(h,Bt-.1,Ot+.1,et*r0,et*(r0+.27)),He+Et+.08,!1),Lt(s.terra,Bt-.1,Ot+.1,-.26,-.025,0,Ps);for(const ie of Ct){const $e=ie-re,Me=ie+re,Kt=U1,We=Ps;Lt(s.terra,$e,Me,-Kt-.04,-.025,0,We);const t0=new hn;t0.moveTo(-re,2.1),t0.quadraticCurveTo(0,2.32,re,2.1),t0.lineTo(re,2.65),t0.lineTo(-re,2.65),t0.closePath();const Je=new En(t0,{depth:Kt+.05,bevelEnabled:!1,curveSegments:18}),[v0,ae]=pt(h,ie,et*r0+Math.min(et,0)*(Kt+.05));Je.applyMatrix4(new X0().makeBasis(new it(h.ax,0,h.az),new it(0,1,0),new it(h.cx,0,h.cz)).setPosition(v0,He,ae));const ve=new c0(Je,t.painted);ve.castShadow=ve.receiveShadow=!0,n.add(ve);const Ee=et>0&&ie===Ct[1],ke=Ee?s.timberDark:s.timber,Le=(Ge,Te,Ce,Ue,Fe,mt,Jt)=>Lt(Ge,ie+Te,ie+Ce,Ue-Kt,Fe-Kt,We+mt,We+Jt);Le(s.timberDark,-re,re,-.07,-.015,0,2.14),Le(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Ge of[-1,1])Le(s.timberDark,Ge*.438-.023,Ge*.438+.023,-.016,.036,0,2.045),Le(ke,Ge*.373-.036,Ge*.373+.036,.007,.026,.02,1.98);for(const Ge of[.02,.82,1.9])Le(ke,-.34,.34,.007,.026,Ge,Ge+.08);for(let Ge=0;Ge<6;Ge++){const Te=-.33+Ge*.11,Ce=ke.seed;for(const[Ue,Fe]of[[.1,.82],[.9,1.9]])Ee&&(ke.seed=-(Fe-Ue)),Le(ke,Te,Te+.106,.008,.017,Ue,Fe);ke.seed=Ce}Le(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Ge of[-.11,0,.11]){const[Te,Ce]=pt(h,ie+Ge,et*(r0+Kt-.034));dt.push(new Lo(.011,.011,.36,10).translate(Te,He+We+1.36,Ce));for(const Jt of[1.19,1.53]){const[Ie,Ye]=pt(h,ie+Ge,et*(r0+Kt-.023));K0.push(new da(.017,10,6).translate(Ie,He+We+Jt,Ye))}const[Ue,Fe]=pt(h,ie,et*(r0+Kt-.051)),mt=new _s().setFromUnitVectors(new it(0,1,0),new it(h.ax,0,h.az));dt.push(new Lo(.01,.01,.36,10).applyQuaternion(mt).translate(Ue,He+We+1.36+Ge,Fe))}if(Pt(ie-.32,et*(r0+Kt-.025),We+.86,.03),Ee)Lt(s.terra,ie-.307,ie+.307,-.82,-.203,We,We+.004);else{Lt(s.painted,ie-.37,ie+.37,-.82,-.14,We,We+.004);const Ge=(Te,Ce)=>{const Ue=et*(r0+Ce);qt.horizontal(E0(h,Te-.035,Te+.035,Ue-.035,Ue+.035),He+We+.006,!0,(Fe,mt)=>{const[Jt,Ie]=me(h,Fe,mt);return[.5-et*(Jt-Te)/.07,.5+et*(Ie-Ue)/.07]})};for(let Te=0;Te<10;Te++)Ge(ie+(Te-4.5)*.073,.18);for(const Te of[-1,1])for(let Ce=1;Ce<=8;Ce++)Ge(ie+Te*.3285,.18+Ce*.073)}Lt(s.coir,ie-.29,ie+.29,-.81,-.22,We+.004,We+.019),Lt(s.painted,$e,$e+.022,-.46,-.38,1.16,1.25)}Lt(s.timberDark,Bt-.1,Ot+.1,-.25,-.19,Ps,Et+.08);for(const ie of[Bt-.1,Ot])Lt(s.timberDark,ie,ie+.1,-.19,-.135,Ps,Et),Lt(s.timber,ie+.016,ie+.084,-.135,-.128,Ps,Et);Lt(s.timberDark,Bt-.1,Ot+.1,-.19,-.135,Et,Et+.08),Lt(s.timber,Bt-.084,Ot+.084,-.135,-.128,Et,Et+.064);for(const ie of[Bt,St]){const $e=ie+ut/2;Lt(s.timberDark,ie+.004,$e-.004,-.19,-.16,Ps+.004,Et);for(const[Me,Kt]of[[.12,.79],[.9,Et-.1]]){const We=(Je,v0)=>{const ae=ie+.06+Je,ve=$e-.06-Je,Ee=Me+Je,ke=Kt-Je,Le=(Te,Ce)=>{const[Ue,Fe]=pt(h,Te,et*(r0+v0));return[Ue,He+Ce,Fe]},Ge=[Le(ae,Ee),Le(ve,Ee),Le(ve,ke),Le(ae,ke)];return et===1?Ge.reverse():Ge};let t0=We(0,.16);for(const[Je,v0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const ae=We(Je,v0);for(let ve=0;ve<4;++ve){const Ee=(ve+1)%4;(Je===.028||Je===.037?s.timber:s.timberDark).quad(t0[ve],t0[Ee],ae[Ee],ae[ve])}t0=ae}s.timber.quad(t0[0],t0[1],t0[2],t0[3],ie,Me)}}for(const ie of[-.042,.042])for(const $e of[.24,.85,1.81]){const[Me,Kt]=pt(h,St+ie,et*(r0+.154));H.push(Is([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],Me,He+$e-.03,Kt,10))}Pt(St+et*(ut/2-.042),et*(r0+.16),.85,.021),Lt(s.painted,ne-.44,ne+.44,-.3,0,0,.97),Lt(s.painted,ne-.44,ne+.44,-.3,0,2.08,2.65),s.painted.horizontal(E0(h,ne-.44,ne+.44,et*r0,et*(r0+.17)),He+2.08,!1),Lt(s.terra,ne-.46,ne+.46,-.25,.065,.96,1),s.terra.horizontal(E0(h,ne-.46,ne+.46,et*r0,et*(r0-.065)),He+.96,!1),Lt(s.timberDark,ne-.44,ne+.44,-.25,-.17,1,2.08),Ao(s,Lt,ne-.44,ne,1,2.08,-.16,s.timberDark),Ao(s,Lt,ne,ne+.44,1,2.08,-.16,s.timberDark),Lt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const ie of[5.575,5.876])Lt(s.painted,ie,ie+.029,0,.019,.17,.45);for(const ie of[.17,.422])Lt(s.painted,5.604,5.876,0,.019,ie,ie+.028);for(let ie=0;ie<10;ie++){const $e=.198+.0224*ie;Lt(s.painted,5.604,5.876,.004,.014,$e,$e+.019)}}const At=new c0(Xs(dt),t.ironGreen);At.name="elena-door-grilles",At.castShadow=At.receiveShadow=!0,n.add(At);const $t=new c0(Xs(H),t.brass);$t.name="elena-brass-knobs",n.add($t);const Nt=no.signs[0],[pe,Wt]=pt(h,Math.min(Nt.along,k-Nt.width/2-.05),r0);u.push({x:pe,z:Wt,y:He+Nt.up,nx:-h.cx,nz:-h.cz,text:Nt.text.join(" "),w:Nt.width});const ce=no.hatch;n0(s.painted,h,ce.along-ce.width/2,ce.along+ce.width/2,r0-.025,r0,ce.up-ce.height/2,ce.up+ce.height/2);const we=new Ke;ui(s,h,no.lantern.along,vn,we);const[te,Ht]=pt(h,no.lantern.along,0),Re=new c0(Is([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],te,vn-.386,Ht,16),t.ceramicWhite);Re.name="elena-unlit-globe",n.add(Re);{const et=pt(h,-.3,r0+.3),St=pt(h,-.3,-r0-.3),ut=St[0]-et[0],Et=St[1]-et[1],Ct=Math.hypot(ut,Et),Lt=[ut/Ct,Et/Ct];m1(s,{p:et,d:Lt,n:[Lt[1],-Lt[0]],len:Ct,H:x})}{const et=io.gateway,St=et.opening[1],ut=et.thickness/2,Et=new hn;Et.moveTo(-St-.16,0),Et.lineTo(-St,0);const Ct=et.archCrown+.033;Et.lineTo(-St,Ct),Et.lineTo(St,Ct),Et.lineTo(St,0),Et.lineTo(St+.16,0),Et.lineTo(St+.16,et.top-.13),Et.quadraticCurveTo(0,et.top+.13,-St-.16,et.top-.13);const Lt=new En(Et,{depth:et.thickness,bevelEnabled:!1,curveSegments:24});Lt.rotateY(Math.atan2(qe.ax,qe.az));const[Bt,Ot]=pt(qe,-ut,0);Lt.translate(Bt,0,Ot),M.add(Lt),P.push(Lt);const ne=(ae,ve,Ee,ke)=>{const Le=new hn,Ge=.145*(ae/.98)**2,Te=et.top-.005-Ge-Ee;Le.moveTo(-ae,Te),Le.quadraticCurveTo(0,Te+2*Ge,ae,Te),Le.lineTo(ae,Te+ke),Le.quadraticCurveTo(0,Te+ke+2*Ge,-ae,Te+ke);const Ce=new En(Le,{depth:2*ve,bevelEnabled:!1,curveSegments:24}),[Ue,Fe]=pt(qe,-ve,0);return Ce.rotateY(Math.atan2(qe.ax,qe.az)).translate(Ue,0,Fe)},re=Xs([ne(.98,.21,0,.085),ne(.94,.178,.059,.063)]);M.add(re),P.push(re),n0(s.ironB,qe,-.141,.01,-St,St,et.archCrown,Ct+.002),s.ironB.horizontal(E0(qe,-.141,.01,-St,St),et.archCrown,!1);const oe=s.ironB.seed;for(const[ae,ve,Ee,ke]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Le=ke/2,Ge=Le-Ee;n0(s.ironB,qe,ae-Le,ae+Le,ve-Le,ve+Le,-.004,.002),s.ironB.seed=-3170,n0(s.ironB,qe,ae-Ge,ae+Ge,ve-Ge,ve+Ge,.002,.004),s.ironB.seed=oe;for(const Te of[-1,1]){const Ce=ae+Te*(Ge-.045);n0(s.ironB,qe,Ce-.018,Ce+.018,ve-.006,ve+.006,.004,.005)}}n0(s.ironB,qe,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const ae of[-.39,-.164])n0(s.ironB,qe,-3.45,-3.19,ae,ae+.014,.002,.005);for(let ae=0;ae<9;ae++){const ve=-3.45+.03*ae;n0(s.ironB,qe,ve,ve+.02,-.376,-.164,.002,.005)}s.ironB.seed=oe;{const ae=St+.146,ve=ut+.005;n0(s.ceramic,qe,ut-.001,ve,ae-.11,ae+.11,1.575,1.935);const Ee=(ke,Le,Ge)=>{const[Te,Ce]=pt(qe,ve+.002,ae+.081),[Ue,Fe]=pt(qe,ve+.002,ae+.081-Le);s.glass.quad([Te,ke,Ce],[Ue,ke,Fe],[Ue,ke+Ge,Fe],[Te,ke+Ge,Ce])};Ee(1.892,.157,.014);for(const[ke,Le]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])Ee(ke,Le,.009),Ee(ke-.019,Le*.81,.008);Ee(1.611,.169,.009)}for(const ae of et.points){const ve=me(qe,ae[0],ae[1])[1],Ee=Math.sign(ve),ke=(De,ze,e0,h0,u0,b0,f0)=>n0(De,qe,ze,e0,Math.min(h0*Ee,u0*Ee),Math.max(h0*Ee,u0*Ee),b0,f0);ke(s.painted,-ut,ut,St+.16,Math.abs(ve),0,et.height),ke(s.painted,-ut-.025,ut+.025,St+.14,Math.abs(ve),1.99,2.06);for(const De of[-ut-.025,ut])s.painted.horizontal(E0(qe,De,De+.025,Ee*(St+.14),ve),1.99,!1);const Le=Ph(Ee),Ge=pt(qe,Le.a,Le.c),Te=a0(Ge,[Le.da*qe.ax+Le.dc*qe.cx,Le.da*qe.az+Le.dc*qe.cz]),Ce=(De,ze,e0,h0,u0)=>{n0(s.ironB,Te,De,ze,-e0,e0,h0,u0),s.ironB.horizontal(E0(Te,De,ze,-e0,e0),h0,!1)},Ue=.72/6,Fe=1.085;Ce(0,.75,.014,.045,.076),Ce(0,.75,.014,2.094,2.125);for(const De of[.015,.735])Ce(De-.014,De+.014,.015,.073,2.097);for(const De of[Fe-.335,Fe+.335])Ce(.026,.724,.009,De-.006,De+.006);for(let De=1;De<=5;De++){const ze=.015+Ue*De;if(De===1||De===5){Ce(ze-.007,ze+.007,.0055,.074,Fe-.041),Ce(ze-.007,ze+.007,.0055,Fe+.041,2.096);const[e0,h0]=pt(Te,ze,0);K0.push(new un(.041,.007,6,16).rotateY(-Math.atan2(Te.az,Te.ax)).translate(e0,Fe,h0))}else Ce(ze-.006,ze+.006,.005,.074,2.096)}for(const De of[-1,1])for(const ze of[-1,1]){const e0=h0=>{const u0=h0.map(([b0,f0])=>{const[M0,$0]=pt(Te,.375+De*b0,0);return new it(M0,Fe+ze*f0,$0)});K0.push(new Mn(new Js(u0),20,.0045,5,!1))};e0([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),e0([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const De of[-1,1])Ce(.363,.387,.009,Fe+De*.244-.017,Fe+De*.244+.017);ke(s.ironB,-.14,-.101,St-.026,St+.002,0,et.archCrown+.003);for(const De of[.23,1.54])ke(s.ironB,-.22,-.112,St-.037,St+.04,De,De+.07),s.ironB.horizontal(E0(qe,-.22,-.112,Ee*(St-.037),Ee*(St+.04)),De,!1);const[mt,Jt]=pt(qe,.16,Ee*1.01),[Ie,Ye]=pt(qe,.16,Ee*2.38);if(l.push({p:[mt,Jt],q:[Ie,Ye],n:[-qe.ax,-qe.az],top:2.42,base:1.65}),Ee<0){const De=io.walls.find(F0=>F0.id==="elena-north-patio-east"),ze=De.doors[0],{from:e0,to:h0}=io.lane,u0=a0([qe.ox,qe.oz],[h0[0]-e0[0],h0[1]-e0[1]]),b0=me(u0,ze.at[0],ze.at[1])[0],f0=.87,M0=f0+De.thickness,$0=8.75,A0=ze.width+.18,C0=b0-A0/2,S0=(F0,k0,N0,Rs,Xo,zn,h1)=>n0(F0,u0,k0,N0,-Xo,-Rs,zn,h1);S0(s.stucco,.12,$0,f0,M0,-.012,De.height),S0(s.painted,.12,$0,f0-.012,M0+.014,De.height,De.height+.045),s.painted.horizontal(E0(u0,.12,$0,-f0,.012-f0),De.height,!1),S0(e,.14,$0,.748,f0+.01,-.005,.003);for(const F0 of[b0-A0,b0]){const k0=F0-ze.width/2,N0=F0+ze.width/2;S0(s.timberDark,k0,N0,f0-.014,f0+.012,0,ze.height);for(let Xo=0;Xo<9;Xo++){const zn=k0+Xo*ze.width/9;S0(s.timberDark,zn+.002,zn+ze.width/9-.002,f0-.023,f0-.014,.018,ze.height)}for(const Xo of[k0,N0-.055])S0(s.timberDark,Xo,Xo+.055,f0-.036,f0-.023,.008,ze.height);for(const Xo of[.015,.74,ze.height-.065])S0(s.timberDark,k0+.055,N0-.055,f0-.036,f0-.023,Xo,Xo+.058);const Rs=F0<C0?k0+.08:N0-.08;S0(s.ironB,Rs-.015,Rs+.015,f0-.068,f0-.022,.916,.95),S0(s.ironB,Rs-.028,Rs+.028,f0-.095,f0-.066,.905,.961)}for(const F0 of[C0-A0,C0,C0+A0])S0(s.painted,F0-.09,F0+.09,f0-.082,f0+.02,0,De.height+.065);S0(s.painted,C0-A0-.09,C0+A0+.09,f0-.079,f0+.03,ze.height,De.height+.065),s.painted.horizontal(E0(u0,C0-A0-.09,C0+A0+.09,-f0,.079-f0),ze.height,!1);const Ls=a0(pt(u0,C0,-.915),[u0.cx,u0.cz]);N(0,0,A0+.14,A0/2,De.height+.045,.25,Ls);const U0=C0+A0+.27;for(const[F0,k0,N0]of[[1.64,.105,.16],[1.38,.22,.113]])S0(s.ironB,U0-k0/2,U0+k0/2,f0-.014,f0+.003,F0-N0/2,F0+N0/2),S0(s.painted,U0-k0/2+.012,U0+k0/2-.012,f0-.018,f0-.014,F0-N0/2+.012,F0+N0/2-.012);S0(s.painted,U0-.034,U0+.034,f0-.025,f0+.002,1.035,1.145),S0(s.ironB,U0-.014,U0+.014,f0-.034,f0-.025,1.076,1.104);continue}const xe=1.36;ke(s.painted,.13,8.75,xe,xe+.18,0,2.78),ke(s.painted,.13,8.75,xe-.025,xe+.205,1.87,1.94);for(const De of[xe-.025,xe+.18])s.painted.horizontal(E0(qe,.13,8.75,De,De+.025),1.87,!1);{const u0=(k0,N0,Rs,Xo,zn,h1)=>k0.horizontal(E0(qe,N0,Rs,Xo,zn),h1,!1);ke(s.timberDark,2.55,4.17,xe-.03,xe,.62,2.02);const b0=Math.round((2.02-.65)/.049),f0=(2.02-.65)/b0;for(let k0=0;k0<b0;k0++){const N0=.635+k0*f0;ke(s.timber,2.55,4.17,xe-.045,xe-.03,N0,N0+f0-.009),u0(s.timber,2.55,4.17,xe-.045,xe-.03,N0)}const M0=2.55-.065,$0=4.17+.065;ke(s.painted,M0,$0,xe-.22,xe,.51,.6),ke(s.terra,2.55-.08,4.17+.08,xe-.24,xe,.6,.635),u0(s.painted,M0,$0,xe-.22,xe,.51),u0(s.terra,M0,$0,xe-.24,xe-.22,.6);for(const[k0,N0]of[[2.55-.08,M0],[$0,4.17+.08]])u0(s.terra,k0,N0,xe-.24,xe,.6);const A0=12,C0=.011,S0=s.ironG,Ls=2.02+.05;for(let k0=0;k0<=A0;k0++){const N0=2.55+1.62*k0/A0;ke(S0,N0-C0,N0+C0,xe-.212,xe-.19,.63,Ls)}const U0=[.7,1.46,2.04],F0=.028;for(const k0 of U0){ke(S0,2.55,4.17,xe-.22,xe-.185,k0,k0+F0),u0(S0,2.55,4.17,xe-.22,xe-.185,k0);for(const N0 of[2.55,4.17])ke(S0,N0-.01,N0+.01,xe-.185,xe,k0,k0+F0),u0(S0,N0-.01,N0+.01,xe-.185,xe,k0)}}for(const De of tc)ke(s.painted,De-.4,De+.4,.79,xe,0,.31),ke(s.coir,De-.36,De+.36,.84,xe-.05,.31,.32)}{const ve=(Ge,Te,Ce,Ue,Fe,mt,Jt)=>n0(Ge,qe,-Fe,-Ue,-3.182+Te,-3.182+Ce,mt,Jt);ve(s.painted,-.503,.503,.146,.204,0,2.035),ve(s.ironB,-.405,.405,.201,.21,.025,1.967);const Ee=s.timberDark.seed;s.timberDark.seed=15,ve(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const Ge of[-1,1]){const Te=Ge*.346;ve(s.timberDark,Te-.034,Te+.034,.227,.249,.05,1.93);const Ce=Ge*.447;ve(s.painted,Ce-.043,Ce+.043,.202,.276,0,2.012)}for(const[Ge,Te]of[[.05,.149],[.699,.788],[1.826,1.93]])ve(s.timberDark,-.313,.313,.228,.249,Ge,Te);s.timberDark.seed=Ee,ve(s.terra,-.429,.429,.188,.359,.004,.041),ve(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[ke,Le]=pt(qe,-.278,-3.182-.327);K0.push(new da(.031,10,8).translate(ke,.969,Le));for(const[Ge,Te,Ce,Ue]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const Fe=new hn;Fe.moveTo(-Ge,Ce),Fe.quadraticCurveTo(0,Ce+.154,Ge,Ce),Fe.lineTo(Ge,Ce+Ue),Fe.quadraticCurveTo(0,Ce+Ue+.154,-Ge,Ce+Ue),Fe.closePath();const mt=new En(Fe,{depth:Te+.164,bevelEnabled:!1,curveSegments:18}),[Jt,Ie]=pt(qe,-Te,-3.182);mt.rotateY(Math.atan2(qe.ax,qe.az)).translate(Jt,0,Ie),M.add(mt),P.push(mt)}ve(s.painted,-.452,.452,.152,.24,1.97,2.084)}const fe=Lr.walls.find(ae=>ae.id==="elena-north-corner-patio-wall");for(let ae=0;ae<2;ae++){const ve=fe.points[ae],Ee=fe.points[ae+1],ke=Math.hypot(Ee[0]-ve[0],Ee[1]-ve[1]),Le=[(Ee[0]-ve[0])/ke,(Ee[1]-ve[1])/ke],Ge=[Le[1],-Le[0]],Te={p:ve,d:Le,n:Ge,H:fe.height},Ce=Do(Te);Ce(s.stucco,ae===1?.012:-.12,ke,-fe.thickness,0,0,fe.height),Ce(s.painted,-.14,ke+.14,-fe.thickness-.03,.04,fe.height,fe.height+.065);const Ue=(Fe,mt=0)=>[ve[0]+Fe*Le[0]+mt*Ge[0],ve[1]+Fe*Le[1]+mt*Ge[1]];if(ae)l4(s,Te,n,t,d,Ar.lamp.out+fe.thickness/2);else{const{centre:Fe,y:mt,tileW:Jt,words:Ie,gap:Ye}=Ar.sign,[xe,De]=Ue(Fe-.04);u.push({x:xe,z:De,y:mt,nx:Ge[0],nz:Ge[1],text:Ie.join(" "),w:Ie.join("").length*Jt+2*Ye});const ze=fe.doors[0],e0=Math.hypot(ze.at[0]-ve[0],ze.at[1]-ve[1]);for(let h0=0;h0<10;h0++){const u0=e0+ze.width*(h0/10-.5);Ce(s.timberDark,u0,u0+ze.width/10-.003,0,.046,0,ze.height)}Ce(s.ironB,e0-.07,e0-.035,.04,.1,1.07,1.14)}for(const Fe of Ar.climbers.filter(mt=>mt.segment===ae))l.push({p:Ue(Fe.from),q:Ue(Fe.to),n:Ge,top:Fe.base+Fe.height-.17,base:Fe.base,stemAt:ae===0?.36:void 0})}const ie=O0.doorWidth/2;n0(s.painted,g,-2.5/2,O0.wallWidth/2,-.09,.09,0,O0.wallHeight+O0.rise);const $e=s.painted.seed,Me=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const ae of O0.steps){n0(s.painted,g,-ae.width/2,ae.width/2,ae.front,ae.back,0,ae.top-.02),n0(s.painted,g,-ae.width/2+.001,ae.width/2-.001,ae.front+.002,ae.back-.001,ae.top-.02,ae.top-.003);for(let ve=0;ve<6;ve++){const Ee=ae.width*(ve/6-.5);n0(s.terra,g,Ee,Ee+ae.width/6-.004,ae.front,ae.back-.004,ae.top-.02,ae.top)}}s.painted.seed=$e,s.terra.seed=Me;{const{height:ae,ring:ve}=O0.bed,[Ee,ke]=O0.steps,[Le,Ge]=me(g,ve[0][0],ve[0][1]),[Te,Ce]=me(g,...pt(m0,0,.92)),Ue=ke.width/2,Fe=Ee.width/2+.14,mt=-.18/2,Jt=(ze,e0)=>pt(g,ze,e0),Ie=[Jt(Ue,mt),Jt(Ue,ke.back),Jt(Ue,Ee.back),Jt(Fe-.003,Ee.back),Jt(Fe-.003,Ce-.003),Jt(Te,Ce-.003),Jt(Te,mt)],Ye=(ze,e0,h0)=>s.painted.quad([e0[0],h0,e0[1]],[ze[0],h0,ze[1]],[ze[0],ae,ze[1]],[e0[0],ae,e0[1]]);Ye(Ie[1],Ie[2],ke.top-.02);for(let ze=2;ze<Ie.length-1;ze++)Ye(Ie[ze],Ie[ze+1],ze===2?Ee.top-.02:-.012);const xe=ae-.06,De=[Jt(Fe+.035,Ge+.105),Jt(Fe+.035,Ee.back+.035),Jt(Le+.014,Ee.back+.035),Jt(Le+.014,mt-.11),Jt(Te-.06,mt-.11),Jt(Te-.06,Ge+.105)];s.painted.horizontal(Ie,ae,!0,void 0,[De]);for(let ze=0;ze<De.length;ze++)Ye(De[ze],De[(ze+1)%De.length],xe);s.coir.horizontal(De,xe)}{const{ring:ae,height:ve}=O0.eastPlanter,[,,[Ee],[,ke],[Le]]=ae.map(([ze,e0])=>me(g,ze,e0)),[Ge,Te,Ce]=O0.steps,Ue=-Te.width/2,Fe=-.18/2,mt=(ze,e0)=>pt(g,ze,e0),Jt=Le+.12,Ie=[mt(Ue,Fe),mt(Ue,Ce.front),mt(Ue,Te.back-.004),mt(Ue,Ge.back),mt(-Ge.width/2,Ge.back),mt(Ee,Ge.back),mt(Ee,ke+.03),mt(Ee-.009,ke+.009),mt(Ee-.03,ke),mt(Jt,ke),mt(Jt,-1.119),mt(Le-.018,-1.119),mt(Le-.018,Fe),mt(-2.5/2,Fe)],Ye=(ze,e0,h0)=>{for(let u0=0;u0<h0;u0++){const[b0,f0]=ze[u0],[M0,$0]=ze[(u0+1)%ze.length],A0=e0[u0]??-.012;A0>=ve||s.painted.quad([b0,A0,f0],[M0,A0,$0],[M0,ve,$0],[b0,ve,f0])}};Ye(Ie,[Ce.top,Te.top-.02,Te.top,Ge.top-.02],Ie.length-1);const xe=[mt(Le+.1,ke+.12),mt(Ee,ke+.12),mt(Ee,Fe-.09),mt(Le+.1,Fe-.09)];s.painted.horizontal(Ie,ve,!0,void 0,[xe]);const De=ve-.065;Ye(xe,xe.map(()=>De),xe.length),s.coir.horizontal(xe,De)}{const ae=O0.rise,ve=ae+O0.doorHeight,Ee=ie-.054,ke=Ee-.077,Le=s.timberDark,Ge=Le.seed,Te=(ze,e0,h0)=>{const[u0,b0]=pt(g,ze,e0);return[u0,h0,b0]},Ce=[[ae+.009,ae+.124],[ae+.67,ae+.819],[ve-.168,ve-.079]];n0(Le,g,-ie,ie,-.098,-.086,ae,ve);for(const[ze,e0]of[[Ce[0][1],Ce[1][0]],[Ce[1][1],Ce[2][0]]]){const h0=e0-ze,u0=He+Ps+.1;Le.seed=-h0;for(let b0=0;b0<4;b0++){const f0=ke*(b0*.5-1),M0=f0+ke*.5,$0=(C0,S0)=>[b0%2?.106-C0:C0,u0+(b0<2?S0:h0-S0)],A0=(C0,S0,Ls,U0,F0,k0)=>Le.quadUV(Te(C0,S0,ze),Te(C0,S0,e0),Te(U0,F0,e0),Te(U0,F0,ze),$0(Ls,0),$0(Ls,h0),$0(k0,h0),$0(k0,0));A0(f0,-.098,0,f0+.005,-.108,.003),A0(f0+.005,-.108,.003,M0-.005,-.108,.103),A0(M0-.005,-.108,.103,M0,-.098,.106)}}Le.seed=Ge;for(const ze of[-1,1]){const e0=(h0,u0,b0,f0)=>n0(Le,g,ze>0?h0:-u0,ze>0?u0:-h0,b0,-.097,ae,f0);e0(ke,Ee,-.13,ve-.079),e0(Ee+.009,ie,-.125,ve-.046),e0(Ee+.017,Ee+.032,-.142,ve-.061)}n0(Le,g,-ie,ie,-.125,-.097,ve-.046,ve),n0(Le,g,-Ee-.032,Ee+.032,-.142,-.097,ve-.061,ve-.046),Le.horizontal(E0(g,-Ee-.032,Ee+.032,-.142,-.098),ve-.061,!1);for(const[ze,e0]of Ce){const h0=(u0,b0,f0,M0)=>Le.quadUV(Te(-ke,b0,u0),Te(-ke,M0,f0),Te(ke,M0,f0),Te(ke,b0,u0),[u0,0],[f0,0],[f0,2*ke],[u0,2*ke]);h0(ze,-.098,ze,-.124),h0(ze,-.124,ze+.007,-.13),h0(ze+.007,-.13,e0-.007,-.13),h0(e0-.007,-.13,e0,-.124),h0(e0,-.124,e0,-.098)}const Ue=-Ee+.041,Fe=ae+.81;n0(s.ironB,g,Ue-.017,Ue+.017,-.141,-.128,Fe-.126,Fe+.058),n0(s.ironB,g,Ue-.009,Ue+.009,-.18,-.139,Fe-.009,Fe+.009),n0(s.ironB,g,Ue-.012,Ue+.079,-.184,-.17,Fe-.009,Fe+.009);const[mt,Jt]=pt(g,Ue+.049,-.129),Ie=new it(-g.cx,0,-g.cz),Ye=new _s().setFromUnitVectors(new it(0,1,0),Ie),xe=Is([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);K0.push(xe.applyQuaternion(Ye).translate(mt,Fe-.091,Jt));for(const ze of[-ie-O0.frame.width,ie])n0(s.painted,g,ze,ze+O0.frame.width,-.15,.1,0,2.36);n0(s.painted,g,-ie,ie,-.15,.1,ve,2.36),s.painted.horizontal(E0(g,-ie,ie,-.15,-.125),ve,!1);const De=(ze,e0,h0,u0,b0)=>{const f0=$0=>{const A0=ze*($0/8-1),C0=.0275*(1+Math.cos(Math.PI*A0/ze)),S0=(Ls,U0)=>{const[F0,k0]=pt(g,A0,Ls);return[F0,U0+C0,k0]};return[S0(e0-.06,u0),S0(-e0,u0),S0(-e0,h0),S0(e0-.06,h0)]};let M0=f0(0);s.painted.quad(M0[0],M0[1],M0[2],M0[3]);for(let $0=1;$0<=16;$0++){const A0=f0($0);for(let C0=b0?0:1;C0<4;C0++){const S0=(C0+1)%4;s.painted.quad(M0[C0],A0[C0],A0[S0],M0[S0])}M0=A0}s.painted.quad(M0[3],M0[2],M0[1],M0[0])};De(O0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),De(O0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Kt=Lr.walls.find(ae=>ae.id==="cervantes-north-garden-wall-west"),[We,t0]=Kt.points,Je=a0(t0,[We[0]-t0[0],We[1]-t0[1]]),v0=Math.hypot(We[0]-t0[0],We[1]-t0[1]);n0(s.painted,Je,0,v0,-.11,.11,0,Kt.height+y0),n0(s.painted,Je,0,v0,-.14,.14,Kt.height+y0,Kt.height+y0+.065);for(const ae of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:pt(Je,ae,-.13),q:pt(Je,ae+2.12,-.13),n:[-Je.cx,-Je.cz],top:2.75,base:1.25});for(const ae of[-.535,-.175])n0(s.ironB,m0,-1.015,-.665,ae-.175,ae+.175,0,.004),n0(e,m0,-1.004,-.676,ae-.164,ae+.164,.004,.006);Oo.forEach((ae,ve)=>{const Ee=y0*(ve+1)/Oo.length,[ke,Le,Ge,Te]=E0(m0,ae,Oo[ve+1]??Fo,.02,.78),Ce=(Ue,Fe,mt=0)=>s.painted.quad([Ue[0],mt,Ue[1]],[Fe[0],mt,Fe[1]],[Fe[0],Ee,Fe[1]],[Ue[0],Ee,Ue[1]],0,mt);Ce(Le,ke),Ce(Te,Ge),Ce(ke,Te,y0*ve/Oo.length),ve===Oo.length-1&&Ce(Ge,Le),n0(e,m0,ae-.016,ae+.095,.01,.78,Ee-.043,Ee+.004)})}zu(s,t,n,u,l);const le=po,Qt=6.05;n0(s.stucco,le,Ss,cs,-W0-.3,-W0,0,Qt),n0(s.stucco,le,Ss,cs,W0,W0+.3,0,Qt),n0(s.painted,le,Ss,cs,-W0,W0,Ts,Ts+.25),n0(s.stucco,le,Ss,cs,-W0-.3,W0+.3,Qt-.2,Qt),s.soffit.horizontal(E0(le,Ss,cs,-W0,W0),Ts,!1),P.push(na(le,Ss-.3,W0+.3,0,Qt,W0-.1,y0+1.48,.3)),P.push(na(le,cs-.3,W0+.3,0,Qt,1.1,y0+1.73,.3));{const[et,St]=pt(le,3.4,0);ui(s,le,3.4,Ts),a.push({x:et,y:Ts-.39,z:St}),d.push({x:et,y:Ts-.39,z:St,hanging:!0});const ut=pt(le,Ss-.3,-W0-.3),Et=pt(le,Ss-.3,W0+.3),Ct=Et[0]-ut[0],Lt=Et[1]-ut[1],Bt=Math.hypot(Ct,Lt),Ot=[Ct/Bt,Lt/Bt];m1(s,{p:ut,d:Ot,n:[-le.ax,-le.az],len:Bt,H:Qt});const ne=pt(le,1.68,W0-.01);u.push({x:ne[0],y:y0+1.74,z:ne[1],nx:-le.cx,nz:-le.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const re of[-1,1]){const oe=(fe,ie,$e,Me,Kt,We,t0)=>n0(fe,le,ie,$e,re*W0-Math.max(re*Me,re*Kt),re*W0-Math.min(re*Me,re*Kt),y0+We,y0+t0);oe(s.painted,Ss,7.1,0,.045,0,.14),oe(s.timberDark,2.24,3.96,0,.084,0,2.3),oe(s.painted,2.18,4.02,0,.26,0,.095),oe(s.terra,2.23,3.97,.08,.24,.095,.11);for(const fe of[2.33,3.11]){oe(s.timber,fe,fe+.76,.084,.11,.11,2.22);for(const[ie,$e]of[[.2,.86],[.97,2.13]])oe(s.timberDark,fe+.08,fe+.68,.11,.132,ie,$e),oe(s.timber,fe+.11,fe+.65,.132,.145,ie+.035,$e-.035)}for(const fe of[3.02,3.16])oe(s.ironB,fe,fe+.034,.11,.19,.92,.98);oe(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let fe=0;fe<18;fe++)oe(s.timber,5.16,5.88,.035,.056,1.04+.055*fe,1.08+.055*fe);oe(s.terra,5.08,5.96,0,.13,.96,1)}}{const et=ms.find(fe=>fe.id==="miguel-inner"),St=et.pts[et.pts.length-2],ut=et.pts[et.pts.length-1],Et=a0(St,[ut[0]-St[0],ut[1]-St[1]]),Ct=Math.hypot(ut[0]-St[0],ut[1]-St[1]);P.push(na(Et,Ct-.6,2.6,0,3.6,.85,y0+2,.35));for(const fe of[-1,1]){const ie=(Kt,We,t0,Je,v0,ae,ve)=>n0(Kt,J0,We,t0,fe>0?Je:-v0,fe>0?v0:-Je,y0+ae,y0+ve);ie(s.painted,-.36,rs-.94,1.27,1.55,0,3.4),ie(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Kt of[1.14,1.85]){for(const[We,t0]of[[.12,.84],[.95,2.15]])ie(s.timber,Kt,Kt+.65,1.18,1.2,We,t0);ie(s.ironB,Kt+.53,Kt+.58,1.13,1.19,.89,.95)}ie(s.painted,1.03,2.63,1.03,1.265,0,.08);const $e=pt(J0,rs-1,fe*.54),Me=pt(J0,rs-1,fe*1.7);l.push({p:$e,q:Me,n:[-J0.ax,-J0.az],top:3.28,base:2.48})}s.soffit.horizontal(E0(J0,-.35,rs,-1.27,1.27),Ts,!1),n0(s.painted,J0,-.35,rs,-1.4,1.4,Ts,Ts+.24);for(const fe of[2.55,7.35])ui(s,J0,fe,Ts);for(const fe of[-1,1]){const ie=1.27*fe,$e=Math.min(ie,ie-fe*.05),Me=Math.max(ie,ie-fe*.05);n0(s.timberDark,J0,6.35,7.26,$e,Me,y0,y0+2.14);for(let Kt=0;Kt<3;Kt++)n0(s.timber,J0,6.43,7.18,$e-.02,Me+.02,y0+.16+Kt*.63,y0+.71+Kt*.63)}P.push(na(J0,rs-1.18,1.55,0,4,1.05,y0+1.68,.24));const Lt=pt(Et,Ct-.6,2.6),Bt=pt(Et,Ct-.6,-2.6),Ot=Bt[0]-Lt[0],ne=Bt[1]-Lt[1],re=Math.hypot(Ot,ne),oe=[Ot/re,ne/re];m1(s,{p:Lt,d:oe,n:[oe[1],-oe[0]],len:re,H:3.6})}const ye=(et,St)=>{const[ut,Et]=me(m0,et,St);return ut>-.95&&ut<4.3&&Et<0},_e=(et,St)=>x2(f,et,St),ge=(et,St)=>os(Uo[1],et,St,.35)||os(Uo[2],et,St,.35)||os(Uo[3],et,St,.35)||os(Uo[0],et,St,.1);for(const et of ms){let St=0;for(let ut=0;ut+1<et.pts.length;ut++){const Et=et.pts[ut],Ct=et.pts[ut+1],Lt=Math.hypot(Ct[0]-Et[0],Ct[1]-Et[1]),Bt=[(Ct[0]-Et[0])/Lt,(Ct[1]-Et[1])/Lt];for(const Ot of[-1,1]){const ne=[-Bt[1]*Ot,Bt[0]*Ot],re=.3;let oe=null,fe=null;const ie=Me=>{if(oe===null)return;const Kt=oe,We=Me,t0=Et[0]+Bt[0]*((Kt+We)/2)+ne[0]*(et.hw+.06),Je=Et[1]+Bt[1]*((Kt+We)/2)+ne[1]*(et.hw+.06),v0=cl(t0,Je);if(et.id==="cervantes"&&Ot>0&&(ut===2||ut===1&&Kt>Lt-1.3)){oe=null;return}if(et.id==="cervantes"&&ut===1&&Ot<0&&Math.abs(We-12.6)<.01&&Kt<11.28){const ae=(mt,Jt,Ie)=>[Et[0]+Bt[0]*mt+ne[0]*Jt,Ie,Et[1]+Bt[1]*mt+ne[1]*Jt],ve=[[Kt,.75,.87,v0+.2],[11.28,.75,.87,v0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([mt,Jt,Ie,Ye])=>[ae(mt,Jt,0),ae(mt,Ie,0),ae(mt,Jt,Ye),ae(mt,Ie,Ye)]),[Ee,ke,Le,Ge]=ve[0];s.painted.quad(ke,Ee,Le,Ge);for(let mt=1;mt<ve.length;mt++){const[Jt,Ie,Ye,xe]=ve[mt-1],[De,ze,e0,h0]=ve[mt];s.painted.quad(Jt,De,e0,Ye),s.painted.quad(ze,Ie,xe,h0),s.painted.quad(xe,Ye,e0,h0)}const[Te,Ce,Ue,Fe]=ve[ve.length-1];s.painted.quad(Te,Ce,Fe,Ue),oe=null;return}if(et.id==="cervantes"&&ut===2){const ae=(Ee,ke,Le)=>[Et[0]+Bt[0]*Ee+ne[0]*ke,Le,Et[1]+Bt[1]*Ee+ne[1]*ke],ve=[Kt,...Kt<Fo&&We>Fo?[Fo]:[],We];for(let Ee=1;Ee<ve.length;Ee++){const ke=ve[Ee-1],Le=ve[Ee],Ge=.18+y0*Math.min(1,ke/Fo),Te=.18+y0*Math.min(1,Le/Fo),Ce=Ot>0?.75:.87,Ue=1.62-Ce;s.painted.quad(ae(ke,Ce,Ge),ae(ke,Ue,Ge),ae(Le,Ue,Te),ae(Le,Ce,Te)),s.painted.quad(ae(ke,Ce,0),ae(ke,Ce,Ge),ae(Le,Ce,Te),ae(Le,Ce,0)),s.painted.quad(ae(Le,Ue,0),ae(Le,Ue,Te),ae(ke,Ue,Ge),ae(ke,Ue,0))}oe=null;return}s.painted.obox(t0,Je,Bt[0],Bt[1],We-Kt,.12,0,v0+.2),oe=null},$e=Me=>{if(fe===null)return;const Kt=fe,We=Me;if(We-Kt>.5){const t0=et.front+.13,Je=Et[0]+Bt[0]*((Kt+We)/2)+ne[0]*t0,v0=Et[1]+Bt[1]*((Kt+We)/2)+ne[1]*t0,ae=ut===2&&Ot<0&&Math.abs(Kt-4.2)<.01&&We===Lt,ve=et.id==="cervantes"&&(ae||yi(Je,v0))?ts([s.stucco.idx,s.painted.idx]):void 0,Ee=1.85;s.stucco.obox(Je,v0,Bt[0],Bt[1],We-Kt,.26,-.02,Ee),s.painted.obox(Je,v0,Bt[0],Bt[1],We-Kt+.02,.32,Ee,Ee+.06),s.painted.obox(Je,v0,Bt[0],Bt[1],We-Kt,.2,Ee+.06,Ee+.12),ve==null||ve();const ke=[Et[0]+Bt[0]*Kt+ne[0]*et.front,Et[1]+Bt[1]*Kt+ne[1]*et.front],Le=[Et[0]+Bt[0]*We+ne[0]*et.front,Et[1]+Bt[1]*We+ne[1]*et.front];l.push({p:ke,q:Le,n:[-ne[0],-ne[1]],top:Ee+.1})}fe=null};for(let Me=0;Me<Lt;Me+=re){const Kt=Me+re/2,We=Et[0]+Bt[0]*Kt+ne[0]*(et.hw+.06),t0=Et[1]+Bt[1]*Kt+ne[1]*(et.hw+.06);let Je=!_e(We,t0)&&!ge(We,t0);for(const Ye of ms)Ye!==et&&yn(Ye,We,t0).d<Ye.hw+.1&&(Je=!1);for(const Ye of Uo)os(Ye,We,t0,.05)&&(Je=!1);We>g0.x0&&We<g0.x1&&t0>g0.z0&&t0<g0.z1&&(Je=!1);const v0=et.id==="pool-link"||et.id==="elena-north"&&Kt<nh+8.8,ae=et.id==="cervantes"&&Ot>0&&Math.abs(me(g,We,t0)[0])<.72,ve=et===rh||et===Zr&&(St+Kt>27.4||St+Kt<(Ot>0?18.6:10)),Ee=et.id==="cervantes"&&Ot<0&&ye(We,t0);(ae||v0||ve||Ee)&&(Je=!1);const ke=et.id==="cervantes"&&yi(We,t0);Je&&!ke&&oe===null&&(oe=Me),(!Je||ke)&&ie(Me);const Le=Et[0]+Bt[0]*Kt+ne[0]*(et.front+.15),Ge=Et[1]+Bt[1]*Kt+ne[1]*(et.front+.15);let Te=!_e(Le,Ge)&&!ge(Le,Ge)&&!Wi(Le,Ge,.3);for(const Ye of ms)Ye!==et&&yn(Ye,Le,Ge).d<Ye.front+.05&&(Te=!1);Math.hypot(Le+145.08,Ge-52.69)<3.3&&(Te=!1),(ve||Ee||v0||et.id==="elena-north"&&Ot>0&&Kt>33||et.id==="cervantes"&&Ot>0&&St+Kt>12.5)&&(Te=!1),Te&&fe===null&&(fe=Me),Te||$e(Me);const Ce=(et.hw+.15+et.front)/2,Ue=Et[0]+Bt[0]*Kt+ne[0]*Ce,Fe=Et[1]+Bt[1]*Kt+ne[1]*Ce,[mt,Jt]=me(m0,Ue,Fe);!(mt>-.8&&mt<4.2&&Jt<-.7&&Jt>-3)&&Je&&!_e(Ue,Fe)&&!Wi(Ue,Fe,.1)&&Math.round(Kt/re)%2===0&&m.push({x:Ue,z:Fe,nx:ne[0],nz:ne[1],width:et.front-et.hw-.2,lane:et.id,s:St+Kt})}ie(Lt),$e(Lt)}St+=Lt}}{const[et,St]=Vn.outline,ut=Bt=>et[0]+(Bt-et[1])*(St[0]-et[0])/(St[1]-et[1]),Et=g0.z1,Ct=Et+.2,Lt=[[g0.x0,Et],[g0.x0,Ct],[ut(Ct),Ct],[ut(Et),Et]];s.painted.horizontal(Lt,.5),Lt.forEach(([Bt,Ot],ne)=>{const[re,oe]=Lt[(ne+1)%Lt.length];s.painted.quad([Bt,0,Ot],[re,0,oe],[re,.5,oe],[Bt,.5,Ot])})}Su(s),Nf(s),$f(n,t);const se=(et,St,ut=!0,Et="")=>{if(!et.vertexCount)return;const Ct=new c0(et.build(),St);Ct.castShadow=ut,Ct.receiveShadow=!0,Ct.name=Et,n.add(Ct)};se(yt,Be({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),se(we,Be({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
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
  vec2 centre = axis*(${no.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),se(r,uh(),!0,"eva-whitewash"),Ju(s),b4(s);const Xt=Ef(s);Xt.seed=3170;for(const[et,St,ut]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const Et=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];Xt.horizontal(Et.map(([Ct,Lt])=>pt(qe,-et-Lt*ut,-3.182+Ct*St)),.005)}se(Xt,Tf(),!0,"north-pool-north-patios"),se(gi(s,!0),Be({key:"np-awning-blue-stripes",params:{side:jo},surface:`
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
}`}),!0,"np-awning-blue-stripes"),se(gi(s),Be({key:"np-awning-grey",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),se(gi(s,!1,!0),Be({key:"np-awning-white",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),se(s.stucco,t.stucco,!0,"stucco"),se(s.painted,t.painted,!0,"painted"),se(s.glass,t.glass,!1,"glass"),se(s.timber,t.timber,!0,"timber"),se(s.timberDark,t.timberDark,!0,"timberDark"),se(s.ironG,t.ironGreen,!0,"ironG"),se(s.ironB,t.ironBlack,!0,"ironB"),se(s.terra,t.terracotta,!0,"terra"),se(s.eaveClay,t.pot,!0,"eave-course"),se(s.roof,t.roof,!0,"roof"),se(s.soffit,t.painted,!1,"soffit"),se(s.lantern,t.lanternPane,!1,"lantern"),se(s.pane,t.lanternPane,!1,"lantern-panes");{const et=new da(.032,12,8);for(const St of a){const ut=new c0(et,t.bulb);ut.position.set(St.x,St.y,St.z),ut.scale.set(1,1.35,1),n.add(ut)}}if(K0.length){const et=new c0(Xs(K0),t.ironBlack);et.castShadow=!0,et.receiveShadow=!0,et.name="lantern-iron",n.add(et)}if(Fa.length){const et=new c0(Xs(Fa),t.terracotta);et.castShadow=!0,et.receiveShadow=!0,et.name="tile-mouths",n.add(et)}se(e,t.junctionStone,!0,"elena-inserts"),se(qt,e4(),!1,"elena-lion-border"),se(s.ceramic,t.ceramicBlue,!1,"ceramic"),se(s.awning,t.awning,!0,"awnings"),se(s.shutterG,t.timberGreen,!0,"shutters-green"),se(s.coir,t.coir,!1,"doormats"),se(s.hose,t.hose,!0,"hose"),se(s.rubber,t.rubber,!1,"rubber");for(const[et,St]of P.entries()){const ut=new c0(St,et<2||M.has(St)?t.painted:t.stucco);ut.castShadow=!0,ut.receiveShadow=!0,n.add(ut)}return{group:n,masses:f,lanterns:d,climbers:l,beds:m,signs:u,bulbs:a}}function S4(){return{stucco:Zl(),stuccoWarm:Zl(new ue(1,.97,.92),"stuccoWarm"),painted:ef(),glass:rf(),timber:pr(new ue(.3,.15,.07),"timber"),timberDark:pr(new ue(.16,.085,.045),"timberDark"),timberBench:pr(new ue(.11,.07,.045),"timberBench"),ironGreen:Ti(new ue(.035,.085,.055),"ironGreen"),ironBlack:Ti(new ue(.018,.018,.02),"ironBlack"),terracotta:sf(),rubber:nf(),roof:af(),leaves:Zc("leaves",.72),bracts:Zc("bracts",.6),fronds:Zc("fronds",.5),bark:Jr(),palmBark:Jr(new ue(.24,.19,.13),"palmbark"),pot:lf(),ceramicBlue:Qr(null,new ue(.55,.62,.78),"ceramicBlue"),ceramicWhite:Qr(null,new ue(.8,.8,.76),"ceramicWhite"),coping:hf(),steel:pf(),poolTile:mf(),awning:cf(),lantern:Kl(7),lanternPane:gf(),bulb:Kl(55),foliageCore:ff(),brass:df(),lawnLime:Be({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:Be({key:"elena-aggregate",surface:dh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${m0.ox},${m0.oz});
  vec2 axis = vec2(${m0.ax},${m0.az});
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
}`}),lawn:Be({key:"elena-turf",uniforms:{uPoolPlan:{value:sh()}},surface:`
${oh}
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
}`}),cushion:Ga(new ue(.72,.68,.6),"cushion"),lounger:Ga(new ue(.75,.74,.72),"loungerframe"),lifeRing:Ga(new ue(.75,.12,.06),"lifering"),lifeRingWhite:Ga(new ue(.8,.8,.78),"liferingw"),soil:Ga(new ue(.12,.08,.05),"soil"),timberGreen:pr(new ue(.035,.11,.06),"timberGreen"),coir:vf(),hose:Ga(new ue(.03,.22,.06),"hose"),soilMound:wf()}}const Ni=.104,C1=.287,Vh=.066;function P4(){return Be({key:"north-pool-coping",surface:`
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
}`})}function A4(t,o,e){const{water:n,id:r}=o,s=new Ke,a=new Ke,d=new Ke;d.horizontal(n,B5);const l=n.map(([g,u],c)=>{const[i,f]=n[(c+n.length-1)%n.length],[v,h]=n[(c+1)%n.length],x=Math.hypot(h-f,v-i);return(b,y)=>[g+(h-f)*b/x,y,u-(v-i)*b/x]});let m=0;for(let g=0;g<n.length;g++){const u=(g+1)%n.length,c=l[g],i=l[u],f=m+Math.hypot(n[g][0]-n[u][0],n[g][1]-n[u][1]);a.quadUV(c(0,-.4),i(0,-.4),i(0,0),c(0,0),[m,-.4],[f,-.4],[f,0],[m,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let h=1;h<v.length;h++){const x=v[h-1],b=v[h];s.quadUV(c(...x),i(...x),i(...b),c(...b),[m,0],[f,0],[f,.03],[m,.03])}m=f}for(const[g,u,c]of[[a,e.poolTile,"mosaic"],[s,r==="north"?P4():e.coping,"coping"],[d,uf(o),"water"]]){const i=new c0(g.build(),u);i.name=r+"-"+c,i.receiveShadow=!0,i.castShadow=c==="coping",t.add(i)}}function I4(){const t=Be({key:"north-pool-steel",uniforms:{uCourtSkyGain:l0.uSkyGain,uCourtSun:l0.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function _4(t,o,e=t.steel){const n=new Io;n.name="pool-gardens";const r=[];for(const v of o)A4(n,v,t);const s=[],a=[],d=v=>v.id==="north"?a:s,l=(v,h,x=.022)=>{const b=new Js(h.map(k=>new it(...k))),y=new Mn(b,h.length*7,x,10,!1);return v.push(y),y},m=(v,h,x)=>{if(v===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];v.push(new dc(b.map(([y,k])=>new q0(y,k)),24).translate(h,0,x));return}v.push(new Lo(.055,.07,.028,16).translate(h,.014,x))};function g(v,h,x,b){const[y,k]=b,z=x[0]-h[0],S=x[1]-h[1],p=Math.hypot(z,S);let M=[];for(const A of[-1,1]){const[G,T]=A<0?h:x,_=y+z*A/2,I=k+S*A/2;m(v,G,T);const E=l(v,[[G,0,T],[G,.59,T],[(G+_)/2,.79,(T+I)/2],[_,.56,I],[_,-.96,I]]);v===a&&A<0&&(M=E.parameters.path.getSpacedPoints(E.parameters.tubularSegments)),r.push({x:G,z:T,r:.09})}const P=v===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const A of P){let G=y,T=k;if(v===a){const _=M.findIndex(R=>R.y<=A),I=M[_-1],E=M[_],D=I.clone().lerp(E,(A-I.y)/(E.y-I.y));G=D.x+z/2,T=D.z+S/2}v.push(new Qo(p,.028,.1).rotateY(-Math.atan2(S,z)).translate(G,A,T))}}for(const v of o)for(const h of v.ladders??[])g(d(v),...h);for(const v of o){const{steps:h}=v;if(!h)continue;const{start:[x,b],forward:[y,k]}=h;for(const z of[-.35,.35]){const S=(M,P)=>[x+M*y-z*k,P,b+M*k+z*y],p=S(-.35,0);m(d(v),p[0],p[2]),l(d(v),[p,S(-.35,.68),S(-.21,.86),S(.12,.8),S(.95,.39),S(1.11,.21),S(1.11,-.74)]),r.push({x:p[0],z:p[2],r:.08})}}for(const[v,h]of o.flatMap(x=>x.showers??[]))m(s,v,h),l(s,[[v,0,h],[v,1.8,h],[v-.03,1.99,h],[v-.19,2.13,h],[v-.33,2.13,h],[v-.36,2.09,h]],.024),s.push(new Lo(.031,.068,.046,20).translate(v-.36,2.07,h)),s.push(new Lo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(v-.041,1.04,h)),r.push({x:v,z:h,r:.07});const u=[],c=[];for(const[v,h]of o.flatMap(x=>x.covers??[]))u.push(new Lo(.14,.14,.008,48).translate(v,.004,h)),c.push(new Lo(.012,.012,.003,12).translate(v+.08,.009,h));for(const[v,h]of o.flatMap(x=>x.drains??[])){const x=new Ke;x.box(v-.19,0,h-.19,v+.19,.006,h+.19),u.push(x.build()),c.push(new Lo(.15,.15,.006,48).translate(v,.009,h));for(const b of[.054,.079,.104,.129])s.push(new un(b,.004,6,48).rotateX(Math.PI/2).translate(v,.013,h));for(let b=0;b<4;b++)s.push(new Qo(.27,.005,.008).rotateY(b*Math.PI/4).translate(v,.014,h));s.push(new Lo(.042,.042,.01,24).translate(v,.015,h))}for(const[v,h]of[[u,t.coping],[c,t.ironBlack]]){if(!v.length)continue;const x=new c0(Xs(v),h);x.receiveShadow=!0,n.add(x)}const i=[],f=[];for(const v of o)for(const[h,x]of v.rings??[]){const{centre:b}=v,y=d(v),k=Math.atan2(b[0]-h,b[1]-x);m(y,h,x),y.push(new Lo(.025,.031,1.23,12).translate(h,.615,x));const z=S=>S.translate(0,0,Ni).rotateY(k).translate(h,.92,x);y.push(new Qo(.042,.04,.21).rotateY(k).translate(h+.08*Math.sin(k),1.135,x+.08*Math.cos(k))),i.push(z(new un(C1,.064,14,56)));for(let S=0;S<4;S++)f.push(z(new un(C1,Vh,14,6,.32).rotateZ(S*Math.PI/2-.16))),f.push(z(new un(.351,.006,6,16,Math.PI/2).rotateZ(S*Math.PI/2)));r.push({x:h,z:x,r:.13})}for(const[v,h]of[[s,t.steel],[a,e],[i,t.lifeRing],[f,t.lifeRingWhite]]){if(!v.length)continue;const x=new c0(Xs(v),h);x.castShadow=x.receiveShadow=!0,n.add(x)}return{group:n,obstacles:r}}const G4=(bn.rings??[]).map(([t,o])=>{const e=Math.atan2(bn.centre[0]-t,bn.centre[1]-o),n=Math.sin(e),r=Math.cos(e);return{x:t+Ni*n,z:o+Ni*r,ax:r,az:-n}});function M2(t,o){const e=Vh+.2;for(const n of G4){const r=t-n.x,s=o-n.z;if(Math.max(Math.abs(r),Math.abs(s))>=C1+e)continue;const a=xo(r*n.ax+s*n.az,-C1,C1),d=r-a*n.ax,l=s-a*n.az,m=Math.hypot(d,l);if(m>=e)continue;if(m===0)return[t,o];const g=(e+1e-6)/m-1;return[t+d*g,o+l*g]}}function E4(t){const o=I4(),{group:e,obstacles:n}=_4(t,[bn,wc],o);T4({group:e,obstacles:n},t,o);const r=new Ke;r.box(-.535,0,-.435,.535,.046,.435),r.box(-.55,.046,-.45,.55,.51,.402),r.box(-.55,.046,.402,.55,.14,.45),r.box(-.55,.482,.402,.55,.51,.45);for(const g of[-.55,.48])r.box(g,.14,.402,g+.07,.482,.45);r.box(-.575,.51,-.475,.575,.555,.475),r.box(-.56,.555,-.46,.56,.57,.46);const s=Math.cos(.42),a=Math.sin(.42);for(let g=0;g<9;g++){const u=.159+.038*g,c=v=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([h,x])=>[v,u+s*h-a*x,.4275+a*h+s*x]),i=c(-.481),f=c(.481);for(let v=0;v<4;v++){const h=(v+1)%4;r.quad(i[v],f[v],f[h],i[h])}}const d=Be({key:"north-pump",uniforms:{uApronSun:l0.uSunIntensity},surface:`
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
}`}),l=d.onBeforeCompile;d.onBeforeCompile=function(g,u){l.call(this,g,u),g.fragmentShader=g.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const m=new c0(r.build(),d);return m.position.set(-171.28,0,19.6),m.rotation.y=Ve.degToRad(40.1),m.castShadow=m.receiveShadow=!0,e.add(m),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function T4(t,o,e){const n=[],r=(f,v,h,x=0)=>new Lo(f,f,h-v,16).translate(0,(v+h)/2,x);n.push(new Lo(.075,.085,.018,16).translate(0,.009,0),r(.032,1.04,1.12),new Lo(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new Mn(new Js([new it(0,.36,.02),new it(0,.36,.1),new it(0,.35,.118),new it(0,.31,.13)]),10,.012,10,!1));const s=new un(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),a=new dc([new q0(.05,1.9),new q0(.058,1.9),new q0(.048,1.94),new q0(.026,1.98),new q0(.024,1.98)],20).translate(0,0,.38),d=Xs([r(.024,.015,2.02),s,r(.024,1.97,2.02,.38),a]),l=r(.052,1.895,1.901,.38);for(const f of mo.showers.filter(v=>v.id.startsWith("np-shower-north-"))){const[v,h]=f.at,x=new Io,b=Ve.degToRad(f.id==="np-shower-north-w"?-27:27),y=new c0(Xs([...n,d.clone().rotateY(b)]),e),k=new c0(l.clone().rotateY(b),o.ironBlack);for(const z of[y,k])z.castShadow=z.receiveShadow=!0,x.add(z);x.name=f.id,x.position.set(v,0,h),x.rotation.y=Ve.degToRad(f.turn),t.group.add(x),t.obstacles.push({x:v,z:h,r:.085})}const m=mo.hatches.find(f=>f.id==="np-east-deck-hatch"),[g,u]=m.size,c=Be({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${g},${u});
  vec2 edge = vec2(${g},${u})*.5-abs(q);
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
}`}),i=new c0(new Cr(g,u).rotateX(-Math.PI/2),c);i.name=m.id,i.rotation.y=Ve.degToRad(m.turn),i.position.set(m.at[0],0,m.at[1]),i.receiveShadow=!0,t.group.add(i)}const j4=`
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
}`,D4=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function q4(t){const o=new Io;o.name="motes";const e=[];for(const r of t){const s=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let f=0;f<r.n;f++)a[f*4]=Math.random(),a[f*4+1]=Math.random(),a[f*4+2]=Math.random(),a[f*4+3]=Math.random();const d=new uo;d.setAttribute("position",new Fr(s,3)),d.setAttribute("aSeed",new Fr(a,4));const l=r.a1-r.a0,m=r.c1-r.c0,g=new Xi({vertexShader:j4,fragmentShader:D4,uniforms:{uTime:l0.uTime,uSunColor:l0.uSunColor,tShadow:{value:null},uShadowMat:{value:new X0},uBoxMin:{value:new it(0,r.y0,0)},uBoxSize:{value:new it(l,r.y1-r.y0,m)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Nd,depthWrite:!1,transparent:!0}),u=new Vd(d,g);u.frustumCulled=!1;const[c,i]=pt(r.f,r.a0,r.c0);u.matrixAutoUpdate=!1,u.matrix.makeBasis(new it(r.f.ax,0,r.f.az),new it(0,1,0),new it(r.f.cx,0,r.f.cz)),u.matrix.setPosition(c,0,i),u.renderOrder=20,o.add(u),e.push(g)}return{group:o,bind:(r,s)=>{const a=r.shadow.map;for(const d of e)d.uniforms.tShadow.value=a?a.texture:null,d.uniforms.uShadowMat.value.copy(r.shadow.matrix),d.uniforms.uPx.value=s,d.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,d.visible=!!a}}}async function W4(t,o,e){const n=new Io;n.name="world";const r=S4(),s=()=>new Promise(j=>setTimeout(j,0));o(.05,"Laying the terracotta");const a=of(Mf(zf)),d=new c0(Ep(vh),a);d.receiveShadow=!0,d.name="ground",n.add(d);{const j=new uo,q=[[1,fs,-r0,.12],[no.level.rampLength,fs,.12,r0],[fs,Q0.a1,-Q0.hw,Q0.hw],[zo.a0,zo.a1+.3,-1.7,zo.hw]],C=[],F=[];for(const[V,Y,H,dt]of q){const yt=C.length/3;for(const[qt,Pt]of[[V,H],[Y,H],[Y,dt],[V,dt]]){const[At,$t]=pt(Pe,qt,Pt);C.push(At,He,$t)}F.push(yt,yt+2,yt+1,yt,yt+3,yt+2)}if(j.setAttribute("position",new G0(C,3)),j.setAttribute("normal",new G0(C.map((V,Y)=>Y%3===1?1:0),3)),j.setAttribute("uv",new G0(new Array(C.length/3*2).fill(0),2)),j.setIndex(F),j.computeVertexNormals(),j.getAttribute("normal").getY(0)<0){for(let V=0;V<F.length;V+=3)[F[V+1],F[V+2]]=[F[V+2],F[V+1]];j.setIndex(F),j.computeVertexNormals()}const $=new c0(j,a);$.receiveShadow=!0,n.add($)}await s();const l=new Ke,m=(j,q,C,F,N,$,V=$)=>{const Y=(H,dt,yt)=>{const[qt,Pt]=pt(j,H,dt);return[qt,yt,Pt]};l.quad(Y(q,F,$),Y(q,N,$),Y(C,N,V),Y(C,F,V))},g=-1.075;m(m0,0,Fo,g,.02,0,y0);const[u,c]=pt(m0,0,g),[i,f]=pt(m0,Fo,g),v=[-m0.cx,0,-m0.cz];l.tri(l.vertex([u,0,c],v,0,0),l.vertex([i,y0,f],v,Fo,y0),l.vertex([i,0,f],v,Fo,0)),Oo.forEach((j,q)=>m(m0,j,Oo[q+1]??Fo,.02,.78,y0*(q+1)/Oo.length)),n.add(bu(r,a)),n.add(Tp(r)),n.add(Gp(r,a)),n.add(qp(r,e.foliageDensity)),n.add(Yp(r)),n.add(lu(r)),m(m0,Fo,C2,-1.12,1.12,y0);const h=(j,q=!1)=>{const C=V=>me(m0,...pt(po,V,j))[1],F=q?cs:(-1.12-C(0))/(C(1)-C(0)),[N,$]=pt(po,F,j);return[N,y0+(q?.001:0),$]};l.quad(h(-W0),h(W0),h(W0,!0),h(-W0,!0)),m(vs,0,I0.end,-.64,I0.across[0],0,.5),I0.risers.forEach((j,q)=>m(vs,j+ca,I0.risers[q+1]??I0.end,I0.across[0],I0.across[1],.5*(q+1)/I0.risers.length)),n.add(yu(r));const x=ms.find(j=>j.id==="miguel-inner");for(let j=1;j<x.pts.length;j++){const[q,C]=x.pts[j-1],[F,N]=x.pts[j],$=a0([q,C],[F-q,N-C]);m($,-.07,Math.hypot(F-q,N-C)+.07,-1.15,1.15,y0+5e-4*j)}const b=(j,q)=>{const[C,F]=pt(J0,-.35,j);if(q)return[C,y0+.002,F];const $=(-1.5-me(bo,C,F)[1])/(J0.ax*bo.cx+J0.az*bo.cz);return[C+J0.ax*$,y0,F+J0.az*$]};l.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),ah.draw(l);const y=new c0(l.build(),a);y.receiveShadow=!0,y.name="cervantes-upper-lane",n.add(y),o(.2,"Raising the walls");const k=z4(r);k.signs.push(...E3),n.add(k.group),n.add(vu(r)),n.add(bf(r,e.foliageDensity,!1)),await s(),o(.45,"Filling the pools");const z=E4(r);n.add(z.group);const S=Nu(r,k);n.add(S.group),await s();const p=[...z.obstacles,...S.obstacles],M=(j,q)=>{if(Lf(j,q))return!1;const C=j5(j,q);if(C!==void 0)return C;const[F,N]=me(Pe,j,q);if(F>=Q0.a1-.34&&F<=zo.a1&&Math.abs(N)<zo.hw)return!1;const $=F>fs-.55?1.15:r0;let V=F>=-1.38&&F<Q0.a1-.34&&Math.abs(N)<$-.22;if(_i(F,N,.22)&&(V=!0),F>=0&&F<Q0.a1&&Math.abs(N)<r0&&!V)return!1;for(const Wt of ms){const ce=yn(Wt,j,q);ce.d<=Wt.hw-.05&&ce.s>=Wt.walk[0]&&ce.s<=Wt.walk[1]&&(V=!0)}if(!V)for(const Wt of Uo)os(Wt,j,q,-.22)&&(V=!0);!V&&j>g0.x0+.25&&j<g0.x1&&q>g0.z0+.25&&q<g0.z1-.25&&(V=!0),!V&&j>-137.65&&j<-119.7&&q>85.8&&q<99.3&&(V=Xr(j,q)||j>-137.58+Math.max(0,q-89.43)*.45&&j<-121&&q>86.3&&q<98),Fp(j,q)&&(V=!0);const[Y,H]=me(K1,j,q);Y>=-.56&&Y<aa-.22&&Math.abs(H)<.31&&(V=!0);const[dt,yt]=me(vs,j,q);if(dt>=0&&dt<I0.end&&(yt<-.6||yt>I0.across[1])&&Math.abs(yt)<1.4||dt>2.4&&dt<3.7&&Math.abs(yt)>.61&&Math.abs(yt)<1.4||(V=M3(j,q)||M5(j,q)||Rl(j,q)||(A3(j,q)??V),i3(j,q)||!V&&!r3(j,q))||j<-181&&q>9&&q<25.3&&(R0(j,q,t2)||gs(j,q,t2)<.25)||q>89&&q<101&&j<-134&&j>-140&&(R0(j,q,qi)||gs(j,q,qi)<.22))return!1;const[qt,Pt]=me(J0,j,q);if(qt>rs-1.39&&qt<rs-.78&&Math.abs(Pt)>.8&&Math.abs(Pt)<1.8||qt>-.78&&qt<.1&&Math.abs(Pt)>.63&&Math.abs(Pt)<1.9)return!1;const[At,$t]=me(qe,j,q);if(qf(At,$t)||At>-1&&At<.4&&Math.abs($t)>.51&&Math.abs($t)<3.9)return!1;const[Nt,pe]=me(po,j,q);if(Math.abs(Nt-cs+.15)<.36&&Math.abs(pe)>.9&&Math.abs(pe)<W0+.3||Nt>Ss-.48&&Nt<Ss+.15&&Math.abs(pe)>1.14&&Math.abs(pe)<1.94||F5(j,q,.38)||C5(j,q,.38)||M2(j,q))return!1;for(const Wt of p)if(Math.hypot(j-Wt.x,q-Wt.z)<Wt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=Zu(r,k,e.foliageDensity,(j,q,C)=>Wi(j,q,C),S.balls);n.add(P.group);const A=Sf(P.group,r,e.foliageDensity);for(const j of P.obstacles)p.push(j);await s();const G=[];for(const j of k.lanterns.filter(q=>q.hanging)){const q=new Bd(16761993,1.3,6.5,2);q.position.set(j.x,j.y-.9,j.z),q.castShadow=!1,n.add(q),G.push(q)}const T=[];{const[j,q]=pt(Pe,fs/2,0);T.push([j,q,Pe.ax,Pe.az,fs/2,r0,vn,2.4]);const[C,F]=pt(po,(cs+Ss)/2,0),[N,$]=pt(J0,rs/2,0);T.push([N,$,J0.ax,J0.az,rs/2,1.27,Ts,1.5]),T.push([C,F,po.ax,po.az,(cs-Ss)/2,W0,Ts,2.2])}o1("covered passages",T.length,l0.uCoverA.value.length),T.forEach((j,q)=>{l0.uCoverA.value[q].set(j[0],j[1],j[2],j[3]),l0.uCoverB.value[q].set(j[4],j[5],j[6],j[7])});const _=T.map(j=>({cx:j[0],cz:j[1],ax:j[2],az:j[3],halfLen:j[4]+1.2,halfWidth:j[5]+.2,height:j[6]+.2,density:.2}));{const j=Q0.a0,q=zo.a1,[C,F]=pt(Pe,(j+q)/2,0);_.push({cx:C,cz:F,ax:Pe.ax,az:Pe.az,halfLen:(q-j)/2,halfWidth:Q0.hw+.2,height:3.6,density:.18})}o1("shaft air boxes",_.length,so.air);const I=(j,q)=>{for(const C of T){const F=j-C[0],N=q-C[1],$=F*C[2]+N*C[3],V=-F*C[3]+N*C[2];if(Math.abs($)<C[4]&&Math.abs(V)<C[5]+.1)return Math.min(1,(C[4]-Math.abs($))/2)}return 0},E=(j,q)=>{for(const N of mh.mats){const $=j-N.x,V=q-N.z,Y=Math.cos(N.angle),H=Math.sin(N.angle);if(Math.abs(Y*$+H*V)<N.along&&Math.abs(-H*$+Y*V)<N.across)return"pebble"}const[C,F]=me(Pe,j,q);if(_i(C,F)&&Math.abs(F)>r0)return"tile";if(C>0&&C<1.65&&F>.12&&F<r0)return"rubber";for(const N of Uo)if(os(N,j,q)&&N.kind===2)return"glaze";if(Rl(j,q)&&U2(j,q)[0]>=.15)return"tile";if(Xr(j,q)||q>85&&j>-139)return"deck";for(const N of ms)if(yn(N,j,q).d<N.hw&&N.kind===2)return"glaze";return"tile"},D=q4([{f:Pe,a0:.2,a1:fs,c0:-r0+.05,c1:r0-.05,y0:He+.1,y1:vn-.1,n:1400},{f:Pe,a0:fs,a1:zo.a1,c0:-1.7,c1:zo.hw,y0:He+.1,y1:3.3,n:1600}]);n.add(D.group),t.add(n),o(1,"Ready");const R=[...P.emitters,{x:Ei[0],z:Ei[1],kind:"pool"},{x:Gi[0],z:Gi[1],kind:"pool"}];return{group:n,sections:A,mats:r,arch:k,walkable:M,slide:M2,groundY:cl,surfaceAt:E,coverAt:I,airs:_,lights:G,emitters:R,motes:D}}const L4=2.1,k2=3.8,R4=.75;class C4{constructor(o){Se(this,"x",0);Se(this,"z",0);Se(this,"yaw",0);Se(this,"pitch",0);Se(this,"eye",1.62);Se(this,"y",0);Se(this,"vx",0);Se(this,"vz",0);Se(this,"phase",0);Se(this,"crouchT",0);Se(this,"yawVel",0);Se(this,"dip",0);Se(this,"lastGround",0);Se(this,"onStep",null);Se(this,"speed",0);this.env=o}teleport(o,e,n,r,s){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=s!==void 0?s-this.eye:this.lastGround}update(o,e,n){var S,p,M;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,o*8);const s=e.crouch?R4:e.run?k2:L4,a=Math.sin(this.yaw),d=-Math.cos(this.yaw),l=Math.cos(this.yaw),m=Math.sin(this.yaw);let g=a*e.move.y+l*e.move.x,u=d*e.move.y+m*e.move.x;const c=Math.hypot(g,u);c>1&&(g/=c,u/=c);const i=g*s,f=u*s,v=c>.01?7:9;this.vx+=(i-this.vx)*Math.min(1,o*v),this.vz+=(f-this.vz)*Math.min(1,o*v);const h=this.x,x=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<b;P++){const A=this.vx*o/b,G=this.vz*o/b,T=this.x+A,_=this.z+G;if(this.env.walkable(T,_)){this.x=T,this.z=_;continue}const I=(p=(S=this.env).slide)==null?void 0:p.call(S,T,_);I&&this.env.walkable(...I)?[this.x,this.z]=I:this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,_)?(this.z=_,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const y=Math.hypot(this.x-h,this.z-x);this.speed=o>0?y/o:0;const k=this.env.groundY(this.x,this.z);Math.abs(k-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=k,this.y+=(k-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=y*(e.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((M=this.onStep)==null||M.call(this,this.speed))}apply(o,e,n){const r=this.eye-(this.eye-1.05)*this.crouchT,s=e,a=Math.min(1,this.speed/k2),d=Math.abs(Math.sin(this.phase))*(.022+.03*a)*s*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*s*Math.min(1,this.speed/.6),m=Math.sin(n*1.6)*.004*s,g=Math.cos(this.yaw),u=Math.sin(this.yaw);o.position.set(this.x+g*l,this.y+r+d+m-this.dip*s,this.z+u*l),o.rotation.order="YXZ";const c=Ve.clamp(-this.yawVel*.012,-.05,.05)*s+Math.sin(this.phase*.5)*.004*s*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*s,-this.yaw,c)}}function z2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);let d=0,l=0,m=0;for(let g=0;g<n;g++){const u=Math.random()*2-1;e?(d=.99765*d+u*.099,l=.963*l+u*.2965,m=.57*m+u*1.0526,a[g]=(d+l+m+u*.1848)*.18):a[g]=u}}return r}function F4(t,o,e){const n=t.sampleRate,r=t.createBuffer(1,Math.ceil(n*.19),n),s=r.getChannelData(0),a=o.getChannelData(0),d=Math.floor(e*n*.25),l=.96+.08*Math.random(),m=.038+.023*Math.random();function g(b,y,k){const z=Math.floor(b*n),S=[[k?125:175,.019,.085],[335,.011,.054],[820,.009,.046],[1540,.006,.034],[2780,.004,.022]];for(const[p,M,P]of S){const A=Math.random()*Math.PI*2,G=2*Math.PI*p*l/n,T=Math.exp(-1/(n*M)),_=2*T*Math.cos(G);let I=y*P*Math.sin(A-G)/T,E=y*P*Math.sin(A);const D=Math.min(s.length,z+8*M*n);for(let R=z;R<D;R++){s[R]+=E*Math.min(1,(R-z)/(.001*n));const j=_*E-T*T*I;I=E,E=j}}}g(0,1,!0),g(m,.48+.15*Math.random(),!1);let u=0;const c=1-Math.exp(-2*Math.PI*2300/n),i=Math.exp(-1/(n*.009)),f=Math.exp(-1/(n*.018)),v=Math.round((m-.012)*n);let h=.16,x=.092;for(let b=0;b<s.length;b++)u+=c*(a[d+b]-u),s[b]+=u*h*Math.min(1,b/(.0015*n)),h*=i,b>=v&&(s[b]+=u*x*(b-v)/(.018*n),x*=f);return r}function S2(t,o,e){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);for(let d=0;d<n;d++){const l=d/t.sampleRate;a[d]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const d of e){const l=Math.floor((d+s*.0031)*t.sampleRate);l<n&&(a[l]+=.6*(1-d/o))}}return r}class N4{constructor(o){Se(this,"ctx",null);Se(this,"master");Se(this,"dry");Se(this,"wetIn");Se(this,"wetOut");Se(this,"passageSend");Se(this,"courtSend");Se(this,"noise");Se(this,"pink");Se(this,"tiles",[]);Se(this,"lastTile",0);Se(this,"cicadas",[]);Se(this,"pools");Se(this,"poolGain");Se(this,"poolPanner");Se(this,"outside");Se(this,"nextSong",0);Se(this,"nextVoice",0);Se(this,"birds");Se(this,"whistle");Se(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=z2(e,3),this.pink=z2(e,6,!0),this.tiles=Array.from({length:6},(d,l)=>F4(e,this.noise,l));const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const s=e.createConvolver();s.buffer=S2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=S2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(s).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,r=3,s=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=s,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const r=o.createGain();r.gain.value=.016;const s=o.createOscillator();s.frequency.value=.07;const a=o.createGain();a.gain.value=.009,s.connect(a).connect(r.gain),s.start(),e.connect(n).connect(r).connect(this.outside)}for(const[e,n,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const s=o.createBiquadFilter();s.type="lowpass",s.frequency.value=750,s.Q.value=-3;const a=o.createGain();a.gain.value=.037;const d=o.createOscillator();d.frequency.value=1/n;const l=o.createGain();l.gain.value=.022,d.connect(l).connect(a.gain);const m=o.createGain();m.gain.value=420,d.connect(m).connect(s.frequency),d.start(),this.loop(this.pink,r).connect(s).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const s=o.createGain();s.gain.value=300,r.connect(s).connect(n.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const r of o)n.every(s=>Math.hypot(s.x-r.x,s.z-r.z)>12)&&n.push(r);for(const r of n.slice(0,7)){const s=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const d=e.createGain();d.gain.value=0;const l=e.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const m=e.createGain();m.gain.value=.5,l.connect(m).connect(d.gain),l.start();const g=e.createGain();g.gain.value=0;const u=this.panner(r.x,3.5,r.z,2.5,1.4);s.connect(a).connect(d).connect(g).connect(u),u.connect(this.dry),u.connect(this.wetIn),this.cicadas.push({g,p:u,x:r.x,z:r.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const s=this.birds.filter(u=>{const c=Math.hypot(o-u.x,e-u.z);return c>5&&c<17}),a=s[Math.floor(Math.random()*s.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const d=this.panner(a.x,4.4,a.z,8,.65);d.connect(this.outside);const l=.91+Math.random()*.18;let m=n.currentTime+.04;const g=(u,c,i,f,v)=>{const h=n.createOscillator();h.setPeriodicWave(this.whistle);const x=u*(.9+Math.random()*.2);h.frequency.setValueAtTime(c*l,m),h.frequency.exponentialRampToValueAtTime(i*l,m+x*.32),h.frequency.exponentialRampToValueAtTime(f*l,m+x*.86),h.frequency.exponentialRampToValueAtTime(f*l*.92,m+x);const b=n.createGain();b.gain.setValueAtTime(0,m);const y=v*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(y,m+.012),b.gain.exponentialRampToValueAtTime(y*.65,m+x*.62),b.gain.linearRampToValueAtTime(0,m+x),h.connect(b).connect(d),h.start(m),h.stop(m+x),m+=x+.008+Math.random()*.014};if(!r)g(.19,1740,2310,2100,.021),g(.1,2040,1790,1590,.016),m+=.08+Math.random()*.12,g(.13,1470,1690,2590,.019),Math.random()<.7&&g(.15,2610,2490,1780,.014);else{g(.095,2980,3550,2460,.012),m+=.1;const u=3+Math.floor(Math.random()*4);for(let c=0;c<u;c++){const i=3420-c*95;g(.062,i,i*1.15,i*.75,.012-c*.001)}}this.nextSong=m+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const r=this.ctx,s=r.currentTime,a=r.createBufferSource(),d=r.createGain(),l=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);if(o==="tile"){const c=1+Math.floor(Math.random()*(this.tiles.length-1));this.lastTile=(this.lastTile+c)%this.tiles.length,a.buffer=this.tiles[this.lastTile],a.playbackRate.value=.97+Math.random()*.06,d.gain.value=.54*l,a.connect(d).connect(this.dry),d.connect(this.wetIn),a.start(s);return}a.buffer=this.noise;const m=r.createBiquadFilter(),g=r.createBiquadFilter();let u=.06;switch(o){case"glaze":m.type="bandpass",m.frequency.value=3200,m.Q.value=1.5,u=.09;break;case"pebble":m.type="bandpass",m.frequency.value=2200,m.Q.value=.6,u=.12;break;case"rubber":m.type="lowpass",m.frequency.value=320,m.Q.value=.7,u=.08;break;case"deck":m.type="bandpass",m.frequency.value=1500,m.Q.value=1,u=.05;break;default:m.type="bandpass",m.frequency.value=2400,m.Q.value=1.1,u=.06}if(g.type="peaking",g.frequency.value=350,g.gain.value=8,d.gain.setValueAtTime(0,s),d.gain.linearRampToValueAtTime(.32*l,s+.004),d.gain.exponentialRampToValueAtTime(.001,s+u),a.playbackRate.value=.94+Math.random()*.12,a.connect(m).connect(g).connect(d),d.connect(this.dry),d.connect(this.wetIn),a.start(s,Math.random()*2,u+.02),o==="pebble")for(let c=1;c<3;c++){const i=r.createBufferSource();i.buffer=this.noise;const f=r.createGain();f.gain.setValueAtTime(0,s+c*.025),f.gain.linearRampToValueAtTime(.12*l,s+c*.025+.003),f.gain.exponentialRampToValueAtTime(.001,s+c*.025+.04),i.connect(m),i.connect(f).connect(this.dry),i.start(s+c*.025,Math.random()*2,.05)}}update(o,e,n,r,s,a){if(!this.ctx)return;const d=this.ctx,l=d.listener,m=d.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,m,.05),l.positionY.setTargetAtTime(e,m,.05),l.positionZ.setTargetAtTime(n,m,.05),l.forwardX.setTargetAtTime(Math.sin(r),m,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(r),m,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*s,m,.3),this.courtSend.gain.setTargetAtTime(.25*(1-s),m,.3),this.cicadas.forEach((c,i)=>{const f=Math.max(0,Math.sin(a*(.09+i*.013)+i*2.1));c.g.gain.setTargetAtTime(.019*f*f*(1-.6*s),m,.5)});let g=1/0,u;for(const c of this.pools){const i=Math.hypot(o-c.x,n-c.z);i<g&&(g=i,u=c)}u&&(this.poolPanner.positionX.value=u.x,this.poolPanner.positionZ.value=u.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-g/14),m,.4),this.outside.gain.setTargetAtTime(1-s*.59,m,.32),this.enabled&&m>=this.nextSong&&this.song(o,n)}}const Bh=a0([-100.46,74.56],[45.08,-26.42]),Gn=(t,o)=>pt(Bh,t,o),p6=(t,o)=>me(Bh,t,o),V4={x0:-125,x1:-46,z0:38,z1:154};function Wa(t,o,e,n,r,s,a){const[d,l]=Gn(n,r);return{id:t,label:o,photo:"IMG_"+e,x:d,z:l,yaw:s,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const $h=[Wa("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Wa("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Wa("E2B","Eva · bench",2727,38.4,0,235,-20),Wa("E2C","Teodoro · inland",2493,0,40,329.6,-15),Wa("E2D","Eva · paving",2732,18.8,0,218,-45),Wa("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[kr,P2]=_2.find(t=>t.id==="jorge").points,B4=a0([kr[0],kr[1]],[P2[0]-kr[0],P2[1]-kr[1]]),I1=(t,o)=>pt(B4,t,o),$4={x0:-140,x1:-15,z0:100,z1:198};function La(t,o,e,n,r,s,a,d){const[l,m]=I1(n,r);return{id:t,label:o,photo:"IMG_"+e,x:l,z:m,yaw:s,pitch:a,fov:62,note:d}}const Uh=[La("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),La("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),La("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),La("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),La("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),La("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],U4=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),O4=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],H4={x0:-130,x1:49,z0:90,z1:245},Oh=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...O4,...U4],lc=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:_t(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Y4(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?lc[0]:lc.find(e=>e.id===o)??null}function g1(t,o,e,n,r,s,a=s+.3){const d=a0(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:d,strip:s,mouth:a,length:me(d,...n)[0],cross:me(d,...r)[0]}}const Hh=[g1("elena",Gn(-24.5,0),"eva",Gn(-13,0),Gn(-16.9,0),.5),g1("elena",Gn(56,0),"eva",Gn(47,0),Gn(51.4,0),.36),g1("eva",Gn(0,76),"jorge",I1(93.415,-2),[-60.1,142.8],.34),g1("jorge",I1(39,0),"coast",I1(39,6),I1(39,2.4),4),g1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],A2=.7,X4=.4;function Z4(t,o,e){return Hh.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[r,s]=me(n.frame,o,e);return Math.abs(s)>n.strip?!1:t===n.a?r>=0&&r<=n.cross+A2:r>=n.cross-A2&&r<=n.length})}function K4(t,o,e){for(const n of Hh){if(t!==n.a&&t!==n.b)continue;const[r,s]=me(n.frame,o,e);if(r<0||r>n.length||Math.abs(s)>n.mouth)continue;const a=t===n.a?1:-1;if((r-n.cross)*a<X4)continue;const d=Math.max(-n.strip+.05,Math.min(n.strip-.05,s));return{to:a>0?n.b:n.a,spot:pt(n.frame,r,d),back:pt(n.frame,n.cross-a*.8,d)}}return null}const[zr,Sr]=bd.points,Pr=a0([(zr[0]+Sr[0])/2,(zr[1]+Sr[1])/2],[Sr[1]-zr[1],zr[0]-Sr[0]]);function J4(t,o,e,n){if(t!=="coast")return null;const[r,s]=me(Pr,o,e),a=Math.sin(n)*Pr.ax-Math.cos(n)*Pr.az;return Math.abs(r)>.75||Math.abs(s)>.6||a*-Math.sign(r)<.6?null:pt(Pr,-Math.sign(r)*1.1,0)}const j0=t=>document.getElementById(t);function v1(t,o){j0("loader-bar").style.width=Math.round(t*100)+"%",j0("loader-text").textContent=o}function Vi(t){const o=j0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",j0("loader").hidden=!0}const Q4=()=>new Promise(t=>requestAnimationFrame(()=>t()));function t6(t,o){if(os(Uo[1],t,o)||os(Uo[2],t,o))return"Calle Elena · covered walkway";if(os(Uo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>g0.x0&&t<g0.x1&&o>g0.z0&&o<g0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(R0(t,o,Ja)||R0(t,o,Qa))return"Main car park · provisional";if(t>-92&&N1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const r of ms){const s=yn(r,t,o).d;s<n&&(n=s,e=r.name)}return e}const Es={elena:{views:[...Qi,...lc],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:$h,bounds:V4,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Uh,bounds:$4,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:Oh,bounds:H4,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function e6(){var Fe;Jd(),Qd();const t=F3(),o=(Fe=t.cam)==null?void 0:Fe.toUpperCase();let e=["eva","jorge","coast"].find(mt=>Es[mt].views.some(Jt=>Jt.id===o))??"elena";const n=()=>Es[e].views[0];Pf();{const mt=new URLSearchParams(location.search);mt.get("el")&&(Oa.el=Number(mt.get("el"))),mt.get("az")&&(Oa.az=Number(mt.get("az")))}p1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=j0("view"),s=new Ql(t.time?{time:t.time}:{});t.quality?s.value.quality=t.quality:p1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(s.value.quality=Ql.defaultQuality(!0)),(t.cam||!t.hud)&&(s.value.flashlight=!1);let a;try{a=new i5(r,()=>s.value)}catch(mt){Vi("WebGL 2 is required. "+mt.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){Vi("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const d=j0("s-view"),l=new URLSearchParams(location.search).get("review");function m(mt){a.view=mt==="clay"||mt==="material"?mt:"finished",d.value=a.view}m(l),d.addEventListener("change",()=>{m(d.value);const mt=new URL(location.href);a.view==="finished"?mt.searchParams.delete("review"):mt.searchParams.set("review",a.view),history.replaceState(history.state,"",mt)});const g=a.renderer,u=new Yi,c=new $d(62,16/9,.05,400);u.add(c),v1(.05,"Lighting the sky");const i=new m5(g);u.add(i.dome);const f=new Ud(16777215,1);f.castShadow=!0,u.add(f,f.target),a.sun=f;const v=new Od(16773596,0,22,.42,.55,1.6);v.position.set(.12,-.18,0),v.target.position.set(0,-.3,-4),c.add(v,v.target);let h=n().shafts??1,x=n().warm??0;const b={x0:-203,x1:-137,z0:-4,z1:47};let y=!1,k=0;a.viewEV=n().ev??0;let z=Fl(s.value.time);const S=()=>Es[e].bounds??(y?b:[void 0,l3,h3][k]),p=()=>{Af(f,z.dir,Wn[s.value.quality].shadowSize,S()),g.shadowMap.needsUpdate=!0},M=()=>k>0&&s.value.time==="golden"?.85:x,P=()=>{l0.uSkyWarm.value=M(),z=Fl(s.value.time),f.color.copy(z.colour),f.intensity=l0.uSunIntensity.value,a.sunColor.copy(z.colour).multiplyScalar(l0.uSunIntensity.value/7),a.shaftGain=(s.value.time==="golden"?3.45:1)*h,a.flare=s.value.time==="midday"?.5:1,p(),i.refreshEnvironment(u);const mt=Math.max(.1,Math.sin(z.sun.elevation*Math.PI/180)),Jt=l0.uSunIntensity.value*Math.pow(mt,.6)*.42*(1+.9*l0.uSkyWarm.value);l0.uGroundBounce.value.setRGB(z.colour.r*.4*Jt,z.colour.g*.26*Jt,z.colour.b*.17*Jt)},A=Wn[s.value.quality];a.setQuality(A);const G=()=>Math.min(window.devicePixelRatio||1,2),T=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],_=()=>{const[mt,Jt]=T();a.fit(mt,Jt,t.w?1:G()),c.aspect=mt/Jt,c.fov=mt<Jt?78:62,c.updateProjectionMatrix()};_(),P(),v1(.15,"Building "+Es[e].name),await Q4();const E={elena:async()=>{var Ye;const mt=If().catch(xe=>(console.warn("Miguel banana unavailable",xe),null)),Jt=await W4(u,(xe,De)=>v1(.15+.7*xe,De),Wn[s.value.quality]),Ie=await mt;return Ie&&((Ye=Jt.group.getObjectByName("W1"))==null||Ye.add(Ie)),Jt},eva:async()=>(await jc(async()=>{const{buildEva:mt}=await import("./index-Chtc4oPe.js");return{buildEva:mt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(u),jorge:async()=>(await jc(async()=>{const{buildJorge:mt}=await import("./index-CggRRd6q.js");return{buildJorge:mt}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(u),coast:async()=>(await jc(async()=>{const{buildCoast:mt}=await import("./index-BWsy_4-t.js");return{buildCoast:mt}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(u)},D={},R=async mt=>{const Jt=D[mt];if(Jt)return Jt;const Ie=await E[mt](),Ye=Ie.walkable;return Ie.walkable=(xe,De)=>Ye(xe,De)||Z4(mt,xe,De),D[mt]=Ie};let j=await R(e);a.setAirBoxes(j.airs),g.shadowMap.needsUpdate=!0;const q=new C4({walkable:(mt,Jt)=>j.walkable(mt,Jt),groundY:(mt,Jt)=>j.groundY(mt,Jt),slide:(mt,Jt)=>{var Ie;return(Ie=j.slide)==null?void 0:Ie.call(j,mt,Jt)}});function C(mt=!1){var ze;const Jt=e==="elena"&&(k>0?q.x>-103||q.z<-15:q.x>-95||q.z<-25),Ie=k===2?q.z>22&&q.x>-48:q.z>28&&q.x>-42,Ye=Jt?Ie?2:1:0,xe=y?3:0,De=e==="elena"&&!Jt&&q.x>-195-xe&&q.x<-143+xe&&q.z>1-xe&&q.z<37+xe;(Ye!==k||De!==y)&&(y=De,k=Ye,l0.uSkyWarm.value!==M()?P():p()),(ze=j.sections)!=null&&ze.update(q.x,q.z,mt)&&(g.shadowMap.needsUpdate=!0)}const F=new N4(j.emitters);F.setEnabled(s.value.sound);let N=Es[e].bounds?Es[e].views.find(mt=>mt.id===o):C3(t.cam)??Y4(t.cam)??null;const $=(mt,Jt=!0)=>{q.teleport(mt.x,mt.z,mt.yaw,mt.pitch,mt.y),C(!0);const Ie=mt.time??"golden";Jt&&(a.viewEV=mt.ev??0);const Ye=mt.sunEl??NaN,xe=mt.sunAz??NaN;Jt&&(x=mt.warm??0);const De=Jt?M():l0.uSkyWarm.value,ze=!(Object.is(Cn.el,Ye)&&Object.is(Cn.az,xe))||De!==l0.uSkyWarm.value;if(l0.uSkyWarm.value=De,Jt&&(h=mt.shafts??1,a.shaftGain=(s.value.time==="golden"?3.45:1)*h,Cn.el=Ye,Cn.az=xe),Jt&&(!t.time&&s.value.time!==Ie||ze)){t.time||(s.value.time=Ie),P();const h0=document.getElementById("s-time");h0&&(h0.value=Ie)}if(a.glareWorld=null,a.glareAmt=0,Jt&&mt.glare){q.apply(c,0,0),c.updateMatrixWorld();const u0=new it(mt.glare[0]*2-1,mt.glare[1]*2-1,.5).unproject(c).sub(c.position).normalize();a.glareWorld=c.position.clone().addScaledVector(u0,11),a.glareAmt=mt.glare[2]}const e0=j0("compare");e0.src="photos-ref/"+mt.photo+".jpg"};$(N??n(),!!N);const V=t3(location.search),Y=!!V&&j.walkable(V[0],V[1]);Y&&(q.teleport(...V),a.glareWorld=null,a.glareAmt=0,C(!0));for(const mt of document.querySelectorAll(".to-base")){const Jt=()=>{mt.href=Il(q,(N==null?void 0:N.id)??null)};for(const Ie of["pointerdown","contextmenu","focus","click"])mt.addEventListener(Ie,Jt)}q.apply(c,0,0),v1(.92,"Compiling shaders"),await g.compileAsync(u,c),v1(1,"Ready"),j0("loader").hidden=!0;let H=t.autostart||!t.hud?"play":"title",yt=!!N&&(!t.hud||t.autostart)&&!t.hud;const qt=new Set,Pt={move:new q0,run:!1,crouch:!1,lookDX:0,lookDY:0};let At=!1,$t=!1;const Nt={id:-1,x:0,y:0,cx:0,cy:0},pe={id:-1,x:0,y:0};let Wt=!1,ce=0,we=0;const te=.0022,Ht=j0("hud"),Re=j0("panel"),le=j0("title"),Qt=mt=>{const Jt=j0("toast");Jt.textContent=mt,Jt.classList.add("show"),clearTimeout(Qt.h),Qt.h=window.setTimeout(()=>Jt.classList.remove("show"),1800)};let ye;const _e=mt=>{H=mt,ye==null||ye.setEnabled(mt==="play"&&t.hud),le.hidden=mt!=="title",Ht.hidden=mt==="title"||!t.hud,Re.hidden=mt!=="pause",mt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};_e(H),V&&!Y&&Qt("You can't stand at that spot in Afterlight yet");const ge=()=>{H==="play"&&s.value.sound&&F.start()};window.addEventListener("click",ge),window.addEventListener("pointerdown",ge),window.addEventListener("touchend",ge,{passive:!0});const se=()=>{if(!(p1||!t.hud))try{const mt=r.requestPointerLock();mt&&typeof mt.catch=="function"&&mt.catch(()=>{})}catch{}};j0("explore").addEventListener("click",()=>{yt=!1,_e("play"),se()});const Xt=()=>_e("pause");j0("title-gear").addEventListener("click",Xt),j0("btn-pause").addEventListener("click",Xt),j0("panel-close").addEventListener("click",()=>_e(le.hidden||H!=="title"?"play":"title")),j0("btn-resume").addEventListener("click",()=>{_e("play"),se()}),j0("btn-restart").addEventListener("click",()=>{$(n()),_e("play"),se(),Qt(Es[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&H==="play"&&!p1&&!(ye!=null&&ye.isBusy())&&_e("pause")}),r.addEventListener("click",()=>{H==="play"&&!document.pointerLockElement&&se()}),window.addEventListener("keydown",mt=>{var Jt,Ie;ye!=null&&ye.isBusy()||(mt.repeat||ge(),qt.add(mt.code),mt.code==="Escape"&&(H==="pause"?(_e("play"),se()):H==="play"&&_e("pause")),H==="play"&&(mt.code==="KeyF"&&!mt.shiftKey&&(s.set("flashlight",!s.value.flashlight),Qt(s.value.flashlight?"Torch on":"Torch off")),mt.code==="KeyF"&&mt.shiftKey&&((Ie=(Jt=document.documentElement).requestFullscreen)==null||Ie.call(Jt)),mt.code==="KeyG"&&(s.set("bounce",!s.value.bounce),Qt(s.value.bounce?"Bounced light on":"Bounced light off")),mt.code==="KeyC"&&(At=!At),mt.code==="KeyP"&&fe()))}),window.addEventListener("keyup",mt=>qt.delete(mt.code)),window.addEventListener("blur",()=>qt.clear()),document.addEventListener("mousemove",mt=>{H==="play"&&(document.pointerLockElement===r?(Pt.lookDX+=mt.movementX*te,Pt.lookDY+=mt.movementY*te):Wt&&(Pt.lookDX+=(mt.clientX-ce)*te*1.4,Pt.lookDY+=(mt.clientY-we)*te*1.4,ce=mt.clientX,we=mt.clientY))}),r.addEventListener("mousedown",mt=>{Wt=!0,ce=mt.clientX,we=mt.clientY}),window.addEventListener("mouseup",()=>Wt=!1);const et=j0("stick"),St=et.querySelector("i");et.addEventListener("touchstart",mt=>{const Jt=mt.changedTouches[0],Ie=et.getBoundingClientRect();Nt.id=Jt.identifier,Nt.cx=Ie.left+Ie.width/2,Nt.cy=Ie.top+Ie.height/2,Nt.x=(Jt.clientX-Nt.cx)/(Ie.width/2),Nt.y=(Jt.clientY-Nt.cy)/(Ie.height/2),mt.preventDefault()},{passive:!1});const ut=mt=>{for(const Jt of Array.from(mt.changedTouches))if(Jt.identifier===Nt.id){const Ie=et.getBoundingClientRect();let Ye=(Jt.clientX-Nt.cx)/(Ie.width/2),xe=(Jt.clientY-Nt.cy)/(Ie.height/2);const De=Math.hypot(Ye,xe);De>1&&(Ye/=De,xe/=De),Nt.x=Ye,Nt.y=xe,St.style.transform="translate("+Ye*34+"px,"+xe*34+"px)"}else Jt.identifier===pe.id&&(Pt.lookDX+=(Jt.clientX-pe.x)*.0048,Pt.lookDY+=(Jt.clientY-pe.y)*.0048,pe.x=Jt.clientX,pe.y=Jt.clientY);mt.preventDefault()},Et=mt=>{for(const Jt of Array.from(mt.changedTouches))Jt.identifier===Nt.id&&(Nt.id=-1,Nt.x=Nt.y=0,St.style.transform=""),Jt.identifier===pe.id&&(pe.id=-1)};r.addEventListener("touchstart",mt=>{if(H!=="play")return;const Jt=mt.changedTouches[0];pe.id<0&&(pe.id=Jt.identifier,pe.x=Jt.clientX,pe.y=Jt.clientY),mt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",ut,{passive:!1}),window.addEventListener("touchend",Et),window.addEventListener("touchcancel",Et),j0("btn-crouch").addEventListener("click",()=>At=!At),j0("btn-run").addEventListener("click",()=>{$t=!$t,j0("btn-run").classList.toggle("on",$t)}),j0("btn-torch").addEventListener("click",()=>s.set("flashlight",!s.value.flashlight));const Ct=[["exposure",mt=>(mt>=0?"+":"")+mt.toFixed(1)+" EV"],["bodycam",mt=>Math.round(mt*100)+"%"],["motion",mt=>Math.round(mt*100)+"%"],["sharpness",mt=>Math.round(mt*100)+"%"]];for(const[mt,Jt]of Ct){const Ie=j0("s-"+mt),Ye=j0("o-"+mt);Ie.value=String(s.value[mt]),Ye.textContent=Jt(Number(Ie.value)),Ie.addEventListener("input",()=>{s.set(mt,Number(Ie.value)),Ye.textContent=Jt(Number(Ie.value))})}const Lt=j0("s-quality"),Bt=()=>Lt.querySelectorAll("button").forEach(mt=>mt.classList.toggle("on",mt.dataset.q===s.value.quality));Bt(),Lt.querySelectorAll("button").forEach(mt=>mt.addEventListener("click",()=>{const Jt=mt.dataset.q;s.set("quality",Jt),a.setQuality(Wn[Jt]),_(),P(),Bt(),Qt(Wn[Jt].label)}));const Ot=j0("s-time");Ot.value=s.value.time,Ot.addEventListener("change",()=>{s.set("time",Ot.value),P()});const ne=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[mt,Jt]of ne){const Ie=j0(mt);Ie.checked=!!s.value[Jt],Ie.addEventListener("change",()=>s.set(Jt,Ie.checked))}s.on((mt,Jt)=>{for(const[Ie,Ye]of ne)Ye===Jt&&(j0(Ie).checked=!!mt[Ye]);Jt==="sound"&&(F.setEnabled(mt.sound),mt.sound&&F.start())});const re=j0("photo-views");for(const mt of[...Qi,...lc,...Oh,...Uh,...$h]){const Jt=document.createElement("button");Jt.innerHTML="<b>"+mt.id+"</b>"+mt.label,Jt.title=mt.note+" ("+mt.photo+")",Jt.addEventListener("click",()=>{_e("play"),se();const Ie=Object.keys(Es).find(Ye=>Es[Ye].views.includes(mt));Ie===e?$(mt):t0(Ie,()=>$(mt))}),re.appendChild(Jt)}const oe=j0("t-compare");oe.addEventListener("change",()=>j0("compare").hidden=!oe.checked);const fe=()=>{a.render(u,c,{time:performance.now()/1e3,dt:1/60});const mt=r.toDataURL("image/jpeg",.92),Jt=document.createElement("a"),Ie=new Date,Ye=xe=>String(xe).padStart(2,"0");Jt.download="villacana-"+Ie.getFullYear()+"-"+Ye(Ie.getMonth()+1)+"-"+Ye(Ie.getDate())+"T"+Ye(Ie.getHours())+"-"+Ye(Ie.getMinutes())+"-"+Ye(Ie.getSeconds())+".jpg",Jt.href=mt,Jt.click(),Qt("Still saved")};j0("btn-save").addEventListener("click",fe),t.hud&&(ye=Zd({source:"afterlight",scene:u,camera:c,canvas:r,ignoreObject:i.dome,standing:()=>({position:[q.x,q.y,q.z],view:"first"}),links:()=>({openUrl:new URL(e3(q,(N==null?void 0:N.id)??null),location.href).href,inspectUrl:new URL(Il(q,(N==null?void 0:N.id)??null),location.href).href}),resetInput:()=>{qt.clear(),Wt=!1,Nt.id=pe.id=-1,Nt.x=Nt.y=0},draw:()=>a.render(u,c,{time:performance.now()/1e3,dt:1/60}),onBusyChange:mt=>{mt&&document.pointerLockElement&&document.exitPointerLock()}}),ye.setEnabled(H==="play")),window.addEventListener("resize",_);const ie=j0("veil");let $e=!1,Me=0;const Kt=mt=>new Promise(Jt=>setTimeout(Jt,mt)),We=async(mt,Jt)=>{if(!$e){$e=!0,Me=performance.now(),ie.textContent=mt,ie.classList.add("on");try{await Kt(200),await Jt()}finally{$e=!1,ie.classList.remove("on")}}},t0=(mt,Jt,Ie)=>We(D[mt]?"":"Opening "+Es[mt].name,async()=>{let Ye;try{const xe=!D[mt];Ye=await R(mt),xe&&F.add(Ye.emitters)}catch(xe){console.warn("Could not open "+mt,xe),Ie==null||Ie(),Qt("Could not open "+Es[mt].name+". Check your connection");return}u.remove(j.group),u.add(Ye.group),j=Ye,e=mt,N=n(),y=!1,k=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(j.airs),P(),Jt(),C(!0),q.apply(c,0,0),await g.compileAsync(u,c),g.shadowMap.needsUpdate=!0}),Je=(mt,Jt)=>q.teleport(mt,Jt,q.yaw*180/Math.PI,q.pitch*180/Math.PI),v0=()=>{if($e)return;const mt=K4(e,q.x,q.z);if(mt){t0(mt.to,()=>Je(...mt.spot),()=>Je(...mt.back));return}const Jt=J4(e,q.x,q.z,q.yaw);Jt&&We("",()=>Je(...Jt))};let ae=performance.now(),ve=0,Ee=0,ke=0,Le=0,Ge="",Te=0;const Ce={camera:c,pipeline:a,scene:u,store:s,player:q,frames:0,fps:0,openPanel:Xt,goHero:$,updateSections:C,get world(){return j},get region(){return e},get moving(){return $e},builds:()=>D};window.__pilot=Ce;const Ue=mt=>{const Jt=Math.min(.1,(mt-ae)/1e3);if(ae=mt,$e&&ie.classList.contains("on")&&mt-Me>200){requestAnimationFrame(Ue);return}const Ie=mt/1e3;l0.uTime.value=Ie;const Ye=s.value;if(l0.uBounce.value+=((Ye.bounce?1:0)-l0.uBounce.value)*Math.min(1,Jt*6),v.intensity=Ye.flashlight?14:0,$e)q.speed=0;else if(H==="play"&&!yt){const xe=De=>qt.has(De)?1:0;Pt.move.set(xe("KeyD")-xe("KeyA")+Nt.x,xe("KeyW")+xe("ArrowUp")-xe("KeyS")-xe("ArrowDown")-Nt.y),Pt.lookDX+=(xe("ArrowRight")-xe("ArrowLeft"))*Jt*1.8,Pt.run=qt.has("ShiftLeft")||qt.has("ShiftRight")||$t||Math.hypot(Nt.x,Nt.y)>.95,Pt.crouch=At,q.update(Jt,Pt,Ye.motion),v0()}else H==="title"&&(Pt.lookDX=Math.sin(Ie*.15)*6e-4,Pt.lookDY=0,Pt.move.set(0,0),q.update(Jt,Pt,Ye.motion));if(Pt.lookDX=0,Pt.lookDY=0,q.apply(c,yt?0:Ye.motion,Ie),C(),i.follow(c),F.update(c.position.x,c.position.y,c.position.z,q.yaw,j.coverAt(q.x,q.z),Ie),H==="play"&&t.hud){const xe=Es[e].place??t6(q.x,q.z);xe!==Ge&&(Ge=xe,Te=Ie,j0("place").textContent=xe),j0("place").style.opacity=Ie-Te<3.5?"1":"0"}j.motes.group.visible=Ye.shafts,j.motes.bind(f,a.height/(2*Math.tan(c.fov*Math.PI/360))),a.render(u,c,{time:Ie,dt:Jt}),ve++,Le++,ke+=Jt,ke>1&&(Ee=Le/ke,Le=0,ke=0),Ce.frames=ve,Ce.fps=Math.round(Ee),requestAnimationFrame(Ue)};q.onStep=mt=>F.step(j.surfaceAt(q.x,q.z),mt,Pt.crouch),requestAnimationFrame(Ue)}e6().catch(t=>Vi(String(t&&t.message?t.message:t)));export{l0 as G,Ke as M,Bh as a,q4 as b,B4 as c,I1 as d,th as e,_4 as f,S4 as g,p6 as l,Ut as m,vc as p,Yt as r,D0 as x};
