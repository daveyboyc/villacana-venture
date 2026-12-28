const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-C9irx4-5.js","./materials-BRHEgW3P.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-B4AUiir1.js","./middle_pool-CGRLdWa7.js","./geom-D4LPiKKG.js","./materials-Dgo-TP5U.js","./slice-buildings-BUMhUZZm.js","./main-pool-lawn-Di2M55BC.js","./silvia-paving-Ya0-RVRF.js","./notes-tool-BrRLUjo3.js","./notes-export-BFSnyJ-K.js","./play-notes-store-C9-3gUoS.js","./notes-tool-C438SVc1.css","./catalog-CuirACE0.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-quZpzo7Z.js","./index-CrfikrLT.js","./slice-ground-C-QAGnKv.js","./middle-pool-CDWlQnVF.js"])))=>i.map(i=>d[i]);
var ld=Object.defineProperty;var hd=(t,o,e)=>o in t?ld(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var Ae=(t,o,e)=>hd(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{N as $i,O as I0,P as s0,Q as pt,R as ge,S as Yo,T as I1,U as _2,s as dd,V as C0,W as gs,X as wn,Y as bo,K as Za,Z as fd,$ as ya,a0 as mo,a1 as O1,a2 as Dr,a3 as pd,a4 as ud,a5 as Ui,a6 as Vo,a7 as On,m as Na,a8 as Zs,a9 as Oi,n as io,aa as G2,ab as no,ac as v1,ad as O0,ae as md,af as gd,ag as kt,ah as Ma,ai as ds,aj as xo,ak as Hi,al as Tc,am as _1,an as vi,ao as rn,ap as E2,aq as on,ar as T2,as as vd,at as j2,au as wi,av as wd,aw as xd,ax as Wr,ay as bd,az as xi,aA as Lr,aB as sn,t as yd,_ as jc}from"./middle_pool-CGRLdWa7.js";import{C as me,V as ls,a as rt,D as Md,R as Yi,H as hc,B as uo,F as G0,O as kd,S as Xi,M as r0,b as Zi,W as q2,L as C1,c as W0,d as Y0,U as bi,A as zd,e as Sd,f as Pd,N as Ad,g as Id,P as _d,h as Gd,i as Ed,I as ks,j as Td,k as jd,l as qd,m as Dd,n as Xn,o as D2,p as W2,q as Wd,r as Ld,s as jo,G as Io,t as H1,u as Fe,v as zl,w as Ki,x as Js,Q as _s,y as hn,z as Rd,E as Cd,J as Ji,K as Lo,T as En,X as Rr,Y as Ms,Z as Cr,_ as dc,$ as da,a0 as Fd,a1 as Sl,a2 as Fr,a3 as Qo,a4 as Nd,a5 as L2,a6 as Pl,a7 as Mn,a8 as Al,a9 as un,aa as R2,ab as Vd,ac as Bd,ad as $d,ae as Ud,af as Od,ag as Hd}from"./materials-BRHEgW3P.js";import{c as zo,d as cn,a as es,b as fc,t as Yd,e as va,p as Xd,f as qc,g as Ln,l as Il,h as Zd,i as Ar,m as Kd}from"./notes-tool-BrRLUjo3.js";import{a as Jd}from"./asset-DmZE65Zp.js";import{b as Qd}from"./play-notes-store-C9-3gUoS.js";import{m as t3,r as e3,b as _l,a as o3}from"./site-links-BFOZq_-j.js";import"./geom-D4LPiKKG.js";import"./notes-export-BFSnyJ-K.js";const ns={axis:$i.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},T0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:I0.end,stoneFrom:I0.across[0]}},Gl={along:8*T0.ramp.pitch-T0.gate,across:2*T0.ramp.pitch-(T0.ramp.crossPhase+1.5*T0.ramp.pitch)},pe=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:El,apron:Dc,lane:Wc}=ns,C2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${El.along.map(pe)}));
  vec2 d = p - vec2(${El.origin.map(pe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${pe(ns.crossing)};
  pitch = apron ? ${pe(Dc.pitch)} : ${pe(Wc.pitch)};
  edge = (apron ? ${pe(Dc.edge)} : ${pe(Wc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${pe(ns.slot)} : ${pe(ns.crossing)}),
              w.y + (apron ? ${pe(Dc.crossPhase)} : ${pe(Wc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${pe(ns.slot)}) < ${pe(ns.slotHalfBand)}
      || abs(w.x-${pe(ns.crossing)}) < ${pe(ns.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Tl,ramp:s3,porch:jl}=T0,n3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${pe(Tl.phase)},0.);
  vec2 landing = (p + vec2(${pe(Gl.along)},${pe(Gl.across)}))
                  * (${pe(Tl.pitch)}/${pe(s3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${pe(jl.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${pe(jl.insert)}) return clay;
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
`,fa=s0(ns.axis.origin,ns.axis.along),xs=(t,o)=>ge(fa,t,o),P0=(t,o)=>pt(fa,t,o),F2=30,a3=s0(zo.foot,[zo.toward[0]-zo.foot[0],zo.toward[1]-zo.foot[1]]),Qi=t=>pt(a3,F2,-t),uc=xs(...Qi(0))[0],Ka=[[2,.85],[6.4,.95],[ns.slot,.57],[ns.crossing,.57],[uc,.6]];function Va(t){for(let o=1;o<Ka.length;o++){const[e,n]=Ka[o-1],[r,s]=Ka[o];if(t<=r)return n+(s-n)*Math.max(0,(t-e)/(r-e))}return .6}function r3(t,o){const[e,n]=xs(t,o);return e>=2&&e<uc&&Math.abs(n)<1.15?Va(e):void 0}function c3(t,o){const[e,n]=xs(t,o);return e>=2.2&&e<uc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function yi(t,o){const[e,n]=xs(t,o);return e<25.6&&Math.abs(n)<2.3}function i3(t,o){const[e,n]=xs(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function l3(t,o){const[e,n]=xs(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function ts(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const Rn={x:-170.47,z:63.99,turn:-45,soil:.6};function N2(){const t=$i.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const V2=-.54,us=t=>t+V2,Ro={x0:-125,x1:36,z0:-86,z1:103},h3={x0:-124,x1:-14,z0:-84,z1:52},d3={x0:-56,x1:36,z0:4,z1:104},[Nr,G1]=Yo.wall.points,w1=Math.hypot(G1[0]-Nr[0],G1[1]-Nr[1]),is=s0(G1,[G1[0]-Nr[0],G1[1]-Nr[1]]);function co(t,o){return pt(is,t,-o)}function F1(t,o){const[e,n]=ge(is,t,o);return[e,-n]}const Lc=I1.frame.origin,ql=I1.frame.toward,Hn=s0(Lc,[ql[0]-Lc[0],ql[1]-Lc[1]]);function mn(t,o){return pt(Hn,t,o)}function f3(t,o){return ge(Hn,t,o)}const mc=t=>{const o=_2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Ja=_2.mainParkingRing,Vr=mc("picasso"),N1=mc("picasso-beach-lane"),Nn=mc("picasso-access"),Br=mc("bolivia"),E1=N1[0],$r=N1[N1.length-1],Ba=Math.hypot($r[0]-E1[0],$r[1]-E1[1]),$a=s0(E1,[$r[0]-E1[0],$r[1]-E1[1]]);function Cs(t,o){return pt($a,t,-o)}function B2(t,o){const[e,n]=ge($a,t,o);return[e,-n]}const Qa=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Us=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],Ur=Yo.island.centre,$2=Yo.island.radius,Dl=Math.atan2(-Hn.cz,-Hn.cx),Wl=Math.atan2(-is.az,-is.ax),[Rc,Ll]=Yo.centreRow.points,Mi=s0(Rc,[Ll[0]-Rc[0],Ll[1]-Rc[1]]),p3=Math.atan2(Mi.az,Mi.ax),[Cc,Rl]=Yo.southRow.points,u3=s0(Cc,[Rl[0]-Cc[0],Rl[1]-Cc[1]]),U2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=mn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Dl,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=mn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Dl,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,r]=pt(Mi,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:r,angle:p3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Wl,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Wl,length:3.9,width:1.72,height:1.46,seed:.78}],V1=cn.centreRowPalms.items.map(t=>t.at),m3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],g3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],v3=es.parterre.corners,ki=wn.mouth.bollard;function _t(t,o){let e=dd(t,o)+V2;const[n,r]=xs(t,o);if(n>=122&&n<=130&&Math.abs(r)<=4){const s=bo((128-n)/5,0,1);e=e+(-.27-e)*s*bo((4-Math.abs(r))/1.5,0,1)}return e}function w3(t,o){const[e,n]=xs(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Ro.x0&&t<=Ro.x1&&o>=Ro.z0&&o<=Ro.z1&&(C0(t,o,Ja)||C0(t,o,Qa)||C0(t,o,Us)||gs(t,o,Nn)<=5.5||gs(t,o,Vr)<=7.5||gs(t,o,N1)<=6.5||gs(t,o,Br)<=6))}function x3(t,o){if(!w3(t,o))return;let e=_t(t,o);const[n,r]=F1(t,o);if(n>=-.8&&n<=27){const d=n>=2&&n<=10.2?-2.4:0,l=n>=14?2.6:1.65;r>=d&&r<=l&&(e+=.12*bo((27-n)/2.2,0,1))}const[s,a]=B2(t,o);if(s>=0&&s<=Ba&&a>=-2.95&&a<=-1.65&&(e+=.12),C0(t,o,Us)){const[,d]=ge(u3,t,o);if(d>=1.95&&d<=3.25)e+=.28*bo((d-1.95)/1.3,0,1);else if(d>3.25){const l=bo((d-3.25)/2.4,0,1);e+=.28*(1-l)+.02*l}}return e}function b3(t,o,e=.28){for(const n of U2){const r=t-n.x,s=o-n.z,a=Math.cos(n.angle),d=Math.sin(n.angle),l=r*a+s*d,p=-r*d+s*a;if(Math.abs(l)<n.length*.5+e&&Math.abs(p)<n.width*.5+e)return!0}return!1}function y3(t,o){if(t<Ro.x0||t>Ro.x1||o<Ro.z0||o>Ro.z1)return!1;let e=!1;const[n,r]=xs(t,o);n>=122.3&&n<=141.5&&Math.abs(r)<(n<134?.68:1.55)&&(e=!0),!e&&gs(t,o,Nn)<=.85&&(e=!0),!e&&(C0(t,o,Ja)||C0(t,o,Qa))&&(e=!0),!e&&C0(t,o,Us)&&(e=!0),!e&&(gs(t,o,Br)<=2.3||gs(t,o,Vr)<=2.75)&&(e=!0);const[s,a]=B2(t,o);if(!e&&s>=-1.5&&s<=Ba+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[d,l]=F1(t,o);if(d>=-w1-.25&&d<=.35&&Math.abs(l)<.45)return!1;const[p,g]=f3(t,o);if(!(p>=74.7&&p<=78.3)&&p>=.5&&p<=105.5&&Math.abs(g-3.2)<.42||Math.hypot(t-Ur[0],o-Ur[1])<$2+.35)return!1;for(const[i,c]of V1)if(Math.hypot(t-i,o-c)<.85)return!1;if(C0(t,o,m3)||C0(t,o,g3)||C0(t,o,v3)||b3(t,o))return!1;for(const[i,c]of[[-10.1,49.2],[-9.1,50.6]]){const f=t-i,v=o-c,h=f*is.ax+v*is.az,w=-f*is.az+v*is.ax;if(Math.abs(h)<.78+.28&&Math.abs(w)<.56+.28)return!1}return!(Math.hypot(t-ki[0],o-ki[1])<.48)}const T1=93.6,x1=T1-fc.end,z0=-.27,b1=-fc.across[0],la=fc.risers.map(t=>T1-t),Ua=71.7,t1=123;function Ra(t,o){return o<b1?z0*la.filter(e=>t>e).length/la.length:z0*bo((t-x1)/fc.end,0,1)}function M3(t,o){const[e,n]=xs(t,o);return e>=Ua&&e<=t1&&Math.abs(n)<=.95?Ra(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?z0:x3(t,o)}function k3(t,o){const[e,n]=xs(t,o);return e>=64&&e<=t1+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||y3(t,o)}function Fc(t,o){const[e,n]=P0(t,o);return{x:e,z:n}}const z3=[[26,-.45,1.5],[29.7,-.45,1.5]],Tn=s0(Za.center,Za.forward),gn=(t,o)=>pt(Tn,t,o),O2=(t,o)=>ge(Tn,t,o),{beds:S3,openings:P3,doorway:Nc,paving:zi}=fd,Si=[...zi.sections,...z3],e1=Si.slice(1).flatMap(([t,o,e],n)=>{const[r,s,a]=Si[n];return r<t?[{a:r,b:t,l:s,r:o,t:a,s:e}]:[]});function Cl(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=O2(t,o),r=.23;if(e<-7.6||e>Si.at(-1)[0]-r)return!1;if(e<.35)return Math.abs(n)<Za.opening/2-r;const s=e1.find(d=>e<=d.b),a=(e-s.a)/(s.b-s.a);return n>s.l+(s.r-s.l)*a+r&&n<s.t+(s.s-s.t)*a-r}const H2=P3.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],r=e[1]-o[1],s=s0(o,[n,r]);return{...t,frame:s,mid:Math.hypot(n,r)*t.at}}),yo=s0([...T0.origin],[...T0.along]),fo=T0.end,y1=[0,10,18,20.78,22.212226,23.61,29.5,fo],hs=t=>-.88552083*Math.max(0,(t-29.5)/(fo-29.5)),Ks=(t,o=0)=>pt(yo,t,o+hs(t)),Vc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(T0.gate-T0.ramp.end)/13.2];function R0(t){const o=Math.max(1,y1.findIndex(e=>e>=t));return Vc[o-1]+(Vc[o]-Vc[o-1])*(t-y1[o-1])/(y1[o]-y1[o-1])}function gc(t,o){const[e,n]=ge(yo,t,o);return[e,n-hs(e)]}function A3(t,o){const[e,n]=gc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=fo&&Math.abs(n)<=1)return R0(e)}function I3(t,o){const[e,n]=gc(t,o);if(!(e<-.5||e>fo||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>fo-.45?.61:.77)}const _3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([r,s])=>pt(yo,r,s)));function G3(t,o){const[e,n]=ge(yo,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const E3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,r])=>{const[s,a]=Ks(Number(o));return{id:"W2-"+t,label:String(r),photo:"IMG_"+t,x:s,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),T3=[{s:11.45,c:-2.34,y:2.29,nx:-yo.ax,nz:-yo.az},{s:26.68,c:1.04,y:2.03,nx:-yo.cx,nz:-yo.cz}].map(({s:t,c:o,y:e,nx:n,nz:r})=>{const[s,a]=pt(yo,t,o);return{x:s,y:e,z:a,nx:n,nz:r,w:.69,text:"CALLE EVA"}}),M1={x0:-186,x1:-117,z0:10,z1:126},j3={x0:-250,x1:-100,z0:-20,z1:140},q3=36.4552,D3=-5.05,[W3,L3]=gn(-1.45,0),[R3,C3]=gn(12,.14),tl=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-153.77,z:38.905,yaw:325,pitch:-8,fov:67,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...E3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Fc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Fc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Fc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:W3,z:L3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:R3,z:C3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function F3(t){if(!t)return null;const o=t.toUpperCase();return tl.find(e=>e.id===o)??null}const Wn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ar={grain:.019,halo:.032,fringe:0,distort:.103},Fl={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function N3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=r=>{const s=t.get(r);return s?Number(s):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Wn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const f1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function rr(){const t=new Md(new Uint16Array(4),1,1,1);return t.format=Yi,t.type=hc,t.needsUpdate=!0,t}const d0={uTime:{value:0},uSunDir:{value:new rt(0,1,0)},uSunColor:{value:new me(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new me(.8,.6,.4)},uSkyZenith:{value:new me(.1,.2,.4)},uSkyMid:{value:new me(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new me(1,.5,.2)},uSkyGround:{value:new me(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:rr()},uProbeB:{value:rr()},uProbeC:{value:rr()},uProbeD:{value:rr()},uProbeOrigin:{value:new rt(0,0,0)},uProbeSize:{value:new rt(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ls(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ls(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ls(0,0,-100,1))},uGroundBounce:{value:new me(.25,.14,.08)},uSkyWarm:{value:0}},el=new uo;el.setAttribute("position",new G0([-1,-1,0,3,-1,0,-1,3,0],3));el.setAttribute("uv",new G0([0,0,2,0,0,2],2));const V3="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Y1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,B3=new kd(-1,1,1,-1,0,1),Y2=new Xi,ol=new r0(el,void 0);ol.frustumCulled=!1;Y2.add(ol);function Vs(t,o,e={}){return new Zi({vertexShader:V3,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Bs(t,o,e){ol.material=o,t.setRenderTarget(e),t.render(Y2,B3)}function Qs(t,o,e={}){return new q2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:hc,format:Yi,minFilter:C1,magFilter:C1,depthBuffer:!1,generateMipmaps:!1,...e})}const $3=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${Y1}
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
}`;class O3{constructor(o,e){Ae(this,"rt");Ae(this,"tmp");Ae(this,"gtao");Ae(this,"blur");Ae(this,"frame",0);this.rt=Qs(o,e,{type:bi}),this.tmp=Qs(o,e,{type:bi}),this.gtao=Vs($3,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new Y0},uProj:{value:new Y0},uRes:{value:new W0(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Vs(U3,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new W0(1/o,1/e)},uProjInv:{value:new Y0}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,r){const s=this.gtao.uniforms;s.tDepth.value=n,s.tG.value=r,s.uProjInv.value.copy(e.projectionMatrixInverse),s.uProj.value.copy(e.projectionMatrix),s.uFrame.value=this.frame++%16,Bs(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Bs(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const H3=`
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
}`;class X3{constructor(o,e){Ae(this,"down",[]);Ae(this,"up",[]);Ae(this,"downMat");Ae(this,"upMat");Ae(this,"levels",5);this.downMat=Vs(H3,{tSrc:{value:null},uTexel:{value:new W0},uClamp:{value:40}}),this.upMat=Vs(Y3,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new W0},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const r=Math.pow(2,n+1);this.down.push(Qs(o/r,e/r)),this.up.push(Qs(o/r,e/r))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,r){let s=e,a=n,d=r;for(let m=0;m<this.levels;m++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/a,1/d),Bs(o,this.downMat,this.down[m]),s=this.down[m].texture,a=this.down[m].width,d=this.down[m].height;let l=this.down[this.levels-1].texture,p=this.down[this.levels-1].width,g=this.down[this.levels-1].height;for(let m=this.levels-1;m>=0;m--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[m].texture,this.upMat.uniforms.uTexel.value.set(1/p,1/g),this.upMat.uniforms.uMix.value=m===this.levels-1?0:.85,Bs(o,this.upMat,this.up[m]),l=this.up[m].texture,p=this.up[m].width,g=this.up[m].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const Z3=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${Y1}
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
${Y1}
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
}`;class Q3{constructor(o,e){Ae(this,"merged");Ae(this,"ldr");Ae(this,"fxaa");Ae(this,"merge");Ae(this,"comp");this.merged=Qs(o,e,{generateMipmaps:!0,minFilter:Sd}),this.ldr=Qs(o,e,{type:bi}),this.fxaa=Vs(J3,{tSrc:{value:null},uRes:{value:new W0(o,e)}}),this.merge=Vs(Z3,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new Y0},uShaftRes:{value:new W0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ls(0,0,0,0)},uGRes:{value:new W0(o,e)}}),this.comp=Vs(K3,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new W0(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ar.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ar.halo},uFringe:{value:ar.fringe},uDistort:{value:ar.distort},uAutoExp:{value:1},uSunUV:{value:new rt},uSunCol:{value:new me},uFlare:{value:1},uGlare:{value:new rt},uWarm:d0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,r){this.merge.uniforms.uHazeCol.value.set(o,e,n,r)}mergeInputs(o,e,n,r,s,a,d,l,p,g=!1){const m=this.merge.uniforms;m.tDepth.value=d??null,m.uLocalDaylight.value=!!(g&&d&&(l!=null&&l.isPerspectiveCamera)&&!(l instanceof zd)&&!o.xr.isPresenting),l&&m.uLocalDaylight.value&&m.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(l.matrixWorld).multiply(l.projectionMatrixInverse),l&&(m.uNear.value=l.near,m.uFar.value=l.far),p&&m.uShaftRes.value.copy(p),m.tColor.value=e,m.tG.value=n,m.tAO.value=r,m.tShaft.value=s,m.tSSR.value=a,m.uAO.value=r?1:0,m.uShaft.value=s?1:0,m.uSSR.value=a?1:0,Bs(o,this.merge,this.merged)}finish(o,e,n,r,s){const a=this.comp.uniforms;a.uSunUV.value.copy(s.sunUV),a.uSunCol.value.copy(s.sunCol),a.uFlare.value=s.flare,s.glare?a.uGlare.value.copy(s.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=r,a.tG.value=s.gbuf,a.uCourt.value=s.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=s.ev,a.uBodycam.value=s.bodycam,a.uSharp.value=s.sharp,a.uGrain.value=s.grain,a.uTime.value=s.time,a.uTone.value=s.tone,a.uAutoExp.value=s.auto?1:0,Bs(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Bs(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const t5=`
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
}`;class e5{constructor(){Ae(this,"a",Qs(1,1));Ae(this,"b",Qs(1,1));Ae(this,"mat");Ae(this,"first",1);this.mat=Vs(t5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new W0(1,1)}})}get texture(){return this.a.texture}render(o,e,n,r,s,a){const d=this.mat.uniforms;d.tColor.value=e,d.tG.value=a,d.tPrev.value=this.a.texture,d.uDt.value=Math.min(s,.1),d.uFirst.value=this.first,d.uSize.value.set(n,r),this.first=0,Bs(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const so={segments:24,rectangles:8,mats:4,air:4};function o1(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Aa(t){return{value:Array.from({length:t},()=>new ls(0,0,0,0))}}function cr(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function o5(t){const o=cr(t,"section"),e=new Map;let n=0,r=0,s=0;for(const w of o.values()){e.set(w.id,cr(w.lanes,w.id+" lane")),cr(w.rectangles,w.id+" rectangle"),cr(w.mats,w.id+" mat");for(const x of w.lanes){if(x.pts.length<2)throw Error(`Empty lane ${w.id}/${x.id}`);n+=x.pts.length-1}r+=w.rectangles.length,s+=w.mats.length}o1("lane segments",n,so.segments),o1("rectangles",r,so.rectangles),o1("mats",s,so.mats);const a=Aa(so.segments),d=Aa(so.segments),l=Aa(so.rectangles),p=Aa(so.rectangles),g=Aa(so.rectangles),m=Aa(so.mats),i={value:new ls(0,0,0,0)};let c=0,f=0,v=0;for(const w of o.values()){const x=e.get(w.id);for(const y of[...x.keys()].sort()){const k=x.get(y);let z=0;for(let S=1;S<k.pts.length;S++){const[u,M]=k.pts[S-1],[P,A]=k.pts[S],G=Math.hypot(P-u,A-M);if(!(G>0&&Number.isFinite(G)&&k.hw>0))throw Error(`Invalid segment ${w.id}/${y}/${S-1}`);a.value[c].set(u,M,P,A),d.value[c++].set(k.hw,k.front,z,k.kind),z+=G}}for(const y of w.rectangles)l.value[f].set(y.f.ox,y.f.oz,y.f.ax,y.f.az),p.value[f].set(y.a0,y.a1,y.c0,y.c1),g.value[f++].set(y.kind,y.y,0,0);for(const y of w.mats)m.value[v].set(y.x,y.z,y.along,y.angle),i.value.setComponent(v++,y.across)}function h(w,x,y){var z,S;const k=(S=(z=e.get(w))==null?void 0:z.get(x))==null?void 0:S.pts;if(!(k!=null&&k[y])||!k[y+1])throw Error(`Missing paving axis ${w}/${x}/${y}`);return{value:new ls(...k[y],...k[y+1])}}return{segment:h,uniforms:{uLaneA:a,uLaneB:d,uRectA:l,uRectB:p,uRectC:g,uMatA:m,uMatAcross:i}}}const s5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${so.air}]; uniform vec4 uAirB[${so.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${Y1}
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
}`;class n5{constructor(o,e,n,r){Ae(this,"rt");Ae(this,"mat");Ae(this,"frame",0);Ae(this,"invVP",new Y0);o1("shaft air boxes",r.length,so.air),this.rt=Qs(o,e);const s=Array.from({length:so.air},()=>new ls),a=Array.from({length:so.air},()=>new ls);r.forEach((d,l)=>{s[l].set(d.cx,d.cz,d.halfLen,d.halfWidth),a[l].set(d.ax,d.az,d.density,d.height)}),this.mat=Vs(s5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new Y0},uCam:{value:new rt},uSunDir:{value:new rt},uSunColor:{value:new me},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:s},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s,a){const d=r.shadow.map;if(!d)return!1;const l=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),l.tDepth.value=n,l.tShadow.value=d.texture,l.uShadowMat.value.copy(r.shadow.matrix),l.uCam.value.copy(e.position),l.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),l.uSunColor.value.copy(s),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=e.near,l.uFar.value=e.far,l.uGain.value=a,l.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Bs(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const a5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${Y1}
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
}`;class r5{constructor(o,e,n){Ae(this,"rt");Ae(this,"mat");Ae(this,"frame",0);this.rt=Qs(o,e),this.mat=Vs(a5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new Y0},uProjInv:{value:new Y0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=r,a.tG.value=s,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Bs(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const c5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class i5{constructor(o,e){Ae(this,"renderer");Ae(this,"sceneRT");Ae(this,"width",2);Ae(this,"height",2);Ae(this,"preset",Wn.balanced);Ae(this,"caps");Ae(this,"ao",null);Ae(this,"shafts",null);Ae(this,"ssr",null);Ae(this,"bloom");Ae(this,"exposure",new e5);Ae(this,"comp");Ae(this,"debugMat",Vs(c5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Ae(this,"airs",[]);Ae(this,"sun",null);Ae(this,"sunColor",new me(1,1,1));Ae(this,"shaftGain",1);Ae(this,"flare",1);Ae(this,"glareWorld",null);Ae(this,"glareAmt",0);Ae(this,"glareV",new rt);Ae(this,"hazeDensity",.03);Ae(this,"hazeScale",1.1);Ae(this,"preRender",[]);Ae(this,"debug",null);Ae(this,"fixedExposure",null);Ae(this,"viewEV",0);Ae(this,"sunUV",new rt);Ae(this,"sunTmp",new rt);Ae(this,"camera",null);Ae(this,"shaftResV",new W0(1,1));this.settings=e;const n=new Pd({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Ad,n.outputColorSpace=Id,n.shadowMap.enabled=!0,n.shadowMap.type=_d,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const r=n.getContext(),s=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:s,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const o=d0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,r=1){let s=o*n,a=e*n;const d=this.preset.maxPixels,l=Math.min(1,Math.sqrt(d/(s*a)))*r;s=Math.max(2,Math.round(s*l)),a=Math.max(2,Math.round(a*l)),!(s===this.width&&a===this.height&&this.sceneRT)&&(this.width=s,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(s,a,!1),this.build())}build(){var p,g,m,i;const o=this.width,e=this.height,n=this.preset,r=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=r,(p=this.sceneRT)==null||p.dispose();const s=new Gd(o,e);s.type=Ed,this.sceneRT=new q2(o,e,{type:hc,format:Yi,count:2,samples:r,minFilter:C1,magFilter:C1,depthBuffer:!0,depthTexture:s,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((g=this.ao)==null||g.dispose(),this.ao=null,n.gtao!=="off"){const[c,f]=a(n.gtao==="half"?.5:1);this.ao=new O3(c,f)}(m=this.shafts)==null||m.dispose();const[d,l]=a(n.rayScale);if(this.shafts=new n5(d,l,n.steps,this.airs),(i=this.ssr)==null||i.dispose(),this.ssr=null,n.ssr!=="off"){const[c,f]=a(n.ssr==="half"?.5:1);this.ssr=new r5(c,f,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new X3(o,e),this.comp?this.comp.resize(o,e):this.comp=new Q3(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const r=this.renderer,s=this.settings();for(const i of this.preRender)i(r,o,e);this.camera=e,d0.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(o,e);const a=this.sceneRT.depthTexture,d=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let p=null;this.ao&&s.ao&&(this.ao.render(r,e,a,l),p=this.ao.rt.texture);let g=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(g=this.shafts.rt.texture);let m=null;this.ssr&&s.reflections&&(this.ssr.render(r,e,d,a,l),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,d,l,p,g,m,a,e,this.shaftRes(),this.courtEnabled(s)),this.finishFrom(this.comp.merged.texture,n,s),r.setRenderTarget(null)}finishFrom(o,e,n){const r=this.renderer;if(this.bloom.render(r,o,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const s=this.debugMat.uniforms;let a=o;s.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,s.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,s.uMode.value=2,s.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],s.uMode.value=2,s.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,s.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,s.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,s.uMode.value=2,s.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],s.uMode.value=2,s.uScale.value=.3),s.tSrc.value=a,Bs(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const s=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=s.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new rt(0,0,-1).applyQuaternion(this.camera.quaternion).dot(s)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const s=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),d=new rt(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(d)>0&&Math.abs(s.x)<.95&&Math.abs(s.y)<.95&&this.glareV.set(s.x*.5+.5,s.y*.5+.5,this.glareAmt)}this.comp.finish(r,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,r=this.settings();for(const m of this.preRender)m(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const s=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],d=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(n,e,s,d),l=this.ao.rt.texture);let p=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let g=null;return this.ssr&&r.reflections&&(this.ssr.render(n,e,a,s,d),g=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,d,l,p,g,s,e,this.shaftRes(),this.courtEnabled(r)),this.comp.merged.texture}}const Os=Math.PI/180;function l5(t,o,e){const r=t.getTime()/864e5+24405875e-1-2451545,s=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*Os,d=(s+1.915*Math.sin(a)+.02*Math.sin(2*a))*Os,l=(23.439-4e-7*r)*Os,p=Math.asin(Math.sin(l)*Math.sin(d)),g=Math.atan2(Math.cos(l)*Math.sin(d),Math.cos(d)),i=((280.46061837+360.98564736629*r)%360+e)*Os-g,c=o*Os,f=Math.sin(c)*Math.sin(p)+Math.cos(c)*Math.cos(p)*Math.cos(i),v=Math.asin(f),h=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(c)-Math.tan(p)*Math.cos(c))+Math.PI;return{elevation:v/Os,azimuth:(h/Os%360+360)%360}}function h5(t){const o=t.elevation*Os,e=t.azimuth*Os;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function d5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Os)+.15*Math.pow(o+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),s=Math.max(...r);return[r[0]/s,r[1]/s,r[2]/s]}const f5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Oa={el:NaN,az:NaN},Cn={el:NaN,az:NaN};function Nl(t){const o=f5[t],e=l5(new Date(o.when),q3,D3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Cn.el)&&Number.isFinite(Cn.az)&&(e.elevation=Cn.el,e.azimuth=Cn.az),Number.isFinite(Oa.el)&&(e.elevation=Oa.el),Number.isFinite(Oa.az)&&(e.azimuth=Oa.az);const n=h5(e),r=new rt(n[0],n[1],n[2]).normalize(),s=d5(t==="golden"?Math.min(e.elevation,d0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new me(s[0],s[1],s[2]);return d0.uSunDir.value.copy(r),d0.uSunColor.value.copy(a),d0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),d0.uSkyHorizon.value.setRGB(...o.horizon),d0.uSkyMid.value.setRGB(...o.mid),d0.uSkyZenith.value.setRGB(...o.zenith),d0.uSkyGlow.value.setRGB(...o.glow),d0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:r,colour:a}}const p5=`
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
}`;function Bl(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?Vl:Vl.replace("layout(location = 1) out highp vec4 gNormal;","");return new Zi({vertexShader:u5,fragmentShader:n,defines:e,uniforms:{uSunDir:d0.uSunDir,uSunColor:d0.uSunColor,uSkyHorizon:d0.uSkyHorizon,uSkyMid:d0.uSkyMid,uSkyGain:t?d0.uSkyGain:{value:1},uExpTex:d0.uExpTex,uSkyZenith:d0.uSkyZenith,uSkyGlow:d0.uSkyGlow,uSkyGround:d0.uSkyGround,uSkyWarm:d0.uSkyWarm,uDisc:{value:60}},side:Dd,depthWrite:!1,depthTest:!1,toneMapped:!1})}class m5{constructor(o){Ae(this,"dome");Ae(this,"cubeRT");Ae(this,"cubeCam");Ae(this,"capScene",new Xi);Ae(this,"pmrem");Ae(this,"envRT",null);this.renderer=o;const e=new ks(1,3);this.dome=new r0(e,Bl(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new r0(e,Bl(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Td(128,{type:hc,generateMipmaps:!1}),this.cubeCam=new jd(.1,10,this.cubeRT),this.pmrem=new qd(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Oe{constructor(){Ae(this,"pos",[]);Ae(this,"nor",[]);Ae(this,"uv",[]);Ae(this,"idx",[]);Ae(this,"seeds",[]);Ae(this,"seed",0);Ae(this,"extra",{});Ae(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,r,s){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,r),this.seeds.push(this.seed);for(const d of Object.keys(this.extra)){const l=this.extraSize[d],p=s&&s[d]?s[d]:new Array(l).fill(0);for(let g=0;g<l;g++)this.extra[d].push(p[g])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,r,s=0,a=0,d){const l=n1(o,e,r),p=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),g=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]),m=this.vertex(o,l,s,a,d),i=this.vertex(e,l,s+p,a,d),c=this.vertex(n,l,s+p,a+g,d),f=this.vertex(r,l,s,a+g,d);this.tri(m,i,c),this.tri(m,c,f)}quadUV(o,e,n,r,s,a,d,l){const p=n1(o,e,r),g=this.vertex(o,p,s[0],s[1]),m=this.vertex(e,p,a[0],a[1]),i=this.vertex(n,p,d[0],d[1]),c=this.vertex(r,p,l[0],l[1]);this.tri(g,m,i),this.tri(g,i,c)}box(o,e,n,r,s,a){this.quad([o,e,a],[r,e,a],[r,s,a],[o,s,a],o,e),this.quad([r,e,n],[o,e,n],[o,s,n],[r,s,n],-r,e),this.quad([r,e,a],[r,e,n],[r,s,n],[r,s,a],a,e),this.quad([o,e,n],[o,e,a],[o,s,a],[o,s,n],-n,e),this.quad([o,s,a],[r,s,a],[r,s,n],[o,s,n],o,-a),this.quad([o,e,n],[r,e,n],[r,e,a],[o,e,a],o,n)}obox(o,e,n,r,s,a,d,l){const p=-r,g=n,m=s/2,i=a/2,c=(y,k)=>[o+n*y+p*k,e+r*y+g*k],f=c(-m,-i),v=c(m,-i),h=c(m,i),w=c(-m,i),x=(y,k)=>this.quad([y[0],d,y[1]],[k[0],d,k[1]],[k[0],l,k[1]],[y[0],l,y[1]],0,d);x(v,f),x(h,v),x(w,h),x(f,w),this.quad([f[0],l,f[1]],[w[0],l,w[1]],[h[0],l,h[1]],[v[0],l,v[1]],0,0)}horizontal(o,e,n=!0,r,s=[]){const a=[...o];for(const i of s)a.push(...i);const d=o.map(i=>new W0(i[0],i[1])),l=s.map(i=>i.map(c=>new W0(c[0],c[1]))),p=Xn.triangulateShape(d,l),g=n?[0,1,0]:[0,-1,0],m=this.vertexCount;for(const i of a){const c=r?r(i[0],i[1]):[i[0],i[1]];this.vertex([i[0],e,i[1]],g,c[0],c[1])}for(const i of p){const c=a[i[0]],f=a[i[1]],v=a[i[2]];(f[0]-c[0])*(v[1]-c[1])-(f[1]-c[1])*(v[0]-c[0])<0===n?this.tri(m+i[0],m+i[1],m+i[2]):this.tri(m+i[0],m+i[2],m+i[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new uo;o.setAttribute("position",new G0(this.pos,3)),o.setAttribute("normal",new G0(this.nor,3)),o.setAttribute("uv",new G0(this.uv,2)),o.setAttribute("aSeed",new G0(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new G0(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new D2(this.idx,1):new W2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function n1(t,o,e){const n=o[0]-t[0],r=o[1]-t[1],s=o[2]-t[2],a=e[0]-t[0],d=e[1]-t[1],l=e[2]-t[2];let p=r*l-s*d,g=s*a-n*l,m=n*d-r*a;const i=Math.hypot(p,g,m)||1;return p/=i,g/=i,m/=i,[p,g,m]}const g5=`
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
`;function sl(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=mo.awnings.find(c=>c.id===e),r=O1.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,a]=t?[...n.wall].reverse():n.wall,d=a[0]-s[0],l=a[1]-s[1],p=Math.hypot(d,l),g=r+n.height+n.drop,m=t||o?n.depth:Math.min(1.85,n.depth),i=g-n.drop*m/n.depth;return{start:`vec2(${s.map(pe).join(",")})`,along:`vec2(${pe(d/p)},${pe(l/p)})`,width:pe(p),top:pe(g),reach:pe(m),lip:pe(i)}}const Ia=sl(!0),_a=sl(!1),Hs=sl(!1,!0),w5=`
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
`;function Ne(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Wd({...o,clearcoat:1}):new Ld(o);return e.shadowSide=jo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=d0.uTime,n.uniforms.uWind=d0.uWind,n.uniforms.uSunDir=d0.uSunDir,n.uniforms.uSunColor=d0.uSunColor,n.uniforms.uBounce=d0.uBounce,n.uniforms.uProbeOn=d0.uProbeOn,n.uniforms.uProbeA=d0.uProbeA,n.uniforms.uProbeB=d0.uProbeB,n.uniforms.uProbeC=d0.uProbeC,n.uniforms.uProbeD=d0.uProbeD,n.uniforms.uProbeOrigin=d0.uProbeOrigin,n.uniforms.uProbeSize=d0.uProbeSize,n.uniforms.uPcss=d0.uPcss,n.uniforms.uFlash=d0.uFlash,n.uniforms.uCoverA=d0.uCoverA,n.uniforms.uCoverB=d0.uCoverB,n.uniforms.uGroundBounce=d0.uGroundBounce,n.uniforms.uSkyWarm=d0.uSkyWarm,t.uniforms)for(const g of Object.keys(t.uniforms))n.uniforms[g]=t.uniforms[g];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Yt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function dn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function b(t,o,e){return o+(e-o)*t()}function c0(t,o,e){const[n,r]=P0(t,o);return new rt(n,e,r)}const D0=t=>[t.x,t.y,t.z];function Zt(t,o,e,n,r=n,s=6){const a=e.clone().sub(o).normalize(),d=a.clone().cross(Math.abs(a.y)>.9?new rt(1,0,0):new rt(0,1,0)).normalize(),l=a.clone().cross(d),p=g=>d.clone().multiplyScalar(Math.cos(g*2*Math.PI/s)).addScaledVector(l,Math.sin(g*2*Math.PI/s));for(let g=0;g<s;g++){const m=p(g),i=p(g+1);if(s>=6&&n>=.01)for(const[c,f,v]of[[o,n,-1],[e,r,1]]){const h=D0(a.clone().multiplyScalar(v)),w=t.vertex(D0(c),h,0,0),x=y=>t.vertex(D0(c.clone().addScaledVector(y,f)),h,y.dot(d)*f,y.dot(l)*f);t.tri(w,x(v>0?m:i),x(v>0?i:m))}t.quad(D0(o.clone().addScaledVector(m,n)),D0(o.clone().addScaledVector(i,n)),D0(e.clone().addScaledVector(i,r)),D0(e.clone().addScaledVector(m,r)))}}const Sn=(t,o,e)=>new rt(o*Math.cos(t),e,o*Math.sin(t));function vc(t,o,e,n){function r(l,p,g){e(l,p,.005,.0015,3);const m=t()*.5;for(let i=0;i<11;i++){const c=i*2.4+p.x*.9,f=i%2===0||o>=.75,v=.06+t()*.085,h=.023+t()*.025,w=.035+t()*.086,x=.045+t()*.075,y=m+.18*t();f&&n(l.clone().lerp(p,i/10),c,v,h,w,x,y)}if(g&&t()<.34)for(let i=0;i<6;i++)n(p,i*1.047,.044,.03,.055+t()*.029,.025,g)}function s(l,p,g,m,i=0){for(let c=0;c<8;c++){const f=c*2.4+p,v=l.clone().add(Sn(f,m*.58,g*(.34+t()*.31)));e(l,v,.017,.006,5);for(let h=0;h<5;h++){const w=f+h*.91-1.82,x=v.clone().add(Sn(w,m*(.34+t()*.45),g*(.08+t()*.35)));r(v,x,i)}}}function a(l,p,g,m){e(l,p,.026,.017),e(p,g,.018,.009);for(let i=0;i<8;i++){const c=g.clone().lerp(p,t()**2),f=c.clone().add(Sn(2.4*i,.19+t()*.24,t()*.45-.12));e(c,f,.009,.004,4);for(let v=0;v<4;v++)r(f,f.clone().add(Sn(v*1.57,.12+t()*.15,t()*.43-.22)),m)}}function d(l,p,g){e(l,p,.133,.085,9);for(const m of g)e(p,m,.078,.051,9);for(let m=0;m<13;m++){const i=g[m%g.length],c=i.clone().add(Sn(m*2.4,.23+t()*.23,.04+t()*.2)),f=c.clone().add(Sn(m*2.4+.38,.39+t()*.64,.11+t()*.84));e(i,c,.042,.03),e(c,f,.03,.013);for(let v=0;v<12;v++){const h=f.clone().add(Sn(v*2.4,.52,t()*.83-.31));e(f,h,.014,.004,4);for(let w=0;w<6;w++)r(h,h.clone().add(Sn(w,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:s,tree:d}}const $l=new rt(0,1,0),ir=(t,o,e)=>new rt(o*Math.cos(t),e,o*Math.sin(t));function b5(t,o){const e=new Io;e.name="W1-planting";let n=Yt(3090);const r=new Oe,s=new Oe,a=new Oe;function d(h,w,x,y,k,z,S,u=2){const M=ir(w+Math.PI/2,1,0),P=ir(w,x,k);r.seed=S;const A=M.clone().multiplyScalar(8e-4);let G=[h.clone().sub(A),h,h.clone().add(A)];for(let j=1;j<=u;j++){const _=j/u,I=h.clone().addScaledVector(P,_).addScaledVector($l,-z*_*_),E=y*(.035+.965*Math.sin(_*Math.PI)**.64),T=I.clone().addScaledVector($l,-.24*E),L=[T.clone().addScaledVector(M,-E),I,T.clone().addScaledVector(M,E)];for(let q=0;q<2;q++)r.quadUV(D0(G[q]),D0(L[q]),D0(L[q+1]),D0(G[q+1]),[q/2,(j-1)/u],[q/2,_],[(q+1)/2,_],[(q+1)/2,(j-1)/u]);G=L}}const{climber:l,shrub:p,tree:g}=vc(()=>n(),o,(h,w,x,y,k)=>{if(Zt(s,h,w,Math.max(x,.007),Math.max(y,.0035),k),k===5&&h.y<.69)for(let z=1;z<=6;z++)d(h.clone().lerp(w,z/7),z*2.4+w.z,.118,.052,.095,.064,.29)},(h,w,x,y,k,z,S)=>{const u=S>.7?.93:h.y>1.55?1.57:1.17;d(h,w,x*u,y*u,k,z*u,S)});for(let h=11.82;h<25.6;h+=.245+n()*.1)p(c0(h,-1.31,.678),h,.59+.19*n(),.22);n=Yt(4094428816);for(const[h,w,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const y=c0(h,-1.76,.67);for(let k=-2;k<=2;k++){const z=y.clone().lerp(c0(h+k*.38,-1.68,.69+w),.62),S=c0(h+k*.43,-1.73+n()*.14,.67+w+n()*.37);l(y,z,S,x)}}n=Yt(3092);for(let h=-3;h<=3;h++)l(c0(28.25,-1.76,.68),c0(28.25+h*.18,-1.8,1.46),c0(28.25+h*.41,-1.69,1.87+.17*n()),.91);n=Yt(3685289768);for(const h of[19.13,23.93,24.33]){const w=c0(h,-1.4,1.43+n()*.35);Zt(s,c0(h+.09,-1.39,.67),w,.038,.023);for(let x=0;x<23;x++)d(w,x*2.4,.3+n()*.25,.078,.26+n()*.48,.14+x*.04,.735,8)}n=Yt(687629809);const m=c0(7.5,-2.03,2.36);Zt(a,c0(7.26,-1.85,1.37),m,.165,.121,9);for(let h=0;h<17;h++){const w=h*2.4,x=m.clone().add(ir(w,.48,.71-h*.056));Zt(s,m,x,.026,.015);for(let y=-8;y<=8;y++)d(x,w+y*.123,.69-.003*y*y,.047,.75-h*.044,.25+n()*.31,.33+n()*.29,4)}n=Yt(2770714907);for(let h=6.57;h<8.82;h+=.31)p(c0(h,-1.3,1.38),h,.19,.24,.81);n=Yt(724199201);const i=c0(11.84,-1.65,1.31);Zt(a,c0(11.82,-1.54,.684),i,.14,.109,9);for(let h=0;h<19;h++){const w=h*2.4,x=.63+.15*n(),y=.95-.032*h;let k=i;for(let z=1;z<=20;z++){const S=z/20,u=i.clone().add(ir(w,x*S,y*S-.38*S*S));if(Zt(s,k,u,.009,.007,3),z>=3)for(const M of[-1,1])d(u,w+M*1.12,.176*Math.sin(S*2.99),.011,.088,.045,.24);k=u}}n=Yt(1164211280);for(const h of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])p(c0(h,-1.53,.68),h,(h<14?1.51:.91)+.39*n(),.35,h<13?.81:.91);n=Yt(3090);for(const h of[12.03,12.57,13.07,13.62,14.07])p(c0(h,-1.43,.68),h,1.39+n()*.38,.29);n=Yt(1925033327);const c=c0(13.43,2.26,2.57);g(c0(13.75,2.33,0),c,[c0(13.04,2.37,3.15),c0(13.79,2.13,2.96),c0(13.39,1.76,3.34)]);const f=Ne({key:"W1-garden",translucency:!0,surface:`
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
}`});f.side=jo;const v=new r0(r.build(),f);v.name="W1-garden",v.castShadow=v.receiveShadow=!0,e.add(v);for(const[h,w,x]of[["W1-bark",s,t.bark],["W1-palmBark",a,t.palmBark]]){const y=new r0(w.build(),x);y.name=h,y.castShadow=y.receiveShadow=!0,e.add(y)}return e.userData.dispose=()=>{e.removeFromParent();for(const h of e.children)h instanceof r0&&h.geometry.dispose();f.dispose()},e}const Or=s0(P0(0,0),[22.77,45.73]),pa=(t,o=0)=>pt(Or,t,-o);function jn(t,o){const[e,n]=ge(Or,t,o);return[e,-n]}const qn=t=>.85-.04*bo((t-2)/42,0,1),kn=[1.35,2.8],a1=kn[0]-.38,Hr=t=>{const o=bo((1.56-t)/.56,0,1);return kn[0]-(kn[0]-a1)*o*o},X2=(t,o)=>R0(t)-.39*bo((o-1)/4.3,0,1);function y5(t,o){const[e,n]=jn(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[r,s]=gc(t,o);if(r>=Hr(s)&&r<=kn[1]&&s>=1&&s<=5.3)return X2(r,s);if(r<=0&&Math.abs(s)<=1)return qn(e)}if(n<=1.85||xs(t,o)[0]<=2&&e<2)return qn(e)}}function M5(t,o){const[e,n]=jn(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,d]=xs(t,o);return a<2.35&&Math.abs(d)<.77}if(e<44)return!1;const[r,s]=gc(t,o);return r<=.05&&Math.abs(s)<.76||r>Hr(s)+.2&&r<kn[1]-.2&&s>.65&&s<5.05}const xn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],k5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],nl=t=>ud.find(o=>o.id===t),H0=nl("north-pool-gateway-patio"),fn=nl("north-pool-gateway-planter"),Vn=nl("north-pool-gateway-west-bed"),Mo=H0.rise,Ul=H0.face.thickness,Bc=t=>(t.face.height??t.rise)+t.face.coping.height,X1=Dr.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,k1=t=>Vo(t.outline)>0?1:-1,Z1=(t,o)=>Ui(t,o),as=pd(H0)[0],To=s0(as.foot,as.up),As={r:.14,across:as.width/2+.14,front:-.06,back:as.run+.05},j1=H0.insetSteps[0],An=Z1(H0,j1.edge),Fs={...j1,run:(j1.risers-1)*j1.tread,width:An.length},Ir=s0([(An.a[0]+An.b[0])/2-An.n[0]*Fs.run,(An.a[1]+An.b[1])/2-An.n[1]*Fs.run],An.n);function Z2(t){const o=[];let e=-2;for(const n of[...t.planting.edges].sort((r,s)=>r-s)){const r=Z1(t,n);n!==e+1&&o.push([r.a]),o[o.length-1].push(r.b),e=n}return o}function q1(t,o){const e=n=>{const[r,s]=t[n],[a,d]=t[n+1],l=Math.hypot(a-r,d-s);return[-(d-s)/l,(a-r)/l]};return t.map(([n,r],s)=>{const a=e(Math.max(0,s-1)),d=e(Math.min(t.length-2,s)),l=[a[0]+d[0],a[1]+d[1]],p=o*2/Math.max(l[0]**2+l[1]**2,.8);return[n+l[0]*p,r+l[1]*p]})}const z5=Z2(H0).map(t=>{const{inset:o,depth:e}=H0.planting,n=k1(H0),r=.1,s=(p,g)=>{const m=Math.hypot(g[0]-p[0],g[1]-p[1]);return[p[0]+(g[0]-p[0])*r/m,p[1]+(g[1]-p[1])*r/m]},a=t[t.length-1];Math.hypot(a[0]-Vn.outline[0][0],a[1]-Vn.outline[0][1])<.002&&(t=[...t,Vn.outline[1]]);const d=t.length,l=[s(t[0],t[1]),...t.slice(1,-1),s(t[d-1],t[d-2])];return[...q1(l,n*(o-e/2)),...q1(l,n*(o+e/2)).reverse()]}),Pi=mo.furniture.filter(t=>t.id.startsWith("station-"));mo.climbers.find(t=>t.id==="gateway-patio-climber");const Yr=.14,Ha={length:1.8,width:.9},S5=mo.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),Ai=Yd.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=xn.find(a=>a.id===t.building).ring,e=o[t.edge],n=o[(t.edge+1)%o.length],r=s0(e,[n[0]-e[0],n[1]-e[1]]),s=Math.hypot(n[0]-e[0],n[1]-e[1]);return{p:e,q:n,frame:r,length:s,windows:t.parts.map(a=>({at:a.along,width:a.width??.95})),door:S5.find(a=>{const[d,l]=ge(r,...a.at);return Math.abs(l)<.1&&d>0&&d<s})}}),Ii=xn.find(t=>t.id==="6265201UF1366N_part1").ring,[,D1,B1]=Ii,lr=s0(D1,[B1[0]-D1[0],B1[1]-D1[1]]),P5={frame:lr,width:ge(lr,...B1)[0],depth:(ge(lr,...Ii[5])[1]+ge(lr,...Ii[6])[1])/2},K2=(t,o)=>Math.hypot(t[0]-D1[0],t[1]-D1[1])<.001&&Math.hypot(o[0]-B1[0],o[1]-B1[1])<.001,A5=H0.edges.flatMap((t,o)=>t.kind==="house"?[Z1(H0,o)]:[]),J2=(t,o)=>K2(t,o)||A5.some(e=>On(...t,...e.a,...e.b)<.05&&On(...o,...e.a,...e.b)<.05),hr=[...H0.outline,...fn.outline,...Vn.outline,...X1].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),al=(t,o)=>t>hr[0]-.5&&t<hr[2]+.5&&o>hr[1]-.5&&o<hr[3]+.5,Ol=Math.min(...X1.map(t=>t[0]))-.3,I5=(t,o)=>al(t,o)&&(C0(t,o,H0.outline)||C0(t,o,fn.outline)||C0(t,o,Vn.outline)||C0(t,o,X1)),Q2=(t,o)=>{const[e,n]=ge(Ir,t,o);return e>=0&&e<Fs.run&&Math.abs(n)<=Fs.width/2?e:void 0};function _5(t,o){if(!al(t,o))return;const e=Q2(t,o);if(e!==void 0)return Mo*(Math.floor(e/Fs.tread)+1)/Fs.risers;if(!C0(t,o,H0.outline))return;const[n,r]=ge(To,t,o);if(n>=0&&n<as.run&&Math.abs(r)<=as.width/2)return as.riser*(Math.floor(n/as.stair.tread+1e-9)+1);for(const{frame:s,door:a}of Ai)if(a!=null&&a.step){const[d,l]=ge(s,t,o),[p]=ge(s,...a.at);if(l>-.36-Yr&&Math.abs(d-p)<a.width/2+.1)return Mo+a.step}return Mo}const Dn=.2,G5=H0.edges.flatMap((t,o)=>{if(t.open||o===H0.openings[0].edge||o===j1.edge)return[];const{a:e,b:n,n:r}=Z1(H0,o),s=t.kind==="house"?0:Ul/2;return[{a:[e[0]+r[0]*s,e[1]+r[1]*s],b:[n[0]+r[0]*s,n[1]+r[1]*s],r:(t.kind==="house"?.14+Yr:Ul/2)+Dn}]}),E5={a:pt(To,As.front+As.r,As.across),b:pt(To,As.back,As.across),r:As.r+Dn},T5=[...G5,E5],$c=(t,o,e,n)=>C0(t,o,e)||e.some((r,s)=>On(t,o,...r,...e[(s+1)%e.length])<n);function j5(t,o){if(!al(t,o))return;const e=C0(t,o,H0.outline)||Q2(t,o)!==void 0;if($c(t,o,Vn.outline,Dn)||$c(t,o,fn.outline,Dn)||T5.some(n=>On(t,o,...n.a,...n.b)<n.r))return!1;if(!e)return q5(t,o)?!0:void 0;if(z5.some(n=>$c(t,o,n,Dn-.05)))return!1;for(const n of Pi){const[r,s]=ge(s0(n.at,th(n.turn??0)),t,o);if(n.kind==="dining-set"){if(Math.abs(r)<Ha.length/2+.1+Dn&&Math.abs(s)<Ha.width/2+.6+Dn)return!1}else if(Math.hypot(r,s)<.28+Dn)return!1}return!0}const th=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],Hl=Z1(fn,35),q5=(t,o)=>C0(t,o,X1)&&On(t,o,...Hl.a,...Hl.b)>1.2,ln=.5,aa=6.19;function D5(t,o){const e=[],n=([E,T],L)=>[E,L,T],r=(E,T,L)=>n(pt(t,E,T),L),s=(E,T,L)=>n(pt(o,E,T),L),a=Zs.steps.width/2,d=Zs.steps.risers[0],l=Zs.steps.end,p=Na.planter.ring,g=p.reduce((E,T,L)=>T[1]>p[E][1]?L:E,0),m=p.slice(g+1).map(E=>n(E,0)),i=m[0],c=m[m.length-1],f=r(d,-a,0),v=r(l,-a,ln),h=r(aa,-a,ln),w=r(aa,a,ln),x=s(I0.end,I0.across[1],ln),y=s(I0.end,1.05,ln),k=[-139.4,ln,99.8],z=[-141.1,0,99.8],S=r(aa+1.6,-a,0),u=(E,T,L,q)=>e.push([E,T,L],[E,L,q]);u(f,v,k,c);for(let E=1;E<m.length;E++)e.push([m[E],k,m[E-1]]);e.push([i,k,y]),u(v,h,z,k),e.push([h,S,z],[z,y,k]);const M=n(Ks(fo,-1),R0(fo)),P=34.18,A=n(Ks(P,-1),R0(P)),G=n(Ks(P,-1.45),0);e.push([z,M,y],[z,G,M],[M,G,A]),u(i,y,x,s(.62,I0.across[1],0));const j=r(l,a,ln),_=r(aa,1.6,0);u(v,j,w,h),u(h,w,r(aa+1.6,a,0),S),u(j,w,_,r(d,a,0)),e.push([w,_,r(aa+1.6,a,0)]);const I=e.map(([E,T,L])=>{const q=T[0]-E[0],W=T[2]-E[2],C=L[0]-E[0],F=L[2]-E[2],V=q*F-W*C,B=T[1]-E[1],N=L[1]-E[1],H=(W*N-B*F)/V,X=(B*C-q*N)/V,ht=Math.hypot(H,1,X),yt=[H/ht,1/ht,X/ht];return{a:E,b:T,c:L,dx:q,dz:W,ex:C,ez:F,det:V,normal:yt}});return{height(E,T){if(!(E<-146||E>-135||T<87||T>102))for(const{a:L,b:q,c:W,dx:C,dz:F,ex:V,ez:B,det:N}of I){const H=((E-L[0])*B-(T-L[2])*V)/N,X=((T-L[2])*C-(E-L[0])*F)/N;if(H>=-1e-8&&X>=-1e-8&&H+X<=1+1e-8)return(1-H-X)*L[1]+H*q[1]+X*W[1]}},draw(E){for(const{a:T,b:L,c:q,det:W,normal:C}of I){const F=V=>E.vertex(V,C,V[0],V[2]);E.tri(F(T),F(W<0?L:q),F(W<0?q:L))}}}}const W5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],L5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],rl=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],R5=k5;function Yl(t){const[o,e,n,r]=Oi(t);return(s,a,d=0)=>{if(s<o-d||s>n+d||a<e-d||a>r+d)return!1;if(C0(s,a,t))return!0;if(d>0){for(let l=0,p=t.length-1;l<t.length;p=l++)if(On(s,a,...t[p],...t[l])<d)return!0}return!1}}function eh(t){const o=t.water,e=Xn.area(o.map(([r,s])=>new W0(r,s)));if(!Number.isFinite(e)||!e||o.some(([r,s],a)=>{const[d,l]=o[(a+1)%o.length],[p,g]=o[(a+2)%o.length];return d===r&&l===s||p===r&&g===s}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:Yl(n),apron:Yl(t.deck)}}const bn=eh({id:"north",centre:[-176.66,20.09],water:R5,deck:W5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),wc=eh({id:"middle",centre:[-128.57,91.95],water:L5,deck:rl,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),C5=bn.wet,F5=wc.wet;function Xr(t,o){return bn.apron(t,o)||wc.apron(t,o)}function oh(t){function o(n,r){t.beginPath();for(const[s,a]of n)t.lineTo(s,a);t.closePath(),t.fillStyle=r,t.fill()}function e(n,r){t.strokeStyle=r,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function N5(t,{deck:o,water:e}){t.save();const{draw:n,edge:r}=oh(t);n(o,"#00ff00"),r(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let s=0;s<8;s++)r(.72+s*.03,"#00000e");t.restore()}let Uc;const sh=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function nh(){if(Uc)return Uc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:r}=oh(o);for(const[a,d,l,p]of[[0,-189,8,bn],[1024,-141,80,wc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-d*e,-l*e),o.lineJoin="round",!a){const g=Dr.surfaces.find(m=>m.id==="north-pool-lawn");n(g.outline,"#004000");for(const m of Dr.surfaces)if(m.finish==="crazy-paving"){m.outline&&n(m.outline,"#400000");for(const i of m.lines??[]){o.beginPath();for(const[c,f]of i)o.lineTo(c,f);r(m.width,"#400000")}}}N5(o,p),o.restore()}const s=new H1(t);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=C1,Uc=s,s}const[Oc,Xl]=io.gateway.points,z1=s0(io.lane.from,[io.lane.to[0]-io.lane.from[0],io.lane.to[1]-io.lane.from[1]]),W1=s0(Oc,[Xl[0]-Oc[0],Xl[1]-Oc[1]]),ah=-ge(W1,z1.ox,z1.oz)[1]/(W1.cx*z1.ax+W1.cz*z1.az),De=s0(pt(z1,ah,0),[W1.cx,W1.cz]),u0=s0(zo.foot,[zo.toward[0]-zo.foot[0],zo.toward[1]-zo.foot[1]]),y0=.6,Fo=zo.end,Oo=zo.risers,{foot:Hc,toward:Zl}=Zs.steps,K1=s0(Hc,[Zl[0]-Hc[0],Zl[1]-Hc[1]]),wo=s0(ya.axis.origin,ya.axis.along),Zr={id:"elena-south",name:"Calle Elena (south)",pts:G2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},vs=s0(I0.foot,[I0.toward[0]-I0.foot[0],I0.toward[1]-I0.foot[1]]),rh=D5(K1,vs),cl=15.8,s1=[-154.45,99.4],Kr=pt(vs,cl,0),J0=s0(s1,[Kr[0]-s1[0],Kr[1]-s1[1]]),rs=Math.hypot(Kr[0]-s1[0],Kr[1]-s1[1]),ch={id:"eva-west",name:"Calle Eva",pts:[Zr.pts[Zr.pts.length-1],I0.foot,pt(vs,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},ih={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],s1],hw:.85,front:2.3,walk:[0,99],kind:2},ms=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[io.lane.from,io.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Zr,ih,ch],ye=s0(no.frame.origin,no.frame.along),fs=no.frame.length,n0=no.frame.halfWidth,$e=no.level.rise,vn=$e+2.65,Ps=.087,$1=.94,ka=.94,r1=no.doors.map(t=>{const o=Math.max(t.along,no.level.rampLength+ka+.26+t.width/2),e=t.width/2+.26+ka/2;return{...t,along:o,bays:[o-e,o+e]}});function _i(t,o,e=0){return Math.abs(o)<=n0+$1-e&&r1.some(n=>n.side*o>0&&n.bays.some(r=>Math.abs(r-t)<ka/2-e))}const dr=v1.points.map(([t,o])=>ge(ye,t,o)),Q0={a0:fs,a1:(dr[0][0]+dr[1][0])/2,hw:Math.abs(dr[0][1]-dr[1][1])/2},V5={a0:-1.6},So={a0:Q0.a1,a1:Q0.a1+5,hw:1.7,path:.95},po=s0([-170.75,68.45],[.3,.954]),Ss=1.15,cs=7.4,L0=1.45,Ts=y0+2.85,Gi=[-176.66,20.09],Ei=[-128.57,91.95],B5=-.16,w0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Uo=[{id:"walk-apron",f:ye,a0:V5.a0,a1:.02,c0:-n0,c1:n0,kind:1,y:0},{id:"walkway",f:ye,a0:0,a1:fs,c0:-n0,c1:n0,kind:2,y:$e},{id:"walk-court",f:ye,a0:Q0.a0,a1:Q0.a1,c0:-Q0.hw,c1:Q0.hw,kind:2,y:$e},{id:"miguel",f:po,a0:0,a1:cs,c0:-L0,c1:L0,kind:2,y:y0},{id:"junction",f:s0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:ye,a0:So.a0,a1:So.a1-.5,c0:-.95,c1:So.path,kind:1,y:$e},{id:"miguel-return",f:J0,a0:-.25,a1:rs,c0:-1.27,c1:1.27,kind:2,y:y0}];function $5(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:r}=no.level;return o>e[0]?Math.min(1,t/n)*$e:$e*r.filter(s=>t>=s).length/r.length}function U5(t,o){return t<0?0:t>=I0.end?.5+(y0-.5)*Math.min(1,(t-I0.end)/(cl-I0.end)):o>=I0.across[0]&&o<=I0.across[1]?.5*I0.risers.filter(e=>t>=e).length/I0.risers.length:.5*t/I0.end}function il(t,o){const e=_5(t,o);if(e!==void 0)return e;const n=M3(t,o);if(n!==void 0)return n;const r=r3(t,o);if(r!==void 0)return r;const s=A3(t,o);if(s!==void 0)return s;const a=y5(t,o);if(a!==void 0)return a;const[d,l]=ge(ye,t,o);if(d>=0&&d<=fs&&Math.abs(l)<=n0)return $5(d,l);if(_i(d,l))return $e+Ps;if(d>fs&&d<=Q0.a1&&Math.abs(l)<=Q0.hw||d>Q0.a1&&d<=So.a1+.3&&Math.abs(l)<=So.hw+.3)return $e;const[p,g]=ge(K1,t,o);if(p>=0&&p<=Zs.steps.end&&Math.abs(g)<=Zs.steps.width/2)return ln*Zs.steps.risers.filter(k=>p>=k).length/Zs.steps.count;const m=rh.height(t,o);if(m!==void 0)return m;const[i,c]=ge(u0,t,o);if(i>0&&Math.abs(c)<2.2)return i>=Fo?y0:c>=zo.across[0]?y0*Oo.filter(k=>i>=k).length/Oo.length:y0*i/Fo;const[f,v]=ge(vs,t,o);if(f>=0&&f<cl+1.1&&Math.abs(v)<1.1)return U5(f,v);const[h,w]=ge(J0,t,o);if(h>-.5&&h<=rs&&Math.abs(w)<1.4)return y0;const[x,y]=ge(po,t,o);return x>-1&&x<cs+1&&Math.abs(y)<2||yn(ih,t,o).d<2?y0:0}function yn(t,o,e){let n={d:1/0,s:0,side:0},r=0;for(let s=0;s+1<t.pts.length;s++){const a=t.pts[s],d=t.pts[s+1],l=d[0]-a[0],p=d[1]-a[1],g=Math.hypot(l,p);let m=((o-a[0])*l+(e-a[1])*p)/(g*g);m=Math.max(0,Math.min(1,m));const i=a[0]+l*m,c=a[1]+p*m,f=Math.hypot(o-i,e-c);f<n.d&&(n={d:f,s:r+m*g,side:Math.sign(l*(e-a[1])-p*(o-a[0]))}),r+=g}return n}function os(t,o,e,n=0){const[r,s]=ge(t.f,o,e);return r>=t.a0-n&&r<=t.a1+n&&s>=t.c0-n&&s<=t.c1+n}function E0(t,o,e,n,r){return[pt(t,o,n),pt(t,e,n),pt(t,e,r),pt(t,o,r)]}function O5(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const r=t.pts[n],s=t.pts[n+1],a=s[0]-r[0],d=s[1]-r[1],l=Math.hypot(a,d),p=a/l,g=d/l,m=-g*o,i=p*o,c=.02;if(e.push([[r[0]-p*c+m,r[1]-g*c+i],[s[0]+p*c+m,s[1]+g*c+i],[s[0]+p*c-m,s[1]+g*c-i],[r[0]-p*c-m,r[1]-g*c-i]]),n>0){const f=[];for(let v=0;v<16;v++){const h=v/16*Math.PI*2;f.push([r[0]+Math.cos(h)*o,r[1]+Math.sin(h)*o])}e.push(f)}}return e}function No(t,o,e,n){const r=o.map(([s,a,d])=>[s,n??a-e,d]);if(r.some((s,a)=>!(s[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(r[3],r[2],r[1],r[0]);for(let s=0;s<4;s++){const a=(s+1)%4;t.quad(r[s],r[a],o[a],o[s])}}function c1(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let m=1;m<=e;m++){const i=o[m-1],c=o[m];for(let f=0;f<4;f++){const v=(f+1)%4;t.quad(i[f],i[v],c[v],c[f])}}const[n,r,s,a]=o[0];t.quad(a,s,r,n);const[d,l,p,g]=o[e];t.quad(d,l,p,g)}function za(t,o){c1(t,o.map(({left:e,right:n,base:r,top:s})=>{if(!(s>r)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],r,e[1]],[e[0],s,e[1]],[n[0],s,n[1]],[n[0],r,n[1]]]}))}function eo(t,o,e,n,r,s=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[r,...s].map((m,i)=>{const c=m[0],f=m.at(-1);f&&c[0]===f[0]&&c[1]===f[1]&&(m=m.slice(0,-1));const v=Vo(m);if(!v)throw Error("Empty wall contour");return v>0==(i===0)?m:[...m].reverse()}),d=([m,i],c)=>{const[f,v]=pt(o,m,c);return[f,i,v]},l=a.map(m=>m.map(([i,c])=>new W0(i,c))),p=Xn.triangulateShape(l[0],l.slice(1)),g=a.flat();for(const m of[-1,1]){const i=t.vertexCount,c=[o.cx*m,0,o.cz*m];for(const f of g)t.vertex(d(f,m<0?e:n),c,...f);for(const[f,v,h]of p)m>0?t.tri(i+f,i+v,i+h):t.tri(i+f,i+h,i+v)}for(const m of a)m.forEach((i,c)=>{const f=m[(c+1)%m.length];t.quad(d(i,e),d(f,e),d(f,n),d(i,n))})}const H5=()=>Ne({key:"eva-mat",surface:`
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
}`}),Y5=()=>Ne({key:"eva-cover",surface:`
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
}`});function lh(t,o,e){const n=Yt(2708),r=t(Ne({key:"eva-leaf",params:{side:jo},translucency:!0,surface:`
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
}`})),s=t(o.bark),a=new rt(0,1,0),d=M=>M.toArray();function l(M,P,A,G=A*.65){G=Math.max(G,.0035);const j=P.clone().sub(M).normalize(),_=j.clone().cross(Math.abs(j.y)>.96?new rt(1,0,0):a).normalize(),I=j.clone().cross(_),E=A>.036?8:3;let T=M.clone().addScaledVector(_,A),L=P.clone().addScaledVector(_,G);for(let q=1;q<=E;q++){const W=Math.PI*2*q/E,C=_.clone().multiplyScalar(Math.cos(W)).addScaledVector(I,Math.sin(W)),F=M.clone().addScaledVector(C,A),V=P.clone().addScaledVector(C,G);s.quad(d(T),d(F),d(V),d(L)),A>.024&&(s.quad(d(M),d(F),d(F),d(T)),s.quad(d(P),d(L),d(L),d(V))),T=F,L=V}}function p(M,P,A,G,j,_=0,I=n,E=1){if(A<.001)return;const T=Math.cos(P),L=Math.sin(P),q=M.clone().add(new rt(T*A,G,L*A*E)),W=M.clone().lerp(q,.49);W.y+=A*.21,r.seed=_+I();for(const C of[-1,1]){const F=W.clone().add(new rt(L*j*C,-j*.38,-T*j*C*E)),V=M.clone().lerp(q,.81).add(new rt(L*j*C*.66,A*.08,-T*j*C*E*.66));r.quadUV(d(M),d(F),d(V),d(q),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function g(M,P,A,G=0,j=1){const _=n()*6;for(let I=0;I<A;I++){const E=P*(.51+.6*n());p(M,_+I*2.4,E,E*(n()*1.9-.96),E*(G?.43:.24),G,n,j)}}function m(M,P,A,G,j=0){const _=s.idx.length,I=r.idx.length;for(let E=0;E<G*(.55+e*.45);E++){const T=E*2.4,L=A*Math.sqrt(n()),q=M.clone().add(new rt(Math.cos(T)*L,P*(.5+n()*.51),Math.sin(T)*L));l(M,q,.009,.003);for(let W=1;W<=3;W++)g(M.clone().lerp(q,W/3),.089+A*.13,6);j&&n()<.23&&g(q,.048,7,j)}M.x>a1-A-.12&&M.x<kn[1]+A+.12&&M.z>1&&(s.idx.length=_,r.idx.length=I)}for(const[M,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=M;A<P;A+=.14)m(new rt(A,R0(A)+.05,1.31),.35+n()*.059,.137,9);for(let A=M+.51;A<P;A+=1.26+n()*.75)m(new rt(A,R0(A)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[M,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=M;A<P;A+=.26)m(new rt(A,M>32?.66:R0(M)+.26,M>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function i(M,P,A,G,j){const _=M.clone().add(new rt(Math.cos(P)*A,A*(.31+n()),Math.sin(P)*A));if(M.x<22?(G===3&&(_.y+=.76*A),_.z=Math.max(-1.24,Math.min(_.y<2.98?-.99:.72,_.z))):_.z=Math.max(-3.19,Math.min(-2.28,_.z)),j>.035){const I=M.clone().lerp(_,.43);I.y-=.09*A,I.x+=.11*A*Math.sin(P),l(M,I,j,j*.83),l(I,_,j*.83,j*.64)}else l(M,_,j,j*.64);if(G)for(let I=0;I<3;I++)i(_,P+I*2.1+n(),A*.66,G-1,j*.56);else{const I=M.x<22?.315:.263;for(let E=0;E<4;E++)g(M.clone().lerp(_,.25*(E+1)),I,9)}}const c=new rt(31.47,.82,-3.05),f=t(o.pot);for(let M=0;M<20;M++){const P=(A,G,j)=>[c.x+Math.cos(A*Math.PI/10)*G,j,c.z+Math.sin(A*Math.PI/10)*G];f.quad(P(M,.18,.82),P(M,.265,1.24),P(M+1,.265,1.24),P(M+1,.18,.82)),f.quad(P(M,.27,1.19),P(M,.27,1.26),P(M+1,.27,1.26),P(M+1,.27,1.19)),t(o.soil).quad(P(M,0,1.24),P(M+1,.27,1.24),P(M+1,.27,1.24),P(M,.27,1.24))}const v=new rt(31.31,2.14,-2.91);l(c,v,.042);for(let M=0;M<8;M++)i(v,M*2.4,.23+.03*M,1,.018);m(new rt(31.47,1.21,-3.05),.32,.21,14);const h=new rt(17.34,.87,-1.31),w=new rt(17.04,2.73,-1.03),x=new rt(17.37,1.63,-1.26),y=[[h,.135],[h.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(w,.22),.099],[w,.078]];for(let M=0;M<12;M++){let P=function(A,G){const[j,_]=y[A],I=G*Math.PI/6;return d(j.clone().add(new rt(Math.cos(I)*_,0,Math.sin(I)*_)))};for(let A=1;A<y.length;A++)s.quad(P(A-1,M),P(A,M),P(A,M+1),P(A-1,M+1));s.quad(d(w),P(4,M+1),P(4,M+1),P(4,M))}for(const M of[-1,1]){const P=x.clone().lerp(w,M<0?.39:.68),A=P.clone().add(new rt(M*.24,.32,.055)),G=A.clone().add(new rt(M*.46,.43,.19));l(P,A,.069,.054),l(A,G,.057,.039),i(G,M<0?2.7:.31,.58,2,.039)}for(let M=0;M<12;M++)i(w,M*2.4,.32+n()*.2,2,.028);for(let M=0;M<6;M++)i(w,M*1.04,.73+n()*.36,3,.081);for(let M=0;M<5;M++){const P=new rt(8.97+n()*.77,.83,-2.98+n()*.5),A=P.clone().add(new rt(n()*.48-.24,1.1+n(),n()*.54-.27));l(P,A,.094,.063);for(let G=0;G<9;G++){const j=.5+M*.82+G*Math.PI+.24*n(),_=A.clone().add(new rt(Math.cos(j)*n()*.83,.32+n()*.76,Math.sin(j)*n()*.87));l(A,_,.03,.015);const I=.29+n()*.73,E=.53+n()*.91,T=.213+n()*.14;r.seed=.18+n()*.77;const L=Math.cos(j),q=Math.sin(j);for(const W of[-1,1]){let C=_,F=_.clone().add(new rt(q*.005*W,0,-L*.005*W));for(let V=1;V<=9;V++){const B=V/9,N=T*Math.pow(Math.sin(Math.PI*B),.56),H=.24*Math.sin(B*Math.PI),X=_.clone().add(new rt(L*I*B,E*B+H,q*I*B)),ht=X.clone().add(new rt(q*N*W,-N*(.35+.27*Math.sin(B*11+M)),-L*N*W)),yt=(V-1)/9;if(V===1||V===9||(G+3*M+V*2+W)%13!==0)r.quadUV(d(C),d(X),d(ht),d(F),[.5,yt],[.5,B],[.5+.5*W,B],[.5+.5*W,yt]);else{const jt=F.clone().lerp(ht,.8);r.quadUV(d(C),d(X),d(jt),d(F),[.5,yt],[.5,B],[.5+.5*W,B],[.5+.5*W,yt])}C=X,F=ht}}}}const k=Yt(2706);function z(M){let P=M;const A=3+Math.floor(k()*5);for(let G=0;G<A;G++){const j=P.clone().add(new rt(k()*.13-.065,-.108,-.027));l(P,j,.008,.006);for(let _=0;_<6;_++){const I=.086+k()*.105;p(j,_*2.4+G,I,I*(k()-.72),I*.32,0,k)}P=j}}function S(M,P,A,G,j=1){const _=(E,T,L,q=0)=>g(E,T,L,q,j),I=M.clone().lerp(P,.68);M.x>33&&I.set(34.25,2.98,-2.12),I.x-=.16,l(M,I,.032),l(I,P,.024);for(let E=0;E<6;E++){const T=.28+.12*E,L=M.clone().lerp(I,T),q=E%2?1:-1,W=L.clone().add(new rt((.09+n()*.21)*q,.21+n()*.19,(M.z>0?-.06:.06)*j));for(let C=1;C<=3;C++){const F=L.clone().lerp(W,C/4),V=F.clone().add(new rt(q*(.06+.17*n()),n()*.29-.095,(M.z>0?-1:1)*.085*j));l(F,V,.005,.002),_(V,.165,6),G&&E>2&&n()<.42&&_(V,.065,6,G)}l(L,W,.009),_(W,.177,9),_(L,.126,6)}for(const E of[-1,1]){let T=P;for(let L=1;L<=12;L++){const q=P.clone().addScaledVector(A,L*E/12);q.y+=.13*Math.sin(L*.75)+.16*Math.sin(L*.49+M.x)-.095*n(),l(T,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&L%2===0&&z(q);for(let W=0;W<6;W++){const C=q.clone().add(new rt(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*j));l(q,C,.004),_(C,.194,8),_(q.clone().lerp(C,.49),.154,5),G&&n()<.71&&_(C,.099,9,G)}T=q}}}for(const[M,P,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])S(new rt(M,R0(M),P),new rt(M,R0(M)+2.06,P-.04),new rt(M===16.63?1.34:M===22?1.02:1.81,0,0),A);S(new rt(27.6,.94,.94),new rt(27.6,2.78,.935),new rt(.78,0,0),1,.165),S(new rt(28.87,.86,-1.22),new rt(28.68,3.68,-1.19),new rt(1.49,0,0),1),S(new rt(33.73,.66,-2.05),new rt(34.33,3.38,-.89),new rt(0,0,1.32),1),S(new rt(11.27,.77,-5.43),new rt(11.24,2.67,-4.58),new rt(0,0,1.68),1),S(new rt(24.05,.63,1.69),new rt(24.09,2.74,2.16),new rt(0,0,.94),1);for(let M=32.2;M<34.1;M+=.13){const P=new rt(M,.68,-2.03);for(let A=0;A<13;A++)p(P,A*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let M=16.58;M<20.63;M+=.3){const P=new rt(M,R0(16.3)+.295,-1.13);for(let A=0;A<9;A++)p(P,A*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const M of[18.52,20.86]){const P=new rt(M,.65,4.1);l(P,P.clone().addScaledVector(a,2.54),.048);for(let A=0;A<10;A++)m(P.clone().addScaledVector(a,.236*A),.36,A>7?.12:.23,13)}const u=new rt(17.86,3.17,3.82);l(new rt(18,.65,3.82),u,.103,.082);for(let M=0;M<14;M++){const P=M*2.4,A=Math.cos(P),G=Math.sin(P);let j=u;for(let _=1;_<=17;_++){const I=_/17,E=u.clone().add(new rt(A*I*1.43,2.37*I-(1.1+M*.128)*I*I,G*I*1.43));l(j,E,.013*(1-I*.8));for(const T of[-1,1])p(E,P+T*1.24,.38*Math.sin(Math.PI*I)+.04,-.215*I,.032);j=E}}for(const M of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])m(new rt(M,R0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const M of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)m(new rt(M,R0(M)+.05,1.47+P*.125),.25+n()*.13,.092,7)}const X5=`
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
  vec2 offsetMP=wp.xz-vec2(${pe(Tn.ox)},${pe(Tn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${pe(Tn.ax)},${pe(Tn.az)})),
               dot(offsetMP,vec2(${pe(Tn.cx)},${pe(Tn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${pe(Za.paving.along[0])} && mp.x<${pe(e1[0].a)} &&
       mp.y>=${pe(Za.paving.across[0])} && mp.y<=${pe(Za.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${e1.map(({a:t,b:o,l:e,r:n,t:r,s})=>`
    if(mp.x>=${pe(t)} && mp.x<${pe(o)}) bounds=mix(vec2(${pe(e)},${pe(r)}),vec2(${pe(n)},${pe(s)}),(mp.x-${pe(t)})/${pe(o-t)});`).join("")}
    bool apron=mp.x>=${pe(Nc.along[0])} && mp.x<${pe(Nc.along[1])} && mp.y<${pe(Nc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${pe(zi.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${pe(fr.a)} && mp.x<${pe(fr.b)})
        right=mix(${pe(Z5.s)},right,smoothstep(${pe(fr.a)},${pe(fr.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${pe(zi.columns)}*pitch/(right-bounds.x),mp.x-${pe(e1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function Yc(t){return t.slice(1).reduce((o,[e,n],r)=>{const[s,a]=t[r];return`(${o} + ${pe(+(e-s).toFixed(4))} * westRamp(${pe(a)},${pe(n)},p.y))`},pe(t[0][0]))}const L1=O1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),hh=Dr.surfaces.find(t=>t.id==="north-pool-lawn-path"),J5=hh.lines[0].slice(7,17),Xc=L1.slice(1).map(([t,o],e)=>{const n=t-L1[e][0],r=o-L1[e][1],s=Math.hypot(n,r);return[-r/s,n/s]}),Q5=L1.map(([t,o],e)=>{const[n,r]=Xc[Math.max(0,e-1)],[s,a]=Xc[Math.min(e,Xc.length-1)],d=hh.width/(1+n*s+r*a);return[t+d*(n+s),o+d*(r+a)]}),tf=new ls(ye.ox,ye.oz,ye.ax,ye.az),dh=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Kl(t=new me(1,1,1),o="stucco"){return Ne({key:o,uniforms:{uTint:{value:t},uWalkF:{value:tf}},surface:dh+`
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
`;function ef(){const{risers:t,stepAcross:o}=no.level;return Ne({key:"painted",surface:dh+fh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${pe(u0.ax)},${pe(u0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${pe(u0.ox)},${pe(u0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${pe(Oo[0])} : (course < 1.5 ? ${pe(Oo[1])} : ${pe(Oo[2])});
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

  vec2 axis = vec2(${pe(ye.ax)},${pe(ye.az)});
  vec2 rel = wp.xz - vec2(${pe(ye.ox)},${pe(ye.oz)});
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
  float rise = ${pe($e/t.length)};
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
    vec2 lo = vec2(${pe(no.pebbleMat.along[0])},${pe(no.pebbleMat.across[0])});
    vec2 hi = vec2(${pe(no.pebbleMat.along[1])},${pe(no.pebbleMat.across[1])});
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
      if (cell.x >= floor(${pe(no.frame.length)}/.06)) {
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
`;function of(t){const o=mo.hatches.find(s=>s.id==="np-east-deck-hatch"),n=bn.ladders.flatMap(([s,a])=>[s,a]).map(s=>`vec2(${s.map(pe).join(",")})`).join(","),r=Fe.degToRad(o.turn);return Ne({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:nh()}},surface:ph+C2+pc+`
uniform vec4 uLaneA[${so.segments}]; uniform vec4 uLaneB[${so.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${so.rectangles}]; uniform vec4 uRectB[${so.rectangles}]; uniform vec4 uRectC[${so.rectangles}];
uniform vec4 uMatA[${so.mats}];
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${pe(ye.ox)},${pe(ye.oz)})) < 0.01;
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
    float wallX = ${Yc(L1)};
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
    kind=eva.x<${pe(T0.ramp.end)} && eva.y>=${pe(T0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${pe(T0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${pe(ns.miguelInset)};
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
    float pitch = upperEva ? ${pe(T0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${pe(ns.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${pe(ns.aggregate)} : 0.115;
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
}`})}function sf(t="terracotta"){const o=O0.steps.map(({front:e,back:n,width:r,top:s})=>`vec4(${[e,n,r,s].map(pe).join(",")})`);return Ne({key:t,surface:ph+`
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
}`})}function nf(){return Ne({key:"rubber",surface:`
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
  if (local.x>=-.001 && local.x<${pe(no.level.rampLength)}+.001 &&
      local.y>=${pe(no.level.rampAcross[0])}-.001 && local.y<=${pe(n0)}+.001) {
    vec2 ramp=vec2(local.x*1.029,local.y-${pe(no.level.rampAcross[0])});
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
}`})}function af(){return Ne({key:"roof",surface:`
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
}`})}function pr(t=new me(.28,.14,.07),o="timber"){return Ne({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${pe($e+Ps)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${pe($e+Ps)};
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
    float bottom = ${pe($e+Ps)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Ti(t,o){return Ne({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function rf(){return Ne({key:"glass",physical:!0,surface:`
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
}`})}function cf(){const t=Ne({key:"awning",surface:`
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
}`});return t.side=jo,t}function Zc(t="leaves",o=.55){const e=Ne({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=jo,e}function Jr(t=new me(.2,.15,.11),o="bark"){return Ne({key:o,uniforms:{uBark:{value:t}},surface:`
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
}`})}function lf(){return Ne({key:"pot",surface:`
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
}`})}function Qr(t=null,o=new me(.78,.78,.74),e="ceramic"){return Ne({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function hf(){return Ne({key:"coping",surface:`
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
}`})}function df(){return Ne({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function ff(){return Ne({key:"foliagecore",surface:`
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
}`})}function pf(){return Ne({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function uf({id:t,centre:o,depths:e,steps:n}){function r(d,l,p){const[g,m,i]=bn.ladders[d],c=(f,v)=>`vec2(${f.toFixed(5)},${v.toFixed(5)})`;return{centre:c(i[0]+l,i[1]+p),halfSpan:c((m[0]-g[0])/2,(m[1]-g[1])/2)}}const s=r(0,-.00127,-.05865),a=r(1,-.02705,-.05985);return Ne({key:"water",uniforms:{uNorthPool:{value:t==="north"?1:0},uBasin:{value:new ls(...o,...e)},uFlight:{value:n?new ls(...n.start,...n.forward):new ls},uBend:{value:new rt(...(n==null?void 0:n.bend)??[0,0],n!=null&&n.bend?2:n?1:0)}},physical:!0,surface:`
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
}`})}function mf(){return Ne({key:"pooltile",physical:!0,surface:`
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
}`})}function Jl(t=6){return Ne({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function gf(){const t=Ne({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=jo,t}function Ga(t,o){return Ne({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function vf(){return Ne({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${pe(ye.ox)},${pe(ye.oz)});
  vec2 axis = vec2(${pe(ye.ax)},${pe(ye.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${pe(r1.find(t=>t.side>0).bays[1])}
                          : ${pe(r1.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${pe(n0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${pe($e+Ps+.019)}) < .002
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
}`})}function wf(){return Ne({key:"soilmound",surface:`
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
}`})}function xf(t,o,e){const n=t.painted,r=t.ironBlack,s=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),c1(o(n),Array.from({length:25},(g,m)=>{const i=-5.22+m*.052,c=2.98-.4*(i+4.6)**2;return[[11.72,2.69,i],[11.72,c,i],[11.36,c,i],[11.36,2.69,i]]}));for(let g=0;g<12;g++){const m=-5.074+g*.079;e(s,11.51,11.55,m,m+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const g of[-5.66,-3.39]){e(n,11.65,11.78,g-.63,g+.63,4,5.92),e(s,11.63,11.66,g-.5,g+.5,4.1,5.72);for(let m=0;m<24;m++)e(s,11.592,11.633,g-.48,g+.48,4.11+m*.066,4.161+m*.066);e(n,11.55,11.79,g-.66,g+.66,5.73,5.85)}function a(g,m,i,c,f,v,h){const w=g-i/2,x=g+i/2,y=(S,u,M,P,A,G,j)=>e(S,u,M,m+(v>0?P:-A),m+(v>0?A:-P),c+G,c+j),k=h==="gate";k||y(t.glass,w,x,0,.035,0,f);for(const S of[w-.06,x])y(n,S,S+.06,-.012,k?.11:.122,-.04,f+.065);if(y(n,w-.09,x+.09,0,.11,f,f+.085),y(t.terracotta,w-.08,x+.08,0,.14,-.04,0),h==="grille"){for(let S=w;S<=x;S+=.106)y(r,S,S+.016,.118,.134,0,f);for(const S of[0,.19,f*.53,f-.18,f-.025])y(r,w,x,.104,.126,S,S+.024);for(const S of[w,x-.032])y(r,S,S+.032,.035,.14,0,f);y(s,g-.024,g+.024,.034,.06,0,f);return}const z=Math.ceil(i/.088);for(let S=0;S<z;S++){const u=w+S*i/z;y(S%5===1?t.timberBench:s,u,u+i/z-.003,.034,.063,.01,f)}for(const S of[w,g-.024,x-.048])y(s,S,S+.048,.06,.081,0,f);if(k){for(const S of[.01,f-.13])y(s,w,x,.064,.085,S,S+.112);y(t.brass,x-.14,x-.084,.064,.108,.89,1.04),y(t.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let S=.07;S<f-.06;S+=.06)y(s,w+.04,x-.04,.061,.09,S,S+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[g,m,i]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(g,m,i,1.58,1.55,1,"grille");for(const[g,m,i]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(g,m,i,4.19,1.56,1,"shutter");for(const[g,m]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(g,m,1.38,4.05,1.63,-1,"shutter");for(const[g,m,i]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,g,m,i-.22,i+.108,6.18,6.36),e(n,g,m,i-.16,i+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const g of[11.87,12.91])e(s,g,g+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const g of[29.55,31.97]){const m=g<31;e(n,m?g-.03:32,m?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,m?g:32,m?29.68:g+.17,-1.86,-1.67,1.15,3.2),e(n,g-.03,g+.2,-1.9,-1.64,1.57,1.606)}c1(o(n),Array.from({length:43},(g,m)=>{const i=Math.cos(Math.PI*(1-m/42)),c=30.845+1.155*i,f=3.12-.63*(1-Math.sqrt(1-i*i));return[[c,f,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,f,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const g of[27.19,27.94])e(n,g,g+.06,.875,1.035,.42,.998);for(const[g,m]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,g,m,.947,1.08,.41,.91),e(n,g,m,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const g of[31.86,32.056])for(const m of[-1.44,-1.226])e(r,g,g+.02,m,m+.02,2.58,2.89);const d=Ti(new me(.19,.082,.054),"eva-oxide");d.name="oxidised-iron";const l=Y5();l.name="cast-lid";const p=o(l);for(let g=0;g<48;g++){let m=function(f,v){const h=29.99+Math.cos(f)*.192;return[h,R0(h)+v,-.63+Math.sin(f)*.192]};const i=g*Math.PI/24,c=(g+1)*Math.PI/24;for(const f of[1,-1]){const v=f>0?.004:-.01,h=[0,f,0],w=p.vertex([29.99,R0(29.99)+v,-.63],h,0,0),x=y=>p.vertex(m(y,v),h,.192*Math.cos(y),.192*Math.sin(y));p.tri(w,x(f>0?c:i),x(f>0?i:c))}p.quad(m(i,-.01),m(i,.004),m(c,.004),m(c,-.01))}for(const[g,m,i]of[[0,9.79,-1.06],[0,a1,1.06],[kn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=g;c<m;c+=.54){const f=Math.min(m,c+.54);e(n,c,f,i-.06,i+.06,.21,R0(c)+.114),e(n,c,f,i-.049,i+.049,R0(c)+.112,R0(c)+.124)}for(const g of[.45,26.08]){const m=R0(g);for(let i=0;i<57;i++)e(d,g-.055,g+.055,-1+i*.035,-.982+i*.035,m-.004,m+.007);for(const i of[g-.066,g+.055])e(d,i,i+.011,-1,1,m-.008,m+.008)}for(const[g,m,i]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=R0(g)+(g<4?.075:.007);e(d,g-i/2,g+i/2,m-i*.42,m+i*.42,c-.03,c),e(d,g-i*.46,g+i*.46,m-i*.38,m+i*.38,c,c+.004);for(let f=-5;f<=5;f++){const v=g+f*i*.075;e(d,v-.004,v+.004,m-i*.34,m+i*.34,c+.004,c+.006)}}for(const[g,m]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const i=R0(g),c=g===1.8?2.83:.61;if(e(t.ironGreen,g-.065,g+.065,m-.065,m+.065,i,i+c),e(t.lanternPane,g-.11,g+.11,m-.11,m+.11,i+c-.16,i+c+.042),e(r,g-.133,g+.133,m-.133,m+.133,i+c+.04,i+c+.086),c>1){for(let f=0;f<9;f++){const v=.18-.017*f;e(r,g-v,g+v,m-v,m+v,i+c+.086+f*.02,i+c+.106+f*.02)}e(t.steel,g-.16,g+.16,m-.02,m+.086,i+2.28,i+2.39)}}}const uh=()=>Ne({key:"eva-pressed-clay",surface:n3+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${pe(T0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${pe(T0.face.porch)};
  bool tread=face==${pe(T0.face.tread)};
  float approach=smoothstep(${pe(T0.blendStart)},${pe(T0.end)},uv.x);
  float pitch=(porch||tread)?${pe(T0.porch.pitch)}:${pe(T0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${pe(T0.porch.halfJoint)}:mix(${pe(T0.clay.halfJoint)},${pe(T0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${pe(T0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),mh=()=>Ne({key:"eva-lime",surface:`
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
}`}),ll=()=>Ne({key:"eva-earth",surface:`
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
}`});function bf(t,o=1,e=!0){const n=new Io;n.name="W2",n.position.set(yo.ox,0,yo.oz),n.rotation.y=Math.atan2(-yo.az,yo.ax);const r=uh(),s=mh(),a=ll(),d=new Map;function l(u){return d.has(u)||d.set(u,new Oe),d.get(u)}function p(u,M,P,A,G,j,_){l(u).box(M,j,A,P,_,G)}function g(u,M,P,A,G,j=0,_=!1){const I=[M,...y1.filter(T=>T>M&&T<P),P];function E(T,L){return[T,R0(T)+j,L+(_?hs(T):0)]}for(let T=1;T<I.length;T++){const L=I[T-1],q=I[T];l(u).quadUV(E(L,A),E(L,G),E(q,G),E(q,A),[L,A],[L,G],[q,G],[q,A])}}let m=0;for(const u of T0.drains)g(r,m,u-T0.drainHalfWidth,-1,1),g(t.ironBlack,u-T0.drainHalfWidth,u+T0.drainHalfWidth,-1,1),m=u+T0.drainHalfWidth;g(r,m,fo,-1,1,0,!0);const i=u=>{const[M,P]=ge(yo,...pt(vs,T0.ramp.end,-u));return[M,.5,P]};l(r).quadUV([fo,R0(fo),hs(fo)-1],[fo,R0(fo),hs(fo)+1],i(1.05),i(-1.05),[fo,-1],[fo,1],[fo+T0.gate-T0.ramp.end,1.05],[fo+T0.gate-T0.ramp.end,-1.05]),g(t.lawn,0,9.9,-6,-1,.07);for(const[u,M,P]of[[0,a1,3.6],[kn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])g(a,u,M,1,P,.06);for(const[u,M,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){g(r,u,M,1,P);for(const A of[u-.11,M])p(s,A,A+.11,1.1,P,.25,R0(A)+.115)}g(r,20.78,23.61,-1.5,-1),g(r,11.45,16.3,-1.82,-1),g(r,9.9,11.45,-5.15,-1),p(s,9.79,9.9,-6,-1,.26,R0(9.9)+.12),g(a,9.9,11.45,-6,-5.15,.06),p(s,9.9,11.45,-5.25,-5.15,.26,.918),g(r,24.24,29.5,1,1.24),p(s,24.32,28.55,1.21,3.24,.3,.67);function c(u,M,P,A,G=2){p(s,u,M,P,A,0,R0((u+M)/2)+G)}c(2.9,3.12,3.6,10.1);for(const u of[6.5,10.84,15.19])c(u,u+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),p(t.timber,6.025,6.975,3.58,3.67,.73,2.69),p(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),p(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),p(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),p(s,11.92,12.94,-3.52,-1.8,2.91,6.45),p(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),p(s,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[u,M]of[[16.3,20.78],[23.61,29.54]]){p(t.painted,u,M,-1.5,-1,0,R0(u)+.29);const A=R0(u)+.29;p(a,u+.066,M-.066,-1.5+.01,-1.078,A,A+.022),p(s,u,M,-1.078,-.992,A,A+.067);for(const G of[u,M-.066])p(s,G,G+.066,-1.5,-1.078,A,A+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),p(s,29.68,32,-3.51,-1.8,3.13,6.31);function f(u,M,P,A,G,j,_=T0.face.tread){const I=l(t.terracotta),E=[[u,j,P],[u,j,A],[M,j,A],[M,j,P]],T=E.map(([q,,W])=>[q,G,W]);I.quad(T[3],T[2],T[1],T[0]);for(let q=0;q<4;q++){const W=(q+1)%4;I.quad(T[q],T[W],E[W],E[q])}const L=l(r);L.seed=_,L.quadUV([u,j,P],[u,j,A],[M,j,A],[M,j,P],[u,P],[u,A],[M,A],[M,P]),L.seed=T0.face.lane}f(29.68,32,-3.51,-1.8,.3,.82,T0.face.porch),p(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),p(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),f(29.68,30.82,-1.57,-1.235,.68,.696),f(29.68,30.82,-1.8,-1.56,.804,.82);const v=(u,M)=>[u,R0(u)+M,hs(u)-1],h=(u,M)=>[[30.82,M,-1.8],v(30.82,u),v(32,u),[32,M,-1.8]];No(l(t.painted),h(0,.805),0,.32);const w=H5();w.name="porch-mat",No(l(w),h(.015,.82),.015);for(const[u,M,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(j,_)=>[j,R0(j),_],G=j=>hs(j)-1;l(r).quadUV(A(u,P),A(u,G(u)),A(M,G(M)),A(M,P),[u,P-hs(u)],[u,-1],[M,-1],[M,P-hs(M)])}function x(u,M,P,A,G,j){const _=(I,E)=>[I,R0(I)+G,E];No(l(j),[_(u,A),_(u,hs(u)-1-P),_(M,hs(M)-1-P),_(M,A)],0,.25)}const y=34.18,k=(u,M)=>[u,R0(u)+.19,M];x(32.08,y-.08,0,-2.27,.17,s),No(l(a),[k(32.08,-2.27),k(32.08,hs(32.08)-1.081),k(y-.08,hs(y-.08)-1.081),k(y-.08,-2.27)],.02);for(const u of[32,y-.08])x(u,u+.08,0,-2.27,.24,s);const z=(u,M)=>[u,R0(u)+.24,hs(u)-1-M];No(l(s),[z(32.08,.081),z(32.08,0),z(y-.08,0),z(y-.08,.081)],.07),x(y,fo,0,-1.96,.17,s),c(34.18,fo,-2.32,-1.91,2.27);const S=fo-32.94;l(s).obox(32.94+S/2,.85,.985,-.1724,S*1.024,1,0,2.78),g(r,29.5,fo,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),p(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),c1(l(t.painted),Array.from({length:31},(u,M)=>{const P=24.82+M*.047,A=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,A,.98],[P,A,1.32],[P,2.66,1.32]]}));for(const u of[24.9,26.02])p(s,u,u+.11,.986,1.31,.32,2.69);for(const[u,M]of[[24.24,24.9],[26.13,28.42]])p(s,u,M,1.006,1.262,2.61,2.716);p(s,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),p(s,28.65,29.84,1.04,3.42,3.01,6.26),p(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),p(t.painted,28.65,29.84,.93,1.96,.45,.71),p(t.painted,28.65,29.84,1.22,1.96,.71,.87),p(s,28.42,28.65,1.04,3.43,.42,6.26),p(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),p(s,32.04,32.94,.46,3.42,2.7,6.26),p(t.terracotta,32.04,32.94,.43,.66,.4,.57),p(s,31.91,32.04,.46,1.02,.31,6.26),p(s,32.94,33.05,.44,1.03,.31,6.26),f(28.65,29.84,.918,1.23,.71,.725),f(28.65,29.84,1.216,1.96,.87,.885),xf(t,l,p),e&&lh(l,t,o);for(const[u,M]of d){const P=new r0(M.build(),u);P.name=u===r?"W2-clay":u===s?"W2-lime":u===a?"W2-earth":"W2-"+(Object.keys(t).find(A=>t[A]===u)??(u.name||"leaves")),P.castShadow=P.receiveShadow=!0,n.add(P)}return n}function yf(t,o){const e=new Io;e.name="W2-planting",e.position.set(yo.ox,0,yo.oz),e.rotation.y=Math.atan2(-yo.az,yo.ax);const n=new Map;lh(a=>(n.has(a)||n.set(a,new Oe),n.get(a)),t,o);const r=new Set(Object.values(t)),s=Array.from(n,([a,d])=>{const l=new r0(d.build(),a);return l.name="W2-"+(Object.keys(t).find(p=>t[p]===a)??"leaves"),l.castShadow=l.receiveShadow=!0,e.add(l),l});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of s)a.geometry.dispose(),r.has(a.material)||a.material.dispose()},e}function Kc(t,o,e,n,r,s=r*.86){const[a,d]=pt(o,e,n);return{id:t,x:a,z:d,angle:Math.atan2(o.az,o.ax),along:r,across:s}}const{along:ur,across:mr}=no.pebbleMat,gh={id:"B0",lanes:ms,rectangles:Uo,mats:[Kc("walkway",ye,(ur[0]+ur[1])/2,(mr[0]+mr[1])/2,(ur[1]-ur[0])/2,(mr[1]-mr[0])/2),Kc("inner",J0,4.85,0,.76),Kc("miguel",po,4.9,0,.8)]};function Jc(t){return{value:new ls(t.ox,t.oz,t.ax,t.az)}}function Mf(t){const o=o5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Jc(vs),uSouth:Jc(wo),uGateway:Jc(De),uDeck:{value:new ls(w0.x0,w0.x1,w0.z0,w0.z1)}}}function ha(t,o){const e=t.map(r=>r[0]),n=t.map(r=>r[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function vh(t){return ha(t.flatMap(({x0:o,x1:e,z0:n,z1:r})=>[[o,n],[e,r]]),0)}const In={cervantes:Qi(0),west:P0(2,0),eva:Ks(0),east:Ks(fo),south:gn(0,0),alberto:P0(Ua,0)},ua=[{id:"B0",bounds:M1,joins:["cervantes","east","south","alberto"],surface:gh},{id:"E1",bounds:ha([In.alberto,P0(t1,0)],6),joins:["alberto"]},{id:"W1",bounds:ha([In.west,In.cervantes,P0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:ha([pa(-2,-2),pa(-2,10.5),pa(53,-2),pa(53,10.5),In.west,In.eva],3),joins:["west","eva"]},{id:"W2",bounds:ha([In.eva,In.east],4),joins:["eva","east"]},{id:"MP2",bounds:ha(e1.flatMap(({a:t,b:o,l:e,r:n,t:r,s})=>[gn(t,e),gn(t,r),gn(o,n),gn(o,s)]),4),joins:["south"]}],S1=vh(ua.map(t=>t.bounds)),kf={x0:-245,x1:-75,z0:-35,z1:135},wh=vh([kf,j3,ha([[S1.x0,S1.z0],[S1.x1,S1.z1]],12)]),zf=ua.flatMap(t=>t.surface?[t.surface]:[]);function Sf(t,o,e){const n=[{id:"W1",build:()=>b5(o,e)},{id:"W2",build:()=>yf(o,e)}],r=new Set(ua.map(a=>a.id));if(r.size!==ua.length)throw Error("Duplicate section ID");for(const[a,[d,l]]of Object.entries(In)){const p=ua.filter(g=>g.joins.includes(a));if(p.length!==2||p.some(({bounds:g})=>d<g.x0||d>g.x1||l<g.z0||l>g.z1))throw Error("Unpaired or uncovered join "+a)}const s=n.map(({id:a,build:d})=>{if(!r.delete(a))throw Error("Unknown or duplicate garden "+a);const l=ua.find(i=>i.id===a).bounds;let p;function g(){p==null||p.userData.dispose(),p=void 0}function m(i,c,f){const v=Math.hypot(Math.max(0,l.x0-i,i-l.x1),Math.max(0,l.z0-c,c-l.z1));if(!p&&v<=26)p=d(),t.add(p),p.updateWorldMatrix(!0,!0);else if(p&&v>(f?26:32))g();else return!1;return!0}return{update:m,release:g}});return{update(a,d,l=!1){let p=!1;for(const g of s)g.update(a,d,l)&&(p=!0);return p},dispose(){for(const a of s)a.release()}}}function Pf(){const t=zl.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;zl.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Af(t,o,e,n){const r=n??S1,s=n??wh,a=new rt((r.x0+r.x1)/2,2,(r.z0+r.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const d=a.clone().addScaledVector(o,200);t.position.copy(d),t.updateMatrixWorld();const l=t.shadow.camera;l.position.copy(d),l.lookAt(a),l.updateMatrixWorld(!0);const p=l.matrixWorldInverse.copy(l.matrixWorld).invert(),g=n?[n]:ua.map(P=>P.bounds);let m=1/0,i=-1/0,c=1/0,f=-1/0;const v=new rt;for(const P of g)for(const A of[P.x0-3,P.x1+3])for(const G of[P.z0-3,P.z1+3])for(const j of[n?-4:-.5,8])v.set(A,j,G).applyMatrix4(p),m=Math.min(m,v.x),i=Math.max(i,v.x),c=Math.min(c,v.y),f=Math.max(f,v.y);let h=1/0,w=-1/0;for(const P of[s.x0,s.x1])for(const A of[s.z0,s.z1])for(const G of[n?-4:-1,14])v.set(P,G,A).applyMatrix4(p),h=Math.min(h,-v.z),w=Math.max(w,-v.z);l.left=m,l.right=i,l.bottom=c,l.top=f,l.near=Math.max(.5,h-5),l.far=w+5,l.updateProjectionMatrix();const x=i-m,y=f-c,k=e/Math.max(x,y),z=Math.min(e,Math.max(256,Math.ceil(x*k/64)*64)),S=Math.min(e,Math.max(256,Math.ceil(y*k/64)*64));t.shadow.mapSize.set(z,S),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const u=l.far-l.near,M=Math.max(x,y)/e;return t.shadow.bias=-.05/u,t.shadow.normalBias=M*2.6,t.shadow.radius=1,d0.uPcss.value.set(u,M,2*Math.tan(.265*Math.PI/180),14),{range:u,texelM:M}}const Ql="villacana-pilot-settings-v2";class t2{constructor(o={}){Ae(this,"value");Ae(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Ql)??"{}")}catch{}this.value={...Fl,...e,...o},this.value.quality in Wn||(this.value.quality=Fl.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(Ql,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function If(){const{scene:t}=await new md().loadAsync(Jd("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Rn.x,Rn.soil-.012,Rn.z),t.rotation.y=Rn.turn*Math.PI/180,t.traverse(o=>{var r;if(!(o instanceof r0))return;const e=o.material,n=e.name==="banana-leaf";o.material=Ne({key:e.name,params:{side:jo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(r=e.normalMap)==null||r.dispose(),o.material.addEventListener("dispose",()=>{var s;return(s=e.emissiveMap)==null?void 0:s.dispose()}),e.dispose()}),t}const xc=O1.terraces.find(t=>t.id==="north-pool-north-patios"),J1=O1.terraces.find(t=>t.id==="north-pool-west-terrace"),Po=J1.rise,e2=J1.outline,gr=J1.planting,Yn=xc.rise,_f=xc.planting;function xh({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:r},s)=>{const a=t[s],d=t[(s+1)%t.length],l=Math.hypot(d[0]-a[0],d[1]-a[1]),p=(d[0]-a[0])/l,g=(d[1]-a[1])/l,m=(f,v=0)=>[a[0]+p*f+g*v,a[1]+g*f-p*v],i=o.find(f=>f.edge===s),c=i?[[0,i.at],[i.at+i.width,l]]:[[0,l]];return{kind:r,point:m,dx:p,dz:g,len:l,solid:c,cut:i,rise:e}})}const bh=xh(xc),$s=xh(J1);function Gf(t,o){const e=[],{thickness:n,coping:r}=J1.face;for(const{point:s,kind:a,dx:d,dz:l,len:p,cut:g,rise:m}of $s){const i=(G,j,_,I,E,T,L)=>{const[q,W]=s((j+_)/2,(I+E)/2);G.obox(q,W,d,l,_-j,E-I,T,L)};if(!g){if(e.push(s(0)),a==="house")continue;i(t.stucco,-.04,p+.04,0,n,-.06,m-.005),a==="face"&&i(t.painted,-.04,p+.04,-r.overhang,n,m-.005,m+r.height);continue}const{stair:c,width:f}=g,v=m/c.risers,h=(c.risers-1)*c.tread;e.push(s(0),s(0,h),s(f,h),s(f));for(const G of[-n,f])i(t.stucco,G,G+n,0,h,-.06,m-.005),i(t.painted,G,G+n,0,h,m-.005,m+r.height);const w=(G,j,_)=>{const[I,E]=s(G,j);return[I,_,E]};for(let G=0;G<c.risers;G++){const j=G*c.tread,_=G*v,I=G===c.risers-1;i(t.terra,0,f,j,I?j+.04:h,_,_+v-(I?.004:0));const E=Math.round(f/(v*.8));o.quadUV(w(0,j-.002,_),w(f,j-.002,_),w(f,j-.002,_+v),w(0,j-.002,_+v),[0,0],[E,0],[E,1],[0,1])}const x=f-.08,y=.12,k=h+.35,z=G=>v+.9+(m-v)*(G-y)/(k-y);for(const G of[y,h/2,k]){const j=v*Math.min(c.risers,1+Math.floor(G/c.tread));i(t.ironB,x-.02,x+.02,G-.02,G+.02,j-.004,z(G)),i(t.ironB,x-.049,x+.049,G-.05,G+.05,j-.003,j+.012),i(t.ironB,x-.031,x+.031,G-.031,G+.031,j+.011,j+.037),i(t.ironB,x-.025,x+.025,G-.025,G+.025,z(G)-.067,z(G)-.036)}const S=t.ironB,u=.0225,M=G=>[w(x-u,G,z(G)-u),w(x+u,G,z(G)-u),w(x+u,G,z(G)+u),w(x-u,G,z(G)+u)],P=M(y-u),A=M(k+u);S.quad(...P),S.quad(A[3],A[2],A[1],A[0]);for(let G=0;G<4;G++){const j=(G+1)%4;S.quad(P[G],A[G],A[j],P[j])}}o.horizontal(e,Po),jf(t,Po,o)}function Ef(t){const o=new Oe,e=[],{thickness:n,coping:r}=xc.face,s=Yn;for(const{kind:a,point:d,dx:l,dz:p,solid:g,cut:m}of bh){const i=(y,k,z,S,u,M,P)=>{const[A,G]=d((k+z)/2,(S+u)/2);y.obox(A,G,l,p,z-k,u-S,M,P)};if(e.push(d(0)),a==="house")continue;for(const[y,k]of g){const z=y===0?y-.02:y,S=m&&y===0?k:k+.02;i(t.stucco,z,S,0,n,-.06,s-.005),a==="face"&&i(t.painted,z,S,-r.overhang,n,s-.005,s+r.height)}if(!m)continue;const{at:c,width:f,stair:v}=m,h=c+f,w=v.tread,x=s/v.risers;e.push(d(c),d(c,w),d(h,w),d(h)),i(t.stucco,c,h,0,w,-.06,x-.004),i(t.stucco,c,h,w,w+.04,x-.006,s-.004),o.horizontal([d(c),d(c,w),d(h,w),d(h)],x);for(const y of[0,w]){const k=y===0?x:s;i(t.painted,c,h,y-.004,y+.052,k-.018,k+.006)}for(const y of[c-n,h])i(t.stucco,y,y+n,n-.002,w,-.06,s-.005),i(t.painted,y,y+n,n,w,s-.005,s+r.height)}return o.horizontal(e,s),Gf(t,o),o}const yh=[0,.2,.7,.7],Mh=[.86,.2,1,.9],kh=[0,0,.7,.7];function Qc(t,o,e){const{at:n,turn:r=0}=mo.furniture.find(c=>c.id===t),s=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=r*Math.PI/180,d=Math.cos(a),l=Math.sin(a),[p,g,m,i]=o;return`{
    vec2 q=mat2(${d},${l},${-l},${d})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${p},${g}),vec2(${m/2-.048},${i/2-.048}),.0205,.755);
      ${e.map(([c,f])=>`contact*=footprint(q-vec2(${c},${f}),vec2(${s}),.015,.455);`).join(`
`)}
    }
  }`}function ti(t,o){const{at:e,turn:n=0}=mo.furniture.find(d=>d.id===t),r=n*Math.PI/180,s=Math.cos(r),a=Math.sin(r);return`{
    vec2 q=mat2(${s},${a},${-a},${s})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Tf(){return Ne({key:"north-patio-stone",surface:pc+`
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
}`})}function jf(t,o,e){const n=t.painted;function r(f){const{at:v,turn:h=0}=mo.furniture.find(u=>u.id===f),w=h*Math.PI/180,x=Math.cos(w),y=Math.sin(w);function k(u,M,P,A,G,j){const _=v[0]+x*u+y*M,I=v[1]-y*u+x*M;if(n.obox(_,I,x,-y,P,A,o+G,o+j),G>0){const E=(T,L)=>[_+(T*x*P+L*y*A)/2,o+G,I+(L*x*A-T*y*P)/2];n.quad(E(-1,-1),E(1,-1),E(1,1),E(-1,1))}}function z(u,M,P,A){for(const _ of[-1,1]){for(const I of[-1,1])k(u+_*(P/2-.048),M+I*(A/2-.048),.041,.041,0,.728);k(u,M+_*(A/2-.048),P-.112,.032,.667,.725),k(u+_*(P/2-.048),M,.032,A-.112,.667,.725)}const G=8,j=(P-.06)/G;for(const _ of[-1,1])k(u+_*(P/2-.015),M,.03,A,.725,.755),k(u,M+_*(A/2-.015),P-.06,.03,.725,.755);for(let _=0;_<G;_++)k(u+(_-3.5)*j,M,j-.004,A-.06,.726,.754)}function S(u,M,P,A=!1){const G=(j,_,I,E,T,L)=>A?k(u+_*P,M+j,E,I,T,L):k(u+j,M+_*P,I,E,T,L);for(const j of[-1,1])G(j*.205,-.2,.03,.03,0,.42),G(j*.205,.2,.03,.03,0,.865);G(0,0,.46,.46,.42,.455);for(let j=0;j<5;j++){const _=.485+j*.08;G(0,.2,.397,.022,_,_+.057)}}return{table:z,chair:S}}const s=r("nw-terrace-table");s.table(...yh),s.chair(0,-.42,-1);const[a,d]=mo.furniture.find(f=>f.id==="nw-terrace-folded-parasol").at;n.obox(a,d,1,0,.43,.43,o,o+.075),n.obox(a,d,1,0,.042,.042,o+.075,o+2.54),n.obox(a,d,1,0,.076,.076,o+2.51,o+2.56);const l=(f,v,h)=>{const w=f*Math.PI/8;return[a+h*Math.cos(w),o+v,d+h*Math.sin(w)]},p=f=>l(f,f%2?1.17:1.08,f%2?.117:.169),g=f=>l(f,2.2,f%2?.054:.08),m=f=>l(f,2.52,.032);for(let f=0;f<16;f++)e.quad(p(f),p(f+1),l(f+1,1.26,.02),l(f,1.26,.02)),e.quad(p(f),g(f),g(f+1),p(f+1)),e.quad(g(f),m(f),m(f+1),g(f+1));const i=r("nw-terrace-dining");i.table(...Mh);for(const f of[-1,1])for(const v of[-.25,.25])i.chair(.86+v,.2+f*.75,f);const c=r("nw-terrace-bistro");c.table(...kh);for(const f of[-1,1])c.chair(.62*f,0,f,!0)}const{grilleStation:zh,lantern:qf,shoulderStations:Ya}=gd,Sh=-.36,Ph=[{centre:Ya[0],shift:Sh},{centre:Ya[1],shift:0},{centre:zh,shift:0}],tc=[1.3,2.2,4.7,5.6,6.5,7.4];function Ah(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(io.gateway.opening[1]-.022),r=Math.cos(o),s=-t*Math.sin(o);return{a:e-.75*r,c:n-.75*s,da:r,dc:s}}function Df(t,o){if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,r,s,a)=>{const d=Math.max(n-t,0,t-r),l=Math.max(s-o,0,o-a);return d*d+l*l<.2*.2};if(t<-.1){const{a:n,c:r,da:s,dc:a}=Ah(o<0?-1:1),d=Math.max(0,Math.min(.75,(t-n)*s+(o-r)*a));return Math.hypot(t-n-d*s,o-r-d*a)<.216}if(o<0)return!1;for(const n of tc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}const wa=s0(io.lane.to,[io.lane.to[0]-io.lane.from[0],io.lane.to[1]-io.lane.from[1]]),Ih=.0101,Rs=.742,Wf=(t,o)=>pt(wa,-t+Ih*o,o);function Lf(t,o){if(Math.abs(t-wa.ox)>2.1||Math.abs(o-wa.oz)>2.1)return!1;const[e,n]=ge(wa,t,o),r=-e+Ih*n;return Math.abs(n)>=1.43||Math.abs(r)>=1.43?!1:r<-.705||r>.705&&Math.abs(n)>.705}function Rf(t){const o=(e,n,r,s)=>{const a=s.map(([d,l])=>Wf(d,n*l));n<0&&a.reverse(),e.horizontal(a,r);for(let d=0;d<a.length;d++){const[l,p]=a[d],[g,m]=a[(d+1)%a.length];e.quad([l,-.012,p],[g,-.012,m],[g,r,m],[l,r,p])}};for(const e of[1,-1]){const n=e>0,r=n?5.91:1.67,s=n?7.34:1.81,a=Rs,d=.886,l=d-.006;o(t.painted,e,n?.5:.208,[[a,a],[r,a],[r,d],[d,d],[d,s],[a,s]]),n?o(t.coir,e,.385,[[l,l],[r,l],[r,2.09],[1.93,2.09],[1.93,s],[l,s]]):o(t.coir,e,.138,[[l,l],[r,l],[r,s],[l,s]])}}function Cf(t){const[,o,e]=ms.find(d=>d.id==="cervantes").pts,n=s0(o,[e[0]-o[0],e[1]-o[1]]),r=(d,l,p,g,m,i,c)=>{const[f,v,h,w]=E0(n,l,p,-m,-g),x=([y,k],z)=>[y,z,k];d.quad(x(w,i),x(h,i),x(h,c),x(w,c)),d.quad(x(v,i),x(f,i),x(f,c),x(v,c)),d.horizontal([f,v,h,w],c)};r(t.stucco,.9,6,1.9,2.16,-.02,1.85),r(t.painted,.91,5.99,1.87,2.19,1.85,1.91),ws(t.painted,n,1.85,.91,5.99,-1.9,-1.87),ws(t.painted,n,1.85,.91,5.99,-2.19,-2.16),r(t.painted,.9,6,1.93,2.13,1.91,1.97),r(t.painted,1.8,5.1,.75,.87,0,.2);const[s,a]=pt(n,3.45,-1.385);t.coir.obox(s,a,n.ax,n.az,4.55,1.045,-.01,.138)}function Ff(t){const o=new Oe,e=(s,a,d,l,p,g)=>{const[m,i]=pt(wa,-(s+a)/2,(d+l)/2);o.obox(m,i,wa.ax,wa.az,a-s,l-d,p,g)};o.seed=-1,e(.768,1.205,-Rs,Rs,-.006,.0015),o.seed=0,e(.9,1.06,-Rs,Rs,.0015,.003),o.seed=1,e(.9,.914,-Rs,Rs,.003,.006),e(1.046,1.06,-Rs,Rs,.003,.006);for(let s=0;s<=49;s++){const a=(s-24.5)*.03;e(.914,1.046,Math.max(-Rs,a-.008),Math.min(Rs,a+.008),.003,.006)}const n=Ne({key:"elena-corner-drain",surface:`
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
}`}),r=new r0(o.build(),n);r.name="elena-corner-drain",r.receiveShadow=!0,t.add(r)}function ws(t,o,e,n,r,s,a){t.horizontal(E0(o,n,r,s,a),e,!1)}function _h(t){const o=(n,r,s,a,d,l,p)=>{const[g,m]=pt(t,(r+s)/2,(a+d)/2);n.obox(g,m,t.ax,t.az,s-r,d-a,l,p)};return{box:o,cap:(n,r,s,[a,d,l,p],[g,m,i,c])=>{o(n,a,d,l,p,r,s),a<g&&ws(n,t,r,a,g,l,p),m<d&&ws(n,t,r,m,d,l,p),l<i&&ws(n,t,r,g,m,l,i),c<p&&ws(n,t,r,g,m,c,p)}}}function Nf(t){const{from:o,to:e}=io.lane,n=s0(o,[e[0]-o[0],e[1]-o[1]]),{box:r,cap:s}=_h(n);r(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:d,width:l}=io.gardenWindow,p=-1.5-l/2,g=-1.5+l/2,m=a+d;r(t.timberDark,19.675,19.715,p,g,a,m);for(let u=0;u<24;u++){const M=a+u*d/24;r(t.timberDark,19.713,19.73,p+.025,g-.025,M,M+d/24-.007),u>0&&ws(t.timberDark,n,M,19.715,19.73,p+.025,g-.025)}r(t.painted,19.66,19.84,p-.045,g+.045,a-.075,a-.021),ws(t.painted,n,a-.075,19.68,19.84,p-.045,g+.045),s(t.terra,a-.021,a+.005,[19.66,19.855,p-.053,g+.053],[19.66,19.84,p-.045,g+.045]);for(let u=0;u<=6;u++){const M=p+.02+u*(l-.04)/6;r(t.ironG,19.782,19.802,M-.009,M+.009,a,m)}for(const u of[a+.05,m-.055]){r(t.ironG,19.798,19.822,p,g,u,u+.023);for(const M of[p+.02,g-.02])r(t.ironG,19.672,19.8,M-.012,M+.012,u,u+.023)}const i=pt(n,18.55,1.16),c=pt(n,19.55,.819),f=c[0]-i[0],v=c[1]-i[1],h=Math.hypot(f,v);t.painted.obox((i[0]+c[0])/2,(i[1]+c[1])/2,f/h,v/h,h,.119,0,.202),r(t.painted,19.985,20.099,.826,1.11,0,.201);for(const u of[-1,1]){const M=u*(n0+.125),P=(A,G,j,_,I)=>{const[E,T]=pt(ye,(A+G)/2,M);t.painted.obox(E,T,ye.ax,ye.az,G-A,2*j,_,I),ws(t.painted,ye,_,A,G,M-j,M+j)};P(-.325,-.29,.153,.776,1.633),P(-.339,.014,.182,1.633,1.67),P(-.357,.043,.201,1.67,1.75),P(-.367,.049,.206,1.75,1.768)}const{station:w,offset:x}=qf,y=(u,M,P,A,G,j)=>{r(t.ironB,u,M,P,A,G,j),ws(t.ironB,n,G,u,M,P,A)};y(w-.044,w+.044,1.333,1.373,1.816,2.112);for(const u of[1.86,2.046])y(w-.018,20.076,1.35,1.389,u,u+.032);y(w-.016,w+.016,x-.016,1.35,1.971,2.001),y(w-.021,w+.021,x-.021,x+.021,1.95,2.04);const k=(u,M)=>{const P=u/28,A=P*Math.PI*1.7,G=.128-.105*P+(M<2?.009:-.009),[j,_]=pt(n,w+(M===0||M===3?.011:-.011),1.208+G*Math.cos(A));return[j,1.93-G*Math.sin(A),_]};for(let u=0;u<28;u++)for(let M=0;M<4;M++){const P=(M+1)%4;t.ironB.quad(k(u,M),k(u,P),k(u+1,P),k(u+1,M))}t.ironB.quad(k(28,0),k(28,1),k(28,2),k(28,3));const z=(u,M,P)=>y(w-u,w+u,x-u,x+u,M,P);z(.047,2.021,2.04),z(.081,2.04,2.066),z(.129,2.292,2.316),z(.032,2.36,2.381),z(.015,2.381,2.431);const S=(u,M,P,A,G,j)=>{const _=(I,E,T,L=0)=>{const q=I%4<2?1:-1,W=(I+1)%4<2?1:-1,[C,F]=pt(n,w+q*E-W*L,x+W*E+q*L);return[C,T,F]};for(let I=0;I<4;I++)if(u.quad(_(I,P,M),_(I+1,P,M),_(I+1,G,A),_(I,G,A)),j)for(const E of[I,I+1]){const T=E===I?j:-j,L=_(E,P+.002,M),q=_(E,P+.002,M,T),W=_(E,G+.002,A,T),C=_(E,G+.002,A);T>0?t.ironB.quad(L,q,W,C):t.ironB.quad(q,L,C,W)}};S(t.ceramic,2.065,.072,2.294,.112,.012),S(t.ironB,2.315,.121,2.369,.03,0),S(t.ironB,2.384,.014,2.404,.027,0),S(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((i[0]+c[0])/2+.15*n.cx,(i[1]+c[1])/2+.15*n.cz,f/h,v/h,h,.18,0,.174),r(t.coir,19.51,19.994,.864,1.34,0,.175),r(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:u,shift:M}of Ph){const[P,A]=pt(n,0,M);Vf(t,{...n,ox:P,oz:A},u,M?2.24:2.04)}Rf(t),Cf(t),r(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),r(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),r(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),r(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),r(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),r(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Vf(t,o,e,n){const{box:r,cap:s}=_h(o),a=(l,p,g,m,i,c,f)=>r(l,e+p,e+g,m,i,c,f);a(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),a(t.painted,-.565,.565,1.925,n,.34,1.82),a(t.painted,-.63,.63,1.57,2.02,.055,.37),ws(t.painted,o,.055,e-.63,e+.63,1.57,2.02),s(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),a(t.terra,-.475,.475,1.805,1.95,1.365,1.404),ws(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),ws(t.stucco,o,1.81,e-.565,e+.565,n,2.415),s(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),s(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const l of[.46,1.14,1.98,2.39]){a(t.ironG,-.557,.557,1.606,1.629,l,l+.018);for(const p of[-.548,.548])a(t.ironG,p-.01,p+.01,1.615,1.932,l,l+.018)}const d=(l,p,g)=>{const[m,i]=pt(o,e+l,p);return[m,g,i]};for(let l=0;l<11;l++){const p=(l-5)*.109,g=l%2===1,m=(c,f)=>{const v=g?20:1,h=(w,x)=>{const y=Math.PI*(4*w/v+x/2+.25);return d(p+.013*Math.cos(y),1.608+.013*Math.sin(y),c+(f-c)*w/v)};for(let w=0;w<v;w++)for(let x=0;x<4;x++)t.ironG.quad(h(w,x),h(w+1,x),h(w+1,x+1),h(w,x+1))};if(!g){m(.4,2.409);continue}m(.4,1.526),m(1.654,2.409);const i=(c,f,v)=>{const h=Math.PI*c/8;return d(p+(.045+f)*Math.cos(h),v,1.59+(.069+f)*Math.sin(h))};for(let c=0;c<16;c++){for(const f of[1.598,1.618]){const v=f===1.618?c:c+1,h=2*c+1-v;t.ironG.quad(i(v,.008,f),i(h,.008,f),i(h,-.008,f),i(v,-.008,f))}for(const f of[-.008,.008]){const v=f<0?c:c+1,h=2*c+1-v;t.ironG.quad(i(v,f,1.618),i(h,f,1.618),i(h,f,1.598),i(v,f,1.598))}}}}function Bf(t,o){const e=new Oe;for(const{centre:s,shift:a}of Ph){const[d,l]=pt(o,0,a),p={...o,ox:d,oz:l},g=(m,i,c,f,v,h)=>{const[w,x]=pt(p,s+m,(c+f)/2);e.obox(w,x,p.ax,p.az,i,f-c,v,h)};e.seed=-1,g(0,.88,1.896,1.95,1.4,2.425);for(const m of[-.22,.22]){e.seed=0;for(const i of[m-.194,m+.194])g(i,.044,1.853,1.904,1.403,2.43);for(const i of[1.403,1.889,2.377]){g(m,.35,1.852,1.905,i,i+.052);const c=s+m;i>1.404&&ws(e,p,i,c-.172,c+.172,1.852,1.896)}for(let i=0;i<22;i++){e.seed=1+i+(m>0?22:0);const c=1.456+.039*i+(i>=11?.052:0),f=(h,w,x)=>{const[y,k]=pt(p,s+m+h*.174,1.852+w);return[y,c+x,k]},v=(h,w,x,y)=>e.quad(f(1,h,w),f(-1,h,w),f(-1,x,y),f(1,x,y));v(0,0,0,.007),v(0,.007,.003,.0115),v(.003,.0115,.048,.034),v(.048,.024,0,0)}}}const n=Ne({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${Ya[0]}) < 1.;
  float u = gate ? station - ${Ya[0]} :
    (abs(station - ${Ya[1]}) < 1. ? station - ${Ya[1]} : station - ${zh});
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
}`}),r=new r0(e.build(),n);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function $f(t,o){const{from:e,to:n}=io.lane,r=s0(e,[n[0]-e[0],n[1]-e[1]]);Bf(t,r),Ff(t);const s=(P,A,G)=>{const[j,_]=pt(r,P,A);return new rt(j,G,_)},a=Yt(2461),d=new Oe,l=[],p=[],g=new rt(0,1,0),m=(P,A,G,j)=>{const _=A.clone().sub(P).normalize(),I=new rt(-r.cx,0,-r.cz).cross(_).normalize(),E=_.clone().cross(I),T=(W,C,F)=>{const V=F*Math.PI/3;return W.clone().addScaledVector(I,C*Math.cos(V)).addScaledVector(E,C*Math.sin(V)).toArray()},L=P.clone().addScaledVector(_,-G*.55),q=A.clone().addScaledVector(_,j*.55);for(let W=0;W<6;W++)d.quad(T(L,G,W),T(L,G,W+1),T(q,j,W+1),T(q,j,W))},i=(P,A)=>{m(P,A,.007,.002);for(let G=0;G<9;G++){const j=P.clone().lerp(A,.2+.1*G),_=G*2.4+a()*.5,I=new rt(Math.cos(_),a()-.53,Math.sin(_)).normalize(),E=new _s().setFromUnitVectors(g,I);E.multiply(new _s().setFromAxisAngle(g,a()*Math.PI));const T=.061+.047*a();l.push(new Y0().compose(j,E,new rt(T,T,T))),p.push(new me(.066,.147,.031).multiplyScalar(.58+a()*.83))}},c=(P,A,G)=>{const j=new Js(P),_=6*(P.length-1),I=j.getPoints(_),E=new rt(-r.cx,0,-r.cz),T=I.map((L,q)=>{const W=j.getTangent(q/_),C=E.clone().cross(W).normalize(),F=W.clone().cross(C),V=Fe.lerp(A,G,q/_)*(1+.06*Math.cos(1.2*q));return Array.from({length:10},(B,N)=>{const H=N*Math.PI/5+.016*q,X=V*(1+.09*Math.cos(3*H+.13*q));return L.clone().addScaledVector(C,X*Math.cos(H)).addScaledVector(F,X*Math.sin(H)).toArray()})});for(let L=1;L<T.length;L++){const q=T[L-1],W=T[L];for(let C=0;C<10;C++)d.quad(q[C],q[(C+1)%10],W[(C+1)%10],W[C])}return I},f=s(28.33,1.875,1.015),v=c([s(28.28,1.83,0),s(28.29,1.87,.48),s(28.31,1.89,.82),f,s(28.43,1.84,1.19),s(28.47,1.79,1.36),s(28.46,1.81,1.58),s(28.41,1.84,1.74),s(28.34,1.87,1.88)],.064,.026),h=[c([f,s(28.27,1.89,1.14),s(28.2,1.87,1.23),s(28.03,1.85,1.26),s(27.79,1.82,1.39)],.044,.019),c([v[24],s(28.49,1.77,1.24),s(28.53,1.73,1.37)],.022,.006),c([v[48],s(28.23,1.86,1.93),s(28.06,1.85,2.04),s(27.94,1.82,2.18),s(27.81,1.81,2.42)],.029,.012),c([v[43],s(28.43,1.78,1.96),s(28.39,1.76,2.11),s(28.32,1.79,2.32)],.019,.005),c([v[17],s(28.33,1.78,.99),s(28.24,1.77,1.15)],.015,.005)];for(const P of h)for(let A=0;A<7;A++){const G=P[Math.round((P.length-1)*(.13+.14*A))],j=new rt((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);i(G,G.clone().add(j).addScaledVector(new rt(r.cx,0,r.cz),-.105))}for(let P=0;P<13;P++){const A=18.65+.1*P,G=Math.max(1.04,1.32-.341*(A-18.55)),j=s(A,G,.15),_=s(A,G,.35+a()*.09);m(j,_,.016,.011);for(let I=0;I<11;I++){const E=I*2.4+a()*.3,T=s(A+.105*Math.cos(E),G+.15*Math.sin(E),.43+a()*.21);i(j.clone().lerp(_,.35+.065*I),T)}}const w=[c([h[0][12],s(28.16,1.83,1.36),s(28.22,1.81,1.51)],.024,.008),c([h[0][20],s(27.87,1.83,1.48),s(27.91,1.85,1.67),s(27.86,1.84,1.83),h[2][15]],.028,.008),c([h[2][7],s(28.15,1.82,2.08),s(28.21,1.81,2.32),s(28.16,1.8,2.53)],.015,.004)],x=new rt(-r.cx,0,-r.cz),y=new rt(r.ax,0,r.az),k=(P,A,G,j,_)=>{const I=new _s().setFromUnitVectors(g,A.normalize());I.multiply(new _s().setFromAxisAngle(g,a()*Math.PI)),l.push(new Y0().compose(P,I,new rt(G*j,G,G))),p.push(_)};for(const P of[...w,h[0],h[2],h[3],v.slice(15)])for(let A=2;A<P.length;A+=3){const G=P[A],j=a()*.18+.055,_=G.clone().addScaledVector(y,(a()-.5)*.3).addScaledVector(x,.045+a()*.105).addScaledVector(g,j);m(G,_,.005,.0018);for(let I=0;I<8;I++){const E=I*2.4+A,T=y.clone().multiplyScalar(Math.cos(E)).addScaledVector(x,.4+.65*Math.sin(E)).addScaledVector(g,a()-.9),L=new me(.042,.087,.027).lerp(new me(.145,.182,.044),a()**3);k(G.clone().lerp(_,.16+.12*I),T,.078+.046*a(),1.24,L)}}const z=(P,A,G,j)=>{const _=s(P,1.45,A);for(let I=0;I<212;I++){const E=.5+.5*Math.cos(I*2.39996),T=a()*Math.PI*1.26-.63*Math.PI,L=1.36*E-.36,q=Math.sqrt(1-L*L),W=y.clone().multiplyScalar(q*Math.sin(T)).addScaledVector(x,q*Math.cos(T)).addScaledVector(g,.85*L),C=_.clone().addScaledVector(W,G*.87),F=_.clone().addScaledVector(W,G*(.96+.12*a())).addScaledVector(g,.015+a()*.032);m(C,F,.003,.0016);const B=j&&a()<.29?new me(.32,.35,.076):new me(.059,.126,.038);for(let N=0;N<5;N++){const H=2.4*N+I,X=W.clone().multiplyScalar(.6).addScaledVector(g,.24+a()*.56).addScaledVector(x,.85*Math.cos(H)).addScaledVector(y,.85*Math.sin(H)),ht=B.clone().multiplyScalar((.54+a()*.82)*(.82+.38*E));k(C.clone().lerp(F,.32+.17*N),X,.071+a()*.043,1.08,ht)}}};z(28.05,.45,.395,!0),z(29.85,.45,.395,!1);const S=new uo;S.setAttribute("position",new G0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),S.setAttribute("uv",new G0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),S.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),S.computeVertexNormals();const u=new Ki(S,o.leaves,l.length);l.forEach((P,A)=>{u.setMatrixAt(A,P),u.setColorAt(A,p[A])});const M=new r0(d.build(),o.bark);M.name="elena-grille-cane",u.name="elena-grille-leaves";for(const P of[M,u])P.castShadow=P.receiveShadow=!0,t.add(P)}const Uf=new Set(xn.map(t=>t.id)),Of=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),Ue=(t,o,e)=>[t,o,e],t0=(t,o,e)=>new rt(t,o,e);function Hf(){const t=Ne({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Gs(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function qs(t,o){return Vo(t)>0===o?t:[...t].reverse()}function Yf(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],r=t[(e+1)%t.length],s=t[(e+2)%t.length],a=(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0]);if(Math.abs(a)<1e-4)continue;const d=a>0?1:-1;if(o===0)o=d;else if(o!==d)return!1}return o!==0}function Ns(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,_t(e,n));return Number.isFinite(o)?o:-1}function Ft(t,o,e,n,r,s,a,d,l,p=d){if(s<=1e-4||a<=1e-4||l<=d)return;const g=-r,m=n,i=s*.5,c=a*.5,f=(z,S)=>[o+n*z+g*S,e+r*z+m*S],v=f(-i,-c),h=f(i,-c),w=f(i,c),x=f(-i,c),y=d-p,k=(z,S)=>t.quad(Ue(z[0],d,z[1]),Ue(S[0],d,S[1]),Ue(S[0],l,S[1]),Ue(z[0],l,z[1]),0,y);k(h,v),k(w,h),k(x,w),k(v,x),t.quad(Ue(v[0],l,v[1]),Ue(x[0],l,x[1]),Ue(w[0],l,w[1]),Ue(h[0],l,h[1])),t.quad(Ue(h[0],d,h[1]),Ue(w[0],d,w[1]),Ue(x[0],d,x[1]),Ue(v[0],d,v[1]))}function _0(t,o,e,n,r,s,a=r,d=s,l=Math.min(r,a),p=t,g=t){const m=e[0]-o[0],i=e[1]-o[1],c=Math.hypot(m,i);if(c<.01||s<=r||d<=a)return;const f=m/c,h=-(i/c)*n*.5,w=f*n*.5,x=[o[0]-h,o[1]-w],y=[o[0]+h,o[1]+w],k=[e[0]-h,e[1]-w],z=[e[0]+h,e[1]+w],S=r-l,u=a-l;p.quadUV(Ue(k[0],a,k[1]),Ue(x[0],r,x[1]),Ue(x[0],s,x[1]),Ue(k[0],d,k[1]),[0,u],[c,S],[c,s-l],[0,d-l]),g.quadUV(Ue(y[0],r,y[1]),Ue(z[0],a,z[1]),Ue(z[0],d,z[1]),Ue(y[0],s,y[1]),[0,S],[c,u],[c,d-l],[0,s-l]),t.quadUV(Ue(x[0],r,x[1]),Ue(y[0],r,y[1]),Ue(y[0],s,y[1]),Ue(x[0],s,x[1]),[0,S],[n,S],[n,s-l],[0,s-l]),t.quadUV(Ue(z[0],a,z[1]),Ue(k[0],a,k[1]),Ue(k[0],d,k[1]),Ue(z[0],d,z[1]),[0,u],[n,u],[n,d-l],[0,d-l]),t.quad(Ue(x[0],s,x[1]),Ue(y[0],s,y[1]),Ue(z[0],d,z[1]),Ue(k[0],d,k[1])),t.quad(Ue(k[0],a,k[1]),Ue(z[0],a,z[1]),Ue(y[0],r,y[1]),Ue(x[0],r,x[1]))}function B0(t,o,e,n,r,s=r,a=.08){const d=e[0]-o[0],l=e[1]-o[1],p=Math.hypot(d,l);if(p<.01)return;const g=d/p,m=l/p,i=-m,c=g,f=.02,v=[o[0]-g*f,o[1]-m*f],h=[e[0]+g*f,e[1]+m*f],w=n*.5,x=n*.34,y=a*.42;c1(t,[[Ue(v[0]-i*w,r,v[1]-c*w),Ue(v[0]-i*w,r+y,v[1]-c*w),Ue(v[0]+i*w,r+y,v[1]+c*w),Ue(v[0]+i*w,r,v[1]+c*w)],[Ue(h[0]-i*w,s,h[1]-c*w),Ue(h[0]-i*w,s+y,h[1]-c*w),Ue(h[0]+i*w,s+y,h[1]+c*w),Ue(h[0]+i*w,s,h[1]+c*w)]]),c1(t,[[Ue(v[0]-i*w,r+y,v[1]-c*w),Ue(v[0]-i*x,r+a,v[1]-c*x),Ue(v[0]+i*x,r+a,v[1]+c*x),Ue(v[0]+i*w,r+y,v[1]+c*w)],[Ue(h[0]-i*w,s+y,h[1]-c*w),Ue(h[0]-i*x,s+a,h[1]-c*x),Ue(h[0]+i*x,s+a,h[1]+c*x),Ue(h[0]+i*w,s+y,h[1]+c*w)]])}function Ho(t,o,e,n,r,s=[],a=n){const d=Gs(e),l=Vo(d);if(d.length<3||Math.abs(l)<.1||r<=n)return;const p=l>0?d:[...d].reverse(),g=s.map(Gs).filter(c=>c.length>=3&&Math.abs(Vo(c))>.05).map(c=>Vo(c)<0?c:[...c].reverse());o.horizontal(p,r,!0,void 0,g),t.horizontal(p,n,!1,void 0,g);const m=n-a,i=(c,f)=>{const h=Vo(c)>0===f?c:[...c].reverse();for(let w=0;w<h.length;w++){const x=h[w],y=h[(w+1)%h.length];Math.hypot(y[0]-x[0],y[1]-x[1])<1e-4||t.quad(Ue(y[0],n,y[1]),Ue(x[0],n,x[1]),Ue(x[0],r,x[1]),Ue(y[0],r,y[1]),0,m)}};i(p,!0);for(const c of g)i(c,!1)}function Xf(t,o,e,n,r=[]){const s=Gs(e);if(s.length<3||Math.abs(Vo(s))<.25)return;const a=qs(s,!0),d=r.map(Gs).filter(l=>l.length>=3&&Math.abs(Vo(l))>.1).map(l=>qs(l,!1));for(let l=0;l<a.length;l++){const p=a[l],g=a[(l+1)%a.length],m=g[0]-p[0],i=g[1]-p[1],c=Math.hypot(m,i);if(c<.1)continue;const f=i/c,v=-m/c,h=(p[0]+g[0])*.5+f*.06,w=(p[1]+g[1])*.5+v*.06;Ft(o,h,w,m/c,i/c,c+.16,.24,n-.06,n+.14)}if(d.length===0&&Yf(a)){const[l,p]=Ma(a),g=n+.12,m=n+.72,i=a.map(([f,v])=>[kt(f,l,.34),kt(v,p,.34)]),c=a.map(([f,v])=>{const h=f-l,w=v-p,x=Math.hypot(h,w)||1;return[f+h/x*.14,v+w/x*.14]});for(let f=0;f<a.length;f++){const v=(f+1)%a.length;t.quad(Ue(c[v][0],g,c[v][1]),Ue(c[f][0],g,c[f][1]),Ue(i[f][0],m,i[f][1]),Ue(i[v][0],m,i[v][1]))}t.horizontal(i,m,!0)}else Ho(t,t,a,n+.02,n+.24,d)}function o2(t,o,e,n,r,s,a,d,l,p,g,m=!0){const i=o(t.base.glass),c=o(t.base.timberDark),f=o(t.plaster);Ft(i,e+a*.02,n+d*.02,r,s,p,.04,l+.04,l+g-.04),Ft(c,e+a*.032,n+d*.032,r,s,p+.06,.05,l,l+.05),Ft(c,e+a*.032,n+d*.032,r,s,p+.06,.05,l+g-.05,l+g);for(const v of[-.5,0,.5])Ft(c,e+r*(v*p)+a*.035,n+s*(v*p)+d*.035,r,s,.045,.05,l+.04,l+g-.04);if(Ft(f,e+a*.055,n+d*.055,r,s,p+.14,.11,l-.05,l+.01),m){const v=p*.44;for(const h of[-1,1]){const w=h*(p*.5+v*.5+.03);Ft(c,e+r*w+a*.04,n+s*w+d*.04,r,s,v,.04,l+.02,l+g-.02)}}}function xa(t,o,e,n,r,s,a,d,l,p,g,m,i=.035){Ft(e(t),n+d*(i*.5),r+l*(i*.5),s,a,g+.05,i,p-m*.5-.025,p+m*.5+.025),Ft(e(o),n+d*(i+.012),r+l*(i+.012),s,a,g,.024,p-m*.5,p+m*.5)}function ko(t,o,e,n,r,s,a=r,d=s){const l=e[0]-o[0],p=e[1]-o[1],g=Math.hypot(l,p);if(g<.16)return;const m=s-.08,i=d-.08;if(m<=r+.05||i<=a+.05)return;const c=Math.min(.06,g*.15),f=l/g,v=p/g,h=[o[0]+f*c,o[1]+v*c],w=[e[0]-f*c,e[1]-v*c],x=Math.max(.02,n-.22);_0(t,h,w,x,r,m,a,i)}function s2(t,o){const e=Gs(t),n=Math.abs(Vo(e));if(e.length<3||n<1)return null;const r=qs(e,!0),s=r.length,a=[];for(let l=0;l<s;l++){const p=r[(l-1+s)%s],g=r[l],m=r[(l+1)%s],i=g[0]-p[0],c=g[1]-p[1],f=Math.hypot(i,c),v=m[0]-g[0],h=m[1]-g[1],w=Math.hypot(v,h);if(f<1e-4||w<1e-4)return null;const x=-c/f,y=i/f,k=-h/w,z=v/w,S=x+k,u=y+z,M=Math.hypot(S,u);if(M<.001)a.push([g[0]+x*o,g[1]+y*o]);else{const P=S/M,A=u/M,G=P*x+A*y,j=bo(o/Math.max(.35,G),o*.5,o*2.4);a.push([g[0]+P*j,g[1]+A*j])}}if(Vo(a)<Math.max(.25,n*.2))return null;for(const l of a)if(!C0(l[0],l[1],r))return null;return a}function ba(t,o,e,n,r=.14){const s=n-.08;if(s<=e+.1)return;const a=s2(o,r)??s2(o,r*.65);if(a){Ho(t,t,a,e,s);return}const d=qs(Gs(o),!0);for(let l=0;l<d.length;l++){const p=d[l],g=d[(l+1)%d.length],m=g[0]-p[0],i=g[1]-p[1],c=Math.hypot(m,i);if(c<.6)continue;const f=-i/c,v=m/c,h=m/c,w=i/c,x=[p[0]+h*.2+f*r,p[1]+w*.2+v*r],y=[g[0]-h*.2+f*r,g[1]-w*.2+v*r];C0((x[0]+y[0])*.5,(x[1]+y[1])*.5,d)&&_0(t,x,y,.04,e,s)}}function Zf(t,o,e,n,r,s,a,d){const l=Math.hypot(n,r)||1,p=n/l,m=r/l,i=-p,c=a*.5,f=d*.5,v=Ue(o-m*c,s-f,e-i*c),h=Ue(o+m*c,s-f,e+i*c),w=Ue(o+m*c,s+f,e+i*c),x=Ue(o-m*c,s+f,e-i*c);t.quadUV(v,h,w,x,[0,0],[1,0],[1,1],[0,1])}function Bn(t,o,e,n,r,s,a,d,l,p,g=.024,m,i=.025){const c=Math.hypot(s,a)||1,f=s/c,v=a/c,h=v,w=-f;if(m){const x=Math.max(.014,g-.004);Ft(o(m),n+f*(x*.5+.002),r+v*(x*.5+.002),h,w,l+i*2,x,d-p*.5-i,d+p*.5+i)}Zf(o(t.sign(e)),n+f*g,r+v*g,f,v,d,l,p)}function Kf(t,o,e,n,r,s,a){const d=Math.hypot(r,s)||1,l=r/d,p=s/d,g=-p,m=l,i=o(t.base.ironBlack),c=o(t.base.timberDark),f=1.65;for(const v of[-.72,.72]){const h=e+g*v,w=n+m*v;Ft(i,h+l*.2,w+p*.2,g,m,.055,.06,a-.06,a+.44),Ft(i,h-l*.22,w-p*.22,g,m,.055,.06,a-.06,a+.44),Ft(i,h-l*.01,w-p*.01,g,m,.05,.48,a+.41,a+.46),Ft(i,h+l*.02,w+p*.02,g,m,.045,.42,a+.61,a+.65),Ft(i,h+l*.2,w+p*.2,g,m,.045,.045,a+.44,a+.63),Zt(i,t0(h-l*.22,a+.42,w-p*.22),t0(h-l*.31,a+.86,w-p*.31),.022,.018,6)}Ft(i,e,n,g,m,f-.16,.04,a+.38,a+.42);for(const v of[.18,.06,-.06,-.18])Ft(c,e+l*v,n+p*v,g,m,f,.085,a+.44,a+.475);for(const[v,h]of[[-.24,.56],[-.27,.69],[-.3,.82]])Ft(c,e+l*v,n+p*v,g,m,f,.045,a+h-.04,a+h+.04)}function n2(t,o,e,n,r,s,a=1.36,d=1.02,l=1.32){const p=o(t.greyBin),g=o(t.base.ironBlack),m=o(t.base.steel),i=_t(e,n),c=-s,f=r,v=.1;for(const x of[-a*.38,a*.38])for(const y of[-d*.36,d*.36]){const k=e+r*x+c*y,z=n+s*x+f*y;Ft(g,k,z,r,s,.18,.08,i-.01,i+v*2)}const h=i+v*1.8,w=i+l-.14;Ft(p,e,n,r,s,a,d,h,w,i),Ft(p,e,n,r,s,a+.08,d+.08,w-.08,w+.02,i);for(const x of[-a*.28,0,a*.28])Ft(p,e+r*x,n+s*x,r,s,.06,d+.05,h+.08,w-.08,i);Ft(g,e,n,r,s,a+.04,d+.04,w+.02,w+.12),Ft(g,e,n,r,s,a-.08,d-.14,w+.12,i+l);for(const x of[-1,1])Ft(m,e+r*(x*(a*.5+.05)),n+s*(x*(a*.5+.05)),r,s,.08,.08,w-.24,w-.16)}function Jf(t,o,e,n,r,s,a,d,l,p,g){const m=o(t.plaster),i=o(t.base.glass),c=o(t.base.timberDark),f=o(t.base.ironGreen),v=p*.5,h=l+g-v,w=10;for(let y=0;y<w;y++){const k=-v+p*y/w,z=-v+p*(y+1)/w,S=(k+z)*.5,u=Math.sqrt(Math.max(0,v*v-S*S)),M=z-k+.004;Ft(i,e+r*S+a*.02,n+s*S+d*.02,r,s,M,.04,l+.03,h+u);const P=v+.07,A=Math.sqrt(Math.max(0,P*P-S*S));Ft(m,e+r*S+a*.04,n+s*S+d*.04,r,s,M+.01,.06,h+u,h+A)}Ft(m,e+a*.06,n+d*.06,r,s,p+.2,.12,l-.07,l+.02);for(const y of[-1,1])Ft(c,e+r*(y*(v+.02))+a*.03,n+s*(y*(v+.02))+d*.03,r,s,.05,.05,l,h);const x=.065;for(const y of[-.72,-.36,0,.36,.72]){const k=y*v,z=h+Math.sqrt(Math.max(0,v*v-k*k))-.02;Zt(f,t0(e+r*k+a*x,l+.01,n+s*k+d*x),t0(e+r*k+a*x,z,n+s*k+d*x),.012,.012,6)}for(const y of[l+.35,h])Zt(f,t0(e-r*v+a*x,y,n-s*v+d*x),t0(e+r*v+a*x,y,n+s*v+d*x),.012,.012,6)}function Ca(t,o,e,n,r,s,a,d,l,p,g,m=.22){const i=o(t.plaster),c=o(t.base.glass),f=o(t.base.ironBlack),v=o(t.base.timberDark),h=p*.5,w=Math.min(h,g*m),x=l+g-w,y=10;for(let k=0;k<y;k++){const z=-h+p*k/y,S=-h+p*(k+1)/y,u=(z+S)*.5,M=S-z+.004,P=u/h,A=x+w*Math.sqrt(Math.max(0,1-P*P));Ft(f,e+r*u+a*.018,n+s*u+d*.018,r,s,M,.036,l+.02,A),Ft(c,e+r*u+a*.032,n+s*u+d*.032,r,s,M,.022,l+.05,A-.03);const G=h+.08,j=u/G,_=x+(w+.08)*Math.sqrt(Math.max(0,1-j*j));Ft(i,e+r*u+a*.048,n+s*u+d*.048,r,s,M+.012,.08,A,_)}for(const k of[-1,1])Ft(i,e+r*(k*(h+.045))+a*.042,n+s*(k*(h+.045))+d*.042,r,s,.09,.075,l,x+.02),Ft(v,e+r*(k*(h-.02))+a*.038,n+s*(k*(h-.02))+d*.038,r,s,.036,.035,l+.03,x);Ft(v,e+a*.04,n+d*.04,r,s,.036,.035,l+.03,l+g-.04),Ft(i,e+a*.06,n+d*.06,r,s,p+.2,.12,l-.055,l+.015),Ft(f,e+a*.04,n+d*.04,r,s,p+.14,.04,l-.075,l-.055)}function Qf(t,o){const e=N2(),n=o(t.plaster),r=o(t.base.soil),[s,a]=e.s,d=e.wall*.5,l=e.o[0]-d,p=e.o[1]+d,g=(l+p)*.5,m=(i,c,f,v,h)=>{const w=P0(i[0],i[1]),x=P0(c[0],c[1]),y=_t(w[0],w[1]),k=_t(x[0],x[1]);_0(f,w,x,v,y-.3,y+h,k-.3,k+h)};m([s,l],[a,l],n,e.wall,e.height),m([s,p],[a,p],n,e.wall,e.height),m([s+d,l-d],[s+d,p+d],n,e.wall,e.height),m([a-d,l-d],[a-d,p+d],n,e.wall,e.height),m([s+d,g],[a-d,g],r,Math.abs(l-p)-e.wall,e.height-.06)}function tp(t,o,e){const n=o(t.base.ironBlack),r=o(t.base.steel),[s,a]=Yo.wall.points,d=us(Yo.wall.top),l=.26,p=Math.max(1,Math.round(w1/12)),g=(a[0]-s[0])/w1,m=(a[1]-s[1])/w1,i=Array.from({length:p+1},(z,S)=>{const u=S/p,M=kt(s[0],a[0],u),P=kt(s[1],a[1],u),A=l*.5;return{u:u*w1,g:_t(M,P),left:[M+m*A,P-g*A],right:[M-m*A,P+g*A]}}),c=(z,S,u,M,P,A)=>e.quadUV(Ue(z[0],S-.3,z[1]),Ue(M[0],P-.3,M[1]),Ue(M[0],d,M[1]),Ue(z[0],d,z[1]),[u,-.3],[A,-.3],[A,d-P],[u,d-S]);for(let z=0;z<p;z++){const S=i[z],u=i[z+1];c(u.left,u.g,u.u,S.left,S.g,S.u),c(S.right,S.g,S.u,u.right,u.g,u.u)}const f=i[0],v=i[p];c(f.left,f.g,0,f.right,f.g,l),c(v.right,v.g,0,v.left,v.g,l),B0(e,s,a,l+.08,d,d,.09);const h=Math.min(...i.map(z=>z.g))-.3;ko(o(t.plaster),s,a,l,h,d);const w=is.ax,x=is.az,y=-is.cx,k=-is.cz;for(const z of[-2.5,-3.25,-4,-4.75,-5.5]){const[S,u]=co(z,l*.5),P=_t(S,u)+.16,A=.24;Ft(e,S+y*.01,u+k*.01,w,x,A+.07,.03,P-.035,P+A+.035),Ft(n,S+y*.022,u+k*.022,w,x,A,.024,P,P+A);for(const G of[.33,.67])Ft(r,S+y*.034,u+k*.034,w,x,A-.02,.014,P+A*G-.01,P+A*G+.01)}}function ep(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=Yo.gatehouse.ring,[a,d]=Ma(s),l=_t(a,d),p=Ns(s),g=l+Yo.gatehouse.height;Ho(e,e,s,p-.3,g,[],l),ba(n,s,p-.3,g,.14);const m=qs(Gs(s),!0);for(let i=0;i<m.length;i++){const c=m[i],f=m[(i+1)%m.length],v=f[0]-c[0],h=f[1]-c[1],w=Math.hypot(v,h),x=h/w,y=-v/w;Ft(r,(c[0]+f[0])*.5+x*.05,(c[1]+f[1])*.5+y*.05,v/w,h/w,w+.16,.16,g-.14,g-.03),B0(e,c,f,.3,g,g,.1)}for(const i of ds.windows){const c=s[i.face[0]],f=s[i.face[1]],v=f[0]-c[0],h=f[1]-c[1],w=Math.hypot(v,h),x=v/w,y=h/w;let k=h/w,z=-v/w;const S=kt(c[0],f[0],i.along),u=kt(c[1],f[1],i.along);(S-a)*k+(u-d)*z<0&&(k=-k,z=-z),Jf(t,o,S,u,x,y,k,z,l+i.sill,i.width,i.height)}{const i=ds.plaque,c=s[i.face[0]],f=s[i.face[1]],v=f[0]-c[0],h=f[1]-c[1],w=Math.hypot(v,h),x=v/w,y=h/w;let k=h/w,z=-v/w;const S=kt(c[0],f[0],i.along),u=kt(c[1],f[1],i.along);(S-a)*k+(u-d)*z<0&&(k=-k,z=-z),xa(t.base.ceramicWhite,t.base.ceramicBlue,o,S,u,x,y,k,z,l+i.y,i.width,i.height)}for(const i of ds.wings){const c=i.from,f=i.to,v=_t(c[0],c[1]),h=_t(f[0],f[1]);_0(e,c,f,i.thickness,v-.3,v+i.heights[0],h-.3,h+i.heights[1],Math.min(v,h)),B0(e,c,f,i.thickness+.06,v+i.heights[0],h+i.heights[1],.07),ko(n,c,f,i.thickness,v-.3,v+i.heights[0],h-.3,h+i.heights[1])}{const[i,c]=ds.plinth.at,[f,v]=ds.plinth.face,h=Math.hypot(f,v)||1,w=f/h,x=v/h,y=-x,k=w,z=_t(i,c),S=ds.plinth.width,u=ds.plinth.height,M=ds.plinth.depth;Ft(e,i,c,y,k,S,M,z-.3,z+u,z),Ft(n,i,c,y,k,S-.16,M-.16,z-.3,z+u-.06,z),Ft(e,i,c,y,k,S+.08,M+.08,z+u,z+u+.06,z),Bn(t,o,"picasso",i+w*(M*.5),c+x*(M*.5),w,x,z+u-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const i=ds.pillar,[c,f]=[-111.8,-64.1],[v,h]=i.face,w=Math.hypot(v,h)||1,x=v/w,y=h/w,k=-y,z=x,S=_t(c,f)+.22,u=.38,M=1.55;Ft(n,c,f,k,z,u,u,S-.5,S+M,S),Ft(n,c,f,k,z,u+.07,u+.07,S+M,S+M+.055,S);const P=c+x*(u*.5),A=f+y*(u*.5);xa(t.base.ironBlack,t.base.ceramicWhite,o,P,A,k,z,x,y,S+M*.68,u*.72,.22,.018),xa(t.base.ceramicWhite,t.disabledBlue,o,P,A,k,z,x,y,S+M*.48,u*.66,.13,.018)}{const i=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let j=0;j+1<i.length;j++){const _=i[j],I=i[j+1],E=_t(_[0],_[1]),T=_t(I[0],I[1]),L=E+2.05,q=T+2.05;_0(e,_,I,.26,E-.35,L,T-.35,q,Math.min(E,T)),B0(e,_,I,.32,L,q,.07),ko(n,_,I,.26,E-.35,L,T-.35,q)}const c=ds.juanGrisMouth,[f,v]=c.plaque.face,h=-v,w=f,[x,y]=c.plaque.at,k=_t(x,y);Bn(t,o,"juangris",x+f*.13,y+v*.13,f,v,k+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[z,S]=c.planter.at,u=_t(z,S);Ft(e,z,S,h,w,c.planter.width,c.planter.depth,u-.25,u+c.planter.height,u),Ft(o(t.base.soil),z,S,h,w,c.planter.width-.14,c.planter.depth-.14,u+c.planter.height-.04,u+c.planter.height+.02);const[M,P]=c.cctv.at,A=_t(M,P),G=o(t.base.steel);Zt(G,t0(M,A-.2,P),t0(M,A+c.cctv.poleHeight+.6,P),.025,.022,8),Ft(o(t.base.painted),M+f*.1,P+v*.1,h,w,.14,.16,A+c.cctv.poleHeight+.48,A+c.cctv.poleHeight+.6)}{const i=o(t.base.ironBlack),c=o(t.base.glass),f=[-108.34,-73.47],v=.918,h=-.397,w=-.397,x=-.918,y=-w,k=-x,z=(X,ht)=>[f[0]+v*X+w*ht,f[1]+h*X+x*ht],S=z(4,4.4),u=z(30.5,4.4),M=_t(S[0],S[1]),P=_t(u[0],u[1]);_0(e,S,u,.26,M-.7,M+1.25,P-.7,P+1.25,Math.min(M,P)),B0(e,S,u,.32,M+1.25,P+1.25,.06),ko(n,S,u,.26,M-.7,M+1.25,P-.7,P+1.25);const A=z(17.5,11.05),G=_t(A[0],A[1]),j=24,_=8.5,I=7.4;Ft(e,A[0],A[1],v,h,j,_,G-1,G+I,G),Ft(n,A[0],A[1],v,h,j-.32,_-.32,G-1,G+I-.1,G);const E=z(17.5-j*.5,6.8),T=z(17.5+j*.5,6.8),L=z(17.5-j*.5,15.3),q=z(17.5+j*.5,15.3),W=G+I+.42;for(const[X,ht]of[[E,T],[T,q],[q,L],[L,E]])_0(e,X,ht,.3,G+I-.05,W),B0(e,X,ht,.38,W,W,.07);const C=z(25.2,11.4),F=I+1.35;Ft(e,C[0],C[1],v,h,7.2,7.6,G+I-.2,G+F,G),Ft(e,C[0],C[1],v,h,7.46,7.86,G+F,G+F+.08,G);const V=z(22.6,6.8),B=_t(V[0],V[1]);Ft(i,V[0]+y*.03,V[1]+k*.03,v,h,2.35,.08,B-.05,B+2.55),Ft(e,V[0]+y*.08,V[1]+k*.08,v,h,2.65,.14,B+2.55,B+2.75),Ft(i,V[0]+y*.03,V[1]+k*.03,v,h,1.85,.08,B+3.45,B+5.75),Ft(c,V[0]+y*.05,V[1]+k*.05,v,h,1.68,.04,B+3.5,B+5.68),Ft(e,V[0]+y*.34,V[1]+k*.34,v,h,2.25,.68,B+3.28,B+3.45);const N=[V[0]-v*1.05+y*.62,V[1]-h*1.05+k*.62],H=[V[0]+v*1.05+y*.62,V[1]+h*1.05+k*.62];Zt(i,t0(N[0],B+4.42,N[1]),t0(H[0],B+4.42,H[1]),.022,.022,6);for(let X=0;X<=6;X++){const ht=X/6,yt=kt(N[0],H[0],ht),jt=kt(N[1],H[1],ht);Zt(i,t0(yt,B+3.45,jt),t0(yt,B+4.42,jt),.012,.012,5)}for(const X of[10.5,16.5]){const ht=z(X,6.8);Ca(t,o,ht[0],ht[1],v,h,y,k,G+4.15,1.25,1.35,.16)}}}function op(t,o,e){const n=o(t.plaster),r=o(t.binDado),s=o(t.concrete),a=o(t.base.timberGreen),d=o(t.base.ironGreen),l=o(t.base.ironBlack),p=o(t.base.steel),g=o(t.base.lifeRing),m=o(t.base.glass),i=o(t.base.painted),c=xo.binYard,f=c.front[0],v=c.front[1],h=c.northEnd[1],w=c.southEnd[1],x=c.roadFace[0],y=c.roadFace[1],k=_t((f[0]+v[0])*.5,(f[1]+v[1])*.5),z=k+2.65,S=c.thickness;Ho(s,s,[f,v,h,x,y],k-.3,k+.02,[],k);{const[P,A]=co(-11,-1.6),[G,j]=co(-3,-1.6);_0(l,[P,A],[G,j],.12,k-.02,k+.03)}const M=(P,A,G)=>{const j=Math.hypot(A[0]-P[0],A[1]-P[1])||1;return[P[0]+(A[0]-P[0])*G/j,P[1]+(A[1]-P[1])*G/j]};{const P=Math.hypot(v[0]-f[0],v[1]-f[1]),A=(v[0]-f[0])/P,G=(v[1]-f[1])/P,j=G,_=-A,I=c.doorway.at-c.doorway.width*.5,E=c.doorway.at+c.doorway.width*.5,T=k+c.doorway.height,L=M(f,v,I),q=M(f,v,E);_0(e,f,L,S,k-.3,z,k-.3,z,k,e,r),_0(e,q,v,S,k-.3,z,k-.3,z,k,e,r),_0(e,L,q,S,T,z,T,z,k,e,r),B0(e,f,v,S+.06,z,z,.07),ko(n,f,L,S,k-.3,z),ko(n,q,v,S,k-.3,z),ko(n,L,q,S,T,z);const W=M(f,v,c.doorway.at);Ft(l,W[0],W[1],A,G,c.doorway.width,.08,k-.05,T);for(const F of[-1,1]){const V=F*(c.doorway.width*.25);Ft(a,W[0]+A*V+j*.03,W[1]+G*V+_*.03,A,G,c.doorway.width*.48,.05,k+.02,T-.02),Ft(p,W[0]+A*(F*.08)+j*.065,W[1]+G*(F*.08)+_*.065,A,G,.025,.035,k+.95,k+1.15)}const C=(F,V)=>{const[B,N]=M(f,v,F);return[B+j*(S*.5),N+_*(S*.5),k+V]};{const[F,V,B]=C(5.5,1.93);Bn(t,o,"rubbish",F,V,j,_,B,.72,.92,.026,t.base.steel,.018)}{const[F,V,B]=C(7.6,1.69);Bn(t,o,"moto-p",F,V,j,_,B,.54,.54,.022,t.base.ceramicWhite,.008)}{const[F,V,B]=C(8.9,1.28);Ft(g,F+j*.09,V+_*.09,A,G,.37,.18,B-.38,B+.38),Ft(m,F+j*.185,V+_*.185,A,G,.16,.02,B+.04,B+.24);const[N,H,X]=C(8.95,2.06);Bn(t,o,"extintor",N,H,j,_,X,.26,.34,.022,t.base.ceramicWhite,.008)}for(const F of[6.3,7.35,8.4]){const[V,B]=M(f,v,F),N=_t(V,B),H=.76,X=.16,ht=V+j*(S*.5),yt=B+_*(S*.5);Ft(l,ht+j*.009,yt+_*.009,A,G,H,.02,N+.005,N+X),Ft(e,ht+j*.02,yt+_*.02,A,G,H+.16,.032,N+X,N+X+.04);for(const jt of[-1,1])Ft(e,ht+A*(jt*(H*.5+.045))+j*.02,yt+G*(jt*(H*.5+.045))+_*.02,A,G,.09,.032,N-.02,N+X+.04)}{const[F,V,B]=C(3.24,1.97);Ft(i,F+j*.06,V+_*.06,A,G,.3,.12,B-.23,B+.23),Ft(g,F+j*.115,V+_*.115,A,G,.2,.02,B-.15,B+.15)}{const[F,V]=M(f,v,9.1);Ft(e,F+j*(S*.5+.25),V+_*(S*.5+.25),A,G,1,.5,k-.25,k+.45,k),Ft(o(t.base.soil),F+j*(S*.5+.25),V+_*(S*.5+.25),A,G,.86,.36,k+.41,k+.46)}}{const P=Math.min(_t(v[0],v[1]),_t(h[0],h[1]));_0(e,v,h,S,P-.3,z,P-.3,z,k,e,r),B0(e,v,h,S+.06,z,z,.07),ko(n,v,h,S,P-.3,z)}{const P=_t(f[0],f[1]),A=_t(w[0],w[1]);_0(e,f,w,S,P-.3,z,A-.3,z,k,r,e),B0(e,f,w,S+.06,z,z,.07),ko(n,f,w,S,P-.3,z,A-.3,z)}{const P=x[0]-h[0],A=x[1]-h[1],G=Math.hypot(P,A),j=P/G,_=A/G,I=-_,E=j,T=[h[0]+I*.16,h[1]+E*.16],L=[x[0]+I*.16,x[1]+E*.16];_0(r,T,L,.06,k-.05,Math.min(z,us(Yo.wall.top)),k-.05,Math.min(z,us(Yo.wall.top)),k,r,r);const[q,W]=co(-.75,-.2);xa(t.base.ironBlack,t.base.ceramicWhite,o,q,W,j,_,I,E,k+1.45,.7,.68)}{const P=Math.hypot(y[0]-x[0],y[1]-x[1]),A=(y[0]-x[0])/P,G=(y[1]-x[1])/P,j=G,_=-A,I=Math.min(_t(x[0],x[1]),_t(y[0],y[1])),E=c.streetDoor,T=Math.max(.02,E.at-E.width*.5),L=Math.min(P-.02,E.at+E.width*.5),q=M(x,y,T),W=M(x,y,L),C=I+E.height;T>.05&&(_0(e,x,q,S,I-.3,z,I-.3,z,k,e,r),ko(n,x,q,S,I-.3,z)),P-L>.05&&(_0(e,W,y,S,I-.3,z,I-.3,z,k,e,r),ko(n,W,y,S,I-.3,z)),_0(e,q,W,S,C,z,C,z,k,e,r),B0(e,x,y,S+.06,z,z,.07),ko(n,q,W,S,C,z);const F=M(x,y,E.at);Ft(l,F[0],F[1],A,G,E.width,.08,I-.05,C),Ft(a,F[0]+j*(S*.5+.04),F[1]+_*(S*.5+.04),A,G,E.width+.1,.06,I+.02,C+.02);for(let H=-3;H<=3;H++){const X=H*(E.width/7);Ft(d,F[0]+A*X+j*(S*.5+.075),F[1]+G*X+_*(S*.5+.075),A,G,.03,.018,I+.04,C)}const V=[x[0]-A*1.65+j*(S*.5+.09),x[1]-G*1.65+_*(S*.5+.09)],B=[y[0]-A*.35+j*(S*.5+.09),y[1]-G*.35+_*(S*.5+.09)];_0(l,V,B,.14,C+.02,C+.14);for(const H of[-.52,.52])Ft(p,F[0]+A*H+j*(S*.5+.08),F[1]+G*H+_*(S*.5+.08),A,G,.09,.08,C-.04,C+.09);const N=M(x,y,1.9);Ft(i,N[0]+j*(S*.5+.04),N[1]+_*(S*.5+.04),A,G,.14,.08,I+1.15,I+1.38),Ft(l,N[0]+j*(S*.5+.07),N[1]+_*(S*.5+.07),A,G,.16,.14,I+2.38,I+2.52)}{const P=f,A=[-41.6,30.35],G=_t(P[0],P[1]),j=_t(A[0],A[1]),_=2.05,I=1.55;_0(e,P,A,.24,G-.3,G+_,j-.3,j+I,Math.min(G,j)),B0(e,P,A,.3,G+_,j+I,.07),ko(n,P,A,.24,G-.3,G+_,j-.3,j+I);const E=A[0]-P[0],T=A[1]-P[1],L=Math.hypot(E,T),q=E/L,W=T/L,C=-W,F=q,V=o(t.base.pot),B=o(t.base.soil),N=o(t.leaf);N.seed=.65;for(let H=0;H<5;H++){const X=.14+H*.18,ht=kt(P[0],A[0],X)+C*.2,yt=kt(P[1],A[1],X)+F*.2,Pt=_t(ht,yt)+1.05+H%2*.26;Ft(V,ht,yt,q,W,.2,.16,Pt-.16,Pt-.04),Ft(V,ht,yt,q,W,.26,.2,Pt-.04,Pt+.06),Ft(B,ht,yt,q,W,.21,.15,Pt+.04,Pt+.08),Ft(N,ht+C*.02,yt+F*.02,q,W,.24,.18,Pt+.07,Pt+.24)}}}function sp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.maroonMetal),a=o(t.base.ironBlack),d=o(t.base.ironGreen),l=o(t.greyBin),p=o(t.base.steel),g=o(t.base.timberDark),m=o(t.base.timberBench),i=o(t.base.painted),c=xo.recess.points,f=us(xo.recess.top);for(let v=0;v+1<c.length;v++){const h=c[v],w=c[v+1],x=_t(h[0],h[1]),y=_t(w[0],w[1]);_0(e,h,w,xo.recess.thickness,x-.3,f,y-.3,f,Math.min(x,y)),B0(e,h,w,xo.recess.thickness+.06,f,f,.07)}{const v=c[0],h=c[1],w=h[0]-v[0],x=h[1]-v[1],y=Math.hypot(w,x),k=w/y,z=x/y,S=z,u=-k,M=[v[0]+k*.65+S*.34,v[1]+z*.65+u*.34],P=[h[0]-k*.75+S*.34,h[1]-z*.75+u*.34],A=_t(M[0],M[1])+.12,G=_t(P[0],P[1])+.12,j=.44;_0(e,M,P,.42,A-.3,A+j,G-.3,G+j,Math.min(A,G)),B0(e,M,P,.5,A+j,G+j,.07),ko(n,M,P,.42,A-.3,A+j,G-.3,G+j);for(const _ of[.16,.22]){const I=v[0]+k*.155+S*_,E=v[1]+z*.155+u*_;Zt(i,t0(I,A-.1,E),t0(I,f-.04,E),.02,.02,8)}}{const v=xo.buildings[0],h=v.ring,w=us(v.top),x=Ns(h),[y,k]=Ma(h),z=_t(y,k)+.12;Ho(n,n,h,x-.3,w,[],z);const S=qs(Gs(h),!0),u=S.map(([X,ht])=>{const yt=X-y,jt=ht-k,Pt=Math.hypot(yt,jt)||1;return[X+yt/Pt*.18,ht+jt/Pt*.18]}),M=S.map(([X,ht])=>[kt(X,y,.32),kt(ht,k,.32)]);Ho(r,r,u,w-.06,w+.05);for(let X=0;X<u.length;X++){const ht=(X+1)%u.length;r.quad(Ue(u[ht][0],w+.05,u[ht][1]),Ue(u[X][0],w+.05,u[X][1]),Ue(M[X][0],w+.24,M[X][1]),Ue(M[ht][0],w+.24,M[ht][1]))}r.horizontal(M,w+.24,!0);const P=h[3],A=h[2],G=A[0]-P[0],j=A[1]-P[1],_=Math.hypot(G,j),I=G/_,E=j/_,T=E,L=-I,q=Math.min(_t(P[0],P[1]),_t(A[0],A[1]))+.12,W=(X,ht,yt,jt)=>{const Pt=P[0]+I*X,It=P[1]+E*X,Ot=Math.min(q+yt,w-.16);Ft(a,Pt+T*.02,It+L*.02,I,E,ht+.08,.05,q,Ot+.04,q),Ft(s,Pt+T*.036,It+L*.036,I,E,ht,.04,q+.02,Ot,q),jt&&Ft(a,Pt+T*.058,It+L*.058,I,E,.03,.02,q+.02,Ot),xa(t.base.ironBlack,t.yellowBin,o,Pt+I*(ht*.26)+T*.055,It+E*(ht*.26)+L*.055,I,E,T,L,(q+Ot)*.56,.18,.22,.018)};W(1.42,1.78,2.04,!0),W(3.38,.94,1.88,!1);const C=h[0],F=h[1],V=1.15,B=8,N=[.06,.35,.65,.94],H=[];for(const X of N){const ht=[kt(P[0],A[0],X),kt(P[1],A[1],X)],yt=[kt(C[0],F[0],X),kt(C[1],F[1],X)],jt=[];for(let Pt=0;Pt<=B;Pt++){const It=Pt/B,Ot=w+.1+Math.sin(It*Math.PI)*V;jt.push(t0(kt(ht[0],yt[0],It),Ot,kt(ht[1],yt[1],It)))}H.push(jt);for(let Pt=0;Pt<B;Pt++)Zt(d,jt[Pt],jt[Pt+1],.018,.018,6)}for(let X=1;X<B;X++)for(let ht=0;ht+1<H.length;ht++)Zt(d,H[ht][X],H[ht+1][X],.01,.01,5)}{const[v,h]=xo.serviceGate.points,w=Math.min(_t(v[0],v[1]),_t(h[0],h[1]))+.12,x=w+xo.serviceGate.height,y=h[0]-v[0],k=h[1]-v[1],z=Math.hypot(y,k),S=y/z,u=k/z,M=u,P=-S,A=(v[0]+h[0])*.5,G=(v[1]+h[1])*.5;Ft(l,A,G,S,u,z,.08,w-.2,x),Ft(a,A+M*.045,G+P*.045,S,u,.035,.025,w,x),Ft(p,A+M*.045,G+P*.045,S,u,z+.06,.03,x-.05,x+.02)}{const v=xo.buildings[1],h=v.ring,w=us(v.top),x=Ns(h),[y,k]=Ma(h),z=_t(y,k)+.12;Ho(n,n,h,x-.3,w,[],z);const S=qs(Gs(h),!0);for(let q=0;q<S.length;q++)B0(n,S[q],S[(q+1)%S.length],.24,w,w,.06);const u=h[3],M=h[2],P=M[0]-u[0],A=M[1]-u[1],G=Math.hypot(P,A),j=P/G,_=A/G,I=_,E=-j,T=(u[0]+M[0])*.5,L=(u[1]+M[1])*.5;Ft(a,T+I*.02,L+E*.02,j,_,.86,.04,z+.4,w-.25),Ft(l,T+I*.036,L+E*.036,j,_,.78,.03,z+.44,w-.29)}{const[v,h]=xo.slattedGate.points,w=_t(v[0],v[1]),x=_t(h[0],h[1]),y=xo.slattedGate.height,k=h[0]-v[0],z=h[1]-v[1],S=Math.hypot(k,z),u=k/S,M=z/S,P=M,A=-u;_0(g,v,h,.08,w-.3,w+y,x-.3,x+y);const G=4;for(let _=0;_<=G;_++){const I=_/G,E=kt(v[0],h[0],I),T=kt(v[1],h[1],I),L=kt(w,x,I);Ft(a,E,T,u,M,.09,.14,L-.3,L+y+.04)}const j=15;for(let _=0;_<j;_++){const I=.12+_/j*(y-.2),E=[v[0]+P*.055,v[1]+A*.055],T=[h[0]+P*.055,h[1]+A*.055];_0(m,E,T,.03,w+I,w+I+.09,x+I,x+I+.09)}}}function np(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.sandstone),d=o(t.concrete),l=o(t.base.ironBlack),p=o(t.base.ironGreen),g=o(t.base.steel),m=o(t.base.glass),i=o(t.base.timberDark),c=o(t.breezeBlock),f=Hi.buildings,v=z=>f.find(S=>S.id===z),h=xo.hotelWing.ring,w=us(xo.hotelWing.top),x=Ns(h);Ho(e,r,h,x-.35,w,[],x),ba(n,h,x-.35,w,.14);{const z=h[2],S=h[1],u=S[0]-z[0],M=S[1]-z[1],P=Math.hypot(u,M),A=u/P,G=M/P,j=-G,_=A;Ft(s,(z[0]+S[0])*.5+j*.08,(z[1]+S[1])*.5+_*.08,A,G,P+.2,.24,w-.14,w+.08);{const L=[z[0]+A*6+j*.14,z[1]+G*6+_*.14],q=[z[0]+A*27+j*.14,z[1]+G*27+_*.14],W=_t(L[0],L[1]),C=_t(q[0],q[1]);_0(a,L,q,.26,W-.3,W+.72,C-.3,C+.72,Math.min(W,C)),B0(d,L,q,.32,W+.72,C+.72,.05)}const I=Tc.features.find(L=>L.id==="picasso-stone-plinth");if(I){const[L,q]=I.points,W=_t(L[0],L[1]),C=_t(q[0],q[1]);_0(a,L,q,.24,W-.3,W+I.height,C-.3,C+I.height,Math.min(W,C)),B0(d,L,q,.3,W+I.height,C+I.height,.05)}{const L=Tc.ramp.ring,q=Ns(L),W=q+Tc.ramp.rise,C=L[0],F=L[1],V=L[3],B=4;for(let X=0;X<B;X++){const ht=X/B,yt=(X+1)/B,jt=kt(q+.16,W,yt),Pt=[kt(C[0],F[0],ht),kt(C[1],F[1],ht)],It=[kt(C[0],F[0],yt),kt(C[1],F[1],yt)],Ot=[kt(V[0],L[2][0],yt),kt(V[1],L[2][1],yt)],$t=[kt(V[0],L[2][0],ht),kt(V[1],L[2][1],ht)];No(d,[Ue(Pt[0],jt,Pt[1]),Ue($t[0],jt,$t[1]),Ue(Ot[0],jt,Ot[1]),Ue(It[0],jt,It[1])],0,q-.25)}const N=t0(C[0],q+.96,C[1]),H=t0(F[0],W+.96,F[1]);Zt(l,N,H,.02,.02,8),Zt(l,t0(C[0],q+.52,C[1]),t0(F[0],W+.52,F[1]),.014,.014,6);for(let X=0;X<=3;X++){const ht=X/3,yt=kt(C[0],F[0],ht),jt=kt(C[1],F[1],ht),Pt=kt(q,W,ht);Zt(l,t0(yt,Pt-.1,jt),t0(yt,Pt+.96,jt),.018,.018,6)}}const E=_,T=-j;for(const L of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=z[0]+A*L,W=z[1]+G*L,C=w-1.06,F=1.65,V=1.1,B=F*.5,N=V*.5;Ft(e,q+j*.032,W+_*.032,A,G,F+.14,.06,C+N,C+N+.055),Ft(e,q+j*.032,W+_*.032,A,G,F+.14,.06,C-N-.055,C-N);for(const ht of[-1,1])Ft(e,q+A*(ht*(B+.035))+j*.032,W+G*(ht*(B+.035))+_*.032,A,G,.07,.06,C-N,C+N);const H=q+j*.024,X=W+_*.024;c.quadUV(Ue(H-E*B,C-N,X-T*B),Ue(H+E*B,C-N,X+T*B),Ue(H+E*B,C+N,X+T*B),Ue(H-E*B,C+N,X-T*B),[0,0],[F,0],[F,V],[0,V])}{const W=_t(-18.6,36.2),C=5.25;Ft(d,-18.6,36.2,A,G,.34,.34,W-.2,W+.18),Zt(p,t0(-18.6,W+.14,36.2),t0(-18.6,W+1.4,36.2),.07,.056,8),Zt(g,t0(-18.6,W+1.38,36.2),t0(-18.6,W+C,36.2),.054,.038,8);const F=t0(-18.6+j*.85,W+C+.24,36.2+_*.85);Zt(g,t0(-18.6,W+C-.06,36.2),F,.024,.018,6),Ft(l,F.x+j*.14,F.z+_*.14,A,G,.22,.36,F.y-.04,F.y+.06),Ft(o(t.base.ceramicWhite),F.x+j*.14,F.z+_*.14,A,G,.16,.26,F.y-.06,F.y-.035)}}const y=v("6465301UF1366N_part2");if(y){const z=y.ring,S=Ns(z),u=us(3.15);Ho(e,e,z,S-.35,u,[],S),ba(n,z,S-.35,u,.14);const M=qs(Gs(z),!0),[P,A]=Ma(M),G=M.map(([I,E])=>{const T=I-P,L=E-A,q=Math.hypot(T,L)||1;return[I+T/q*.34,E+L/q*.34]});Ho(e,d,G,u-.18,u+.06);const j=z[7],_=z[0];Zt(g,t0(j[0],u+.95,j[1]),t0(_[0],u+.95,_[1]),.02,.02,6);for(let I=0;I<=5;I++){const E=I/5,T=kt(j[0],_[0],E),L=kt(j[1],_[1],E);Zt(g,t0(T,u,L),t0(T,u+.95,L),.016,.016,6)}if(M.length>=4){const I=M[2],E=M[3],T=E[0]-I[0],L=E[1]-I[1],q=Math.hypot(T,L)||1,W=T/q,C=L/q,F=L/q,V=-T/q;{const B=kt(I[0],E[0],.35),N=kt(I[1],E[1],.35),H=_t(B,N),X=1.56,ht=2.08;Ft(l,B+F*.018,N+V*.018,W,C,X+.08,.036,H-.05,H+ht+.04),Ft(g,B+F*.032,N+V*.032,W,C,X,.032,H+.01,H+ht-.01);const yt=11;for(let jt=0;jt<yt;jt++){const Pt=kt(-X*.46,X*.46,jt/(yt-1));Ft(jt%2===0?o(t.base.painted):g,B+W*Pt+F*.052,N+C*Pt+V*.052,W,C,.045,.016,H+.03,H+ht-.03)}Ft(l,B+F*.058,N+V*.058,W,C,.024,.016,H+.02,H+ht-.02),Ft(l,B+W*.08+F*.068,N+C*.08+V*.068,W,C,.035,.03,H+.96,H+1.12)}{const B=kt(I[0],E[0],.78),N=kt(I[1],E[1],.78),H=_t(B,N),X=.72,ht=.86,yt=H+.52;Ft(l,B+F*.018,N+V*.018,W,C,X+.05,.034,yt-.025,yt+ht+.025);for(let jt=0;jt<9;jt++){const Pt=kt(yt+.05,yt+ht-.05,jt/8);Ft(g,B+F*.038,N+V*.038,W,C,X-.02,.022,Pt-.018,Pt+.018)}}}{const I=is.ax,E=is.az;n2(t,o,-10.1,49.2,I,E,1.38,1.04,1.34),n2(t,o,-9.1,50.6,I,E,1.38,1.04,1.34)}}const k=v("6465301UF1366N_part4");if(k){const z=k.ring,S=Ns(z),u=us(12.8);Ho(e,d,z,S-.4,u,[],S),ba(n,z,S-.4,u,.16);const M=qs(Gs(z),!0);for(let T=0;T<M.length;T++){const L=M[T],q=M[(T+1)%M.length];_0(e,L,q,.32,u-.05,u+.55),B0(s,L,q,.4,u+.55,u+.55,.08)}const P=(T,L,q,W,C,F)=>{const V=L[0]-T[0],B=L[1]-T[1],N=Math.hypot(V,B),H=V/N,X=B/N,ht=[us(4.1),us(6.95),us(9.8)],yt=(N-1.6)/C;for(const It of ht){const Ot=(T[0]+L[0])*.5+q*(F*.5),$t=(T[1]+L[1])*.5+W*(F*.5);Ft(e,Ot,$t,H,X,N-.25,F,It-.24,It),Ft(d,Ot,$t,H,X,N-.4,F-.08,It-.27,It-.235);const xe=It+.09,Wt=It+1.04,he=T[0]+H*.3+q*(F-.06),Me=T[1]+X*.3+W*(F-.06),oe=L[0]-H*.3+q*(F-.06),Ut=L[1]-X*.3+W*(F-.06);Zt(g,t0(he,Wt,Me),t0(oe,Wt,Ut),.024,.024,6),Zt(g,t0(he,xe,Me),t0(oe,xe,Ut),.016,.016,6);const Ge=Math.floor((N-.6)/.28);for(let ie=0;ie<=Ge;ie++){const se=ie/Ge,Ie=kt(he,oe,se),je=kt(Me,Ut,se),ve=ie%12===0?.02:.01;Zt(g,t0(Ie,It,je),t0(Ie,Wt,je),ve,ve,4)}for(let ie=0;ie<=C;ie++){const se=.8+ie*yt,Ie=T[0]+H*se+q*(F*.48),je=T[1]+X*se+W*(F*.48);if(Ft(e,Ie,je,H,X,.2,F*.94,It,It+2.68),Ft(n,Ie,je,H,X,.05,F*.75,It+.06,It+2.55),ie<C){const ve=.8+(ie+.5)*yt,ae=T[0]+H*ve,Qt=T[1]+X*ve,et=yt*.74;Ft(d,ae+q*.018,Qt+W*.018,H,X,yt-.22,.035,It,It+2.64),Ft(l,ae+q*.032,Qt+W*.032,H,X,et+.04,.04,It+.01,It+2.24),Ft(m,ae+q*.056,Qt+W*.056,H,X,et-.04,.025,It+.04,It+2.19),Ft(i,ae+q*.072,Qt+W*.072,H,X,et+.06,.055,It+2.18,It+2.25),Ft(i,ae+q*.072,Qt+W*.072,H,X,et+.06,.055,It,It+.05);for(const zt of[-.5,-.16,.16,.5])Ft(i,ae+H*(zt*et)+q*.074,Qt+X*(zt*et)+W*.074,H,X,.052,.055,It+.04,It+2.2)}}}const jt=(T[0]+L[0])*.5+q*(F*.52),Pt=(T[1]+L[1])*.5+W*(F*.52);Ft(e,jt,Pt,H,X,N-.15,F+.12,u-.26,u),Ft(d,jt,Pt,H,X,N-.3,F,u-.29,u-.255)},A=[-20.86,10.89],G=[11.55,48.76],j=Math.hypot(G[0]-A[0],G[1]-A[1]);P(A,G,-37.87/j,(G[0]-A[0])/j,11,1.65);const _=[-20,10.16],I=[-9.34,1.2],E=Math.hypot(I[0]-_[0],I[1]-_[1]);P(_,I,(I[1]-_[1])/E,-10.66/E,3,1.35)}}function ap(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.base.ironBlack),a=o(t.base.steel),d=o(t.base.painted),l=o(t.base.timberDark),p=o(t.base.awning);{const[g,m]=wn.tower.centre,i=wn.tower.turn*Math.PI/180,c=Math.cos(i),f=Math.sin(i),v=us(wn.tower.top),h=_t(g,m),w=h-.55,x=2.7*.5,y=2.15*.5,k=(E,T,L)=>[g+E*c-T*f,L,m+E*f+T*c],z=[[-1,-1],[1,-1],[1,1],[-1,1]],S=z.map(([E,T])=>k(E*x,T*x,w)),u=z.map(([E,T])=>k(E*y,T*y,v));for(let E=0;E<4;E++){const T=(E+1)%4;e.quadUV(S[T],S[E],u[E],u[T],[0,w-h],[2.7,w-h],[2.42,v-h],[.28,v-h])}e.quad(u[0],u[3],u[2],u[1]),e.quad(S[0],S[1],S[2],S[3]),Ft(n,g,m,c,f,1.85,1.85,w,v-.12,h),Ft(e,g,m,c,f,2.3,2.3,v-.16,v+.06);const M=v-1.56,P=v-.34,A=((M+P)*.5-w)/(v-w),G=kt(x,y,A),j=[{nx:f,nz:-c,tx:c,tz:f},{nx:c,nz:f,tx:-f,tz:c},{nx:-f,nz:c,tx:-c,tz:-f},{nx:-c,nz:-f,tx:f,tz:-c}];for(const E of j)for(const T of[-.36,0,.36]){const L=g+E.nx*(G+.012)+E.tx*T,q=m+E.nz*(G+.012)+E.tz*T;Ft(s,L+E.nx*.008,q+E.nz*.008,E.tx,E.tz,.13,.036,M,P);for(const W of[-1,1])Ft(e,L+E.tx*(W*.088)+E.nx*.032,q+E.tz*(W*.088)+E.nz*.032,E.tx,E.tz,.048,.075,M-.04,P+.04);Ft(e,L+E.nx*.034,q+E.nz*.034,E.tx,E.tz,.224,.078,P,P+.05),Ft(e,L+E.nx*.034,q+E.nz*.034,E.tx,E.tz,.224,.078,M-.05,M)}const _=v+2.85;Ft(a,g,m,c,f,.24,.24,v+.04,v+.12),Zt(a,t0(g,v+.06,m),t0(g,_,m),.032,.018,8);const I=(E,T,L,q,W)=>{const C=-L,F=T;Zt(a,t0(g-T*q*.4,E,m-L*q*.4),t0(g+T*q*.6,E,m+L*q*.6),.014,.012,6);for(let V=0;V<W;V++){const B=V/(W-1),N=g+T*kt(-q*.38,q*.56,B),H=m+L*kt(-q*.38,q*.56,B),X=kt(.44,.19,B);Zt(a,t0(N-C*X,E,H-F*X),t0(N+C*X,E,H+F*X),.009,.009,5)}};I(v+1.88,c,f,1.35,6),I(v+2.58,-f,c,1.05,5)}{const g=_1.ninetyMiles,m=g.ring,i=us(g.top),c=Ns(m);Ho(e,e,m,c-.55,i,[],c),ba(n,m,c-.55,i,.14);const f=qs(Gs(m),!0);for(let E=0;E<f.length;E++){const T=f[E],L=f[(E+1)%f.length];B0(e,T,L,.28,i,i,.08)}const v=m[0],h=m[1],w=h[0]-v[0],x=h[1]-v[1],y=Math.hypot(w,x),k=w/y,z=x/y,[S,u]=Ma(m);let M=x/y,P=-w/y;((v[0]+h[0])*.5-S)*M+((v[1]+h[1])*.5-u)*P<0&&(M=-M,P=-P);const A=_1.sign,G=v[0]+k*A.along,j=v[1]+z*A.along;Bn(t,o,"90miles",G,j,M,P,i-A.below-A.height*.5,A.width,A.height,.032,t.base.ironBlack,.02);const _=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],I=[2.45,2.2,2];for(let E=0;E+1<_.length;E++){const T=_[E],L=_[E+1],q=_t(T[0],T[1]),W=_t(L[0],L[1]),C=I[E];_0(e,T,L,.26,q-.55,q+C,W-.55,W+C,Math.min(q,W)),B0(e,T,L,.32,q+C,W+C,.07),ko(n,T,L,.26,q-.55,q+C,W-.55,W+C);const F=L[0]-T[0],V=L[1]-T[1],B=Math.hypot(F,V),N=F/B,H=V/B,X=H,ht=-N,yt=(T[0]+L[0])*.5,jt=(T[1]+L[1])*.5,Pt=(q+W)*.5;if(E===0){Ft(s,yt+X*.132,jt+ht*.132,N,H,1.42,.045,Pt-.08,Pt+2.1);for(const Me of[-1,1])Ft(d,yt+N*(Me*.33)+X*.15,jt+H*(Me*.33)+ht*.15,N,H,.62,.036,Pt-.02,Pt+2.04);Ft(e,yt+X*.165,jt+ht*.165,N,H,1.56,.075,Pt+2.1,Pt+2.2);const It=1.45,Ot=.98,$t=[yt-N*It+X*.14,jt-H*It+ht*.14],xe=[yt+N*It+X*.14,jt+H*It+ht*.14],Wt=[xe[0]+X*Ot,xe[1]+ht*Ot],he=[$t[0]+X*Ot,$t[1]+ht*Ot];No(p,[Ue($t[0],Pt+2.38,$t[1]),Ue(xe[0],Pt+2.38,xe[1]),Ue(Wt[0],Pt+2.04,Wt[1]),Ue(he[0],Pt+2.04,he[1])],.055),_0(p,he,Wt,.035,Pt+1.88,Pt+2.04),Zt(s,t0(he[0],Pt+2,he[1]),t0(Wt[0],Pt+2,Wt[1]),.018,.018,6);for(const[Me,oe]of[[$t,he],[xe,Wt]])Zt(s,t0(Me[0],Pt+2.06,Me[1]),t0(oe[0],Pt+2,oe[1]),.014,.014,6),Zt(s,t0(Me[0],Pt+1.72,Me[1]),t0(oe[0],Pt+2,oe[1]),.012,.012,6)}else E===1&&(Ft(s,yt+X*.132,jt+ht*.132,N,H,1.08,.05,Pt-.08,Pt+1.92),Ft(l,yt+X*.15,jt+ht*.15,N,H,.98,.04,Pt-.02,Pt+1.88))}}{const g=_1.gardenWall,m=g.points;for(let i=0;i+1<m.length;i++){const c=m[i],f=m[i+1],v=_t(c[0],c[1]),h=_t(f[0],f[1]);_0(e,c,f,g.thickness,v-.45,v+g.height,h-.45,h+g.height,Math.min(v,h)),B0(e,c,f,g.thickness+.06,v+g.height,h+g.height,.07),ko(n,c,f,g.thickness,v-.45,v+g.height,h-.45,h+g.height)}for(const i of[m[0],m[m.length-1]]){const c=_t(i[0],i[1]);Ft(e,i[0],i[1],1,0,.34,.34,c-.45,c+g.height+.12,c),Ft(r,i[0],i[1],1,0,.4,.4,c+g.height+.12,c+g.height+.18)}}}function rp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.concrete),a=o(t.sandstone),d=o(t.base.ironGreen),l=o(t.base.ironBlack),p=o(t.base.painted);{const m=wn.eastTerrace,i=m.ring,c=[i[2],i[1],i[0]];for(let q=0;q+1<c.length;q++){const W=c[q],C=c[q+1],F=Math.hypot(C[0]-W[0],C[1]-W[1]),V=Math.max(1,Math.round(F/5));for(let B=0;B<V;B++){const N=[kt(W[0],C[0],B/V),kt(W[1],C[1],B/V)],H=[kt(W[0],C[0],(B+1)/V),kt(W[1],C[1],(B+1)/V)],X=_t(N[0],N[1]),ht=_t(H[0],H[1]);_0(e,N,H,m.wallThickness,X-.35,X+m.wallHeight,ht-.35,ht+m.wallHeight,Math.min(X,ht)),B0(r,N,H,m.wallThickness+.08,X+m.wallHeight,ht+m.wallHeight,.07),ko(n,N,H,m.wallThickness,X-.35,X+m.wallHeight,ht-.35,ht+m.wallHeight)}}const f=Ns(i);Ho(s,s,i,f-.3,f+.14);const v=Hi.buildings.find(q=>q.id==="6465801UF1366N_part3"),h=i[3],w=i[4],y=(_t(h[0],h[1])+_t(w[0],w[1]))*.5+3.6;if(v){const q=Ns(v.ring);Ho(e,e,v.ring,q-.35,y,[],q),ba(n,v.ring,q-.35,y,.14)}const k=w[0]-h[0],z=w[1]-h[1],S=Math.hypot(k,z),u=k/S,M=z/S,P=-M,A=u,G=1.8,j=.2,_=[h[0]-u*.2,h[1]-M*.2],I=[w[0]+u*.2,w[1]+M*.2],E=[I[0]+P*G,I[1]+A*G],T=[_[0]+P*G,_[1]+A*G];No(n,[Ue(_[0],y,_[1]),Ue(T[0],y,T[1]),Ue(E[0],y,E[1]),Ue(I[0],y,I[1])],j);const L=y-j;for(let q=.9;q<=S-.5;q+=2.6){const W=[h[0]+u*q-P*.08,h[1]+M*q-A*.08],C=[h[0]+u*q+P*(G-.14),h[1]+M*q+A*(G-.14)];_0(n,W,C,.22,L-.34,L+.02,L-.22,L+.02)}}const g=Cs(34.65,-2.78);{const m=vi.points,i=[m[0],m[1],g],c=vi.thickness,f=(v,h,w,x,y,k,z)=>{const S=_t(v[0],v[1])+.12,u=v[0]+x*(c*.5),M=v[1]+y*(c*.5);Ft(l,u+x*.012,M+y*.012,h,w,k+.08,.03,S-.04,S+z+.04),Ft(e,u+x*.04,M+y*.04,h,w,k+.22,.075,S+z+.03,S+z+.13);for(const P of[-1,1]){Ft(e,u+h*(P*(k*.5+.065))+x*.038,M+w*(P*(k*.5+.065))+y*.038,h,w,.09,.07,S-.04,S+z+.06);const A=u+h*(P*k*.25)+x*.025,G=M+w*(P*k*.25)+y*.025;Ft(p,A,G,h,w,k*.47,.035,S,S+z);for(const[j,_]of[[.14,z*.44],[z*.52,z-.14]])Ft(l,A+x*.018,G+y*.018,h,w,k*.34,.012,S+j,S+_),Ft(p,A+x*.022,G+y*.022,h,w,k*.3,.014,S+j+.025,S+_-.025)}Ft(l,u+x*.044,M+y*.044,h,w,.018,.012,S,S+z)};for(let v=0;v+1<i.length;v++){const h=i[v],w=i[v+1],x=w[0]-h[0],y=w[1]-h[1],k=Math.hypot(x,y),z=x/k,S=y/k,u=S,M=-z,P=Math.max(2,Math.round(k/4.2));for(let A=0;A<P;A++){const G=[kt(h[0],w[0],A/P),kt(h[1],w[1],A/P)],j=[kt(h[0],w[0],(A+1)/P),kt(h[1],w[1],(A+1)/P)],_=_t((G[0]+j[0])*.5,(G[1]+j[1])*.5),I=v===1&&A===P-1?2.38:v===1?2.22:2.12,E=_+I,T=Math.min(_t(G[0],G[1]),_t(j[0],j[1]));_0(e,G,j,c,T-.45,E,T-.45,E,T),B0(e,G,j,c+.08,E,E,.08),ko(n,G,j,c,T-.45,E);const L=_t(G[0],G[1]);Ft(e,G[0]+u*.09,G[1]+M*.09,z,S,.38,c+.2,L-.45,E+.1,L),Ft(e,G[0]+u*.09,G[1]+M*.09,z,S,.44,c+.26,E+.1,E+.16)}if(v===i.length-2){const A=_t(w[0],w[1]),G=2.46;Ft(e,w[0]+u*.08,w[1]+M*.08,z,S,.46,c+.24,A-.45,A+G,A),Ft(e,w[0]+u*.08,w[1]+M*.08,z,S,.52,c+.3,A+G,A+G+.08,A);const j=[w[0]-u*4.2,w[1]-M*4.2],_=_t(j[0],j[1]);_0(e,w,j,.28,A-.45,A+2.25,_-.45,_+2.25,Math.min(A,_)),B0(e,w,j,.34,A+2.25,_+2.25,.07),ko(n,w,j,.28,A-.45,A+2.25,_-.45,_+2.25)}v===1&&(f([kt(h[0],w[0],.72),kt(h[1],w[1],.72)],z,S,u,M,1.62,1.98),f([kt(h[0],w[0],.28),kt(h[1],w[1],.28)],z,S,u,M,1.5,1.88))}}{const m=Cs(35.65,-2.92),i=[g,m,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,f=1.38;for(let v=0;v+1<i.length;v++){const h=i[v],w=i[v+1],x=_t(h[0],h[1]),y=_t(w[0],w[1]),k=Math.min(x,y);_0(a,h,w,.34,x-.4,x+c,y-.4,y+c,k),B0(s,h,w,.4,x+c,y+c,.06);const z=Math.hypot(w[0]-h[0],w[1]-h[1]),S=x+c+.06+f,u=y+c+.06+f,M=x+c+.14,P=y+c+.14;Zt(d,t0(h[0],S,h[1]),t0(w[0],u,w[1]),.022,.022,6),Zt(d,t0(h[0],M,h[1]),t0(w[0],P,w[1]),.018,.018,6);const A=Math.max(1,Math.round(z/2.2));for(let j=0;j<=A;j++){const _=j/A,I=kt(h[0],w[0],_),E=kt(h[1],w[1],_),T=kt(x+c+.04,y+c+.04,_),L=kt(S+.04,u+.04,_);Ft(d,I,E,1,0,.055,.055,T,L)}const G=Math.max(2,Math.floor(z/.15));for(let j=1;j<G;j++){const _=j/G,I=kt(h[0],w[0],_),E=kt(h[1],w[1],_),T=kt(M,P,_),L=kt(S,u,_);Zt(d,t0(I,T,E),t0(I,L,E),.01,.01,4)}}}}function cp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.concrete),d=o(t.greyBin),l=o(t.base.glass),p=o(t.base.timberDark),g=o(t.base.timber),m=o(t.azulejo),i=o(t.base.ironBlack),c=o(t.base.ironGreen),f=o(t.base.steel),v=o(t.base.lawn),h=Hi.buildings;for(const w of h){if(!w.floors||w.floors<=0||!w.ring||w.ring.length<3||Uf.has(w.id)||Of.has(w.id))continue;const x=Gs(w.ring);if(x.length<3||Math.abs(Vo(x))<1)continue;const[y,k,z,S]=Oi(x),[u,M]=Ma(x),P=u>=-118&&z>=-118,A=u>=-136&&M<=-25;if(!P&&!A||y>44||S<-85||k>106)continue;const G=Ns(x),j=_t(u,M),_=w.floors>=5,I=w.id==="6364501UF1366S_part5",E=w.id==="6365201UF1366N_part2",T=w.id==="6265501UF1366N_part4",L=w.id==="6265501UF1366N_part5",q=_?bo(w.floors,5,11)*3.05:T?3.45:w.floors===1?3.25:6.15,W=j+q,C=I||T||L,F=T||L||I||E||_,V=F?e:n;if(Ho(V,_?a:C?V:r,x,G-.45,W,w.holes??[],G),F&&ba(n,x,G-.45,W,.14),_){const B=qs(x,!0);for(let N=0;N<B.length;N++){const H=B[N],X=B[(N+1)%B.length];_0(e,H,X,.34,W-.05,W+.7),B0(e,H,X,.4,W+.7,W+.7,.07);const ht=X[0]-H[0],yt=X[1]-H[1],jt=Math.hypot(ht,yt);if(jt<4.5)continue;const Pt=ht/jt,It=yt/jt,Ot=yt/jt,$t=-ht/jt,xe=Math.min(w.floors,10),Wt=1.25,he=Math.max(2,Math.floor((jt-1.2)/3.8)),Me=(jt-1.2)/he;for(let oe=1;oe<xe;oe++){const Ut=j+oe*3.05;Ft(e,(H[0]+X[0])*.5+Ot*(Wt*.5),(H[1]+X[1])*.5+$t*(Wt*.5),Pt,It,jt-.5,Wt,Ut-.2,Ut+.04),Ft(a,(H[0]+X[0])*.5+Ot*(Wt*.5),(H[1]+X[1])*.5+$t*(Wt*.5),Pt,It,jt-.65,Wt-.08,Ut-.23,Ut-.195);const Ge=H[0]+Pt*.45+Ot*(Wt-.06),ie=H[1]+It*.45+$t*(Wt-.06),se=X[0]-Pt*.45+Ot*(Wt-.06),Ie=X[1]-It*.45+$t*(Wt-.06);Zt(f,t0(Ge,Ut+1.04,ie),t0(se,Ut+1.04,Ie),.022,.022,5),Zt(f,t0(Ge,Ut+.12,ie),t0(se,Ut+.12,Ie),.015,.015,5);const je=Math.max(4,Math.floor((jt-.9)/.55));for(let ve=0;ve<=je;ve++){const ae=ve/je,Qt=kt(Ge,se,ae),et=kt(ie,Ie,ae);Zt(f,t0(Qt,Ut+.04,et),t0(Qt,Ut+1.04,et),.011,.011,4)}for(let ve=0;ve<=he;ve++){const ae=.6+ve*Me;if(Ft(e,H[0]+Pt*ae+Ot*(Wt*.48),H[1]+It*ae+$t*(Wt*.48),Pt,It,.18,Wt*.92,Ut+.04,Ut+2.86),ve<he){const Qt=.6+(ve+.5)*Me,et=H[0]+Pt*Qt,zt=H[1]+It*Qt,ut=Me*.72;Ft(a,et+Ot*.016,zt+$t*.016,Pt,It,Me-.2,.032,Ut+.04,Ut+2.8),Ft(i,et+Ot*.03,zt+$t*.03,Pt,It,ut,.036,Ut+.06,Ut+2.26),Ft(l,et+Ot*.052,zt+$t*.052,Pt,It,ut-.08,.024,Ut+.1,Ut+2.22),Ft(p,et+Ot*.066,zt+$t*.066,Pt,It,ut+.04,.045,Ut+2.2,Ut+2.27);for(const Et of[-.5,0,.5])Ft(p,et+Pt*(Et*ut)+Ot*.066,zt+It*(Et*ut)+$t*.066,Pt,It,.05,.045,Ut+.08,Ut+2.22)}}}}}else{const B=qs(x,!0);if(C)for(let N=0;N<B.length;N++){const H=B[N],X=B[(N+1)%B.length];_0(e,H,X,.28,W-.05,W+.34),B0(e,H,X,.34,W+.34,W+.34,.07)}else Xf(r,s,x,W,w.holes??[]);for(let N=0;N<B.length;N++){if(I&&(N===4||N===8||N===19)||E&&(N===0||N===6)||T||L)continue;const H=B[N],X=B[(N+1)%B.length],ht=X[0]-H[0],yt=X[1]-H[1],jt=Math.hypot(ht,yt);if(jt<3.6)continue;const Pt=(H[0]+X[0])*.5,It=(H[1]+X[1])*.5;if(Pt<-122||Pt>34||It<-75||It>92)continue;const Ot=ht/jt,$t=yt/jt,xe=yt/jt,Wt=-ht/jt,he=_t(Pt,It),Me=Math.min(3,Math.max(1,Math.floor((jt-1.2)/3.4)));for(let oe=0;oe<Me;oe++){const Ut=(oe+.5)/Me,Ge=kt(H[0],X[0],Ut),ie=kt(H[1],X[1],Ut),se=_t(Ge,ie);o2(t,o,Ge,ie,Ot,$t,xe,Wt,se+1.05,1.05,1.2,!0),w.floors>=2&&o2(t,o,Ge,ie,Ot,$t,xe,Wt,se+3.95,1.05,1.2,!0)}jt>5&&N===0&&xa(t.base.timberDark,t.base.ceramicWhite,o,H[0]+Ot*.75,H[1]+$t*.75,Ot,$t,xe,Wt,he+1.55,.24,.18,.025)}if(T){const N=B[0],H=B[1],X=H[0]-N[0],ht=H[1]-N[1],yt=Math.hypot(X,ht)||1,jt=X/yt,Pt=ht/yt,It=ht/yt,Ot=-X/yt;{const $t=kt(N[0],H[0],.84),xe=kt(N[1],H[1],.84),Wt=_t($t,xe),he=1.02,Me=2.08;Ft(i,$t+It*.02,xe+Ot*.02,jt,Pt,he+.08,.04,Wt-.05,Wt+Me+.04),Ft(g,$t+It*.036,xe+Ot*.036,jt,Pt,he,.04,Wt,Wt+Me);for(const oe of[-.46,0,.46])Ft(p,$t+jt*(oe*he)+It*.056,xe+Pt*(oe*he)+Ot*.056,jt,Pt,.045,.018,Wt+.02,Wt+Me-.02);Ft(f,$t-jt*.36+It*.068,xe-Pt*.36+Ot*.068,jt,Pt,.03,.035,Wt+.98,Wt+1.12),xa(t.base.ironBlack,t.base.ceramicWhite,o,$t-jt*.72,xe-Pt*.72,jt,Pt,It,Ot,Wt+1.56,.22,.16,.02),Ft(i,$t-jt*.72+It*.08,xe-Pt*.72+Ot*.08,jt,Pt,.14,.14,Wt+1.78,Wt+2.04)}{const $t=kt(N[0],H[0],.48),xe=kt(N[1],H[1],.48);Ca(t,o,$t,xe,jt,Pt,It,Ot,_t($t,xe)+1.02,1.56,1.16,.16);const Wt=kt(N[0],H[0],.16),he=kt(N[1],H[1],.16);Ca(t,o,Wt,he,jt,Pt,It,Ot,_t(Wt,he)+1.04,.9,1.08,.24)}{const $t=kt(N[0],H[0],.52)-It*1.4,xe=kt(N[1],H[1],.52)-Ot*1.4,Wt=2.45;Ft(e,$t,xe,jt,Pt,3.6,3.2,W-.1,W+Wt,j),Ft(n,$t,xe,jt,Pt,3.3,2.9,W-.1,W+Wt-.08,j),Ft(e,$t,xe,jt,Pt,3.74,3.34,W+Wt,W+Wt+.07,j),Ca(t,o,$t+It*1.6,xe+Ot*1.6,jt,Pt,It,Ot,W+.72,.78,1.02,.32)}if(B.length>=8){const $t=B[7],xe=B[0],Wt=xe[0]-$t[0],he=xe[1]-$t[1],Me=Math.hypot(Wt,he)||1,oe=Wt/Me,Ut=he/Me,Ge=he/Me,ie=-Wt/Me,se=($t[0]+xe[0])*.5,Ie=($t[1]+xe[1])*.5;Ca(t,o,se,Ie,oe,Ut,Ge,ie,_t(se,Ie)+1.05,1.15,1.12,.22)}}if(L)for(let N=0;N<B.length;N++){const H=B[N],X=B[(N+1)%B.length],ht=X[0]-H[0],yt=X[1]-H[1],jt=Math.hypot(ht,yt);if(jt<3)continue;const Pt=ht/jt,It=yt/jt,Ot=yt/jt,$t=-ht/jt;if(Ot<.25&&$t>-.25)continue;const xe=(H[0]+X[0])*.5,Wt=(H[1]+X[1])*.5,he=_t(xe,Wt);Ca(t,o,xe,Wt,Pt,It,Ot,$t,he+3.85,1.05,1.18,.24)}if(E){const N=va.southGableWall,[H,X]=N.wallStart,[ht,yt]=N.wallEnd,jt=ht-H,Pt=yt-X,It=Math.hypot(jt,Pt)||1,Ot=jt/It,$t=Pt/It,xe=Pt/It,Wt=-jt/It,he=-xe,Me=-Wt,oe=o(t.base.painted),Ut=N.window,Ge=kt(H,ht,Ut.t),ie=kt(X,yt,Ut.t),se=_t(Ge,ie),Ie=Ut.width*.5,je=se+Ut.sillHeight,ve=se+Ut.springHeight,ae=Ut.archTopHeight-Ut.springHeight,Qt=10;for(let ut=0;ut<Qt;ut++){const Et=-Ie+Ut.width*ut/Qt,Rt=-Ie+Ut.width*(ut+1)/Qt,Lt=(Et+Rt)*.5,Vt=Rt-Et+.004,Xt=Lt/Ie,ne=ve+ae*Math.sqrt(Math.max(0,1-Xt*Xt));Ft(l,Ge+Ot*Lt+xe*.015,ie+$t*Lt+Wt*.015,Ot,$t,Vt,.03,je+.01,ne);const re=Ie+.07,te=Lt/re,ue=ve+(ae+.08)*Math.sqrt(Math.max(0,1-te*te));Ft(e,Ge+Ot*Lt+xe*.025,ie+$t*Lt+Wt*.025,Ot,$t,Vt+.012,.05,ne,ue)}Ft(e,Ge+xe*.045,ie+Wt*.045,Ot,$t,Ut.width+.14,.09,je-.05,je+.01);const et=Ut.grilleDepth,zt=ve+.04;for(let ut=0;ut<Ut.verticalBars;ut++){const Et=kt(-Ie,Ie,ut/(Ut.verticalBars-1)),Rt=Ge+Ot*Et+xe*et,Lt=ie+$t*Et+Wt*et;Zt(i,t0(Rt,je+.01,Lt),t0(Rt,zt,Lt),.01,.01,6)}for(let ut=0;ut<Ut.horizontalBars;ut++){const Et=kt(je+.06,zt-.06,ut/(Ut.horizontalBars-1));Zt(i,t0(Ge-Ot*(Ie+.015)+xe*et,Et,ie-$t*(Ie+.015)+Wt*et),t0(Ge+Ot*(Ie+.015)+xe*et,Et,ie+$t*(Ie+.015)+Wt*et),.011,.011,6)}for(const ut of[-1,1])for(const Et of[je+.12,zt-.1]){const Rt=Ge+Ot*(ut*Ie),Lt=ie+$t*(ut*Ie);Zt(i,t0(Rt,Et,Lt),t0(Rt+xe*et,Et,Lt+Wt*et),.009,.009,5)}{const ut=kt(H,ht,.91),Et=kt(X,yt,.91),Rt=_t(ut,Et),Lt=Rt+.44,Vt=Rt+1.04;Ft(oe,ut+xe*.011,Et+Wt*.011,Ot,$t,.44,.022,Lt-.01,Vt+.01),Ft(i,ut+xe*.014,Et+Wt*.014,Ot,$t,.38,.024,Lt+.025,Vt-.025),Ft(oe,ut+xe*.018,Et+Wt*.018,Ot,$t,.35,.028,Lt+.038,Vt-.038),Ft(f,ut-Ot*.12+xe*.033,Et-$t*.12+Wt*.033,Ot,$t,.03,.01,(Lt+Vt)*.5-.028,(Lt+Vt)*.5+.028)}{const ut=N.downpipe,Et=kt(H,ht,ut.t)+xe*ut.offsetFromWall,Rt=kt(X,yt,ut.t)+Wt*ut.offsetFromWall,Lt=_t(Et,Rt);Zt(oe,t0(Et,Lt+ut.bottomHeight,Rt),t0(Et,Lt+ut.topHeight,Rt),ut.radius,ut.radius,10),Zt(oe,t0(Et,Lt+ut.topHeight-.1,Rt),t0(Et,Lt+ut.topHeight+.02,Rt),ut.radius*1.15,ut.radius*1.55,10);for(const Vt of[.14,.52,.88]){const Xt=Lt+kt(ut.bottomHeight,ut.topHeight,Vt);Zt(oe,t0(Et,Xt-.015,Rt),t0(Et,Xt+.015,Rt),ut.radius*1.18,ut.radius*1.18,10)}}for(let Et=0;Et<6;Et++){const Rt=[kt(H,ht,Et/6)+xe*.015,kt(X,yt,Et/6)+Wt*.015],Lt=[kt(H,ht,(Et+1)/6)+xe*.015,kt(X,yt,(Et+1)/6)+Wt*.015],Vt=_t(Rt[0],Rt[1]),Xt=_t(Lt[0],Lt[1]);_0(d,Rt,Lt,.03,Vt-.06,Vt+.14,Xt-.06,Xt+.14,Math.min(Vt,Xt))}{const ut=[H+he*.14,X+Me*.14],Et=[ht+he*.14,yt+Me*.14];B0(e,ut,Et,.34,W+.06,W+.06,.14);const Rt=Math.floor((It-.6)/.22);for(let Lt=0;Lt<=Rt;Lt++){const Vt=.04+.92*(Lt/Math.max(1,Rt)),Xt=kt(H,ht,Vt),ne=kt(X,yt,Vt);Zt(s,t0(Xt+he*.24,W+.14,ne+Me*.24),t0(Xt+he*.95,W+.34,ne+Me*.95),.085,.08,6)}}{const ut=kt(H,ht,.56)+he*1.15,Et=kt(X,yt,.56)+Me*1.15,Rt=W-.05,Lt=W+1.08;Ft(e,ut,Et,Ot,$t,1.18,.64,Rt,Lt,j),Ft(n,ut,Et,Ot,$t,.9,.36,Rt,Lt-.08,j),Ft(e,ut,Et,Ot,$t,1.24,.7,Lt-.08,Lt+.04,j);const Vt=Lt+.04,Xt=Vt+.36,ne=.44,re=.52;Ft(i,ut,Et,Ot,$t,ne*.62,re*.78,Vt,Vt+.22);const te=6;for(let ue=0;ue<te;ue++){const fe=ue/te,He=(ue+1)/te,ke=(fe+He)*.5,Kt=ne*(1-ke*.85),Le=kt(Vt,Xt,fe),Je=kt(Vt,Xt,He)+.015;for(const Xe of[-1,1]){const g0=Xe*(Kt*.5);Ft(s,ut+Ot*g0,Et+$t*g0,Ot,$t,.075,re,Le,Je)}}Zt(s,t0(ut-he*(re*.52),Xt+.02,Et-Me*(re*.52)),t0(ut+he*(re*.52),Xt+.02,Et+Me*(re*.52)),.055,.055,6)}{const ut=P0(136.15,-1.9),Et=P0(139.55,-1.9),Rt=P0(136.15,-4.1),Lt=P0(139.55,-4.1),Vt=.44,Xt=_t(ut[0],ut[1]),ne=_t(Et[0],Et[1]),re=_t(Rt[0],Rt[1]);_0(e,ut,Et,.28,Xt-.35,Xt+Vt,ne-.35,ne+Vt,Math.min(Xt,ne)),B0(e,ut,Et,.34,Xt+Vt,ne+Vt,.055),ko(n,ut,Et,.28,Xt-.35,Xt+Vt,ne-.35,ne+Vt),_0(e,ut,Rt,.28,Xt-.35,Xt+Vt,re-.35,re+Vt,Math.min(Xt,re)),B0(e,ut,Rt,.34,Xt+Vt,re+Vt,.055),ko(n,ut,Rt,.28,Xt-.35,Xt+Vt,re-.35,re+Vt);const te=Math.min(Xt,ne,re)+Vt-.04;Ho(v,v,[ut,Et,Lt,Rt],te-.35,te);const[ue,fe]=va.junctionLantern.at,He=_t(ue,fe);Ft(e,ue,fe,Ot,$t,.54,.54,He-.3,He+Vt+.02,He),Ft(c,ue,fe,Ot,$t,.28,.28,He+Vt+.01,He+Vt+.06);for(const ke of[-.1,.1])for(const Kt of[-.1,.1]){const Le=ue+Ot*ke-$t*Kt,Je=fe+$t*ke+Ot*Kt;Zt(f,t0(Le,He+Vt+.05,Je),t0(Le,He+Vt+.085,Je),.013,.013,6)}}}}}{const w=[-62.95,53.61],x=[-49.77,45.71],y=x[0]-w[0],k=x[1]-w[1],z=Math.hypot(y,k),S=y/z,u=k/z,M=u,P=-S,A=kt(w[0],x[0],.72),G=kt(w[1],x[1],.72),j=_t(A,G),_=2.6,I=.55,E=j+2.05,T=.98;for(const Wt of[-1,1]){const he=A+S*(Wt*(T+.24))+M*(I*.5),Me=G+u*(Wt*(T+.24))+P*(I*.5);Ft(e,he,Me,S,u,.48,I,j-.3,j+3.2,j)}const L=10;for(let Wt=0;Wt<L;Wt++){const he=kt(-T,T,Wt/L),Me=kt(-T,T,(Wt+1)/L),oe=(he+Me)*.5,Ut=E+Math.sqrt(Math.max(0,T*T-oe*oe));Ft(e,A+S*oe+M*(I*.5),G+u*oe+P*(I*.5),S,u,Me-he+.02,I,Ut,j+3.2,j)}Ft(e,A+M*(I*.52),G+P*(I*.52),S,u,_+.14,I+.1,j+3.18,j+3.3,j),Ft(l,A+M*.06,G+P*.06,S,u,1.72,.05,j+.04,j+2.38),Ft(p,A+M*.09,G+P*.09,S,u,.07,.06,j+.04,j+2.38),Ft(p,A+M*.09,G+P*.09,S,u,1.8,.06,j+2.36,j+2.44);for(const Wt of[-1,1])Ft(p,A+S*(Wt*.88)+M*.09,G+u*(Wt*.88)+P*.09,S,u,.07,.06,j+.04,j+2.38);const q=kt(w[0],x[0],.48),W=kt(w[1],x[1],.48),C=_t(q,W);Bn(t,o,"oficinas-board",q,W,M,P,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[Wt,he,Me,oe]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Ut=kt(w[0],x[0],Wt),Ge=kt(w[1],x[1],Wt),ie=_t(Ut,Ge);Ft(l,Ut+M*.03,Ge+P*.03,S,u,he-.14,.04,ie+Me+.06,ie+oe-.06),Ft(p,Ut+M*.05,Ge+P*.05,S,u,he,.06,ie+oe-.08,ie+oe),Ft(p,Ut+M*.05,Ge+P*.05,S,u,he,.06,ie+Me,ie+Me+.08);for(const se of[-1,1])Ft(p,Ut+S*(se*(he*.5-.04))+M*.05,Ge+u*(se*(he*.5-.04))+P*.05,S,u,.08,.06,ie+Me,ie+oe);Ft(e,Ut+M*.16,Ge+P*.16,S,u,he+.36,.26,ie+oe+.04,ie+oe+.16,ie)}const F=[-49.37,46.04],V=[-45.29,43.53],B=V[0]-F[0],N=V[1]-F[1],H=Math.hypot(B,N),X=B/H,ht=N/H,yt=ht,jt=-X,Pt=kt(F[0],V[0],.5),It=kt(F[1],V[1],.5),Ot=_t(Pt,It);Ft(l,Pt+yt*.04,It+jt*.04,X,ht,1.45,.05,Ot+.05,Ot+2.25),Ft(p,Pt+yt*.06,It+jt*.06,X,ht,1.55,.06,Ot+2.22,Ot+2.3),Ft(p,Pt+yt*.06,It+jt*.06,X,ht,.07,.06,Ot+.05,Ot+2.25),Bn(t,o,"comunidad",Pt,It,yt,jt,Ot+2.86,2.45,.56,.03,t.base.timberDark,.02);const $t=-47.6,xe=35.8;Kf(t,o,$t,xe,-.45,-.89,_t($t,xe)+.04)}{const w=rn.frame.origin,x=rn.frame.toward,y=s0(w,[x[0]-w[0],x[1]-w[1]]),k=(_,I)=>pt(y,_,-I),z=y.ax,S=y.az,u=.62,M=1.05,P=rn.wall.thickness,A=rn.wall.pierWidth,G=(_,I)=>{const[E,T]=k(_,I),L=_t(E,T);Ft(n,E,T,z,S,A,A,L-.28,L+M,L),Ft(n,E,T,z,S,A+.06,A+.06,L+M,L+M+.05)},j=(_,I,E,T,L,q)=>{const W=k(_,I),C=k(E,T);if(Math.hypot(C[0]-W[0],C[1]-W[1])<.15)return;const F=_t(W[0],W[1]),V=_t(C[0],C[1]);_0(n,W,C,q,F-.28,F+L,V-.28,V+L,Math.min(F,V)),B0(n,W,C,q+.05,F+L,V+L,.05)};for(const _ of rn.patios){const I=_.kind==="verge",E=I?rn.wall.vergeHeight:u,T=I?rn.wall.vergeThickness:P,L="gate"in _&&Array.isArray(_.gate)?_.gate:null;if(L){const[q,W]=L;q-_.s0>.35&&j(_.s0,_.oFront,q-A*.4,_.oFront,E,T),_.s1-W>.35&&j(W+A*.4,_.oFront,_.s1,_.oFront,E,T),G(q,_.oFront),G(W,_.oFront);const C=k(q+A*.45,_.oFront),F=k(W-A*.45,_.oFront),V=Math.min(_t(C[0],C[1]),_t(F[0],F[1]));if(Math.hypot(F[0]-C[0],F[1]-C[1])>.3){_0(p,C,F,.045,V+.22,V+.29),_0(p,C,F,.045,V+.78,V+.85);const N=7;for(let H=0;H<N;H++){const X=(H+.5)/N,ht=kt(C[0],F[0],X),yt=kt(C[1],F[1],X);Ft(g,ht,yt,z,S,.065,.032,V+.06,V+.96)}}}else j(_.s0,_.oFront,_.s1,_.oFront,E,T);if(I||(G(_.s0,_.oFront),G(_.s1,_.oFront)),_.northWall&&j(_.s0,_.oFront,_.s0,_.oBack,u+.25,P),_.southWall&&j(_.s1,_.oFront,_.s1,_.oBack,u+.25,P),_.bench&&L){const q=L[0]>(_.s0+_.s1)*.5?_.s0+1.35:_.s1-1.35,[W,C]=k(q,_.oFront-.55),F=_t(W,C);Ft(n,W,C,z,S,1.15,.42,F-.22,F+.46,F),Ft(m,W,C,z,S,1.18,.44,F+.46,F+.5)}}}}function ip(t,o){const e=o(Hf());tp(t,o,e),Qf(t,o),ep(t,o,e),op(t,o,e),sp(t,o,e),np(t,o,e),ap(t,o,e),rp(t,o,e),cp(t,o,e)}const Gh=()=>Ne({key:"e1-clay",surface:C2+`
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
}`});function Pn(t,o,e,n,r){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quad(o,e,n,r):t.quad(o,r,n,e)}function ec(t,o,e,n,r,s,a,d,l){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quadUV(o,e,n,r,s,a,d,l):t.quadUV(o,r,n,e,s,l,d,a)}function ma(t,o,e,n,r,s,a,d,l,p){const g=n1(o,e,r);g[0]*p[0]+g[1]*p[1]+g[2]*p[2]>=0?t.quadUV(o,e,n,r,s,a,d,l):t.quadUV(o,r,n,e,s,l,d,a)}function Z0(t,o,e,n){const[r,s,a,d]=o,p=(s[2]-r[2])*(d[0]-r[0])-(s[0]-r[0])*(d[2]-r[2])>=0?[r,s,a,d]:[r,d,a,s],g=Math.min(p[0][1],p[1][1],p[2][1],p[3][1]),m=n!==void 0?Math.min(n,g-.02):void 0;No(t,p,Math.max(.02,e),m)}function ji(t,o,e,n,r,s,a){const d=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(d)<1e-8)return;const[l,p,g,m,i,c]=d>0?[o,e,n,r,s,a]:[o,n,e,r,a,s],f=n1(l,p,g),v=t.vertex(l,f,m[0],m[1]),h=t.vertex(p,f,i[0],i[1]),w=t.vertex(g,f,c[0],c[1]);t.tri(v,h,w)}function vr(t,o,e,n){if(t.length<3)return[];const r=[],s=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const d=t[a],l=t[(a+t.length-1)%t.length],p=s(d),g=s(l);if(p!==g){const m=d[o]-l[o],i=Math.abs(m)>1e-12?(e-l[o])/m:0,c=o===0?1:0,f=[0,0];f[o]=e,f[c]=l[c]+i*(d[c]-l[c]),r.push(f)}p&&r.push(d)}return r}function _o(t,o,e,n,r=[],s=(a,d)=>[a,d]){const a=v=>v.length>1&&v[0][0]===v[v.length-1][0]&&v[0][1]===v[v.length-1][1]?v.slice(0,-1):[...v],d=a(o);if(d.length<3)return;const l=r.map(a).filter(v=>v.length>=3),p=[...d,...l.flat()],g=Xn.triangulateShape(d.map(([v,h])=>new W0(v,h)),l.map(v=>v.map(([h,w])=>new W0(h,w)))),[m,i]=Oi(d),c=Math.floor(m/e)*e,f=Math.floor(i/e)*e;for(const[v,h,w]of g){const x=[p[v],p[h],p[w]],y=Math.min(x[0][0],x[1][0],x[2][0]),k=Math.max(x[0][0],x[1][0],x[2][0]),z=Math.min(x[0][1],x[1][1],x[2][1]),S=Math.max(x[0][1],x[1][1],x[2][1]),u=Math.floor((y-c)/e),M=Math.floor((k-c)/e),P=Math.floor((z-f)/e),A=Math.floor((S-f)/e);for(let G=u;G<=M;G++){const j=c+G*e,_=j+e;let I=vr(x,0,j,!0);if(I=vr(I,0,_,!1),!(I.length<3))for(let E=P;E<=A;E++){const T=f+E*e,L=T+e;let q=vr(I,1,T,!0);if(q=vr(q,1,L,!1),q.length<3)continue;const W=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],C=s(q[0][0],q[0][1]);for(let F=1;F+1<q.length;F++){const V=q[F],B=q[F+1],N=[V[0],n(V[0],V[1]),V[1]],H=[B[0],n(B[0],B[1]),B[1]];ji(t,W,N,H,C,s(V[0],V[1]),s(B[0],B[1]))}}}}}function Go(t,o,e,n,r,s,a,d,l,p){const g=Math.max(1,Math.ceil(Math.abs(n-e)/a)),m=Math.max(1,Math.ceil(Math.abs(s-r)/d));for(let i=0;i<g;i++){const c=kt(e,n,i/g),f=kt(e,n,(i+1)/g);for(let v=0;v<m;v++){const h=kt(r,s,v/m),w=kt(r,s,(v+1)/m),[x,y]=pt(o,c,h),[k,z]=pt(o,c,w),[S,u]=pt(o,f,w),[M,P]=pt(o,f,h),A=[x,l(x,y),y],G=[k,l(k,z),z],j=[S,l(S,u),u],_=[M,l(M,P),P],I=p?p(c,h,x,y):[c,h],E=p?p(c,w,k,z):[c,w],T=p?p(f,w,S,u):[f,w],L=p?p(f,h,M,P):[f,h];ec(t,A,G,j,_,I,E,T,L)}}}function U1(t,o,e=!1){const n=[],r=e?t.length:t.length-1;let s=0;for(let a=0;a<r;a++){const d=t[a],l=t[(a+1)%t.length],p=Math.hypot(l[0]-d[0],l[1]-d[1]);if(p<1e-5)continue;const g=Math.max(1,Math.ceil(p/o));for(let m=0;m<g;m++){const i=m/g;n.push({p:[kt(d[0],l[0],i),kt(d[1],l[1],i)],s:s+p*i})}s+=p}return!e&&t.length>0&&n.push({p:t[t.length-1],s}),n}function bc(t,o){const e=t.length,n=[];for(let r=0;r<e;r++){const s=t[o?(r-1+e)%e:Math.max(0,r-1)],a=t[r],d=t[o?(r+1)%e:Math.min(e-1,r+1)];let l=a[0]-s[0],p=a[1]-s[1];const g=Math.hypot(l,p);g>1e-6&&(l/=g,p/=g);let m=d[0]-a[0],i=d[1]-a[1];const c=Math.hypot(m,i);c>1e-6&&(m/=c,i/=c);let f=g>1e-6&&c>1e-6?l+m:c>1e-6?m:l,v=g>1e-6&&c>1e-6?p+i:c>1e-6?i:p;const h=Math.hypot(f,v)||1;f/=h,v/=h;const w=-v,x=f;let y=1;if(g>1e-6&&c>1e-6){const k=-p,z=l,S=w*k+x*z;y=S>.35?bo(1/S,1,1.4):1.4}n.push({nx:w,nz:x,scale:y})}return n}function a2(t,o,e,n,r,s,a,d=0,l){const p=U1(o,r,!1);if(p.length<2)return;const g=bc(p.map(c=>c.p),!1),m=[];for(let c=0;c<=s;c++)m.push(kt(-e,n,c/s));const i=p.map((c,f)=>{const v=g[f];return m.map(h=>{const w=c.p[0]+v.nx*h*v.scale,x=c.p[1]+v.nz*h*v.scale;return[w,a(w,x),x]})});for(let c=0;c+1<i.length;c++){const f=p[c].s,v=p[c+1].s;for(let h=0;h<s;h++){const w=m[h],x=m[h+1];ec(t,i[c][h],i[c][h+1],i[c+1][h+1],i[c+1][h],[f,w],[f,x],[v,x],[v,w])}if(d>0){const h=l??t,w=i[c][0],x=i[c+1][0],y=g[c],k=[-y.nx,0,-y.nz];ma(h,[w[0],w[1]-d,w[2]],[x[0],x[1]-d,x[2]],x,w,[f,0],[v,0],[v,d],[f,d],k);const z=i[c][s],S=i[c+1][s],u=[y.nx,0,y.nz];ma(h,[z[0],z[1]-d,z[2]],[S[0],S[1]-d,S[2]],S,z,[f,0],[v,0],[v,d],[f,d],u)}}}function Eh(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:r,right:s,base:a,top:d})=>{const l=Math.max(d,a+.04);return[[r[0],a,r[1]],[r[0],l,r[1]],[s[0],l,s[1]],[s[0],a,s[1]]]});for(let r=0;r<e;r++){const s=n[r],a=n[(r+1)%e];for(let d=0;d<4;d++){const l=(d+1)%4;t.quad(s[d],s[l],a[l],a[d])}}}function ys(t,o,e,n,r,s,a,d=.85){const l=U1(o,d,a);if(l.length<(a?3:2))return;const p=l.map(c=>c.p),g=bc(p,a),m=e*.5,i=p.map((c,f)=>{const v=g[f],h=v.nx*m*v.scale,w=v.nz*m*v.scale,x=[c[0]-h,c[1]-w],y=[c[0]+h,c[1]+w],k=s(x[0],x[1]),z=s(y[0],y[1]),S=Math.min(k,z)-r,u=Math.max(Math.max(k,z)+n,S+.04);return{left:x,right:y,base:S,top:u}});a?Eh(t,i):za(t,i)}function r2(t,o,e,n,r,s){for(let a=0;a<s;a++){const d=a/s*Math.PI*2,l=(a+1)/s*Math.PI*2,p=Math.cos(d),g=Math.sin(d),m=Math.cos(l),i=Math.sin(l);for(let c=0;c+1<r.length;c++){const[f,v]=r[c],[h,w]=r[c+1];if(Math.hypot(h-f,w-v)<1e-5)continue;const x=[o+f*p,e+v,n+f*g],y=[o+h*p,e+w,n+h*g],k=[o+h*m,e+w,n+h*i],z=[o+f*m,e+v,n+f*i];if(f<1e-5&&h>1e-5){const S=n1(x,k,y),u=t.vertex(x,S,0,v),M=t.vertex(k,S,l*h,w),P=t.vertex(y,S,d*h,w);t.tri(u,M,P)}else if(h<1e-5&&f>1e-5){const S=n1(x,y,z),u=t.vertex(x,S,d*f,v),M=t.vertex(y,S,0,w),P=t.vertex(z,S,l*f,v);t.tri(u,M,P)}else t.quadUV(x,y,k,z,[d*f,v],[d*h,w],[l*h,w],[l*f,v])}}}function c2(t,o,e,n,r,s){const a=[0,1,0],d=t.vertex([o,e,n],a,o,n),l=t.vertexCount;for(let p=0;p<s;p++){const g=p/s*Math.PI*2,m=o+Math.cos(g)*r,i=n+Math.sin(g)*r;t.vertex([m,e,i],a,m,i)}for(let p=0;p<s;p++){const g=(p+1)%s;t.tri(d,l+g,l+p)}}function Do(t){const o=E2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function ei(t,o){const e=Vo(t)<0,n=bc(t,!0),r=e?-1:1;return t.map((s,a)=>[s[0]+n[a].nx*o*r*n[a].scale,s[1]+n[a].nz*o*r*n[a].scale])}function Ls(t,o,e,n,r){const s=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(s.length<3)return;const a=Vo(s)<0,d=U1(s,e,!0),l=d.length;for(let p=0;p<l;p++){const g=d[p].p,m=d[(p+1)%l].p,i=m[0]-g[0],c=m[1]-g[1],f=Math.hypot(i,c);if(f<1e-5)continue;const v=a?1:-1,h=[-c/f*v,0,i/f*v],w=n(g[0],g[1]),x=n(m[0],m[1]),y=d[p].s,k=p+1<l?d[p+1].s:y+f;ma(t,[g[0],w-r,g[1]],[m[0],x-r,m[1]],[m[0],x,m[1]],[g[0],w,g[1]],[y,0],[k,0],[k,r],[y,r],h)}}function lp(t,o,e){if(C0(t,o,e))return 0;let n=1/0;const r=e.length;for(let s=0;s<r;s++){const a=e[s],d=e[(s+1)%r];n=Math.min(n,On(t,o,a[0],a[1],d[0],d[1]))}return n}function hp(t){const[o,e]=mn(t,0),n=Hn.cx,r=Hn.cz;for(let s=0;s+1<Nn.length;s++){const[a,d]=Nn[s],[l,p]=Nn[s+1],g=l-a,m=p-d,i=n*m-r*g;if(Math.abs(i)<1e-9)continue;const c=((a-o)*m-(d-e)*g)/i,f=((a-o)*r-(d-e)*n)/i;if(f>=-1e-4&&f<=1+1e-4)return c}return 8}function dp(t,o,e){const n=Gh(),r=V1.every(([s,a])=>Number.isFinite(s)&&Number.isFinite(a))?V1:cn.centreRowPalms.items.map(s=>s.at);{const s=o(n),a=o(t.base.junctionStone),d=o(t.base.ironBlack),l=o(t.concrete),p=o(t.base.lawn),g=y=>y<=134.58?-.95:y<=135.8?kt(-.95,-2.18,on(134.58,135.8,y)):y<=140.1?-2.18:kt(-2.18,-2.02,on(140.1,140.5,y)),m=y=>y<=134?.95:y<=135.8?kt(.95,2.02,on(134,135.8,y)):y<=140.1?2.02:kt(2.02,1.9,on(140.1,140.5,y)),i=y=>kt(0,.006,on(123,124.2,y)),c=(y,k,z=0)=>{const[S,u]=P0(y,k);return[S,_t(S,u)+z,u]},f=[],v=(y,k,z)=>{const S=Math.max(1,Math.ceil((k-y)/z));for(let u=0;u<S;u++)f.push(kt(y,k,u/S))};v(123,134,.5),v(134,134.58,.3),v(134.58,135.8,.3),v(135.8,140.1,.45),v(140.1,140.5,.25),f.push(140.5);for(let y=0;y+1<f.length;y++){const k=f[y],z=f[y+1],S=g(k),u=m(k),M=g(z),P=m(z),A=i(k),G=i(z),j=[S,S*.5,0,u*.5,u],_=[M,M*.5,0,P*.5,P];for(let q=0;q<4;q++)Pn(s,c(k,j[q],A),c(k,j[q+1],A),c(z,_[q+1],G),c(z,_[q],G));const I=c(k,S,A),E=c(z,M,G),T=c(k,u,A),L=c(z,P,G);s.quad([E[0],E[1]-.45,E[2]],[I[0],I[1]-.45,I[2]],I,E),s.quad([T[0],T[1]-.45,T[2]],[L[0],L[1]-.45,L[2]],L,T)}{const k=i(140.5),z=c(140.5,g(140.5),k),S=c(140.5,m(140.5),k);s.quad([S[0],S[1]-.45,S[2]],[z[0],z[1]-.45,z[2]],z,S)}const h=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const y of h)for(let k=0;k<y.segs;k++){const z=kt(y.o0,y.o1,k/y.segs),S=kt(y.o0,y.o1,(k+1)/y.segs);Z0(a,[c(y.s0,z,.011),c(y.s0,S,.011),c(y.s1,S,.011),c(y.s1,z,.011)],.04)}const w=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const y of w){const k=y.ls*.5,z=y.lo*.5;Z0(d,[c(y.s-k,y.o-z,.012),c(y.s-k,y.o+z,.012),c(y.s+k,y.o+z,.012),c(y.s+k,y.o-z,.012)],.03);const S=k-.035,u=z-.035,M=y.kind==="concrete"?l:d,P=y.kind==="concrete"?.015:.014;Z0(M,[c(y.s-S,y.o-u,P),c(y.s-S,y.o+u,P),c(y.s+S,y.o+u,P),c(y.s+S,y.o-u,P)],.025)}const x=(y,k,z,S,u,M)=>{for(let P=0;P<u;P++){const A=kt(y,k,P/u),G=kt(y,k,(P+1)/u);for(let j=0;j<M;j++){const _=kt(z,S,j/M),I=kt(z,S,(j+1)/M);Pn(p,c(A,_,.004),c(A,I,.004),c(G,I,.004),c(G,_,.004))}}};x(123,125.95,-4.85,-.95,4,4),x(125.95,134.58,-11.45,-.95,10,10)}{const s=o(n),a=o(t.base.painted),d=o(t.base.junctionStone),l=o(t.base.lawn),p=o(t.plaster);a2(s,Nn,.95,.95,1,2,(x,y)=>_t(x,y)+.003,.45,p);for(const x of Xd.flights){if(x.id==="picasso-path-cervantes-steps")continue;const y=x.foot,k=x.toward,z=s0(y,[k[0]-y[0],k[1]-y[1]]),S=0,u=x.risers,[M,P]=pt(z,S,0),[A,G]=pt(z,x.end,0),j=_t(M,P),_=_t(A,G),I=Math.max(.05,_-j),E=Math.min(j,_)-.25,T=-.95,L=x.across[1],q=(N,H,X)=>{const[ht,yt]=pt(z,N,H);return[ht,X,yt]};if(u[0]>S+.02){const N=j+.006;Z0(s,[q(S,T,N),q(S,L,N),q(u[0],L,N),q(u[0],T,N)],.032,N-.032),Z0(a,[q(S,T,N-.032),q(S,L,N-.032),q(u[0],L,N-.032),q(u[0],T,N-.032)],.1,E)}u.forEach((N,H)=>{const X=H+1<u.length?u[H+1]:x.end,[ht,yt]=pt(z,X,(T+L)*.5),jt=j+I*(H+1)/u.length+.008,Pt=H+1===u.length?_+.008:Math.max(jt,_t(ht,yt)+.008),It=Pt-.032;Z0(a,[q(N,T,It),q(N,L,It),q(X,L,It),q(X,T,It)],.1,E);const Ot=Math.min(N+.085,X);Z0(d,[q(N,T,Pt),q(N,L,Pt),q(Ot,L,Pt),q(Ot,T,Pt)],.032,It),X>Ot+.005&&Z0(s,[q(Ot,T,Pt),q(Ot,L,Pt),q(X,L,Pt),q(X,T,Pt)],.032,It)});const W=L,C=.95,F=8,V=Math.max(.1,x.end-S),B=N=>{const H=bo((N-S)/V,0,1),[X,ht]=pt(z,N,(W+C)*.5),yt=kt(j,_,H);return H<=.001||H>=.999?yt+.006:Math.max(yt,_t(X,ht))+.008};for(let N=0;N<F;N++){const H=kt(S,x.end,N/F),X=kt(S,x.end,(N+1)/F),ht=B(H),yt=B(X);Z0(s,[q(H,W,ht),q(H,C,ht),q(X,C,yt),q(X,W,yt)],.038),Z0(a,[q(H,W,ht-.038),q(H,C,ht-.038),q(X,C,yt-.038),q(X,W,yt-.038)],.1,E)}}const{offset:g,thickness:m,coping:i,below:c}=I1.wall,f=I1.lawnBelowPath;for(const[x,y]of I1.spans){const k=Math.max(2,Math.ceil((y-x)/1)),z=Array.from({length:k+1},(S,u)=>{const M=kt(x,y,u/k),P=hp(M),A=mn(M,P),G=mn(M,g),j=mn(M,g+m),_=mn(M,Math.max(g+m+.3,P-.95)),I=_t(A[0],A[1])-f,E=_t(G[0],G[1]),T=Math.min(E,I)-c,L=Math.max(I,E+.08)+i;return{outer:G,inner:j,edge:_,lawnY:I,footY:T,wallTopY:L}});za(p,z.map(S=>({left:S.outer,right:S.inner,base:S.footY,top:S.wallTopY})));for(let S=0;S+1<z.length;S++){const u=z[S],M=z[S+1],P=[(u.inner[0]+u.edge[0])*.5,(u.inner[1]+u.edge[1])*.5],A=[(M.inner[0]+M.edge[0])*.5,(M.inner[1]+M.edge[1])*.5];Pn(l,[u.inner[0],u.lawnY,u.inner[1]],[P[0],u.lawnY,P[1]],[A[0],M.lawnY,A[1]],[M.inner[0],M.lawnY,M.inner[1]]),Pn(l,[P[0],u.lawnY,P[1]],[u.edge[0],u.lawnY,u.edge[1]],[M.edge[0],M.lawnY,M.edge[1]],[A[0],M.lawnY,A[1]])}for(const S of[z[0],z[z.length-1]]){const u=U1([S.inner,S.edge],1,!1).map(P=>P.p),M=bc(u,!1);za(p,u.map((P,A)=>{const G=M[A].nx*.09,j=M[A].nz*.09,_=Math.min(_t(P[0],P[1]),S.lawnY)-c;return{left:[P[0]-G,P[1]-j],right:[P[0]+G,P[1]+j],base:_,top:Math.max(S.lawnY+i,_+.08)}}))}}const v=Do("picasso-west-lawn-strip");_o(l,v,1.5,(x,y)=>_t(x,y)+.04),ys(p,v,.12,.06,.45,_t,!0,1);const h=Do("picasso-west-brick-path"),w=o(t.base.terracotta);_o(w,h,1.5,(x,y)=>_t(x,y)+.012),Ls(w,h,1.5,(x,y)=>_t(x,y)+.012,.45);{const x=[h[1],h[2],h[3]],y=o(t.concrete),k=o(t.base.pot);ys(y,x,.18,.018,.22,_t,!1,.8);const z=.09,S=.11,u=.094;for(let M=0;M+1<x.length;M++){const P=x[M],A=x[M+1],G=Math.hypot(A[0]-P[0],A[1]-P[1]);if(G<.05)continue;const j=s0(P,[A[0]-P[0],A[1]-P[1]]),_=Math.max(1,Math.floor(G/S));for(let I=0;I<_;I++){const E=(I+.5)*(G/_)-u*.5,T=E+u,L=(q,W)=>{const[C,F]=pt(j,q,W);return[C,_t(C,F)+.03,F]};Z0(k,[L(E,-z),L(E,z),L(T,z),L(T,-z)],.06)}}}}{const s=o(t.asphalt),a=o(t.asphaltStripe),d=o(t.disabledBlue),l=o(t.concrete),p=o(t.plaster),g=o(t.base.soil),m=o(t.base.lawn),i=o(t.base.terracotta);_o(s,Ja,2,(G,j)=>_t(G,j)),Ls(s,Ja,2,(G,j)=>_t(G,j),.45),_o(s,Qa,2,(G,j)=>_t(G,j)-.002),Ls(s,Qa,2,(G,j)=>_t(G,j)-.002,.45);const c=(G,j)=>_t(G,j)+.016,f=.11;for(const[G,j]of[[2,74],[79,97.5]]){Go(a,Hn,G,j,2.95-f*.5,2.95+f*.5,1.2,.2,c);const _=Math.round((j-G)/2.5);for(let I=0;I<=_;I++){const E=I===_?j:G+I*2.5;Go(a,Hn,E-f*.5,E+f*.5,2.95-4.8,2.95,.2,1.2,c)}}const[v,h]=Yo.centreRow.points,w=Math.hypot(h[0]-v[0],h[1]-v[1]),x=s0(v,[h[0]-v[0],h[1]-v[1]]),y=r.map(([G,j])=>ge(x,G,j)[0]),k=(G,j)=>y.some(_=>Math.abs(G-_)<j),z=Math.ceil(w/1);for(let G=0;G<z;G++){const j=kt(0,w,G/z),_=kt(0,w,(G+1)/z);k((j+_)*.5,.65)||Go(a,x,j,_,-.06,.06,1,.2,c)}const S=Math.floor(w/2.5);for(let G=0;G<=S;G++){const j=Math.min(w,G*2.5);k(j,.85)||(Go(a,x,j-f*.5,j+f*.5,-4.8,0,.2,1.2,c),Go(a,x,j-f*.5,j+f*.5,0,4.8,.2,1.2,c))}const[u,M]=Yo.southRow.points,P=s0(u,[M[0]-u[0],M[1]-u[1]]),A=[0,3.2,6.4,8.9,11.4,14];Go(a,P,0,14,2.2-f*.5,2.2+f*.5,1,.2,c);for(const G of A)Go(a,P,G-f*.5,G+f*.5,-2.5,2.2,.2,1.2,c);for(const[G,j]of[[0,3.2],[3.2,6.4]]){const _=(G+j)*.5,I=-.25,E=.68;Go(d,P,_-E,_+E,I-E,I+E,E,E,c);const T=(C,F)=>_t(C,F)+.02,L=.09;Go(a,P,_-E-L,_+E+L,I-E-L,I-E,E,.1,T),Go(a,P,_-E-L,_+E+L,I+E,I+E+L,E,.1,T),Go(a,P,_-E-L,_-E,I-E,I+E,.1,E,T),Go(a,P,_+E,_+E+L,I-E,I+E,.1,E,T);const q=(C,F)=>{const[V,B]=pt(P,_-C,I+F);return[V,T(V,B),B]},W=(C,F,V,B)=>{Pn(a,q(C,V),q(F,V),q(F,B),q(C,B))};{const N=q(-.1,.34);for(let H=0;H<8;H++){const X=H/8*Math.PI*2,ht=(H+1)/8*Math.PI*2,yt=q(-.1+Math.cos(X)*.075,.34+Math.sin(X)*.075),jt=q(-.1+Math.cos(ht)*.075,.34+Math.sin(ht)*.075);ji(a,N,yt,jt,[N[0],N[2]],[yt[0],yt[2]],[jt[0],jt[2]])}}W(-.14,-.055,-.04,.23),W(-.08,.16,.07,.145),W(-.14,.21,-.06,.02),Pn(a,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),W(.26,.4,-.34,-.265);{const N=115*Math.PI/180,H=348*Math.PI/180,X=12;for(let ht=0;ht<X;ht++){const yt=kt(N,H,ht/X),jt=kt(N,H,(ht+1)/X),Pt=Math.cos(yt),It=Math.sin(yt),Ot=Math.cos(jt),$t=Math.sin(jt);Pn(a,q(-.1+Pt*.14,-.17+It*.14),q(-.1+Pt*.22,-.17+It*.22),q(-.1+Ot*.22,-.17+$t*.22),q(-.1+Ot*.14,-.17+$t*.14))}}}{const E=V=>-.32*Math.sin(bo((V-1.5)/7,0,1)*Math.PI),T=V=>{const[B,N]=pt(P,V,1.95),H=_t(B,N)+.008,X=2.38+E(V),ht=Math.max(X+.92,3.28),[yt,jt]=pt(P,V,X),[Pt,It]=pt(P,V,ht),Ot=Math.max(_t(yt,jt)+.28,_t(Pt,It)+.16);return{yFoot:H,yTop:Ot}},L=T(2.452),q=T(3.948),W=Math.min(L.yFoot,q.yFoot)-.14,C=(V,B,N,H)=>{const[X,ht]=pt(P,V,B);return[X,kt(H.yFoot,H.yTop,N),ht]},F=4;for(let V=0;V<F;V++){const B=V/F,N=(V+1)/F,H=kt(1.95,3.25,B),X=kt(1.95,3.25,N);Z0(l,[C(2.452,H,B,L),C(2.452,X,N,L),C(3.948,X,N,q),C(3.948,H,B,q)],.14,W)}}{const[G,j]=xo.binYard.front,_=s0(G,[j[0]-G[0],j[1]-G[1]]);Go(a,_,5.2,7.3,-2.35,-2.25,1,.1,c),Go(a,_,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const j=$2,I=j-.24,[E,T]=Ur,L=Array.from({length:36},(F,V)=>{const B=V/36*Math.PI*2,N=Math.cos(B),H=Math.sin(B),X=[E+N*j,T+H*j],ht=[E+N*I,T+H*I],yt=_t(X[0],X[1]),jt=_t(ht[0],ht[1]);return{left:X,right:ht,base:Math.min(yt,jt)-.12,top:Math.max(yt,jt)+.18}});Eh(p,L);const q=3,W=(F,V)=>{const B=V/36*Math.PI*2,N=E+Math.cos(B)*F,H=T+Math.sin(B)*F;return[N,_t(N,H)+.14,H]},C=[E,_t(E,T)+.14,T];for(let F=0;F<36;F++){const V=(F+1)%36,B=(I+.02)/q,N=W(B,F),H=W(B,V);ji(g,C,H,N,[E,T],[H[0],H[2]],[N[0],N[2]]);for(let X=1;X<q;X++){const ht=(I+.02)*X/q,yt=(I+.02)*(X+1)/q;Pn(g,W(ht,F),W(yt,F),W(yt,V),W(ht,V))}}}for(const[G,j]of r){const _={ox:G,oz:j,ax:x.ax,az:x.az,cx:x.cx,cz:x.cz},I=.44,E=[pt(_,-I,-I),pt(_,I,-I),pt(_,I,I),pt(_,-I,I)];ys(p,E,.12,.16,.1,_t,!0,.5);const T=.4,L=_t(G,j)+.13,q=(W,C)=>{const[F,V]=pt(_,W,C);return[F,L,V]};Z0(g,[q(-T,-T),q(-T,T),q(T,T),q(T,-T)],.14)}{const G=Do("picasso-gatehouse-island"),j=Do("picasso-gatehouse-lawn");_o(i,G,1.5,(I,E)=>_t(I,E)+.15),ys(p,G,.18,.165,.12,_t,!0,.8),_o(m,j,1.2,(I,E)=>_t(I,E)+.195),ys(p,j,.14,.215,.08,_t,!0,.8);const _=Do("picasso-entry-planter");_o(g,_,1,(I,E)=>_t(I,E)+.22),ys(p,_,.18,.25,.12,_t,!0,.7)}}{const s=o(t.azulejo),a=o(t.base.terracotta),d=o(t.plaster),l=o(t.base.soil),p=o(t.gravel),g=o(t.base.coping),m=o(t.base.poolTile),[i,c]=Yo.southRow.points,f=s0(i,[c[0]-i[0],c[1]-i[1]]),v=[-f.cx,0,-f.cz],h=-1.2,w=2.45,x=3.95,y=13.4,k=E=>{const T=bo((E-1.5)/7,0,1);return-.32*Math.sin(T*Math.PI)},z=E=>{const T=2.38+k(E),L=T+.44,q=Math.max(L+.48,3.28),[W,C]=pt(f,E,T),[F,V]=pt(f,E,L),[B,N]=pt(f,E,q),H=_t(W,C),X=Math.max(H+.28,_t(B,N)+.16),ht=(H+X)*.5;return{c1:T,c2:L,c3:q,x1:W,z1:C,x2:F,z2:V,x3:B,z3:N,y0:H,y1:ht,y2:X}},S=[[h,w,8],[x,y,20]];for(const[E,T,L]of S){for(let q=0;q<L;q++){const W=kt(E,T,q/L),C=kt(E,T,(q+1)/L),F=z(W),V=z(C);ma(s,[F.x1,F.y0-.02,F.z1],[V.x1,V.y0-.02,V.z1],[V.x1,V.y1-.025,V.z1],[F.x1,F.y1-.025,F.z1],[W,0],[C,0],[C,.154],[W,.154],v);const[B,N]=pt(f,W,F.c1-.02),[H,X]=pt(f,C,V.c1-.02);Z0(a,[[B,F.y1,N],[F.x2,F.y1,F.z2],[V.x2,V.y1,V.z2],[H,V.y1,X]],.032),ma(s,[F.x2,F.y1,F.z2],[V.x2,V.y1,V.z2],[V.x2,V.y2-.025,V.z2],[F.x2,F.y2-.025,F.z2],[W,0],[C,0],[C,.154],[W,.154],v);const[ht,yt]=pt(f,W,F.c2-.02),[jt,Pt]=pt(f,C,V.c2-.02);Z0(a,[[ht,F.y2,yt],[F.x3,F.y2,F.z3],[V.x3,V.y2,V.z3],[jt,V.y2,Pt]],.035)}for(const[q,W]of[[E,E+.06],[T-.06,T]]){const C=z(q),F=z(W),V=Math.min(C.y0,F.y0)-.14,B=(N,H,X)=>{const[ht,yt]=pt(f,N,H);return[ht,X,yt]};Z0(d,[B(q,C.c1+.004,C.y1-.025),B(q,C.c2+.004,C.y1-.025),B(W,F.c2+.004,F.y1-.025),B(W,F.c1+.004,F.y1-.025)],.12,V),Z0(d,[B(q,C.c2+.004,C.y2-.025),B(q,C.c3,C.y2-.025),B(W,F.c3,F.y2-.025),B(W,F.c2+.004,F.y2-.025)],.14,V)}}const u=es.parterre.corners,M=Do("picasso-formal-garden-courtyard"),[P]=ge(f,Us[0][0],Us[0][1]),[A]=ge(f,Us[1][0],Us[1][1]),G=[pt(f,P,3.25),pt(f,A,3.25),M[1],M[0],M[10],M[9],Us[3],Us[4]],j=(E,T)=>{const[L,q]=ge(f,E,T),W=_t(E,T);if(L>=h-.5&&L<=y+.5&&q<5.65){const C=z(bo(L,h,y)),F=Math.max(.02,C.y2-_t(C.x3,C.z3));return W+kt(F,.02,on(3.25,5.65,q))}return W+.02};_o(a,G,1.8,j),Ls(a,G,1.8,j,.45),_o(a,M,1.8,(E,T)=>_t(E,T)+.02,[u]),Ls(a,M,1.8,(E,T)=>_t(E,T)+.02,.45);const _=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];ys(d,_,.2,.24,.12,_t,!0,.7),_o(l,ei(_,.08),1,(E,T)=>_t(E,T)+.18);const I=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];ys(d,I,.2,.24,.12,_t,!0,.7),_o(l,ei(I,.08),1,(E,T)=>_t(E,T)+.18),ys(d,u,es.parterre.kerb.width,es.parterre.kerb.height,.14,_t,!0,.9),_o(p,ei(u,es.parterre.kerb.width*.45),1.5,(E,T)=>_t(E,T)+.04);{const{centre:E,outerRadius:T,rimHeight:L,tierHeight:q}=es.parterre.fountain,[W,C]=E,F=_t(W,C)+.04,V=T-.2,B=[[T+.04,-.1],[T,L-.06],[T+.05,L-.05],[T+.05,L],[V-.02,L],[V-.02,L-.06],[V,L-.06],[V,.08]];r2(g,W,F,C,B,32),c2(m,W,F+L-.08,C,V-.01,32),r2(g,W,F,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),c2(m,W,F+.92,C,.56,24)}}{const s=o(t.asphalt),a=o(t.concrete),d=o(t.laneConcrete),l=o(t.base.junctionStone),p=o(t.base.ironBlack),g=o(t.castIronGrate),m=o(t.base.terracotta),i=[Br[0],...Vr];a2(s,i,3.2,3.2,1.5,4,_t,.45),Go(s,is,0,24,-12,-3,2,2.25,(y,k)=>_t(y,k)-.005,(y,k,z,S)=>[z,S]);const c=Do("picasso-hotel-apron");_o(s,c,2,(y,k)=>_t(y,k)-.004),Ls(s,c,2,(y,k)=>_t(y,k)-.004,.45);const f=Do("picasso-beach-road-forecourt");_o(s,f,2,(y,k)=>_t(y,k)-.004),Ls(s,f,2,(y,k)=>_t(y,k)-.004,.45);{const y=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],k=(z,S)=>{const[u]=F1(z,S),[M,P]=co(bo(u,24,68),7.2);return Math.min(_t(z,S),_t(M,P)+.08)-.007};_o(s,y,1.5,k),Ls(s,y,1.5,k,.55)}const v=Do("picasso-service-pavement");_o(a,v,1.2,(y,k)=>_t(y,k)+.12),Ls(a,v,1.2,(y,k)=>_t(y,k)+.12,.48);const h=[v[0],v[14],v[13],v[12]];ys(l,h,.14,.125,.45,_t,!1,.8);{const y=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],k=[];for(let u=0;u+1<y.length;u++){const[M,P,A,G]=y[u],[j,_,I,E]=y[u+1],T=Math.max(2,Math.ceil((j-M)/1.4));for(let L=0;L<T;L++){const q=L/T,W=(L+1)/T,C=kt(M,j,q),F=kt(M,j,W),V=kt(P,_,q),B=kt(P,_,W),N=kt(A,I,q),H=kt(A,I,W),X=_t(...co(C,V))+kt(G,E,q),ht=_t(...co(F,B))+kt(G,E,W),[yt,jt]=co(C,V),[Pt,It]=co(F,B),[Ot,$t]=co(C,N),[xe,Wt]=co(F,H);u===0&&L===0&&k.push([yt,jt]),k.push([Pt,It]),Z0(a,[[Ot,X,$t],[yt,X,jt],[Pt,ht,It],[xe,ht,Wt]],.52)}}ys(l,k,.14,.09,.48,_t,!1,.8);const z=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],S=[];for(let u=0;u+1<z.length;u++){const M=z[u],P=z[u+1],A=Math.hypot(P[0]-M[0],P[1]-M[1]);if(A<.05)continue;const G=s0(M,[P[0]-M[0],P[1]-M[1]]),j=Math.max(2,Math.ceil(A/1.4));for(let _=0;_<j;_++){const I=kt(0,A,_/j),E=kt(0,A,(_+1)/j),[T,L]=pt(G,I,-.78),[q,W]=pt(G,E,-.78),[C,F]=pt(G,I,.3),[V,B]=pt(G,E,.3),N=_t(T,L)+.06,H=_t(q,W)+.06;_===0&&S.push([T,L]),S.push([q,W]),Z0(a,[[C,N,F],[T,N,L],[q,H,W],[V,H,B]],.52)}}ys(l,S,.14,.07,.48,_t,!1,.8)}{const y=xo.binStoreDetails.street.ramp,k=.13,z=k+y.width,S=4,u=(M,P,A)=>{const[G,j]=co(M,P);return[G,_t(G,j)+A,j]};for(let M=0;M<S;M++){const P=kt(y.to,y.from,M/S),A=kt(y.to,y.from,(M+1)/S),G=kt(.01,y.rise,M/S),j=kt(.01,y.rise,(M+1)/S);Z0(a,[u(P,z,G),u(P,k,G),u(A,k,j),u(A,z,j)],.14)}Z0(a,[u(0,z,y.rise),u(0,k,y.rise),u(1.55,k,y.rise),u(1.55,z,y.rise)],.14)}const w=Do("picasso-beach-lane-concrete");_o(a,w,1.6,(y,k)=>_t(y,k)-.008),Ls(a,w,1.6,(y,k)=>_t(y,k)-.008,.45),Go(d,$a,0,Ba,-1.7,1.7,1,.85,(y,k)=>_t(y,k)+.004,(y,k)=>[y,-k]);{const y=Ba-.55,k=Math.ceil(y/1),z=(S,u,M)=>{const[P,A]=Cs(S,u);return[P,_t(P,A)+M,A]};for(let S=0;S<k;S++){const u=kt(0,y,S/k),M=kt(0,y,(S+1)/k);Z0(a,[z(u,-1.65,.12),z(u,-2.95,.12),z(M,-2.95,.12),z(M,-1.65,.12)],.48)}ys(l,[Cs(0,-1.65),Cs(y,-1.65)],.14,.125,.45,_t,!1,1)}const x=(y,k,z,S)=>{const u=z*.5,M=S*.5,P=k-u,A=k+u,G=y-M,j=y+M,_=(H,X)=>_t(...Cs(H,X)),[I,E,T,L]=[_(G,P),_(G,A),_(j,P),_(j,A)],q=(H,X,ht)=>{const[yt,jt]=Cs(H,X),Pt=(X-P)/(A-P);return[yt,kt(kt(I,E,Pt),kt(T,L,Pt),(H-G)/(j-G))+ht,jt]},W=.035,C=Math.max(4,Math.round(z/.5));Z0(p,[q(G,A,.008),q(G,P,.008),q(j,P,.008),q(j,A,.008)],.045),Z0(p,[q(G,A,.015),q(G,P,.015),q(G+W,P,.015),q(G+W,A,.015)],.04),Z0(p,[q(j-W,A,.015),q(j-W,P,.015),q(j,P,.015),q(j,A,.015)],.04),Z0(p,[q(G,P+W,.015),q(G,P,.015),q(j,P,.015),q(j,P+W,.015)],.04),Z0(p,[q(G,A,.015),q(G,A-W,.015),q(j,A-W,.015),q(j,A,.015)],.04);const F=P+W,V=A-W,B=G+W,N=j-W;for(let H=0;H<C;H++){const X=kt(F,V,H/C),ht=kt(F,V,(H+1)/C),yt=H/C*z,jt=(H+1)/C*z;ec(g,q(B,X,.016),q(B,ht,.016),q(N,ht,.016),q(N,X,.016),[yt,0],[jt,0],[jt,.5],[yt,.5])}};x(16,0,3.3,.38);{const[y,k]=wn.mouth.grate.centre,[z,S]=ge($a,y,k);x(z,-S,wn.mouth.grate.length,wn.mouth.grate.width)}Go(m,$a,34.95,Ba,-5.5,6.5,.55,.85,(y,k)=>_t(y,k)-.02,(y,k,z,S)=>[z,S]),Go(m,$a,Ba,40,-5.5,6.5,.85,.85,(y,k)=>_t(y,k)+.003,(y,k,z,S)=>[z,S]),Ls(m,[Cs(34.95,5.5),Cs(34.95,-6.5),Cs(40,-6.5),Cs(40,5.5)],1.5,(y,k)=>_t(y,k)-.02,.45)}{const s=o(e),a=[Br[0],...Vr],d=[P0(123,0),P0(140.5,0)],l=Do("picasso-service-pavement"),p=[Ja,Qa,Us,Do("picasso-formal-garden-courtyard"),l,Do("picasso-hotel-apron"),Do("picasso-beach-road-forecourt"),Do("picasso-beach-lane-concrete"),Do("picasso-west-lawn-strip"),Do("picasso-west-brick-path")],g=(k,z)=>{let S=Math.min(Math.max(0,gs(k,z,a)-3.2),Math.max(0,gs(k,z,Nn)-1),Math.max(0,gs(k,z,N1)-3),Math.max(0,gs(k,z,d)-2.2));if(S>0){for(const T of p)if(S=Math.min(S,lp(k,z,T)),S===0)break}const u=on(-112,-118,k)*on(-32,-38,z),M=kt(.1,.12,u);let P=S<=4?.35:kt(.35,M,on(4,8,S)),A=_t(k,z);const[G,j]=F1(k,z),_=k>=-15&&k<=12&&z>=45&&z<=78,I=G>=20&&G<=78&&j>=-4&&j<=8;if((_||I)&&(P=Math.max(P,.45),I||j<=9.5)){const[T,L]=co(bo(G,20,74),7.5);A=Math.min(A,_t(T,L))}let E=A-P;return z>=100&&k>=10?E=Math.min(E,-2.65):z>=102.5&&k>=-60&&(E=Math.min(E,-2.05)),E},m=P0(123,-6),i=P0(123,3),c=Math.max(-75,P0(123,0)[0]+18),f=[m,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Ro.z0],[Ro.x1,Ro.z0],[Ro.x1,Ro.z1],[-84,Ro.z1],[-84,34],i];_o(s,f,2,g,[l]);const v=(k,z,S)=>{const u=U1(k,z,!1),M=(P,A,G,j,_,I,E,T,L)=>{const q=Math.max(_,E),W=Math.max(I,T),C=Math.min(_,E)-.04,F=Math.min(I,T)-.04,B=_+I>=E+T?L:[-L[0],0,-L[2]];ma(s,[P[0],C,P[1]],[A[0],F,A[1]],[A[0],W,A[1]],[P[0],q,P[1]],[G,C],[j,F],[j,W],[G,q],B)};for(let P=0;P+1<u.length;P++){const A=u[P].p,G=u[P+1].p,j=u[P].s,_=u[P+1].s,I=G[0]-A[0],E=G[1]-A[1],T=Math.hypot(I,E);if(T<1e-5)continue;const L=[-E/T,0,I/T],q=g(A[0],A[1]),W=g(G[0],G[1]),C=S(A[0],A[1]),F=S(G[0],G[1]),V=q-C,B=W-F;if(V*B<-1e-6){const N=-V/(B-V),H=[kt(A[0],G[0],N),kt(A[1],G[1],N)],X=kt(j,_,N),ht=kt(q,W,N);M(A,H,j,X,q,ht,C,ht,L),M(H,G,X,_,ht,W,ht,F,L)}else M(A,G,j,_,q,W,C,F,L)}};v([[-145,-35],[-118,-35],m],1,()=>0),v([i,[-84,34],[-84,Ro.z1],[c,Ro.z1]],1,()=>0);const h=-.27-.014,w=[-6,-5,-4,-3,-2,-1,0,1,2,3],x=w.map(k=>P0(123,k)),y=k=>k<=-5?kt(0,h,bo(k+6,0,1)):k>=2?kt(h,0,bo(k-2,0,1)):h;for(let k=0;k+1<w.length;k++){const z=w[k],S=w[k+1],u=x[k],M=x[k+1],P=M[0]-u[0],A=M[1]-u[1],G=Math.hypot(P,A);if(G<1e-5)continue;const j=[-A/G,0,P/G],_=g(u[0],u[1]),I=g(M[0],M[1]),E=y(z),T=y(S),L=_-E,q=I-T,W=(C,F,V,B,N,H,X,ht)=>{const yt=Math.max(N,X),jt=Math.max(H,ht),Pt=Math.min(N,X)-.04,It=Math.min(H,ht)-.04,Ot=N+H>=X+ht?j:[-j[0],0,-j[2]];ma(s,[C[0],Pt,C[1]],[F[0],It,F[1]],[F[0],jt,F[1]],[C[0],yt,C[1]],[V,Pt],[B,It],[B,jt],[V,yt],Ot)};if(L*q<-1e-6){const C=-L/(q-L),F=[kt(u[0],M[0],C),kt(u[1],M[1],C)],V=kt(z,S,C),B=kt(_,I,C);W(u,F,z,V,_,B,E,B),W(F,M,V,S,B,I,B,T)}else W(u,M,z,S,_,I,E,T)}}{const s=o(t.sea),a=-120,d=220,l=106,p=330,g=-2.6,m=1.2,i=12,c=8;for(let f=0;f<i;f++){const v=kt(a,d,f/i),h=kt(a,d,(f+1)/i);for(let w=0;w<c;w++){const x=kt(l,p,w/c),y=kt(l,p,(w+1)/c),k=kt(g,m,w/c),z=kt(g,m,(w+1)/c);ec(s,[v,k,x],[h,k,x],[h,z,y],[v,z,y],[v,x],[h,x],[h,y],[v,y])}}}}const vo=`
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
`;function fp(t){if(typeof document>"u")return Ne({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(a,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let d=64;d<o.width;d+=64)n.beginPath(),n.moveTo(d,8),n.lineTo(d,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const r=new H1(o);r.anisotropy=4,r.needsUpdate=!0;const s=Ne({key:`x3-sign-${t}`,uniforms:{uSign:{value:r}},surface:vo+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return s.name=`x3-sign-${t}`,s}function pp(t){const o=new Map,e=A=>{let G=o.get(A);return G||(G=fp(A),o.set(A,G)),G},n=Ne({key:"x3-asphalt",surface:vo+`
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
}`}),r=Ne({key:"x3-stripe",surface:vo+`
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
}`}),s=Ne({key:"x3-blue-paint",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=Ne({key:"x3-concrete",surface:vo+`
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
}`}),d=Ne({key:"x3-lane-concrete",surface:vo+`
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
}`}),l=Ne({key:"x3-azulejo",surface:vo+`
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
}`}),p=Ne({key:"x3-gravel",surface:vo+`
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
}`}),g=Ne({key:"x3-bin-dado",surface:vo+`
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
}`}),m=Ne({key:"x3-plaster",surface:vo+`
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
}`}),i=Ne({key:"x3-sandstone",surface:vo+`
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
}`}),c=Ne({key:"x3-red-stripe",surface:vo+`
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
}`}),f=Ne({key:"x3-blue-bollard",surface:vo+`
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
}`}),v=Ne({key:"x3-car-paint",surface:vo+`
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
}`}),h=Ne({key:"x3-car-glass",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),w=Ne({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),x=Ne({key:"x3-yellow-bin",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),y=Ne({key:"x3-green-igloo",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),k=Ne({key:"x3-grey-bin",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),z=Ne({key:"x3-maroon-metal",surface:vo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),S=Ne({key:"x3-foliage",params:{side:jo},translucency:!0,surface:vo+`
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
}`}),u=Ne({key:"x3-sea",surface:`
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
}`}),M=Ne({key:"x3-breeze-block",surface:vo+`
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
}`}),P=Ne({key:"x3-cast-grate",surface:vo+`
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
}`});return{base:t,asphalt:n,asphaltStripe:r,disabledBlue:s,concrete:a,laneConcrete:d,azulejo:l,gravel:p,binDado:g,plaster:m,sandstone:i,redStripe:c,blueBollard:f,carPaint:v,carGlass:h,tyre:w,yellowBin:x,greenIgloo:y,greyBin:k,maroonMetal:z,leaf:S,sea:u,breezeBlock:M,castIronGrate:P,sign:e}}const Gt=(t,o,e)=>new rt(t,o,e);function up(t,o,e){let n=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[a,d]=e[s],[l,p]=e[s+1],g=l-a,m=p-d,i=g*g+m*m,c=i>1e-9?Math.max(0,Math.min(1,((t-a)*g+(o-d)*m)/i)):0,f=a+g*c,v=d+m*c,h=(t-f)*(t-f)+(o-v)*(o-v);h<r&&(r=h,n=[f,v])}return n}function oi(t,o){const[e,n]=up(t,o,Nn);return _t(e,n)-.03}function X0(t,o,e,n,r,s,a,d,l,p,g){const m=-r,i=n,c=(f,v,h)=>[o+n*f+m*h,v,e+r*f+i*h];t.quad(c(s,p,l),c(a,p,l),c(a,g,l),c(s,g,l)),t.quad(c(a,p,d),c(s,p,d),c(s,g,d),c(a,g,d)),t.quad(c(a,p,l),c(a,p,d),c(a,g,d),c(a,g,l)),t.quad(c(s,p,d),c(s,p,l),c(s,g,l),c(s,g,d)),t.quad(c(s,g,l),c(a,g,l),c(a,g,d),c(s,g,d)),t.quad(c(s,p,d),c(a,p,d),c(a,p,l),c(s,p,l))}function ss(t,o,e){const[n,r,s,a]=o,[d,l,p,g]=e;t.quad(a,s,p,g),t.quad(r,n,d,l),t.quad(s,r,l,p),t.quad(n,a,g,d),t.quad(g,p,l,d),t.quad(n,r,s,a)}function yc(t,o,e,n,r,s,a,d){const l=new rt(-Math.sin(e),0,Math.cos(e)).multiplyScalar(r*.5),p=o.clone().add(new rt(Math.cos(e)*n,s-a,Math.sin(e)*n)),g=o.clone().lerp(p,.48);g.y+=a*.28,t.seed=d,t.quad(D0(o),D0(g.clone().add(l)),D0(p),D0(g.sub(l)))}function oo(t,o,e,n,r,s,a,d){const l=e.clone().normalize(),p=Math.abs(l.y)>.92?Gt(1,0,0):Gt(0,1,0),g=l.clone().cross(p).normalize(),m=g.clone().cross(l).normalize(),i=Math.cos(s),c=Math.sin(s),f=g.clone().multiplyScalar(i).addScaledVector(m,c).multiplyScalar(r*.5),v=m.clone().multiplyScalar(i).addScaledVector(g,-c),h=o.clone().addScaledVector(l,n),w=o.clone().addScaledVector(l,n*.48).addScaledVector(v,a);t.seed=d,t.quad(D0(o),D0(w.clone().add(f)),D0(h),D0(w.clone().sub(f)))}function oc(t,o,e,n,r,s,a,d,l,p,g){const m=n.clone().addScaledVector(r,s);Zt(t,n,m,.011,.004,4);for(let i=0;i<l;i++){const c=.25+.75*i/Math.max(1,l-1),f=n.clone().lerp(m,c),v=i*2.39996+e()*.55,h=a*b(e,.78,1.22),w=d*b(e,.8,1.2),x=h*b(e,.22,.65),y=h*b(e,.16,.44);yc(o,f,v,h,w,x,y,b(e,p,g))}}function nn(t,o,e,n,r,s,a,d=18,l){const p=l??_t(r,s),g=n()*Math.PI*2,m=b(n,.18,.52),i=11;let c=Gt(r,p-.18,s);for(let h=1;h<=i;h++){const w=h/i,x=Math.sin(w*Math.PI*.78)*m,y=Gt(r+Math.cos(g)*x,p-.18+(a+.18)*w,s+Math.sin(g)*x),k=kt(.29,.145,(h-1)/i)*(h===1?1.12:1),z=kt(.29,.145,w)*(1+.05*(h%2*2-1));Zt(t,c,y,k,z,7),c=y}const f=c.clone().add(Gt(0,.34,0));Zt(t,c.clone().add(Gt(0,-.18,0)),f,.21,.16,7);for(let h=0;h<6;h++){const w=h/6*Math.PI*2+n()*.3,x=c.clone().add(Gt(Math.cos(w)*.14,-.08,Math.sin(w)*.14)),y=c.clone().add(Gt(Math.cos(w)*.44,-.68-n()*.28,Math.sin(w)*.44));Zt(t,x,y,.036,.012,4)}const v=c.clone().add(Gt(0,.18,0));for(let h=0;h<d;h++){const w=h<5?0:h<12?1:2,x=h*2.39996+n()*.28,y=Math.cos(x),k=Math.sin(x),z=-k,S=y,u=(w===0?1.85:w===1?2.55:2.35)*b(n,.88,1.14),M=w===0?1.35:w===1?.72:.12,P=w===0?-.15:w===1?-.85:-1.55,A=5;let G=v.clone();for(let j=1;j<=A;j++){const _=j/A,I=Math.sin(_*Math.PI*.85)*M+_*_*P,E=v.clone().add(Gt(y*u*_,I,k*u*_));Zt(o,G,E,kt(.028,.008,(j-1)/A),kt(.028,.005,_),4);const T=j===1?1:2;for(let L=0;L<T;L++){const q=(L+.5)/T,W=(j-1+q)/A;if(W<.16)continue;const C=G.clone().lerp(E,q),F=Math.sin(Math.min(1,(W-.12)/.88)*Math.PI),V=(.36+.44*F)*b(n,.88,1.12),B=.055+.03*F,N=b(n,.55,.88);for(const H of[-1,1]){const X=Gt(z*H*.76+y*.48,.24-.55*W,S*H*.76+k*.48).normalize(),ht=C.clone().addScaledVector(X,V*.52);ht.y+=.05;const yt=C.clone().addScaledVector(X,V);yt.y-=V*.36;const jt=Gt(y*B*.5,.02,k*B*.5);e.seed=N,e.quad(D0(C),D0(ht.clone().add(jt)),D0(yt),D0(ht.clone().sub(jt)))}}G=E}}}function Ea(t,o,e,n,r,s,a,d=0){const l=_t(r,s)+d,p=1.05*a,g=Gt(r,l-.16-d,s),m=Gt(r+b(n,-.06,.06),l+p,s+b(n,-.06,.06));Zt(t,g,m,.19*a,.15*a,7);const i=13;for(let c=0;c<i;c++){const f=c*2.39996+n()*.25,v=c<4?.88:c<9?.52:.16,h=(.72+n()*.28)*a,w=Math.cos(f),x=Math.sin(f),y=m.clone().add(Gt(w*h*Math.cos(v),Math.sin(v)*h,x*h*Math.cos(v)));Zt(o,m,y,.022*a,.014*a,4);const k=(.62+n()*.16)*a;for(let z=-3;z<=3;z++){const S=f+z*.26,u=k*(1-Math.abs(z)*.07),M=(.24-Math.abs(z)*.04)*a,P=(.28+Math.abs(z)*.05)*a;yc(e,y,S,u,.095*a,M,P,b(n,.42,.78))}}}function mp(t,o,e,n,r,s,a=.16){const d=_t(n,r),l=d+a,p=Gt(n,l+.68,r);Zt(t,Gt(n,d-.15,r),p,.19,.135,8);const g=Gt(n,l+s,r);Zt(o,p.clone().add(Gt(0,-.06,0)),g,.115,.062,6);for(let m=0;m<18;m++){const i=m*2.39996+b(e,-.18,.18),c=m/18,f=Gt(n+Math.cos(i)*.05,l+.56+c*.55,r+Math.sin(i)*.05),v=.28+b(e,.14,.62),h=n+Math.cos(i)*v,w=r+Math.sin(i)*v,x=Gt(h,f.y+b(e,.16,.34),w),y=l+s*b(e,.62,.98),k=Gt(h+Math.cos(i)*.05,y,w+Math.sin(i)*.05);if(Zt(o,f,x,.088,.072,6),Zt(o,x,k,.074,.042,6),m%2===0){const z=x.clone().lerp(k,.38),S=z.x+Math.cos(i+.35)*.22,u=z.z+Math.sin(i+.35)*.22,M=Gt(S,z.y+.16,u),P=Gt(S,y-b(e,.12,.36),u);Zt(o,z,M,.058,.048,6),Zt(o,M,P,.05,.03,6)}}}function si(t,o,e,n,r,s,a=0){const d=_t(n,r),l=Gt(n,d+a+.42*s,r);Zt(t,Gt(n,d-.14,r),l,.085*s,.065*s,6);for(let p=0;p<20;p++){const g=p/20,m=p*2.39996+e()*.2,i=(.58+.26*(1-Math.abs(g-.5)))*s,c=(.58*g-.06)*s,f=.07*s,v=l.clone().add(Gt(0,(g-.5)*.14*s,0));yc(o,v,m,i,.075*s,c,f,b(e,.32,.65))}}function sc(t,o,e,n,r,s=20,a=1,d=1){const l=r.length;if(l<2)return;const p=[];for(let i=0;i<l;i++){const c=r[Math.max(0,i-1)],f=r[Math.min(l-1,i+1)],v=f[0]-c[0],h=f[1]-c[1],w=Math.hypot(v,h)||1;p.push([h/w,-v/w])}const g=s+1,m=t.vertexCount;for(let i=0;i<l;i++){const[c,f]=r[i],[v,h]=p[i],w=d>1e-6?Math.max(0,Math.min(1,f/d)):0;for(let x=0;x<=s;x++){const y=x/s*Math.PI*2,k=Math.cos(y),z=Math.sin(y),S=x/s*a;t.vertex([o+k*c,e+f,n+z*c],c<1e-5?[0,h>=0?1:-1,0]:[k*v,h,z*v],S,w)}}for(let i=0;i+1<l;i++)for(let c=0;c<s;c++){const f=m+i*g+c,v=m+i*g+c+1,h=m+(i+1)*g+c,w=m+(i+1)*g+c+1;t.tri(v,f,h),t.tri(v,h,w)}}function Ta(t,o,e,n,r,s,a,d=10,l=6){const p=d+1,g=t.vertexCount;for(let m=0;m<=l;m++){const i=-Math.PI*.5+m/l*Math.PI,c=Math.cos(i),f=Math.sin(i);for(let v=0;v<=d;v++){const h=v/d*Math.PI*2,w=Math.cos(h),x=Math.sin(h),y=w*c,k=f,z=x*c;t.vertex([o+y*r,e+k*s,n+z*a],[y,k,z],v/d,m/l)}}for(let m=0;m<l;m++)for(let i=0;i<d;i++){const c=g+m*p+i,f=g+m*p+i+1,v=g+(m+1)*p+i,h=g+(m+1)*p+i+1;t.tri(f,c,v),t.tri(f,v,h)}}function gp(t,o,e=2){let n=t.map(r=>[r[0],r[1]]);for(let r=0;r<e&&!(n.length<3);r++){const s=[];o||s.push(n[0]);const a=o?n.length:n.length-1;for(let d=0;d<a;d++){const l=n[d],p=n[(d+1)%n.length];s.push([l[0]*.75+p[0]*.25,l[1]*.75+p[1]*.25]),s.push([l[0]*.25+p[0]*.75,l[1]*.25+p[1]*.75])}o||s.push(n[n.length-1]),n=s}return n}function Xa(t,o,e,n,r,s,a,d=0,l=.12,p=.38,g=2,m){const i=g>0?gp(n,a,g):[...n],c=i.length;if(c<(a?3:2))return;const v=r*.82*.5,h=s*.93,w=Math.min(.1,h*.2),x=Math.min(.075,v*.28),y=[];for(let u=0;u<c;u++){const M=i[a?(u-1+c)%c:Math.max(0,u-1)],P=i[u],A=i[a?(u+1)%c:Math.min(c-1,u+1)];let G=P[0]-M[0],j=P[1]-M[1];const _=Math.hypot(G,j);_>1e-6&&(G/=_,j/=_);let I=A[0]-P[0],E=A[1]-P[1];const T=Math.hypot(I,E);T>1e-6&&(I/=T,E/=T);let L=_>1e-6&&T>1e-6?G+I:T>1e-6?I:G,q=_>1e-6&&T>1e-6?j+E:T>1e-6?E:j;const W=Math.hypot(L,q)||1;L/=W,q/=W;const C=-q,F=L;let V=1;if(_>1e-6&&T>1e-6){const B=C*-j+F*G;V=B>.4?Math.min(1.35,1/B):1.35}y.push({rx:C,rz:F,scale:V})}const k=i.map(([u,M])=>_t(u,M)),z=(u,M,P)=>[i[u][0]+y[u].rx*M*y[u].scale,P,i[u][1]+y[u].rz*M*y[u].scale],S=a?c:c-1;for(let u=0;u<S;u++){const M=(u+1)%c,P=k[u]-.14,A=k[M]-.14,G=k[u]+d+h,j=k[M]+d+h,_=G-w,I=j-w;t.quad(z(u,v,P),z(M,v,A),z(M,v*.96,I),z(u,v*.96,_)),t.quad(z(u,v*.96,_),z(M,v*.96,I),z(M,v-x,j),z(u,v-x,G)),t.quad(z(M,-v,A),z(u,-v,P),z(u,-v*.96,_),z(M,-v*.96,I)),t.quad(z(M,-v*.96,I),z(u,-v*.96,_),z(u,-(v-x),G),z(M,-(v-x),j)),t.quad(z(u,-(v-x),G),z(u,v-x,G),z(M,v-x,j),z(M,-(v-x),j)),t.quad(z(u,v,P),z(u,-v,P),z(M,-v,A),z(M,v,A))}if(!a)for(const u of[0,c-1]){const M=u===0?v:-v,P=k[u]-.14,A=k[u]+d+h,G=A-w,j=Math.sign(M)*(v-x);t.quad(z(u,-M,P),z(u,M,P),z(u,M*.96,G),z(u,-M*.96,G)),t.quad(z(u,-M*.96,G),z(u,M*.96,G),z(u,j,A),z(u,-j,A))}for(let u=0;u<S;u++){const M=i[u],P=i[(u+1)%c],A=P[0]-M[0],G=P[1]-M[1],j=Math.hypot(A,G);if(j<.04)continue;const _=A/j,I=G/j,E=-I,T=_,L=(m==null?void 0:m.columns[u])??Math.max(1,Math.round(j/.19)),q=(m==null?void 0:m.leafScale)??1;for(let W=0;W<L;W++){const C=(W+.5+b(e,-.22,.22))/L,F=M[0]+A*C,V=M[1]+G*C,B=_t(F,V)+d,N=s>.9?4:3;for(const H of[-1,1])for(let X=0;X<N;X++){const ht=(X+.5+b(e,-.2,.2))/N,yt=B+s*(.08+.84*ht),jt=H*v*(X===N-1?.88:.98),Pt=Gt(F+E*jt,yt,V+T*jt),It=Gt(E*H*b(e,.45,.95)+_*b(e,-.75,.75),b(e,-.22,.62),T*H*b(e,.45,.95)+I*b(e,-.75,.75));oo(o,Pt,It,b(e,.12,.19)*q,b(e,.08,.13)*q,b(e,-1.1,1.1),.02,b(e,l,p))}for(const H of[-.6,0,.6]){const X=H*v+b(e,-.04,.04),ht=Gt(F+E*X,B+s*b(e,.88,.97),V+T*X),yt=Gt(E*b(e,-.65,.65)+_*b(e,-.75,.75),b(e,.28,.8),T*b(e,-.65,.65)+I*b(e,-.75,.75));oo(o,ht,yt,b(e,.13,.2)*q,b(e,.09,.14)*q,b(e,-1.2,1.2),.022,b(e,l,p))}}}}function vp(t,o,e){const n=N2(),[r,s]=n.s,[a,d]=n.o,l=(a+d)/2,p=(a-d)/2,g=s-p,m=(a-d)*.8,i=n.height-.04;Xa(t,o,e,[P0(r+n.wall,l),P0((r+s)/2,l),P0(s-n.wall,l)],m,1.24,!1,i,.16,.44,0,{columns:[17,16],leafScale:.7}),Xa(t,o,e,[P0(g,l),P0(g,-3.1),P0(g,-4.85)],m,.94,!1,i,.1,.34,0,{columns:[9,9],leafScale:.7})}function ja(t,o,e,n,r,s,a=0){const d=_t(n,r)+a,l=Gt(n,d-.14,r),p=16;for(let g=0;g<p;g++){const m=g<6?0:g<12?1:2,i=g*2.39996+b(e,-.22,.22),c=(m===0?.22:m===1?.52:.76)*s*b(e,.82,1.18),f=(m===0?1.42:m===1?1.12:.78)*s*b(e,.86,1.14),v=Math.cos(i),h=Math.sin(i),w=Gt(n+v*c,d+f,r+h*c);Zt(t,l,w,.026*s,.015*s,5);const x=(m===0?.78:m===1?.88:.74)*s*b(e,.88,1.14),y=(.28+.08*(1-m*.2))*s*b(e,.88,1.14),k=Gt(v*.82,m===0?.72:m===1?.42:.16,h*.82).normalize(),z=w.clone().addScaledVector(k,x*.54),S=Gt(v*.94,m===0?.24:m===1?-.14:-.36,h*.94).normalize(),u=b(e,.44,.82);oo(o,w,k,x*.62,y,b(e,-.35,.35),.045*s,u),oo(o,z,S,x*.58,y*.86,b(e,-.45,.45),.035*s,u+.04)}}function wr(t,o,e,n,r,s,a,d,l=0,p=.14,g=.38,m=_t){const i=d?r.length:r.length-1,c=s*.76,f=a*.9;for(let v=0;v<i;v++){const h=r[v],w=r[(v+1)%r.length],x=w[0]-h[0],y=w[1]-h[1],k=Math.hypot(x,y);if(k<.05)continue;const z=x/k,u=-(y/k),M=z,P=Math.max(1,Math.ceil(k/1.2));for(let j=0;j<P;j++){const _=j/P,I=(j+1)/P,E=h[0]+x*_,T=h[1]+y*_,L=h[0]+x*I,q=h[1]+y*I,W=m(E,T),C=m(L,q),F=c*.5,V=[[E-u*F,W-.12,T-M*F],[L-u*F,C-.12,q-M*F],[L+u*F,C-.12,q+M*F],[E+u*F,W-.12,T+M*F]],B=[[E-u*F*.94,W+l+f,T-M*F*.94],[L-u*F*.94,C+l+f,q-M*F*.94],[L+u*F*.94,C+l+f,q+M*F*.94],[E+u*F*.94,W+l+f,T+M*F*.94]];ss(t,V,B)}const G=Math.max(1,Math.round(k/.42));for(let j=0;j<G;j++){const _=(j+.5)/G,I=h[0]+x*_+(n()-.5)*.06,E=h[1]+y*_+(n()-.5)*.06,T=m(I,E),L=T+l,q=Gt(I,T-.12,E),W=Gt(I,L+a*b(n,.78,.88),E);Zt(o,q,W,.018,.008,4),oc(o,e,n,W.clone(),Gt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,p,g);for(const C of[-1,1]){const F=L+a*b(n,.36,.72),V=Gt(I,F,E),B=Gt(u*C,b(n,.08,.45),M*C).normalize();oc(o,e,n,V,B,s*.44,.21,.11,4,p,g)}}}}function i2(t,o,e,n,r,s,a,d,l=36,p=0,g=.14,m=.4){const c=a*.84*.5,f=d*.94,v=Math.min(.11,f*.18),h=Math.min(.085,c*.24),w=[],x=[],y=[];for(let _=0;_<l;_++){const I=_/l*Math.PI*2,E=Math.cos(I),T=Math.sin(I);w.push(E),x.push(T),y.push(_t(n+E*s,r+T*s))}const k=(_,I,E)=>[n+w[_]*I,E,r+x[_]*I],z=s+c,S=s+c*.98,u=s+c-h,M=Math.max(.2,s-c),P=Math.max(.2,s-c*.98),A=Math.max(.2,s-c+h);for(let _=0;_<l;_++){const I=(_+1)%l,E=y[_]-.12,T=y[I]-.12,L=y[_]+p+f,q=y[I]+p+f,W=L-v,C=q-v;t.quad(k(I,z,T),k(_,z,E),k(_,S,W),k(I,S,C)),t.quad(k(I,S,C),k(_,S,W),k(_,u,L),k(I,u,q)),t.quad(k(_,M,E),k(I,M,T),k(I,P,C),k(_,P,W)),t.quad(k(_,P,W),k(I,P,C),k(I,A,q),k(_,A,L)),t.quad(k(_,A,L),k(I,A,q),k(I,u,q),k(_,u,L)),t.quad(k(I,M,T),k(_,M,E),k(_,z,E),k(I,z,T))}const G=2*Math.PI*s,j=Math.max(l*2,Math.round(G/.21));for(let _=0;_<j;_++){const I=(_+b(e,-.25,.25))/j*Math.PI*2,E=Math.cos(I),T=Math.sin(I),L=-T,q=E,W=_t(n+E*s,r+T*s)+p;for(let C=0;C<3;C++){const F=(C+.5+b(e,-.18,.18))/3,V=W+d*(.14+.78*F),B=s+c*(C===2?.88:.96),N=Gt(n+E*B,V,r+T*B);for(let H=0;H<2;H++){const X=b(e,-.85,.85),ht=Gt(E*b(e,.45,.95)+L*X,b(e,-.25,.65),T*b(e,.45,.95)+q*X);oo(o,N,ht,b(e,.16,.24),b(e,.11,.16),b(e,-1.1,1.1),b(e,.015,.035),b(e,g,m))}}for(let C=0;C<2;C++){const F=W+d*(.34+.42*C+b(e,-.06,.06)),V=Math.max(.2,s-c*.94),B=Gt(n+E*V,F,r+T*V),N=b(e,-.75,.75),H=Gt(-E*b(e,.45,.9)+L*N,b(e,-.15,.55),-T*b(e,.45,.9)+q*N);oo(o,B,H,b(e,.16,.23),b(e,.11,.16),b(e,-1,1),.025,b(e,g,m))}for(const C of[-c*.62,0,c*.62]){const F=s+C+b(e,-.05,.05),V=Gt(n+E*F,W+d*b(e,.88,.96),r+T*F),B=Gt(E*b(e,-.65,.65)+L*b(e,-.75,.75),b(e,.28,.78),T*b(e,-.65,.65)+q*b(e,-.75,.75));oo(o,V,B,b(e,.17,.25),b(e,.12,.17),b(e,-1.2,1.2),.025,b(e,g,m))}}}function an(t,o,e,n,r,s,a,d,l,p=.24,g=5,m){const i=m??_t(n,r),c=s*b(e,.34,.42),f=Gt(n,i-.18,r),v=Gt(n+b(e,-.14,.14),i+c*.55,r+b(e,-.14,.14)),h=Gt(n+b(e,-.22,.22),i+c,r+b(e,-.22,.22));Zt(t,f,v,p*1.15,p*.92,8),Zt(t,v,h,p*.92,p*.74,8);for(let w=0;w<g;w++){const x=w/g*Math.PI*2+b(e,-.35,.35),y=a*b(e,.35,.56),k=(s-c)*b(e,.44,.65),z=h.clone().add(Gt(Math.cos(x)*y,k,Math.sin(x)*y));Zt(t,h,z,p*.52,p*.32,7);for(let S=0;S<3;S++){const u=x+(S-1)*.65+b(e,-.22,.22),M=a*b(e,.32,.55),P=(s-c)*b(e,.18,.46),A=z.clone().add(Gt(Math.cos(u)*M,P,Math.sin(u)*M));Zt(t,z,A,p*.28,p*.11,5);for(let G=0;G<4;G++){const j=u+(G-1.5)*.85+e()*.3,_=Gt(Math.cos(j),b(e,-.15,.58),Math.sin(j)).normalize(),I=z.clone().lerp(A,.55+.45*(G/3));oc(t,o,e,I,_,b(e,.65,1.15),b(e,.42,.68),b(e,.24,.38),7,d,l)}}}}function wp(t,o,e,n,r,s,a,d=.34){const l=_t(n,r),p=s*b(e,.33,.39),g=Gt(n,l-.22,r),m=Gt(n+b(e,-.12,.12),l+p*.54,r+b(e,-.12,.12)),i=Gt(n+b(e,-.18,.18),l+p,r+b(e,-.18,.18));Zt(t,g,m,d*1.18,d*.94,8),Zt(t,m,i,d*.94,d*.78,8);const c=(h,w,x)=>{for(let y=0;y<x;y++){const k=y*2.39996+e()*.65,z=b(e,-.45,.72),S=w*b(e,.08,.68),u=Math.cos(z),M=Gt(Math.cos(k)*u,Math.sin(z),Math.sin(k)*u),P=h.clone().addScaledVector(M,S),A=M.clone().add(Gt(b(e,-.35,.35),b(e,-.25,.42),b(e,-.35,.35))),G=b(e,.45,.75),j=G*b(e,.68,.86);oo(o,P,A,G,j,b(e,-1.25,1.25),G*b(e,.08,.18),b(e,1.55,1.98))}},f=7;for(let h=0;h<f;h++){const w=h/f*Math.PI*2+b(e,-.24,.24),x=h%3===0,y=a*b(e,x?.3:.42,x?.5:.64),k=(s-p)*b(e,x?.48:.28,x?.68:.52),z=i.clone().add(Gt(Math.cos(w)*y,k,Math.sin(w)*y));Zt(t,i,z,d*.54,d*.32,7);for(let S=0;S<4;S++){const u=w+(S-1.5)*.54+b(e,-.18,.18),M=a*b(e,.32,.56),P=(s-p)*b(e,x?.16:.04,x?.44:.34),A=z.clone().add(Gt(Math.cos(u)*M,P,Math.sin(u)*M));A.y=Math.max(l+4.35,A.y),Zt(t,z,A,d*.28,d*.11,5);const G=z.clone().lerp(A,.58);c(G,.95,10);for(let j=0;j<3;j++){const _=u+(j-1)*.72+b(e,-.22,.22),I=b(e,.85,1.45),E=b(e,-.18,.78),T=z.clone().lerp(A,.7+.3*(j/2)),L=T.clone().add(Gt(Math.cos(_)*I,E,Math.sin(_)*I));L.y=Math.max(l+4.15,L.y),Zt(t,T,L,.036,.012,4),c(L,1.05,14)}}}const v=l+s*.76;for(let h=0;h<18;h++){const w=h*2.39996+e()*.4,x=a*b(e,.14,.72),y=v+(1-x/(a*.85)*.55)*s*.19+b(e,-.4,.45);c(Gt(n+Math.cos(w)*x,y,r+Math.sin(w)*x),1.15,10)}}function Co(t,o,e,n,r=3,s=0,a=0){if(o.length<2)return;const d=[],l=[],p=o.length;for(let u=0;u+1<p;u++){const M=o[Math.max(0,u-1)],P=o[u],A=o[u+1],G=o[Math.min(p-1,u+2)],j=e[Math.max(0,u-1)],_=e[u],I=e[u+1],E=e[Math.min(p-1,u+2)],T=u===p-2?r+1:r;for(let L=0;L<T;L++){const q=L/r,W=q*q,C=W*q,F=(V,B,N,H)=>.5*(2*B+(-V+N)*q+(2*V-5*B+4*N-H)*W+(-V+3*B-3*N+H)*C);d.push(Gt(F(M.x,P.x,A.x,G.x),F(M.y,P.y,A.y,G.y),F(M.z,P.z,A.z,G.z))),l.push(Math.max(.004,F(j,_,I,E)))}}const g=d.length,m=n+1,i=[];for(let u=0;u<g;u++){const M=d[Math.max(0,u-1)],P=d[Math.min(g-1,u+1)];i.push(P.clone().sub(M).normalize())}const c=[],f=[],v=i[0],h=Math.abs(v.y)>.92?Gt(1,0,0):Gt(0,1,0);let w=v.clone().cross(h).normalize();for(let u=0;u<g;u++){const M=i[u],P=w.clone().addScaledVector(M,-w.dot(M));w=P.lengthSq()>1e-8?P.normalize():M.clone().cross(Math.abs(M.y)>.9?Gt(1,0,0):Gt(0,1,0)).normalize();const A=M.clone().cross(w).normalize();c.push(w.clone()),f.push(A)}const x=[],y=[],k=[0];for(let u=1;u<g;u++)k.push(k[u-1]+d[u].distanceTo(d[u-1]));for(let u=0;u<g;u++){const M=u/Math.max(1,g-1),P=u===0?l[1]-l[0]:u===g-1?l[g-1]-l[g-2]:(l[u+1]-l[u-1])*.5,A=u===0?Math.max(1e-4,k[1]-k[0]):u===g-1?Math.max(1e-4,k[g-1]-k[g-2]):Math.max(1e-4,(k[u+1]-k[u-1])*.5),G=P/A,j=[],_=[];for(let I=0;I<=n;I++){const E=I/n*Math.PI*2,T=Math.cos(E),L=Math.sin(E),q=c[u].clone().multiplyScalar(T).addScaledVector(f[u],L),W=s>0?1+s*(.62*Math.sin(E*5+a+M*4.2)+.38*Math.cos(E*3-a*1.3+M*6.5)):1,C=l[u]*W,F=d[u].clone().addScaledVector(q,C),V=q.clone().addScaledVector(i[u],-G).normalize();j.push(D0(F)),_.push(D0(V))}x.push(j),y.push(_)}const z=t.vertexCount;for(let u=0;u<g;u++){const M=k[u];for(let P=0;P<=n;P++)t.vertex(x[u][P],y[u][P],P/n*(2*Math.PI*l[u]),M)}for(let u=0;u+1<g;u++)for(let M=0;M<n;M++){const P=z+u*m+M,A=z+u*m+M+1,G=z+(u+1)*m+M,j=z+(u+1)*m+M+1;t.tri(P,A,j),t.tri(P,j,G)}const S=(u,M)=>{const P=M?i[u]:i[u].clone().negate(),A=D0(P),G=d[u].clone().addScaledVector(P,M?l[u]*.25:0),j=t.vertex(D0(G),A,0,0),_=t.vertexCount;for(let I=0;I<n;I++)t.vertex(x[u][I],A,0,0);for(let I=0;I<n;I++){const E=(I+1)%n;M?t.tri(j,_+I,_+E):t.tri(j,_+E,_+I)}};S(0,!1),S(g-1,!0)}function p1(t,o,e,n,r,s,a){const d=n.clone().normalize(),l=e.clone(),p=e.clone().addScaledVector(d,.1),g=e.clone().addScaledVector(d,.23),m=e.clone().addScaledVector(d,.34),i=e.clone().addScaledVector(d,.41);Co(t,[l,p,g,m,i],[r,s*.96,s*1.12,s*.88,s*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const f=c/5*Math.PI*2+b(o,-.28,.28),v=g.clone().add(Gt(Math.cos(f)*s*.32,-.03,Math.sin(f)*s*.32)),h=v.clone().add(Gt(Math.cos(f)*s*.56,b(o,.02,.09),Math.sin(f)*s*.56)),w=h.clone().add(Gt(Math.cos(f)*s*.22,.05,Math.sin(f)*s*.22));Co(t,[v,h,w],[s*.46,s*.4,s*.14],10,2,.08,c)}for(let c=0;c<a;c++){const f=c/a*Math.PI*2+b(o,-.32,.32),v=s*b(o,.22,.68),h=m.clone().add(Gt(Math.cos(f)*v,b(o,-.05,.04),Math.sin(f)*v)),w=b(o,.22,.42),x=b(o,.06,.18),y=h.clone().add(Gt(Math.cos(f)*x*.68,w*.52,Math.sin(f)*x*.68)),k=y.clone().add(Gt(Math.cos(f+b(o,-.3,.3))*x*.36,w*.48,Math.sin(f+b(o,-.3,.3))*x*.36)),z=b(o,.02,.03);if(Co(t,[h,y,k],[z,z*.58,.007],8,2),c%2===0){const S=f+(c%4===0?.65:-.65),u=b(o,.14,.24),M=y.clone().add(Gt(Math.cos(S)*u*.55,u*.84,Math.sin(S)*u*.55));Co(t,[y,y.clone().lerp(M,.55),M],[z*.55,z*.35,.006],6,1)}}}function xp(t,o,e,n){const r=_t(e,n),s=(f,v,h)=>Gt(e+f,r+v,n+h),a=[s(0,-.2,0),s(.014,.16,-.01),s(.044,.66,-.026),s(.056,1.24,-.016),s(.02,1.76,.016),s(-.02,2.18,.028)];Co(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let f=0;f<5;f++){const v=f/5*Math.PI*2+b(o,-.22,.22),h=s(Math.cos(v)*.26,-.18,Math.sin(v)*.26),w=s(Math.cos(v)*.18,.12,Math.sin(v)*.18),x=s(Math.cos(v)*.09,.48,Math.sin(v)*.09);Co(t,[h,w,x],[.105,.078,.032],10,2)}const l=a[a.length-1];Co(t,[s(-.08,1.84,.05),s(-.22,1.96,.1),s(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const p=[l.clone().add(Gt(.04,-.04,-.02)),s(.24,2.66,-.15),s(.42,3.2,-.27),s(.48,3.68,-.34),s(.46,4.04,-.34)];Co(t,p,[.158,.136,.122,.114,.124],12,3,.05,.9),p1(t,o,p[4],Gt(.06,1,-.05),.124,.182,8);const g=[p[2].clone(),s(.64,3.38,-.18),s(.79,3.68,-.09)];Co(t,g,[.106,.092,.1],12,2,.06,2.1),p1(t,o,g[2],Gt(.26,.95,.14),.1,.154,7);const m=[l.clone().add(Gt(-.04,-.04,.02)),s(-.24,2.62,.14),s(-.38,3.16,.25),s(-.44,3.64,.3),s(-.4,3.98,.29)];Co(t,m,[.152,.132,.118,.11,.12],12,3,.05,1.7),p1(t,o,m[4],Gt(-.08,1,.06),.12,.176,8);const i=[l.clone().add(Gt(-.1,.08,.06)),s(-.46,2.64,.28),s(-.76,3,.45),s(-.84,3.44,.49)];Co(t,i,[.122,.102,.092,.1],12,3,.06,2.8),p1(t,o,i[3],Gt(-.18,.98,.12),.1,.152,7);const c=[l.clone().add(Gt(-.02,0,-.04)),s(-.08,2.74,-.34),s(-.14,3.28,-.56),s(-.12,3.72,-.62)];Co(t,c,[.132,.112,.1,.108],12,3,.05,3.6),p1(t,o,c[3],Gt(-.04,.98,-.18),.108,.156,7)}function bp(t,o,e,n,r,s,a){const d=_t(r,s),l=[Gt(r,d-.2,s),Gt(r,d+a*.35,s),Gt(r,d+a*.72,s),Gt(r,d+a,s)];Co(t,l,[.3,.22,.12,.028],12,3);const p=19;for(let m=0;m<p;m++){const i=m/(p-1),c=d+kt(2.4,a-.18,i),f=kt(3.45,.38,Math.pow(i,.9)),v=m<7?8:m<14?7:6,h=m*.68;for(let w=0;w<6;w++){const x=h+w/6*Math.PI*2+b(n,-.18,.18),y=Gt(r+Math.cos(x)*.14,c-.04,s+Math.sin(x)*.14),k=Gt(Math.cos(x)*.85,.52,Math.sin(x)*.85);oo(e,y,k,kt(.64,.28,i),kt(.24,.13,i),b(n,-.45,.45),.035,b(n,.08,.24))}for(let w=0;w<v;w++){const x=h+w/v*Math.PI*2+b(n,-.07,.07),y=Math.cos(x),k=Math.sin(x),z=-k,S=y,u=Gt(r,c,s),M=Gt(r+y*f*.56,c-f*.06,s+k*f*.56),P=Gt(r+y*f,c+f*.19,s+k*f);Zt(t,u,M,kt(.052,.02,i),kt(.032,.012,i),5),Zt(o,u.clone().lerp(M,.18),M.clone().add(Gt(0,.03,0)),kt(.14,.06,i),kt(.11,.045,i),6),Zt(o,M.clone().add(Gt(0,.03,0)),P.clone().add(Gt(0,.04,0)),kt(.11,.045,i),kt(.042,.018,i),6);const A=Math.max(5,Math.round(f*4.2));for(let G=1;G<=A;G++){const j=G/A,_=j<.56?u.clone().lerp(M,j/.56):M.clone().lerp(P,(j-.56)/.44),I=kt(1,.58,j*.72)*kt(1,.48,i);for(const E of[-1,1]){const T=Gt(y*.64+z*E*.74,b(n,.24,.58),k*.64+S*E*.74);oo(e,_,T,b(n,.34,.48)*I,b(n,.14,.2)*I,b(n,-.55,.55),.03,b(n,.08,.3));const L=Gt(y*.42+z*E*.46,b(n,.72,1.08),k*.42+S*E*.46);oo(e,_.clone().add(Gt(0,.03,0)),L,b(n,.24,.36)*I,b(n,.11,.16)*I,b(n,-.7,.7),.025,b(n,.1,.34))}}for(let G=0;G<4;G++){const j=Gt(y*.78+z*(G-1.5)*.36,b(n,.55,.98),k*.78+S*(G-1.5)*.36);oo(e,P,j,kt(.38,.2,i),kt(.15,.09,i),b(n,-.45,.45),.025,b(n,.1,.32))}}}const g=Gt(r,d+a-.22,s);Zt(o,g,g.clone().add(Gt(0,.65,0)),.075,.014,6);for(let m=0;m<10;m++){const i=m*2.39996+n()*.22,c=g.clone().add(Gt(Math.cos(i)*.05,m*.06,Math.sin(i)*.05)),f=Gt(Math.cos(i)*.32,1,Math.sin(i)*.32);oo(e,c,f,b(n,.26,.38),b(n,.1,.15),b(n,-.45,.45),.02,b(n,.08,.28))}}function yp(t,o,e,n,r,s,a,d,l){const p=_t(n,r),g=b(e,-.07,.07),m=b(e,-.07,.07),i=e()*Math.PI*2,c=10,f=[0,.16,.38,.58,.75,.87,.94],v=[.94,.98,.94,.82,.64,.38,.18],h=[];for(let u=0;u<f.length;u++){const M=f[u],P=u===0?p-.22:p+s*M,A=n+g*M,G=r+m*M,j=a*v[u],_=[];for(let I=0;I<c;I++){const E=I/c*Math.PI*2+i*.25,T=1+.08*Math.sin(E*2+i+M*3.1)+.05*Math.cos(E*3-i*1.4+M*4.5),L=j*T;_.push([A+Math.cos(E)*L,P,G+Math.sin(E)*L])}h.push(_)}for(let u=0;u+1<h.length;u++){const M=h[u],P=h[u+1];for(let A=0;A<c;A++){const G=(A+1)%c;t.quad(M[G],M[A],P[A],P[G])}}const w=[n+g*.97,p+s*.97,r+m*.97],x=h[h.length-1],y=[0,1,0],k=t.vertex(w,y,0,0);for(let u=0;u<c;u++){const M=(u+1)%c,P=t.vertex(x[M],y,0,0),A=t.vertex(x[u],y,0,0);t.tri(k,P,A)}const z=12;for(let u=0;u<z;u++){const M=.06+u/(z-1)*.88,P=p+s*M,A=n+g*M,G=r+m*M,j=M<.36?kt(.95,.98,M/.36):kt(.98,.22,Math.pow((M-.36)/.64,1.25)),_=a*j,I=8;for(let E=0;E<I;E++){const T=i+u*.48+E/I*Math.PI*2+b(e,-.18,.18),L=Math.cos(T),q=Math.sin(T),C=L*d+q*l>-.15?4:1,F=Gt(A+L*_*.9,P,G+q*_*.9),V=-q,B=L;for(let N=0;N<C;N++){const H=F.clone().add(Gt(V*b(e,-.16,.16)+L*b(e,-.04,.05),b(e,-.2,.22),B*b(e,-.16,.16)+q*b(e,-.04,.05))),X=Gt(L*b(e,.36,.72)+V*b(e,-.34,.34),b(e,.65,1.08),q*b(e,.36,.72)+B*b(e,-.34,.34)),ht=kt(.37,.23,M)*b(e,.84,1.18),yt=ht*b(e,.44,.58);oo(o,H,X,ht,yt,b(e,-.75,.75),ht*.09,b(e,.1,.46))}}}const S=Gt(n+g*.94,p+s*.92,r+m*.94);for(let u=0;u<12;u++){const M=u*2.39996+e()*.35,P=a*b(e,.06,.24),A=S.clone().add(Gt(Math.cos(M)*P,b(e,-.14,.16),Math.sin(M)*P)),G=Gt(Math.cos(M)*b(e,.28,.55),b(e,.75,1.05),Math.sin(M)*b(e,.28,.55)),j=b(e,.23,.33);oo(o,A,G,j,j*b(e,.46,.6),b(e,-.8,.8),j*.09,b(e,.12,.44))}}function l2(t,o,e,n,r,s=0){const a=o(t.base.ironGreen),d=o(t.base.steel),l=o(t.base.ceramicWhite),p=_t(e,n)+s;Zt(a,Gt(e,p-.18-s,n),Gt(e,p+.04,n),.075,.075,8),X0(a,e,n,1,0,-.14,.14,-.14,.14,p-.02,p+.035);for(const f of[-.1,.1])for(const v of[-.1,.1])Zt(d,Gt(e+f,p+.03,n+v),Gt(e+f,p+.055,n+v),.012,.012,6);const g=p+r-.56;Zt(a,Gt(e,p+.035,n),Gt(e,p+.52,n),.095,.068,10),Zt(a,Gt(e,p+.52,n),Gt(e,g,n),.056,.038,10),Zt(a,Gt(e,p+.49,n),Gt(e,p+.55,n),.088,.078,10);const m=g+.09,i=m+.28,c=i+.19;Zt(a,Gt(e,g,n),Gt(e,m,n),.065,.14,6),Zt(l,Gt(e,m,n),Gt(e,i,n),.135,.195,6);for(let f=0;f<6;f++){const v=f/6*Math.PI*2;Zt(a,Gt(e+Math.cos(v)*.142,m,n+Math.sin(v)*.142),Gt(e+Math.cos(v)*.202,i,n+Math.sin(v)*.202),.011,.011,4)}Zt(a,Gt(e,i,n),Gt(e,c,n),.25,.025,6),Zt(a,Gt(e,c,n),Gt(e,c+.08,n),.024,.008,6)}function h2(t,o,e,n,r=.87){const s=o(t.redStripe),a=o(t.base.ironBlack),d=_t(e,n);sc(a,e,d,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const l=.074;sc(s,e,d,n,[[l,.01],[l,r*.34],[l,r*.69],[l,r-.042],[l*.94,r-.022],[l*.72,r-.007],[l*.36,r],[0,r+.004]],20,1,r)}function d2(t,o,e,n,r=0){const s=o(t.base.painted),a=o(t.base.lifeRing),d=o(t.redStripe),l=o(t.base.ironBlack),p=o(t.base.steel),g=n[0]-e[0],m=n[1]-e[1],i=Math.hypot(g,m)||1,c=g/i,f=m/i,v=_t(e[0],e[1]),h=_t(n[0],n[1]);X0(l,e[0],e[1],c,f,-.21,.21,-.19,.19,v-.12,v+.08),X0(s,e[0],e[1],c,f,-.19,.19,-.17,.17,v+.08,v+1.04),X0(a,e[0],e[1],c,f,-.2,.2,-.18,.18,v+1.04,v+1.12),Zt(p,Gt(e[0]-f*.17,v+.95,e[1]+c*.17),Gt(e[0]-f*.25,v+.95,e[1]+c*.25),.075,.068,12);const w=-f,x=c,y=.21,k=Gt(e[0]+w*y+c*.05,v+.95,e[1]+x*y+f*.05),z=Gt(n[0]+w*y-c*.02,h+.95,n[1]+x*y-f*.02),S=k.distanceTo(z),u=e[0]+w*y,M=v+.95,P=e[1]+x*y,A=r*Math.PI/180,G=Math.cos(A),j=Math.sin(A),_=r>0?0:(h-v)/Math.max(.1,S),I=(yt,jt,Pt)=>[u+c*(yt*G-jt*j)+w*Pt,M+yt*j+jt*G+yt*_,P+f*(yt*G-jt*j)+x*Pt],E=2,T=2+S+.04,L=I(-.04,-.045,-.024),q=I(S,-.045,-.024),W=I(S,-.045,.024),C=I(-.04,-.045,.024),F=I(-.04,.045,-.024),V=I(S,.045,-.024),B=I(S,.045,.024),N=I(-.04,.045,.024);d.quadUV(C,W,B,N,[E,0],[T,0],[T,.09],[E,.09]),d.quadUV(q,L,F,V,[T,0],[E,0],[E,.09],[T,.09]),d.quadUV(N,B,V,F,[E,0],[T,0],[T,.05],[E,.05]),d.quadUV(L,q,W,C,[E,0],[T,0],[T,.05],[E,.05]),d.quadUV(W,q,V,B,[T,0],[T+.05,0],[T+.05,.09],[T,.09]),d.quadUV(L,C,N,F,[E,0],[E+.05,0],[E+.05,.09],[E,.09]);const H=n[0]+w*y,X=n[1]+x*y,ht=_t(H,X);X0(p,H,X,c,f,-.11,.11,-.11,.11,ht-.1,ht+.025),X0(a,H,X,c,f,-.04,.04,-.04,.04,ht+.025,ht+.91),Zt(a,Gt(H,ht+.9,X),Gt(H+w*.075,ht+1.03,X+x*.075),.018,.014,6),Zt(a,Gt(H,ht+.9,X),Gt(H-w*.075,ht+1.03,X-x*.075),.018,.014,6),X0(l,H,X,c,f,-.09,-.04,-.04,.04,ht+.52,ht+.64)}function Mp(t,o,e){const n=o(t.carPaint),r=o(t.carGlass),s=o(t.tyre),a=o(t.base.steel),d=o(t.base.ironBlack),l=o(t.base.ceramicWhite),p=o(t.base.lifeRing),g=e.length,m=e.width,i=e.height,c=Math.cos(e.angle),f=Math.sin(e.angle),v=-f,h=c,w=g*.31,x=_t(e.x-c*w,e.z-f*w),y=_t(e.x+c*w,e.z+f*w),k=oe=>kt(x,y,oe/(2*w)+.5),z=(oe,Ut,Ge)=>[e.x+c*oe+v*Ge,k(oe)+Ut,e.z+f*oe+h*Ge],S=(oe,Ut,Ge,ie,se)=>[z(oe,se,Ge),z(Ut,se,Ge),z(Ut,se,ie),z(oe,se,ie)],u=(oe,Ut,Ge=!0)=>{const ie=Ut.length,se=Ut[0].length,Ie=Array.from({length:ie},()=>Array.from({length:se},()=>[0,0,0])),je=(Qt,et,zt)=>{const ut=Ut[Qt+1][et],Et=Ut[Qt][et],Rt=Ut[Qt+1][zt],Lt=Et[0]-ut[0],Vt=Et[1]-ut[1],Xt=Et[2]-ut[2],ne=Rt[0]-ut[0],re=Rt[1]-ut[1],te=Rt[2]-ut[2],ue=Vt*te-Xt*re,fe=Xt*ne-Lt*te,He=Lt*re-Vt*ne;for(const[ke,Kt]of[[Qt+1,et],[Qt,et],[Qt,zt],[Qt+1,zt]])Ie[ke][Kt][0]+=ue,Ie[ke][Kt][1]+=fe,Ie[ke][Kt][2]+=He};for(let Qt=0;Qt+1<ie;Qt++)for(let et=0;et+1<se;et++)je(Qt,et,et+1);const ve=oe.vertexCount;for(let Qt=0;Qt<ie;Qt++)for(let et=0;et<se;et++){const zt=Ie[Qt][et],ut=Math.hypot(zt[0],zt[1],zt[2])||1;oe.vertex(Ut[Qt][et],[zt[0]/ut,zt[1]/ut,zt[2]/ut],Qt/Math.max(1,ie-1),et/Math.max(1,se-1))}for(let Qt=0;Qt+1<ie;Qt++)for(let et=0;et+1<se;et++){const zt=ve+(Qt+1)*se+et,ut=ve+Qt*se+et,Et=ve+Qt*se+(et+1),Rt=ve+(Qt+1)*se+(et+1);oe.tri(zt,ut,Et),oe.tri(zt,Et,Rt)}if(Ge)for(let Qt=0;Qt+1<ie;Qt++)oe.quad(Ut[Qt+1][se-1],Ut[Qt][se-1],Ut[Qt][0],Ut[Qt+1][0]);const ae=(Qt,et)=>{let zt=0,ut=0,Et=0;for(const ne of Qt)zt+=ne[0],ut+=ne[1],Et+=ne[2];const Rt=[zt/se,ut/se,Et/se],Lt=et?[c,0,f]:[-c,0,-f],Vt=oe.vertex(Rt,Lt,0,0),Xt=oe.vertexCount;for(let ne=0;ne<se;ne++){const re=et?ie-1:0,te=Ie[re][ne],ue=Math.hypot(te[0],te[1],te[2])||1;let fe=Lt[0]*.65+te[0]/ue*.35,He=Lt[1]*.65+te[1]/ue*.35,ke=Lt[2]*.65+te[2]/ue*.35;const Kt=Math.hypot(fe,He,ke)||1;oe.vertex(Qt[ne],[fe/Kt,He/Kt,ke/Kt],0,0)}for(let ne=0;ne<se;ne++){const re=(ne+1)%se;et?oe.tri(Vt,Xt+ne,Xt+re):oe.tri(Vt,Xt+re,Xt+ne)}};ae(Ut[0],!1),ae(Ut[ie-1],!0)},M=(oe,Ut,Ge,ie,se,Ie,je,ve,ae,Qt,et,zt,ut)=>[z(oe,Ut,-Ge),z(oe,ie,-se),z(oe,Ie,-je),z(oe,ve,-ae),z(oe,Qt,-et),z(oe,zt,-ut),z(oe,zt,ut),z(oe,Qt,et),z(oe,ve,ae),z(oe,Ie,je),z(oe,ie,se),z(oe,Ut,Ge)],P=i>1.53,A=i<=1.47,G=P?.325:.295,j=.2,_=m*.5,I=g*.5,E=P?.24:.2,T=P?.92:.83,L=P?.86:.76,q=P?.66:.57,W=P?.92:A?.86:.81;for(const oe of[-1,1]){const Ut=oe*w,Ge=k(Ut)+G;for(const ie of[-1,1]){const se=ie*(_-.018),Ie=se-ie*j,je=Gt(e.x+c*Ut+v*Ie,Ge,e.z+f*Ut+h*Ie),ve=Gt(e.x+c*Ut+v*se,Ge,e.z+f*Ut+h*se);Zt(s,je,ve,G,G,18);const ae=se+ie*.016,Qt=Ie-ie*.035;Zt(d,Gt(e.x+c*Ut+v*Qt,Ge+.022,e.z+f*Ut+h*Qt),Gt(e.x+c*Ut+v*ae,Ge+.022,e.z+f*Ut+h*ae),G*1.13,G*1.09,16);const et=Gt(e.x+c*Ut+v*(se-ie*.006),Ge,e.z+f*Ut+h*(se-ie*.006)),zt=Gt(e.x+c*Ut+v*(se+ie*.015),Ge,e.z+f*Ut+h*(se+ie*.015));Zt(a,et,zt,G*.68,G*.6,16);const ut=Gt(e.x+c*Ut+v*(se+ie*.022),Ge,e.z+f*Ut+h*(se+ie*.022));Zt(d,zt,ut,G*.22,G*.16,10)}}ss(d,S(-I+.14,I-.14,-_+.16,_-.16,E-.04),S(-I+.1,I-.1,-_+.1,_-.1,E+.08)),n.seed=e.seed;const C=I*.43,F=A||P?-I+.28:-I*.64,V=kt(C,I-.22,.38),B=kt(C,I-.16,.74),N=[M(-I,E+.1,_*.64,E+.17,_*.76,.52,_*.81,W-.16,_*.78,W-.06,_*.7,W-.03,_*.48),M(-I+.13,E+.03,_*.82,E+.09,_*.93,.55,_*.97,W-.09,_*.94,W-.01,_*.86,W+.02,_*.66),M(F,E,_*.89,E+.06,_*.97,.56,_,T-.08,_*.98,T,_*.91,T+.03,_*.72),M(kt(F,C,.34),E,_*.9,E+.06,_*.98,.55,_,T-.08,_*.98,T,_*.91,T+.025,_*.74),M(kt(F,C,.72),E,_*.9,E+.06,_*.98,.55,_,T-.08,_*.97,T-.01,_*.9,T+.02,_*.72),M(C,E,_*.89,E+.06,_*.97,.54,_,L-.06,_*.96,L+.01,_*.88,L+.055,_*.62),M(V,E+.01,_*.88,E+.07,_*.96,.51,_*.98,kt(L,q,.3)-.05,_*.93,kt(L,q,.28),_*.84,kt(L,q,.24)+.048,_*.56),M(B,E+.02,_*.84,E+.08,_*.92,.47,_*.94,kt(L,q,.74)-.04,_*.88,kt(L,q,.74)+.01,_*.78,kt(L,q,.72)+.045,_*.5),M(I-.13,E+.04,_*.76,E+.1,_*.86,.44,_*.89,q-.02,_*.82,q+.025,_*.72,q+.04,_*.44),M(I,E+.09,_*.58,E+.15,_*.69,.41,_*.74,q-.07,_*.68,q-.03,_*.58,q-.015,_*.34)];u(n,N,!0);const H=I*.06,X=P?-I+.34:A?-I+.42:-I*.44,ht=kt(X,H,.52),yt=P?-I+.14:A?-I+.16:-I*.64,jt=C-.01,Pt=_*.88,It=_*.69,Ot=_*.5,$t=i-.06,xe=(oe,Ut,Ge,ie,se,Ie,je)=>[z(oe,Ut,-se),z(oe,Ge,-Ie),z(oe,ie,-je),z(oe,ie,je),z(oe,Ge,Ie),z(oe,Ut,se)],Wt=kt(T,$t,.54),he=kt(Pt,It,.46)+.025;u(r,[xe(yt,T-.02,T+.04,T+.08,Pt*.82,Pt*.78,Pt*.7),xe(kt(yt,X,.65),T-.02,kt(T,$t,.48),kt(T,$t,.82),Pt*.94,he*.94,It*.96),xe(X+.06,T-.02,Wt,$t-.008,Pt,he,It),xe(ht,T-.02,Wt+.01,$t+.006,Pt,he+.01,It+.008),xe(H-.04,T-.02,Wt,$t-.01,Pt*.98,he*.98,It*.98),xe(kt(H,jt,.58),T-.02,kt(T,$t,.36),kt(T,$t,.56),Pt*.94,Pt*.86,It*.95),xe(jt,T-.02,T+.03,T+.06,Pt*.84,Pt*.78,Pt*.68)],!1);const Me=(oe,Ut,Ge,ie,se)=>[z(oe,Ut-.018,-ie),z(oe,Ut,-ie*.94),z(oe,kt(Ut,Ge,.68),-kt(ie,se,.55)),z(oe,Ge,-se),z(oe,Ge,se),z(oe,kt(Ut,Ge,.68),kt(ie,se,.55)),z(oe,Ut,ie*.94),z(oe,Ut-.018,ie)];u(n,[Me(X-.04,$t-.018,i-.038,It*.98,Ot*.92),Me(X+.18,$t+.002,i-.006,It+.014,Ot+.02),Me(ht,$t+.012,i+.008,It+.018,Ot+.025),Me(H-.16,$t+.004,i-.008,It+.012,Ot+.015),Me(H+.04,$t-.02,i-.044,It*.97,Ot*.9)],!0);for(const oe of[-1,1]){const Ut=oe*(Pt*.85),Ge=oe*(It*.96),ie=oe*(Pt*.96),se=oe*(It*.98);Zt(n,Gt(...z(jt,T-.01,Ut)),Gt(...z(H,$t,Ge)),.032,.026,8);const Ie=kt(X,H,.5);Zt(d,Gt(...z(Ie,T-.01,ie)),Gt(...z(Ie,$t,se)),.03,.026,8),Zt(n,Gt(...z(yt+.05,T-.01,ie)),Gt(...z(X+.04,$t,se)),.052,.042,8);const je=C-.16,ve=Gt(...z(je,T+.01,oe*(_*.91))),ae=Gt(...z(je-.03,T+.048,oe*(_+.1)));Zt(d,ve,ae,.016,.014,6);const Qt=Math.min(oe*(_+.03),oe*(_+.14)),et=Math.max(oe*(_+.03),oe*(_+.14)),zt=Math.min(oe*(_+.045),oe*(_+.125)),ut=Math.max(oe*(_+.045),oe*(_+.125));ss(n,S(je-.08,je+.02,Qt,et,T+.018),S(je-.06,je+.01,zt,ut,T+.095))}ss(d,S(I-.09,I-.002,-.44,.44,E+.08),S(I-.1,I+.004,-.4,.4,E+.18)),ss(d,S(I-.09,I+.005,-.33,.33,q-.155),S(I-.11,I-.008,-.3,.3,q-.055));for(const oe of[-1,1]){const Ut=oe*.33,Ge=oe*(_*.77),ie=oe*(_*.95),se=Math.min(Ut,Ge),Ie=Math.max(Ut,Ge),je=q-.135,ve=q-.048;ss(d,S(I-.11,I+.002,se,Ie,je-.014),S(I-.13,I-.012,se,Ie,ve+.014));const ae=oe>0?[z(I+.008,je,Ut),z(I-.045,je+.01,Ge)]:[z(I-.045,je+.01,Ge),z(I+.008,je,Ut)],Qt=oe>0?[z(I-.012,ve,Ut),z(I-.07,ve+.015,Ge)]:[z(I-.07,ve+.015,Ge),z(I-.012,ve,Ut)];l.quad(ae[1],ae[0],Qt[0],Qt[1]);const et=z(I-.045,je+.01,Ge),zt=z(I-.23,je+.042,ie),ut=z(I-.07,ve+.015,Ge),Et=z(I-.26,ve+.048,ie);oe>0?l.quad(zt,et,ut,Et):l.quad(et,zt,Et,ut);const Rt=oe*(_*.81),Lt=oe*(_*.965),Vt=W-.21,Xt=W-.09,ne=Math.min(Ut,Rt),re=Math.max(Ut,Rt);ss(d,S(-I-.006,-I+.08,ne,re,Vt-.012),S(-I+.006,-I+.095,ne,re,Xt+.012));const te=z(-I-.01,Vt,Ut),ue=z(-I+.042,Vt+.01,Rt),fe=z(-I+.01,Xt,Ut),He=z(-I+.064,Xt+.01,Rt);oe>0?p.quad(te,ue,He,fe):p.quad(ue,te,fe,He);const ke=z(-I+.23,Vt+.025,Lt),Kt=z(-I+.24,Xt+.025,Lt);oe>0?p.quad(ue,ke,Kt,He):p.quad(ke,ue,He,Kt)}ss(d,S(-I-.002,-I+.09,-_*.6,_*.6,E+.08),S(-I+.008,-I+.1,-_*.64,_*.64,E+.17)),ss(l,S(I-.025,I+.01,-.23,.23,E+.16),S(I-.03,I+.008,-.23,.23,E+.255)),ss(l,S(-I-.01,-I+.025,-.23,.23,E+.2),S(-I-.008,-I+.03,-.23,.23,E+.295))}function xr(t,o,e,n,r,s,a,d,l,p,g){const m=e(t),i=e(o.base.ironBlack),c=e(o.tyre),f=-a,v=s,h=g??_t(n,r),w=d*.5,x=l*.5;for(const k of[-1,1])for(const z of[-1,1]){const S=n+s*k*(w-.16)+f*z*(x-.16),u=r+a*k*(w-.16)+v*z*(x-.16);Zt(c,Gt(S-s*.03,h+.1,u-a*.03),Gt(S+s*.03,h+.1,u+a*.03),.1,.1,8)}const y=(k,z,S)=>[n+s*k+f*S,h+z,r+a*k+v*S];ss(m,[y(-w+.07,.18,-x+.07),y(w-.07,.18,-x+.07),y(w-.07,.18,x-.07),y(-w+.07,.18,x-.07)],[y(-w+.02,p-.16,-x+.02),y(w-.02,p-.16,-x+.02),y(w-.02,p-.16,x-.02),y(-w+.02,p-.16,x-.02)]),X0(m,n,r,s,a,-w-.02,w+.02,-x-.02,x+.02,h+p-.16,h+p-.08),ss(m,[y(-w,p-.08,-x),y(w,p-.08,-x),y(w,p-.08,x),y(-w,p-.08,x)],[y(-w+.1,p,-x+.08),y(w-.1,p,-x+.08),y(w-.1,p,x-.08),y(-w+.1,p,x-.08)]);for(const k of[-1,1])Zt(i,Gt(n+s*k*(w-.02),h+p*.56,r+a*k*(w-.02)),Gt(n+s*k*(w+.07),h+p*.56,r+a*k*(w+.07)),.032,.028,6);X0(i,n,r,s,a,-w*.6,w*.6,x+.01,x+.05,h+p-.14,h+p-.1)}function kp(t,o,e,n,r,s){const a=o(t.greenIgloo),d=o(t.base.ironBlack),l=o(t.base.steel),p=_t(e,n);Zt(d,Gt(e,p-.08,n),Gt(e,p+.1,n),.74,.72,12);const g=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let f=0;f+1<g.length;f++)Zt(a,Gt(e,p+g[f][0],n),Gt(e,p+g[f+1][0],n),g[f][1],g[f+1][1],12);Zt(l,Gt(e,p+1.63,n),Gt(e,p+1.78,n),.06,.04,8);const m=Math.hypot(r,s)||1,i=r/m,c=s/m;Zt(d,Gt(e+i*.56,p+1.16,n+c*.56),Gt(e+i*.69,p+1.2,n+c*.69),.14,.13,10)}function zp(t,o,e,n,r,s){const a=o(t.base.timberBench),d=o(t.base.ironBlack),l=_t(e,n),p=Math.hypot(r,s)||1,g=r/p,i=s/p,c=-g,f=1.55;for(let v=0;v<4;v++){const h=-.15+v*.105;X0(a,e,n,i,c,-f*.5,f*.5,h-.044,h+.044,l+.425,l+.458)}for(let v=0;v<3;v++){const h=-.22-v*.025,w=l+.54+v*.115;X0(a,e,n,i,c,-f*.5,f*.5,h-.016,h+.016,w,w+.088)}for(const v of[-f*.5+.14,f*.5-.14])X0(d,e,n,i,c,v-.024,v+.024,.15,.2,l-.08,l+.44),X0(d,e,n,i,c,v-.024,v+.024,-.25,-.2,l-.08,l+.86),X0(d,e,n,i,c,v-.02,v+.02,-.22,.19,l+.39,l+.43),X0(d,e,n,i,c,v-.022,v+.022,-.22,.18,l+.61,l+.645),X0(d,e,n,i,c,v-.018,v+.018,.14,.18,l+.43,l+.62)}function Sp(t,o,e,n,r,s){const a=o(t.base.steel),d=o(t.base.ceramicWhite),l=o(t.base.ironBlack),p=o(t.carGlass),g=_t(e,n),m=Math.hypot(r,s)||1,i=r/m,c=s/m,f=c,v=-i,h=3.25;Zt(a,Gt(e,g-.15,n),Gt(e,g+h,n),.042,.036,10);const w=g+.84,x=g+2.28;X0(a,e,n,f,v,-.37,.37,.04,.072,w-.02,x+.02),X0(d,e,n,f,v,-.34,.34,.072,.08,w,x),X0(d,e,n,f,v,-.34,.34,.032,.04,w,x),X0(l,e,n,f,v,-.055,.055,.02,.14,g+2.7,g+2.79);const y=g+h;Zt(l,Gt(e,y-.02,n),Gt(e+i*.42,y+.13,n+c*.42),.034,.028,6);const k=e+i*.44,z=n+c*.44,S=y+.14,u=(M,P,A)=>[k+f*M+i*A,S+P+A*.3,z+v*M+c*A];ss(l,[u(-.14,-.025,-.34),u(.14,-.025,-.34),u(.14,-.025,.34),u(-.14,-.025,.34)],[u(-.14,.025,-.34),u(.14,.025,-.34),u(.14,.025,.34),u(-.14,.025,.34)]),ss(p,[u(-.12,.025,-.31),u(.12,.025,-.31),u(.12,.025,.31),u(-.12,.025,.31)],[u(-.12,.034,-.31),u(.12,.034,-.31),u(.12,.034,.31),u(-.12,.034,.31)]),ss(d,[u(-.1,-.034,.02),u(.1,-.034,.02),u(.1,-.034,.3),u(-.1,-.034,.3)],[u(-.1,-.024,.02),u(.1,-.024,.02),u(.1,-.024,.3),u(-.1,-.024,.3)])}function Pp(t,o,e,n,r,s){const a=o(t.base.steel),d=o(t.disabledBlue),l=o(t.sign("wheelchair")),p=_t(e,n),g=Math.hypot(r,s)||1,m=r/g,i=s/g,c=i,f=-m,v=2.15;Zt(a,Gt(e,p-.14,n),Gt(e,p+v,n),.032,.03,12);const h=.25,w=p+v-.5,x=p+v;X0(a,e,n,c,f,-h,h,.024,.042,w,x),X0(d,e,n,c,f,-.242,h-.008,.042,.05,w+.008,x-.008);const y=(z,S,u)=>[e+c*z+m*u,S,n+f*z+i*u],k=h-.008;l.quadUV(y(-k,w+.008,.052),y(k,w+.008,.052),y(k,x-.008,.052),y(-k,x-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Ap(t,o){var p;const e=Yt(39601),n=o(t.base.bark),r=o(t.base.palmBark),s=o(t.base.timberGreen),a=o(t.base.foliageCore),d=o(t.leaf),l=vc(e,.55,(g,m,i,c,f)=>Zt(n,g,m,i,c,f),(g,m,i,c,f,v,h)=>yc(d,g,m,i,c,f,v,h));{const[g,m]=Ur,i=.16;i2(a,d,e,g,m,4.45,.85,.78,36,i,.14,.4);const c=cn.island.tallPalm;nn(r,s,d,e,c.x,c.z,c.height,18);const f=cn.island.euphorbia;mp(n,s,e,f.x,f.z,f.height,i);for(const v of cn.island.plants){const[h,w]=v.at;Ea(r,s,d,e,h,w,v.scale,i)}for(const[v,h,w]of[[g+1.55,m-1.25,.95],[g-1.35,m+1.85,.85],[g+2,m+.15,.8]])si(n,d,e,v,h,w,i)}{const g=cn.centreRowPalms.items,m=[9.6,10.6,9.1,11,8.6,10.1];for(let S=0;S<V1.length;S++){const[u,M]=V1[S],P=(p=g[S])==null?void 0:p.at,A=Number.isFinite(u)?u:P?P[0]:-80,G=Number.isFinite(M)?M:P?P[1]:-30;nn(r,s,d,e,A,G,m[S%m.length],16)}vp(a,d,e);const i=va.junctionLawn,[c,f]=P0(i.pollardedTree.s,i.pollardedTree.o);xp(n,e,c,f);{const[S,u]=P0(129.6,-6.4),M=_t(S,u),P=(I,E,T)=>Gt(S+I,M+E,u+T);Co(n,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=P(.02,1.85,-.06),G=[.2,1.85,3.45,5.05];for(const I of G){const E=b(e,.95,1.35),T=A.clone().add(Gt(Math.cos(I)*E*.55,b(e,.45,.72),Math.sin(I)*E*.55)),L=A.clone().add(Gt(Math.cos(I)*E,b(e,.95,1.32),Math.sin(I)*E));Co(n,[A,T,L],[.095,.062,.028],8,2),Ta(a,L.x,L.y+.12,L.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const W=q*2.39996+e()*.4,C=b(e,-.25,.85),F=Math.cos(C),V=Gt(Math.cos(W)*F,Math.sin(C),Math.sin(W)*F),B=L.clone().addScaledVector(V,b(e,.12,.58)),N=b(e,.24,.36);oo(d,B,V,N,N*.58,b(e,-1,1),.03,b(e,.38,.78))}}Ta(a,S,M+3.2,u,.92,.42,.92,10,6);for(let I=0;I<26;I++){const E=I*2.39996+e()*.35,T=b(e,.15,1.45),L=Gt(S+Math.cos(E)*T,M+b(e,2.85,3.68),u+Math.sin(E)*T),q=Gt(Math.cos(E)*.75,b(e,.1,.85),Math.sin(E)*.75),W=b(e,.24,.38);oo(d,L,q,W,W*.56,b(e,-1.1,1.1),.03,b(e,.4,.8))}const[j,_]=P0(129.1,-7.2);ja(s,d,e,j,_,.52)}const[v,h]=P0(i.featheryTree.s,i.featheryTree.o);an(n,d,e,v,h,4.6,2.1,.34,.74,.18,5);const[w,x]=P0(i.birdOfParadise.s,i.birdOfParadise.o);ja(s,d,e,w,x,.8);const[y,k]=va.junctionLantern.at,z=Math.max(.14,oi(y,k)+.055-_t(y,k));l2(t,o,y,k,va.junctionLantern.height,z);for(const S of cn.westStripTrees.items){const[u,M]=S.at,P=oi(u,M);S.kind==="palm"?nn(r,s,d,e,u,M,9.4*S.scale,16,P):an(n,d,e,u,M,5.8*S.scale,2.5*S.scale,.26,.64,.19,4,P)}for(const[S,u]of[[10,24],[32,46],[54,68],[82,95]])wr(a,n,d,e,[mn(S,3.65),mn(u,3.65)],.55,.65,!1,0,.16,.38,oi)}{const g=o(t.plaster),m=o(t.base.timberDark),i=o(t.base.ironBlack),c=-42.75,f=-41.25,v=7.75,[h,w]=co(0,0),[x,y]=co(0,-1),k=Math.hypot(x-h,y-w)||1,z=(x-h)/k,S=(y-w)/k,u=(E,T)=>{const L=Math.abs(T-E),q=[],W=Math.max(2,Math.round(L/4));for(let N=0;N<=W;N++)q.push(co(kt(E,T,N/W),v));Xa(a,d,e,q,1.04,3.65,!1,0,.1,.42,0);const C=E+.4,F=T-.4;if(F<=C)return;const B=Math.max(2,Math.round((F-C)/1.18)+1);for(let N=0;N<B;N++){const H=B>1?N/(B-1):.5,X=kt(C,F,H),ht=N===0||N===B-1,yt=ht?.04:b(e,0,.16),[jt,Pt]=co(X,v+yt),It=5.1+.55*Math.sin(X*.14+.5)+.32*Math.cos(X*.33)+b(e,-.28,.34),Ot=Math.max(4.35,Math.min(6.1,It)),$t=ht?.6:b(e,.6,.7);yp(a,d,e,jt,Pt,Ot,$t,z,S)}};u(-98,c-.38),u(f+.38,-11.2);{const E=co(c,v),T=co(f,v),L=T[0]-E[0],q=T[1]-E[1],W=Math.hypot(L,q)||1,C=L/W,F=q/W,V=co((c+f)*.5,v),B=_t(V[0],V[1]);for(const H of[c-.18,f+.18]){const[X,ht]=co(H,v-.1),yt=_t(X,ht);X0(g,X,ht,C,F,-.18,.18,-.2,.2,yt-.16,yt+2.28),X0(g,X,ht,C,F,-.22,.22,-.24,.24,yt+2.28,yt+2.36)}const N=9;for(let H=0;H<N;H++){const X=kt(-W*.48,W*.48,H/N),ht=kt(-W*.48,W*.48,(H+.86)/N);X0(m,V[0],V[1],C,F,X,ht,-.028,.028,B+.05,B+2.02)}X0(m,V[0],V[1],C,F,-W*.49,W*.49,-.045,.045,B+.35,B+.47),X0(m,V[0],V[1],C,F,-W*.49,W*.49,-.045,.045,B+1.56,B+1.68),X0(i,V[0],V[1],C,F,W*.34,W*.46,-.06,.06,B+1.02,B+1.12)}const M=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,T,L,q]of M)wp(n,d,e,E,T,L,q,.34);for(const E of cn.eastRoadTrees.items.slice(0,4)){const[T,L]=E.at;an(n,d,e,T,L,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[P,A]=[-100.4,-70.6];nn(r,s,d,e,P,A,11.2,18,_t(P,A)+.195);const[G,j]=co(2.6,-5.6),[_,I]=co(8.2,-4.4);nn(r,s,d,e,G,j,11.8,18),nn(r,s,d,e,_,I,10.6,16)}{const g=es.parterre.corners,[m,i,c,f]=g,v=(m[0]+i[0]+c[0]+f[0])/4,h=(m[1]+i[1]+c[1]+f[1])/4,w=i[0]-m[0],x=i[1]-m[1],y=Math.hypot(w,x)||1,k=w/y,z=x/y,S=f[0]-m[0],u=f[1]-m[1],M=Math.hypot(S,u)||1,P=S/M,A=u/M,G=y*.5,j=M*.5,_=(ve,ae)=>[v+k*ve+P*ae,h+z*ve+A*ae],I=es.parterre.hedge.inset,E=G-I,T=j-I;wr(a,n,d,e,[_(-E,-T),_(E,-T),_(E,T),_(-E,T)],.55,.65,!0,.04,.14,.36);const[L,q]=es.parterre.fountain.centre;i2(a,d,e,L,q,es.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const ve of[-1,1])for(const ae of[-1,1]){const Qt=[_(ve*(E-1.15),ae*(T-1.25)),_(ve*.9,ae*(T-1.25)),_(ve*.9,ae*3.8),_(ve*(E-1.15),ae*1.6)];wr(a,n,d,e,Qt,.32,.44,!0,.04,.14,.38);const[et,zt]=_(ve*(E-2),ae*(T-2.3));l.shrub(Gt(et,_t(et,zt)-.1,zt),ve*2+ae,.52,.55,1.68)}const[W,C]=es.parterre.nwCorner.topiaryAt,F=_t(W,C);Zt(n,Gt(W,F-.14,C),Gt(W,F+.55,C),.13,.1,8),Zt(a,Gt(W,F+.42,C),Gt(W,F+1.38,C),.56,.54,12);for(let ve=0;ve<18;ve++){const ae=ve/18*Math.PI*2,Qt=F+.48+ve%3*.32;oc(n,d,e,Gt(W,Qt,C),Gt(Math.cos(ae),.25,Math.sin(ae)).normalize(),.52,.22,.12,4,.12,.34)}const[V,B]=es.parterre.nwCorner.yuccaAt;si(n,d,e,V,B,.72);const N=.18;Xa(a,d,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,N,.12,.38,2),Xa(a,d,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,N,.12,.38,2);for(const ve of cn.southEnd.plants){const[ae,Qt]=ve.at;ve.kind==="norfolk_pine"?bp(n,a,d,e,ae,Qt,13.5):ve.kind==="fan_palm"?Ea(r,s,d,e,ae,Qt,ve.scale,N):ve.kind==="bird_of_paradise"?ja(s,d,e,ae,Qt,ve.scale*1.12,N):nn(r,s,d,e,ae,Qt,9.2*ve.scale,16,_t(ae,Qt)+N)}ja(s,d,e,-47.4,32.2,1.18,N),ja(s,d,e,-48.6,33.3,1.05,N),Ea(r,s,d,e,-49.7,33.6,.88,N),Ea(r,s,d,e,-55.4,34.6,.86,N),si(n,d,e,-47,32.5,.78,N);const ht=es.courtyard;an(n,d,e,ht.shadeTree.at[0],ht.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),nn(r,s,d,e,ht.officePalm.at[0],ht.officePalm.at[1],10.6,16);for(const ve of ht.southPalms)Ea(r,s,d,e,ve.at[0],ve.at[1],ve.scale);const[yt,jt]=xo.binYard.front,Pt=jt[0]-yt[0],It=jt[1]-yt[1],Ot=Math.hypot(Pt,It)||1,$t=Pt/Ot,xe=It/Ot,Wt=-.8547,he=.5191,Me=(ve,ae)=>[yt[0]+$t*ve+Wt*ae,yt[1]+xe*ve+he*ae],oe=_t((yt[0]+jt[0])*.5,(yt[1]+jt[1])*.5),Ut=oe+2.72;for(const[ve,ae]of[[3.75,.34],[10.4,-.32]]){const[Qt,et]=Me(ve,ae),[zt,ut]=Me(ve+.15,ae*.6),[Et,Rt]=Me(ve+.3,.02),Lt=Gt(Qt,_t(Qt,et)-.16,et),Vt=Gt(zt,oe+1.35,ut),Xt=Gt(Et,Ut+.12,Rt);Co(n,[Lt,Vt,Xt],[.09,.068,.05],10,2)}{const[ae,Qt]=Me(.25,.04);let et=Gt(ae,Ut+.12,Qt);for(let zt=1;zt<=12;zt++){const ut=kt(.25,13.85,zt/12),[Et,Rt]=Me(ut,.05+.08*Math.sin(ut*1.1)),Lt=Gt(Et,Ut+.12+.07*Math.cos(ut*1.4),Rt);Zt(n,et,Lt,.042,.034,6),et=Lt}}const Ge=36;for(let ve=0;ve<Ge;ve++){const ae=ve/(Ge-1),Qt=kt(.28,13.82,ae),[et,zt]=Me(Qt,.1+.07*Math.sin(Qt*1.35)),ut=Math.exp(-Math.pow((Qt-4.8)/2.6,2))*.14,Et=.8+.15*Math.sin(Qt*.85+.3)+.1*Math.cos(Qt*1.95-.6)+ut+b(e,-.05,.05),Rt=Math.max(.62,Math.min(1.12,Et)),Lt=b(e,.44,.62);Ta(a,et+Wt*.06,Ut+Rt*.36,zt+he*.06,.34,Rt*.42,.34,8,5);for(let Xt=0;Xt<32;Xt++){const ne=Xt*2.39996+e()*.45,re=b(e,-.12,.96),te=Math.cos(re),ue=Gt(Math.cos(ne)*te,Math.sin(re),Math.sin(ne)*te),fe=b(e,-.34,.34),He=b(e,-.32,Lt*.82),ke=b(e,.02,Rt*.92),Kt=Gt(et+$t*fe+Wt*He,Ut+ke,zt+xe*fe+he*He),Le=Xt%6===0,Je=Le?b(e,.12,.17):b(e,.14,.2);oo(d,Kt,ue,Je,Je*b(e,.62,.78),b(e,-1.3,1.3),Je*.13,Le?b(e,1.06,1.44):b(e,.22,.62))}const Vt=.44+.08*Math.sin(Qt*1.4+.9)+b(e,-.05,.06);for(let Xt=0;Xt<16;Xt++){const ne=(Xt+b(e,.05,.95))/16,re=-ne*Vt,te=kt(.4,.16,ne)+b(e,-.05,.07),ue=b(e,-.26,.26),fe=Gt(et+$t*ue+Wt*te,Ut+.14+re,zt+xe*ue+he*te),He=Gt(Wt*b(e,.32,.78)+$t*b(e,-.45,.45),b(e,-.96,-.22),he*b(e,.32,.78)+xe*b(e,-.45,.45)),ke=Xt%6===1,Kt=ke?b(e,.11,.16):b(e,.13,.19);oo(d,fe,He,Kt,Kt*b(e,.6,.76),b(e,-1.1,1.1),Kt*.13,ke?b(e,1.06,1.44):b(e,.22,.6))}for(let Xt=0;Xt<7;Xt++){const ne=(Xt+.5)/7,re=Gt(et-Wt*b(e,.18,.36)+$t*b(e,-.22,.22),Ut+.14-ne*.36,zt-he*b(e,.18,.36)+xe*b(e,-.22,.22)),te=Gt(-Wt*.55+$t*b(e,-.35,.35),b(e,-.75,.15),-he*.55+xe*b(e,-.35,.35)),ue=Xt===0,fe=b(e,.13,.19);oo(d,re,te,fe,fe*.68,b(e,-1,1),fe*.12,ue?b(e,1.08,1.42):b(e,.24,.56))}}const ie=xo.binStoreDetails.front.shrub;wr(a,n,d,e,[Me(ie.from,.48),Me(ie.to,.48)],ie.depth,ie.height,!1,0,.12,.34);const se=xo.binStoreDetails.front.planter,[Ie,je]=Me(se.t,.375);l.shrub(Gt(Ie,oe+.42,je),9.1,se.plantHeight,.42,1.24)}{const[g,m]=Yo.barriers;d2(t,o,g.pivot,g.restPost,0),g.bollard&&h2(t,o,g.bollard[0],g.bollard[1],.87),d2(t,o,m.pivot,m.restPost,68);const[i,c]=ds.lantern.at;l2(t,o,i,c,3.55,.05);{const se=rn.frame.origin,Ie=rn.frame.toward,je=s0(se,[Ie[0]-se[0],Ie[1]-se[1]]),ve=(ae,Qt)=>pt(je,ae,1.25);Xa(a,d,e,[ve(.85),ve(3.55),ve(6.2)],.54,.72,!1,.58,.14,.38,0)}{const se=ds.juanGrisMouth.planter,[Ie,je]=se.at,ve=_t(Ie,je);l.climber(Gt(Ie,ve+se.height-.12,je),Gt(Ie-.15,ve+1.05,je-.1),Gt(Ie-.42,ve+1.78,je-.2),1.26);for(let ae=0;ae<26;ae++){const Qt=ae/26,et=Gt(Ie-Qt*.48+b(e,-.18,.18),ve+se.height+.16+Qt*1.18,je-Qt*.22+b(e,-.12,.18)),zt=Gt(b(e,-.6,.6),b(e,-.35,.75),b(e,.2,.9)),ut=ae%4===0,Et=ut?b(e,.11,.16):b(e,.12,.18);oo(d,et,zt,Et,Et*.68,b(e,-1.1,1.1),.02,ut?b(e,1.06,1.44):b(e,.24,.58))}}{an(n,d,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const se=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[Ie,je]=ds.juanGrisMouth.plaque.face;for(let ae=0;ae+1<se.length;ae++){const Qt=se[ae],et=se[ae+1],zt=4;for(let ut=0;ut<zt;ut++){const Et=(ut+.5)/zt,Rt=kt(Qt[0],et[0],Et)-Ie*.14,Lt=kt(Qt[1],et[1],Et)-je*.14,Vt=_t(Rt,Lt)+1.96;Ta(a,Rt,Vt+.18,Lt,.28,.22,.28,7,4);for(let Xt=0;Xt<19;Xt++){const ne=Xt%4===0,re=Gt(Rt+b(e,-.35,.35)+Ie*b(e,-.22,.28),Vt+b(e,-.22,.52),Lt+b(e,-.35,.35)+je*b(e,-.22,.28)),te=Gt(Ie*b(e,-.2,.85)+b(e,-.4,.4),b(e,-.45,.85),je*b(e,-.2,.85)+b(e,-.4,.4)),ue=ne?b(e,.12,.17):b(e,.13,.2);oo(d,re,te,ue,ue*.7,b(e,-1.2,1.2),ue*.12,ne?b(e,1.06,1.44):b(e,.22,.6))}}}const ve=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[ae,Qt,et]of ve)nn(r,s,d,e,ae,Qt,et,16);an(n,d,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),an(n,d,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const f=.195,v=.22;for(const se of ds.planting){const[Ie,je]=se.at;se.kind==="bird_of_paradise"?ja(s,d,e,Ie,je,se.scale,f):se.kind==="cycad"?Ea(r,s,d,e,Ie,je,se.scale*.65,f):se.kind==="feathery_tree"?an(n,d,e,Ie,je,5.4*se.scale,2.3*se.scale,.32,.68,.17,4,_t(Ie,je)+f):se.kind==="bougainvillea"&&l.shrub(Gt(Ie,_t(Ie,je)+v-.04,je),Ie,1.2*se.scale,.85*se.scale,1.28)}{const se=E2.surfaces.find(ae=>ae.id==="picasso-entry-planter"),Ie=(se==null?void 0:se.outline)??[],je=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],ve=o(t.base.bark);for(const[ae,Qt,et]of je){const zt=_t(ae,Qt)+v;Ta(ve,ae,zt+.02,Qt,et*.92,.075,et*.92,8,4),Ta(a,ae,zt+et*.32,Qt,et*.72,et*.42,et*.72,8,5);for(let ut=0;ut<22;ut++){const Et=ut*2.39996+e()*.5,Rt=et*b(e,.1,.95),Lt=zt+b(e,.05,et*.88),Vt=Gt(ae+Math.cos(Et)*Rt,Lt,Qt+Math.sin(Et)*Rt),Xt=Gt(Math.cos(Et)*b(e,.35,.95),b(e,.25,.95),Math.sin(Et)*b(e,.35,.95)),ne=ut%5===0,re=ne?b(e,.09,.14):b(e,.11,.18);oo(d,Vt,Xt,re,re*.72,b(e,-1.1,1.1),.02,ne?b(e,1.08,1.44):b(e,.16,.56))}}for(const[ae,Qt]of Ie){const et=kt(ae,-112,.28),zt=kt(Qt,-64.3,.28);if(Math.hypot(et- -111.8,zt- -64.1)<.42)continue;const ut=_t(et,zt)+v;for(let Et=0;Et<8;Et++){const Rt=Et*2.39996+e()*.4,Lt=Gt(et+Math.cos(Rt)*.14,ut+b(e,.04,.18),zt+Math.sin(Rt)*.14),Vt=Gt(Math.cos(Rt)*.7,b(e,.3,.9),Math.sin(Rt)*.7),Xt=b(e,.1,.16);oo(d,Lt,Vt,Xt,Xt*.7,b(e,-1,1),.018,Et===0?b(e,1.1,1.42):b(e,.18,.54))}}}for(const se of U2)Mp(t,o,se);const[h,w]=Yo.southRow.points,x=s0(h,[w[0]-h[0],w[1]-h[1]]),[y,k]=pt(x,6.35,2.05);Pp(t,o,y,k,-x.cx,-x.cz);const[z,S]=pt(x,-1.55,1.85);h2(t,o,z,S,.87);const[u,M]=es.parterre.nwCorner.benchAt;zp(t,o,u,M,-.85,.52);const[P,A]=es.parterre.nwCorner.signAt;Sp(t,o,P,A,-.52,-.85);const[G,j]=xo.binYard.front,_=j[0]-G[0],I=j[1]-G[1],E=Math.hypot(_,I)||1,T=_/E,L=I/E,q=xo.frame.east,W=_t((G[0]+j[0])*.5,(G[1]+j[1])*.5)+.02,C=xo.binStoreDetails.containers,[F,V,B]=C.size;for(let se=0;se<C.count;se++){const Ie=kt(C.from,C.to,se/Math.max(1,C.count-1)),je=G[0]+T*Ie+q[0]*C.inward,ve=G[1]+L*Ie+q[1]*C.inward;xr(t.yellowBin,t,o,je,ve,T,L,F,V,B,W)}{const se=o(t.base.ironBlack),Ie=o(t.base.ceramicWhite),je=xo.binStoreDetails.inside.lantern,ve=-11.5+je.fromNorthWall,[ae,Qt]=co(ve,-.14),[et,zt]=co(ve,-.14-je.out),ut=Math.min(W+je.y,W+2.35);X0(se,ae,Qt,T,L,-.05,.05,-.02,.02,ut-.34,ut+.08),Zt(se,Gt(ae,ut,Qt),Gt(et,ut,zt),.018,.016,6),Zt(se,Gt(ae,ut-.3,Qt),Gt(kt(ae,et,.72),ut,kt(Qt,zt,.72)),.013,.012,5),Zt(se,Gt(et,ut,zt),Gt(et,ut+.08,zt),.04,.1,6),Zt(Ie,Gt(et,ut+.08,zt),Gt(et,ut+.32,zt),.1,.15,6),Zt(se,Gt(et,ut+.32,zt),Gt(et,ut+.48,zt),.19,.02,6)}const N=[-34.24,9.81],H=[-5.33,43.75],X=Math.hypot(H[0]-N[0],H[1]-N[1])||1,ht=(H[0]-N[0])/X,yt=(H[1]-N[1])/X,jt=-yt,Pt=ht,It=(se,Ie)=>[N[0]+ht*se+jt*Ie,N[1]+yt*se+Pt*Ie];for(const se of[17.4,19.3]){const[Ie,je]=It(se,1.05);kp(t,o,Ie,je,jt,Pt)}const[Ot,$t]=It(21.4,1);xr(t.disabledBlue,t,o,Ot,$t,ht,yt,1.32,1.04,1.44);const[xe,Wt]=It(23.1,1);xr(t.yellowBin,t,o,xe,Wt,ht,yt,1.32,1.04,1.44);const[he,Me,oe]=_1.containers.size,Ut=Math.atan2(49.6-48.9,-6.6- -8),Ge=Math.cos(Ut),ie=Math.sin(Ut);for(const[se,Ie]of _1.containers.centres)xr(t.greyBin,t,o,se,Ie,Ge,ie,he,Me,oe);{const[se,Ie]=ki,je=_t(se,Ie),ve=o(t.blueBollard),ae=o(t.base.ironBlack);sc(ae,se,je,Ie,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Qt=.78,et=.136;sc(ve,se,je,Ie,[[et,.015],[et,Qt*.36],[et,Qt*.52],[et,Qt*.64],[et,Qt*.8],[et,Qt-.048],[et*.94,Qt-.024],[et*.72,Qt-.008],[et*.36,Qt],[0,Qt+.004]],20,1,Qt);const zt=wn.eastTerrace.ring,ut=zt[3],Et=zt[4],Rt=Et[0]-ut[0],Lt=Et[1]-ut[1],Vt=Math.hypot(Rt,Lt)||1,Xt=Rt/Vt,ne=Lt/Vt,re=-ne,te=Xt,ue=(_t(ut[0],ut[1])+_t(Et[0],Et[1]))*.5,fe=ue+3.6,He=[.81,.84,.87,.9,.93,.955,.98];for(let _e=0;_e<He.length;_e++){const Te=He[_e],gt=ut[0]+Rt*Te+re*1.45,Bt=ut[1]+Lt*Te+te*1.45,Jt=Gt(gt,fe+b(e,.05,.28),Bt),de=b(e,.85,1.55),Re=b(e,.25,.82),i0=b(e,-.4,.4),x0=Gt(gt+re*de*.52+Xt*i0*.5,Jt.y-Re*.32,Bt+te*de*.52+ne*i0*.5),Ze=Gt(gt+re*de+Xt*i0,Math.max(ue+2.65,Jt.y-Re),Bt+te*de+ne*i0);Co(n,[Jt,x0,Ze],[.016,.01,.005],6,2);for(let Ve=0;Ve<18;Ve++){const ze=.16+.84*(Ve/17),Qe=ze<.5?Jt.clone().lerp(x0,ze*2):x0.clone().lerp(Ze,(ze-.5)*2),p0=Ve%2===0?1:-1,m0=Gt(re*b(e,.45,.9)+Xt*p0*b(e,.25,.72),b(e,-.75,.15),te*b(e,.45,.9)+ne*p0*b(e,.25,.72)),b0=b(e,.12,.19);oo(d,Qe,m0,b0,b0*b(e,.24,.34),b(e,-.9,.9),.014,b(e,.34,.68))}}{const _e=ut[0]+Rt*.68-re*2.8,Te=ut[1]+Lt*.68-te*2.8;an(n,d,e,_e,Te,7.6,2.5,.1,.34,.24,5)}const ke=vi.points,Kt=ke[1],Le=ke[2],Je=Le[0]-Kt[0],Xe=Le[1]-Kt[1],g0=Math.hypot(Je,Xe)||1,ee=Je/g0,we=Xe/g0,Ee=we,Se=-ee,We=1.95;for(let _e=0;_e<12;_e++){const Te=kt(.42,.94,_e/11),gt=Kt[0]+Je*Te-Ee*.48,Bt=Kt[1]+Xe*Te-Se*.48,de=_t(gt,Bt)+We,Re=b(e,.32,.86),i0=Gt(gt+Ee*.26,de+Re*.55,Bt+Se*.26);Zt(n,Gt(gt,de-.5,Bt),i0,.022,.01,5);for(let x0=0;x0<14;x0++){const Ze=x0*2.39996+e()*.5,Ve=Gt(gt+ee*b(e,-.35,.35)+Ee*b(e,-.05,.42),de+b(e,-.04,Re),Bt+we*b(e,-.35,.35)+Se*b(e,-.05,.42)),ze=Gt(Ee*b(e,.2,.85)+ee*Math.cos(Ze)*.55,b(e,.15,.95),Se*b(e,.2,.85)+we*Math.cos(Ze)*.55),Qe=x0===0&&_e%2===0,p0=b(e,.11,.18);oo(d,Ve,ze,p0,p0*b(e,.42,.64),b(e,-1,1),.018,Qe?b(e,1.08,1.42):b(e,.18,.58))}}}}}function Ip(t,o){const e=new Io;e.name="X3";const n=pp(t),r=new Map;function s(a){let d=r.get(a);return d||(d=new Oe,r.set(a,d)),d}dp(n,s,o),ip(n,s),Ap(n,s);for(const[a,d]of r){if(d.vertexCount===0)continue;const l=new r0(d.build(),a);l.receiveShadow=!0,l.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",l.name="X3-"+(a.name||"mesh"),e.add(l)}return e}function _p(t,o){const e=Yt(2446),n=o(t.bark),r=o(Ne({key:"e1-garden",params:{side:jo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),s=vc(e,.65,(i,c,f,v,h)=>Zt(n,i,c,f,v,h),(i,c,f,v,h,w,x)=>{const y=new rt(-Math.sin(c),0,Math.cos(c)).multiplyScalar(v*.5),k=i.clone().add(new rt(Math.cos(c)*f,h-w,Math.sin(c)*f)),z=i.clone().lerp(k,.48);z.y+=w*.26,r.seed=x,r.quad(D0(i),D0(z.clone().add(y)),D0(k),D0(z.sub(y)))}),{pollardedTree:a,floweringShrub:d,lantern:l}=va.furtherNorthLawn,p=c0(a.s,a.o,z0+1.78);Zt(n,c0(a.s,a.o,z0),p,.21,.16,9);for(let i=0;i<7;i++){const c=c0(a.s+.48*Math.cos(i*2.4),a.o+.46*Math.sin(i*2.4),z0+2.25+e()*.44);Zt(n,p,c,.11,.064,8),s.shrub(c,i,.42,.21)}s.shrub(c0(d.s,d.o,z0),d.s,d.height,d.radius,1.2);for(const i of[-1,1])s.climber(c0(104.2+i*.83,-4.35,z0),c0(104.2+i*.76,-4.38,1.43),c0(104.2+i*1.63,-4.39,1.83),1.25);const g=o(t.ironGreen);Zt(g,c0(l.s,l.o,z0),c0(l.s,l.o,l.height+z0),.048,.033,10),Zt(g,c0(l.s,l.o,l.height+z0),c0(l.s,l.o,l.height+z0+.08),.09,.2,8),Zt(o(t.ceramicWhite),c0(l.s,l.o,l.height+z0+.08),c0(l.s,l.o,l.height+z0+.35),.15,.21,8),Zt(g,c0(l.s,l.o,l.height+z0+.35),c0(l.s,l.o,l.height+z0+.55),.26,.017,8);const m=o(t.timberGreen);for(const i of va.candelabraCacti.items){const c=c0(i.s,i.o,.88);Zt(n,c0(i.s,i.o,-.36),c,i.trunkRadius,i.trunkRadius*.68,9);for(let f=0;f<22;f++){const v=f*2.4,h=(.12+.32*e())*i.spread,w=i.s+Math.cos(v)*h,x=i.o+Math.sin(v)*h*.68,y=c0(w,x,1.5+e()*.61),k=c0(w,x,i.height-.9*e());Zt(m,c,y,.105,.086,6),Zt(m,y,k,.091,.045,6);const z=c0(w+.19*Math.cos(v),x+.19*Math.sin(v),y.y+.35);Zt(m,y,z,.071,.056,6),Zt(m,z,c0(w+.19*Math.cos(v),x+.19*Math.sin(v),k.y-.26),.055,.027,6)}}return s}function Gp(t,o){const e=new Io;e.name="E1";const n=new Map;function r(f){return n.has(f)||n.set(f,new Oe),n.get(f)}function s(f,v,h){const[w,x]=P0(f,v);return[w,h,x]}function a(f,v,h,w,x,y,k,z=k){No(r(f),[s(v,w,k),s(v,x,k),s(h,x,z),s(h,w,z)],0,y)}const d=r(o),l=[[Ua,0],[Ua+.5,-.012],[90.8,-.012],[93.1,z0-.014],[t1,z0-.014]];for(let f=1;f<l.length;f++){const[v,h]=l[f-1],[w,x]=l[f];d.quad(s(v,-6,0),s(v,-5,h),s(w,-5,x),s(w,-6,0)),d.quad(s(v,-5,h),s(v,2,h),s(w,2,x),s(w,-5,x)),d.quad(s(v,2,h),s(v,3,0),s(w,3,0),s(w,2,x))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const p=Gh();a(p,Ua,x1,-.95,.95,-.4,0),a(p,x1,T1,b1,.95,-.4,0,z0);for(const[f,v]of[x1,la[1],la[0]].entries()){const h=[la[1],la[0],T1][f],w=Ra((v+h)/2,-.4);a(t.stucco,v,h,-.95,b1,-.4,w-.032);const x=f===2?h:h-.085;a(p,v,x,-.95,b1,w-.032,w),x<h&&a(t.junctionStone,x,h,-.95,b1,w-.032,w)}a(p,T1,96.6,-.95,.95,-.4,z0),a(p,94.6,96.6,-2,-.95,-.4,z0),a(p,96.6,t1,-.95,.95,-.4,z0),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,z0);const g=qc.gardenWall;a(t.stucco,...qa(g.s),-4.76,-4.54,-.4,z0+g.heightStart,z0+g.heightEnd),a(t.stucco,...qa(g.s),-4.23,-4.07,-.4,z0+.15,z0+.38),a(t.stucco,Ua,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Ra(93,.6));for(const f of[83.5,90]){a(t.timberDark,f-.47,f+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)a(t.timber,f-.45+v*.114,f-.344+v*.114,1.18,1.21,.02,1.86)}for(let f=0;f<24;f++){const v=g.door.s-.575+f*.048,h=w=>Math.sqrt(Math.max(0,w*w-(v+.024-g.door.s)**2));a(t.painted,v,v+.048,-4.55,-4.46,z0,z0+1.58+h(.58)),Math.abs(v+.024-g.door.s)<.46&&a(t.timberDark,v,v+.047,-4.47,-4.44,z0,z0+1.49+h(.46))}const m=_p(t,r);for(const f of $i.planters){const[v,h]=f.s;if(v<71||h>t1)continue;const[w,x]=[...f.o].sort((z,S)=>z-S),y=z=>Math.max(Ra(z,w),Ra(z,x),Ra(z,.5))+f.height,k=[v,x1,...la.slice().reverse(),h].filter(z=>z>=v&&z<=h);for(let z=1;z<k.length;z++){const S=k[z-1],u=k[z];a(t.painted,S,u,w,x,-.4,y(S),y(u));const M=Math.min(.055,(x-w)*.2);a(t.soil,S+.025,u-.025,w+M,x-M,-.38,y(S)+.006,y(u)+.006);const P=f.height>.3||f.id==="cervantes-alberto-corner-bed";P&&f.coping!=="brick"&&a(t.foliageCore,S+.008,u-.008,w+.074,x-.074,Math.min(y(S),y(u)),y(S)+.89,y(u)+.89);const A=Math.ceil((u-S)/.5);for(let G=0;G<A;G++){const j=(G+.5)/A,_=S+(u-S)*j,I=c0(_,(w+x)/2,y(S)*(1-j)+y(u)*j);m.shrub(I,_,f.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(x-w)*.4),P?0:1.25)}}f.coping==="brick"&&a(t.terracotta,v,h,w-.015,w+.135,y(v),y(v)+.038)}const i=qc.seatPillar;a(t.stucco,...qa(i.s),-1.8,-.95,-.4,z0+i.seatHeight),a(t.stucco,...qa(i.s),-1.8,-1.37,z0+i.seatHeight,z0+i.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,z0+i.pillarHeight,z0+i.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,z0+.54,z0+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,z0+.57,z0+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,z0+1.15,z0+1.36);const c=qc.brickSteps;for(let f=0;f<c.risers;f++){const v=-.95-f*.28,h=z0+c.totalRise*(f+1)/c.risers;a(t.painted,...qa(c.s),v-.28,v,-.4,h-.036);for(let w=0;w<6;w++){const x=c.s[0]+w*.126;a(t.terracotta,x,x+.124,v-.28,v+.015,h-.036,h)}}a(t.terracotta,...qa(c.s),-2.18,-1.79,-.4,z0+c.totalRise);for(const[f,v]of n){const h=new r0(v.build(),f);h.receiveShadow=!0,h.castShadow=f!==o,h.name="E1-"+f.name,e.add(h)}return e.add(Ip(t,o)),e}function qa(t){return[t[0],t[1]]}function Ep({x0:t,x1:o,z0:e,z1:n}){const[r,s]=P0(71.7,-6),[a,d]=P0(123,-6),[l,p]=P0(123,3),[g,m]=P0(71.7,3),i=Math.min(n,Ro.z1),c=new hn([[t,-n],[t,-e],[-118,-e],[a,-d],[r,-s],[g,-m],[l,-p],[-84,-34],[-84,-i],[o,-i],[o,-n]].map(([f,v])=>new W0(f,v)));return new Rd(c).rotateX(-Math.PI/2)}function Tp(t){const o=new Io;o.name="D2";const e=Ne({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function r(x){return n.has(x)||n.set(x,new Oe),n.get(x)}function s(x,y,k=qn(x)){const[z,S]=pa(x,y);return[z,k,S]}const a=[[-70,2],[-2,2],[...jn(...P0(2,-1.03))],[...jn(...P0(2,1.03))],[2,6.49],[44,6.49],[...jn(...Ks(0,-1))],[...jn(...Ks(0,1))],[...jn(...Ks(0,3.6))],[51,2],[105,2]];for(let x=1;x<a.length;x++){const[y,k]=a[x-1],[z,S]=a[x];r(e).quadUV(s(y,-2.4),s(z,-2.4),s(z,S),s(y,k),[y,-2.4],[z,-2.4],[z,S],[y,k]),r(t.stucco).quad(s(y,k),s(z,S),s(z,S,0),s(y,k,0))}function d(x,y,k,z,S,u,M){const[P,A]=pa((y+k)/2,(z+S)/2);r(x).obox(P,A,Or.ax,Or.az,k-y,S-z,u,M)}for(let x=-70;x<105;x++){const y=qn(x);d(t.painted,x,x+1,-2.46,-2.19,0,y+.12),d(t.stucco,x,x+1,-2.65,-2.4,y+.1,y+.42),d(t.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),y+.4,y+1.96+.05*Math.sin(x))}const l=Yt(2269),p=new Ki(new ks(1,1),t.foliageCore,352),g=new Cd;for(let x=0;x<16;x++){const y=-64+x*11+l()*3,k=6+l()*5;d(t.bark,y-.17,y+.17,-5.78,-5.44,0,k);for(let z=0;z<22;z++){const S=z*2.4,[u,M]=pa(y+Math.min(2.4,z*.23)*Math.sin(S),-5.6+Math.min(2.4,z*.23)*Math.cos(S));g.position.set(u,k-1.6+l()*3.6,M),g.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),g.rotation.set(.22*l(),S,.33*l()),g.updateMatrix(),p.setMatrixAt(x*22+z,g.matrix)}}p.name="D2-west-screen",p.castShadow=p.receiveShadow=!0,o.add(p);for(const[x,y]of[[-160,-24],[50,180]])r(t.lawn).quad(s(x,-35,-.12),s(y,-35,-.12),s(y,48,-.12),s(x,48,-.12));for(const[x,y]of[[-70,-2],[51,105]])r(t.lawn).quad(s(x,2),s(y,2),s(y,6.5),s(x,6.5));for(const x of[-69,103])d(t.lawn,x-1,x+1,2,14,0,.78),d(t.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const y=qn(x);if(d(t.painted,x,x+1,6.46,6.58,0,y+.1),x>=3&&x<40){const k=z=>qn(z)-.23*bo((35.5-z)/16,0,1);No(r(t.lawn),[s(x,6.58,y+.04),s(x+1,6.58,qn(x+1)+.04),s(x+1,9.1,k(x+1)),s(x,9.1,k(x))],0,0)}}for(const[x,y]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[k]=jn(x,y),z=6.78,S=qn(k);d(t.stucco,k-.14,k+.14,z-.14,z+.14,S-.04,S+.052);const u=(M,P,A,G)=>d(M,k-P,k+P,z-P,z+P,S+A,S+G);u(t.ironBlack,.1,0,.29),u(t.ironBlack,.049,.27,2.65),u(t.ironBlack,.17,2.65,2.72),u(t.lanternPane,.135,2.72,3.09);for(const M of[-.14,.14])for(const P of[-.14,.14])d(t.ironBlack,k+M-.013,k+M+.013,z+P-.013,z+P+.013,S+2.72,S+3.09);u(t.ironBlack,.2,3.09,3.15),u(t.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const y=(P,A,G)=>{const[j,_]=P0(P,A*x);return[j,G,_]},k=x<0?-2:2,z=y(2,1.08,.87),S=y(6.4,1.1,.94),u=s(k,6.49,.89),M=s(k,2,.87);if(x>0){const P=y(6.4,2.22,.938);No(r(t.lawn),[z,u,P,S],0,0)}else No(r(t.lawn),[M,z,S,u],0,0)}const[m,i]=kn,c=r(uh());function f(x,y,k=X2(x,y)){const[z,S]=Ks(x,y);return[z,k,S]}const v=r(t.painted),h=r(ll()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<w.length;x++){const y=w[x-1],k=w[x],z=Hr(y),S=Hr(k);if(c.quadUV(f(z,y),f(S,k),f(i,k),f(i,y),[z,y],[S,k],[i,k],[i,y]),k<=3.6){const u=(M,P)=>f(M,P,.88-.001*M);h.quad(u(a1,y),u(a1,k),u(S,k),x===1?u(S,k):u(z,y))}for(const[u,M]of[[z-.1,S-.1],[i,i]]){const P=(A,G)=>f(A,G,.93);v.quad(P(u,y),P(M,k),P(M+.1,k),P(u+.1,y)),v.quad(f(u,y,0),f(M,k,0),P(M,k),P(u,y)),v.quad(P(u+.1,y),P(M+.1,k),f(M+.1,k,0),f(u+.1,y,0)),x===1&&v.quad(f(u,y,0),P(u,y),P(u+.1,y),f(u+.1,y,0)),x===w.length-1&&v.quad(P(M,k),f(M,k,0),f(M+.1,k,0),P(M+.1,k))}}No(r(t.lawn),[f(0,5.3,.41),f(0,10,.41),f(2.9,10,.41),f(2.9,5.3,.41)],0,0),No(r(t.lawn),[f(0,3.6,.83),f(0,5.3,.83),f(m-.1,5.3,.83),f(m-.1,3.6,.83)],0,0),r(t.stucco).quad(f(m,5.3),f(m,5.3,0),f(i,5.3,0),f(i,5.3)),h.quad(f(0,3.6,.88),f(0,3.6,0),f(m-.1,3.6,0),f(m-.1,3.6,.88)),h.quad(f(0,1,0),f(0,3.6,0),f(0,3.6,.88),f(0,1,.88));for(const[x,y]of n){const k=new r0(y.build(),x);k.name="D2-"+x.name,k.receiveShadow=!0,k.castShadow=x!==e&&y!==c,o.add(k)}return o}function jp(t,o,e,n){const r=t.outline,s=r.length;function a(x,y){return r.map(([k,z],S)=>{const u=r[(S+s-1)%s],M=r[(S+1)%s],[P,A]=gn(k-x*Math.sign(M[1]-u[1]),z+x*Math.sign(M[0]-u[0]));return[P,y,A]})}const d=t.height,l=t.wall,p=d-.052,g=a(.012,0),m=a(.012,d-.04),i=a(0,d-.04),c=a(0,d),f=a(l,d),v=a(l,p);function h(x,y,k){for(let z=0;z<s;z++){const S=(z+1)%s;x.quad(y[z],k[z],k[S],y[S])}}h(o,g,m),h(e,m,i),h(e,i,c),h(e,c,f),h(o,f,v);function w(x,y,k){const z=y.map(S=>x.vertex(S,[0,k,0],S[0],S[2]));for(const[S,u,M]of Xn.triangulateShape(y.map(([P,,A])=>new W0(P,A)),[]))x.tri(z[S],z[k>0?M:u],z[k>0?u:M])}return w(n,v,1),w(o,g,-1),p}function qp(t,o,e,n){const{width:r,bottom:s,height:a,projection:d,bars:l,mid:p,frame:g}=t;function m(v,h,w,x,y,k,z){const S=(u,M)=>{const[P,A]=pt(g,p+u,-M);return[P,z,A]};No(v,[S(h,y),S(h,x),S(w,x),S(w,y)],z-k)}const i=r/2,c=d,f=s+a;m(n,-i-.07,i+.07,0,c+.035,s-.055,s),m(o,-i,i,0,.038,s,f);for(const v of[-i,0,i])m(o,v-.025,v+.025,.038,.073,s,f);for(let v=s+.045;v<f-.05;v+=.088)for(const h of[-1,1]){const w=h*i/2;m(o,w-i/2+.028,w+i/2-.028,.038,.06,v,v+.078)}for(let v=0;v<l;v++){const h=-i+v*r/(l-1);m(e,h-.012,h+.012,c-.012,c+.012,s,f)}for(const v of[-1,1]){const h=v*i;m(e,h-.012,h+.012,c/2-.012,c/2+.012,s,f);for(const w of[s+.04,s+.48,f-.1])m(e,h-.016,h+.016,.065,c-.012,w,w+.03)}for(const v of[s+.04,s+.48,f-.1])m(e,-i-.025,i+.025,c+.012,c+.04,v,v+.03)}function Dp(t,o){const e=new Io;e.name="MP2";const n=new Map;function r(g){return n.has(g)||n.set(g,new Oe),n.get(g)}const s=new Oe,a=r("bark");function d(g,m,i,c,f,v,h){const w=new rt(Math.cos(m),0,Math.sin(m)),x=new rt(-w.z,0,w.x);s.seed=h;const y=(k,z)=>D0(g.clone().addScaledVector(w,i*k).addScaledVector(x,c*z).add(new rt(0,f*k-v*k*k-.26*c*Math.abs(z),0)));for(const k of[-1,1])s.quad(y(0,0),y(.48,0),y(.48,k),y(0,k*.03)),s.quad(y(.48,0),y(1,0),y(1,k*.035),y(.48,k))}for(const g of S3){const m=jp(g,r("stucco"),r("coping"),r("soilMound")),i=g.planting;for(let c=0,f=i.along[0];f<=i.along[1]+1e-6;f+=i.spacing,c++){const v=Yt(dn(g.id+"-"+c)),[h,w]=gn(f,i.across),x=new rt(h,m-.009,w);if(i.kind==="mixed"&&c%2)for(let y=0;y<30;y++)d(x,y*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const y=vc(v,o,(z,S,u,M,P)=>Zt(a,z,S,u,M,P),d),k=i.scale*(g.id==="south-lane-right-far-bed"&&c===0?.42:.68);y.shrub(x,v()*6.28,i.scale*i.heightScale*(.93+.16*v()),k)}}}for(const g of H2)qp(g,r("timberDark"),r("ironBlack"),r("terracotta"));const l=Ne({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=jo;function p(g,m,i){const c=new r0(m.build(),i);c.name="MP2-"+g,c.castShadow=c.receiveShadow=!0,e.add(c)}p("leaves",s,l);for(const[g,m]of n)p(g,m,t[g]);return e.userData.dispose=()=>{e.removeFromParent();for(const g of e.children)g instanceof r0&&g.geometry.dispose();l.dispose()},e}const Th=t=>{const o=wd.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},hl=t=>{const o=Th(t),e=o.outline;return o.hard?e:xd(e,!0,o.corners??.3,o.corners??.3)},f2=t=>[...t,t[0]],Mc=Th("middle-pool-north-path"),dl=Mc.lines.map(t=>T2(t)),fl=Mc.width/2,Wp=vd(dl.map(t=>j2(t,fl)),Mc.joins,.2),Lp=wi.difference([f2(hl("middle-pool-north-lawn"))],[f2(rl)]).map(t=>t.map(o=>o.slice(0,-1))),Rp=hl("middle-pool-north-garden"),Cp=hl("middle-pool-north-front-patio"),Fp=(t,o)=>dl.some(e=>gs(t,o,e)<fl-.12),ra=O1.terraces.find(t=>t.id==="middle-pool-north-terrace"),js={ring:ra.outline,level:ra.rise,wall:ra.outline.slice(0,ra.planting.edges.length+1),wallHeight:ra.face.height,wallThickness:ra.face.thickness};function Np(t,o,e){const n=[];let r=0;return t.forEach((s,a)=>{a&&(r+=Math.hypot(s[0]-t[a-1][0],s[1]-t[a-1][1])),r>=o&&r<=e&&n.push(s)}),n}function jh(t,o){const e=Wr(t,o),n=Wr(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const Vp=Mc.edges.filter(t=>t.kind==="hedge").map(t=>({line:jh(Np(dl[t.line],t.span[0],t.span[1]),fl+t.width/2),height:t.height,depth:t.width})),Bp={line:jh(js.wall,ra.planting.inset),height:js.wallHeight+.45,depth:.8},$p=[...Vp,Bp].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),r=t.filter((s,a)=>a%n===0||a===t.length-1);return r.slice(1).map((s,a)=>{const d=r[a],l=Math.hypot(s[0]-d[0],s[1]-d[1]),p=(s[0]-d[0])/l*.15,g=(s[1]-d[1])/l*.15,m=a===0?0:1,i=a===r.length-2?0:1;return{from:[d[0]-p*m,d[1]-g*m],to:[s[0]+p*i,s[1]+g*i],height:o,depth:e}})}),kc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function zc(t){const[[o,e],[n,r]]=t.front,s=Math.hypot(n-o,r-e),a=(n-o)/s,d=(r-e)/s,l="mirror"in t&&t.mirror?-1:1;return([p,g])=>[o+a*p-d*g*l,e+d*p+a*g*l]}const Up=[...$p,...kc.sides.flatMap(t=>{const o=zc(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],Op=kc.sides.flatMap(t=>{const o=zc(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),Hp=kc.sides.flatMap(t=>{const o=zc(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function Yp(t){const o=new Io;o.name="MP1-patios";const e=new Oe,n=new Oe,r=new Oe,s=new Oe,a=new Oe,d=new Oe,l=new Oe,p=new Oe;for(const[x,...y]of Lp)r.horizontal(x,.012,!0,void 0,y);r.horizontal(Rp,.012),e.horizontal(Cp,.022);for(const[x,...y]of Wp)n.horizontal(x,.022,!0,void 0,y);s.horizontal(js.ring,js.level),js.ring.forEach(([x,y],k)=>{const[z,S]=js.ring[(k+1)%js.ring.length],u=js.level;a.quad([x,0,y],[x,u,y],[z,u,S],[z,0,S]),a.quad([z,0,S],[z,u,S],[x,u,y],[x,0,y])});const g=js.wall,m=Wr(g,js.wallThickness),i=Wr(g,-js.wallThickness),c=m[2][1]<i[2][1]?m:i;za(a,g.map((x,y)=>({left:c===m?c[y]:x,right:c===m?x:c[y],base:0,top:js.wallHeight})));for(const x of kc.sides){const y=zc(x),k=x.level;for(const z of x.patios){const S=z.ring.map(y);(z.paving==="stone"?n:e).horizontal(S,k),k>.1&&S.forEach(([u,M],P)=>{const[A,G]=S[(P+1)%S.length];a.quad([u,0,M],[u,k,M],[A,k,G],[A,0,G]),a.quad([A,0,G],[A,k,G],[u,k,M],[u,0,M])})}for(const z of x.lawns)r.horizontal(z.map(y),k-.008);"path"in x&&n.horizontal(j2(T2(x.path),x.pathWidth/2),k+.004);for(const z of x.walls){const S=z.points.map(y),u=z.thickness/2;za(a,S.map(([M,P],A)=>{const[G,j]=S[Math.max(0,A-1)],[_,I]=S[Math.min(S.length-1,A+1)],E=Math.hypot(_-G,I-j),T=-(I-j)/E*u,L=(_-G)/E*u;return{left:[M-T,P-L],right:[M+T,P+L],base:0,top:z.height}}))}for(const z of x.furniture){const[S,u]=y(z.at),[M,P]=y([z.at[0]+1,z.at[1]]);f(z,S,k,u,Math.atan2(P-u,M-S)+(z.turn??0))}}function f(x,y,k,z,S){const u=Math.cos(S),M=Math.sin(S),P=(j,_)=>[y+u*j-M*_,z+M*j+u*_],A=(j,_,I)=>{const[E,T]=P(j,_);return new rt(E,k+I,T)},G=(j,_,I,E,T,L,q,W=0)=>j.obox(...P(_,I),Math.cos(S+W),Math.sin(S+W),E,T,k+L,k+q);if(x.kind==="table"){G(p,0,0,1.3,.8,.71,.745);for(const _ of[-.57,.57])for(const I of[-.33,.33])G(l,_,I,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,x.chairs).forEach(([_,I,E])=>{const T=Math.cos(E);G(p,_,I,.45,.42,.42,.45);for(const L of[-.21,.21])G(l,_+L,I+.19*T,.035,.035,0,.42),G(l,_+L,I-.2*T,.035,.035,0,.88),G(l,_+L,I,.045,.42,.62,.65);for(const L of[.58,.7,.8])G(p,_,I-.2*T,.4,.022,L,L+.075)})}else if(x.kind==="recliner"){d.seed=.3;const j=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let _=1;_<j.length;_++){const[I,E]=j[_-1],[T,L]=j[_],q=[A(I,-.24,E),A(I,.24,E),A(T,.24,L),A(T,-.24,L)].map(W=>[W.x,W.y,W.z]);d.quad(q[0],q[1],q[2],q[3]),d.quad(q[3],q[2],q[1],q[0]);for(const W of[-.26,.26])Zt(l,A(I,W,E),A(T,W,L),.014)}for(const _ of[-.28,.28])Zt(l,A(-.42,_,.01),A(.3,_,.62),.014),Zt(l,A(.4,_,.01),A(-.4,_,.62),.014),Zt(l,A(-.42,_,.63),A(.32,_,.63),.02)}else if(x.kind==="covered"){const[j,_,I]=x.size,E=d;E.seed=x.color==="green"?2:.3;const T=(W,C)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([F,V])=>{const B=A(F*j*W/2,V*_*W/2,C);return[B.x,B.y,B.z]}),L=[T(.97,.02),T(1.03,I*.45),T(1,I-.04),T(.9,I)],q=W=>{E.quad(W[0],W[1],W[2],W[3]),E.quad(W[3],W[2],W[1],W[0])};for(let W=1;W<L.length;W++)for(let C=0;C<4;C++)q([L[W-1][C],L[W-1][(C+1)%4],L[W][(C+1)%4],L[W][C]]);q(L[3])}else if(x.kind==="mat")for(let j=0;j<12;j++)d.seed=j%2?1:0,G(d,-.55+j*.1,0,.1,.85,.004,.016);else if(x.kind==="light")G(l,0,0,.11,.11,0,.3),G(a,0,0,.13,.13,.3,.44),G(l,0,0,.17,.17,.44,.475);else if(x.kind==="meter-box")G(a,0,0,.95,.42,0,.98),G(e,0,0,1.05,.52,.98,1.03),G(l,0,.215,.4,.012,.5,.72);else if(x.kind==="parasol"){d.seed=x.color==="orange"?3:x.color==="dark"?0:x.color==="cream"?.7:1;const j=8,_=2.62;G(l,0,0,.42,.42,0,.07),Zt(p,A(0,0,.05),A(0,0,_+.06),.021);const I=(T,L)=>Array.from({length:j+1},(q,W)=>{const C=A(Math.cos(W*2*Math.PI/j)*T,Math.sin(W*2*Math.PI/j)*T,L);return[C.x,C.y,C.z]}),E=x.closed?[I(.03,_),I(.1,2.2),I(.14,1.45),I(.07,1.3)]:[I(.03,_),I(1.4,2.12),I(1.4,1.98)];for(let T=1;T<E.length;T++)for(let L=0;L<j;L++){const[q,W,C,F]=[E[T-1][L],E[T-1][L+1],E[T][L+1],E[T][L]];d.quad(q,W,C,F),d.quad(F,C,W,q)}if(!x.closed)for(let T=0;T<j;T++){const[L,q,W]=E[1][T];Zt(p,A(0,0,1.95),new rt(L,q-.02,W).lerp(A(0,0,_-.04),.45),.009)}}}const v=Ne({key:"patio-stone",surface:`${pc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),h=Ne({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),w=(x,y,k,z=!0)=>{if(!y.idx.length)return;const S=new r0(y.build(),k);S.name="MP1-patio-"+x,S.castShadow=z,S.receiveShadow=!0,o.add(S)};return w("tiles",e,t.terracotta,!1),w("stone",n,v,!1),w("lawns",r,t.lawn,!1),w("walls",a,t.painted),w("soil",s,ll(),!1),w("cloth",d,h),w("frames",l,t.lounger),w("wood",p,t.timber),o}const Xp="6265801UF1366N_part5",Zp=.515,Kp=.17,Jp=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Qp=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],tu={u:[.35,1.85],top:7.5,over:{y:6}},eu={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},ou=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Ys={building:Xp,patio:Zp,recess:Kp,fronts:Jp,steps:Qp,corner:tu,balcony:eu,vines:ou},su=Ys.fronts,nu=xn.find(t=>t.id===Ys.building).ring,nc=t=>nu[t];function P1([t,o]){const[e,n]=nc(t),[r,s]=nc(o),a=Math.hypot(r-e,s-n),d=(r-e)/a,l=(s-n)/a,p=t<o?1:-1;return{len:a,at:(g,m,i)=>[e+d*g+l*p*i,m,n+l*g-d*p*i]}}const br=(t,o,e)=>{const[n,r]=nc(o),[s,a]=nc(e),d=(s-n)**2+(a-r)**2,l=((t[0]-n)*(s-n)+(t[1]-r)*(a-r))/d;return l>-.02&&l<1.02&&Math.hypot(t[0]-n-l*(s-n),t[1]-r-l*(a-r))<.06},au=[...Ys.fronts,...Ys.steps].map(t=>t.corners),ru=[[44,45],[53,55]];function qh(t,o){const e=n=>br(t,n[0],n[1])&&br(o,n[0],n[1]);return au.some(e)?"traced":ru.some(e)||br(t,54,52)&&!br(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const cu=Ys.vines.map(t=>{const o=P1(t.corners),[e,,n]=o.at(0,0,0),[r,,s]=o.at(0,0,1);return{...t,path:t.path.map(([a,d])=>o.at(a,d,.06)),out:[r-e,s-n]}});function iu([t,o,,e],n,r=0){const a=(t+o)/2,d=(o-t)/2;return Array.from({length:15},(l,p)=>{const g=1-2*p/14;return[a+(d-r)*g,e-r-n*g*g]})}function lu(t){var S;const o=new Io;o.name="MP1-west-fronts";const e=new Oe,n=new Oe,r=new Oe,s=new Oe,a=new Oe,d=new Oe,l=new Oe,p=new Oe,g=new Oe,m=(u,M,P,A,G,j,_,I)=>{const[E,,T]=M.at((P+A)/2,0,(G+j)/2),[L,,q]=M.at(0,0,0),[W,,C]=M.at(1,0,0);u.obox(E,T,W-L,C-q,A-P,Math.abs(j-G),_,I);const F=[[P,G],[A,G],[A,j],[P,j]].map(([X,ht])=>M.at(X,_,ht)),[V,B,,N]=F;(B[2]-V[2])*(N[0]-V[0])-(B[0]-V[0])*(N[2]-V[2])<0||F.reverse(),u.quad(F[0],F[1],F[2],F[3])},i=(u,M,P,A,G=[])=>{const j=[P,...G].flat(),_=q=>q.map(([W,C])=>new W0(W,C)),I=M.at(0,0,0),E=M.at(0,0,1),T=[E[0]-I[0],0,E[2]-I[2]],L=j.map(([q,W])=>u.vertex(M.at(q,W,A),T,q,W));for(const[q,W,C]of Xn.triangulateShape(_(P),G.map(_))){const[F,V,B]=[q,W,C].map(H=>new rt(...M.at(j[H][0],j[H][1],A))),N=V.sub(F).cross(B.sub(F)).dot(new rt(...T))>0;u.tri(L[q],L[N?W:C],L[N?C:W])}},c=(u,M,P)=>{for(let A=1;A<M.length;A++)u.quad(M[A-1],M[A],P[A],P[A-1]),u.quad(P[A-1],P[A],M[A],M[A-1])},f=u=>{const[M,P,A]=u.opening;return[[M,A],[P,A],...iu(u.opening,u.sag)]},v=(u,M,P)=>{const[A,G,j,_]=M.opening,I=(A+G)/2,E=(G-A)/2,T=W=>_-M.sag*((W-I)/E)**2;if(i(s,u,f(M),-P+.005),M.kind==="window"){for(const W of[A,G-.045])m(r,u,W,W+.045,-P,-P+.05,j,T(W+.02));m(r,u,A,G,-P,-P+.05,j,j+.05),m(r,u,A,G,-P,-P+.05,_-M.sag-.02,_-.01),m(l,u,A-.03,G+.03,-P,.03,j-.045,j);return}const L=M.leaves??2,q=(G-A)/L;for(let W=0;W<L;W++){if(M.ajar&&W>0&&W<L-1||M.ajar&&L===2&&W===0)continue;const C=A+W*q+.008,F=C+q-.016,V=-P+.02,B=.04,N=Math.min(T(C),T(F));for(const yt of[C,F-.06])m(r,u,yt,yt+.06,V,V+B,j+.01,Math.min(T(yt),T(yt+.06)));const H=Array.from({length:7},(yt,jt)=>C+(F-C)*jt/6);i(r,u,[[C,N-.1],[F,N-.1],...H.slice().reverse().map(yt=>[yt,T(yt)])],V+B);const X=N-j,ht=X>1.6?[.01,X*.42,X-.12]:[.01,X*.5,X-.12];for(const yt of ht)m(r,u,C,F,V,V+B,j+yt,j+yt+.08);for(let yt=j+.12;yt<N-.1;yt+=.055)m(r,u,C+.05,F-.05,V+.004,V+B-.01,yt,yt+.037)}},h=(u,M,P,A)=>{const G=(j,_,I)=>Array.from({length:17},(E,T)=>{const L=2*T/16-1;return u.at((M[0]+M[1])/2+L*((M[1]-M[0])/2+I),P+j+A*(1-L*L),_)});for(const[j,_,I]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(n,G(j,I,I),G(_,I,I)),c(n,G(j,0,I),G(j,I,I)),c(n,G(_,0,I),G(_,I,I))},w=(u,M,P,A)=>{const G=(_,I,E)=>new rt(...u.at(_,E,I));m(n,u,M[0],M[1],0,A+.03,P[0]-.09,P[0]),m(l,u,M[0]-.01,M[1]+.01,0,A+.04,P[0],P[0]+.02);for(const _ of[P[0]+.08,P[1]]){Zt(a,G(M[0],A,_),G(M[1],A,_),.011);for(const I of M)Zt(a,G(I,0,_),G(I,A,_),.011)}const j=Math.round((M[1]-M[0])/.1);for(let _=0;_<=j;_++){const I=M[0]+(M[1]-M[0])*_/j;Zt(a,G(I,A,P[0]+.02),G(I,A,P[1]),.007)}},x=(u,M,P)=>{m(n,u,M-.055,M+.055,0,.03,P-.05,P+.42),m(g,u,M-.06,M+.06,.06,.18,P+.04,P+.28);for(const A of[-.065,.05])for(const G of[.055,.17])m(n,u,M+A,M+A+.015,G,G+.015,P+.02,P+.3);m(n,u,M-.08,M+.08,.03,.2,P+.28,P+.32),m(n,u,M-.045,M+.045,.07,.165,P+.32,P+.38),m(n,u,M-.075,M+.075,.03,.195,P,P+.035)};for(const u of su){const M=P1(u.corners),P=u.from??0,A=(S=u.panels)==null?void 0:S[0],G=_=>A&&_.opening[3]<A.y[1]?A.out:0,j=u.openings.filter(_=>!G(_));if(e.seed=.4,i(e,M,[[P,-.02],[M.len,-.02],[M.len,u.top],[P,u.top]],0,j.map(f)),m(e,M,P,M.len,-.28,-.005,Math.max(5.6,...u.openings.map(_=>_.opening[3]+.04)),u.top-.001),A){const _=u.openings.filter(T=>G(T)>0),[I,E]=A.u;i(e,M,[[I,A.y[0]],[E,A.y[0]],[E,A.y[1]],[I,A.y[1]]],A.out,_.map(f)),c(e,[M.at(E,A.y[0],0),M.at(E,A.y[1],0),M.at(I,A.y[1],0),M.at(I,A.y[0],0)],[M.at(E,A.y[0],A.out),M.at(E,A.y[1],A.out),M.at(I,A.y[1],A.out),M.at(I,A.y[0],A.out)]);for(const T of A.bands)m(n,M,I,E+.05,0,A.out+.05,T,T+.05),m(n,M,I,E+.03,0,A.out+.025,T-.035,T)}for(const _ of u.openings){const I=G(_),E=Ys.recess,T=[...f(_),f(_)[0]],L=I?I-.012:E;c(e,T.map(([q,W])=>M.at(q,W,I)),T.map(([q,W])=>M.at(q,W,I-L))),v({len:M.len,at:(q,W,C)=>M.at(q,W,C+I)},_,L)}if(u.windowHood){const{u:[_,I],y:E,cornice:T,top:L}=u.windowHood,q=u.openings[0].opening;for(const[F,V]of[[_,q[0]-.03],[q[1]+.03,I]])m(n,M,F,V,0,.06,E[0],E[1]);m(n,M,_,I,0,.06,q[3]+.05,E[1]),m(n,M,_-.04,I+.04,0,.1,E[1],E[1]+.05),m(n,M,_-.03,I+.03,0,.05,E[1]+.05,T),m(n,M,_-.17,I+.17,0,.22,T,T+.05);const W=(F,V)=>M.at(F,T+.05,V),C=(F,V)=>M.at(F,L,V);c(n,[W(_-.13,0),W(_-.13,.18),W(I+.13,.18),W(I+.13,0)],[C(_,0),C(_,.05),C(I,.05),C(I,0)]),m(n,M,_-.02,I+.02,0,.08,L,L+.04)}if(u.awning){const{u:[_,I],y:E,drop:T,out:L}=u.awning,q=(A==null?void 0:A.out)??0;m(n,M,_,I,q,q+.12,E-.02,E+.08);const W=(F,V,B)=>M.at(F,B,V);c(p,[W(_,q+.04,E),W(I,q+.04,E)],[W(_,q+L,E-T*.5),W(I,q+L,E-T*.5)]);const C=Array.from({length:57},(F,V)=>_+(I-_)*V/56);c(p,C.map(F=>W(F,q+L,E-T*.5)),C.map((F,V)=>W(F,q+L,E-T*.82-.07*Math.abs(Math.sin(V*Math.PI/8)))))}if(u.column){const{u:_,y:[I,E]}=u.column,T=L=>new rt(...M.at(_,L,.02));Zt(n,T(I),T(E-.1),.085,.075,14);for(const[L,q]of[[0,.1],[E-I-.16,.095],[E-I-.08,.115]])Zt(n,T(I+L),T(I+L+.05),q,q,14)}u.sill&&m(l,M,u.sill.u[0],u.sill.u[1],-.1,.05,u.sill.y-.05,u.sill.y);for(const _ of u.doorHoods??[]){h(M,_.u,_.y,_.rise);const I=u.openings[u.openings.length-1].opening;for(const[E,T]of[[_.u[0]+.06,I[0]-.04],[I[1]+.04,_.u[1]-.06]])m(n,M,E,T,0,.045,Ys.patio,_.y+.02)}for(const _ of u.railings??[])w(M,_.u,_.y,_.out);if(u.cornice){const{u:[_,I],y:E,out:T}=u.cornice;for(const[L,q]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])m(n,M,_,I,0,T+q-.06,E+L,E+L+.06)}for(const[_,I]of u.lanterns??[])x({len:M.len,at:(E,T,L)=>M.at(E,T,L+((A==null?void 0:A.out)??0))},_,I)}for(const u of Ys.steps){const M=P1(u.corners);i(e,M,[[0,-.02],[M.len,-.02],[M.len,u.top],[0,u.top]],0);const P=u.corners[0]===50?[0,2.6]:u.corners[0]===48?[-1.9,M.len]:[0,1.2];m(e,M,P[0],P[1],-.26,-.002,5.6,u.top-.002)}{const{u:[u,M],top:P,over:A}=Ys.corner,G=P1([54,52]);m(e,G,u,M,-2.1,-.004,-.02,P-.002),m(e,G,u,M,-4.2,-2.1,A.y,P-.002)}{const u=Ys.balcony,M=P1(u.corners),[P,A]=u.u,G=(N,H,X)=>new rt(...M.at(N,H,X)),j=-.68;m(n,M,P,A,j,u.out+.06,u.deck[0],u.deck[1]),m(n,M,P-.02,A+.02,.02,u.out+.1,u.deck[1]-.06,u.deck[1]-.005);for(const N of u.posts)m(r,M,N-.05,N+.05,u.out-.1,u.out,u.deck[1],u.beam),m(r,M,N-.18,N+.18,u.out-.095,u.out-.005,u.beam-.09,u.beam),m(r,M,N-.11,N+.11,u.out-.095,u.out-.005,u.beam-.17,u.beam-.09);m(r,M,P-.05,A+.05,u.out-.12,u.out+.02,u.beam,u.beam+.13),m(r,M,P,A,u.out-.09,u.out-.01,u.rail-.06,u.rail),m(r,M,P,A,u.out-.08,u.out-.02,u.deck[1]+.07,u.deck[1]+.12);for(let N=P+.13;N<A-.05;N+=.135)m(r,M,N-.02,N+.02,u.out-.07,u.out-.03,u.deck[1]+.1,u.rail-.04);for(const N of[P+.03,A-.03]){m(r,M,N-.03,N+.03,0,u.out-.05,u.rail-.06,u.rail),m(r,M,N-.05,N+.05,j,u.out,u.beam,u.beam+.13);for(let H=.1;H<u.out-.12;H+=.135)m(r,M,N-.02,N+.02,H,H+.04,u.deck[1],u.rail-.04)}for(const N of u.braces)Zt(r,G(N,u.braceFoot,j+.03),G(N,u.deck[0]+.02,.1),.05,.05,6);const _=u.roof,[I,E]=_.u,[T,L]=_.eave,q=j-.02,W=Math.hypot(T-q,_.ridge-L),C=(N,H,X)=>M.at(N,X,H),F=.21,V=Math.round((E-I)/F),B=7;for(let N=0;N<V;N++){const H=I+(N+.5)*(E-I)/V;for(let X=0;X<B;X++){const ht=X/B,yt=(X+1.12)/B,jt=(Pt,It)=>G(H,L+(_.ridge-L)*Pt+It,T+(q-T)*Pt);d.seed=(N*7+X*13)%17/17,Zt(d,jt(ht,.05),jt(Math.min(1,yt),.02),.088,.07,10)}}d.quadUV(C(I,T,L),C(E,T,L),C(E,q,_.ridge),C(I,q,_.ridge),[0,0],[E-I,0],[E-I,W],[0,W]),d.quadUV(C(E,T,L),C(I,T,L),C(I,q,_.ridge),C(E,q,_.ridge),[0,0],[E-I,0],[E-I,W],[0,W]),c(n,[C(I,T-.04,L-.03),C(E,T-.04,L-.03)],[C(I,j,u.beam+.1),C(E,j,u.beam+.1)]),m(n,M,I,E,T-.08,T-.02,L-.09,L);for(const N of[I,E])c(n,[C(N,T-.02,L-.09),C(N,q,L-.09)],[C(N,T-.02,L),C(N,q,_.ridge)]);Zt(d,G(I,_.ridge+.03,q+.04),G(E,_.ridge+.03,q+.04),.1,.1,10)}const y=Ne({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});y.side=jo;const k=Ne({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),z=(u,M,P,A=!0)=>{if(!M.idx.length)return;const G=new r0(M.build(),P);G.name="MP1-west-"+u,G.castShadow=A,G.receiveShadow=!0,o.add(G)};return z("walls",e,t.stucco),z("mouldings",n,t.painted),z("shutters",r,t.timber),z("glass",s,t.glass,!1),z("iron",a,t.ironBlack),z("tiles",d,k),z("sills",l,t.terracotta),z("awning",p,y),z("lanterns",g,t.glass,!1),o}const p2=new rt,u2=new rt,m2=new rt;function $n(t,o,e,n){const r=(a,d)=>d.set(t.pos[a*3],t.pos[a*3+1],t.pos[a*3+2]),s=r(o,new rt);r(e,p2).sub(s),r(n,u2).sub(s),m2.set(t.nor[o*3]+t.nor[e*3]+t.nor[n*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[n*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[n*3+2]),p2.cross(u2).dot(m2)<0?t.tri(o,n,e):t.tri(o,e,n)}function yr(t,[o,e],n,r,s=14,a=0,d=Math.PI*2){const l=t.vertexCount;let p=0;r.forEach(([m,i],c)=>{const[f,v]=r[Math.max(0,c-1)],[h,w]=r[Math.min(r.length-1,c+1)],x=Math.hypot(h-f,w-v)||1,y=(w-v)/x,k=-(h-f)/x;c&&(p+=Math.hypot(m-f,i-v));for(let z=0;z<=s;z++){const S=a+(d-a)*z/s;t.vertex([o+Math.cos(S)*m,n+i,e+Math.sin(S)*m],[Math.cos(S)*y,k,Math.sin(S)*y],(m||.01)*S,p)}});const g=s+1;for(let m=1;m<r.length;m++)for(let i=0;i<s;i++){const c=l+(m-1)*g+i,f=l+m*g+i;r[m-1][0]>0&&$n(t,c,c+1,f),r[m][0]>0&&$n(t,c+1,f+1,f)}}function g2(t,o,e,n,r,s){const d=[0,1,2,3].map(c=>{const f=c*Math.PI/6;return[.03-Math.cos(f)*.03,r-.03+Math.sin(f)*.03]}),l=[[0,n],...d,...d.map(([c,f])=>[e-c,f]).reverse(),[e,n]],p=o.slice(1).map((c,f)=>{const v=o[f],h=Math.hypot(c[0]-v[0],c[1]-v[1]);return[(c[0]-v[0])/h,(c[1]-v[1])/h]}),g=([c,f])=>[-f*s,c*s];let m=0;const i=[];p.forEach((c,f)=>{const v=Math.hypot(o[f+1][0]-o[f][0],o[f+1][1]-o[f][1]),h=[f,f+1].map((w,x)=>{const y=x?p[f+1]:p[f-1],k=g(c),z=y?g(y):k,S=y&&c[0]*y[0]+c[1]*y[1]>.8,u=[k[0]+z[0],k[1]+z[1]],M=2/Math.max(u[0]**2+u[1]**2,.8),P=[u[0]*M,u[1]*M],A=Math.hypot(...u),G=S?[u[0]/A,u[1]/A]:k;return l.map(([j,_],I)=>{const[E,T]=l[Math.max(0,I-1)],[L,q]=l[Math.min(l.length-1,I+1)],W=Math.hypot(L-E,q-T),C=-(q-T)/W,F=(L-E)/W,V=[o[w][0]+P[0]*j,_,o[w][1]+P[1]*j];return{at:V,id:t.vertex(V,[G[0]*C,F,G[1]*C],m+x*v,_)}})});f||i.push(h[0].map(w=>w.at)),f===p.length-1&&i.push(h[1].map(w=>w.at));for(let w=1;w<l.length;w++){const[x,y,k,z]=[h[0][w-1].id,h[1][w-1].id,h[1][w].id,h[0][w].id];$n(t,x,y,k),$n(t,x,k,z)}m+=v}),i.forEach((c,f)=>{const v=f?p[p.length-1]:[-p[0][0],-p[0][1]],h=c.map(w=>t.vertex(w,[v[0],0,v[1]],0,w[1]));for(let w=1;w<h.length-1;w++)$n(t,h[0],h[w],h[w+1])})}function hu(t,o,e,n){const r=o.reduce((m,i)=>m+i[0],0)/o.length,s=o.reduce((m,i)=>m+i[1],0)/o.length,a=[[0,e,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],d=t.vertexCount;for(const[m,i,c]of a)o.forEach(([f,v],h)=>{const[w,x]=o[(h+o.length-1)%o.length],[y,k]=o[(h+1)%o.length];let z=k-x,S=-(y-w);const u=Math.hypot(z,S);z*(f-r)+S*(v-s)<0&&(z=-z,S=-S);const M=Math.sqrt(1-c*c);t.vertex([f-z/u*m,i,v-S/u*m],[z/u*M,c,S/u*M],h*.03,i)});const l=o.length;for(let m=1;m<a.length;m++)for(let i=0;i<l;i++){const c=(i+1)%l,f=d+(m-1)*l,v=d+m*l;$n(t,f+i,f+c,v+i),$n(t,f+c,v+c,v+i)}const p=t.vertex([r,n,s],[0,1,0],0,0),g=d+(a.length-1)*l;for(let m=0;m<l;m++)$n(t,p,g+m,g+(m+1)%l)}function ho(t,o,e,n,r,s,a,d){t.obox(...pt(o,(e+n)/2,(r+s)/2),o.ax,o.az,n-e,s-r,a,d)}function zs(t,o,e,n,r,s=0){const a=e/2+s,d=o+n+s,l=(a*a+r*r)/(2*r),p=Math.asin(a/l);return[[t-a,o],...Array.from({length:15},(g,m)=>{const i=-p+2*p*m/14;return[t+Math.sin(i)*l,d-l+Math.cos(i)*l]}),[t+a,o]]}function du(t,o,e,n,r){const s=e/2,a=(s*s+n*n)/(2*n),d=Math.asin(s/a),l=p=>Array.from({length:17},(g,m)=>{const i=-d+2*d*m/16;return[t+Math.sin(i)*p,o-a+Math.cos(i)*p]});return[...l(a),...l(a+r).reverse()]}function _r(t,o,e,n,r,s,a,d){const p=[[r,r+.1],...d?[[d-.045,d+.045]]:[],[s-.06,s]];for(const[m,i]of[[e,e+.055],[n-.055,n]])ho(t,o,m,i,a,a+.035,r,s);for(const[m,i]of p)ho(t,o,e+.055,n-.055,a+.003,a+.035,m,i);const g=(m,i,c)=>{const[f,v]=pt(o,m,i);return[f,c,v]};for(let m=1;m<p.length;m++){const i=p[m-1][1],c=p[m][0],f=Math.round((c-i)/.046),v=(c-i)/f;for(let h=0;h<f;h++){const w=i+h*v,x=e+.055,y=n-.055;t.quad(g(y,a+.006,w),g(x,a+.006,w),g(x,a+.03,w+v*1.05),g(y,a+.03,w+v*1.05)),t.quad(g(y,a+.016,w-.011),g(x,a+.016,w-.011),g(x,a+.006,w),g(y,a+.006,w))}}}function fu(t,o,e,n){const{frame:r,width:s,depth:a}=P5,d=Mo+2.72,l=.27,p=z=>6.09+.56*z,g=(z,S,u,M)=>[[z,u],[S,u],[S,M],[z,M]],m=(z,S,u)=>{const[M,P]=pt(r,z,S);return[M,u,P]};function i(z,S,u,M,P,A){const _=Array.from({length:z},(E,T)=>s*(T+.5)/z),I=_.map(E=>zs(E,P,.91,A,.14));eo(t,r,S,S+.26,g(0,s,u,M),I);for(const E of _){eo(o,r,S+.14,S+.19,zs(E,P,.91,A,.14,.01));for(const[T,L]of[[E-.91/2,E-.005],[E+.005,E+.91/2]])_r(o,r,T,L,P+.01,P+A-.14,S+.1,P+A*.52)}}i(2,0,-.02,d-.18,Mo,2.14),i(3,l,d-.02,p(l)-.035,d+.035,2.6),eo(t,r,-.22,a+.12,g(-.025,s+.025,d-.21,d)),eo(t,r,-.265,-.205,g(-.06,s+.06,d-.11,d-.035));const c=s0(pt(r,s,0),[r.cx,r.cz]);for(const z of[0,s-.105])eo(t,c,z,z+.105,[[.02,d],[l+.02,d],[l+.02,p(l)],[.02,p(.02)]]);eo(t,c,-.08,.06,g(l,1.05,d-.02,p(l)-.055));for(const z of[.11,s/2,s-.11])eo(o,c,z-.035,z+.035,[[-.2,d-.21],[0,d-.77],[0,d-.21]]);const f=-.105;for(const z of[d+.09,d+1.01]){eo(o,r,f-.038,f+.038,g(.055,s-.055,z,z+.055));for(const S of[.09,s-.09])ho(o,r,S-.032,S+.032,f,.06,z,z+.055)}for(let z=0;z<=24;z++){const S=.09+(s-.18)*z/24,u=z%8===0,M=u?.043:.022;ho(o,r,S-M,S+M,f-M,f+M,u?d:d+.13,u?p(f)-.12:d+1.02)}const v=-.34,h=(z,S,u,M,P,A)=>eo(o,c,u,M,[[z,p(z)+A-P],[S,p(S)+A-P],[S,p(S)+A],[z,p(z)+A]]);h(v,l+.035,-.09,s+.09,.085,0),h(f-.065,f+.065,.015,s-.015,.12,-.08),eo(t,r,v-.025,v+.02,g(-.1,s+.1,p(v)-.09,p(v)+.01));const w=e.seed;e.seed=n;const x=16,y=2,k=(l-v)/y;for(let z=0;z<x;z++){const S=(s+.18)*(z+.5)/x-.09;for(let u=0;u<y;u++){const M=(P,A,G)=>{const j=Math.PI*A/8,_=(P?.088:.111)-G,I=v+u*k+(P?k+.012:-.053);return m(S-_*Math.cos(j),I,p(I)+.003+_*Math.sin(j))};for(let P=0;P<8;P++)e.quad(M(!1,P,0),M(!0,P,0),M(!0,P+1,0),M(!1,P+1,0)),e.quad(M(!1,P,0),M(!1,P+1,0),M(!1,P+1,.016),M(!1,P,.016)),u===0&&e.quad(M(!1,P,.016),M(!1,P+1,.016),M(!0,P+1,.016),M(!0,P,.016))}}e.seed=w}const pu=0,ni=1,uu=2,mu=3,ai=4,ri=5,v2=6,Gr=[];function gu(t,o,e){return J2(t,o)?(Gr.push({p:t,q:o,height:e}),!0):!1}function ci(t,o,e,n){const r=a=>n*ge(o,...a)[1]-e-.02,s=[];for(let a=0;a<t.length;a++){const d=t[a],l=t[(a+1)%t.length],p=r(d),g=r(l);if(p>=0&&s.push(d),p*g<0){const m=p/(p-g);s.push([d[0]+(l[0]-d[0])*m,d[1]+(l[1]-d[1])*m])}}return s}function vu(t){const o=new Io;o.name="NP1-gateway-patio";const e=new Oe,n=new Oe,r=new Oe,s=new Oe,a=new Oe,d=new Oe,l=new Oe;n.horizontal(X1,.012);for(const k of[H0,fn])n.horizontal(k.outline,.008);n.horizontal(bd(H0),Mo),r.horizontal(ci(fn.outline,To,as.width/2,-1),fn.rise+.012);for(const k of Z2(H0)){const z=k1(H0),S=H0.face.thickness,u=[...q1(k,z*(S-.02)),...q1(k,z*1.12).reverse()],M=ci(u,To,As.across,1),P=Math.sign(ge(Ir,...k[0])[1]);r.horizontal(ci(M,Ir,Fs.width/2,P),Mo+.012)}const p=.055;e.seed=3171,g(To,as.stair.risers,as.stair.tread,as.width,0),g(Ir,Fs.risers,Fs.tread,Fs.width,.01),e.seed=3170;for(const k of[H0,fn])for(const z of ii(k))k===H0&&Math.hypot(z[0][0]-k.outline[1][0],z[0][1]-k.outline[1][1])<.001&&(z[0]=pt(To,.025,As.across)),g2(e,z,k.face.thickness,-.03,Bc(k),k1(k));{const{r:k,across:z,front:S,back:u}=As,M=S+k,P=Bc(H0),A=(_,I)=>pt(To,_,z+I),G=e.vertexCount,j=Array.from({length:17},(_,I)=>A(M-k*Math.sin(I*Math.PI/16),-k*Math.cos(I*Math.PI/16)));hu(e,[...j,A(u,k),A(u,-k)],-.03,P);for(let _=3*G;_<e.pos.length;_+=3){const I=ge(To,e.pos[_],e.pos[_+2])[0];if(I>=M||e.pos[_+1]<0)continue;const E=Math.min(1,(M-I)/k),T=Math.sqrt(1-E*E);e.pos[_+1]-=k*(1-T);const L=new rt(e.nor[_],e.nor[_+1],e.nor[_+2]),q=E/Math.max(T,.01);L.set(L.x-q*L.y*To.ax,L.y,L.z-q*L.y*To.az).normalize(),e.nor[_]=L.x,e.nor[_+1]=L.y,e.nor[_+2]=L.z}}{const k=Vn,[z,S,u,M]=k.outline,P=k.face.thickness;g2(e,[z,S],P,-.03,Bc(k),k1(k));const A=q1([z,S],k1(k)*(P-.02)),G=k.rise+.012;r.horizontal([...A,u,M],G);for(const[j,_]of[[A[1],u],[u,M],[M,A[0]]])e.quad([j[0],-.03,j[1]],[_[0],-.03,_[1]],[_[0],G,_[1]],[j[0],G,j[1]])}H0.edges.forEach((k,z)=>{if(k.kind!=="end"||k.open||z===Fs.edge)return;const{a:S,b:u,n:M}=Ui(H0,z),P=H0.face.thickness;e.obox((S[0]+u[0])/2+M[0]*P/2,(S[1]+u[1])/2+M[1]*P/2,(u[0]-S[0])/Math.hypot(u[0]-S[0],u[1]-S[1]),(u[1]-S[1])/Math.hypot(u[0]-S[0],u[1]-S[1]),Math.hypot(u[0]-S[0],u[1]-S[1]),P,-.03,Mo-.004)}),e.seed=0;for(const{p:k,q:z,height:S}of Gr)!K2(k,z)&&!Ai.some(u=>Da(u,k)&&Da(u,z))&&eo(e,s0(k,[z[0]-k[0],z[1]-k[1]]),0,.2,sa(0,Math.hypot(z[0]-k[0],z[1]-k[1])+.15,-.02,S));Ai.forEach(m),fu(e,s,l,ni);for(const k of Pi)c(k);function g(k,z,S,u,M){const P=u/2-M,A=Mo/z,G=(z-1)*S;for(let j=0;j<z;j++){const _=j*S,I=A*(j+1),E=j===z-1,T=k===To&&j===0,L=E?G+.001:_+S+.02,q=Array.from({length:9},(C,F)=>[_-.022-.012*Math.sin(F*2.7+j*1.9)-(F%8?0:-.014),-P+2*P*F/8]);if(T){const C=[[L,-P],[.21,-P-.055],[.105,-P-.12]];for(let V=0;V<=6;V++){const B=Math.PI*V/12;C.push([.068-.085*Math.sin(B),-P-.065-.085*Math.cos(B)])}q.unshift(...C);const F=[...q,[L,P]].map(([V,B])=>pt(k,V+.012,B));for(let V=1;V<F.length;V++){const[B,N]=F[V-1],[H,X]=F[V];e.quad([B,-.03,N],[H,-.03,X],[H,I-p,X],[B,I-p,N])}n.horizontal([[.22,-P],[-.11,-P],[-.11,-P-.28],[.22,-P-.28]].map(([V,B])=>pt(k,V,B)),.014)}else ho(e,k,_,E?G+.05:G,-P,P,j?A*j-.01:-.03,I-p);const W=[...q,[L,P],...T?[]:[[L,-P]]].map(([C,F])=>pt(k,C,F));n.horizontal(W,I),T&&n.horizontal(W,I-p,!1);for(let C=0;C<(T?q.length:q.length-1);C++){const[F,V]=[W[C],W[C+1]];n.quad([F[0],I-p,F[1]],[V[0],I-p,V[1]],[V[0],I,V[1]],[F[0],I,F[1]]),n.quad([V[0],I-p,V[1]],[F[0],I-p,F[1]],[F[0],I,F[1]],[V[0],I,V[1]])}}}function m(k,z){const{length:S,door:u}=k,{ax:M,az:P,cx:A,cz:G,ox:j,oz:_}=k.frame,I=s0([j-A*Yr,_-G*Yr],[M,P]),E=Gr.find(It=>Da(k,It.p)&&Da(k,It.q)),T=Math.max(((E==null?void 0:E.height)??6)+1.45,7.4),L=.34,q=Math.min(0,...Gr.filter(It=>Da(k,It.p)&&Da(k,It.q)).map(It=>ge(I,...It.p)[0])),W=Mo+3.88,C=k.windows.map(It=>({...It,height:1.36,rise:.17})),F=C.map(It=>zs(It.at,W,It.width,It.height,It.rise));let V=Mo,B=0;u&&(B=ge(I,...u.at)[0],V=Mo+(u.step??0),F.push(zs(B,V,u.width,u.height,u.rise))),eo(e,I,0,L,sa(q,S,-.02,T),F),ho(e,I,q,S,-.03,L+.02,T,T+.05);for(const It of C){const[Ot,$t,xe]=[It.at-It.width/2,It.at+It.width/2,W+It.height-It.rise];eo(s,I,.11,.16,zs(It.at,W,It.width,It.height,It.rise,.01));for(const[Wt,he]of[[Ot,It.at-.004],[It.at+.004,$t]])_r(s,I,Wt,he,W+.01,xe+.02,.07,W+.6);l.seed=ni,ho(l,I,Ot-.06,$t+.06,-.03,.1,W-.025,W)}if(C.length===2){const It=(C[0].at+C[1].at)/2,Ot=pt(I,It,.015);yr(e,Ot,W,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),ho(e,I,It-.085,It+.085,-.075,.03,W+1.05,W+1.11)}if(!u)return;const N=C.length===1,H=N?-.12:0,X=u.lanterns.map(It=>B-It);if(N){const It=Math.min(...X)-.2,Ot=Math.max(...X)+.2,$t=C[0];eo(e,I,H,0,sa(It,Ot,-.02,W-.1),[zs(B,V,u.width,u.height,u.rise)]);for(const[he,Me,oe]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])eo(e,I,H-oe,.004,sa(It-oe,Ot+oe,W+he,W+Me));const xe=$t.width/2,Wt=W+$t.height;eo(e,I,-.045,0,sa($t.at-xe-.13,$t.at+xe+.13,W-.04,Wt+.52),[zs($t.at,W,$t.width,$t.height,$t.rise)]);for(const[he,Me,oe]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])eo(e,I,-.045-oe,.004,sa($t.at-xe-.13-oe,$t.at+xe+.13+oe,Wt+he,Wt+Me))}u.surround&&eo(e,I,-.04,0,zs(B,Mo,u.width,u.height,u.rise,u.surround),[zs(B,V,u.width,u.height,u.rise)]),u.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([It,Ot],$t)=>eo(e,I,-.04-It,0,du(B,V+u.height+(u.surround??0)+.1+Ot,u.hood+$t*.05,u.rise,$t===2?.045:.052)));const ht=B-u.width/2,yt=B+u.width/2,jt=V+u.height-u.rise,Pt=.2;if(u.leaves==="louvred"){eo(s,I,Pt,Pt+.05,zs(B,V,u.width,u.height,u.rise,.01));for(let It=0;It<4;It++)_r(s,I,ht+u.width*It/4+.003,ht+u.width*(It+1)/4-.003,V+.015,jt+.02,Pt-.04,V+.96);ho(s,I,ht,yt,Pt-.045,Pt,jt+.02,jt+.06)}else{eo(d,I,Pt+.06,Pt+.1,zs(B,V,u.width,u.height,u.rise,.01)),eo(a,I,Pt,Pt+.055,zs(B,V,u.width,u.height,u.rise,.01),[sa(ht+.08,yt-.08,V+.005,jt-.05)]);for(const[It,Ot]of[[ht+.08,B-.004],[B+.004,yt-.08]]){for(const[$t,xe]of[[It,It+.085],[Ot-.085,Ot]])ho(a,I,$t,xe,Pt+.012,Pt+.06,V+.02,jt-.05);for(const[$t,xe]of[[V+.02,V+.3],[V+.95,V+1.01],[jt-.14,jt-.05]])ho(a,I,It,Ot,Pt+.016,Pt+.06,$t,xe)}l.seed=ri;for(const It of[B-.05,B+.05])ho(l,I,It-.012,It+.012,Pt-.03,Pt+.012,V+.98,V+1.1);for(const It of[-1,1]){const Ot=pt(I,It<0?ht+.045:yt-.045,Pt-.02),$t=pt(I,It<0?ht+.19:yt-.19,H-.16),xe=s0(It<0?Ot:$t,It<0?[$t[0]-Ot[0],$t[1]-Ot[1]]:[Ot[0]-$t[0],Ot[1]-$t[1]]),Wt=Math.hypot($t[0]-Ot[0],$t[1]-Ot[1]),he=s0(pt(xe,Wt,0),[-xe.ax,-xe.az]);for(const Me of[xe,he])_r(a,Me,0,Wt,V+.015,jt-.04,-.04,V+.86);ho(a,xe,.01,Wt-.01,-.005,.005,V+.015,jt-.04)}}if(u.step){const It=u.width/2+.08;ho(e,I,B-It,B+It,-.34,.02,Mo-.01,V-.03),l.seed=pu,ho(l,I,B-It-.01,B+It+.01,-.36,Pt+.05,V-.03,V+.006)}for(const It of X)i(I,It,N&&It>Math.min(...X)-.2?H:0,Mo+1.62);z===0&&yr(e,pt(I,S-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function i(k,z,S,u){const M=pt(k,z,S-.115);ho(e,k,z-.03,z+.03,S-.08,S,u+.06,u+.12),ho(e,k,z-.045,z+.045,S-.015,S,u-.12,u+.2),yr(e,M,u,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),l.seed=ri;for(let P=0;P<8;P++){const A=(P+.5)*Math.PI/4;l.obox(M[0]+Math.cos(A)*.0705,M[1]+Math.sin(A)*.0705,-Math.sin(A),Math.cos(A),.024,.008,u-.12,u+.1)}}function c(k){const z=s0(k.at,th(k.turn??0)),S=Mo,u=(P,A,G)=>{const[j,_]=pt(z,P,A);return new rt(j,S+G,_)},M=(P,A,G,j)=>{const[_,I,E,T]=[P,A,G,j].map(L=>[L.x,L.y,L.z]);l.quad(_,I,E,T),l.quad(T,E,I,_)};if(k.kind==="dining-set"){const P=Ha.length/2,A=Ha.width/2;for(let j=0;j<7;j++){const _=-A+Ha.width*j/7+.0025,I=-A+Ha.width*(j+1)/7-.0025;l.seed=mu+j*.05,ho(l,z,-P,P,_,I,S+.713,S+.74);const E=(T,L)=>u(T,L,.713).toArray();l.quad(E(-P,_),E(P,_),E(P,I),E(-P,I))}l.seed=ai;for(const j of[-A+.09,A-.09])ho(l,z,-P+.05,P-.05,j-.02,j+.02,S+.66,S+.714);for(const j of[-P+.08,P-.08]){ho(l,z,j-.02,j+.02,-A+.09,A-.09,S+.66,S+.714);for(const _ of[-A+.09,A-.09])ho(l,z,j-.025,j+.025,_-.025,_+.025,S,S+.714)}const G=(k.seats??6)/2;for(const j of[-1,1])for(let _=0;_<G;_++){const I=(_-(G-1)/2)*.6,E=q=>j*(A+.06+q),T=.24,L=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let q=1;q<L.length;q++){const[W,C]=L[q-1],[F,V]=L[q];l.seed=v2,M(u(I-T+.02,E(W),C),u(I+T-.02,E(W),C),u(I+T-.02,E(F),V),u(I-T+.02,E(F),V)),l.seed=ai;for(const B of[-T,T])Zt(l,u(I+B,E(W),C),u(I+B,E(F),V),.013)}l.seed=ai,Zt(l,u(I-T,E(.56),.95),u(I+T,E(.56),.95),.013);for(const q of[-T,T])Zt(l,u(I+q,E(.02),0),u(I+q,E(.03),.64),.014),Zt(l,u(I+q,E(.5),0),u(I+q,E(.4),.42),.014),Zt(l,u(I+q,E(0),.64),u(I+q,E(.5),.66),.018)}}else if(k.kind==="wrapped-parasol"){l.seed=uu,ho(l,z,-.25,.25,-.25,.25,S,S+.09),ho(l,z,-.21,.21,-.21,.21,S+.09,S+.14),l.seed=v2;const P=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],A=18,G=([j,_],I)=>Array.from({length:A+1},(E,T)=>{const L=T*2*Math.PI/A,q=_*(1+.1*Math.sin(L*5+I*.5)+.05*Math.sin(L*3-I));return u(Math.cos(L)*q,Math.sin(L)*q,j)});for(let j=1;j<P.length;j++){const _=G(P[j-1],j-1),I=G(P[j],j);for(let E=0;E<A;E++)M(_[E+1],_[E],I[E],I[E+1])}}else if(k.kind==="chiminea"){const P=k.at;l.seed=ni,yr(l,P,S,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),l.seed=ri;for(let I=0;I<3;I++){const E=I*2*Math.PI/3+.4;Zt(l,u(Math.cos(E)*.12,Math.sin(E)*.12,.25),u(Math.cos(E)*.24,Math.sin(E)*.24,0),.016)}const A=Pi.find(I=>I.kind==="dining-set").at,G=Math.hypot(A[0]-P[0],A[1]-P[1]),j=[(A[0]-P[0])/G,(A[1]-P[1])/G],_=s0([P[0]+j[0]*.205,P[1]+j[1]*.205],[-j[1],j[0]]);eo(l,_,-.03,.03,zs(0,S+.3,.2,.22,.09))}}function f(k){const z=k[0],S=k[k.length-1],u=k.map(P=>On(...P,...z,...S)),M=Math.max(...u);if(M>.015){const P=u.indexOf(M);return f(k.slice(0,P+1))+f(k.slice(P))}return`{
      vec2 a=vec2(${z.join(",")}), d=vec2(${S.join(",")})-a;
      vec2 q=wp.xz-a;
      toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)));
    }
`}const v=Mo/as.stair.risers,h=Ne({key:"gateway-lime",surface:`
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
}`}),w=Ne({key:"gateway-stone",surface:`${pc}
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
}`}),x=Ne({key:"gateway-pieces",surface:`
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
}`}),y=(k,z,S,u=!0)=>{if(!z.idx.length)return;const M=new r0(z.build(),S);M.name="NP1-"+k,M.castShadow=u,M.receiveShadow=!0,o.add(M)};return y("paving",n,w,!1),y("soil",r,t.soilMound,!1),y("white",e,h),y("shutters",s,t.timberDark),y("doors",a,t.timberDark),y("glass",d,t.glass,!1),y("pieces",l,x),o}const sa=(t,o,e,n)=>[[t,e],[o,e],[o,n],[t,n]],Da=(t,o)=>{const[e,n]=ge(t.frame,...o);return Math.abs(n)<.05&&e>-.4&&e<t.length+.05};function ii(t){const o=[],e=t.edges.map((a,d)=>a.kind==="face"&&!t.openings.some(l=>l.edge===d)),n=e.length,r=e.findIndex((a,d)=>a&&!e[(d+n-1)%n]);let s=!1;for(let a=0;a<n;a++){const d=(r+a)%n;if(!e[d]){s=!1;continue}const{a:l,b:p}=Ui(t,d);s||o.push([l]),o[o.length-1].push(p),s=!0}return o}const qi=.026,Dh=46,Fn=Dh*qi/2;function wu(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const r=new H1(e);r.colorSpace=Ji;const s=Qr(r,new me(.95,.94,.89),"W1-letters"),a=[],d=[],l=[];let p=13.21,g=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){p-=.09;continue}n.fillText(c,(g+.5)*116,149,88),o("ironBlack",p-.04,p+.04,.97,.991,1.976,2.15);for(const[v,h]of[[0,1],[1,1],[0,0],[1,0]])a.push(...D0(c0(p+(.5-v)*.079,.968,2.063+(h-.5)*.167))),d.push((g+v)*116/1536,h);const f=g*4;l.push(f,f+2,f+1,f+2,f+3,f+1),p-=.085,g++}const m=new uo;m.setAttribute("position",new G0(a,3)),m.setAttribute("uv",new G0(d,2)),m.setAttribute("aSeed",new G0(new Array(a.length/3).fill(0),1)),m.setIndex(l),m.computeVertexNormals(),s.side=jo;const i=new r0(m,s);i.name="W1-sign",i.receiveShadow=!0,t.add(i)}function xu(t,o,e,n){const r=e("ironBlack"),s=e("ironGreen");function a(p,g,m,i){const c=i/2;o("lanternPane",p-c*.82,p+c*.82,g-c*.82,g+c*.82,m,m+i*1.32);for(const v of[-1,1])for(const h of[-1,1]){const w=c0(p+v*c*.78,g+h*c*.78,m),x=c0(p+v*c,g+h*c,m+i*1.35);Zt(r,w,x,.01),Zt(r,x,c0(p,g,m+i*1.87),.018)}o("ironBlack",p-c*.86,p+c*.86,g-c*.86,g+c*.86,m-.014,m+.014),o("ironBlack",p-c*1.15,p+c*1.15,g-c*1.15,g+c*1.15,m+i*1.31,m+i*1.36);const f=(v,h,w)=>D0(c0(p+(v===0||v===3?-h:h),g+(v<2?-h:h),m+i*w));for(let v=0;v<4;v++){const h=(v+1)%4;r.quad(f(h,c*1.15,1.36),f(v,c*1.15,1.36),f(v,.018,1.86),f(h,.018,1.86))}Zt(r,c0(p,g,m+i*1.72),c0(p,g,m+i*2.07),.035,.012)}function d(p,g,m,i,c){const f=p-m/2,v=p+m/2;o("painted",f-.055,v+.055,g-.19,g+.08,i-.19,i),o("terracotta",f-.05,v+.05,g-.205,g+.12,i,i+.032),o("painted",f-.07,v+.07,g-.18,g+.08,c,c+.085),o("painted",f-.105,v+.105,g-.21,g+.04,c+.085,c+.14);const h=Math.round(m/.109);for(let w=0;w<=h;w++){const x=f+w*m/h;o("ironGreen",x-.009,x+.009,g-.169,g-.15,i+.03,c)}for(const w of[i+.08,i+.48,i+.56,c-.55,c-.47,c-.04]){o("ironGreen",f-.012,v+.012,g-.178,g-.153,w,w+.021);for(const x of[f,v])o("ironGreen",x-.011,x+.011,g-.16,g+.06,w,w+.021)}}n.forEach(({s:p,face:g,width:m,sill:i,head:c},f)=>{if(f)for(const h of[-1,1]){const w=p+h*m*.25;o("timberBench",w-m*.245,w+m*.245,g+.077,g+.122,i,c);for(const x of[-1,1]){const y=w+x*(m*.25-.032);o("timberDark",y-.029,y+.029,g+.047,g+.079,i,c)}for(let x=i+.09;x<c-.05;x+=.055)o("timberDark",w-m*.25+.061,w+m*.25-.061,g+.064,g+.08,x,x+.043)}if(!f){o("timberBench",p-.405,p+.405,g+.092,g+.122,i,c),o("timber",p-.322,p+.322,g+.07,g+.092,i+.092,c-.1),o("timberBench",p-.295,p+.295,g+.062,g+.07,i+.123,c-.128);for(const w of[-1,1]){const x=p+w*.37;o("timberDark",x-.036,x+.036,g+.035,g+.1,i,c)}for(let w=0;w<48;w++){const x=p-.48+w*.02;o("painted",x,x+.02,g-.064,g+.014,i-.15-.045*Math.sin(Math.PI*(w%12)/12),i)}o("terracotta",p-.5,p+.5,g-.052,g+.119,i-.044,i+.011);for(const w of[-1,1]){const x=p+w*(m/2+.055);o("painted",x-.055,x+.055,g-.047,g+.02,i-.14,c+.043)}const h=[[p-Fn,c]];for(let w=0;w<Dh;w++){const x=w*qi-Fn,y=p+((w+1)*qi-Fn),k=2.59+.122*Math.cos(5.1*x);h.push([p+x,k],[y,k]),o("painted",p+x,y,.804,1.32,k-.006,k+.065),o("coping",p+x,y,.846,.99,k-.043,k-.005)}h.push([p+Fn,c]),eo(e("stucco"),fa,.985,1.26,h);return}o("stucco",p-m/2,p+m/2,g,g+.047,i,i+.49),o("stucco",p-m/2,p+m/2,g,g+.047,c-.23,c),o("terracotta",p-m/2,p+m/2,g-.02,g+.06,i+.49,i+.515),o("stucco",p-m/2-.035,p+m/2+.035,g-.148,g+.005,0,i-.19),o("painted",p-m/2-.05,p+m/2+.05,g-.175,g-.14,0,.756),d(p,g,m,i,c),o("timberDark",p-.48,p+.48,g-.011,g+.025,4.18,5.54),d(p,g,.96,4.18,5.54);const v=p+.99;o("ironBlack",v-.05,v+.05,g-.045,g+.02,2.42,2.86),Zt(r,c0(v,g,2.56),c0(v,g-.45,2.56),.017);for(let h=0;h<22;h++){const w=x=>c0(v,g-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));Zt(r,w(h*.237),w((h+1)*.237),.008)}for(const h of[.093,.303]){const w=x=>c0(v,g-h+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)Zt(r,w(.3*x),w(.3*(x+1)),.006)}a(v,g-.44,2.565,.225)}),wu(t,o);for(const[p,g,m]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",p,g,m-.032,m,3.52,3.6),o("stucco",p,g,m-.12,1.93,6.23,6.36),o("coping",p,g,m-.19,m-.12,6.29,6.36);const i=Math.ceil((g-p)/.166);for(let c=0;c<i;c++){const f=p+(c+.5)*(g-p)/i;Zt(e("roof"),c0(f,m-.2,6.39),c0(f,1.95,6.54),.083,.071,10)}}Zt(e("painted"),c0(19.63,1.046,.59),c0(19.63,1.046,6.28),.044);for(const p of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,p,p+.029),Zt(s,c0(19.63,1.046,p),c0(19.63,1.046,p+.029),.05,.05,10);for(let p=0;p<30;p++){const g=-1.93+p*.031,m=2.02+.14*Math.sin(p*Math.PI/30);o("stucco",8.84,9.16,g,g+.031,1.97,m),o("painted",8.8,9.2,g,g+.031,m-.01,m+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Zt(s,c0(9.58,-1.88,1.05),c0(9.58,-1.88,3.58),.057,.034,10),Zt(s,c0(9.58,-1.88,1.05),c0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let p=0;p<=30;p++){const g=-.905+p*.0314;o("steel",10.046,10.152,g,g+.006,.577,.581)}for(let p=0;p<3;p++)for(let g=0;g<2;g++)o("ironBlack",10.11+p*.06,10.14+p*.06,-1.26+.11*g,-1.17+.11*g,.578,.581);function l(p,g,m,i,c,f){const v=(x,y)=>D0(c0(x,y,Va(x)+f)),h=[v(g,i),v(g,c),v(m,c),v(m,i)];e(p).quad(h[0],h[1],h[2],h[3]);const w=f<=.005?f+.001:f-.0049;for(let x=0;x<4;x++){const y=h[x],k=h[(x+1)%4];e(p).quad([y[0],y[1]-w,y[2]],[k[0],k[1]-w,k[2]],k,y)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let p=0;p<19;p++)l("terracotta",8.535+.018*p,8.539+.018*p,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[p,g,m,i]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=g-i/2,f=g+i/2,v=p-m/2,h=p+m/2;if(l("ironBlack",v,h,c,f,.003),l(p<15?"coping":"ironGreen",v+.012,h-.012,c+.012,f-.012,.005),p>15){for(let w=c+.025;w<f-.018;w+=.016)l("ironBlack",v+.018,h-.018,w,w+.005,.0065);if(p<29)for(let w=v+.025;w<h-.018;w+=.022)l("ironBlack",w,w+.004,c+.018,f-.018,.0075);for(const w of[-.019,.019])l("ironBlack",p-.01,p+.01,g+w-.015,g+w+.015,.009)}else l("ironBlack",p-.013,p+.013,g-.011,g+.011,.007)}}const w2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function bu(t,o){const e=new Io;e.name="W1";const n=new Map;function r(f){return n.has(f)||n.set(f,new Oe),n.get(f)}const s=(f,v,h)=>{const[w,x]=f===uc?Qi(v):P0(f,v);return[w,h,x]},a=(f,v,h,w,x,y,k)=>{if(f==="coping"){No(r(f),[s(v,w,k),s(v,x,k),s(h,x,k),s(h,w,k)],k-y);return}const[z,S]=P0((v+h)/2,(w+x)/2);y>0&&r(f).quad(s(v,w,y),s(h,w,y),s(h,x,y),s(v,x,y)),r(f).obox(z,S,fa.ax,fa.az,h-v,x-w,y,k)};function d(f,v,h,w=!0){const x=new r0(v.build(),h);x.name=f,x.receiveShadow=!0,x.castShadow=w,e.add(x)}const l=new Oe;for(let f=1;f<Ka.length;f++){const[v,h]=Ka[f-1],[w,x]=Ka[f],y=f===4?1.12:1.03;l.quad(s(v,-y,h),s(v,y,h),s(w,y,x),s(w,-y,x));for(const k of[-1,1]){if(k<0&&v===10.1)continue;const z=y*k,S=[s(v,z,0),s(w,z,0),s(w,z,x),s(v,z,h)];k<0&&S.reverse(),r("stucco").quad(S[0],S[1],S[2],S[3])}}const p=r("stucco");l.quad(s(10.1,-1.5,.57),s(10.1,-1.03,.57),s(11.5,-1.03,.57),s(11.5,-1.5,.57)),p.quad(s(11.5,-1.5,0),s(10.1,-1.5,0),s(10.1,-1.5,.57),s(11.5,-1.5,.57));function g(f,v,h,w){p.quad(s(f,v,0),s(f,h,0),s(f,h,w),s(f,v,w))}g(2,-1.03,1.03,.85),g(11.5,-1.12,-1.5,.57),g(11.5,1.03,1.12,.57),d("W1-paving",l,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const f of[-1,1]){const v=f<0?-1.08:.99,h=v+.09,w=r("painted"),x=Va(2)+.023,y=Va(6.4)+.023;w.quad(s(2,v,x),s(2,h,x),s(6.4,h,y),s(6.4,v,y));for(const[k,z,S]of[[2,6.4,h],[6.4,2,v]])w.quad(s(k,S,0),s(z,S,0),s(z,S,Va(z)+.023),s(k,S,Va(k)+.023));w.quad(s(2,v,0),s(2,h,0),s(2,h,x),s(2,v,x)),w.quad(s(6.4,h,0),s(6.4,v,0),s(6.4,v,y),s(6.4,h,y))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const m=(f,v,h,w)=>({left:P0(f,v),right:P0(f,h),base:0,top:w});za(r("painted"),[m(11.5,-.99,-.91,.707),m(24.95,-.99,-.91,.707),m(25.78,-.878,-.758,.8)]),za(r("soil"),[m(11.5,-1.9,-.94,.69),m(24.95,-1.9,-.94,.69),m(25.78,-1.9,-.82,.69),m(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function i(f,v,h,w){const{s:x,face:y,width:k,sill:z,head:S}=w2[f],u=x-k/2,M=x+k/2,P=f===0?1.26:1.91;f===0?eo(r("stucco"),fa,y,P,[[v,0],[h,0],[h,w],[x+Fn,w],[x+Fn,S],[M,S],[M,z],[u,z],[u,S],[x-Fn,S],[x-Fn,w],[v,w]]):eo(r("stucco"),fa,y,P,[[v,0],[h,0],[h,w],[v,w]],[[[u,z],[M,z],[M,S],[u,S]]]),a("timberDark",u,M,y+.12,y+.18,z,S),f&&a("painted",v,h,y-.05,y,0,.81)}i(0,11.52,15.42,2.49),i(1,15.42,19.72,6.26),i(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new r0(new Lo(.48,1.05,Rn.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(Rn.x,Rn.soil/2,Rn.z),c.receiveShadow=!0,e.add(c),xu(e,a,r,w2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(f=>{var v;f instanceof r0&&(f.geometry.dispose(),(f.name.startsWith("banana-")||f.name==="W1-sign")&&((v=f.material.map)==null||v.dispose(),f.material.dispose()))})};for(const[f,v]of n)d("W1-"+f,v,t[f]);return e}const ca=.051;function yu(t){const o=new Io;o.name="Eva-steps",o.position.set(vs.ox,0,vs.oz),o.rotation.y=Math.atan2(-vs.az,vs.ax);const e=new Oe,n=new Oe,[r,s]=I0.across;I0.risers.forEach((l,p)=>{const g=I0.risers[p+1]??I0.end,m=.5*(p+1)/I0.risers.length,i=m-ca;e.box(l,0,r,g,i,s),n.box(l,i,r,l+ca,m,s),n.quad([l+ca,i,r],[l+ca,m,r],[g,m,r],[g,i,r]),n.quad([g,i,s],[g,m,s],[l+ca,m,s],[l+ca,i,s]),n.quad([g,i,r],[g,m,r],[g,m,s],[g,i,s])});function a(l,p,g){const m=(v,h)=>e.vertex([v,h,l],[0,0,g],v,h),i=m(0,0),c=m(p,0),f=m(p,.5*p/I0.end);e.tri(i,g>0?c:f,g>0?f:c)}a(-.64,I0.end,-1),a(r,I0.risers[0],1);for(const[l,p]of[[-1.05,-.64],[s,1.05]])e.quad([I0.end,0,l],[I0.end,0,p],[I0.end,.5,p],[I0.end,.5,l]);const d=Ne({key:"eva-stone",surface:`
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
}`});for(const l of[new r0(e.build(),t.painted),new r0(n.build(),d)])l.name=l.material===d?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,o.add(l);return o}const ac=xi.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Mu="elena-south-lawn-west-wall",ia=(t,o)=>s0(t,[o[0]-t[0],o[1]-t[1]]),Er=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function _n(t){return(o,e,n,r,s,a,d)=>{const[l,p]=pt(t,(e+n)/2,(r+s)/2);o.obox(l,p,t.ax,t.az,Math.abs(n-e),Math.abs(s-r),a,d)}}function li(t,o,e,n){for(let r=1;r<o.length;r++){const s=o[r-1],a=o[r];_n(ia(s,a))(t,-.012,Er(s,a)+.012,-e/2,e/2,0,n)}}function hi(t,o,e,n,r=!1,s=!1,a){const d=e/2,l=Math.min(.02,d*.68),p=o.map(([c,f])=>new W0(c,f)),g=[],m=(c,f,v=0)=>{const h=[];a!==void 0&&(v=Math.max(v,a-n));const w=(x,y,k,z)=>h.push(t.vertex([c.x-f.y*x,y>0?y+v:0,c.y+f.x*x],[-f.y*k,z,f.x*k],x,y));w(-d,0,-1,0);for(const x of[-1,1])for(let y=0;y<=5;y++){const k=(x<0?y:5-y)*Math.PI/10;w(x*(d-l+l*Math.cos(k)),n-l+l*Math.sin(k),x*Math.cos(k),Math.sin(k))}w(d,0,1,0),g.push(h)},i=p.length;p.forEach((c,f)=>{const v=c.clone().sub(p[(f+i-1)%i]).normalize(),h=p[(f+1)%i].clone().sub(c).normalize();if(!r&&(f===0||f===i-1)){if(m(c,f===0?h:v,s&&f===0?y0:0),s&&f===0){const z=ge(u0,c.x,c.y)[0],S=h.x*u0.ax+h.y*u0.az;m(c.clone().addScaledVector(h,(Fo-z)/S),h,y0)}return}const w=Math.atan2(v.cross(h),v.dot(h));if(Math.abs(w)<.001){m(c,h);return}const x=d+.006,y=c.clone().addScaledVector(v,-x*Math.tan(Math.abs(w)/2)),k=y.clone().addScaledVector(new W0(-v.y,v.x),Math.sign(w)*x);for(let z=0;z<=10;z++){const S=w*z/10,u=y.clone().rotateAround(k,S),M=s&&f===1?y0*ge(u0,u.x,u.y)[0]/Fo:0;m(u,new W0(Math.cos(v.angle()+S),Math.sin(v.angle()+S)),M)}}),r&&g.push(g[0]);for(let c=1;c<g.length;c++){const f=g[c-1],v=g[c];for(let h=1;h<f.length;h++)t.tri(f[h-1],f[h],v[h]),t.tri(f[h-1],v[h],v[h-1])}if(!r)for(const c of[g[0].slice().reverse(),g[g.length-1]]){const f=c.map(w=>t.pos.slice(w*3,w*3+3)),v=new rt().subVectors(new rt(...f[1]),new rt(...f[0])).cross(new rt().subVectors(new rt(...f[f.length-1]),new rt(...f[0]))).normalize(),h=f.map(w=>t.vertex(w,[v.x,v.y,v.z],0,w[1]));for(let w=2;w<h.length;w++)t.tri(h[0],h[w-1],h[w])}}function ku(t){const{s:o,o:e}=Ln.lamp,n=(s,a)=>pt(wo,o+s,e+a),r=(s,a,d=16,l=[0,0])=>{const p=a.map(([m,i])=>Array.from({length:d},(c,f)=>{const v=.081+(m-2.802)*.045/.333,h=(f+.5)*2*Math.PI/d,w=d===4?Math.SQRT2:1,[x,y]=n(i*w*Math.cos(h)+l[0]*v,i*w*Math.sin(h)+l[1]*v);return[x,m,y]})),g=(m,i)=>s.horizontal(p[m].map(([c,,f])=>[c,f]),a[m][0],i);g(0,!1);for(let m=1;m<p.length;m++)for(let i=0;i<d;i++){const c=(i+1)%d;s.quad(p[m-1][i],p[m][i],p[m][c],p[m-1][c])}g(p.length-1,!0)};r(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),r(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),r(t.glass,[[2.802,.081],[3.135,.126]],4);for(const s of[-1,1])for(const a of[-1,1])r(t.ironB,[[2.797,.008],[3.14,.009]],4,[s,a]);r(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),r(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function zu(t,o,e,n,r){const s=new Oe;for(const Wt of ac)s.horizontal(Wt,.098);const a=new r0(s.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const d=new Oe;for(const Wt of xi.borders){const he=Wt.id==="cervantes-elena-lawn-1-curb",Me=he?[ac[0][3],...Wt.points]:Wt.points;hi(d,Me,.106,.145,!1,he)}const l=xi.regions.find(Wt=>Wt.id==="cervantes-lawn-door-path");t.terra.horizontal(l.ring,.006);for(const Wt of ya.planters)hi(d,Wt.ring,Wt.wall,Wt.height,!0);const p=s0(O0.origin,O0.along),g=O0.steps[0],[m,i]=ge(u0,...pt(p,g.width/2+.07,g.back)),c=.235,f=(O0.bed.height-c)*Fo/y0;hi(d,[[5.02,.85],[f,.85],[m,.85],[m,i]].map(([Wt,he])=>pt(u0,Wt,he)),.14,c,!1,!0,O0.bed.height);const h=new r0(d.build(),o.lawnLime);h.name="elena-lawn-lime",h.receiveShadow=h.castShadow=!0,e.add(h);const w=(Wt,he,Me,oe,Ut)=>{const Ge=_n(Wt),ie=he-Me/2,se=he+Me/2,Ie=Math.sign(Ut);for(let je=0;je<10;je++){const ve=ie+Me*je/10;Ge(t.timberDark,ve,ve+Me/10-.004,Ut,Ut+Ie*.033,.07,oe)}for(const je of[ie-.09,se])Ge(t.painted,je,je+.09,Ut,Ut+Ie*.085,0,oe+.12);Ge(t.painted,ie-.1,se+.1,Ut,Ut+Ie*.12,oe,oe+.12),Ge(t.terra,ie-.04,se+.04,Ut,Ut+Ie*.2,0,.1),Ge(t.ironB,se-.17,se-.08,Ut+Ie*.03,Ut+Ie*.094,1,1.046)};for(const Wt of Lr.walls.filter(he=>he.id.startsWith("elena-south-")))for(let he=1;he<Wt.points.length;he++){const Me=Wt.points[he-1],oe=Wt.points[he],Ut=ia(Me,oe),Ge=Er(Me,oe),ie=Wt.thickness/2,se=_n(Ut),Ie=Wt.id==="elena-south-mouth-patio-wall"&&he===1,je=Ie?.765:0,ve=Ie?.142:0;if(Ie&&se(t.painted,0,Ge,-ie,ie,0,ve),se(t.painted,je,Ge,-ie,ie,ve,Wt.height),se(t.painted,je-.025,Ge+.025,-ie-.03,ie+.03,Wt.height,Wt.height+.065),Ie){const ae=ie+.03;t.painted.horizontal([pt(Ut,je-.025,-ae),pt(Ut,Ge+.025,-ae),pt(Ut,Ge+.025,ae),pt(Ut,je-.025,ae)],Wt.height,!1)}for(const ae of Wt.doors){const[Qt]=ge(Ut,ae.at[0],ae.at[1]);Qt>0&&Qt<Ge&&w(Ut,Qt,ae.width,ae.height,-ie)}for(const ae of Ln.climbers.filter(Qt=>Qt.wall===Wt.id&&Qt.segment===he-1)){const Qt=ae.side==="west"?1:-1;r.push({p:pt(Ut,ae.from,Qt*ie),q:pt(Ut,ae.to,Qt*ie),n:[Qt*Ut.cx,Qt*Ut.cz],top:ae.height+.24,base:ae.height*.46})}if(Wt.id===Mu&&he===1){const ae=Ln.sign;[...ae.plaques].reverse().forEach((Qt,et)=>{const[zt,ut]=pt(Ut,ae.from+ae.plaqueWidth/2+et*(ae.plaqueWidth+ae.gap),-ie);n.push({x:zt,z:ut,y:ae.y,nx:-Ut.cx,nz:-Ut.cz,text:Qt,w:ae.plaqueWidth,h:ae.plaqueHeight,darkTiles:!0})})}}for(const Wt of Ln.facade){const he=_n(ia(Wt.face[0],Wt.face[1]));for(const Me of Wt.boxes)he(t.painted,Me.along[0],Me.along[1],-Me.out[1],-Me.out[0],Me.y[0],Me.y[1])}const x=ya.planters.find(Wt=>Wt.id==="elena-south-east-bed-mouth");t.coir.horizontal(x.ring,.108),ku(t);const{wall:y,pergola:k,steps:z}=Zs,[S,u]=y.points,M=ia(S,u);li(t.painted,y.points,y.thickness,y.height),li(t.painted,y.points,y.thickness+.05,.14),w(M,y.door.along,y.door.width,y.door.height,y.thickness/2);const[P,A]=k.points,G=ia(P,A),j=Er(P,A),_=_n(G),I=k.depth/2,E=k.width/2;for(const Wt of[0,j])_(t.ironG,Wt-E/2,Wt+E/2,-.05,.05,0,k.height),_(t.ironG,Wt-E,Wt+E,-.08,.08,0,.18),_(t.painted,Wt-E,Wt+E,-I,I,k.height-.1,k.height+.04);const T=new hn;T.moveTo(-.1,0),T.quadraticCurveTo(j/2,.36,j+.1,0),T.lineTo(j+.1,.13),T.quadraticCurveTo(j/2,.49,-.1,.13),T.closePath();const L=new En(T,{depth:.094,bevelEnabled:!1,curveSegments:24});L.rotateY(-Math.atan2(G.az,G.ax));for(const Wt of[-I,0,I-.094]){const he=new r0(L,o.painted),[Me,oe]=pt(G,0,Wt);he.position.set(Me,k.height,oe),he.castShadow=he.receiveShadow=!0,e.add(he)}for(let Wt=0;Wt<=12;Wt++){const he=Wt/12,Me=k.height+.105+.18*(1-(2*he-1)**2);_(t.timberDark,he*j-.022,he*j+.022,-I-.06,I+.06,Me,Me+.05)}const q=Na.planter,W=Di;li(t.painted,[...W,W[0]],q.wall,q.height),t.coir.horizontal(W,q.height-.025);const C=_n(K1);C(t.painted,0,z.risers[0],-.41,.41,-.04,.005),z.risers.forEach((Wt,he)=>{const Me=z.risers[he+1]??z.end,oe=ln*(he+1)/z.count;C(t.painted,Wt,Me,-.41,.41,0,oe),C(t.terra,Wt+.065,Me,-.39,.39,oe,oe+.004)});const F=_n(vs),V=sn.gatewayAlong,B=sn.opening/2,N=.51+sn.height;for(const Wt of[-1,1]){F(t.painted,V-.15,V+.15,Wt*B,Wt*(B+sn.pierWidth),0,N);for(let he=0;he<=9;he++){const Me=V-.95+he*.09;F(t.ironG,Me-.01,Me+.01,Wt*.816,Wt*.842,.54,N-.08)}for(const he of[.54,.73,1.52,N-.3,N-.1])F(t.ironG,V-.97,V-.12,Wt*.807,Wt*.85,he,he+.03)}F(t.painted,V-.15,V+.15,-B-sn.pierWidth,B+sn.pierWidth,N,N+sn.headHeight),F(t.painted,V-.2,V+.2,-B-.33,B+.33,N+sn.headHeight,N+sn.headHeight+.07);const H=Na.gateway,[X,ht]=H.points,yt=ia(X,ht),jt=_n(yt),Pt=ia(Na.lane.from,Na.lane.to),It=-ge(Pt,...X)[1]/(yt.ax*Pt.cx+yt.az*Pt.cz),[Ot,$t]=H.opening.map(Wt=>It+Wt),xe=H.pier;jt(t.painted,0,Ot,-.125,.125,0,H.height),jt(t.painted,$t,Er(X,ht),-.125,.125,0,H.height);for(const Wt of[Ot-xe.width,$t])jt(t.painted,Wt,Wt+xe.width,-.37/2,xe.depth/2,0,xe.height);jt(t.painted,Ot,$t,-.125,.125,H.height,xe.height),jt(t.painted,Ot-.46,$t+.46,-.23,.23,xe.height,xe.height+.1);for(let Wt=0;Wt<14;Wt++)jt(t.ironB,$t-.042,$t,.11+Wt*.106,.126+Wt*.106,.05,1.95);for(const Wt of[.05,.88,1.92])jt(t.ironB,$t-.046,$t,.11,1.51,Wt,Wt+.04)}const Di=[...Na.planter.ring,...Zs.cap.ring.slice(1,-1).reverse()];function Su(t){const o=n0+.3,e=n0+$1+.12,n=ka/2+.04;for(const{side:r,bays:s}of r1){const a=(d,l,p,g,m,i,c)=>{const[f,v]=pt(ye,(l+p)/2,r*(g+m)/2);d.obox(f,v,ye.ax,ye.az,p-l,m-g,i,c),i>0&&d.horizontal(E0(ye,l,p,r*g,r*m),i,!1)};for(const d of s)a(t.stucco,d-n-.005,d+n+.005,o-.005,e+.005,vn-.005,5.8),a(t.stucco,d-n-.005,d+n+.005,e-.06,e+.005,0,vn);a(t.stucco,.003,1.02,o-.005,n0+1.005,vn-.005,5.76),a(t.painted,-.32,.035,n0-.115,o+.018,0,.74),a(t.painted,-.33,.048,n0-.126,o+.028,.74,.776)}}const x2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],di=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],Pu=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:x2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:x2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:di},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:di},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:di}],Au=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function Iu(t,o){const e=(n,[r,s])=>{const a=n.to[0]-n.from[0],d=n.to[1]-n.from[1],l=Math.hypot(a,d),p=((r-n.from[0])*a+(s-n.from[1])*d)/l;return p>-.05&&p<l+.05&&Math.abs((r-n.from[0])*d-(s-n.from[1])*a)/l<.12};return Pu.find(n=>e(n,t)&&e(n,o))}function _u(t,o,e,n){const r=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),s=[(e.to[0]-e.from[0])/r,(e.to[1]-e.from[1])/r],a=s[0]*o.d[0]+s[1]*o.d[1]>0,d=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],l=h=>d+(a?h:-h),p=(h,w,x)=>[o.p[0]+o.d[0]*h+o.n[0]*w,x,o.p[1]+o.d[1]*h+o.n[1]*w],g=(h,w,x,y,k,z,S)=>{const[u,,M]=p((w+x)/2,(y+k)/2,0);h.obox(u,M,o.d[0],o.d[1],Math.abs(x-w),Math.abs(k-y),z,S)},m=(h,w,x,y=[])=>{const k=h.vertexCount,z=[w,...y].flat(),S=[o.n[0],0,o.n[1]];for(const[M,P]of z)h.vertex(p(M,x,P),S,M,P);const u=M=>M.map(([P,A])=>new W0(P,A));for(const[M,P,A]of Xn.triangulateShape(u(w),y.map(u))){const[G,j,_]=[z[M],z[P],z[A]];(j[0]-G[0])*(_[1]-G[1])-(j[1]-G[1])*(_[0]-G[0])>0?h.tri(k+M,k+A,k+P):h.tri(k+M,k+P,k+A)}},i=h=>Math.min(.24,h*.16),c=(h,w=0)=>{const x=l(h.u),y=h.width/2+w,k=i(h.width),z=[[x-y,h.y],[x+y,h.y]];for(let S=0;S<=14;S++){const u=1-S/7;z.push([x+u*y,h.top+w-k*u*u])}return z},f=h=>l(h)>=0&&l(h)<o.len,v=e.openings.filter(h=>l(h.u)-h.width/2>0&&l(h.u)+h.width/2<o.len);m(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,v.map(h=>c(h)));for(const h of v){const w=c(h),x=l(h.u),y=h.width/2,k=i(h.width);w.forEach(([u,M],P)=>{const[A,G]=w[(P+1)%w.length],j=[p(u,0,M),p(A,0,G),p(A,-.17,G),p(u,-.17,M)];t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])}),m(h.kind==="window"?t.glass:t.timberDark,w,-.17+.01);const z=u=>h.top-k*((u-x)/y)**2,S=-.17+.02;if(h.kind==="window"){g(t.timberDark,x-.03,x+.03,S,S+.03,h.y,h.top-.01);for(const u of[.28,.54,.8])g(t.timberDark,x-y,x+y,S,S+.025,h.y+(h.top-h.y)*u,h.y+(h.top-h.y)*u+.03);for(const u of[-1,1])g(t.timberDark,x+u*(y+.02)-.02,x+u*(y+.02)+.02,0,.42,h.y+.02,h.top-k),g(t.timberDark,x+u*(y-.03)-.03,x+u*(y-.03)+.03,S,S+.04,h.y,h.top-k);g(t.timberDark,x-y-.05,x+y+.05,0,.09,h.y-.06,h.y)}else{const u=h.width>1.4?4:2,M=h.width/u;for(let P=0;P<u;P++){const A=x-y+P*M+.012,G=A+M-.024,j=Math.min(z(A),z(G))-.03;for(const[_,I]of[[A,A+.055],[G-.055,G]])g(t.timber,_,I,S,S+.04,h.y+.02,j);for(const _ of[h.y+.02,h.y+(j-h.y)*.46,j-.08])g(t.timber,A,G,S,S+.038,_,_+.08);if(h.kind==="door")for(const[_,I]of[[.12,.44],[.55,.94]])g(t.timber,A+.1,G-.1,S,S+.03,h.y+(j-h.y)*_,h.y+(j-h.y)*I);else for(let _=h.y+.13;_<j-.09;_+=.058)g(t.timber,A+.05,G-.05,S+.004,S+.03,_,_+.036)}h.y<.3&&g(t.timberDark,x+.03,x+.06,S+.04,S+.08,1.02,1.12),h.y<.3?g(t.terra,x-y,x+y,-.17,.02,0,h.y+.005):g(t.painted,x-y-.08,x+y+.08,0,.09,h.y-.07,h.y)}if(h.hood){const M=y+.3,P=Array.from({length:17},(A,G)=>{const j=2*G/16-1;return[x+j*M,h.top+.36-k*1.1*j*j]});for(let A=0;A<16;A++)for(const[G,j,_]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[I,E]=P[A],[T,L]=P[A+1],q=W=>{t.painted.quad(W[0],W[1],W[2],W[3]),t.painted.quad(W[3],W[2],W[1],W[0])};q([p(I,G,E+j),p(T,G,L+j),p(T,G,L+_),p(I,G,E+_)]),q([p(I,0,E+_),p(T,0,L+_),p(T,G,L+_),p(I,G,E+_)]),q([p(I,0,E+j),p(T,0,L+j),p(T,G,L+j),p(I,G,E+j)])}}if(h.rail){const u=h.y,M=y+.12;g(t.painted,x-M,x+M,0,.24,u-.09,u),g(t.ironB,x-M,x+M,.2,.23,u+.93,u+.96);for(let P=x-M;P<=x+M+.01;P+=.115)g(t.ironB,P-.007,P+.007,.208,.222,u,u+.93);for(const P of[-1,1])g(t.ironB,x+P*M-.01,x+P*M+.01,0,.23,u+.93,u+.96)}}if(e.bay&&f((e.bay.from+e.bay.to)/2)){const{from:h,to:w,top:x}=e.bay,[y,k]=[l(h),l(w)].sort((M,P)=>M-P),z=e.openings.find(M=>M.y<.3&&M.u>h&&M.u<w),S=[[y,0],[y,x],[k,x],[k,0]],u=c(z,.02).slice(2);m(t.stucco,[...S,[l(z.u)+z.width/2+.02,0],...u,[l(z.u)-z.width/2-.02,0]],.09);for(const M of[y,k])for(const P of[!1,!0]){const A=[p(M,0,0),p(M,.09,0),p(M,.09,x),p(M,0,x)];P&&A.reverse(),t.stucco.quad(A[0],A[1],A[2],A[3])}for(const[M,P,A]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])g(t.painted,y-M+.09,k+M-.09,0,M,x+P,x+A)}if(e.balcony&&f((e.balcony.from+e.balcony.to)/2)){const{from:h,to:w,floor:x,depth:y}=e.balcony,[k,z]=[l(h),l(w)].sort((E,T)=>E-T);g(t.timberDark,k,z,0,y,x-.1,x),g(t.painted,k-.04,z+.04,0,y+.05,x-.2,x-.1);const S=o.H-.42;for(const E of[k+.07,z-.07]){g(t.timberDark,E-.055,E+.055,y-.13,y-.02,x,S),Zt(t.timberDark,new rt(...p(E,.01,x-.95)),new rt(...p(E,y*.62,x-.2)),.05),g(t.timberDark,E-.03,E+.03,0,y-.1,x+.88,x+.94);for(let T=.1;T<y-.15;T+=.125)g(t.timberDark,E-.016,E+.016,T,T+.032,x,x+.88)}g(t.timberDark,k,z,y-.11,y-.04,x+.88,x+.94);for(let E=k+.17;E<z-.12;E+=.125)g(t.timberDark,E-.016,E+.016,y-.09,y-.058,x,x+.88);g(t.timberDark,k,z,y-.14,y,S,S+.14);const u=y+.3,M=S+.16,P=o.H+.02,A=Math.hypot(u,P-M),G=z-k+.3,j=[p(k-.15,u,M),p(z+.15,u,M)],_=[p(z+.15,0,P),p(k-.15,0,P)];t.roof.quadUV(j[1],j[0],_[1],_[0],[G,0],[0,0],[0,A],[G,A]),t.roof.quadUV(j[0],j[1],_[0],_[1],[0,0],[G,0],[G,A],[0,A]);const I=E=>[E[0],E[1]-.05,E[2]];t.soffit.quad(I(j[0]),I(j[1]),I(_[0]),I(_[1])),t.soffit.quad(I(_[1]),I(_[0]),I(j[1]),I(j[0])),g(t.eaveClay,k-.15,z+.15,u-.05,u+.03,M-.07,M+.05)}for(const[h,w]of e.lamps){if(!f(h))continue;const x=l(h);g(t.painted,x-.07,x+.07,0,.03,w-.02,w+.34),g(t.lantern,x-.055,x+.055,.04,.15,w+.03,w+.27);for(const z of[-1,1])for(const S of[.035,.145])g(t.painted,x+z*.06-.01,x+z*.06+.01,S,S+.018,w,w+.3);g(t.painted,x-.085,x+.085,.02,.18,w+.29,w+.33),g(t.painted,x-.075,x+.075,.025,.17,w-.02,w+.02);const[y,,k]=p(x,.1,0);n.push({x:y,y:w+.15,z:k,hanging:!1})}}function Gu(t,o,e,n){const r=Math.min(1,o),s=new Y0,a=new rt,d=new Rr,l=new _s,p=new rt,g=new me;function m(q,W,C,F,V,B){const N=B();for(let H=0;H<5;H++){const X=H%2?-1:1,ht=C+(H<2?.38:H<4?.02:-.46),yt=W+X*(H<2?1.25:H<4?.59:.13);d.set(ht,yt,X*b(B,.12,.56),"YXZ");const jt=F*b(B,.82,1.12)*(H===4?.78:1);s.compose(q,l.setFromEuler(d),a.set(1.16*jt,jt,jt)),g.setRGB(.044+N*.048,.116+N*.056,.027+N*.01),t.add(s,g.multiplyScalar(V*(.74+.13*H)*b(B,.84,1.14)))}}const i=Yt(2459);for(const q of e.slice(-6,-4)){const W=q.getAttribute("position");for(let C=0;C<240*r;C++){p.fromBufferAttribute(W,Math.floor(i()*W.count));const[F,V]=ge(ye,p.x,p.z),B=p.y-$e;if(F>8.43||B<.62||Math.abs(V)<.57||Math.abs(V)>1.48)continue;const N=Fe.smoothstep(B,.73,1.26),H=Math.atan2(p.x-ye.ox-ye.ax*8.25-ye.cx*Math.sign(V),p.z-ye.oz-ye.az*8.25-ye.cz*Math.sign(V));m(p,H,1.45-.77*N,b(i,.058,.093),.46+.84*N,i)}}const{from:c,to:f}=io.lane,v=s0(c,[f[0]-c[0],f[1]-c[1]]),h=Yt(2974),w=Math.atan2(-v.cx,-v.cz);for(let q=0;q<13;q++){const W=18.65+.1*q,C=Math.max(1.04,1.32-.341*(W-18.55)),[F,V]=pt(v,W,C);for(let B=0;B<9*r;B++){const N=.29+.345*((B*.618+h()*.23)%1),H=b(h,.105,.177)*(N>.56?.67:1),[X,ht]=pt(v,W+b(h,-.065,.065),C-H);n(F,Math.min(.32,N-.024),V,X,N,ht,.004,.0015);const yt=w+b(h,-.54,.54);m(p.set(X,N,ht),yt,1.88-1.78*N,b(h,.061,.087),.22+1.52*N,h),m(p.lerp(new rt(F,Math.min(.32,N-.024),V),.25),yt+.68,1.34,.074,.23+.88*N,h)}}const x=Yt(297419),[y,k]=pt(v,19.85,1.04),z=Math.atan2(v.ax,v.az),S=new rt(y,.265,k);for(let q=0;q<Math.ceil(32*Math.sqrt(r));q++){const W=(q*.618+x()*.14)%1,C=.255+.338*W,F=b(x,.89,1.005),V=b(x,19.936,19.98)-.045*W*W,[B,N]=pt(v,V,F);n(y,S.y,k,B,C,N,.005,.0017),m(p.set(B,C,N),z,1.46-.81*W,b(x,.071,.087),.67+.67*W,x),m(p.lerp(S,.32),w,1.26,.079,.53+.41*W,x)}const u=io.walls.find(q=>q.id==="elena-north-patio-east"),M=u.doors[0],P=s0([De.ox,De.oz],[v.ax,v.az]),A=ge(P,M.at[0],M.at[1])[0],G=(q,W,C)=>{const[F,V]=pt(P,A+q,-W);return new rt(F,u.height+C,V)},j=(q,W,C)=>n(q.x,q.y,q.z,W.x,W.y,W.z,C,.65*C),_=Yt(297418),I=Yt(297436),E=[G(-.68,1.18,.43),G(-.21,1.13,.5),G(.27,1.17,.433),G(.65,1.15,.435),G(1.14,1.13,.245),G(1.58,1.14,.35),G(1.97,1.15,.23),G(2.41,1.13,.37)];j(G(1.27,1.17,-.19),E[4],.034);for(let q=1;q<E.length;q++){j(E[q-1],E[q],.022);for(let W=0;W<7;W++){const C=E[q-1].clone().lerp(E[q],(W+_())/7),F=q<=4,V=C.clone().addScaledVector(new rt(v.ax,0,v.az),b(_,-.12,.12));V.y+=b(_,.035,.18);const B=V.clone().addScaledVector(new rt(v.cx,0,v.cz),b(_,.08,.245));B.y=Math.max(u.height+(F?.435:.19),V.y+b(_,-.27,.18)),j(C,V,.009),j(V,B,.006);for(let N=0;N<Math.ceil(7*Math.sqrt(r));N++){p.copy(V).lerp(B,I());const H=Fe.smoothstep(p.y-u.height,.24,.69);m(p,w+Math.PI+b(I,-1.54,1.54),b(I,.78,1.99),b(I,.085,.118),.72+.9*H,I)}}}const T=Yt(297419),L=[G(-1.7,1.04,.391),G(-1.13,1.01,.46),G(-.73,1.04,.405),G(-.22,1.06,.42),G(.29,1.015,.401),G(.796,1.02,.39),G(.87,.98,.16),G(1.18,.96,.111),G(1.51,1.035,.189),G(1.94,.955,.12),G(2.22,.96,.192),G(2.53,1.028,.117)];j(E[4],L[7],.029);for(let q=1;q<L.length;q++){const W=L[q-1],C=L[q];j(W,C,.015);for(let F=0;F<7;F++){const V=W.clone().lerp(C,(F+.5)/7),[B]=ge(P,V.x,V.z),N=B<A+.795,H=N?.38:.123,X=G(B-A+b(T,-.039,.039),b(T,.912,1.22),H+b(T,0,N?.125:.207));j(V,X,.007);for(let ht=0;ht<Math.ceil(5*Math.sqrt(r));ht++){p.copy(V).lerp(X,(ht+1)/5);const yt=Math.min(.093,(p.y-u.height-(N?.3:.055))*.8);m(p,w+Math.PI+b(T,-1.25,1.25),b(T,.61,2.21),yt,b(T,.75,1.4),T)}}}}function Eu(t){const o=t.place,{trunk:e}=t,n=Math.sqrt(t.density),[r,s,a]=t.deckRow,d=[[r,a-.29],[r,a+.29],[s,a+.29],[s,a-.29]];l(qu(d,2),.09,.82,Yt(31671),0,!0);function l(p,g,m,i,c,f=!1){const v=Du(p,.17),h=v.length,w=9,x=.13,y=N=>{if(N>w-4){const X=(N-w+4)*Math.PI/6;return[m-x+Math.sin(X)*x,(1-Math.cos(X))*x]}const H=N/(w-3);return[g+(m-x-g)*H,.13*(1-Fe.smoothstep(H,0,.45))]},k=(N,H)=>{const[X,ht]=y(N),[yt,jt]=v[H%h],[Pt,It]=jr(v,H%h),Ot=.024*Math.sin(yt*4.1+X*3.4)+.02*Math.sin(jt*6.3-X*5)+.012*Math.sin((yt+jt)*13+X*9);return new rt(yt-Pt*(ht+Ot),X+(N?Ot*.8:0),jt-It*(ht+Ot))},z=[],S=(N,H,X)=>z.push(...N.toArray(),...H.toArray(),...X.toArray()),u=Tr(v)>0;for(let N=0;N<w-1;N++)for(let H=0;H<h;H++){const[X,ht,yt,jt]=[k(N,H),k(N,H+1),k(N+1,H+1),k(N+1,H)];u?(S(X,yt,ht),S(X,jt,yt)):(S(X,ht,yt),S(X,yt,jt))}const M=v.map((N,H)=>k(w-1,H));for(const[N,H,X]of Xn.triangulateShape(M.map(ht=>new W0(ht.x,ht.z)),[]))(M[H].z-M[N].z)*(M[X].x-M[N].x)-(M[H].x-M[N].x)*(M[X].z-M[N].z)>0?S(M[N],M[H],M[X]):S(M[N],M[X],M[H]);const P=new uo;P.setAttribute("position",new G0(z,3)),P.computeVertexNormals();const A=P.clone(),G=A.getAttribute("position"),j=A.getAttribute("normal");for(let N=0;N<G.count;N++)G.setXYZ(N,G.getX(N)-j.getX(N)*.03,G.getY(N)-j.getY(N)*.03,G.getZ(N)-j.getZ(N)*.03);t.cores.push(A);const _=new Ms,I=new rt,E=new rt,T=new rt,L=new rt,q=new rt,W=new rt,C=new Y0,F=new me;for(let N=0;N<z.length;N+=9){_.a.fromArray(z,N),_.b.fromArray(z,N+3),_.c.fromArray(z,N+6),_.getNormal(I);const H=Math.floor(_.getArea()*(f?180:720)*n+i());for(let X=0;X<H;X++){E.lerpVectors(_.a,_.b,i()).lerp(_.c,1-Math.sqrt(i())),T.set(0,1,0),Math.abs(I.y)>.9&&T.set(1,0,0),T.cross(I).normalize().applyAxisAngle(I,i()*Math.PI);const ht=Fe.smoothstep(E.y,g+.15,m),yt=i()<.1+.3*ht*(.4+I.y);F.setRGB(b(i,.045,.085),b(i,.13,.215),b(i,.03,.055)).multiplyScalar((.42+.42*ht+.12*c)*(.75+.5*Tu(E))),yt&&F.multiply(new me(1.75,1.4,.95));for(const jt of[-1,1]){L.copy(T).multiplyScalar(jt).addScaledVector(I,b(i,.18,.75)),L.y+=b(i,-.45,.2)*(1-Math.abs(I.y)),L.normalize(),q.crossVectors(L,I).normalize().applyAxisAngle(L,b(i,-.6,.6)),C.makeBasis(q,L,W.crossVectors(q,L));const Pt=b(i,.045,.074)+b(i,.008,.032)*c;C.scale(W.set(Pt*1.15,Pt,Pt)).setPosition(E),t.hedge.add(C,F.clone().multiplyScalar(b(i,.8,1.2)))}}}for(let N=0;N<Math.abs(Tr(v))*26*n;N++){const H=Math.floor(i()*h),X=k(w-1,H),[ht,yt]=jr(v,H),jt=b(i,-.05,.5),Pt=b(i,.03,.11);for(let It=0;It<5;It++)o(t.hedge,X.x-ht*jt,X.y+Pt*It/5,X.z-yt*jt,b(i,-.9,.9),It*2.4+N,b(i,-.7,.7),b(i,.035,.06),new me(.1,.2,.05).multiplyScalar(b(i,.6,1.1)))}const V=ju(v,-.22);for(let N=0;N<h;N+=2){const[H,X]=V[N],[ht,yt]=v[(N+1)%h];e(H+b(i,-.04,.04),g-.12,X+b(i,-.04,.04),(H+ht)/2,g+b(i,.1,.24),(X+yt)/2,b(i,.008,.017),.005)}if(f)return;const B=Math.round(Tr(v)*(u?1:-1)*1.6);for(let N=0;N<B;N++){const H=Math.floor(i()*h),X=i()<.6,ht=k(X?w-1:w-4,H),[yt,jt]=jr(v,H),Pt=X?b(i,0,.35):-.03;for(let It=0;It<2;It++)o(t.flower,ht.x-yt*Pt,ht.y+(X?.035:0),ht.z-jt*Pt,b(i,-.5,.5)+(X?-1.2:0),Math.atan2(yt,jt),i()*6,b(i,.045,.062),new me(.68,.018,.022))}}}const Tu=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),Tr=t=>t.reduce((o,[e,n],r)=>{const[s,a]=t[(r+1)%t.length];return o+e*a-s*n},0)/2;function jr(t,o){const[e,n]=t[(o+t.length-1)%t.length],[r,s]=t[(o+1)%t.length],a=Math.hypot(r-e,s-n)||1,d=Tr(t)>0?1:-1;return[(s-n)/a*d,-(r-e)/a*d]}const ju=(t,o)=>t.map(([e,n],r)=>{const[s,a]=jr(t,r);return[e+s*o,n+a*o]});function qu(t,o){for(let e=0;e<o;e++)t=t.flatMap(([n,r],s)=>{const[a,d]=t[(s+1)%t.length],l=Math.min(.25,.14/Math.hypot(a-n,d-r));return[[n+(a-n)*l,r+(d-r)*l],[a+(n-a)*l,d+(r-d)*l]]});return t}function Du(t,o){const e=t.map(([l,p],g)=>{const[m,i]=t[(g+1)%t.length];return Math.hypot(m-l,i-p)}),n=e.reduce((l,p)=>l+p,0),r=Math.round(n/o),s=[];let a=0,d=0;for(let l=0;l<r;l++){const p=l*n/r;for(;d+e[a]<p;)d+=e[a++];const g=(p-d)/e[a],[m,i]=t[a],[c,f]=t[(a+1)%t.length];s.push([m+(c-m)*g,i+(f-i)*g])}return s}const Wu=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.15,14.3]]].map(t=>t.map(([o,e])=>pt(De,o,e))),Wh=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function Lu(t,o,e=!1){const r=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=r;const a=s.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,r);const d=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let p=1;p<d;p++)a.beginPath(),a.moveTo(p/d*512,0),a.lineTo(p/d*512,r),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=r*.06,a.strokeRect(r*.07,r*.07,512-r*.14,r-r*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(r*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,r*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,r);let p=0;for(const g of t.split(" ")){const m=g.length*34;a.fillStyle="#14181e",a.fillRect(p,15,m,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(g,p+m/2,50,m-6),p+=m+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const p=512/t.length;a.clearRect(0,0,512,r),a.font="bold "+Math.round(r*.81)+"px Georgia, serif",[...t].forEach((g,m)=>{g!==" "&&(a.fillStyle="#181923",a.fillRect(m*p+1,0,p-2,r),a.fillStyle="#fffced",a.fillText(g,(m+.5)*p,r*.54,p-5))})}const l=new H1(s);return l.colorSpace=Ji,l.anisotropy=4,l}function pn(t,o=18){return new dc(t.map(([e,n])=>new W0(e,n)),o)}const rc=[-.57,-.834];function Ru(t,o,e){const n=(i,c,f,v,...h)=>{const w=new Io;w.name=i,w.position.set(c,il(c,f),f);for(const x of h)x.castShadow=x.receiveShadow=!0,w.add(x);o.add(w),e.push({x:c,z:f,r:v})},r=mo.bollards.find(i=>i.id==="np-bollard-east"),s=pn([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),a=pn([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(r.id,r.at[0]+.191,r.at[1],.12,new r0(s,t.ironGreen),new r0(a,t.ceramicWhite));const l=Wh.find(i=>i.id==="o13"),p=new Oe;for(let i=0;i<27;i++){const c=i*2*Math.PI/27,f=Math.sin(c),v=-Math.cos(c);p.seed=i/27,p.obox(.22*f,.22*v,-v,f,.039,.028,i%9===0?-.015:.16,.747)}const g=pn([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),m=pn([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",l.x+rc[0],l.z+rc[1],.24,new r0(p.build(),t.timberBench),new r0(g,t.ironBlack),new r0(m,t.steel))}function Cu(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Oe,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),r=o.vertex([0,.009,0],[0,1,0],0,0);let s=[];for(const[l,p,g]of t){const m=g*Math.PI/180,i=Array.from({length:e},(c,f)=>{const v=2*Math.PI*f/e,h=Math.cos(v),w=Math.sin(v),x=h*l/1e3,y=w*l/1e3;return o.vertex([x,p/1e3,y],[h*Math.sin(m),Math.cos(m),w*Math.sin(m)],x,y)});for(let c=0;c<e;c++){const f=(c+1)%e;s.length?(o.tri(s[c],i[c],i[f]),o.tri(s[c],i[f],s[f])):o.tri(n,i[c],i[f])}s=i}for(let l=0;l<e;l++)o.tri(r,s[(l+1)%e],s[l]);const a=Ne({key:"elena-lawn-cover",surface:`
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
}`}),d=new r0(o.build(),a);return d.name="elena-lawn-cover",d.position.set(-154.68,.098,61.42),d.receiveShadow=!0,d}function Fu(t,o){const e=(g,m,i=t.painted)=>{const c=mo.furniture.find(v=>v.id===g),f=new r0(m.build(),i);f.name=g+(i===t.painted?"":"-canopy"),f.rotation.y=(c.turn??0)*Math.PI/180,f.position.set(c.at[0],Yn,c.at[1]),f.castShadow=f.receiveShadow=!0,o.add(f)};function n(g,m,i,c,f=!1){const v=i+c*.21;for(const h of[m-.21,m+.21]){for(const w of[v,i-c*.21])g.box(h-.015,0,w-.015,h+.015,w===v?.85:f?.62:.42,w+.015);f&&g.box(h-.02,.62,i-.23,h+.02,.66,i+.23)}g.box(m-.23,.42,i-.23,m+.23,.46,i+.23);for(let h=0;h<4;h++){const w=.515+.097*h;g.box(m-.225,w,v-.016,m+.225,w+.072,v+.016)}}const r=new Oe,s=new Oe;r.box(-.9,.725,-.45,.9,.755,.45);for(const g of[-1,1]){for(const m of[-.84,.84])r.box(m-.02,0,g*.39-.02,m+.02,.725,g*.39+.02);for(const m of[-.55,0,.55])n(r,m,g*.75,g)}n(s,0,0,1,!0),e("np-patio-dining-a",r),e("np-patio-armchair",s);const a=new Oe,d=new Oe;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const l=.79;for(let g=0;g<4;g++){const m=g*Math.PI/2,i=Math.cos(m),c=Math.sin(m),f=(v,h,w)=>[v*i-w*c,h,v*c+w*i];d.quad(f(-l,2.33,l),f(l,2.33,l),f(.03,2.77,.03),f(-.03,2.77,.03)),d.quad(f(-l,2.24,l),f(l,2.24,l),f(l,2.33,l),f(-l,2.33,l))}e("np-patio-parasol",a);const p=Ne({key:"np-patio-canvas",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",d,p)}function Nu(t,o){const e=new Io;e.name="props";const n=[],r=[];for(const y of o.signs){const k=y.h??(y.text.length<=3?.18:.22),z=new Cr(y.w,k),S=Qr(Lu(y.text,y.w,y.darkTiles),new me(.8,.8,.76),"sign-"+y.text.replace(/\s/g,"")),u=new r0(z,S);u.position.set(y.x+y.nx*.012,y.y,y.z+y.nz*.012),u.lookAt(y.x+y.nx,y.y,y.z+y.nz),e.add(u)}const s=pn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=pn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),d=pn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=pn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),p=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],g=pn(p,32),m=g.getIndex().array,i=(p.length-1)*6,c=[],f=[];for(let y=0;y<m.length;y+=i){const k=y+i;c.push(...m.subarray(y,k-6)),f.push(...m.subarray(k-6,k))}g.setIndex(c.concat(f)),g.clearGroups(),g.addGroup(0,c.length,0),g.addGroup(c.length,f.length,1);const v=Ne({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${$e.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${ye.ox},${ye.oz}), vec2(${ye.cx},${ye.cz})));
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
    }`}),h=(y,k,z,S,u="none",M=!1,P=0)=>{const A=P?new r0(g,[v,t.soil]):new r0(M?d:S?s:a,M?t.ceramicBlue:t.pot);P&&!S&&A.scale.set(.66,.64,.66),A.position.set(y,k+(P?.012*(S?1:.7):.03),z);const G=new r0(l,P?v:t.pot);G.position.set(y,k,z),G.scale.setScalar(S?1:.7),G.receiveShadow=!0,e.add(G),A.rotation.y=y*3.1,A.castShadow=!0,A.receiveShadow=!0,e.add(A);const j=S?.5:M?.55:.31;n.push({x:y,y:k+j+(P&&S?.47-P*.055:S?.45:.26),z,r:P&&S?.46:S?.48:.28,n:S?520:180,flower:u,hall:!!P}),r.push({x:y,z,r:S?.38:.25})};for(const y of[-1,1]){const[k,z]=pt(ye,8.25,y);h(k,$e,z,!0,"none",!1,y)}const w=new Oe,x=new Oe;for(const[y,k]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[z,S]=pt(ye,y,k),u=(M,P,A,G,j,_,I)=>{const[E,T]=pt(ye,y+P,k+A);M.obox(E,T,ye.ax,ye.az,G,j,$e+_,$e+I)};u(w,0,0,.677,.395,0,.255),u(x,0,0,.636,.357,.255,.292);for(const M of[-1,1])u(w,M*.33,0,.04,.42,.255,.314),u(w,0,M*.19,.62,.04,.255,.314);r.push({x:z,z:S,r:.25}),n.push({x:z,y:$e+.57,z:S,r:.28,n:180,flower:"none",hall:!0});for(let M=0;M<3;M++){const[P,A]=pt(ye,y+.24*M,k);n.push({x:P,y:$e+.81+M*.23+(k>0?.12:0),z:A,r:.34+.03*M,n:235,hall:!0})}}for(const y of[new r0(w.build(),t.painted),new r0(x.build(),t.soil)])y.castShadow=y.receiveShadow=!0,y.name="elena-hedge-bed",e.add(y);for(const[y,k,z]of[[1.78,-L0+.35,!0],[1.68,L0-.35,!0],[5.6,-L0+.3,!1]]){const[S,u]=pt(po,y,k);h(S,y0,u,z,"none",!z)}for(const y of[-1,1]){const[k,z]=pt(J0,rs-1.72,y*.86);h(k,y0,z,!1,"red")}h(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),h(-146,0,47.6,!1,"red");{const y=new Oe,[k,z]=pt(po,5.75,L0-.28),S=po.ax,u=po.az;for(let P=-2;P<=2;P++)y.obox(k+po.cx*P*.082,z+po.cz*P*.082,S,u,1.5,.074,.42,.46);for(const P of[.55,.67,.79])y.obox(k+po.cx*.17,z+po.cz*.17,S,u,1.5,.045,P,P+.105);for(const P of[-.65,.65])y.obox(k+S*P,z+u*P,S,u,.06,.4,0,.42),y.obox(k+S*P+po.cx*.17,z+u*P+po.cz*.17,S,u,.05,.05,.42,.9);const M=new r0(y.build().translate(0,y0,0),t.timberBench);M.castShadow=!0,M.receiveShadow=!0,e.add(M),r.push({x:k+S*.5,z:z+u*.5,r:.35},{x:k-S*.5,z:z-u*.5,r:.35})}return Fu(t,e),e.add(Cu()),Ru(t,e,r),{group:e,balls:n,obstacles:r}}const Wi=.45;function Vu(t){if(t.width>=2*Wi)return;const o=new Y0().makeBasis(new rt(t.nz,0,-t.nx),new rt(0,1,0),new rt(t.nx,0,t.nz)).setPosition(t.x,0,t.z),e=o.clone().invert(),n=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-27.37)<.05?.16:0,r=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-10.05)<.05,s=r?.14:0;o.setPosition(t.x-t.nx*n/2-t.nz*s,0,t.z-t.nz*n/2+t.nx*s);const a=d=>o.clone().scale(new rt(r?.62:1,1,(t.width-n)/(2*d))).multiply(e);return{cover:a(Wi),fan:a(1.02)}}function Bu(t,o,e,n){const r=n?-.005:.08,s=new da(1,12,6,0,Math.PI*2,0,Math.PI/2);return s.scale(Math.min(.6,t.width*.6),e,Wi),s.rotateY(Math.atan2(t.nx,t.nz)),s.translate(t.x,o+r,t.z),n?s.applyMatrix4(n.cover):s}class to{constructor(o,e,n=!0){Ae(this,"mats",[]);Ae(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new Ki(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,n){const r=[];if(e){const s=new Map;for(let a=0;a<this.mats.length;a++){const d=this.mats[a].elements,l=Math.floor(d[12]/e)+","+Math.floor(d[14]/e);let p=s.get(l);p||s.set(l,p=[]),p.push(a)}for(const a of s.values()){const d=this.geo.clone();d.setAttribute("aSeed",new L2(Float32Array.from(a,g=>g+1),1));const l=new to(d,this.mat,this.cast);for(const g of a)l.mats.push(this.mats[g]),l.cols.push(this.cols[g]);d.computeBoundingSphere(),d.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const p=l.build(o);n&&$u(p,n),r.push(p)}}else{const s=this.build(o);s&&r.push(s)}return r}}const i1=new Y0,Un=new Fd;function $u(t,o){const e=t.geometry,n=e.index.count;e.setIndex([...e.index.array,...o]);const r=()=>e.setDrawRange(0,n);r(),t.onBeforeShadow=r,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const s=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const d=new rt;t.onBeforeRender=(l,p,g)=>{if(i1.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),Un.setFromProjectionMatrix(i1),!Un.intersectsBox(s)){t.count=0;return}const m=t.boundingSphere;d.setFromMatrixPosition(g.matrixWorld),d.distanceToSquared(m.center)>(m.radius+4.5)**2?e.setDrawRange(n,o.length):r()}}function Uu(t){const o=new Map,e=new Al,n=new rt;for(const s of t){e.setFromBufferAttribute(s.getAttribute("position")),e.getCenter(n);const a=Math.floor(n.x/4),d=Math.floor(n.z/4),p=4*(Math.floor(a/2)*1024+Math.floor(d/2))+2*(a&1)+(d&1);let g=o.get(p);g||(g={box:new Al,pieces:[]},o.set(p,g)),g.box.union(e),g.pieces.push(s)}t.length=0;let r=0;return[...o.keys()].sort((s,a)=>s-a).map(s=>{const{box:a,pieces:d}=o.get(s),l=r;for(const p of d)t.push(p),r+=(p.index??p.getAttribute("position")).count;return{start:l,end:r,box:a.expandByScalar(.001)}})}function Ou(t,o){const e=t.geometry,n=()=>e.setDrawRange(0,e.index.count);n(),t.onBeforeShadow=n,t.onAfterRender=n,t.onBeforeRender=(r,s,a)=>{i1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(t.matrixWorld),Un.setFromProjectionMatrix(i1);let d=0,l=o.length-1;for(;d<=l&&!Un.intersectsBox(o[d].box);)d++;if(d>l){e.setDrawRange(0,0);return}for(;l>d&&!Un.intersectsBox(o[l].box);)l--;const p=o[d].start;e.setDrawRange(p,o[l].end-p)}}function Hu(t,o,e){const n=t.geometry,r=n.index.count,s=n.getAttribute("position").array,a=(g,m)=>{const i=new uo;return i.setAttribute("position",new Fr(s.subarray(g,m),3)),i.computeBoundingSphere(),i.boundingSphere},d=a(0,o*3),l=a(o*3,s.length),p=()=>n.setDrawRange(0,r);p(),t.onBeforeShadow=p,t.onAfterRender=p,t.onBeforeRender=(g,m,i)=>{i1.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(t.matrixWorld),Un.setFromProjectionMatrix(i1);const c=Un.intersectsSphere(d)?0:e,f=Un.intersectsSphere(l)?r:e;n.setDrawRange(c,f-c)}}function Mr(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],r=[];for(const[d,l]of o)e.push(d,l,-Math.abs(d)*.35),n.push(d/t+.5,l),r.push(0,0,1);const s=[];for(let d=1;d<o.length-1;d++)s.push(0,d,d+1);const a=new uo;return a.setAttribute("position",new G0(e,3)),a.setAttribute("normal",new G0(r,3)),a.setAttribute("uv",new G0(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function fi(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],r=[];for(const[d,l]of e)n.push(d,l,-Math.abs(d)*o-l*l*.12),r.push(d/t+.5,l);const s=[];for(let d=1;d<e.length-1;d++)s.push(0,d,d+1);const a=new uo;return a.setAttribute("position",new G0(n,3)),a.setAttribute("uv",new G0(r,2)),a.setIndex(s),a.computeVertexNormals(),a}function Yu(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[s,[a,d,l]]of n.entries())for(let p=0;p<=6;p++){const g=p/3-1,m=d*g+a*.19,i=a*(1-.15*g*g*a+.019*Math.sin(8*g)*a),c=l+a*(.066*g+.085*g*g+.033*Math.cos(9*g)*a);if(t.push(Math.cos(m)*i,c,Math.sin(m)*i),o.push(p/6,a),s&&p){const f=s*7+p;e.push(f-8,f-7,f,f-8,f,f-1)}}const r=new uo;return r.setAttribute("position",new G0(t,3)),r.setAttribute("uv",new G0(o,2)),r.setIndex(e),r.computeVertexNormals(),r}function pi(t=3){const o=[],e=[],n=[];for(let s=0;s<t;s++){const a=s/t*Math.PI*2,d=o.length/3,l=[[0,0,0]];for(let p=0;p<=6;p++){const g=(p/6-.5)*1.6,m=1-Math.abs(g)*.3,i=a+g*.55;l.push([Math.cos(i)*m,Math.sin(i)*m,.25+Math.abs(g)*.1])}for(const p of l)o.push(p[0],p[2],p[1]),e.push(.5+p[0]*.5,.5+p[1]*.5);for(let p=1;p<l.length-1;p++)n.push(d,d+p,d+p+1)}const r=new uo;return r.setAttribute("position",new G0(o,3)),r.setAttribute("uv",new G0(e,2)),r.setIndex(n),r.computeVertexNormals(),r}function Xu(t=22,o=.75){const e=[],n=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let l=0;l<t;l++){const p=(l/(t-1)-.5)*Math.PI*1.25,g=Math.sin(p),m=Math.cos(p),i=o*(.94+.06*Math.cos(8.4*l)),c=e.length/3,f=h=>-h*h*(.14+.04*Math.sin(4*l))*(.6+Math.abs(p)),v=4;for(let h=0;h<=v;h++){const w=h/v,x=w*i,y=[.003,.021,.018,.014,.004][h],k=g*x,z=.55+m*x,S=f(w)+Math.abs(g)*.05*w;e.push(k-m*y,z+g*y,S,k,z,S+y*.52,k+m*y,z-g*y,S-y*.15),n.push(0,w,.5,w,1,w)}for(let h=0;h<v;h++)for(let w=0;w<2;w++){const x=c+h*3+w;r.push(x,x+1,x+4,x,x+4,x+3)}}const d=new uo;return d.setAttribute("position",new G0(e,3)),d.setAttribute("uv",new G0(n,2)),d.setIndex(r),d.computeVertexNormals(),d}function Zu(t=2.6,o=34){const e=[],n=[],r=[],s=p=>new rt(0,t*(.42*Math.sin(p*Math.PI*.62)-.3*p*p),-p*t),a=p=>s(Math.min(1,p+.01)).sub(s(Math.max(0,p-.01))).normalize();{const g=e.length/3;for(let m=0;m<=14;m++){const i=m/14,c=s(i),f=.035*(1-i*.8);e.push(c.x-f,c.y+.01,c.z,c.x+f,c.y+.01,c.z),n.push(.45,i,.55,i)}for(let m=0;m<14;m++){const i=g+m*2;r.push(i,i+1,i+3,i,i+3,i+2)}}const d=new rt(0,1,0);for(let p=0;p<o;p++){const g=.1+p/o*.88,m=s(g),i=a(g);for(const c of[-1,1]){const f=(.7*Math.sin(Math.min(1,g*1.05+.08)*Math.PI)+.14)*(.9+.2*((p*7+(c>0?3:0))%5)/5),v=new rt(c*.78,.3-g*.35,0).addScaledVector(i,.5).normalize(),h=e.length/3,w=3;for(let x=0;x<=w;x++){const y=x/w,k=m.clone().addScaledVector(v,f*y).addScaledVector(d,-.22*f*y*y),z=.042*(1-y*.75);e.push(k.x-i.x*z,k.y-i.y*z,k.z-i.z*z,k.x+i.x*z,k.y+i.y*z+.004,k.z+i.z*z),n.push(0,y,1,y)}for(let x=0;x<w;x++){const y=h+x*2;r.push(y,y+1,y+3,y,y+3,y+2)}}}const l=new uo;return l.setAttribute("position",new G0(e,3)),l.setAttribute("uv",new G0(n,2)),l.setIndex(r),l.computeVertexNormals(),l}function Ku(){const t=[],o=[],e=[],n=a=>new rt(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),r=new rt(0,1,0);for(let a=0;a<6;a++){const d=a===5?.12:a%2?1:-1,l=n(.12+a*.176),p=new rt(d*.85,.12,a===5?-1:-.55).normalize(),g=.3-.012*a,m=new rt().crossVectors(p,r).normalize();for(let i=0;i<6;i++){const c=(i+1)/6,f=l.clone().addScaledVector(p,g*c).addScaledVector(r,-.17*c*c),v=.098*(1-.45*Math.abs(c-.45));for(const h of[-1,1]){const w=m.clone().multiplyScalar(h).addScaledVector(p,.35).addScaledVector(r,-.22).normalize(),x=p.clone().multiplyScalar(v*.24),y=t.length/3,k=f.clone().addScaledVector(w,v*.5),z=f.clone().addScaledVector(w,v);for(const S of[f,k.clone().add(x),z,k.clone().sub(x)])t.push(S.x,S.y,S.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(y,y+1,y+2,y,y+2,y+3)}}}const s=new uo;return s.setAttribute("position",new G0(t,3)),s.setAttribute("uv",new G0(o,2)),s.setIndex(e),s.computeVertexNormals(),s}const ao=new Y0,Jo=new _s,Bo=new Rr,Eo=new rt,ro=new rt;function be(t,o,e,n,r,s,a,d,l){Bo.set(r,s,a,"YXZ"),Jo.setFromEuler(Bo),Eo.set(o,e,n),ro.set(d,d,d),ao.compose(Eo,Jo,ro),t.add(ao,l)}function Ke(t,o=0){return o===1?new me(b(t,.04,.075),b(t,.12,.2),b(t,.03,.055)):o===2?new me(b(t,.09,.15),b(t,.18,.27),b(t,.045,.08)):new me(b(t,.05,.11),b(t,.15,.27),b(t,.03,.065))}function Wo(t){return new me(b(t,.55,.78),b(t,.015,.05),b(t,.2,.36))}function Ju(t,o,e,n,r=[]){var Ml;const s=new Io;s.name="foliage";const a=Yt(20261212),d=new to(Mr(),t.leaves),l=new to(Mr(.55),t.leaves),p=new to(Mr(.7),t.leaves),g=new to(pi(3),t.bracts),m=new to(pi(5),t.bracts,!1),i=new to(Xu(),t.fronds),c=new to(Zu(),t.fronds),f=new to(fi(.16),t.fronds),v=new to(Ku(),t.leaves),h=new to(fi(.05,.2),t.leaves,!1),w=[],x=[],y=new to(pi(3),t.bracts,!1),k=new to(Mr(.5),t.bark,!1),z=new to(fi(.035,.15),t.leaves,!0),S=Yt(4242),u=new Oe,M=[],P=[],A=[],G=[],j=[],_=[],I=Math.max(.3,e),E=I===.5;if(E)for(const D of[t.fronds,t.bark])D.defines={...D.defines,GATE_PLANT_AO:1};const T=(D,R,Z,J,K,ot,$,U,Q=M)=>{const Y=Math.hypot(J-D,K-R,ot-Z),lt=new Lo(U,$,Y,7,1,!0);lt.translate(0,Y/2,0);const dt=new rt(J-D,K-R,ot-Z).normalize();lt.applyQuaternion(new _s().setFromUnitVectors(new rt(0,1,0),dt)),lt.translate(D,R,Z),Q.push(lt)},L=(D,R)=>.055*Math.sin(18*D.x+13*D.y+22*D.z+R),q=(D,R,Z,J,K)=>{const ot=new ks(J,J>.3?2:1),$=ot.getAttribute("position");for(let U=0;U<$.count;U++){const Q=new rt().fromBufferAttribute($,U),Y=1+L(Q,D);$.setXYZ(U,Q.x*Y,Q.y*Y*K,Q.z*Y)}ot.translate(D,R,Z),w.push(ot)},W=(D,R,Z,J,K,ot,$=d,U=.09,Q,Y=a)=>{q(D,R,Z,J*.94,.85);const lt=Math.round(K*I);for(let dt=0;dt<lt;dt++){const st=Y()*2-1,tt=Y()*Math.PI*2,O=J*(.79+.14*Math.cbrt(Y())),nt=Math.sqrt(1-st*st)*Math.cos(tt),it=Math.sqrt(1-st*st)*Math.sin(tt),ct=D+nt*O,at=R+st*O*.85,ft=Z+it*O;if(!(at<.02))if(Q&&Y()<Q.frac)be(Q.sc,ct,at,ft,Y()*6,Y()*6,Y()*6,Q.size*b(Y,.7,1.3),Q.col());else{const vt=Math.atan2(nt,it);be($,ct,at,ft,Math.acos(Math.max(-1,Math.min(1,st)))+b(Y,-.5,.5),vt+b(Y,-.6,.6),b(Y,-.6,.6),U*b(Y,.75,1.25),Ke(Y,ot))}}};for(const D of r){const R=D.hall||D.retired?ts([d.mats,d.cols,m.mats,m.cols,w]):void 0;W(D.x,D.y,D.z,D.r,Math.round(D.n*1.6),1,d,.092,D.flower==="red"?{col:()=>new me(.72,b(a,.01,.05),.03),frac:.14,sc:m,size:.032}:void 0),R==null||R()}const C=Yt(2520),F=(D,R,Z,J,K,ot,$,U)=>{const Q=$e+(J+Z)/2,[Y,lt]=pt(ye,D,R),dt=$e+Z+.04;T(Y,$e+(D===8.25?.43:.28),lt,Y,dt,lt,.029,.019);for(const ct of[-1,1]){const[at,ft]=pt(ye,D+K*ct*.45,R+ot*ct*.4);T(Y,dt,lt,at,Q,ft,.017,.007)}const st=new ks(1,4),tt=st.getAttribute("position"),O=ct=>Math.sign(ct)*Math.pow(Math.abs(ct),D===8.25?.72:.51);for(let ct=0;ct<tt.count;ct++){const at=tt.getX(ct),ft=tt.getY(ct),vt=tt.getZ(ct),xt=Math.sin(at*7+ft*6+vt*5+D*R),bt=D===8.25?1+.095*xt+.075*Math.cos(10*vt-5*at+R)+.08*ft:1+.047*xt,[Tt,Mt]=pt(ye,D+O(at)*K*bt,R+$*ft+O(vt)*ot*bt*(.94+.1*ft));tt.setXYZ(ct,Tt,Q+(O(ft)*bt+$*vt*2)*(J-Z)/2,Mt)}st.computeVertexNormals(),w.push(st);const nt=new rt,it=new rt;for(let ct=0;ct<U*I;ct++){const at=Math.floor(C()*tt.count/3)*3;nt.fromBufferAttribute(tt,at).lerp(it.fromBufferAttribute(tt,at+1),C()),nt.lerp(it.fromBufferAttribute(tt,at+2),C()**2);const ft=Math.atan2(nt.x-Y,nt.z-lt)+b(C,-.85,.85),vt=Math.PI/2-(nt.y-Q)*1.8+b(C,-.7,.7),xt=Fe.smoothstep((nt.y-Q)/(J-Z),.11,.46),bt=Ke(C,1).multiplyScalar(b(C,.55,1.22)+(nt.y-Q)*.45);D===8.25&&bt.multiplyScalar(.57+.23*xt),bt.multiply(new me(.71+1.85*xt,.77+1.21*xt,.78+.24*xt)),be(d,nt.x,nt.y,nt.z,vt,ft,C()*6.28,b(C,.055,ct%9===0?.19:.12),bt)}};F(8.25,-1,.49,1.36,.41,.42,-.065,1450),F(8.25,1,.47,1.16,.42,.47,.087,1450),F(9.55,-.91,.34,1.22,.72,.31,-.02,1300),F(10.08,.92,.35,1.37,.73,.37,.02,1550),F(11.15,-.93,.35,1.36,.73,.3,.015,1300),F(11.55,.94,.35,1.48,.68,.36,-.03,1500),Gu(l,I,w,T);const V=Yt(2202),[B,N]=pt(ye,9.66,-.94),H=$e+1.99,[X,ht]=pt(ye,9.636,-.93);T(X,$e+.28,ht,B,H,N,.055,.034);const yt=new Cr(1,1,1,9),jt=yt.getAttribute("position");for(let D=0;D<jt.count;D++){const R=Math.floor(D/2)/9;jt.setXYZ(D,jt.getX(D)*.043*(1-R**3),.26*R-1.06*R*R,.45*(1-(1-R)**2))}yt.computeVertexNormals();const Pt=new to(yt,t.fronds),It=Yt(2519);for(let D=0;D<86;D++){const R=D%5===0,Z=R?b(It,-1.65,-1.16):b(It,-.41,.18),J=D*2.4,K=b(It,-.42,.42),ot=R?b(It,.39,.69):b(It,.7,1.14),U=-(ye.cx*Math.sin(J)+ye.cz*Math.cos(J))*(.45*Math.cos(Z)-.8*Math.sin(Z)),Q=(Q0.hw-.97)/Math.max(.01,U);be(Pt,B,H,N,Z,J,K,Math.min(ot,Q),Ke(It,2).multiplyScalar(b(It,.32,1.02)))}for(let D=0;D<290;D++)V();for(const D of[-1,1]){const[R,Z]=pt(ye,D<0?11.15:11.55,D*.94),J=$e+2.44;T(R,$e+.25,Z,R,J,Z,.046,.025);for(let K=0;K<8;K++){const ot=K===0,$=b(V,10,12.8),U=D*b(V,.23,1),Q=b(V,3.24,3.61),[Y,lt]=ot?pt(ye,D<0?10.48:11.06,D<0?-.17:.09):pt(ye,$,U),dt=ot?D<0?3.5:3.38:Q;T(R,J,Z,Y,dt,lt,.021,.006),W(Y,dt,lt,b(V,.24,.43),240,2,d,.12,{col:()=>Wo(V),frac:.027,sc:g,size:.054},V)}}const Ot=Yt(2521);for(const D of[-1,1]){const[R,Z]=pt(ye,D<0?11.15:11.55,D*.94),[J,K]=pt(ye,D<0?10.35:10.83,D*.17),ot=$e+2.75;T(R,$e+2.44,Z,J,ot,K,.018,.009);for(let $=0;$<7;$++){const U=.22+.13*$,Q=[R+(J-R)*U,ot-.31*(1-U),Z+(K-Z)*U],Y=D<0?10.5:11,[lt,dt]=pt(ye,Y+b(Ot,-.32,.32),D*(.64-.79*U+b(Ot,-.14,.14))),st=b(Ot,2.82,3.13);T(...Q,lt,st,dt,.008,.002);for(let tt=0;tt<56*I;tt++){const O=b(Ot,.18,1);be(d,Q[0]+O*(lt-Q[0]),Q[1]+O*(st-Q[1]),Q[2]+O*(dt-Q[2]),b(Ot,.3,2.95),tt*2.4,Ot()*6.28,b(Ot,.068,.145),Ke(Ot,2).multiplyScalar(b(Ot,.7,1.65)))}}}for(const D of[-1,1]){const R=So.a0+(D<0?1.7:1.1),[Z,J]=pt(ye,R,D*(So.path+.14)),K=$e+.49;T(Z,$e,J,Z,K,J,.032,.019);for(let ot=0;ot<5;ot++){const[$,U]=pt(ye,R+b(V,-.35,.35),D*b(V,.5,1.02)),Q=K+b(V,.08,D<0?.86:.49);T(Z,K,J,$,Q,U,.014,.005),W($,Q,U,b(V,.18,.32),118,2,d,.115,void 0,V)}}const $t=Yt(3164),{from:xe,to:Wt}=io.lane,he=s0(Wt,[Wt[0]-xe[0],Wt[1]-xe[1]]),Me=s0(xe,[Wt[0]-xe[0],Wt[1]-xe[1]]),oe=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Ut=[];for(const[D,[R,Z,J,K]]of oe.entries()){const[ot,$]=pt(he,-R,Z),U=J+b($t,-.04,.04);T(ot,0,$,ot,U,$,.078,.055);const Q=D===1||D===3;if(Q){Ut.push(new rt(ot,U,$));const Y=new Sl(.055,7,-Math.PI/2);M.push(Y.rotateX(-Math.PI/2).translate(ot,U,$))}for(let Y=0;Y<19;Y++){const lt=(Y<6?.15:.66)+$t()*.61,dt=K*b($t,.64,1.04),st=Ke($t,2);Q&&st.multiplyScalar(Y<6?.71:.52),be(i,ot,U,$,-lt,2.4*Y+D,.19*Math.sin(3*D+Y),dt,st)}}const Ge=Yt(28002967);for(const{x:D,y:R,z:Z}of Ut){const J=Ge()*Math.PI*2;for(let K=0;K<24;K++){const ot=K/23,$=1.07+1.43*ot+b(Ge,-.18,.18),U=J+2.4*K+b(Ge,-.24,.24),Q=b(Ge,-.5,.5),Y=b(Ge,.33,.435),lt=Ke(Ge,2).multiplyScalar(b(Ge,.37,.65));lt.r*=1+.37*ot,be(i,D,R,Z,-$,U,Q,Y,lt)}}const ie=2*tc.length*3*32;for(let D=0;D<ie*5;D++)$t();const se=new Float32Array(f.geo.getAttribute("position").count);f.geo.setAttribute("aSeed",new Fr(se.fill(384),1));const Ie=Il.trees[0],[je,ve]=Ie.point,ae=ts([d.mats,d.cols,w]);W(je,1.65,ve,.65,820,1,d,.08),ae(),j.push({x:je,z:ve,r:.14});const Qt=(D=!1)=>ts([...[d,l,p,g,m,i,c,f,h,y,k,z].flatMap(R=>[R.mats,R.cols]),...D?[]:[j,_],w,x,M,A,G,u.idx]),et=s0(O0.origin,O0.along),zt=o.beds;let ut=!1,Et=!1;for(let D=0;D<zt.length;D++){const R=zt[D];if(R.width<.3)continue;const[Z,J]=ge(wo,R.x,R.z),K=Z>.7&&Z<2.2&&J<0&&J>-1.55,[ot,$]=ge(ye,R.x,R.z),U=R.lane==="elena-north"&&(Math.abs(ot+2.86)<.12&&Math.abs($)<2.42||R.nx<0&&Math.abs(R.s-23.85)<.1),[Q,Y]=ge(et,R.x,R.z),lt=R.lane==="cervantes"&&Math.abs(Q-.72)<.1&&Math.abs(Y+.6)<.1,dt=R.lane==="cervantes"&&Math.abs(Q+1.08)<.1&&Math.abs(Y+.6)<.1,st=Math.abs(J+1.643)<.04,tt=R.lane==="cervantes"&&Math.abs(Z-1.44)<.04&&(st||Math.abs(J+2.243)<.04),[O,nt]=ge(u0,R.x,R.z),it=R.lane==="cervantes"&&O>-6.71&&O<-4.59&&Math.abs(nt-1.397)<.01;it&&(ut=!0);const ct=R.lane==="cervantes"&&O>-7.31&&O<-3.98&&Math.abs(nt+1.403)<.01;ct&&(Et=!0);const at=it||ct?ts([w,d.mats,d.cols,p.mats,p.cols,m.mats,m.cols,f.mats,f.cols]):tt?ts([w,d.mats,d.cols,m.mats,m.cols]):lt||dt?ts([w,x,d.mats,d.cols,m.mats,m.cols]):U?Qt(!0):R.lane==="cervantes"&&(K||yi(R.x,R.z))?Qt():void 0,vt=R.lane==="cervantes"&&Math.abs(Y+.6)<.1&&Q>-1.8&&Q<-1.4?ts([w,x,d.mats,d.cols,m.mats,m.cols]):void 0,xt=R.lane==="elena-north"&&R.nx<0&&R.s>25&&R.s<27,bt=Vu(R),Tt=xt||bt?{cores:w.length,soil:x.length,batches:[d,l,p,f,m,z].map(mt=>({batch:mt,first:mt.mats.length}))}:void 0,Mt=zt[D-1];Mt&&Mt.lane===R.lane&&Math.hypot(Mt.x-R.x,Mt.z-R.z)<.9;const wt=Math.floor(R.s/6.5)+(R.nx>0?100:0),qt=Yt(wt*7919+R.lane.length*31)(),Dt=R.width;{const mt=Math.min(.42,Dt*.55),At=[new me(.85,.8,.72),new me(.75,.22,.42),new me(.45,.3,.75),new me(.9,.55,.08)][Math.floor(Yt(wt*31+7)()*4)];Dt>.8&&D%3===1&&W(R.x,.45,R.z,Math.min(.5,Dt*.4),180,0,d,.08),W(R.x,.18,R.z,mt,150,0,d,.07,{col:()=>At.clone().multiplyScalar(b(a,.8,1.1)),frac:.16,sc:m,size:.026})}{const mt=R.lane==="garden"?$e:0,At=-R.nz,St=R.nx;if(D%2===0&&Dt>.35){x.push(Bu(R,mt,.2+.06*S(),bt));const Ct=Yt(D*977+wt)();if(Ct<.5){const Ht=Math.min(.62,Dt*.5)*b(S,.85,1.15);if(W(R.x,mt+.14+Ht*.75,R.z,Ht,560,0,d,.095,S()<.35?{col:()=>new me(.9,.86,.8),frac:.06,sc:m,size:.02}:void 0,S),R.lane==="elena-north"&&R.nx<0&&Math.abs(R.s-29.25)<.1){const ce=Yt(2461),le=new rt(0,1,0);for(let qe=0;qe<Math.round(560*Math.sqrt(I));qe++){const Be=b(ce,-.63,1),Ye=ce()*Math.PI*2,Pe=Math.sqrt(1-Be*Be),Ce=new rt(Pe*Math.cos(Ye),Be,Pe*Math.sin(Ye)),e0=Ce.clone().multiplyScalar(.94*Ht);e0.multiplyScalar(.94+L(e0,R.x));const l0=new rt(R.x+e0.x,mt+.14+Ht*.75+.85*e0.y,R.z+e0.z);for(let a0=0;a0<4;a0++){const h0=Ye+2.4*a0,v0=Ce.clone().add(new rt(.71*Math.cos(h0),b(ce,-.28,.68),.71*Math.sin(h0))).normalize();Jo.setFromUnitVectors(le,v0).multiply(new _s().setFromAxisAngle(le,ce()*Math.PI)),ro.setScalar(b(ce,.082,.132)),l.add(ao.compose(l0,Jo,ro),Ke(ce,1).multiplyScalar(b(ce,.72,1.62)))}}}}else if(Ct<.72){const Ht=Ct>.56,ce=Math.round(120*I);for(let le=0;le<ce;le++){const qe=S()*Math.PI*2,Be=Math.sqrt(S())*Math.min(.32,Dt*.4);let Ye=R.x+Math.cos(qe)*Be,Pe=R.z+Math.sin(qe)*Be;if(R.lane==="elena-north"&&Math.abs(ot)<.3&&$>1.95&&$<2.6){const l0=Math.max(0,2.18-ge(ye,Ye,Pe)[1]);Ye+=l0*ye.cx,Pe+=l0*ye.cz}const Ce=b(S,.5,.9)*(1-Be*.8),e0=new me(b(S,.12,.2),b(S,.2,.28),b(S,.12,.18));be(z,Ye,mt+.1,Pe,b(S,-.35,.35)+(Be>.2?.2:0),S()*6.3,b(S,-.3,.3),Ce,e0),Ht&&S()<.45&&be(m,Ye+b(S,-.03,.03),mt+.1+Ce*.95,Pe+b(S,-.03,.03),S()*6,S()*6,S()*6,.022,new me(b(S,.32,.42),b(S,.2,.26),b(S,.62,.78)))}}else{for(let ce=0;ce<16;ce++){const le=ce/16*Math.PI*2+S()*.3,qe=ce<5?b(S,.15,.4):b(S,.6,1.15),Be=new me(b(S,.17,.22),b(S,.26,.32),b(S,.22,.27));be(f,R.x,mt+.16,R.z,-qe,le,0,b(S,.75,1),Be)}j.push({x:R.x,z:R.z,r:.3})}}const Nt=Math.round(b(S,2,6)*I);for(let Ct=0;Ct<Nt;Ct++){const Ht=Dt/2+.16+Math.pow(S(),2)*.4,ce=b(S,-.35,.35),le=R.x-R.nx*Ht+At*ce,qe=R.z-R.nz*Ht+St*ce;S()<.7?be(y,le,mt+.004,qe,-Math.PI/2+b(S,-.2,.2),S()*6.3,0,b(S,.025,.04),Wo(S)):be(k,le,mt+.006,qe,-Math.PI/2+b(S,-.25,.25),S()*6.3,0,b(S,.05,.08),new me(b(S,.45,.6),b(S,.3,.4),b(S,.12,.18)))}}if(qt<.2){const mt=.75+.35*Yt(wt*13)(),At=new Qo(.62,mt,Math.min(Dt,.95)*.9);At.lookAt(new rt(R.nx,0,R.nz)),At.translate(R.x,mt/2,R.z),w.push(At);const St=340;for(let Nt=0;Nt<St*I;Nt++){const Ct=a(),Ht=b(a,-.3,.3),ce=Math.min(Dt,.95)*.45,le=Ct<.35?b(a,-ce,ce):(Ct<.7?-1:1)*(ce-.002),qe=R.x-R.nz*Ht+R.nx*le,Be=R.z+R.nx*Ht+R.nz*le,Ye=Ct<.35?mt-.002:b(a,.05,mt);be(l,qe,Ye,Be,b(a,-1.5,1.5),a()*6.3,b(a,-1,1),.065*b(a,.8,1.2),Ke(a,1))}}else if(qt<.62){if(D%2===0){const mt=Math.min(.55,Dt*.55),At=qt<.52;W(R.x,mt*.95,R.z,mt,160,0,d,.07,At?{col:()=>new me(b(a,.3,.4),b(a,.45,.55),b(a,.75,.9)),frac:.22,sc:m,size:.018}:{col:()=>new me(.75,b(a,.02,.06),.04),frac:.08,sc:m,size:.025})}}else if(qt<.8){if(D%2===0){const mt=Math.round(16*I);for(let At=0;At<mt;At++){const St=a()*Math.PI*2,Nt=b(a,.3,1.1);be(p,R.x+b(a,-.2,.2),b(a,.05,.3),R.z+b(a,-.2,.2),-Nt,St,0,b(a,.22,.38),Ke(a,0))}}}else if(qt<.88&&D%6===0&&Dt>.6){for(let mt=0;mt<3;mt++){const At=mt/3*Math.PI*2+a(),St=b(a,.38,.5);W(R.x+Math.cos(At)*.22,St*.95+b(a,0,.25),R.z+Math.sin(At)*.22,St,200,0,d,.075,{col:()=>new me(.9,.86,.78),frac:.05,sc:m,size:.02})}j.push({x:R.x,z:R.z,r:.35})}else W(R.x,.18,R.z,.3,90,0,d,.07);if(Tt){const{cover:mt,fan:At}=bt??(()=>{const St=new Y0().makeBasis(new rt(Me.ax,0,Me.az),new rt(0,1,0),new rt(Me.cx,0,Me.cz)),Nt=St.clone().setPosition(R.x,0,R.z).invert(),[Ct,Ht]=pt(Me,R.s,1.2),ce=le=>St.clone().setPosition(Ct,0,Ht).scale(new rt(1,1,le)).multiply(Nt);return{cover:ce(.4),fan:ce(.28)}})();for(const{batch:St,first:Nt}of Tt.batches)for(let Ct=Nt;Ct<St.mats.length;Ct++)St.mats[Ct].premultiply(St===f?At:mt);for(let St=Tt.cores;St<w.length;St++)w[St].applyMatrix4(mt);if(xt)for(let St=Tt.soil;St<x.length;St++)x[St].applyMatrix4(mt)}if(vt){vt();const mt=Yt(25392463),At=Yt(24632539),St=(Ye,Pe,Ce)=>{const[e0,l0]=pt(et,Ye,Pe);return new rt(e0,Ce,l0)},Nt=new Qo(2,2,2,12,9,6).toNonIndexed(),Ct=Nt.getAttribute("position"),Ht=new rt,ce=new rt;for(let Ye=0;Ye<Ct.count;Ye++){Ht.fromBufferAttribute(Ct,Ye),ce.copy(Ht).clampScalar(-.73,.73),Ht.sub(ce).setLength(.27).add(ce);const{x:Pe,y:Ce,z:e0}=Ht,a0=.356+(1.125-.071*Pe+.029*Math.sin(6*Pe+2*e0)+.015*Math.sin(13*Pe-4*e0)-.356)*(.5+.5*Ce),h0=Fe.smoothstep(a0,.51,.67),v0=-.872+.153*e0+h0*(.061*e0-.055+.013*Math.sin(8*Pe+5*Ce)),j0=St(-2.074+.49*Pe+.008*Math.sin(5*Ce+3*e0),v0,a0);Ct.setXYZ(Ye,j0.x,j0.y,j0.z)}Nt.computeVertexNormals(),w.push(Nt);const le=new Ms,qe=new rt,Be=new rt;for(let Ye=0;Ye<Ct.count;Ye+=3){le.setFromAttributeAndIndices(Ct,Ye,Ye+1,Ye+2).getNormal(qe);const Ce=-(qe.x*et.cx+qe.z*et.cz)<-.65?530:2450,e0=Math.floor(le.getArea()*Ce*Math.sqrt(I)+mt());for(let l0=0;l0<e0;l0++){if(Be.lerpVectors(le.a,le.b,mt()).lerp(le.c,1-Math.sqrt(mt())),Be.y<.54)continue;const a0=Ke(mt,1).multiplyScalar(b(mt,.78,1.52)+.43*qe.y);a0.r*=1.45,a0.b*=.78;const h0=b(mt,.038,.067)*Fe.smoothstep(Be.y,.53,.613);be(l,Be.x,Be.y,Be.z,b(mt,.25,2.7),mt()*6.28,mt()*6.28,h0,a0)}}for(const Ye of[-1.76,-1.974,-2.21,-2.406]){const Pe=St(Ye,-.473,.369),Ce=St(Ye-.03,-.527,.908);T(Pe.x,Pe.y,Pe.z,Ce.x,Ce.y,Ce.z,.014,.008);for(let e0=0;e0<5;e0++){const l0=St(Ye+b(At,-.114,.106),b(At,-.639,-.412),b(At,1.102,1.316));T(Ce.x,Ce.y,Ce.z,l0.x,l0.y,l0.z,.006,.002);for(let a0=0;a0<40*I;a0++)Be.lerpVectors(Ce,l0,Math.sqrt(At())),be(d,Be.x,Be.y,Be.z,b(At,.18,2.4),a0*2.4,At()*6.28,b(At,.045,.083),Ke(At,2).multiplyScalar(b(At,.73,1.37)));if(e0%2===0)for(let a0=0;a0<5;a0++)Be.lerpVectors(Ce,l0,b(At,.91,1)),be(m,Be.x,Be.y,Be.z,At()*3,a0*2.4,At()*6.28,b(At,.016,.026),new me(.39,.51,.92))}}}if(at==null||at(),tt){const mt=Yt(st?22652539:25392265),At=new ks(1,3),St=At.getAttribute("position"),Nt=Pe=>Math.sign(Pe)*Math.pow(Math.abs(Pe),.69);for(let Pe=0;Pe<St.count;Pe++){const Ce=Nt(St.getX(Pe)),e0=Nt(St.getY(Pe)),l0=Nt(St.getZ(Pe)),a0=.013*Math.sin(10*l0+4*Ce)+.009*Math.cos(9*Ce-3*l0),h0=(st?.248-.094*l0:.435-.047*l0)+a0,v0=st?-.122+l0*.198:l0*.368,j0=st?-.012:.096,[lo,go]=pt(wo,Z+Ce*((st?.327:.389)+a0),J+v0);St.setXYZ(Pe,lo,j0+(.5+.5*e0)*(h0-j0),go)}At.computeVertexNormals(),w.push(At);const Ct=new Ms,Ht=new rt,ce=new rt,le=new rt,qe=new rt,Be=new rt,Ye=new Y0;for(let Pe=0;Pe<St.count;Pe+=3){Ct.setFromAttributeAndIndices(St,Pe,Pe+1,Pe+2).getNormal(Ht);const Ce=-Ht.x*wo.ax-Ht.z*wo.az,e0=Math.floor(2350*Math.sqrt(I)*Ct.getArea()*Math.max(.12,Ce,.88*Ht.y)+mt());for(let l0=0;l0<e0;l0++){if(ce.lerpVectors(Ct.a,Ct.b,mt()).lerp(Ct.c,1-Math.sqrt(mt())),ce.y<(st?.124:.185))continue;le.set(0,1,0),Math.abs(Ht.y)>.94&&le.set(1,0,0),le.cross(Ht).normalize().applyAxisAngle(Ht,mt()*6.28).addScaledVector(Ht,b(mt,.31,1.03)).normalize(),qe.crossVectors(le,Ht).normalize().applyAxisAngle(le,b(mt,-.68,.68)),Ye.makeBasis(qe,le,Be.crossVectors(qe,le));const a0=Ke(mt,2).multiplyScalar(b(mt,1.05,1.93)+.55*Math.max(0,Ht.y));a0.r*=1.38,a0.b*=.71;const[,h0]=ge(wo,ce.x,ce.z),v0=Math.min(b(mt,.048,.076),.82*(-1.53-h0));l.add(Ye.scale(Be.set(1.18*v0,v0,v0)).setPosition(ce),a0)}}}}if(ut){const D=Yt(24632539),R=new Qo(2,2,2,22,8,6).toNonIndexed(),Z=R.getAttribute("position"),J=new rt,K=new rt;for(let Y=0;Y<Z.count;Y++){J.fromBufferAttribute(Z,Y),K.copy(J).clampScalar(-.73,.73),J.sub(K).setLength(.27).add(K);const{x:lt,y:dt,z:st}=J,O=.36+(1.22-.032*lt+.047*Math.sin(6*lt+1.8*st)+.026*Math.sin(14*lt-3*st)-.36)*(.5+.5*dt),nt=Fe.smoothstep(O,.515,.695),it=1.172+.202*st+nt*(.043*st-.036+.018*Math.sin(9*lt+4*dt)),[ct,at]=pt(u0,-5.55+1.285*lt,it);Z.setXYZ(Y,ct,O,at)}R.computeVertexNormals(),w.push(R);const ot=new Ms,$=new rt;for(let Y=0;Y<Z.count;Y+=3){ot.setFromAttributeAndIndices(Z,Y,Y+1,Y+2).getNormal($);const dt=-$.x*u0.cx-$.z*u0.cz<-.6?320:1900,st=Math.floor(dt*ot.getArea()*Math.sqrt(I)+D());for(let tt=0;tt<st;tt++){if(J.lerpVectors(ot.a,ot.b,D()).lerp(ot.c,1-Math.sqrt(D())),J.y<.528)continue;const O=Ke(D,2).multiplyScalar(b(D,.63,1.31)+.26*$.y);O.b*=.76;const nt=b(D,.042,.074)*Fe.smoothstep(J.y,.52,.61);be(l,J.x,J.y,J.z,b(D,.24,2.58),D()*6.28,D()*6.28,nt,O)}}const U=Yt(28002463),Q=Yt(24552463);for(const Y of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[lt,dt]=pt(u0,Y,1.56),[st,tt]=pt(u0,Y+.026,1.48);T(lt,.364,dt,st,1.018,tt,.016,.009);for(let O=0;O<5;O++){const[nt,it]=pt(u0,Y+b(U,-.145,.114),b(U,1.34,1.56)),ct=b(U,1.23,1.446);T(st,1.018,tt,nt,ct,it,.006,.002);for(let at=0;at<Math.round(31*I);at++){const ft=Math.sqrt(Q());be(d,st+ft*(nt-st),1.018+ft*(ct-1.018),tt+ft*(it-tt),b(Q,.2,2.41),at*2.4,Q()*6,b(Q,.041,.079),Ke(Q,2))}if(O===1||O===4)for(let at=0;at<4;at++)be(m,nt,ct,it,U()*6,at*2.4,U()*6,b(U,.014,.024),new me(.37,.49,.85))}}}if(Et){const D=Yt(24642265),R=Yt(25392464),Z=new Qo(2,2,2,30,7,6).toNonIndexed(),J=Z.getAttribute("position"),K=new rt,ot=new rt,$=O=>.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<J.count;O++){K.fromBufferAttribute(J,O),ot.copy(K).clampScalar(-.62,.62),K.sub(ot).setLength(.38).add(ot);const{x:nt,y:it,z:ct}=K,at=-5.635+1.96*nt,ft=$(at)+.041*Math.sin(8*at+3*ct)+.019*Math.cos(13*at-7*ct),vt=-.013+(.5+.5*it)*(ft+.013),xt=-1.363+.294*ct+.048*Math.sin(4*at+it)+.023*Math.sin(10*at+4*it)-.04*it*it,[bt,Tt]=pt(u0,at,xt);J.setXYZ(O,bt,vt,Tt)}Z.computeVertexNormals(),w.push(Z);const U=new Ms,Q=new rt,Y=new rt,lt=new rt,dt=new rt,st=new Y0;for(let O=0;O<J.count;O+=3){U.setFromAttributeAndIndices(J,O,O+1,O+2).getNormal(Q);const nt=Q.x*u0.cx+Q.z*u0.cz,it=1730*Math.max(.125,nt,.86*Q.y),ct=Math.floor(U.getArea()*it*Math.sqrt(I)+R());for(let at=0;at<ct;at++){if(K.lerpVectors(U.a,U.b,R()).lerp(U.c,1-Math.sqrt(R())),K.y<.128)continue;Y.set(0,1,0),Math.abs(Q.y)>.94&&Y.set(1,0,0),Y.cross(Q).normalize().applyAxisAngle(Q,R()*6.28).addScaledVector(Q,b(R,.29,1.19)).normalize(),lt.crossVectors(Y,Q).normalize().applyAxisAngle(Y,b(R,-.68,.68)),st.makeBasis(lt,Y,dt.crossVectors(lt,Y));const ft=b(R,.056,.092),vt=Ke(R,2).multiplyScalar(b(R,.85,1.57)+.43*Q.y);vt.b*=.81,l.add(st.scale(dt.set(1.18*ft,ft,ft)).setPosition(K),vt)}}const tt=Yt(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[nt,it]=pt(u0,O,-1.402),[ct,at]=pt(u0,O+.023,-1.264),ft=.67*$(O);T(nt,-.012,it,ct,ft,at,.014,.008);for(let vt=0;vt<5;vt++){const xt=O+b(D,-.17,.16),[bt,Tt]=pt(u0,xt,b(D,-1.325,-1.018)),Mt=$(xt)+b(D,.02,.168);T(ct,ft,at,bt,Mt,Tt,.006,.002);for(let wt=0;wt<Math.round(24*I);wt++){const qt=Math.sqrt(tt());be(d,ct+qt*(bt-ct),ft+qt*(Mt-ft),at+qt*(Tt-at),b(tt,.18,2.24),wt*2.4,tt()*6,b(tt,.046,.085),Ke(tt,2).multiplyScalar(b(tt,.91,1.57)))}if(vt===1||vt===4)for(let wt=0;wt<5;wt++)be(m,bt,Mt,Tt,D()*6,wt*2.4,D()*6,b(D,.014,.025),new me(.75,b(D,.059,.153),.034))}}}const Rt=(D,R=P,Z=!1)=>{const J=new Js(D.map(([dt,st,tt])=>{const[O,nt]=pt(ye,dt,st);return new rt(O,tt,nt)})),K=J.getLength(),ot=D.length*(Z?6:3),$=Z?32:10,U=new Mn(J,ot,1,$),Q=U.getAttribute("position"),Y=U.getAttribute("normal"),lt=new rt;for(let dt=0;dt<=ot;dt++){const st=dt/ot;J.getPointAt(st,lt);const tt=J.getUtoTmapping(st,st*K)*(D.length-1),O=Math.min(D.length-2,Math.floor(tt)),nt=Fe.lerp(D[O][3],D[O+1][3],tt-O);for(let it=0;it<=$;it++){const ct=dt*($+1)+it,at=2*Math.PI*it/$,ft=Z?.04*Math.sin(7*at+4*st+.32*Math.sin(18*st))+.022*Math.cos(13*at-5*st)+.013*Math.sin(8*at+61*st):0,vt=nt*(1+.075*Math.sin(6*Math.PI*it/$+3*st)+ft);Q.setXYZ(ct,lt.x+vt*Y.getX(ct),lt.y+vt*Y.getY(ct),lt.z+vt*Y.getZ(ct))}}if(Z){U.computeVertexNormals();for(let dt=0;dt<=ot;dt++){const st=dt*($+1);lt.fromBufferAttribute(Y,st).add(new rt().fromBufferAttribute(Y,st+$)).normalize();for(const tt of[st,st+$])Y.setXYZ(tt,lt.x,lt.y,lt.z)}}return R.push(U),J},Lt=[],Vt=D=>Rt(D.map(([R,Z,J,K])=>{const[ot,$]=ge(ye,je+R,ve+Z);return[ot,$,J,K]}),Lt);Vt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const Xt=[],ne=(D,R,Z,J)=>{const K=new ks(1,1),ot=K.getAttribute("position");for(let $=0;$<ot.count;$++){const U=ot.getX($),Q=ot.getZ($),Y=ot.getY($),lt=J*(1+.08*Math.sin(5*U+3*Q+12*D)+.06*Math.cos(6*Q-4*Y));ot.setXYZ($,je+D+U*lt,Z+Y*lt*1.25,ve+R+Q*lt)}Xt.push(K),w.push(K)};ne(.013,.014,1.83,.175);const re=Yt(23422540);for(let D=0;D<7;D++){const R=D*2.4,Z=Math.sin(R),J=Math.cos(R);D<3&&Vt([[0,.006,.228,.028],[Z*.075,J*.075,.119,.026],[Z*.125,J*.125,.067,.009]]);const K=b(re,1.42,1.68);Vt([[.014,.01,1.01+D*.018,.033],[Z*.148,J*.148,1.18+D*.024,.021],[Z*.32,J*.32,K,.008]]),ne(Z*.302,J*.302,K+.106,.127+.01*Math.cos(3*R))}const te=new ks(1,5).getAttribute("position");for(let D=0;D<te.count;D++){const R=te.getX(D),Z=te.getY(D),J=te.getZ(D),K=.475+.024*Math.sin(10*R+4*J)+.017*Math.cos(13*J-7*Z)+.03*Z;te.setXYZ(D,je+R*K,1.71+Z*K*.91,ve+J*K)}const ue=new Ms,fe=new rt,He=new rt,ke=Math.min(1,Math.sqrt(.5/I)),Kt=new rt,Le=new rt;for(let D=0;D<Math.round(650*I);D++){const R=3*Math.floor(re()*te.count/3);Kt.fromBufferAttribute(te,R).lerp(Le.fromBufferAttribute(te,R+1),re()),Kt.lerp(Le.fromBufferAttribute(te,R+2),1-Math.sqrt(re()));const Z=Math.atan2(Kt.x-je,Kt.z-ve),J=Math.acos(Fe.clamp((Kt.y-1.71)/.48,-1,1)),K=Kt.clone().add(new rt(Kt.x-je,Kt.y-1.71,Kt.z-ve).normalize().multiplyScalar(b(re,.044,.103)));let ot=1/0;for(const $ of Xt){const U=$.getAttribute("position");for(let Q=0;Q<U.count;Q+=3){ue.setFromAttributeAndIndices(U,Q,Q+1,Q+2).closestPointToPoint(K,fe);const Y=fe.distanceToSquared(K);Y<ot&&(ot=Y,He.copy(fe))}}K.sub(He).clampLength(0,.142).add(He),T(He.x,He.y,He.z,K.x,K.y,K.z,.0035,.0016,Lt);for(let $=0;$<4;$++){Le.lerpVectors(He,K,($+1)/4);const U=Ke(re,2).multiplyScalar(b(re,.61,1.44));U.r*=1.38,be(d,Le.x,Le.y,Le.z,J*.4+b(re,-1.02,1.02),Z+b(re,-1.1,1.1),re()*6.28,b(re,.056,.091)*ke,U)}}const Je=Yt(268623);for(const[D,R,Z,J]of[[24.11,1.095,.33,.155],[24.26,1.16,.4,.186],[24.42,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[K,ot]=pt(Me,D,R);T(K,0,ot,K,Z,ot,.018,.008,P),W(K,Z,ot,J,155,1,l,.071,void 0,Je)}const Xe=Yt(268625);for(let D=0;D<12;D++){const[R,Z]=pt(Me,24.83+.2*D,b(Xe,-1.24,-1.19));for(let J=0;J<24;J++){const K=2.4*J+D,ot=b(Xe,-2.39,-1.68),$=Math.sin(K)*Me.cx+Math.cos(K)*Me.cz,U=b(Xe,.39,.53)*(1-.29*Math.max(0,$)),Q=new me(.24,.31,.088).multiplyScalar(b(Xe,.65,1.36));be(Pt,R,.01,Z,ot,K,b(Xe,-.2,.2),U,Q)}}{const D=Yt(2538),R=Yt(2456),Z=Yt(24581),J=Yt(24582),K=(Q,Y,lt)=>{const dt=Q+b(Z,-.026,.026),st=Y?-2.522+b(R,-.01,.01):(Math.abs(dt)<.62?-3.207:-3.155)+b(Z,-.009,.011),[tt,O]=pt(ye,st+.009*dt,dt),nt=Y?b(D,.158,.177):b(D,.135,.235),it=Y?nt*lt:.053+.086*lt;T(tt,0,O,tt,it,O,.012,.006,P);const ct=Y?l:d,at=ct.mats.length,ft=Y?.58:.4,vt=Y?.89:.84;W(tt,nt,O,Y?b(R,.146,.162):.17,Y?91:48,1,ct,.048,void 0,D);const xt=Math.atan2(ye.az,ye.ax);w[w.length-1].translate(-tt,-nt,-O).rotateY(xt).scale(ft,Y?lt*.87:.34,vt).rotateY(-xt).translate(tt,it,O);const bt=[];for(const Mt of[-1,1]){const wt=new rt(tt,it*b(Z,.54,.81),O),qt=Math.min(b(Z,.131,.178),2.48-Mt*dt),Dt=(St,Nt,Ct)=>new rt(tt+St*ye.ax+Mt*Nt*ye.cx,Ct,O+St*ye.az+Mt*Nt*ye.cz),mt=Dt(Y?.058+Mt*.015:Mt*.023,qt*.53,it*b(Z,1.02,1.35)),At=Dt(Y?.046:Mt*.017,qt,it*b(Z,1.14,1.52));for(const St of[new Pl(wt,mt),new Pl(mt,At)]){const{start:Nt,end:Ct}=St;T(Nt.x,Nt.y,Nt.z,Ct.x,Ct.y,Ct.z,Nt===wt?.005:.003,Nt===wt?.003:.0013,P),bt.push(St)}}const Tt=new rt;for(let Mt=at;Mt<ct.mats.length;Mt++){const wt=ct.mats[Mt],qt=Mt-at;qt%9===8?Tt.set(tt,it*b(J,.76,1),O):bt[qt%4].at(b(J,.08,1),Tt),wt.setPosition(Tt);const Dt=Math.min(Y?1.03:1.2,Tt.y/.066);wt.scale(Tt.setScalar(Dt));const mt=Fe.smoothstep(wt.elements[13],it*.65,it*1.28);ct.cols[Mt].multiplyScalar(.57+.82*mt),ct.cols[Mt].r*=1.21+.55*mt}};for(let Q=0;Q<22;Q++){const Y=2.39-Q*.226+b(R,-.016,.016),lt=Fe.smoothstep(Math.abs(Y),.54,1.64);K(Y,!0,b(R,.15,.34)+.42*lt),K(Y,!1,b(R,.28,.62))}const ot=Yt(22032),$=Yt(25381),U=new rt;for(const[Q,Y,lt]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[dt,st]=pt(ye,b(ot,-2.955,-2.84),.36+(Y-.36)*.36),[tt,O]=pt(ye,Q,Y);T(dt,0,st,tt,lt,O,.014,.003,P);for(let nt=0;nt<6;nt++){const it=.38+nt*.101,ct=new rt(dt+(tt-dt)*it,lt*it,st+(O-st)*it),at=b(ot,-.115,.095),ft=(nt%2?-1:1)*b(ot,.085,.19),vt=ct.clone().add(new rt(at*ye.ax+ft*ye.cx,b(ot,.075,.185),at*ye.az+ft*ye.cz));T(ct.x,ct.y,ct.z,vt.x,vt.y,vt.z,.004,.0015,P);for(let xt=0;xt<Math.round(52*I);xt++){U.lerpVectors(ct,vt,b($,.17,1));const bt=Ke($,2).multiplyScalar(b($,.53,1.14));bt.b*=1.29,be(d,U.x,U.y,U.z,b($,.35,2.18),xt*2.4+nt,b($,-.65,.65),b($,.046,.093),bt)}}}}{((J,K,ot,$,U)=>{for(let Q=0;Q<U*I;Q++){const Y=S()*K,dt=(S()<.5?-1:1)*(ot-.03-Math.pow(S(),3)*.4),st=J.ox+J.ax*Y+J.cx*dt,tt=J.oz+J.az*Y+J.cz*dt;S()<.62?be(y,st,$+.006,tt,-Math.PI/2+b(S,-.45,.45),S()*6.3,b(S,-.3,.3),b(S,.04,.065),Wo(S).multiplyScalar(b(S,.85,1.25))):be(k,st,$+.012,tt,-Math.PI/2+b(S,-.6,.6),S()*6.3,b(S,-.6,.6),b(S,.07,.11),new me(b(S,.42,.58),b(S,.28,.38),b(S,.1,.16)))}})(po,cs,L0,y0,64);const R=Yt(60613);((J,K,ot,$,U,Q)=>{for(let Y=0;Y<Q;Y++){const lt=b(R,K,ot),st=(Y%2===0?-1:1)*($-b(R,.28,.8)),tt=Math.round(b(R,7,15));for(let O=0;O<tt;O++){const nt=Math.pow(R(),.7)*b(R,.16,.32),it=R()*Math.PI*2,ct=lt+Math.cos(it)*nt*1.6,at=Math.max(-$+.22,Math.min($-.22,st+Math.sin(it)*nt)),ft=J.ox+J.ax*ct+J.cx*at,vt=J.oz+J.az*ct+J.cz*at;if(R()<.72)be(y,ft,U+.006+O*4e-4,vt,-Math.PI/2+b(R,-.3,.3),R()*6.3,b(R,-.25,.25),b(R,.075,.11),Wo(R).multiplyScalar(b(R,1,1.3)));else{const bt=R()<.5?new me(b(R,.5,.62),b(R,.33,.42),b(R,.1,.15)):new me(b(R,.32,.42),b(R,.2,.26),b(R,.08,.12));be(k,ft,U+.02,vt,-Math.PI/2+b(R,-.7,.7),R()*6.3,b(R,-.9,.9),b(R,.11,.16),bt)}}}})(po,1,cs-.3,L0,y0,3)}const g0=[],ee=()=>{if(!g0.length)return;const D=Yt(31702974),R=new rt,Z=Math.atan2(-De.ax,-De.az);for(let J=0;J<Math.round(1888*I);J++){const[K,ot]=g0[J%g0.length];R.lerpVectors(K,ot,b(D,.06,1));const[$,U]=ge(De,R.x,R.z),Q=Math.min(.79+$,-.18-$,-U-.97),Y=Math.min(b(D,.122,.202),.83*Q),lt=(D()<.21?new me(.117,.17,.072):new me(.057,.094,.053)).multiplyScalar(b(D,.72,1.56)),dt=Z+b(D,-1.3,1.3);Bo.set(b(D,.92,2.97),dt,b(D,-1.06,1.06),"YXZ"),ro.set(Y*b(D,1.46,1.87),Y,Y),d.add(ao.compose(R,Jo.setFromEuler(Bo),ro),lt)}},we=(D,R,Z)=>{const J=D<0,K=Yt(J?2363:2974),ot=Yt(J?29742363:23632974),$=(lt,dt,st)=>{const[tt,O]=pt(De,lt,D*dt);return new rt(tt,st,O)},U=[],Q=(lt,dt,st,tt=0)=>{T(lt.x,lt.y,lt.z,dt.x,dt.y,dt.z,st,st*.72);for(let O=0;O<tt;O++){const nt=lt.clone().lerp(dt,(O+b(K,.27,.99))/tt),[it,ct]=ge(De,nt.x,nt.z),at=it>.301,ft=ct*D<1.048,vt=ct*D+b(K,ft?-.185:-.121,.132),xt=!J&&nt.y<2.64&&!ft?Math.max(1.159,vt):vt,bt=it+b(K,-.087,.104),Tt=at?nt.y-b(K,.05,.151):ft?Math.max(io.gateway.top+.155-.145*(xt/.98)**2,nt.y+b(K,.036,.104)+.065*Math.sin(8*ct)**4):nt.y+b(K,-.108,.143),Mt=$(at?b(K,.32,.383):!J&&xt>1.19?Math.min(bt,-.03):bt,xt,Tt);T(nt.x,nt.y,nt.z,Mt.x,Mt.y,Mt.z,.0034,.0014),U.push([nt,Mt,K()<.4&&Mt.y>2.25])}return dt};if(J){const lt=Q($(-.198,1.74,0),$(-.202,1.81,.52),.043),dt=Q(lt,$(-.216,1.762,.937),.031),st=Q(dt,$(-.213,1.32,1.32),.021),tt=Q(st,$(-.223,1.22,1.87),.013),O=Q(tt,$(-.152,1.31,2.285),.011),nt=Q(dt,$(-.224,1.914,1.56),.022),it=Q(nt,$(-.205,1.745,2.285),.013),ct=Yt(31702363),at=(wt,qt,Dt)=>{const mt=Q(wt,$(b(ct,-.509,-.431),qt,Dt),.011);for(let At=0;At<8;At++){const St=At*2.4+ct(),Nt=$(b(ct,-.611,-.376),Math.max(1.089,qt+b(ct,.184,.342)*Math.cos(St)),Dt+b(ct,.174,.331)*Math.sin(St)),Ct=wt.clone().lerp(mt,b(ct,.71,1));g0.push([Ct,Q(Ct,Nt,.005)])}};at(st,1.41,1.597),at(tt,1.306,1.911),at(O,1.772,2.134),at(it,2.254,2.112),at(nt,1.858,1.711),at(nt,2.276,1.473),at(nt,2.649,1.884),at(dt,2.115,1.034);const ft=Q(lt,$(-.291,2.11,.753),.023),vt=Q(ft,$(-.32,2.387,1.052),.015),xt=Q(vt,$(-.244,2.566,1.665),.011);at(vt,2.37,1.085),at(xt,2.535,1.637),at(it,2.034,1.927),at(st,1.706,1.551),Q(it,$(.05,1.376,2.37),.009,8),Q(it,$(.13,2.153,2.28),.008,7);const bt=Q(O,$(.064,1.128,2.62),.01,6),Tt=Q(bt,$(.241,1.462,2.435),.008,6);Q(Tt,$(.277,1.124,2.205),.006,7),Q(bt,$(-.021,1.345,2.712),.007,5);let Mt=bt;for(const wt of[.932,.745,.556,.367,.178,-.011,-.2]){const qt=io.gateway.top+.08-.145*(wt/.98)**2;Mt=Q(Mt,$(.187+.012*Math.sin(wt*6),wt,qt+.009),.009,3),wt===.745&&Q(Mt,$(.383,.619,2.629),.004,3)}}else{const lt=Q($(-.191,1.43,0),$(-.192,1.356,.72),.023),dt=Q(lt,$(-.193,1.536,1.53),.018),st=Q(dt,$(-.22,1.295,2.231),.013),tt=Q(st,$(.005,1.16,2.555),.011,8);Q(tt,$(.091,1.167,2.353),.008,5),Q(tt,$(.015,1.576,2.68),.009,6);const O=Q(tt,$(.176,.924,2.516),.007,2),nt=Q(O,$(.197,.705,2.567),.006,3);Q(nt,$(.337,.34,2.65),.005,2),Q(st,$(-.122,1.77,2.448),.008,6),Q(st,$(.025,1.181,2.289),.007,6)}const Y=new rt;for(let lt=0;lt<R;lt++){const[dt,st]=U[lt%U.length];Y.lerpVectors(dt,st,b(ot,.195,1));const tt=Ke(ot,lt%5?1:2).multiplyScalar(b(ot,.62,1.28)),[O,nt]=ge(De,Y.x,Y.z),it=Math.abs(nt)<1.106&&O<.329,ct=it?b(ot,.66,1.257):b(ot,.45,2.67);be(d,Y.x,Y.y,Y.z,ct,lt*2.4,b(ot,-.39,.39),b(ot,.059,it?.105:.128),tt)}for(let lt=0;lt<Z;lt++){const[dt,st,tt]=U[lt%U.length],O=tt&&ot()<(J?.67:.48);Y.lerpVectors(dt,st,b(ot,O?.78:.68,1));const nt=O?new me(b(ot,.26,.55),b(ot,.012,.04),b(ot,.17,.38)):Ke(ot,1).multiplyScalar(b(ot,.44,1));be(g,Y.x,Y.y,Y.z,ot()*6,ot()*6,ot()*6,b(ot,.021,O?.043:.05),nt)}},Ee=[];for(const D of o.climbers){const R=D.q[0]-D.p[0],Z=D.q[1]-D.p[1],J=Math.hypot(R,Z);if(J<1)continue;const K=R/J,ot=Z/J,[$,U]=xs(...D.p),Q=$>29&&$<29.6&&U<-1.7&&U>-2.1,Y=D.p[0]===-184.28&&D.p[1]===9.32&&D.q[0]===-187.71&&D.q[1]===11.38;if(D.shadeHost){const at=mo.climbers.find(At=>At.id==="np-bougainvillea-3"),[ft,vt]=at.at,xt=(At,St,Nt)=>new rt(ft+K*At+D.n[0]*Nt,St,vt+ot*At+D.n[1]*Nt),bt=(At,St,Nt)=>T(At.x,At.y,At.z,St.x,St.y,St.z,Nt,.8*Nt),Tt=Yt(42205),Mt=Yt(42204);let wt=xt(0,Yn-.05,.08);const qt=xt(-.04,1.04,.41);bt(wt,qt,.039),wt=qt;const Dt=at.from,mt=19;for(let At=0;At<=mt;At++){const St=At/mt,Nt=Dt+St*(at.height-Dt-.19),Ct=xt(.102*Math.sin(9*St),Nt,.425+.028*Math.sin(19*St));bt(wt,Ct,.037-.027*St),wt=Ct;for(const Ht of[-1,1]){const ce=Fe.smoothstep(Nt,3.69,4.15),le=Ht<0?.52:.58,qe=Fe.lerp(le,at.spread*.5-.11,ce),Be=b(Tt,-.12,.18),Ye=xt(Ht*b(Tt,.04,qe*.57),Nt+Be,.49);bt(Ct,Ye,.012);const Pe=Nt>3.7?.63:.23;for(let Ce=0;Ce<7;Ce++){const e0=Math.min(.14+ce*.15,at.height-Nt-.03),l0=xt(Ht*b(Tt,.02,qe),Nt+b(Tt,-.21,e0),b(Tt,.49,.8));bt(Ye,l0,.005);const a0=Tt()<Pe;for(let h0=0;h0<Math.ceil(14*I);h0++){const v0=h0%4===0?Ct.clone().lerp(Ye,Mt()):Ye.clone().lerp(l0,Mt());be(d,v0.x,v0.y,v0.z,Mt()*6,h0*2.4,Mt()*6,b(Mt,.082,.152),Ke(Mt,1)),a0&&h0%2===0&&(v0.lerp(l0,b(Mt,.72,.97)),be(g,v0.x,v0.y,v0.z,Mt()*6,h0*2.4,Mt()*6,b(Mt,.041,.069),Wo(Mt)))}}}}}const lt=D.shadeHost||Y||$>8&&$<26.1&&Math.abs(U)<2.3||Q||D.hidden||J2(D.p,D.q)||qh(D.p,D.q)==="traced"?Qt():void 0,[dt,st]=ge(ye,...D.p),tt=Math.hypot(dt+3.384,st-2.459)<.05&&Math.abs(J-17.1)<.05&&Math.abs(D.top-1.95)<.01,[O,nt]=ge(wo,...D.p),it=Math.abs(O-1.205)<.02&&Math.abs(nt+1.261)<.02,ct=Math.max(1,Math.floor(J/3.2));for(let at=0;at<ct;at++){if(a()>.8&&D.base===void 0)continue;const ft=(at+.5)*(J/ct)+(D.base===void 0?b(a,-.6,.6):0),vt=D.base===void 0?b(a,1.4,2.6):J,xt=D.p[0]+K*(D.stemAt??ft)+D.n[0]*.12,bt=D.p[1]+ot*(D.stemAt??ft)+D.n[1]*.12;if(n(xt,bt,.05))continue;const Tt=tt&&at===0?Qt():void 0,Mt=D.top===2.42&&D.base===1.65&&Math.abs(ge(De,...D.p)[0]-.16)<.001,wt=d.mats.length,qt=g.mats.length,Dt=Mt?ts([M,d.mats,d.cols,g.mats,g.cols]):void 0,mt=0;T(xt-D.n[0]*.06,mt,bt-D.n[1]*.06,xt-D.n[0]*.04,D.top*.7,bt-D.n[1]*.04,.045,.028);for(let St=0;St<2;St++){const Nt=b(a,-.5,.5);a(),T(xt-D.n[0]*.04,D.top*.45,bt-D.n[1]*.04,xt+K*Nt-D.n[0]*.03,D.top-b(a,.3,.6),bt+ot*Nt-D.n[1]*.03,.018,.01)}const At=Math.round(vt*62*I);for(let St=0;St<At;St++){const Nt=b(a,-.5,.5)*vt,Ct=Math.pow(a(),.7),Ht=D.top+.2-Ct*(D.base===void 0?Math.min(2.4,D.top*.85):D.top-D.base)*(.55+.45*Math.cos(Nt*1.4));if(Ht<.25)continue;const ce=.08+b(a,0,.3)*(1-Ct*.6)+(Ht>D.top-.25?b(a,-.35,.05):0),le=b(a,.14,.26),qe=a(),Be=Math.round(b(a,14,26)),Ye=Wo(a);qe<.25&&Ye.setRGB(b(a,.42,.55),b(a,.01,.03),b(a,.08,.14));for(let Pe=0;Pe<Be+14;Pe++){const Ce=b(a,-1,1)*le,e0=b(a,-1,.6)*le,l0=b(a,-.4,1)*le,a0=D.p[0]+K*(ft+Nt+Ce)+D.n[0]*(ce+l0),h0=Ht+e0,v0=D.p[1]+ot*(ft+Nt+Ce)+D.n[1]*(ce+l0);if(h0<.15||n(a0,v0,-.05)&&h0<2)continue;const j0=it&&ge(wo,a0,v0)[0]<1.99?ts([d.mats,d.cols,g.mats,g.cols]):void 0;if(Pe<Be){const lo=Ye.clone().multiplyScalar(b(a,.8,1.15));be(g,a0,h0,v0,a()*6,a()*6,a()*6,b(a,.045,.07),lo)}else be(d,a0,h0,v0,a()*6,a()*6,a()*6,b(a,.08,.12),Ke(a,1));j0==null||j0()}}if(Dt){const St=d.mats.length-wt,Nt=g.mats.length-qt;Dt(),we(Math.sign(ge(De,...D.p)[1]),St,Nt)}for(const St of[1.2,2,2.8]){if(D.base!==void 0||St>D.top-.15||St<mt+.3)continue;const Nt=D.p[0]+K*ft+D.n[0]*.035,Ct=D.p[1]+ot*ft+D.n[1]*.035,[Ht,ce]=ge(Me,Nt,Ct),le=Math.abs(K*Me.ax+ot*Me.az)*(vt/2+.2);ce>1.5&&ce<2.6&&Ht+le>26.8&&Ht-le<31.1||u.obox(Nt,Ct,K,ot,vt+.4,.008,St-.004,St+.004)}Tt==null||Tt(),_.push({x:xt,z:bt,kind:"cicada"})}if(tt){const at=Yt(2203),ft=Yt(22033),vt=Math.atan2(D.n[0],D.n[1]),xt=(bt,Tt,Mt,wt=!1)=>{const qt=Rt(bt.map(([mt,At],St)=>{const[Nt,Ct]=ge(ye,D.p[0]+K*mt+D.n[0]*.094,D.p[1]+ot*mt+D.n[1]*.094);return[Nt,Ct,At,Tt*.79**St]})),Dt=bt[0][0]>2.5;for(let mt=Mt;mt<bt.length;mt++)for(let At=0;At<4;At++){const St=qt.getPoint((mt-1+(At+.85)/4)/(bt.length-1)),Nt=(At%2?-1:1)*b(ft,.041,.133),Ct=b(ft,.014,.06),Ht=St.clone().add(new rt(K*Nt+D.n[0]*Ct,b(ft,-.17,.08),ot*Nt+D.n[1]*Ct));T(St.x,St.y,St.z,Ht.x,Ht.y,Ht.z,.005,.0018,P);for(let ce=0;ce<Math.round(17*I);ce++){const{x:le,y:qe,z:Be}=St.clone().lerp(Ht,at());wt&&ce%5===0&&be(g,le,qe,Be,at()*6,at()*6,at()*6,.051,Wo(at));const Ye=ce%3?2.68:.42;be(d,le,qe,Be,Ye+b(at,-.24,.24),vt+b(at,-.42,.42),b(at,-1.18,1.18),b(at,.094,Dt?.188:.158),Ke(at,1).multiplyScalar(b(at,.21,Dt?.57:.76)))}}};xt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),xt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),xt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),xt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),xt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),xt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),xt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),xt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),xt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),xt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),xt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),xt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(lt==null||lt(),Y)for(const at of[1,-1]){const ft=at<0,vt=ft?"np-bougainvillea-1":"np-bougainvillea-2",xt=mo.climbers.find(St=>St.id===vt),[bt,Tt]=xt.at,Mt=Yt(dn(vt)),wt=Yt(dn(vt+"-leaves")),qt=(St,Nt,Ct)=>new rt(bt+K*at*St+D.n[0]*Ct,Nt,Tt+ot*at*St+D.n[1]*Ct),Dt=(St,Nt,Ct)=>T(St.x,St.y,St.z,Nt.x,Nt.y,Nt.z,Ct,.78*Ct);let mt=qt(0,Po-.04,.108);const At=22;for(let St=0;St<At;St++){const Nt=.58+(xt.height-.72)*St/(At-1);if(Nt<Po+.32)continue;const Ct=Nt>2.67&&Nt<3.98,Ht=Ct?(ft?.024:-.114)+.018*Math.sin(St*1.44):.095+.05*Math.sin(St*.81),ce=qt(Ht,Nt,.12+.02*Math.cos(St));if(Dt(mt,ce,.038-.025*St/At),mt=ce,Ct){Ee.push({joint:ce,side:at,node:qt});continue}const le=Nt>3.98,qe=le?ft?.98:.85:.52,Be=qt(b(Mt,.08,qe*.67),Nt+.05,le?.35:.28);Dt(ce,Be,.011);const Ye=Nt>(ft?3.9:3.1)||Nt>1.7&&Mt()<.19;for(let Pe=0;Pe<(le?28:14);Pe++){const Ce=qt(b(Mt,.03,qe),Nt+b(Mt,-.17,le?.23:.14),le?b(Mt,.46,.82):b(Mt,.32,.67));Dt(Be,Ce,.004);for(let e0=0;e0<Math.ceil(10*I);e0++){const l0=Be.clone().lerp(Ce,wt());if(be(d,l0.x,l0.y,l0.z,wt()*6,wt()*6,wt()*6,b(wt,.075,.124),Ke(wt,1)),Ye&&e0%2===0){const a0=Be.clone().lerp(Ce,b(wt,.72,1));be(g,a0.x,a0.y,a0.z,wt()*6,wt()*6,wt()*6,b(wt,.044,.061),Wo(wt))}}}}}}const Se=(D,R,Z,J,K)=>{const ot=D===-168.46&&R===11.7&&!Xr(D,R);if(!ot&&n(D,R,.3))return;const $=Yt(Math.round(D*1009+R*1709)),U=Yt(Math.round(R*1777+D*379)),Q=new rt(D+b($,-.14,.14),Z*.49,R+b($,-.14,.14)),Y=D===-193.2&&R===20.6?Po-.04:ot?-.02:0;T(D,Y,R,Q.x,Q.y,Q.z,.16,.11);const lt=K?6:5;for(let dt=0;dt<=lt;dt++){const st=dt*2*Math.PI/lt+b($,-.25,.25),tt=dt===lt?0:J*b($,.36,.52),O=new rt(D+Math.cos(st)*tt,Z*(dt===lt?.87:b($,.65,.78)),R+Math.sin(st)*tt);ot&&(O.y=4.56+.42*(O.y-4.56)),T(Q.x,Q.y,Q.z,O.x,O.y,O.z,.084,.043);for(let nt=0;nt<6;nt++){const it=st+nt*2.4,ct=J*b($,.11,.27),at=O.clone().add(new rt(ct*Math.cos(it),J*b($,-.025,.21),ct*Math.sin(it)));T(O.x,O.y,O.z,at.x,at.y,at.z,.034,.012);const ft=J*b($,.14,.21);q(at.x,at.y,at.z,ft*(ot?.68:.82),ot?.71:.84);for(let vt=0;vt<18;vt++){const xt=vt*2.4+it,bt=(vt+.5)/9-1,Tt=Math.sqrt(1-bt*bt),Mt=new rt(Math.cos(xt)*Tt,bt*.84,Math.sin(xt)*Tt).multiplyScalar(ft),wt=at.clone().addScaledVector(Mt,.53),qt=at.clone().add(Mt);ot&&(qt.y-=.19*Tt*Tt),T(at.x,at.y,at.z,qt.x,qt.y,qt.z,.011,.004);for(let Dt=0;Dt<Math.ceil(6+6*I);Dt++){const mt=qt.clone().lerp(wt,U()*.42);be(d,mt.x,mt.y,mt.z,b(U,.55,2.25),Math.PI/2-xt+b(U,-1.35,1.35),b(U,-.75,.75),b(U,.1,.18),ot?Ke(U,2).multiplyScalar(1.28):Ke(U,nt%3===0?2:0))}}}}j.push({x:D,z:R,r:.3}),_.push({x:D,z:R,kind:"cicada"})},We=(D,R,Z,J,K)=>{const ot=Yt(Math.round(D*1009+R*1709)),$=Yt(Math.round(R*1777+D*379)),U=(tt,O,nt,it)=>T(tt.x,tt.y,tt.z,O.x,O.y,O.z,nt,it,P),Q=new rt(D,0,R),Y=new rt(D+K[0],Z*.4,R+K[1]),lt=Q.clone().lerp(Y,.5).add(new rt(-K[0]*.12,0,-K[1]*.12));U(Q,lt,.17,.145),U(lt,Y,.145,.125);const dt=(tt,O,nt,it,ct)=>{const at=Ke($,ct?0:2).multiplyScalar(1.4);be(v,tt.x,tt.y,tt.z,nt,O,b($,-.45,.45),it*b($,.85,1.25),at)},st=7;for(let tt=0;tt<st;tt++){const O=tt===st-1,nt=tt*2*Math.PI/(st-1)+b(ot,-.25,.25),it=(ft,vt,xt=nt)=>new rt(Y.x+Math.cos(xt)*ft*J,vt*Z,Y.z+Math.sin(xt)*ft*J),ct=it(O?.05:.2,b(ot,.56,.61)),at=it(O?.1:b(ot,.42,.5),b(ot,.72,.8));U(Y,ct,.082,.056),U(ct,at,.056,.032);for(let ft=0;ft<7;ft++){const vt=nt+(O?ft*.9:(ft-3)*.23)+b(ot,-.1,.1),xt=O?b(ot,.12,.4):ft%2?b(ot,.52,.72):b(ot,.74,.93),bt=it(xt,.97-.4*xt*xt+b(ot,-.07,.06),vt),Tt=ct.clone().lerp(at,b(ot,.45,1)),Mt=Tt.clone().lerp(bt,.55).add(new rt(0,.05*Z,0));U(Tt,Mt,.024,.015),U(Mt,bt,.015,.006);const wt=Math.ceil(10+8*I);for(let qt=0;qt<wt;qt++){const Dt=Math.sqrt((qt+.5)/wt),mt=Dt<.5?Tt.clone().lerp(Mt,Dt*2):Mt.clone().lerp(bt,Dt*2-1);dt(mt,-Math.PI/2-vt+b($,-1.5,1.5)*(1.25-.6*Dt),b($,-.55,.3)-.4*Dt,1.55,qt%3===0)}}}j.push({x:D,z:R,r:.3}),_.push({x:D,z:R,kind:"cicada"})},_e=(D,R,Z)=>{const J=D+b(a,-.4,.4),K=R+b(a,-.4,.4);T(D,0,R,J,Z,K,.26,.2,A),T(J,Z-.6,K,J,Z+.15,K,.3,.34,A);const ot=26;for(let $=0;$<ot;$++){const U=$%3===0,Q=U?b(a,.35,.75):b(a,-.45,.1),Y=$*2.399+a()*.25;be(c,J,Z+(U?.12:0),K,Q,Y,b(a,-.15,.15),(U?.75:1)*b(a,.9,1.15),Ke(a,2))}j.push({x:D,z:R,r:.35})},Te=(D,R,Z)=>{T(D,0,R,D,Z*.3,R,.12,.1);const J=new Lo(.06,.5,Z-.7,10,6),K=J.getAttribute("position");for(let $=0;$<K.count;$++){const U=K.getY($)/(Z-.7)+.5,Q=Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*.5+.04,Y=Math.atan2(K.getZ($),K.getX($)),lt=Q*(.9+.15*Math.sin(Y*5+U*9));K.setXYZ($,Math.cos(Y)*lt,K.getY($),Math.sin(Y)*lt)}J.computeVertexNormals(),J.translate(D,.7+(Z-.7)/2,R),w.push(J);const ot=Math.round(1700*I);for(let $=0;$<ot;$++){const U=a(),Q=.6+U*(Z-.6),Y=.55*Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,lt=a()*Math.PI*2;be(l,D+Math.cos(lt)*Y,Q,R+Math.sin(lt)*Y,b(a,-1.2,0),lt+Math.PI/2,b(a,-.5,.5),b(a,.13,.18),Ke(a,1))}},[gt,Bt]=pt(ye,-2.93,-.24);if(!n(gt,Bt,.3)){const D=Yt(22031),R=Y=>{const lt=Rt(Y),dt=P[P.length-1],{radialSegments:st,tubularSegments:tt}=dt.parameters,O=dt.getAttribute("position"),nt=O.count-st-1,it=new uo,ct=[];for(let at=1;at<st-1;at++)ct.push(0,at+1,at);return it.setFromPoints(Array.from({length:st},(at,ft)=>new rt().fromBufferAttribute(O,nt+ft))),it.setIndex(ct),it.computeVertexNormals(),P.push(it),{limb:lt,steps:tt,tube:dt}},{tube:Z}=R([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),J=Z.getAttribute("position"),K=Z.getAttribute("normal"),ot=Z.getAttribute("uv");for(let Y=0;Y<J.count;Y++){const lt=J.getY(Y),dt=K.getX(Y),st=K.getZ(Y),tt=dt*ye.cx+st*ye.cz,O=dt*ye.ax+st*ye.az;if(ot.setXY(Y,-2+.112*O,.112*tt),lt<=.01||lt>=1.95)continue;const nt=(at,ft)=>1-Fe.smoothstep(Math.abs(lt-at),0,ft),it=.025*nt(.68,.66)-.017*nt(1.42,.49),ct=.021*nt(.11,.21)+.009*nt(.79,.17)+(.009+.021*Math.max(0,O+.35*tt))*nt(1.26,.24)+.012*nt(1.8,.15);J.setXYZ(Y,J.getX(Y)+dt*ct+ye.cx*it,lt,J.getZ(Y)+st*ct+ye.cz*it)}R([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),R([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),R([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),R([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const $=Yt(22034),U=new rt,Q=(Y,lt,dt)=>{const{limb:st,steps:tt}=R([Y,lt,dt]),O=[];for(let it=0;it<11;it++){const ct=st.getPointAt(1-Math.floor((10-it)/2)/tt),at=it*2.4+D(),ft=b(D,.083,.235),vt=ct.clone().add(new rt(ft*Math.sin(at),b(D,-.08,.2),ft*Math.cos(at)));T(ct.x,ct.y,ct.z,vt.x,vt.y,vt.z,.009,.003,P),O.push([ct,vt])}const nt=Math.round(162*I)+Math.round(59*I);for(let it=0;it<nt;it++){const[ct,at]=O[it%O.length];U.lerpVectors(ct,at,b($,.56,1));const ft=Math.atan2(at.x-ct.x,at.z-ct.z)+2.4*Math.floor(it/O.length),vt=Fe.smoothstep(U.y,2.58,3.32),xt=Ke($,1).multiplyScalar(b($,.24,.55)+.19*vt);xt.r*=1.1,xt.b*=1.94,be(d,U.x,U.y,U.z,b($,.9,2.67),ft,b($,-.72,.72),b($,.13,.222),xt)}};Q([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),Q([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),Q([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),Q([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),Q([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),Q([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),Q([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),Q([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),Q([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),Q([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}Se(-149.3,37,4.6,2.6,!0),Se(-147.2,42.8,4.2,2.4,!0),Se(-168.46,11.7,6,3.4,!1),Se(-163,15.9,5.2,3,!1);{const Z=25*Math.PI/180,J=($,U,Q)=>new rt(-175.35+$*Math.cos(Z)+Q*Math.sin(Z),Yn+U,7-$*Math.sin(Z)+Q*Math.cos(Z)),K=($,U=!1)=>{const Q=$.map(([xt,bt,Tt])=>J(xt,bt,Tt)),Y=Q.length-1,lt=24,dt=[],st=[],tt=new rt,O=new rt(0,1,0),nt=(xt,bt,Tt,Mt,wt=!1)=>{const qt=new rt(1,0,0).cross(bt).normalize(),Dt=bt.clone().cross(qt),mt=dt.length;for(let At=0;At<lt;At++){const St=2*Math.PI*At/lt,Nt=St+.24*Mt+.09*Math.sin(3*Mt);tt.copy(Dt).multiplyScalar(Math.cos(St)).addScaledVector(qt,Math.sin(St));const Ct=Math.pow(.5+.5*Math.cos(7*Nt+Math.sin(3*St)),4),Ht=Math.hypot(2.65*Math.sin(.5*(St-1.25-.42*Math.sin(Mt))),4.3*(Mt-Y*.62)),ce=.16*(1-Fe.smoothstep(Ht,.05,.59)),le=.037*Math.sin(3*Nt)+.023*Math.sin(5*Nt+.8),qe=U?(1-Fe.smoothstep(Mt,.12,.97))*(.14+.105*Math.cos(5*Nt)):0,Be=U?0:Fe.smoothstep(Mt,Y-.95,Y-.1)*(1-Fe.smoothstep(Mt,Y+.22,Y+.75))*(.36+.115*Math.sin(4*St+Q[Y].x)+.08*Math.cos(7*Nt))*Math.max(0,1+Math.min(0,tt.z)*3),Ye=Tt*((wt?1:.935+le-.128*Ct-ce)+qe+Be);if(dt.push(xt.clone().addScaledVector(tt,Ye)),!mt)continue;const Pe=mt+At,Ce=mt+(At+1)%lt;st.push(Pe-lt,Pe,Ce,Pe-lt,Ce,Ce-lt)}};for(let xt=0;xt<=Y*6;xt++){const bt=xt/6,Tt=Math.min(Y-1,Math.floor(bt)),Mt=Q[Tt].clone().lerp(Q[Tt+1],bt-Tt),wt=Q[Tt+1].clone().sub(Q[Tt]).normalize();xt===Y*6?wt.copy(O):Tt>0&&xt%6===0&&wt.add(Q[Tt].clone().sub(Q[Tt-1]).normalize()).normalize();const qt=Fe.lerp($[Tt][3],$[Tt+1][3],bt-Tt);nt(Mt,wt,qt,bt)}const it=Q[Y],ct=$[Y][3],at=(xt,bt)=>nt(it.clone().addScaledVector(O,xt*ct),O,bt*ct,Y+xt,!0);U?(at(.45,.835),at(.86,.49)):(at(.38,.9),at(.7,.71),at(.77,.59),at(.69,.49));const ft=new uo().setFromPoints(dt);ft.setIndex(st),ft.computeVertexNormals(),M.push(ft);const vt=(xt,bt)=>{const Tt=new uo().setFromPoints(xt),Mt=[];for(let wt=1;wt<lt-1;wt++)Mt.push(0,bt?wt:wt+1,bt?wt+1:wt);return Tt.setIndex(Mt),Tt.computeVertexNormals(),Tt};if(M.push(vt(dt.slice(0,lt),!0)),(U?M:Lt).push(vt(dt.slice(-lt),!1)),!U&&ct>.12){const xt=it.x<-175.35,bt=new rt(xt?-.62:.37,xt?.04:.21,1).normalize(),Tt=it.clone().lerp(Q[Y-1],xt?.28:.13),Mt=Tt.clone().addScaledVector(bt,1.59*ct),wt=Mt.clone().addScaledVector(bt,.13*ct);T(Tt.x,Tt.y,Tt.z,Mt.x,Mt.y,Mt.z,.86*ct,.61*ct),T(Mt.x,Mt.y,Mt.z,wt.x,wt.y,wt.z,.61*ct,.44*ct);const qt=new Sl(.53*ct,14);qt.applyQuaternion(new _s().setFromUnitVectors(new rt(0,0,1),bt));const Dt=Mt.clone().addScaledVector(bt,.09*ct);Lt.push(qt.translate(Dt.x,Dt.y,Dt.z))}};K([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),K([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),K([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),K([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),K([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const ot=Yt(122205);for(const[$,U,Q,Y]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const lt=J($,U,Q);for(let dt=0;dt<16;dt++){const st=dt*2.4;be(d,lt.x+Y*.68*Math.cos(st),lt.y+Y*.68,lt.z+Y*.68*Math.sin(st),b(ot,.2,1.4),st,0,b(ot,.07,.14),Ke(ot,2))}}j.push({x:-175.35,z:7,r:.3}),_.push({x:-175.35,z:7,kind:"cicada"})}Se(-158.37,62.56,4,2.2,!0),Se(-139,47,5,3,!1),Se(-166.5,79.7,4.2,2.4,!0);const Jt=Qt();_e(-188.4,75.6,9),Jt();for(const[D,R,Z]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])_e(D,R,Z);const de=Qt();_e(-190,12,10),Te(-187.5,22,9),Te(-187,18,8.5),de(),Se(-193.2,20.6,5.7,3.6,!1);for(const[D,R,Z]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Te(D,R,Z);const Re=(D,R,Z)=>{for(let K=0;K<34;K++){const ot=K/34,$=.15+ot*1.15,U=new me(b(a,.1,.14),b(a,.2,.25),b(a,.15,.19));be(f,D,.04,R,-$,K*2.399+a()*.2,0,Z*(1.05-ot*.45)*b(a,.9,1.1),U)}j.push({x:D,z:R,r:.35*Z+.2})},i0=new uo;{const D=[],R=[],Z=[],J=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],K=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const ot of[-1,1]){let $=-1;for(let U=0;U<J.length;U++){const Q=J[U],Y=ot<0?U===4||U===8:U===6||U===9;for(const lt of Y?[-1,1]:[0]){const dt=D.length/3;for(const st of[0,.48,1]){const tt=ot*st,O=tt*K[U],nt=Q*(1-Q),it=Q+nt*st*.18+lt*st*st*.014,ct=.39*Q*Q*Q+nt*(.23*st*st+.07*tt*Math.sin(19*Q))+.014*lt*st*st+.007*(1-st)*Q;D.push(O,it,ct),R.push(2.5+.5*tt,Q)}if($>=0&&lt!==1)for(let st=0;st<2;st++){const tt=$+st,O=dt+st;ot>0?Z.push(tt,tt+1,O,O,tt+1,O+1):Z.push(tt,O,tt+1,O,O+1,tt+1)}$=dt}}}i0.setAttribute("position",new G0(D,3)),i0.setAttribute("uv",new G0(R,2)),i0.setIndex(Z),i0.computeVertexNormals(),i0.computeBoundingSphere(),i0.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const x0=new to(i0,t.leaves),Ze=[],Ve=(D,R,Z=1,J=!1)=>{J&&Ze.push([D,R]);for(let K=0;K<12;K++){const ot=a()*6.3,$=b(a,.1,.6);if(J){const U=b(a,-.3,.3),Q=b(a,.5,.75)*Z,Y=Ke(a,0),lt=K/11,dt=.29*$+.42*lt,st=(.73-.45*lt+.19*U)*Z*(D===-178.87?1:.77),tt=Math.sin(dt)*st,O=D+Math.sin(ot)*tt,nt=Math.cos(dt)*st,it=R+Math.cos(ot)*tt;if(T(D,0,R,O,nt,it,.012*Z,.005*Z),be(f,D,.01,R,dt+.11,ot,0,st*.75,Y.clone().lerp(new me(.18,.13,.045),lt).multiplyScalar(.68)),K===7||K===10)continue;Bo.set(dt+.65*lt*lt,ot+1.5*U,U,"YXZ"),ro.set(.49+.16*lt,.69-.33*lt,.19+.58*lt).multiplyScalar(Q);const ct=new me(.37,.43,.23).lerp(new me(.51,.45,.16),lt);x0.add(ao.compose(Eo.set(O,nt,it),Jo.setFromEuler(Bo),ro),Y.lerp(ct,.81).multiplyScalar(.87+U));continue}T(D,0,R,D+Math.sin(ot)*Math.sin($)*.5*Z,Math.cos($)*.5*Z,R+Math.cos(ot)*Math.sin($)*.5*Z,.012*Z,.01*Z),be(f,D+Math.sin(ot)*Math.sin($)*.5*Z,Math.cos($)*.5*Z,R+Math.cos(ot)*Math.sin($)*.5*Z,-$-.2,ot,b(a,-.3,.3),b(a,.5,.75)*Z,Ke(a,0))}for(let K=0;K<4;K++){const ot=D+b(a,-.25,.25),$=b(a,.85,1.1)*Z,U=R+b(a,-.25,.25);T(D,0,R,ot,$,U,.009*Z,.005*Z),be(m,ot,$,U,0,a()*6,1.4,.06,new me(.8,.28,.03))}j.push({x:D,z:R,r:.4})},ze=Qt();_e(-169.9,11.6,5.4),ze();const Qe=Qt();_e(-169.7,28.4,4.3),Qe(),Ve(-178.87,26.5,2.4,!0),Ve(-178.15,26.19,2.1,!0);const p0=Qt();Ve(-172.2,28.4),p0(),Re(-178,28.1,.75);const m0=Qt();Re(-183.1,12.5,.9),m0(),Re(-169.4,12.2,.7);const b0=(D,R,Z,J,K,ot,$=0,U=0)=>{const Q=Math.hypot(Z-D,J-R),Y=(Z-D)/Q,lt=(J-R)/Q,dt=new Qo(Q-$,K-.08,ot-.1);if(U>0){const tt=dt.getAttribute("position");for(let O=0;O<tt.count;O++)tt.getX(O)<0&&tt.setX(O,tt.getX(O)+U)}dt.rotateY(-Math.atan2(lt,Y)),dt.translate((D+Z-$*Y)/2,(K-.08)/2,(R+J-$*lt)/2),w.push(dt);const st=Math.round(Q*ot*260*I);for(let tt=0;tt<st;tt++){const O=b(a,0,Q-$),nt=a();let it=b(a,-.5,.5)*ot,ct=b(a,.05,K);nt<.4?ct=K+b(a,-.04,.02):it=(nt<.7?-.5:.5)*ot+b(a,-.03,.03);const at=O<U?ts([l.mats,l.cols]):void 0;be(l,D+Y*O-lt*it,ct,R+lt*O+Y*it,b(a,-1.5,1.5),a()*6.3,b(a,-1,1),.07*b(a,.8,1.2),Ke(a,1)),at==null||at()}for(let tt=.3;tt<Q-$;tt+=.6)j.push({x:D+Y*tt,z:R+lt*tt,r:ot*.5+.05})};for(const[D,R,Z]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const J=D<=.2?Qt(!0):void 0,K=D===3.1?4.75-D:0;b0(...pt(u0,D,1.23),...pt(u0,R,1.23),Z,.59,0,K);for(let ot=D+.28;ot<R;ot+=.47){const[$,U]=pt(u0,ot,1.11),Q=ot<D+K?Qt(!0):void 0;W($,Z-.1,U,.24,95,0,d,.072,{col:()=>new me(.36,.45,.84),frac:.24,sc:m,size:.043}),Q==null||Q()}J==null||J()}{const D=Yt(22862540),R=new Qo(2,2,2,27,9,6).toNonIndexed(),Z=R.getAttribute("position");for(let vt=0;vt<Z.count;vt++){const xt=Z.getX(vt),bt=Z.getY(vt),Tt=Z.getZ(vt),Mt=Fe.smoothstep(bt,.35,1),wt=1-Fe.smoothstep(xt,-1,-.74),qt=1.63+1.49*xt+wt*(.093*Tt*Tt+.06*Mt),Dt=Fe.smoothstep(qt,2.02,3.1),mt=1.29-.15*wt+.044*Math.sin(qt*5+Tt)+.024*Math.cos(13*qt-Tt)-.047*Tt*Tt,At=Fe.lerp(mt,1.46,Dt),St=bt===-1?-.01:.24+(At-.24)*(.5+.5*bt),Nt=Fe.clamp(.235+.2*qt,.425,.835),Ct=1-Fe.smoothstep(St-Nt,.03,.35),Ht=1.284+Tt*(.235-.042*Mt-.046*wt)+.013*Math.sin(9*qt+bt),ce=Fe.lerp(Ht,1.23+.245*Tt,Dt),le=Fe.lerp(ce,.984+.009*Math.sin(13*qt),Ct*Math.max(0,-Tt)),[qe,Be]=pt(u0,qt,le);Z.setXYZ(vt,qe,St,Be)}R.computeVertexNormals(),w.push(R);const J=new rt,K=new rt,ot=new rt,$=new rt,U=new rt,Q=new rt,Y=new rt,lt=new Y0,dt=new rt,st=new rt,tt=Yt(25402286),O=Yt(22862541),nt=new Ms(J,K,ot);for(let vt=0;vt<Z.count;vt+=3){J.fromBufferAttribute(Z,vt),K.fromBufferAttribute(Z,vt+1),ot.fromBufferAttribute(Z,vt+2),nt.getNormal($);const xt=-$.x*u0.cx-$.z*u0.cz,bt=-$.x*u0.ax-$.z*u0.az,Tt=Math.max(.08,xt,bt*1.52,$.y*.55),Mt=Math.floor(685*Math.sqrt(I)*nt.getArea()*Tt+D());for(let wt=0;wt<Mt;wt++){Y.lerpVectors(J,K,D()).lerp(ot,1-Math.sqrt(D()));const[qt,Dt]=ge(u0,Y.x,Y.z);if(Y.y<Math.min(.87,Math.max(.45,.26+.2*qt)))continue;Q.set(0,1,0),Math.abs($.y)>.94&&Q.set(1,0,0),Q.cross($).normalize().applyAxisAngle($,tt()*Math.PI);const mt=Fe.smoothstep(Y.y,.58,1.37),At=Fe.smoothstep(qt,2.16,3.1),St=Fe.smoothstep(qt,.31,2.95)*(.36+.64*mt),Nt=Ke(tt,tt()<.26+.55*St?2:1).multiplyScalar((b(tt,.86,1.51)+.28*mt)*(1+.19*St));Nt.r*=1+.28*mt+.21*St,Nt.b*=1-.14*mt-.17*St;for(const Ct of[-1,1]){U.copy(Q).multiplyScalar(Ct).addScaledVector($,b(tt,.27,.83)),U.y+=b(tt,-.21,.16)+.25*mt,U.normalize(),dt.crossVectors(U,$).normalize().applyAxisAngle(U,b(tt,-.62,.62)),lt.makeBasis(dt,U,st.crossVectors(dt,U));const Ht=.89*(Dt-.921);lt.scale(st.setScalar(Math.min(Ht,b(tt,.049-.01*At,.09-.025*At)))).setPosition(Y),l.add(lt,Nt.clone().multiplyScalar(b(tt,.79,1.18)))}if(Y.y>1.01&&Dt<1.26&&O()<.031){const Ct=new me(.35,.48,.91).multiplyScalar(b(O,.81,1.13));for(let Ht=0;Ht<4;Ht++)be(m,Y.x,Y.y,Y.z,O()*6,Ht*2.4,O()*6,b(O,.024,.043),Ct)}}}const it=new Qo(2,2,2,20,9,5).toNonIndexed(),ct=it.getAttribute("position");for(let vt=0;vt<ct.count;vt++){const xt=ct.getX(vt),bt=ct.getY(vt),Tt=ct.getZ(vt),Mt=4.033+.941*xt,wt=Fe.smoothstep(Mt,3.1,3.44),qt=Fe.smoothstep(Mt,3.77,4.38),Dt=qt*Math.sin(Math.PI*Fe.clamp((Mt-3.77)/1.31,0,1)),mt=Tt*Tt*Fe.smoothstep(bt,.48,1),St=.588+(1.46+wt*(.029+.019*Math.sin(Mt*9+Tt)-.043*mt)+Dt*(.21-.109*mt+.016*Math.cos(21*Mt))-.588)*(.5+.5*bt),Nt=Fe.smoothstep(St,.845,1.22),Ht=1.23+(.245+wt*(.009*Math.sin(Mt*11+bt)-.046*mt)+Dt*(.02-.08*bt*bt))*Tt+wt*(.042-.018*qt)*(1-Nt),[ce,le]=pt(u0,Mt,Ht);ct.setXYZ(vt,ce,St,le)}it.computeVertexNormals(),w.push(it);const at=Yt(22862544),ft=Yt(22862555);for(let vt=0;vt<ct.count;vt+=3){nt.setFromAttributeAndIndices(ct,vt,vt+1,vt+2),nt.getNormal($);const xt=-$.x*u0.cx-$.z*u0.cz,bt=Math.max(0,xt,$.y*.36),Tt=Math.floor(1990*Math.sqrt(I)*nt.getArea()*bt+at());for(let Mt=0;Mt<Tt;Mt++){Y.lerpVectors(J,K,at()).lerp(ot,1-Math.sqrt(at()));const[wt,qt]=ge(u0,Y.x,Y.z);if(Y.y<.865)continue;const Dt=Fe.smoothstep(wt,3.82,4.49),mt=b(at,.042,.067)+Dt*b(at,.009,.032),At=Math.min(mt,.88*(5.02-wt),.88*(qt-.922));if(At<.029)continue;Q.set(0,1,0),Math.abs($.y)>.94&&Q.set(1,0,0),Q.cross($).normalize().applyAxisAngle($,at()*6.28),U.copy(Q).addScaledVector($,b(at,.36,1.12)),U.y+=b(at,-.17,.56),U.normalize(),dt.crossVectors(U,$).normalize().applyAxisAngle(U,b(at,-.58,.58)),lt.makeBasis(dt,U,st.crossVectors(dt,U)),lt.scale(st.setScalar(At)).setPosition(Y);const St=Fe.smoothstep(Y.y,.86,1.45),Nt=Fe.smoothstep(wt+.055*Math.sin(18*Y.y),4.13,4.97),Ct=Ke(at,at()<.81-.19*Dt?2:0);Ct.r*=1.31+.19*St-.09*Dt,Ct.b*=.78-.09*St+.12*Dt,Ct.multiplyScalar((b(at,.94,1.82)+St*.42)*(.8+.2*St)*(1-.35*Nt)),l.add(lt,Ct),xt>.55&&ft()<Dt*(.13+.32*Nt)*St&&(U.applyAxisAngle($,b(ft,1.45,3.17)),dt.crossVectors(U,$).normalize(),lt.makeBasis(dt,U,st.crossVectors(dt,U)),lt.scale(st.setScalar(At*b(ft,.72,.98))).setPosition(Y),l.add(lt,Ct.multiplyScalar(b(ft,1.15,1.45))))}}}const f0=D=>.091+.51*Fe.smoothstep(D,2.02,4.04),M0=Yt(31702363),$0=[],A0=new to(new uo,t.leaves),F0=new to(A0.geo,t.leaves),S0=(D,R,Z,J,K)=>{const ot=Math.sin(17*D.x+11*D.y-6*D.z)*Math.cos(9*D.z+13*D.y),$=Fe.smoothstep(.54*Z-.46*ot,.31,.91),U=J?new me(.083,.117,.068):new me(.068,.093,.045);if(R?U.lerp(J?new me(.222,.272,.108):new me(.184,.213,.076),.49+.34*Z+.15*ot):(U.lerp(J?new me(.135,.147,.071):new me(.099,.102,.048),$),Z<.17&&U.multiplyScalar(.66)),K!==void 0){const Q=Fe.smoothstep(K,.012,.059),Y=(R?.79:.51)+(R?.38:.71)*Q;U.r*=Y*(.88+.12*Q),U.g*=Y,U.b*=Y*(1.17-.17*Q)}return U.multiplyScalar(.61+.74*Z+.15*ot)},Ds=D=>Fe.smoothstep(Math.sin(13*D.x-8*D.z+9*D.y)*Math.cos(12*D.y+7*D.z)+.41*Math.cos(24*D.z-15*D.x-17*D.y)+.24*Math.sin(38*D.y+27*D.x),.24,1.06),U0=Yt(317016),N0=Yt(316716),k0=Yt(317018),V0=new to(A0.geo,t.leaves),Ws=(D,R,Z,J,K=1)=>{const ot=(dt,st,tt,O)=>{T(dt.x,dt.y,dt.z,st.x,st.y,st.z,tt,O,P);const nt=P[P.length-1].getAttribute("uv");for(let it=0;it<nt.count;it++)nt.setX(it,nt.getX(it)+2)},$=new rt(0,1,0).projectOnPlane(R).normalize().applyAxisAngle(R,b(J,-1.42,1.42)),U=D.clone().addScaledVector($,K*b(J,.023,.057)).addScaledVector(R,K*b(J,.026,.043)),Q=K*b(U0,.48,1.06),Y=D.clone().lerp(U,b(U0,.29,.73)).addScaledVector(R,K*b(U0,-.007,.012));ot(D,Y,.0048*Q,.0037*Q),ot(Y,U,.0037*Q,.0029*Q);const lt=J()<.5?-1:1;for(const dt of[lt,-lt]){const st=$.clone().applyAxisAngle(R,dt*b(J,.25,1.2)),tt=U.clone().addScaledVector(st,K*b(J,.022,.052)).addScaledVector(R,K*b(J,.001,.014)),O=dt===lt?U:Y.clone().lerp(U,b(U0,0,1));ot(O,tt,.00275*Q,.0011*Q);const nt=st.applyAxisAngle(R,dt*b(J,-.68,.92)).addScaledVector(R,b(J,.18,.66)).normalize(),it=new rt().crossVectors(nt,R).normalize().applyAxisAngle(nt,b(J,-.61,.61)),ct=K*b(J,.032,.064);if(ao.makeBasis(it,nt,it.clone().cross(nt)).scale(ro.set(ct*b(J,.78,1.19),ct,ct)).setPosition(tt),F0.add(ao,S0(tt,J()<.31,J(),Z)),U0()<.74){const at=O.clone().lerp(tt,b(U0,.14,.74)),ft=nt.clone().applyAxisAngle(R,dt*b(U0,.92,2.46)),vt=at.clone().addScaledVector(ft,K*b(U0,.004,.016));ot(at,vt,.00155*Q,84e-5*Q),it.crossVectors(ft,R).normalize().applyAxisAngle(ft,b(U0,-1,1));const xt=K*b(U0,.026,.056);ao.makeBasis(it,ft,it.clone().cross(ft)).scale(ro.set(xt*b(U0,.79,1.35),xt,xt)).setPosition(vt),F0.add(ao,S0(vt,U0()<.23,U0(),Z).multiplyScalar(.83))}}};{const D=A0.geo,R=[0,0,0],Z=[-.008,.361,.061],J=[.009,.696,.013],K=[.023,1,-.174],ot=[R,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],K],$=[R,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],K],U=[],Q=[],Y=[];for(const Mt of[ot,$]){const wt=U.length/3;for(const mt of[...Mt,Z,J]){const At=mt===R||mt===Z||mt===J||mt===K;U.push(...mt),Q.push(At?2.5:Mt===ot?2:3,mt[1])}const qt=wt+Mt.length;for(const[mt,At,St]of[[qt,wt,wt+3],[qt,wt+3,wt+7],[qt,wt+7,qt+1],[qt+1,wt+7,wt+10]])Mt===ot?$0.push(mt,St,At):$0.push(mt,At,St);const Dt=(mt,At,St)=>{Mt===ot?Y.push(mt,St,At):Y.push(mt,At,St)};for(let mt=wt;mt<qt-1;mt++){const At=Mt[mt-wt][1]<.5;Dt(At?qt:qt+1,mt,mt+1),At&&Mt[mt-wt+1][1]>=.5&&Dt(qt,mt+1,qt+1)}}D.setAttribute("position",new G0(U,3)),D.setAttribute("uv",new G0(Q,2)),D.setIndex(Y),D.computeVertexNormals();const lt=Qt();b0(...pt(De,-.3,-1.6),...pt(De,-3.7,-1.6),.74,.68),lt();const[dt,st]=pt(De,-.44,-1.79);j.push({x:dt,z:st,r:.31});const tt=l.mats.length;b0(...pt(De,-.3,1.6),...pt(De,-3.7,1.6),1.1,.68),(Ml=w.pop())==null||Ml.dispose();const O=new Qo(2,2,2,32,7,8).toNonIndexed(),nt=O.getAttribute("position");for(let Mt=0;Mt<nt.count;Mt++){const wt=nt.getX(Mt),qt=nt.getY(Mt),Dt=nt.getZ(Mt),mt=.5+.5*qt,At=Fe.smoothstep(wt,.76,1),Nt=(.292+.08*Fe.smoothstep(mt,.03,.21)+.021*Math.sin(31*wt+7*Dt-6*qt)*Math.cos(15*qt+9*Dt))*(1-.19*mt**7),Ct=(.375-.156*Fe.smoothstep(mt,.07,.27))*(1-wt)/2+1.8*(1+wt)+At*Nt*Math.sqrt(Math.max(0,1-Dt*Dt)),Ht=1.84-.047*Ct-.074*Dt*Dt+.042*Math.sin(5*Ct+Dt)-.038*At,ce=.572+.043*Math.cos(6*Ct+2*Dt)+.066*At+.02*Math.sin(17*Ct+3*Dt),le=Fe.lerp(ce,Ht,mt),[qe,Be]=pt(De,-Ct,1.775+f0(Ct)-Dt*Nt+.008*Math.sin(11*Ct+qt));nt.setXYZ(Mt,qe,le,Be)}O.computeVertexNormals(),w.push(O);const it=new Ms,ct=new rt,at=new rt,ft=new rt,vt=new rt,xt=new rt(0,1,0),bt=Yt(3170024);let Tt=tt;for(let Mt=0;Mt<nt.count;Mt+=3){if(it.a.fromBufferAttribute(nt,Mt),it.b.fromBufferAttribute(nt,Mt+1),it.c.fromBufferAttribute(nt,Mt+2),it.getNormal(ct),ct.y<-.6)continue;const wt=-(ct.x*De.cx+ct.z*De.cz),qt=-(ct.x*De.ax+ct.z*De.az),Dt=Math.max(.28,wt,qt,ct.y*.73),mt=Math.floor(1080*Math.sqrt(I)*Dt*it.getArea()+M0());for(let At=0;At<mt;At++){if(at.lerpVectors(it.a,it.b,M0()).lerp(it.c,1-Math.sqrt(M0())),at.y<.542)continue;const[St,Nt]=ge(De,at.x,at.z),Ct=Nt-f0(-St);if(St>-.32)continue;const Ht=Math.sin(12*St+7*Ct-9*at.y)*Math.cos(14*at.y+7*St)+.46*Math.sin(25*St+18*Ct+13*at.y),ce=M0()<.145+.095*Ht;vt.copy(Math.abs(ct.y)>.95?new rt(1,0,0):xt).cross(ct).normalize().applyAxisAngle(ct,Ht*2.1+b(M0,-1.46,1.46)),ft.copy(vt).addScaledVector(ct,b(M0,.45,1.35)),ft.y+=ce?.68:b(M0,-.89,.07),ft.normalize(),vt.crossVectors(ft,ct).normalize().applyAxisAngle(ft,b(M0,-.58,.58));const le=Math.min(.14,Ct-1.26,2.32-Ct),qe=Ds(at),Be=Math.min((ce?b(M0,.023,.061):b(M0,.038,.1))*(1-.48*qe),Math.max(0,le)/1.1,(at.y-.508)/1.1),Ye=new Y0().makeBasis(vt,ft,vt.clone().cross(ft)).scale(new rt(Be*b(M0,.71,1.32),Be,Be*b(M0,.59,1.36))).setPosition(at),Pe=S0(at,ce,M0(),!1,Be*ft.dot(ct)),Ce=Fe.smoothstep(Ct,1.66,2.04)*(1-Math.max(0,ct.y));if(Pe.multiplyScalar((.86+.27*Ht+.19*(at.y-1))*(1-.33*Ce)*(1-.42*qe)),wt>.52&&at.y>.65&&at.y<1.58&&k0()<.48+.38*qe){const e0=ft.clone().projectOnPlane(ct).normalize(),l0=Math.min(.068,le*.85);for(let a0=0;a0<2;a0++){e0.applyAxisAngle(ct,b(k0,1.76,3.52));const h0=e0.clone().addScaledVector(ct,b(k0,.14,.42)).normalize(),v0=h0.clone().cross(ct).normalize().applyAxisAngle(h0,b(k0,-.66,.66)),j0=l0*b(k0,.54,1);ao.makeBasis(v0,h0,v0.clone().cross(h0)).scale(ro.set(j0*b(k0,.56,.97),j0,j0*.65)).setPosition(at),V0.add(ao,S0(at,!1,k0(),!1).multiplyScalar(b(k0,.31,.73)))}}Tt<l.mats.length?(F0.add(Ye,Pe),l.mats[Tt]=Ye.scale(ro.set(.54,.46,.54)).setPosition(at.clone().addScaledVector(ct,-.013)),l.cols[Tt++]=Pe.multiplyScalar(.36)):A0.add(Ye,Pe),(wt>.66||qt>.66)&&at.y>.71&&at.y<1.48&&St<-.54&&Ct>1.34&&Ct<2.15&&bt()<.027+.16*qe&&Ws(at,ct,!1,bt,Math.min(1,(Ct-1.26)/.2,(2.32-Ct)/.2))}}}const Xo=Qt(!0);b0(w0.x0+.6,w0.z1-.55,w0.x1-2.2,w0.z1-.55,.85,.7,w0.x1-2.2-Ol),Xo();const zn=Qt();b0(w0.x0+.5,w0.z0+.8,w0.x0+.5,w0.z1-2.6,.95,.7),zn();const l1=Qt();b0(w0.x0+1.2,w0.z0+.5,w0.x1-3,w0.z0+.5,.8,.6),l1();const Xh=(D,R,Z)=>{const{point:J,rise:K,dx:ot,dz:$}=$s[D],{inset:U,depth:Q=.7,height:Y=.9}=gr,lt=Z-R,dt=2.31*D,st=ft=>{const vt=ft+dt;return Y+.047*Math.sin(4.1*vt)+.039*Math.sin(7.6*vt+dt)+.024*Math.sin(15.1*vt)+(D>=4?.047:0)},tt=(ft,vt)=>Q*.41+Math.sin(Math.PI*vt)*(.072+.044*Math.sin(5.1*ft+dt)+.021*Math.cos(12*ft+3*vt))-.072*vt**6,O=new Qo(lt,1,1,Math.ceil(lt/.14),5,4),nt=O.getAttribute("position");for(let ft=0;ft<nt.count;ft++){const vt=nt.getX(ft)+lt/2+R,xt=nt.getY(ft)+.5,bt=nt.getZ(ft)*2,Tt=bt>0?tt(vt,xt):Q*.41-.039*xt**5;nt.setY(ft,xt*(st(vt)-.044-.072*bt**4)),nt.setZ(ft,bt*Tt)}O.computeVertexNormals(),O.rotateY(-Math.atan2($,ot));const[it,ct]=J((R+Z)/2,U);w.push(O.translate(it,K,ct));const at=Yt(2206e3+D);for(let ft=0;ft<lt*650*I;ft++){const vt=b(at,R,Z),xt=at(),bt=xt<.32,Tt=bt?1:b(at,.14,.98),Mt=bt?b(at,-1,1):xt<.86?1:-1,wt=Mt*(Mt>0?tt(vt,Tt):Q*.41-.039*Tt**5),[qt,Dt]=J(vt,U-wt-b(at,-.012,.049)),mt=Tt*(st(vt)-.072*Mt**4)+b(at,-.032,.021),At=.5+.3*Math.sin(3.8*vt+dt)+.2*Math.sin(10.9*vt+dt),St=Ke(at,at()<.13+.52*At?2:1);St.r*=1.23+.32*At,St.g*=.68+.21*At,St.multiplyScalar((.54+.68*Tt)*(.68+.69*At)),be(l,qt,K+mt,Dt,at()*6,ft*2.4,at()*6,b(at,.064,.11),St)}};for(const[D,R]of[[_f,bh],[gr,$s]]){const Z=R===$s,J=Yt(Z?22062204:22052204),{inset:K,depth:ot=.7,height:$=.9}=D;for(const U of D.edges){const{solid:Q,len:Y,dx:lt,dz:dt,rise:st,point:tt}=R[U];for(const[O,nt]of Q){const it=O+(Z&&U===4?.48:O>0?.12:U===0?.15:-.08),ct=nt-(Z?U===2?.48:U===8?.84:-.08:nt<Y||U===1?.12:U===6?.15:-.08);if(Z){Xh(U,it,ct);continue}const[at,ft]=tt((it+ct)/2,K),vt=new Qo(ct-it,$-.075,ot-.12);vt.rotateY(-Math.atan2(dt,lt)),w.push(vt.translate(at,st+($-.075)/2,ft));for(let xt=0;xt<(ct-it)*650*I;xt++){const bt=b(J,it,ct),Tt=J(),Mt=$+.025*Math.sin(bt*6)+.013*Math.sin(bt*11),wt=Tt<.38?Mt+b(J,-.036,.02):b(J,.09,Mt),qt=Tt<.38?b(J,-.5,.5):Tt<.82?-.46:.46,[Dt,mt]=tt(bt,K+ot*qt+b(J,-.025,.025)),At=Ke(J,J()<.22?2:1).multiplyScalar(.64+.52*wt);be(l,Dt,st+wt,mt,J()*6,xt*2.4,J()*6,b(J,.052,.092),At)}}}}{const D=(wt,qt,Dt)=>{const[mt,At]=pt(De,wt,qt);return new rt(mt,Dt,At)},R=(wt,qt,Dt)=>{const mt=new Js(wt),At=Math.max(48,3*Dt),St=[{p:wt[0],radius:qt[0]}];for(let Pe=1;Pe<wt.length;Pe++){const Ce=Math.max(1,Math.ceil(wt[Pe].distanceTo(wt[Pe-1])/.076));for(let e0=1;e0<=Ce;e0++)St.push({p:mt.getPoint((Pe-1+e0/Ce)/(wt.length-1)),radius:Fe.lerp(qt[Pe-1],qt[Pe],e0/Ce)})}const Nt=St.length-1,Ct=[],Ht=[],ce=[],le=(qt[0]+qt[qt.length-1])*.5;for(let Pe=0;Pe<=Nt;Pe++){const{p:Ce,radius:e0}=St[Pe],l0=Pe===0||Pe===Nt?0:Math.max(0,Math.min(.008,.22*(Ce.y-St[Pe-1].p.y),.22*(St[Pe+1].p.y-Ce.y)));for(let a0=0;a0<At;a0++){const h0=a0*2*Math.PI/At,v0=Ce.y+l0*Math.sin(3*h0+Pe*.5),j0=.047*Math.sin(5*h0+v0*1.1)+.034*Math.cos(9*h0-v0*1.2),lo=Math.max(0,Math.sin(16*v0+2*h0))**3,go=12*h0+1.24*Math.sin(4*h0+v0*1.61)+.63*Math.cos(7*h0-v0*2.4),Ko=Fe.smoothstep(Math.cos(go),-.22,.95),ea=Math.sin(6*h0+31*v0+1.25*Math.sin(9*h0-v0*4.3)),sr=Math.min(.011,.082*e0)*Ko*(.8+.2*Math.sin(5*h0+3*v0)),nr=e0*(1+j0+.064*lo-.018)-sr-.0035*Math.max(0,ea)**4;if(ce.push(-2+le*Math.cos(h0),le*Math.sin(h0)),Ct.push(Ce.x+nr*Math.cos(h0),v0,Ce.z+nr*Math.sin(h0)),Pe===Nt)continue;const oa=Pe*At+a0,en=Pe*At+(a0+1)%At;Ht.push(oa,oa+At,en,en,oa+At,en+At)}}const qe=Nt*At,Be=qe+At;Ct.push(...wt[0].toArray(),...wt[wt.length-1].toArray());for(let Pe=0;Pe<At;Pe++){const Ce=(Pe+1)%At;Ht.push(Be,Pe,Ce,Be+1,qe+Ce,qe+Pe)}const Ye=new uo;Ye.setAttribute("position",new G0(Ct,3)),ce.push(-2,0,-2,0),Ye.setAttribute("uv",new G0(ce,2)),Ye.setIndex(Ht),Ye.computeVertexNormals(),M.push(Ye)},Z=D(-6.022,1.554,2.236),J=D(-5.93,1.078,2.84),K=D(-5.75,.55,3.5),ot=D(-5.88,.046,4.39),$=D(-5.49,1.26,3.946);R([D(-7.567,1.724,-.051),D(-7.28,1.66,.6),D(-6.78,1.619,1.25),D(-6.36,1.58,1.75),Z,J,K],[.202,.177,.161,.146,.142,.123,.109],20),R([J,D(-5.993,.71,3.491),ot],[.086,.072,.054],12),R([Z,D(-5.711,1.624,2.903),D(-5.638,1.463,3.268),$],[.107,.092,.074,.056],12);const U=D(-7.55,1.96,1.67),Q=D(-7.37,2.73,3.28),Y=D(-7.95,2.06,4.07),lt=D(-7.97,1.13,3.37),dt=D(-7.82,1.97,1.56),st=D(-7.88,2.49,2.997);R([D(-7.57,1.84,-.046),D(-7.52,1.89,.71),U,D(-7.53,2.35,2.49),Q],[.156,.126,.109,.093,.074],16),R([U,D(-7.72,2.02,2.72),Y],[.088,.074,.053],12),R([D(-7.64,1.72,-.03),D(-7.79,1.61,1.03),D(-7.86,1.53,2.13),lt],[.131,.102,.081,.067],14),R([D(-7.59,1.75,.17),D(-7.77,1.84,.73),dt,D(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),R([D(-7.56,1.83,.36),D(-7.46,1.74,.92),D(-7.42,1.77,1.49)],[.132,.102,.087],10),R([D(-7.13,1.65,.791),D(-6.995,1.74,1.018),D(-6.956,1.799,1.294)],[.125,.097,.082],10),R([U,D(-7.749,2.224,2.215),st],[.097,.085,.057],12);const tt=[],O=[],nt=[],it=[.016,.031,.038,.03,.014,5e-4],ct=it.length-1,at=(ct+1)*3;for(let wt=0;wt<=ct;wt++){const qt=wt/ct,Dt=qt*1.06,mt=it[wt],At=Math.sin(Dt)/1.06,St=(1-Math.cos(Dt))/1.06,Nt=.56*Math.sin(5.65*qt-.84)-.11*Math.sin(11.8*qt);for(const le of[-1,0,1]){const qe=mt*((.84-.61*qt)*Math.abs(le)+le*Nt),Be=mt*(1-.22*Math.max(0,le*Nt)+.085*le*Math.sin(9.5*qt));tt.push(le*Be,At+qe*Math.sin(Dt),St-qe*Math.cos(Dt)),O.push(2.5+le*.5,qt)}if(wt===ct)continue;const Ct=wt*3,Ht=Ct+2,ce=at+wt;nt.push(Ct,Ct+1,Ct+4,Ct,Ct+4,Ct+3,ce,Ht,Ht+3,ce,Ht+3,ce+1)}for(let wt=0;wt<=ct;wt++){const qt=wt*9+3;tt.push(tt[qt],tt[qt+1],tt[qt+2]),O.push(2.5,wt/ct)}const ft=new uo;ft.setAttribute("position",new G0(tt,3)),ft.setAttribute("uv",new G0(O,2)),ft.setIndex(nt),ft.computeVertexNormals();const vt=new to(ft,t.fronds),xt=Yt(31702974),bt=Yt(31690317),Tt=Math.max(.8,I),Mt=(wt,qt,Dt,mt)=>{const At=xt()*6.28;Dt=Math.ceil(Dt*(1.22+.26*Tt));for(let St=0;St<Dt;St++){const Nt=St/(Dt-1),Ct=Fe.smoothstep(Nt,.45,.83),Ht=At+St*2.39996+b(xt,-.095,.095),ce=b(xt,-.19,.19)+.079+1.96*Nt+.63*Ct,le=.18+.82*Fe.smoothstep(Nt,.06,.54)-.43*Ct,qe=Math.min(1,mt*1.18)*b(xt,.74,1.16),Be=Fe.smoothstep(Nt+b(bt,-.119,.119),.3,.96),Pe=Nt>.94&&xt()<.17?new me(.092,.061,.034):new me(.14,.205,.053).lerp(new me(.03,.045,.026),Be);Pe.multiplyScalar(b(xt,.57,1.55)*(1-.28*Nt));const Ce=.022*qe;Eo.lerpVectors(wt,qt,.18*Nt*Nt*qe/wt.distanceTo(qt)),Eo.x+=Math.sin(Ht)*Ce,Eo.z+=Math.cos(Ht)*Ce;let e0=mt*b(xt,.83,1.12)*(1-.25*(1-Nt)**5+.28*Ct);if(Bo.set(ce,Ht,b(xt,-.28,.28),"YXZ"),Jo.setFromEuler(Bo),wt!==dt&&Eo.y-e0<2.09&&Ct>.35){const l0=new rt;for(let a0=0;a0<=ct;a0++){l0.fromArray(tt,a0*9+3).multiply(ro.set(qe,e0,e0*le)).applyQuaternion(Jo).add(Eo);const[h0,v0]=ge(De,l0.x,l0.z);if(h0>-6.64-.75*Math.max(0,v0-2.4)||h0<-8.58||v0<2.05||v0>3.23){e0=Eo.y-2.09;break}}}ao.compose(Eo,Jo,ro.set(qe,e0,e0*le)),vt.add(ao,Pe)}};Mt(K,J,159,1.16),Mt(ot,D(-5.993,.71,3.491),154,1.19),Mt($,D(-5.638,1.463,3.268),131,1.06),Mt(Q,D(-7.53,2.35,2.49),165,1.17),Mt(Y,D(-7.72,2.02,2.72),148,1.19),Mt(lt,D(-7.86,1.53,2.13),146,1.079),Mt(st,D(-7.749,2.224,2.215),104,.846),Mt(dt,D(-7.77,1.84,.73),30,.46),s.add(vt.build("north-garden-yucca"))}const Q1=[];let Pc=0;{const D=20*Math.PI/180,R=Math.cos(D),Z=Math.sin(D),J=ms.find(ot=>ot.id==="pool-link"),K=Math.round(9e3*I);for(let ot=0;ot<K;ot++){const $=b(a,w0.x0+.9,w0.x1-.3),U=b(a,w0.z0+.9,w0.z1-1);if(Xr($,U))continue;const Q=new me(b(a,.05,.1),b(a,.12,.2),b(a,.025,.045)),Y=b(a,-.35,.35),lt=a()*6.3,dt=b(a,-.3,.3),st=b(a,.06,.11);if(I5($,U))continue;const tt=$+169.65,O=U-18.1;if(Math.abs(R*tt-Z*O)<.59+.06&&Math.abs(Z*tt+R*O)<.42+.06)continue;const nt=Fe.smoothstep(Math.hypot($+169,U-20),1.6,3.4),[it,ct]=ge(De,$,U),at=Fe.smoothstep(Math.max(it+6.4,-it-10.7,ct-15.9,1.7-ct),0,1.7),ft=st*Math.min(.36+.64*nt,.13+.87*at);Pc++,!(yn(J,$,U).d<J.hw+.36+.7*ft)&&(Q1.push(Pc),be(h,$,0,U,Y,lt,dt,ft,Q))}}for(const D of Il.trees.slice(1)){const[R,Z]=D.point;T(R,0,Z,R,D.trunk+.54,Z,.065,.04),W(R,D.trunk+D.crownHeight/2,Z,D.crown/2,960,1,d,.076),j.push({x:R,z:Z,r:.15})}for(const D of Ln.cypresses)Te(D.at[0],D.at[1],D.height);for(const D of ya.planters){const R=D.id===Ln.lamp.bed?Qt(!0):void 0,Z=(D.o[0]+D.o[1])/2;b0(...pt(wo,D.s[0],Z),...pt(wo,D.s[1],Z),D.planting.height,.34);for(let J=D.s[0]+.2;J<D.s[1];J+=.37){const[K,ot]=pt(wo,J,Z),$=D.id==="elena-south-east-bed-mouth"&&J<1.8,U=b($t,1.14,1.38);W(K,$?U-.075:U,ot,$?.159:.245,126,0,d,.068,{col:()=>new me(.85,.15,.025),frac:.12,sc:m,size:.044})}R==null||R()}{const D=Yt(23302358),R=Yt(23302367),Z=new Qo(2,2,2,32,10,4).toNonIndexed(),J=Z.getAttribute("position");for(let Mt=0;Mt<J.count;Mt++){const wt=J.getX(Mt),qt=J.getY(Mt),Dt=J.getZ(Mt),mt=1-Fe.smoothstep(wt,-1,-.72),At=Fe.smoothstep(qt,.38,1),St=3.51+1.64*wt+mt*.07*Dt*Dt-.035*(1-mt)*At,Ct=.097+(1.28-.94*mt+.042*Math.cos(6*St+Dt)+.026*Math.sin(15*St)-.042*Dt*Dt-.097)*(.5+.5*qt),Ht=Fe.smoothstep(Ct,.16,.39),ce=.012*Math.sin(11*St+5*qt),le=-1.125+.072*Dt+Ht*(.041-.014*At+ce+Dt*(.047-.021*At-.021*mt)),[qe,Be]=pt(wo,St,le);J.setXYZ(Mt,qe,Ct,Be)}Z.computeVertexNormals(),w.push(Z);const K=new Ms,ot=new rt,$=new rt;for(let Mt=0;Mt<J.count;Mt+=3){K.setFromAttributeAndIndices(J,Mt,Mt+1,Mt+2),K.getNormal(ot);const wt=ot.x*wo.cx+ot.z*wo.cz,qt=Math.max(wt,Math.abs(ot.x*wo.ax+ot.z*wo.az),ot.y,0),Dt=Math.floor(K.getArea()*qt*2130*Math.sqrt(I)+D());for(let mt=0;mt<Dt;mt++){$.lerpVectors(K.a,K.b,D()).lerp(K.c,1-Math.sqrt(D()));const[,At]=ge(wo,$.x,$.z),St=Math.min(b(D,.052,.085),.87*(At+1.222),.87*($.y-.153));if(St<.036)continue;const Nt=Ke(D,D()<.24?2:0).multiplyScalar(b(D,.86,1.53)+.32*$.y);if(be(l,$.x,$.y,$.z,b(D,.34,2.57),D()*6.28,D()*6.28,St,Nt),$.y>1.13&&wt>.2&&R()<.012)for(let Ct=0;Ct<4;Ct++)be(m,$.x,$.y,$.z,R()*6,Ct*2.4,R()*6,.036,new me(.87,.081,.018))}}const U=Yt(23302196),Q=Ln.lamp,Y=f.geo.getAttribute("position");for(const[Mt,wt,qt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Dt=0;Dt<46;Dt++){const[mt,At]=pt(wo,Mt+b(U,-.036,.036),wt+b(U,-.018,.018)),St=b(U,.54,1.18)*qt;Bo.set(-b(U,.16,1.08),2.4*Dt,b(U,-.3,.3),"YXZ"),ao.compose(Eo.set(mt,.104,At),Jo.setFromEuler(Bo),ro.setScalar(St));let Nt=!0;for(let Ct=0;Ct<Y.count;Ct++){$.fromBufferAttribute(Y,Ct).applyMatrix4(ao);const[Ht,ce]=ge(wo,$.x,$.z),le=.094*St*Math.abs(Y.getY(Ct));if(ce-le<-1.239||ce+le>-.856||Math.hypot(Ht-Q.s,ce-Q.o)<.096+le||$.y-le<.168&&(Ht-le<.982||ce-le<-1.218||ce+le>-1.032)){Nt=!1;break}}Nt&&f.add(ao,Ke(U,2).multiplyScalar(b(U,.71,1.85)))}const lt=Yt(2265067);for(let Mt=0;Mt<24;Mt++){const[wt,qt]=pt(wo,1.143+b(lt,-.012,.012),-1.541+b(lt,-.012,.012)),Dt=b(lt,.19,1.03);be(f,wt,-.001,qt,-Dt,.55+b(lt,-.23,.305),b(lt,-.09,.09),b(lt,.073,.114)+.033*Dt,Ke(lt,2).multiplyScalar(b(lt,.82,1.68)))}const dt=(Mt,wt,qt)=>{const[Dt,mt]=pt(wo,Mt,wt);return new rt(Dt,qt,mt)},st=Yt(22872330),tt=new rt,O=(Mt,wt,qt,Dt)=>T(Mt.x,Mt.y,Mt.z,wt.x,wt.y,wt.z,qt,Dt),nt=[1.848,-1.073,1.288];let it=dt(1.88,-1.146,.096);for(const[Mt,wt,qt,Dt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...nt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const mt=dt(Mt,wt,qt);O(it,mt,.015,.011),it=mt;for(let At=0;At<4;At++){const St=Mt-Dt*(1-.45*At),Nt=At===0?-.963:b(st,-1.09,-.976),Ct=dt(St,Nt,qt+b(st,-.075,.156));O(mt,Ct,.007,.003);for(let Ht=0;Ht<Math.round(48*I);Ht++)tt.lerpVectors(mt,Ct,st()),be(d,tt.x,tt.y,tt.z,st()*3,2.4*Ht,st()*6,b(st,.038,.081),Ke(st).multiplyScalar(b(st,.92,1.64)));if(At===0&&(qt<.4||qt>1.2))for(let Ht=0;Ht<9;Ht++)tt.lerpVectors(mt,Ct,b(st,.7,1)),be(m,tt.x,tt.y,tt.z,2.4*Ht,st()*6,st()*6,b(st,.023,.043),new me(.92,b(st,.035,.14),.012))}}const ct=Yt(22872358),at=(Mt,wt,qt,Dt=1)=>{const mt=new rt,At=new rt,St=new rt,Nt=new rt,Ct=new rt,Ht=new Y0;let ce=ct()*Math.PI;for(const[le,qe,Be]of wt){const Ye=dt(le,qe,Be);O(Mt,Ye,qt,.76*qt),qt*=.76,mt.subVectors(Ye,Mt).normalize();const Pe=.011/(I*Mt.distanceTo(Ye));for(let Ce=Pe*ct();Ce<1;Ce+=Pe*b(ct,.49,1.69)){tt.lerpVectors(Mt,Ye,Ce),ce+=b(ct,.88,2.18),At.set(0,1,0),Math.abs(mt.y)>.93&&At.set(1,0,0),At.cross(mt).normalize().applyAxisAngle(mt,ce);const e0=Dt*b(ct,.039,.067)*(.83+Math.min(.25,55*qt));for(const l0 of[-1,1]){St.copy(At).multiplyScalar(l0).applyAxisAngle(mt,b(ct,-.35,.35)),St.addScaledVector(mt,b(ct,.16,.85)),St.y+=b(ct,-.24,.42),St.normalize(),Nt.crossVectors(St,mt).normalize().applyAxisAngle(St,b(ct,-.89,.89)),Ht.makeBasis(Nt,St,Ct.crossVectors(Nt,St)),Ht.scale(Ct.setScalar(e0*b(ct,.72,1.07))).setPosition(tt);const a0=Ke(ct,ct()<.3?2:0).multiplyScalar(b(ct,.79,1.53));d.add(Ht,a0)}}Mt=Ye}return Mt},ft=at(dt(...nt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),vt=at(ft,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),xt=at(ft,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);at(vt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),at(vt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const bt=at(dt(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Tt=at(bt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);at(bt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),at(bt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),at(Tt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),at(Tt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),at(Tt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),at(xt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),at(xt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const D of ac){const[R,Z,J,K]=D;for(let ot=0;ot<3800*I;ot++){const $=a(),U=a(),Q=nt=>(1-U)*(R[nt]+(Z[nt]-R[nt])*$)+U*(K[nt]+(J[nt]-K[nt])*$),Y=Q(0),lt=Q(1),dt=b(a,-.38,.38),st=a()*6.28,tt=b(a,.035,.076),O=Ke(a,2);Math.hypot(Y+154.68,lt-61.42)<.445||be(h,Y,.098,lt,dt,st,0,tt,O)}}{const D=Yt(23422539);for(let R=0;R<3;R++){const Z=R*2.4;for(let J=0;J<5;J++){const K=Z+b(D,-.35,.39),ot=.094+.016*J+b(D,-.007,.007),$=new ks(1,0);$.scale(b(D,.013,.027),b(D,.007,.014),b(D,.021,.043)),$.rotateY(K+b(D,-.82,.82)),$.translate(je+ot*Math.sin(K),.095,ve+ot*Math.cos(K)),x.push($)}}for(let R=0;R<37;R++){const Z=D()*Math.PI*2,J=b(D,.137,.257),K=je+J*Math.sin(Z),ot=ve+J*Math.cos(Z),$=D()<.39,U=Math.floor(b(D,3,8));for(let Q=0;Q<U;Q++){const Y=$?new me(.29,.19,.058):Ke(D,2),lt=b(D,.022,.047);Bo.set(b(D,.43,1.26),Z+Q*2.4,b(D,-.21,.21),"YXZ"),Eo.set(K+b(D,-.009,.009),.097,ot+b(D,-.009,.009)),ro.set(lt*b(D,1.55,2.65),lt,lt),h.add(ao.compose(Eo,Jo.setFromEuler(Bo),ro),Y.multiplyScalar(b(D,.61,1.32)))}}}for(const D of[-1,1]){const[R,Z]=pt(J0,-1.55,D*1.34);for(let ot=0;ot<24;ot++)be(p,R,y0+.08,Z,-b($t,.14,.83),ot*2.4,0,b($t,.65,1.42),Ke($t,0));const[J,K]=pt(J0,rs-1.65,D*.83);u.obox(J,K,1,0,.013,.013,2.82,3.46),W(J,2.78,K,.36,325,1,d,.075);for(let ot=0;ot<6;ot++){const $=ot*2.39;for(let U=0;U<11;U++)be(d,J+Math.cos($)*.22,2.73-U*.05,K+Math.sin($)*.22,2.1,$+U,0,.135,Ke($t,0))}}_e(-122.57,81.95,7.1),Se(-138.07,82.45,4.3,2.2,!0),Se(-142.07,86.45,5.7,3.4,!1),Se(-139.07,98.45,5.5,2.6,!1);for(const[D,R]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Ve(D,R,2.6);b0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let D=0;D<32;D++){const R=D/32,Z=-138.39+R*3.68,J=90.36+R*8.22;W(Z,b($t,1.27,1.48),J,b($t,.21,.32),90,1,d,.085,{col:()=>new me(.71,.024,.04),frac:.085,sc:m,size:.057})}b0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let D=0;D<9;D++)W(-134.95-D*.2,1.37,98.66+D*.12,.235,80,1,d,.08,{col:()=>new me(.71,.024,.04),frac:.09,sc:m,size:.055});const Zh=Qt();b0(-135.95,83.3,-125,82.1,1.15,.65),b0(-124.9,82.1,-118.3,83.5,1.14,.69),Zh(),b0(-118.2,86.22,-117.1,93.57,1.04,.85);const Kh=Qt();b0(-118.6,94.7,-127.7,100.67,.87,.62,.74),Kh();for(const[D,R]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])Ve(D,R,2.38);const Jh=Qt();Se(-112.4,84.9,5.7,3.3,!1),_e(-111.8,89.3,8.7),Te(-115.2,86.8,5.4),Jh();const bs=Yt(23612202);for(const D of[-1,1]){const R=($,U,Q)=>{const[Y,lt]=pt(ye,So.a0+$,D*U);return[Y,$e+Q,lt]},Z=R(.58,1.18,0),J=R(.26,1.09,1.19),K=R(.205,.99,2.28);T(...Z,...J,.031,.019),T(...J,...K,.019,.013);const ot=D>0?6:3;for(let $=0;$<ot;$++){const U=.24+.77*$/(ot-1),Q=D>0&&($===2||$===4||$===5),Y=R(.095,U+.08,2.47+bs()*.055),lt=R(-.21,U,Q?2.74+bs()*.26:2.45+bs()*.12);T(...K,...Y,.01,.007),T(...Y,...lt,.007,.004);const dt=R(-.25,U-.08,lt[1]-$e-.16);T(...lt,...dt,.004,.002);for(const[st,tt]of[[Y,lt],[lt,dt]])for(let O=0;O<29*I;O++){const nt=bs(),it=st[0]+nt*(tt[0]-st[0]),ct=st[1]+nt*(tt[1]-st[1]),at=st[2]+nt*(tt[2]-st[2]);be(d,it,ct,at,bs()*3,O*2.4,bs()*6,b(bs,.064,.125),Ke(bs,1).multiplyScalar(b(bs,.78,1.68))),Q&&O%4===0&&be(g,it,ct,at,bs()*6,bs()*6,bs()*6,.078,Wo(bs))}}}const Zn=Yt(2361),h1=(D,R,Z=.065)=>{const[J,K]=pt(ye,So.a1-Z,D);return[J,$e+R,K]},pl=h1(-.74,.65),ul=h1(-.49,1.06);T(...h1(-1.09,0,.2),...pl,.026,.018),T(...pl,...ul,.018,.012);for(const D of[-.96,-.69,-.38,-.16,.31,.72,.94]){const R=h1(D*.78-.13,b(Zn,1.43,1.89)),Z=h1(D,b(Zn,1.94,2.24),.1);T(...ul,...R,.008,.005),T(...R,...Z,.005,.002);for(let J=0;J<42*I;J++){const K=Zn(),ot=R[0]+K*(Z[0]-R[0]),$=R[1]+K*(Z[1]-R[1]),U=R[2]+K*(Z[2]-R[2]);be(d,ot,$,U,Zn()*3,J*2.4,Zn()*6,b(Zn,.055,.098),Ke(Zn,1))}}const Sa=(D,R,Z,J,K,ot,$)=>{const U=R<0||D<0,Q=U?.138:.385,Y=Yt($),lt=new ks(1,3),dt=lt.getAttribute("position"),st=it=>Math.sign(it)*Math.pow(Math.abs(it),U?.47:.86),tt=Q+K*.42;for(let it=0;it<dt.count;it++){const ct=dt.getX(it),at=dt.getY(it),ft=dt.getZ(it),vt=Math.sin(8*ct+4*at+12*ft+$),xt=R+J*st(ft),[bt,Tt]=pt(he,-D+Z*st(ct)+.0101*xt,xt);dt.setXYZ(it,bt,tt+K*st(at)*(.58+.045*vt),Tt)}lt.computeVertexNormals(),w.push(lt);const O=new rt,nt=new rt;for(let it=0;it<ot*I;it++){const ct=3*Math.floor(Y()*dt.count/3);if(O.fromBufferAttribute(dt,ct).lerp(nt.fromBufferAttribute(dt,ct+1),Y()),O.lerp(nt.fromBufferAttribute(dt,ct+2),1-Math.sqrt(Y())),O.y<(U?.198:Q+.004))continue;const at=Fe.smoothstep(O.y,tt,Q+K),ft=Ke(Y,1).multiplyScalar(b(Y,.65,1.28)+.46*at);U||ft.multiplyScalar(.68),ft.r*=1.18+.3*at,be(l,O.x,O.y,O.z,b(Y,.25,1.82),it*2.4,Y()*6.28,b(Y,.036,U?.063:.074),ft)}};Sa(1.128,-1.347,.162,.382,.235,2950,28001),Sa(1.38,-1.128,.205,.161,.224,1820,28002),Sa(1.17,1.27,.16,.22,.13,400,29671),Sa(1.46,1.55,.21,.18,.16,460,29672),Sa(1.23,1.91,.19,.22,.19,510,29673);for(const[D,[R,Z,J,K]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Sa(-1.15,R,J,Z,K,610,21970+D);const tn=Yt(2197),Kn=Yt(2799),Jn=[],Qn=(D,R,Z)=>{const[J,K]=pt(he,D+.0101*R,R);return new rt(J,Z,K)},tr=(D,R,Z)=>{T(D.x,D.y,D.z,R.x,R.y,R.z,Z?.005:.009,.002,Z?M:Jn);const J=new rt,K=Math.round((Z?16:24)*I);for(let ot=0;ot<K;ot++){J.lerpVectors(D,R,.09+.91*(ot+1)/K);const $=Z?b(Kn,.22,1.44):b(Kn,1.32,2.68),U=Z?b(Kn,.031,.068):b(Kn,.075,.148),Q=Ke(Kn,1).multiplyScalar(b(Kn,.54,1.26));Z?Q.multiply(new me(1.74,1.11,1.44)):Q.multiply(new me(1.48,1.23,1.06)),be(Z?l:d,J.x,J.y,J.z,$,2.4*ot,Kn()*6.28,U,Q)}};for(let D=0;D<28;D++){const R=-1.53+D*.112,Z=Qn(1.15,R,.115),J=Qn(b(tn,1.1,1.19),R,b(tn,.19,.28));T(Z.x,Z.y,Z.z,J.x,J.y,J.z,.014,.009);for(let K=0;K<6;K++){const ot=Qn(b(tn,1.01,1.3),R+b(tn,-.096,.096),b(tn,.34,.43)+.027*Math.cos(D*.45));tr(J,ot,!0)}}const Pa=D=>Rt(D.map(([R,Z,J,K])=>{const ot=Qn(R,Z,J),[$,U]=ge(ye,ot.x,ot.z);return[$,U,J,K]}),Jn),Qh=[Pa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Pa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Pa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Pa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Pa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Pa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const d1=Yt(21972799);for(const[D,R]of Qh.entries()){const Z=D===0?11:31;for(let J=0;J<Z;J++){const K=R.getPointAt((D===0?.59:.38)+(D===0?.41:.62)*J/(Z-1)),[ot,$]=ge(he,K.x,K.z),U=Qn(b(tn,1.38,1.66),$+b(tn,-.13,.13),K.y+b(tn,-.33,.26));tr(K,U,!1);const Q=K.clone().lerp(U,.64);tr(Q,Qn(ot-.0101*$-.12,$+b(tn,-.16,.16),U.y+.14),!1);const Y=2+Math.floor(4*d1());for(let lt=0;lt<Y;lt++){const dt=K.clone().lerp(U,b(d1,.22,.98)),st=Qn(b(d1,1.26,1.62),$+b(d1,-.12,.12),dt.y+b(d1,-.23,.09));tr(dt,st,!1)}}}{const D=Lr.walls.find(tt=>tt.id===Ln.sign.wall),[R,Z]=D.points,J=s0(R,[Z[0]-R[0],Z[1]-R[1]]),K=(tt,O,nt)=>{const[it,ct]=pt(J,tt,-D.thickness/2-nt);return new rt(it,O,ct)},ot=Yt(23422286),$=Yt(22862342),U=(tt,O,nt,it,ct)=>{T(tt.x,tt.y,tt.z,O.x,O.y,O.z,nt,it);const at=new rt;for(let ft=0;ft<Math.round(ct*I);ft++){at.lerpVectors(tt,O,ot());const vt=Ke(ot,1).multiplyScalar(b(ot,.85,1.72));be(d,at.x,at.y,at.z,b(ot,.44,2.62),ft*2.4,b(ot,-.8,.8),b(ot,.041,.083),vt)}},Q=K(1.76,.064,.29),Y=K(1.65,.52,.139),lt=K(1.71,.93,.115),dt=K(1.44,1.34,.136);U(Q,Y,.026,.019,8),U(Y,lt,.019,.014,16),U(lt,dt,.014,.009,25);const st=[[dt,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[dt,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[lt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[Y,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[tt,O]of st){let nt=tt;for(const[it,[ct,at]]of O.entries()){const ft=K(ct,at,b(ot,.11,.195));U(nt,ft,.009-.0014*it,.006-.001*it,it===0?19:10);const vt=K(ct+.04,at+b(ot,-.07,.054),b(ot,.2,.26));U(ft,vt,.003,.001,12);const xt=at>1?5:3;for(let bt=0;bt<xt;bt++){const Tt=nt.clone().lerp(ft,(bt+.5)/xt),[Mt]=ge(J,Tt.x,Tt.z),wt=K(Mt+b($,-.035,.075),Math.min(1.51,Tt.y+b($,-.108,.072)),b($,.206,.312));U(Tt,wt,.003,.001,29)}nt=ft}}for(let tt=0;tt<52;tt++){const O=K(b(ot,1.42,1.95),.07,b(ot,.255,.36)),nt=K(b(ot,1.16,2.17),b(ot,.24,.56),b(ot,.15,.56));U(O,nt,.007,.002,23)}}{const D=Yt(228719),R=Yt(228759),Z=new ks(1,2),J=Z.getAttribute("position"),K=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),.65);for(let tt=0;tt<J.count;tt++){const O=K(J.getX(tt)),nt=K(J.getY(tt)),it=K(J.getZ(tt)),[ct,at]=pt(et,-1.014+.29*O,-.952+.052*it),ft=.348-.045*O+.014*Math.sin(7*O+3*it);J.setXYZ(tt,ct,.052+(.5+.5*nt)*(ft-.052),at)}Z.computeVertexNormals(),w.push(Z);for(const[tt,O]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let nt=0;nt<9;nt++){const[it,ct]=pt(et,tt+b(D,-.021,.021),b(D,-.974,-.935)),at=nt%3-1,[ft,vt]=pt(et,tt+b(D,-.038,.043),-.948+at*.047+b(D,-.013,.013)),xt=O+b(D,-.032,.023)-.022*Math.abs(at);T(it,0,ct,ft,xt,vt,.003,.001);for(let bt=0;bt<3;bt++)be(d,ft,xt,vt,b(D,.46,1.37),nt*1.84+bt*2.14,b(D,-.49,.49),b(D,.029,.048),Ke(D,2))}const ot=new Ms,$=new rt,U=new rt,Q=new rt,Y=new rt,lt=new rt,dt=new Y0,st=Yt(228764);for(let tt=0;tt<J.count;tt+=3){ot.setFromAttributeAndIndices(J,tt,tt+1,tt+2).getNormal(U);const O=-U.x*et.cx-U.z*et.cz,nt=U.x*et.ax+U.z*et.az,it=Math.max(.09,O,-nt,.87*U.y),ct=Math.floor(5400*Math.sqrt(I)*ot.getArea()*it+R());for(let at=0;at<ct;at++){$.lerpVectors(ot.a,ot.b,R()).lerp(ot.c,1-Math.sqrt(R()));const ft=$.y<.177;if(ft&&($.y<.074||O<.15))continue;const vt=ft?st:R;Q.set(0,1,0),Math.abs(U.y)>.95&&Q.set(1,0,0),Q.cross(U).normalize().applyAxisAngle(U,vt()*6.28).addScaledVector(U,b(vt,.29,.96)).normalize(),Y.crossVectors(Q,U).normalize().applyAxisAngle(Q,b(vt,-.64,.64)),dt.makeBasis(Y,Q,lt.crossVectors(Y,Q));const[xt,bt]=ge(et,$.x,$.z),Tt=Math.min(b(vt,.037,.059),.88*(xt+1.356),.88*(-.818-bt)),Mt=Ke(vt,2).multiplyScalar(b(vt,.65,1.31)+.48*Fe.smoothstep($.y,.21,.39));Mt.r*=1.23,Mt.b*=.63,d.add(dt.scale(lt.setScalar(Tt)).setPosition($),Mt)}}}{const D=Yt(23582367),R=Yt(21962245),Z=(O,nt,it)=>{const[ct,at]=pt(et,O,nt);return new rt(ct,it,at)},J=O=>{Rt(O.map(([at,ft,vt,xt])=>{const[bt,Tt]=ge(ye,...pt(et,at,ft));return[bt,Tt,vt,xt]}),Jn);const[nt,it,ct]=O[O.length-1];return Z(nt,it,ct)},K=(O,nt,it,ct)=>T(O.x,O.y,O.z,nt.x,nt.y,nt.z,it,ct,Jn);J([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const ot=J([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),$=J([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),U=J([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Q=[[ot,-.862,.51,2.72],[ot,-.96,.73,2.98],[ot,-1.18,.64,3.18],[ot,-1.29,.91,2.92],[ot,-1.33,.37,3.14],[U,-1.13,1.09,3.22],[U,-1.39,.82,3.435],[U,-1.63,.51,3.43],[U,-1.71,1.1,3.16],[U,-1.89,.81,3.448],[$,-1.66,.56,2.81],[$,-1.93,.42,3.15],[$,-2.18,.59,3.01],[$,-2.12,.88,3.31],[$,-2.02,1.09,2.94],[$,-1.99,.56,2.76],[ot,-1.21,.65,2.635],[U,-1.66,.69,3.2],[$,-1.99,.59,3.3]],Y=new rt;for(const[O,nt,it,ct]of Q){const at=Z(nt,it,ct);K(O,at,b(D,.009,.015),.006);for(let ft=0;ft<12;ft++){const vt=ft*2.4+b(D,-.44,.44),xt=b(D,.072,.213),bt=O.clone().lerp(at,b(D,.26,.98)),Tt=ct+b(D,-.12,.186),Mt=Math.max(Math.min(Tt,bt.y)<2.98?.444:.22,it+xt*Math.cos(vt)),wt=Z(nt+xt*Math.sin(vt),Mt,Tt);K(bt,wt,.004,.002);const qt=Fe.smoothstep(Tt,2.68,3.49),Dt=Math.round(42*I);for(let mt=0;mt<Dt;mt++){const At=Math.sqrt((mt+R())/Dt);Y.lerpVectors(bt,wt,At);const St=qt*At,Nt=Ke(R,R()<.39+.61*St?2:1).multiplyScalar(b(R,.73,1.48)+St*1.17);Nt.r*=1.05+.51*St,be(d,Y.x,Y.y,Y.z,b(R,.38,2.65)-.29*St,vt+2.4*mt,R()*6.28,b(R,.05,.091),Nt)}}}const lt=Z(-1.64,.36,3.124),dt=Z(-1.48,-.05,3.018),st=Z(-1.454,-.247,2.862);K(U,lt,.014,.011),K(lt,dt,.011,.009),K(dt,st,.009,.008);const tt=Yt(21962248);for(const[O,nt,it,ct]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const at=Z(O,nt,it);K(st,at,.007,.004);for(let ft=0;ft<7;ft++){const vt=2.4*ft,xt=st.clone().lerp(at,b(tt,.31,.98)),bt=Z(O+ct*Math.cos(vt),nt+.038*Math.sin(vt),it+b(tt,-.107,.073));K(xt,bt,.003,.0015);const Tt=Math.round(34*I);for(let Mt=0;Mt<Tt;Mt++){Y.lerpVectors(xt,bt,Math.sqrt((Mt+tt())/Tt));const wt=Ke(tt,tt()<.39?2:1).multiplyScalar(b(tt,.73,1.48));be(d,Y.x,Y.y,Y.z,b(tt,.87,2.73),vt+Mt*2.4,tt()*6.28,b(tt,.043,.079),wt)}}}}{const D=Yt(21962287),R=Yt(22872197),Z=(st,tt,O)=>{const[nt,it]=pt(et,st,-O);return new rt(nt,tt,it)},J=(st,tt,O,nt)=>T(st.x,st.y,st.z,tt.x,tt.y,tt.z,O,nt),K=Z(1.13,.31,.34),ot=Z(1.19,1.39,.27),$=Z(1.04,1.67,.236),U=Z(.82,2.08,.268);J(K,ot,.032,.022),J(ot,$,.022,.016),J($,U,.016,.011);const Q=[[U,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[U,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[$,[[.81,1.92],[.69,1.86],[.65,1.61]]],[ot,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[U,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[U,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[$,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[st,tt]of Q){let O=st;for(const[nt,[it,ct]]of tt.entries()){const at=Z(it,ct,b(D,.295,.359));J(O,at,.011-.0015*nt,.009-.0014*nt);const ft=ct>2.3?10:4;for(let vt=0;vt<ft;vt++){const xt=O.clone().lerp(at,(vt+.5)/ft),bt=Z(it+b(D,-.018,.098),ct+b(D,Math.abs(it)<.46?-.01:-.075,.132),b(D,.326,.459));J(xt,bt,.004,.0018);const Tt=new rt;for(let wt=0;wt<Math.round(9*I);wt++)Tt.lerpVectors(xt,bt,R()),be(d,Tt.x,Tt.y,Tt.z,b(R,.42,2.41),wt*2.4,R()*6.28,b(R,.048,.103),Ke(R,1));if(vt%4===0)continue;const Mt=Wo(R);for(let wt=0;wt<Math.round(13*I);wt++)Tt.lerpVectors(xt,bt,b(R,.42,1)),be(g,Tt.x,Tt.y,Tt.z,R()*6,R()*6,R()*6,b(R,.027,.059),Mt.clone().multiplyScalar(b(R,.65,1.34)))}O=at}}const Y=Yt(228741),lt=Yt(219641),dt=[[U,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[U,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[$,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[$,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[U,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[U,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[U,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[st,tt]of dt){let O=st;for(const[nt,it]of tt){const ct=Z(nt,it,b(Y,.355,.452));J(O,ct,O===st?.016:.01,.007);for(let at=0;at<8;at++){const ft=O.clone().lerp(ct,(at+.5)/8),[vt]=ge(et,ft.x,ft.z),xt=b(Y,-.132,.205),bt=Z(vt+b(Y,-.094,.094),Math.max(Math.abs(vt)<.6?2.56:0,ft.y+xt),b(Y,.367,.592));J(ft,bt,.004,.0015);const Tt=new rt;for(let Mt=0;Mt<Math.round(24*I);Mt++)Tt.lerpVectors(ft,bt,lt()),be(d,Tt.x,Tt.y,Tt.z,b(lt,.32,2.7),Mt*2.4,lt()*6,b(lt,.046,.091),Ke(lt).multiplyScalar(b(lt,.86,1.72)));if(Y()<.17)for(let Mt=0;Mt<6;Mt++)Tt.lerpVectors(ft,bt,b(lt,.7,1)),be(g,Tt.x,Tt.y,Tt.z,lt()*6,lt()*6,lt()*6,b(lt,.026,.051),Wo(lt))}O=ct}}}{const D=Yt(22872196),R=new ks(1,7),Z=R.getAttribute("position"),J=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<Z.count;O++){const nt=Z.getX(O),it=Z.getY(O),ct=Z.getZ(O),at=.014*Math.sin(13*nt+9*ct+8*it),ft=J(it),vt=.068*Math.sin(5*nt+1.7*ct)+.044*Math.cos(8*ct-3*nt),xt=.86+.545*ft+(.5+.5*ft)*vt,bt=Fe.smoothstep(ft,-.96,-.08),Tt=Fe.smoothstep(xt,.427,.62),Mt=Tt*Fe.smoothstep(nt,-.14,.75),wt=1.145+.125*bt+J(nt)*(.47+.111*bt+at-.055*ft*ft)+Mt*(.269-.062*ft+.026*Math.cos(8*ct+4*it)),qt=-.56-.04*bt+J(ct)*(.291+.024*bt+at-.052*ft*ft)-Tt*(.042+.029*Math.max(0,-ct))-.026*Mt,[Dt,mt]=pt(et,wt,qt);Z.setXYZ(O,Dt,xt,mt)}R.computeVertexNormals(),w.push(R);const K=new rt,ot=new rt,$=O=>{const nt=3*Math.floor(O()*Z.count/3);K.fromBufferAttribute(Z,nt).lerp(ot.fromBufferAttribute(Z,nt+1),O()),K.lerp(ot.fromBufferAttribute(Z,nt+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*I);O++){if($(D),K.y<.522)continue;const nt=Fe.smoothstep(K.y,.34,1.4),it=Ke(D,2).multiplyScalar(b(D,.75,1.46)+nt*.69);be(d,K.x,K.y,K.z,b(D,.12,2.36),O*2.4,D()*6.28,b(D,.052,.082),it)}const U=Yt(22872143);for(let O=0;O<38;O++){const nt=.783+.835*(O+U())/38,it=.303*Fe.smoothstep(nt,1.4,1.61),[ct,at]=pt(et,nt,b(U,-.909,-.849)),[ft,vt]=pt(et,nt+it+b(U,-.07,.117),b(U,-.995,-.944)),xt=b(U,.524,.736),bt=.471;T(ct,.349,at,ct,bt,at,.006,.004),T(ct,bt,at,ft,xt,vt,.004,.002);for(let Tt=0;Tt<Math.round(37*I);Tt++){const Mt=U(),wt=Ke(U,U()<.44?2:0).multiplyScalar(b(U,.82,1.51));be(l,ct+Mt*(ft-ct),bt+Mt*(xt-bt),at+Mt*(vt-at),b(U,.31,2.24),Tt*2.4,U()*6,Math.min(.82*(bt+Mt*(xt-bt)-.425),b(U,.043,.079)),wt)}}const Q=Yt(25402196),Y=Yt(21962286);for(let O=0;O<340;O++){$(Y);const[nt,it]=ge(et,K.x,K.z);if(K.y<.76||nt>.89||it>-.51)continue;const[ct,at]=pt(et,Math.max(.592,nt-b(Y,.08,.175)),it-.066),ft=K.y+b(Y,-.018,.131);T(K.x,K.y,K.z,ct,ft,at,.005,.002);for(let vt=0;vt<Math.round(15*I);vt++){const xt=Y();be(l,K.x+(ct-K.x)*xt,K.y+(ft-K.y)*xt,K.z+(at-K.z)*xt,b(Y,.27,2.1),vt*2.4,Y()*6,b(Y,.045,.073),Ke(Y,2))}if(O%2)for(let vt=0;vt<5;vt++)be(l,ct,ft,at,Y()*6,vt*2.4,Y()*6,b(Y,.023,.045),Ke(Q,2))}const lt=Yt(21962327);for(let O=0;O<192;O++){$(lt);const[nt,it]=ge(et,K.x,K.z);if(K.y<.55||it>-.77&&K.y<1.25)continue;const[ct,at]=pt(et,nt+b(lt,-.024,.024),Math.max(-1.023,it-(it<-.77?.044:.016))),ft=K.y+b(lt,.012,.061);T(K.x,K.y,K.z,ct,ft,at,.004,.002);const vt=3+Math.floor(lt()*4),xt=it<-.83&&nt>.89&&ft>.77&&ft<1.24&&(nt>1.58||O%2===0),bt=Math.abs(nt-.85)<.035&&ft>1.3&&ft<1.4&&it>-.86&&it<-.68||Math.abs(nt-1.71)<.08&&ft>1.37&&it>-.8&&it<-.71;for(let Tt=0;Tt<vt;Tt++){const Mt=b(lt,.68,1.25),wt=xt?new me(.49*Mt,.63*Mt,.99*Mt):Ke(Q,2).multiplyScalar(Mt);bt&&wt.setRGB(.42*Mt,.56*Mt,.95*Mt),be(xt?m:l,ct,ft,at,b(lt,.15,2.45),Tt*2.4+O,lt()*6.28,b(lt,.021,.044),wt)}}const dt=Yt(22872146),st=new Nd,tt=new Ms;st.direction.set(et.cx,0,et.cz);for(const[O,nt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[it,ct]=pt(et,O+b(dt,-.036,.051),-1.12);st.origin.set(it,nt-.052,ct);let at=1/0;for(let bt=0;bt<Z.count;bt+=3)tt.setFromAttributeAndIndices(Z,bt,bt+1,bt+2),st.intersectTriangle(tt.a,tt.b,tt.c,!1,ot)&&(at=Math.min(at,ot.distanceTo(st.origin)));if(!Number.isFinite(at))continue;st.at(at,K);const[ft,vt]=pt(et,O,b(dt,-1.026,-1.011));T(K.x,K.y,K.z,ft,nt,vt,.0038,.002);for(let bt=0;bt<8;bt++){const Tt=(bt+dt())*.096,Mt=Ke(dt,2).multiplyScalar(b(dt,.83,1.38));be(l,K.x+Tt*(ft-K.x),K.y+Tt*(nt-K.y),K.z+Tt*(vt-K.z),b(dt,.33,2.18),bt*2.4,dt()*6,b(dt,.029,.046),Mt)}const xt=4+Math.floor(4*dt());for(let bt=0;bt<xt;bt++){const Tt=2.4*bt,Mt=.025*Math.sqrt(bt/xt),[wt,qt]=pt(et,O+Mt*Math.cos(Tt),-1.036),Dt=nt+Mt*Math.sin(Tt);T(ft,nt,vt,wt,Dt,qt,.0016,.001);const mt=b(dt,.89,1.38);be(m,wt,Dt,qt,b(dt,.69,1.84),b(dt,-.43,1.44),Tt,b(dt,.016,.027),new me(.46*mt,.61*mt,1.04*mt))}}}{const D=et,R=Yt(21962287),Z=Yt(2287591),J=new ks(1,4),K=J.getAttribute("position"),ot=nt=>Math.sign(nt)*Math.pow(Math.abs(nt),.66);for(let nt=0;nt<K.count;nt++){const it=K.getX(nt),ct=K.getY(nt),at=K.getZ(nt),ft=.018*Math.sin(7*it+9*at+5*ct),vt=1-.24*Fe.smoothstep(ct,-.36,.91),[xt,bt]=pt(D,-1-.035*ct+ot(it)*(.251+ft)*vt,-.43+ot(at)*(.134+ft)*vt);K.setXYZ(nt,xt,.815+ot(ct)*(.462+ft)-.044*it+.028*at,bt)}J.computeVertexNormals(),w.push(J);const $=J.getAttribute("normal"),U=new rt,Q=new rt,Y=new rt,lt=new rt,dt=new rt,st=new rt,tt=new Y0,O=new Ms;for(let nt=0;nt<K.count;nt+=3){O.setFromAttributeAndIndices(K,nt,nt+1,nt+2),Y.fromBufferAttribute($,nt);const it=-Y.x*D.cx-Y.z*D.cz,ct=.18+.82*Fe.smoothstep(it,-.45,.68),at=Math.floor(O.getArea()*ct*2950*Math.sqrt(I)+R());for(let ft=0;ft<at;ft++){if(U.lerpVectors(O.a,O.b,R()).lerp(O.c,1-Math.sqrt(R())),U.y<.458)continue;lt.set(0,1,0),Math.abs(Y.y)>.94&&lt.set(1,0,0),lt.cross(Y).normalize().applyAxisAngle(Y,R()*Math.PI);const vt=Fe.smoothstep(U.y+b(R,-.108,.108),.68,1.32),xt=Fe.smoothstep(.55*Y.y+.36*it+b(Z,-.42,.42),-.25,.93),bt=Ke(R,2).multiplyScalar(b(R,.58,1.12)+.72*xt+.19*vt);bt.r*=1.08+.34*xt,bt.b*=.61,U.y>1.17&&R()<.1&&bt.setRGB(.37,.13,.036);for(const Tt of[-1,1]){dt.copy(lt).multiplyScalar(Tt).applyAxisAngle(Y,b(Z,-.51,.51)).addScaledVector(Y,b(R,.26,1.08)),dt.y+=b(R,-.27,.31)+.54*vt,dt.normalize(),st.crossVectors(dt,Y).normalize().applyAxisAngle(dt,b(R,-.78,.78)),tt.makeBasis(st,dt,Q.crossVectors(st,dt));const Mt=b(R,.03,.051+.007*vt)*(.93+.18*xt)*Fe.smoothstep(U.y,.39,.49);tt.scale(Q.set(Mt*b(Z,.68,1.05),Mt,Mt)).setPosition(U),l.add(tt,bt.clone().multiplyScalar(b(R,.64,1.26)))}}}}b0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const D of Up)b0(...D.from,...D.to,D.height,D.depth);for(const{at:[D,R],radius:Z,height:J}of Hp){const K=Math.max(2,Math.round((J-Z)/(Z*.4)));for(let ot=0;ot<K;ot++)W(D,Z*.8+(J-Z*1.65)*ot/(K-1),R,Z*(.88+.12*Math.sin(Math.PI*(ot+.6)/K)),230,0,d,.085);j.push({x:D,z:R,r:Z*.8})}for(const D of Op)D.pollard?Se(...D.at,D.height,D.crown,!0):We(...D.at,D.height,D.crown,D.lean);const Zo=Yt(2680);for(const D of cu){const R=new Js(D.path.map(K=>new rt(...K)));for(let K=0;K<12;K++){const ot=R.getPoint(K/12),$=R.getPoint((K+1)/12);T(ot.x,ot.y,ot.z,$.x,$.y,$.z,.03-K*.0018,.0282-K*.0018)}const[Z,J]=D.out;for(let K=0;K<D.leaves*I;K++){const ot=Math.pow(Zo(),.75),$=R.getPoint(ot),U=Zo()*Math.PI*2,Q=D.spread*Math.sqrt(Zo())*(.65+.35*Math.sin(ot*23)),Y=Math.cos(U)*Q,lt=Zo()*Math.min(.42,D.spread*.7),dt=$.x-J*Y+Z*lt,st=$.y+Math.sin(U)*Q,tt=$.z+Z*Y+J*lt;st<.55||(Zo()<D.pink?be(g,dt,st,tt,Zo()*6,Zo()*6,Zo()*6,b(Zo,.05,.08),Wo(Zo)):be(d,dt,st,tt,Zo()*6,Zo()*6,Zo()*6,b(Zo,.1,.16),Ke(Zo)))}}{const D=Yt(220654),R=Yt(220454),Z=(U,Q,Y)=>(T(U.x,U.y,U.z,Q.x,Q.y,Q.z,Y,Y*.5),Q),J=new rt,K=(U,Q,Y=!1,lt=1)=>{Z(U,Q,.004);const dt=R()*Math.PI*2,st=Math.ceil(5*Math.sqrt(I));for(let tt=0;tt<st;tt++){J.lerpVectors(U,Q,(tt+.55)/st);for(let O=0;O<3;O++){const nt=Ke(R,2).multiplyScalar(lt*b(R,.86,1.48));nt.r*=1.18,be(d,J.x,J.y,J.z,b(R,.51,1.83),dt+2.094*O+1.04*tt,b(R,-.54,.54),b(R,.075,.138),nt)}}if(Y){const tt=new me(.85,.046,.068);for(let O=0;O<4;O++)J.lerpVectors(U,Q,1-.053*O),be(m,J.x,J.y,J.z,b(R,.4,1.6),dt+2.4*O,.18,b(R,.023,.035),tt.clone().multiplyScalar(b(R,.81,1.25)))}},{inset:ot,height:$=.9}=gr;for(const U of gr.edges){const{len:Q,point:Y}=$s[U],lt=Q-(U===2?.7:U===8?1.06:.18);for(let dt=U===4?.7:.25;dt<lt;dt+=b(D,.12,.28)){const[st,tt]=Y(dt,ot+b(D,-.16,.16)),O=new rt(st,Po+$-.17,tt),nt=U===6?Q-dt:U===7?dt:2,it=.27+.73*Fe.smoothstep(nt,.17,.98),ct=(U===2&&dt>.52?.26:.15)*D(),at=Z(O,O.clone().add(new rt(.03,(.16+ct)*it,.01)),.009);for(let ft=0;ft<6;ft++){const vt=ft*2.4+dt,xt=ft%2===0,bt=xt?O.clone().lerp(at,.26+.1*ft):at,Tt=bt.clone().add(new rt(.13*Math.cos(vt),(b(D,.04,.19)+(xt?.06:0))*it,.13*Math.sin(vt)));K(bt,Tt,!1,xt?.66:.93)}}}for(const U of mo.shrubs){if(U.kind!=="oleander")continue;const[Q,Y]=U.at,lt=U.scale,dt=new rt(Q,Po-.02,Y);for(let st=0;st<11;st++){const tt=st*2.4,O=lt*b(D,.06,.36),nt=Z(dt,new rt(Q+O*Math.cos(tt),Po+lt*b(D,.89,1.33),Y+O*Math.sin(tt)),.017);q(nt.x,nt.y,nt.z,.16*lt,1.15);for(let it=0;it<12;it++){const ct=tt+it*2.4,at=lt*b(D,.09,.27),ft=nt.clone().add(new rt(at*Math.cos(ct),lt*b(D,.05,.3),at*Math.sin(ct)));K(nt,ft,D()<.14)}}}for(const U of[2,4]){const{point:Q,len:Y}=$s[U],lt=Yt(220600+U),dt=(st,tt,O)=>{const[nt,it]=Q(U===2?Y-st:st,ot+tt);return new rt(nt,Po+O,it)};for(let st=0;st<15;st++){const tt=st*2.4,O=.2+.046*st,nt=Z(dt(.62,0,O-.09),dt(.5,.14*Math.sin(tt),O+.052),.008);for(let it=0;it<6;it++){const ct=O+b(lt,.08,.23);K(nt,dt(b(lt,.43,.55),b(lt,-.21,.21),ct))}}}}{const D=Yt(22060409),R=Yt(22060410),Z=(wt,qt,Dt,mt)=>{const[At,St]=$s[wt].point(qt,Dt);return new rt(At,Po+mt,St)},J=(wt,qt,Dt)=>(T(wt.x,wt.y,wt.z,qt.x,qt.y,qt.z,Dt,Dt*.65),qt),K=new me(.75,.031,.038),ot=new me(.51,.57,.96),$=(wt,qt,Dt,mt,At)=>{J(wt,qt,.0045);const St=Math.ceil(5*Math.sqrt(I)),Nt=new rt,Ct=Ke(R,R()<.55?2:1).multiplyScalar(b(R,.79,1.46));Ct.r*=1.31,Ct.g*=.77;for(let Ht=0;Ht<St;Ht++){Nt.lerpVectors(wt,qt,(Ht+.7)/St);for(const ce of[-1,1])be(l,Nt.x,Nt.y,Nt.z,mt+b(R,-.46,.46),Dt+ce*b(R,.31,1.22),b(R,-.55,.55),b(R,.068,.099),Ct.clone().multiplyScalar(b(R,.83,1.32)));At&&Ht>=St-3&&be(m,Nt.x,Nt.y,Nt.z,b(R,.64,1.66),Dt+b(R,-1.3,1.3),Ht*1.4,b(R,.025,.046),At)}};for(const[wt,qt,Dt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:mt,dz:At}=$s[wt],St=Math.atan2(-At,mt),Nt=Z(wt,qt,.43,b(D,.27,.51)),Ct=J(Nt,Z(wt,qt,.075,b(D,.213,.285)),.011),Ht=b(D,-.074,.074),ce=J(Ct,Z(wt,qt+Ht,-.104,.182),.008);for(const le of[-1,0,1]){const qe=qt+Ht+le*b(D,.062,.126),Be=.06+Dt+(le===0?0:b(D,.015,.074));$(ce,Z(wt,qe,-.15,Be),St+le*.75,b(D,1.43,2.46)+(.075-Dt)*4)}}const U=mo.shrubs.find(wt=>wt.id==="np-terrace-oleander-1"),[Q,Y]=U.at,lt=Yt(22061125),dt=new rt(Q,Po-.02,Y);for(let wt=0;wt<11;wt++){const qt=wt*2.4,Dt=b(lt,.1,.355),mt=b(lt,1.31,1.87),At=(Ht,ce)=>new rt(Q+Ht*Math.cos(qt),Po+ce,Y+Ht*Math.sin(qt)),St=J(dt,At(Dt*.45,.79),.023),Nt=J(St,At(Dt,mt-.3),.015),Ct=J(Nt,At(Dt*.91,mt),.009);for(let Ht=0;Ht<12;Ht++){const ce=Nt.clone().lerp(Ct,Ht/11),le=qt+Ht*2.4,qe=b(lt,.1,.207),Be=ce.clone().add(new rt(qe*Math.cos(le),b(lt,.033,.208),qe*Math.sin(le)));$(ce,Be,Math.PI/2-le,b(lt,.46,1.53),Ht>5&&lt()<.26?K:void 0)}}const st=$s[16],tt=Math.atan2(st.dz,-st.dx),O=(wt,qt,Dt=.32)=>Z(16,st.len+wt,Dt,qt);let nt=O(.37,-.02);const it=Yt(22060438);for(let wt=1;wt<=11;wt++){const qt=1.91*(wt+b(it,-.23,.16))/11,Dt=nt;nt=J(Dt,O(.37+.063*Math.sin(wt*1.6),qt),.026-.0014*wt);for(let mt=0;mt<5;mt++){const At=(wt*5+mt)*2.4,St=b(it,.68,1),Nt=Dt.clone().lerp(nt,b(it,.08,.97)),Ct=.37+.215*St*Math.cos(At),Ht=.39+.133*St*Math.sin(At),ce=Math.min(1.95,Nt.y-Po+b(it,.06,.26)),le=O(Ct,ce,Ht);$(Nt,le,tt+At,.81);for(const qe of[-1,1]){const Be=O(Ct+qe*b(it,.036,.084),Math.min(2.04,ce+b(it,-.075,.174)),Ht+b(it,-.035,.047));$(le,Be,tt+At+qe*.83,b(it,.48,1.88),wt>3&&it()<.44?ot:void 0)}}}for(let wt=1;wt<=9;wt++){const qt=.37-.16*wt;nt=J(nt,O(qt,2.025+.024*Math.sin(wt)),.011);for(let Dt=0;Dt<5;Dt++){const mt=O(qt+b(D,-.11,.08),b(D,1.78,2.04),b(D,.285,.47));$(nt,mt,tt+b(D,-1.51,1.51),2.16,D()<.24?ot:void 0)}}const ct=Yt(22060960),at=Yt(22060961),ft=O(.54,-.025,.59),vt=new me(.93,.92,.92);for(const[wt,qt,Dt,mt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const At=J(ft,O(wt,qt,Dt),.012+.018*mt);q(At.x,At.y,At.z,mt*.72,1.23);const St=b(ct,-.087,.085);for(let Nt=0;Nt<17;Nt++){const Ct=Nt*2.4+qt*7,Ht=b(ct,-.6,1),ce=mt*Math.sqrt(1-Ht*Ht)*b(ct,1.04,1.38),le=O(wt+ce*Math.cos(Ct)+St*Ht,qt+mt*Ht*1.38,Dt+ce*Math.sin(Ct)),qe=qt>.36&&ct()<(qt>1?.64:.29);if($(At,le,tt+Ct,b(ct,.48,1.54),qe?ct()<.35?vt:ot:void 0),qe&&Ht>-.35){const Be=le.clone().sub(At).normalize(),Ye=at()<.42?4:2;for(let Pe=0;Pe<Ye;Pe++){const Ce=Ct+Pe*2.4,e0=le.clone().addScaledVector(Be,b(at,.024,.041));e0.x+=.021*Math.cos(Ce),e0.z+=.021*Math.sin(Ce),e0.y+=b(at,-.012,.012),J(le,e0,.0018),be(m,e0.x,e0.y,e0.z,b(at,.62,1.63),Ce,b(at,-.55,.55),b(at,.028,.042),at()<.49?vt:ot)}}}}const xt=Yt(22040670);for(const{joint:wt,side:qt,node:Dt}of Ee){const mt=wt.y>3.81,At=wt.y<2.87,St=qt<0?.024:-.114,Nt=J(wt,Dt(St,wt.y+.063,.28),.013);if(mt||At){const Ct=J(Nt,Dt(.16,wt.y+.034,.47),.009),Ht=mt?.134:.107;q(Ct.x,Ct.y,Ct.z,Ht,.92);for(let ce=0;ce<19;ce++){const le=ce*2.4,qe=Dt(.21+.162*Math.cos(le),wt.y+b(xt,-.034,.144),.52+.172*Math.sin(le));$(Ct,qe,le,b(xt,.5,1.79))}}for(let Ct=0;Ct<12;Ct++){const Ht=b(xt,-.052,.207),ce=mt||At?b(xt,.064,.42):St+b(xt,-.032,.022),le=Dt(ce,wt.y+Ht,b(xt,.35,.62));J(Nt,le,.005);const qe=Math.ceil(8*Math.sqrt(I)),Be=(mt||wt.y>3.46||At)&&xt()<(mt?.72:.28),Ye=Ct*2.4;for(let Pe=0;Pe<qe;Pe++){const Ce=Nt.clone().lerp(le,(Pe+.72)/qe);be(l,Ce.x,Ce.y,Ce.z,b(R,.48,1.91),Ye+2.4*Pe,b(R,-.63,.63),b(R,.058,.088),Ke(R,1)),Pe%2===0&&be(l,Ce.x,Ce.y,Ce.z,b(R,.9,2.19),Ye+2.4*Pe+Math.PI,b(R,-.55,.55),b(R,.059,.087),Ke(R,2)),Be&&Pe>=qe-3&&be(g,Ce.x,Ce.y,Ce.z,R()*6,Ye+2.4*Pe,R()*6,b(R,.04,.059),Wo(R))}}}const bt=Yt(22060755),Tt=Z(0,.47,.48,-.025),Mt=J(Tt,Z(0,.38,.44,.31),.024);for(const[wt,qt,Dt,mt]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const At=J(Mt,Z(0,Math.max(.09,wt*.82),.22,Math.max(.3,Dt*.83)),.014),St=J(At,Z(0,wt,qt,.27+Math.max(0,Dt*.66)),.009),Nt=J(St,Z(0,wt,qt,Dt),.007);for(let Ct=0;Ct<12;Ct++){const Ht=Ct<4?At.clone().lerp(St,(Ct+1)/4):St.clone().lerp(Nt,(Ct-3)/8),ce=Ct*2.4+wt*3,le=b(bt,.086,.164),qe=Ht.clone().add(new rt(le*Math.cos(ce),b(bt,-.095,.17),le*Math.sin(ce)));if(qe.y<Po+.17&&(qt<0?qe.x=Math.max(qe.x,Z(0,wt,-.085,0).x):qe.z=Math.max(qe.z,Z(0,-.09,qt,0).z)),$(Ht,qe,ce,b(bt,.46,2.43)),bt()<mt){const Be=Wo(bt);for(let Ye=0;Ye<5;Ye++){const Pe=Ht.clone().lerp(qe,.6+.1*Ye);be(g,Pe.x,Pe.y,Pe.z,bt()*6,Ye*2.4,bt()*6,b(bt,.038,.064),Be)}}}}}const Ac=new Cr(1,1,2,6),Ic=Ac.getAttribute("position");for(let D=0;D<Ic.count;D++){const R=Math.floor(D/3)/6,Z=Ic.getX(D)*(.54+.65*Math.sin(Math.PI*R))*(1-.98*R**5);Ic.setXYZ(D,Z,R,-.19*R*R+.018*Math.abs(Z))}Ac.computeVertexNormals();{const D=Yt(29742363),R=Yt(22012972),Z=(it,ct,at)=>{const[ft,vt]=pt(De,it,ct);return new rt(ft,at,vt)},J=(it,ct)=>it+ct>2.45&&it-ct<4.27||it+ct>6.31&&it-ct<8.11,K=new rt,ot=Math.round(6+7*I);for(const it of tc){const ct=it>6?.713:it<3?.69:.644;for(const at of[-.3,0,.3]){const ft=it+at,vt=J(ft,.32)?.968:1.015,xt=Z(ft,vt,.316),bt=Z(ft,vt,b(D,.363,.384)),Tt=Z(ft+b(D,-.033,.033),vt,b(D,.495,.527));T(xt.x,xt.y,xt.z,bt.x,bt.y,bt.z,.015,.012),T(bt.x,bt.y,bt.z,Tt.x,Tt.y,Tt.z,.012,.007);const Mt=b(D,.83,1.27),wt=ct+b(D,-.018,.023)+(ft>7.59?.084:0);for(const[qt,Dt,mt]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[wt,.975,2]]){const At=qt<.48?bt:Tt;for(const St of[-.154,-.052,.052,.154]){const Nt=ft+St+b(D,-.022,.022),Ct=Z(Nt,Dt+b(D,-.014,.014),qt+b(D,-1,1)*(mt?.031:.008));T(At.x,At.y,At.z,Ct.x,Ct.y,Ct.z,.0045,.0017);const Ht=R()*Math.PI*2;for(let ce=0;ce<ot;ce++){K.lerpVectors(At,Ct,b(R,.59,1));const[le,qe]=ge(De,K.x,K.z),Ye=J(le,.17)?Dt>1.1?.498-K.y:1.111-qe:1.34-qe,Pe=.89*Math.min(qe-.797,Ye),Ce=b(R,.095,.133)*Math.pow(.5/I,.27),e0=Ke(R,2).multiplyScalar(Mt*(.77+.21*mt)*b(R,.78,1.33));e0.r*=1.27;const l0=mt?b(R,.61,1.98)-.14*mt:b(R,.62,1.69);be(l,K.x,K.y,K.z,l0,Ht+ce*2.4,b(R,-.44,.44),Math.min(Ce,Pe,(K.y-.322)*(mt?2.35:4.45)),e0)}}}}}const $=(it,ct,at,ft,vt)=>{const xt=Z(ct,at,ft);return T(it.x,it.y,it.z,xt.x,xt.y,xt.z,vt,vt*.72),xt},U=Yt(31722974),Q=Yt(31712363),Y=(it,ct,at,ft,vt)=>{const xt=$(it,ct,at,ft,.014);for(let bt=0;bt<10;bt++){const Tt=it.clone().lerp(xt,b(U,.44,1)),[Mt,wt]=ge(De,Tt.x,Tt.z),qt=bt*2.4+b(U,-.4,.4),Dt=$(Tt,Mt+Math.cos(qt)*vt,Fe.clamp(wt+Math.sin(qt)*.096,.948,J(Mt,.32)?.961:1.159),Tt.y+b(U,-.09,.155),.004),mt=Dt.y>1.41&&Q()<.33,At=b(Q,.109,.151)*(mt?.82:1),St=b(Q,.69,1.22),Nt=7+Math.round(2*I);for(let Ct=0;Ct<Nt;Ct++){const Ht=qt+(Ct+b(Q,-.17,.17))*Math.PI*2/Nt,ce=mt?Ke(Q,2).multiplyScalar(1.63):new me(.039,.095,.058);ce.multiplyScalar(St*b(Q,.78,1.25));const le=b(Q,1.05,2.07)-(mt?.54:0);be(p,Dt.x,Dt.y,Dt.z,le,Ht,b(Q,-.19,.19),At*b(Q,.81,1),ce)}}},lt=$(Z(5.773,1.144,.316),5.773,1.144,.64,.047),dt=$(lt,6.045,.942,.918,.037),st=$(dt,5.893,1.104,1.18,.028),tt=$(st,5.985,1.077,1.57,.022),O=$(dt,6.264,.96,1.21,.025),nt=$(O,6.372,.951,1.568,.019);Y(lt,5.59,1.079,.844,.134),Y(dt,5.648,1.04,.939,.121),Y(st,5.664,1.096,1.369,.134),Y(tt,5.728,1.109,1.765,.134),Y(tt,6.111,1.026,1.685,.143),Y(nt,6.243,.954,1.831,.132),Y(nt,6.521,.958,1.725,.135),Y(O,6.495,.948,1.324,.127),Y(O,6.124,1.022,1.323,.141)}ee();const er=Wh.find(D=>D.id==="o13");j.push({x:er.x,z:er.z,r:.3});const[td,ed]=ge(De,er.x+rc[0],er.z+rc[1]),ml=(D,R)=>Math.hypot(D+td,R-ed)-.28,_c=(D,R)=>D-6.46-.75*Math.max(0,R-2.4);(()=>{const D=Yt(3170755),R=Yt(3170756),Z=(Q,Y,lt)=>{const[dt,st]=pt(De,-Q,Y);return new rt(dt,lt,st)},J=(Q,Y,lt)=>(T(Q.x,Q.y,Q.z,Y.x,Y.y,Y.z,lt,lt*.43),Y),K=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],ot=Yt(3170180),$=Yt(3169075),U=new rt;for(const[Q,Y,lt]of K){const dt=Y>2.2,st=J(Z(Q,Y,-.009),Z(Q,Y,lt*.21),.008),tt=D()*Math.PI*2,O=D()>.45,nt=(it,ct)=>Math.min(ct-1.185-.038*it,_c(it,ct)*.8,ml(it,ct),3.36-ct,8.78-it,dt?ct-2.09:Math.hypot(7.28-it,Math.max(0,1.66-ct))-.255);for(let it=0;it<12;it++){const ct=tt+it*2.4,at=b($,.145,.224),ft=Q+Math.cos(ct)*at,vt=Y+Math.sin(ct)*at;if(nt(ft,vt)<.044)continue;const xt=J(st,Z(.38*Q+.62*ft,.38*Y+.62*vt,lt*b($,.28,.56)),.005),bt=J(xt,Z(ft,vt,b($,.016,.082)),.003),Tt=Math.ceil(12*Math.sqrt(I));for(let Mt=0;Mt<Tt;Mt++){U.lerpVectors(xt,bt,(Mt+$())/Tt);const[wt,qt]=ge(De,U.x,U.z),Dt=Math.min(.85*nt(-wt,qt),U.y+.024,b($,.072,.127));if(Dt<.023)continue;const mt=Ke($,2).multiplyScalar(b($,.36,.73));mt.g*=.79,be(p,U.x,U.y,U.z,b($,.75,2.61),ct+Mt*2.4,$()-.5,Dt,mt)}}for(let it=0;it<10;it++){const ct=tt+it*2.4,at=Q<7&&Y<1.68&&it%3===1,ft=b(D,.128,.215)+(at?.058:0),vt=Q+ft*Math.cos(ct),xt=Math.max(6.53,dt?vt:Math.min(at?7.012:6.964,vt)),bt=Math.max(dt?2.17:1.221+.038*xt,Y+ft*Math.sin(ct));if(ml(xt,bt)<.087||_c(xt,bt)<.095)continue;const Tt=it%3!==0,Mt=lt*b(D,Tt?.84:.34,Tt?1.09:.71)+(Tt?.031:0),wt=J(st,Z(xt,bt,Mt),.0036);for(let qt=0;qt<13;qt++){U.lerpVectors(st,wt,b(R,.19,Tt?.93:.99));const[Dt,mt]=ge(De,U.x,U.z),At=Math.min(nt(-Dt,mt),U.y);if(At<=.018)continue;const St=Ke(R,1).multiplyScalar(b(R,.81,1.54));St.r*=1.61,St.g*=.81,St.b*=1.22,be(p,U.x,U.y,U.z,b(R,.51,2.13),ct+qt*2.4,b(R,-.65,.65),Math.min(.86*At,b(R,.082,.143)),St)}if(R()<(Tt?O?.97:.82:.45)){const qt=(O?new me(1.35,.238,1.34):new me(.89,.104,.91)).multiplyScalar(b(R,.78,1.04)),Dt=b(R,.024,.037);be(m,wt.x,wt.y,wt.z,b(R,.12,.66),ct,b(R,-.46,.46),Dt,qt.clone().multiplyScalar(.31));for(let mt=0;mt<4;mt++){const At=ct+1.57*mt,St=Dt*.44,Nt=Fe.smoothstep(Math.cos(At+3*xt-2*bt),.12,.92),Ct=qt.clone().lerp(new me(1.92,.94,1.72),.86*Nt);be(m,wt.x+St*Math.sin(At),wt.y+.011,wt.z+St*Math.cos(At),b(ot,.41,1.19),At,.25,Dt*.66,Ct.multiplyScalar(b(ot,.76,1.35)))}(at||it%4===1)&&ot()>.29&&(U.lerpVectors(st,wt,b(ot,.68,.83)),be(m,U.x,U.y,U.z,b(ot,.21,.73),ct,.35,b(ot,.022,.034),qt.clone().multiplyScalar(.68)))}}}})();{const D=Yt(31692207);for(const[R,Z,J]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[K,ot]=pt(De,-R,Z);T(K,-.018,ot,K,.11,ot,.083,.062);for(let $=0;$<33;$++){const U=$/32,Q=U*1.42+b(D,.12,.24),Y=$*2.4,lt=De.cx*Math.sin(Y)+De.cz*Math.cos(Y),dt=-De.ax*Math.sin(Y)-De.az*Math.cos(Y),st=Math.min(lt<0?(Z-2.13)/-lt:1,dt<.75*Math.max(lt,0)?_c(R,Z)/(.75*Math.max(lt,0)-dt):1),tt=Math.min(J*b(D,.81,1.06),st*.81);Bo.set(Q,Y,b(D,-.24,.24),"YXZ"),ao.compose(Eo.set(K,.104-.06*U,ot),Jo.setFromEuler(Bo),ro.set(tt*1.94,tt,tt));const O=new me(.126,.227,.181).lerp(new me(.095,.12,.048),U**3);f.add(ao,O.multiplyScalar(b(D,.68,1.34)))}}}const gl=new to(A0.geo,t.leaves),vl=new to(A0.geo,t.leaves),wl=new to(Yu(),t.bracts,!1),or=new to(new ks(1),t.bracts,!1),od=(D,R,Z,J)=>{const K=new _s().setFromEuler(new Rr(R,Z,0,"YXZ")),ot=D.x*11+D.z*7,$=(U,Q,Y,lt,dt,st,tt,O,nt)=>{Eo.set(Q,Y,lt).multiplyScalar(J).applyQuaternion(K).add(D),Jo.setFromAxisAngle(ro.set(0,1,0),dt).premultiply(K),U.add(ao.compose(Eo,Jo,ro.set(st,tt,O).multiplyScalar(J)),nt)};$(m,0,.11,0,ot,.29,.2,.29,new me(.187,.004,.018));for(let U=0;U<5;U++){const Q=ot+U*Math.PI*2/5,Y=Math.sin(3*Q);$(wl,0,0,0,Q,.953+.047*Y,.95+.21*Math.cos(Q),.98+.063*Y,new me(.8,.017,.032).multiplyScalar(.93+.21*Y))}$(or,0,.016,0,0,.143,.097,.143,new me(.18,.003,.012)),$(or,0,.397,0,0,.046,.47,.046,new me(.97,.12,.043));for(let U=0;U<12;U++){const Q=ot+U*2.4;$(or,.053*Math.sin(Q),.52+U*.021,.053*Math.cos(Q),Q,.042,.049,.055,U>9?new me(1.26,.13,.034):new me(1.42,.77,.088))}};for(const[D,R]of Wu.entries()){const Z=E?.8:I,J=Yt(31692017+D),K=At=>.29+.71*Fe.smoothstep(At,.55,1.13),ot=Yt(31692207+D),$=Yt(22073169+D),U=Yt(31691701+D),Q=Yt(3169123+D),Y=new rt,lt=new rt,dt=new rt,st=R.map(([At,St])=>new W0(At,St)),tt=st.slice(1).map((At,St)=>At.clone().sub(st[St]).normalize()),O=st.map((At,St)=>{const Nt=tt[Math.max(St-1,0)],Ct=tt[Math.min(St,tt.length-1)],Ht=1/(1+Nt.dot(Ct));return new W0(-Nt.y-Ct.y,Nt.x+Ct.x).multiplyScalar(Ht)}),nt=[{p:st[0],offset:O[0],s:0}];let it=0;for(let At=0;At<tt.length;At++){const St=st[At].distanceTo(st[At+1]),Nt=Math.ceil(St/.094);for(let Ct=1;Ct<=Nt;Ct++)nt.push({p:st[At].clone().lerp(st[At+1],Ct/Nt),offset:O[At].clone().lerp(O[At+1],Ct/Nt),s:it+St*Ct/Nt});it+=St}const ct=Yt(31690344+D),at=Array.from({length:Math.ceil(it/.54)+2},()=>ct()),ft=nt.map(({s:At})=>{const St=At/.54,Nt=Math.floor(St),Ct=Fe.lerp(at[Nt],at[Nt+1],Fe.smoothstep(St-Nt,0,1));return{open:Ct,height:.491+Ct**3*(D?.104:.152)+b(ct,-.014,.024),lean:b(ct,-.025,.025)}}),vt=Yt(31690917+D),xt=Yt(31690918+D),bt=(At,St,Nt,Ct)=>T(At.x,At.y,At.z,St.x,St.y,St.z,Nt,Ct,P);for(let At=1;At<nt.length;At+=2+Math.floor(3*vt())){const{p:St,offset:Nt,s:Ct}=nt[At],Ht=Nt.clone().normalize(),ce=(Ce,e0,l0)=>{const a0=Fe.clamp(Ce,-Ct-.038,it-Ct+.038);return new rt(St.x+a0*Ht.y+e0*Ht.x,l0,St.y-a0*Ht.x+e0*Ht.y)},le=ce(0,b(vt,-.072,.072),.442),qe=ce(b(vt,-.057,.057),b(vt,-.082,.082),b(vt,.5,.6)),Be=b(vt,.025,.041);bt(le,qe,Be,Be*.84);const{open:Ye,height:Pe}=ft[At];for(let Ce=0;Ce<5;Ce++){const e0=Ce*2.4+Ct+b(vt,-.52,.52),l0=Math.sin(e0),a0=Math.cos(e0),h0=ce(l0*.146,a0*.138,b(vt,.558,.711)),v0=ce(l0*.251,a0*.164,b(vt,.946,1.075));bt(qe,h0,Be*.53,.011),bt(h0,v0,.011,.006);const j0=ce(l0*.32-a0*.091,a0*.22+l0*.063,Math.max(.539,Pe+b(xt,-.04,.226)));bt(h0,j0,.009,.004);for(let lo=0;lo<2;lo++){const go=h0.clone().lerp(j0,b(xt,.48,1)),Ko=b(xt,.155,.262)*(lo===0||a0>0?1:-1),ea=l0*.287+b(xt,-.19,.18),sr=ce(ea,Ko,Math.max(.515,j0.y+b(xt,-.166,.123)));if(bt(go,sr,.005,.002),xt()<Ye*.37)continue;const nr=Math.ceil((16-5*Ye)*Math.sqrt(Z));for(let oa=0;oa<nr;oa++){const en=go.clone().lerp(sr,b(xt,.29,1)),ad=Math.min(en.y-.468,b(xt,.061,.103)),rd=b(xt,.48,2.79),cd=xt()-.5,kl=Ke(xt,2).multiplyScalar(b(xt,.18,.47)).lerp(new me(.036,.039,.027),.41);if(E){const id=-(Ht.x*De.ax+Ht.y*De.az)*Ko;if(J()>(id>.02?1:.61))continue;kl.multiplyScalar(K(en.y))}be(l,en.x,en.y,en.z,rd,e0+oa*2.4,cd,ad,kl)}}}}const Tt=new Qo(2,2,2,nt.length-1,8,8).toNonIndexed(),Mt=Tt.getAttribute("position"),wt=new Float32Array(Mt.count);for(let At=0;At<Mt.count;At++){const St=Math.round((Mt.getX(At)+1)*.5*(nt.length-1)),{p:Nt,offset:Ct,s:Ht}=nt[St],ce=.5*(Mt.getY(At)+1),le=Mt.getZ(At),qe=Math.min(Ht,it-Ht);wt[At]=qe;const Be=1-Fe.smoothstep(qe,0,.32),Ye=Fe.smoothstep(ce,0,.28),{height:Pe,lean:Ce,open:e0}=ft[St],l0=Pe+.042*le*le+le*(Ce+.034*e0),a0=.134+Ce*(1-ce)+Ye*(.109+.015*Math.sin(8*Ht+2*le)+.012*Math.sin(25*Ht+9*ce)-.029*ce**7),h0=a0*Math.sqrt(Math.max(0,1-le*le))*Be,v0=(D===0&&Ht<it*.5?.098:.153)*(1-Fe.smoothstep(qe,0,.68)),j0=Ht<it*.5?v0-h0:h0-v0,lo=Ht<it*.5?tt[0]:tt[tt.length-1],go=1.382+.031*Math.sin(3.42*Ht+D)+.022*Math.cos(10*Ht+le)-.054*le**6-.046*Be;Mt.setXYZ(At,Nt.x+lo.x*j0+Ct.x*le*a0,l0+(go-l0)*ce,Nt.y+lo.y*j0+Ct.y*le*a0)}Tt.computeVertexNormals(),w.push(Tt);const qt=new Ms,Dt=new rt,mt=new rt;for(let At=0;At<Mt.count;At+=3){qt.setFromAttributeAndIndices(Mt,At,At+1,At+2),qt.getNormal(Dt);const St=-(Dt.x*De.ax+Dt.z*De.az),Nt=St>.63&&Math.abs(Dt.y)<.69&&Math.min(wt[At],wt[At+1],wt[At+2])>.28,Ct=Math.floor(qt.getArea()*(Dt.y<-.6||St<-.33?154:694)*Z+ot());for(let Ht=0;Ht<Ct;Ht++){mt.lerpVectors(qt.a,qt.b,ot()).lerp(qt.c,1-Math.sqrt(ot()));const ce=.5+.3*Math.sin(4*mt.x+6*mt.z)+.2*Math.cos(10*mt.z+7*mt.x),le=Math.sin(14*mt.x+7*mt.z-13*mt.y),qe=ot()<.067+.12*ce+.163*Math.max(0,Dt.y),Be=S0(mt,qe,ot(),!0),Ye=Nt?Ds(mt):0;Be.multiplyScalar((.27+.47*mt.y)*(.52+.86*ce)*(.92+.15*le)*(1-.44*Ye));const Pe=Nt?Math.cos(8*mt.x-10*mt.z+5*mt.y)*Math.sin(14*mt.y+6*mt.z):0,Ce=(qe?.84:1.79)+.44*le+b(ot,-.61,.61)+Pe*.45,e0=Math.atan2(Dt.x,Dt.z)+.78*le+b(ot,-.89,.89),l0=Math.min(mt.y-.47,(qe?b(ot,.028,.066):b(ot,.039,.087))*(1-.39*Ye)),a0=b(ot,-.93,.93);if(E&&Be.multiplyScalar(K(mt.y)),(!E||qe||St>.43||Dt.y>.46||J()<.36)&&be(St>.43||qe?A0:l,mt.x,mt.y,mt.z,Ce,e0,a0,l0,Be),Nt&&mt.y>.604&&mt.y<1.34){mt.y>.68&&mt.y<1.23&&Q()<.048+.19*Ye&&Ws(mt,Dt,!0,Q);const h0=U()<.5?-1:1,v0=U()<.41?2:1;for(let j0=0;j0<v0;j0++){const lo=h0*(j0?-1:1)*b(U,1.08,2.77);Y.set(0,1,0).projectOnPlane(Dt).normalize().applyAxisAngle(Dt,lo).addScaledVector(Dt,b(U,.44,.91)).normalize(),lt.crossVectors(Y,Dt).normalize().applyAxisAngle(Y,b(U,-.52,.52)),dt.crossVectors(lt,Y);const go=b(U,.044,.093)*(1-.47*Ye)*(1+.21*Pe);ao.makeBasis(lt,Y,dt).scale(ro.set(go*b(U,.76,1.34),go,go*(1+.38*le))).setPosition(mt);const Ko=S0(mt,U()<.11,U(),!0);if(E){if(j0&&go<.079)continue;Ko.multiplyScalar(K(mt.y))}gl.add(ao,Ko.multiplyScalar((.38+.4*mt.y)*(.61+.67*ce)*(1-.37*Ye)))}}if(Nt&&mt.y>.68&&mt.y<.87&&N0()<.12+.23*Pe){const h0=new rt(Dt.x*.47,-1,Dt.z*.47).addScaledVector(new rt(Dt.z,0,-Dt.x),b(N0,-.69,.69)).normalize(),v0=mt.clone().addScaledVector(h0,b(N0,.068,.139));bt(mt,v0,.0033,.0012);for(let j0=0;j0<6;j0++){const lo=mt.clone().lerp(v0,(j0+1)/6),go=h0.clone().applyAxisAngle(Dt,(j0%2?1:-1)*b(N0,.24,1.36)),Ko=go.clone().cross(Dt).normalize().applyAxisAngle(go,b(N0,-.67,.67)),ea=Math.min(b(N0,.042,.086),(lo.y-.478)*.88);ao.makeBasis(Ko,go,Ko.clone().cross(go)).scale(ro.set(ea*b(N0,.84,1.18),ea,ea)).setPosition(lo),V0.add(ao,S0(lo,!1,N0(),!0).multiplyScalar(E?.78*K(lo.y):.78))}}if(!D&&mt.y>1.09&&Dt.y>.26&&$()<.008){const h0=mt.clone().addScaledVector(Dt,.065),v0=Math.atan2(Dt.x,Dt.z),j0=new rt(Math.cos(v0),0,-Math.sin(v0)),lo=mt.clone().lerp(h0,.48).addScaledVector(j0,.009);bt(mt,lo,.005,.004),bt(lo,h0,.004,.003);for(const go of[-1,1]){const Ko=lo.clone().addScaledVector(j0,.023*go).addScaledVector(Dt,.011);bt(lo,Ko,.0027,.0014),be(vl,Ko.x,Ko.y,Ko.z,1.29,v0+go*1.24,.18*go,.043,new me(.092,.137,.046))}od(h0,b($,.48,1.37),v0,b($,.044,.062))}}}}{const D=s0([-165.46,31.77],[3.83,-2.46]),R=(lt,dt,st,tt)=>[...ge(ye,...pt(D,lt,-st)),dt,tt],Z=Rt([R(3.49,Mo-.01,.289,.052),R(3.63,.91,.291,.045),R(3.71,1.31,.248,.039),R(3.96,1.77,.24,.046),R(3.86,2.11,.225,.037),R(3.73,2.48,.254,.043),R(3.38,2.68,.29,.031),R(3.11,2.77,.291,.027),R(2.86,2.79,.281,.023),R(2.72,2.96,.274,.019),R(2.23,3.04,.28,.015),R(1.9,3.18,.31,.009),R(1.47,2.95,.27,.004)]),J=Yt(31673169),K=Yt(31673170),ot=(lt,dt,st)=>T(lt.x,lt.y,lt.z,dt.x,dt.y,dt.z,st,st*.48,P),$=Z.getPoint(.25),U=Rt([[...ge(ye,$.x,$.z),$.y,.034],R(4.11,1.98,.182,.029),R(4.16,2.26,.192,.026),R(4.01,2.53,.243,.022),R(3.86,2.81,.269,.019),R(3.49,3.01,.291,.016),R(3.16,3.24,.312,.012),R(2.64,3.14,.29,.008),R(2.01,3.28,.32,.005)]),Q=Yt(31672207),Y=Yt(3167391);for(const[lt,dt]of[[Z.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[Z.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[U.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[Z.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const st=Rt([[...ge(ye,lt.x,lt.z),lt.y,.019],...dt.map(([tt,O,nt],it)=>R(tt,O,nt,.016-.003*it))]);for(let tt=0;tt<13;tt++){const O=st.getPoint((tt+.6)/13),[nt,it]=ge(D,O.x,O.z),[ct,at]=pt(D,Math.max(1.31,nt+b(Y,-.225,.17)),it-b(Y,.01,.178)),ft=new rt(ct,O.y+b(Y,-.1,.236),at);if(ot(O,ft,.005),!(tt<3||Y()<.23))for(let vt=0;vt<Math.ceil(23*I);vt++){const xt=O.clone().lerp(ft,b(Y,.23,1));be(p,xt.x,xt.y,xt.z,b(Y,.55,2.6),vt*2.4+tt,Y()-.5,b(Y,.056,.108),Ke(Y,1).multiplyScalar(b(Y,.58,1.16)))}}}Rt([R(3.57,Mo-.01,.329,.029),R(3.81,.91,.297,.023),R(3.92,1.24,.318,.02),R(3.9,1.58,.295,.026),[...ge(ye,$.x,$.z),$.y,.027]]);for(const[lt,dt]of[[$,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[$,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[Z.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[U.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[Z.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[Z.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[Z.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const st=lt.y>2.4,tt=Rt([[...ge(ye,lt.x,lt.z),lt.y,st?.019:.008],...dt.map(([O,nt],it)=>R(O,nt,nt>3.3?.448:.312,.004+(st?.014:.004)*(1-(it+1)/dt.length)))]);for(let O=0;O<dt.length*2;O++){const nt=tt.getPoint((O+1)/(2*dt.length)),[it,ct]=ge(D,nt.x,nt.z),[at,ft]=pt(D,Math.min(4.47,Math.max(st?1.27:3.58,it+(O%2?1:-1)*b(Q,.095,.273))),ct-b(Q,.043,.109)),vt=new rt(at,Math.min(4.02,nt.y+b(Q,-.084,.23)),ft);if(ot(nt,vt,st?.006:.003),!st)continue;const xt=Math.ceil(14*I);for(let bt=0;bt<xt;bt++){const Tt=nt.clone().lerp(vt,(bt+.5)/xt);be(l,Tt.x,Tt.y,Tt.z,b(Q,.43,2.5),O+bt*2.4,Q()*6,b(Q,.054,.104),Ke(Q,1).multiplyScalar(.73)),it<1.72&&bt>=xt-4&&be(g,Tt.x,Tt.y,Tt.z,Q()*6,bt*2.4,Q()*6,b(Q,.039,.064),Wo(Q).multiplyScalar(.68))}}}for(const[lt,dt,st]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const tt=U.getPoint(lt),[O,nt]=ge(D,tt.x,tt.z),it=(at,ft,vt)=>{const[xt,bt]=pt(D,O+at,nt-vt);return new rt(xt,Math.min(3.34,tt.y+ft),bt)},ct=it(.66*dt,.45*st,.044);ot(tt,ct,.005);for(let at=0;at<6;at++){const ft=it(dt+b(Q,-.11,.11),st+b(Q,-.13,.09),b(Q,.05,.17));ot(ct,ft,.003);for(let vt=0;vt<Math.ceil(9*I);vt++){const xt=ct.clone().lerp(ft,Q());be(d,xt.x,xt.y,xt.z,b(Q,.78,2.4),vt*2.4+at,Q()*6.28,b(Q,.067,.106),Ke(Q,1))}if(lt>.84)for(let vt=0;vt<5;vt++){const xt=ft.clone().lerp(ct,b(Q,0,.29));be(g,xt.x,xt.y,xt.z,Q()*6,2.4*vt,Q()*6,b(Q,.041,.063),new me(.58,.038,.171).multiplyScalar(b(Q,.74,1.29)))}}}for(let lt=0;lt<22;lt++){const dt=Z.getPoint(.46+.54*lt/22),[st,tt]=ge(D,dt.x,dt.z),O=(ft,vt,xt)=>{const[bt,Tt]=pt(D,Math.min(4.24,st+ft),tt-xt);return new rt(bt,Math.min(3.36,dt.y+vt),Tt)},nt=lt%3===0?1:-1,it=st>3.72?.21:.45,ct=O(nt*b(J,.04,.18),b(J,.055,.27),b(J,.025,.075));ot(dt,ct,.006);const at=lt>7&&J()<.35;for(let ft=0;ft<4;ft++){const vt=O(nt*b(J,.13,it),b(J,st>3?.15:-.14,.52),b(J,.045,.171));ot(ct,vt,.003);const xt=Math.ceil(10*I);for(let bt=0;bt<xt;bt++){const Tt=ct.clone().lerp(vt,(bt+.72)/xt);be(d,Tt.x,Tt.y,Tt.z,b(K,.45,2.57),bt*2.4+lt,K()*6.28,b(K,.064,.105),Ke(K,1)),at&&bt>=xt-2&&be(g,Tt.x,Tt.y,Tt.z,K()*6,bt*2.4,K()*6,b(K,.033,.054),Wo(K))}}}}{const D=Yt(317029740),R=(st,tt,O)=>{const[nt,it]=pt(De,st,tt);return new rt(nt,O,it)},Z=(st,tt,O)=>(T(st.x,st.y,st.z,tt.x,tt.y,tt.z,O,O*.57),tt),J=(st,tt,O)=>{const nt=D()*Math.PI*2;for(let it=0;it<5;it++){const ct=O?new me(.145,.196,.057):new me(.04,.086,.041);be(p,st.x,st.y,st.z,b(D,.68,2.19),nt+it*2.4,b(D,-.68,.68),tt*b(D,.67,1.19),ct.multiplyScalar(b(D,.68,1.43)))}},K=(st,tt,O)=>{const nt=st.clone().lerp(tt,.58);nt.y+=.082,Z(st,nt,.009),Z(nt,tt,.006);for(let it=0;it<9;it++){const ct=it<4?st.clone().lerp(nt,.19+.2*it):nt.clone().lerp(tt,(it-4)*.25),at=it*2.4+D(),ft=ct.clone().add(new rt(O*Math.cos(at),b(D,-.105,.146),O*Math.sin(at)));if(Z(ct,ft,.003),J(ft,.125,it>6),J(ft.clone().lerp(ct,.52),.103,!1),it<3||D()<.2)continue;const vt=new me(b(D,.42,.78),.021,b(D,.3,.62));for(let xt=0;xt<Math.ceil(6*Math.sqrt(I));xt++){const bt=ft.clone().lerp(ct,b(D,0,.46));bt.x+=b(D,-.033,.033),bt.z+=b(D,-.032,.032),be(g,bt.x,bt.y,bt.z,b(D,.33,2.66),xt*2.4,D()*6,b(D,.029,.055),vt.clone().multiplyScalar(b(D,.66,1.34)))}}},ot=R(-.152,-1.31,2.285),$=R(.064,-1.128,2.62),U=R(-.205,-1.745,2.285);for(const[st,tt,O]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])K(tt<-1.69?U:ot,R(st,tt,O),.139);for(const[st,tt,O]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])K($,R(st,tt,O),.115);K(R(.005,1.16,2.555),R(-.15,1.49,2.83),.15);for(let st=0;st<17;st++){const tt=2.4*st,O=R(-.38,-1.79,.013),nt=Z(O,R(-.44-.173*Math.cos(tt),-1.79+.27*Math.sin(tt),b(D,.119,.314)),.007);J(nt,.112,!0),J(nt.clone().lerp(O,.36),.1,!1)}const Q=(st,tt,O,nt,it)=>{const ct=R(st,tt,O),at=Z(ct,R(st+.019,tt-.035,O+.36*it),.023);for(let ft=0;ft<23;ft++){const vt=ft*2.4,xt=nt*b(D,.36,1),bt=R(st+xt*Math.sin(vt),tt+xt*Math.cos(vt),O+it*b(D,.45,1));Z(at,bt,.006);for(let Tt=0;Tt<4;Tt++)J(bt.clone().lerp(at,.19*Tt),.105,ft%4===0)}};Q(-.49,-3.975,0,.276,.397),Q(-.55,-4.53,0,.33,.534),Q(-.43,-1.78,.015,.213,.295),Q(1.255,1.077,.318,.138,.805),Q(1.835,1.073,.318,.127,1.08),Q(2.186,1.081,.318,.13,.916),K(U,R(-.345,-2.351,2.139),.123),K(U,R(-.426,-1.958,2.43),.154),K($,R(.224,-.465,2.736),.099);const Y=(st,tt,O)=>R(st,tt+f0(-st),O),lt=Yt(3170175),dt=(st,tt,O)=>{const nt=st.clone().lerp(tt,.61);nt.y+=b(lt,.024,.079),Z(st,nt,.009),Z(nt,tt,.005);const it=Math.ceil(19*Math.sqrt(I));for(let ct=0;ct<it;ct++){const at=nt.clone().lerp(tt,lt()),ft=Math.min(at.y-.51,b(lt,.043,.082)),vt=new me(.058,.078,.043).multiplyScalar(b(lt,.27,.94));be(A0,at.x,at.y,at.z,b(lt,1.37,2.66),O+b(lt,-1.25,1.25),lt()-.5,ft,vt)}};for(let st=0;st<9;st++){const tt=-.52-.371*st,O=1.77+b(D,-.045,.045),nt=Z(Y(tt,O,.455),Y(tt+.05,O-.026,.637),b(D,.021,.038));for(let it=0;it<(st===5?1:4);it++){const ct=Y(tt+b(lt,-.16,.1),b(lt,1.368,1.465),b(lt,.558,.686));dt(nt,ct,Math.atan2(-De.cx,-De.cz))}for(let it=0;it<5;it++){const ct=Y(tt+b(D,-.2,.2),O+b(D,-.22,.24),b(D,.73,.88));Z(nt,ct,.014),it%2===0&&J(ct,.078,!1)}}for(let st=0;st<5;st++){const tt=1.57+st*.099,O=Y(-3.55-.107*Math.sin(st*.79),tt,.45),nt=Z(O,Y(-3.671,tt+b(D,-.074,.074),b(D,.53,.608)),.028);for(let it=0;it<4;it++){const ct=Z(nt,Y(b(D,-3.88,-3.61),tt+b(D,-.122,.122),b(D,.69,.79)),.016);it%2&&J(ct,.084,!1);const at=(st+D())*Math.PI/5,ft=Y(-3.6-.318*Math.sin(at),1.775-.315*Math.cos(at),b(D,.55,.68));Z(nt,ft,.007),st!==2&&it%2&&dt(nt,ft,Math.atan2(-De.ax,-De.az));const vt=Math.ceil((st===2?5:16)*Math.sqrt(I));for(let xt=0;xt<vt;xt++){const bt=ft.clone().lerp(nt,b(D,0,.56));be(A0,bt.x,bt.y,bt.z,b(D,.32,2.46),xt*2.4,D()-.5,Math.min(b(D,.056,.09),bt.y-.51),Ke(D,1).multiplyScalar(b(D,.37,.83)))}}}}for(const D of[gl,vl,F0,V0])for(let R=0;R<D.mats.length;R++)A0.mats.push(D.mats[R]),A0.cols.push(D.cols[R]);Eu({deckRow:[w0.x0+.6,Ol,w0.z1-.55],hedge:l,flower:m,cores:w,density:I,place:be,trunk:T});const xl=new to(Ac,t.fronds);{const D=Yt(22040816),R=(K,ot,$,U,Q)=>{const Y=$s[10],lt=Rt([0,.43,1].map(dt=>{const[st,tt]=Y.point(K+Q*dt*dt,ot+.065*dt),[O,nt]=ge(ye,st,tt);return[O,nt,Po-.04+($+.04)*dt,.049-.022*dt]}),M);for(let dt=0;dt<102;dt++){const st=dt/102,tt=U*b(D,.74,1.05)*(.77+.23*Math.sin(st*Math.PI)),O=new Y0().makeRotationFromEuler(new Rr(-st*2.68+b(D,-.13,.09),2.4*dt+D()*.19,b(D,-.18,.18),"YXZ"));O.scale(new rt(tt*.082,tt,tt)),O.setPosition(lt.getPointAt(1-.18*st/$));const nt=new me(.27,.32,.085).multiplyScalar(b(D,.71,1.26)*(1-.48*st));xl.add(O,nt)}};R(3.48,1.66,1.86,.46,.08),R(3.48,1.96,1.27,.51,-.05),R(-.11,1.81,2.2,.51,-.1);const Z=Yt(22060625),J=Yt(22040813);for(const K of[-1,1]){const ot=Ee.filter(O=>O.side===K).pop();if(!ot)continue;const{joint:$,node:U}=ot,Q=K<0,Y=(O,nt,it)=>(T(O.x,O.y,O.z,nt.x,nt.y,nt.z,it,it*.66),nt),lt=Y($,U(-.08,4.03,.54),.021),dt=new rt,st=(O,nt,it)=>{let ct=O;for(const[at,ft,vt]of nt){const xt=Y(ct,U(at,ft,vt),it);it*=.76;const bt=8+Math.floor(Z()*5);for(let Tt=0;Tt<bt;Tt++){const Mt=ct.clone().lerp(xt,(Tt+Z())/bt),wt=(Tt%2?1:-1)*b(Z,.11,.26),qt=Z()<.35,Dt=ft+b(Z,-.17,.17),mt=b(Z,.61,.96),At=Y(Mt,U(at+wt*.42,Math.max(3.92,Dt),mt),.005),St=Y(At,U(Fe.clamp(at+wt,Q?-1.1:-.74,.65),Math.max(3.85,Dt+(qt?-.2:.13)),mt+b(Z,-.13,.14)),.003),Nt=Z()<(Q?.73:.49),Ct=Math.ceil(9*Math.sqrt(I));for(let Ht=0;Ht<Ct;Ht++){const ce=(Ht+.83)/Ct;ce<.5?dt.lerpVectors(Mt,At,ce*2):dt.lerpVectors(At,St,ce*2-1);const le=2.4*Ht+Tt;for(const qe of[le,le+Math.PI])be(d,dt.x,dt.y,dt.z,b(J,.72,2.36),qe,b(J,-.61,.61),b(J,.082,.138),Ke(J,Ht<Ct/2?1:0));Nt&&Ht>=Ct-3&&be(g,dt.x,dt.y,dt.z,J()*6,le,J()*6,b(J,.054,.083),Wo(J))}}ct=xt}return ct},tt=st(lt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(Q){const O=st(tt,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);st(O,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),st(O,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),st(tt,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),st(lt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else st(tt,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),st(tt,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),st(tt,[[-.08,4.54,.77],[.03,4.79,.68]],.009),st(lt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const bl=[0,2,3,0,3,4,0,4,5,0,5,6],yl=D=>{const R=[];for(let Z=0;Z<8*D;Z+=8)R.push(Z,Z+1,Z+3,Z,Z+3,Z+5,Z,Z+5,Z+7);return R};s.add(x0.build("pool-strelitzia")),s.add(...A0.leafBatches("elena-gate-hedge",E?2:0,$0));const sd=x.reduce((D,R)=>D+R.getAttribute("position").count,0),Gc=x.reduce((D,R)=>D+(R.index??R.getAttribute("position")).count,0);{const D=Yt(22042206);for(const[R,Z]of Ze){const J=R===-178.87?1:-1,K=new da(1,12,3,0,Math.PI*2,0,Math.PI/2),ot=K.getAttribute("position");for(let $=0;$<ot.count;$++){const U=ot.getX($),Q=ot.getZ($),Y=ot.getY($),lt=.1*Math.sin(9*U+5*Q+R)+.06*Math.cos(11*Q-4*U),dt=(U*J>0?.335:.224)*U*(1+lt),st=(Q<0?.157:.216)*Q*(1-lt),tt=.023*Y*Y-.005+.035*lt*(1-Y);ot.setXYZ($,.919*dt+.395*st,tt,-.395*dt+.919*st)}K.computeVertexNormals(),K.translate(R,0,Z),x.push(K),T(R,-.012,Z,R+.018,.24,Z+.013,.119,.058);for(let $=0;$<18;$++){const U=2.4*$+b(D,-.18,.18),Q=$/17,Y=.045+.061*Q,lt=new me(.16,.21,.071).lerp(new me(.58,.36,.18),Q);Eo.set(R+Y*Math.sin(U),.005,Z+Y*Math.cos(U));const dt=.06+Q*Q*(.93+.37*Math.sin(3*U));Bo.set(dt,U,b(D,-.42,.42),"YXZ"),ro.set(b(D,.32,.6),(.49-.35*Q)*b(D,.79,1.18),.24),J<0&&ro.multiplyScalar(1+.39*Math.min(0,Math.cos(U))),f.add(ao.compose(Eo,Jo.setFromEuler(Bo),ro),lt.multiplyScalar(b(D,.62,1.23)))}}}for(;Q1.length<h.mats.length;)Q1.push(++Pc);h.geo.setAttribute("aSeed",new L2(Uint16Array.from(Q1),1));const nd=[wl.build("patio-hibiscus-petals"),or.build("patio-hibiscus-stamens"),...d.leafBatches("leaves",E?20:0,bl),...l.leafBatches("hedge-leaves",E?16:0,bl),p.build("big-leaves"),...g.leafBatches("bougainvillea",E?20:0,yl(3)),...m.leafBatches("flowers",E?24:0,yl(5)),i.build("fan-palms"),c.build("feather-palms"),v.build("feathery-trees"),f.build("blades"),h.build("lawn-tufts"),y.build("fallen-petals"),k.build("dry-leaves"),z.build("herbs"),Pt.build("elena-straps"),xl.build("north-terrace-yuccas")];if(u.vertexCount){const D=new r0(u.build(),t.ironBlack);D.castShadow=!0,D.receiveShadow=!0,s.add(D)}for(const D of nd)D&&s.add(D);const ta=(D,R,Z)=>{if(!D.length)return;const K=E&&(D===M||D===w||D===P||D===Jn)?Uu(D):void 0,ot=Xs(D),$=new r0(ot,R);return K&&Ou($,K),$.castShadow=!0,$.receiveShadow=!0,$.name=Z,s.add($),$};ta(M,t.bark,"trunks"),P.length&&ta(P,Jr(new me(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Jn.push(...Lt),ta(Jn,Jr(new me(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),ta(A,t.palmBark,"palm-trunks"),ta(G,t.foliageCore,"hedge-cores"),ta(w,t.foliageCore,"foliage-cores");const Ec=ta(x,t.soilMound,"soil-mounds");return Ec&&Gc&&Gc<Ec.geometry.index.count&&Hu(Ec,sd,Gc),{group:s,obstacles:j,emitters:_}}function Xs(t){const o=[],e=[],n=[],r=[];for(const a of t){const d=(a.index,a),l=o.length/3,p=d.getAttribute("position"),g=d.getAttribute("normal"),m=d.getAttribute("uv");for(let i=0;i<p.count;i++)o.push(p.getX(i),p.getY(i),p.getZ(i)),g?e.push(g.getX(i),g.getY(i),g.getZ(i)):e.push(0,1,0),m?n.push(m.getX(i),m.getY(i)):n.push(0,0);if(d.index)for(let i=0;i<d.index.count;i++)r.push(d.index.getX(i)+l);else for(let i=0;i<p.count;i++)r.push(l+i);a.dispose()}const s=new uo;return s.setAttribute("position",new G0(o,3)),s.setAttribute("normal",new G0(e,3)),s.setAttribute("uv",new G0(n,2)),s.setIndex(o.length/3>65535?new D2(r,1):new W2(r,1)),s.computeBoundingSphere(),s}let K0=[],Fa=[];function Is(t,o,e,n,r=28){const s=new dc(t.map(([a,d])=>new W0(a,d)),r);return s.translate(o,e,n),s}function Li(t,o,e=0){for(const n of ms)if(yn(n,t,o).d<=n.hw+e)return!0;for(const n of Uo)if(os(n,t,o,e))return!0;return t>w0.x0-e&&t<w0.x1+e&&o>w0.z0-e&&o<w0.z1+e}function Qu(){const t=[];for(const e of ms)for(const n of O5(e,e.front))t.push([$o(n)]);t.push([$o(E0(ye,-2.6,fs+.01,-n0-.3,n0+.3))]);for(const{side:e,bays:n}of r1)for(const r of n)t.push([$o(E0(ye,r-ka/2-.04,r+ka/2+.04,e*(n0+.25),e*(n0+$1+.12)))]);t.push([$o(E0(ye,Q0.a0,Q0.a1,-Q0.hw,Q0.hw))]),t.push([$o(E0(ye,So.a0-.01,So.a1+.3,-1.7-.32,So.hw+.32))]),t.push([$o(E0(po,-1,cs+1.05,-L0-.3,L0+.3))]),t.push([$o([[w0.x0,w0.z0],[w0.x1,w0.z0],[w0.x1,w0.z1],[w0.x0,w0.z1]])]);for(const e of ac)t.push([$o(e)]);t.push([$o(rl)]),t.push([$o(E0(K1,-.4,4.55,-.6,.6))]),t.push([$o(E0(J0,-1.2,rs+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([$o(o)]),t}function $o(t){const o=t.map(r=>[r[0],r[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function b2(t,o,e){for(const n of t){if(!C0(o,e,n[0]))continue;let r=!1;for(let s=1;s<n.length;s++)C0(o,e,n[s])&&(r=!0);if(!r)return!0}return!1}function qo(t){return(o,e,n,r,s,a,d)=>{const l=(e+n)/2,p=(r+s)/2,g=t.p[0]+t.d[0]*l+t.n[0]*p,m=t.p[1]+t.d[1]*l+t.n[1]*p;o.obox(g,m,t.d[0],t.d[1],Math.abs(n-e),Math.abs(s-r),a,d)}}function t4(t){const o=mo.roofFixtures.find(i=>i.id==="np-nw-roof-water-tanks"),[e,n]=o.at,r=o.turn*Math.PI/180,s=Math.cos(r),a=Math.sin(r),d=o.height+.963-.82;t.painted.obox(e,n,s,-a,1.98,.96,6.19,d+.14);const l=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],p=(i,c)=>new rt(e+s*i+a*c,d+.3,n-a*i+s*c),g=18;for(const i of[-.48,.48]){const c=p(i,0),f=Is(l,c.x,d,c.z,g),{position:v,normal:h,uv:w}=f.attributes,x=t.painted.vertexCount;for(let k=0;k<v.count;k++)t.painted.vertex([v.getX(k),v.getY(k),v.getZ(k)],[h.getX(k),h.getY(k),h.getZ(k)],w.getX(k),w.getY(k));const y=f.index;for(let k=0;k<y.count;k+=3)t.painted.tri(x+y.getX(k),x+y.getX(k+1),x+y.getX(k+2));f.dispose();for(const[k,z,S]of[[.41,.14,!1],[.15,1.29,!0]]){const u=Array.from({length:g},(M,P)=>{const A=2*Math.PI*P/g;return[c.x+k*Math.sin(A),c.z+k*Math.cos(A)]});t.painted.horizontal(u,d+z,S)}}const m=[p(-.48,.41),p(-.48,.5),p(.48,.5),p(.48,.41)];for(const i of m.slice(1,3))K0.push(new da(.025,8,6).translate(i.x,i.y,i.z));for(let i=1;i<m.length;i++)K0.push(new Mn(new R2(m[i-1],m[i]),1,.022,8,!1))}function e4(t,o,e,n,r,s){const a=(c,f)=>[o.p[0]+o.d[0]*c+o.n[0]*f,o.p[1]+o.d[1]*c+o.n[1]*f],d=a(e,.02),l=a(n,.02),p=a(n,s),g=a(e,s),m=r-s*.38;t.awning.quad([d[0],r,d[1]],[g[0],m,g[1]],[p[0],m,p[1]],[l[0],r,l[1]]),t.awning.quad([g[0],m,g[1]],[g[0],m-.2,g[1]],[p[0],m-.2,p[1]],[p[0],m,p[1]]);const i=qo(o);for(const c of[e+.05,n-.05])i(t.ironB,c-.01,c+.01,0,s,m-.02,m)}function o4(t,o,e,n,r){const s=qo(o),a=r/2;ps(t,s,e,.85,n+.1,n+2.15),s(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const f of[e-a+.1,e,e+a-.1])s(t.timberDark,f-.05,f+.05,0,.85,n-.3,n-.12);s(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let f=e-a+.04;f<=e+a-.03;f+=.12)s(t.ironB,f-.009,f+.009,.9,.92,n,n+.95);for(const f of[-1,1]){s(t.timber,e+f*a-.035,e+f*a+.035,0,.95,n+.95,n+1);for(let v=.08;v<.9;v+=.12)s(t.ironB,e+f*a-.009,e+f*a+.009,v-.009,v+.009,n,n+.95)}if(Sc(o))return;const d=(f,v)=>[o.p[0]+o.d[0]*f+o.n[0]*v,o.p[1]+o.d[1]*f+o.n[1]*v],l=n+2.55,p=d(e-a-.15,0),g=d(e+a+.15,0),m=d(e+a+.15,1.15),i=d(e-a-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([i[0],l-.42,i[1]],[m[0],l-.42,m[1]],[g[0],l,g[1]],[p[0],l,p[1]],[0,0],[r+.3,0],[r+.3,c],[0,c]),t.soffit.quad([p[0],l-.05,p[1]],[g[0],l-.05,g[1]],[m[0],l-.46,m[1]],[i[0],l-.46,i[1]]),s(t.terra,e-a-.15,e+a+.15,1.08,1.15,l-.5,l-.42);for(const f of[-1,1])s(t.timberDark,e+f*(a+.05)-.05,e+f*(a+.05)+.05,0,1.05,l-.5,l-.42),s(t.timberDark,e+f*(a+.05)-.04,e+f*(a+.05)+.04,0,.08,l-1.1,l-.42)}function s4(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new H1(t);return e.colorSpace=Ji,e.anisotropy=4,Ne({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function ui(t,o,e,n,r=t.pane){const s=n-.51,[a,d]=pt(o,e,0);for(const l of[-.077,.077])for(const p of[-.077,.077])o0(t.ironB,o,e+l-.006,e+l+.006,p-.006,p+.006,s,s+.245);if(o===ye){K0.push(Is([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,s+.202,d));for(const[m,i]of[[.252,.132],[.28,.084],[.345,.019]])K0.push(new un(i,.004,6,24).rotateX(Math.PI/2).translate(a,s+m,d));const l=E0(o,e-.074,e+.074,-.074,.074);for(let m=0;m<l.length;m++){const[i,c]=l[m],[f,v]=l[(m+1)%l.length];r.quad([i,s,c],[f,s,v],[f,s+.244,v],[i,s+.244,c])}t.ironB.horizontal(E0(o,e-.083,e+.083,-.083,.083),s+.244,!1);let p=E0(o,e-.09,e+.09,-.09,.09),g=s-.012;for(const[m,i]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=E0(o,e-m,e+m,-m,m);for(let f=0;f<4;++f){const v=(f+1)%4;t.ironB.quad([p[f][0],g,p[f][1]],[p[v][0],g,p[v][1]],[c[v][0],s-i,c[v][1]],[c[f][0],s-i,c[f][1]])}p=c,g=s-i}t.ironB.horizontal(p,g,!1)}else o0(t.pane,o,e-.074,e+.074,-.074,.074,s,s+.245);o0(t.ironB,o,e-.09,e+.09,-.09,.09,s-.012,s+.01),K0.push(Is([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,s+.245,d)),o===ye?K0.push(Is([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,s-.07,d)):K0.push(Is([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,s-.07,d))}function y2(t,o,e,n,r,s,a,d){const l=[o.d[0]*Math.cos(a)*d+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*d+o.n[1]*Math.sin(a)],p=o.p[0]+o.d[0]*e+o.n[0]*.03,g=o.p[1]+o.d[1]*e+o.n[1]*.03,m=p+l[0]*(n/2),i=g+l[1]*(n/2),c=[l[0]*d,l[1]*d];t.timber.obox(m,i,c[0],c[1],n,.035,r,r+.06),t.timber.obox(m,i,c[0],c[1],n,.035,s-.06,s);for(const f of[-1,1])t.timber.obox(m+l[0]*f*(n/2-.025),i+l[1]*f*(n/2-.025),c[0],c[1],.05,.035,r,s);for(let f=r+.08;f<s-.08;f+=.055)t.timber.obox(m,i,c[0],c[1],n-.08,.026,f,f+.035)}function Ao(t,o,e,n,r,s,a,d=t.timber){o(d,e,e+.05,a,a+.035,r,s),o(d,n-.05,n,a,a+.035,r,s),o(d,e,n,a,a+.035,r,r+.06),o(d,e,n,a,a+.035,s-.06,s);for(let p=r+.08;p<s-.08;p+=.055)o(d,e+.04,n-.04,a+.005,a+.035-.004,p,p+.035)}function cc(t,o,e,n,r,s,a,d=!1){const l=n/2+.06,p=.016,g=d?-.005:.01;for(let m=e-l+.05;m<=e+l-.04;m+=.105)o(t.ironG,m-p/2,m+p/2,a-p,a,r-.02,s+.02);for(const m of[r+.05,(r+s)/2,s-.05])o(t.ironG,e-l,e+l,a-p*1.4,a+.004,m-.012,m+.012),o(t.ironG,e-l-.01,e-l+.01,g,a,m-.01,m+.01),o(t.ironG,e+l-.01,e+l+.01,g,a,m-.01,m+.01);if(d)for(const m of[e-l,e+l])o(t.ironG,m-.008,m+.008,a-p,a,r-.02,s+.02);else for(let m=r+.2;m<s-.1;m+=.3)o(t.ironG,e-l-.008,e-l+.008,.02,a,m-.008,m+.008),o(t.ironG,e+l-.008,e+l+.008,.02,a,m-.008,m+.008);o(t.painted,e-l-.08,e+l+.08,0,a+.07,s+.03,s+.1),o(t.painted,e-l-.04,e+l+.04,0,a+.04,s+.1,s+.15),o(t.terra,e-l-.05,e+l+.05,0,a+.05,r-.1,r-.03)}function ps(t,o,e,n,r,s){const a=n/2,d=.17;o(t.glass,e-a,e+a,-.02,.006,r,s),o(t.painted,e-a-.12,e-a,0,d,r-.02,s+.12),o(t.painted,e+a,e+a+.12,0,d,r-.02,s+.12),o(t.painted,e-a-.12,e+a+.12,0,d,s,s+.12),o(t.painted,e-a-.17,e+a+.17,0,d-.03,s+.12,s+.17),o(t.timberDark,e-.02,e+.02,0,.02,r,s),o(t.timberDark,e-a,e+a,0,.02,r+(s-r)*.62,r+(s-r)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,d+.07,r-.06,r),o(t.painted,e-a-.1,e+a+.1,0,d-.02,r-.11,r-.06)}function n4(t,o,e,n,r){const s=n/2,a=2.12,d=r()<.7?t.timber:t.timberDark;o(d,e-s,e+s,-.04,0,0,a);const l=n>1.15?2:1,p=n/l;for(let g=0;g<l;g++){const m=e-s+g*p;for(let i=0;i<3;i++){const c=.18+i*.64;o(d,m+.09,m+p-.09,0,.022,c,c+.52)}o(t.ironB,m+p*(g===0?.85:.15)-.015,m+p*(g===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-s-.09,e-s,-.04,.1,0,a+.09),o(t.timberDark,e+s,e+s+.09,-.04,.1,0,a+.09),o(t.timberDark,e-s-.09,e+s+.09,-.04,.1,a,a+.09),o(t.painted,e-s-.24,e-s-.09,0,.2,0,a+.24),o(t.painted,e+s+.09,e+s+.24,0,.2,0,a+.24),o(t.painted,e-s-.24,e+s+.24,0,.2,a+.09,a+.24),o(t.terra,e-s-.05,e+s+.05,0,.34,0,.11),o(t.ceramic,e+s+.32,e+s+.54,0,.015,1.55,1.72),o(t.coir,e-s+.08,e+s-.08,.36,.86,0,.018),o(t.timberDark,e-s+.06,e+s-.06,.34,.36,0,.02),o(t.painted,e-s-.4,e-s-.32,0,.025,1.18,1.28),o(t.painted,e-s-.385,e-s-.335,0,.012,1.28,2.2),r()<.55&&(o(t.ironG,e+s+.3,e+s+.58,0,.1,1,1.32),o(t.ironB,e+s+.34,e+s+.54,.1,.106,1.24,1.26))}function Lh(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let r=-2;r<=2;r++)o(t.ironB,e-.1,e+.1,0,.035,n+r*.028-.006,n+r*.028+.006)}function Ri(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let r=.6;r<n-.3;r+=1.2)o(t.ironB,e-.06,e+.06,0,.05,r,r+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Rh(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function a4(t,o,e){const n=qo(o),r=(c,f,v=0)=>[o.p[0]+c*o.d[0]+v*o.n[0],f,o.p[1]+c*o.d[1]+v*o.n[1]],s=e?3.01:3.45,a=e?5.035:4.62,d=.1,l=-.17,p=e?.84:.76,g=e?.11:.98,m=g+p+(e?.3:.18),i=(c,f,v,h=v,w=o.H)=>{t.stucco.quadUV(r(f,h),r(c,v),r(c,w),r(f,w),[o.len-f,h],[o.len-c,v],[o.len-c,w],[o.len-f,w])};i(0,o.len,-.02,-.02,s),i(0,g,s),i(g+p,m,s),i(m+p,o.len,s);for(const c of[g,m]){const f=c+p;t.stucco.quad(r(c,s,l),r(c,s),r(c,a),r(c,a,l)),t.stucco.quad(r(f,s),r(f,s,l),r(f,a,l),r(f,a)),n(t.painted,c,f,l,.018,s-.036,s),t.painted.quad(r(c,s-.036),r(c,s-.036,.018),r(f,s-.036,.018),r(f,s-.036));const v=y=>a+4*d*y*(1-y);for(let y=0;y<12;y++){const k=c+p*y/12,z=c+p*(y+1)/12,S=v(y/12),u=v((y+1)/12);i(k,z,S,u),t.stucco.quad(r(k,S,l),r(k,S),r(z,u),r(z,u,l)),t.timberDark.quad(r(z,a-.04,l),r(k,a-.04,l),r(k,S,l),r(z,u,l))}t.glass.quad(r(f,s,l),r(c,s,l),r(c,a-.04,l),r(f,a-.04,l)),n(t.timberDark,c,f,l,-.08,a-.055,a-.024),t.timberDark.quad(r(c,a-.055,l),r(c,a-.055,-.08),r(f,a-.055,-.08),r(f,a-.055,l));for(const y of[c,f-.032])n(t.timberDark,y,y+.032,l,-.08,s,a-.055);const h=e?.385:.345,w=s+.014,x=a-.059;for(const y of[!1,!0]){const k=!e&&y&&c===g?80*Math.PI/180:0,z=Math.cos(k),S=Math.sin(k),u=y?f-.033-h*z:c+.033,M=-.073+h*S,P=(q,W,C)=>r(u+q*z+C*S,W,M-q*S+C*z),[A,,G]=P(0,0,0),j=qo({p:[A,G],d:[o.d[0]*z-o.n[0]*S,o.d[1]*z-o.n[1]*S],n:[o.n[0]*z+o.d[0]*S,o.n[1]*z+o.d[1]*S]}),_=y?f-.033:c+.033;for(const q of[w+.12,x-.17])n(t.ironB,_-.011,_+.011,-.092,-.052,q,q+.05);const I=.036,E=(q,W,C,F)=>{j(t.timber,q,W,-.019,.019,C,F),t.timber.quad(P(q,C,-.019),P(q,C,.019),P(W,C,.019),P(W,C,-.019))};E(0,I,w,x),E(h-I,h,w,x);const T=(w+x)/2,L=e?21:11;for(const[q,W]of[[w,w+.05],[T-.03,T+.03],[x-.05,x]])E(I,h-I,q,W);for(const q of[w+.05,T+.03])for(let W=0;W<L;W++){const C=q+.003+W*(e?.0425:.041),F=I,V=h-I;t.timber.quad(P(V,C,.015),P(F,C,.015),P(F,C+.032,-.014),P(V,C+.032,-.014)),t.timberDark.quad(P(F,C,.015),P(V,C,.015),P(V,C+.026,-.014),P(F,C+.026,-.014)),t.timberDark.quad(P(F,C+.026,-.014),P(V,C+.026,-.014),P(V,C+.032,-.014),P(F,C+.032,-.014))}}}}function r4(t,o){const e=qo(o),n=(x,y,k)=>[o.p[0]+x*o.d[0]+k*o.n[0],y,o.p[1]+x*o.d[1]+k*o.n[1]],r=(x,y,k,z,S,u,M)=>{e(x,y,k,z,S,u,M),x.quad(n(y,u,z),n(y,u,S),n(k,u,S),n(k,u,z))},s=2.96,a=5.16,d=o.len-.095,l=x=>o.len-.126*x,p=(x,y,k)=>{const z=I=>[n(0,I,0),n(o.len,I,0),n(l(.945),I,.945),n(0,I,.945)],[S,u,M,P]=z(y),[A,G,j,_]=z(k);x.quad(S,P,M,u),x.quad(A,G,j,_),x.quad(M,P,_,j),x.quad(P,S,A,_),x.quad(u,M,j,G)};p(t.painted,s-.17,s-.025),p(t.terra,s-.025,s),r(t.timberDark,0,d,.77,.895,a,a+.105),r(t.painted,0,d,.79,.946,a+.105,a+.21),r(t.painted,0,d,.93,.967,a+.116,a+.139);const g=[.19,1.31,2.52,d-.19];for(const x of g){r(t.timber,x-.05,x+.05,.78,.88,s,a-.068);for(const[y,k]of[[-.068,.079],[-.043,.114],[-.018,.15]])r(t.timberDark,x-k,x+k,.763,.895,a+y,a+Math.min(0,y+.025))}const m=(x,y)=>{r(t.timber,x,y,.803,.863,s+.845,s+.89),r(t.timber,x,y,.807,.859,s+.055,s+.09);const k=Math.ceil((y-x)/.115);for(let z=1;z<k;z++){const S=x+(y-x)*z/k;e(t.timberDark,S-.012,S+.012,.818,.848,s+.09,s+.845)}};let i=0;for(const x of g)m(i,x-.05),i=x+.05;m(i,d);const c=.99,f=o.H-.09,v=a+.21,h=x=>n(x*o.len/l(c),f-.085,0),w=x=>n(x,v-.085,c);t.soffit.quad(h(0),w(0),w(l(c)),h(l(c)));for(let x=0;x<17;x++){const y=l(c)/17,k=z=>.038*(1-Math.cos(z*Math.PI/3));for(let z=0;z<6;z++){const S=(x+z/6)*y,u=(x+(z+1)/6)*y,M=k(z),P=k(z+1),A=n(S*o.len/l(c),f+M,0),G=n(u*o.len/l(c),f+P,0),j=n(u,v+P,c),_=n(S,v+M,c);t.eaveClay.quad(A,G,j,_);const I=n(S,v+M-.032,c),E=n(u,v+P-.032,c);t.eaveClay.quad(E,I,_,j),t.painted.quad(w(u),w(S),I,E),!x&&!z&&t.painted.quad(w(S),h(S),A,_),x===16&&z===5&&t.painted.quad(h(u),w(u),j,G)}}}function c4(t,o,e){const n=qo(o),r=o.len;if(r<2.4)return;const s=Math.max(1,Math.floor((r-.6)/2.7)),a=r/s,d=H2.some(({facade:p})=>[o.p,o.q].every(([g,m])=>p.some(([i,c])=>Math.hypot(g-i,m-c)<.001))),l=o.H>4.5;for(let p=0;p<s;p++){const g=a*(p+.5),m=e(),i=m<.62&&e()<.55;if(!d&&m<.62?(ps(t,n,g,.8,1,2),i?(Ao(t,n,g-.41,g-.01,1.01,1.99,.03,t.shutterG),Ao(t,n,g+.01,g+.41,1.01,1.99,.03,t.shutterG)):(Ao(t,n,g-.98,g-.56,1.01,1.99,0,t.shutterG),Ao(t,n,g+.56,g+.98,1.01,1.99,0,t.shutterG))):!d&&m<.8&&(ps(t,n,g,.5,1.45,1.95),cc(t,n,g,.5,1.45,1.95,.1)),l&&e()<.85){const c=e()<.5;Rh(o.p,o.q)||(ps(t,n,g,.8,3.55,4.75),c?(Ao(t,n,g-.98,g-.56,3.56,4.74,0,t.shutterG),Ao(t,n,g+.56,g+.98,3.56,4.74,0,t.shutterG)):(Ao(t,n,g-.41,g-.01,3.56,4.74,.03,t.timber),Ao(t,n,g+.01,g+.41,3.56,4.74,.03,t.timber)))}e()<.3&&Lh(t,n,g+.9,.3)}r>3&&e()<.6&&Ri(t,n,r-.25,o.H)}function i4(t,o,e,n,r){t.stucco.obox(o,e,1,0,.6,.48,n,n+r),t.painted.obox(o,e,1,0,.7,.58,n+r,n+r+.06);for(const s of[-1,1])t.painted.obox(o+s*.24,e,1,0,.1,.4,n+r+.06,n+r+.3);t.terra.obox(o,e,1,0,.8,.66,n+r+.3,n+r+.36),t.roof.obox(o,e,1,0,.74,.6,n+r+.36,n+r+.44)}function l4(t,o,e,n){ps(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let r=e-.82;r<=e+.83;r+=.11)o(t.ironB,r-.007,r+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function h4(t,o,e,n,r,s){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=s.p[0]+s.d[0]*e+s.n[0]*.24,d=s.p[1]+s.d[1]*e+s.n[1]*.24;r.push({x:a,y:n+.14,z:d,hanging:!1})}function d4(t,o,e,n,r,s){const{at:a,y:d}=Ar.lamp,l=d-.12,p=d+.27,g=qo(o),m=(u,M,P)=>[o.p[0]+o.d[0]*(a+u)+o.n[0]*M,P,o.p[1]+o.d[1]*(a+u)+o.n[1]*M],[i,,c]=m(0,s,l);g(t.ironB,a-.05,a+.05,0,.025,l-.32,l-.035),g(t.ironB,a-.014,a+.014,.022,s+.012,l-.109,l-.085);const f=[[.018,-.29],[s-.16,-.2],[s-.04,-.13],[s,-.16],[s-.025,-.22],[s-.076,-.2],[s-.056,-.17]].map(([u,M])=>new rt(...m(0,u,l+M)));K0.push(new Mn(new Js(f),24,.011,6,!1)),K0.push(Is([[.016,0],[.025,.015],[.025,.057],[.044,.079]],i,l-.104,c));const v=new Oe,h=(u,M)=>[m(-u,s-u,M),m(u,s-u,M),m(u,s+u,M),m(-u,s+u,M)],w=h(.079,l),x=h(.142,p),y=h(.167,p+.03),k=h(.063,p+.164);for(let u=0;u<4;u++){const M=(u+1)%4;v.quad(w[u],w[M],x[M],x[u]),t.ironB.quad(y[u],y[M],k[M],k[u]);const P=new R2(new rt(...w[u]),new rt(...x[u]));K0.push(new Mn(P,1,.012,6,!1))}for(const[u,M,P]of[[.092,l-.026,l],[.17,p,p+.03],[.066,p+.164,p+.195]])g(t.ironB,a-u,a+u,s-u,s+u,M,P);K0.push(Is([[.035,0],[.034,.01],[.013,.026],[0,.04]],i,p+.195,c));const z=new r0(v.build(),Ne({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));z.name="elena-corner-frost",z.receiveShadow=!0;const S=new r0(Is([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],i,l,c,12),n.ceramicWhite);S.name="elena-corner-unlit-globe",e.add(z,S),r.push({x:i,y:l+.11,z:c,hanging:!1})}const f4=Zd.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Ci({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function p4(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function Ch(t,o,e,n){const r=(s,a)=>new rt(t.p[0]+t.d[0]*(o+s)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+s)+t.n[1]*n);for(const s of[-1,1]){const a=r(.049*s,0),d=new Js([r(0,-.094),a,r(0,.094)]);K0.push(new Mn(d,2,.008,6,!1))}}function u4(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function m4(t,o,e){const n=Po,r=n+2.035,s=.6,a=.495,d=.58,l=(m,i,c)=>[o.p[0]+m*o.d[0]+i*o.n[0],c,o.p[1]+m*o.d[1]+i*o.n[1]],p=(m,i,c,f,v)=>t.painted.quad(l(m,c,v),l(m,f,v),l(i,f,v),l(i,c,v)),g=t.timberDark.seed;for(const m of[.4,2.3]){const i=Math.min(Math.max(m,s),o.len-s);t.timberDark.seed=11,e(t.timberDark,i-a,i+a,-.006,.028,n,r),t.timberDark.seed=10;for(const f of[-1,1]){const v=i+f*a*.5;Ao(t,e,v-a*.5+.004,v+a*.5-.004,n+.024,r-.018,.026,t.timberDark),e(t.timberDark,v-.242,v+.242,.058,.069,n+.87,n+.928);const h=i+f*(a+d)*.5;e(t.painted,h-.0425,h+.0425,-.006,.11,n,r+.075)}e(t.painted,i-d,i+d,-.006,.132,n,n+.025);const c=f=>r-.105*((f-i)/a)**2;for(let f=0;f<16;f++){const v=i-a+f*a/8,h=v+a/8,w=c(v),x=c(h);t.painted.quad(l(h,.11,x),l(v,.11,w),l(v,.11,r+.075),l(h,.11,r+.075)),t.painted.quad(l(h,.11,x),l(h,0,x),l(v,0,w),l(v,.11,w))}e(t.painted,i-d,i+d,-.006,.145,r+.075,r+.115),p(i-d,i+d,.11,.145,r+.075)}t.timberDark.seed=g}const Fi=xn.find(t=>t.id==="6165501UF1366N_part5").ring,qr=Fi.slice(38,42),ga=xn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),ic=(t,o)=>t[0]===o[0]&&t[1]===o[1];function g4(t){for(let o=32;o<=36;o++)if(ic(t.p,Fi[o])&&ic(t.q,Fi[o+1]))return!0;return!1}const Fh=3.26;function v4(t,o){const e=Fh,n=e+.14,r=(h,w)=>{const x=Math.hypot(w[0]-h[0],w[1]-h[1]),y=[(w[0]-h[0])/x,(w[1]-h[1])/x],k=[y[1],-y[0]];return{p:h,q:w,d:y,n:k,len:x,H:o,kind:"pool"}},[s,a,d,l]=qr;for(const h of[r(s,a),r(a,d),r(d,l)])t.stucco.quad([h.q[0],e,h.q[1]],[h.p[0],e,h.p[1]],[h.p[0],o,h.p[1]],[h.q[0],o,h.q[1]]),Ni(t,h);const p=r(a,d),g=qo(p),m=(h,w)=>[a[0]+h*p.d[0]+w*p.n[0],a[1]+h*p.d[1]+w*p.n[1]],i=(h,w,x)=>{const[y,k]=m(h,w);return[y,x,k]},c=(h,w,x,y,k,z)=>h.quad(i(w,y,z),i(w,k,z),i(x,k,z),i(x,y,z)),f=[s,a,d,l,m(4.18,1.94),m(.045,1.94)];t.painted.horizontal(f,e,!1),t.terra.horizontal(f,n);for(let h=3;h<f.length;h++){const[w,x]=f[h],[y,k]=f[(h+1)%f.length];t.painted.quad([w,e,x],[y,e,k],[y,n,k],[w,n,x])}const v=(h,w,x,y,k)=>{const z=(A,G,j,_)=>[[A-.036,j],[A+.036,j],[A+.036,_],[A-.036,_]].map(([I,E])=>[h.p[0]+I*h.d[0]+E*h.n[0],G,h.p[1]+I*h.d[1]+E*h.n[1]]),S=z(w,e-.72,y+.021,y+.067),u=z(x,e,k-.021,k),M=t.timberDark,P=z(w,e-.774,y,y+.067);qo(h)(M,w-.036,w+.036,y,y+.067,e-.774,e-.72),M.quad(P[0],P[3],P[2],P[1]),M.quad(S[0],S[3],S[2],S[1]),M.quad(u[0],u[1],u[2],u[3]);for(let A=0;A<4;A++){const G=(A+1)%4;M.quad(S[A],S[G],u[G],u[A])}};v(r(ga[1],ga[2]),.0625,.306,.11,.173),v(r(ga[2],ga[3]),1.24,1.046,0,.203),g(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),c(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const h of[1,2.8]){const w=n+2.04;g(t.timberDark,h-.47,h+.47,-.003,.027,n,w);for(const x of[-1,1]){const y=h+.235*x;Ao(t,g,y-.231,y+.231,n+.015,w-.012,.026,t.timberDark),g(t.timberDark,y-.23,y+.23,.059,.072,n+.86,n+.919);const k=h+x*.5;g(t.painted,k-.03,k+.03,0,.081,n,w+.06)}g(t.painted,h-.47,h+.47,0,.081,w,w+.06),c(t.painted,h-.47,h+.47,.027,.081,w)}Nh(t,p,n,1.82,.18,[.3,2,3.81])}function Nh(t,o,e,n,r,s){const a=qo(o),d=(k,z,S)=>[o.p[0]+k*o.d[0]+z*o.n[0],S,o.p[1]+k*o.d[1]+z*o.n[1]],l=(k,z,S,u,M,P)=>k.quad(d(z,u,P),d(z,M,P),d(S,M,P),d(S,u,P)),p=e+2.08,g=e+2.7,m=e+2.22,i=n+.24,c=k=>g+(m-g)*k/i,f=e+.055,v=e+.83;for(const k of s)a(t.timberDark,k-.053,k+.053,n-.053,n+.053,e,p);const h=(k,z,S,u)=>{for(const M of[f,v])a(t.timberDark,k,z,S,u,M,M+.053),l(t.timberDark,k,z,S,u,M);for(let M=1;M<=9;M++){const P=u-S>z-k?(k+z)/2:k+(z-k)*M/10,A=u-S>z-k?S+(u-S)*M/10:(S+u)/2;a(t.timberDark,P-.019,P+.019,A-.019,A+.019,f+.053,v)}};for(let k=1;k<s.length;k++)h(s[k-1]+.053,s[k]-.053,n-.032,n+.032);for(const k of[s[0],s[2]])h(k-.032,k+.032,0,n-.053);const w=r+18*.21,x=k=>c(k)-.08,y=(k,z,S,u,M,P,A)=>{const G=[[z,u],[S,u],[S,M],[z,M]],j=G.map(([E,T])=>d(E,T,P(T))),_=G.map(([E,T])=>d(E,T,A(T)));k===t.roof&&t.roof.quad(j[0],j[1],j[2],j[3]);const I=k===t.roof?t.painted:k;I.quad(_[0],_[3],_[2],_[1]);for(let E=0;E<4;E++){const T=(E+1)%4;I.quad(_[E],_[T],j[T],j[E])}};y(t.roof,r,w,0,i,c,x),y(t.timberDark,r,w,n-.07,n+.07,x,()=>p);for(let k=0;k<7;k++){const z=s[0]+(s[2]-s[0])*k/6,S=u=>x(u)-.082;y(t.timber,z-.043,z+.043,0,n-.07,x,S),y(t.timber,z-.043,z+.043,n+.07,i-.018,x,S)}for(let k=0;k<18;k++){const z=r+(k+.5)*.21,S=i+.096+.008*Math.sin(4.1*k),u=(M,P,A=0)=>{const G=Math.PI*M/8;return d(z-(.098-A)*Math.cos(G),P,c(P)-.012+(.089-A)*Math.sin(G))};for(let M=0;M<8;M++){const P=u(M,S),A=u(M+1,S),G=u(M,S,.021),j=u(M+1,S,.021),_=i-.25;t.eaveClay.quad(u(M,_),u(M+1,_),A,P),t.eaveClay.quad(G,j,u(M+1,_,.021),u(M,_,.021)),t.eaveClay.quad(P,A,j,G),t.eaveClay.quad(u(M,_,.021),u(M+1,_,.021),u(M+1,_),u(M,_))}for(const M of[0,8]){const P=u(M,S),A=u(M,S,.021),G=u(M,i),j=u(M,i,.021);M===0?t.eaveClay.quad(G,P,A,j):t.eaveClay.quad(j,A,P,G)}}}function mi(t){const[,o]=mo.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function w4(t,o){const e=qo(o),n=3.35,r=1.18,s=(o.len-18*.21)/2,a=o.len-s;e(t.painted,s,a,-.01,r,n-.15,n);const d=(l,p)=>[o.p[0]+l*o.d[0]+p*o.n[0],n-.15,o.p[1]+l*o.d[1]+p*o.n[1]];t.painted.quad(d(s,0),d(s,r),d(a,r),d(a,0)),e(t.eaveClay,s,a,r-.01,r+.022,n-.025,n+.018);for(const l of[o.len/2-1.16,o.len/2,o.len/2+1.16]){ps(t,e,l,.79,n,n+2.05);for(const p of[-1,1]){const g=l+p*.39;e(t.timberDark,g-.032,g+.032,0,.089,n,n+2.06)}e(t.timberDark,l-.02,l+.02,.025,.083,n,n+2.03),e(t.timberDark,l-.38,l+.38,.025,.083,n+.94,n+.98)}Nh(t,o,n,r-.1,s,[s+.12,o.len/2,a-.12])}function Sc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function x4(t,o,e,n){const r=Po,s=2.91,a=.715,d=.935,l=(i,c,f)=>[o.p[0]+o.d[0]*(n+i)+o.n[0]*c,f,o.p[1]+o.d[1]*(n+i)+o.n[1]*c],p=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,r,s),t.timberDark.seed=10;for(let i=0;i<4;i++){const c=n-a+i*a/2;Ao(t,e,c+.004,c+a/2-.004,r+.018,s-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+a/2-.004,.059,.069,r+.86,r+.917)}t.timberDark.seed=p;for(const i of[-1,1]){const c=n+i*a,f=n+i*d;e(t.painted,Math.min(c,f),Math.max(c,f),-.006,.345,r,3)}const g=i=>s-.1*(i/a)**2;for(let i=0;i<16;i++){const c=a*(i/8-1),f=a*((i+1)/8-1),v=g(c),h=g(f);t.painted.quad(l(f,.345,h),l(c,.345,v),l(c,.345,3),l(f,.345,3)),t.painted.quad(l(f,.345,h),l(f,0,h),l(c,0,v),l(c,.345,v))}const m=(i,c,f,v)=>{e(t.painted,n-i,n+i,0,c,f,v),t.painted.quad(l(-i,0,f),l(-i,c,f),l(i,c,f),l(i,0,f))};m(1.04,.915,3,3.105),m(1.165,1.018,3.105,3.18)}function b4(t,o,e,n){if(!Sc(o))return;const r=3.4,s=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,r,s);for(const i of[-1,1]){const c=n+i*.212;Ao(t,e,c-.206,c+.206,r+.008,s-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,r+1.29,r+1.35)}const a=(i,c,f)=>[o.p[0]+o.d[0]*(n+i)+o.n[0]*f,c,o.p[1]+o.d[1]*(n+i)+o.n[1]*f],d=i=>s-.092*(i/.425)**2;for(let i=0;i<13;i++){const c=.85*(i/13-.5),f=.85*((i+1)/13-.5),v=d(c),h=d(f);t.painted.quad(a(f,h,.17),a(c,v,.17),a(c,s,.17),a(f,s,.17)),t.painted.quad(a(f,h,.17),a(f,h,0),a(c,v,0),a(c,v,.17))}const l=(i,c,f,v)=>{e(t.painted,n-i,n+i,0,c,f,v),t.painted.quad(a(-i,f,0),a(-i,f,c),a(i,f,c),a(i,f,0))};l(.61,.25,s+.17,s+.228),l(.533,.182,s+.228,s+.352),l(.688,.32,s+.352,s+.422);const p=(i,c,f)=>[a(-i,f,0),a(i,f,0),a(i,f,c),a(-i,f,c)],g=p(.56,.226,s+.422),m=p(.406,.136,s+.623);for(let i=1;i<4;i++){const c=(i+1)%4;t.painted.quad(g[i],g[c],m[c],m[i])}t.painted.quad(m[0],m[1],m[2],m[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let i=1;i<=13;i+=2)Ch(o,n-.91+i*.12,3.755,.91)}function y4(t,o){const e=mo.awnings.find(i=>i.id==="np-awning-blue-stripes"),n=qo(o),r=o.len/2,s=o.len*75/328,a=(i,c,f)=>[o.p[0]+o.d[0]*i+o.n[0]*c,f,o.p[1]+o.d[1]*i+o.n[1]*c],d=Po,l=d+e.height+e.drop,p=l+.17,g=Math.min(o.H-.35,5.54);for(const[i,c]of[[d,l-.44],[p,g]]){n(t.timberDark,r-s,r+s,-.01,.024,i,c+.105);for(let x=0;x<4;x++){const y=r-s+x*s/2;Ao(t,n,y+.005,y+s/2-.005,i,c,.022)}for(const x of[-1,1]){const y=r+x*(s+.105);n(t.painted,y-.105,y+.105,-.01,.155,i,c+.12)}const f=s+.21,v=x=>c+.095*(1-((x-r)/f)**2),h=i===p?.32:.21,w=i===p?.224:.2;for(let x=0;x<16;x++){const y=r-f+x*f/8,k=y+f/8,z=v(y),S=v(k),u=t.painted;u.quad(a(k,.16,S),a(y,.16,z),a(y,.16,z+.15),a(k,.16,S+.15)),u.quad(a(k,.16,S),a(k,0,S),a(y,0,z),a(y,.16,z)),u.quad(a(k,h,S+.15),a(y,h,z+.15),a(y,h,z+w),a(k,h,S+w)),u.quad(a(k,h,S+w),a(y,h,z+w),a(y,0,z+w),a(k,0,S+w)),u.quad(a(k,h,S+.15),a(k,.16,S+.15),a(y,.16,z+.15),a(y,h,z+.15))}for(const x of[-1,1]){const y=r+x*f;if(i===p){const k=(z,S,u)=>{const[M,P]=x>0?[0,z]:[z,0];t.painted.quad(a(y,M,S),a(y,P,S),a(y,P,u),a(y,M,u))};k(.16,c,c+.15),k(h,c+.15,c+w)}else n(t.painted,y-.006,y+.006,0,.21,c,c+.2)}}const m=(i,c,f,v,h,w,x)=>{n(i,c-f,c+f,v,h,w,x),i.quad(a(c-f,v,w),a(c-f,h,w),a(c+f,h,w),a(c+f,v,w))};for(const i of[-1,1]){const c=r+i*(s+.105),f=d+1.69;m(t.painted,c,.045,.15,.182,f-.02,f+.22),m(t.painted,c,.017,.18,.3,f+.18,f+.21),m(t.painted,c,.018,.271,.303,f+.14,f+.19),m(t.painted,c,.087,.202,.372,f+.112,f+.15),m(t.pane,c,.062,.225,.349,f-.107,f+.112);for(const v of[-1,1])for(const h of[-1,1]){const w=.287+h*.063;m(t.painted,c+v*.063,.009,w-.009,w+.009,f-.107,f+.112)}m(t.painted,c,.078,.21,.364,f-.14,f-.107),m(t.painted,c,.024,.263,.311,f-.19,f-.14)}m(t.painted,r,s+.26,-.01,.275,p-.1,p);for(const i of[p+.06,p+.76]){n(t.ironB,r-s-.08,r+s+.08,.215,.242,i,i+.026);for(const c of[-1,1]){const f=r+c*(s+.07);n(t.ironB,f-.012,f+.012,.14,.24,i,i+.026)}}for(let i=-8;i<=8;i++){const c=r+i*s/8;n(t.ironB,c-.009,c+.009,.219,.237,p,p+.78),i%2===0&&Math.abs(i)<8&&Ch(o,c,p+.39,.228)}}function M4(t){const o=mo.arches.find(k=>k.id==="np-alley-arch"),[e,n]=o.from,[r,s]=o.to,a=Math.hypot(r-e,s-n),d=a/2,l=o.depth/2,p=(r-e)/a,g=(s-n)/a,m=(d*d+o.rise*o.rise)/(2*o.rise),i=k=>o.height+o.rise-m+Math.sqrt(m*m-k*k),c=(p*(-184.11-r)+g*(4.2-s))/(-g*(-184.11-r)+p*(4.2-s)),f=k=>Math.max(-l,(k-d+.002)/c),v=(k,z,S)=>[e+p*(k+d)-g*z,S,n+g*(k+d)+p*z],h=t.painted,w=k=>[v(k,f(k),i(k)),v(k,l,i(k)),v(k,l,i(k)-.04),v(k,f(k),i(k)-.04)],x=Array.from({length:33},(k,z)=>a*z/32-d);x.push(d-.002-l*c),x.sort((k,z)=>k-z);let y=w(-d);h.quad(y[3],y[2],y[1],y[0]);for(const k of x.slice(1)){const z=w(k);for(let S=0;S<4;S++){const u=(S+1)%4;h.quad(y[S],y[u],z[u],z[S])}y=z}h.quad(y[0],y[1],y[2],y[3]);for(const k of[-1,1]){const z=k*(d-.05),S=.037,u=[[-S,-S],[-S,S],[S,S],[S,-S]],M=u.map(([A,G])=>v(z+A,G,-.03)),P=u.map(([A,G])=>v(z+A,G,i(z+A)-.035));for(let A=0;A<4;A++){const G=(A+1)%4;h.quad(M[A],M[G],P[G],P[A])}h.quad(P[0],P[1],P[2],P[3])}}function gi(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",r=mo.awnings.find(x=>x.id===n),[s,a]=r.wall,d=Math.hypot(a[0]-s[0],a[1]-s[1]),l=[(a[0]-s[0])/d,(a[1]-s[1])/d],p=r.out,g=qo({p:s,d:l,n:p}),m=o||e?r.depth:Math.min(1.85,r.depth),i=(o?Po:1.22-.82)+r.height+r.drop,c=i-r.drop*m/r.depth,f=new Oe,v=(x,y,k)=>[s[0]+l[0]*x+p[0]*y,k,s[1]+l[1]*x+p[1]*y],h=v(0,m,c),w=v(d,m,c);if(f.quad(h,w,v(d,0,i),v(0,0,i)),o){const y=k=>.205-.015*Math.cos(k*Math.PI/4);for(let k=0;k<120;k++){const z=d*k/120,S=d*(k+1)/120;f.quadUV(v(z,m,c-y(k)),v(S,m,c-y(k+1)),v(S,m,c),v(z,m,c),[z,-y(k)],[S,-y(k+1)],[S,0],[z,0])}}else f.quad(v(0,m,c-.22),v(d,m,c-.22),w,h);g(t.painted,0,d,-.018,.065,i-.055,i+.028),g(t.painted,0,d,m-.072,m+.008,c-.04,c+.02);for(const x of[.06,d-.06])g(t.ironB,x-.014,x+.014,-.01,.046,c-.04,i),g(t.ironB,x-.014,x+.014,.045,m-.06,c-.035,c-.008);return f}function Vh(t,o,e,n,r,s,a,d){for(const f of[e,n-.05])o(d,f,f+.05,a,a+.035,r,s);for(const f of[r,s-.06])o(d,e+.05,n-.05,a,a+.035,f,f+.06);const l=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,p=e+.046,g=n-.046,m=(f,v,h)=>[t.p[0]+f*t.d[0]+(a+v)*t.n[0],h,t.p[1]+f*t.d[1]+(a+v)*t.n[1]],i=Math.round((s-r-.12)/.055),c=(s-r-.12)/i;for(let f=0;f<i;f++){const v=r+.06+f*c,h=[[.033,v],[.011,v+c],[.002,v+c],[.024,v]];for(let w=0;w<4;w++){const[x,y]=h[w],[k,z]=h[(w+1)%4],S=l?p:g,u=l?g:p;d.quad(m(S,x,y),m(u,x,y),m(u,k,z),m(S,k,z))}}}function k4(t,o,e){const[n,r]=mo.awnings.find(p=>p.id==="np-awning-grey").wall,s=((n[0]+r[0])*.5-o.p[0])*o.d[0]+((n[1]+r[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-r[0],n[1]-r[1])*.3,d=Yn,l=d+2.21;e(t.glass,s-a,s+a,-.01,.012,d,l),e(t.timberDark,s-.028,s+.028,.008,.052,d,l),e(t.timberDark,s-a,s+a,.008,.05,d,d+.095),e(t.timberDark,s-a,s+a,.008,.05,l-.074,l),e(t.painted,s-a-.08,s+a+.08,-.008,.135,d,d+.031),e(t.painted,s-a-.08,s+a+.08,-.008,.118,l,l+.093);for(const p of[-1,1]){const g=s+p*a;e(t.timberDark,g-.04,g+.04,-.008,.077,d+.03,l);const m=g-p*.05;e(t.timber,m-.012,m+.012,.01,.038,d+.095,l-.074),e(t.timberDark,m-.009,m+.009,.037,.048,d+.095,l-.074);const i=g+p*.23;e(t.timberDark,i-.184,i+.184,-.008,.023,d+.05,l-.02),Vh(o,e,i-.184,i+.184,d+.05,l-.02,.022,t.timber);for(const c of[d+.26,l-.26])e(t.ironB,g-.054,g+.054,.036,.086,c,c+.047)}}function z4(t,o,e,n,r){const s=a=>{const d=a.map(([c,f,v])=>{const h=(w,x)=>[o.p[0]+o.d[0]*(e+w)+o.n[0]*x,c,o.p[1]+o.d[1]*(e+w)+o.n[1]*x];return[h(f,v),h(-f,v),h(-f,-.008),h(f,-.008)]}),l=t.painted,[p,g,m,i]=d[0];l.quad(i,m,g,p);for(let c=1;c<d.length;c++){const f=d[c-1],v=d[c];for(let h=0;h<3;h++)l.quad(f[h],f[h+1],v[h+1],v[h])}l.quad(...d[d.length-1])};s([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),s([[r+.17,.59,.108],[r+.29,.59,.108],[r+.34,.71,.285],[r+.39,.71,.285],[r+.42,.6,.165],[r+.6,.43,.085]])}function S4(t,o,e,n){const r=qo(o),s=o.len;if(s<1.4)return;const a=(o.p[0]+o.q[0])/2,d=(o.p[1]+o.q[1])/2,l=f4.some(({box:[i,c,f,v],facing:h})=>a>=i&&a<=f&&d>=c&&d<=v&&h[0]*o.n[0]+h[1]*o.n[1]>.5),p=Math.max(1,Math.floor((s-.6)/2.5)),g=s/p,m=o.H>4.5;for(let i=0;i<p;i++){const c=g*(i+.5),f=Ci(o),v=i===0&&f?3.62:3.4,h=u4(o),w=o.kind==="pool"&&Sc(o),x=f&&i===0||h||w?ts([...Object.values(t).map(z=>z.idx),K0]):void 0,y=e();if(y<.42?(ps(t,r,c,.95,.85,1.95),e()<.6&&(Ao(t,r,c-.46,c-.01,.86,1.94,.008),Ao(t,r,c+.01,c+.46,.86,1.94,.008)),cc(t,r,c,.95,.85,1.95,.26),e()<.5&&Lh(t,r,c+.85,.32)):y<.62?n4(t,r,c,e()<.5?1:1.4,e):y<.78&&(ps(t,r,c,.6,1.25,1.85),cc(t,r,c,.6,1.25,1.85,.12)),o.kind==="pool"&&y<.78&&e()<.6&&!l&&!h){const z=Math.min(1,g*.42);e4(t,o,c-z,c+z,2.45,1.15)}x&&(x(),w?x4(t,o,r,c):h?m4(t,o,r):k4(t,o,r));const k=f||h?ts([...Object.values(t).map(z=>z.idx),K0]):void 0;if(m&&o.kind==="pool"&&e()<.5)l?ps(t,r,c,.85,v,5.45):o4(t,o,c,3.3,Math.min(1.9,g*.8));else if(m){const z=e();if(z<.55){ps(t,r,c,.9,3.55,4.85);const S=M2(e)*1.3+.15,u=M2(e)*1.3+.15;y2(t,o,c-.58,.46,3.55,4.85,Math.PI-S,1),y2(t,o,c+.58,.46,3.55,4.85,u,1)}else z<.75?l?ps(t,r,c,.85,v,5.45):l4(t,r,c,3.3):z<.85&&(ps(t,r,c,.9,3.55,4.85),Ao(t,r,c-.46,c-.01,3.56,4.84,.06),Ao(t,r,c+.01,c+.46,3.56,4.84,.06))}if(k==null||k(),m&&f&&i!==1){const z=i===0?s*39/355:.75,S=v+1.24;ps(t,r,c,z*2,v,S);for(const u of[-1,1])if(i===0){for(const P of[0,1]){const A=c+u*(P*z/2+.006),G=c+u*((P+1)*z/2-.006);Vh(o,r,Math.min(A,G),Math.max(A,G),v+.012,S-.005,.026,t.timberDark)}const M=c+u*z;r(t.timberDark,Math.min(c,M),Math.max(c,M),.056,.071,v+.58,v+.64)}else{const M=c+u*(z+.12),P=M+u*.32;r(t.timberDark,Math.min(M,P),Math.max(M,P),-.005,.012,v,S),Ao(t,r,Math.min(M,P),Math.max(M,P),v,S,.012,t.timberDark)}i===2&&z4(t,o,c,v,S)}m&&o.kind==="pool"&&b4(t,o,r,c),i%3===1&&e()<.7&&h4(t,r,Math.min(s-.3,c+g*.5),2.25,n,o)}s>3&&e()<.75&&Ri(t,r,.25,o.H),s>7&&e()<.5&&Ri(t,r,s-.25,o.H)}function M2(t){return t()}function Ni(t,o){const e=qo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function u1(t,o,e=1){const r=Math.max(.7,Math.min(2.2,e)),s=(.55+r)*.4,a=o.H-.06,d=(f,v)=>[o.p[0]+o.d[0]*f+o.n[0]*v,o.p[1]+o.d[1]*f+o.n[1]*v],l=d(-.05,.55),p=d(o.len+.05,.55),g=d(o.len+.05,-r),m=d(-.05,-r),i=Math.hypot(.55+r,s);t.roof.quadUV([l[0],a,l[1]],[p[0],a,p[1]],[g[0],a+s,g[1]],[m[0],a+s,m[1]],[0,0],[o.len+.1,0],[o.len+.1,i],[0,i]),t.soffit.quad([p[0],a-.05,p[1]],[l[0],a-.05,l[1]],[m[0],a+s-.05,m[1]],[g[0],a+s-.05,g[1]]),t.soffit.quad([l[0],a-.05,l[1]],[p[0],a-.05,p[1]],[g[0],a+s-.05,g[1]],[m[0],a+s-.05,m[1]]);const c=qo(o);for(let f=.18;f<o.len-.1;f+=.5)c(t.timberDark,f-.04,f+.04,0,.55-.12,a-.13,a-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[f,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let h=.1;h<0;h+=.21){const w=new Lo(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(f+o.d[0]*h-o.n[0]*.028,a+.018,v+o.d[1]*h-o.n[1]*.028),Fa.push(w)}}c(t.stucco,-.05,o.len+.05,-r-.14,-r+.02,o.H-.1,a+s),c(t.terra,-.06,o.len+.06,-r-.12,-r+.1,a+s-.02,a+s+.07),c(t.terra,-.06,o.len+.06,-r-.08,-r+.06,a+s+.07,a+s+.12);for(const f of[-.05,o.len+.05]){const v=d(f,.55),h=d(f,-r);t.stucco.quad([v[0],a-.05,v[1]],[h[0],a-.05,h[1]],[h[0],a+s-.03,h[1]],[v[0],a-.03,v[1]]),t.stucco.quad([v[0],a-.03,v[1]],[h[0],a+s-.03,h[1]],[h[0],a-.05,h[1]],[v[0],a-.05,v[1]])}}function na(t,o,e,n,r,s,a,d){const l=new hn;l.moveTo(-e,n),l.lineTo(-s,n),l.lineTo(-s,a),l.absarc(0,a,s,Math.PI,0,!0),l.lineTo(s,n),l.lineTo(e,n),l.lineTo(e,r),l.lineTo(-e,r),l.lineTo(-e,n);const p=new En(l,{depth:d,bevelEnabled:!1,curveSegments:28}),[g,m]=pt(t,o,0),i=new Y0().makeBasis(new rt(t.az,0,-t.ax),new rt(0,1,0),new rt(t.ax,0,t.az));return i.setPosition(g,0,m),p.applyMatrix4(i),p}function o0(t,o,e,n,r,s,a,d){const[l,p]=pt(o,(e+n)/2,(r+s)/2);t.obox(l,p,o.ax,o.az,n-e,s-r,a,d)}function P4(t){const e=new Oe,n=new Io;n.name="architecture";const r=new Oe,s={stucco:new Oe,painted:new Oe,glass:new Oe,timber:new Oe,timberDark:new Oe,ironG:new Oe,ironB:new Oe,terra:new Oe,eaveClay:new Oe,roof:new Oe,lantern:new Oe,ceramic:new Oe,rubber:new Oe,soffit:new Oe,pane:new Oe,awning:new Oe,shutterG:new Oe,coir:new Oe,hose:new Oe},a=[],d=[],l=[],p=[],g=s0(O0.origin,O0.along),m=[];K0=[],Fa=[];const i=Qu();for(const et of _3)i.push([$o(et)]);i.push([$o(Au)]);const c=xn.filter(et=>!et.passage||et.passage==="Calle Elena covered walkway").map(et=>[$o(et.ring),...et.holes.map($o)]);let f=[];try{f=wi.difference(wi.union(c[0],...c.slice(1)),...i)}catch(et){console.warn("pilot: clipping failed",et),f=c.map(zt=>zt)}const v=(et,zt)=>{for(const ut of xn)if(C0(et,zt,ut.ring)){const Et=dn(ut.id)/4294967296;return ut.floors>=2?5.75+Et*.5:ut.floors===1?3.15+Et*.3:2.6}return 5.9};for(const et of f){const zt=et[0];if(Math.abs(Vo(zt))<1.5)continue;let ut=0,Et=0;for(const te of zt)ut+=te[0],Et+=te[1];ut/=zt.length,Et/=zt.length;let Rt=v(ut,Et);if(!C0(ut,Et,zt)){const te=zt[0],ue=zt[1];Rt=v((te[0]+ue[0])/2+.01,(te[1]+ue[1])/2+.01)}s.stucco.seed=dn(String(ut.toFixed(1)))%997/997;const Lt=Yt(dn(ut.toFixed(1)+"/"+Et.toFixed(1)))()<.62,Vt=et.map((te,ue)=>{const fe=te.slice(0,-1),He=Vo(fe);return(ue===0?He>0:He<0)?fe:fe.slice().reverse()}),Xt=Vt[0],ne=Xt.findIndex(te=>ic(te,qr[0])),re=ne>=0&&[...ga,qr[3]].every((te,ue)=>ic(te,Xt[(ne+ue)%Xt.length]));re&&v4(s,Rt);for(const te of Vt)for(let ue=0;ue<te.length;ue++){const fe=re&&te===Xt&&(ue-ne+te.length)%te.length<ga.length,He=fe?Fh:Rt,ke=te[ue],Kt=te[(ue+1)%te.length],Le=Kt[0]-ke[0],Je=Kt[1]-ke[1],Xe=Math.hypot(Le,Je);if(Xe<.05)continue;const g0=[Le/Xe,Je/Xe],ee=[g0[1],-g0[0]],[we,Ee]=ge(yo,(ke[0]+Kt[0])/2,(ke[1]+Kt[1])/2),Se=we>-2&&we<32&&Math.abs(Ee)<12?r:s.stucco,We=Rh(ke,Kt),_e=gu(ke,Kt,Rt),Te=qh(ke,Kt),gt=Iu(ke,Kt);gt?_u(s,{p:ke,d:g0,n:ee,len:Xe,H:Rt},gt,d):We?a4(s,{p:ke,d:g0,n:ee,len:Xe,H:Rt},We==="loggia"):!_e&&Te!=="traced"&&Se.quad([Kt[0],-.02,Kt[1]],[ke[0],-.02,ke[1]],[ke[0],He,ke[1]],[Kt[0],He,Kt[1]],0,-.02);const Bt=(ke[0]+Kt[0])/2+ee[0]*.5,Jt=(ke[1]+Kt[1])/2+ee[1]*.5;if(G3(Bt,Jt))continue;let de="back";for(const ze of ms)yn(ze,Bt,Jt).d<ze.front+.6&&(de="lane");Bt>w0.x0&&Bt<w0.x1&&Jt>w0.z0&&Jt<w0.z1&&(de="pool");{const ze=Jt>68?Ei:Gi,Qe=ze[0]-Bt,p0=ze[1]-Jt,m0=Math.hypot(Qe,p0);de==="back"&&m0<30&&(Qe*ee[0]+p0*ee[1])/m0>.55&&Xe>2.5&&(de="pool")}const Re=os(Uo[0],Bt,Jt,.6)||os(Uo[1],Bt,Jt,.8)||os(Uo[3],Bt,Jt,.8);Re&&(de="back");const x0=i3(Bt,Jt)||_e||Te==="traced"?ts([...Object.values(s).map(ze=>ze.idx),K0,Fa,d]):void 0,Ze={p:ke,q:Kt,d:g0,n:ee,len:Xe,H:Rt,kind:de};let Ve=.2;{const ze=(ke[0]+Kt[0])/2,Qe=(ke[1]+Kt[1])/2;for(;Ve<8&&C0(ze-ee[0]*Ve,Qe-ee[1]*Ve,zt);)Ve+=.2}if(de==="back"&&!Re&&te===Vt[0]&&Xe>2.4){const ze=(ke[0]+Kt[0])/2+ee[0]*1.6,Qe=(ke[1]+Kt[1])/2+ee[1]*1.6;let m0=ze>M1.x0-12&&ze<M1.x1+12&&Qe>M1.z0-12&&Qe<M1.z1+12&&!b2(f,ze,Qe);for(const b0 of Uo)os(b0,ze,Qe,.6)&&(m0=!1);m0&&c4(s,Ze,Yt(dn("b"+ke[0].toFixed(2)+","+ke[1].toFixed(2))))}if(p4(Ze))y4(s,Ze),l.push({p:ke,q:Kt,n:ee,top:Math.min(Rt,3.2)});else if(de==="lane"||de==="pool"){const ze=Yt(dn(ke[0].toFixed(2)+","+ke[1].toFixed(2))),Qe=gt||mi(Ze)?ts([...Object.values(s).map(p0=>p0.idx),K0,d]):void 0;S4(s,Ze,ze,d),Qe==null||Qe(),mi(Ze)&&(ps(s,qo(Ze),Ze.len/2,1.7,Yn,Yn+2.19),w4(s,Ze)),ze()<.35&&Xe>2&&l.push({p:ke,q:Kt,n:ee,top:Math.min(Rt,3.2),hidden:!!gt,shadeHost:Ci(Ze)})}fe||te!==Vt[0]||(Te||mi(Ze)||Ci(Ze)||g4(Ze)||Sc(Ze)?Ni(s,Ze):Lt||de==="lane"||de==="pool"?Xe>.8&&u1(s,Ze,Ve/2-.05):We==="loggia"?r4(s,Ze):Xe>.3&&Ni(s,Ze)),x0==null||x0()}if(Lt&&Math.abs(Vo(zt))>28&&C0(ut,Et,zt)){const te=Yt(dn("ch"+ut.toFixed(1))),ue=ut+(te()-.5)*1.5,fe=Et+(te()-.5)*1.5;C0(ue,fe,zt)&&i4(s,ue,fe,Rt-.1,1.7+te()*.5)}try{const te=re?qr.slice(0,3).concat([...Xt.slice(ne),...Xt.slice(0,ne)].slice(ga.length)):Xt;s.painted.horizontal(te,Rt,!0,void 0,Vt.slice(1))}catch{}}const h=ye,w=6.15,x=fs;s.painted.horizontal(E0(h,0,x,-n0-.26,n0+.26),vn,!1),o0(s.stucco,h,0,x,-n0-.3,n0+.3,vn,w);const{risers:y,rampLength:k,rampAcross:z}=no.level,S=(et,zt,ut,Et)=>{const Rt=E0(h,et,zt,ut,Et);for(let Lt=0;Lt<4;Lt++){const[Vt,Xt]=Rt[Lt],[ne,re]=Rt[(Lt+1)%4];s.terra.quad([Vt,0,Xt],[Vt,$e,Xt],[ne,$e,re],[ne,0,re])}s.terra.horizontal(Rt,0,!1)};S(y[2]+.04,x,-n0,z[0]),S(no.level.rampLength,x,z[0],n0),S(Q0.a0,Q0.a1,-Q0.hw,Q0.hw);const u=$e/y.length;for(let et=0;et<2;et++){const zt=y[et];o0(s.painted,h,zt,y[et+1],-n0,z[0],0,(et+1)*u-.03),o0(s.terra,h,zt+.04,y[et+1],-n0,z[0],(et+1)*u-.03,(et+1)*u),o0(s.painted,h,zt,zt+.04,-n0,z[0],(et+1)*u-.03,(et+1)*u+.004)}o0(s.painted,h,y[2],y[2]+.04,-n0,z[0],0,$e+.004);{const et=z[0],zt=n0,ut=pt(h,0,et),Et=pt(h,0,zt),Rt=pt(h,k,et),Lt=pt(h,k,zt);s.rubber.quad([ut[0],.005,ut[1]],[Et[0],.005,Et[1]],[Lt[0],$e,Lt[1]],[Rt[0],$e,Rt[1]]),s.painted.quad([ut[0],0,ut[1]],[Rt[0],0,Rt[1]],[Rt[0],$e,Rt[1]],[ut[0],.005,ut[1]])}const M=new Set,P=[];P.push(na(h,-.3,n0+.3,0,w,n0-.05,1.72,.3)),P.push(na(h,x-.3,n0+.3,$e-.01,w,1.15,$e+1.42,.32));for(const[et,zt]of[[x-.36,x-.3],[x+.02,x+.08]])for(const ut of[-1,1]){const Et=ut<0?-n0:1.15,Rt=ut<0?-1.15:n0;o0(s.painted,h,et,zt,Et,Rt,$e+1.37,$e+1.45),s.painted.horizontal(E0(h,et,zt,Et,Rt),$e+1.37,!1)}for(const et of[-1,1])o0(s.painted,h,x-.36,x+.08,et*1.15-.04,et*1.15+.04,$e+1.37,$e+1.45);for(const et of[-1,1])o0(s.painted,h,-.36,-.28,et*(n0-.05),et*(n0+.3),1.67,1.75);const A=Q0;o0(s.stucco,h,A.a0,A.a1+.3,-A.hw-.3,-A.hw,0,3.4);const G=(et,zt,ut,Et,Rt,Lt,Vt)=>{const Xt=Rt>0?Math.min(ut,A.a1-.205):ut;o0(et,h,zt,Xt,A.hw-Rt,A.hw-Et,Lt,Vt),Lt>0&&et.horizontal(E0(h,zt,Xt,A.hw-Rt,A.hw-Et),Lt,!1)},j=.165;G(s.stucco,A.a0,A.a1+.3,-.3,-j,0,3.4);let _=A.a0;for(const[et,zt,ut,Et]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Rt=et-zt,Lt=et+zt;G(s.stucco,_,Rt,-j,0,0,3.4),G(s.terra,Rt,Lt,-j,0,0,$e+.04);const Vt=new hn;Vt.moveTo(-zt,ut),Vt.quadraticCurveTo(0,ut+2*Et,zt,ut),Vt.lineTo(zt,3.4),Vt.lineTo(-zt,3.4),Vt.closePath();const Xt=new En(Vt,{depth:j,bevelEnabled:!1,curveSegments:16}),[ne,re]=pt(h,et,A.hw);Xt.applyMatrix4(new Y0().makeBasis(new rt(h.ax,0,h.az),new rt(0,1,0),new rt(h.cx,0,h.cz)).setPosition(ne,0,re)),P.push(Xt);for(let te=0;te<8;te++){const ue=1.38+.084*te;G(s.ceramic,et-.04,et+.04,-j,-j+.012,ue,ue+.081)}_=Lt}G(s.painted,11.4,12.16,0,.07,2.52,2.63),G(s.painted,11.36,12.17,0,.1,2.63,2.68),G(s.stucco,_,12.33,-j,0,0,3.4),G(s.stucco,12.71,A.a1+.3,-j,0,0,3.4),G(s.stucco,12.33,12.71,-j,0,0,.82),G(s.stucco,12.33,12.71,-j,0,2.46,3.4),G(s.timberDark,12.33,12.71,-j,-.12,.82,2.46),cc(s,G,12.52,.38,.85,2.43,.095,!0);const I=v1.opening/2+v1.pierWidth/2,E=.075,T=I-v1.pierWidth/2,L=(T+E)/2,q=$e+2,W=q-$e-.06,C=W/2,F=A.a1;for(const et of[-I,0,I]){const zt=et===0?E:v1.pierWidth/2;o0(s.painted,h,F-.13,F+.13,et-zt,et+zt,$e,q),o0(s.painted,h,F-.17,F+.17,et-zt-.04,et+zt+.04,q-.055,q)}const V=(et,zt,ut,Et,Rt,Lt,Vt=h)=>{const Xt=ne=>{const re=Math.abs(ne),te=re<Et?re/Et:1+(re-Et)/(ut-Et);return Rt+Lt*(.74-.26*Math.cos(te*Math.PI))};for(const ne of[!1,!0]){const re=new hn,te=ne?.36:.28;re.moveTo(-ut,ne?Xt(-ut)-.044:Rt);for(let ke=1;ke<=24;ke++){const Kt=ut*(ke/12-1);re.lineTo(Kt,ne?Xt(Kt)-.044:Rt)}for(let ke=24;ke>=0;ke--){const Kt=ut*(ke/12-1);re.lineTo(Kt,Xt(Kt)-(ne?0:.044))}re.closePath();const ue=new En(re,{depth:te,bevelEnabled:!1}),[fe,He]=pt(Vt,et-te/2,zt);ue.applyMatrix4(new Y0().makeBasis(new rt(-Vt.cx,0,-Vt.cz),new rt(0,1,0),new rt(Vt.ax,0,Vt.az)).setPosition(fe,0,He)),P.push(ue)}};V(F,0,A.hw,L,q,.16);for(const et of[-1,1]){const zt=et*L,ut=(T-E)/2,Et=zt-.0425,Rt=zt+.0425,Lt=q+.014;o0(s.ironB,h,F-.151,F-.138,Et,Rt,Lt,Lt+.08),s.ironB.horizontal(E0(h,F-.151,F-.138,Et,Rt),Lt,!1);const Vt=(re,te,ue,fe)=>o0(s.ironB,h,F-te,F+te,zt+re-te,zt+re+te,$e+ue,$e+fe);for(const re of[-1,1]){Vt(re*(ut-.02),.019,.05,W);const te=re*(ut-.02)*.63;Vt(te,.011,.05,C-.042),Vt(te,.011,C+.042,W);const[ue,fe]=pt(h,F,zt+te),He=new un(.045,.01,6,16);He.rotateY(Math.atan2(-h.cz,h.cx)).translate(ue,$e+C,fe),K0.push(He),Vt(re*(ut-.02)*.31,.009,.05,W);for(const ke of[-1,1]){const Kt=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Le,Je])=>{const[Xe,g0]=pt(h,F,zt+re*Le);return new rt(Xe,$e+C+ke*Je,g0)});K0.push(new Mn(new Js(Kt),14,.007,5,!1))}}Vt(0,.01,.05,W);const Xt=zt+et*(ut-.02),ne=zt-et*(ut-.055);o0(s.ironB,h,F-.041,F+.029,ne-.05,ne+.05,$e+C-.15,$e+C+.025);for(const re of[.17,W-.405]){o0(s.ironB,h,F-.031,F+.031,Xt-.049,Xt+.049,$e+re,$e+re+.045);const[te,ue]=pt(h,F-.028,Xt);K0.push(Is([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],te,$e+re-.02,ue,10))}for(const re of[.05,W-.045])o0(s.ironB,h,F-.034,F+.034,zt-ut,zt+ut,$e+re,$e+re+.045)}const B=So,N=$e+2.25;for(const et of[-1,1]){const zt=(Rt,Lt,Vt,Xt,ne,re,te)=>o0(Rt,h,Lt,Vt,et>0?Xt:-ne,et>0?ne:-Xt,re,te);zt(s.stucco,B.a0,B.a1+.3,B.hw,B.hw+.3,0,N),zt(s.painted,B.a0,B.a1+.3,B.hw-.04,B.hw+.34,N,N+.07),zt(s.painted,B.a0+.3,B.a1-.3,B.path,B.path+.1,$e,$e+.16);const ut=pt(h,et>0?B.a0+.4:B.a1-.4,et*B.hw),Et=pt(h,et>0?B.a1-.4:B.a0+.4,et*B.hw);l.push({p:ut,q:Et,n:[-h.cx*et,-h.cz*et],top:N+.05});for(let Rt=B.a0+.6;Rt<B.a1-.4;Rt+=.6){const[Lt,Vt]=pt(h,Rt,et*(B.path+B.hw)/2+et*.05);p.push({x:Lt,z:Vt,nx:h.cx*et,nz:h.cz*et,width:B.hw-B.path-.12,lane:"garden",s:Rt})}}for(const et of[-1,1]){const zt=(Rt,Lt,Vt,Xt,ne,re,te)=>o0(Rt,h,Lt,Vt,et>0?Xt:-ne,et>0?ne:-Xt,re,te);zt(s.stucco,A.a0,A.a1+.3,A.hw,A.hw+.3,3.4,6.14),zt(s.painted,A.a0,A.a1+.32,A.hw-.025,A.hw+.32,6.14,6.22),zt(s.stucco,A.a1+.1,A.a1+.3,A.hw+.3,B.hw,0,6.14),zt(s.painted,A.a1+.08,A.a1+.32,A.hw+.32,B.hw,6.14,6.22),zt(s.stucco,B.a0,B.a1+.3,B.hw,B.hw+.3,N+.07,6.14),zt(s.painted,B.a0,B.a1+.3,B.hw-.025,B.hw+.32,6.14,6.22);const ut=A.a1-(et>0?.98:1.38),Et=et>0?3.63:3.82;zt(s.timberDark,ut-.44,ut+.44,A.hw-.055,A.hw,Et,5.25);for(let Rt=0;Rt<2;Rt++){const Lt=ut-.395+.405*Rt;zt(s.shutterG,Lt,Lt+.385,A.hw-.071,A.hw-.055,Et+.04,5.21)}zt(s.terra,ut-.5,ut+.5,A.hw-.2,A.hw,Et-.065,Et),s.painted.horizontal(E0(h,ut-.5,ut+.5,et*A.hw,et*(A.hw-.2)),Et-.065,!1);for(let Rt=-4;Rt<=4;Rt++)zt(s.ironB,ut+Rt*.11-.009,ut+Rt*.11+.009,A.hw-.168,A.hw-.15,Et,Et+.88);zt(s.ironB,ut-.46,ut+.46,A.hw-.18,A.hw-.14,Et+.88,Et+.915);for(const Rt of[ut-.46,ut+.44])zt(s.ironB,Rt,Rt+.02,A.hw-.14,A.hw,Et+.88,Et+.915)}{const ut=(Et,Rt,Lt,Vt,Xt,ne)=>o0(Et,h,27.85-Vt,27.85+Vt,-.52+Rt,-.52+Lt,Xt,ne);for(const Et of[-1,1]){const Rt=Et*.575;ut(s.painted,Math.min(.99*Et,1.54*Et),Math.max(.99*Et,1.54*Et),.14,0,2.56);for(let Lt=-3;Lt<=3;Lt++){const Vt=Rt+Lt*.135;ut(s.ironB,Vt-.013,Vt+.013,.017,.04,2.3)}for(const Lt of[.04,2.26])ut(s.ironB,Rt-.415,Rt+.415,.021,Lt,Lt+.04);if(Et<0)for(let Lt=0;Lt<6;Lt++){const Vt=Rt-.405+Lt*.135;o0(s.timber,h,27.85+.028,27.85+.075,-.52+Vt,-.52+Vt+.133,0,2.3)}}ut(s.painted,-.16,.16,.14,0,2.3),ut(s.painted,-.99,.99,.14,2.3,2.56),V(27.85,-.52,1.27,.575,2.56,.16),o0(s.painted,h,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),o0(s.stucco,h,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const H=xn.find(et=>et.id==="6265201UF1366N_part2");if(H){const[et,zt]=[...H.ring].sort((ke,Kt)=>ge(h,...ke)[0]-ge(h,...Kt)[0]).slice(0,2).sort((ke,Kt)=>ge(h,...ke)[1]-ge(h,...Kt)[1]),ut=zt[0]-et[0],Et=zt[1]-et[1],Rt=Math.hypot(ut,Et),Lt=Rt/2,Vt=s0([(et[0]+zt[0])/2,(et[1]+zt[1])/2],[Et,-ut]),Xt=(ke,Kt,Le,Je,Xe,g0,ee)=>o0(ke,Vt,Kt,Le,Je,Xe,g0,ee),ne=2.17,re=1.08,te=4.22,ue=5.7,fe=6.06,He=2.2;P.push(na(Vt,0,Lt,0,te,re,ne,.32)),Xt(s.stucco,.32,He,-Lt,Lt,ne+re,fe),s.soffit.horizontal(E0(Vt,.32,He,-re,re),ne+re,!1),Xt(s.painted,0,.32,-Lt,Lt,ue,fe),Xt(s.painted,-.035,.32,-.083,.083,te,ue),Xt(s.painted,-.055,0,-Lt,Lt,ue,ue+.07),Xt(s.painted,-.052,0,-Lt,Lt,te-.1,te),Xt(s.ironB,-.065,0,-.054,.054,3.55,3.92),Xt(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Xt(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Xt(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Xt(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const ke of[-.092,.092])Xt(s.ironB,-.353,-.329,ke-.012,ke+.012,3.51,3.83);for(const ke of[-1,1]){const Kt=(Le,Je,Xe,g0,ee,we,Ee)=>Xt(Le,Je,Xe,ke>0?g0:-ee,ke>0?ee:-g0,we,Ee);Kt(s.stucco,.32,He,re,Lt,0,ne+re),Kt(s.painted,0,.32,Lt-.16,Lt,te,ue),Kt(s.timberDark,.12,.32,.083,Lt-.16,te,ue);for(let Le=0;Le<3;Le++){const Je=(Lt-.3)/3,Xe=.12+Le*Je;if(Le===2){Kt(s.timberDark,.065,.12,Xe,Xe+Je-.035,te+.06,ue-.065);for(let g0=0;g0<18;g0++){const ee=te+.092+.074*g0;Kt(s.timber,.043,.065,Xe+.023,Xe+Je-.058,ee,ee+.042)}}else Kt(s.glass,.1,.12,Xe,Xe+Je-.035,te+.06,ue-.065);Le<2&&Kt(s.timberDark,.085,.1,Xe,Xe+Je-.035,te+.67,te+.703)}}for(const ke of[-1,1]){const Kt=ke<0?-Lt+.16:.083,Le=ke<0?-.083:Lt-.16;Xt(s.painted,-.075,.12,Kt,Le,te,te+.045),s.painted.horizontal(E0(Vt,-.075,0,Kt,Le),te,!1)}for(let ke=0;ke<16;ke++){const[Kt,Le]=pt(Vt,-.589,(ke-7.5)*Rt/16),Je=new un(.074,.012,5,9,Math.PI);Je.rotateY(Math.atan2(-Vt.cz,Vt.cx)).translate(Kt,fe-.081,Le),Fa.push(Je)}u1(s,{p:zt,d:[-Vt.cx,-Vt.cz],n:[-Vt.ax,-Vt.az],len:Rt,H:fe},1.7)}o0(s.painted,h,B.a1-.032,B.a1+.232,-1.7,B.hw,N,N+.055),S(B.a0,B.a1+.3,-1.7,B.hw),o0(s.painted,h,B.a1,B.a1+.2,-1.7,B.hw,$e,N),l.push({p:pt(h,A.a0+.2,A.hw),q:pt(h,A.a1-.2,A.hw),n:[-h.cx,-h.cz],top:3.4}),l.push({p:pt(h,A.a1-.2,-A.hw),q:pt(h,A.a0+.2,-A.hw),n:[h.cx,h.cz],top:3.4});const X=[],ht=[],yt=new Oe,jt=new Oe,Pt=(et,zt,ut,Et)=>{const[Rt,Lt]=pt(h,et,zt),Vt=new rt(-Math.sign(zt)*h.cx,0,-Math.sign(zt)*h.cz),Xt=new _s().setFromUnitVectors(new rt(0,1,0),Vt),ne=Is([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);X.push(ne.applyQuaternion(Xt).translate(Rt,$e+ut,Lt)),X.push(new da(Et,14,10).translate(Rt+.045*Vt.x,$e+ut,Lt+.045*Vt.z))};for(const{side:et,along:zt,width:ut,height:Et,bays:Rt}of r1){const Lt=(fe,He,ke,Kt,Le,Je,Xe)=>o0(fe,h,He,ke,et*n0-Math.max(et*Kt,et*Le),et*n0-Math.min(et*Kt,et*Le),$e+Je,$e+Xe),Vt=zt-ut/2,Xt=zt+ut/2,ne=6.55,re=ka/2,te=Rt[0]-re,ue=Rt[1]+re;for(const[fe,He]of[[0,te],[Rt[0]+re,Vt-.1],[Xt+.1,Rt[1]-re],[ue,ne-.44],[ne+.44,x]])Lt(s.painted,fe,He,-$1-.06,0,-$e,2.65);Lt(yt,te,ue,-.025,.016,-.04,Ps),Lt(s.painted,Vt-.1,Xt+.1,-.3,0,Et+.08,2.65),s.painted.horizontal(E0(h,Vt-.1,Xt+.1,et*n0,et*(n0+.27)),$e+Et+.08,!1),Lt(s.terra,Vt-.1,Xt+.1,-.26,-.025,0,Ps);for(const fe of Rt){const He=fe-re,ke=fe+re,Kt=$1,Le=Ps;Lt(s.terra,He,ke,-Kt-.04,-.025,0,Le);const Je=new hn;Je.moveTo(-re,2.1),Je.quadraticCurveTo(0,2.32,re,2.1),Je.lineTo(re,2.65),Je.lineTo(-re,2.65),Je.closePath();const Xe=new En(Je,{depth:Kt+.05,bevelEnabled:!1,curveSegments:18}),[g0,ee]=pt(h,fe,et*n0+Math.min(et,0)*(Kt+.05));Xe.applyMatrix4(new Y0().makeBasis(new rt(h.ax,0,h.az),new rt(0,1,0),new rt(h.cx,0,h.cz)).setPosition(g0,$e,ee));const we=new r0(Xe,t.painted);we.castShadow=we.receiveShadow=!0,n.add(we);const Ee=et>0&&fe===Rt[1],Se=Ee?s.timberDark:s.timber,We=(_e,Te,gt,Bt,Jt,de,Re)=>Lt(_e,fe+Te,fe+gt,Bt-Kt,Jt-Kt,Le+de,Le+Re);We(s.timberDark,-re,re,-.07,-.015,0,2.14),We(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const _e of[-1,1])We(s.timberDark,_e*.438-.023,_e*.438+.023,-.016,.036,0,2.045),We(Se,_e*.373-.036,_e*.373+.036,.007,.026,.02,1.98);for(const _e of[.02,.82,1.9])We(Se,-.34,.34,.007,.026,_e,_e+.08);for(let _e=0;_e<6;_e++){const Te=-.33+_e*.11,gt=Se.seed;for(const[Bt,Jt]of[[.1,.82],[.9,1.9]])Ee&&(Se.seed=-(Jt-Bt)),We(Se,Te,Te+.106,.008,.017,Bt,Jt);Se.seed=gt}We(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const _e of[-.11,0,.11]){const[Te,gt]=pt(h,fe+_e,et*(n0+Kt-.034));ht.push(new Lo(.011,.011,.36,10).translate(Te,$e+Le+1.36,gt));for(const Re of[1.19,1.53]){const[i0,x0]=pt(h,fe+_e,et*(n0+Kt-.023));K0.push(new da(.017,10,6).translate(i0,$e+Le+Re,x0))}const[Bt,Jt]=pt(h,fe,et*(n0+Kt-.051)),de=new _s().setFromUnitVectors(new rt(0,1,0),new rt(h.ax,0,h.az));ht.push(new Lo(.01,.01,.36,10).applyQuaternion(de).translate(Bt,$e+Le+1.36+_e,Jt))}if(Pt(fe-.32,et*(n0+Kt-.025),Le+.86,.03),Ee)Lt(s.terra,fe-.307,fe+.307,-.82,-.203,Le,Le+.004);else{Lt(s.painted,fe-.37,fe+.37,-.82,-.14,Le,Le+.004);const _e=(Te,gt)=>{const Bt=et*(n0+gt);jt.horizontal(E0(h,Te-.035,Te+.035,Bt-.035,Bt+.035),$e+Le+.006,!0,(Jt,de)=>{const[Re,i0]=ge(h,Jt,de);return[.5-et*(Re-Te)/.07,.5+et*(i0-Bt)/.07]})};for(let Te=0;Te<10;Te++)_e(fe+(Te-4.5)*.073,.18);for(const Te of[-1,1])for(let gt=1;gt<=8;gt++)_e(fe+Te*.3285,.18+gt*.073)}Lt(s.coir,fe-.29,fe+.29,-.81,-.22,Le+.004,Le+.019),Lt(s.painted,He,He+.022,-.46,-.38,1.16,1.25)}Lt(s.timberDark,Vt-.1,Xt+.1,-.25,-.19,Ps,Et+.08);for(const fe of[Vt-.1,Xt])Lt(s.timberDark,fe,fe+.1,-.19,-.135,Ps,Et),Lt(s.timber,fe+.016,fe+.084,-.135,-.128,Ps,Et);Lt(s.timberDark,Vt-.1,Xt+.1,-.19,-.135,Et,Et+.08),Lt(s.timber,Vt-.084,Xt+.084,-.135,-.128,Et,Et+.064);for(const fe of[Vt,zt]){const He=fe+ut/2;Lt(s.timberDark,fe+.004,He-.004,-.19,-.16,Ps+.004,Et);for(const[ke,Kt]of[[.12,.79],[.9,Et-.1]]){const Le=(Xe,g0)=>{const ee=fe+.06+Xe,we=He-.06-Xe,Ee=ke+Xe,Se=Kt-Xe,We=(Te,gt)=>{const[Bt,Jt]=pt(h,Te,et*(n0+g0));return[Bt,$e+gt,Jt]},_e=[We(ee,Ee),We(we,Ee),We(we,Se),We(ee,Se)];return et===1?_e.reverse():_e};let Je=Le(0,.16);for(const[Xe,g0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const ee=Le(Xe,g0);for(let we=0;we<4;++we){const Ee=(we+1)%4;(Xe===.028||Xe===.037?s.timber:s.timberDark).quad(Je[we],Je[Ee],ee[Ee],ee[we])}Je=ee}s.timber.quad(Je[0],Je[1],Je[2],Je[3],fe,ke)}}for(const fe of[-.042,.042])for(const He of[.24,.85,1.81]){const[ke,Kt]=pt(h,zt+fe,et*(n0+.154));X.push(Is([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],ke,$e+He-.03,Kt,10))}Pt(zt+et*(ut/2-.042),et*(n0+.16),.85,.021),Lt(s.painted,ne-.44,ne+.44,-.3,0,0,.97),Lt(s.painted,ne-.44,ne+.44,-.3,0,2.08,2.65),s.painted.horizontal(E0(h,ne-.44,ne+.44,et*n0,et*(n0+.17)),$e+2.08,!1),Lt(s.terra,ne-.46,ne+.46,-.25,.065,.96,1),s.terra.horizontal(E0(h,ne-.46,ne+.46,et*n0,et*(n0-.065)),$e+.96,!1),Lt(s.timberDark,ne-.44,ne+.44,-.25,-.17,1,2.08),Ao(s,Lt,ne-.44,ne,1,2.08,-.16,s.timberDark),Ao(s,Lt,ne,ne+.44,1,2.08,-.16,s.timberDark),Lt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const fe of[5.575,5.876])Lt(s.painted,fe,fe+.029,0,.019,.17,.45);for(const fe of[.17,.422])Lt(s.painted,5.604,5.876,0,.019,fe,fe+.028);for(let fe=0;fe<10;fe++){const He=.198+.0224*fe;Lt(s.painted,5.604,5.876,.004,.014,He,He+.019)}}const It=new r0(Xs(ht),t.ironGreen);It.name="elena-door-grilles",It.castShadow=It.receiveShadow=!0,n.add(It);const Ot=new r0(Xs(X),t.brass);Ot.name="elena-brass-knobs",n.add(Ot);const $t=no.signs[0],[xe,Wt]=pt(h,Math.min($t.along,k-$t.width/2-.05),n0);m.push({x:xe,z:Wt,y:$e+$t.up,nx:-h.cx,nz:-h.cz,text:$t.text.join(" "),w:$t.width});const he=no.hatch;o0(s.painted,h,he.along-he.width/2,he.along+he.width/2,n0-.025,n0,he.up-he.height/2,he.up+he.height/2);const Me=new Oe;ui(s,h,no.lantern.along,vn,Me);const[oe,Ut]=pt(h,no.lantern.along,0),Ge=new r0(Is([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],oe,vn-.386,Ut,16),t.ceramicWhite);Ge.name="elena-unlit-globe",n.add(Ge);{const et=pt(h,-.3,n0+.3),zt=pt(h,-.3,-n0-.3),ut=zt[0]-et[0],Et=zt[1]-et[1],Rt=Math.hypot(ut,Et),Lt=[ut/Rt,Et/Rt];u1(s,{p:et,d:Lt,n:[Lt[1],-Lt[0]],len:Rt,H:w})}{const et=io.gateway,zt=et.opening[1],ut=et.thickness/2,Et=new hn;Et.moveTo(-zt-.16,0),Et.lineTo(-zt,0);const Rt=et.archCrown+.033;Et.lineTo(-zt,Rt),Et.lineTo(zt,Rt),Et.lineTo(zt,0),Et.lineTo(zt+.16,0),Et.lineTo(zt+.16,et.top-.13),Et.quadraticCurveTo(0,et.top+.13,-zt-.16,et.top-.13);const Lt=new En(Et,{depth:et.thickness,bevelEnabled:!1,curveSegments:24});Lt.rotateY(Math.atan2(De.ax,De.az));const[Vt,Xt]=pt(De,-ut,0);Lt.translate(Vt,0,Xt),M.add(Lt),P.push(Lt);const ne=(ee,we,Ee,Se)=>{const We=new hn,_e=.145*(ee/.98)**2,Te=et.top-.005-_e-Ee;We.moveTo(-ee,Te),We.quadraticCurveTo(0,Te+2*_e,ee,Te),We.lineTo(ee,Te+Se),We.quadraticCurveTo(0,Te+Se+2*_e,-ee,Te+Se);const gt=new En(We,{depth:2*we,bevelEnabled:!1,curveSegments:24}),[Bt,Jt]=pt(De,-we,0);return gt.rotateY(Math.atan2(De.ax,De.az)).translate(Bt,0,Jt)},re=Xs([ne(.98,.21,0,.085),ne(.94,.178,.059,.063)]);M.add(re),P.push(re),o0(s.ironB,De,-.141,.01,-zt,zt,et.archCrown,Rt+.002),s.ironB.horizontal(E0(De,-.141,.01,-zt,zt),et.archCrown,!1);const te=s.ironB.seed;for(const[ee,we,Ee,Se]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const We=Se/2,_e=We-Ee;o0(s.ironB,De,ee-We,ee+We,we-We,we+We,-.004,.002),s.ironB.seed=-3170,o0(s.ironB,De,ee-_e,ee+_e,we-_e,we+_e,.002,.004),s.ironB.seed=te;for(const Te of[-1,1]){const gt=ee+Te*(_e-.045);o0(s.ironB,De,gt-.018,gt+.018,we-.006,we+.006,.004,.005)}}o0(s.ironB,De,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const ee of[-.39,-.164])o0(s.ironB,De,-3.45,-3.19,ee,ee+.014,.002,.005);for(let ee=0;ee<9;ee++){const we=-3.45+.03*ee;o0(s.ironB,De,we,we+.02,-.376,-.164,.002,.005)}s.ironB.seed=te;{const ee=zt+.146,we=ut+.005;o0(s.ceramic,De,ut-.001,we,ee-.11,ee+.11,1.575,1.935);const Ee=(Se,We,_e)=>{const[Te,gt]=pt(De,we+.002,ee+.081),[Bt,Jt]=pt(De,we+.002,ee+.081-We);s.glass.quad([Te,Se,gt],[Bt,Se,Jt],[Bt,Se+_e,Jt],[Te,Se+_e,gt])};Ee(1.892,.157,.014);for(const[Se,We]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])Ee(Se,We,.009),Ee(Se-.019,We*.81,.008);Ee(1.611,.169,.009)}for(const ee of et.points){const we=ge(De,ee[0],ee[1])[1],Ee=Math.sign(we),Se=(Ve,ze,Qe,p0,m0,b0,f0)=>o0(Ve,De,ze,Qe,Math.min(p0*Ee,m0*Ee),Math.max(p0*Ee,m0*Ee),b0,f0);Se(s.painted,-ut,ut,zt+.16,Math.abs(we),0,et.height),Se(s.painted,-ut-.025,ut+.025,zt+.14,Math.abs(we),1.99,2.06);for(const Ve of[-ut-.025,ut])s.painted.horizontal(E0(De,Ve,Ve+.025,Ee*(zt+.14),we),1.99,!1);const We=Ah(Ee),_e=pt(De,We.a,We.c),Te=s0(_e,[We.da*De.ax+We.dc*De.cx,We.da*De.az+We.dc*De.cz]),gt=(Ve,ze,Qe,p0,m0)=>{o0(s.ironB,Te,Ve,ze,-Qe,Qe,p0,m0),s.ironB.horizontal(E0(Te,Ve,ze,-Qe,Qe),p0,!1)},Bt=.72/6,Jt=1.085;gt(0,.75,.014,.045,.076),gt(0,.75,.014,2.094,2.125);for(const Ve of[.015,.735])gt(Ve-.014,Ve+.014,.015,.073,2.097);for(const Ve of[Jt-.335,Jt+.335])gt(.026,.724,.009,Ve-.006,Ve+.006);for(let Ve=1;Ve<=5;Ve++){const ze=.015+Bt*Ve;if(Ve===1||Ve===5){gt(ze-.007,ze+.007,.0055,.074,Jt-.041),gt(ze-.007,ze+.007,.0055,Jt+.041,2.096);const[Qe,p0]=pt(Te,ze,0);K0.push(new un(.041,.007,6,16).rotateY(-Math.atan2(Te.az,Te.ax)).translate(Qe,Jt,p0))}else gt(ze-.006,ze+.006,.005,.074,2.096)}for(const Ve of[-1,1])for(const ze of[-1,1]){const Qe=p0=>{const m0=p0.map(([b0,f0])=>{const[M0,$0]=pt(Te,.375+Ve*b0,0);return new rt(M0,Jt+ze*f0,$0)});K0.push(new Mn(new Js(m0),20,.0045,5,!1))};Qe([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),Qe([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const Ve of[-1,1])gt(.363,.387,.009,Jt+Ve*.244-.017,Jt+Ve*.244+.017);Se(s.ironB,-.14,-.101,zt-.026,zt+.002,0,et.archCrown+.003);for(const Ve of[.23,1.54])Se(s.ironB,-.22,-.112,zt-.037,zt+.04,Ve,Ve+.07),s.ironB.horizontal(E0(De,-.22,-.112,Ee*(zt-.037),Ee*(zt+.04)),Ve,!1);const[de,Re]=pt(De,.16,Ee*1.01),[i0,x0]=pt(De,.16,Ee*2.38);if(l.push({p:[de,Re],q:[i0,x0],n:[-De.ax,-De.az],top:2.42,base:1.65}),Ee<0){const Ve=io.walls.find(N0=>N0.id==="elena-north-patio-east"),ze=Ve.doors[0],{from:Qe,to:p0}=io.lane,m0=s0([De.ox,De.oz],[p0[0]-Qe[0],p0[1]-Qe[1]]),b0=ge(m0,ze.at[0],ze.at[1])[0],f0=.87,M0=f0+Ve.thickness,$0=8.75,A0=ze.width+.18,F0=b0-A0/2,S0=(N0,k0,V0,Ws,Xo,zn,l1)=>o0(N0,m0,k0,V0,-Xo,-Ws,zn,l1);S0(s.stucco,.12,$0,f0,M0,-.012,Ve.height),S0(s.painted,.12,$0,f0-.012,M0+.014,Ve.height,Ve.height+.045),s.painted.horizontal(E0(m0,.12,$0,-f0,.012-f0),Ve.height,!1),S0(e,.14,$0,.748,f0+.01,-.005,.003);for(const N0 of[b0-A0,b0]){const k0=N0-ze.width/2,V0=N0+ze.width/2;S0(s.timberDark,k0,V0,f0-.014,f0+.012,0,ze.height);for(let Xo=0;Xo<9;Xo++){const zn=k0+Xo*ze.width/9;S0(s.timberDark,zn+.002,zn+ze.width/9-.002,f0-.023,f0-.014,.018,ze.height)}for(const Xo of[k0,V0-.055])S0(s.timberDark,Xo,Xo+.055,f0-.036,f0-.023,.008,ze.height);for(const Xo of[.015,.74,ze.height-.065])S0(s.timberDark,k0+.055,V0-.055,f0-.036,f0-.023,Xo,Xo+.058);const Ws=N0<F0?k0+.08:V0-.08;S0(s.ironB,Ws-.015,Ws+.015,f0-.068,f0-.022,.916,.95),S0(s.ironB,Ws-.028,Ws+.028,f0-.095,f0-.066,.905,.961)}for(const N0 of[F0-A0,F0,F0+A0])S0(s.painted,N0-.09,N0+.09,f0-.082,f0+.02,0,Ve.height+.065);S0(s.painted,F0-A0-.09,F0+A0+.09,f0-.079,f0+.03,ze.height,Ve.height+.065),s.painted.horizontal(E0(m0,F0-A0-.09,F0+A0+.09,-f0,.079-f0),ze.height,!1);const Ds=s0(pt(m0,F0,-.915),[m0.cx,m0.cz]);V(0,0,A0+.14,A0/2,Ve.height+.045,.25,Ds);const U0=F0+A0+.27;for(const[N0,k0,V0]of[[1.64,.105,.16],[1.38,.22,.113]])S0(s.ironB,U0-k0/2,U0+k0/2,f0-.014,f0+.003,N0-V0/2,N0+V0/2),S0(s.painted,U0-k0/2+.012,U0+k0/2-.012,f0-.018,f0-.014,N0-V0/2+.012,N0+V0/2-.012);S0(s.painted,U0-.034,U0+.034,f0-.025,f0+.002,1.035,1.145),S0(s.ironB,U0-.014,U0+.014,f0-.034,f0-.025,1.076,1.104);continue}const Ze=1.36;Se(s.painted,.13,8.75,Ze,Ze+.18,0,2.78),Se(s.painted,.13,8.75,Ze-.025,Ze+.205,1.87,1.94);for(const Ve of[Ze-.025,Ze+.18])s.painted.horizontal(E0(De,.13,8.75,Ve,Ve+.025),1.87,!1);{const m0=(k0,V0,Ws,Xo,zn,l1)=>k0.horizontal(E0(De,V0,Ws,Xo,zn),l1,!1);Se(s.timberDark,2.55,4.17,Ze-.03,Ze,.62,2.02);const b0=Math.round((2.02-.65)/.049),f0=(2.02-.65)/b0;for(let k0=0;k0<b0;k0++){const V0=.635+k0*f0;Se(s.timber,2.55,4.17,Ze-.045,Ze-.03,V0,V0+f0-.009),m0(s.timber,2.55,4.17,Ze-.045,Ze-.03,V0)}const M0=2.55-.065,$0=4.17+.065;Se(s.painted,M0,$0,Ze-.22,Ze,.51,.6),Se(s.terra,2.55-.08,4.17+.08,Ze-.24,Ze,.6,.635),m0(s.painted,M0,$0,Ze-.22,Ze,.51),m0(s.terra,M0,$0,Ze-.24,Ze-.22,.6);for(const[k0,V0]of[[2.55-.08,M0],[$0,4.17+.08]])m0(s.terra,k0,V0,Ze-.24,Ze,.6);const A0=12,F0=.011,S0=s.ironG,Ds=2.02+.05;for(let k0=0;k0<=A0;k0++){const V0=2.55+1.62*k0/A0;Se(S0,V0-F0,V0+F0,Ze-.212,Ze-.19,.63,Ds)}const U0=[.7,1.46,2.04],N0=.028;for(const k0 of U0){Se(S0,2.55,4.17,Ze-.22,Ze-.185,k0,k0+N0),m0(S0,2.55,4.17,Ze-.22,Ze-.185,k0);for(const V0 of[2.55,4.17])Se(S0,V0-.01,V0+.01,Ze-.185,Ze,k0,k0+N0),m0(S0,V0-.01,V0+.01,Ze-.185,Ze,k0)}}for(const Ve of tc)Se(s.painted,Ve-.4,Ve+.4,.79,Ze,0,.31),Se(s.coir,Ve-.36,Ve+.36,.84,Ze-.05,.31,.32)}{const we=(_e,Te,gt,Bt,Jt,de,Re)=>o0(_e,De,-Jt,-Bt,-3.182+Te,-3.182+gt,de,Re);we(s.painted,-.503,.503,.146,.204,0,2.035),we(s.ironB,-.405,.405,.201,.21,.025,1.967);const Ee=s.timberDark.seed;s.timberDark.seed=15,we(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const _e of[-1,1]){const Te=_e*.346;we(s.timberDark,Te-.034,Te+.034,.227,.249,.05,1.93);const gt=_e*.447;we(s.painted,gt-.043,gt+.043,.202,.276,0,2.012)}for(const[_e,Te]of[[.05,.149],[.699,.788],[1.826,1.93]])we(s.timberDark,-.313,.313,.228,.249,_e,Te);s.timberDark.seed=Ee,we(s.terra,-.429,.429,.188,.359,.004,.041),we(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[Se,We]=pt(De,-.278,-3.182-.327);K0.push(new da(.031,10,8).translate(Se,.969,We));for(const[_e,Te,gt,Bt]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const Jt=new hn;Jt.moveTo(-_e,gt),Jt.quadraticCurveTo(0,gt+.154,_e,gt),Jt.lineTo(_e,gt+Bt),Jt.quadraticCurveTo(0,gt+Bt+.154,-_e,gt+Bt),Jt.closePath();const de=new En(Jt,{depth:Te+.164,bevelEnabled:!1,curveSegments:18}),[Re,i0]=pt(De,-Te,-3.182);de.rotateY(Math.atan2(De.ax,De.az)).translate(Re,0,i0),M.add(de),P.push(de)}we(s.painted,-.452,.452,.152,.24,1.97,2.084)}const ue=Lr.walls.find(ee=>ee.id==="elena-north-corner-patio-wall");for(let ee=0;ee<2;ee++){const we=ue.points[ee],Ee=ue.points[ee+1],Se=Math.hypot(Ee[0]-we[0],Ee[1]-we[1]),We=[(Ee[0]-we[0])/Se,(Ee[1]-we[1])/Se],_e=[We[1],-We[0]],Te={p:we,d:We,n:_e,H:ue.height},gt=qo(Te);gt(s.stucco,ee===1?.012:-.12,Se,-ue.thickness,0,0,ue.height),gt(s.painted,-.14,Se+.14,-ue.thickness-.03,.04,ue.height,ue.height+.065);const Bt=(Jt,de=0)=>[we[0]+Jt*We[0]+de*_e[0],we[1]+Jt*We[1]+de*_e[1]];if(ee)d4(s,Te,n,t,d,Ar.lamp.out+ue.thickness/2);else{const{centre:Jt,y:de,tileW:Re,words:i0,gap:x0}=Ar.sign,[Ze,Ve]=Bt(Jt-.04);m.push({x:Ze,z:Ve,y:de,nx:_e[0],nz:_e[1],text:i0.join(" "),w:i0.join("").length*Re+2*x0});const ze=ue.doors[0],Qe=Math.hypot(ze.at[0]-we[0],ze.at[1]-we[1]);for(let p0=0;p0<10;p0++){const m0=Qe+ze.width*(p0/10-.5);gt(s.timberDark,m0,m0+ze.width/10-.003,0,.046,0,ze.height)}gt(s.ironB,Qe-.07,Qe-.035,.04,.1,1.07,1.14)}for(const Jt of Ar.climbers.filter(de=>de.segment===ee))l.push({p:Bt(Jt.from),q:Bt(Jt.to),n:_e,top:Jt.base+Jt.height-.17,base:Jt.base,stemAt:ee===0?.36:void 0})}const fe=O0.doorWidth/2;o0(s.painted,g,-2.5/2,O0.wallWidth/2,-.09,.09,0,O0.wallHeight+O0.rise);const He=s.painted.seed,ke=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const ee of O0.steps){o0(s.painted,g,-ee.width/2,ee.width/2,ee.front,ee.back,0,ee.top-.02),o0(s.painted,g,-ee.width/2+.001,ee.width/2-.001,ee.front+.002,ee.back-.001,ee.top-.02,ee.top-.003);for(let we=0;we<6;we++){const Ee=ee.width*(we/6-.5);o0(s.terra,g,Ee,Ee+ee.width/6-.004,ee.front,ee.back-.004,ee.top-.02,ee.top)}}s.painted.seed=He,s.terra.seed=ke;{const{height:ee,ring:we}=O0.bed,[Ee,Se]=O0.steps,[We,_e]=ge(g,we[0][0],we[0][1]),[Te,gt]=ge(g,...pt(u0,0,.92)),Bt=Se.width/2,Jt=Ee.width/2+.14,de=-.18/2,Re=(ze,Qe)=>pt(g,ze,Qe),i0=[Re(Bt,de),Re(Bt,Se.back),Re(Bt,Ee.back),Re(Jt-.003,Ee.back),Re(Jt-.003,gt-.003),Re(Te,gt-.003),Re(Te,de)],x0=(ze,Qe,p0)=>s.painted.quad([Qe[0],p0,Qe[1]],[ze[0],p0,ze[1]],[ze[0],ee,ze[1]],[Qe[0],ee,Qe[1]]);x0(i0[1],i0[2],Se.top-.02);for(let ze=2;ze<i0.length-1;ze++)x0(i0[ze],i0[ze+1],ze===2?Ee.top-.02:-.012);const Ze=ee-.06,Ve=[Re(Jt+.035,_e+.105),Re(Jt+.035,Ee.back+.035),Re(We+.014,Ee.back+.035),Re(We+.014,de-.11),Re(Te-.06,de-.11),Re(Te-.06,_e+.105)];s.painted.horizontal(i0,ee,!0,void 0,[Ve]);for(let ze=0;ze<Ve.length;ze++)x0(Ve[ze],Ve[(ze+1)%Ve.length],Ze);s.coir.horizontal(Ve,Ze)}{const{ring:ee,height:we}=O0.eastPlanter,[,,[Ee],[,Se],[We]]=ee.map(([ze,Qe])=>ge(g,ze,Qe)),[_e,Te,gt]=O0.steps,Bt=-Te.width/2,Jt=-.18/2,de=(ze,Qe)=>pt(g,ze,Qe),Re=We+.12,i0=[de(Bt,Jt),de(Bt,gt.front),de(Bt,Te.back-.004),de(Bt,_e.back),de(-_e.width/2,_e.back),de(Ee,_e.back),de(Ee,Se+.03),de(Ee-.009,Se+.009),de(Ee-.03,Se),de(Re,Se),de(Re,-1.119),de(We-.018,-1.119),de(We-.018,Jt),de(-2.5/2,Jt)],x0=(ze,Qe,p0)=>{for(let m0=0;m0<p0;m0++){const[b0,f0]=ze[m0],[M0,$0]=ze[(m0+1)%ze.length],A0=Qe[m0]??-.012;A0>=we||s.painted.quad([b0,A0,f0],[M0,A0,$0],[M0,we,$0],[b0,we,f0])}};x0(i0,[gt.top,Te.top-.02,Te.top,_e.top-.02],i0.length-1);const Ze=[de(We+.1,Se+.12),de(Ee,Se+.12),de(Ee,Jt-.09),de(We+.1,Jt-.09)];s.painted.horizontal(i0,we,!0,void 0,[Ze]);const Ve=we-.065;x0(Ze,Ze.map(()=>Ve),Ze.length),s.coir.horizontal(Ze,Ve)}{const ee=O0.rise,we=ee+O0.doorHeight,Ee=fe-.054,Se=Ee-.077,We=s.timberDark,_e=We.seed,Te=(ze,Qe,p0)=>{const[m0,b0]=pt(g,ze,Qe);return[m0,p0,b0]},gt=[[ee+.009,ee+.124],[ee+.67,ee+.819],[we-.168,we-.079]];o0(We,g,-fe,fe,-.098,-.086,ee,we);for(const[ze,Qe]of[[gt[0][1],gt[1][0]],[gt[1][1],gt[2][0]]]){const p0=Qe-ze,m0=$e+Ps+.1;We.seed=-p0;for(let b0=0;b0<4;b0++){const f0=Se*(b0*.5-1),M0=f0+Se*.5,$0=(F0,S0)=>[b0%2?.106-F0:F0,m0+(b0<2?S0:p0-S0)],A0=(F0,S0,Ds,U0,N0,k0)=>We.quadUV(Te(F0,S0,ze),Te(F0,S0,Qe),Te(U0,N0,Qe),Te(U0,N0,ze),$0(Ds,0),$0(Ds,p0),$0(k0,p0),$0(k0,0));A0(f0,-.098,0,f0+.005,-.108,.003),A0(f0+.005,-.108,.003,M0-.005,-.108,.103),A0(M0-.005,-.108,.103,M0,-.098,.106)}}We.seed=_e;for(const ze of[-1,1]){const Qe=(p0,m0,b0,f0)=>o0(We,g,ze>0?p0:-m0,ze>0?m0:-p0,b0,-.097,ee,f0);Qe(Se,Ee,-.13,we-.079),Qe(Ee+.009,fe,-.125,we-.046),Qe(Ee+.017,Ee+.032,-.142,we-.061)}o0(We,g,-fe,fe,-.125,-.097,we-.046,we),o0(We,g,-Ee-.032,Ee+.032,-.142,-.097,we-.061,we-.046),We.horizontal(E0(g,-Ee-.032,Ee+.032,-.142,-.098),we-.061,!1);for(const[ze,Qe]of gt){const p0=(m0,b0,f0,M0)=>We.quadUV(Te(-Se,b0,m0),Te(-Se,M0,f0),Te(Se,M0,f0),Te(Se,b0,m0),[m0,0],[f0,0],[f0,2*Se],[m0,2*Se]);p0(ze,-.098,ze,-.124),p0(ze,-.124,ze+.007,-.13),p0(ze+.007,-.13,Qe-.007,-.13),p0(Qe-.007,-.13,Qe,-.124),p0(Qe,-.124,Qe,-.098)}const Bt=-Ee+.041,Jt=ee+.81;o0(s.ironB,g,Bt-.017,Bt+.017,-.141,-.128,Jt-.126,Jt+.058),o0(s.ironB,g,Bt-.009,Bt+.009,-.18,-.139,Jt-.009,Jt+.009),o0(s.ironB,g,Bt-.012,Bt+.079,-.184,-.17,Jt-.009,Jt+.009);const[de,Re]=pt(g,Bt+.049,-.129),i0=new rt(-g.cx,0,-g.cz),x0=new _s().setFromUnitVectors(new rt(0,1,0),i0),Ze=Is([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);K0.push(Ze.applyQuaternion(x0).translate(de,Jt-.091,Re));for(const ze of[-fe-O0.frame.width,fe])o0(s.painted,g,ze,ze+O0.frame.width,-.15,.1,0,2.36);o0(s.painted,g,-fe,fe,-.15,.1,we,2.36),s.painted.horizontal(E0(g,-fe,fe,-.15,-.125),we,!1);const Ve=(ze,Qe,p0,m0,b0)=>{const f0=$0=>{const A0=ze*($0/8-1),F0=.0275*(1+Math.cos(Math.PI*A0/ze)),S0=(Ds,U0)=>{const[N0,k0]=pt(g,A0,Ds);return[N0,U0+F0,k0]};return[S0(Qe-.06,m0),S0(-Qe,m0),S0(-Qe,p0),S0(Qe-.06,p0)]};let M0=f0(0);s.painted.quad(M0[0],M0[1],M0[2],M0[3]);for(let $0=1;$0<=16;$0++){const A0=f0($0);for(let F0=b0?0:1;F0<4;F0++){const S0=(F0+1)%4;s.painted.quad(M0[F0],A0[F0],A0[S0],M0[S0])}M0=A0}s.painted.quad(M0[3],M0[2],M0[1],M0[0])};Ve(O0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),Ve(O0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const Kt=Lr.walls.find(ee=>ee.id==="cervantes-north-garden-wall-west"),[Le,Je]=Kt.points,Xe=s0(Je,[Le[0]-Je[0],Le[1]-Je[1]]),g0=Math.hypot(Le[0]-Je[0],Le[1]-Je[1]);o0(s.painted,Xe,0,g0,-.11,.11,0,Kt.height+y0),o0(s.painted,Xe,0,g0,-.14,.14,Kt.height+y0,Kt.height+y0+.065);for(const ee of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:pt(Xe,ee,-.13),q:pt(Xe,ee+2.12,-.13),n:[-Xe.cx,-Xe.cz],top:2.75,base:1.25});for(const ee of[-.535,-.175])o0(s.ironB,u0,-1.015,-.665,ee-.175,ee+.175,0,.004),o0(e,u0,-1.004,-.676,ee-.164,ee+.164,.004,.006);Oo.forEach((ee,we)=>{const Ee=y0*(we+1)/Oo.length,[Se,We,_e,Te]=E0(u0,ee,Oo[we+1]??Fo,.02,.78),gt=(Bt,Jt,de=0)=>s.painted.quad([Bt[0],de,Bt[1]],[Jt[0],de,Jt[1]],[Jt[0],Ee,Jt[1]],[Bt[0],Ee,Bt[1]],0,de);gt(We,Se),gt(Te,_e),gt(Se,Te,y0*we/Oo.length),we===Oo.length-1&&gt(_e,We),o0(e,u0,ee-.016,ee+.095,.01,.78,Ee-.043,Ee+.004)})}zu(s,t,n,m,l);const ie=po,se=6.05;o0(s.stucco,ie,Ss,cs,-L0-.3,-L0,0,se),o0(s.stucco,ie,Ss,cs,L0,L0+.3,0,se),o0(s.painted,ie,Ss,cs,-L0,L0,Ts,Ts+.25),o0(s.stucco,ie,Ss,cs,-L0-.3,L0+.3,se-.2,se),s.soffit.horizontal(E0(ie,Ss,cs,-L0,L0),Ts,!1),P.push(na(ie,Ss-.3,L0+.3,0,se,L0-.1,y0+1.48,.3)),P.push(na(ie,cs-.3,L0+.3,0,se,1.1,y0+1.73,.3));{const[et,zt]=pt(ie,3.4,0);ui(s,ie,3.4,Ts),a.push({x:et,y:Ts-.39,z:zt}),d.push({x:et,y:Ts-.39,z:zt,hanging:!0});const ut=pt(ie,Ss-.3,-L0-.3),Et=pt(ie,Ss-.3,L0+.3),Rt=Et[0]-ut[0],Lt=Et[1]-ut[1],Vt=Math.hypot(Rt,Lt),Xt=[Rt/Vt,Lt/Vt];u1(s,{p:ut,d:Xt,n:[-ie.ax,-ie.az],len:Vt,H:se});const ne=pt(ie,1.68,L0-.01);m.push({x:ne[0],y:y0+1.74,z:ne[1],nx:-ie.cx,nz:-ie.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const re of[-1,1]){const te=(ue,fe,He,ke,Kt,Le,Je)=>o0(ue,ie,fe,He,re*L0-Math.max(re*ke,re*Kt),re*L0-Math.min(re*ke,re*Kt),y0+Le,y0+Je);te(s.painted,Ss,7.1,0,.045,0,.14),te(s.timberDark,2.24,3.96,0,.084,0,2.3),te(s.painted,2.18,4.02,0,.26,0,.095),te(s.terra,2.23,3.97,.08,.24,.095,.11);for(const ue of[2.33,3.11]){te(s.timber,ue,ue+.76,.084,.11,.11,2.22);for(const[fe,He]of[[.2,.86],[.97,2.13]])te(s.timberDark,ue+.08,ue+.68,.11,.132,fe,He),te(s.timber,ue+.11,ue+.65,.132,.145,fe+.035,He-.035)}for(const ue of[3.02,3.16])te(s.ironB,ue,ue+.034,.11,.19,.92,.98);te(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let ue=0;ue<18;ue++)te(s.timber,5.16,5.88,.035,.056,1.04+.055*ue,1.08+.055*ue);te(s.terra,5.08,5.96,0,.13,.96,1)}}{const et=ms.find(ue=>ue.id==="miguel-inner"),zt=et.pts[et.pts.length-2],ut=et.pts[et.pts.length-1],Et=s0(zt,[ut[0]-zt[0],ut[1]-zt[1]]),Rt=Math.hypot(ut[0]-zt[0],ut[1]-zt[1]);P.push(na(Et,Rt-.6,2.6,0,3.6,.85,y0+2,.35));for(const ue of[-1,1]){const fe=(Kt,Le,Je,Xe,g0,ee,we)=>o0(Kt,J0,Le,Je,ue>0?Xe:-g0,ue>0?g0:-Xe,y0+ee,y0+we);fe(s.painted,-.36,rs-.94,1.27,1.55,0,3.4),fe(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const Kt of[1.14,1.85]){for(const[Le,Je]of[[.12,.84],[.95,2.15]])fe(s.timber,Kt,Kt+.65,1.18,1.2,Le,Je);fe(s.ironB,Kt+.53,Kt+.58,1.13,1.19,.89,.95)}fe(s.painted,1.03,2.63,1.03,1.265,0,.08);const He=pt(J0,rs-1,ue*.54),ke=pt(J0,rs-1,ue*1.7);l.push({p:He,q:ke,n:[-J0.ax,-J0.az],top:3.28,base:2.48})}s.soffit.horizontal(E0(J0,-.35,rs,-1.27,1.27),Ts,!1),o0(s.painted,J0,-.35,rs,-1.4,1.4,Ts,Ts+.24);for(const ue of[2.55,7.35])ui(s,J0,ue,Ts);for(const ue of[-1,1]){const fe=1.27*ue,He=Math.min(fe,fe-ue*.05),ke=Math.max(fe,fe-ue*.05);o0(s.timberDark,J0,6.35,7.26,He,ke,y0,y0+2.14);for(let Kt=0;Kt<3;Kt++)o0(s.timber,J0,6.43,7.18,He-.02,ke+.02,y0+.16+Kt*.63,y0+.71+Kt*.63)}P.push(na(J0,rs-1.18,1.55,0,4,1.05,y0+1.68,.24));const Lt=pt(Et,Rt-.6,2.6),Vt=pt(Et,Rt-.6,-2.6),Xt=Vt[0]-Lt[0],ne=Vt[1]-Lt[1],re=Math.hypot(Xt,ne),te=[Xt/re,ne/re];u1(s,{p:Lt,d:te,n:[te[1],-te[0]],len:re,H:3.6})}const Ie=(et,zt)=>{const[ut,Et]=ge(u0,et,zt);return ut>-.95&&ut<4.3&&Et<0},je=(et,zt)=>b2(f,et,zt),ve=(et,zt)=>os(Uo[1],et,zt,.35)||os(Uo[2],et,zt,.35)||os(Uo[3],et,zt,.35)||os(Uo[0],et,zt,.1);for(const et of ms){let zt=0;for(let ut=0;ut+1<et.pts.length;ut++){const Et=et.pts[ut],Rt=et.pts[ut+1],Lt=Math.hypot(Rt[0]-Et[0],Rt[1]-Et[1]),Vt=[(Rt[0]-Et[0])/Lt,(Rt[1]-Et[1])/Lt];for(const Xt of[-1,1]){const ne=[-Vt[1]*Xt,Vt[0]*Xt],re=.3;let te=null,ue=null;const fe=ke=>{if(te===null)return;const Kt=te,Le=ke,Je=Et[0]+Vt[0]*((Kt+Le)/2)+ne[0]*(et.hw+.06),Xe=Et[1]+Vt[1]*((Kt+Le)/2)+ne[1]*(et.hw+.06),g0=il(Je,Xe);if(et.id==="cervantes"&&Xt>0&&(ut===2||ut===1&&Kt>Lt-1.3)){te=null;return}if(et.id==="cervantes"&&ut===1&&Xt<0&&Math.abs(Le-12.6)<.01&&Kt<11.28){const ee=(de,Re,i0)=>[Et[0]+Vt[0]*de+ne[0]*Re,i0,Et[1]+Vt[1]*de+ne[1]*Re],we=[[Kt,.75,.87,g0+.2],[11.28,.75,.87,g0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([de,Re,i0,x0])=>[ee(de,Re,0),ee(de,i0,0),ee(de,Re,x0),ee(de,i0,x0)]),[Ee,Se,We,_e]=we[0];s.painted.quad(Se,Ee,We,_e);for(let de=1;de<we.length;de++){const[Re,i0,x0,Ze]=we[de-1],[Ve,ze,Qe,p0]=we[de];s.painted.quad(Re,Ve,Qe,x0),s.painted.quad(ze,i0,Ze,p0),s.painted.quad(Ze,x0,Qe,p0)}const[Te,gt,Bt,Jt]=we[we.length-1];s.painted.quad(Te,gt,Jt,Bt),te=null;return}if(et.id==="cervantes"&&ut===2){const ee=(Ee,Se,We)=>[Et[0]+Vt[0]*Ee+ne[0]*Se,We,Et[1]+Vt[1]*Ee+ne[1]*Se],we=[Kt,...Kt<Fo&&Le>Fo?[Fo]:[],Le];for(let Ee=1;Ee<we.length;Ee++){const Se=we[Ee-1],We=we[Ee],_e=.18+y0*Math.min(1,Se/Fo),Te=.18+y0*Math.min(1,We/Fo),gt=Xt>0?.75:.87,Bt=1.62-gt;s.painted.quad(ee(Se,gt,_e),ee(Se,Bt,_e),ee(We,Bt,Te),ee(We,gt,Te)),s.painted.quad(ee(Se,gt,0),ee(Se,gt,_e),ee(We,gt,Te),ee(We,gt,0)),s.painted.quad(ee(We,Bt,0),ee(We,Bt,Te),ee(Se,Bt,_e),ee(Se,Bt,0))}te=null;return}s.painted.obox(Je,Xe,Vt[0],Vt[1],Le-Kt,.12,0,g0+.2),te=null},He=ke=>{if(ue===null)return;const Kt=ue,Le=ke;if(Le-Kt>.5){const Je=et.front+.13,Xe=Et[0]+Vt[0]*((Kt+Le)/2)+ne[0]*Je,g0=Et[1]+Vt[1]*((Kt+Le)/2)+ne[1]*Je,ee=ut===2&&Xt<0&&Math.abs(Kt-4.2)<.01&&Le===Lt,we=et.id==="cervantes"&&(ee||yi(Xe,g0))?ts([s.stucco.idx,s.painted.idx]):void 0,Ee=1.85;s.stucco.obox(Xe,g0,Vt[0],Vt[1],Le-Kt,.26,-.02,Ee),s.painted.obox(Xe,g0,Vt[0],Vt[1],Le-Kt+.02,.32,Ee,Ee+.06),s.painted.obox(Xe,g0,Vt[0],Vt[1],Le-Kt,.2,Ee+.06,Ee+.12),we==null||we();const Se=[Et[0]+Vt[0]*Kt+ne[0]*et.front,Et[1]+Vt[1]*Kt+ne[1]*et.front],We=[Et[0]+Vt[0]*Le+ne[0]*et.front,Et[1]+Vt[1]*Le+ne[1]*et.front];l.push({p:Se,q:We,n:[-ne[0],-ne[1]],top:Ee+.1})}ue=null};for(let ke=0;ke<Lt;ke+=re){const Kt=ke+re/2,Le=Et[0]+Vt[0]*Kt+ne[0]*(et.hw+.06),Je=Et[1]+Vt[1]*Kt+ne[1]*(et.hw+.06);let Xe=!je(Le,Je)&&!ve(Le,Je);for(const x0 of ms)x0!==et&&yn(x0,Le,Je).d<x0.hw+.1&&(Xe=!1);for(const x0 of Uo)os(x0,Le,Je,.05)&&(Xe=!1);Le>w0.x0&&Le<w0.x1&&Je>w0.z0&&Je<w0.z1&&(Xe=!1);const g0=et.id==="pool-link"||et.id==="elena-north"&&Kt<ah+8.8,ee=et.id==="cervantes"&&Xt>0&&Math.abs(ge(g,Le,Je)[0])<.72,we=et===ch||et===Zr&&(zt+Kt>27.4||zt+Kt<(Xt>0?18.6:10)),Ee=et.id==="cervantes"&&Xt<0&&Ie(Le,Je);(ee||g0||we||Ee)&&(Xe=!1);const Se=et.id==="cervantes"&&yi(Le,Je);Xe&&!Se&&te===null&&(te=ke),(!Xe||Se)&&fe(ke);const We=Et[0]+Vt[0]*Kt+ne[0]*(et.front+.15),_e=Et[1]+Vt[1]*Kt+ne[1]*(et.front+.15);let Te=!je(We,_e)&&!ve(We,_e)&&!Li(We,_e,.3);for(const x0 of ms)x0!==et&&yn(x0,We,_e).d<x0.front+.05&&(Te=!1);Math.hypot(We+145.08,_e-52.69)<3.3&&(Te=!1),(we||Ee||g0||et.id==="elena-north"&&Xt>0&&Kt>33||et.id==="cervantes"&&Xt>0&&zt+Kt>12.5)&&(Te=!1),Te&&ue===null&&(ue=ke),Te||He(ke);const gt=(et.hw+.15+et.front)/2,Bt=Et[0]+Vt[0]*Kt+ne[0]*gt,Jt=Et[1]+Vt[1]*Kt+ne[1]*gt,[de,Re]=ge(u0,Bt,Jt);!(de>-.8&&de<4.2&&Re<-.7&&Re>-3)&&Xe&&!je(Bt,Jt)&&!Li(Bt,Jt,.1)&&Math.round(Kt/re)%2===0&&p.push({x:Bt,z:Jt,nx:ne[0],nz:ne[1],width:et.front-et.hw-.2,lane:et.id,s:zt+Kt})}fe(Lt),He(Lt)}zt+=Lt}}{const[et,zt]=Vn.outline,ut=Vt=>et[0]+(Vt-et[1])*(zt[0]-et[0])/(zt[1]-et[1]),Et=w0.z1,Rt=Et+.2,Lt=[[w0.x0,Et],[w0.x0,Rt],[ut(Rt),Rt],[ut(Et),Et]];s.painted.horizontal(Lt,.5),Lt.forEach(([Vt,Xt],ne)=>{const[re,te]=Lt[(ne+1)%Lt.length];s.painted.quad([Vt,0,Xt],[re,0,te],[re,.5,te],[Vt,.5,Xt])})}Su(s),Nf(s),$f(n,t);const ae=(et,zt,ut=!0,Et="")=>{if(!et.vertexCount)return;const Rt=new r0(et.build(),zt);Rt.castShadow=ut,Rt.receiveShadow=!0,Rt.name=Et,n.add(Rt)};ae(yt,Ne({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),ae(Me,Ne({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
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
}`}),!1,"elena-pendant-glass"),ae(r,mh(),!0,"eva-whitewash"),t4(s),M4(s);const Qt=Ef(s);Qt.seed=3170;for(const[et,zt,ut]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const Et=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];Qt.horizontal(Et.map(([Rt,Lt])=>pt(De,-et-Lt*ut,-3.182+Rt*zt)),.005)}ae(Qt,Tf(),!0,"north-pool-north-patios"),ae(gi(s,!0),Ne({key:"np-awning-blue-stripes",params:{side:jo},surface:`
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
}`}),!0,"np-awning-blue-stripes"),ae(gi(s),Ne({key:"np-awning-grey",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),ae(gi(s,!1,!0),Ne({key:"np-awning-white",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),ae(s.stucco,t.stucco,!0,"stucco"),ae(s.painted,t.painted,!0,"painted"),ae(s.glass,t.glass,!1,"glass"),ae(s.timber,t.timber,!0,"timber"),ae(s.timberDark,t.timberDark,!0,"timberDark"),ae(s.ironG,t.ironGreen,!0,"ironG"),ae(s.ironB,t.ironBlack,!0,"ironB"),ae(s.terra,t.terracotta,!0,"terra"),ae(s.eaveClay,t.pot,!0,"eave-course"),ae(s.roof,t.roof,!0,"roof"),ae(s.soffit,t.painted,!1,"soffit"),ae(s.lantern,t.lanternPane,!1,"lantern"),ae(s.pane,t.lanternPane,!1,"lantern-panes");{const et=new da(.032,12,8);for(const zt of a){const ut=new r0(et,t.bulb);ut.position.set(zt.x,zt.y,zt.z),ut.scale.set(1,1.35,1),n.add(ut)}}if(K0.length){const et=new r0(Xs(K0),t.ironBlack);et.castShadow=!0,et.receiveShadow=!0,et.name="lantern-iron",n.add(et)}if(Fa.length){const et=new r0(Xs(Fa),t.terracotta);et.castShadow=!0,et.receiveShadow=!0,et.name="tile-mouths",n.add(et)}ae(e,t.junctionStone,!0,"elena-inserts"),ae(jt,s4(),!1,"elena-lion-border"),ae(s.ceramic,t.ceramicBlue,!1,"ceramic"),ae(s.awning,t.awning,!0,"awnings"),ae(s.shutterG,t.timberGreen,!0,"shutters-green"),ae(s.coir,t.coir,!1,"doormats"),ae(s.hose,t.hose,!0,"hose"),ae(s.rubber,t.rubber,!1,"rubber");for(const[et,zt]of P.entries()){const ut=new r0(zt,et<2||M.has(zt)?t.painted:t.stucco);ut.castShadow=!0,ut.receiveShadow=!0,n.add(ut)}return{group:n,masses:f,lanterns:d,climbers:l,beds:p,signs:m,bulbs:a}}function A4(){return{stucco:Kl(),stuccoWarm:Kl(new me(1,.97,.92),"stuccoWarm"),painted:ef(),glass:rf(),timber:pr(new me(.3,.15,.07),"timber"),timberDark:pr(new me(.16,.085,.045),"timberDark"),timberBench:pr(new me(.11,.07,.045),"timberBench"),ironGreen:Ti(new me(.035,.085,.055),"ironGreen"),ironBlack:Ti(new me(.018,.018,.02),"ironBlack"),terracotta:sf(),rubber:nf(),roof:af(),leaves:Zc("leaves",.72),bracts:Zc("bracts",.6),fronds:Zc("fronds",.5),bark:Jr(),palmBark:Jr(new me(.24,.19,.13),"palmbark"),pot:lf(),ceramicBlue:Qr(null,new me(.55,.62,.78),"ceramicBlue"),ceramicWhite:Qr(null,new me(.8,.8,.76),"ceramicWhite"),coping:hf(),steel:pf(),poolTile:mf(),awning:cf(),lantern:Jl(7),lanternPane:gf(),bulb:Jl(55),foliageCore:ff(),brass:df(),lawnLime:Ne({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:Ne({key:"elena-aggregate",surface:fh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${u0.ox},${u0.oz});
  vec2 axis = vec2(${u0.ax},${u0.az});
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
}`}),lawn:Ne({key:"elena-turf",uniforms:{uPoolPlan:{value:nh()}},surface:`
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
}`}),cushion:Ga(new me(.72,.68,.6),"cushion"),lounger:Ga(new me(.75,.74,.72),"loungerframe"),lifeRing:Ga(new me(.75,.12,.06),"lifering"),lifeRingWhite:Ga(new me(.8,.8,.78),"liferingw"),soil:Ga(new me(.12,.08,.05),"soil"),timberGreen:pr(new me(.035,.11,.06),"timberGreen"),coir:vf(),hose:Ga(new me(.03,.22,.06),"hose"),soilMound:wf()}}const Vi=.104,R1=.287,Bh=.066;function I4(){return Ne({key:"north-pool-coping",surface:`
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
}`})}function _4(t,o,e){const{water:n,id:r}=o,s=new Oe,a=new Oe,d=new Oe;d.horizontal(n,B5);const l=n.map(([g,m],i)=>{const[c,f]=n[(i+n.length-1)%n.length],[v,h]=n[(i+1)%n.length],w=Math.hypot(h-f,v-c);return(x,y)=>[g+(h-f)*x/w,y,m-(v-c)*x/w]});let p=0;for(let g=0;g<n.length;g++){const m=(g+1)%n.length,i=l[g],c=l[m],f=p+Math.hypot(n[g][0]-n[m][0],n[g][1]-n[m][1]);a.quadUV(i(0,-.4),c(0,-.4),c(0,0),i(0,0),[p,-.4],[f,-.4],[f,0],[p,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let h=1;h<v.length;h++){const w=v[h-1],x=v[h];s.quadUV(i(...w),c(...w),c(...x),i(...x),[p,0],[f,0],[f,.03],[p,.03])}p=f}for(const[g,m,i]of[[a,e.poolTile,"mosaic"],[s,r==="north"?I4():e.coping,"coping"],[d,uf(o),"water"]]){const c=new r0(g.build(),m);c.name=r+"-"+i,c.receiveShadow=!0,c.castShadow=i==="coping",t.add(c)}}function G4(){const t=Ne({key:"north-pool-steel",uniforms:{uCourtSkyGain:d0.uSkyGain,uCourtSun:d0.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function E4(t,o,e=t.steel){const n=new Io;n.name="pool-gardens";const r=[];for(const v of o)_4(n,v,t);const s=[],a=[],d=v=>v.id==="north"?a:s,l=(v,h,w=.022)=>{const x=new Js(h.map(k=>new rt(...k))),y=new Mn(x,h.length*7,w,10,!1);return v.push(y),y},p=(v,h,w)=>{if(v===a){const x=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];v.push(new dc(x.map(([y,k])=>new W0(y,k)),24).translate(h,0,w));return}v.push(new Lo(.055,.07,.028,16).translate(h,.014,w))};function g(v,h,w,x){const[y,k]=x,z=w[0]-h[0],S=w[1]-h[1],u=Math.hypot(z,S);let M=[];for(const A of[-1,1]){const[G,j]=A<0?h:w,_=y+z*A/2,I=k+S*A/2;p(v,G,j);const E=l(v,[[G,0,j],[G,.59,j],[(G+_)/2,.79,(j+I)/2],[_,.56,I],[_,-.96,I]]);v===a&&A<0&&(M=E.parameters.path.getSpacedPoints(E.parameters.tubularSegments)),r.push({x:G,z:j,r:.09})}const P=v===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const A of P){let G=y,j=k;if(v===a){const _=M.findIndex(L=>L.y<=A),I=M[_-1],E=M[_],T=I.clone().lerp(E,(A-I.y)/(E.y-I.y));G=T.x+z/2,j=T.z+S/2}v.push(new Qo(u,.028,.1).rotateY(-Math.atan2(S,z)).translate(G,A,j))}}for(const v of o)for(const h of v.ladders??[])g(d(v),...h);for(const v of o){const{steps:h}=v;if(!h)continue;const{start:[w,x],forward:[y,k]}=h;for(const z of[-.35,.35]){const S=(M,P)=>[w+M*y-z*k,P,x+M*k+z*y],u=S(-.35,0);p(d(v),u[0],u[2]),l(d(v),[u,S(-.35,.68),S(-.21,.86),S(.12,.8),S(.95,.39),S(1.11,.21),S(1.11,-.74)]),r.push({x:u[0],z:u[2],r:.08})}}for(const[v,h]of o.flatMap(w=>w.showers??[]))p(s,v,h),l(s,[[v,0,h],[v,1.8,h],[v-.03,1.99,h],[v-.19,2.13,h],[v-.33,2.13,h],[v-.36,2.09,h]],.024),s.push(new Lo(.031,.068,.046,20).translate(v-.36,2.07,h)),s.push(new Lo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(v-.041,1.04,h)),r.push({x:v,z:h,r:.07});const m=[],i=[];for(const[v,h]of o.flatMap(w=>w.covers??[]))m.push(new Lo(.14,.14,.008,48).translate(v,.004,h)),i.push(new Lo(.012,.012,.003,12).translate(v+.08,.009,h));for(const[v,h]of o.flatMap(w=>w.drains??[])){const w=new Oe;w.box(v-.19,0,h-.19,v+.19,.006,h+.19),m.push(w.build()),i.push(new Lo(.15,.15,.006,48).translate(v,.009,h));for(const x of[.054,.079,.104,.129])s.push(new un(x,.004,6,48).rotateX(Math.PI/2).translate(v,.013,h));for(let x=0;x<4;x++)s.push(new Qo(.27,.005,.008).rotateY(x*Math.PI/4).translate(v,.014,h));s.push(new Lo(.042,.042,.01,24).translate(v,.015,h))}for(const[v,h]of[[m,t.coping],[i,t.ironBlack]]){if(!v.length)continue;const w=new r0(Xs(v),h);w.receiveShadow=!0,n.add(w)}const c=[],f=[];for(const v of o)for(const[h,w]of v.rings??[]){const{centre:x}=v,y=d(v),k=Math.atan2(x[0]-h,x[1]-w);p(y,h,w),y.push(new Lo(.025,.031,1.23,12).translate(h,.615,w));const z=S=>S.translate(0,0,Vi).rotateY(k).translate(h,.92,w);y.push(new Qo(.042,.04,.21).rotateY(k).translate(h+.08*Math.sin(k),1.135,w+.08*Math.cos(k))),c.push(z(new un(R1,.064,14,56)));for(let S=0;S<4;S++)f.push(z(new un(R1,Bh,14,6,.32).rotateZ(S*Math.PI/2-.16))),f.push(z(new un(.351,.006,6,16,Math.PI/2).rotateZ(S*Math.PI/2)));r.push({x:h,z:w,r:.13})}for(const[v,h]of[[s,t.steel],[a,e],[c,t.lifeRing],[f,t.lifeRingWhite]]){if(!v.length)continue;const w=new r0(Xs(v),h);w.castShadow=w.receiveShadow=!0,n.add(w)}return{group:n,obstacles:r}}const T4=(bn.rings??[]).map(([t,o])=>{const e=Math.atan2(bn.centre[0]-t,bn.centre[1]-o),n=Math.sin(e),r=Math.cos(e);return{x:t+Vi*n,z:o+Vi*r,ax:r,az:-n}});function k2(t,o){const e=Bh+.2;for(const n of T4){const r=t-n.x,s=o-n.z;if(Math.max(Math.abs(r),Math.abs(s))>=R1+e)continue;const a=bo(r*n.ax+s*n.az,-R1,R1),d=r-a*n.ax,l=s-a*n.az,p=Math.hypot(d,l);if(p>=e)continue;if(p===0)return[t,o];const g=(e+1e-6)/p-1;return[t+d*g,o+l*g]}}function j4(t){const o=G4(),{group:e,obstacles:n}=E4(t,[bn,wc],o);q4({group:e,obstacles:n},t,o);const r=new Oe;r.box(-.535,0,-.435,.535,.046,.435),r.box(-.55,.046,-.45,.55,.51,.402),r.box(-.55,.046,.402,.55,.14,.45),r.box(-.55,.482,.402,.55,.51,.45);for(const g of[-.55,.48])r.box(g,.14,.402,g+.07,.482,.45);r.box(-.575,.51,-.475,.575,.555,.475),r.box(-.56,.555,-.46,.56,.57,.46);const s=Math.cos(.42),a=Math.sin(.42);for(let g=0;g<9;g++){const m=.159+.038*g,i=v=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([h,w])=>[v,m+s*h-a*w,.4275+a*h+s*w]),c=i(-.481),f=i(.481);for(let v=0;v<4;v++){const h=(v+1)%4;r.quad(c[v],f[v],f[h],c[h])}}const d=Ne({key:"north-pump",uniforms:{uApronSun:d0.uSunIntensity},surface:`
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
}`}),l=d.onBeforeCompile;d.onBeforeCompile=function(g,m){l.call(this,g,m),g.fragmentShader=g.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const p=new r0(r.build(),d);return p.position.set(-171.28,0,19.6),p.rotation.y=Fe.degToRad(40.1),p.castShadow=p.receiveShadow=!0,e.add(p),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function q4(t,o,e){const n=[],r=(f,v,h,w=0)=>new Lo(f,f,h-v,16).translate(0,(v+h)/2,w);n.push(new Lo(.075,.085,.018,16).translate(0,.009,0),r(.032,1.04,1.12),new Lo(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new Mn(new Js([new rt(0,.36,.02),new rt(0,.36,.1),new rt(0,.35,.118),new rt(0,.31,.13)]),10,.012,10,!1));const s=new un(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),a=new dc([new W0(.05,1.9),new W0(.058,1.9),new W0(.048,1.94),new W0(.026,1.98),new W0(.024,1.98)],20).translate(0,0,.38),d=Xs([r(.024,.015,2.02),s,r(.024,1.97,2.02,.38),a]),l=r(.052,1.895,1.901,.38);for(const f of mo.showers.filter(v=>v.id.startsWith("np-shower-north-"))){const[v,h]=f.at,w=new Io,x=Fe.degToRad(f.id==="np-shower-north-w"?-27:27),y=new r0(Xs([...n,d.clone().rotateY(x)]),e),k=new r0(l.clone().rotateY(x),o.ironBlack);for(const z of[y,k])z.castShadow=z.receiveShadow=!0,w.add(z);w.name=f.id,w.position.set(v,0,h),w.rotation.y=Fe.degToRad(f.turn),t.group.add(w),t.obstacles.push({x:v,z:h,r:.085})}const p=mo.hatches.find(f=>f.id==="np-east-deck-hatch"),[g,m]=p.size,i=Ne({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${g},${m});
  vec2 edge = vec2(${g},${m})*.5-abs(q);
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
}`}),c=new r0(new Cr(g,m).rotateX(-Math.PI/2),i);c.name=p.id,c.rotation.y=Fe.degToRad(p.turn),c.position.set(p.at[0],0,p.at[1]),c.receiveShadow=!0,t.group.add(c)}const D4=`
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
}`,W4=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function L4(t){const o=new Io;o.name="motes";const e=[];for(const r of t){const s=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let f=0;f<r.n;f++)a[f*4]=Math.random(),a[f*4+1]=Math.random(),a[f*4+2]=Math.random(),a[f*4+3]=Math.random();const d=new uo;d.setAttribute("position",new Fr(s,3)),d.setAttribute("aSeed",new Fr(a,4));const l=r.a1-r.a0,p=r.c1-r.c0,g=new Zi({vertexShader:D4,fragmentShader:W4,uniforms:{uTime:d0.uTime,uSunColor:d0.uSunColor,tShadow:{value:null},uShadowMat:{value:new Y0},uBoxMin:{value:new rt(0,r.y0,0)},uBoxSize:{value:new rt(l,r.y1-r.y0,p)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Vd,depthWrite:!1,transparent:!0}),m=new Bd(d,g);m.frustumCulled=!1;const[i,c]=pt(r.f,r.a0,r.c0);m.matrixAutoUpdate=!1,m.matrix.makeBasis(new rt(r.f.ax,0,r.f.az),new rt(0,1,0),new rt(r.f.cx,0,r.f.cz)),m.matrix.setPosition(i,0,c),m.renderOrder=20,o.add(m),e.push(g)}return{group:o,bind:(r,s)=>{const a=r.shadow.map;for(const d of e)d.uniforms.tShadow.value=a?a.texture:null,d.uniforms.uShadowMat.value.copy(r.shadow.matrix),d.uniforms.uPx.value=s,d.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,d.visible=!!a}}}async function R4(t,o,e){const n=new Io;n.name="world";const r=A4(),s=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const a=of(Mf(zf)),d=new r0(Ep(wh),a);d.receiveShadow=!0,d.name="ground",n.add(d);{const q=new uo,W=[[1,fs,-n0,.12],[no.level.rampLength,fs,.12,n0],[fs,Q0.a1,-Q0.hw,Q0.hw],[So.a0,So.a1+.3,-1.7,So.hw]],C=[],F=[];for(const[N,H,X,ht]of W){const yt=C.length/3;for(const[jt,Pt]of[[N,X],[H,X],[H,ht],[N,ht]]){const[It,Ot]=pt(ye,jt,Pt);C.push(It,$e,Ot)}F.push(yt,yt+2,yt+1,yt,yt+3,yt+2)}if(q.setAttribute("position",new G0(C,3)),q.setAttribute("normal",new G0(C.map((N,H)=>H%3===1?1:0),3)),q.setAttribute("uv",new G0(new Array(C.length/3*2).fill(0),2)),q.setIndex(F),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let N=0;N<F.length;N+=3)[F[N+1],F[N+2]]=[F[N+2],F[N+1]];q.setIndex(F),q.computeVertexNormals()}const B=new r0(q,a);B.receiveShadow=!0,n.add(B)}await s();const l=new Oe,p=(q,W,C,F,V,B,N=B)=>{const H=(X,ht,yt)=>{const[jt,Pt]=pt(q,X,ht);return[jt,yt,Pt]};l.quad(H(W,F,B),H(W,V,B),H(C,V,N),H(C,F,N))},g=-1.075;p(u0,0,Fo,g,.02,0,y0);const[m,i]=pt(u0,0,g),[c,f]=pt(u0,Fo,g),v=[-u0.cx,0,-u0.cz];l.tri(l.vertex([m,0,i],v,0,0),l.vertex([c,y0,f],v,Fo,y0),l.vertex([c,0,f],v,Fo,0)),Oo.forEach((q,W)=>p(u0,q,Oo[W+1]??Fo,.02,.78,y0*(W+1)/Oo.length)),n.add(bu(r,a)),n.add(Tp(r)),n.add(Gp(r,a)),n.add(Dp(r,e.foliageDensity)),n.add(Yp(r)),n.add(lu(r)),p(u0,Fo,F2,-1.12,1.12,y0);const h=(q,W=!1)=>{const C=N=>ge(u0,...pt(po,N,q))[1],F=W?cs:(-1.12-C(0))/(C(1)-C(0)),[V,B]=pt(po,F,q);return[V,y0+(W?.001:0),B]};l.quad(h(-L0),h(L0),h(L0,!0),h(-L0,!0)),p(vs,0,I0.end,-.64,I0.across[0],0,.5),I0.risers.forEach((q,W)=>p(vs,q+ca,I0.risers[W+1]??I0.end,I0.across[0],I0.across[1],.5*(W+1)/I0.risers.length)),n.add(yu(r));const w=ms.find(q=>q.id==="miguel-inner");for(let q=1;q<w.pts.length;q++){const[W,C]=w.pts[q-1],[F,V]=w.pts[q],B=s0([W,C],[F-W,V-C]);p(B,-.07,Math.hypot(F-W,V-C)+.07,-1.15,1.15,y0+5e-4*q)}const x=(q,W)=>{const[C,F]=pt(J0,-.35,q);if(W)return[C,y0+.002,F];const B=(-1.5-ge(yo,C,F)[1])/(J0.ax*yo.cx+J0.az*yo.cz);return[C+J0.ax*B,y0,F+J0.az*B]};l.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),rh.draw(l);const y=new r0(l.build(),a);y.receiveShadow=!0,y.name="cervantes-upper-lane",n.add(y),o(.2,"Raising the walls");const k=P4(r);k.signs.push(...T3),n.add(k.group),n.add(vu(r)),n.add(bf(r,e.foliageDensity,!1)),await s(),o(.45,"Filling the pools");const z=j4(r);n.add(z.group);const S=Nu(r,k);n.add(S.group),await s();const u=[...z.obstacles,...S.obstacles],M=(q,W)=>{if(Lf(q,W))return!1;const C=j5(q,W);if(C!==void 0)return C;const[F,V]=ge(ye,q,W);if(F>=Q0.a1-.34&&F<=So.a1&&Math.abs(V)<So.hw)return!1;const B=F>fs-.55?1.15:n0;let N=F>=-1.38&&F<Q0.a1-.34&&Math.abs(V)<B-.22;if(_i(F,V,.22)&&(N=!0),F>=0&&F<Q0.a1&&Math.abs(V)<n0&&!N)return!1;for(const Wt of ms){const he=yn(Wt,q,W);he.d<=Wt.hw-.05&&he.s>=Wt.walk[0]&&he.s<=Wt.walk[1]&&(N=!0)}if(!N)for(const Wt of Uo)os(Wt,q,W,-.22)&&(N=!0);!N&&q>w0.x0+.25&&q<w0.x1&&W>w0.z0+.25&&W<w0.z1-.25&&(N=!0),!N&&q>-137.65&&q<-119.7&&W>85.8&&W<99.3&&(N=Xr(q,W)||q>-137.58+Math.max(0,W-89.43)*.45&&q<-121&&W>86.3&&W<98),Fp(q,W)&&(N=!0);const[H,X]=ge(K1,q,W);H>=-.56&&H<aa-.22&&Math.abs(X)<.31&&(N=!0);const[ht,yt]=ge(vs,q,W);if(ht>=0&&ht<I0.end&&(yt<-.6||yt>I0.across[1])&&Math.abs(yt)<1.4||ht>2.4&&ht<3.7&&Math.abs(yt)>.61&&Math.abs(yt)<1.4||(N=k3(q,W)||M5(q,W)||Cl(q,W)||(I3(q,W)??N),l3(q,W)||!N&&!c3(q,W))||q<-181&&W>9&&W<25.3&&(C0(q,W,e2)||gs(q,W,e2)<.25)||W>89&&W<101&&q<-134&&q>-140&&(C0(q,W,Di)||gs(q,W,Di)<.22))return!1;const[jt,Pt]=ge(J0,q,W);if(jt>rs-1.39&&jt<rs-.78&&Math.abs(Pt)>.8&&Math.abs(Pt)<1.8||jt>-.78&&jt<.1&&Math.abs(Pt)>.63&&Math.abs(Pt)<1.9)return!1;const[It,Ot]=ge(De,q,W);if(Df(It,Ot)||It>-1&&It<.4&&Math.abs(Ot)>.51&&Math.abs(Ot)<3.9)return!1;const[$t,xe]=ge(po,q,W);if(Math.abs($t-cs+.15)<.36&&Math.abs(xe)>.9&&Math.abs(xe)<L0+.3||$t>Ss-.48&&$t<Ss+.15&&Math.abs(xe)>1.14&&Math.abs(xe)<1.94||F5(q,W,.38)||C5(q,W,.38)||k2(q,W))return!1;for(const Wt of u)if(Math.hypot(q-Wt.x,W-Wt.z)<Wt.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=Ju(r,k,e.foliageDensity,(q,W,C)=>Li(q,W,C),S.balls);n.add(P.group);const A=Sf(P.group,r,e.foliageDensity);for(const q of P.obstacles)u.push(q);await s();const G=[];for(const q of k.lanterns.filter(W=>W.hanging)){const W=new $d(16761993,1.3,6.5,2);W.position.set(q.x,q.y-.9,q.z),W.castShadow=!1,n.add(W),G.push(W)}const j=[];{const[q,W]=pt(ye,fs/2,0);j.push([q,W,ye.ax,ye.az,fs/2,n0,vn,2.4]);const[C,F]=pt(po,(cs+Ss)/2,0),[V,B]=pt(J0,rs/2,0);j.push([V,B,J0.ax,J0.az,rs/2,1.27,Ts,1.5]),j.push([C,F,po.ax,po.az,(cs-Ss)/2,L0,Ts,2.2])}o1("covered passages",j.length,d0.uCoverA.value.length),j.forEach((q,W)=>{d0.uCoverA.value[W].set(q[0],q[1],q[2],q[3]),d0.uCoverB.value[W].set(q[4],q[5],q[6],q[7])});const _=j.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=Q0.a0,W=So.a1,[C,F]=pt(ye,(q+W)/2,0);_.push({cx:C,cz:F,ax:ye.ax,az:ye.az,halfLen:(W-q)/2,halfWidth:Q0.hw+.2,height:3.6,density:.18})}o1("shaft air boxes",_.length,so.air);const I=(q,W)=>{for(const C of j){const F=q-C[0],V=W-C[1],B=F*C[2]+V*C[3],N=-F*C[3]+V*C[2];if(Math.abs(B)<C[4]&&Math.abs(N)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(B))/2)}return 0},E=(q,W)=>{for(const V of gh.mats){const B=q-V.x,N=W-V.z,H=Math.cos(V.angle),X=Math.sin(V.angle);if(Math.abs(H*B+X*N)<V.along&&Math.abs(-X*B+H*N)<V.across)return"pebble"}const[C,F]=ge(ye,q,W);if(_i(C,F)&&Math.abs(F)>n0)return"tile";if(C>0&&C<1.65&&F>.12&&F<n0)return"rubber";for(const V of Uo)if(os(V,q,W)&&V.kind===2)return"glaze";if(Cl(q,W)&&O2(q,W)[0]>=.15)return"tile";if(Xr(q,W)||W>85&&q>-139)return"deck";for(const V of ms)if(yn(V,q,W).d<V.hw&&V.kind===2)return"glaze";return"tile"},T=L4([{f:ye,a0:.2,a1:fs,c0:-n0+.05,c1:n0-.05,y0:$e+.1,y1:vn-.1,n:1400},{f:ye,a0:fs,a1:So.a1,c0:-1.7,c1:So.hw,y0:$e+.1,y1:3.3,n:1600}]);n.add(T.group),t.add(n),o(1,"Ready");const L=[...P.emitters,{x:Ei[0],z:Ei[1],kind:"pool"},{x:Gi[0],z:Gi[1],kind:"pool"}];return{group:n,sections:A,mats:r,arch:k,walkable:M,slide:k2,groundY:il,surfaceAt:E,coverAt:I,airs:_,lights:G,emitters:L,motes:T}}const C4=2.1,z2=3.8,F4=.75;class N4{constructor(o){Ae(this,"x",0);Ae(this,"z",0);Ae(this,"yaw",0);Ae(this,"pitch",0);Ae(this,"eye",1.62);Ae(this,"y",0);Ae(this,"vx",0);Ae(this,"vz",0);Ae(this,"phase",0);Ae(this,"crouchT",0);Ae(this,"yawVel",0);Ae(this,"dip",0);Ae(this,"lastGround",0);Ae(this,"onStep",null);Ae(this,"speed",0);this.env=o}teleport(o,e,n,r,s){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=s!==void 0?s-this.eye:this.lastGround}update(o,e,n){var S,u,M;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,o*8);const s=e.crouch?F4:e.run?z2:C4,a=Math.sin(this.yaw),d=-Math.cos(this.yaw),l=Math.cos(this.yaw),p=Math.sin(this.yaw);let g=a*e.move.y+l*e.move.x,m=d*e.move.y+p*e.move.x;const i=Math.hypot(g,m);i>1&&(g/=i,m/=i);const c=g*s,f=m*s,v=i>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*v),this.vz+=(f-this.vz)*Math.min(1,o*v);const h=this.x,w=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<x;P++){const A=this.vx*o/x,G=this.vz*o/x,j=this.x+A,_=this.z+G;if(this.env.walkable(j,_)){this.x=j,this.z=_;continue}const I=(u=(S=this.env).slide)==null?void 0:u.call(S,j,_);I&&this.env.walkable(...I)?[this.x,this.z]=I:this.env.walkable(j,this.z)?(this.x=j,this.vz*=.5):this.env.walkable(this.x,_)?(this.z=_,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const y=Math.hypot(this.x-h,this.z-w);this.speed=o>0?y/o:0;const k=this.env.groundY(this.x,this.z);Math.abs(k-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=k,this.y+=(k-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const z=this.phase;this.phase+=y*(e.run?2.15:2.6),Math.floor(z/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((M=this.onStep)==null||M.call(this,this.speed))}apply(o,e,n){const r=this.eye-(this.eye-1.05)*this.crouchT,s=e,a=Math.min(1,this.speed/z2),d=Math.abs(Math.sin(this.phase))*(.022+.03*a)*s*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*s*Math.min(1,this.speed/.6),p=Math.sin(n*1.6)*.004*s,g=Math.cos(this.yaw),m=Math.sin(this.yaw);o.position.set(this.x+g*l,this.y+r+d+p-this.dip*s,this.z+m*l),o.rotation.order="YXZ";const i=Fe.clamp(-this.yawVel*.012,-.05,.05)*s+Math.sin(this.phase*.5)*.004*s*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*s,-this.yaw,i)}}function S2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);let d=0,l=0,p=0;for(let g=0;g<n;g++){const m=Math.random()*2-1;e?(d=.99765*d+m*.099,l=.963*l+m*.2965,p=.57*p+m*1.0526,a[g]=(d+l+p+m*.1848)*.18):a[g]=m}}return r}function V4(t,o,e){const n=t.sampleRate,r=t.createBuffer(1,Math.ceil(n*.19),n),s=r.getChannelData(0),a=o.getChannelData(0),d=Math.floor(e*n*.25),l=.96+.08*Math.random(),p=.038+.023*Math.random();function g(x,y,k){const z=Math.floor(x*n),S=[[k?125:175,.019,.085],[335,.011,.054],[820,.009,.046],[1540,.006,.034],[2780,.004,.022]];for(const[u,M,P]of S){const A=Math.random()*Math.PI*2,G=2*Math.PI*u*l/n,j=Math.exp(-1/(n*M)),_=2*j*Math.cos(G);let I=y*P*Math.sin(A-G)/j,E=y*P*Math.sin(A);const T=Math.min(s.length,z+8*M*n);for(let L=z;L<T;L++){s[L]+=E*Math.min(1,(L-z)/(.001*n));const q=_*E-j*j*I;I=E,E=q}}}g(0,1,!0),g(p,.48+.15*Math.random(),!1);let m=0;const i=1-Math.exp(-2*Math.PI*2300/n),c=Math.exp(-1/(n*.009)),f=Math.exp(-1/(n*.018)),v=Math.round((p-.012)*n);let h=.16,w=.092;for(let x=0;x<s.length;x++)m+=i*(a[d+x]-m),s[x]+=m*h*Math.min(1,x/(.0015*n)),h*=c,x>=v&&(s[x]+=m*w*(x-v)/(.018*n),w*=f);return r}function P2(t,o,e){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);for(let d=0;d<n;d++){const l=d/t.sampleRate;a[d]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const d of e){const l=Math.floor((d+s*.0031)*t.sampleRate);l<n&&(a[l]+=.6*(1-d/o))}}return r}class B4{constructor(o){Ae(this,"ctx",null);Ae(this,"master");Ae(this,"dry");Ae(this,"wetIn");Ae(this,"wetOut");Ae(this,"passageSend");Ae(this,"courtSend");Ae(this,"noise");Ae(this,"pink");Ae(this,"tiles",[]);Ae(this,"lastTile",0);Ae(this,"cicadas",[]);Ae(this,"pools");Ae(this,"poolGain");Ae(this,"poolPanner");Ae(this,"outside");Ae(this,"nextSong",0);Ae(this,"nextVoice",0);Ae(this,"birds");Ae(this,"whistle");Ae(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=S2(e,3),this.pink=S2(e,6,!0),this.tiles=Array.from({length:6},(d,l)=>V4(e,this.noise,l));const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const s=e.createConvolver();s.buffer=P2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=P2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(s).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,r=3,s=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=s,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const r=o.createGain();r.gain.value=.016;const s=o.createOscillator();s.frequency.value=.07;const a=o.createGain();a.gain.value=.009,s.connect(a).connect(r.gain),s.start(),e.connect(n).connect(r).connect(this.outside)}for(const[e,n,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const s=o.createBiquadFilter();s.type="lowpass",s.frequency.value=750,s.Q.value=-3;const a=o.createGain();a.gain.value=.037;const d=o.createOscillator();d.frequency.value=1/n;const l=o.createGain();l.gain.value=.022,d.connect(l).connect(a.gain);const p=o.createGain();p.gain.value=420,d.connect(p).connect(s.frequency),d.start(),this.loop(this.pink,r).connect(s).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const s=o.createGain();s.gain.value=300,r.connect(s).connect(n.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const r of o)n.every(s=>Math.hypot(s.x-r.x,s.z-r.z)>12)&&n.push(r);for(const r of n.slice(0,7)){const s=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const d=e.createGain();d.gain.value=0;const l=e.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const p=e.createGain();p.gain.value=.5,l.connect(p).connect(d.gain),l.start();const g=e.createGain();g.gain.value=0;const m=this.panner(r.x,3.5,r.z,2.5,1.4);s.connect(a).connect(d).connect(g).connect(m),m.connect(this.dry),m.connect(this.wetIn),this.cicadas.push({g,p:m,x:r.x,z:r.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const s=this.birds.filter(m=>{const i=Math.hypot(o-m.x,e-m.z);return i>5&&i<17}),a=s[Math.floor(Math.random()*s.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const d=this.panner(a.x,4.4,a.z,8,.65);d.connect(this.outside);const l=.91+Math.random()*.18;let p=n.currentTime+.04;const g=(m,i,c,f,v)=>{const h=n.createOscillator();h.setPeriodicWave(this.whistle);const w=m*(.9+Math.random()*.2);h.frequency.setValueAtTime(i*l,p),h.frequency.exponentialRampToValueAtTime(c*l,p+w*.32),h.frequency.exponentialRampToValueAtTime(f*l,p+w*.86),h.frequency.exponentialRampToValueAtTime(f*l*.92,p+w);const x=n.createGain();x.gain.setValueAtTime(0,p);const y=v*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(y,p+.012),x.gain.exponentialRampToValueAtTime(y*.65,p+w*.62),x.gain.linearRampToValueAtTime(0,p+w),h.connect(x).connect(d),h.start(p),h.stop(p+w),p+=w+.008+Math.random()*.014};if(!r)g(.19,1740,2310,2100,.021),g(.1,2040,1790,1590,.016),p+=.08+Math.random()*.12,g(.13,1470,1690,2590,.019),Math.random()<.7&&g(.15,2610,2490,1780,.014);else{g(.095,2980,3550,2460,.012),p+=.1;const m=3+Math.floor(Math.random()*4);for(let i=0;i<m;i++){const c=3420-i*95;g(.062,c,c*1.15,c*.75,.012-i*.001)}}this.nextSong=p+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const r=this.ctx,s=r.currentTime,a=r.createBufferSource(),d=r.createGain(),l=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);if(o==="tile"){const i=1+Math.floor(Math.random()*(this.tiles.length-1));this.lastTile=(this.lastTile+i)%this.tiles.length,a.buffer=this.tiles[this.lastTile],a.playbackRate.value=.97+Math.random()*.06,d.gain.value=.54*l,a.connect(d).connect(this.dry),d.connect(this.wetIn),a.start(s);return}a.buffer=this.noise;const p=r.createBiquadFilter(),g=r.createBiquadFilter();let m=.06;switch(o){case"glaze":p.type="bandpass",p.frequency.value=3200,p.Q.value=1.5,m=.09;break;case"pebble":p.type="bandpass",p.frequency.value=2200,p.Q.value=.6,m=.12;break;case"rubber":p.type="lowpass",p.frequency.value=320,p.Q.value=.7,m=.08;break;case"deck":p.type="bandpass",p.frequency.value=1500,p.Q.value=1,m=.05;break;default:p.type="bandpass",p.frequency.value=2400,p.Q.value=1.1,m=.06}if(g.type="peaking",g.frequency.value=350,g.gain.value=8,d.gain.setValueAtTime(0,s),d.gain.linearRampToValueAtTime(.32*l,s+.004),d.gain.exponentialRampToValueAtTime(.001,s+m),a.playbackRate.value=.94+Math.random()*.12,a.connect(p).connect(g).connect(d),d.connect(this.dry),d.connect(this.wetIn),a.start(s,Math.random()*2,m+.02),o==="pebble")for(let i=1;i<3;i++){const c=r.createBufferSource();c.buffer=this.noise;const f=r.createGain();f.gain.setValueAtTime(0,s+i*.025),f.gain.linearRampToValueAtTime(.12*l,s+i*.025+.003),f.gain.exponentialRampToValueAtTime(.001,s+i*.025+.04),c.connect(p),c.connect(f).connect(this.dry),c.start(s+i*.025,Math.random()*2,.05)}}update(o,e,n,r,s,a){if(!this.ctx)return;const d=this.ctx,l=d.listener,p=d.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,p,.05),l.positionY.setTargetAtTime(e,p,.05),l.positionZ.setTargetAtTime(n,p,.05),l.forwardX.setTargetAtTime(Math.sin(r),p,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(r),p,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*s,p,.3),this.courtSend.gain.setTargetAtTime(.25*(1-s),p,.3),this.cicadas.forEach((i,c)=>{const f=Math.max(0,Math.sin(a*(.09+c*.013)+c*2.1));i.g.gain.setTargetAtTime(.019*f*f*(1-.6*s),p,.5)});let g=1/0,m;for(const i of this.pools){const c=Math.hypot(o-i.x,n-i.z);c<g&&(g=c,m=i)}m&&(this.poolPanner.positionX.value=m.x,this.poolPanner.positionZ.value=m.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-g/14),p,.4),this.outside.gain.setTargetAtTime(1-s*.59,p,.32),this.enabled&&p>=this.nextSong&&this.song(o,n)}}const $h=s0([-100.46,74.56],[45.08,-26.42]),Gn=(t,o)=>pt($h,t,o),m6=(t,o)=>ge($h,t,o),$4={x0:-125,x1:-46,z0:38,z1:154};function Wa(t,o,e,n,r,s,a){const[d,l]=Gn(n,r);return{id:t,label:o,photo:"IMG_"+e,x:d,z:l,yaw:s,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Uh=[Wa("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Wa("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Wa("E2B","Eva · bench",2727,38.4,0,235,-20),Wa("E2C","Teodoro · inland",2493,0,40,329.6,-15),Wa("E2D","Eva · paving",2732,18.8,0,218,-45),Wa("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[kr,A2]=G2.find(t=>t.id==="jorge").points,U4=s0([kr[0],kr[1]],[A2[0]-kr[0],A2[1]-kr[1]]),A1=(t,o)=>pt(U4,t,o),O4={x0:-140,x1:-15,z0:100,z1:198};function La(t,o,e,n,r,s,a,d){const[l,p]=A1(n,r);return{id:t,label:o,photo:"IMG_"+e,x:l,z:p,yaw:s,pitch:a,fov:62,note:d}}const Oh=[La("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),La("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),La("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),La("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),La("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),La("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],H4=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Y4=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],X4={x0:-130,x1:49,z0:70,z1:245},Hh=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},{id:"P2M",label:"Main Pool · deck review",photo:"IMG_2764",x:-4.85,z:87.3,yaw:273,pitch:-12,fov:72,note:"Isolated deck check · approaches unverified · lawn photo for context only"},...Y4,...H4],lc=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:_t(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function Z4(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?lc[0]:lc.find(e=>e.id===o)??null}function m1(t,o,e,n,r,s,a=s+.3){const d=s0(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:d,strip:s,mouth:a,length:ge(d,...n)[0],cross:ge(d,...r)[0]}}const Yh=[m1("elena",Gn(-24.5,0),"eva",Gn(-13,0),Gn(-16.9,0),.5),m1("elena",Gn(56,0),"eva",Gn(47,0),Gn(51.4,0),.36),m1("eva",Gn(0,76),"jorge",A1(93.415,-2),[-60.1,142.8],.34),m1("jorge",A1(39,0),"coast",A1(39,6),A1(39,2.4),4),m1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],I2=.7,K4=.4;function J4(t,o,e){return Yh.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[r,s]=ge(n.frame,o,e);return Math.abs(s)>n.strip?!1:t===n.a?r>=0&&r<=n.cross+I2:r>=n.cross-I2&&r<=n.length})}function Q4(t,o,e){for(const n of Yh){if(t!==n.a&&t!==n.b)continue;const[r,s]=ge(n.frame,o,e);if(r<0||r>n.length||Math.abs(s)>n.mouth)continue;const a=t===n.a?1:-1;if((r-n.cross)*a<K4)continue;const d=Math.max(-n.strip+.05,Math.min(n.strip-.05,s));return{to:a>0?n.b:n.a,spot:pt(n.frame,r,d),back:pt(n.frame,n.cross-a*.8,d)}}return null}const[zr,Sr]=yd.points,Pr=s0([(zr[0]+Sr[0])/2,(zr[1]+Sr[1])/2],[Sr[1]-zr[1],zr[0]-Sr[0]]);function t6(t,o,e,n){if(t!=="coast")return null;const[r,s]=ge(Pr,o,e),a=Math.sin(n)*Pr.ax-Math.cos(n)*Pr.az;return Math.abs(r)>.75||Math.abs(s)>.6||a*-Math.sign(r)<.6?null:pt(Pr,-Math.sign(r)*1.1,0)}const q0=t=>document.getElementById(t);function g1(t,o){q0("loader-bar").style.width=Math.round(t*100)+"%",q0("loader-text").textContent=o}function Bi(t){const o=q0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",q0("loader").hidden=!0}const e6=()=>new Promise(t=>requestAnimationFrame(()=>t()));function o6(t,o){if(os(Uo[1],t,o)||os(Uo[2],t,o))return"Calle Elena · covered walkway";if(os(Uo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>w0.x0&&t<w0.x1&&o>w0.z0&&o<w0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(C0(t,o,Ja)||C0(t,o,Qa))return"Main car park · provisional";if(t>-92&&F1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const r of ms){const s=yn(r,t,o).d;s<n&&(n=s,e=r.name)}return e}const Es={elena:{views:[...tl,...lc],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:Uh,bounds:$4,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Oh,bounds:O4,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:Hh,bounds:X4,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function s6(){var Te;Qd(),t3();const t=N3(),o=(Te=t.cam)==null?void 0:Te.toUpperCase();let e=["eva","jorge","coast"].find(gt=>Es[gt].views.some(Bt=>Bt.id===o))??"elena";const n=()=>Es[e].views[0];Pf();{const gt=new URLSearchParams(location.search);gt.get("el")&&(Oa.el=Number(gt.get("el"))),gt.get("az")&&(Oa.az=Number(gt.get("az")))}f1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=q0("view"),s=new t2(t.time?{time:t.time}:{});t.quality?s.value.quality=t.quality:f1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(s.value.quality=t2.defaultQuality(!0)),(t.cam||!t.hud)&&(s.value.flashlight=!1);let a;try{a=new i5(r,()=>s.value)}catch(gt){Bi("WebGL 2 is required. "+gt.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){Bi("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const d=a.renderer,l=new Xi,p=new Ud(62,16/9,.05,400);l.add(p),g1(.05,"Lighting the sky");const g=new m5(d);l.add(g.dome);const m=new Od(16777215,1);m.castShadow=!0,l.add(m,m.target),a.sun=m;const i=new Hd(16773596,0,22,.42,.55,1.6);i.position.set(.12,-.18,0),i.target.position.set(0,-.3,-4),p.add(i,i.target);let c=n().shafts??1,f=n().warm??0;const v={x0:-203,x1:-137,z0:-4,z1:47};let h=!1,w=0;a.viewEV=n().ev??0;let x=Nl(s.value.time);const y=()=>Es[e].bounds??(h?v:[void 0,h3,d3][w]),k=()=>{Af(m,x.dir,Wn[s.value.quality].shadowSize,y()),d.shadowMap.needsUpdate=!0},z=()=>w>0&&s.value.time==="golden"?.85:f,S=()=>{d0.uSkyWarm.value=z(),x=Nl(s.value.time),m.color.copy(x.colour),m.intensity=d0.uSunIntensity.value,a.sunColor.copy(x.colour).multiplyScalar(d0.uSunIntensity.value/7),a.shaftGain=(s.value.time==="golden"?3.45:1)*c,a.flare=s.value.time==="midday"?.5:1,k(),g.refreshEnvironment(l);const gt=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),Bt=d0.uSunIntensity.value*Math.pow(gt,.6)*.42*(1+.9*d0.uSkyWarm.value);d0.uGroundBounce.value.setRGB(x.colour.r*.4*Bt,x.colour.g*.26*Bt,x.colour.b*.17*Bt)},u=Wn[s.value.quality];a.setQuality(u);const M=()=>Math.min(window.devicePixelRatio||1,2),P=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],A=()=>{const[gt,Bt]=P();a.fit(gt,Bt,t.w?1:M()),p.aspect=gt/Bt,p.fov=gt<Bt?78:62,p.updateProjectionMatrix()};A(),S(),g1(.15,"Building "+Es[e].name),await e6();const j={elena:async()=>{var de;const gt=If().catch(Re=>(console.warn("Miguel banana unavailable",Re),null)),Bt=await R4(l,(Re,i0)=>g1(.15+.7*Re,i0),Wn[s.value.quality]),Jt=await gt;return Jt&&((de=Bt.group.getObjectByName("W1"))==null||de.add(Jt)),Bt},eva:async()=>(await jc(async()=>{const{buildEva:gt}=await import("./index-C9irx4-5.js");return{buildEva:gt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(l),jorge:async()=>(await jc(async()=>{const{buildJorge:gt}=await import("./index-quZpzo7Z.js");return{buildJorge:gt}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(l),coast:async()=>(await jc(async()=>{const{buildCoast:gt}=await import("./index-CrfikrLT.js");return{buildCoast:gt}},__vite__mapDeps([18,1,2,5,8,4,9,19,14,20,10,11,12,13,7,6,15,16]),import.meta.url)).buildCoast(l)},_={},I=async gt=>{const Bt=_[gt];if(Bt)return Bt;const Jt=await j[gt](),de=Jt.walkable;return Jt.walkable=(Re,i0)=>de(Re,i0)||J4(gt,Re,i0),_[gt]=Jt};let E=await I(e);a.setAirBoxes(E.airs),d.shadowMap.needsUpdate=!0;const T=new N4({walkable:(gt,Bt)=>E.walkable(gt,Bt),groundY:(gt,Bt)=>E.groundY(gt,Bt),slide:(gt,Bt)=>{var Jt;return(Jt=E.slide)==null?void 0:Jt.call(E,gt,Bt)}});function L(gt=!1){var x0;const Bt=e==="elena"&&(w>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),Jt=w===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,de=Bt?Jt?2:1:0,Re=h?3:0,i0=e==="elena"&&!Bt&&T.x>-195-Re&&T.x<-143+Re&&T.z>1-Re&&T.z<37+Re;(de!==w||i0!==h)&&(h=i0,w=de,d0.uSkyWarm.value!==z()?S():k()),(x0=E.sections)!=null&&x0.update(T.x,T.z,gt)&&(d.shadowMap.needsUpdate=!0)}const q=new B4(E.emitters);q.setEnabled(s.value.sound);let W=Es[e].bounds?Es[e].views.find(gt=>gt.id===o):F3(t.cam)??Z4(t.cam)??null;const C=(gt,Bt=!0)=>{T.teleport(gt.x,gt.z,gt.yaw,gt.pitch,gt.y),L(!0);const Jt=gt.time??"golden";Bt&&(a.viewEV=gt.ev??0);const de=gt.sunEl??NaN,Re=gt.sunAz??NaN;Bt&&(f=gt.warm??0);const i0=Bt?z():d0.uSkyWarm.value,x0=!(Object.is(Cn.el,de)&&Object.is(Cn.az,Re))||i0!==d0.uSkyWarm.value;if(d0.uSkyWarm.value=i0,Bt&&(c=gt.shafts??1,a.shaftGain=(s.value.time==="golden"?3.45:1)*c,Cn.el=de,Cn.az=Re),Bt&&(!t.time&&s.value.time!==Jt||x0)){t.time||(s.value.time=Jt),S();const ze=document.getElementById("s-time");ze&&(ze.value=Jt)}if(a.glareWorld=null,a.glareAmt=0,Bt&&gt.glare){T.apply(p,0,0),p.updateMatrixWorld();const Qe=new rt(gt.glare[0]*2-1,gt.glare[1]*2-1,.5).unproject(p).sub(p.position).normalize();a.glareWorld=p.position.clone().addScaledVector(Qe,11),a.glareAmt=gt.glare[2]}const Ze=q0("compare"),Ve=q0("t-compare");Ve.disabled=gt.id==="P2M",Ve.parentElement.hidden=Ve.disabled,Ze.hidden=Ve.disabled||!Ve.checked,Ve.disabled||(Ze.src="photos-ref/"+gt.photo+".jpg")};C(W??n(),!!W);const F=e3(location.search),V=!!F&&E.walkable(F[0],F[1]);V&&(T.teleport(...F),a.glareWorld=null,a.glareAmt=0,L(!0));for(const gt of document.querySelectorAll(".to-base")){const Bt=()=>{gt.href=_l(T,(W==null?void 0:W.id)??null)};for(const Jt of["pointerdown","contextmenu","focus","click"])gt.addEventListener(Jt,Bt)}T.apply(p,0,0),g1(.92,"Compiling shaders"),await d.compileAsync(l,p),g1(1,"Ready"),q0("loader").hidden=!0;let B=t.autostart||!t.hud?"play":"title",H=!!W&&(!t.hud||t.autostart)&&!t.hud;const X=new Set,ht={move:new W0,run:!1,crouch:!1,lookDX:0,lookDY:0};let yt=!1,jt=!1;const Pt={id:-1,x:0,y:0,cx:0,cy:0},It={id:-1,x:0,y:0};let Ot=!1,$t=0,xe=0;const Wt=.0022,he=q0("hud"),Me=q0("panel"),oe=q0("title"),Ut=gt=>{const Bt=q0("toast");Bt.textContent=gt,Bt.classList.add("show"),clearTimeout(Ut.h),Ut.h=window.setTimeout(()=>Bt.classList.remove("show"),1800)};let Ge;const ie=gt=>{B=gt,Ge==null||Ge.setEnabled(gt==="play"&&t.hud),oe.hidden=gt!=="title",he.hidden=gt==="title"||!t.hud,Me.hidden=gt!=="pause",gt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};ie(B),F&&!V&&Ut("You can't stand at that spot in Afterlight yet");const se=()=>{B==="play"&&s.value.sound&&q.start()};window.addEventListener("click",se),window.addEventListener("pointerdown",se),window.addEventListener("touchend",se,{passive:!0});const Ie=()=>{if(!(f1||!t.hud))try{const gt=r.requestPointerLock();gt&&typeof gt.catch=="function"&&gt.catch(()=>{})}catch{}};q0("explore").addEventListener("click",()=>{H=!1,ie("play"),Ie()});const je=()=>ie("pause");q0("title-gear").addEventListener("click",je),q0("btn-pause").addEventListener("click",je),q0("panel-close").addEventListener("click",()=>ie(oe.hidden||B!=="title"?"play":"title")),q0("btn-resume").addEventListener("click",()=>{ie("play"),Ie()}),q0("btn-restart").addEventListener("click",()=>{C(n()),ie("play"),Ie(),Ut(Es[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&B==="play"&&!f1&&!(Ge!=null&&Ge.isBusy())&&ie("pause")}),r.addEventListener("click",()=>{B==="play"&&!document.pointerLockElement&&Ie()}),window.addEventListener("keydown",gt=>{var Bt,Jt;Ge!=null&&Ge.isBusy()||(gt.repeat||se(),X.add(gt.code),gt.code==="Escape"&&(B==="pause"?(ie("play"),Ie()):B==="play"&&ie("pause")),B==="play"&&(gt.code==="KeyF"&&!gt.shiftKey&&(s.set("flashlight",!s.value.flashlight),Ut(s.value.flashlight?"Torch on":"Torch off")),gt.code==="KeyF"&&gt.shiftKey&&((Jt=(Bt=document.documentElement).requestFullscreen)==null||Jt.call(Bt)),gt.code==="KeyG"&&(s.set("bounce",!s.value.bounce),Ut(s.value.bounce?"Bounced light on":"Bounced light off")),gt.code==="KeyC"&&(yt=!yt),gt.code==="KeyP"&&ne()))}),window.addEventListener("keyup",gt=>X.delete(gt.code)),window.addEventListener("blur",()=>X.clear()),document.addEventListener("mousemove",gt=>{B==="play"&&(document.pointerLockElement===r?(ht.lookDX+=gt.movementX*Wt,ht.lookDY+=gt.movementY*Wt):Ot&&(ht.lookDX+=(gt.clientX-$t)*Wt*1.4,ht.lookDY+=(gt.clientY-xe)*Wt*1.4,$t=gt.clientX,xe=gt.clientY))}),r.addEventListener("mousedown",gt=>{Ot=!0,$t=gt.clientX,xe=gt.clientY}),window.addEventListener("mouseup",()=>Ot=!1);const ve=q0("stick"),ae=ve.querySelector("i");ve.addEventListener("touchstart",gt=>{const Bt=gt.changedTouches[0],Jt=ve.getBoundingClientRect();Pt.id=Bt.identifier,Pt.cx=Jt.left+Jt.width/2,Pt.cy=Jt.top+Jt.height/2,Pt.x=(Bt.clientX-Pt.cx)/(Jt.width/2),Pt.y=(Bt.clientY-Pt.cy)/(Jt.height/2),gt.preventDefault()},{passive:!1});const Qt=gt=>{for(const Bt of Array.from(gt.changedTouches))if(Bt.identifier===Pt.id){const Jt=ve.getBoundingClientRect();let de=(Bt.clientX-Pt.cx)/(Jt.width/2),Re=(Bt.clientY-Pt.cy)/(Jt.height/2);const i0=Math.hypot(de,Re);i0>1&&(de/=i0,Re/=i0),Pt.x=de,Pt.y=Re,ae.style.transform="translate("+de*34+"px,"+Re*34+"px)"}else Bt.identifier===It.id&&(ht.lookDX+=(Bt.clientX-It.x)*.0048,ht.lookDY+=(Bt.clientY-It.y)*.0048,It.x=Bt.clientX,It.y=Bt.clientY);gt.preventDefault()},et=gt=>{for(const Bt of Array.from(gt.changedTouches))Bt.identifier===Pt.id&&(Pt.id=-1,Pt.x=Pt.y=0,ae.style.transform=""),Bt.identifier===It.id&&(It.id=-1)};r.addEventListener("touchstart",gt=>{if(B!=="play")return;const Bt=gt.changedTouches[0];It.id<0&&(It.id=Bt.identifier,It.x=Bt.clientX,It.y=Bt.clientY),gt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",Qt,{passive:!1}),window.addEventListener("touchend",et),window.addEventListener("touchcancel",et),q0("btn-crouch").addEventListener("click",()=>yt=!yt),q0("btn-run").addEventListener("click",()=>{jt=!jt,q0("btn-run").classList.toggle("on",jt)}),q0("btn-torch").addEventListener("click",()=>s.set("flashlight",!s.value.flashlight));const zt=[["exposure",gt=>(gt>=0?"+":"")+gt.toFixed(1)+" EV"],["bodycam",gt=>Math.round(gt*100)+"%"],["motion",gt=>Math.round(gt*100)+"%"],["sharpness",gt=>Math.round(gt*100)+"%"]];for(const[gt,Bt]of zt){const Jt=q0("s-"+gt),de=q0("o-"+gt);Jt.value=String(s.value[gt]),de.textContent=Bt(Number(Jt.value)),Jt.addEventListener("input",()=>{s.set(gt,Number(Jt.value)),de.textContent=Bt(Number(Jt.value))})}const ut=q0("s-quality"),Et=()=>ut.querySelectorAll("button").forEach(gt=>gt.classList.toggle("on",gt.dataset.q===s.value.quality));Et(),ut.querySelectorAll("button").forEach(gt=>gt.addEventListener("click",()=>{const Bt=gt.dataset.q;s.set("quality",Bt),a.setQuality(Wn[Bt]),A(),S(),Et(),Ut(Wn[Bt].label)}));const Rt=q0("s-time");Rt.value=s.value.time,Rt.addEventListener("change",()=>{s.set("time",Rt.value),S()});const Lt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[gt,Bt]of Lt){const Jt=q0(gt);Jt.checked=!!s.value[Bt],Jt.addEventListener("change",()=>s.set(Bt,Jt.checked))}s.on((gt,Bt)=>{for(const[Jt,de]of Lt)de===Bt&&(q0(Jt).checked=!!gt[de]);Bt==="sound"&&(q.setEnabled(gt.sound),gt.sound&&q.start())});const Vt=q0("photo-views");for(const gt of[...tl,...lc,...Hh,...Oh,...Uh]){const Bt=document.createElement("button");Bt.innerHTML="<b>"+gt.id+"</b>"+gt.label,Bt.title=gt.note+" ("+gt.photo+")",Bt.addEventListener("click",()=>{ie("play"),Ie();const Jt=Object.keys(Es).find(de=>Es[de].views.includes(gt));Jt===e?C(gt):ke(Jt,()=>C(gt))}),Vt.appendChild(Bt)}const Xt=q0("t-compare");Xt.addEventListener("change",()=>q0("compare").hidden=!Xt.checked);const ne=()=>{a.render(l,p,{time:performance.now()/1e3,dt:1/60});const gt=r.toDataURL("image/jpeg",.92),Bt=document.createElement("a"),Jt=new Date,de=Re=>String(Re).padStart(2,"0");Bt.download="villacana-"+Jt.getFullYear()+"-"+de(Jt.getMonth()+1)+"-"+de(Jt.getDate())+"T"+de(Jt.getHours())+"-"+de(Jt.getMinutes())+"-"+de(Jt.getSeconds())+".jpg",Bt.href=gt,Bt.click(),Ut("Still saved")};q0("btn-save").addEventListener("click",ne),t.hud&&(Ge=Kd({source:"afterlight",scene:l,camera:p,canvas:r,ignoreObject:g.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(o3(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(_l(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:()=>{X.clear(),Ot=!1,Pt.id=It.id=-1,Pt.x=Pt.y=0},draw:()=>a.render(l,p,{time:performance.now()/1e3,dt:1/60}),onBusyChange:gt=>{gt&&document.pointerLockElement&&document.exitPointerLock()}}),Ge.setEnabled(B==="play")),window.addEventListener("resize",A);const re=q0("veil");let te=!1,ue=0;const fe=gt=>new Promise(Bt=>setTimeout(Bt,gt)),He=async(gt,Bt)=>{if(!te){te=!0,ue=performance.now(),re.textContent=gt,re.classList.add("on");try{await fe(200),await Bt()}finally{te=!1,re.classList.remove("on")}}},ke=(gt,Bt,Jt)=>He(_[gt]?"":"Opening "+Es[gt].name,async()=>{let de;try{const Re=!_[gt];de=await I(gt),Re&&q.add(de.emitters)}catch(Re){console.warn("Could not open "+gt,Re),Jt==null||Jt(),Ut("Could not open "+Es[gt].name+". Check your connection");return}l.remove(E.group),l.add(de.group),E=de,e=gt,W=n(),h=!1,w=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(E.airs),S(),Bt(),L(!0),T.apply(p,0,0),await d.compileAsync(l,p),d.shadowMap.needsUpdate=!0}),Kt=(gt,Bt)=>T.teleport(gt,Bt,T.yaw*180/Math.PI,T.pitch*180/Math.PI),Le=()=>{if(te)return;const gt=Q4(e,T.x,T.z);if(gt){ke(gt.to,()=>Kt(...gt.spot),()=>Kt(...gt.back));return}const Bt=t6(e,T.x,T.z,T.yaw);Bt&&He("",()=>Kt(...Bt))};let Je=performance.now(),Xe=0,g0=0,ee=0,we=0,Ee="",Se=0;const We={camera:p,pipeline:a,scene:l,store:s,player:T,frames:0,fps:0,openPanel:je,goHero:C,updateSections:L,get world(){return E},get region(){return e},get moving(){return te},builds:()=>_};window.__pilot=We;const _e=gt=>{const Bt=Math.min(.1,(gt-Je)/1e3);if(Je=gt,te&&re.classList.contains("on")&&gt-ue>200){requestAnimationFrame(_e);return}const Jt=gt/1e3;d0.uTime.value=Jt;const de=s.value;if(d0.uBounce.value+=((de.bounce?1:0)-d0.uBounce.value)*Math.min(1,Bt*6),i.intensity=de.flashlight?14:0,te)T.speed=0;else if(B==="play"&&!H){const Re=i0=>X.has(i0)?1:0;ht.move.set(Re("KeyD")-Re("KeyA")+Pt.x,Re("KeyW")+Re("ArrowUp")-Re("KeyS")-Re("ArrowDown")-Pt.y),ht.lookDX+=(Re("ArrowRight")-Re("ArrowLeft"))*Bt*1.8,ht.run=X.has("ShiftLeft")||X.has("ShiftRight")||jt||Math.hypot(Pt.x,Pt.y)>.95,ht.crouch=yt,T.update(Bt,ht,de.motion),Le()}else B==="title"&&(ht.lookDX=Math.sin(Jt*.15)*6e-4,ht.lookDY=0,ht.move.set(0,0),T.update(Bt,ht,de.motion));if(ht.lookDX=0,ht.lookDY=0,T.apply(p,H?0:de.motion,Jt),L(),g.follow(p),q.update(p.position.x,p.position.y,p.position.z,T.yaw,E.coverAt(T.x,T.z),Jt),B==="play"&&t.hud){const Re=Es[e].place??o6(T.x,T.z);Re!==Ee&&(Ee=Re,Se=Jt,q0("place").textContent=Re),q0("place").style.opacity=Jt-Se<3.5?"1":"0"}E.motes.group.visible=de.shafts,E.motes.bind(m,a.height/(2*Math.tan(p.fov*Math.PI/360))),a.render(l,p,{time:Jt,dt:Bt}),Xe++,we++,ee+=Bt,ee>1&&(g0=we/ee,we=0,ee=0),We.frames=Xe,We.fps=Math.round(g0),requestAnimationFrame(_e)};T.onStep=gt=>q.step(E.surfaceAt(T.x,T.z),gt,ht.crouch),requestAnimationFrame(_e)}s6().catch(t=>Bi(String(t&&t.message?t.message:t)));export{Oe as M,$h as a,L4 as b,U4 as c,A1 as d,E4 as e,vc as f,Yt as g,m6 as l,A4 as m,eh as p,Zt as r,D0 as x};
