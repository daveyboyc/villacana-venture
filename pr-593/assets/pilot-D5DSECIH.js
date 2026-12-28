const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-BzE-tdc0.js","./materials-B_6iQsap.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-DcY4Cak6.js","./middle_pool-CoH8UVVr.js","./geom-nXPzhRTs.js","./materials-CKL0kPra.js","./slice-buildings-vXQApSyE.js","./main-pool-lawn-DzStrJoC.js","./silvia-paving-CYtYei71.js","./notes-tool-CJMuqukw.js","./notes-export-DINcO3pR.js","./play-notes-store-Z-gUJkMg.js","./notes-tool-C438SVc1.css","./catalog-CrYISamX.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-D3LqzSsq.js","./index-D7SAdqit.js","./ground_plan_main_pool-CC95rCwy.js","./dali_car_park_details-Cmmpewtl.js"])))=>i.map(i=>d[i]);
var nd=Object.defineProperty;var ad=(t,o,e)=>o in t?nd(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var ke=(t,o,e)=>ad(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{N as Fi,O as P0,P as n0,Q as lt,R as Pe,S as Oo,T as A1,U as z2,s as rd,V as R0,W as vs,X as gn,Y as wo,K as Za,Z as cd,$ as xa,a0 as po,a1 as H1,a2 as qr,a3 as id,a4 as ld,a5 as Vi,a6 as Fo,a7 as ba,m as Fa,a8 as Xs,a9 as Bi,n as fo,aa as S2,ab as oo,ac as v1,ad as B0,ae as hd,af as dd,ag as xt,ah as ya,ai as hs,aj as go,ak as $i,al as Ec,am as I1,an as mi,ao as an,ap as P2,aq as en,ar as A2,as as fd,at as I2,au as vi,av as pd,aw as ud,ax as Wr,ay as md,az as gi,aA as Lr,aB as on,t as vd,_ as Tc}from"./middle_pool-CoH8UVVr.js";import{C as ve,V as rs,a as st,D as gd,R as Ui,H as lc,B as xo,F as I0,O as wd,S as Oi,M as r0,b as Hi,W as _2,L as C1,c as q0,d as O0,U as wi,A as xd,e as bd,f as yd,N as Md,g as kd,P as zd,h as Sd,i as Pd,I as Jo,j as Ad,k as Id,l as _d,m as Gd,n as Xn,o as G2,p as E2,q as Ed,r as Td,s as To,G as Io,t as Y1,u as Ue,v as yl,w as Yi,x as Ks,Q as As,y as ln,z as jd,E as Dd,J as Xi,K as Wo,T as En,X as Rr,Y as Ms,Z as Cr,_ as hc,$ as qd,a0 as Ml,a1 as Ln,a2 as Ko,a3 as Wd,a4 as T2,a5 as yn,a6 as xi,a7 as pn,a8 as j2,a9 as Ld,aa as Rd,ab as Cd,ac as Nd,ad as Fd,ae as Vd}from"./materials-B_6iQsap.js";import{c as Mo,d as rn,a as Qo,b as dc,t as Bd,e as ma,p as $d,f as jc,g as Rn,l as kl,h as Ud,i as Ar,m as Od}from"./notes-tool-CJMuqukw.js";import{a as Hd}from"./asset-DmZE65Zp.js";import{b as Yd}from"./play-notes-store-Z-gUJkMg.js";import{m as Xd,r as Zd,b as zl,a as Kd}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-DINcO3pR.js";const os={axis:Fi.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},E0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:P0.end,stoneFrom:P0.across[0]}},Sl={along:8*E0.ramp.pitch-E0.gate,across:2*E0.ramp.pitch-(E0.ramp.crossPhase+1.5*E0.ramp.pitch)},fe=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Pl,apron:Dc,lane:qc}=os,D2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Pl.along.map(fe)}));
  vec2 d = p - vec2(${Pl.origin.map(fe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${fe(os.crossing)};
  pitch = apron ? ${fe(Dc.pitch)} : ${fe(qc.pitch)};
  edge = (apron ? ${fe(Dc.edge)} : ${fe(qc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${fe(os.slot)} : ${fe(os.crossing)}),
              w.y + (apron ? ${fe(Dc.crossPhase)} : ${fe(qc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${fe(os.slot)}) < ${fe(os.slotHalfBand)}
      || abs(w.x-${fe(os.crossing)}) < ${fe(os.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Al,ramp:Jd,porch:Il}=E0,Qd=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${fe(Al.phase)},0.);
  vec2 landing = (p + vec2(${fe(Sl.along)},${fe(Sl.across)}))
                  * (${fe(Al.pitch)}/${fe(Jd.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${fe(Il.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${fe(Il.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,fc=`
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
`,ha=n0(os.axis.origin,os.axis.along),xs=(t,o)=>Pe(ha,t,o),S0=(t,o)=>lt(ha,t,o),q2=30,t3=n0(Mo.foot,[Mo.toward[0]-Mo.foot[0],Mo.toward[1]-Mo.foot[1]]),Zi=t=>lt(t3,q2,-t),pc=xs(...Zi(0))[0],Ka=[[2,.85],[6.4,.95],[os.slot,.57],[os.crossing,.57],[pc,.6]];function Va(t){for(let o=1;o<Ka.length;o++){const[e,n]=Ka[o-1],[r,s]=Ka[o];if(t<=r)return n+(s-n)*Math.max(0,(t-e)/(r-e))}return .6}function e3(t,o){const[e,n]=xs(t,o);return e>=2&&e<pc&&Math.abs(n)<1.15?Va(e):void 0}function o3(t,o){const[e,n]=xs(t,o);return e>=2.2&&e<pc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function bi(t,o){const[e,n]=xs(t,o);return e<25.6&&Math.abs(n)<2.3}function s3(t,o){const[e,n]=xs(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function n3(t,o){const[e,n]=xs(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function ds(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const Cn={x:-170.47,z:63.99,turn:-45,soil:.6};function W2(){const t=Fi.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const L2=-.54,us=t=>t+L2,Lo={x0:-125,x1:36,z0:-86,z1:103},a3={x0:-124,x1:-14,z0:-84,z1:52},r3={x0:-56,x1:36,z0:4,z1:104},[Nr,_1]=Oo.wall.points,g1=Math.hypot(_1[0]-Nr[0],_1[1]-Nr[1]),as=n0(_1,[_1[0]-Nr[0],_1[1]-Nr[1]]);function so(t,o){return lt(as,t,-o)}function N1(t,o){const[e,n]=Pe(as,t,o);return[e,-n]}const Wc=A1.frame.origin,_l=A1.frame.toward,Hn=n0(Wc,[_l[0]-Wc[0],_l[1]-Wc[1]]);function un(t,o){return lt(Hn,t,o)}function c3(t,o){return Pe(Hn,t,o)}const uc=t=>{const o=z2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Ja=z2.mainParkingRing,Fr=uc("picasso"),F1=uc("picasso-beach-lane"),Bn=uc("picasso-access"),Vr=uc("bolivia"),G1=F1[0],Br=F1[F1.length-1],Ba=Math.hypot(Br[0]-G1[0],Br[1]-G1[1]),$a=n0(G1,[Br[0]-G1[0],Br[1]-G1[1]]);function Ls(t,o){return lt($a,t,-o)}function R2(t,o){const[e,n]=Pe($a,t,o);return[e,-n]}const Qa=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],$s=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],$r=Oo.island.centre,C2=Oo.island.radius,Gl=Math.atan2(-Hn.cz,-Hn.cx),El=Math.atan2(-as.az,-as.ax),[Lc,Tl]=Oo.centreRow.points,yi=n0(Lc,[Tl[0]-Lc[0],Tl[1]-Lc[1]]),i3=Math.atan2(yi.az,yi.ax),[Rc,jl]=Oo.southRow.points,l3=n0(Rc,[jl[0]-Rc[0],jl[1]-Rc[1]]),N2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=un(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Gl,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=un(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Gl,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,r]=lt(yi,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:r,angle:i3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:El,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:El,length:3.9,width:1.72,height:1.46,seed:.78}],V1=rn.centreRowPalms.items.map(t=>t.at),h3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],d3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],f3=Qo.parterre.corners,Mi=gn.mouth.bollard;function St(t,o){let e=rd(t,o)+L2;const[n,r]=xs(t,o);if(n>=122&&n<=130&&Math.abs(r)<=4){const s=wo((128-n)/5,0,1);e=e+(-.27-e)*s*wo((4-Math.abs(r))/1.5,0,1)}return e}function p3(t,o){const[e,n]=xs(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Lo.x0&&t<=Lo.x1&&o>=Lo.z0&&o<=Lo.z1&&(R0(t,o,Ja)||R0(t,o,Qa)||R0(t,o,$s)||vs(t,o,Bn)<=5.5||vs(t,o,Fr)<=7.5||vs(t,o,F1)<=6.5||vs(t,o,Vr)<=6))}function u3(t,o){if(!p3(t,o))return;let e=St(t,o);const[n,r]=N1(t,o);if(n>=-.8&&n<=27){const f=n>=2&&n<=10.2?-2.4:0,l=n>=14?2.6:1.65;r>=f&&r<=l&&(e+=.12*wo((27-n)/2.2,0,1))}const[s,a]=R2(t,o);if(s>=0&&s<=Ba&&a>=-2.95&&a<=-1.65&&(e+=.12),R0(t,o,$s)){const[,f]=Pe(l3,t,o);if(f>=1.95&&f<=3.25)e+=.28*wo((f-1.95)/1.3,0,1);else if(f>3.25){const l=wo((f-3.25)/2.4,0,1);e+=.28*(1-l)+.02*l}}return e}function m3(t,o,e=.28){for(const n of N2){const r=t-n.x,s=o-n.z,a=Math.cos(n.angle),f=Math.sin(n.angle),l=r*a+s*f,m=-r*f+s*a;if(Math.abs(l)<n.length*.5+e&&Math.abs(m)<n.width*.5+e)return!0}return!1}function v3(t,o){if(t<Lo.x0||t>Lo.x1||o<Lo.z0||o>Lo.z1)return!1;let e=!1;const[n,r]=xs(t,o);n>=122.3&&n<=141.5&&Math.abs(r)<(n<134?.68:1.55)&&(e=!0),!e&&vs(t,o,Bn)<=.85&&(e=!0),!e&&(R0(t,o,Ja)||R0(t,o,Qa))&&(e=!0),!e&&R0(t,o,$s)&&(e=!0),!e&&(vs(t,o,Vr)<=2.3||vs(t,o,Fr)<=2.75)&&(e=!0);const[s,a]=R2(t,o);if(!e&&s>=-1.5&&s<=Ba+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[f,l]=N1(t,o);if(f>=-g1-.25&&f<=.35&&Math.abs(l)<.45)return!1;const[m,p]=c3(t,o);if(!(m>=74.7&&m<=78.3)&&m>=.5&&m<=105.5&&Math.abs(p-3.2)<.42||Math.hypot(t-$r[0],o-$r[1])<C2+.35)return!1;for(const[h,c]of V1)if(Math.hypot(t-h,o-c)<.85)return!1;if(R0(t,o,h3)||R0(t,o,d3)||R0(t,o,f3)||m3(t,o))return!1;for(const[h,c]of[[-10.1,49.2],[-9.1,50.6]]){const d=t-h,w=o-c,i=d*as.ax+w*as.az,g=-d*as.az+w*as.ax;if(Math.abs(i)<.78+.28&&Math.abs(g)<.56+.28)return!1}return!(Math.hypot(t-Mi[0],o-Mi[1])<.48)}const E1=93.6,w1=E1-dc.end,z0=-.27,x1=-dc.across[0],ia=dc.risers.map(t=>E1-t),Ua=71.7,t1=123;function Ra(t,o){return o<x1?z0*ia.filter(e=>t>e).length/ia.length:z0*wo((t-w1)/dc.end,0,1)}function g3(t,o){const[e,n]=xs(t,o);return e>=Ua&&e<=t1&&Math.abs(n)<=.95?Ra(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?z0:u3(t,o)}function w3(t,o){const[e,n]=xs(t,o);return e>=64&&e<=t1+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||v3(t,o)}function Cc(t,o){const[e,n]=S0(t,o);return{x:e,z:n}}const x3=[[26,-.45,1.5],[29.7,-.45,1.5]],Tn=n0(Za.center,Za.forward),mn=(t,o)=>lt(Tn,t,o),F2=(t,o)=>Pe(Tn,t,o),{beds:b3,openings:y3,doorway:Nc,paving:ki}=cd,zi=[...ki.sections,...x3],e1=zi.slice(1).flatMap(([t,o,e],n)=>{const[r,s,a]=zi[n];return r<t?[{a:r,b:t,l:s,r:o,t:a,s:e}]:[]});function Dl(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=F2(t,o),r=.23;if(e<-7.6||e>zi.at(-1)[0]-r)return!1;if(e<.35)return Math.abs(n)<Za.opening/2-r;const s=e1.find(f=>e<=f.b),a=(e-s.a)/(s.b-s.a);return n>s.l+(s.r-s.l)*a+r&&n<s.t+(s.s-s.t)*a-r}const V2=y3.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],r=e[1]-o[1],s=n0(o,[n,r]);return{...t,frame:s,mid:Math.hypot(n,r)*t.at}}),bo=n0([...E0.origin],[...E0.along]),lo=E0.end,b1=[0,10,18,20.78,22.212226,23.61,29.5,lo],cs=t=>-.88552083*Math.max(0,(t-29.5)/(lo-29.5)),Zs=(t,o=0)=>lt(bo,t,o+cs(t)),Fc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(E0.gate-E0.ramp.end)/13.2];function L0(t){const o=Math.max(1,b1.findIndex(e=>e>=t));return Fc[o-1]+(Fc[o]-Fc[o-1])*(t-b1[o-1])/(b1[o]-b1[o-1])}function mc(t,o){const[e,n]=Pe(bo,t,o);return[e,n-cs(e)]}function M3(t,o){const[e,n]=mc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=lo&&Math.abs(n)<=1)return L0(e)}function k3(t,o){const[e,n]=mc(t,o);if(!(e<-.5||e>lo||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>lo-.45?.61:.77)}const z3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([r,s])=>lt(bo,r,s)));function S3(t,o){const[e,n]=Pe(bo,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const P3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,r])=>{const[s,a]=Zs(Number(o));return{id:"W2-"+t,label:String(r),photo:"IMG_"+t,x:s,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),A3=[{s:11.45,c:-2.34,y:2.29,nx:-bo.ax,nz:-bo.az},{s:26.68,c:1.04,y:2.03,nx:-bo.cx,nz:-bo.cz}].map(({s:t,c:o,y:e,nx:n,nz:r})=>{const[s,a]=lt(bo,t,o);return{x:s,y:e,z:a,nx:n,nz:r,w:.69,text:"CALLE EVA"}}),y1={x0:-186,x1:-117,z0:10,z1:126},I3={x0:-250,x1:-100,z0:-20,z1:140},_3=36.4552,G3=-5.05,[E3,T3]=mn(-1.45,0),[j3,D3]=mn(12,.14),Ki=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-153.77,z:38.905,yaw:325,pitch:-8,fov:67,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...P3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Cc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Cc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Cc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:E3,z:T3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:j3,z:D3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function q3(t){if(!t)return null;const o=t.toUpperCase();return Ki.find(e=>e.id===o)??null}const Wn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},ar={grain:.019,halo:.032,fringe:0,distort:.103},ql={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function W3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=r=>{const s=t.get(r);return s?Number(s):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Wn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const h1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function rr(){const t=new gd(new Uint16Array(4),1,1,1);return t.format=Ui,t.type=lc,t.needsUpdate=!0,t}const i0={uTime:{value:0},uSunDir:{value:new st(0,1,0)},uSunColor:{value:new ve(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ve(.8,.6,.4)},uSkyZenith:{value:new ve(.1,.2,.4)},uSkyMid:{value:new ve(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ve(1,.5,.2)},uSkyGround:{value:new ve(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:rr()},uProbeB:{value:rr()},uProbeC:{value:rr()},uProbeD:{value:rr()},uProbeOrigin:{value:new st(0,0,0)},uProbeSize:{value:new st(1,1,1)},uProbeOn:{value:0},uPcss:{value:new rs(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new rs(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new rs(0,0,-100,1))},uGroundBounce:{value:new ve(.25,.14,.08)},uSkyWarm:{value:0}},Ji=new xo;Ji.setAttribute("position",new I0([-1,-1,0,3,-1,0,-1,3,0],3));Ji.setAttribute("uv",new I0([0,0,2,0,0,2],2));const L3="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",X1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,R3=new wd(-1,1,1,-1,0,1),B2=new Oi,Qi=new r0(Ji,void 0);Qi.frustumCulled=!1;B2.add(Qi);function Ns(t,o,e={}){return new Hi({vertexShader:L3,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function Fs(t,o,e){Qi.material=o,t.setRenderTarget(e),t.render(B2,R3)}function Js(t,o,e={}){return new _2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:lc,format:Ui,minFilter:C1,magFilter:C1,depthBuffer:!1,generateMipmaps:!1,...e})}const C3=`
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
}`,N3=`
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
}`;class F3{constructor(o,e){ke(this,"rt");ke(this,"tmp");ke(this,"gtao");ke(this,"blur");ke(this,"frame",0);this.rt=Js(o,e,{type:wi}),this.tmp=Js(o,e,{type:wi}),this.gtao=Ns(C3,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new O0},uProj:{value:new O0},uRes:{value:new q0(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Ns(N3,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new q0(1/o,1/e)},uProjInv:{value:new O0}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,r){const s=this.gtao.uniforms;s.tDepth.value=n,s.tG.value=r,s.uProjInv.value.copy(e.projectionMatrixInverse),s.uProj.value.copy(e.projectionMatrix),s.uFrame.value=this.frame++%16,Fs(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),Fs(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const V3=`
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
}`,B3=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class $3{constructor(o,e){ke(this,"down",[]);ke(this,"up",[]);ke(this,"downMat");ke(this,"upMat");ke(this,"levels",5);this.downMat=Ns(V3,{tSrc:{value:null},uTexel:{value:new q0},uClamp:{value:40}}),this.upMat=Ns(B3,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new q0},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const r=Math.pow(2,n+1);this.down.push(Js(o/r,e/r)),this.up.push(Js(o/r,e/r))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,r){let s=e,a=n,f=r;for(let u=0;u<this.levels;u++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/a,1/f),Fs(o,this.downMat,this.down[u]),s=this.down[u].texture,a=this.down[u].width,f=this.down[u].height;let l=this.down[this.levels-1].texture,m=this.down[this.levels-1].width,p=this.down[this.levels-1].height;for(let u=this.levels-1;u>=0;u--)this.upMat.uniforms.tLow.value=l,this.upMat.uniforms.tHigh.value=this.down[u].texture,this.upMat.uniforms.uTexel.value.set(1/m,1/p),this.upMat.uniforms.uMix.value=u===this.levels-1?0:.85,Fs(o,this.upMat,this.up[u]),l=this.up[u].texture,m=this.up[u].width,p=this.up[u].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const U3=`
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
}`,O3=`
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
}`,H3=`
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
}`;class Y3{constructor(o,e){ke(this,"merged");ke(this,"ldr");ke(this,"fxaa");ke(this,"merge");ke(this,"comp");this.merged=Js(o,e,{generateMipmaps:!0,minFilter:bd}),this.ldr=Js(o,e,{type:wi}),this.fxaa=Ns(H3,{tSrc:{value:null},uRes:{value:new q0(o,e)}}),this.merge=Ns(U3,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new O0},uShaftRes:{value:new q0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new rs(0,0,0,0)},uGRes:{value:new q0(o,e)}}),this.comp=Ns(O3,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new q0(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:ar.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:ar.halo},uFringe:{value:ar.fringe},uDistort:{value:ar.distort},uAutoExp:{value:1},uSunUV:{value:new st},uSunCol:{value:new ve},uFlare:{value:1},uGlare:{value:new st},uWarm:i0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,r){this.merge.uniforms.uHazeCol.value.set(o,e,n,r)}mergeInputs(o,e,n,r,s,a,f,l,m,p=!1){const u=this.merge.uniforms;u.tDepth.value=f??null,u.uLocalDaylight.value=!!(p&&f&&(l!=null&&l.isPerspectiveCamera)&&!(l instanceof xd)&&!o.xr.isPresenting),l&&u.uLocalDaylight.value&&u.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(l.matrixWorld).multiply(l.projectionMatrixInverse),l&&(u.uNear.value=l.near,u.uFar.value=l.far),m&&u.uShaftRes.value.copy(m),u.tColor.value=e,u.tG.value=n,u.tAO.value=r,u.tShaft.value=s,u.tSSR.value=a,u.uAO.value=r?1:0,u.uShaft.value=s?1:0,u.uSSR.value=a?1:0,Fs(o,this.merge,this.merged)}finish(o,e,n,r,s){const a=this.comp.uniforms;a.uSunUV.value.copy(s.sunUV),a.uSunCol.value.copy(s.sunCol),a.uFlare.value=s.flare,s.glare?a.uGlare.value.copy(s.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=r,a.tG.value=s.gbuf,a.uCourt.value=s.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=s.ev,a.uBodycam.value=s.bodycam,a.uSharp.value=s.sharp,a.uGrain.value=s.grain,a.uTime.value=s.time,a.uTone.value=s.tone,a.uAutoExp.value=s.auto?1:0,Fs(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,Fs(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const X3=`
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
}`;class Z3{constructor(){ke(this,"a",Js(1,1));ke(this,"b",Js(1,1));ke(this,"mat");ke(this,"first",1);this.mat=Ns(X3,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new q0(1,1)}})}get texture(){return this.a.texture}render(o,e,n,r,s,a){const f=this.mat.uniforms;f.tColor.value=e,f.tG.value=a,f.tPrev.value=this.a.texture,f.uDt.value=Math.min(s,.1),f.uFirst.value=this.first,f.uSize.value.set(n,r),this.first=0,Fs(o,this.mat,this.b);const l=this.a;this.a=this.b,this.b=l}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const eo={segments:24,rectangles:8,mats:4,air:4};function o1(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Aa(t){return{value:Array.from({length:t},()=>new rs(0,0,0,0))}}function cr(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function K3(t){const o=cr(t,"section"),e=new Map;let n=0,r=0,s=0;for(const g of o.values()){e.set(g.id,cr(g.lanes,g.id+" lane")),cr(g.rectangles,g.id+" rectangle"),cr(g.mats,g.id+" mat");for(const x of g.lanes){if(x.pts.length<2)throw Error(`Empty lane ${g.id}/${x.id}`);n+=x.pts.length-1}r+=g.rectangles.length,s+=g.mats.length}o1("lane segments",n,eo.segments),o1("rectangles",r,eo.rectangles),o1("mats",s,eo.mats);const a=Aa(eo.segments),f=Aa(eo.segments),l=Aa(eo.rectangles),m=Aa(eo.rectangles),p=Aa(eo.rectangles),u=Aa(eo.mats),h={value:new rs(0,0,0,0)};let c=0,d=0,w=0;for(const g of o.values()){const x=e.get(g.id);for(const b of[...x.keys()].sort()){const M=x.get(b);let S=0;for(let z=1;z<M.pts.length;z++){const[v,y]=M.pts[z-1],[P,A]=M.pts[z],_=Math.hypot(P-v,A-y);if(!(_>0&&Number.isFinite(_)&&M.hw>0))throw Error(`Invalid segment ${g.id}/${b}/${z-1}`);a.value[c].set(v,y,P,A),f.value[c++].set(M.hw,M.front,S,M.kind),S+=_}}for(const b of g.rectangles)l.value[d].set(b.f.ox,b.f.oz,b.f.ax,b.f.az),m.value[d].set(b.a0,b.a1,b.c0,b.c1),p.value[d++].set(b.kind,b.y,0,0);for(const b of g.mats)u.value[w].set(b.x,b.z,b.along,b.angle),h.value.setComponent(w++,b.across)}function i(g,x,b){var S,z;const M=(z=(S=e.get(g))==null?void 0:S.get(x))==null?void 0:z.pts;if(!(M!=null&&M[b])||!M[b+1])throw Error(`Missing paving axis ${g}/${x}/${b}`);return{value:new rs(...M[b],...M[b+1])}}return{segment:i,uniforms:{uLaneA:a,uLaneB:f,uRectA:l,uRectB:m,uRectC:p,uMatA:u,uMatAcross:h}}}const J3=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${eo.air}]; uniform vec4 uAirB[${eo.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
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
  for (int i = 0; i < ${eo.air}; i++) {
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
  for (int i = 0; i < ${eo.air}; i++) {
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
}`;class Q3{constructor(o,e,n,r){ke(this,"rt");ke(this,"mat");ke(this,"frame",0);ke(this,"invVP",new O0);o1("shaft air boxes",r.length,eo.air),this.rt=Js(o,e);const s=Array.from({length:eo.air},()=>new rs),a=Array.from({length:eo.air},()=>new rs);r.forEach((f,l)=>{s[l].set(f.cx,f.cz,f.halfLen,f.halfWidth),a[l].set(f.ax,f.az,f.density,f.height)}),this.mat=Ns(J3,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new O0},uCam:{value:new st},uSunDir:{value:new st},uSunColor:{value:new ve},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:s},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s,a){const f=r.shadow.map;if(!f)return!1;const l=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),l.tDepth.value=n,l.tShadow.value=f.texture,l.uShadowMat.value.copy(r.shadow.matrix),l.uCam.value.copy(e.position),l.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),l.uSunColor.value.copy(s),l.uFrame.value=this.frame++%32,l.uTime.value=performance.now()/1e3,l.uNear.value=e.near,l.uFar.value=e.far,l.uGain.value=a,l.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,Fs(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const t5=`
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
}`;class e5{constructor(o,e,n){ke(this,"rt");ke(this,"mat");ke(this,"frame",0);this.rt=Js(o,e),this.mat=Ns(t5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new O0},uProjInv:{value:new O0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=r,a.tG.value=s,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,Fs(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const o5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class s5{constructor(o,e){ke(this,"renderer");ke(this,"sceneRT");ke(this,"width",2);ke(this,"height",2);ke(this,"preset",Wn.balanced);ke(this,"caps");ke(this,"ao",null);ke(this,"shafts",null);ke(this,"ssr",null);ke(this,"bloom");ke(this,"exposure",new Z3);ke(this,"comp");ke(this,"debugMat",Ns(o5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));ke(this,"airs",[]);ke(this,"sun",null);ke(this,"sunColor",new ve(1,1,1));ke(this,"shaftGain",1);ke(this,"flare",1);ke(this,"glareWorld",null);ke(this,"glareAmt",0);ke(this,"glareV",new st);ke(this,"hazeDensity",.03);ke(this,"hazeScale",1.1);ke(this,"preRender",[]);ke(this,"debug",null);ke(this,"fixedExposure",null);ke(this,"viewEV",0);ke(this,"sunUV",new st);ke(this,"sunTmp",new st);ke(this,"camera",null);ke(this,"shaftResV",new q0(1,1));this.settings=e;const n=new yd({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Md,n.outputColorSpace=kd,n.shadowMap.enabled=!0,n.shadowMap.type=zd,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const r=n.getContext(),s=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:s,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const o=i0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,r=1){let s=o*n,a=e*n;const f=this.preset.maxPixels,l=Math.min(1,Math.sqrt(f/(s*a)))*r;s=Math.max(2,Math.round(s*l)),a=Math.max(2,Math.round(a*l)),!(s===this.width&&a===this.height&&this.sceneRT)&&(this.width=s,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(s,a,!1),this.build())}build(){var m,p,u,h;const o=this.width,e=this.height,n=this.preset,r=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=r,(m=this.sceneRT)==null||m.dispose();const s=new Sd(o,e);s.type=Pd,this.sceneRT=new _2(o,e,{type:lc,format:Ui,count:2,samples:r,minFilter:C1,magFilter:C1,depthBuffer:!0,depthTexture:s,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((p=this.ao)==null||p.dispose(),this.ao=null,n.gtao!=="off"){const[c,d]=a(n.gtao==="half"?.5:1);this.ao=new F3(c,d)}(u=this.shafts)==null||u.dispose();const[f,l]=a(n.rayScale);if(this.shafts=new Q3(f,l,n.steps,this.airs),(h=this.ssr)==null||h.dispose(),this.ssr=null,n.ssr!=="off"){const[c,d]=a(n.ssr==="half"?.5:1);this.ssr=new e5(c,d,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new $3(o,e),this.comp?this.comp.resize(o,e):this.comp=new Y3(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const r=this.renderer,s=this.settings();for(const h of this.preRender)h(r,o,e);this.camera=e,i0.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(o,e);const a=this.sceneRT.depthTexture,f=this.sceneRT.textures[0],l=this.sceneRT.textures[1];let m=null;this.ao&&s.ao&&(this.ao.render(r,e,a,l),m=this.ao.rt.texture);let p=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let u=null;this.ssr&&s.reflections&&(this.ssr.render(r,e,f,a,l),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,f,l,m,p,u,a,e,this.shaftRes(),this.courtEnabled(s)),this.finishFrom(this.comp.merged.texture,n,s),r.setRenderTarget(null)}finishFrom(o,e,n){const r=this.renderer;if(this.bloom.render(r,o,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const s=this.debugMat.uniforms;let a=o;s.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,s.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,s.uMode.value=2,s.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],s.uMode.value=2,s.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,s.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,s.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,s.uMode.value=2,s.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],s.uMode.value=2,s.uScale.value=.3),s.tSrc.value=a,Fs(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const s=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=s.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new st(0,0,-1).applyQuaternion(this.camera.quaternion).dot(s)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const s=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),f=new st(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(f)>0&&Math.abs(s.x)<.95&&Math.abs(s.y)<.95&&this.glareV.set(s.x*.5+.5,s.y*.5+.5,this.glareAmt)}this.comp.finish(r,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,r=this.settings();for(const u of this.preRender)u(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const s=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],f=this.sceneRT.textures[1];let l=null;this.ao&&r.ao&&(this.ao.render(n,e,s,f),l=this.ao.rt.texture);let m=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(m=this.shafts.rt.texture);let p=null;return this.ssr&&r.reflections&&(this.ssr.render(n,e,a,s,f),p=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,f,l,m,p,s,e,this.shaftRes(),this.courtEnabled(r)),this.comp.merged.texture}}const Us=Math.PI/180;function n5(t,o,e){const r=t.getTime()/864e5+24405875e-1-2451545,s=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*Us,f=(s+1.915*Math.sin(a)+.02*Math.sin(2*a))*Us,l=(23.439-4e-7*r)*Us,m=Math.asin(Math.sin(l)*Math.sin(f)),p=Math.atan2(Math.cos(l)*Math.sin(f),Math.cos(f)),h=((280.46061837+360.98564736629*r)%360+e)*Us-p,c=o*Us,d=Math.sin(c)*Math.sin(m)+Math.cos(c)*Math.cos(m)*Math.cos(h),w=Math.asin(d),i=Math.atan2(Math.sin(h),Math.cos(h)*Math.sin(c)-Math.tan(m)*Math.cos(c))+Math.PI;return{elevation:w/Us,azimuth:(i/Us%360+360)%360}}function a5(t){const o=t.elevation*Us,e=t.azimuth*Us;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function r5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Us)+.15*Math.pow(o+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),s=Math.max(...r);return[r[0]/s,r[1]/s,r[2]/s]}const c5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Oa={el:NaN,az:NaN},Nn={el:NaN,az:NaN};function Wl(t){const o=c5[t],e=n5(new Date(o.when),_3,G3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Nn.el)&&Number.isFinite(Nn.az)&&(e.elevation=Nn.el,e.azimuth=Nn.az),Number.isFinite(Oa.el)&&(e.elevation=Oa.el),Number.isFinite(Oa.az)&&(e.azimuth=Oa.az);const n=a5(e),r=new st(n[0],n[1],n[2]).normalize(),s=r5(t==="golden"?Math.min(e.elevation,i0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new ve(s[0],s[1],s[2]);return i0.uSunDir.value.copy(r),i0.uSunColor.value.copy(a),i0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),i0.uSkyHorizon.value.setRGB(...o.horizon),i0.uSkyMid.value.setRGB(...o.mid),i0.uSkyZenith.value.setRGB(...o.zenith),i0.uSkyGlow.value.setRGB(...o.glow),i0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:r,colour:a}}const i5=`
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
}`,l5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Ll=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${i5}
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
}`;function Rl(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?Ll:Ll.replace("layout(location = 1) out highp vec4 gNormal;","");return new Hi({vertexShader:l5,fragmentShader:n,defines:e,uniforms:{uSunDir:i0.uSunDir,uSunColor:i0.uSunColor,uSkyHorizon:i0.uSkyHorizon,uSkyMid:i0.uSkyMid,uSkyGain:t?i0.uSkyGain:{value:1},uExpTex:i0.uExpTex,uSkyZenith:i0.uSkyZenith,uSkyGlow:i0.uSkyGlow,uSkyGround:i0.uSkyGround,uSkyWarm:i0.uSkyWarm,uDisc:{value:60}},side:Gd,depthWrite:!1,depthTest:!1,toneMapped:!1})}class h5{constructor(o){ke(this,"dome");ke(this,"cubeRT");ke(this,"cubeCam");ke(this,"capScene",new Oi);ke(this,"pmrem");ke(this,"envRT",null);this.renderer=o;const e=new Jo(1,3);this.dome=new r0(e,Rl(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new r0(e,Rl(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Ad(128,{type:lc,generateMipmaps:!1}),this.cubeCam=new Id(.1,10,this.cubeRT),this.pmrem=new _d(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Oe{constructor(){ke(this,"pos",[]);ke(this,"nor",[]);ke(this,"uv",[]);ke(this,"idx",[]);ke(this,"seeds",[]);ke(this,"seed",0);ke(this,"extra",{});ke(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,r,s){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,r),this.seeds.push(this.seed);for(const f of Object.keys(this.extra)){const l=this.extraSize[f],m=s&&s[f]?s[f]:new Array(l).fill(0);for(let p=0;p<l;p++)this.extra[f].push(m[p])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,r,s=0,a=0,f){const l=n1(o,e,r),m=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),p=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]),u=this.vertex(o,l,s,a,f),h=this.vertex(e,l,s+m,a,f),c=this.vertex(n,l,s+m,a+p,f),d=this.vertex(r,l,s,a+p,f);this.tri(u,h,c),this.tri(u,c,d)}quadUV(o,e,n,r,s,a,f,l){const m=n1(o,e,r),p=this.vertex(o,m,s[0],s[1]),u=this.vertex(e,m,a[0],a[1]),h=this.vertex(n,m,f[0],f[1]),c=this.vertex(r,m,l[0],l[1]);this.tri(p,u,h),this.tri(p,h,c)}box(o,e,n,r,s,a){this.quad([o,e,a],[r,e,a],[r,s,a],[o,s,a],o,e),this.quad([r,e,n],[o,e,n],[o,s,n],[r,s,n],-r,e),this.quad([r,e,a],[r,e,n],[r,s,n],[r,s,a],a,e),this.quad([o,e,n],[o,e,a],[o,s,a],[o,s,n],-n,e),this.quad([o,s,a],[r,s,a],[r,s,n],[o,s,n],o,-a),this.quad([o,e,n],[r,e,n],[r,e,a],[o,e,a],o,n)}obox(o,e,n,r,s,a,f,l){const m=-r,p=n,u=s/2,h=a/2,c=(b,M)=>[o+n*b+m*M,e+r*b+p*M],d=c(-u,-h),w=c(u,-h),i=c(u,h),g=c(-u,h),x=(b,M)=>this.quad([b[0],f,b[1]],[M[0],f,M[1]],[M[0],l,M[1]],[b[0],l,b[1]],0,f);x(w,d),x(i,w),x(g,i),x(d,g),this.quad([d[0],l,d[1]],[g[0],l,g[1]],[i[0],l,i[1]],[w[0],l,w[1]],0,0)}horizontal(o,e,n=!0,r,s=[]){const a=[...o];for(const h of s)a.push(...h);const f=o.map(h=>new q0(h[0],h[1])),l=s.map(h=>h.map(c=>new q0(c[0],c[1]))),m=Xn.triangulateShape(f,l),p=n?[0,1,0]:[0,-1,0],u=this.vertexCount;for(const h of a){const c=r?r(h[0],h[1]):[h[0],h[1]];this.vertex([h[0],e,h[1]],p,c[0],c[1])}for(const h of m){const c=a[h[0]],d=a[h[1]],w=a[h[2]];(d[0]-c[0])*(w[1]-c[1])-(d[1]-c[1])*(w[0]-c[0])<0===n?this.tri(u+h[0],u+h[1],u+h[2]):this.tri(u+h[0],u+h[2],u+h[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new xo;o.setAttribute("position",new I0(this.pos,3)),o.setAttribute("normal",new I0(this.nor,3)),o.setAttribute("uv",new I0(this.uv,2)),o.setAttribute("aSeed",new I0(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new I0(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new G2(this.idx,1):new E2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function n1(t,o,e){const n=o[0]-t[0],r=o[1]-t[1],s=o[2]-t[2],a=e[0]-t[0],f=e[1]-t[1],l=e[2]-t[2];let m=r*l-s*f,p=s*a-n*l,u=n*f-r*a;const h=Math.hypot(m,p,u)||1;return m/=h,p/=h,u/=h,[m,p,u]}const d5=`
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
`,f5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function tl(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=po.awnings.find(c=>c.id===e),r=H1.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,a]=t?[...n.wall].reverse():n.wall,f=a[0]-s[0],l=a[1]-s[1],m=Math.hypot(f,l),p=r+n.height+n.drop,u=t||o?n.depth:Math.min(1.85,n.depth),h=p-n.drop*u/n.depth;return{start:`vec2(${s.map(fe).join(",")})`,along:`vec2(${fe(f/m)},${fe(l/m)})`,width:fe(m),top:fe(p),reach:fe(u),lip:fe(h)}}const Ia=tl(!0),_a=tl(!1),Os=tl(!1,!0),p5=`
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
  vec2 start = west ? ${Ia.start} : (porch ? ${Os.start} : ${_a.start});
  vec2 along = west ? ${Ia.along} : (porch ? ${Os.along} : ${_a.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${Ia.width} : (porch ? ${Os.width} : ${_a.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${Ia.top} : (porch ? ${Os.top} : ${_a.top});
  float lip = west ? ${Ia.lip} : (porch ? ${Os.lip} : ${_a.lip});
  float reach = west ? ${Ia.reach} : (porch ? ${Os.reach} : ${_a.reach});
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
`,u5=`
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
    vec2 footPos = vec2(${Mo.foot.join(",")});
    vec2 climb = normalize(vec2(${Mo.toward.join(",")}) - footPos);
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
      vec2 foot = vec2(${Mo.foot.join(",")});
      vec2 up = normalize(vec2(${Mo.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${Mo.foot.join(",")});
      vec2 up = normalize(vec2(${Mo.toward.join(",")}) - foot);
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
      vec2 foot = vec2(${Mo.foot.join(",")});
      vec2 up = normalize(vec2(${Mo.toward.join(",")}) - foot);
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
      vec2 origin = vec2(${xa.axis.origin.join(",")});
      vec2 alongBed = normalize(vec2(${xa.axis.along.join(",")}));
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
      vec2 axis = ${Os.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${Os.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${Os.width},${Os.width}+.10,along))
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
`;function Ce(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Ed({...o,clearcoat:1}):new Td(o);return e.shadowSide=To,e.onBeforeCompile=n=>{if(n.uniforms.uTime=i0.uTime,n.uniforms.uWind=i0.uWind,n.uniforms.uSunDir=i0.uSunDir,n.uniforms.uSunColor=i0.uSunColor,n.uniforms.uBounce=i0.uBounce,n.uniforms.uProbeOn=i0.uProbeOn,n.uniforms.uProbeA=i0.uProbeA,n.uniforms.uProbeB=i0.uProbeB,n.uniforms.uProbeC=i0.uProbeC,n.uniforms.uProbeD=i0.uProbeD,n.uniforms.uProbeOrigin=i0.uProbeOrigin,n.uniforms.uProbeSize=i0.uProbeSize,n.uniforms.uPcss=i0.uPcss,n.uniforms.uFlash=i0.uFlash,n.uniforms.uCoverA=i0.uCoverA,n.uniforms.uCoverB=i0.uCoverB,n.uniforms.uGroundBounce=i0.uGroundBounce,n.uniforms.uSkyWarm=i0.uSkyWarm,t.uniforms)for(const p of Object.keys(t.uniforms))n.uniforms[p]=t.uniforms[p];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${f5}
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
          }`));const r=t.key==="stucco"||t.key==="stuccoWarm",s=r||t.key==="painted"||t.key==="timberDark"?p5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${d5}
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
`:"")+u5;a=a.replace("#include <lights_fragment_maps>",f?`#define ${f}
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function oe(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function hn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function k(t,o,e){return o+(e-o)*t()}function c0(t,o,e){const[n,r]=S0(t,o);return new st(n,e,r)}const D0=t=>[t.x,t.y,t.z];function Zt(t,o,e,n,r=n,s=6){const a=e.clone().sub(o).normalize(),f=a.clone().cross(Math.abs(a.y)>.9?new st(1,0,0):new st(0,1,0)).normalize(),l=a.clone().cross(f),m=p=>f.clone().multiplyScalar(Math.cos(p*2*Math.PI/s)).addScaledVector(l,Math.sin(p*2*Math.PI/s));for(let p=0;p<s;p++){const u=m(p),h=m(p+1);if(s>=6&&n>=.01)for(const[c,d,w]of[[o,n,-1],[e,r,1]]){const i=D0(a.clone().multiplyScalar(w)),g=t.vertex(D0(c),i,0,0),x=b=>t.vertex(D0(c.clone().addScaledVector(b,d)),i,b.dot(f)*d,b.dot(l)*d);t.tri(g,x(w>0?u:h),x(w>0?h:u))}t.quad(D0(o.clone().addScaledVector(u,n)),D0(o.clone().addScaledVector(h,n)),D0(e.clone().addScaledVector(h,r)),D0(e.clone().addScaledVector(u,r)))}}const Sn=(t,o,e)=>new st(o*Math.cos(t),e,o*Math.sin(t));function vc(t,o,e,n){function r(l,m,p){e(l,m,.005,.0015,3);const u=t()*.5;for(let h=0;h<11;h++){const c=h*2.4+m.x*.9,d=h%2===0||o>=.75,w=.06+t()*.085,i=.023+t()*.025,g=.035+t()*.086,x=.045+t()*.075,b=u+.18*t();d&&n(l.clone().lerp(m,h/10),c,w,i,g,x,b)}if(p&&t()<.34)for(let h=0;h<6;h++)n(m,h*1.047,.044,.03,.055+t()*.029,.025,p)}function s(l,m,p,u,h=0){for(let c=0;c<8;c++){const d=c*2.4+m,w=l.clone().add(Sn(d,u*.58,p*(.34+t()*.31)));e(l,w,.017,.006,5);for(let i=0;i<5;i++){const g=d+i*.91-1.82,x=w.clone().add(Sn(g,u*(.34+t()*.45),p*(.08+t()*.35)));r(w,x,h)}}}function a(l,m,p,u){e(l,m,.026,.017),e(m,p,.018,.009);for(let h=0;h<8;h++){const c=p.clone().lerp(m,t()**2),d=c.clone().add(Sn(2.4*h,.19+t()*.24,t()*.45-.12));e(c,d,.009,.004,4);for(let w=0;w<4;w++)r(d,d.clone().add(Sn(w*1.57,.12+t()*.15,t()*.43-.22)),u)}}function f(l,m,p){e(l,m,.133,.085,9);for(const u of p)e(m,u,.078,.051,9);for(let u=0;u<13;u++){const h=p[u%p.length],c=h.clone().add(Sn(u*2.4,.23+t()*.23,.04+t()*.2)),d=c.clone().add(Sn(u*2.4+.38,.39+t()*.64,.11+t()*.84));e(h,c,.042,.03),e(c,d,.03,.013);for(let w=0;w<12;w++){const i=d.clone().add(Sn(w*2.4,.52,t()*.83-.31));e(d,i,.014,.004,4);for(let g=0;g<6;g++)r(i,i.clone().add(Sn(g,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:s,tree:f}}const Cl=new st(0,1,0),ir=(t,o,e)=>new st(o*Math.cos(t),e,o*Math.sin(t));function m5(t,o){const e=new Io;e.name="W1-planting";let n=oe(3090);const r=new Oe,s=new Oe,a=new Oe;function f(i,g,x,b,M,S,z,v=2){const y=ir(g+Math.PI/2,1,0),P=ir(g,x,M);r.seed=z;const A=y.clone().multiplyScalar(8e-4);let _=[i.clone().sub(A),i,i.clone().add(A)];for(let T=1;T<=v;T++){const I=T/v,G=i.clone().addScaledVector(P,I).addScaledVector(Cl,-S*I*I),E=b*(.035+.965*Math.sin(I*Math.PI)**.64),j=G.clone().addScaledVector(Cl,-.24*E),L=[j.clone().addScaledVector(y,-E),G,j.clone().addScaledVector(y,E)];for(let D=0;D<2;D++)r.quadUV(D0(_[D]),D0(L[D]),D0(L[D+1]),D0(_[D+1]),[D/2,(T-1)/v],[D/2,I],[(D+1)/2,I],[(D+1)/2,(T-1)/v]);_=L}}const{climber:l,shrub:m,tree:p}=vc(()=>n(),o,(i,g,x,b,M)=>{if(Zt(s,i,g,Math.max(x,.007),Math.max(b,.0035),M),M===5&&i.y<.69)for(let S=1;S<=6;S++)f(i.clone().lerp(g,S/7),S*2.4+g.z,.118,.052,.095,.064,.29)},(i,g,x,b,M,S,z)=>{const v=z>.7?.93:i.y>1.55?1.57:1.17;f(i,g,x*v,b*v,M,S*v,z)});for(let i=11.82;i<25.6;i+=.245+n()*.1)m(c0(i,-1.31,.678),i,.59+.19*n(),.22);n=oe(4094428816);for(const[i,g,x]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const b=c0(i,-1.76,.67);for(let M=-2;M<=2;M++){const S=b.clone().lerp(c0(i+M*.38,-1.68,.69+g),.62),z=c0(i+M*.43,-1.73+n()*.14,.67+g+n()*.37);l(b,S,z,x)}}n=oe(3092);for(let i=-3;i<=3;i++)l(c0(28.25,-1.76,.68),c0(28.25+i*.18,-1.8,1.46),c0(28.25+i*.41,-1.69,1.87+.17*n()),.91);n=oe(3685289768);for(const i of[19.13,23.93,24.33]){const g=c0(i,-1.4,1.43+n()*.35);Zt(s,c0(i+.09,-1.39,.67),g,.038,.023);for(let x=0;x<23;x++)f(g,x*2.4,.3+n()*.25,.078,.26+n()*.48,.14+x*.04,.735,8)}n=oe(687629809);const u=c0(7.5,-2.03,2.36);Zt(a,c0(7.26,-1.85,1.37),u,.165,.121,9);for(let i=0;i<17;i++){const g=i*2.4,x=u.clone().add(ir(g,.48,.71-i*.056));Zt(s,u,x,.026,.015);for(let b=-8;b<=8;b++)f(x,g+b*.123,.69-.003*b*b,.047,.75-i*.044,.25+n()*.31,.33+n()*.29,4)}n=oe(2770714907);for(let i=6.57;i<8.82;i+=.31)m(c0(i,-1.3,1.38),i,.19,.24,.81);n=oe(724199201);const h=c0(11.84,-1.65,1.31);Zt(a,c0(11.82,-1.54,.684),h,.14,.109,9);for(let i=0;i<19;i++){const g=i*2.4,x=.63+.15*n(),b=.95-.032*i;let M=h;for(let S=1;S<=20;S++){const z=S/20,v=h.clone().add(ir(g,x*z,b*z-.38*z*z));if(Zt(s,M,v,.009,.007,3),S>=3)for(const y of[-1,1])f(v,g+y*1.12,.176*Math.sin(z*2.99),.011,.088,.045,.24);M=v}}n=oe(1164211280);for(const i of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])m(c0(i,-1.53,.68),i,(i<14?1.51:.91)+.39*n(),.35,i<13?.81:.91);n=oe(3090);for(const i of[12.03,12.57,13.07,13.62,14.07])m(c0(i,-1.43,.68),i,1.39+n()*.38,.29);n=oe(1925033327);const c=c0(13.43,2.26,2.57);p(c0(13.75,2.33,0),c,[c0(13.04,2.37,3.15),c0(13.79,2.13,2.96),c0(13.39,1.76,3.34)]);const d=Ce({key:"W1-garden",translucency:!0,surface:`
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
}`});d.side=To;const w=new r0(r.build(),d);w.name="W1-garden",w.castShadow=w.receiveShadow=!0,e.add(w);for(const[i,g,x]of[["W1-bark",s,t.bark],["W1-palmBark",a,t.palmBark]]){const b=new r0(g.build(),x);b.name=i,b.castShadow=b.receiveShadow=!0,e.add(b)}return e.userData.dispose=()=>{e.removeFromParent();for(const i of e.children)i instanceof r0&&i.geometry.dispose();d.dispose()},e}const Ur=n0(S0(0,0),[22.77,45.73]),da=(t,o=0)=>lt(Ur,t,-o);function jn(t,o){const[e,n]=Pe(Ur,t,o);return[e,-n]}const Dn=t=>.85-.04*wo((t-2)/42,0,1),Mn=[1.35,2.8],a1=Mn[0]-.38,Or=t=>{const o=wo((1.56-t)/.56,0,1);return Mn[0]-(Mn[0]-a1)*o*o},$2=(t,o)=>L0(t)-.39*wo((o-1)/4.3,0,1);function v5(t,o){const[e,n]=jn(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[r,s]=mc(t,o);if(r>=Or(s)&&r<=Mn[1]&&s>=1&&s<=5.3)return $2(r,s);if(r<=0&&Math.abs(s)<=1)return Dn(e)}if(n<=1.85||xs(t,o)[0]<=2&&e<2)return Dn(e)}}function g5(t,o){const[e,n]=jn(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,f]=xs(t,o);return a<2.35&&Math.abs(f)<.77}if(e<44)return!1;const[r,s]=mc(t,o);return r<=.05&&Math.abs(s)<.76||r>Or(s)+.2&&r<Mn[1]-.2&&s>.65&&s<5.05}const wn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],w5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],el=t=>ld.find(o=>o.id===t),U0=el("north-pool-gateway-patio"),Fn=el("north-pool-gateway-planter"),$n=el("north-pool-gateway-west-bed"),Po=U0.rise,Nl=U0.face.thickness,Vc=t=>(t.face.height??t.rise)+t.face.coping.height,Z1=qr.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,M1=t=>Fo(t.outline)>0?1:-1,K1=(t,o)=>Vi(t,o),js=id(U0)[0],Ts=n0(js.foot,js.up),dn={r:.14,across:js.width/2+.14,front:-.06,back:js.run+.05},T1=U0.insetSteps[0],An=K1(U0,T1.edge),Rs={...T1,run:(T1.risers-1)*T1.tread,width:An.length},Ir=n0([(An.a[0]+An.b[0])/2-An.n[0]*Rs.run,(An.a[1]+An.b[1])/2-An.n[1]*Rs.run],An.n);function U2(t){const o=[];let e=-2;for(const n of[...t.planting.edges].sort((r,s)=>r-s)){const r=K1(t,n);n!==e+1&&o.push([r.a]),o[o.length-1].push(r.b),e=n}return o}function j1(t,o){const e=n=>{const[r,s]=t[n],[a,f]=t[n+1],l=Math.hypot(a-r,f-s);return[-(f-s)/l,(a-r)/l]};return t.map(([n,r],s)=>{const a=e(Math.max(0,s-1)),f=e(Math.min(t.length-2,s)),l=[a[0]+f[0],a[1]+f[1]],m=o*2/Math.max(l[0]**2+l[1]**2,.8);return[n+l[0]*m,r+l[1]*m]})}const x5=U2(U0).map(t=>{const{inset:o,depth:e}=U0.planting,n=M1(U0),r=.1,s=(m,p)=>{const u=Math.hypot(p[0]-m[0],p[1]-m[1]);return[m[0]+(p[0]-m[0])*r/u,m[1]+(p[1]-m[1])*r/u]},a=t[t.length-1];Math.hypot(a[0]-$n.outline[0][0],a[1]-$n.outline[0][1])<.002&&(t=[...t,$n.outline[1]]);const f=t.length,l=[s(t[0],t[1]),...t.slice(1,-1),s(t[f-1],t[f-2])];return[...j1(l,n*(o-e/2)),...j1(l,n*(o+e/2)).reverse()]}),Si=po.furniture.filter(t=>t.id.startsWith("station-")),d1=po.climbers.find(t=>t.id==="gateway-patio-climber"),B1=.14,Ha={length:1.8,width:.9},b5=po.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),Hr=Bd.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=wn.find(a=>a.id===t.building).ring,e=o[t.edge],n=o[(t.edge+1)%o.length],r=n0(e,[n[0]-e[0],n[1]-e[1]]),s=Math.hypot(n[0]-e[0],n[1]-e[1]);return{p:e,q:n,frame:r,length:s,windows:t.parts.map(a=>({at:a.along,width:a.width??.95})),door:b5.find(a=>{const[f,l]=Pe(r,...a.at);return Math.abs(l)<.1&&f>0&&f<s})}}),Pi=wn.find(t=>t.id==="6265201UF1366N_part1").ring,[,D1,$1]=Pi,lr=n0(D1,[$1[0]-D1[0],$1[1]-D1[1]]),y5={frame:lr,width:Pe(lr,...$1)[0],depth:(Pe(lr,...Pi[5])[1]+Pe(lr,...Pi[6])[1])/2},O2=(t,o)=>Math.hypot(t[0]-D1[0],t[1]-D1[1])<.001&&Math.hypot(o[0]-$1[0],o[1]-$1[1])<.001,M5=U0.edges.flatMap((t,o)=>t.kind==="house"?[K1(U0,o)]:[]),H2=(t,o)=>O2(t,o)||M5.some(e=>ba(...t,...e.a,...e.b)<.05&&ba(...o,...e.a,...e.b)<.05),hr=[...U0.outline,...Fn.outline,...$n.outline,...Z1].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),ol=(t,o)=>t>hr[0]-.5&&t<hr[2]+.5&&o>hr[1]-.5&&o<hr[3]+.5,Fl=Math.min(...Z1.map(t=>t[0]))-.3,k5=(t,o)=>ol(t,o)&&(R0(t,o,U0.outline)||R0(t,o,Fn.outline)||R0(t,o,$n.outline)||R0(t,o,Z1)),Y2=(t,o)=>{const[e,n]=Pe(Ir,t,o);return e>=0&&e<Rs.run&&Math.abs(n)<=Rs.width/2?e:void 0};function z5(t,o){if(!ol(t,o))return;const e=Y2(t,o);if(e!==void 0)return Po*(Math.floor(e/Rs.tread)+1)/Rs.risers;if(!R0(t,o,U0.outline))return;const[n,r]=Pe(Ts,t,o);if(n>=0&&n<js.run&&Math.abs(r)<=js.width/2)return js.riser*(Math.floor(n/js.stair.tread+1e-9)+1);for(const{frame:s,door:a}of Hr)if(a!=null&&a.step){const[f,l]=Pe(s,t,o),[m]=Pe(s,...a.at);if(l>-.36-B1&&Math.abs(f-m)<a.width/2+.1)return Po+a.step}return Po}const qn=.2,S5=U0.edges.flatMap((t,o)=>{if(t.open||o===U0.openings[0].edge||o===T1.edge)return[];const{a:e,b:n,n:r}=K1(U0,o),s=t.kind==="house"?0:Nl/2;return[{a:[e[0]+r[0]*s,e[1]+r[1]*s],b:[n[0]+r[0]*s,n[1]+r[1]*s],r:(t.kind==="house"?.14+B1:Nl/2)+qn}]}),P5={a:lt(Ts,dn.front+dn.r,dn.across),b:lt(Ts,dn.back,dn.across),r:dn.r+qn},A5=[...S5,P5],Bc=(t,o,e,n)=>R0(t,o,e)||e.some((r,s)=>ba(t,o,...r,...e[(s+1)%e.length])<n);function I5(t,o){if(!ol(t,o))return;const e=R0(t,o,U0.outline)||Y2(t,o)!==void 0;if(Bc(t,o,$n.outline,qn)||Bc(t,o,Fn.outline,qn)||A5.some(n=>ba(t,o,...n.a,...n.b)<n.r))return!1;if(!e)return _5(t,o)?!0:void 0;if(x5.some(n=>Bc(t,o,n,qn-.05)))return!1;for(const n of Si){const[r,s]=Pe(n0(n.at,X2(n.turn??0)),t,o);if(n.kind==="dining-set"){if(Math.abs(r)<Ha.length/2+.1+qn&&Math.abs(s)<Ha.width/2+.6+qn)return!1}else if(Math.hypot(r,s)<.28+qn)return!1}return!0}const X2=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],Vl=K1(Fn,35),_5=(t,o)=>R0(t,o,Z1)&&ba(t,o,...Vl.a,...Vl.b)>1.2,cn=.5,na=6.19;function G5(t,o){const e=[],n=([E,j],L)=>[E,L,j],r=(E,j,L)=>n(lt(t,E,j),L),s=(E,j,L)=>n(lt(o,E,j),L),a=Xs.steps.width/2,f=Xs.steps.risers[0],l=Xs.steps.end,m=Fa.planter.ring,p=m.reduce((E,j,L)=>j[1]>m[E][1]?L:E,0),u=m.slice(p+1).map(E=>n(E,0)),h=u[0],c=u[u.length-1],d=r(f,-a,0),w=r(l,-a,cn),i=r(na,-a,cn),g=r(na,a,cn),x=s(P0.end,P0.across[1],cn),b=s(P0.end,1.05,cn),M=[-139.4,cn,99.8],S=[-141.1,0,99.8],z=r(na+1.6,-a,0),v=(E,j,L,D)=>e.push([E,j,L],[E,L,D]);v(d,w,M,c);for(let E=1;E<u.length;E++)e.push([u[E],M,u[E-1]]);e.push([h,M,b]),v(w,i,S,M),e.push([i,z,S],[S,b,M]);const y=n(Zs(lo,-1),L0(lo)),P=34.18,A=n(Zs(P,-1),L0(P)),_=n(Zs(P,-1.45),0);e.push([S,y,b],[S,_,y],[y,_,A]),v(h,b,x,s(.62,P0.across[1],0));const T=r(l,a,cn),I=r(na,1.6,0);v(w,T,g,i),v(i,g,r(na+1.6,a,0),z),v(T,g,I,r(f,a,0)),e.push([g,I,r(na+1.6,a,0)]);const G=e.map(([E,j,L])=>{const D=j[0]-E[0],q=j[2]-E[2],C=L[0]-E[0],N=L[2]-E[2],F=D*N-q*C,U=j[1]-E[1],B=L[1]-E[1],V=(q*B-U*N)/F,$=(U*C-D*B)/F,K=Math.hypot(V,1,$),ot=[V/K,1/K,$/K];return{a:E,b:j,c:L,dx:D,dz:q,ex:C,ez:N,det:F,normal:ot}});return{height(E,j){if(!(E<-146||E>-135||j<87||j>102))for(const{a:L,b:D,c:q,dx:C,dz:N,ex:F,ez:U,det:B}of G){const V=((E-L[0])*U-(j-L[2])*F)/B,$=((j-L[2])*C-(E-L[0])*N)/B;if(V>=-1e-8&&$>=-1e-8&&V+$<=1+1e-8)return(1-V-$)*L[1]+V*D[1]+$*q[1]}},draw(E){for(const{a:j,b:L,c:D,det:q,normal:C}of G){const N=F=>E.vertex(F,C,F[0],F[2]);E.tri(N(j),N(q<0?L:D),N(q<0?D:L))}}}}const E5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],T5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],sl=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],j5=w5;function Bl(t){const[o,e,n,r]=Bi(t);return(s,a,f=0)=>{if(s<o-f||s>n+f||a<e-f||a>r+f)return!1;if(R0(s,a,t))return!0;if(f>0){for(let l=0,m=t.length-1;l<t.length;m=l++)if(ba(s,a,...t[m],...t[l])<f)return!0}return!1}}function Z2(t){const o=t.water,e=Xn.area(o.map(([r,s])=>new q0(r,s)));if(!Number.isFinite(e)||!e||o.some(([r,s],a)=>{const[f,l]=o[(a+1)%o.length],[m,p]=o[(a+2)%o.length];return f===r&&l===s||m===r&&p===s}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:Bl(n),apron:Bl(t.deck)}}const xn=Z2({id:"north",centre:[-176.66,20.09],water:j5,deck:E5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),gc=Z2({id:"middle",centre:[-128.57,91.95],water:T5,deck:sl,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),D5=xn.wet,q5=gc.wet;function Yr(t,o){return xn.apron(t,o)||gc.apron(t,o)}function K2(t){function o(n,r){t.beginPath();for(const[s,a]of n)t.lineTo(s,a);t.closePath(),t.fillStyle=r,t.fill()}function e(n,r){t.strokeStyle=r,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function W5(t,{deck:o,water:e}){t.save();const{draw:n,edge:r}=K2(t);n(o,"#00ff00"),r(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let s=0;s<8;s++)r(.72+s*.03,"#00000e");t.restore()}let $c;const J2=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function Q2(){if($c)return $c;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:r}=K2(o);for(const[a,f,l,m]of[[0,-189,8,xn],[1024,-141,80,gc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-f*e,-l*e),o.lineJoin="round",!a){const p=qr.surfaces.find(u=>u.id==="north-pool-lawn");n(p.outline,"#004000");for(const u of qr.surfaces)if(u.finish==="crazy-paving"){u.outline&&n(u.outline,"#400000");for(const h of u.lines??[]){o.beginPath();for(const[c,d]of h)o.lineTo(c,d);r(u.width,"#400000")}}}W5(o,m),o.restore()}const s=new Y1(t);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=C1,$c=s,s}const[Uc,$l]=fo.gateway.points,k1=n0(fo.lane.from,[fo.lane.to[0]-fo.lane.from[0],fo.lane.to[1]-fo.lane.from[1]]),q1=n0(Uc,[$l[0]-Uc[0],$l[1]-Uc[1]]),th=-Pe(q1,k1.ox,k1.oz)[1]/(q1.cx*k1.ax+q1.cz*k1.az),Re=n0(lt(k1,th,0),[q1.cx,q1.cz]),p0=n0(Mo.foot,[Mo.toward[0]-Mo.foot[0],Mo.toward[1]-Mo.foot[1]]),y0=.6,Co=Mo.end,$o=Mo.risers,{foot:Oc,toward:Ul}=Xs.steps,J1=n0(Oc,[Ul[0]-Oc[0],Ul[1]-Oc[1]]),vo=n0(xa.axis.origin,xa.axis.along),Xr={id:"elena-south",name:"Calle Elena (south)",pts:S2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},gs=n0(P0.foot,[P0.toward[0]-P0.foot[0],P0.toward[1]-P0.foot[1]]),eh=G5(J1,gs),nl=15.8,s1=[-154.45,99.4],Zr=lt(gs,nl,0),Z0=n0(s1,[Zr[0]-s1[0],Zr[1]-s1[1]]),ss=Math.hypot(Zr[0]-s1[0],Zr[1]-s1[1]),oh={id:"eva-west",name:"Calle Eva",pts:[Xr.pts[Xr.pts.length-1],P0.foot,lt(gs,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},sh={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],s1],hw:.85,front:2.3,walk:[0,99],kind:2},ms=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[fo.lane.from,fo.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},Xr,sh,oh],We=n0(oo.frame.origin,oo.frame.along),fs=oo.frame.length,a0=oo.frame.halfWidth,Ne=oo.level.rise,vn=Ne+2.65,Ss=.087,U1=.94,Ma=.94,r1=oo.doors.map(t=>{const o=Math.max(t.along,oo.level.rampLength+Ma+.26+t.width/2),e=t.width/2+.26+Ma/2;return{...t,along:o,bays:[o-e,o+e]}});function Ai(t,o,e=0){return Math.abs(o)<=a0+U1-e&&r1.some(n=>n.side*o>0&&n.bays.some(r=>Math.abs(r-t)<Ma/2-e))}const dr=v1.points.map(([t,o])=>Pe(We,t,o)),K0={a0:fs,a1:(dr[0][0]+dr[1][0])/2,hw:Math.abs(dr[0][1]-dr[1][1])/2},L5={a0:-1.6},ko={a0:K0.a1,a1:K0.a1+5,hw:1.7,path:.95},ho=n0([-170.75,68.45],[.3,.954]),zs=1.15,ns=7.4,W0=1.45,Gs=y0+2.85,Ii=[-176.66,20.09],_i=[-128.57,91.95],R5=-.16,m0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Bo=[{id:"walk-apron",f:We,a0:L5.a0,a1:.02,c0:-a0,c1:a0,kind:1,y:0},{id:"walkway",f:We,a0:0,a1:fs,c0:-a0,c1:a0,kind:2,y:Ne},{id:"walk-court",f:We,a0:K0.a0,a1:K0.a1,c0:-K0.hw,c1:K0.hw,kind:2,y:Ne},{id:"miguel",f:ho,a0:0,a1:ns,c0:-W0,c1:W0,kind:2,y:y0},{id:"junction",f:n0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:We,a0:ko.a0,a1:ko.a1-.5,c0:-.95,c1:ko.path,kind:1,y:Ne},{id:"miguel-return",f:Z0,a0:-.25,a1:ss,c0:-1.27,c1:1.27,kind:2,y:y0}];function C5(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:r}=oo.level;return o>e[0]?Math.min(1,t/n)*Ne:Ne*r.filter(s=>t>=s).length/r.length}function N5(t,o){return t<0?0:t>=P0.end?.5+(y0-.5)*Math.min(1,(t-P0.end)/(nl-P0.end)):o>=P0.across[0]&&o<=P0.across[1]?.5*P0.risers.filter(e=>t>=e).length/P0.risers.length:.5*t/P0.end}function al(t,o){const e=z5(t,o);if(e!==void 0)return e;const n=g3(t,o);if(n!==void 0)return n;const r=e3(t,o);if(r!==void 0)return r;const s=M3(t,o);if(s!==void 0)return s;const a=v5(t,o);if(a!==void 0)return a;const[f,l]=Pe(We,t,o);if(f>=0&&f<=fs&&Math.abs(l)<=a0)return C5(f,l);if(Ai(f,l))return Ne+Ss;if(f>fs&&f<=K0.a1&&Math.abs(l)<=K0.hw||f>K0.a1&&f<=ko.a1+.3&&Math.abs(l)<=ko.hw+.3)return Ne;const[m,p]=Pe(J1,t,o);if(m>=0&&m<=Xs.steps.end&&Math.abs(p)<=Xs.steps.width/2)return cn*Xs.steps.risers.filter(M=>m>=M).length/Xs.steps.count;const u=eh.height(t,o);if(u!==void 0)return u;const[h,c]=Pe(p0,t,o);if(h>0&&Math.abs(c)<2.2)return h>=Co?y0:c>=Mo.across[0]?y0*$o.filter(M=>h>=M).length/$o.length:y0*h/Co;const[d,w]=Pe(gs,t,o);if(d>=0&&d<nl+1.1&&Math.abs(w)<1.1)return N5(d,w);const[i,g]=Pe(Z0,t,o);if(i>-.5&&i<=ss&&Math.abs(g)<1.4)return y0;const[x,b]=Pe(ho,t,o);return x>-1&&x<ns+1&&Math.abs(b)<2||bn(sh,t,o).d<2?y0:0}function bn(t,o,e){let n={d:1/0,s:0,side:0},r=0;for(let s=0;s+1<t.pts.length;s++){const a=t.pts[s],f=t.pts[s+1],l=f[0]-a[0],m=f[1]-a[1],p=Math.hypot(l,m);let u=((o-a[0])*l+(e-a[1])*m)/(p*p);u=Math.max(0,Math.min(1,u));const h=a[0]+l*u,c=a[1]+m*u,d=Math.hypot(o-h,e-c);d<n.d&&(n={d,s:r+u*p,side:Math.sign(l*(e-a[1])-m*(o-a[0]))}),r+=p}return n}function ts(t,o,e,n=0){const[r,s]=Pe(t.f,o,e);return r>=t.a0-n&&r<=t.a1+n&&s>=t.c0-n&&s<=t.c1+n}function G0(t,o,e,n,r){return[lt(t,o,n),lt(t,e,n),lt(t,e,r),lt(t,o,r)]}function F5(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const r=t.pts[n],s=t.pts[n+1],a=s[0]-r[0],f=s[1]-r[1],l=Math.hypot(a,f),m=a/l,p=f/l,u=-p*o,h=m*o,c=.02;if(e.push([[r[0]-m*c+u,r[1]-p*c+h],[s[0]+m*c+u,s[1]+p*c+h],[s[0]+m*c-u,s[1]+p*c-h],[r[0]-m*c-u,r[1]-p*c-h]]),n>0){const d=[];for(let w=0;w<16;w++){const i=w/16*Math.PI*2;d.push([r[0]+Math.cos(i)*o,r[1]+Math.sin(i)*o])}e.push(d)}}return e}function No(t,o,e,n){const r=o.map(([s,a,f])=>[s,n??a-e,f]);if(r.some((s,a)=>!(s[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(r[3],r[2],r[1],r[0]);for(let s=0;s<4;s++){const a=(s+1)%4;t.quad(r[s],r[a],o[a],o[s])}}function c1(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let u=1;u<=e;u++){const h=o[u-1],c=o[u];for(let d=0;d<4;d++){const w=(d+1)%4;t.quad(h[d],h[w],c[w],c[d])}}const[n,r,s,a]=o[0];t.quad(a,s,r,n);const[f,l,m,p]=o[e];t.quad(f,l,m,p)}function ka(t,o){c1(t,o.map(({left:e,right:n,base:r,top:s})=>{if(!(s>r)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],r,e[1]],[e[0],s,e[1]],[n[0],s,n[1]],[n[0],r,n[1]]]}))}function Q0(t,o,e,n,r,s=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[r,...s].map((u,h)=>{const c=u[0],d=u.at(-1);d&&c[0]===d[0]&&c[1]===d[1]&&(u=u.slice(0,-1));const w=Fo(u);if(!w)throw Error("Empty wall contour");return w>0==(h===0)?u:[...u].reverse()}),f=([u,h],c)=>{const[d,w]=lt(o,u,c);return[d,h,w]},l=a.map(u=>u.map(([h,c])=>new q0(h,c))),m=Xn.triangulateShape(l[0],l.slice(1)),p=a.flat();for(const u of[-1,1]){const h=t.vertexCount,c=[o.cx*u,0,o.cz*u];for(const d of p)t.vertex(f(d,u<0?e:n),c,...d);for(const[d,w,i]of m)u>0?t.tri(h+d,h+w,h+i):t.tri(h+d,h+i,h+w)}for(const u of a)u.forEach((h,c)=>{const d=u[(c+1)%u.length];t.quad(f(h,e),f(d,e),f(d,n),f(h,n))})}const V5=()=>Ce({key:"eva-mat",surface:`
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
}`}),B5=()=>Ce({key:"eva-cover",surface:`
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
}`});function nh(t,o,e){const n=oe(2708),r=t(Ce({key:"eva-leaf",params:{side:To},translucency:!0,surface:`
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
}`})),s=t(o.bark),a=new st(0,1,0),f=y=>y.toArray();function l(y,P,A,_=A*.65){_=Math.max(_,.0035);const T=P.clone().sub(y).normalize(),I=T.clone().cross(Math.abs(T.y)>.96?new st(1,0,0):a).normalize(),G=T.clone().cross(I),E=A>.036?8:3;let j=y.clone().addScaledVector(I,A),L=P.clone().addScaledVector(I,_);for(let D=1;D<=E;D++){const q=Math.PI*2*D/E,C=I.clone().multiplyScalar(Math.cos(q)).addScaledVector(G,Math.sin(q)),N=y.clone().addScaledVector(C,A),F=P.clone().addScaledVector(C,_);s.quad(f(j),f(N),f(F),f(L)),A>.024&&(s.quad(f(y),f(N),f(N),f(j)),s.quad(f(P),f(L),f(L),f(F))),j=N,L=F}}function m(y,P,A,_,T,I=0,G=n,E=1){if(A<.001)return;const j=Math.cos(P),L=Math.sin(P),D=y.clone().add(new st(j*A,_,L*A*E)),q=y.clone().lerp(D,.49);q.y+=A*.21,r.seed=I+G();for(const C of[-1,1]){const N=q.clone().add(new st(L*T*C,-T*.38,-j*T*C*E)),F=y.clone().lerp(D,.81).add(new st(L*T*C*.66,A*.08,-j*T*C*E*.66));r.quadUV(f(y),f(N),f(F),f(D),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function p(y,P,A,_=0,T=1){const I=n()*6;for(let G=0;G<A;G++){const E=P*(.51+.6*n());m(y,I+G*2.4,E,E*(n()*1.9-.96),E*(_?.43:.24),_,n,T)}}function u(y,P,A,_,T=0){const I=s.idx.length,G=r.idx.length;for(let E=0;E<_*(.55+e*.45);E++){const j=E*2.4,L=A*Math.sqrt(n()),D=y.clone().add(new st(Math.cos(j)*L,P*(.5+n()*.51),Math.sin(j)*L));l(y,D,.009,.003);for(let q=1;q<=3;q++)p(y.clone().lerp(D,q/3),.089+A*.13,6);T&&n()<.23&&p(D,.048,7,T)}y.x>a1-A-.12&&y.x<Mn[1]+A+.12&&y.z>1&&(s.idx.length=I,r.idx.length=G)}for(const[y,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=y;A<P;A+=.14)u(new st(A,L0(A)+.05,1.31),.35+n()*.059,.137,9);for(let A=y+.51;A<P;A+=1.26+n()*.75)u(new st(A,L0(A)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[y,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=y;A<P;A+=.26)u(new st(A,y>32?.66:L0(y)+.26,y>32?-2.067:-1.26),.46+n()*.36,.17,14,n()<.5?2:1);function h(y,P,A,_,T){const I=y.clone().add(new st(Math.cos(P)*A,A*(.31+n()),Math.sin(P)*A));if(y.x<22?(_===3&&(I.y+=.76*A),I.z=Math.max(-1.24,Math.min(I.y<2.98?-.99:.72,I.z))):I.z=Math.max(-3.19,Math.min(-2.28,I.z)),T>.035){const G=y.clone().lerp(I,.43);G.y-=.09*A,G.x+=.11*A*Math.sin(P),l(y,G,T,T*.83),l(G,I,T*.83,T*.64)}else l(y,I,T,T*.64);if(_)for(let G=0;G<3;G++)h(I,P+G*2.1+n(),A*.66,_-1,T*.56);else{const G=y.x<22?.315:.263;for(let E=0;E<4;E++)p(y.clone().lerp(I,.25*(E+1)),G,9)}}const c=new st(31.47,.82,-3.05),d=t(o.pot);for(let y=0;y<20;y++){const P=(A,_,T)=>[c.x+Math.cos(A*Math.PI/10)*_,T,c.z+Math.sin(A*Math.PI/10)*_];d.quad(P(y,.18,.82),P(y,.265,1.24),P(y+1,.265,1.24),P(y+1,.18,.82)),d.quad(P(y,.27,1.19),P(y,.27,1.26),P(y+1,.27,1.26),P(y+1,.27,1.19)),t(o.soil).quad(P(y,0,1.24),P(y+1,.27,1.24),P(y+1,.27,1.24),P(y,.27,1.24))}const w=new st(31.31,2.14,-2.91);l(c,w,.042);for(let y=0;y<8;y++)h(w,y*2.4,.23+.03*y,1,.018);u(new st(31.47,1.21,-3.05),.32,.21,14);const i=new st(17.34,.87,-1.31),g=new st(17.04,2.73,-1.03),x=new st(17.37,1.63,-1.26),b=[[i,.135],[i.clone().lerp(x,.68),.111],[x,.11],[x.clone().lerp(g,.22),.099],[g,.078]];for(let y=0;y<12;y++){let P=function(A,_){const[T,I]=b[A],G=_*Math.PI/6;return f(T.clone().add(new st(Math.cos(G)*I,0,Math.sin(G)*I)))};for(let A=1;A<b.length;A++)s.quad(P(A-1,y),P(A,y),P(A,y+1),P(A-1,y+1));s.quad(f(g),P(4,y+1),P(4,y+1),P(4,y))}for(const y of[-1,1]){const P=x.clone().lerp(g,y<0?.39:.68),A=P.clone().add(new st(y*.24,.32,.055)),_=A.clone().add(new st(y*.46,.43,.19));l(P,A,.069,.054),l(A,_,.057,.039),h(_,y<0?2.7:.31,.58,2,.039)}for(let y=0;y<12;y++)h(g,y*2.4,.32+n()*.2,2,.028);for(let y=0;y<6;y++)h(g,y*1.04,.73+n()*.36,3,.081);for(let y=0;y<5;y++){const P=new st(8.97+n()*.77,.83,-2.98+n()*.5),A=P.clone().add(new st(n()*.48-.24,1.1+n(),n()*.54-.27));l(P,A,.094,.063);for(let _=0;_<9;_++){const T=.5+y*.82+_*Math.PI+.24*n(),I=A.clone().add(new st(Math.cos(T)*n()*.83,.32+n()*.76,Math.sin(T)*n()*.87));l(A,I,.03,.015);const G=.29+n()*.73,E=.53+n()*.91,j=.213+n()*.14;r.seed=.18+n()*.77;const L=Math.cos(T),D=Math.sin(T);for(const q of[-1,1]){let C=I,N=I.clone().add(new st(D*.005*q,0,-L*.005*q));for(let F=1;F<=9;F++){const U=F/9,B=j*Math.pow(Math.sin(Math.PI*U),.56),V=.24*Math.sin(U*Math.PI),$=I.clone().add(new st(L*G*U,E*U+V,D*G*U)),K=$.clone().add(new st(D*B*q,-B*(.35+.27*Math.sin(U*11+y)),-L*B*q)),ot=(F-1)/9;if(F===1||F===9||(_+3*y+F*2+q)%13!==0)r.quadUV(f(C),f($),f(K),f(N),[.5,ot],[.5,U],[.5+.5*q,U],[.5+.5*q,ot]);else{const yt=N.clone().lerp(K,.8);r.quadUV(f(C),f($),f(yt),f(N),[.5,ot],[.5,U],[.5+.5*q,U],[.5+.5*q,ot])}C=$,N=K}}}}const M=oe(2706);function S(y){let P=y;const A=3+Math.floor(M()*5);for(let _=0;_<A;_++){const T=P.clone().add(new st(M()*.13-.065,-.108,-.027));l(P,T,.008,.006);for(let I=0;I<6;I++){const G=.086+M()*.105;m(T,I*2.4+_,G,G*(M()-.72),G*.32,0,M)}P=T}}function z(y,P,A,_,T=1){const I=(E,j,L,D=0)=>p(E,j,L,D,T),G=y.clone().lerp(P,.68);y.x>33&&G.set(34.25,2.98,-2.12),G.x-=.16,l(y,G,.032),l(G,P,.024);for(let E=0;E<6;E++){const j=.28+.12*E,L=y.clone().lerp(G,j),D=E%2?1:-1,q=L.clone().add(new st((.09+n()*.21)*D,.21+n()*.19,(y.z>0?-.06:.06)*T));for(let C=1;C<=3;C++){const N=L.clone().lerp(q,C/4),F=N.clone().add(new st(D*(.06+.17*n()),n()*.29-.095,(y.z>0?-1:1)*.085*T));l(N,F,.005,.002),I(F,.165,6),_&&E>2&&n()<.42&&I(F,.065,6,_)}l(L,q,.009),I(q,.177,9),I(L,.126,6)}for(const E of[-1,1]){let j=P;for(let L=1;L<=12;L++){const D=P.clone().addScaledVector(A,L*E/12);D.y+=.13*Math.sin(L*.75)+.16*Math.sin(L*.49+y.x)-.095*n(),l(j,D,.014),D.z>3&&D.x>7.45&&D.x<14.2&&L%2===0&&S(D);for(let q=0;q<6;q++){const C=D.clone().add(new st(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*T));l(D,C,.004),I(C,.194,8),I(D.clone().lerp(C,.49),.154,5),_&&n()<.71&&I(C,.099,9,_)}j=D}}}for(const[y,P,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])z(new st(y,L0(y),P),new st(y,L0(y)+2.06,P-.04),new st(y===16.63?1.34:y===22?1.02:1.81,0,0),A);z(new st(27.6,.94,.94),new st(27.6,2.78,.935),new st(.78,0,0),1,.165),z(new st(28.87,.86,-1.22),new st(28.68,3.68,-1.19),new st(1.49,0,0),1),z(new st(33.73,.66,-2.05),new st(34.33,3.38,-.89),new st(0,0,1.32),1),z(new st(11.27,.77,-5.43),new st(11.24,2.67,-4.58),new st(0,0,1.68),1),z(new st(24.05,.63,1.69),new st(24.09,2.74,2.16),new st(0,0,.94),1);for(let y=32.2;y<34.1;y+=.13){const P=new st(y,.68,-2.03);for(let A=0;A<13;A++)m(P,A*2.4,.18+n()*.21,.08+n()*.36,.019)}for(let y=16.58;y<20.63;y+=.3){const P=new st(y,L0(16.3)+.295,-1.13);for(let A=0;A<9;A++)m(P,A*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const y of[18.52,20.86]){const P=new st(y,.65,4.1);l(P,P.clone().addScaledVector(a,2.54),.048);for(let A=0;A<10;A++)u(P.clone().addScaledVector(a,.236*A),.36,A>7?.12:.23,13)}const v=new st(17.86,3.17,3.82);l(new st(18,.65,3.82),v,.103,.082);for(let y=0;y<14;y++){const P=y*2.4,A=Math.cos(P),_=Math.sin(P);let T=v;for(let I=1;I<=17;I++){const G=I/17,E=v.clone().add(new st(A*G*1.43,2.37*G-(1.1+y*.128)*G*G,_*G*1.43));l(T,E,.013*(1-G*.8));for(const j of[-1,1])m(E,P+j*1.24,.38*Math.sin(Math.PI*G)+.04,-.215*G,.032);T=E}}for(const y of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])u(new st(y,L0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const y of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)u(new st(y,L0(y)+.05,1.47+P*.125),.25+n()*.13,.092,7)}const $5=`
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
`,[U5,fr]=e1,O5=`
  vec2 offsetMP=wp.xz-vec2(${fe(Tn.ox)},${fe(Tn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${fe(Tn.ax)},${fe(Tn.az)})),
               dot(offsetMP,vec2(${fe(Tn.cx)},${fe(Tn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${fe(Za.paving.along[0])} && mp.x<${fe(e1[0].a)} &&
       mp.y>=${fe(Za.paving.across[0])} && mp.y<=${fe(Za.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${e1.map(({a:t,b:o,l:e,r:n,t:r,s})=>`
    if(mp.x>=${fe(t)} && mp.x<${fe(o)}) bounds=mix(vec2(${fe(e)},${fe(r)}),vec2(${fe(n)},${fe(s)}),(mp.x-${fe(t)})/${fe(o-t)});`).join("")}
    bool apron=mp.x>=${fe(Nc.along[0])} && mp.x<${fe(Nc.along[1])} && mp.y<${fe(Nc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${fe(ki.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${fe(fr.a)} && mp.x<${fe(fr.b)})
        right=mix(${fe(U5.s)},right,smoothstep(${fe(fr.a)},${fe(fr.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${fe(ki.columns)}*pitch/(right-bounds.x),mp.x-${fe(e1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function Hc(t){return t.slice(1).reduce((o,[e,n],r)=>{const[s,a]=t[r];return`(${o} + ${fe(+(e-s).toFixed(4))} * westRamp(${fe(a)},${fe(n)},p.y))`},fe(t[0][0]))}const W1=H1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),ah=qr.surfaces.find(t=>t.id==="north-pool-lawn-path"),H5=ah.lines[0].slice(7,17),Yc=W1.slice(1).map(([t,o],e)=>{const n=t-W1[e][0],r=o-W1[e][1],s=Math.hypot(n,r);return[-r/s,n/s]}),Y5=W1.map(([t,o],e)=>{const[n,r]=Yc[Math.max(0,e-1)],[s,a]=Yc[Math.min(e,Yc.length-1)],f=ah.width/(1+n*s+r*a);return[t+f*(n+s),o+f*(r+a)]}),X5=new rs(We.ox,We.oz,We.ax,We.az),rh=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function Ol(t=new ve(1,1,1),o="stucco"){return Ce({key:o,uniforms:{uTint:{value:t},uWalkF:{value:X5}},surface:rh+`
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
}`})}const ch=`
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
`;function Z5(){const{risers:t,stepAcross:o}=oo.level;return Ce({key:"painted",surface:rh+ch+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${fe(p0.ax)},${fe(p0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${fe(p0.ox)},${fe(p0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${fe($o[0])} : (course < 1.5 ? ${fe($o[1])} : ${fe($o[2])});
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

  vec2 axis = vec2(${fe(We.ax)},${fe(We.az)});
  vec2 rel = wp.xz - vec2(${fe(We.ox)},${fe(We.oz)});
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
  float rise = ${fe(Ne/t.length)};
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
}`})}const ih=`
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
    vec2 lo = vec2(${fe(oo.pebbleMat.along[0])},${fe(oo.pebbleMat.across[0])});
    vec2 hi = vec2(${fe(oo.pebbleMat.along[1])},${fe(oo.pebbleMat.across[1])});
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
      if (cell.x >= floor(${fe(oo.frame.length)}/.06)) {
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
`;function K5(t){const o=po.hatches.find(s=>s.id==="np-east-deck-hatch"),n=xn.ladders.flatMap(([s,a])=>[s,a]).map(s=>`vec2(${s.map(fe).join(",")})`).join(","),r=Ue.degToRad(o.turn);return Ce({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:Q2()}},surface:ih+D2+fc+`
uniform vec4 uLaneA[${eo.segments}]; uniform vec4 uLaneB[${eo.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${eo.rectangles}]; uniform vec4 uRectB[${eo.rectangles}]; uniform vec4 uRectC[${eo.rectangles}];
uniform vec4 uMatA[${eo.mats}];
${J2}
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
  for (int i = 0; i < ${eo.segments}; i++) {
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
  for (int i = 0; i < ${eo.rectangles}; i++) {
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${fe(We.ox)},${fe(We.oz)})) < 0.01;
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
    float wallX = ${Hc(W1)};
    float pathX = ${Hc(H5)};
    float vergeX = ${Hc(Y5)};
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
    kind=eva.x<${fe(E0.ramp.end)} && eva.y>=${fe(E0.ramp.stoneFrom)} ? 5.0 : 1.0;
  }
  // The limestone landing meets the ramp squarely at its foot.
  if(eva.x<0.0 && eva.x>-3.6 && abs(eva.y)<1.05 && kind==1.0) kind=5.0;
  if(upperEva) {
    grid=eva+vec2(0.0,${fe(E0.ramp.crossPhase)});
  }
  // W1: one grid over the old and new meshes. The transverse path
  // and the Miguel portal trim mark the two changes of paving.
  vec2 w1 = cervantesPosition(p);
  // The inlaid passage only starts past the aggregate strip at the
  // south edge. Keep the full northern margin continuous past the arch.
  bool inlaid=kind==2. && w1.y>${fe(os.miguelInset)};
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
    float pitch = upperEva ? ${fe(E0.ramp.pitch)} : 0.42;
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
      bool ramp=w1.x<${fe(os.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${fe(os.aggregate)} : 0.115;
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
    float apron = abs(wp.y)<.001 ? smoothstep(.14,.28,-garden)
      *(1.-smoothstep(7.45,8.43,-garden))*(1.-smoothstep(1.95,2.75,abs(gateSide))) : 0.;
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
  for (int i = 0; i < ${eo.mats}; i++) {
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
  ${$5}
  ${O5}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function J5(t="terracotta"){const o=B0.steps.map(({front:e,back:n,width:r,top:s})=>`vec4(${[e,n,r,s].map(fe).join(",")})`);return Ce({key:t,surface:ih+`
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
    vec2 d = wp.xz-vec2(${B0.origin.map(fe).join(",")});
    vec2 along = vec2(${B0.along.map(fe).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${fe(B0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${fe(B0.tile)}+.5);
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
}`})}function Q5(){return Ce({key:"rubber",surface:`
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
  if (local.x>=-.001 && local.x<${fe(oo.level.rampLength)}+.001 &&
      local.y>=${fe(oo.level.rampAcross[0])}-.001 && local.y<=${fe(a0)}+.001) {
    vec2 ramp=vec2(local.x*1.029,local.y-${fe(oo.level.rampAcross[0])});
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
}`})}function tf(){return Ce({key:"roof",surface:`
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
}`})}function pr(t=new ve(.28,.14,.07),o="timber"){return Ce({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${fe(Ne+Ss)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${fe(Ne+Ss)};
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
    float bottom = ${fe(Ne+Ss)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Gi(t,o){return Ce({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function ef(){return Ce({key:"glass",physical:!0,surface:`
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
}`})}function of(){const t=Ce({key:"awning",surface:`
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
}`});return t.side=To,t}function Xc(t="leaves",o=.55){const e=Ce({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=To,e}function Kr(t=new ve(.2,.15,.11),o="bark"){return Ce({key:o,uniforms:{uBark:{value:t}},surface:`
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
}`})}function sf(){return Ce({key:"pot",surface:`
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
}`})}function Jr(t=null,o=new ve(.78,.78,.74),e="ceramic"){return Ce({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function nf(){return Ce({key:"coping",surface:`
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
}`})}function af(){return Ce({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function rf(){return Ce({key:"foliagecore",surface:`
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
    vec2 g=mat2(${Re.ax},${Re.cx},${Re.az},${Re.cz})*
           (wp.xz-vec2(${Re.ox},${Re.oz}));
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
}`})}function cf(){return Ce({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function lf({id:t,centre:o,depths:e,steps:n}){function r(f,l,m){const[p,u,h]=xn.ladders[f],c=(d,w)=>`vec2(${d.toFixed(5)},${w.toFixed(5)})`;return{centre:c(h[0]+l,h[1]+m),halfSpan:c((u[0]-p[0])/2,(u[1]-p[1])/2)}}const s=r(0,-.00127,-.05865),a=r(1,-.02705,-.05985);return Ce({key:"water",uniforms:{uNorthPool:{value:t==="north"?1:0},uBasin:{value:new rs(...o,...e)},uFlight:{value:n?new rs(...n.start,...n.forward):new rs},uBend:{value:new st(...(n==null?void 0:n.bend)??[0,0],n!=null&&n.bend?2:n?1:0)}},physical:!0,surface:`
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
}`})}function hf(){return Ce({key:"pooltile",physical:!0,surface:`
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
}`})}function Hl(t=6){return Ce({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function df(){const t=Ce({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=To,t}function Ga(t,o){return Ce({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function ff(){return Ce({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${fe(We.ox)},${fe(We.oz)});
  vec2 axis = vec2(${fe(We.ax)},${fe(We.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${fe(r1.find(t=>t.side>0).bays[1])}
                          : ${fe(r1.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${fe(a0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${fe(Ne+Ss+.019)}) < .002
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
}`})}function pf(){return Ce({key:"soilmound",surface:`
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
}`})}function uf(t,o,e){const n=t.painted,r=t.ironBlack,s=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),c1(o(n),Array.from({length:25},(p,u)=>{const h=-5.22+u*.052,c=2.98-.4*(h+4.6)**2;return[[11.72,2.69,h],[11.72,c,h],[11.36,c,h],[11.36,2.69,h]]}));for(let p=0;p<12;p++){const u=-5.074+p*.079;e(s,11.51,11.55,u,u+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const p of[-5.66,-3.39]){e(n,11.65,11.78,p-.63,p+.63,4,5.92),e(s,11.63,11.66,p-.5,p+.5,4.1,5.72);for(let u=0;u<24;u++)e(s,11.592,11.633,p-.48,p+.48,4.11+u*.066,4.161+u*.066);e(n,11.55,11.79,p-.66,p+.66,5.73,5.85)}function a(p,u,h,c,d,w,i){const g=p-h/2,x=p+h/2,b=(z,v,y,P,A,_,T)=>e(z,v,y,u+(w>0?P:-A),u+(w>0?A:-P),c+_,c+T),M=i==="gate";M||b(t.glass,g,x,0,.035,0,d);for(const z of[g-.06,x])b(n,z,z+.06,-.012,M?.11:.122,-.04,d+.065);if(b(n,g-.09,x+.09,0,.11,d,d+.085),b(t.terracotta,g-.08,x+.08,0,.14,-.04,0),i==="grille"){for(let z=g;z<=x;z+=.106)b(r,z,z+.016,.118,.134,0,d);for(const z of[0,.19,d*.53,d-.18,d-.025])b(r,g,x,.104,.126,z,z+.024);for(const z of[g,x-.032])b(r,z,z+.032,.035,.14,0,d);b(s,p-.024,p+.024,.034,.06,0,d);return}const S=Math.ceil(h/.088);for(let z=0;z<S;z++){const v=g+z*h/S;b(z%5===1?t.timberBench:s,v,v+h/S-.003,.034,.063,.01,d)}for(const z of[g,p-.024,x-.048])b(s,z,z+.048,.06,.081,0,d);if(M){for(const z of[.01,d-.13])b(s,g,x,.064,.085,z,z+.112);b(t.brass,x-.14,x-.084,.064,.108,.89,1.04),b(t.steel,x-.22,x-.085,.106,.135,.96,.985)}else for(let z=.07;z<d-.06;z+=.06)b(s,g+.04,x-.04,.061,.09,z,z+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[p,u,h]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(p,u,h,1.58,1.55,1,"grille");for(const[p,u,h]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(p,u,h,4.19,1.56,1,"shutter");for(const[p,u]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(p,u,1.38,4.05,1.63,-1,"shutter");for(const[p,u,h]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,p,u,h-.22,h+.108,6.18,6.36),e(n,p,u,h-.16,h+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const p of[11.87,12.91])e(s,p,p+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const p of[29.55,31.97]){const u=p<31;e(n,u?p-.03:32,u?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,u?p:32,u?29.68:p+.17,-1.86,-1.67,1.15,3.2),e(n,p-.03,p+.2,-1.9,-1.64,1.57,1.606)}c1(o(n),Array.from({length:43},(p,u)=>{const h=Math.cos(Math.PI*(1-u/42)),c=30.845+1.155*h,d=3.12-.63*(1-Math.sqrt(1-h*h));return[[c,d,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,d,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const p of[27.19,27.94])e(n,p,p+.06,.875,1.035,.42,.998);for(const[p,u]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,p,u,.947,1.08,.41,.91),e(n,p,u,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const p of[31.86,32.056])for(const u of[-1.44,-1.226])e(r,p,p+.02,u,u+.02,2.58,2.89);const f=Gi(new ve(.19,.082,.054),"eva-oxide");f.name="oxidised-iron";const l=B5();l.name="cast-lid";const m=o(l);for(let p=0;p<48;p++){let u=function(d,w){const i=29.99+Math.cos(d)*.192;return[i,L0(i)+w,-.63+Math.sin(d)*.192]};const h=p*Math.PI/24,c=(p+1)*Math.PI/24;for(const d of[1,-1]){const w=d>0?.004:-.01,i=[0,d,0],g=m.vertex([29.99,L0(29.99)+w,-.63],i,0,0),x=b=>m.vertex(u(b,w),i,.192*Math.cos(b),.192*Math.sin(b));m.tri(g,x(d>0?c:h),x(d>0?h:c))}m.quad(u(h,-.01),u(h,.004),u(c,.004),u(c,-.01))}for(const[p,u,h]of[[0,9.79,-1.06],[0,a1,1.06],[Mn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=p;c<u;c+=.54){const d=Math.min(u,c+.54);e(n,c,d,h-.06,h+.06,.21,L0(c)+.114),e(n,c,d,h-.049,h+.049,L0(c)+.112,L0(c)+.124)}for(const p of[.45,26.08]){const u=L0(p);for(let h=0;h<57;h++)e(f,p-.055,p+.055,-1+h*.035,-.982+h*.035,u-.004,u+.007);for(const h of[p-.066,p+.055])e(f,h,h+.011,-1,1,u-.008,u+.008)}for(const[p,u,h]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=L0(p)+(p<4?.075:.007);e(f,p-h/2,p+h/2,u-h*.42,u+h*.42,c-.03,c),e(f,p-h*.46,p+h*.46,u-h*.38,u+h*.38,c,c+.004);for(let d=-5;d<=5;d++){const w=p+d*h*.075;e(f,w-.004,w+.004,u-h*.34,u+h*.34,c+.004,c+.006)}}for(const[p,u]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const h=L0(p),c=p===1.8?2.83:.61;if(e(t.ironGreen,p-.065,p+.065,u-.065,u+.065,h,h+c),e(t.lanternPane,p-.11,p+.11,u-.11,u+.11,h+c-.16,h+c+.042),e(r,p-.133,p+.133,u-.133,u+.133,h+c+.04,h+c+.086),c>1){for(let d=0;d<9;d++){const w=.18-.017*d;e(r,p-w,p+w,u-w,u+w,h+c+.086+d*.02,h+c+.106+d*.02)}e(t.steel,p-.16,p+.16,u-.02,u+.086,h+2.28,h+2.39)}}}const lh=()=>Ce({key:"eva-pressed-clay",surface:Qd+`
PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
  PS s=newPS();
  vec2 p=uv-vec2(${fe(E0.end)},0.);
  float fw=max(.0004,pfwidth(p));
  float face=floor(vPSeed+.5);
  bool porch=face==${fe(E0.face.porch)};
  bool tread=face==${fe(E0.face.tread)};
  float approach=smoothstep(${fe(E0.blendStart)},${fe(E0.end)},uv.x);
  float pitch=(porch||tread)?${fe(E0.porch.pitch)}:${fe(E0.clay.pitch)};
  if(!porch&&!tread) p=evaGrid(p,approach);
  Tile t=tileLattice(p,vec2(pitch),0.);
  float id=hash21(t.id);
  float fine=vnoise2(p*184.);
  float mottle=fbm2(p*4.2+id*12.);
  float joint=(porch||tread)?${fe(E0.porch.halfJoint)}:mix(${fe(E0.clay.halfJoint)},${fe(E0.ramp.halfJoint)},approach);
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
  }else if(!tread && abs(uv.y)>${fe(E0.clay.halfBand)} && (abs(uv.y)<=1. || (uv.x>=29.54 && uv.x<=30.82 && uv.y< -1.))){
    s.albedo=mix(mortar*(.64+.52*fine),s.albedo,approach);s.height=.002*fine;
  }
  s.ao=1.-.38*smoothstep(.84,1.,abs(uv.y))*(1.-step(1.001,abs(uv.y)));
  s.rough=.91-.24*clay+.09*mottle;
  return s;
}`}),hh=()=>Ce({key:"eva-lime",surface:`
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
}`}),rl=()=>Ce({key:"eva-earth",surface:`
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
}`});function mf(t,o=1,e=!0){const n=new Io;n.name="W2",n.position.set(bo.ox,0,bo.oz),n.rotation.y=Math.atan2(-bo.az,bo.ax);const r=lh(),s=hh(),a=rl(),f=new Map;function l(v){return f.has(v)||f.set(v,new Oe),f.get(v)}function m(v,y,P,A,_,T,I){l(v).box(y,T,A,P,I,_)}function p(v,y,P,A,_,T=0,I=!1){const G=[y,...b1.filter(j=>j>y&&j<P),P];function E(j,L){return[j,L0(j)+T,L+(I?cs(j):0)]}for(let j=1;j<G.length;j++){const L=G[j-1],D=G[j];l(v).quadUV(E(L,A),E(L,_),E(D,_),E(D,A),[L,A],[L,_],[D,_],[D,A])}}let u=0;for(const v of E0.drains)p(r,u,v-E0.drainHalfWidth,-1,1),p(t.ironBlack,v-E0.drainHalfWidth,v+E0.drainHalfWidth,-1,1),u=v+E0.drainHalfWidth;p(r,u,lo,-1,1,0,!0);const h=v=>{const[y,P]=Pe(bo,...lt(gs,E0.ramp.end,-v));return[y,.5,P]};l(r).quadUV([lo,L0(lo),cs(lo)-1],[lo,L0(lo),cs(lo)+1],h(1.05),h(-1.05),[lo,-1],[lo,1],[lo+E0.gate-E0.ramp.end,1.05],[lo+E0.gate-E0.ramp.end,-1.05]),p(t.lawn,0,9.9,-6,-1,.07);for(const[v,y,P]of[[0,a1,3.6],[Mn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])p(a,v,y,1,P,.06);for(const[v,y,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){p(r,v,y,1,P);for(const A of[v-.11,y])m(s,A,A+.11,1.1,P,.25,L0(A)+.115)}p(r,20.78,23.61,-1.5,-1),p(r,11.45,16.3,-1.82,-1),p(r,9.9,11.45,-5.15,-1),m(s,9.79,9.9,-6,-1,.26,L0(9.9)+.12),p(a,9.9,11.45,-6,-5.15,.06),m(s,9.9,11.45,-5.25,-5.15,.26,.918),p(r,24.24,29.5,1,1.24),m(s,24.32,28.55,1.21,3.24,.3,.67);function c(v,y,P,A,_=2){m(s,v,y,P,A,0,L0((v+y)/2)+_)}c(2.9,3.12,3.6,10.1);for(const v of[6.5,10.84,15.19])c(v,v+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),m(t.timber,6.025,6.975,3.58,3.67,.73,2.69),m(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),m(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),m(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),m(s,11.92,12.94,-3.52,-1.8,2.91,6.45),m(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),m(s,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[v,y]of[[16.3,20.78],[23.61,29.54]]){m(t.painted,v,y,-1.5,-1,0,L0(v)+.29);const A=L0(v)+.29;m(a,v+.066,y-.066,-1.5+.01,-1.078,A,A+.022),m(s,v,y,-1.078,-.992,A,A+.067);for(const _ of[v,y-.066])m(s,_,_+.066,-1.5,-1.078,A,A+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),m(s,29.68,32,-3.51,-1.8,3.13,6.31);function d(v,y,P,A,_,T,I=E0.face.tread){const G=l(t.terracotta),E=[[v,T,P],[v,T,A],[y,T,A],[y,T,P]],j=E.map(([D,,q])=>[D,_,q]);G.quad(j[3],j[2],j[1],j[0]);for(let D=0;D<4;D++){const q=(D+1)%4;G.quad(j[D],j[q],E[q],E[D])}const L=l(r);L.seed=I,L.quadUV([v,T,P],[v,T,A],[y,T,A],[y,T,P],[v,P],[v,A],[y,A],[y,P]),L.seed=E0.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,E0.face.porch),m(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),m(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const w=(v,y)=>[v,L0(v)+y,cs(v)-1],i=(v,y)=>[[30.82,y,-1.8],w(30.82,v),w(32,v),[32,y,-1.8]];No(l(t.painted),i(0,.805),0,.32);const g=V5();g.name="porch-mat",No(l(g),i(.015,.82),.015);for(const[v,y,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(T,I)=>[T,L0(T),I],_=T=>cs(T)-1;l(r).quadUV(A(v,P),A(v,_(v)),A(y,_(y)),A(y,P),[v,P-cs(v)],[v,-1],[y,-1],[y,P-cs(y)])}function x(v,y,P,A,_,T){const I=(G,E)=>[G,L0(G)+_,E];No(l(T),[I(v,A),I(v,cs(v)-1-P),I(y,cs(y)-1-P),I(y,A)],0,.25)}const b=34.18,M=(v,y)=>[v,L0(v)+.19,y];x(32.08,b-.08,0,-2.27,.17,s),No(l(a),[M(32.08,-2.27),M(32.08,cs(32.08)-1.081),M(b-.08,cs(b-.08)-1.081),M(b-.08,-2.27)],.02);for(const v of[32,b-.08])x(v,v+.08,0,-2.27,.24,s);const S=(v,y)=>[v,L0(v)+.24,cs(v)-1-y];No(l(s),[S(32.08,.081),S(32.08,0),S(b-.08,0),S(b-.08,.081)],.07),x(b,lo,0,-1.96,.17,s),c(34.18,lo,-2.32,-1.91,2.27);const z=lo-32.94;l(s).obox(32.94+z/2,.85,.985,-.1724,z*1.024,1,0,2.78),p(r,29.5,lo,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),m(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),c1(l(t.painted),Array.from({length:31},(v,y)=>{const P=24.82+y*.047,A=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,A,.98],[P,A,1.32],[P,2.66,1.32]]}));for(const v of[24.9,26.02])m(s,v,v+.11,.986,1.31,.32,2.69);for(const[v,y]of[[24.24,24.9],[26.13,28.42]])m(s,v,y,1.006,1.262,2.61,2.716);m(s,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),m(s,28.65,29.84,1.04,3.42,3.01,6.26),m(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),m(t.painted,28.65,29.84,.93,1.96,.45,.71),m(t.painted,28.65,29.84,1.22,1.96,.71,.87),m(s,28.42,28.65,1.04,3.43,.42,6.26),m(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),m(s,32.04,32.94,.46,3.42,2.7,6.26),m(t.terracotta,32.04,32.94,.43,.66,.4,.57),m(s,31.91,32.04,.46,1.02,.31,6.26),m(s,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),uf(t,l,m),e&&nh(l,t,o);for(const[v,y]of f){const P=new r0(y.build(),v);P.name=v===r?"W2-clay":v===s?"W2-lime":v===a?"W2-earth":"W2-"+(Object.keys(t).find(A=>t[A]===v)??(v.name||"leaves")),P.castShadow=P.receiveShadow=!0,n.add(P)}return n}function vf(t,o){const e=new Io;e.name="W2-planting",e.position.set(bo.ox,0,bo.oz),e.rotation.y=Math.atan2(-bo.az,bo.ax);const n=new Map;nh(a=>(n.has(a)||n.set(a,new Oe),n.get(a)),t,o);const r=new Set(Object.values(t)),s=Array.from(n,([a,f])=>{const l=new r0(f.build(),a);return l.name="W2-"+(Object.keys(t).find(m=>t[m]===a)??"leaves"),l.castShadow=l.receiveShadow=!0,e.add(l),l});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of s)a.geometry.dispose(),r.has(a.material)||a.material.dispose()},e}function Zc(t,o,e,n,r,s=r*.86){const[a,f]=lt(o,e,n);return{id:t,x:a,z:f,angle:Math.atan2(o.az,o.ax),along:r,across:s}}const{along:ur,across:mr}=oo.pebbleMat,dh={id:"B0",lanes:ms,rectangles:Bo,mats:[Zc("walkway",We,(ur[0]+ur[1])/2,(mr[0]+mr[1])/2,(ur[1]-ur[0])/2,(mr[1]-mr[0])/2),Zc("inner",Z0,4.85,0,.76),Zc("miguel",ho,4.9,0,.8)]};function Kc(t){return{value:new rs(t.ox,t.oz,t.ax,t.az)}}function gf(t){const o=K3(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:Kc(gs),uSouth:Kc(vo),uGateway:Kc(Re),uDeck:{value:new rs(m0.x0,m0.x1,m0.z0,m0.z1)}}}function la(t,o){const e=t.map(r=>r[0]),n=t.map(r=>r[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function fh(t){return la(t.flatMap(({x0:o,x1:e,z0:n,z1:r})=>[[o,n],[e,r]]),0)}const In={cervantes:Zi(0),west:S0(2,0),eva:Zs(0),east:Zs(lo),south:mn(0,0),alberto:S0(Ua,0)},fa=[{id:"B0",bounds:y1,joins:["cervantes","east","south","alberto"],surface:dh},{id:"E1",bounds:la([In.alberto,S0(t1,0)],6),joins:["alberto"]},{id:"W1",bounds:la([In.west,In.cervantes,S0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:la([da(-2,-2),da(-2,10.5),da(53,-2),da(53,10.5),In.west,In.eva],3),joins:["west","eva"]},{id:"W2",bounds:la([In.eva,In.east],4),joins:["eva","east"]},{id:"MP2",bounds:la(e1.flatMap(({a:t,b:o,l:e,r:n,t:r,s})=>[mn(t,e),mn(t,r),mn(o,n),mn(o,s)]),4),joins:["south"]}],z1=fh(fa.map(t=>t.bounds)),wf={x0:-245,x1:-75,z0:-35,z1:135},ph=fh([wf,I3,la([[z1.x0,z1.z0],[z1.x1,z1.z1]],12)]),xf=fa.flatMap(t=>t.surface?[t.surface]:[]);function bf(t,o,e){const n=[{id:"W1",build:()=>m5(o,e)},{id:"W2",build:()=>vf(o,e)}],r=new Set(fa.map(a=>a.id));if(r.size!==fa.length)throw Error("Duplicate section ID");for(const[a,[f,l]]of Object.entries(In)){const m=fa.filter(p=>p.joins.includes(a));if(m.length!==2||m.some(({bounds:p})=>f<p.x0||f>p.x1||l<p.z0||l>p.z1))throw Error("Unpaired or uncovered join "+a)}const s=n.map(({id:a,build:f})=>{if(!r.delete(a))throw Error("Unknown or duplicate garden "+a);const l=fa.find(h=>h.id===a).bounds;let m;function p(){m==null||m.userData.dispose(),m=void 0}function u(h,c,d){const w=Math.hypot(Math.max(0,l.x0-h,h-l.x1),Math.max(0,l.z0-c,c-l.z1));if(!m&&w<=26)m=f(),t.add(m),m.updateWorldMatrix(!0,!0);else if(m&&w>(d?26:32))p();else return!1;return!0}return{update:u,release:p}});return{update(a,f,l=!1){let m=!1;for(const p of s)p.update(a,f,l)&&(m=!0);return m},dispose(){for(const a of s)a.release()}}}function yf(){const t=yl.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;yl.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Mf(t,o,e,n){const r=n??z1,s=n??ph,a=new st((r.x0+r.x1)/2,2,(r.z0+r.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const f=a.clone().addScaledVector(o,200);t.position.copy(f),t.updateMatrixWorld();const l=t.shadow.camera;l.position.copy(f),l.lookAt(a),l.updateMatrixWorld(!0);const m=l.matrixWorldInverse.copy(l.matrixWorld).invert(),p=n?[n]:fa.map(P=>P.bounds);let u=1/0,h=-1/0,c=1/0,d=-1/0;const w=new st;for(const P of p)for(const A of[P.x0-3,P.x1+3])for(const _ of[P.z0-3,P.z1+3])for(const T of[n?-4:-.5,8])w.set(A,T,_).applyMatrix4(m),u=Math.min(u,w.x),h=Math.max(h,w.x),c=Math.min(c,w.y),d=Math.max(d,w.y);let i=1/0,g=-1/0;for(const P of[s.x0,s.x1])for(const A of[s.z0,s.z1])for(const _ of[n?-4:-1,14])w.set(P,_,A).applyMatrix4(m),i=Math.min(i,-w.z),g=Math.max(g,-w.z);l.left=u,l.right=h,l.bottom=c,l.top=d,l.near=Math.max(.5,i-5),l.far=g+5,l.updateProjectionMatrix();const x=h-u,b=d-c,M=e/Math.max(x,b),S=Math.min(e,Math.max(256,Math.ceil(x*M/64)*64)),z=Math.min(e,Math.max(256,Math.ceil(b*M/64)*64));t.shadow.mapSize.set(S,z),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const v=l.far-l.near,y=Math.max(x,b)/e;return t.shadow.bias=-.05/v,t.shadow.normalBias=y*2.6,t.shadow.radius=1,i0.uPcss.value.set(v,y,2*Math.tan(.265*Math.PI/180),14),{range:v,texelM:y}}const Yl="villacana-pilot-settings-v2";class Xl{constructor(o={}){ke(this,"value");ke(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(Yl)??"{}")}catch{}this.value={...ql,...e,...o},this.value.quality in Wn||(this.value.quality=ql.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(Yl,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function kf(){const{scene:t}=await new hd().loadAsync(Hd("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Cn.x,Cn.soil-.012,Cn.z),t.rotation.y=Cn.turn*Math.PI/180,t.traverse(o=>{var r;if(!(o instanceof r0))return;const e=o.material,n=e.name==="banana-leaf";o.material=Ce({key:e.name,params:{side:To,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(r=e.normalMap)==null||r.dispose(),o.material.addEventListener("dispose",()=>{var s;return(s=e.emissiveMap)==null?void 0:s.dispose()}),e.dispose()}),t}const wc=H1.terraces.find(t=>t.id==="north-pool-north-patios"),Q1=H1.terraces.find(t=>t.id==="north-pool-west-terrace"),So=Q1.rise,Zl=Q1.outline,vr=Q1.planting,Yn=wc.rise,zf=wc.planting;function uh({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:r},s)=>{const a=t[s],f=t[(s+1)%t.length],l=Math.hypot(f[0]-a[0],f[1]-a[1]),m=(f[0]-a[0])/l,p=(f[1]-a[1])/l,u=(d,w=0)=>[a[0]+m*d+p*w,a[1]+p*d-m*w],h=o.find(d=>d.edge===s),c=h?[[0,h.at],[h.at+h.width,l]]:[[0,l]];return{kind:r,point:u,dx:m,dz:p,len:l,solid:c,cut:h,rise:e}})}const mh=uh(wc),Bs=uh(Q1);function Sf(t,o){const e=[],{thickness:n,coping:r}=Q1.face;for(const{point:s,kind:a,dx:f,dz:l,len:m,cut:p,rise:u}of Bs){const h=(_,T,I,G,E,j,L)=>{const[D,q]=s((T+I)/2,(G+E)/2);_.obox(D,q,f,l,I-T,E-G,j,L)};if(!p){if(e.push(s(0)),a==="house")continue;h(t.stucco,-.04,m+.04,0,n,-.06,u-.005),a==="face"&&h(t.painted,-.04,m+.04,-r.overhang,n,u-.005,u+r.height);continue}const{stair:c,width:d}=p,w=u/c.risers,i=(c.risers-1)*c.tread;e.push(s(0),s(0,i),s(d,i),s(d));for(const _ of[-n,d])h(t.stucco,_,_+n,0,i,-.06,u-.005),h(t.painted,_,_+n,0,i,u-.005,u+r.height);const g=(_,T,I)=>{const[G,E]=s(_,T);return[G,I,E]};for(let _=0;_<c.risers;_++){const T=_*c.tread,I=_*w,G=_===c.risers-1;h(t.terra,0,d,T,G?T+.04:i,I,I+w-(G?.004:0));const E=Math.round(d/(w*.8));o.quadUV(g(0,T-.002,I),g(d,T-.002,I),g(d,T-.002,I+w),g(0,T-.002,I+w),[0,0],[E,0],[E,1],[0,1])}const x=d-.08,b=.12,M=i+.35,S=_=>w+.9+(u-w)*(_-b)/(M-b);for(const _ of[b,i/2,M]){const T=w*Math.min(c.risers,1+Math.floor(_/c.tread));h(t.ironB,x-.02,x+.02,_-.02,_+.02,T-.004,S(_)),h(t.ironB,x-.049,x+.049,_-.05,_+.05,T-.003,T+.012),h(t.ironB,x-.031,x+.031,_-.031,_+.031,T+.011,T+.037),h(t.ironB,x-.025,x+.025,_-.025,_+.025,S(_)-.067,S(_)-.036)}const z=t.ironB,v=.0225,y=_=>[g(x-v,_,S(_)-v),g(x+v,_,S(_)-v),g(x+v,_,S(_)+v),g(x-v,_,S(_)+v)],P=y(b-v),A=y(M+v);z.quad(...P),z.quad(A[3],A[2],A[1],A[0]);for(let _=0;_<4;_++){const T=(_+1)%4;z.quad(P[_],A[_],A[T],P[T])}}o.horizontal(e,So),If(t,So,o)}function Pf(t){const o=new Oe,e=[],{thickness:n,coping:r}=wc.face,s=Yn;for(const{kind:a,point:f,dx:l,dz:m,solid:p,cut:u}of mh){const h=(b,M,S,z,v,y,P)=>{const[A,_]=f((M+S)/2,(z+v)/2);b.obox(A,_,l,m,S-M,v-z,y,P)};if(e.push(f(0)),a==="house")continue;for(const[b,M]of p){const S=b===0?b-.02:b,z=u&&b===0?M:M+.02;h(t.stucco,S,z,0,n,-.06,s-.005),a==="face"&&h(t.painted,S,z,-r.overhang,n,s-.005,s+r.height)}if(!u)continue;const{at:c,width:d,stair:w}=u,i=c+d,g=w.tread,x=s/w.risers;e.push(f(c),f(c,g),f(i,g),f(i)),h(t.stucco,c,i,0,g,-.06,x-.004),h(t.stucco,c,i,g,g+.04,x-.006,s-.004),o.horizontal([f(c),f(c,g),f(i,g),f(i)],x);for(const b of[0,g]){const M=b===0?x:s;h(t.painted,c,i,b-.004,b+.052,M-.018,M+.006)}for(const b of[c-n,i])h(t.stucco,b,b+n,n-.002,g,-.06,s-.005),h(t.painted,b,b+n,n,g,s-.005,s+r.height)}return o.horizontal(e,s),Sf(t,o),o}const vh=[0,.2,.7,.7],gh=[.86,.2,1,.9],wh=[0,0,.7,.7];function Jc(t,o,e){const{at:n,turn:r=0}=po.furniture.find(c=>c.id===t),s=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=r*Math.PI/180,f=Math.cos(a),l=Math.sin(a),[m,p,u,h]=o;return`{
    vec2 q=mat2(${f},${l},${-l},${f})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${m},${p}),vec2(${u/2-.048},${h/2-.048}),.0205,.755);
      ${e.map(([c,d])=>`contact*=footprint(q-vec2(${c},${d}),vec2(${s}),.015,.455);`).join(`
`)}
    }
  }`}function Qc(t,o){const{at:e,turn:n=0}=po.furniture.find(f=>f.id===t),r=n*Math.PI/180,s=Math.cos(r),a=Math.sin(r);return`{
    vec2 q=mat2(${s},${a},${-a},${s})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Af(){return Ce({key:"north-patio-stone",surface:fc+`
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
    ${Qc("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${Qc("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${Qc("np-patio-dining-a",`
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
    ${Jc("nw-terrace-table",vh,[[0,-.42]])}
    ${Jc("nw-terrace-dining",gh,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${Jc("nw-terrace-bistro",wh,[[-.62,0],[.62,0]])}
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
}`})}function If(t,o,e){const n=t.painted;function r(d){const{at:w,turn:i=0}=po.furniture.find(v=>v.id===d),g=i*Math.PI/180,x=Math.cos(g),b=Math.sin(g);function M(v,y,P,A,_,T){const I=w[0]+x*v+b*y,G=w[1]-b*v+x*y;if(n.obox(I,G,x,-b,P,A,o+_,o+T),_>0){const E=(j,L)=>[I+(j*x*P+L*b*A)/2,o+_,G+(L*x*A-j*b*P)/2];n.quad(E(-1,-1),E(1,-1),E(1,1),E(-1,1))}}function S(v,y,P,A){for(const I of[-1,1]){for(const G of[-1,1])M(v+I*(P/2-.048),y+G*(A/2-.048),.041,.041,0,.728);M(v,y+I*(A/2-.048),P-.112,.032,.667,.725),M(v+I*(P/2-.048),y,.032,A-.112,.667,.725)}const _=8,T=(P-.06)/_;for(const I of[-1,1])M(v+I*(P/2-.015),y,.03,A,.725,.755),M(v,y+I*(A/2-.015),P-.06,.03,.725,.755);for(let I=0;I<_;I++)M(v+(I-3.5)*T,y,T-.004,A-.06,.726,.754)}function z(v,y,P,A=!1){const _=(T,I,G,E,j,L)=>A?M(v+I*P,y+T,E,G,j,L):M(v+T,y+I*P,G,E,j,L);for(const T of[-1,1])_(T*.205,-.2,.03,.03,0,.42),_(T*.205,.2,.03,.03,0,.865);_(0,0,.46,.46,.42,.455);for(let T=0;T<5;T++){const I=.485+T*.08;_(0,.2,.397,.022,I,I+.057)}}return{table:S,chair:z}}const s=r("nw-terrace-table");s.table(...vh),s.chair(0,-.42,-1);const[a,f]=po.furniture.find(d=>d.id==="nw-terrace-folded-parasol").at;n.obox(a,f,1,0,.43,.43,o,o+.075),n.obox(a,f,1,0,.042,.042,o+.075,o+2.54),n.obox(a,f,1,0,.076,.076,o+2.51,o+2.56);const l=(d,w,i)=>{const g=d*Math.PI/8;return[a+i*Math.cos(g),o+w,f+i*Math.sin(g)]},m=d=>l(d,d%2?1.17:1.08,d%2?.117:.169),p=d=>l(d,2.2,d%2?.054:.08),u=d=>l(d,2.52,.032);for(let d=0;d<16;d++)e.quad(m(d),m(d+1),l(d+1,1.26,.02),l(d,1.26,.02)),e.quad(m(d),p(d),p(d+1),m(d+1)),e.quad(p(d),u(d),u(d+1),p(d+1));const h=r("nw-terrace-dining");h.table(...gh);for(const d of[-1,1])for(const w of[-.25,.25])h.chair(.86+w,.2+d*.75,d);const c=r("nw-terrace-bistro");c.table(...wh);for(const d of[-1,1])c.chair(.62*d,0,d,!0)}const{grilleStation:xh,lantern:_f,shoulderStations:Ya}=dd,bh=-.36,yh=[{centre:Ya[0],shift:bh},{centre:Ya[1],shift:0},{centre:xh,shift:0}],Mh=[1.3,2.2,4.7,5.6,6.5,7.4];function kh(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(fo.gateway.opening[1]-.022),r=Math.cos(o),s=-t*Math.sin(o);return{a:e-.75*r,c:n-.75*s,da:r,dc:s}}function Gf(t,o){if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,r,s,a)=>{const f=Math.max(n-t,0,t-r),l=Math.max(s-o,0,o-a);return f*f+l*l<.2*.2};if(t<-.1){const{a:n,c:r,da:s,dc:a}=kh(o<0?-1:1),f=Math.max(0,Math.min(.75,(t-n)*s+(o-r)*a));return Math.hypot(t-n-f*s,o-r-f*a)<.216}if(o<0)return!1;for(const n of Mh)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}const va=n0(fo.lane.to,[fo.lane.to[0]-fo.lane.from[0],fo.lane.to[1]-fo.lane.from[1]]),zh=.0101,Ws=.742,Ef=(t,o)=>lt(va,-t+zh*o,o);function Tf(t,o){if(Math.abs(t-va.ox)>2.1||Math.abs(o-va.oz)>2.1)return!1;const[e,n]=Pe(va,t,o),r=-e+zh*n;return Math.abs(n)>=1.43||Math.abs(r)>=1.43?!1:r<-.705||r>.705&&Math.abs(n)>.705}function jf(t){const o=(e,n,r,s)=>{const a=s.map(([f,l])=>Ef(f,n*l));n<0&&a.reverse(),e.horizontal(a,r);for(let f=0;f<a.length;f++){const[l,m]=a[f],[p,u]=a[(f+1)%a.length];e.quad([l,-.012,m],[p,-.012,u],[p,r,u],[l,r,m])}};for(const e of[1,-1]){const n=e>0,r=n?5.91:1.67,s=n?7.34:1.81,a=Ws,f=.886,l=f-.006;o(t.painted,e,n?.5:.208,[[a,a],[r,a],[r,f],[f,f],[f,s],[a,s]]),n?o(t.coir,e,.385,[[l,l],[r,l],[r,2.09],[1.93,2.09],[1.93,s],[l,s]]):o(t.coir,e,.138,[[l,l],[r,l],[r,s],[l,s]])}}function Df(t){const[,o,e]=ms.find(f=>f.id==="cervantes").pts,n=n0(o,[e[0]-o[0],e[1]-o[1]]),r=(f,l,m,p,u,h,c)=>{const[d,w,i,g]=G0(n,l,m,-u,-p),x=([b,M],S)=>[b,S,M];f.quad(x(g,h),x(i,h),x(i,c),x(g,c)),f.quad(x(w,h),x(d,h),x(d,c),x(w,c)),f.horizontal([d,w,i,g],c)};r(t.stucco,.9,6,1.9,2.16,-.02,1.85),r(t.painted,.91,5.99,1.87,2.19,1.85,1.91),ws(t.painted,n,1.85,.91,5.99,-1.9,-1.87),ws(t.painted,n,1.85,.91,5.99,-2.19,-2.16),r(t.painted,.9,6,1.93,2.13,1.91,1.97),r(t.painted,1.8,5.1,.75,.87,0,.2);const[s,a]=lt(n,3.45,-1.385);t.coir.obox(s,a,n.ax,n.az,4.55,1.045,-.01,.138)}function qf(t){const o=new Oe,e=(s,a,f,l,m,p)=>{const[u,h]=lt(va,-(s+a)/2,(f+l)/2);o.obox(u,h,va.ax,va.az,a-s,l-f,m,p)};o.seed=-1,e(.768,1.205,-Ws,Ws,-.006,.0015),o.seed=0,e(.9,1.06,-Ws,Ws,.0015,.003),o.seed=1,e(.9,.914,-Ws,Ws,.003,.006),e(1.046,1.06,-Ws,Ws,.003,.006);for(let s=0;s<=49;s++){const a=(s-24.5)*.03;e(.914,1.046,Math.max(-Ws,a-.008),Math.min(Ws,a+.008),.003,.006)}const n=Ce({key:"elena-corner-drain",surface:`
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
}`}),r=new r0(o.build(),n);r.name="elena-corner-drain",r.receiveShadow=!0,t.add(r)}function ws(t,o,e,n,r,s,a){t.horizontal(G0(o,n,r,s,a),e,!1)}function Sh(t){const o=(n,r,s,a,f,l,m)=>{const[p,u]=lt(t,(r+s)/2,(a+f)/2);n.obox(p,u,t.ax,t.az,s-r,f-a,l,m)};return{box:o,cap:(n,r,s,[a,f,l,m],[p,u,h,c])=>{o(n,a,f,l,m,r,s),a<p&&ws(n,t,r,a,p,l,m),u<f&&ws(n,t,r,u,f,l,m),l<h&&ws(n,t,r,p,u,l,h),c<m&&ws(n,t,r,p,u,c,m)}}}function Wf(t){const{from:o,to:e}=fo.lane,n=n0(o,[e[0]-o[0],e[1]-o[1]]),{box:r,cap:s}=Sh(n);r(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:f,width:l}=fo.gardenWindow,m=-1.5-l/2,p=-1.5+l/2,u=a+f;r(t.timberDark,19.675,19.715,m,p,a,u);for(let v=0;v<24;v++){const y=a+v*f/24;r(t.timberDark,19.713,19.73,m+.025,p-.025,y,y+f/24-.007),v>0&&ws(t.timberDark,n,y,19.715,19.73,m+.025,p-.025)}r(t.painted,19.66,19.84,m-.045,p+.045,a-.075,a-.021),ws(t.painted,n,a-.075,19.68,19.84,m-.045,p+.045),s(t.terra,a-.021,a+.005,[19.66,19.855,m-.053,p+.053],[19.66,19.84,m-.045,p+.045]);for(let v=0;v<=6;v++){const y=m+.02+v*(l-.04)/6;r(t.ironG,19.782,19.802,y-.009,y+.009,a,u)}for(const v of[a+.05,u-.055]){r(t.ironG,19.798,19.822,m,p,v,v+.023);for(const y of[m+.02,p-.02])r(t.ironG,19.672,19.8,y-.012,y+.012,v,v+.023)}const h=lt(n,18.55,1.16),c=lt(n,19.55,.819),d=c[0]-h[0],w=c[1]-h[1],i=Math.hypot(d,w);t.painted.obox((h[0]+c[0])/2,(h[1]+c[1])/2,d/i,w/i,i,.119,0,.202),r(t.painted,19.985,20.099,.826,1.11,0,.201);for(const v of[-1,1]){const y=v*(a0+.125),P=(A,_,T,I,G)=>{const[E,j]=lt(We,(A+_)/2,y);t.painted.obox(E,j,We.ax,We.az,_-A,2*T,I,G),ws(t.painted,We,I,A,_,y-T,y+T)};P(-.325,-.29,.153,.776,1.633),P(-.339,.014,.182,1.633,1.67),P(-.357,.043,.201,1.67,1.75),P(-.367,.049,.206,1.75,1.768)}const{station:g,offset:x}=_f,b=(v,y,P,A,_,T)=>{r(t.ironB,v,y,P,A,_,T),ws(t.ironB,n,_,v,y,P,A)};b(g-.044,g+.044,1.333,1.373,1.816,2.112);for(const v of[1.86,2.046])b(g-.018,20.076,1.35,1.389,v,v+.032);b(g-.016,g+.016,x-.016,1.35,1.971,2.001),b(g-.021,g+.021,x-.021,x+.021,1.95,2.04);const M=(v,y)=>{const P=v/28,A=P*Math.PI*1.7,_=.128-.105*P+(y<2?.009:-.009),[T,I]=lt(n,g+(y===0||y===3?.011:-.011),1.208+_*Math.cos(A));return[T,1.93-_*Math.sin(A),I]};for(let v=0;v<28;v++)for(let y=0;y<4;y++){const P=(y+1)%4;t.ironB.quad(M(v,y),M(v,P),M(v+1,P),M(v+1,y))}t.ironB.quad(M(28,0),M(28,1),M(28,2),M(28,3));const S=(v,y,P)=>b(g-v,g+v,x-v,x+v,y,P);S(.047,2.021,2.04),S(.081,2.04,2.066),S(.129,2.292,2.316),S(.032,2.36,2.381),S(.015,2.381,2.431);const z=(v,y,P,A,_,T)=>{const I=(G,E,j,L=0)=>{const D=G%4<2?1:-1,q=(G+1)%4<2?1:-1,[C,N]=lt(n,g+D*E-q*L,x+q*E+D*L);return[C,j,N]};for(let G=0;G<4;G++)if(v.quad(I(G,P,y),I(G+1,P,y),I(G+1,_,A),I(G,_,A)),T)for(const E of[G,G+1]){const j=E===G?T:-T,L=I(E,P+.002,y),D=I(E,P+.002,y,j),q=I(E,_+.002,A,j),C=I(E,_+.002,A);j>0?t.ironB.quad(L,D,q,C):t.ironB.quad(D,L,C,q)}};z(t.ceramic,2.065,.072,2.294,.112,.012),z(t.ironB,2.315,.121,2.369,.03,0),z(t.ironB,2.384,.014,2.404,.027,0),z(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((h[0]+c[0])/2+.15*n.cx,(h[1]+c[1])/2+.15*n.cz,d/i,w/i,i,.18,0,.174),r(t.coir,19.51,19.994,.864,1.34,0,.175),r(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:v,shift:y}of yh){const[P,A]=lt(n,0,y);Lf(t,{...n,ox:P,oz:A},v,y?2.24:2.04)}jf(t),Df(t),r(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),r(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),r(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),r(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),r(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),r(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Lf(t,o,e,n){const{box:r,cap:s}=Sh(o),a=(l,m,p,u,h,c,d)=>r(l,e+m,e+p,u,h,c,d);a(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),a(t.painted,-.565,.565,1.925,n,.34,1.82),a(t.painted,-.63,.63,1.57,2.02,.055,.37),ws(t.painted,o,.055,e-.63,e+.63,1.57,2.02),s(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),a(t.terra,-.475,.475,1.805,1.95,1.365,1.404),ws(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),ws(t.stucco,o,1.81,e-.565,e+.565,n,2.415),s(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),s(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const l of[.46,1.14,1.98,2.39]){a(t.ironG,-.557,.557,1.606,1.629,l,l+.018);for(const m of[-.548,.548])a(t.ironG,m-.01,m+.01,1.615,1.932,l,l+.018)}const f=(l,m,p)=>{const[u,h]=lt(o,e+l,m);return[u,p,h]};for(let l=0;l<11;l++){const m=(l-5)*.109,p=l%2===1,u=(c,d)=>{const w=p?20:1,i=(g,x)=>{const b=Math.PI*(4*g/w+x/2+.25);return f(m+.013*Math.cos(b),1.608+.013*Math.sin(b),c+(d-c)*g/w)};for(let g=0;g<w;g++)for(let x=0;x<4;x++)t.ironG.quad(i(g,x),i(g+1,x),i(g+1,x+1),i(g,x+1))};if(!p){u(.4,2.409);continue}u(.4,1.526),u(1.654,2.409);const h=(c,d,w)=>{const i=Math.PI*c/8;return f(m+(.045+d)*Math.cos(i),w,1.59+(.069+d)*Math.sin(i))};for(let c=0;c<16;c++){for(const d of[1.598,1.618]){const w=d===1.618?c:c+1,i=2*c+1-w;t.ironG.quad(h(w,.008,d),h(i,.008,d),h(i,-.008,d),h(w,-.008,d))}for(const d of[-.008,.008]){const w=d<0?c:c+1,i=2*c+1-w;t.ironG.quad(h(w,d,1.618),h(i,d,1.618),h(i,d,1.598),h(w,d,1.598))}}}}function Rf(t,o){const e=new Oe;for(const{centre:s,shift:a}of yh){const[f,l]=lt(o,0,a),m={...o,ox:f,oz:l},p=(u,h,c,d,w,i)=>{const[g,x]=lt(m,s+u,(c+d)/2);e.obox(g,x,m.ax,m.az,h,d-c,w,i)};e.seed=-1,p(0,.88,1.896,1.95,1.4,2.425);for(const u of[-.22,.22]){e.seed=0;for(const h of[u-.194,u+.194])p(h,.044,1.853,1.904,1.403,2.43);for(const h of[1.403,1.889,2.377]){p(u,.35,1.852,1.905,h,h+.052);const c=s+u;h>1.404&&ws(e,m,h,c-.172,c+.172,1.852,1.896)}for(let h=0;h<22;h++){e.seed=1+h+(u>0?22:0);const c=1.456+.039*h+(h>=11?.052:0),d=(i,g,x)=>{const[b,M]=lt(m,s+u+i*.174,1.852+g);return[b,c+x,M]},w=(i,g,x,b)=>e.quad(d(1,i,g),d(-1,i,g),d(-1,x,b),d(1,x,b));w(0,0,0,.007),w(0,.007,.003,.0115),w(.003,.0115,.048,.034),w(.048,.024,0,0)}}}const n=Ce({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${Ya[0]}) < 1.;
  float u = gate ? station - ${Ya[0]} :
    (abs(station - ${Ya[1]}) < 1. ? station - ${Ya[1]} : station - ${xh});
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852 - (gate ? ${bh} : 0.);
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
}`}),r=new r0(e.build(),n);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function Cf(t,o){const{from:e,to:n}=fo.lane,r=n0(e,[n[0]-e[0],n[1]-e[1]]);Rf(t,r),qf(t);const s=(P,A,_)=>{const[T,I]=lt(r,P,A);return new st(T,_,I)},a=oe(2461),f=new Oe,l=[],m=[],p=new st(0,1,0),u=(P,A,_,T)=>{const I=A.clone().sub(P).normalize(),G=new st(-r.cx,0,-r.cz).cross(I).normalize(),E=I.clone().cross(G),j=(q,C,N)=>{const F=N*Math.PI/3;return q.clone().addScaledVector(G,C*Math.cos(F)).addScaledVector(E,C*Math.sin(F)).toArray()},L=P.clone().addScaledVector(I,-_*.55),D=A.clone().addScaledVector(I,T*.55);for(let q=0;q<6;q++)f.quad(j(L,_,q),j(L,_,q+1),j(D,T,q+1),j(D,T,q))},h=(P,A)=>{u(P,A,.007,.002);for(let _=0;_<9;_++){const T=P.clone().lerp(A,.2+.1*_),I=_*2.4+a()*.5,G=new st(Math.cos(I),a()-.53,Math.sin(I)).normalize(),E=new As().setFromUnitVectors(p,G);E.multiply(new As().setFromAxisAngle(p,a()*Math.PI));const j=.061+.047*a();l.push(new O0().compose(T,E,new st(j,j,j))),m.push(new ve(.066,.147,.031).multiplyScalar(.58+a()*.83))}},c=(P,A,_)=>{const T=new Ks(P),I=6*(P.length-1),G=T.getPoints(I),E=new st(-r.cx,0,-r.cz),j=G.map((L,D)=>{const q=T.getTangent(D/I),C=E.clone().cross(q).normalize(),N=q.clone().cross(C),F=Ue.lerp(A,_,D/I)*(1+.06*Math.cos(1.2*D));return Array.from({length:10},(U,B)=>{const V=B*Math.PI/5+.016*D,$=F*(1+.09*Math.cos(3*V+.13*D));return L.clone().addScaledVector(C,$*Math.cos(V)).addScaledVector(N,$*Math.sin(V)).toArray()})});for(let L=1;L<j.length;L++){const D=j[L-1],q=j[L];for(let C=0;C<10;C++)f.quad(D[C],D[(C+1)%10],q[(C+1)%10],q[C])}return G},d=s(28.33,1.875,1.015),w=c([s(28.28,1.83,0),s(28.29,1.87,.48),s(28.31,1.89,.82),d,s(28.43,1.84,1.19),s(28.47,1.79,1.36),s(28.46,1.81,1.58),s(28.41,1.84,1.74),s(28.34,1.87,1.88)],.064,.026),i=[c([d,s(28.27,1.89,1.14),s(28.2,1.87,1.23),s(28.03,1.85,1.26),s(27.79,1.82,1.39)],.044,.019),c([w[24],s(28.49,1.77,1.24),s(28.53,1.73,1.37)],.022,.006),c([w[48],s(28.23,1.86,1.93),s(28.06,1.85,2.04),s(27.94,1.82,2.18),s(27.81,1.81,2.42)],.029,.012),c([w[43],s(28.43,1.78,1.96),s(28.39,1.76,2.11),s(28.32,1.79,2.32)],.019,.005),c([w[17],s(28.33,1.78,.99),s(28.24,1.77,1.15)],.015,.005)];for(const P of i)for(let A=0;A<7;A++){const _=P[Math.round((P.length-1)*(.13+.14*A))],T=new st((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);h(_,_.clone().add(T).addScaledVector(new st(r.cx,0,r.cz),-.105))}for(let P=0;P<13;P++){const A=18.65+.1*P,_=Math.max(1.04,1.32-.341*(A-18.55)),T=s(A,_,.15),I=s(A,_,.35+a()*.09);u(T,I,.016,.011);for(let G=0;G<11;G++){const E=G*2.4+a()*.3,j=s(A+.105*Math.cos(E),_+.15*Math.sin(E),.43+a()*.21);h(T.clone().lerp(I,.35+.065*G),j)}}const g=[c([i[0][12],s(28.16,1.83,1.36),s(28.22,1.81,1.51)],.024,.008),c([i[0][20],s(27.87,1.83,1.48),s(27.91,1.85,1.67),s(27.86,1.84,1.83),i[2][15]],.028,.008),c([i[2][7],s(28.15,1.82,2.08),s(28.21,1.81,2.32),s(28.16,1.8,2.53)],.015,.004)],x=new st(-r.cx,0,-r.cz),b=new st(r.ax,0,r.az),M=(P,A,_,T,I)=>{const G=new As().setFromUnitVectors(p,A.normalize());G.multiply(new As().setFromAxisAngle(p,a()*Math.PI)),l.push(new O0().compose(P,G,new st(_*T,_,_))),m.push(I)};for(const P of[...g,i[0],i[2],i[3],w.slice(15)])for(let A=2;A<P.length;A+=3){const _=P[A],T=a()*.18+.055,I=_.clone().addScaledVector(b,(a()-.5)*.3).addScaledVector(x,.045+a()*.105).addScaledVector(p,T);u(_,I,.005,.0018);for(let G=0;G<8;G++){const E=G*2.4+A,j=b.clone().multiplyScalar(Math.cos(E)).addScaledVector(x,.4+.65*Math.sin(E)).addScaledVector(p,a()-.9),L=new ve(.042,.087,.027).lerp(new ve(.145,.182,.044),a()**3);M(_.clone().lerp(I,.16+.12*G),j,.078+.046*a(),1.24,L)}}const S=(P,A,_,T)=>{const I=s(P,1.45,A);for(let G=0;G<212;G++){const E=.5+.5*Math.cos(G*2.39996),j=a()*Math.PI*1.26-.63*Math.PI,L=1.36*E-.36,D=Math.sqrt(1-L*L),q=b.clone().multiplyScalar(D*Math.sin(j)).addScaledVector(x,D*Math.cos(j)).addScaledVector(p,.85*L),C=I.clone().addScaledVector(q,_*.87),N=I.clone().addScaledVector(q,_*(.96+.12*a())).addScaledVector(p,.015+a()*.032);u(C,N,.003,.0016);const U=T&&a()<.29?new ve(.32,.35,.076):new ve(.059,.126,.038);for(let B=0;B<5;B++){const V=2.4*B+G,$=q.clone().multiplyScalar(.6).addScaledVector(p,.24+a()*.56).addScaledVector(x,.85*Math.cos(V)).addScaledVector(b,.85*Math.sin(V)),K=U.clone().multiplyScalar((.54+a()*.82)*(.82+.38*E));M(C.clone().lerp(N,.32+.17*B),$,.071+a()*.043,1.08,K)}}};S(28.05,.45,.395,!0),S(29.85,.45,.395,!1);const z=new xo;z.setAttribute("position",new I0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),z.setAttribute("uv",new I0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),z.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),z.computeVertexNormals();const v=new Yi(z,o.leaves,l.length);l.forEach((P,A)=>{v.setMatrixAt(A,P),v.setColorAt(A,m[A])});const y=new r0(f.build(),o.bark);y.name="elena-grille-cane",v.name="elena-grille-leaves";for(const P of[y,v])P.castShadow=P.receiveShadow=!0,t.add(P)}const Nf=new Set(wn.map(t=>t.id)),Ff=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),Fe=(t,o,e)=>[t,o,e],Je=(t,o,e)=>new st(t,o,e);function Vf(){const t=Ce({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Is(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Ds(t,o){return Fo(t)>0===o?t:[...t].reverse()}function Bf(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],r=t[(e+1)%t.length],s=t[(e+2)%t.length],a=(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0]);if(Math.abs(a)<1e-4)continue;const f=a>0?1:-1;if(o===0)o=f;else if(o!==f)return!1}return o!==0}function Cs(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,St(e,n));return Number.isFinite(o)?o:-1}function Rt(t,o,e,n,r,s,a,f,l,m=f){if(s<=1e-4||a<=1e-4||l<=f)return;const p=-r,u=n,h=s*.5,c=a*.5,d=(S,z)=>[o+n*S+p*z,e+r*S+u*z],w=d(-h,-c),i=d(h,-c),g=d(h,c),x=d(-h,c),b=f-m,M=(S,z)=>t.quad(Fe(S[0],f,S[1]),Fe(z[0],f,z[1]),Fe(z[0],l,z[1]),Fe(S[0],l,S[1]),0,b);M(i,w),M(g,i),M(x,g),M(w,x),t.quad(Fe(w[0],l,w[1]),Fe(x[0],l,x[1]),Fe(g[0],l,g[1]),Fe(i[0],l,i[1])),t.quad(Fe(i[0],f,i[1]),Fe(g[0],f,g[1]),Fe(x[0],f,x[1]),Fe(w[0],f,w[1]))}function A0(t,o,e,n,r,s,a=r,f=s,l=Math.min(r,a),m=t,p=t){const u=e[0]-o[0],h=e[1]-o[1],c=Math.hypot(u,h);if(c<.01||s<=r||f<=a)return;const d=u/c,i=-(h/c)*n*.5,g=d*n*.5,x=[o[0]-i,o[1]-g],b=[o[0]+i,o[1]+g],M=[e[0]-i,e[1]-g],S=[e[0]+i,e[1]+g],z=r-l,v=a-l;m.quadUV(Fe(M[0],a,M[1]),Fe(x[0],r,x[1]),Fe(x[0],s,x[1]),Fe(M[0],f,M[1]),[0,v],[c,z],[c,s-l],[0,f-l]),p.quadUV(Fe(b[0],r,b[1]),Fe(S[0],a,S[1]),Fe(S[0],f,S[1]),Fe(b[0],s,b[1]),[0,z],[c,v],[c,f-l],[0,s-l]),t.quadUV(Fe(x[0],r,x[1]),Fe(b[0],r,b[1]),Fe(b[0],s,b[1]),Fe(x[0],s,x[1]),[0,z],[n,z],[n,s-l],[0,s-l]),t.quadUV(Fe(S[0],a,S[1]),Fe(M[0],a,M[1]),Fe(M[0],f,M[1]),Fe(S[0],f,S[1]),[0,v],[n,v],[n,f-l],[0,f-l]),t.quad(Fe(x[0],s,x[1]),Fe(b[0],s,b[1]),Fe(S[0],f,S[1]),Fe(M[0],f,M[1])),t.quad(Fe(M[0],a,M[1]),Fe(S[0],a,S[1]),Fe(b[0],r,b[1]),Fe(x[0],r,x[1]))}function F0(t,o,e,n,r,s=r,a=.08){const f=e[0]-o[0],l=e[1]-o[1],m=Math.hypot(f,l);if(m<.01)return;const p=f/m,u=l/m,h=-u,c=p,d=.02,w=[o[0]-p*d,o[1]-u*d],i=[e[0]+p*d,e[1]+u*d],g=n*.5,x=n*.34,b=a*.42;c1(t,[[Fe(w[0]-h*g,r,w[1]-c*g),Fe(w[0]-h*g,r+b,w[1]-c*g),Fe(w[0]+h*g,r+b,w[1]+c*g),Fe(w[0]+h*g,r,w[1]+c*g)],[Fe(i[0]-h*g,s,i[1]-c*g),Fe(i[0]-h*g,s+b,i[1]-c*g),Fe(i[0]+h*g,s+b,i[1]+c*g),Fe(i[0]+h*g,s,i[1]+c*g)]]),c1(t,[[Fe(w[0]-h*g,r+b,w[1]-c*g),Fe(w[0]-h*x,r+a,w[1]-c*x),Fe(w[0]+h*x,r+a,w[1]+c*x),Fe(w[0]+h*g,r+b,w[1]+c*g)],[Fe(i[0]-h*g,s+b,i[1]-c*g),Fe(i[0]-h*x,s+a,i[1]-c*x),Fe(i[0]+h*x,s+a,i[1]+c*x),Fe(i[0]+h*g,s+b,i[1]+c*g)]])}function Uo(t,o,e,n,r,s=[],a=n){const f=Is(e),l=Fo(f);if(f.length<3||Math.abs(l)<.1||r<=n)return;const m=l>0?f:[...f].reverse(),p=s.map(Is).filter(c=>c.length>=3&&Math.abs(Fo(c))>.05).map(c=>Fo(c)<0?c:[...c].reverse());o.horizontal(m,r,!0,void 0,p),t.horizontal(m,n,!1,void 0,p);const u=n-a,h=(c,d)=>{const i=Fo(c)>0===d?c:[...c].reverse();for(let g=0;g<i.length;g++){const x=i[g],b=i[(g+1)%i.length];Math.hypot(b[0]-x[0],b[1]-x[1])<1e-4||t.quad(Fe(b[0],n,b[1]),Fe(x[0],n,x[1]),Fe(x[0],r,x[1]),Fe(b[0],r,b[1]),0,u)}};h(m,!0);for(const c of p)h(c,!1)}function $f(t,o,e,n,r=[]){const s=Is(e);if(s.length<3||Math.abs(Fo(s))<.25)return;const a=Ds(s,!0),f=r.map(Is).filter(l=>l.length>=3&&Math.abs(Fo(l))>.1).map(l=>Ds(l,!1));for(let l=0;l<a.length;l++){const m=a[l],p=a[(l+1)%a.length],u=p[0]-m[0],h=p[1]-m[1],c=Math.hypot(u,h);if(c<.1)continue;const d=h/c,w=-u/c,i=(m[0]+p[0])*.5+d*.06,g=(m[1]+p[1])*.5+w*.06;Rt(o,i,g,u/c,h/c,c+.16,.24,n-.06,n+.14)}if(f.length===0&&Bf(a)){const[l,m]=ya(a),p=n+.12,u=n+.72,h=a.map(([d,w])=>[xt(d,l,.34),xt(w,m,.34)]),c=a.map(([d,w])=>{const i=d-l,g=w-m,x=Math.hypot(i,g)||1;return[d+i/x*.14,w+g/x*.14]});for(let d=0;d<a.length;d++){const w=(d+1)%a.length;t.quad(Fe(c[w][0],p,c[w][1]),Fe(c[d][0],p,c[d][1]),Fe(h[d][0],u,h[d][1]),Fe(h[w][0],u,h[w][1]))}t.horizontal(h,u,!0)}else Uo(t,t,a,n+.02,n+.24,f)}function Kl(t,o,e,n,r,s,a,f,l,m,p,u=!0){const h=o(t.base.glass),c=o(t.base.timberDark),d=o(t.plaster);Rt(h,e+a*.02,n+f*.02,r,s,m,.04,l+.04,l+p-.04),Rt(c,e+a*.032,n+f*.032,r,s,m+.06,.05,l,l+.05),Rt(c,e+a*.032,n+f*.032,r,s,m+.06,.05,l+p-.05,l+p);for(const w of[-.5,0,.5])Rt(c,e+r*(w*m)+a*.035,n+s*(w*m)+f*.035,r,s,.045,.05,l+.04,l+p-.04);if(Rt(d,e+a*.055,n+f*.055,r,s,m+.14,.11,l-.05,l+.01),u){const w=m*.44;for(const i of[-1,1]){const g=i*(m*.5+w*.5+.03);Rt(c,e+r*g+a*.04,n+s*g+f*.04,r,s,w,.04,l+.02,l+p-.02)}}}function ga(t,o,e,n,r,s,a,f,l,m,p,u,h=.035){Rt(e(t),n+f*(h*.5),r+l*(h*.5),s,a,p+.05,h,m-u*.5-.025,m+u*.5+.025),Rt(e(o),n+f*(h+.012),r+l*(h+.012),s,a,p,.024,m-u*.5,m+u*.5)}function yo(t,o,e,n,r,s,a=r,f=s){const l=e[0]-o[0],m=e[1]-o[1],p=Math.hypot(l,m);if(p<.16)return;const u=s-.08,h=f-.08;if(u<=r+.05||h<=a+.05)return;const c=Math.min(.06,p*.15),d=l/p,w=m/p,i=[o[0]+d*c,o[1]+w*c],g=[e[0]-d*c,e[1]-w*c],x=Math.max(.02,n-.22);A0(t,i,g,x,r,u,a,h)}function Jl(t,o){const e=Is(t),n=Math.abs(Fo(e));if(e.length<3||n<1)return null;const r=Ds(e,!0),s=r.length,a=[];for(let l=0;l<s;l++){const m=r[(l-1+s)%s],p=r[l],u=r[(l+1)%s],h=p[0]-m[0],c=p[1]-m[1],d=Math.hypot(h,c),w=u[0]-p[0],i=u[1]-p[1],g=Math.hypot(w,i);if(d<1e-4||g<1e-4)return null;const x=-c/d,b=h/d,M=-i/g,S=w/g,z=x+M,v=b+S,y=Math.hypot(z,v);if(y<.001)a.push([p[0]+x*o,p[1]+b*o]);else{const P=z/y,A=v/y,_=P*x+A*b,T=wo(o/Math.max(.35,_),o*.5,o*2.4);a.push([p[0]+P*T,p[1]+A*T])}}if(Fo(a)<Math.max(.25,n*.2))return null;for(const l of a)if(!R0(l[0],l[1],r))return null;return a}function wa(t,o,e,n,r=.14){const s=n-.08;if(s<=e+.1)return;const a=Jl(o,r)??Jl(o,r*.65);if(a){Uo(t,t,a,e,s);return}const f=Ds(Is(o),!0);for(let l=0;l<f.length;l++){const m=f[l],p=f[(l+1)%f.length],u=p[0]-m[0],h=p[1]-m[1],c=Math.hypot(u,h);if(c<.6)continue;const d=-h/c,w=u/c,i=u/c,g=h/c,x=[m[0]+i*.2+d*r,m[1]+g*.2+w*r],b=[p[0]-i*.2+d*r,p[1]-g*.2+w*r];R0((x[0]+b[0])*.5,(x[1]+b[1])*.5,f)&&A0(t,x,b,.04,e,s)}}function Uf(t,o,e,n,r,s,a,f){const l=Math.hypot(n,r)||1,m=n/l,u=r/l,h=-m,c=a*.5,d=f*.5,w=Fe(o-u*c,s-d,e-h*c),i=Fe(o+u*c,s-d,e+h*c),g=Fe(o+u*c,s+d,e+h*c),x=Fe(o-u*c,s+d,e-h*c);t.quadUV(w,i,g,x,[0,0],[1,0],[1,1],[0,1])}function Un(t,o,e,n,r,s,a,f,l,m,p=.024,u,h=.025){const c=Math.hypot(s,a)||1,d=s/c,w=a/c,i=w,g=-d;if(u){const x=Math.max(.014,p-.004);Rt(o(u),n+d*(x*.5+.002),r+w*(x*.5+.002),i,g,l+h*2,x,f-m*.5-h,f+m*.5+h)}Uf(o(t.sign(e)),n+d*p,r+w*p,d,w,f,l,m)}function Of(t,o,e,n,r,s,a){const f=Math.hypot(r,s)||1,l=r/f,m=s/f,p=-m,u=l,h=o(t.base.ironBlack),c=o(t.base.timberDark),d=1.65;for(const w of[-.72,.72]){const i=e+p*w,g=n+u*w;Rt(h,i+l*.2,g+m*.2,p,u,.055,.06,a-.06,a+.44),Rt(h,i-l*.22,g-m*.22,p,u,.055,.06,a-.06,a+.44),Rt(h,i-l*.01,g-m*.01,p,u,.05,.48,a+.41,a+.46),Rt(h,i+l*.02,g+m*.02,p,u,.045,.42,a+.61,a+.65),Rt(h,i+l*.2,g+m*.2,p,u,.045,.045,a+.44,a+.63),Zt(h,Je(i-l*.22,a+.42,g-m*.22),Je(i-l*.31,a+.86,g-m*.31),.022,.018,6)}Rt(h,e,n,p,u,d-.16,.04,a+.38,a+.42);for(const w of[.18,.06,-.06,-.18])Rt(c,e+l*w,n+m*w,p,u,d,.085,a+.44,a+.475);for(const[w,i]of[[-.24,.56],[-.27,.69],[-.3,.82]])Rt(c,e+l*w,n+m*w,p,u,d,.045,a+i-.04,a+i+.04)}function Ql(t,o,e,n,r,s,a=1.36,f=1.02,l=1.32){const m=o(t.greyBin),p=o(t.base.ironBlack),u=o(t.base.steel),h=St(e,n),c=-s,d=r,w=.1;for(const x of[-a*.38,a*.38])for(const b of[-f*.36,f*.36]){const M=e+r*x+c*b,S=n+s*x+d*b;Rt(p,M,S,r,s,.18,.08,h-.01,h+w*2)}const i=h+w*1.8,g=h+l-.14;Rt(m,e,n,r,s,a,f,i,g,h),Rt(m,e,n,r,s,a+.08,f+.08,g-.08,g+.02,h);for(const x of[-a*.28,0,a*.28])Rt(m,e+r*x,n+s*x,r,s,.06,f+.05,i+.08,g-.08,h);Rt(p,e,n,r,s,a+.04,f+.04,g+.02,g+.12),Rt(p,e,n,r,s,a-.08,f-.14,g+.12,h+l);for(const x of[-1,1])Rt(u,e+r*(x*(a*.5+.05)),n+s*(x*(a*.5+.05)),r,s,.08,.08,g-.24,g-.16)}function Hf(t,o,e,n,r,s,a,f,l,m,p){const u=o(t.plaster),h=o(t.base.glass),c=o(t.base.timberDark),d=o(t.base.ironGreen),w=m*.5,i=l+p-w,g=10;for(let b=0;b<g;b++){const M=-w+m*b/g,S=-w+m*(b+1)/g,z=(M+S)*.5,v=Math.sqrt(Math.max(0,w*w-z*z)),y=S-M+.004;Rt(h,e+r*z+a*.02,n+s*z+f*.02,r,s,y,.04,l+.03,i+v);const P=w+.07,A=Math.sqrt(Math.max(0,P*P-z*z));Rt(u,e+r*z+a*.04,n+s*z+f*.04,r,s,y+.01,.06,i+v,i+A)}Rt(u,e+a*.06,n+f*.06,r,s,m+.2,.12,l-.07,l+.02);for(const b of[-1,1])Rt(c,e+r*(b*(w+.02))+a*.03,n+s*(b*(w+.02))+f*.03,r,s,.05,.05,l,i);const x=.065;for(const b of[-.72,-.36,0,.36,.72]){const M=b*w,S=i+Math.sqrt(Math.max(0,w*w-M*M))-.02;Zt(d,Je(e+r*M+a*x,l+.01,n+s*M+f*x),Je(e+r*M+a*x,S,n+s*M+f*x),.012,.012,6)}for(const b of[l+.35,i])Zt(d,Je(e-r*w+a*x,b,n-s*w+f*x),Je(e+r*w+a*x,b,n+s*w+f*x),.012,.012,6)}function Ca(t,o,e,n,r,s,a,f,l,m,p,u=.22){const h=o(t.plaster),c=o(t.base.glass),d=o(t.base.ironBlack),w=o(t.base.timberDark),i=m*.5,g=Math.min(i,p*u),x=l+p-g,b=10;for(let M=0;M<b;M++){const S=-i+m*M/b,z=-i+m*(M+1)/b,v=(S+z)*.5,y=z-S+.004,P=v/i,A=x+g*Math.sqrt(Math.max(0,1-P*P));Rt(d,e+r*v+a*.018,n+s*v+f*.018,r,s,y,.036,l+.02,A),Rt(c,e+r*v+a*.032,n+s*v+f*.032,r,s,y,.022,l+.05,A-.03);const _=i+.08,T=v/_,I=x+(g+.08)*Math.sqrt(Math.max(0,1-T*T));Rt(h,e+r*v+a*.048,n+s*v+f*.048,r,s,y+.012,.08,A,I)}for(const M of[-1,1])Rt(h,e+r*(M*(i+.045))+a*.042,n+s*(M*(i+.045))+f*.042,r,s,.09,.075,l,x+.02),Rt(w,e+r*(M*(i-.02))+a*.038,n+s*(M*(i-.02))+f*.038,r,s,.036,.035,l+.03,x);Rt(w,e+a*.04,n+f*.04,r,s,.036,.035,l+.03,l+p-.04),Rt(h,e+a*.06,n+f*.06,r,s,m+.2,.12,l-.055,l+.015),Rt(d,e+a*.04,n+f*.04,r,s,m+.14,.04,l-.075,l-.055)}function Yf(t,o){const e=W2(),n=o(t.plaster),r=o(t.base.soil),[s,a]=e.s,f=e.wall*.5,l=e.o[0]-f,m=e.o[1]+f,p=(l+m)*.5,u=(h,c,d,w,i)=>{const g=S0(h[0],h[1]),x=S0(c[0],c[1]),b=St(g[0],g[1]),M=St(x[0],x[1]);A0(d,g,x,w,b-.3,b+i,M-.3,M+i)};u([s,l],[a,l],n,e.wall,e.height),u([s,m],[a,m],n,e.wall,e.height),u([s+f,l-f],[s+f,m+f],n,e.wall,e.height),u([a-f,l-f],[a-f,m+f],n,e.wall,e.height),u([s+f,p],[a-f,p],r,Math.abs(l-m)-e.wall,e.height-.06)}function Xf(t,o,e){const n=o(t.base.ironBlack),r=o(t.base.steel),[s,a]=Oo.wall.points,f=us(Oo.wall.top),l=.26,m=Math.max(1,Math.round(g1/12)),p=(a[0]-s[0])/g1,u=(a[1]-s[1])/g1,h=Array.from({length:m+1},(S,z)=>{const v=z/m,y=xt(s[0],a[0],v),P=xt(s[1],a[1],v),A=l*.5;return{u:v*g1,g:St(y,P),left:[y+u*A,P-p*A],right:[y-u*A,P+p*A]}}),c=(S,z,v,y,P,A)=>e.quadUV(Fe(S[0],z-.3,S[1]),Fe(y[0],P-.3,y[1]),Fe(y[0],f,y[1]),Fe(S[0],f,S[1]),[v,-.3],[A,-.3],[A,f-P],[v,f-z]);for(let S=0;S<m;S++){const z=h[S],v=h[S+1];c(v.left,v.g,v.u,z.left,z.g,z.u),c(z.right,z.g,z.u,v.right,v.g,v.u)}const d=h[0],w=h[m];c(d.left,d.g,0,d.right,d.g,l),c(w.right,w.g,0,w.left,w.g,l),F0(e,s,a,l+.08,f,f,.09);const i=Math.min(...h.map(S=>S.g))-.3;yo(o(t.plaster),s,a,l,i,f);const g=as.ax,x=as.az,b=-as.cx,M=-as.cz;for(const S of[-2.5,-3.25,-4,-4.75,-5.5]){const[z,v]=so(S,l*.5),P=St(z,v)+.16,A=.24;Rt(e,z+b*.01,v+M*.01,g,x,A+.07,.03,P-.035,P+A+.035),Rt(n,z+b*.022,v+M*.022,g,x,A,.024,P,P+A);for(const _ of[.33,.67])Rt(r,z+b*.034,v+M*.034,g,x,A-.02,.014,P+A*_-.01,P+A*_+.01)}}function Zf(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=Oo.gatehouse.ring,[a,f]=ya(s),l=St(a,f),m=Cs(s),p=l+Oo.gatehouse.height;Uo(e,e,s,m-.3,p,[],l),wa(n,s,m-.3,p,.14);const u=Ds(Is(s),!0);for(let h=0;h<u.length;h++){const c=u[h],d=u[(h+1)%u.length],w=d[0]-c[0],i=d[1]-c[1],g=Math.hypot(w,i),x=i/g,b=-w/g;Rt(r,(c[0]+d[0])*.5+x*.05,(c[1]+d[1])*.5+b*.05,w/g,i/g,g+.16,.16,p-.14,p-.03),F0(e,c,d,.3,p,p,.1)}for(const h of hs.windows){const c=s[h.face[0]],d=s[h.face[1]],w=d[0]-c[0],i=d[1]-c[1],g=Math.hypot(w,i),x=w/g,b=i/g;let M=i/g,S=-w/g;const z=xt(c[0],d[0],h.along),v=xt(c[1],d[1],h.along);(z-a)*M+(v-f)*S<0&&(M=-M,S=-S),Hf(t,o,z,v,x,b,M,S,l+h.sill,h.width,h.height)}{const h=hs.plaque,c=s[h.face[0]],d=s[h.face[1]],w=d[0]-c[0],i=d[1]-c[1],g=Math.hypot(w,i),x=w/g,b=i/g;let M=i/g,S=-w/g;const z=xt(c[0],d[0],h.along),v=xt(c[1],d[1],h.along);(z-a)*M+(v-f)*S<0&&(M=-M,S=-S),ga(t.base.ceramicWhite,t.base.ceramicBlue,o,z,v,x,b,M,S,l+h.y,h.width,h.height)}for(const h of hs.wings){const c=h.from,d=h.to,w=St(c[0],c[1]),i=St(d[0],d[1]);A0(e,c,d,h.thickness,w-.3,w+h.heights[0],i-.3,i+h.heights[1],Math.min(w,i)),F0(e,c,d,h.thickness+.06,w+h.heights[0],i+h.heights[1],.07),yo(n,c,d,h.thickness,w-.3,w+h.heights[0],i-.3,i+h.heights[1])}{const[h,c]=hs.plinth.at,[d,w]=hs.plinth.face,i=Math.hypot(d,w)||1,g=d/i,x=w/i,b=-x,M=g,S=St(h,c),z=hs.plinth.width,v=hs.plinth.height,y=hs.plinth.depth;Rt(e,h,c,b,M,z,y,S-.3,S+v,S),Rt(n,h,c,b,M,z-.16,y-.16,S-.3,S+v-.06,S),Rt(e,h,c,b,M,z+.08,y+.08,S+v,S+v+.06,S),Un(t,o,"picasso",h+g*(y*.5),c+x*(y*.5),g,x,S+v-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const h=hs.pillar,[c,d]=[-111.8,-64.1],[w,i]=h.face,g=Math.hypot(w,i)||1,x=w/g,b=i/g,M=-b,S=x,z=St(c,d)+.22,v=.38,y=1.55;Rt(n,c,d,M,S,v,v,z-.5,z+y,z),Rt(n,c,d,M,S,v+.07,v+.07,z+y,z+y+.055,z);const P=c+x*(v*.5),A=d+b*(v*.5);ga(t.base.ironBlack,t.base.ceramicWhite,o,P,A,M,S,x,b,z+y*.68,v*.72,.22,.018),ga(t.base.ceramicWhite,t.disabledBlue,o,P,A,M,S,x,b,z+y*.48,v*.66,.13,.018)}{const h=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let T=0;T+1<h.length;T++){const I=h[T],G=h[T+1],E=St(I[0],I[1]),j=St(G[0],G[1]),L=E+2.05,D=j+2.05;A0(e,I,G,.26,E-.35,L,j-.35,D,Math.min(E,j)),F0(e,I,G,.32,L,D,.07),yo(n,I,G,.26,E-.35,L,j-.35,D)}const c=hs.juanGrisMouth,[d,w]=c.plaque.face,i=-w,g=d,[x,b]=c.plaque.at,M=St(x,b);Un(t,o,"juangris",x+d*.13,b+w*.13,d,w,M+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[S,z]=c.planter.at,v=St(S,z);Rt(e,S,z,i,g,c.planter.width,c.planter.depth,v-.25,v+c.planter.height,v),Rt(o(t.base.soil),S,z,i,g,c.planter.width-.14,c.planter.depth-.14,v+c.planter.height-.04,v+c.planter.height+.02);const[y,P]=c.cctv.at,A=St(y,P),_=o(t.base.steel);Zt(_,Je(y,A-.2,P),Je(y,A+c.cctv.poleHeight+.6,P),.025,.022,8),Rt(o(t.base.painted),y+d*.1,P+w*.1,i,g,.14,.16,A+c.cctv.poleHeight+.48,A+c.cctv.poleHeight+.6)}{const h=o(t.base.ironBlack),c=o(t.base.glass),d=[-108.34,-73.47],w=.918,i=-.397,g=-.397,x=-.918,b=-g,M=-x,S=($,K)=>[d[0]+w*$+g*K,d[1]+i*$+x*K],z=S(4,4.4),v=S(30.5,4.4),y=St(z[0],z[1]),P=St(v[0],v[1]);A0(e,z,v,.26,y-.7,y+1.25,P-.7,P+1.25,Math.min(y,P)),F0(e,z,v,.32,y+1.25,P+1.25,.06),yo(n,z,v,.26,y-.7,y+1.25,P-.7,P+1.25);const A=S(17.5,11.05),_=St(A[0],A[1]),T=24,I=8.5,G=7.4;Rt(e,A[0],A[1],w,i,T,I,_-1,_+G,_),Rt(n,A[0],A[1],w,i,T-.32,I-.32,_-1,_+G-.1,_);const E=S(17.5-T*.5,6.8),j=S(17.5+T*.5,6.8),L=S(17.5-T*.5,15.3),D=S(17.5+T*.5,15.3),q=_+G+.42;for(const[$,K]of[[E,j],[j,D],[D,L],[L,E]])A0(e,$,K,.3,_+G-.05,q),F0(e,$,K,.38,q,q,.07);const C=S(25.2,11.4),N=G+1.35;Rt(e,C[0],C[1],w,i,7.2,7.6,_+G-.2,_+N,_),Rt(e,C[0],C[1],w,i,7.46,7.86,_+N,_+N+.08,_);const F=S(22.6,6.8),U=St(F[0],F[1]);Rt(h,F[0]+b*.03,F[1]+M*.03,w,i,2.35,.08,U-.05,U+2.55),Rt(e,F[0]+b*.08,F[1]+M*.08,w,i,2.65,.14,U+2.55,U+2.75),Rt(h,F[0]+b*.03,F[1]+M*.03,w,i,1.85,.08,U+3.45,U+5.75),Rt(c,F[0]+b*.05,F[1]+M*.05,w,i,1.68,.04,U+3.5,U+5.68),Rt(e,F[0]+b*.34,F[1]+M*.34,w,i,2.25,.68,U+3.28,U+3.45);const B=[F[0]-w*1.05+b*.62,F[1]-i*1.05+M*.62],V=[F[0]+w*1.05+b*.62,F[1]+i*1.05+M*.62];Zt(h,Je(B[0],U+4.42,B[1]),Je(V[0],U+4.42,V[1]),.022,.022,6);for(let $=0;$<=6;$++){const K=$/6,ot=xt(B[0],V[0],K),yt=xt(B[1],V[1],K);Zt(h,Je(ot,U+3.45,yt),Je(ot,U+4.42,yt),.012,.012,5)}for(const $ of[10.5,16.5]){const K=S($,6.8);Ca(t,o,K[0],K[1],w,i,b,M,_+4.15,1.25,1.35,.16)}}}function Kf(t,o,e){const n=o(t.plaster),r=o(t.binDado),s=o(t.concrete),a=o(t.base.timberGreen),f=o(t.base.ironGreen),l=o(t.base.ironBlack),m=o(t.base.steel),p=o(t.base.lifeRing),u=o(t.base.glass),h=o(t.base.painted),c=go.binYard,d=c.front[0],w=c.front[1],i=c.northEnd[1],g=c.southEnd[1],x=c.roadFace[0],b=c.roadFace[1],M=St((d[0]+w[0])*.5,(d[1]+w[1])*.5),S=M+2.65,z=c.thickness;Uo(s,s,[d,w,i,x,b],M-.3,M+.02,[],M);{const[P,A]=so(-11,-1.6),[_,T]=so(-3,-1.6);A0(l,[P,A],[_,T],.12,M-.02,M+.03)}const y=(P,A,_)=>{const T=Math.hypot(A[0]-P[0],A[1]-P[1])||1;return[P[0]+(A[0]-P[0])*_/T,P[1]+(A[1]-P[1])*_/T]};{const P=Math.hypot(w[0]-d[0],w[1]-d[1]),A=(w[0]-d[0])/P,_=(w[1]-d[1])/P,T=_,I=-A,G=c.doorway.at-c.doorway.width*.5,E=c.doorway.at+c.doorway.width*.5,j=M+c.doorway.height,L=y(d,w,G),D=y(d,w,E);A0(e,d,L,z,M-.3,S,M-.3,S,M,e,r),A0(e,D,w,z,M-.3,S,M-.3,S,M,e,r),A0(e,L,D,z,j,S,j,S,M,e,r),F0(e,d,w,z+.06,S,S,.07),yo(n,d,L,z,M-.3,S),yo(n,D,w,z,M-.3,S),yo(n,L,D,z,j,S);const q=y(d,w,c.doorway.at);Rt(l,q[0],q[1],A,_,c.doorway.width,.08,M-.05,j);for(const N of[-1,1]){const F=N*(c.doorway.width*.25);Rt(a,q[0]+A*F+T*.03,q[1]+_*F+I*.03,A,_,c.doorway.width*.48,.05,M+.02,j-.02),Rt(m,q[0]+A*(N*.08)+T*.065,q[1]+_*(N*.08)+I*.065,A,_,.025,.035,M+.95,M+1.15)}const C=(N,F)=>{const[U,B]=y(d,w,N);return[U+T*(z*.5),B+I*(z*.5),M+F]};{const[N,F,U]=C(5.5,1.93);Un(t,o,"rubbish",N,F,T,I,U,.72,.92,.026,t.base.steel,.018)}{const[N,F,U]=C(7.6,1.69);Un(t,o,"moto-p",N,F,T,I,U,.54,.54,.022,t.base.ceramicWhite,.008)}{const[N,F,U]=C(8.9,1.28);Rt(p,N+T*.09,F+I*.09,A,_,.37,.18,U-.38,U+.38),Rt(u,N+T*.185,F+I*.185,A,_,.16,.02,U+.04,U+.24);const[B,V,$]=C(8.95,2.06);Un(t,o,"extintor",B,V,T,I,$,.26,.34,.022,t.base.ceramicWhite,.008)}for(const N of[6.3,7.35,8.4]){const[F,U]=y(d,w,N),B=St(F,U),V=.76,$=.16,K=F+T*(z*.5),ot=U+I*(z*.5);Rt(l,K+T*.009,ot+I*.009,A,_,V,.02,B+.005,B+$),Rt(e,K+T*.02,ot+I*.02,A,_,V+.16,.032,B+$,B+$+.04);for(const yt of[-1,1])Rt(e,K+A*(yt*(V*.5+.045))+T*.02,ot+_*(yt*(V*.5+.045))+I*.02,A,_,.09,.032,B-.02,B+$+.04)}{const[N,F,U]=C(3.24,1.97);Rt(h,N+T*.06,F+I*.06,A,_,.3,.12,U-.23,U+.23),Rt(p,N+T*.115,F+I*.115,A,_,.2,.02,U-.15,U+.15)}{const[N,F]=y(d,w,9.1);Rt(e,N+T*(z*.5+.25),F+I*(z*.5+.25),A,_,1,.5,M-.25,M+.45,M),Rt(o(t.base.soil),N+T*(z*.5+.25),F+I*(z*.5+.25),A,_,.86,.36,M+.41,M+.46)}}{const P=Math.min(St(w[0],w[1]),St(i[0],i[1]));A0(e,w,i,z,P-.3,S,P-.3,S,M,e,r),F0(e,w,i,z+.06,S,S,.07),yo(n,w,i,z,P-.3,S)}{const P=St(d[0],d[1]),A=St(g[0],g[1]);A0(e,d,g,z,P-.3,S,A-.3,S,M,r,e),F0(e,d,g,z+.06,S,S,.07),yo(n,d,g,z,P-.3,S,A-.3,S)}{const P=x[0]-i[0],A=x[1]-i[1],_=Math.hypot(P,A),T=P/_,I=A/_,G=-I,E=T,j=[i[0]+G*.16,i[1]+E*.16],L=[x[0]+G*.16,x[1]+E*.16];A0(r,j,L,.06,M-.05,Math.min(S,us(Oo.wall.top)),M-.05,Math.min(S,us(Oo.wall.top)),M,r,r);const[D,q]=so(-.75,-.2);ga(t.base.ironBlack,t.base.ceramicWhite,o,D,q,T,I,G,E,M+1.45,.7,.68)}{const P=Math.hypot(b[0]-x[0],b[1]-x[1]),A=(b[0]-x[0])/P,_=(b[1]-x[1])/P,T=_,I=-A,G=Math.min(St(x[0],x[1]),St(b[0],b[1])),E=c.streetDoor,j=Math.max(.02,E.at-E.width*.5),L=Math.min(P-.02,E.at+E.width*.5),D=y(x,b,j),q=y(x,b,L),C=G+E.height;j>.05&&(A0(e,x,D,z,G-.3,S,G-.3,S,M,e,r),yo(n,x,D,z,G-.3,S)),P-L>.05&&(A0(e,q,b,z,G-.3,S,G-.3,S,M,e,r),yo(n,q,b,z,G-.3,S)),A0(e,D,q,z,C,S,C,S,M,e,r),F0(e,x,b,z+.06,S,S,.07),yo(n,D,q,z,C,S);const N=y(x,b,E.at);Rt(l,N[0],N[1],A,_,E.width,.08,G-.05,C),Rt(a,N[0]+T*(z*.5+.04),N[1]+I*(z*.5+.04),A,_,E.width+.1,.06,G+.02,C+.02);for(let V=-3;V<=3;V++){const $=V*(E.width/7);Rt(f,N[0]+A*$+T*(z*.5+.075),N[1]+_*$+I*(z*.5+.075),A,_,.03,.018,G+.04,C)}const F=[x[0]-A*1.65+T*(z*.5+.09),x[1]-_*1.65+I*(z*.5+.09)],U=[b[0]-A*.35+T*(z*.5+.09),b[1]-_*.35+I*(z*.5+.09)];A0(l,F,U,.14,C+.02,C+.14);for(const V of[-.52,.52])Rt(m,N[0]+A*V+T*(z*.5+.08),N[1]+_*V+I*(z*.5+.08),A,_,.09,.08,C-.04,C+.09);const B=y(x,b,1.9);Rt(h,B[0]+T*(z*.5+.04),B[1]+I*(z*.5+.04),A,_,.14,.08,G+1.15,G+1.38),Rt(l,B[0]+T*(z*.5+.07),B[1]+I*(z*.5+.07),A,_,.16,.14,G+2.38,G+2.52)}{const P=d,A=[-41.6,30.35],_=St(P[0],P[1]),T=St(A[0],A[1]),I=2.05,G=1.55;A0(e,P,A,.24,_-.3,_+I,T-.3,T+G,Math.min(_,T)),F0(e,P,A,.3,_+I,T+G,.07),yo(n,P,A,.24,_-.3,_+I,T-.3,T+G);const E=A[0]-P[0],j=A[1]-P[1],L=Math.hypot(E,j),D=E/L,q=j/L,C=-q,N=D,F=o(t.base.pot),U=o(t.base.soil),B=o(t.leaf);B.seed=.65;for(let V=0;V<5;V++){const $=.14+V*.18,K=xt(P[0],A[0],$)+C*.2,ot=xt(P[1],A[1],$)+N*.2,ft=St(K,ot)+1.05+V%2*.26;Rt(F,K,ot,D,q,.2,.16,ft-.16,ft-.04),Rt(F,K,ot,D,q,.26,.2,ft-.04,ft+.06),Rt(U,K,ot,D,q,.21,.15,ft+.04,ft+.08),Rt(B,K+C*.02,ot+N*.02,D,q,.24,.18,ft+.07,ft+.24)}}}function Jf(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.maroonMetal),a=o(t.base.ironBlack),f=o(t.base.ironGreen),l=o(t.greyBin),m=o(t.base.steel),p=o(t.base.timberDark),u=o(t.base.timberBench),h=o(t.base.painted),c=go.recess.points,d=us(go.recess.top);for(let w=0;w+1<c.length;w++){const i=c[w],g=c[w+1],x=St(i[0],i[1]),b=St(g[0],g[1]);A0(e,i,g,go.recess.thickness,x-.3,d,b-.3,d,Math.min(x,b)),F0(e,i,g,go.recess.thickness+.06,d,d,.07)}{const w=c[0],i=c[1],g=i[0]-w[0],x=i[1]-w[1],b=Math.hypot(g,x),M=g/b,S=x/b,z=S,v=-M,y=[w[0]+M*.65+z*.34,w[1]+S*.65+v*.34],P=[i[0]-M*.75+z*.34,i[1]-S*.75+v*.34],A=St(y[0],y[1])+.12,_=St(P[0],P[1])+.12,T=.44;A0(e,y,P,.42,A-.3,A+T,_-.3,_+T,Math.min(A,_)),F0(e,y,P,.5,A+T,_+T,.07),yo(n,y,P,.42,A-.3,A+T,_-.3,_+T);for(const I of[.16,.22]){const G=w[0]+M*.155+z*I,E=w[1]+S*.155+v*I;Zt(h,Je(G,A-.1,E),Je(G,d-.04,E),.02,.02,8)}}{const w=go.buildings[0],i=w.ring,g=us(w.top),x=Cs(i),[b,M]=ya(i),S=St(b,M)+.12;Uo(n,n,i,x-.3,g,[],S);const z=Ds(Is(i),!0),v=z.map(([$,K])=>{const ot=$-b,yt=K-M,ft=Math.hypot(ot,yt)||1;return[$+ot/ft*.18,K+yt/ft*.18]}),y=z.map(([$,K])=>[xt($,b,.32),xt(K,M,.32)]);Uo(r,r,v,g-.06,g+.05);for(let $=0;$<v.length;$++){const K=($+1)%v.length;r.quad(Fe(v[K][0],g+.05,v[K][1]),Fe(v[$][0],g+.05,v[$][1]),Fe(y[$][0],g+.24,y[$][1]),Fe(y[K][0],g+.24,y[K][1]))}r.horizontal(y,g+.24,!0);const P=i[3],A=i[2],_=A[0]-P[0],T=A[1]-P[1],I=Math.hypot(_,T),G=_/I,E=T/I,j=E,L=-G,D=Math.min(St(P[0],P[1]),St(A[0],A[1]))+.12,q=($,K,ot,yt)=>{const ft=P[0]+G*$,Tt=P[1]+E*$,Yt=Math.min(D+ot,g-.16);Rt(a,ft+j*.02,Tt+L*.02,G,E,K+.08,.05,D,Yt+.04,D),Rt(s,ft+j*.036,Tt+L*.036,G,E,K,.04,D+.02,Yt,D),yt&&Rt(a,ft+j*.058,Tt+L*.058,G,E,.03,.02,D+.02,Yt),ga(t.base.ironBlack,t.yellowBin,o,ft+G*(K*.26)+j*.055,Tt+E*(K*.26)+L*.055,G,E,j,L,(D+Yt)*.56,.18,.22,.018)};q(1.42,1.78,2.04,!0),q(3.38,.94,1.88,!1);const C=i[0],N=i[1],F=1.15,U=8,B=[.06,.35,.65,.94],V=[];for(const $ of B){const K=[xt(P[0],A[0],$),xt(P[1],A[1],$)],ot=[xt(C[0],N[0],$),xt(C[1],N[1],$)],yt=[];for(let ft=0;ft<=U;ft++){const Tt=ft/U,Yt=g+.1+Math.sin(Tt*Math.PI)*F;yt.push(Je(xt(K[0],ot[0],Tt),Yt,xt(K[1],ot[1],Tt)))}V.push(yt);for(let ft=0;ft<U;ft++)Zt(f,yt[ft],yt[ft+1],.018,.018,6)}for(let $=1;$<U;$++)for(let K=0;K+1<V.length;K++)Zt(f,V[K][$],V[K+1][$],.01,.01,5)}{const[w,i]=go.serviceGate.points,g=Math.min(St(w[0],w[1]),St(i[0],i[1]))+.12,x=g+go.serviceGate.height,b=i[0]-w[0],M=i[1]-w[1],S=Math.hypot(b,M),z=b/S,v=M/S,y=v,P=-z,A=(w[0]+i[0])*.5,_=(w[1]+i[1])*.5;Rt(l,A,_,z,v,S,.08,g-.2,x),Rt(a,A+y*.045,_+P*.045,z,v,.035,.025,g,x),Rt(m,A+y*.045,_+P*.045,z,v,S+.06,.03,x-.05,x+.02)}{const w=go.buildings[1],i=w.ring,g=us(w.top),x=Cs(i),[b,M]=ya(i),S=St(b,M)+.12;Uo(n,n,i,x-.3,g,[],S);const z=Ds(Is(i),!0);for(let D=0;D<z.length;D++)F0(n,z[D],z[(D+1)%z.length],.24,g,g,.06);const v=i[3],y=i[2],P=y[0]-v[0],A=y[1]-v[1],_=Math.hypot(P,A),T=P/_,I=A/_,G=I,E=-T,j=(v[0]+y[0])*.5,L=(v[1]+y[1])*.5;Rt(a,j+G*.02,L+E*.02,T,I,.86,.04,S+.4,g-.25),Rt(l,j+G*.036,L+E*.036,T,I,.78,.03,S+.44,g-.29)}{const[w,i]=go.slattedGate.points,g=St(w[0],w[1]),x=St(i[0],i[1]),b=go.slattedGate.height,M=i[0]-w[0],S=i[1]-w[1],z=Math.hypot(M,S),v=M/z,y=S/z,P=y,A=-v;A0(p,w,i,.08,g-.3,g+b,x-.3,x+b);const _=4;for(let I=0;I<=_;I++){const G=I/_,E=xt(w[0],i[0],G),j=xt(w[1],i[1],G),L=xt(g,x,G);Rt(a,E,j,v,y,.09,.14,L-.3,L+b+.04)}const T=15;for(let I=0;I<T;I++){const G=.12+I/T*(b-.2),E=[w[0]+P*.055,w[1]+A*.055],j=[i[0]+P*.055,i[1]+A*.055];A0(u,E,j,.03,g+G,g+G+.09,x+G,x+G+.09)}}}function Qf(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.sandstone),f=o(t.concrete),l=o(t.base.ironBlack),m=o(t.base.ironGreen),p=o(t.base.steel),u=o(t.base.glass),h=o(t.base.timberDark),c=o(t.breezeBlock),d=$i.buildings,w=S=>d.find(z=>z.id===S),i=go.hotelWing.ring,g=us(go.hotelWing.top),x=Cs(i);Uo(e,r,i,x-.35,g,[],x),wa(n,i,x-.35,g,.14);{const S=i[2],z=i[1],v=z[0]-S[0],y=z[1]-S[1],P=Math.hypot(v,y),A=v/P,_=y/P,T=-_,I=A;Rt(s,(S[0]+z[0])*.5+T*.08,(S[1]+z[1])*.5+I*.08,A,_,P+.2,.24,g-.14,g+.08);{const L=[S[0]+A*6+T*.14,S[1]+_*6+I*.14],D=[S[0]+A*27+T*.14,S[1]+_*27+I*.14],q=St(L[0],L[1]),C=St(D[0],D[1]);A0(a,L,D,.26,q-.3,q+.72,C-.3,C+.72,Math.min(q,C)),F0(f,L,D,.32,q+.72,C+.72,.05)}const G=Ec.features.find(L=>L.id==="picasso-stone-plinth");if(G){const[L,D]=G.points,q=St(L[0],L[1]),C=St(D[0],D[1]);A0(a,L,D,.24,q-.3,q+G.height,C-.3,C+G.height,Math.min(q,C)),F0(f,L,D,.3,q+G.height,C+G.height,.05)}{const L=Ec.ramp.ring,D=Cs(L),q=D+Ec.ramp.rise,C=L[0],N=L[1],F=L[3],U=4;for(let $=0;$<U;$++){const K=$/U,ot=($+1)/U,yt=xt(D+.16,q,ot),ft=[xt(C[0],N[0],K),xt(C[1],N[1],K)],Tt=[xt(C[0],N[0],ot),xt(C[1],N[1],ot)],Yt=[xt(F[0],L[2][0],ot),xt(F[1],L[2][1],ot)],Xt=[xt(F[0],L[2][0],K),xt(F[1],L[2][1],K)];No(f,[Fe(ft[0],yt,ft[1]),Fe(Xt[0],yt,Xt[1]),Fe(Yt[0],yt,Yt[1]),Fe(Tt[0],yt,Tt[1])],0,D-.25)}const B=Je(C[0],D+.96,C[1]),V=Je(N[0],q+.96,N[1]);Zt(l,B,V,.02,.02,8),Zt(l,Je(C[0],D+.52,C[1]),Je(N[0],q+.52,N[1]),.014,.014,6);for(let $=0;$<=3;$++){const K=$/3,ot=xt(C[0],N[0],K),yt=xt(C[1],N[1],K),ft=xt(D,q,K);Zt(l,Je(ot,ft-.1,yt),Je(ot,ft+.96,yt),.018,.018,6)}}const E=I,j=-T;for(const L of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const D=S[0]+A*L,q=S[1]+_*L,C=g-1.06,N=1.65,F=1.1,U=N*.5,B=F*.5;Rt(e,D+T*.032,q+I*.032,A,_,N+.14,.06,C+B,C+B+.055),Rt(e,D+T*.032,q+I*.032,A,_,N+.14,.06,C-B-.055,C-B);for(const K of[-1,1])Rt(e,D+A*(K*(U+.035))+T*.032,q+_*(K*(U+.035))+I*.032,A,_,.07,.06,C-B,C+B);const V=D+T*.024,$=q+I*.024;c.quadUV(Fe(V-E*U,C-B,$-j*U),Fe(V+E*U,C-B,$+j*U),Fe(V+E*U,C+B,$+j*U),Fe(V-E*U,C+B,$-j*U),[0,0],[N,0],[N,F],[0,F])}{const q=St(-18.6,36.2),C=5.25;Rt(f,-18.6,36.2,A,_,.34,.34,q-.2,q+.18),Zt(m,Je(-18.6,q+.14,36.2),Je(-18.6,q+1.4,36.2),.07,.056,8),Zt(p,Je(-18.6,q+1.38,36.2),Je(-18.6,q+C,36.2),.054,.038,8);const N=Je(-18.6+T*.85,q+C+.24,36.2+I*.85);Zt(p,Je(-18.6,q+C-.06,36.2),N,.024,.018,6),Rt(l,N.x+T*.14,N.z+I*.14,A,_,.22,.36,N.y-.04,N.y+.06),Rt(o(t.base.ceramicWhite),N.x+T*.14,N.z+I*.14,A,_,.16,.26,N.y-.06,N.y-.035)}}const b=w("6465301UF1366N_part2");if(b){const S=b.ring,z=Cs(S),v=us(3.15);Uo(e,e,S,z-.35,v,[],z),wa(n,S,z-.35,v,.14);const y=Ds(Is(S),!0),[P,A]=ya(y),_=y.map(([G,E])=>{const j=G-P,L=E-A,D=Math.hypot(j,L)||1;return[G+j/D*.34,E+L/D*.34]});Uo(e,f,_,v-.18,v+.06);const T=S[7],I=S[0];Zt(p,Je(T[0],v+.95,T[1]),Je(I[0],v+.95,I[1]),.02,.02,6);for(let G=0;G<=5;G++){const E=G/5,j=xt(T[0],I[0],E),L=xt(T[1],I[1],E);Zt(p,Je(j,v,L),Je(j,v+.95,L),.016,.016,6)}if(y.length>=4){const G=y[2],E=y[3],j=E[0]-G[0],L=E[1]-G[1],D=Math.hypot(j,L)||1,q=j/D,C=L/D,N=L/D,F=-j/D;{const U=xt(G[0],E[0],.35),B=xt(G[1],E[1],.35),V=St(U,B),$=1.56,K=2.08;Rt(l,U+N*.018,B+F*.018,q,C,$+.08,.036,V-.05,V+K+.04),Rt(p,U+N*.032,B+F*.032,q,C,$,.032,V+.01,V+K-.01);const ot=11;for(let yt=0;yt<ot;yt++){const ft=xt(-$*.46,$*.46,yt/(ot-1));Rt(yt%2===0?o(t.base.painted):p,U+q*ft+N*.052,B+C*ft+F*.052,q,C,.045,.016,V+.03,V+K-.03)}Rt(l,U+N*.058,B+F*.058,q,C,.024,.016,V+.02,V+K-.02),Rt(l,U+q*.08+N*.068,B+C*.08+F*.068,q,C,.035,.03,V+.96,V+1.12)}{const U=xt(G[0],E[0],.78),B=xt(G[1],E[1],.78),V=St(U,B),$=.72,K=.86,ot=V+.52;Rt(l,U+N*.018,B+F*.018,q,C,$+.05,.034,ot-.025,ot+K+.025);for(let yt=0;yt<9;yt++){const ft=xt(ot+.05,ot+K-.05,yt/8);Rt(p,U+N*.038,B+F*.038,q,C,$-.02,.022,ft-.018,ft+.018)}}}{const G=as.ax,E=as.az;Ql(t,o,-10.1,49.2,G,E,1.38,1.04,1.34),Ql(t,o,-9.1,50.6,G,E,1.38,1.04,1.34)}}const M=w("6465301UF1366N_part4");if(M){const S=M.ring,z=Cs(S),v=us(12.8);Uo(e,f,S,z-.4,v,[],z),wa(n,S,z-.4,v,.16);const y=Ds(Is(S),!0);for(let j=0;j<y.length;j++){const L=y[j],D=y[(j+1)%y.length];A0(e,L,D,.32,v-.05,v+.55),F0(s,L,D,.4,v+.55,v+.55,.08)}const P=(j,L,D,q,C,N)=>{const F=L[0]-j[0],U=L[1]-j[1],B=Math.hypot(F,U),V=F/B,$=U/B,K=[us(4.1),us(6.95),us(9.8)],ot=(B-1.6)/C;for(const Tt of K){const Yt=(j[0]+L[0])*.5+D*(N*.5),Xt=(j[1]+L[1])*.5+q*(N*.5);Rt(e,Yt,Xt,V,$,B-.25,N,Tt-.24,Tt),Rt(f,Yt,Xt,V,$,B-.4,N-.08,Tt-.27,Tt-.235);const ze=Tt+.09,Et=Tt+1.04,ue=j[0]+V*.3+D*(N-.06),ye=j[1]+$*.3+q*(N-.06),ae=L[0]-V*.3+D*(N-.06),Bt=L[1]-$*.3+q*(N-.06);Zt(p,Je(ue,Et,ye),Je(ae,Et,Bt),.024,.024,6),Zt(p,Je(ue,ze,ye),Je(ae,ze,Bt),.016,.016,6);const Se=Math.floor((B-.6)/.28);for(let ne=0;ne<=Se;ne++){const Ht=ne/Se,me=xt(ue,ae,Ht),Te=xt(ye,Bt,Ht),ie=ne%12===0?.02:.01;Zt(p,Je(me,Tt,Te),Je(me,Et,Te),ie,ie,4)}for(let ne=0;ne<=C;ne++){const Ht=.8+ne*ot,me=j[0]+V*Ht+D*(N*.48),Te=j[1]+$*Ht+q*(N*.48);if(Rt(e,me,Te,V,$,.2,N*.94,Tt,Tt+2.68),Rt(n,me,Te,V,$,.05,N*.75,Tt+.06,Tt+2.55),ne<C){const ie=.8+(ne+.5)*ot,$t=j[0]+V*ie,re=j[1]+$*ie,tt=ot*.74;Rt(f,$t+D*.018,re+q*.018,V,$,ot-.22,.035,Tt,Tt+2.64),Rt(l,$t+D*.032,re+q*.032,V,$,tt+.04,.04,Tt+.01,Tt+2.24),Rt(u,$t+D*.056,re+q*.056,V,$,tt-.04,.025,Tt+.04,Tt+2.19),Rt(h,$t+D*.072,re+q*.072,V,$,tt+.06,.055,Tt+2.18,Tt+2.25),Rt(h,$t+D*.072,re+q*.072,V,$,tt+.06,.055,Tt,Tt+.05);for(const bt of[-.5,-.16,.16,.5])Rt(h,$t+V*(bt*tt)+D*.074,re+$*(bt*tt)+q*.074,V,$,.052,.055,Tt+.04,Tt+2.2)}}}const yt=(j[0]+L[0])*.5+D*(N*.52),ft=(j[1]+L[1])*.5+q*(N*.52);Rt(e,yt,ft,V,$,B-.15,N+.12,v-.26,v),Rt(f,yt,ft,V,$,B-.3,N,v-.29,v-.255)},A=[-20.86,10.89],_=[11.55,48.76],T=Math.hypot(_[0]-A[0],_[1]-A[1]);P(A,_,-37.87/T,(_[0]-A[0])/T,11,1.65);const I=[-20,10.16],G=[-9.34,1.2],E=Math.hypot(G[0]-I[0],G[1]-I[1]);P(I,G,(G[1]-I[1])/E,-10.66/E,3,1.35)}}function tp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.base.ironBlack),a=o(t.base.steel),f=o(t.base.painted),l=o(t.base.timberDark),m=o(t.base.awning);{const[p,u]=gn.tower.centre,h=gn.tower.turn*Math.PI/180,c=Math.cos(h),d=Math.sin(h),w=us(gn.tower.top),i=St(p,u),g=i-.55,x=2.7*.5,b=2.15*.5,M=(E,j,L)=>[p+E*c-j*d,L,u+E*d+j*c],S=[[-1,-1],[1,-1],[1,1],[-1,1]],z=S.map(([E,j])=>M(E*x,j*x,g)),v=S.map(([E,j])=>M(E*b,j*b,w));for(let E=0;E<4;E++){const j=(E+1)%4;e.quadUV(z[j],z[E],v[E],v[j],[0,g-i],[2.7,g-i],[2.42,w-i],[.28,w-i])}e.quad(v[0],v[3],v[2],v[1]),e.quad(z[0],z[1],z[2],z[3]),Rt(n,p,u,c,d,1.85,1.85,g,w-.12,i),Rt(e,p,u,c,d,2.3,2.3,w-.16,w+.06);const y=w-1.56,P=w-.34,A=((y+P)*.5-g)/(w-g),_=xt(x,b,A),T=[{nx:d,nz:-c,tx:c,tz:d},{nx:c,nz:d,tx:-d,tz:c},{nx:-d,nz:c,tx:-c,tz:-d},{nx:-c,nz:-d,tx:d,tz:-c}];for(const E of T)for(const j of[-.36,0,.36]){const L=p+E.nx*(_+.012)+E.tx*j,D=u+E.nz*(_+.012)+E.tz*j;Rt(s,L+E.nx*.008,D+E.nz*.008,E.tx,E.tz,.13,.036,y,P);for(const q of[-1,1])Rt(e,L+E.tx*(q*.088)+E.nx*.032,D+E.tz*(q*.088)+E.nz*.032,E.tx,E.tz,.048,.075,y-.04,P+.04);Rt(e,L+E.nx*.034,D+E.nz*.034,E.tx,E.tz,.224,.078,P,P+.05),Rt(e,L+E.nx*.034,D+E.nz*.034,E.tx,E.tz,.224,.078,y-.05,y)}const I=w+2.85;Rt(a,p,u,c,d,.24,.24,w+.04,w+.12),Zt(a,Je(p,w+.06,u),Je(p,I,u),.032,.018,8);const G=(E,j,L,D,q)=>{const C=-L,N=j;Zt(a,Je(p-j*D*.4,E,u-L*D*.4),Je(p+j*D*.6,E,u+L*D*.6),.014,.012,6);for(let F=0;F<q;F++){const U=F/(q-1),B=p+j*xt(-D*.38,D*.56,U),V=u+L*xt(-D*.38,D*.56,U),$=xt(.44,.19,U);Zt(a,Je(B-C*$,E,V-N*$),Je(B+C*$,E,V+N*$),.009,.009,5)}};G(w+1.88,c,d,1.35,6),G(w+2.58,-d,c,1.05,5)}{const p=I1.ninetyMiles,u=p.ring,h=us(p.top),c=Cs(u);Uo(e,e,u,c-.55,h,[],c),wa(n,u,c-.55,h,.14);const d=Ds(Is(u),!0);for(let E=0;E<d.length;E++){const j=d[E],L=d[(E+1)%d.length];F0(e,j,L,.28,h,h,.08)}const w=u[0],i=u[1],g=i[0]-w[0],x=i[1]-w[1],b=Math.hypot(g,x),M=g/b,S=x/b,[z,v]=ya(u);let y=x/b,P=-g/b;((w[0]+i[0])*.5-z)*y+((w[1]+i[1])*.5-v)*P<0&&(y=-y,P=-P);const A=I1.sign,_=w[0]+M*A.along,T=w[1]+S*A.along;Un(t,o,"90miles",_,T,y,P,h-A.below-A.height*.5,A.width,A.height,.032,t.base.ironBlack,.02);const I=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],G=[2.45,2.2,2];for(let E=0;E+1<I.length;E++){const j=I[E],L=I[E+1],D=St(j[0],j[1]),q=St(L[0],L[1]),C=G[E];A0(e,j,L,.26,D-.55,D+C,q-.55,q+C,Math.min(D,q)),F0(e,j,L,.32,D+C,q+C,.07),yo(n,j,L,.26,D-.55,D+C,q-.55,q+C);const N=L[0]-j[0],F=L[1]-j[1],U=Math.hypot(N,F),B=N/U,V=F/U,$=V,K=-B,ot=(j[0]+L[0])*.5,yt=(j[1]+L[1])*.5,ft=(D+q)*.5;if(E===0){Rt(s,ot+$*.132,yt+K*.132,B,V,1.42,.045,ft-.08,ft+2.1);for(const ye of[-1,1])Rt(f,ot+B*(ye*.33)+$*.15,yt+V*(ye*.33)+K*.15,B,V,.62,.036,ft-.02,ft+2.04);Rt(e,ot+$*.165,yt+K*.165,B,V,1.56,.075,ft+2.1,ft+2.2);const Tt=1.45,Yt=.98,Xt=[ot-B*Tt+$*.14,yt-V*Tt+K*.14],ze=[ot+B*Tt+$*.14,yt+V*Tt+K*.14],Et=[ze[0]+$*Yt,ze[1]+K*Yt],ue=[Xt[0]+$*Yt,Xt[1]+K*Yt];No(m,[Fe(Xt[0],ft+2.38,Xt[1]),Fe(ze[0],ft+2.38,ze[1]),Fe(Et[0],ft+2.04,Et[1]),Fe(ue[0],ft+2.04,ue[1])],.055),A0(m,ue,Et,.035,ft+1.88,ft+2.04),Zt(s,Je(ue[0],ft+2,ue[1]),Je(Et[0],ft+2,Et[1]),.018,.018,6);for(const[ye,ae]of[[Xt,ue],[ze,Et]])Zt(s,Je(ye[0],ft+2.06,ye[1]),Je(ae[0],ft+2,ae[1]),.014,.014,6),Zt(s,Je(ye[0],ft+1.72,ye[1]),Je(ae[0],ft+2,ae[1]),.012,.012,6)}else E===1&&(Rt(s,ot+$*.132,yt+K*.132,B,V,1.08,.05,ft-.08,ft+1.92),Rt(l,ot+$*.15,yt+K*.15,B,V,.98,.04,ft-.02,ft+1.88))}}{const p=I1.gardenWall,u=p.points;for(let h=0;h+1<u.length;h++){const c=u[h],d=u[h+1],w=St(c[0],c[1]),i=St(d[0],d[1]);A0(e,c,d,p.thickness,w-.45,w+p.height,i-.45,i+p.height,Math.min(w,i)),F0(e,c,d,p.thickness+.06,w+p.height,i+p.height,.07),yo(n,c,d,p.thickness,w-.45,w+p.height,i-.45,i+p.height)}for(const h of[u[0],u[u.length-1]]){const c=St(h[0],h[1]);Rt(e,h[0],h[1],1,0,.34,.34,c-.45,c+p.height+.12,c),Rt(r,h[0],h[1],1,0,.4,.4,c+p.height+.12,c+p.height+.18)}}}function ep(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.concrete),a=o(t.sandstone),f=o(t.base.ironGreen),l=o(t.base.ironBlack),m=o(t.base.painted);{const u=gn.eastTerrace,h=u.ring,c=[h[2],h[1],h[0]];for(let D=0;D+1<c.length;D++){const q=c[D],C=c[D+1],N=Math.hypot(C[0]-q[0],C[1]-q[1]),F=Math.max(1,Math.round(N/5));for(let U=0;U<F;U++){const B=[xt(q[0],C[0],U/F),xt(q[1],C[1],U/F)],V=[xt(q[0],C[0],(U+1)/F),xt(q[1],C[1],(U+1)/F)],$=St(B[0],B[1]),K=St(V[0],V[1]);A0(e,B,V,u.wallThickness,$-.35,$+u.wallHeight,K-.35,K+u.wallHeight,Math.min($,K)),F0(r,B,V,u.wallThickness+.08,$+u.wallHeight,K+u.wallHeight,.07),yo(n,B,V,u.wallThickness,$-.35,$+u.wallHeight,K-.35,K+u.wallHeight)}}const d=Cs(h);Uo(s,s,h,d-.3,d+.14);const w=$i.buildings.find(D=>D.id==="6465801UF1366N_part3"),i=h[3],g=h[4],b=(St(i[0],i[1])+St(g[0],g[1]))*.5+3.6;if(w){const D=Cs(w.ring);Uo(e,e,w.ring,D-.35,b,[],D),wa(n,w.ring,D-.35,b,.14)}const M=g[0]-i[0],S=g[1]-i[1],z=Math.hypot(M,S),v=M/z,y=S/z,P=-y,A=v,_=1.8,T=.2,I=[i[0]-v*.2,i[1]-y*.2],G=[g[0]+v*.2,g[1]+y*.2],E=[G[0]+P*_,G[1]+A*_],j=[I[0]+P*_,I[1]+A*_];No(n,[Fe(I[0],b,I[1]),Fe(j[0],b,j[1]),Fe(E[0],b,E[1]),Fe(G[0],b,G[1])],T);const L=b-T;for(let D=.9;D<=z-.5;D+=2.6){const q=[i[0]+v*D-P*.08,i[1]+y*D-A*.08],C=[i[0]+v*D+P*(_-.14),i[1]+y*D+A*(_-.14)];A0(n,q,C,.22,L-.34,L+.02,L-.22,L+.02)}}const p=Ls(34.65,-2.78);{const u=mi.points,h=[u[0],u[1],p],c=mi.thickness,d=(w,i,g,x,b,M,S)=>{const z=St(w[0],w[1])+.12,v=w[0]+x*(c*.5),y=w[1]+b*(c*.5);Rt(l,v+x*.012,y+b*.012,i,g,M+.08,.03,z-.04,z+S+.04),Rt(e,v+x*.04,y+b*.04,i,g,M+.22,.075,z+S+.03,z+S+.13);for(const P of[-1,1]){Rt(e,v+i*(P*(M*.5+.065))+x*.038,y+g*(P*(M*.5+.065))+b*.038,i,g,.09,.07,z-.04,z+S+.06);const A=v+i*(P*M*.25)+x*.025,_=y+g*(P*M*.25)+b*.025;Rt(m,A,_,i,g,M*.47,.035,z,z+S);for(const[T,I]of[[.14,S*.44],[S*.52,S-.14]])Rt(l,A+x*.018,_+b*.018,i,g,M*.34,.012,z+T,z+I),Rt(m,A+x*.022,_+b*.022,i,g,M*.3,.014,z+T+.025,z+I-.025)}Rt(l,v+x*.044,y+b*.044,i,g,.018,.012,z,z+S)};for(let w=0;w+1<h.length;w++){const i=h[w],g=h[w+1],x=g[0]-i[0],b=g[1]-i[1],M=Math.hypot(x,b),S=x/M,z=b/M,v=z,y=-S,P=Math.max(2,Math.round(M/4.2));for(let A=0;A<P;A++){const _=[xt(i[0],g[0],A/P),xt(i[1],g[1],A/P)],T=[xt(i[0],g[0],(A+1)/P),xt(i[1],g[1],(A+1)/P)],I=St((_[0]+T[0])*.5,(_[1]+T[1])*.5),G=w===1&&A===P-1?2.38:w===1?2.22:2.12,E=I+G,j=Math.min(St(_[0],_[1]),St(T[0],T[1]));A0(e,_,T,c,j-.45,E,j-.45,E,j),F0(e,_,T,c+.08,E,E,.08),yo(n,_,T,c,j-.45,E);const L=St(_[0],_[1]);Rt(e,_[0]+v*.09,_[1]+y*.09,S,z,.38,c+.2,L-.45,E+.1,L),Rt(e,_[0]+v*.09,_[1]+y*.09,S,z,.44,c+.26,E+.1,E+.16)}if(w===h.length-2){const A=St(g[0],g[1]),_=2.46;Rt(e,g[0]+v*.08,g[1]+y*.08,S,z,.46,c+.24,A-.45,A+_,A),Rt(e,g[0]+v*.08,g[1]+y*.08,S,z,.52,c+.3,A+_,A+_+.08,A);const T=[g[0]-v*4.2,g[1]-y*4.2],I=St(T[0],T[1]);A0(e,g,T,.28,A-.45,A+2.25,I-.45,I+2.25,Math.min(A,I)),F0(e,g,T,.34,A+2.25,I+2.25,.07),yo(n,g,T,.28,A-.45,A+2.25,I-.45,I+2.25)}w===1&&(d([xt(i[0],g[0],.72),xt(i[1],g[1],.72)],S,z,v,y,1.62,1.98),d([xt(i[0],g[0],.28),xt(i[1],g[1],.28)],S,z,v,y,1.5,1.88))}}{const u=Ls(35.65,-2.92),h=[p,u,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,d=1.38;for(let w=0;w+1<h.length;w++){const i=h[w],g=h[w+1],x=St(i[0],i[1]),b=St(g[0],g[1]),M=Math.min(x,b);A0(a,i,g,.34,x-.4,x+c,b-.4,b+c,M),F0(s,i,g,.4,x+c,b+c,.06);const S=Math.hypot(g[0]-i[0],g[1]-i[1]),z=x+c+.06+d,v=b+c+.06+d,y=x+c+.14,P=b+c+.14;Zt(f,Je(i[0],z,i[1]),Je(g[0],v,g[1]),.022,.022,6),Zt(f,Je(i[0],y,i[1]),Je(g[0],P,g[1]),.018,.018,6);const A=Math.max(1,Math.round(S/2.2));for(let T=0;T<=A;T++){const I=T/A,G=xt(i[0],g[0],I),E=xt(i[1],g[1],I),j=xt(x+c+.04,b+c+.04,I),L=xt(z+.04,v+.04,I);Rt(f,G,E,1,0,.055,.055,j,L)}const _=Math.max(2,Math.floor(S/.15));for(let T=1;T<_;T++){const I=T/_,G=xt(i[0],g[0],I),E=xt(i[1],g[1],I),j=xt(y,P,I),L=xt(z,v,I);Zt(f,Je(G,j,E),Je(G,L,E),.01,.01,4)}}}}function op(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.concrete),f=o(t.greyBin),l=o(t.base.glass),m=o(t.base.timberDark),p=o(t.base.timber),u=o(t.azulejo),h=o(t.base.ironBlack),c=o(t.base.ironGreen),d=o(t.base.steel),w=o(t.base.lawn),i=$i.buildings;for(const g of i){if(!g.floors||g.floors<=0||!g.ring||g.ring.length<3||Nf.has(g.id)||Ff.has(g.id))continue;const x=Is(g.ring);if(x.length<3||Math.abs(Fo(x))<1)continue;const[b,M,S,z]=Bi(x),[v,y]=ya(x),P=v>=-118&&S>=-118,A=v>=-136&&y<=-25;if(!P&&!A||b>44||z<-85||M>106)continue;const _=Cs(x),T=St(v,y),I=g.floors>=5,G=g.id==="6364501UF1366S_part5",E=g.id==="6365201UF1366N_part2",j=g.id==="6265501UF1366N_part4",L=g.id==="6265501UF1366N_part5",D=I?wo(g.floors,5,11)*3.05:j?3.45:g.floors===1?3.25:6.15,q=T+D,C=G||j||L,N=j||L||G||E||I,F=N?e:n;if(Uo(F,I?a:C?F:r,x,_-.45,q,g.holes??[],_),N&&wa(n,x,_-.45,q,.14),I){const U=Ds(x,!0);for(let B=0;B<U.length;B++){const V=U[B],$=U[(B+1)%U.length];A0(e,V,$,.34,q-.05,q+.7),F0(e,V,$,.4,q+.7,q+.7,.07);const K=$[0]-V[0],ot=$[1]-V[1],yt=Math.hypot(K,ot);if(yt<4.5)continue;const ft=K/yt,Tt=ot/yt,Yt=ot/yt,Xt=-K/yt,ze=Math.min(g.floors,10),Et=1.25,ue=Math.max(2,Math.floor((yt-1.2)/3.8)),ye=(yt-1.2)/ue;for(let ae=1;ae<ze;ae++){const Bt=T+ae*3.05;Rt(e,(V[0]+$[0])*.5+Yt*(Et*.5),(V[1]+$[1])*.5+Xt*(Et*.5),ft,Tt,yt-.5,Et,Bt-.2,Bt+.04),Rt(a,(V[0]+$[0])*.5+Yt*(Et*.5),(V[1]+$[1])*.5+Xt*(Et*.5),ft,Tt,yt-.65,Et-.08,Bt-.23,Bt-.195);const Se=V[0]+ft*.45+Yt*(Et-.06),ne=V[1]+Tt*.45+Xt*(Et-.06),Ht=$[0]-ft*.45+Yt*(Et-.06),me=$[1]-Tt*.45+Xt*(Et-.06);Zt(d,Je(Se,Bt+1.04,ne),Je(Ht,Bt+1.04,me),.022,.022,5),Zt(d,Je(Se,Bt+.12,ne),Je(Ht,Bt+.12,me),.015,.015,5);const Te=Math.max(4,Math.floor((yt-.9)/.55));for(let ie=0;ie<=Te;ie++){const $t=ie/Te,re=xt(Se,Ht,$t),tt=xt(ne,me,$t);Zt(d,Je(re,Bt+.04,tt),Je(re,Bt+1.04,tt),.011,.011,4)}for(let ie=0;ie<=ue;ie++){const $t=.6+ie*ye;if(Rt(e,V[0]+ft*$t+Yt*(Et*.48),V[1]+Tt*$t+Xt*(Et*.48),ft,Tt,.18,Et*.92,Bt+.04,Bt+2.86),ie<ue){const re=.6+(ie+.5)*ye,tt=V[0]+ft*re,bt=V[1]+Tt*re,ht=ye*.72;Rt(a,tt+Yt*.016,bt+Xt*.016,ft,Tt,ye-.2,.032,Bt+.04,Bt+2.8),Rt(h,tt+Yt*.03,bt+Xt*.03,ft,Tt,ht,.036,Bt+.06,Bt+2.26),Rt(l,tt+Yt*.052,bt+Xt*.052,ft,Tt,ht-.08,.024,Bt+.1,Bt+2.22),Rt(m,tt+Yt*.066,bt+Xt*.066,ft,Tt,ht+.04,.045,Bt+2.2,Bt+2.27);for(const zt of[-.5,0,.5])Rt(m,tt+ft*(zt*ht)+Yt*.066,bt+Tt*(zt*ht)+Xt*.066,ft,Tt,.05,.045,Bt+.08,Bt+2.22)}}}}}else{const U=Ds(x,!0);if(C)for(let B=0;B<U.length;B++){const V=U[B],$=U[(B+1)%U.length];A0(e,V,$,.28,q-.05,q+.34),F0(e,V,$,.34,q+.34,q+.34,.07)}else $f(r,s,x,q,g.holes??[]);for(let B=0;B<U.length;B++){if(G&&(B===4||B===8||B===19)||E&&(B===0||B===6)||j||L)continue;const V=U[B],$=U[(B+1)%U.length],K=$[0]-V[0],ot=$[1]-V[1],yt=Math.hypot(K,ot);if(yt<3.6)continue;const ft=(V[0]+$[0])*.5,Tt=(V[1]+$[1])*.5;if(ft<-122||ft>34||Tt<-75||Tt>92)continue;const Yt=K/yt,Xt=ot/yt,ze=ot/yt,Et=-K/yt,ue=St(ft,Tt),ye=Math.min(3,Math.max(1,Math.floor((yt-1.2)/3.4)));for(let ae=0;ae<ye;ae++){const Bt=(ae+.5)/ye,Se=xt(V[0],$[0],Bt),ne=xt(V[1],$[1],Bt),Ht=St(Se,ne);Kl(t,o,Se,ne,Yt,Xt,ze,Et,Ht+1.05,1.05,1.2,!0),g.floors>=2&&Kl(t,o,Se,ne,Yt,Xt,ze,Et,Ht+3.95,1.05,1.2,!0)}yt>5&&B===0&&ga(t.base.timberDark,t.base.ceramicWhite,o,V[0]+Yt*.75,V[1]+Xt*.75,Yt,Xt,ze,Et,ue+1.55,.24,.18,.025)}if(j){const B=U[0],V=U[1],$=V[0]-B[0],K=V[1]-B[1],ot=Math.hypot($,K)||1,yt=$/ot,ft=K/ot,Tt=K/ot,Yt=-$/ot;{const Xt=xt(B[0],V[0],.84),ze=xt(B[1],V[1],.84),Et=St(Xt,ze),ue=1.02,ye=2.08;Rt(h,Xt+Tt*.02,ze+Yt*.02,yt,ft,ue+.08,.04,Et-.05,Et+ye+.04),Rt(p,Xt+Tt*.036,ze+Yt*.036,yt,ft,ue,.04,Et,Et+ye);for(const ae of[-.46,0,.46])Rt(m,Xt+yt*(ae*ue)+Tt*.056,ze+ft*(ae*ue)+Yt*.056,yt,ft,.045,.018,Et+.02,Et+ye-.02);Rt(d,Xt-yt*.36+Tt*.068,ze-ft*.36+Yt*.068,yt,ft,.03,.035,Et+.98,Et+1.12),ga(t.base.ironBlack,t.base.ceramicWhite,o,Xt-yt*.72,ze-ft*.72,yt,ft,Tt,Yt,Et+1.56,.22,.16,.02),Rt(h,Xt-yt*.72+Tt*.08,ze-ft*.72+Yt*.08,yt,ft,.14,.14,Et+1.78,Et+2.04)}{const Xt=xt(B[0],V[0],.48),ze=xt(B[1],V[1],.48);Ca(t,o,Xt,ze,yt,ft,Tt,Yt,St(Xt,ze)+1.02,1.56,1.16,.16);const Et=xt(B[0],V[0],.16),ue=xt(B[1],V[1],.16);Ca(t,o,Et,ue,yt,ft,Tt,Yt,St(Et,ue)+1.04,.9,1.08,.24)}{const Xt=xt(B[0],V[0],.52)-Tt*1.4,ze=xt(B[1],V[1],.52)-Yt*1.4,Et=2.45;Rt(e,Xt,ze,yt,ft,3.6,3.2,q-.1,q+Et,T),Rt(n,Xt,ze,yt,ft,3.3,2.9,q-.1,q+Et-.08,T),Rt(e,Xt,ze,yt,ft,3.74,3.34,q+Et,q+Et+.07,T),Ca(t,o,Xt+Tt*1.6,ze+Yt*1.6,yt,ft,Tt,Yt,q+.72,.78,1.02,.32)}if(U.length>=8){const Xt=U[7],ze=U[0],Et=ze[0]-Xt[0],ue=ze[1]-Xt[1],ye=Math.hypot(Et,ue)||1,ae=Et/ye,Bt=ue/ye,Se=ue/ye,ne=-Et/ye,Ht=(Xt[0]+ze[0])*.5,me=(Xt[1]+ze[1])*.5;Ca(t,o,Ht,me,ae,Bt,Se,ne,St(Ht,me)+1.05,1.15,1.12,.22)}}if(L)for(let B=0;B<U.length;B++){const V=U[B],$=U[(B+1)%U.length],K=$[0]-V[0],ot=$[1]-V[1],yt=Math.hypot(K,ot);if(yt<3)continue;const ft=K/yt,Tt=ot/yt,Yt=ot/yt,Xt=-K/yt;if(Yt<.25&&Xt>-.25)continue;const ze=(V[0]+$[0])*.5,Et=(V[1]+$[1])*.5,ue=St(ze,Et);Ca(t,o,ze,Et,ft,Tt,Yt,Xt,ue+3.85,1.05,1.18,.24)}if(E){const B=ma.southGableWall,[V,$]=B.wallStart,[K,ot]=B.wallEnd,yt=K-V,ft=ot-$,Tt=Math.hypot(yt,ft)||1,Yt=yt/Tt,Xt=ft/Tt,ze=ft/Tt,Et=-yt/Tt,ue=-ze,ye=-Et,ae=o(t.base.painted),Bt=B.window,Se=xt(V,K,Bt.t),ne=xt($,ot,Bt.t),Ht=St(Se,ne),me=Bt.width*.5,Te=Ht+Bt.sillHeight,ie=Ht+Bt.springHeight,$t=Bt.archTopHeight-Bt.springHeight,re=10;for(let ht=0;ht<re;ht++){const zt=-me+Bt.width*ht/re,Lt=-me+Bt.width*(ht+1)/re,Dt=(zt+Lt)*.5,Nt=Lt-zt+.004,Ot=Dt/me,Jt=ie+$t*Math.sqrt(Math.max(0,1-Ot*Ot));Rt(l,Se+Yt*Dt+ze*.015,ne+Xt*Dt+Et*.015,Yt,Xt,Nt,.03,Te+.01,Jt);const de=me+.07,te=Dt/de,le=ie+($t+.08)*Math.sqrt(Math.max(0,1-te*te));Rt(e,Se+Yt*Dt+ze*.025,ne+Xt*Dt+Et*.025,Yt,Xt,Nt+.012,.05,Jt,le)}Rt(e,Se+ze*.045,ne+Et*.045,Yt,Xt,Bt.width+.14,.09,Te-.05,Te+.01);const tt=Bt.grilleDepth,bt=ie+.04;for(let ht=0;ht<Bt.verticalBars;ht++){const zt=xt(-me,me,ht/(Bt.verticalBars-1)),Lt=Se+Yt*zt+ze*tt,Dt=ne+Xt*zt+Et*tt;Zt(h,Je(Lt,Te+.01,Dt),Je(Lt,bt,Dt),.01,.01,6)}for(let ht=0;ht<Bt.horizontalBars;ht++){const zt=xt(Te+.06,bt-.06,ht/(Bt.horizontalBars-1));Zt(h,Je(Se-Yt*(me+.015)+ze*tt,zt,ne-Xt*(me+.015)+Et*tt),Je(Se+Yt*(me+.015)+ze*tt,zt,ne+Xt*(me+.015)+Et*tt),.011,.011,6)}for(const ht of[-1,1])for(const zt of[Te+.12,bt-.1]){const Lt=Se+Yt*(ht*me),Dt=ne+Xt*(ht*me);Zt(h,Je(Lt,zt,Dt),Je(Lt+ze*tt,zt,Dt+Et*tt),.009,.009,5)}{const ht=xt(V,K,.91),zt=xt($,ot,.91),Lt=St(ht,zt),Dt=Lt+.44,Nt=Lt+1.04;Rt(ae,ht+ze*.011,zt+Et*.011,Yt,Xt,.44,.022,Dt-.01,Nt+.01),Rt(h,ht+ze*.014,zt+Et*.014,Yt,Xt,.38,.024,Dt+.025,Nt-.025),Rt(ae,ht+ze*.018,zt+Et*.018,Yt,Xt,.35,.028,Dt+.038,Nt-.038),Rt(d,ht-Yt*.12+ze*.033,zt-Xt*.12+Et*.033,Yt,Xt,.03,.01,(Dt+Nt)*.5-.028,(Dt+Nt)*.5+.028)}{const ht=B.downpipe,zt=xt(V,K,ht.t)+ze*ht.offsetFromWall,Lt=xt($,ot,ht.t)+Et*ht.offsetFromWall,Dt=St(zt,Lt);Zt(ae,Je(zt,Dt+ht.bottomHeight,Lt),Je(zt,Dt+ht.topHeight,Lt),ht.radius,ht.radius,10),Zt(ae,Je(zt,Dt+ht.topHeight-.1,Lt),Je(zt,Dt+ht.topHeight+.02,Lt),ht.radius*1.15,ht.radius*1.55,10);for(const Nt of[.14,.52,.88]){const Ot=Dt+xt(ht.bottomHeight,ht.topHeight,Nt);Zt(ae,Je(zt,Ot-.015,Lt),Je(zt,Ot+.015,Lt),ht.radius*1.18,ht.radius*1.18,10)}}for(let zt=0;zt<6;zt++){const Lt=[xt(V,K,zt/6)+ze*.015,xt($,ot,zt/6)+Et*.015],Dt=[xt(V,K,(zt+1)/6)+ze*.015,xt($,ot,(zt+1)/6)+Et*.015],Nt=St(Lt[0],Lt[1]),Ot=St(Dt[0],Dt[1]);A0(f,Lt,Dt,.03,Nt-.06,Nt+.14,Ot-.06,Ot+.14,Math.min(Nt,Ot))}{const ht=[V+ue*.14,$+ye*.14],zt=[K+ue*.14,ot+ye*.14];F0(e,ht,zt,.34,q+.06,q+.06,.14);const Lt=Math.floor((Tt-.6)/.22);for(let Dt=0;Dt<=Lt;Dt++){const Nt=.04+.92*(Dt/Math.max(1,Lt)),Ot=xt(V,K,Nt),Jt=xt($,ot,Nt);Zt(s,Je(Ot+ue*.24,q+.14,Jt+ye*.24),Je(Ot+ue*.95,q+.34,Jt+ye*.95),.085,.08,6)}}{const ht=xt(V,K,.56)+ue*1.15,zt=xt($,ot,.56)+ye*1.15,Lt=q-.05,Dt=q+1.08;Rt(e,ht,zt,Yt,Xt,1.18,.64,Lt,Dt,T),Rt(n,ht,zt,Yt,Xt,.9,.36,Lt,Dt-.08,T),Rt(e,ht,zt,Yt,Xt,1.24,.7,Dt-.08,Dt+.04,T);const Nt=Dt+.04,Ot=Nt+.36,Jt=.44,de=.52;Rt(h,ht,zt,Yt,Xt,Jt*.62,de*.78,Nt,Nt+.22);const te=6;for(let le=0;le<te;le++){const pe=le/te,Ve=(le+1)/te,we=(pe+Ve)*.5,ee=Jt*(1-we*.85),Le=xt(Nt,Ot,pe),Ye=xt(Nt,Ot,Ve)+.015;for(const Ke of[-1,1]){const v0=Ke*(ee*.5);Rt(s,ht+Yt*v0,zt+Xt*v0,Yt,Xt,.075,de,Le,Ye)}}Zt(s,Je(ht-ue*(de*.52),Ot+.02,zt-ye*(de*.52)),Je(ht+ue*(de*.52),Ot+.02,zt+ye*(de*.52)),.055,.055,6)}{const ht=S0(136.15,-1.9),zt=S0(139.55,-1.9),Lt=S0(136.15,-4.1),Dt=S0(139.55,-4.1),Nt=.44,Ot=St(ht[0],ht[1]),Jt=St(zt[0],zt[1]),de=St(Lt[0],Lt[1]);A0(e,ht,zt,.28,Ot-.35,Ot+Nt,Jt-.35,Jt+Nt,Math.min(Ot,Jt)),F0(e,ht,zt,.34,Ot+Nt,Jt+Nt,.055),yo(n,ht,zt,.28,Ot-.35,Ot+Nt,Jt-.35,Jt+Nt),A0(e,ht,Lt,.28,Ot-.35,Ot+Nt,de-.35,de+Nt,Math.min(Ot,de)),F0(e,ht,Lt,.34,Ot+Nt,de+Nt,.055),yo(n,ht,Lt,.28,Ot-.35,Ot+Nt,de-.35,de+Nt);const te=Math.min(Ot,Jt,de)+Nt-.04;Uo(w,w,[ht,zt,Dt,Lt],te-.35,te);const[le,pe]=ma.junctionLantern.at,Ve=St(le,pe);Rt(e,le,pe,Yt,Xt,.54,.54,Ve-.3,Ve+Nt+.02,Ve),Rt(c,le,pe,Yt,Xt,.28,.28,Ve+Nt+.01,Ve+Nt+.06);for(const we of[-.1,.1])for(const ee of[-.1,.1]){const Le=le+Yt*we-Xt*ee,Ye=pe+Xt*we+Yt*ee;Zt(d,Je(Le,Ve+Nt+.05,Ye),Je(Le,Ve+Nt+.085,Ye),.013,.013,6)}}}}}{const g=[-62.95,53.61],x=[-49.77,45.71],b=x[0]-g[0],M=x[1]-g[1],S=Math.hypot(b,M),z=b/S,v=M/S,y=v,P=-z,A=xt(g[0],x[0],.72),_=xt(g[1],x[1],.72),T=St(A,_),I=2.6,G=.55,E=T+2.05,j=.98;for(const Et of[-1,1]){const ue=A+z*(Et*(j+.24))+y*(G*.5),ye=_+v*(Et*(j+.24))+P*(G*.5);Rt(e,ue,ye,z,v,.48,G,T-.3,T+3.2,T)}const L=10;for(let Et=0;Et<L;Et++){const ue=xt(-j,j,Et/L),ye=xt(-j,j,(Et+1)/L),ae=(ue+ye)*.5,Bt=E+Math.sqrt(Math.max(0,j*j-ae*ae));Rt(e,A+z*ae+y*(G*.5),_+v*ae+P*(G*.5),z,v,ye-ue+.02,G,Bt,T+3.2,T)}Rt(e,A+y*(G*.52),_+P*(G*.52),z,v,I+.14,G+.1,T+3.18,T+3.3,T),Rt(l,A+y*.06,_+P*.06,z,v,1.72,.05,T+.04,T+2.38),Rt(m,A+y*.09,_+P*.09,z,v,.07,.06,T+.04,T+2.38),Rt(m,A+y*.09,_+P*.09,z,v,1.8,.06,T+2.36,T+2.44);for(const Et of[-1,1])Rt(m,A+z*(Et*.88)+y*.09,_+v*(Et*.88)+P*.09,z,v,.07,.06,T+.04,T+2.38);const D=xt(g[0],x[0],.48),q=xt(g[1],x[1],.48),C=St(D,q);Un(t,o,"oficinas-board",D,q,y,P,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[Et,ue,ye,ae]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Bt=xt(g[0],x[0],Et),Se=xt(g[1],x[1],Et),ne=St(Bt,Se);Rt(l,Bt+y*.03,Se+P*.03,z,v,ue-.14,.04,ne+ye+.06,ne+ae-.06),Rt(m,Bt+y*.05,Se+P*.05,z,v,ue,.06,ne+ae-.08,ne+ae),Rt(m,Bt+y*.05,Se+P*.05,z,v,ue,.06,ne+ye,ne+ye+.08);for(const Ht of[-1,1])Rt(m,Bt+z*(Ht*(ue*.5-.04))+y*.05,Se+v*(Ht*(ue*.5-.04))+P*.05,z,v,.08,.06,ne+ye,ne+ae);Rt(e,Bt+y*.16,Se+P*.16,z,v,ue+.36,.26,ne+ae+.04,ne+ae+.16,ne)}const N=[-49.37,46.04],F=[-45.29,43.53],U=F[0]-N[0],B=F[1]-N[1],V=Math.hypot(U,B),$=U/V,K=B/V,ot=K,yt=-$,ft=xt(N[0],F[0],.5),Tt=xt(N[1],F[1],.5),Yt=St(ft,Tt);Rt(l,ft+ot*.04,Tt+yt*.04,$,K,1.45,.05,Yt+.05,Yt+2.25),Rt(m,ft+ot*.06,Tt+yt*.06,$,K,1.55,.06,Yt+2.22,Yt+2.3),Rt(m,ft+ot*.06,Tt+yt*.06,$,K,.07,.06,Yt+.05,Yt+2.25),Un(t,o,"comunidad",ft,Tt,ot,yt,Yt+2.86,2.45,.56,.03,t.base.timberDark,.02);const Xt=-47.6,ze=35.8;Of(t,o,Xt,ze,-.45,-.89,St(Xt,ze)+.04)}{const g=an.frame.origin,x=an.frame.toward,b=n0(g,[x[0]-g[0],x[1]-g[1]]),M=(I,G)=>lt(b,I,-G),S=b.ax,z=b.az,v=.62,y=1.05,P=an.wall.thickness,A=an.wall.pierWidth,_=(I,G)=>{const[E,j]=M(I,G),L=St(E,j);Rt(n,E,j,S,z,A,A,L-.28,L+y,L),Rt(n,E,j,S,z,A+.06,A+.06,L+y,L+y+.05)},T=(I,G,E,j,L,D)=>{const q=M(I,G),C=M(E,j);if(Math.hypot(C[0]-q[0],C[1]-q[1])<.15)return;const N=St(q[0],q[1]),F=St(C[0],C[1]);A0(n,q,C,D,N-.28,N+L,F-.28,F+L,Math.min(N,F)),F0(n,q,C,D+.05,N+L,F+L,.05)};for(const I of an.patios){const G=I.kind==="verge",E=G?an.wall.vergeHeight:v,j=G?an.wall.vergeThickness:P,L="gate"in I&&Array.isArray(I.gate)?I.gate:null;if(L){const[D,q]=L;D-I.s0>.35&&T(I.s0,I.oFront,D-A*.4,I.oFront,E,j),I.s1-q>.35&&T(q+A*.4,I.oFront,I.s1,I.oFront,E,j),_(D,I.oFront),_(q,I.oFront);const C=M(D+A*.45,I.oFront),N=M(q-A*.45,I.oFront),F=Math.min(St(C[0],C[1]),St(N[0],N[1]));if(Math.hypot(N[0]-C[0],N[1]-C[1])>.3){A0(m,C,N,.045,F+.22,F+.29),A0(m,C,N,.045,F+.78,F+.85);const B=7;for(let V=0;V<B;V++){const $=(V+.5)/B,K=xt(C[0],N[0],$),ot=xt(C[1],N[1],$);Rt(p,K,ot,S,z,.065,.032,F+.06,F+.96)}}}else T(I.s0,I.oFront,I.s1,I.oFront,E,j);if(G||(_(I.s0,I.oFront),_(I.s1,I.oFront)),I.northWall&&T(I.s0,I.oFront,I.s0,I.oBack,v+.25,P),I.southWall&&T(I.s1,I.oFront,I.s1,I.oBack,v+.25,P),I.bench&&L){const D=L[0]>(I.s0+I.s1)*.5?I.s0+1.35:I.s1-1.35,[q,C]=M(D,I.oFront-.55),N=St(q,C);Rt(n,q,C,S,z,1.15,.42,N-.22,N+.46,N),Rt(u,q,C,S,z,1.18,.44,N+.46,N+.5)}}}}function sp(t,o){const e=o(Vf());Xf(t,o,e),Yf(t,o),Zf(t,o,e),Kf(t,o,e),Jf(t,o,e),Qf(t,o,e),tp(t,o,e),ep(t,o,e),op(t,o,e)}const Ph=()=>Ce({key:"e1-clay",surface:D2+`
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
}`});function Pn(t,o,e,n,r){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quad(o,e,n,r):t.quad(o,r,n,e)}function Qr(t,o,e,n,r,s,a,f,l){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quadUV(o,e,n,r,s,a,f,l):t.quadUV(o,r,n,e,s,l,f,a)}function pa(t,o,e,n,r,s,a,f,l,m){const p=n1(o,e,r);p[0]*m[0]+p[1]*m[1]+p[2]*m[2]>=0?t.quadUV(o,e,n,r,s,a,f,l):t.quadUV(o,r,n,e,s,l,f,a)}function Y0(t,o,e,n){const[r,s,a,f]=o,m=(s[2]-r[2])*(f[0]-r[0])-(s[0]-r[0])*(f[2]-r[2])>=0?[r,s,a,f]:[r,f,a,s],p=Math.min(m[0][1],m[1][1],m[2][1],m[3][1]),u=n!==void 0?Math.min(n,p-.02):void 0;No(t,m,Math.max(.02,e),u)}function Ei(t,o,e,n,r,s,a){const f=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(f)<1e-8)return;const[l,m,p,u,h,c]=f>0?[o,e,n,r,s,a]:[o,n,e,r,a,s],d=n1(l,m,p),w=t.vertex(l,d,u[0],u[1]),i=t.vertex(m,d,h[0],h[1]),g=t.vertex(p,d,c[0],c[1]);t.tri(w,i,g)}function gr(t,o,e,n){if(t.length<3)return[];const r=[],s=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const f=t[a],l=t[(a+t.length-1)%t.length],m=s(f),p=s(l);if(m!==p){const u=f[o]-l[o],h=Math.abs(u)>1e-12?(e-l[o])/u:0,c=o===0?1:0,d=[0,0];d[o]=e,d[c]=l[c]+h*(f[c]-l[c]),r.push(d)}m&&r.push(f)}return r}function _o(t,o,e,n,r=[],s=(a,f)=>[a,f]){const a=w=>w.length>1&&w[0][0]===w[w.length-1][0]&&w[0][1]===w[w.length-1][1]?w.slice(0,-1):[...w],f=a(o);if(f.length<3)return;const l=r.map(a).filter(w=>w.length>=3),m=[...f,...l.flat()],p=Xn.triangulateShape(f.map(([w,i])=>new q0(w,i)),l.map(w=>w.map(([i,g])=>new q0(i,g)))),[u,h]=Bi(f),c=Math.floor(u/e)*e,d=Math.floor(h/e)*e;for(const[w,i,g]of p){const x=[m[w],m[i],m[g]],b=Math.min(x[0][0],x[1][0],x[2][0]),M=Math.max(x[0][0],x[1][0],x[2][0]),S=Math.min(x[0][1],x[1][1],x[2][1]),z=Math.max(x[0][1],x[1][1],x[2][1]),v=Math.floor((b-c)/e),y=Math.floor((M-c)/e),P=Math.floor((S-d)/e),A=Math.floor((z-d)/e);for(let _=v;_<=y;_++){const T=c+_*e,I=T+e;let G=gr(x,0,T,!0);if(G=gr(G,0,I,!1),!(G.length<3))for(let E=P;E<=A;E++){const j=d+E*e,L=j+e;let D=gr(G,1,j,!0);if(D=gr(D,1,L,!1),D.length<3)continue;const q=[D[0][0],n(D[0][0],D[0][1]),D[0][1]],C=s(D[0][0],D[0][1]);for(let N=1;N+1<D.length;N++){const F=D[N],U=D[N+1],B=[F[0],n(F[0],F[1]),F[1]],V=[U[0],n(U[0],U[1]),U[1]];Ei(t,q,B,V,C,s(F[0],F[1]),s(U[0],U[1]))}}}}}function Go(t,o,e,n,r,s,a,f,l,m){const p=Math.max(1,Math.ceil(Math.abs(n-e)/a)),u=Math.max(1,Math.ceil(Math.abs(s-r)/f));for(let h=0;h<p;h++){const c=xt(e,n,h/p),d=xt(e,n,(h+1)/p);for(let w=0;w<u;w++){const i=xt(r,s,w/u),g=xt(r,s,(w+1)/u),[x,b]=lt(o,c,i),[M,S]=lt(o,c,g),[z,v]=lt(o,d,g),[y,P]=lt(o,d,i),A=[x,l(x,b),b],_=[M,l(M,S),S],T=[z,l(z,v),v],I=[y,l(y,P),P],G=m?m(c,i,x,b):[c,i],E=m?m(c,g,M,S):[c,g],j=m?m(d,g,z,v):[d,g],L=m?m(d,i,y,P):[d,i];Qr(t,A,_,T,I,G,E,j,L)}}}function O1(t,o,e=!1){const n=[],r=e?t.length:t.length-1;let s=0;for(let a=0;a<r;a++){const f=t[a],l=t[(a+1)%t.length],m=Math.hypot(l[0]-f[0],l[1]-f[1]);if(m<1e-5)continue;const p=Math.max(1,Math.ceil(m/o));for(let u=0;u<p;u++){const h=u/p;n.push({p:[xt(f[0],l[0],h),xt(f[1],l[1],h)],s:s+m*h})}s+=m}return!e&&t.length>0&&n.push({p:t[t.length-1],s}),n}function xc(t,o){const e=t.length,n=[];for(let r=0;r<e;r++){const s=t[o?(r-1+e)%e:Math.max(0,r-1)],a=t[r],f=t[o?(r+1)%e:Math.min(e-1,r+1)];let l=a[0]-s[0],m=a[1]-s[1];const p=Math.hypot(l,m);p>1e-6&&(l/=p,m/=p);let u=f[0]-a[0],h=f[1]-a[1];const c=Math.hypot(u,h);c>1e-6&&(u/=c,h/=c);let d=p>1e-6&&c>1e-6?l+u:c>1e-6?u:l,w=p>1e-6&&c>1e-6?m+h:c>1e-6?h:m;const i=Math.hypot(d,w)||1;d/=i,w/=i;const g=-w,x=d;let b=1;if(p>1e-6&&c>1e-6){const M=-m,S=l,z=g*M+x*S;b=z>.35?wo(1/z,1,1.4):1.4}n.push({nx:g,nz:x,scale:b})}return n}function t2(t,o,e,n,r,s,a,f=0,l){const m=O1(o,r,!1);if(m.length<2)return;const p=xc(m.map(c=>c.p),!1),u=[];for(let c=0;c<=s;c++)u.push(xt(-e,n,c/s));const h=m.map((c,d)=>{const w=p[d];return u.map(i=>{const g=c.p[0]+w.nx*i*w.scale,x=c.p[1]+w.nz*i*w.scale;return[g,a(g,x),x]})});for(let c=0;c+1<h.length;c++){const d=m[c].s,w=m[c+1].s;for(let i=0;i<s;i++){const g=u[i],x=u[i+1];Qr(t,h[c][i],h[c][i+1],h[c+1][i+1],h[c+1][i],[d,g],[d,x],[w,x],[w,g])}if(f>0){const i=l??t,g=h[c][0],x=h[c+1][0],b=p[c],M=[-b.nx,0,-b.nz];pa(i,[g[0],g[1]-f,g[2]],[x[0],x[1]-f,x[2]],x,g,[d,0],[w,0],[w,f],[d,f],M);const S=h[c][s],z=h[c+1][s],v=[b.nx,0,b.nz];pa(i,[S[0],S[1]-f,S[2]],[z[0],z[1]-f,z[2]],z,S,[d,0],[w,0],[w,f],[d,f],v)}}}function Ah(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:r,right:s,base:a,top:f})=>{const l=Math.max(f,a+.04);return[[r[0],a,r[1]],[r[0],l,r[1]],[s[0],l,s[1]],[s[0],a,s[1]]]});for(let r=0;r<e;r++){const s=n[r],a=n[(r+1)%e];for(let f=0;f<4;f++){const l=(f+1)%4;t.quad(s[f],s[l],a[l],a[f])}}}function ys(t,o,e,n,r,s,a,f=.85){const l=O1(o,f,a);if(l.length<(a?3:2))return;const m=l.map(c=>c.p),p=xc(m,a),u=e*.5,h=m.map((c,d)=>{const w=p[d],i=w.nx*u*w.scale,g=w.nz*u*w.scale,x=[c[0]-i,c[1]-g],b=[c[0]+i,c[1]+g],M=s(x[0],x[1]),S=s(b[0],b[1]),z=Math.min(M,S)-r,v=Math.max(Math.max(M,S)+n,z+.04);return{left:x,right:b,base:z,top:v}});a?Ah(t,h):ka(t,h)}function e2(t,o,e,n,r,s){for(let a=0;a<s;a++){const f=a/s*Math.PI*2,l=(a+1)/s*Math.PI*2,m=Math.cos(f),p=Math.sin(f),u=Math.cos(l),h=Math.sin(l);for(let c=0;c+1<r.length;c++){const[d,w]=r[c],[i,g]=r[c+1];if(Math.hypot(i-d,g-w)<1e-5)continue;const x=[o+d*m,e+w,n+d*p],b=[o+i*m,e+g,n+i*p],M=[o+i*u,e+g,n+i*h],S=[o+d*u,e+w,n+d*h];if(d<1e-5&&i>1e-5){const z=n1(x,M,b),v=t.vertex(x,z,0,w),y=t.vertex(M,z,l*i,g),P=t.vertex(b,z,f*i,g);t.tri(v,y,P)}else if(i<1e-5&&d>1e-5){const z=n1(x,b,S),v=t.vertex(x,z,f*d,w),y=t.vertex(b,z,0,g),P=t.vertex(S,z,l*d,w);t.tri(v,y,P)}else t.quadUV(x,b,M,S,[f*d,w],[f*i,g],[l*i,g],[l*d,w])}}}function o2(t,o,e,n,r,s){const a=[0,1,0],f=t.vertex([o,e,n],a,o,n),l=t.vertexCount;for(let m=0;m<s;m++){const p=m/s*Math.PI*2,u=o+Math.cos(p)*r,h=n+Math.sin(p)*r;t.vertex([u,e,h],a,u,h)}for(let m=0;m<s;m++){const p=(m+1)%s;t.tri(f,l+p,l+m)}}function qo(t){const o=P2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function ti(t,o){const e=Fo(t)<0,n=xc(t,!0),r=e?-1:1;return t.map((s,a)=>[s[0]+n[a].nx*o*r*n[a].scale,s[1]+n[a].nz*o*r*n[a].scale])}function qs(t,o,e,n,r){const s=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(s.length<3)return;const a=Fo(s)<0,f=O1(s,e,!0),l=f.length;for(let m=0;m<l;m++){const p=f[m].p,u=f[(m+1)%l].p,h=u[0]-p[0],c=u[1]-p[1],d=Math.hypot(h,c);if(d<1e-5)continue;const w=a?1:-1,i=[-c/d*w,0,h/d*w],g=n(p[0],p[1]),x=n(u[0],u[1]),b=f[m].s,M=m+1<l?f[m+1].s:b+d;pa(t,[p[0],g-r,p[1]],[u[0],x-r,u[1]],[u[0],x,u[1]],[p[0],g,p[1]],[b,0],[M,0],[M,r],[b,r],i)}}function np(t,o,e){if(R0(t,o,e))return 0;let n=1/0;const r=e.length;for(let s=0;s<r;s++){const a=e[s],f=e[(s+1)%r];n=Math.min(n,ba(t,o,a[0],a[1],f[0],f[1]))}return n}function ap(t){const[o,e]=un(t,0),n=Hn.cx,r=Hn.cz;for(let s=0;s+1<Bn.length;s++){const[a,f]=Bn[s],[l,m]=Bn[s+1],p=l-a,u=m-f,h=n*u-r*p;if(Math.abs(h)<1e-9)continue;const c=((a-o)*u-(f-e)*p)/h,d=((a-o)*r-(f-e)*n)/h;if(d>=-1e-4&&d<=1+1e-4)return c}return 8}function rp(t,o,e){const n=Ph(),r=V1.every(([s,a])=>Number.isFinite(s)&&Number.isFinite(a))?V1:rn.centreRowPalms.items.map(s=>s.at);{const s=o(n),a=o(t.base.junctionStone),f=o(t.base.ironBlack),l=o(t.concrete),m=o(t.base.lawn),p=b=>b<=134.58?-.95:b<=135.8?xt(-.95,-2.18,en(134.58,135.8,b)):b<=140.1?-2.18:xt(-2.18,-2.02,en(140.1,140.5,b)),u=b=>b<=134?.95:b<=135.8?xt(.95,2.02,en(134,135.8,b)):b<=140.1?2.02:xt(2.02,1.9,en(140.1,140.5,b)),h=b=>xt(0,.006,en(123,124.2,b)),c=(b,M,S=0)=>{const[z,v]=S0(b,M);return[z,St(z,v)+S,v]},d=[],w=(b,M,S)=>{const z=Math.max(1,Math.ceil((M-b)/S));for(let v=0;v<z;v++)d.push(xt(b,M,v/z))};w(123,134,.5),w(134,134.58,.3),w(134.58,135.8,.3),w(135.8,140.1,.45),w(140.1,140.5,.25),d.push(140.5);for(let b=0;b+1<d.length;b++){const M=d[b],S=d[b+1],z=p(M),v=u(M),y=p(S),P=u(S),A=h(M),_=h(S),T=[z,z*.5,0,v*.5,v],I=[y,y*.5,0,P*.5,P];for(let D=0;D<4;D++)Pn(s,c(M,T[D],A),c(M,T[D+1],A),c(S,I[D+1],_),c(S,I[D],_));const G=c(M,z,A),E=c(S,y,_),j=c(M,v,A),L=c(S,P,_);s.quad([E[0],E[1]-.45,E[2]],[G[0],G[1]-.45,G[2]],G,E),s.quad([j[0],j[1]-.45,j[2]],[L[0],L[1]-.45,L[2]],L,j)}{const M=h(140.5),S=c(140.5,p(140.5),M),z=c(140.5,u(140.5),M);s.quad([z[0],z[1]-.45,z[2]],[S[0],S[1]-.45,S[2]],S,z)}const i=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const b of i)for(let M=0;M<b.segs;M++){const S=xt(b.o0,b.o1,M/b.segs),z=xt(b.o0,b.o1,(M+1)/b.segs);Y0(a,[c(b.s0,S,.011),c(b.s0,z,.011),c(b.s1,z,.011),c(b.s1,S,.011)],.04)}const g=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const b of g){const M=b.ls*.5,S=b.lo*.5;Y0(f,[c(b.s-M,b.o-S,.012),c(b.s-M,b.o+S,.012),c(b.s+M,b.o+S,.012),c(b.s+M,b.o-S,.012)],.03);const z=M-.035,v=S-.035,y=b.kind==="concrete"?l:f,P=b.kind==="concrete"?.015:.014;Y0(y,[c(b.s-z,b.o-v,P),c(b.s-z,b.o+v,P),c(b.s+z,b.o+v,P),c(b.s+z,b.o-v,P)],.025)}const x=(b,M,S,z,v,y)=>{for(let P=0;P<v;P++){const A=xt(b,M,P/v),_=xt(b,M,(P+1)/v);for(let T=0;T<y;T++){const I=xt(S,z,T/y),G=xt(S,z,(T+1)/y);Pn(m,c(A,I,.004),c(A,G,.004),c(_,G,.004),c(_,I,.004))}}};x(123,125.95,-4.85,-.95,4,4),x(125.95,134.58,-11.45,-.95,10,10)}{const s=o(n),a=o(t.base.painted),f=o(t.base.junctionStone),l=o(t.base.lawn),m=o(t.plaster);t2(s,Bn,.95,.95,1,2,(x,b)=>St(x,b)+.003,.45,m);for(const x of $d.flights){if(x.id==="picasso-path-cervantes-steps")continue;const b=x.foot,M=x.toward,S=n0(b,[M[0]-b[0],M[1]-b[1]]),z=0,v=x.risers,[y,P]=lt(S,z,0),[A,_]=lt(S,x.end,0),T=St(y,P),I=St(A,_),G=Math.max(.05,I-T),E=Math.min(T,I)-.25,j=-.95,L=x.across[1],D=(B,V,$)=>{const[K,ot]=lt(S,B,V);return[K,$,ot]};if(v[0]>z+.02){const B=T+.006;Y0(s,[D(z,j,B),D(z,L,B),D(v[0],L,B),D(v[0],j,B)],.032,B-.032),Y0(a,[D(z,j,B-.032),D(z,L,B-.032),D(v[0],L,B-.032),D(v[0],j,B-.032)],.1,E)}v.forEach((B,V)=>{const $=V+1<v.length?v[V+1]:x.end,[K,ot]=lt(S,$,(j+L)*.5),yt=T+G*(V+1)/v.length+.008,ft=V+1===v.length?I+.008:Math.max(yt,St(K,ot)+.008),Tt=ft-.032;Y0(a,[D(B,j,Tt),D(B,L,Tt),D($,L,Tt),D($,j,Tt)],.1,E);const Yt=Math.min(B+.085,$);Y0(f,[D(B,j,ft),D(B,L,ft),D(Yt,L,ft),D(Yt,j,ft)],.032,Tt),$>Yt+.005&&Y0(s,[D(Yt,j,ft),D(Yt,L,ft),D($,L,ft),D($,j,ft)],.032,Tt)});const q=L,C=.95,N=8,F=Math.max(.1,x.end-z),U=B=>{const V=wo((B-z)/F,0,1),[$,K]=lt(S,B,(q+C)*.5),ot=xt(T,I,V);return V<=.001||V>=.999?ot+.006:Math.max(ot,St($,K))+.008};for(let B=0;B<N;B++){const V=xt(z,x.end,B/N),$=xt(z,x.end,(B+1)/N),K=U(V),ot=U($);Y0(s,[D(V,q,K),D(V,C,K),D($,C,ot),D($,q,ot)],.038),Y0(a,[D(V,q,K-.038),D(V,C,K-.038),D($,C,ot-.038),D($,q,ot-.038)],.1,E)}}const{offset:p,thickness:u,coping:h,below:c}=A1.wall,d=A1.lawnBelowPath;for(const[x,b]of A1.spans){const M=Math.max(2,Math.ceil((b-x)/1)),S=Array.from({length:M+1},(z,v)=>{const y=xt(x,b,v/M),P=ap(y),A=un(y,P),_=un(y,p),T=un(y,p+u),I=un(y,Math.max(p+u+.3,P-.95)),G=St(A[0],A[1])-d,E=St(_[0],_[1]),j=Math.min(E,G)-c,L=Math.max(G,E+.08)+h;return{outer:_,inner:T,edge:I,lawnY:G,footY:j,wallTopY:L}});ka(m,S.map(z=>({left:z.outer,right:z.inner,base:z.footY,top:z.wallTopY})));for(let z=0;z+1<S.length;z++){const v=S[z],y=S[z+1],P=[(v.inner[0]+v.edge[0])*.5,(v.inner[1]+v.edge[1])*.5],A=[(y.inner[0]+y.edge[0])*.5,(y.inner[1]+y.edge[1])*.5];Pn(l,[v.inner[0],v.lawnY,v.inner[1]],[P[0],v.lawnY,P[1]],[A[0],y.lawnY,A[1]],[y.inner[0],y.lawnY,y.inner[1]]),Pn(l,[P[0],v.lawnY,P[1]],[v.edge[0],v.lawnY,v.edge[1]],[y.edge[0],y.lawnY,y.edge[1]],[A[0],y.lawnY,A[1]])}for(const z of[S[0],S[S.length-1]]){const v=O1([z.inner,z.edge],1,!1).map(P=>P.p),y=xc(v,!1);ka(m,v.map((P,A)=>{const _=y[A].nx*.09,T=y[A].nz*.09,I=Math.min(St(P[0],P[1]),z.lawnY)-c;return{left:[P[0]-_,P[1]-T],right:[P[0]+_,P[1]+T],base:I,top:Math.max(z.lawnY+h,I+.08)}}))}}const w=qo("picasso-west-lawn-strip");_o(l,w,1.5,(x,b)=>St(x,b)+.04),ys(m,w,.12,.06,.45,St,!0,1);const i=qo("picasso-west-brick-path"),g=o(t.base.terracotta);_o(g,i,1.5,(x,b)=>St(x,b)+.012),qs(g,i,1.5,(x,b)=>St(x,b)+.012,.45);{const x=[i[1],i[2],i[3]],b=o(t.concrete),M=o(t.base.pot);ys(b,x,.18,.018,.22,St,!1,.8);const S=.09,z=.11,v=.094;for(let y=0;y+1<x.length;y++){const P=x[y],A=x[y+1],_=Math.hypot(A[0]-P[0],A[1]-P[1]);if(_<.05)continue;const T=n0(P,[A[0]-P[0],A[1]-P[1]]),I=Math.max(1,Math.floor(_/z));for(let G=0;G<I;G++){const E=(G+.5)*(_/I)-v*.5,j=E+v,L=(D,q)=>{const[C,N]=lt(T,D,q);return[C,St(C,N)+.03,N]};Y0(M,[L(E,-S),L(E,S),L(j,S),L(j,-S)],.06)}}}}{const s=o(t.asphalt),a=o(t.asphaltStripe),f=o(t.disabledBlue),l=o(t.concrete),m=o(t.plaster),p=o(t.base.soil),u=o(t.base.lawn),h=o(t.base.terracotta);_o(s,Ja,2,(_,T)=>St(_,T)),qs(s,Ja,2,(_,T)=>St(_,T),.45),_o(s,Qa,2,(_,T)=>St(_,T)-.002),qs(s,Qa,2,(_,T)=>St(_,T)-.002,.45);const c=(_,T)=>St(_,T)+.016,d=.11;for(const[_,T]of[[2,74],[79,97.5]]){Go(a,Hn,_,T,2.95-d*.5,2.95+d*.5,1.2,.2,c);const I=Math.round((T-_)/2.5);for(let G=0;G<=I;G++){const E=G===I?T:_+G*2.5;Go(a,Hn,E-d*.5,E+d*.5,2.95-4.8,2.95,.2,1.2,c)}}const[w,i]=Oo.centreRow.points,g=Math.hypot(i[0]-w[0],i[1]-w[1]),x=n0(w,[i[0]-w[0],i[1]-w[1]]),b=r.map(([_,T])=>Pe(x,_,T)[0]),M=(_,T)=>b.some(I=>Math.abs(_-I)<T),S=Math.ceil(g/1);for(let _=0;_<S;_++){const T=xt(0,g,_/S),I=xt(0,g,(_+1)/S);M((T+I)*.5,.65)||Go(a,x,T,I,-.06,.06,1,.2,c)}const z=Math.floor(g/2.5);for(let _=0;_<=z;_++){const T=Math.min(g,_*2.5);M(T,.85)||(Go(a,x,T-d*.5,T+d*.5,-4.8,0,.2,1.2,c),Go(a,x,T-d*.5,T+d*.5,0,4.8,.2,1.2,c))}const[v,y]=Oo.southRow.points,P=n0(v,[y[0]-v[0],y[1]-v[1]]),A=[0,3.2,6.4,8.9,11.4,14];Go(a,P,0,14,2.2-d*.5,2.2+d*.5,1,.2,c);for(const _ of A)Go(a,P,_-d*.5,_+d*.5,-2.5,2.2,.2,1.2,c);for(const[_,T]of[[0,3.2],[3.2,6.4]]){const I=(_+T)*.5,G=-.25,E=.68;Go(f,P,I-E,I+E,G-E,G+E,E,E,c);const j=(C,N)=>St(C,N)+.02,L=.09;Go(a,P,I-E-L,I+E+L,G-E-L,G-E,E,.1,j),Go(a,P,I-E-L,I+E+L,G+E,G+E+L,E,.1,j),Go(a,P,I-E-L,I-E,G-E,G+E,.1,E,j),Go(a,P,I+E,I+E+L,G-E,G+E,.1,E,j);const D=(C,N)=>{const[F,U]=lt(P,I-C,G+N);return[F,j(F,U),U]},q=(C,N,F,U)=>{Pn(a,D(C,F),D(N,F),D(N,U),D(C,U))};{const B=D(-.1,.34);for(let V=0;V<8;V++){const $=V/8*Math.PI*2,K=(V+1)/8*Math.PI*2,ot=D(-.1+Math.cos($)*.075,.34+Math.sin($)*.075),yt=D(-.1+Math.cos(K)*.075,.34+Math.sin(K)*.075);Ei(a,B,ot,yt,[B[0],B[2]],[ot[0],ot[2]],[yt[0],yt[2]])}}q(-.14,-.055,-.04,.23),q(-.08,.16,.07,.145),q(-.14,.21,-.06,.02),Pn(a,D(.14,-.02),D(.22,-.02),D(.34,-.34),D(.26,-.34)),q(.26,.4,-.34,-.265);{const B=115*Math.PI/180,V=348*Math.PI/180,$=12;for(let K=0;K<$;K++){const ot=xt(B,V,K/$),yt=xt(B,V,(K+1)/$),ft=Math.cos(ot),Tt=Math.sin(ot),Yt=Math.cos(yt),Xt=Math.sin(yt);Pn(a,D(-.1+ft*.14,-.17+Tt*.14),D(-.1+ft*.22,-.17+Tt*.22),D(-.1+Yt*.22,-.17+Xt*.22),D(-.1+Yt*.14,-.17+Xt*.14))}}}{const E=F=>-.32*Math.sin(wo((F-1.5)/7,0,1)*Math.PI),j=F=>{const[U,B]=lt(P,F,1.95),V=St(U,B)+.008,$=2.38+E(F),K=Math.max($+.92,3.28),[ot,yt]=lt(P,F,$),[ft,Tt]=lt(P,F,K),Yt=Math.max(St(ot,yt)+.28,St(ft,Tt)+.16);return{yFoot:V,yTop:Yt}},L=j(2.452),D=j(3.948),q=Math.min(L.yFoot,D.yFoot)-.14,C=(F,U,B,V)=>{const[$,K]=lt(P,F,U);return[$,xt(V.yFoot,V.yTop,B),K]},N=4;for(let F=0;F<N;F++){const U=F/N,B=(F+1)/N,V=xt(1.95,3.25,U),$=xt(1.95,3.25,B);Y0(l,[C(2.452,V,U,L),C(2.452,$,B,L),C(3.948,$,B,D),C(3.948,V,U,D)],.14,q)}}{const[_,T]=go.binYard.front,I=n0(_,[T[0]-_[0],T[1]-_[1]]);Go(a,I,5.2,7.3,-2.35,-2.25,1,.1,c),Go(a,I,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const T=C2,G=T-.24,[E,j]=$r,L=Array.from({length:36},(N,F)=>{const U=F/36*Math.PI*2,B=Math.cos(U),V=Math.sin(U),$=[E+B*T,j+V*T],K=[E+B*G,j+V*G],ot=St($[0],$[1]),yt=St(K[0],K[1]);return{left:$,right:K,base:Math.min(ot,yt)-.12,top:Math.max(ot,yt)+.18}});Ah(m,L);const D=3,q=(N,F)=>{const U=F/36*Math.PI*2,B=E+Math.cos(U)*N,V=j+Math.sin(U)*N;return[B,St(B,V)+.14,V]},C=[E,St(E,j)+.14,j];for(let N=0;N<36;N++){const F=(N+1)%36,U=(G+.02)/D,B=q(U,N),V=q(U,F);Ei(p,C,V,B,[E,j],[V[0],V[2]],[B[0],B[2]]);for(let $=1;$<D;$++){const K=(G+.02)*$/D,ot=(G+.02)*($+1)/D;Pn(p,q(K,N),q(ot,N),q(ot,F),q(K,F))}}}for(const[_,T]of r){const I={ox:_,oz:T,ax:x.ax,az:x.az,cx:x.cx,cz:x.cz},G=.44,E=[lt(I,-G,-G),lt(I,G,-G),lt(I,G,G),lt(I,-G,G)];ys(m,E,.12,.16,.1,St,!0,.5);const j=.4,L=St(_,T)+.13,D=(q,C)=>{const[N,F]=lt(I,q,C);return[N,L,F]};Y0(p,[D(-j,-j),D(-j,j),D(j,j),D(j,-j)],.14)}{const _=qo("picasso-gatehouse-island"),T=qo("picasso-gatehouse-lawn");_o(h,_,1.5,(G,E)=>St(G,E)+.15),ys(m,_,.18,.165,.12,St,!0,.8),_o(u,T,1.2,(G,E)=>St(G,E)+.195),ys(m,T,.14,.215,.08,St,!0,.8);const I=qo("picasso-entry-planter");_o(p,I,1,(G,E)=>St(G,E)+.22),ys(m,I,.18,.25,.12,St,!0,.7)}}{const s=o(t.azulejo),a=o(t.base.terracotta),f=o(t.plaster),l=o(t.base.soil),m=o(t.gravel),p=o(t.base.coping),u=o(t.base.poolTile),[h,c]=Oo.southRow.points,d=n0(h,[c[0]-h[0],c[1]-h[1]]),w=[-d.cx,0,-d.cz],i=-1.2,g=2.45,x=3.95,b=13.4,M=E=>{const j=wo((E-1.5)/7,0,1);return-.32*Math.sin(j*Math.PI)},S=E=>{const j=2.38+M(E),L=j+.44,D=Math.max(L+.48,3.28),[q,C]=lt(d,E,j),[N,F]=lt(d,E,L),[U,B]=lt(d,E,D),V=St(q,C),$=Math.max(V+.28,St(U,B)+.16),K=(V+$)*.5;return{c1:j,c2:L,c3:D,x1:q,z1:C,x2:N,z2:F,x3:U,z3:B,y0:V,y1:K,y2:$}},z=[[i,g,8],[x,b,20]];for(const[E,j,L]of z){for(let D=0;D<L;D++){const q=xt(E,j,D/L),C=xt(E,j,(D+1)/L),N=S(q),F=S(C);pa(s,[N.x1,N.y0-.02,N.z1],[F.x1,F.y0-.02,F.z1],[F.x1,F.y1-.025,F.z1],[N.x1,N.y1-.025,N.z1],[q,0],[C,0],[C,.154],[q,.154],w);const[U,B]=lt(d,q,N.c1-.02),[V,$]=lt(d,C,F.c1-.02);Y0(a,[[U,N.y1,B],[N.x2,N.y1,N.z2],[F.x2,F.y1,F.z2],[V,F.y1,$]],.032),pa(s,[N.x2,N.y1,N.z2],[F.x2,F.y1,F.z2],[F.x2,F.y2-.025,F.z2],[N.x2,N.y2-.025,N.z2],[q,0],[C,0],[C,.154],[q,.154],w);const[K,ot]=lt(d,q,N.c2-.02),[yt,ft]=lt(d,C,F.c2-.02);Y0(a,[[K,N.y2,ot],[N.x3,N.y2,N.z3],[F.x3,F.y2,F.z3],[yt,F.y2,ft]],.035)}for(const[D,q]of[[E,E+.06],[j-.06,j]]){const C=S(D),N=S(q),F=Math.min(C.y0,N.y0)-.14,U=(B,V,$)=>{const[K,ot]=lt(d,B,V);return[K,$,ot]};Y0(f,[U(D,C.c1+.004,C.y1-.025),U(D,C.c2+.004,C.y1-.025),U(q,N.c2+.004,N.y1-.025),U(q,N.c1+.004,N.y1-.025)],.12,F),Y0(f,[U(D,C.c2+.004,C.y2-.025),U(D,C.c3,C.y2-.025),U(q,N.c3,N.y2-.025),U(q,N.c2+.004,N.y2-.025)],.14,F)}}const v=Qo.parterre.corners,y=qo("picasso-formal-garden-courtyard"),[P]=Pe(d,$s[0][0],$s[0][1]),[A]=Pe(d,$s[1][0],$s[1][1]),_=[lt(d,P,3.25),lt(d,A,3.25),y[1],y[0],y[10],y[9],$s[3],$s[4]],T=(E,j)=>{const[L,D]=Pe(d,E,j),q=St(E,j);if(L>=i-.5&&L<=b+.5&&D<5.65){const C=S(wo(L,i,b)),N=Math.max(.02,C.y2-St(C.x3,C.z3));return q+xt(N,.02,en(3.25,5.65,D))}return q+.02};_o(a,_,1.8,T),qs(a,_,1.8,T,.45),_o(a,y,1.8,(E,j)=>St(E,j)+.02,[v]),qs(a,y,1.8,(E,j)=>St(E,j)+.02,.45);const I=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];ys(f,I,.2,.24,.12,St,!0,.7),_o(l,ti(I,.08),1,(E,j)=>St(E,j)+.18);const G=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];ys(f,G,.2,.24,.12,St,!0,.7),_o(l,ti(G,.08),1,(E,j)=>St(E,j)+.18),ys(f,v,Qo.parterre.kerb.width,Qo.parterre.kerb.height,.14,St,!0,.9),_o(m,ti(v,Qo.parterre.kerb.width*.45),1.5,(E,j)=>St(E,j)+.04);{const{centre:E,outerRadius:j,rimHeight:L,tierHeight:D}=Qo.parterre.fountain,[q,C]=E,N=St(q,C)+.04,F=j-.2,U=[[j+.04,-.1],[j,L-.06],[j+.05,L-.05],[j+.05,L],[F-.02,L],[F-.02,L-.06],[F,L-.06],[F,.08]];e2(p,q,N,C,U,32),o2(u,q,N+L-.08,C,F-.01,32),e2(p,q,N,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,D],[0,D]],24),o2(u,q,N+.92,C,.56,24)}}{const s=o(t.asphalt),a=o(t.concrete),f=o(t.laneConcrete),l=o(t.base.junctionStone),m=o(t.base.ironBlack),p=o(t.castIronGrate),u=o(t.base.terracotta),h=[Vr[0],...Fr];t2(s,h,3.2,3.2,1.5,4,St,.45),Go(s,as,0,24,-12,-3,2,2.25,(b,M)=>St(b,M)-.005,(b,M,S,z)=>[S,z]);const c=qo("picasso-hotel-apron");_o(s,c,2,(b,M)=>St(b,M)-.004),qs(s,c,2,(b,M)=>St(b,M)-.004,.45);const d=qo("picasso-beach-road-forecourt");_o(s,d,2,(b,M)=>St(b,M)-.004),qs(s,d,2,(b,M)=>St(b,M)-.004,.45);{const b=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],M=(S,z)=>{const[v]=N1(S,z),[y,P]=so(wo(v,24,68),7.2);return Math.min(St(S,z),St(y,P)+.08)-.007};_o(s,b,1.5,M),qs(s,b,1.5,M,.55)}const w=qo("picasso-service-pavement");_o(a,w,1.2,(b,M)=>St(b,M)+.12),qs(a,w,1.2,(b,M)=>St(b,M)+.12,.48);const i=[w[0],w[14],w[13],w[12]];ys(l,i,.14,.125,.45,St,!1,.8);{const b=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],M=[];for(let v=0;v+1<b.length;v++){const[y,P,A,_]=b[v],[T,I,G,E]=b[v+1],j=Math.max(2,Math.ceil((T-y)/1.4));for(let L=0;L<j;L++){const D=L/j,q=(L+1)/j,C=xt(y,T,D),N=xt(y,T,q),F=xt(P,I,D),U=xt(P,I,q),B=xt(A,G,D),V=xt(A,G,q),$=St(...so(C,F))+xt(_,E,D),K=St(...so(N,U))+xt(_,E,q),[ot,yt]=so(C,F),[ft,Tt]=so(N,U),[Yt,Xt]=so(C,B),[ze,Et]=so(N,V);v===0&&L===0&&M.push([ot,yt]),M.push([ft,Tt]),Y0(a,[[Yt,$,Xt],[ot,$,yt],[ft,K,Tt],[ze,K,Et]],.52)}}ys(l,M,.14,.09,.48,St,!1,.8);const S=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],z=[];for(let v=0;v+1<S.length;v++){const y=S[v],P=S[v+1],A=Math.hypot(P[0]-y[0],P[1]-y[1]);if(A<.05)continue;const _=n0(y,[P[0]-y[0],P[1]-y[1]]),T=Math.max(2,Math.ceil(A/1.4));for(let I=0;I<T;I++){const G=xt(0,A,I/T),E=xt(0,A,(I+1)/T),[j,L]=lt(_,G,-.78),[D,q]=lt(_,E,-.78),[C,N]=lt(_,G,.3),[F,U]=lt(_,E,.3),B=St(j,L)+.06,V=St(D,q)+.06;I===0&&z.push([j,L]),z.push([D,q]),Y0(a,[[C,B,N],[j,B,L],[D,V,q],[F,V,U]],.52)}}ys(l,z,.14,.07,.48,St,!1,.8)}{const b=go.binStoreDetails.street.ramp,M=.13,S=M+b.width,z=4,v=(y,P,A)=>{const[_,T]=so(y,P);return[_,St(_,T)+A,T]};for(let y=0;y<z;y++){const P=xt(b.to,b.from,y/z),A=xt(b.to,b.from,(y+1)/z),_=xt(.01,b.rise,y/z),T=xt(.01,b.rise,(y+1)/z);Y0(a,[v(P,S,_),v(P,M,_),v(A,M,T),v(A,S,T)],.14)}Y0(a,[v(0,S,b.rise),v(0,M,b.rise),v(1.55,M,b.rise),v(1.55,S,b.rise)],.14)}const g=qo("picasso-beach-lane-concrete");_o(a,g,1.6,(b,M)=>St(b,M)-.008),qs(a,g,1.6,(b,M)=>St(b,M)-.008,.45),Go(f,$a,0,Ba,-1.7,1.7,1,.85,(b,M)=>St(b,M)+.004,(b,M)=>[b,-M]);{const b=Ba-.55,M=Math.ceil(b/1),S=(z,v,y)=>{const[P,A]=Ls(z,v);return[P,St(P,A)+y,A]};for(let z=0;z<M;z++){const v=xt(0,b,z/M),y=xt(0,b,(z+1)/M);Y0(a,[S(v,-1.65,.12),S(v,-2.95,.12),S(y,-2.95,.12),S(y,-1.65,.12)],.48)}ys(l,[Ls(0,-1.65),Ls(b,-1.65)],.14,.125,.45,St,!1,1)}const x=(b,M,S,z)=>{const v=S*.5,y=z*.5,P=M-v,A=M+v,_=b-y,T=b+y,I=(V,$)=>St(...Ls(V,$)),[G,E,j,L]=[I(_,P),I(_,A),I(T,P),I(T,A)],D=(V,$,K)=>{const[ot,yt]=Ls(V,$),ft=($-P)/(A-P);return[ot,xt(xt(G,E,ft),xt(j,L,ft),(V-_)/(T-_))+K,yt]},q=.035,C=Math.max(4,Math.round(S/.5));Y0(m,[D(_,A,.008),D(_,P,.008),D(T,P,.008),D(T,A,.008)],.045),Y0(m,[D(_,A,.015),D(_,P,.015),D(_+q,P,.015),D(_+q,A,.015)],.04),Y0(m,[D(T-q,A,.015),D(T-q,P,.015),D(T,P,.015),D(T,A,.015)],.04),Y0(m,[D(_,P+q,.015),D(_,P,.015),D(T,P,.015),D(T,P+q,.015)],.04),Y0(m,[D(_,A,.015),D(_,A-q,.015),D(T,A-q,.015),D(T,A,.015)],.04);const N=P+q,F=A-q,U=_+q,B=T-q;for(let V=0;V<C;V++){const $=xt(N,F,V/C),K=xt(N,F,(V+1)/C),ot=V/C*S,yt=(V+1)/C*S;Qr(p,D(U,$,.016),D(U,K,.016),D(B,K,.016),D(B,$,.016),[ot,0],[yt,0],[yt,.5],[ot,.5])}};x(16,0,3.3,.38);{const[b,M]=gn.mouth.grate.centre,[S,z]=Pe($a,b,M);x(S,-z,gn.mouth.grate.length,gn.mouth.grate.width)}Go(u,$a,34.95,Ba,-5.5,6.5,.55,.85,(b,M)=>St(b,M)-.02,(b,M,S,z)=>[S,z]),Go(u,$a,Ba,40,-5.5,6.5,.85,.85,(b,M)=>St(b,M)+.003,(b,M,S,z)=>[S,z]),qs(u,[Ls(34.95,5.5),Ls(34.95,-6.5),Ls(40,-6.5),Ls(40,5.5)],1.5,(b,M)=>St(b,M)-.02,.45)}{const s=o(e),a=[Vr[0],...Fr],f=[S0(123,0),S0(140.5,0)],l=qo("picasso-service-pavement"),m=[Ja,Qa,$s,qo("picasso-formal-garden-courtyard"),l,qo("picasso-hotel-apron"),qo("picasso-beach-road-forecourt"),qo("picasso-beach-lane-concrete"),qo("picasso-west-lawn-strip"),qo("picasso-west-brick-path")],p=(M,S)=>{let z=Math.min(Math.max(0,vs(M,S,a)-3.2),Math.max(0,vs(M,S,Bn)-1),Math.max(0,vs(M,S,F1)-3),Math.max(0,vs(M,S,f)-2.2));if(z>0){for(const j of m)if(z=Math.min(z,np(M,S,j)),z===0)break}const v=en(-112,-118,M)*en(-32,-38,S),y=xt(.1,.12,v);let P=z<=4?.35:xt(.35,y,en(4,8,z)),A=St(M,S);const[_,T]=N1(M,S),I=M>=-15&&M<=12&&S>=45&&S<=78,G=_>=20&&_<=78&&T>=-4&&T<=8;if((I||G)&&(P=Math.max(P,.45),G||T<=9.5)){const[j,L]=so(wo(_,20,74),7.5);A=Math.min(A,St(j,L))}let E=A-P;return S>=100&&M>=10?E=Math.min(E,-2.65):S>=102.5&&M>=-60&&(E=Math.min(E,-2.05)),E},u=S0(123,-6),h=S0(123,3),c=Math.max(-75,S0(123,0)[0]+18),d=[u,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Lo.z0],[Lo.x1,Lo.z0],[Lo.x1,Lo.z1],[-84,Lo.z1],[-84,34],h];_o(s,d,2,p,[l]);const w=(M,S,z)=>{const v=O1(M,S,!1),y=(P,A,_,T,I,G,E,j,L)=>{const D=Math.max(I,E),q=Math.max(G,j),C=Math.min(I,E)-.04,N=Math.min(G,j)-.04,U=I+G>=E+j?L:[-L[0],0,-L[2]];pa(s,[P[0],C,P[1]],[A[0],N,A[1]],[A[0],q,A[1]],[P[0],D,P[1]],[_,C],[T,N],[T,q],[_,D],U)};for(let P=0;P+1<v.length;P++){const A=v[P].p,_=v[P+1].p,T=v[P].s,I=v[P+1].s,G=_[0]-A[0],E=_[1]-A[1],j=Math.hypot(G,E);if(j<1e-5)continue;const L=[-E/j,0,G/j],D=p(A[0],A[1]),q=p(_[0],_[1]),C=z(A[0],A[1]),N=z(_[0],_[1]),F=D-C,U=q-N;if(F*U<-1e-6){const B=-F/(U-F),V=[xt(A[0],_[0],B),xt(A[1],_[1],B)],$=xt(T,I,B),K=xt(D,q,B);y(A,V,T,$,D,K,C,K,L),y(V,_,$,I,K,q,K,N,L)}else y(A,_,T,I,D,q,C,N,L)}};w([[-145,-35],[-118,-35],u],1,()=>0),w([h,[-84,34],[-84,Lo.z1],[c,Lo.z1]],1,()=>0);const i=-.27-.014,g=[-6,-5,-4,-3,-2,-1,0,1,2,3],x=g.map(M=>S0(123,M)),b=M=>M<=-5?xt(0,i,wo(M+6,0,1)):M>=2?xt(i,0,wo(M-2,0,1)):i;for(let M=0;M+1<g.length;M++){const S=g[M],z=g[M+1],v=x[M],y=x[M+1],P=y[0]-v[0],A=y[1]-v[1],_=Math.hypot(P,A);if(_<1e-5)continue;const T=[-A/_,0,P/_],I=p(v[0],v[1]),G=p(y[0],y[1]),E=b(S),j=b(z),L=I-E,D=G-j,q=(C,N,F,U,B,V,$,K)=>{const ot=Math.max(B,$),yt=Math.max(V,K),ft=Math.min(B,$)-.04,Tt=Math.min(V,K)-.04,Yt=B+V>=$+K?T:[-T[0],0,-T[2]];pa(s,[C[0],ft,C[1]],[N[0],Tt,N[1]],[N[0],yt,N[1]],[C[0],ot,C[1]],[F,ft],[U,Tt],[U,yt],[F,ot],Yt)};if(L*D<-1e-6){const C=-L/(D-L),N=[xt(v[0],y[0],C),xt(v[1],y[1],C)],F=xt(S,z,C),U=xt(I,G,C);q(v,N,S,F,I,U,E,U),q(N,y,F,z,U,G,U,j)}else q(v,y,S,z,I,G,E,j)}}{const s=o(t.sea),a=-120,f=220,l=106,m=330,p=-2.6,u=1.2,h=12,c=8;for(let d=0;d<h;d++){const w=xt(a,f,d/h),i=xt(a,f,(d+1)/h);for(let g=0;g<c;g++){const x=xt(l,m,g/c),b=xt(l,m,(g+1)/c),M=xt(p,u,g/c),S=xt(p,u,(g+1)/c);Qr(s,[w,M,x],[i,M,x],[i,S,b],[w,S,b],[w,x],[i,x],[i,b],[w,b])}}}}const mo=`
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
`;function cp(t){if(typeof document>"u")return Ce({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(a,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let f=64;f<o.width;f+=64)n.beginPath(),n.moveTo(f,8),n.lineTo(f,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const r=new Y1(o);r.anisotropy=4,r.needsUpdate=!0;const s=Ce({key:`x3-sign-${t}`,uniforms:{uSign:{value:r}},surface:mo+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return s.name=`x3-sign-${t}`,s}function ip(t){const o=new Map,e=A=>{let _=o.get(A);return _||(_=cp(A),o.set(A,_)),_},n=Ce({key:"x3-asphalt",surface:mo+`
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
}`}),r=Ce({key:"x3-stripe",surface:mo+`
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
}`}),s=Ce({key:"x3-blue-paint",surface:mo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grit = vnoise2(wp.xz * 140.0);
  float wear = fbm2(wp.xz * 3.0);
  s.albedo = mix(vec3(0.14, 0.33, 0.56), vec3(0.24, 0.48, 0.74), wear) * (0.88 + 0.20 * grit);
  s.emissive = x3Bounce(s.albedo, wn, 0.64);
  s.rough = 0.82;
  s.height = 0.0011 * grit;
  return s;
}`}),a=Ce({key:"x3-concrete",surface:mo+`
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
}`}),f=Ce({key:"x3-lane-concrete",surface:mo+`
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
}`}),l=Ce({key:"x3-azulejo",surface:mo+`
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
}`}),m=Ce({key:"x3-gravel",surface:mo+`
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
}`}),p=Ce({key:"x3-bin-dado",surface:mo+`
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
}`}),u=Ce({key:"x3-plaster",surface:mo+`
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
}`}),h=Ce({key:"x3-sandstone",surface:mo+`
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
}`}),c=Ce({key:"x3-red-stripe",surface:mo+`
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
}`}),d=Ce({key:"x3-blue-bollard",surface:mo+`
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
}`}),w=Ce({key:"x3-car-paint",surface:mo+`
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
}`}),i=Ce({key:"x3-car-glass",surface:mo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),g=Ce({key:"x3-tyre",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.055, 0.055, 0.06) * (0.85 + 0.25 * vnoise(wp * 45.0));
  s.rough = 0.92;
  return s;
}`}),x=Ce({key:"x3-yellow-bin",surface:mo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.86, 0.66, 0.05) * (0.86 + 0.20 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.50;
  return s;
}`}),b=Ce({key:"x3-green-igloo",surface:mo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),M=Ce({key:"x3-grey-bin",surface:mo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),S=Ce({key:"x3-maroon-metal",surface:mo+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),z=Ce({key:"x3-foliage",params:{side:To},translucency:!0,surface:mo+`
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
}`}),v=Ce({key:"x3-sea",surface:`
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
}`}),y=Ce({key:"x3-breeze-block",surface:mo+`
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
}`}),P=Ce({key:"x3-cast-grate",surface:mo+`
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
}`});return{base:t,asphalt:n,asphaltStripe:r,disabledBlue:s,concrete:a,laneConcrete:f,azulejo:l,gravel:m,binDado:p,plaster:u,sandstone:h,redStripe:c,blueBollard:d,carPaint:w,carGlass:i,tyre:g,yellowBin:x,greenIgloo:b,greyBin:M,maroonMetal:S,leaf:z,sea:v,breezeBlock:y,castIronGrate:P,sign:e}}const Pt=(t,o,e)=>new st(t,o,e);function lp(t,o,e){let n=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[a,f]=e[s],[l,m]=e[s+1],p=l-a,u=m-f,h=p*p+u*u,c=h>1e-9?Math.max(0,Math.min(1,((t-a)*p+(o-f)*u)/h)):0,d=a+p*c,w=f+u*c,i=(t-d)*(t-d)+(o-w)*(o-w);i<r&&(r=i,n=[d,w])}return n}function ei(t,o){const[e,n]=lp(t,o,Bn);return St(e,n)-.03}function $0(t,o,e,n,r,s,a,f,l,m,p){const u=-r,h=n,c=(d,w,i)=>[o+n*d+u*i,w,e+r*d+h*i];t.quad(c(s,m,l),c(a,m,l),c(a,p,l),c(s,p,l)),t.quad(c(a,m,f),c(s,m,f),c(s,p,f),c(a,p,f)),t.quad(c(a,m,l),c(a,m,f),c(a,p,f),c(a,p,l)),t.quad(c(s,m,f),c(s,m,l),c(s,p,l),c(s,p,f)),t.quad(c(s,p,l),c(a,p,l),c(a,p,f),c(s,p,f)),t.quad(c(s,m,f),c(a,m,f),c(a,m,l),c(s,m,l))}function es(t,o,e){const[n,r,s,a]=o,[f,l,m,p]=e;t.quad(a,s,m,p),t.quad(r,n,f,l),t.quad(s,r,l,m),t.quad(n,a,p,f),t.quad(p,m,l,f),t.quad(n,r,s,a)}function bc(t,o,e,n,r,s,a,f){const l=new st(-Math.sin(e),0,Math.cos(e)).multiplyScalar(r*.5),m=o.clone().add(new st(Math.cos(e)*n,s-a,Math.sin(e)*n)),p=o.clone().lerp(m,.48);p.y+=a*.28,t.seed=f,t.quad(D0(o),D0(p.clone().add(l)),D0(m),D0(p.sub(l)))}function to(t,o,e,n,r,s,a,f){const l=e.clone().normalize(),m=Math.abs(l.y)>.92?Pt(1,0,0):Pt(0,1,0),p=l.clone().cross(m).normalize(),u=p.clone().cross(l).normalize(),h=Math.cos(s),c=Math.sin(s),d=p.clone().multiplyScalar(h).addScaledVector(u,c).multiplyScalar(r*.5),w=u.clone().multiplyScalar(h).addScaledVector(p,-c),i=o.clone().addScaledVector(l,n),g=o.clone().addScaledVector(l,n*.48).addScaledVector(w,a);t.seed=f,t.quad(D0(o),D0(g.clone().add(d)),D0(i),D0(g.clone().sub(d)))}function tc(t,o,e,n,r,s,a,f,l,m,p){const u=n.clone().addScaledVector(r,s);Zt(t,n,u,.011,.004,4);for(let h=0;h<l;h++){const c=.25+.75*h/Math.max(1,l-1),d=n.clone().lerp(u,c),w=h*2.39996+e()*.55,i=a*k(e,.78,1.22),g=f*k(e,.8,1.2),x=i*k(e,.22,.65),b=i*k(e,.16,.44);bc(o,d,w,i,g,x,b,k(e,m,p))}}function sn(t,o,e,n,r,s,a,f=18,l){const m=l??St(r,s),p=n()*Math.PI*2,u=k(n,.18,.52),h=11;let c=Pt(r,m-.18,s);for(let i=1;i<=h;i++){const g=i/h,x=Math.sin(g*Math.PI*.78)*u,b=Pt(r+Math.cos(p)*x,m-.18+(a+.18)*g,s+Math.sin(p)*x),M=xt(.29,.145,(i-1)/h)*(i===1?1.12:1),S=xt(.29,.145,g)*(1+.05*(i%2*2-1));Zt(t,c,b,M,S,7),c=b}const d=c.clone().add(Pt(0,.34,0));Zt(t,c.clone().add(Pt(0,-.18,0)),d,.21,.16,7);for(let i=0;i<6;i++){const g=i/6*Math.PI*2+n()*.3,x=c.clone().add(Pt(Math.cos(g)*.14,-.08,Math.sin(g)*.14)),b=c.clone().add(Pt(Math.cos(g)*.44,-.68-n()*.28,Math.sin(g)*.44));Zt(t,x,b,.036,.012,4)}const w=c.clone().add(Pt(0,.18,0));for(let i=0;i<f;i++){const g=i<5?0:i<12?1:2,x=i*2.39996+n()*.28,b=Math.cos(x),M=Math.sin(x),S=-M,z=b,v=(g===0?1.85:g===1?2.55:2.35)*k(n,.88,1.14),y=g===0?1.35:g===1?.72:.12,P=g===0?-.15:g===1?-.85:-1.55,A=5;let _=w.clone();for(let T=1;T<=A;T++){const I=T/A,G=Math.sin(I*Math.PI*.85)*y+I*I*P,E=w.clone().add(Pt(b*v*I,G,M*v*I));Zt(o,_,E,xt(.028,.008,(T-1)/A),xt(.028,.005,I),4);const j=T===1?1:2;for(let L=0;L<j;L++){const D=(L+.5)/j,q=(T-1+D)/A;if(q<.16)continue;const C=_.clone().lerp(E,D),N=Math.sin(Math.min(1,(q-.12)/.88)*Math.PI),F=(.36+.44*N)*k(n,.88,1.12),U=.055+.03*N,B=k(n,.55,.88);for(const V of[-1,1]){const $=Pt(S*V*.76+b*.48,.24-.55*q,z*V*.76+M*.48).normalize(),K=C.clone().addScaledVector($,F*.52);K.y+=.05;const ot=C.clone().addScaledVector($,F);ot.y-=F*.36;const yt=Pt(b*U*.5,.02,M*U*.5);e.seed=B,e.quad(D0(C),D0(K.clone().add(yt)),D0(ot),D0(K.clone().sub(yt)))}}_=E}}}function Ea(t,o,e,n,r,s,a,f=0){const l=St(r,s)+f,m=1.05*a,p=Pt(r,l-.16-f,s),u=Pt(r+k(n,-.06,.06),l+m,s+k(n,-.06,.06));Zt(t,p,u,.19*a,.15*a,7);const h=13;for(let c=0;c<h;c++){const d=c*2.39996+n()*.25,w=c<4?.88:c<9?.52:.16,i=(.72+n()*.28)*a,g=Math.cos(d),x=Math.sin(d),b=u.clone().add(Pt(g*i*Math.cos(w),Math.sin(w)*i,x*i*Math.cos(w)));Zt(o,u,b,.022*a,.014*a,4);const M=(.62+n()*.16)*a;for(let S=-3;S<=3;S++){const z=d+S*.26,v=M*(1-Math.abs(S)*.07),y=(.24-Math.abs(S)*.04)*a,P=(.28+Math.abs(S)*.05)*a;bc(e,b,z,v,.095*a,y,P,k(n,.42,.78))}}}function hp(t,o,e,n,r,s,a=.16){const f=St(n,r),l=f+a,m=Pt(n,l+.68,r);Zt(t,Pt(n,f-.15,r),m,.19,.135,8);const p=Pt(n,l+s,r);Zt(o,m.clone().add(Pt(0,-.06,0)),p,.115,.062,6);for(let u=0;u<18;u++){const h=u*2.39996+k(e,-.18,.18),c=u/18,d=Pt(n+Math.cos(h)*.05,l+.56+c*.55,r+Math.sin(h)*.05),w=.28+k(e,.14,.62),i=n+Math.cos(h)*w,g=r+Math.sin(h)*w,x=Pt(i,d.y+k(e,.16,.34),g),b=l+s*k(e,.62,.98),M=Pt(i+Math.cos(h)*.05,b,g+Math.sin(h)*.05);if(Zt(o,d,x,.088,.072,6),Zt(o,x,M,.074,.042,6),u%2===0){const S=x.clone().lerp(M,.38),z=S.x+Math.cos(h+.35)*.22,v=S.z+Math.sin(h+.35)*.22,y=Pt(z,S.y+.16,v),P=Pt(z,b-k(e,.12,.36),v);Zt(o,S,y,.058,.048,6),Zt(o,y,P,.05,.03,6)}}}function oi(t,o,e,n,r,s,a=0){const f=St(n,r),l=Pt(n,f+a+.42*s,r);Zt(t,Pt(n,f-.14,r),l,.085*s,.065*s,6);for(let m=0;m<20;m++){const p=m/20,u=m*2.39996+e()*.2,h=(.58+.26*(1-Math.abs(p-.5)))*s,c=(.58*p-.06)*s,d=.07*s,w=l.clone().add(Pt(0,(p-.5)*.14*s,0));bc(o,w,u,h,.075*s,c,d,k(e,.32,.65))}}function ec(t,o,e,n,r,s=20,a=1,f=1){const l=r.length;if(l<2)return;const m=[];for(let h=0;h<l;h++){const c=r[Math.max(0,h-1)],d=r[Math.min(l-1,h+1)],w=d[0]-c[0],i=d[1]-c[1],g=Math.hypot(w,i)||1;m.push([i/g,-w/g])}const p=s+1,u=t.vertexCount;for(let h=0;h<l;h++){const[c,d]=r[h],[w,i]=m[h],g=f>1e-6?Math.max(0,Math.min(1,d/f)):0;for(let x=0;x<=s;x++){const b=x/s*Math.PI*2,M=Math.cos(b),S=Math.sin(b),z=x/s*a;t.vertex([o+M*c,e+d,n+S*c],c<1e-5?[0,i>=0?1:-1,0]:[M*w,i,S*w],z,g)}}for(let h=0;h+1<l;h++)for(let c=0;c<s;c++){const d=u+h*p+c,w=u+h*p+c+1,i=u+(h+1)*p+c,g=u+(h+1)*p+c+1;t.tri(w,d,i),t.tri(w,i,g)}}function Ta(t,o,e,n,r,s,a,f=10,l=6){const m=f+1,p=t.vertexCount;for(let u=0;u<=l;u++){const h=-Math.PI*.5+u/l*Math.PI,c=Math.cos(h),d=Math.sin(h);for(let w=0;w<=f;w++){const i=w/f*Math.PI*2,g=Math.cos(i),x=Math.sin(i),b=g*c,M=d,S=x*c;t.vertex([o+b*r,e+M*s,n+S*a],[b,M,S],w/f,u/l)}}for(let u=0;u<l;u++)for(let h=0;h<f;h++){const c=p+u*m+h,d=p+u*m+h+1,w=p+(u+1)*m+h,i=p+(u+1)*m+h+1;t.tri(d,c,w),t.tri(d,w,i)}}function dp(t,o,e=2){let n=t.map(r=>[r[0],r[1]]);for(let r=0;r<e&&!(n.length<3);r++){const s=[];o||s.push(n[0]);const a=o?n.length:n.length-1;for(let f=0;f<a;f++){const l=n[f],m=n[(f+1)%n.length];s.push([l[0]*.75+m[0]*.25,l[1]*.75+m[1]*.25]),s.push([l[0]*.25+m[0]*.75,l[1]*.25+m[1]*.75])}o||s.push(n[n.length-1]),n=s}return n}function Xa(t,o,e,n,r,s,a,f=0,l=.12,m=.38,p=2,u){const h=p>0?dp(n,a,p):[...n],c=h.length;if(c<(a?3:2))return;const w=r*.82*.5,i=s*.93,g=Math.min(.1,i*.2),x=Math.min(.075,w*.28),b=[];for(let v=0;v<c;v++){const y=h[a?(v-1+c)%c:Math.max(0,v-1)],P=h[v],A=h[a?(v+1)%c:Math.min(c-1,v+1)];let _=P[0]-y[0],T=P[1]-y[1];const I=Math.hypot(_,T);I>1e-6&&(_/=I,T/=I);let G=A[0]-P[0],E=A[1]-P[1];const j=Math.hypot(G,E);j>1e-6&&(G/=j,E/=j);let L=I>1e-6&&j>1e-6?_+G:j>1e-6?G:_,D=I>1e-6&&j>1e-6?T+E:j>1e-6?E:T;const q=Math.hypot(L,D)||1;L/=q,D/=q;const C=-D,N=L;let F=1;if(I>1e-6&&j>1e-6){const U=C*-T+N*_;F=U>.4?Math.min(1.35,1/U):1.35}b.push({rx:C,rz:N,scale:F})}const M=h.map(([v,y])=>St(v,y)),S=(v,y,P)=>[h[v][0]+b[v].rx*y*b[v].scale,P,h[v][1]+b[v].rz*y*b[v].scale],z=a?c:c-1;for(let v=0;v<z;v++){const y=(v+1)%c,P=M[v]-.14,A=M[y]-.14,_=M[v]+f+i,T=M[y]+f+i,I=_-g,G=T-g;t.quad(S(v,w,P),S(y,w,A),S(y,w*.96,G),S(v,w*.96,I)),t.quad(S(v,w*.96,I),S(y,w*.96,G),S(y,w-x,T),S(v,w-x,_)),t.quad(S(y,-w,A),S(v,-w,P),S(v,-w*.96,I),S(y,-w*.96,G)),t.quad(S(y,-w*.96,G),S(v,-w*.96,I),S(v,-(w-x),_),S(y,-(w-x),T)),t.quad(S(v,-(w-x),_),S(v,w-x,_),S(y,w-x,T),S(y,-(w-x),T)),t.quad(S(v,w,P),S(v,-w,P),S(y,-w,A),S(y,w,A))}if(!a)for(const v of[0,c-1]){const y=v===0?w:-w,P=M[v]-.14,A=M[v]+f+i,_=A-g,T=Math.sign(y)*(w-x);t.quad(S(v,-y,P),S(v,y,P),S(v,y*.96,_),S(v,-y*.96,_)),t.quad(S(v,-y*.96,_),S(v,y*.96,_),S(v,T,A),S(v,-T,A))}for(let v=0;v<z;v++){const y=h[v],P=h[(v+1)%c],A=P[0]-y[0],_=P[1]-y[1],T=Math.hypot(A,_);if(T<.04)continue;const I=A/T,G=_/T,E=-G,j=I,L=(u==null?void 0:u.columns[v])??Math.max(1,Math.round(T/.19)),D=(u==null?void 0:u.leafScale)??1;for(let q=0;q<L;q++){const C=(q+.5+k(e,-.22,.22))/L,N=y[0]+A*C,F=y[1]+_*C,U=St(N,F)+f,B=s>.9?4:3;for(const V of[-1,1])for(let $=0;$<B;$++){const K=($+.5+k(e,-.2,.2))/B,ot=U+s*(.08+.84*K),yt=V*w*($===B-1?.88:.98),ft=Pt(N+E*yt,ot,F+j*yt),Tt=Pt(E*V*k(e,.45,.95)+I*k(e,-.75,.75),k(e,-.22,.62),j*V*k(e,.45,.95)+G*k(e,-.75,.75));to(o,ft,Tt,k(e,.12,.19)*D,k(e,.08,.13)*D,k(e,-1.1,1.1),.02,k(e,l,m))}for(const V of[-.6,0,.6]){const $=V*w+k(e,-.04,.04),K=Pt(N+E*$,U+s*k(e,.88,.97),F+j*$),ot=Pt(E*k(e,-.65,.65)+I*k(e,-.75,.75),k(e,.28,.8),j*k(e,-.65,.65)+G*k(e,-.75,.75));to(o,K,ot,k(e,.13,.2)*D,k(e,.09,.14)*D,k(e,-1.2,1.2),.022,k(e,l,m))}}}}function fp(t,o,e){const n=W2(),[r,s]=n.s,[a,f]=n.o,l=(a+f)/2,m=(a-f)/2,p=s-m,u=(a-f)*.8,h=n.height-.04;Xa(t,o,e,[S0(r+n.wall,l),S0((r+s)/2,l),S0(s-n.wall,l)],u,1.24,!1,h,.16,.44,0,{columns:[17,16],leafScale:.7}),Xa(t,o,e,[S0(p,l),S0(p,-3.1),S0(p,-4.85)],u,.94,!1,h,.1,.34,0,{columns:[9,9],leafScale:.7})}function ja(t,o,e,n,r,s,a=0){const f=St(n,r)+a,l=Pt(n,f-.14,r),m=16;for(let p=0;p<m;p++){const u=p<6?0:p<12?1:2,h=p*2.39996+k(e,-.22,.22),c=(u===0?.22:u===1?.52:.76)*s*k(e,.82,1.18),d=(u===0?1.42:u===1?1.12:.78)*s*k(e,.86,1.14),w=Math.cos(h),i=Math.sin(h),g=Pt(n+w*c,f+d,r+i*c);Zt(t,l,g,.026*s,.015*s,5);const x=(u===0?.78:u===1?.88:.74)*s*k(e,.88,1.14),b=(.28+.08*(1-u*.2))*s*k(e,.88,1.14),M=Pt(w*.82,u===0?.72:u===1?.42:.16,i*.82).normalize(),S=g.clone().addScaledVector(M,x*.54),z=Pt(w*.94,u===0?.24:u===1?-.14:-.36,i*.94).normalize(),v=k(e,.44,.82);to(o,g,M,x*.62,b,k(e,-.35,.35),.045*s,v),to(o,S,z,x*.58,b*.86,k(e,-.45,.45),.035*s,v+.04)}}function wr(t,o,e,n,r,s,a,f,l=0,m=.14,p=.38,u=St){const h=f?r.length:r.length-1,c=s*.76,d=a*.9;for(let w=0;w<h;w++){const i=r[w],g=r[(w+1)%r.length],x=g[0]-i[0],b=g[1]-i[1],M=Math.hypot(x,b);if(M<.05)continue;const S=x/M,v=-(b/M),y=S,P=Math.max(1,Math.ceil(M/1.2));for(let T=0;T<P;T++){const I=T/P,G=(T+1)/P,E=i[0]+x*I,j=i[1]+b*I,L=i[0]+x*G,D=i[1]+b*G,q=u(E,j),C=u(L,D),N=c*.5,F=[[E-v*N,q-.12,j-y*N],[L-v*N,C-.12,D-y*N],[L+v*N,C-.12,D+y*N],[E+v*N,q-.12,j+y*N]],U=[[E-v*N*.94,q+l+d,j-y*N*.94],[L-v*N*.94,C+l+d,D-y*N*.94],[L+v*N*.94,C+l+d,D+y*N*.94],[E+v*N*.94,q+l+d,j+y*N*.94]];es(t,F,U)}const _=Math.max(1,Math.round(M/.42));for(let T=0;T<_;T++){const I=(T+.5)/_,G=i[0]+x*I+(n()-.5)*.06,E=i[1]+b*I+(n()-.5)*.06,j=u(G,E),L=j+l,D=Pt(G,j-.12,E),q=Pt(G,L+a*k(n,.78,.88),E);Zt(o,D,q,.018,.008,4),tc(o,e,n,q.clone(),Pt((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,m,p);for(const C of[-1,1]){const N=L+a*k(n,.36,.72),F=Pt(G,N,E),U=Pt(v*C,k(n,.08,.45),y*C).normalize();tc(o,e,n,F,U,s*.44,.21,.11,4,m,p)}}}}function s2(t,o,e,n,r,s,a,f,l=36,m=0,p=.14,u=.4){const c=a*.84*.5,d=f*.94,w=Math.min(.11,d*.18),i=Math.min(.085,c*.24),g=[],x=[],b=[];for(let I=0;I<l;I++){const G=I/l*Math.PI*2,E=Math.cos(G),j=Math.sin(G);g.push(E),x.push(j),b.push(St(n+E*s,r+j*s))}const M=(I,G,E)=>[n+g[I]*G,E,r+x[I]*G],S=s+c,z=s+c*.98,v=s+c-i,y=Math.max(.2,s-c),P=Math.max(.2,s-c*.98),A=Math.max(.2,s-c+i);for(let I=0;I<l;I++){const G=(I+1)%l,E=b[I]-.12,j=b[G]-.12,L=b[I]+m+d,D=b[G]+m+d,q=L-w,C=D-w;t.quad(M(G,S,j),M(I,S,E),M(I,z,q),M(G,z,C)),t.quad(M(G,z,C),M(I,z,q),M(I,v,L),M(G,v,D)),t.quad(M(I,y,E),M(G,y,j),M(G,P,C),M(I,P,q)),t.quad(M(I,P,q),M(G,P,C),M(G,A,D),M(I,A,L)),t.quad(M(I,A,L),M(G,A,D),M(G,v,D),M(I,v,L)),t.quad(M(G,y,j),M(I,y,E),M(I,S,E),M(G,S,j))}const _=2*Math.PI*s,T=Math.max(l*2,Math.round(_/.21));for(let I=0;I<T;I++){const G=(I+k(e,-.25,.25))/T*Math.PI*2,E=Math.cos(G),j=Math.sin(G),L=-j,D=E,q=St(n+E*s,r+j*s)+m;for(let C=0;C<3;C++){const N=(C+.5+k(e,-.18,.18))/3,F=q+f*(.14+.78*N),U=s+c*(C===2?.88:.96),B=Pt(n+E*U,F,r+j*U);for(let V=0;V<2;V++){const $=k(e,-.85,.85),K=Pt(E*k(e,.45,.95)+L*$,k(e,-.25,.65),j*k(e,.45,.95)+D*$);to(o,B,K,k(e,.16,.24),k(e,.11,.16),k(e,-1.1,1.1),k(e,.015,.035),k(e,p,u))}}for(let C=0;C<2;C++){const N=q+f*(.34+.42*C+k(e,-.06,.06)),F=Math.max(.2,s-c*.94),U=Pt(n+E*F,N,r+j*F),B=k(e,-.75,.75),V=Pt(-E*k(e,.45,.9)+L*B,k(e,-.15,.55),-j*k(e,.45,.9)+D*B);to(o,U,V,k(e,.16,.23),k(e,.11,.16),k(e,-1,1),.025,k(e,p,u))}for(const C of[-c*.62,0,c*.62]){const N=s+C+k(e,-.05,.05),F=Pt(n+E*N,q+f*k(e,.88,.96),r+j*N),U=Pt(E*k(e,-.65,.65)+L*k(e,-.75,.75),k(e,.28,.78),j*k(e,-.65,.65)+D*k(e,-.75,.75));to(o,F,U,k(e,.17,.25),k(e,.12,.17),k(e,-1.2,1.2),.025,k(e,p,u))}}}function nn(t,o,e,n,r,s,a,f,l,m=.24,p=5,u){const h=u??St(n,r),c=s*k(e,.34,.42),d=Pt(n,h-.18,r),w=Pt(n+k(e,-.14,.14),h+c*.55,r+k(e,-.14,.14)),i=Pt(n+k(e,-.22,.22),h+c,r+k(e,-.22,.22));Zt(t,d,w,m*1.15,m*.92,8),Zt(t,w,i,m*.92,m*.74,8);for(let g=0;g<p;g++){const x=g/p*Math.PI*2+k(e,-.35,.35),b=a*k(e,.35,.56),M=(s-c)*k(e,.44,.65),S=i.clone().add(Pt(Math.cos(x)*b,M,Math.sin(x)*b));Zt(t,i,S,m*.52,m*.32,7);for(let z=0;z<3;z++){const v=x+(z-1)*.65+k(e,-.22,.22),y=a*k(e,.32,.55),P=(s-c)*k(e,.18,.46),A=S.clone().add(Pt(Math.cos(v)*y,P,Math.sin(v)*y));Zt(t,S,A,m*.28,m*.11,5);for(let _=0;_<4;_++){const T=v+(_-1.5)*.85+e()*.3,I=Pt(Math.cos(T),k(e,-.15,.58),Math.sin(T)).normalize(),G=S.clone().lerp(A,.55+.45*(_/3));tc(t,o,e,G,I,k(e,.65,1.15),k(e,.42,.68),k(e,.24,.38),7,f,l)}}}}function pp(t,o,e,n,r,s,a,f=.34){const l=St(n,r),m=s*k(e,.33,.39),p=Pt(n,l-.22,r),u=Pt(n+k(e,-.12,.12),l+m*.54,r+k(e,-.12,.12)),h=Pt(n+k(e,-.18,.18),l+m,r+k(e,-.18,.18));Zt(t,p,u,f*1.18,f*.94,8),Zt(t,u,h,f*.94,f*.78,8);const c=(i,g,x)=>{for(let b=0;b<x;b++){const M=b*2.39996+e()*.65,S=k(e,-.45,.72),z=g*k(e,.08,.68),v=Math.cos(S),y=Pt(Math.cos(M)*v,Math.sin(S),Math.sin(M)*v),P=i.clone().addScaledVector(y,z),A=y.clone().add(Pt(k(e,-.35,.35),k(e,-.25,.42),k(e,-.35,.35))),_=k(e,.45,.75),T=_*k(e,.68,.86);to(o,P,A,_,T,k(e,-1.25,1.25),_*k(e,.08,.18),k(e,1.55,1.98))}},d=7;for(let i=0;i<d;i++){const g=i/d*Math.PI*2+k(e,-.24,.24),x=i%3===0,b=a*k(e,x?.3:.42,x?.5:.64),M=(s-m)*k(e,x?.48:.28,x?.68:.52),S=h.clone().add(Pt(Math.cos(g)*b,M,Math.sin(g)*b));Zt(t,h,S,f*.54,f*.32,7);for(let z=0;z<4;z++){const v=g+(z-1.5)*.54+k(e,-.18,.18),y=a*k(e,.32,.56),P=(s-m)*k(e,x?.16:.04,x?.44:.34),A=S.clone().add(Pt(Math.cos(v)*y,P,Math.sin(v)*y));A.y=Math.max(l+4.35,A.y),Zt(t,S,A,f*.28,f*.11,5);const _=S.clone().lerp(A,.58);c(_,.95,10);for(let T=0;T<3;T++){const I=v+(T-1)*.72+k(e,-.22,.22),G=k(e,.85,1.45),E=k(e,-.18,.78),j=S.clone().lerp(A,.7+.3*(T/2)),L=j.clone().add(Pt(Math.cos(I)*G,E,Math.sin(I)*G));L.y=Math.max(l+4.15,L.y),Zt(t,j,L,.036,.012,4),c(L,1.05,14)}}}const w=l+s*.76;for(let i=0;i<18;i++){const g=i*2.39996+e()*.4,x=a*k(e,.14,.72),b=w+(1-x/(a*.85)*.55)*s*.19+k(e,-.4,.45);c(Pt(n+Math.cos(g)*x,b,r+Math.sin(g)*x),1.15,10)}}function Ro(t,o,e,n,r=3,s=0,a=0){if(o.length<2)return;const f=[],l=[],m=o.length;for(let v=0;v+1<m;v++){const y=o[Math.max(0,v-1)],P=o[v],A=o[v+1],_=o[Math.min(m-1,v+2)],T=e[Math.max(0,v-1)],I=e[v],G=e[v+1],E=e[Math.min(m-1,v+2)],j=v===m-2?r+1:r;for(let L=0;L<j;L++){const D=L/r,q=D*D,C=q*D,N=(F,U,B,V)=>.5*(2*U+(-F+B)*D+(2*F-5*U+4*B-V)*q+(-F+3*U-3*B+V)*C);f.push(Pt(N(y.x,P.x,A.x,_.x),N(y.y,P.y,A.y,_.y),N(y.z,P.z,A.z,_.z))),l.push(Math.max(.004,N(T,I,G,E)))}}const p=f.length,u=n+1,h=[];for(let v=0;v<p;v++){const y=f[Math.max(0,v-1)],P=f[Math.min(p-1,v+1)];h.push(P.clone().sub(y).normalize())}const c=[],d=[],w=h[0],i=Math.abs(w.y)>.92?Pt(1,0,0):Pt(0,1,0);let g=w.clone().cross(i).normalize();for(let v=0;v<p;v++){const y=h[v],P=g.clone().addScaledVector(y,-g.dot(y));g=P.lengthSq()>1e-8?P.normalize():y.clone().cross(Math.abs(y.y)>.9?Pt(1,0,0):Pt(0,1,0)).normalize();const A=y.clone().cross(g).normalize();c.push(g.clone()),d.push(A)}const x=[],b=[],M=[0];for(let v=1;v<p;v++)M.push(M[v-1]+f[v].distanceTo(f[v-1]));for(let v=0;v<p;v++){const y=v/Math.max(1,p-1),P=v===0?l[1]-l[0]:v===p-1?l[p-1]-l[p-2]:(l[v+1]-l[v-1])*.5,A=v===0?Math.max(1e-4,M[1]-M[0]):v===p-1?Math.max(1e-4,M[p-1]-M[p-2]):Math.max(1e-4,(M[v+1]-M[v-1])*.5),_=P/A,T=[],I=[];for(let G=0;G<=n;G++){const E=G/n*Math.PI*2,j=Math.cos(E),L=Math.sin(E),D=c[v].clone().multiplyScalar(j).addScaledVector(d[v],L),q=s>0?1+s*(.62*Math.sin(E*5+a+y*4.2)+.38*Math.cos(E*3-a*1.3+y*6.5)):1,C=l[v]*q,N=f[v].clone().addScaledVector(D,C),F=D.clone().addScaledVector(h[v],-_).normalize();T.push(D0(N)),I.push(D0(F))}x.push(T),b.push(I)}const S=t.vertexCount;for(let v=0;v<p;v++){const y=M[v];for(let P=0;P<=n;P++)t.vertex(x[v][P],b[v][P],P/n*(2*Math.PI*l[v]),y)}for(let v=0;v+1<p;v++)for(let y=0;y<n;y++){const P=S+v*u+y,A=S+v*u+y+1,_=S+(v+1)*u+y,T=S+(v+1)*u+y+1;t.tri(P,A,T),t.tri(P,T,_)}const z=(v,y)=>{const P=y?h[v]:h[v].clone().negate(),A=D0(P),_=f[v].clone().addScaledVector(P,y?l[v]*.25:0),T=t.vertex(D0(_),A,0,0),I=t.vertexCount;for(let G=0;G<n;G++)t.vertex(x[v][G],A,0,0);for(let G=0;G<n;G++){const E=(G+1)%n;y?t.tri(T,I+G,I+E):t.tri(T,I+E,I+G)}};z(0,!1),z(p-1,!0)}function f1(t,o,e,n,r,s,a){const f=n.clone().normalize(),l=e.clone(),m=e.clone().addScaledVector(f,.1),p=e.clone().addScaledVector(f,.23),u=e.clone().addScaledVector(f,.34),h=e.clone().addScaledVector(f,.41);Ro(t,[l,m,p,u,h],[r,s*.96,s*1.12,s*.88,s*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const d=c/5*Math.PI*2+k(o,-.28,.28),w=p.clone().add(Pt(Math.cos(d)*s*.32,-.03,Math.sin(d)*s*.32)),i=w.clone().add(Pt(Math.cos(d)*s*.56,k(o,.02,.09),Math.sin(d)*s*.56)),g=i.clone().add(Pt(Math.cos(d)*s*.22,.05,Math.sin(d)*s*.22));Ro(t,[w,i,g],[s*.46,s*.4,s*.14],10,2,.08,c)}for(let c=0;c<a;c++){const d=c/a*Math.PI*2+k(o,-.32,.32),w=s*k(o,.22,.68),i=u.clone().add(Pt(Math.cos(d)*w,k(o,-.05,.04),Math.sin(d)*w)),g=k(o,.22,.42),x=k(o,.06,.18),b=i.clone().add(Pt(Math.cos(d)*x*.68,g*.52,Math.sin(d)*x*.68)),M=b.clone().add(Pt(Math.cos(d+k(o,-.3,.3))*x*.36,g*.48,Math.sin(d+k(o,-.3,.3))*x*.36)),S=k(o,.02,.03);if(Ro(t,[i,b,M],[S,S*.58,.007],8,2),c%2===0){const z=d+(c%4===0?.65:-.65),v=k(o,.14,.24),y=b.clone().add(Pt(Math.cos(z)*v*.55,v*.84,Math.sin(z)*v*.55));Ro(t,[b,b.clone().lerp(y,.55),y],[S*.55,S*.35,.006],6,1)}}}function up(t,o,e,n){const r=St(e,n),s=(d,w,i)=>Pt(e+d,r+w,n+i),a=[s(0,-.2,0),s(.014,.16,-.01),s(.044,.66,-.026),s(.056,1.24,-.016),s(.02,1.76,.016),s(-.02,2.18,.028)];Ro(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let d=0;d<5;d++){const w=d/5*Math.PI*2+k(o,-.22,.22),i=s(Math.cos(w)*.26,-.18,Math.sin(w)*.26),g=s(Math.cos(w)*.18,.12,Math.sin(w)*.18),x=s(Math.cos(w)*.09,.48,Math.sin(w)*.09);Ro(t,[i,g,x],[.105,.078,.032],10,2)}const l=a[a.length-1];Ro(t,[s(-.08,1.84,.05),s(-.22,1.96,.1),s(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const m=[l.clone().add(Pt(.04,-.04,-.02)),s(.24,2.66,-.15),s(.42,3.2,-.27),s(.48,3.68,-.34),s(.46,4.04,-.34)];Ro(t,m,[.158,.136,.122,.114,.124],12,3,.05,.9),f1(t,o,m[4],Pt(.06,1,-.05),.124,.182,8);const p=[m[2].clone(),s(.64,3.38,-.18),s(.79,3.68,-.09)];Ro(t,p,[.106,.092,.1],12,2,.06,2.1),f1(t,o,p[2],Pt(.26,.95,.14),.1,.154,7);const u=[l.clone().add(Pt(-.04,-.04,.02)),s(-.24,2.62,.14),s(-.38,3.16,.25),s(-.44,3.64,.3),s(-.4,3.98,.29)];Ro(t,u,[.152,.132,.118,.11,.12],12,3,.05,1.7),f1(t,o,u[4],Pt(-.08,1,.06),.12,.176,8);const h=[l.clone().add(Pt(-.1,.08,.06)),s(-.46,2.64,.28),s(-.76,3,.45),s(-.84,3.44,.49)];Ro(t,h,[.122,.102,.092,.1],12,3,.06,2.8),f1(t,o,h[3],Pt(-.18,.98,.12),.1,.152,7);const c=[l.clone().add(Pt(-.02,0,-.04)),s(-.08,2.74,-.34),s(-.14,3.28,-.56),s(-.12,3.72,-.62)];Ro(t,c,[.132,.112,.1,.108],12,3,.05,3.6),f1(t,o,c[3],Pt(-.04,.98,-.18),.108,.156,7)}function mp(t,o,e,n,r,s,a){const f=St(r,s),l=[Pt(r,f-.2,s),Pt(r,f+a*.35,s),Pt(r,f+a*.72,s),Pt(r,f+a,s)];Ro(t,l,[.3,.22,.12,.028],12,3);const m=19;for(let u=0;u<m;u++){const h=u/(m-1),c=f+xt(2.4,a-.18,h),d=xt(3.45,.38,Math.pow(h,.9)),w=u<7?8:u<14?7:6,i=u*.68;for(let g=0;g<6;g++){const x=i+g/6*Math.PI*2+k(n,-.18,.18),b=Pt(r+Math.cos(x)*.14,c-.04,s+Math.sin(x)*.14),M=Pt(Math.cos(x)*.85,.52,Math.sin(x)*.85);to(e,b,M,xt(.64,.28,h),xt(.24,.13,h),k(n,-.45,.45),.035,k(n,.08,.24))}for(let g=0;g<w;g++){const x=i+g/w*Math.PI*2+k(n,-.07,.07),b=Math.cos(x),M=Math.sin(x),S=-M,z=b,v=Pt(r,c,s),y=Pt(r+b*d*.56,c-d*.06,s+M*d*.56),P=Pt(r+b*d,c+d*.19,s+M*d);Zt(t,v,y,xt(.052,.02,h),xt(.032,.012,h),5),Zt(o,v.clone().lerp(y,.18),y.clone().add(Pt(0,.03,0)),xt(.14,.06,h),xt(.11,.045,h),6),Zt(o,y.clone().add(Pt(0,.03,0)),P.clone().add(Pt(0,.04,0)),xt(.11,.045,h),xt(.042,.018,h),6);const A=Math.max(5,Math.round(d*4.2));for(let _=1;_<=A;_++){const T=_/A,I=T<.56?v.clone().lerp(y,T/.56):y.clone().lerp(P,(T-.56)/.44),G=xt(1,.58,T*.72)*xt(1,.48,h);for(const E of[-1,1]){const j=Pt(b*.64+S*E*.74,k(n,.24,.58),M*.64+z*E*.74);to(e,I,j,k(n,.34,.48)*G,k(n,.14,.2)*G,k(n,-.55,.55),.03,k(n,.08,.3));const L=Pt(b*.42+S*E*.46,k(n,.72,1.08),M*.42+z*E*.46);to(e,I.clone().add(Pt(0,.03,0)),L,k(n,.24,.36)*G,k(n,.11,.16)*G,k(n,-.7,.7),.025,k(n,.1,.34))}}for(let _=0;_<4;_++){const T=Pt(b*.78+S*(_-1.5)*.36,k(n,.55,.98),M*.78+z*(_-1.5)*.36);to(e,P,T,xt(.38,.2,h),xt(.15,.09,h),k(n,-.45,.45),.025,k(n,.1,.32))}}}const p=Pt(r,f+a-.22,s);Zt(o,p,p.clone().add(Pt(0,.65,0)),.075,.014,6);for(let u=0;u<10;u++){const h=u*2.39996+n()*.22,c=p.clone().add(Pt(Math.cos(h)*.05,u*.06,Math.sin(h)*.05)),d=Pt(Math.cos(h)*.32,1,Math.sin(h)*.32);to(e,c,d,k(n,.26,.38),k(n,.1,.15),k(n,-.45,.45),.02,k(n,.08,.28))}}function vp(t,o,e,n,r,s,a,f,l){const m=St(n,r),p=k(e,-.07,.07),u=k(e,-.07,.07),h=e()*Math.PI*2,c=10,d=[0,.16,.38,.58,.75,.87,.94],w=[.94,.98,.94,.82,.64,.38,.18],i=[];for(let v=0;v<d.length;v++){const y=d[v],P=v===0?m-.22:m+s*y,A=n+p*y,_=r+u*y,T=a*w[v],I=[];for(let G=0;G<c;G++){const E=G/c*Math.PI*2+h*.25,j=1+.08*Math.sin(E*2+h+y*3.1)+.05*Math.cos(E*3-h*1.4+y*4.5),L=T*j;I.push([A+Math.cos(E)*L,P,_+Math.sin(E)*L])}i.push(I)}for(let v=0;v+1<i.length;v++){const y=i[v],P=i[v+1];for(let A=0;A<c;A++){const _=(A+1)%c;t.quad(y[_],y[A],P[A],P[_])}}const g=[n+p*.97,m+s*.97,r+u*.97],x=i[i.length-1],b=[0,1,0],M=t.vertex(g,b,0,0);for(let v=0;v<c;v++){const y=(v+1)%c,P=t.vertex(x[y],b,0,0),A=t.vertex(x[v],b,0,0);t.tri(M,P,A)}const S=12;for(let v=0;v<S;v++){const y=.06+v/(S-1)*.88,P=m+s*y,A=n+p*y,_=r+u*y,T=y<.36?xt(.95,.98,y/.36):xt(.98,.22,Math.pow((y-.36)/.64,1.25)),I=a*T,G=8;for(let E=0;E<G;E++){const j=h+v*.48+E/G*Math.PI*2+k(e,-.18,.18),L=Math.cos(j),D=Math.sin(j),C=L*f+D*l>-.15?4:1,N=Pt(A+L*I*.9,P,_+D*I*.9),F=-D,U=L;for(let B=0;B<C;B++){const V=N.clone().add(Pt(F*k(e,-.16,.16)+L*k(e,-.04,.05),k(e,-.2,.22),U*k(e,-.16,.16)+D*k(e,-.04,.05))),$=Pt(L*k(e,.36,.72)+F*k(e,-.34,.34),k(e,.65,1.08),D*k(e,.36,.72)+U*k(e,-.34,.34)),K=xt(.37,.23,y)*k(e,.84,1.18),ot=K*k(e,.44,.58);to(o,V,$,K,ot,k(e,-.75,.75),K*.09,k(e,.1,.46))}}}const z=Pt(n+p*.94,m+s*.92,r+u*.94);for(let v=0;v<12;v++){const y=v*2.39996+e()*.35,P=a*k(e,.06,.24),A=z.clone().add(Pt(Math.cos(y)*P,k(e,-.14,.16),Math.sin(y)*P)),_=Pt(Math.cos(y)*k(e,.28,.55),k(e,.75,1.05),Math.sin(y)*k(e,.28,.55)),T=k(e,.23,.33);to(o,A,_,T,T*k(e,.46,.6),k(e,-.8,.8),T*.09,k(e,.12,.44))}}function n2(t,o,e,n,r,s=0){const a=o(t.base.ironGreen),f=o(t.base.steel),l=o(t.base.ceramicWhite),m=St(e,n)+s;Zt(a,Pt(e,m-.18-s,n),Pt(e,m+.04,n),.075,.075,8),$0(a,e,n,1,0,-.14,.14,-.14,.14,m-.02,m+.035);for(const d of[-.1,.1])for(const w of[-.1,.1])Zt(f,Pt(e+d,m+.03,n+w),Pt(e+d,m+.055,n+w),.012,.012,6);const p=m+r-.56;Zt(a,Pt(e,m+.035,n),Pt(e,m+.52,n),.095,.068,10),Zt(a,Pt(e,m+.52,n),Pt(e,p,n),.056,.038,10),Zt(a,Pt(e,m+.49,n),Pt(e,m+.55,n),.088,.078,10);const u=p+.09,h=u+.28,c=h+.19;Zt(a,Pt(e,p,n),Pt(e,u,n),.065,.14,6),Zt(l,Pt(e,u,n),Pt(e,h,n),.135,.195,6);for(let d=0;d<6;d++){const w=d/6*Math.PI*2;Zt(a,Pt(e+Math.cos(w)*.142,u,n+Math.sin(w)*.142),Pt(e+Math.cos(w)*.202,h,n+Math.sin(w)*.202),.011,.011,4)}Zt(a,Pt(e,h,n),Pt(e,c,n),.25,.025,6),Zt(a,Pt(e,c,n),Pt(e,c+.08,n),.024,.008,6)}function a2(t,o,e,n,r=.87){const s=o(t.redStripe),a=o(t.base.ironBlack),f=St(e,n);ec(a,e,f,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const l=.074;ec(s,e,f,n,[[l,.01],[l,r*.34],[l,r*.69],[l,r-.042],[l*.94,r-.022],[l*.72,r-.007],[l*.36,r],[0,r+.004]],20,1,r)}function r2(t,o,e,n,r=0){const s=o(t.base.painted),a=o(t.base.lifeRing),f=o(t.redStripe),l=o(t.base.ironBlack),m=o(t.base.steel),p=n[0]-e[0],u=n[1]-e[1],h=Math.hypot(p,u)||1,c=p/h,d=u/h,w=St(e[0],e[1]),i=St(n[0],n[1]);$0(l,e[0],e[1],c,d,-.21,.21,-.19,.19,w-.12,w+.08),$0(s,e[0],e[1],c,d,-.19,.19,-.17,.17,w+.08,w+1.04),$0(a,e[0],e[1],c,d,-.2,.2,-.18,.18,w+1.04,w+1.12),Zt(m,Pt(e[0]-d*.17,w+.95,e[1]+c*.17),Pt(e[0]-d*.25,w+.95,e[1]+c*.25),.075,.068,12);const g=-d,x=c,b=.21,M=Pt(e[0]+g*b+c*.05,w+.95,e[1]+x*b+d*.05),S=Pt(n[0]+g*b-c*.02,i+.95,n[1]+x*b-d*.02),z=M.distanceTo(S),v=e[0]+g*b,y=w+.95,P=e[1]+x*b,A=r*Math.PI/180,_=Math.cos(A),T=Math.sin(A),I=r>0?0:(i-w)/Math.max(.1,z),G=(ot,yt,ft)=>[v+c*(ot*_-yt*T)+g*ft,y+ot*T+yt*_+ot*I,P+d*(ot*_-yt*T)+x*ft],E=2,j=2+z+.04,L=G(-.04,-.045,-.024),D=G(z,-.045,-.024),q=G(z,-.045,.024),C=G(-.04,-.045,.024),N=G(-.04,.045,-.024),F=G(z,.045,-.024),U=G(z,.045,.024),B=G(-.04,.045,.024);f.quadUV(C,q,U,B,[E,0],[j,0],[j,.09],[E,.09]),f.quadUV(D,L,N,F,[j,0],[E,0],[E,.09],[j,.09]),f.quadUV(B,U,F,N,[E,0],[j,0],[j,.05],[E,.05]),f.quadUV(L,D,q,C,[E,0],[j,0],[j,.05],[E,.05]),f.quadUV(q,D,F,U,[j,0],[j+.05,0],[j+.05,.09],[j,.09]),f.quadUV(L,C,B,N,[E,0],[E+.05,0],[E+.05,.09],[E,.09]);const V=n[0]+g*b,$=n[1]+x*b,K=St(V,$);$0(m,V,$,c,d,-.11,.11,-.11,.11,K-.1,K+.025),$0(a,V,$,c,d,-.04,.04,-.04,.04,K+.025,K+.91),Zt(a,Pt(V,K+.9,$),Pt(V+g*.075,K+1.03,$+x*.075),.018,.014,6),Zt(a,Pt(V,K+.9,$),Pt(V-g*.075,K+1.03,$-x*.075),.018,.014,6),$0(l,V,$,c,d,-.09,-.04,-.04,.04,K+.52,K+.64)}function gp(t,o,e){const n=o(t.carPaint),r=o(t.carGlass),s=o(t.tyre),a=o(t.base.steel),f=o(t.base.ironBlack),l=o(t.base.ceramicWhite),m=o(t.base.lifeRing),p=e.length,u=e.width,h=e.height,c=Math.cos(e.angle),d=Math.sin(e.angle),w=-d,i=c,g=p*.31,x=St(e.x-c*g,e.z-d*g),b=St(e.x+c*g,e.z+d*g),M=ae=>xt(x,b,ae/(2*g)+.5),S=(ae,Bt,Se)=>[e.x+c*ae+w*Se,M(ae)+Bt,e.z+d*ae+i*Se],z=(ae,Bt,Se,ne,Ht)=>[S(ae,Ht,Se),S(Bt,Ht,Se),S(Bt,Ht,ne),S(ae,Ht,ne)],v=(ae,Bt,Se=!0)=>{const ne=Bt.length,Ht=Bt[0].length,me=Array.from({length:ne},()=>Array.from({length:Ht},()=>[0,0,0])),Te=(re,tt,bt)=>{const ht=Bt[re+1][tt],zt=Bt[re][tt],Lt=Bt[re+1][bt],Dt=zt[0]-ht[0],Nt=zt[1]-ht[1],Ot=zt[2]-ht[2],Jt=Lt[0]-ht[0],de=Lt[1]-ht[1],te=Lt[2]-ht[2],le=Nt*te-Ot*de,pe=Ot*Jt-Dt*te,Ve=Dt*de-Nt*Jt;for(const[we,ee]of[[re+1,tt],[re,tt],[re,bt],[re+1,bt]])me[we][ee][0]+=le,me[we][ee][1]+=pe,me[we][ee][2]+=Ve};for(let re=0;re+1<ne;re++)for(let tt=0;tt+1<Ht;tt++)Te(re,tt,tt+1);const ie=ae.vertexCount;for(let re=0;re<ne;re++)for(let tt=0;tt<Ht;tt++){const bt=me[re][tt],ht=Math.hypot(bt[0],bt[1],bt[2])||1;ae.vertex(Bt[re][tt],[bt[0]/ht,bt[1]/ht,bt[2]/ht],re/Math.max(1,ne-1),tt/Math.max(1,Ht-1))}for(let re=0;re+1<ne;re++)for(let tt=0;tt+1<Ht;tt++){const bt=ie+(re+1)*Ht+tt,ht=ie+re*Ht+tt,zt=ie+re*Ht+(tt+1),Lt=ie+(re+1)*Ht+(tt+1);ae.tri(bt,ht,zt),ae.tri(bt,zt,Lt)}if(Se)for(let re=0;re+1<ne;re++)ae.quad(Bt[re+1][Ht-1],Bt[re][Ht-1],Bt[re][0],Bt[re+1][0]);const $t=(re,tt)=>{let bt=0,ht=0,zt=0;for(const Jt of re)bt+=Jt[0],ht+=Jt[1],zt+=Jt[2];const Lt=[bt/Ht,ht/Ht,zt/Ht],Dt=tt?[c,0,d]:[-c,0,-d],Nt=ae.vertex(Lt,Dt,0,0),Ot=ae.vertexCount;for(let Jt=0;Jt<Ht;Jt++){const de=tt?ne-1:0,te=me[de][Jt],le=Math.hypot(te[0],te[1],te[2])||1;let pe=Dt[0]*.65+te[0]/le*.35,Ve=Dt[1]*.65+te[1]/le*.35,we=Dt[2]*.65+te[2]/le*.35;const ee=Math.hypot(pe,Ve,we)||1;ae.vertex(re[Jt],[pe/ee,Ve/ee,we/ee],0,0)}for(let Jt=0;Jt<Ht;Jt++){const de=(Jt+1)%Ht;tt?ae.tri(Nt,Ot+Jt,Ot+de):ae.tri(Nt,Ot+de,Ot+Jt)}};$t(Bt[0],!1),$t(Bt[ne-1],!0)},y=(ae,Bt,Se,ne,Ht,me,Te,ie,$t,re,tt,bt,ht)=>[S(ae,Bt,-Se),S(ae,ne,-Ht),S(ae,me,-Te),S(ae,ie,-$t),S(ae,re,-tt),S(ae,bt,-ht),S(ae,bt,ht),S(ae,re,tt),S(ae,ie,$t),S(ae,me,Te),S(ae,ne,Ht),S(ae,Bt,Se)],P=h>1.53,A=h<=1.47,_=P?.325:.295,T=.2,I=u*.5,G=p*.5,E=P?.24:.2,j=P?.92:.83,L=P?.86:.76,D=P?.66:.57,q=P?.92:A?.86:.81;for(const ae of[-1,1]){const Bt=ae*g,Se=M(Bt)+_;for(const ne of[-1,1]){const Ht=ne*(I-.018),me=Ht-ne*T,Te=Pt(e.x+c*Bt+w*me,Se,e.z+d*Bt+i*me),ie=Pt(e.x+c*Bt+w*Ht,Se,e.z+d*Bt+i*Ht);Zt(s,Te,ie,_,_,18);const $t=Ht+ne*.016,re=me-ne*.035;Zt(f,Pt(e.x+c*Bt+w*re,Se+.022,e.z+d*Bt+i*re),Pt(e.x+c*Bt+w*$t,Se+.022,e.z+d*Bt+i*$t),_*1.13,_*1.09,16);const tt=Pt(e.x+c*Bt+w*(Ht-ne*.006),Se,e.z+d*Bt+i*(Ht-ne*.006)),bt=Pt(e.x+c*Bt+w*(Ht+ne*.015),Se,e.z+d*Bt+i*(Ht+ne*.015));Zt(a,tt,bt,_*.68,_*.6,16);const ht=Pt(e.x+c*Bt+w*(Ht+ne*.022),Se,e.z+d*Bt+i*(Ht+ne*.022));Zt(f,bt,ht,_*.22,_*.16,10)}}es(f,z(-G+.14,G-.14,-I+.16,I-.16,E-.04),z(-G+.1,G-.1,-I+.1,I-.1,E+.08)),n.seed=e.seed;const C=G*.43,N=A||P?-G+.28:-G*.64,F=xt(C,G-.22,.38),U=xt(C,G-.16,.74),B=[y(-G,E+.1,I*.64,E+.17,I*.76,.52,I*.81,q-.16,I*.78,q-.06,I*.7,q-.03,I*.48),y(-G+.13,E+.03,I*.82,E+.09,I*.93,.55,I*.97,q-.09,I*.94,q-.01,I*.86,q+.02,I*.66),y(N,E,I*.89,E+.06,I*.97,.56,I,j-.08,I*.98,j,I*.91,j+.03,I*.72),y(xt(N,C,.34),E,I*.9,E+.06,I*.98,.55,I,j-.08,I*.98,j,I*.91,j+.025,I*.74),y(xt(N,C,.72),E,I*.9,E+.06,I*.98,.55,I,j-.08,I*.97,j-.01,I*.9,j+.02,I*.72),y(C,E,I*.89,E+.06,I*.97,.54,I,L-.06,I*.96,L+.01,I*.88,L+.055,I*.62),y(F,E+.01,I*.88,E+.07,I*.96,.51,I*.98,xt(L,D,.3)-.05,I*.93,xt(L,D,.28),I*.84,xt(L,D,.24)+.048,I*.56),y(U,E+.02,I*.84,E+.08,I*.92,.47,I*.94,xt(L,D,.74)-.04,I*.88,xt(L,D,.74)+.01,I*.78,xt(L,D,.72)+.045,I*.5),y(G-.13,E+.04,I*.76,E+.1,I*.86,.44,I*.89,D-.02,I*.82,D+.025,I*.72,D+.04,I*.44),y(G,E+.09,I*.58,E+.15,I*.69,.41,I*.74,D-.07,I*.68,D-.03,I*.58,D-.015,I*.34)];v(n,B,!0);const V=G*.06,$=P?-G+.34:A?-G+.42:-G*.44,K=xt($,V,.52),ot=P?-G+.14:A?-G+.16:-G*.64,yt=C-.01,ft=I*.88,Tt=I*.69,Yt=I*.5,Xt=h-.06,ze=(ae,Bt,Se,ne,Ht,me,Te)=>[S(ae,Bt,-Ht),S(ae,Se,-me),S(ae,ne,-Te),S(ae,ne,Te),S(ae,Se,me),S(ae,Bt,Ht)],Et=xt(j,Xt,.54),ue=xt(ft,Tt,.46)+.025;v(r,[ze(ot,j-.02,j+.04,j+.08,ft*.82,ft*.78,ft*.7),ze(xt(ot,$,.65),j-.02,xt(j,Xt,.48),xt(j,Xt,.82),ft*.94,ue*.94,Tt*.96),ze($+.06,j-.02,Et,Xt-.008,ft,ue,Tt),ze(K,j-.02,Et+.01,Xt+.006,ft,ue+.01,Tt+.008),ze(V-.04,j-.02,Et,Xt-.01,ft*.98,ue*.98,Tt*.98),ze(xt(V,yt,.58),j-.02,xt(j,Xt,.36),xt(j,Xt,.56),ft*.94,ft*.86,Tt*.95),ze(yt,j-.02,j+.03,j+.06,ft*.84,ft*.78,ft*.68)],!1);const ye=(ae,Bt,Se,ne,Ht)=>[S(ae,Bt-.018,-ne),S(ae,Bt,-ne*.94),S(ae,xt(Bt,Se,.68),-xt(ne,Ht,.55)),S(ae,Se,-Ht),S(ae,Se,Ht),S(ae,xt(Bt,Se,.68),xt(ne,Ht,.55)),S(ae,Bt,ne*.94),S(ae,Bt-.018,ne)];v(n,[ye($-.04,Xt-.018,h-.038,Tt*.98,Yt*.92),ye($+.18,Xt+.002,h-.006,Tt+.014,Yt+.02),ye(K,Xt+.012,h+.008,Tt+.018,Yt+.025),ye(V-.16,Xt+.004,h-.008,Tt+.012,Yt+.015),ye(V+.04,Xt-.02,h-.044,Tt*.97,Yt*.9)],!0);for(const ae of[-1,1]){const Bt=ae*(ft*.85),Se=ae*(Tt*.96),ne=ae*(ft*.96),Ht=ae*(Tt*.98);Zt(n,Pt(...S(yt,j-.01,Bt)),Pt(...S(V,Xt,Se)),.032,.026,8);const me=xt($,V,.5);Zt(f,Pt(...S(me,j-.01,ne)),Pt(...S(me,Xt,Ht)),.03,.026,8),Zt(n,Pt(...S(ot+.05,j-.01,ne)),Pt(...S($+.04,Xt,Ht)),.052,.042,8);const Te=C-.16,ie=Pt(...S(Te,j+.01,ae*(I*.91))),$t=Pt(...S(Te-.03,j+.048,ae*(I+.1)));Zt(f,ie,$t,.016,.014,6);const re=Math.min(ae*(I+.03),ae*(I+.14)),tt=Math.max(ae*(I+.03),ae*(I+.14)),bt=Math.min(ae*(I+.045),ae*(I+.125)),ht=Math.max(ae*(I+.045),ae*(I+.125));es(n,z(Te-.08,Te+.02,re,tt,j+.018),z(Te-.06,Te+.01,bt,ht,j+.095))}es(f,z(G-.09,G-.002,-.44,.44,E+.08),z(G-.1,G+.004,-.4,.4,E+.18)),es(f,z(G-.09,G+.005,-.33,.33,D-.155),z(G-.11,G-.008,-.3,.3,D-.055));for(const ae of[-1,1]){const Bt=ae*.33,Se=ae*(I*.77),ne=ae*(I*.95),Ht=Math.min(Bt,Se),me=Math.max(Bt,Se),Te=D-.135,ie=D-.048;es(f,z(G-.11,G+.002,Ht,me,Te-.014),z(G-.13,G-.012,Ht,me,ie+.014));const $t=ae>0?[S(G+.008,Te,Bt),S(G-.045,Te+.01,Se)]:[S(G-.045,Te+.01,Se),S(G+.008,Te,Bt)],re=ae>0?[S(G-.012,ie,Bt),S(G-.07,ie+.015,Se)]:[S(G-.07,ie+.015,Se),S(G-.012,ie,Bt)];l.quad($t[1],$t[0],re[0],re[1]);const tt=S(G-.045,Te+.01,Se),bt=S(G-.23,Te+.042,ne),ht=S(G-.07,ie+.015,Se),zt=S(G-.26,ie+.048,ne);ae>0?l.quad(bt,tt,ht,zt):l.quad(tt,bt,zt,ht);const Lt=ae*(I*.81),Dt=ae*(I*.965),Nt=q-.21,Ot=q-.09,Jt=Math.min(Bt,Lt),de=Math.max(Bt,Lt);es(f,z(-G-.006,-G+.08,Jt,de,Nt-.012),z(-G+.006,-G+.095,Jt,de,Ot+.012));const te=S(-G-.01,Nt,Bt),le=S(-G+.042,Nt+.01,Lt),pe=S(-G+.01,Ot,Bt),Ve=S(-G+.064,Ot+.01,Lt);ae>0?m.quad(te,le,Ve,pe):m.quad(le,te,pe,Ve);const we=S(-G+.23,Nt+.025,Dt),ee=S(-G+.24,Ot+.025,Dt);ae>0?m.quad(le,we,ee,Ve):m.quad(we,le,Ve,ee)}es(f,z(-G-.002,-G+.09,-I*.6,I*.6,E+.08),z(-G+.008,-G+.1,-I*.64,I*.64,E+.17)),es(l,z(G-.025,G+.01,-.23,.23,E+.16),z(G-.03,G+.008,-.23,.23,E+.255)),es(l,z(-G-.01,-G+.025,-.23,.23,E+.2),z(-G-.008,-G+.03,-.23,.23,E+.295))}function xr(t,o,e,n,r,s,a,f,l,m,p){const u=e(t),h=e(o.base.ironBlack),c=e(o.tyre),d=-a,w=s,i=p??St(n,r),g=f*.5,x=l*.5;for(const M of[-1,1])for(const S of[-1,1]){const z=n+s*M*(g-.16)+d*S*(x-.16),v=r+a*M*(g-.16)+w*S*(x-.16);Zt(c,Pt(z-s*.03,i+.1,v-a*.03),Pt(z+s*.03,i+.1,v+a*.03),.1,.1,8)}const b=(M,S,z)=>[n+s*M+d*z,i+S,r+a*M+w*z];es(u,[b(-g+.07,.18,-x+.07),b(g-.07,.18,-x+.07),b(g-.07,.18,x-.07),b(-g+.07,.18,x-.07)],[b(-g+.02,m-.16,-x+.02),b(g-.02,m-.16,-x+.02),b(g-.02,m-.16,x-.02),b(-g+.02,m-.16,x-.02)]),$0(u,n,r,s,a,-g-.02,g+.02,-x-.02,x+.02,i+m-.16,i+m-.08),es(u,[b(-g,m-.08,-x),b(g,m-.08,-x),b(g,m-.08,x),b(-g,m-.08,x)],[b(-g+.1,m,-x+.08),b(g-.1,m,-x+.08),b(g-.1,m,x-.08),b(-g+.1,m,x-.08)]);for(const M of[-1,1])Zt(h,Pt(n+s*M*(g-.02),i+m*.56,r+a*M*(g-.02)),Pt(n+s*M*(g+.07),i+m*.56,r+a*M*(g+.07)),.032,.028,6);$0(h,n,r,s,a,-g*.6,g*.6,x+.01,x+.05,i+m-.14,i+m-.1)}function wp(t,o,e,n,r,s){const a=o(t.greenIgloo),f=o(t.base.ironBlack),l=o(t.base.steel),m=St(e,n);Zt(f,Pt(e,m-.08,n),Pt(e,m+.1,n),.74,.72,12);const p=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let d=0;d+1<p.length;d++)Zt(a,Pt(e,m+p[d][0],n),Pt(e,m+p[d+1][0],n),p[d][1],p[d+1][1],12);Zt(l,Pt(e,m+1.63,n),Pt(e,m+1.78,n),.06,.04,8);const u=Math.hypot(r,s)||1,h=r/u,c=s/u;Zt(f,Pt(e+h*.56,m+1.16,n+c*.56),Pt(e+h*.69,m+1.2,n+c*.69),.14,.13,10)}function xp(t,o,e,n,r,s){const a=o(t.base.timberBench),f=o(t.base.ironBlack),l=St(e,n),m=Math.hypot(r,s)||1,p=r/m,h=s/m,c=-p,d=1.55;for(let w=0;w<4;w++){const i=-.15+w*.105;$0(a,e,n,h,c,-d*.5,d*.5,i-.044,i+.044,l+.425,l+.458)}for(let w=0;w<3;w++){const i=-.22-w*.025,g=l+.54+w*.115;$0(a,e,n,h,c,-d*.5,d*.5,i-.016,i+.016,g,g+.088)}for(const w of[-d*.5+.14,d*.5-.14])$0(f,e,n,h,c,w-.024,w+.024,.15,.2,l-.08,l+.44),$0(f,e,n,h,c,w-.024,w+.024,-.25,-.2,l-.08,l+.86),$0(f,e,n,h,c,w-.02,w+.02,-.22,.19,l+.39,l+.43),$0(f,e,n,h,c,w-.022,w+.022,-.22,.18,l+.61,l+.645),$0(f,e,n,h,c,w-.018,w+.018,.14,.18,l+.43,l+.62)}function bp(t,o,e,n,r,s){const a=o(t.base.steel),f=o(t.base.ceramicWhite),l=o(t.base.ironBlack),m=o(t.carGlass),p=St(e,n),u=Math.hypot(r,s)||1,h=r/u,c=s/u,d=c,w=-h,i=3.25;Zt(a,Pt(e,p-.15,n),Pt(e,p+i,n),.042,.036,10);const g=p+.84,x=p+2.28;$0(a,e,n,d,w,-.37,.37,.04,.072,g-.02,x+.02),$0(f,e,n,d,w,-.34,.34,.072,.08,g,x),$0(f,e,n,d,w,-.34,.34,.032,.04,g,x),$0(l,e,n,d,w,-.055,.055,.02,.14,p+2.7,p+2.79);const b=p+i;Zt(l,Pt(e,b-.02,n),Pt(e+h*.42,b+.13,n+c*.42),.034,.028,6);const M=e+h*.44,S=n+c*.44,z=b+.14,v=(y,P,A)=>[M+d*y+h*A,z+P+A*.3,S+w*y+c*A];es(l,[v(-.14,-.025,-.34),v(.14,-.025,-.34),v(.14,-.025,.34),v(-.14,-.025,.34)],[v(-.14,.025,-.34),v(.14,.025,-.34),v(.14,.025,.34),v(-.14,.025,.34)]),es(m,[v(-.12,.025,-.31),v(.12,.025,-.31),v(.12,.025,.31),v(-.12,.025,.31)],[v(-.12,.034,-.31),v(.12,.034,-.31),v(.12,.034,.31),v(-.12,.034,.31)]),es(f,[v(-.1,-.034,.02),v(.1,-.034,.02),v(.1,-.034,.3),v(-.1,-.034,.3)],[v(-.1,-.024,.02),v(.1,-.024,.02),v(.1,-.024,.3),v(-.1,-.024,.3)])}function yp(t,o,e,n,r,s){const a=o(t.base.steel),f=o(t.disabledBlue),l=o(t.sign("wheelchair")),m=St(e,n),p=Math.hypot(r,s)||1,u=r/p,h=s/p,c=h,d=-u,w=2.15;Zt(a,Pt(e,m-.14,n),Pt(e,m+w,n),.032,.03,12);const i=.25,g=m+w-.5,x=m+w;$0(a,e,n,c,d,-i,i,.024,.042,g,x),$0(f,e,n,c,d,-.242,i-.008,.042,.05,g+.008,x-.008);const b=(S,z,v)=>[e+c*S+u*v,z,n+d*S+h*v],M=i-.008;l.quadUV(b(-M,g+.008,.052),b(M,g+.008,.052),b(M,x-.008,.052),b(-M,x-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Mp(t,o){var m;const e=oe(39601),n=o(t.base.bark),r=o(t.base.palmBark),s=o(t.base.timberGreen),a=o(t.base.foliageCore),f=o(t.leaf),l=vc(e,.55,(p,u,h,c,d)=>Zt(n,p,u,h,c,d),(p,u,h,c,d,w,i)=>bc(f,p,u,h,c,d,w,i));{const[p,u]=$r,h=.16;s2(a,f,e,p,u,4.45,.85,.78,36,h,.14,.4);const c=rn.island.tallPalm;sn(r,s,f,e,c.x,c.z,c.height,18);const d=rn.island.euphorbia;hp(n,s,e,d.x,d.z,d.height,h);for(const w of rn.island.plants){const[i,g]=w.at;Ea(r,s,f,e,i,g,w.scale,h)}for(const[w,i,g]of[[p+1.55,u-1.25,.95],[p-1.35,u+1.85,.85],[p+2,u+.15,.8]])oi(n,f,e,w,i,g,h)}{const p=rn.centreRowPalms.items,u=[9.6,10.6,9.1,11,8.6,10.1];for(let z=0;z<V1.length;z++){const[v,y]=V1[z],P=(m=p[z])==null?void 0:m.at,A=Number.isFinite(v)?v:P?P[0]:-80,_=Number.isFinite(y)?y:P?P[1]:-30;sn(r,s,f,e,A,_,u[z%u.length],16)}fp(a,f,e);const h=ma.junctionLawn,[c,d]=S0(h.pollardedTree.s,h.pollardedTree.o);up(n,e,c,d);{const[z,v]=S0(129.6,-6.4),y=St(z,v),P=(G,E,j)=>Pt(z+G,y+E,v+j);Ro(n,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=P(.02,1.85,-.06),_=[.2,1.85,3.45,5.05];for(const G of _){const E=k(e,.95,1.35),j=A.clone().add(Pt(Math.cos(G)*E*.55,k(e,.45,.72),Math.sin(G)*E*.55)),L=A.clone().add(Pt(Math.cos(G)*E,k(e,.95,1.32),Math.sin(G)*E));Ro(n,[A,j,L],[.095,.062,.028],8,2),Ta(a,L.x,L.y+.12,L.z,.55,.36,.55,8,5);for(let D=0;D<18;D++){const q=D*2.39996+e()*.4,C=k(e,-.25,.85),N=Math.cos(C),F=Pt(Math.cos(q)*N,Math.sin(C),Math.sin(q)*N),U=L.clone().addScaledVector(F,k(e,.12,.58)),B=k(e,.24,.36);to(f,U,F,B,B*.58,k(e,-1,1),.03,k(e,.38,.78))}}Ta(a,z,y+3.2,v,.92,.42,.92,10,6);for(let G=0;G<26;G++){const E=G*2.39996+e()*.35,j=k(e,.15,1.45),L=Pt(z+Math.cos(E)*j,y+k(e,2.85,3.68),v+Math.sin(E)*j),D=Pt(Math.cos(E)*.75,k(e,.1,.85),Math.sin(E)*.75),q=k(e,.24,.38);to(f,L,D,q,q*.56,k(e,-1.1,1.1),.03,k(e,.4,.8))}const[T,I]=S0(129.1,-7.2);ja(s,f,e,T,I,.52)}const[w,i]=S0(h.featheryTree.s,h.featheryTree.o);nn(n,f,e,w,i,4.6,2.1,.34,.74,.18,5);const[g,x]=S0(h.birdOfParadise.s,h.birdOfParadise.o);ja(s,f,e,g,x,.8);const[b,M]=ma.junctionLantern.at,S=Math.max(.14,ei(b,M)+.055-St(b,M));n2(t,o,b,M,ma.junctionLantern.height,S);for(const z of rn.westStripTrees.items){const[v,y]=z.at,P=ei(v,y);z.kind==="palm"?sn(r,s,f,e,v,y,9.4*z.scale,16,P):nn(n,f,e,v,y,5.8*z.scale,2.5*z.scale,.26,.64,.19,4,P)}for(const[z,v]of[[10,24],[32,46],[54,68],[82,95]])wr(a,n,f,e,[un(z,3.65),un(v,3.65)],.55,.65,!1,0,.16,.38,ei)}{const p=o(t.plaster),u=o(t.base.timberDark),h=o(t.base.ironBlack),c=-42.75,d=-41.25,w=7.75,[i,g]=so(0,0),[x,b]=so(0,-1),M=Math.hypot(x-i,b-g)||1,S=(x-i)/M,z=(b-g)/M,v=(E,j)=>{const L=Math.abs(j-E),D=[],q=Math.max(2,Math.round(L/4));for(let B=0;B<=q;B++)D.push(so(xt(E,j,B/q),w));Xa(a,f,e,D,1.04,3.65,!1,0,.1,.42,0);const C=E+.4,N=j-.4;if(N<=C)return;const U=Math.max(2,Math.round((N-C)/1.18)+1);for(let B=0;B<U;B++){const V=U>1?B/(U-1):.5,$=xt(C,N,V),K=B===0||B===U-1,ot=K?.04:k(e,0,.16),[yt,ft]=so($,w+ot),Tt=5.1+.55*Math.sin($*.14+.5)+.32*Math.cos($*.33)+k(e,-.28,.34),Yt=Math.max(4.35,Math.min(6.1,Tt)),Xt=K?.6:k(e,.6,.7);vp(a,f,e,yt,ft,Yt,Xt,S,z)}};v(-98,c-.38),v(d+.38,-11.2);{const E=so(c,w),j=so(d,w),L=j[0]-E[0],D=j[1]-E[1],q=Math.hypot(L,D)||1,C=L/q,N=D/q,F=so((c+d)*.5,w),U=St(F[0],F[1]);for(const V of[c-.18,d+.18]){const[$,K]=so(V,w-.1),ot=St($,K);$0(p,$,K,C,N,-.18,.18,-.2,.2,ot-.16,ot+2.28),$0(p,$,K,C,N,-.22,.22,-.24,.24,ot+2.28,ot+2.36)}const B=9;for(let V=0;V<B;V++){const $=xt(-q*.48,q*.48,V/B),K=xt(-q*.48,q*.48,(V+.86)/B);$0(u,F[0],F[1],C,N,$,K,-.028,.028,U+.05,U+2.02)}$0(u,F[0],F[1],C,N,-q*.49,q*.49,-.045,.045,U+.35,U+.47),$0(u,F[0],F[1],C,N,-q*.49,q*.49,-.045,.045,U+1.56,U+1.68),$0(h,F[0],F[1],C,N,q*.34,q*.46,-.06,.06,U+1.02,U+1.12)}const y=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[E,j,L,D]of y)pp(n,f,e,E,j,L,D,.34);for(const E of rn.eastRoadTrees.items.slice(0,4)){const[j,L]=E.at;nn(n,f,e,j,L,9.2*E.scale,3.1*E.scale,.22,.52,.24,5)}const[P,A]=[-100.4,-70.6];sn(r,s,f,e,P,A,11.2,18,St(P,A)+.195);const[_,T]=so(2.6,-5.6),[I,G]=so(8.2,-4.4);sn(r,s,f,e,_,T,11.8,18),sn(r,s,f,e,I,G,10.6,16)}{const p=Qo.parterre.corners,[u,h,c,d]=p,w=(u[0]+h[0]+c[0]+d[0])/4,i=(u[1]+h[1]+c[1]+d[1])/4,g=h[0]-u[0],x=h[1]-u[1],b=Math.hypot(g,x)||1,M=g/b,S=x/b,z=d[0]-u[0],v=d[1]-u[1],y=Math.hypot(z,v)||1,P=z/y,A=v/y,_=b*.5,T=y*.5,I=(ie,$t)=>[w+M*ie+P*$t,i+S*ie+A*$t],G=Qo.parterre.hedge.inset,E=_-G,j=T-G;wr(a,n,f,e,[I(-E,-j),I(E,-j),I(E,j),I(-E,j)],.55,.65,!0,.04,.14,.36);const[L,D]=Qo.parterre.fountain.centre;s2(a,f,e,L,D,Qo.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const ie of[-1,1])for(const $t of[-1,1]){const re=[I(ie*(E-1.15),$t*(j-1.25)),I(ie*.9,$t*(j-1.25)),I(ie*.9,$t*3.8),I(ie*(E-1.15),$t*1.6)];wr(a,n,f,e,re,.32,.44,!0,.04,.14,.38);const[tt,bt]=I(ie*(E-2),$t*(j-2.3));l.shrub(Pt(tt,St(tt,bt)-.1,bt),ie*2+$t,.52,.55,1.68)}const[q,C]=Qo.parterre.nwCorner.topiaryAt,N=St(q,C);Zt(n,Pt(q,N-.14,C),Pt(q,N+.55,C),.13,.1,8),Zt(a,Pt(q,N+.42,C),Pt(q,N+1.38,C),.56,.54,12);for(let ie=0;ie<18;ie++){const $t=ie/18*Math.PI*2,re=N+.48+ie%3*.32;tc(n,f,e,Pt(q,re,C),Pt(Math.cos($t),.25,Math.sin($t)).normalize(),.52,.22,.12,4,.12,.34)}const[F,U]=Qo.parterre.nwCorner.yuccaAt;oi(n,f,e,F,U,.72);const B=.18;Xa(a,f,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,B,.12,.38,2),Xa(a,f,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,B,.12,.38,2);for(const ie of rn.southEnd.plants){const[$t,re]=ie.at;ie.kind==="norfolk_pine"?mp(n,a,f,e,$t,re,13.5):ie.kind==="fan_palm"?Ea(r,s,f,e,$t,re,ie.scale,B):ie.kind==="bird_of_paradise"?ja(s,f,e,$t,re,ie.scale*1.12,B):sn(r,s,f,e,$t,re,9.2*ie.scale,16,St($t,re)+B)}ja(s,f,e,-47.4,32.2,1.18,B),ja(s,f,e,-48.6,33.3,1.05,B),Ea(r,s,f,e,-49.7,33.6,.88,B),Ea(r,s,f,e,-55.4,34.6,.86,B),oi(n,f,e,-47,32.5,.78,B);const K=Qo.courtyard;nn(n,f,e,K.shadeTree.at[0],K.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),sn(r,s,f,e,K.officePalm.at[0],K.officePalm.at[1],10.6,16);for(const ie of K.southPalms)Ea(r,s,f,e,ie.at[0],ie.at[1],ie.scale);const[ot,yt]=go.binYard.front,ft=yt[0]-ot[0],Tt=yt[1]-ot[1],Yt=Math.hypot(ft,Tt)||1,Xt=ft/Yt,ze=Tt/Yt,Et=-.8547,ue=.5191,ye=(ie,$t)=>[ot[0]+Xt*ie+Et*$t,ot[1]+ze*ie+ue*$t],ae=St((ot[0]+yt[0])*.5,(ot[1]+yt[1])*.5),Bt=ae+2.72;for(const[ie,$t]of[[3.75,.34],[10.4,-.32]]){const[re,tt]=ye(ie,$t),[bt,ht]=ye(ie+.15,$t*.6),[zt,Lt]=ye(ie+.3,.02),Dt=Pt(re,St(re,tt)-.16,tt),Nt=Pt(bt,ae+1.35,ht),Ot=Pt(zt,Bt+.12,Lt);Ro(n,[Dt,Nt,Ot],[.09,.068,.05],10,2)}{const[$t,re]=ye(.25,.04);let tt=Pt($t,Bt+.12,re);for(let bt=1;bt<=12;bt++){const ht=xt(.25,13.85,bt/12),[zt,Lt]=ye(ht,.05+.08*Math.sin(ht*1.1)),Dt=Pt(zt,Bt+.12+.07*Math.cos(ht*1.4),Lt);Zt(n,tt,Dt,.042,.034,6),tt=Dt}}const Se=36;for(let ie=0;ie<Se;ie++){const $t=ie/(Se-1),re=xt(.28,13.82,$t),[tt,bt]=ye(re,.1+.07*Math.sin(re*1.35)),ht=Math.exp(-Math.pow((re-4.8)/2.6,2))*.14,zt=.8+.15*Math.sin(re*.85+.3)+.1*Math.cos(re*1.95-.6)+ht+k(e,-.05,.05),Lt=Math.max(.62,Math.min(1.12,zt)),Dt=k(e,.44,.62);Ta(a,tt+Et*.06,Bt+Lt*.36,bt+ue*.06,.34,Lt*.42,.34,8,5);for(let Ot=0;Ot<32;Ot++){const Jt=Ot*2.39996+e()*.45,de=k(e,-.12,.96),te=Math.cos(de),le=Pt(Math.cos(Jt)*te,Math.sin(de),Math.sin(Jt)*te),pe=k(e,-.34,.34),Ve=k(e,-.32,Dt*.82),we=k(e,.02,Lt*.92),ee=Pt(tt+Xt*pe+Et*Ve,Bt+we,bt+ze*pe+ue*Ve),Le=Ot%6===0,Ye=Le?k(e,.12,.17):k(e,.14,.2);to(f,ee,le,Ye,Ye*k(e,.62,.78),k(e,-1.3,1.3),Ye*.13,Le?k(e,1.06,1.44):k(e,.22,.62))}const Nt=.44+.08*Math.sin(re*1.4+.9)+k(e,-.05,.06);for(let Ot=0;Ot<16;Ot++){const Jt=(Ot+k(e,.05,.95))/16,de=-Jt*Nt,te=xt(.4,.16,Jt)+k(e,-.05,.07),le=k(e,-.26,.26),pe=Pt(tt+Xt*le+Et*te,Bt+.14+de,bt+ze*le+ue*te),Ve=Pt(Et*k(e,.32,.78)+Xt*k(e,-.45,.45),k(e,-.96,-.22),ue*k(e,.32,.78)+ze*k(e,-.45,.45)),we=Ot%6===1,ee=we?k(e,.11,.16):k(e,.13,.19);to(f,pe,Ve,ee,ee*k(e,.6,.76),k(e,-1.1,1.1),ee*.13,we?k(e,1.06,1.44):k(e,.22,.6))}for(let Ot=0;Ot<7;Ot++){const Jt=(Ot+.5)/7,de=Pt(tt-Et*k(e,.18,.36)+Xt*k(e,-.22,.22),Bt+.14-Jt*.36,bt-ue*k(e,.18,.36)+ze*k(e,-.22,.22)),te=Pt(-Et*.55+Xt*k(e,-.35,.35),k(e,-.75,.15),-ue*.55+ze*k(e,-.35,.35)),le=Ot===0,pe=k(e,.13,.19);to(f,de,te,pe,pe*.68,k(e,-1,1),pe*.12,le?k(e,1.08,1.42):k(e,.24,.56))}}const ne=go.binStoreDetails.front.shrub;wr(a,n,f,e,[ye(ne.from,.48),ye(ne.to,.48)],ne.depth,ne.height,!1,0,.12,.34);const Ht=go.binStoreDetails.front.planter,[me,Te]=ye(Ht.t,.375);l.shrub(Pt(me,ae+.42,Te),9.1,Ht.plantHeight,.42,1.24)}{const[p,u]=Oo.barriers;r2(t,o,p.pivot,p.restPost,0),p.bollard&&a2(t,o,p.bollard[0],p.bollard[1],.87),r2(t,o,u.pivot,u.restPost,68);const[h,c]=hs.lantern.at;n2(t,o,h,c,3.55,.05);{const Ht=an.frame.origin,me=an.frame.toward,Te=n0(Ht,[me[0]-Ht[0],me[1]-Ht[1]]),ie=($t,re)=>lt(Te,$t,1.25);Xa(a,f,e,[ie(.85),ie(3.55),ie(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Ht=hs.juanGrisMouth.planter,[me,Te]=Ht.at,ie=St(me,Te);l.climber(Pt(me,ie+Ht.height-.12,Te),Pt(me-.15,ie+1.05,Te-.1),Pt(me-.42,ie+1.78,Te-.2),1.26);for(let $t=0;$t<26;$t++){const re=$t/26,tt=Pt(me-re*.48+k(e,-.18,.18),ie+Ht.height+.16+re*1.18,Te-re*.22+k(e,-.12,.18)),bt=Pt(k(e,-.6,.6),k(e,-.35,.75),k(e,.2,.9)),ht=$t%4===0,zt=ht?k(e,.11,.16):k(e,.12,.18);to(f,tt,bt,zt,zt*.68,k(e,-1.1,1.1),.02,ht?k(e,1.06,1.44):k(e,.24,.58))}}{nn(n,f,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Ht=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[me,Te]=hs.juanGrisMouth.plaque.face;for(let $t=0;$t+1<Ht.length;$t++){const re=Ht[$t],tt=Ht[$t+1],bt=4;for(let ht=0;ht<bt;ht++){const zt=(ht+.5)/bt,Lt=xt(re[0],tt[0],zt)-me*.14,Dt=xt(re[1],tt[1],zt)-Te*.14,Nt=St(Lt,Dt)+1.96;Ta(a,Lt,Nt+.18,Dt,.28,.22,.28,7,4);for(let Ot=0;Ot<19;Ot++){const Jt=Ot%4===0,de=Pt(Lt+k(e,-.35,.35)+me*k(e,-.22,.28),Nt+k(e,-.22,.52),Dt+k(e,-.35,.35)+Te*k(e,-.22,.28)),te=Pt(me*k(e,-.2,.85)+k(e,-.4,.4),k(e,-.45,.85),Te*k(e,-.2,.85)+k(e,-.4,.4)),le=Jt?k(e,.12,.17):k(e,.13,.2);to(f,de,te,le,le*.7,k(e,-1.2,1.2),le*.12,Jt?k(e,1.06,1.44):k(e,.22,.6))}}}const ie=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[$t,re,tt]of ie)sn(r,s,f,e,$t,re,tt,16);nn(n,f,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),nn(n,f,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const d=.195,w=.22;for(const Ht of hs.planting){const[me,Te]=Ht.at;Ht.kind==="bird_of_paradise"?ja(s,f,e,me,Te,Ht.scale,d):Ht.kind==="cycad"?Ea(r,s,f,e,me,Te,Ht.scale*.65,d):Ht.kind==="feathery_tree"?nn(n,f,e,me,Te,5.4*Ht.scale,2.3*Ht.scale,.32,.68,.17,4,St(me,Te)+d):Ht.kind==="bougainvillea"&&l.shrub(Pt(me,St(me,Te)+w-.04,Te),me,1.2*Ht.scale,.85*Ht.scale,1.28)}{const Ht=P2.surfaces.find($t=>$t.id==="picasso-entry-planter"),me=(Ht==null?void 0:Ht.outline)??[],Te=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],ie=o(t.base.bark);for(const[$t,re,tt]of Te){const bt=St($t,re)+w;Ta(ie,$t,bt+.02,re,tt*.92,.075,tt*.92,8,4),Ta(a,$t,bt+tt*.32,re,tt*.72,tt*.42,tt*.72,8,5);for(let ht=0;ht<22;ht++){const zt=ht*2.39996+e()*.5,Lt=tt*k(e,.1,.95),Dt=bt+k(e,.05,tt*.88),Nt=Pt($t+Math.cos(zt)*Lt,Dt,re+Math.sin(zt)*Lt),Ot=Pt(Math.cos(zt)*k(e,.35,.95),k(e,.25,.95),Math.sin(zt)*k(e,.35,.95)),Jt=ht%5===0,de=Jt?k(e,.09,.14):k(e,.11,.18);to(f,Nt,Ot,de,de*.72,k(e,-1.1,1.1),.02,Jt?k(e,1.08,1.44):k(e,.16,.56))}}for(const[$t,re]of me){const tt=xt($t,-112,.28),bt=xt(re,-64.3,.28);if(Math.hypot(tt- -111.8,bt- -64.1)<.42)continue;const ht=St(tt,bt)+w;for(let zt=0;zt<8;zt++){const Lt=zt*2.39996+e()*.4,Dt=Pt(tt+Math.cos(Lt)*.14,ht+k(e,.04,.18),bt+Math.sin(Lt)*.14),Nt=Pt(Math.cos(Lt)*.7,k(e,.3,.9),Math.sin(Lt)*.7),Ot=k(e,.1,.16);to(f,Dt,Nt,Ot,Ot*.7,k(e,-1,1),.018,zt===0?k(e,1.1,1.42):k(e,.18,.54))}}}for(const Ht of N2)gp(t,o,Ht);const[i,g]=Oo.southRow.points,x=n0(i,[g[0]-i[0],g[1]-i[1]]),[b,M]=lt(x,6.35,2.05);yp(t,o,b,M,-x.cx,-x.cz);const[S,z]=lt(x,-1.55,1.85);a2(t,o,S,z,.87);const[v,y]=Qo.parterre.nwCorner.benchAt;xp(t,o,v,y,-.85,.52);const[P,A]=Qo.parterre.nwCorner.signAt;bp(t,o,P,A,-.52,-.85);const[_,T]=go.binYard.front,I=T[0]-_[0],G=T[1]-_[1],E=Math.hypot(I,G)||1,j=I/E,L=G/E,D=go.frame.east,q=St((_[0]+T[0])*.5,(_[1]+T[1])*.5)+.02,C=go.binStoreDetails.containers,[N,F,U]=C.size;for(let Ht=0;Ht<C.count;Ht++){const me=xt(C.from,C.to,Ht/Math.max(1,C.count-1)),Te=_[0]+j*me+D[0]*C.inward,ie=_[1]+L*me+D[1]*C.inward;xr(t.yellowBin,t,o,Te,ie,j,L,N,F,U,q)}{const Ht=o(t.base.ironBlack),me=o(t.base.ceramicWhite),Te=go.binStoreDetails.inside.lantern,ie=-11.5+Te.fromNorthWall,[$t,re]=so(ie,-.14),[tt,bt]=so(ie,-.14-Te.out),ht=Math.min(q+Te.y,q+2.35);$0(Ht,$t,re,j,L,-.05,.05,-.02,.02,ht-.34,ht+.08),Zt(Ht,Pt($t,ht,re),Pt(tt,ht,bt),.018,.016,6),Zt(Ht,Pt($t,ht-.3,re),Pt(xt($t,tt,.72),ht,xt(re,bt,.72)),.013,.012,5),Zt(Ht,Pt(tt,ht,bt),Pt(tt,ht+.08,bt),.04,.1,6),Zt(me,Pt(tt,ht+.08,bt),Pt(tt,ht+.32,bt),.1,.15,6),Zt(Ht,Pt(tt,ht+.32,bt),Pt(tt,ht+.48,bt),.19,.02,6)}const B=[-34.24,9.81],V=[-5.33,43.75],$=Math.hypot(V[0]-B[0],V[1]-B[1])||1,K=(V[0]-B[0])/$,ot=(V[1]-B[1])/$,yt=-ot,ft=K,Tt=(Ht,me)=>[B[0]+K*Ht+yt*me,B[1]+ot*Ht+ft*me];for(const Ht of[17.4,19.3]){const[me,Te]=Tt(Ht,1.05);wp(t,o,me,Te,yt,ft)}const[Yt,Xt]=Tt(21.4,1);xr(t.disabledBlue,t,o,Yt,Xt,K,ot,1.32,1.04,1.44);const[ze,Et]=Tt(23.1,1);xr(t.yellowBin,t,o,ze,Et,K,ot,1.32,1.04,1.44);const[ue,ye,ae]=I1.containers.size,Bt=Math.atan2(49.6-48.9,-6.6- -8),Se=Math.cos(Bt),ne=Math.sin(Bt);for(const[Ht,me]of I1.containers.centres)xr(t.greyBin,t,o,Ht,me,Se,ne,ue,ye,ae);{const[Ht,me]=Mi,Te=St(Ht,me),ie=o(t.blueBollard),$t=o(t.base.ironBlack);ec($t,Ht,Te,me,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const re=.78,tt=.136;ec(ie,Ht,Te,me,[[tt,.015],[tt,re*.36],[tt,re*.52],[tt,re*.64],[tt,re*.8],[tt,re-.048],[tt*.94,re-.024],[tt*.72,re-.008],[tt*.36,re],[0,re+.004]],20,1,re);const bt=gn.eastTerrace.ring,ht=bt[3],zt=bt[4],Lt=zt[0]-ht[0],Dt=zt[1]-ht[1],Nt=Math.hypot(Lt,Dt)||1,Ot=Lt/Nt,Jt=Dt/Nt,de=-Jt,te=Ot,le=(St(ht[0],ht[1])+St(zt[0],zt[1]))*.5,pe=le+3.6,Ve=[.81,.84,.87,.9,.93,.955,.98];for(let Ae=0;Ae<Ve.length;Ae++){const Ee=Ve[Ae],mt=ht[0]+Lt*Ee+de*1.45,Ct=ht[1]+Dt*Ee+te*1.45,Kt=Pt(mt,pe+k(e,.05,.28),Ct),he=k(e,.85,1.55),qe=k(e,.25,.82),h0=k(e,-.4,.4),g0=Pt(mt+de*he*.52+Ot*h0*.5,Kt.y-qe*.32,Ct+te*he*.52+Jt*h0*.5),Xe=Pt(mt+de*he+Ot*h0,Math.max(le+2.65,Kt.y-qe),Ct+te*he+Jt*h0);Ro(n,[Kt,g0,Xe],[.016,.01,.005],6,2);for(let Ze=0;Ze<18;Ze++){const Me=.16+.84*(Ze/17),t0=Me<.5?Kt.clone().lerp(g0,Me*2):g0.clone().lerp(Xe,(Me-.5)*2),f0=Ze%2===0?1:-1,s0=Pt(de*k(e,.45,.9)+Ot*f0*k(e,.25,.72),k(e,-.75,.15),te*k(e,.45,.9)+Jt*f0*k(e,.25,.72)),M0=k(e,.12,.19);to(f,t0,s0,M0,M0*k(e,.24,.34),k(e,-.9,.9),.014,k(e,.34,.68))}}{const Ae=ht[0]+Lt*.68-de*2.8,Ee=ht[1]+Dt*.68-te*2.8;nn(n,f,e,Ae,Ee,7.6,2.5,.1,.34,.24,5)}const we=mi.points,ee=we[1],Le=we[2],Ye=Le[0]-ee[0],Ke=Le[1]-ee[1],v0=Math.hypot(Ye,Ke)||1,Qt=Ye/v0,ge=Ke/v0,be=ge,je=-Qt,Ge=1.95;for(let Ae=0;Ae<12;Ae++){const Ee=xt(.42,.94,Ae/11),mt=ee[0]+Ye*Ee-be*.48,Ct=ee[1]+Ke*Ee-je*.48,he=St(mt,Ct)+Ge,qe=k(e,.32,.86),h0=Pt(mt+be*.26,he+qe*.55,Ct+je*.26);Zt(n,Pt(mt,he-.5,Ct),h0,.022,.01,5);for(let g0=0;g0<14;g0++){const Xe=g0*2.39996+e()*.5,Ze=Pt(mt+Qt*k(e,-.35,.35)+be*k(e,-.05,.42),he+k(e,-.04,qe),Ct+ge*k(e,-.35,.35)+je*k(e,-.05,.42)),Me=Pt(be*k(e,.2,.85)+Qt*Math.cos(Xe)*.55,k(e,.15,.95),je*k(e,.2,.85)+ge*Math.cos(Xe)*.55),t0=g0===0&&Ae%2===0,f0=k(e,.11,.18);to(f,Ze,Me,f0,f0*k(e,.42,.64),k(e,-1,1),.018,t0?k(e,1.08,1.42):k(e,.18,.58))}}}}}function kp(t,o){const e=new Io;e.name="X3";const n=ip(t),r=new Map;function s(a){let f=r.get(a);return f||(f=new Oe,r.set(a,f)),f}rp(n,s,o),sp(n,s),Mp(n,s);for(const[a,f]of r){if(f.vertexCount===0)continue;const l=new r0(f.build(),a);l.receiveShadow=!0,l.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",l.name="X3-"+(a.name||"mesh"),e.add(l)}return e}function zp(t,o){const e=oe(2446),n=o(t.bark),r=o(Ce({key:"e1-garden",params:{side:To},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),s=vc(e,.65,(h,c,d,w,i)=>Zt(n,h,c,d,w,i),(h,c,d,w,i,g,x)=>{const b=new st(-Math.sin(c),0,Math.cos(c)).multiplyScalar(w*.5),M=h.clone().add(new st(Math.cos(c)*d,i-g,Math.sin(c)*d)),S=h.clone().lerp(M,.48);S.y+=g*.26,r.seed=x,r.quad(D0(h),D0(S.clone().add(b)),D0(M),D0(S.sub(b)))}),{pollardedTree:a,floweringShrub:f,lantern:l}=ma.furtherNorthLawn,m=c0(a.s,a.o,z0+1.78);Zt(n,c0(a.s,a.o,z0),m,.21,.16,9);for(let h=0;h<7;h++){const c=c0(a.s+.48*Math.cos(h*2.4),a.o+.46*Math.sin(h*2.4),z0+2.25+e()*.44);Zt(n,m,c,.11,.064,8),s.shrub(c,h,.42,.21)}s.shrub(c0(f.s,f.o,z0),f.s,f.height,f.radius,1.2);for(const h of[-1,1])s.climber(c0(104.2+h*.83,-4.35,z0),c0(104.2+h*.76,-4.38,1.43),c0(104.2+h*1.63,-4.39,1.83),1.25);const p=o(t.ironGreen);Zt(p,c0(l.s,l.o,z0),c0(l.s,l.o,l.height+z0),.048,.033,10),Zt(p,c0(l.s,l.o,l.height+z0),c0(l.s,l.o,l.height+z0+.08),.09,.2,8),Zt(o(t.ceramicWhite),c0(l.s,l.o,l.height+z0+.08),c0(l.s,l.o,l.height+z0+.35),.15,.21,8),Zt(p,c0(l.s,l.o,l.height+z0+.35),c0(l.s,l.o,l.height+z0+.55),.26,.017,8);const u=o(t.timberGreen);for(const h of ma.candelabraCacti.items){const c=c0(h.s,h.o,.88);Zt(n,c0(h.s,h.o,-.36),c,h.trunkRadius,h.trunkRadius*.68,9);for(let d=0;d<22;d++){const w=d*2.4,i=(.12+.32*e())*h.spread,g=h.s+Math.cos(w)*i,x=h.o+Math.sin(w)*i*.68,b=c0(g,x,1.5+e()*.61),M=c0(g,x,h.height-.9*e());Zt(u,c,b,.105,.086,6),Zt(u,b,M,.091,.045,6);const S=c0(g+.19*Math.cos(w),x+.19*Math.sin(w),b.y+.35);Zt(u,b,S,.071,.056,6),Zt(u,S,c0(g+.19*Math.cos(w),x+.19*Math.sin(w),M.y-.26),.055,.027,6)}}return s}function Sp(t,o){const e=new Io;e.name="E1";const n=new Map;function r(d){return n.has(d)||n.set(d,new Oe),n.get(d)}function s(d,w,i){const[g,x]=S0(d,w);return[g,i,x]}function a(d,w,i,g,x,b,M,S=M){No(r(d),[s(w,g,M),s(w,x,M),s(i,x,S),s(i,g,S)],0,b)}const f=r(o),l=[[Ua,0],[Ua+.5,-.012],[90.8,-.012],[93.1,z0-.014],[t1,z0-.014]];for(let d=1;d<l.length;d++){const[w,i]=l[d-1],[g,x]=l[d];f.quad(s(w,-6,0),s(w,-5,i),s(g,-5,x),s(g,-6,0)),f.quad(s(w,-5,i),s(w,2,i),s(g,2,x),s(g,-5,x)),f.quad(s(w,2,i),s(w,3,0),s(g,3,0),s(g,2,x))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const m=Ph();a(m,Ua,w1,-.95,.95,-.4,0),a(m,w1,E1,x1,.95,-.4,0,z0);for(const[d,w]of[w1,ia[1],ia[0]].entries()){const i=[ia[1],ia[0],E1][d],g=Ra((w+i)/2,-.4);a(t.stucco,w,i,-.95,x1,-.4,g-.032);const x=d===2?i:i-.085;a(m,w,x,-.95,x1,g-.032,g),x<i&&a(t.junctionStone,x,i,-.95,x1,g-.032,g)}a(m,E1,96.6,-.95,.95,-.4,z0),a(m,94.6,96.6,-2,-.95,-.4,z0),a(m,96.6,t1,-.95,.95,-.4,z0),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,z0);const p=jc.gardenWall;a(t.stucco,...Da(p.s),-4.76,-4.54,-.4,z0+p.heightStart,z0+p.heightEnd),a(t.stucco,...Da(p.s),-4.23,-4.07,-.4,z0+.15,z0+.38),a(t.stucco,Ua,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Ra(93,.6));for(const d of[83.5,90]){a(t.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let w=0;w<8;w++)a(t.timber,d-.45+w*.114,d-.344+w*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const w=p.door.s-.575+d*.048,i=g=>Math.sqrt(Math.max(0,g*g-(w+.024-p.door.s)**2));a(t.painted,w,w+.048,-4.55,-4.46,z0,z0+1.58+i(.58)),Math.abs(w+.024-p.door.s)<.46&&a(t.timberDark,w,w+.047,-4.47,-4.44,z0,z0+1.49+i(.46))}const u=zp(t,r);for(const d of Fi.planters){const[w,i]=d.s;if(w<71||i>t1)continue;const[g,x]=[...d.o].sort((S,z)=>S-z),b=S=>Math.max(Ra(S,g),Ra(S,x),Ra(S,.5))+d.height,M=[w,w1,...ia.slice().reverse(),i].filter(S=>S>=w&&S<=i);for(let S=1;S<M.length;S++){const z=M[S-1],v=M[S];a(t.painted,z,v,g,x,-.4,b(z),b(v));const y=Math.min(.055,(x-g)*.2);a(t.soil,z+.025,v-.025,g+y,x-y,-.38,b(z)+.006,b(v)+.006);const P=d.height>.3||d.id==="cervantes-alberto-corner-bed";P&&d.coping!=="brick"&&a(t.foliageCore,z+.008,v-.008,g+.074,x-.074,Math.min(b(z),b(v)),b(z)+.89,b(v)+.89);const A=Math.ceil((v-z)/.5);for(let _=0;_<A;_++){const T=(_+.5)/A,I=z+(v-z)*T,G=c0(I,(g+x)/2,b(z)*(1-T)+b(v)*T);u.shrub(G,I,d.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(x-g)*.4),P?0:1.25)}}d.coping==="brick"&&a(t.terracotta,w,i,g-.015,g+.135,b(w),b(w)+.038)}const h=jc.seatPillar;a(t.stucco,...Da(h.s),-1.8,-.95,-.4,z0+h.seatHeight),a(t.stucco,...Da(h.s),-1.8,-1.37,z0+h.seatHeight,z0+h.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,z0+h.pillarHeight,z0+h.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,z0+.54,z0+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,z0+.57,z0+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,z0+1.15,z0+1.36);const c=jc.brickSteps;for(let d=0;d<c.risers;d++){const w=-.95-d*.28,i=z0+c.totalRise*(d+1)/c.risers;a(t.painted,...Da(c.s),w-.28,w,-.4,i-.036);for(let g=0;g<6;g++){const x=c.s[0]+g*.126;a(t.terracotta,x,x+.124,w-.28,w+.015,i-.036,i)}}a(t.terracotta,...Da(c.s),-2.18,-1.79,-.4,z0+c.totalRise);for(const[d,w]of n){const i=new r0(w.build(),d);i.receiveShadow=!0,i.castShadow=d!==o,i.name="E1-"+d.name,e.add(i)}return e.add(kp(t,o)),e}function Da(t){return[t[0],t[1]]}function Pp({x0:t,x1:o,z0:e,z1:n}){const[r,s]=S0(71.7,-6),[a,f]=S0(123,-6),[l,m]=S0(123,3),[p,u]=S0(71.7,3),h=Math.min(n,Lo.z1),c=new ln([[t,-n],[t,-e],[-118,-e],[a,-f],[r,-s],[p,-u],[l,-m],[-84,-34],[-84,-h],[o,-h],[o,-n]].map(([d,w])=>new q0(d,w)));return new jd(c).rotateX(-Math.PI/2)}function Ap(t){const o=new Io;o.name="D2";const e=Ce({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function r(x){return n.has(x)||n.set(x,new Oe),n.get(x)}function s(x,b,M=Dn(x)){const[S,z]=da(x,b);return[S,M,z]}const a=[[-70,2],[-2,2],[...jn(...S0(2,-1.03))],[...jn(...S0(2,1.03))],[2,6.49],[44,6.49],[...jn(...Zs(0,-1))],[...jn(...Zs(0,1))],[...jn(...Zs(0,3.6))],[51,2],[105,2]];for(let x=1;x<a.length;x++){const[b,M]=a[x-1],[S,z]=a[x];r(e).quadUV(s(b,-2.4),s(S,-2.4),s(S,z),s(b,M),[b,-2.4],[S,-2.4],[S,z],[b,M]),r(t.stucco).quad(s(b,M),s(S,z),s(S,z,0),s(b,M,0))}function f(x,b,M,S,z,v,y){const[P,A]=da((b+M)/2,(S+z)/2);r(x).obox(P,A,Ur.ax,Ur.az,M-b,z-S,v,y)}for(let x=-70;x<105;x++){const b=Dn(x);f(t.painted,x,x+1,-2.46,-2.19,0,b+.12),f(t.stucco,x,x+1,-2.65,-2.4,b+.1,b+.42),f(t.foliageCore,x,x+1,-3.8,-2.36+.035*Math.sin(x*2),b+.4,b+1.96+.05*Math.sin(x))}const l=oe(2269),m=new Yi(new Jo(1,1),t.foliageCore,352),p=new Dd;for(let x=0;x<16;x++){const b=-64+x*11+l()*3,M=6+l()*5;f(t.bark,b-.17,b+.17,-5.78,-5.44,0,M);for(let S=0;S<22;S++){const z=S*2.4,[v,y]=da(b+Math.min(2.4,S*.23)*Math.sin(z),-5.6+Math.min(2.4,S*.23)*Math.cos(z));p.position.set(v,M-1.6+l()*3.6,y),p.scale.set(1.1+l(),1.35+l()*1.7,1.1+l()),p.rotation.set(.22*l(),z,.33*l()),p.updateMatrix(),m.setMatrixAt(x*22+S,p.matrix)}}m.name="D2-west-screen",m.castShadow=m.receiveShadow=!0,o.add(m);for(const[x,b]of[[-160,-24],[50,180]])r(t.lawn).quad(s(x,-35,-.12),s(b,-35,-.12),s(b,48,-.12),s(x,48,-.12));for(const[x,b]of[[-70,-2],[51,105]])r(t.lawn).quad(s(x,2),s(b,2),s(b,6.5),s(x,6.5));for(const x of[-69,103])f(t.lawn,x-1,x+1,2,14,0,.78),f(t.foliageCore,x-1,x+1,2,14,.79,2.55);for(let x=2;x<44;x++){const b=Dn(x);if(f(t.painted,x,x+1,6.46,6.58,0,b+.1),x>=3&&x<40){const M=S=>Dn(S)-.23*wo((35.5-S)/16,0,1);No(r(t.lawn),[s(x,6.58,b+.04),s(x+1,6.58,Dn(x+1)+.04),s(x+1,9.1,M(x+1)),s(x,9.1,M(x))],0,0)}}for(const[x,b]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[M]=jn(x,b),S=6.78,z=Dn(M);f(t.stucco,M-.14,M+.14,S-.14,S+.14,z-.04,z+.052);const v=(y,P,A,_)=>f(y,M-P,M+P,S-P,S+P,z+A,z+_);v(t.ironBlack,.1,0,.29),v(t.ironBlack,.049,.27,2.65),v(t.ironBlack,.17,2.65,2.72),v(t.lanternPane,.135,2.72,3.09);for(const y of[-.14,.14])for(const P of[-.14,.14])f(t.ironBlack,M+y-.013,M+y+.013,S+P-.013,S+P+.013,z+2.72,z+3.09);v(t.ironBlack,.2,3.09,3.15),v(t.ironBlack,.13,3.15,3.2)}for(const x of[-1,1]){const b=(P,A,_)=>{const[T,I]=S0(P,A*x);return[T,_,I]},M=x<0?-2:2,S=b(2,1.08,.87),z=b(6.4,1.1,.94),v=s(M,6.49,.89),y=s(M,2,.87);if(x>0){const P=b(6.4,2.22,.938);No(r(t.lawn),[S,v,P,z],0,0)}else No(r(t.lawn),[y,S,z,v],0,0)}const[u,h]=Mn,c=r(lh());function d(x,b,M=$2(x,b)){const[S,z]=Zs(x,b);return[S,M,z]}const w=r(t.painted),i=r(rl()),g=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let x=1;x<g.length;x++){const b=g[x-1],M=g[x],S=Or(b),z=Or(M);if(c.quadUV(d(S,b),d(z,M),d(h,M),d(h,b),[S,b],[z,M],[h,M],[h,b]),M<=3.6){const v=(y,P)=>d(y,P,.88-.001*y);i.quad(v(a1,b),v(a1,M),v(z,M),x===1?v(z,M):v(S,b))}for(const[v,y]of[[S-.1,z-.1],[h,h]]){const P=(A,_)=>d(A,_,.93);w.quad(P(v,b),P(y,M),P(y+.1,M),P(v+.1,b)),w.quad(d(v,b,0),d(y,M,0),P(y,M),P(v,b)),w.quad(P(v+.1,b),P(y+.1,M),d(y+.1,M,0),d(v+.1,b,0)),x===1&&w.quad(d(v,b,0),P(v,b),P(v+.1,b),d(v+.1,b,0)),x===g.length-1&&w.quad(P(y,M),d(y,M,0),d(y+.1,M,0),P(y+.1,M))}}No(r(t.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),No(r(t.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(u-.1,5.3,.83),d(u-.1,3.6,.83)],0,0),r(t.stucco).quad(d(u,5.3),d(u,5.3,0),d(h,5.3,0),d(h,5.3)),i.quad(d(0,3.6,.88),d(0,3.6,0),d(u-.1,3.6,0),d(u-.1,3.6,.88)),i.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[x,b]of n){const M=new r0(b.build(),x);M.name="D2-"+x.name,M.receiveShadow=!0,M.castShadow=x!==e&&b!==c,o.add(M)}return o}function Ip(t,o,e,n){const r=t.outline,s=r.length;function a(x,b){return r.map(([M,S],z)=>{const v=r[(z+s-1)%s],y=r[(z+1)%s],[P,A]=mn(M-x*Math.sign(y[1]-v[1]),S+x*Math.sign(y[0]-v[0]));return[P,b,A]})}const f=t.height,l=t.wall,m=f-.052,p=a(.012,0),u=a(.012,f-.04),h=a(0,f-.04),c=a(0,f),d=a(l,f),w=a(l,m);function i(x,b,M){for(let S=0;S<s;S++){const z=(S+1)%s;x.quad(b[S],M[S],M[z],b[z])}}i(o,p,u),i(e,u,h),i(e,h,c),i(e,c,d),i(o,d,w);function g(x,b,M){const S=b.map(z=>x.vertex(z,[0,M,0],z[0],z[2]));for(const[z,v,y]of Xn.triangulateShape(b.map(([P,,A])=>new q0(P,A)),[]))x.tri(S[z],S[M>0?y:v],S[M>0?v:y])}return g(n,w,1),g(o,p,-1),m}function _p(t,o,e,n){const{width:r,bottom:s,height:a,projection:f,bars:l,mid:m,frame:p}=t;function u(w,i,g,x,b,M,S){const z=(v,y)=>{const[P,A]=lt(p,m+v,-y);return[P,S,A]};No(w,[z(i,b),z(i,x),z(g,x),z(g,b)],S-M)}const h=r/2,c=f,d=s+a;u(n,-h-.07,h+.07,0,c+.035,s-.055,s),u(o,-h,h,0,.038,s,d);for(const w of[-h,0,h])u(o,w-.025,w+.025,.038,.073,s,d);for(let w=s+.045;w<d-.05;w+=.088)for(const i of[-1,1]){const g=i*h/2;u(o,g-h/2+.028,g+h/2-.028,.038,.06,w,w+.078)}for(let w=0;w<l;w++){const i=-h+w*r/(l-1);u(e,i-.012,i+.012,c-.012,c+.012,s,d)}for(const w of[-1,1]){const i=w*h;u(e,i-.012,i+.012,c/2-.012,c/2+.012,s,d);for(const g of[s+.04,s+.48,d-.1])u(e,i-.016,i+.016,.065,c-.012,g,g+.03)}for(const w of[s+.04,s+.48,d-.1])u(e,-h-.025,h+.025,c+.012,c+.04,w,w+.03)}function Gp(t,o){const e=new Io;e.name="MP2";const n=new Map;function r(p){return n.has(p)||n.set(p,new Oe),n.get(p)}const s=new Oe,a=r("bark");function f(p,u,h,c,d,w,i){const g=new st(Math.cos(u),0,Math.sin(u)),x=new st(-g.z,0,g.x);s.seed=i;const b=(M,S)=>D0(p.clone().addScaledVector(g,h*M).addScaledVector(x,c*S).add(new st(0,d*M-w*M*M-.26*c*Math.abs(S),0)));for(const M of[-1,1])s.quad(b(0,0),b(.48,0),b(.48,M),b(0,M*.03)),s.quad(b(.48,0),b(1,0),b(1,M*.035),b(.48,M))}for(const p of b3){const u=Ip(p,r("stucco"),r("coping"),r("soilMound")),h=p.planting;for(let c=0,d=h.along[0];d<=h.along[1]+1e-6;d+=h.spacing,c++){const w=oe(hn(p.id+"-"+c)),[i,g]=mn(d,h.across),x=new st(i,u-.009,g);if(h.kind==="mixed"&&c%2)for(let b=0;b<30;b++)f(x,b*2.4,.09+.16*w(),.012+.015*w(),.34+.37*w(),.075+.22*w(),.35+.35*w());else{const b=vc(w,o,(S,z,v,y,P)=>Zt(a,S,z,v,y,P),f),M=h.scale*(p.id==="south-lane-right-far-bed"&&c===0?.42:.68);b.shrub(x,w()*6.28,h.scale*h.heightScale*(.93+.16*w()),M)}}}for(const p of V2)_p(p,r("timberDark"),r("ironBlack"),r("terracotta"));const l=Ce({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});l.side=To;function m(p,u,h){const c=new r0(u.build(),h);c.name="MP2-"+p,c.castShadow=c.receiveShadow=!0,e.add(c)}m("leaves",s,l);for(const[p,u]of n)m(p,u,t[p]);return e.userData.dispose=()=>{e.removeFromParent();for(const p of e.children)p instanceof r0&&p.geometry.dispose();l.dispose()},e}const Ih=t=>{const o=pd.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},cl=t=>{const o=Ih(t),e=o.outline;return o.hard?e:ud(e,!0,o.corners??.3,o.corners??.3)},c2=t=>[...t,t[0]],yc=Ih("middle-pool-north-path"),il=yc.lines.map(t=>A2(t)),ll=yc.width/2,Ep=fd(il.map(t=>I2(t,ll)),yc.joins,.2),Tp=vi.difference([c2(cl("middle-pool-north-lawn"))],[c2(sl)]).map(t=>t.map(o=>o.slice(0,-1))),jp=cl("middle-pool-north-garden"),Dp=cl("middle-pool-north-front-patio"),qp=(t,o)=>il.some(e=>vs(t,o,e)<ll-.12),aa=H1.terraces.find(t=>t.id==="middle-pool-north-terrace"),Es={ring:aa.outline,level:aa.rise,wall:aa.outline.slice(0,aa.planting.edges.length+1),wallHeight:aa.face.height,wallThickness:aa.face.thickness};function Wp(t,o,e){const n=[];let r=0;return t.forEach((s,a)=>{a&&(r+=Math.hypot(s[0]-t[a-1][0],s[1]-t[a-1][1])),r>=o&&r<=e&&n.push(s)}),n}function _h(t,o){const e=Wr(t,o),n=Wr(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const Lp=yc.edges.filter(t=>t.kind==="hedge").map(t=>({line:_h(Wp(il[t.line],t.span[0],t.span[1]),ll+t.width/2),height:t.height,depth:t.width})),Rp={line:_h(Es.wall,aa.planting.inset),height:Es.wallHeight+.45,depth:.8},Cp=[...Lp,Rp].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),r=t.filter((s,a)=>a%n===0||a===t.length-1);return r.slice(1).map((s,a)=>{const f=r[a],l=Math.hypot(s[0]-f[0],s[1]-f[1]),m=(s[0]-f[0])/l*.15,p=(s[1]-f[1])/l*.15,u=a===0?0:1,h=a===r.length-2?0:1;return{from:[f[0]-m*u,f[1]-p*u],to:[s[0]+m*h,s[1]+p*h],height:o,depth:e}})}),Mc={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function kc(t){const[[o,e],[n,r]]=t.front,s=Math.hypot(n-o,r-e),a=(n-o)/s,f=(r-e)/s,l="mirror"in t&&t.mirror?-1:1;return([m,p])=>[o+a*m-f*p*l,e+f*m+a*p*l]}const Np=[...Cp,...Mc.sides.flatMap(t=>{const o=kc(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],Fp=Mc.sides.flatMap(t=>{const o=kc(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),Vp=Mc.sides.flatMap(t=>{const o=kc(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function Bp(t){const o=new Io;o.name="MP1-patios";const e=new Oe,n=new Oe,r=new Oe,s=new Oe,a=new Oe,f=new Oe,l=new Oe,m=new Oe;for(const[x,...b]of Tp)r.horizontal(x,.012,!0,void 0,b);r.horizontal(jp,.012),e.horizontal(Dp,.022);for(const[x,...b]of Ep)n.horizontal(x,.022,!0,void 0,b);s.horizontal(Es.ring,Es.level),Es.ring.forEach(([x,b],M)=>{const[S,z]=Es.ring[(M+1)%Es.ring.length],v=Es.level;a.quad([x,0,b],[x,v,b],[S,v,z],[S,0,z]),a.quad([S,0,z],[S,v,z],[x,v,b],[x,0,b])});const p=Es.wall,u=Wr(p,Es.wallThickness),h=Wr(p,-Es.wallThickness),c=u[2][1]<h[2][1]?u:h;ka(a,p.map((x,b)=>({left:c===u?c[b]:x,right:c===u?x:c[b],base:0,top:Es.wallHeight})));for(const x of Mc.sides){const b=kc(x),M=x.level;for(const S of x.patios){const z=S.ring.map(b);(S.paving==="stone"?n:e).horizontal(z,M),M>.1&&z.forEach(([v,y],P)=>{const[A,_]=z[(P+1)%z.length];a.quad([v,0,y],[v,M,y],[A,M,_],[A,0,_]),a.quad([A,0,_],[A,M,_],[v,M,y],[v,0,y])})}for(const S of x.lawns)r.horizontal(S.map(b),M-.008);"path"in x&&n.horizontal(I2(A2(x.path),x.pathWidth/2),M+.004);for(const S of x.walls){const z=S.points.map(b),v=S.thickness/2;ka(a,z.map(([y,P],A)=>{const[_,T]=z[Math.max(0,A-1)],[I,G]=z[Math.min(z.length-1,A+1)],E=Math.hypot(I-_,G-T),j=-(G-T)/E*v,L=(I-_)/E*v;return{left:[y-j,P-L],right:[y+j,P+L],base:0,top:S.height}}))}for(const S of x.furniture){const[z,v]=b(S.at),[y,P]=b([S.at[0]+1,S.at[1]]);d(S,z,M,v,Math.atan2(P-v,y-z)+(S.turn??0))}}function d(x,b,M,S,z){const v=Math.cos(z),y=Math.sin(z),P=(T,I)=>[b+v*T-y*I,S+y*T+v*I],A=(T,I,G)=>{const[E,j]=P(T,I);return new st(E,M+G,j)},_=(T,I,G,E,j,L,D,q=0)=>T.obox(...P(I,G),Math.cos(z+q),Math.sin(z+q),E,j,M+L,M+D);if(x.kind==="table"){_(m,0,0,1.3,.8,.71,.745);for(const I of[-.57,.57])for(const G of[-.33,.33])_(l,I,G,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,x.chairs).forEach(([I,G,E])=>{const j=Math.cos(E);_(m,I,G,.45,.42,.42,.45);for(const L of[-.21,.21])_(l,I+L,G+.19*j,.035,.035,0,.42),_(l,I+L,G-.2*j,.035,.035,0,.88),_(l,I+L,G,.045,.42,.62,.65);for(const L of[.58,.7,.8])_(m,I,G-.2*j,.4,.022,L,L+.075)})}else if(x.kind==="recliner"){f.seed=.3;const T=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let I=1;I<T.length;I++){const[G,E]=T[I-1],[j,L]=T[I],D=[A(G,-.24,E),A(G,.24,E),A(j,.24,L),A(j,-.24,L)].map(q=>[q.x,q.y,q.z]);f.quad(D[0],D[1],D[2],D[3]),f.quad(D[3],D[2],D[1],D[0]);for(const q of[-.26,.26])Zt(l,A(G,q,E),A(j,q,L),.014)}for(const I of[-.28,.28])Zt(l,A(-.42,I,.01),A(.3,I,.62),.014),Zt(l,A(.4,I,.01),A(-.4,I,.62),.014),Zt(l,A(-.42,I,.63),A(.32,I,.63),.02)}else if(x.kind==="covered"){const[T,I,G]=x.size,E=f;E.seed=x.color==="green"?2:.3;const j=(q,C)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([N,F])=>{const U=A(N*T*q/2,F*I*q/2,C);return[U.x,U.y,U.z]}),L=[j(.97,.02),j(1.03,G*.45),j(1,G-.04),j(.9,G)],D=q=>{E.quad(q[0],q[1],q[2],q[3]),E.quad(q[3],q[2],q[1],q[0])};for(let q=1;q<L.length;q++)for(let C=0;C<4;C++)D([L[q-1][C],L[q-1][(C+1)%4],L[q][(C+1)%4],L[q][C]]);D(L[3])}else if(x.kind==="mat")for(let T=0;T<12;T++)f.seed=T%2?1:0,_(f,-.55+T*.1,0,.1,.85,.004,.016);else if(x.kind==="light")_(l,0,0,.11,.11,0,.3),_(a,0,0,.13,.13,.3,.44),_(l,0,0,.17,.17,.44,.475);else if(x.kind==="meter-box")_(a,0,0,.95,.42,0,.98),_(e,0,0,1.05,.52,.98,1.03),_(l,0,.215,.4,.012,.5,.72);else if(x.kind==="parasol"){f.seed=x.color==="orange"?3:x.color==="dark"?0:x.color==="cream"?.7:1;const T=8,I=2.62;_(l,0,0,.42,.42,0,.07),Zt(m,A(0,0,.05),A(0,0,I+.06),.021);const G=(j,L)=>Array.from({length:T+1},(D,q)=>{const C=A(Math.cos(q*2*Math.PI/T)*j,Math.sin(q*2*Math.PI/T)*j,L);return[C.x,C.y,C.z]}),E=x.closed?[G(.03,I),G(.1,2.2),G(.14,1.45),G(.07,1.3)]:[G(.03,I),G(1.4,2.12),G(1.4,1.98)];for(let j=1;j<E.length;j++)for(let L=0;L<T;L++){const[D,q,C,N]=[E[j-1][L],E[j-1][L+1],E[j][L+1],E[j][L]];f.quad(D,q,C,N),f.quad(N,C,q,D)}if(!x.closed)for(let j=0;j<T;j++){const[L,D,q]=E[1][j];Zt(m,A(0,0,1.95),new st(L,D-.02,q).lerp(A(0,0,I-.04),.45),.009)}}}const w=Ce({key:"patio-stone",surface:`${fc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),i=Ce({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),g=(x,b,M,S=!0)=>{if(!b.idx.length)return;const z=new r0(b.build(),M);z.name="MP1-patio-"+x,z.castShadow=S,z.receiveShadow=!0,o.add(z)};return g("tiles",e,t.terracotta,!1),g("stone",n,w,!1),g("lawns",r,t.lawn,!1),g("walls",a,t.painted),g("soil",s,rl(),!1),g("cloth",f,i),g("frames",l,t.lounger),g("wood",m,t.timber),o}const $p="6265801UF1366N_part5",Up=.515,Op=.17,Hp=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],Yp=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],Xp={u:[.35,1.85],top:7.5,over:{y:6}},Zp={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},Kp=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Hs={building:$p,patio:Up,recess:Op,fronts:Hp,steps:Yp,corner:Xp,balcony:Zp,vines:Kp},Jp=Hs.fronts,Qp=wn.find(t=>t.id===Hs.building).ring,oc=t=>Qp[t];function S1([t,o]){const[e,n]=oc(t),[r,s]=oc(o),a=Math.hypot(r-e,s-n),f=(r-e)/a,l=(s-n)/a,m=t<o?1:-1;return{len:a,at:(p,u,h)=>[e+f*p+l*m*h,u,n+l*p-f*m*h]}}const br=(t,o,e)=>{const[n,r]=oc(o),[s,a]=oc(e),f=(s-n)**2+(a-r)**2,l=((t[0]-n)*(s-n)+(t[1]-r)*(a-r))/f;return l>-.02&&l<1.02&&Math.hypot(t[0]-n-l*(s-n),t[1]-r-l*(a-r))<.06},tu=[...Hs.fronts,...Hs.steps].map(t=>t.corners),eu=[[44,45],[53,55]];function Gh(t,o){const e=n=>br(t,n[0],n[1])&&br(o,n[0],n[1]);return tu.some(e)?"traced":eu.some(e)||br(t,54,52)&&!br(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const ou=Hs.vines.map(t=>{const o=S1(t.corners),[e,,n]=o.at(0,0,0),[r,,s]=o.at(0,0,1);return{...t,path:t.path.map(([a,f])=>o.at(a,f,.06)),out:[r-e,s-n]}});function su([t,o,,e],n,r=0){const a=(t+o)/2,f=(o-t)/2;return Array.from({length:15},(l,m)=>{const p=1-2*m/14;return[a+(f-r)*p,e-r-n*p*p]})}function nu(t){var z;const o=new Io;o.name="MP1-west-fronts";const e=new Oe,n=new Oe,r=new Oe,s=new Oe,a=new Oe,f=new Oe,l=new Oe,m=new Oe,p=new Oe,u=(v,y,P,A,_,T,I,G)=>{const[E,,j]=y.at((P+A)/2,0,(_+T)/2),[L,,D]=y.at(0,0,0),[q,,C]=y.at(1,0,0);v.obox(E,j,q-L,C-D,A-P,Math.abs(T-_),I,G);const N=[[P,_],[A,_],[A,T],[P,T]].map(([$,K])=>y.at($,I,K)),[F,U,,B]=N;(U[2]-F[2])*(B[0]-F[0])-(U[0]-F[0])*(B[2]-F[2])<0||N.reverse(),v.quad(N[0],N[1],N[2],N[3])},h=(v,y,P,A,_=[])=>{const T=[P,..._].flat(),I=D=>D.map(([q,C])=>new q0(q,C)),G=y.at(0,0,0),E=y.at(0,0,1),j=[E[0]-G[0],0,E[2]-G[2]],L=T.map(([D,q])=>v.vertex(y.at(D,q,A),j,D,q));for(const[D,q,C]of Xn.triangulateShape(I(P),_.map(I))){const[N,F,U]=[D,q,C].map(V=>new st(...y.at(T[V][0],T[V][1],A))),B=F.sub(N).cross(U.sub(N)).dot(new st(...j))>0;v.tri(L[D],L[B?q:C],L[B?C:q])}},c=(v,y,P)=>{for(let A=1;A<y.length;A++)v.quad(y[A-1],y[A],P[A],P[A-1]),v.quad(P[A-1],P[A],y[A],y[A-1])},d=v=>{const[y,P,A]=v.opening;return[[y,A],[P,A],...su(v.opening,v.sag)]},w=(v,y,P)=>{const[A,_,T,I]=y.opening,G=(A+_)/2,E=(_-A)/2,j=q=>I-y.sag*((q-G)/E)**2;if(h(s,v,d(y),-P+.005),y.kind==="window"){for(const q of[A,_-.045])u(r,v,q,q+.045,-P,-P+.05,T,j(q+.02));u(r,v,A,_,-P,-P+.05,T,T+.05),u(r,v,A,_,-P,-P+.05,I-y.sag-.02,I-.01),u(l,v,A-.03,_+.03,-P,.03,T-.045,T);return}const L=y.leaves??2,D=(_-A)/L;for(let q=0;q<L;q++){if(y.ajar&&q>0&&q<L-1||y.ajar&&L===2&&q===0)continue;const C=A+q*D+.008,N=C+D-.016,F=-P+.02,U=.04,B=Math.min(j(C),j(N));for(const ot of[C,N-.06])u(r,v,ot,ot+.06,F,F+U,T+.01,Math.min(j(ot),j(ot+.06)));const V=Array.from({length:7},(ot,yt)=>C+(N-C)*yt/6);h(r,v,[[C,B-.1],[N,B-.1],...V.slice().reverse().map(ot=>[ot,j(ot)])],F+U);const $=B-T,K=$>1.6?[.01,$*.42,$-.12]:[.01,$*.5,$-.12];for(const ot of K)u(r,v,C,N,F,F+U,T+ot,T+ot+.08);for(let ot=T+.12;ot<B-.1;ot+=.055)u(r,v,C+.05,N-.05,F+.004,F+U-.01,ot,ot+.037)}},i=(v,y,P,A)=>{const _=(T,I,G)=>Array.from({length:17},(E,j)=>{const L=2*j/16-1;return v.at((y[0]+y[1])/2+L*((y[1]-y[0])/2+G),P+T+A*(1-L*L),I)});for(const[T,I,G]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(n,_(T,G,G),_(I,G,G)),c(n,_(T,0,G),_(T,G,G)),c(n,_(I,0,G),_(I,G,G))},g=(v,y,P,A)=>{const _=(I,G,E)=>new st(...v.at(I,E,G));u(n,v,y[0],y[1],0,A+.03,P[0]-.09,P[0]),u(l,v,y[0]-.01,y[1]+.01,0,A+.04,P[0],P[0]+.02);for(const I of[P[0]+.08,P[1]]){Zt(a,_(y[0],A,I),_(y[1],A,I),.011);for(const G of y)Zt(a,_(G,0,I),_(G,A,I),.011)}const T=Math.round((y[1]-y[0])/.1);for(let I=0;I<=T;I++){const G=y[0]+(y[1]-y[0])*I/T;Zt(a,_(G,A,P[0]+.02),_(G,A,P[1]),.007)}},x=(v,y,P)=>{u(n,v,y-.055,y+.055,0,.03,P-.05,P+.42),u(p,v,y-.06,y+.06,.06,.18,P+.04,P+.28);for(const A of[-.065,.05])for(const _ of[.055,.17])u(n,v,y+A,y+A+.015,_,_+.015,P+.02,P+.3);u(n,v,y-.08,y+.08,.03,.2,P+.28,P+.32),u(n,v,y-.045,y+.045,.07,.165,P+.32,P+.38),u(n,v,y-.075,y+.075,.03,.195,P,P+.035)};for(const v of Jp){const y=S1(v.corners),P=v.from??0,A=(z=v.panels)==null?void 0:z[0],_=I=>A&&I.opening[3]<A.y[1]?A.out:0,T=v.openings.filter(I=>!_(I));if(e.seed=.4,h(e,y,[[P,-.02],[y.len,-.02],[y.len,v.top],[P,v.top]],0,T.map(d)),u(e,y,P,y.len,-.28,-.005,Math.max(5.6,...v.openings.map(I=>I.opening[3]+.04)),v.top-.001),A){const I=v.openings.filter(j=>_(j)>0),[G,E]=A.u;h(e,y,[[G,A.y[0]],[E,A.y[0]],[E,A.y[1]],[G,A.y[1]]],A.out,I.map(d)),c(e,[y.at(E,A.y[0],0),y.at(E,A.y[1],0),y.at(G,A.y[1],0),y.at(G,A.y[0],0)],[y.at(E,A.y[0],A.out),y.at(E,A.y[1],A.out),y.at(G,A.y[1],A.out),y.at(G,A.y[0],A.out)]);for(const j of A.bands)u(n,y,G,E+.05,0,A.out+.05,j,j+.05),u(n,y,G,E+.03,0,A.out+.025,j-.035,j)}for(const I of v.openings){const G=_(I),E=Hs.recess,j=[...d(I),d(I)[0]],L=G?G-.012:E;c(e,j.map(([D,q])=>y.at(D,q,G)),j.map(([D,q])=>y.at(D,q,G-L))),w({len:y.len,at:(D,q,C)=>y.at(D,q,C+G)},I,L)}if(v.windowHood){const{u:[I,G],y:E,cornice:j,top:L}=v.windowHood,D=v.openings[0].opening;for(const[N,F]of[[I,D[0]-.03],[D[1]+.03,G]])u(n,y,N,F,0,.06,E[0],E[1]);u(n,y,I,G,0,.06,D[3]+.05,E[1]),u(n,y,I-.04,G+.04,0,.1,E[1],E[1]+.05),u(n,y,I-.03,G+.03,0,.05,E[1]+.05,j),u(n,y,I-.17,G+.17,0,.22,j,j+.05);const q=(N,F)=>y.at(N,j+.05,F),C=(N,F)=>y.at(N,L,F);c(n,[q(I-.13,0),q(I-.13,.18),q(G+.13,.18),q(G+.13,0)],[C(I,0),C(I,.05),C(G,.05),C(G,0)]),u(n,y,I-.02,G+.02,0,.08,L,L+.04)}if(v.awning){const{u:[I,G],y:E,drop:j,out:L}=v.awning,D=(A==null?void 0:A.out)??0;u(n,y,I,G,D,D+.12,E-.02,E+.08);const q=(N,F,U)=>y.at(N,U,F);c(m,[q(I,D+.04,E),q(G,D+.04,E)],[q(I,D+L,E-j*.5),q(G,D+L,E-j*.5)]);const C=Array.from({length:57},(N,F)=>I+(G-I)*F/56);c(m,C.map(N=>q(N,D+L,E-j*.5)),C.map((N,F)=>q(N,D+L,E-j*.82-.07*Math.abs(Math.sin(F*Math.PI/8)))))}if(v.column){const{u:I,y:[G,E]}=v.column,j=L=>new st(...y.at(I,L,.02));Zt(n,j(G),j(E-.1),.085,.075,14);for(const[L,D]of[[0,.1],[E-G-.16,.095],[E-G-.08,.115]])Zt(n,j(G+L),j(G+L+.05),D,D,14)}v.sill&&u(l,y,v.sill.u[0],v.sill.u[1],-.1,.05,v.sill.y-.05,v.sill.y);for(const I of v.doorHoods??[]){i(y,I.u,I.y,I.rise);const G=v.openings[v.openings.length-1].opening;for(const[E,j]of[[I.u[0]+.06,G[0]-.04],[G[1]+.04,I.u[1]-.06]])u(n,y,E,j,0,.045,Hs.patio,I.y+.02)}for(const I of v.railings??[])g(y,I.u,I.y,I.out);if(v.cornice){const{u:[I,G],y:E,out:j}=v.cornice;for(const[L,D]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])u(n,y,I,G,0,j+D-.06,E+L,E+L+.06)}for(const[I,G]of v.lanterns??[])x({len:y.len,at:(E,j,L)=>y.at(E,j,L+((A==null?void 0:A.out)??0))},I,G)}for(const v of Hs.steps){const y=S1(v.corners);h(e,y,[[0,-.02],[y.len,-.02],[y.len,v.top],[0,v.top]],0);const P=v.corners[0]===50?[0,2.6]:v.corners[0]===48?[-1.9,y.len]:[0,1.2];u(e,y,P[0],P[1],-.26,-.002,5.6,v.top-.002)}{const{u:[v,y],top:P,over:A}=Hs.corner,_=S1([54,52]);u(e,_,v,y,-2.1,-.004,-.02,P-.002),u(e,_,v,y,-4.2,-2.1,A.y,P-.002)}{const v=Hs.balcony,y=S1(v.corners),[P,A]=v.u,_=(B,V,$)=>new st(...y.at(B,V,$)),T=-.68;u(n,y,P,A,T,v.out+.06,v.deck[0],v.deck[1]),u(n,y,P-.02,A+.02,.02,v.out+.1,v.deck[1]-.06,v.deck[1]-.005);for(const B of v.posts)u(r,y,B-.05,B+.05,v.out-.1,v.out,v.deck[1],v.beam),u(r,y,B-.18,B+.18,v.out-.095,v.out-.005,v.beam-.09,v.beam),u(r,y,B-.11,B+.11,v.out-.095,v.out-.005,v.beam-.17,v.beam-.09);u(r,y,P-.05,A+.05,v.out-.12,v.out+.02,v.beam,v.beam+.13),u(r,y,P,A,v.out-.09,v.out-.01,v.rail-.06,v.rail),u(r,y,P,A,v.out-.08,v.out-.02,v.deck[1]+.07,v.deck[1]+.12);for(let B=P+.13;B<A-.05;B+=.135)u(r,y,B-.02,B+.02,v.out-.07,v.out-.03,v.deck[1]+.1,v.rail-.04);for(const B of[P+.03,A-.03]){u(r,y,B-.03,B+.03,0,v.out-.05,v.rail-.06,v.rail),u(r,y,B-.05,B+.05,T,v.out,v.beam,v.beam+.13);for(let V=.1;V<v.out-.12;V+=.135)u(r,y,B-.02,B+.02,V,V+.04,v.deck[1],v.rail-.04)}for(const B of v.braces)Zt(r,_(B,v.braceFoot,T+.03),_(B,v.deck[0]+.02,.1),.05,.05,6);const I=v.roof,[G,E]=I.u,[j,L]=I.eave,D=T-.02,q=Math.hypot(j-D,I.ridge-L),C=(B,V,$)=>y.at(B,$,V),N=.21,F=Math.round((E-G)/N),U=7;for(let B=0;B<F;B++){const V=G+(B+.5)*(E-G)/F;for(let $=0;$<U;$++){const K=$/U,ot=($+1.12)/U,yt=(ft,Tt)=>_(V,L+(I.ridge-L)*ft+Tt,j+(D-j)*ft);f.seed=(B*7+$*13)%17/17,Zt(f,yt(K,.05),yt(Math.min(1,ot),.02),.088,.07,10)}}f.quadUV(C(G,j,L),C(E,j,L),C(E,D,I.ridge),C(G,D,I.ridge),[0,0],[E-G,0],[E-G,q],[0,q]),f.quadUV(C(E,j,L),C(G,j,L),C(G,D,I.ridge),C(E,D,I.ridge),[0,0],[E-G,0],[E-G,q],[0,q]),c(n,[C(G,j-.04,L-.03),C(E,j-.04,L-.03)],[C(G,T,v.beam+.1),C(E,T,v.beam+.1)]),u(n,y,G,E,j-.08,j-.02,L-.09,L);for(const B of[G,E])c(n,[C(B,j-.02,L-.09),C(B,D,L-.09)],[C(B,j-.02,L),C(B,D,I.ridge)]);Zt(f,_(G,I.ridge+.03,D+.04),_(E,I.ridge+.03,D+.04),.1,.1,10)}const b=Ce({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});b.side=To;const M=Ce({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),S=(v,y,P,A=!0)=>{if(!y.idx.length)return;const _=new r0(y.build(),P);_.name="MP1-west-"+v,_.castShadow=A,_.receiveShadow=!0,o.add(_)};return S("walls",e,t.stucco),S("mouldings",n,t.painted),S("shutters",r,t.timber),S("glass",s,t.glass,!1),S("iron",a,t.ironBlack),S("tiles",f,M),S("sills",l,t.terracotta),S("awning",m,b),S("lanterns",p,t.glass,!1),o}const i2=new st,l2=new st,h2=new st;function On(t,o,e,n){const r=(a,f)=>f.set(t.pos[a*3],t.pos[a*3+1],t.pos[a*3+2]),s=r(o,new st);r(e,i2).sub(s),r(n,l2).sub(s),h2.set(t.nor[o*3]+t.nor[e*3]+t.nor[n*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[n*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[n*3+2]),i2.cross(l2).dot(h2)<0?t.tri(o,n,e):t.tri(o,e,n)}function yr(t,[o,e],n,r,s=14,a=0,f=Math.PI*2){const l=t.vertexCount;let m=0;r.forEach(([u,h],c)=>{const[d,w]=r[Math.max(0,c-1)],[i,g]=r[Math.min(r.length-1,c+1)],x=Math.hypot(i-d,g-w)||1,b=(g-w)/x,M=-(i-d)/x;c&&(m+=Math.hypot(u-d,h-w));for(let S=0;S<=s;S++){const z=a+(f-a)*S/s;t.vertex([o+Math.cos(z)*u,n+h,e+Math.sin(z)*u],[Math.cos(z)*b,M,Math.sin(z)*b],(u||.01)*z,m)}});const p=s+1;for(let u=1;u<r.length;u++)for(let h=0;h<s;h++){const c=l+(u-1)*p+h,d=l+u*p+h;r[u-1][0]>0&&On(t,c,c+1,d),r[u][0]>0&&On(t,c+1,d+1,d)}}function d2(t,o,e,n,r,s){const f=[0,1,2,3].map(c=>{const d=c*Math.PI/6;return[.03-Math.cos(d)*.03,r-.03+Math.sin(d)*.03]}),l=[[0,n],...f,...f.map(([c,d])=>[e-c,d]).reverse(),[e,n]],m=o.slice(1).map((c,d)=>{const w=o[d],i=Math.hypot(c[0]-w[0],c[1]-w[1]);return[(c[0]-w[0])/i,(c[1]-w[1])/i]}),p=([c,d])=>[-d*s,c*s];let u=0;const h=[];m.forEach((c,d)=>{const w=Math.hypot(o[d+1][0]-o[d][0],o[d+1][1]-o[d][1]),i=[d,d+1].map((g,x)=>{const b=x?m[d+1]:m[d-1],M=p(c),S=b?p(b):M,z=b&&c[0]*b[0]+c[1]*b[1]>.8,v=[M[0]+S[0],M[1]+S[1]],y=2/Math.max(v[0]**2+v[1]**2,.8),P=[v[0]*y,v[1]*y],A=Math.hypot(...v),_=z?[v[0]/A,v[1]/A]:M;return l.map(([T,I],G)=>{const[E,j]=l[Math.max(0,G-1)],[L,D]=l[Math.min(l.length-1,G+1)],q=Math.hypot(L-E,D-j),C=-(D-j)/q,N=(L-E)/q,F=[o[g][0]+P[0]*T,I,o[g][1]+P[1]*T];return{at:F,id:t.vertex(F,[_[0]*C,N,_[1]*C],u+x*w,I)}})});d||h.push(i[0].map(g=>g.at)),d===m.length-1&&h.push(i[1].map(g=>g.at));for(let g=1;g<l.length;g++){const[x,b,M,S]=[i[0][g-1].id,i[1][g-1].id,i[1][g].id,i[0][g].id];On(t,x,b,M),On(t,x,M,S)}u+=w}),h.forEach((c,d)=>{const w=d?m[m.length-1]:[-m[0][0],-m[0][1]],i=c.map(g=>t.vertex(g,[w[0],0,w[1]],0,g[1]));for(let g=1;g<i.length-1;g++)On(t,i[0],i[g],i[g+1])})}function au(t,o,e,n){const r=o.reduce((u,h)=>u+h[0],0)/o.length,s=o.reduce((u,h)=>u+h[1],0)/o.length,a=[[0,e,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],f=t.vertexCount;for(const[u,h,c]of a)o.forEach(([d,w],i)=>{const[g,x]=o[(i+o.length-1)%o.length],[b,M]=o[(i+1)%o.length];let S=M-x,z=-(b-g);const v=Math.hypot(S,z);S*(d-r)+z*(w-s)<0&&(S=-S,z=-z);const y=Math.sqrt(1-c*c);t.vertex([d-S/v*u,h,w-z/v*u],[S/v*y,c,z/v*y],i*.03,h)});const l=o.length;for(let u=1;u<a.length;u++)for(let h=0;h<l;h++){const c=(h+1)%l,d=f+(u-1)*l,w=f+u*l;On(t,d+h,d+c,w+h),On(t,d+c,w+c,w+h)}const m=t.vertex([r,n,s],[0,1,0],0,0),p=f+(a.length-1)*l;for(let u=0;u<l;u++)On(t,m,p+u,p+(u+1)%l)}function io(t,o,e,n,r,s,a,f){t.obox(...lt(o,(e+n)/2,(r+s)/2),o.ax,o.az,n-e,s-r,a,f)}function ks(t,o,e,n,r,s=0){const a=e/2+s,f=o+n+s,l=(a*a+r*r)/(2*r),m=Math.asin(a/l);return[[t-a,o],...Array.from({length:15},(p,u)=>{const h=-m+2*m*u/14;return[t+Math.sin(h)*l,f-l+Math.cos(h)*l]}),[t+a,o]]}function ru(t,o,e,n,r){const s=e/2,a=(s*s+n*n)/(2*n),f=Math.asin(s/a),l=m=>Array.from({length:17},(p,u)=>{const h=-f+2*f*u/16;return[t+Math.sin(h)*m,o-a+Math.cos(h)*m]});return[...l(a),...l(a+r).reverse()]}function _r(t,o,e,n,r,s,a,f){const m=[[r,r+.1],...f?[[f-.045,f+.045]]:[],[s-.06,s]];for(const[u,h]of[[e,e+.055],[n-.055,n]])io(t,o,u,h,a,a+.035,r,s);for(const[u,h]of m)io(t,o,e+.055,n-.055,a+.003,a+.035,u,h);const p=(u,h,c)=>{const[d,w]=lt(o,u,h);return[d,c,w]};for(let u=1;u<m.length;u++){const h=m[u-1][1],c=m[u][0],d=Math.round((c-h)/.046),w=(c-h)/d;for(let i=0;i<d;i++){const g=h+i*w,x=e+.055,b=n-.055;t.quad(p(b,a+.006,g),p(x,a+.006,g),p(x,a+.03,g+w*1.05),p(b,a+.03,g+w*1.05)),t.quad(p(b,a+.016,g-.011),p(x,a+.016,g-.011),p(x,a+.006,g),p(b,a+.006,g))}}}function cu(t,o,e,n){const{frame:r,width:s,depth:a}=y5,f=Po+2.72,l=.27,m=S=>6.09+.56*S,p=(S,z,v,y)=>[[S,v],[z,v],[z,y],[S,y]],u=(S,z,v)=>{const[y,P]=lt(r,S,z);return[y,v,P]};function h(S,z,v,y,P,A){const I=Array.from({length:S},(E,j)=>s*(j+.5)/S),G=I.map(E=>ks(E,P,.91,A,.14));Q0(t,r,z,z+.26,p(0,s,v,y),G);for(const E of I){Q0(o,r,z+.14,z+.19,ks(E,P,.91,A,.14,.01));for(const[j,L]of[[E-.91/2,E-.005],[E+.005,E+.91/2]])_r(o,r,j,L,P+.01,P+A-.14,z+.1,P+A*.52)}}h(2,0,-.02,f-.18,Po,2.14),h(3,l,f-.02,m(l)-.035,f+.035,2.6),Q0(t,r,-.22,a+.12,p(-.025,s+.025,f-.21,f)),Q0(t,r,-.265,-.205,p(-.06,s+.06,f-.11,f-.035));const c=n0(lt(r,s,0),[r.cx,r.cz]);for(const S of[0,s-.105])Q0(t,c,S,S+.105,[[.02,f],[l+.02,f],[l+.02,m(l)],[.02,m(.02)]]);Q0(t,c,-.08,.06,p(l,1.05,f-.02,m(l)-.055));for(const S of[.11,s/2,s-.11])Q0(o,c,S-.035,S+.035,[[-.2,f-.21],[0,f-.77],[0,f-.21]]);const d=-.105;for(const S of[f+.09,f+1.01]){Q0(o,r,d-.038,d+.038,p(.055,s-.055,S,S+.055));for(const z of[.09,s-.09])io(o,r,z-.032,z+.032,d,.06,S,S+.055)}for(let S=0;S<=24;S++){const z=.09+(s-.18)*S/24,v=S%8===0,y=v?.043:.022;io(o,r,z-y,z+y,d-y,d+y,v?f:f+.13,v?m(d)-.12:f+1.02)}const w=-.34,i=(S,z,v,y,P,A)=>Q0(o,c,v,y,[[S,m(S)+A-P],[z,m(z)+A-P],[z,m(z)+A],[S,m(S)+A]]);i(w,l+.035,-.09,s+.09,.085,0),i(d-.065,d+.065,.015,s-.015,.12,-.08),Q0(t,r,w-.025,w+.02,p(-.1,s+.1,m(w)-.09,m(w)+.01));const g=e.seed;e.seed=n;const x=16,b=2,M=(l-w)/b;for(let S=0;S<x;S++){const z=(s+.18)*(S+.5)/x-.09;for(let v=0;v<b;v++){const y=(P,A,_)=>{const T=Math.PI*A/8,I=(P?.088:.111)-_,G=w+v*M+(P?M+.012:-.053);return u(z-I*Math.cos(T),G,m(G)+.003+I*Math.sin(T))};for(let P=0;P<8;P++)e.quad(y(!1,P,0),y(!0,P,0),y(!0,P+1,0),y(!1,P+1,0)),e.quad(y(!1,P,0),y(!1,P+1,0),y(!1,P+1,.016),y(!1,P,.016)),v===0&&e.quad(y(!1,P,.016),y(!1,P+1,.016),y(!0,P+1,.016),y(!0,P,.016))}}e.seed=g}const iu=0,si=1,lu=2,hu=3,ni=4,ai=5,f2=6,Gr=[];function du(t,o,e){return H2(t,o)?(Gr.push({p:t,q:o,height:e}),!0):!1}function ri(t,o,e,n){const r=a=>n*Pe(o,...a)[1]-e-.02,s=[];for(let a=0;a<t.length;a++){const f=t[a],l=t[(a+1)%t.length],m=r(f),p=r(l);if(m>=0&&s.push(f),m*p<0){const u=m/(m-p);s.push([f[0]+(l[0]-f[0])*u,f[1]+(l[1]-f[1])*u])}}return s}function fu(t){const o=new Io;o.name="NP1-gateway-patio";const e=new Oe,n=new Oe,r=new Oe,s=new Oe,a=new Oe,f=new Oe,l=new Oe;n.horizontal(Z1,.012);for(const g of[U0,Fn])n.horizontal(g.outline,.008);n.horizontal(md(U0),Po),r.horizontal(ri(Fn.outline,Ts,js.width/2,-1),Fn.rise+.012);for(const g of U2(U0)){const x=M1(U0),b=U0.face.thickness,M=[...j1(g,x*(b-.02)),...j1(g,x*1.12).reverse()],S=ri(M,Ts,dn.across,1),z=Math.sign(Pe(Ir,...g[0])[1]);r.horizontal(ri(S,Ir,Rs.width/2,z),Po+.012)}m(Ts,js.stair.risers,js.stair.tread,js.width,0),m(Ir,Rs.risers,Rs.tread,Rs.width,.01);for(const g of[U0,Fn])for(const x of pu(g))g===U0&&Math.hypot(x[0][0]-g.outline[1][0],x[0][1]-g.outline[1][1])<.001&&(x[0]=lt(Ts,.025,dn.across)),d2(e,x,g.face.thickness,-.03,Vc(g),M1(g));{const{r:g,across:x,front:b,back:M}=dn,S=b+g,z=Vc(U0),v=(A,_)=>lt(Ts,A,x+_),y=e.vertexCount,P=Array.from({length:17},(A,_)=>v(S-g*Math.sin(_*Math.PI/16),-g*Math.cos(_*Math.PI/16)));au(e,[...P,v(M,g),v(M,-g)],-.03,z);for(let A=3*y;A<e.pos.length;A+=3){const _=Pe(Ts,e.pos[A],e.pos[A+2])[0];if(_>=S||e.pos[A+1]<0)continue;const T=Math.min(1,(S-_)/g),I=Math.sqrt(1-T*T);e.pos[A+1]-=g*(1-I);const G=new st(e.nor[A],e.nor[A+1],e.nor[A+2]),E=T/Math.max(I,.01);G.set(G.x-E*G.y*Ts.ax,G.y,G.z-E*G.y*Ts.az).normalize(),e.nor[A]=G.x,e.nor[A+1]=G.y,e.nor[A+2]=G.z}}{const g=$n,[x,b,M,S]=g.outline,z=g.face.thickness;d2(e,[x,b],z,-.03,Vc(g),M1(g));const v=j1([x,b],M1(g)*(z-.02)),y=g.rise+.012;r.horizontal([...v,M,S],y);for(const[P,A]of[[v[1],M],[M,S],[S,v[0]]])e.quad([P[0],-.03,P[1]],[A[0],-.03,A[1]],[A[0],y,A[1]],[P[0],y,P[1]])}U0.edges.forEach((g,x)=>{if(g.kind!=="end"||g.open||x===Rs.edge)return;const{a:b,b:M,n:S}=Vi(U0,x),z=U0.face.thickness;e.obox((b[0]+M[0])/2+S[0]*z/2,(b[1]+M[1])/2+S[1]*z/2,(M[0]-b[0])/Math.hypot(M[0]-b[0],M[1]-b[1]),(M[1]-b[1])/Math.hypot(M[0]-b[0],M[1]-b[1]),Math.hypot(M[0]-b[0],M[1]-b[1]),z,-.03,Po-.004)});for(const{p:g,q:x,height:b}of Gr)!O2(g,x)&&!Hr.some(M=>qa(M,g)&&qa(M,x))&&Q0(e,n0(g,[x[0]-g[0],x[1]-g[1]]),0,.2,oa(0,Math.hypot(x[0]-g[0],x[1]-g[1])+.15,-.02,b));Hr.forEach(p),cu(e,s,l,si);for(const g of Si)h(g);function m(g,x,b,M,S){const z=M/2-S,v=Po/x,y=(x-1)*b,P=.055;for(let A=0;A<x;A++){const _=A*b,T=v*(A+1),I=A===x-1,G=g===Ts&&A===0,E=I?y+.001:_+b+.02,j=Array.from({length:9},(D,q)=>[_-.022-.012*Math.sin(q*2.7+A*1.9)-(q%8?0:-.014),-z+2*z*q/8]);if(G){const D=[[E,-z],[.21,-z-.055],[.105,-z-.12]];for(let C=0;C<=6;C++){const N=Math.PI*C/12;D.push([.068-.085*Math.sin(N),-z-.065-.085*Math.cos(N)])}j.unshift(...D);const q=[...j,[E,z]].map(([C,N])=>lt(g,C+.012,N));for(let C=1;C<q.length;C++){const[N,F]=q[C-1],[U,B]=q[C];e.quad([N,-.03,F],[U,-.03,B],[U,T-P,B],[N,T-P,F])}n.horizontal([[.22,-z],[-.11,-z],[-.11,-z-.28],[.22,-z-.28]].map(([C,N])=>lt(g,C,N)),.014)}else io(e,g,_,I?y+.05:y,-z,z,A?v*A-.01:-.03,T-P);const L=[...j,[E,z],...G?[]:[[E,-z]]].map(([D,q])=>lt(g,D,q));n.horizontal(L,T),G&&n.horizontal(L,T-P,!1);for(let D=0;D<(G?j.length:j.length-1);D++){const[q,C]=[L[D],L[D+1]];n.quad([q[0],T-P,q[1]],[C[0],T-P,C[1]],[C[0],T,C[1]],[q[0],T,q[1]]),n.quad([C[0],T-P,C[1]],[q[0],T-P,q[1]],[q[0],T,q[1]],[C[0],T,C[1]])}}}function p(g,x){const{length:b,door:M}=g,{ax:S,az:z,cx:v,cz:y,ox:P,oz:A}=g.frame,_=n0([P-v*B1,A-y*B1],[S,z]),T=Gr.find(ot=>qa(g,ot.p)&&qa(g,ot.q)),I=Math.max(((T==null?void 0:T.height)??6)+1.45,7.4),G=.34,E=Math.min(0,...Gr.filter(ot=>qa(g,ot.p)&&qa(g,ot.q)).map(ot=>Pe(_,...ot.p)[0])),j=Po+3.88,L=g.windows.map(ot=>({...ot,height:1.36,rise:.17})),D=L.map(ot=>ks(ot.at,j,ot.width,ot.height,ot.rise));let q=Po,C=0;M&&(C=Pe(_,...M.at)[0],q=Po+(M.step??0),D.push(ks(C,q,M.width,M.height,M.rise))),Q0(e,_,0,G,oa(E,b,-.02,I),D),io(e,_,E,b,-.03,G+.02,I,I+.05);for(const ot of L){const[yt,ft,Tt]=[ot.at-ot.width/2,ot.at+ot.width/2,j+ot.height-ot.rise];Q0(s,_,.11,.16,ks(ot.at,j,ot.width,ot.height,ot.rise,.01));for(const[Yt,Xt]of[[yt,ot.at-.004],[ot.at+.004,ft]])_r(s,_,Yt,Xt,j+.01,Tt+.02,.07,j+.6);l.seed=si,io(l,_,yt-.06,ft+.06,-.03,.1,j-.025,j)}if(L.length===2){const ot=(L[0].at+L[1].at)/2,yt=lt(_,ot,.015);yr(e,yt,j,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),io(e,_,ot-.085,ot+.085,-.075,.03,j+1.05,j+1.11)}if(!M)return;const N=L.length===1,F=N?-.12:0,U=M.lanterns.map(ot=>C-ot);if(N){const ot=Math.min(...U)-.2,yt=Math.max(...U)+.2,ft=L[0];Q0(e,_,F,0,oa(ot,yt,-.02,j-.1),[ks(C,q,M.width,M.height,M.rise)]);for(const[Xt,ze,Et]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])Q0(e,_,F-Et,.004,oa(ot-Et,yt+Et,j+Xt,j+ze));const Tt=ft.width/2,Yt=j+ft.height;Q0(e,_,-.045,0,oa(ft.at-Tt-.13,ft.at+Tt+.13,j-.04,Yt+.52),[ks(ft.at,j,ft.width,ft.height,ft.rise)]);for(const[Xt,ze,Et]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])Q0(e,_,-.045-Et,.004,oa(ft.at-Tt-.13-Et,ft.at+Tt+.13+Et,Yt+Xt,Yt+ze))}M.surround&&Q0(e,_,-.04,0,ks(C,Po,M.width,M.height,M.rise,M.surround),[ks(C,q,M.width,M.height,M.rise)]),M.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([ot,yt],ft)=>Q0(e,_,-.04-ot,0,ru(C,q+M.height+(M.surround??0)+.1+yt,M.hood+ft*.05,M.rise,ft===2?.045:.052)));const B=C-M.width/2,V=C+M.width/2,$=q+M.height-M.rise,K=.2;if(M.leaves==="louvred"){Q0(s,_,K,K+.05,ks(C,q,M.width,M.height,M.rise,.01));for(let ot=0;ot<4;ot++)_r(s,_,B+M.width*ot/4+.003,B+M.width*(ot+1)/4-.003,q+.015,$+.02,K-.04,q+.96);io(s,_,B,V,K-.045,K,$+.02,$+.06)}else{Q0(f,_,K+.06,K+.1,ks(C,q,M.width,M.height,M.rise,.01)),Q0(a,_,K,K+.055,ks(C,q,M.width,M.height,M.rise,.01),[oa(B+.08,V-.08,q+.005,$-.05)]);for(const[ot,yt]of[[B+.08,C-.004],[C+.004,V-.08]]){for(const[ft,Tt]of[[ot,ot+.085],[yt-.085,yt]])io(a,_,ft,Tt,K+.012,K+.06,q+.02,$-.05);for(const[ft,Tt]of[[q+.02,q+.3],[q+.95,q+1.01],[$-.14,$-.05]])io(a,_,ot,yt,K+.016,K+.06,ft,Tt)}l.seed=ai;for(const ot of[C-.05,C+.05])io(l,_,ot-.012,ot+.012,K-.03,K+.012,q+.98,q+1.1);for(const ot of[-1,1]){const yt=lt(_,ot<0?B+.045:V-.045,K-.02),ft=lt(_,ot<0?B+.19:V-.19,F-.16),Tt=n0(ot<0?yt:ft,ot<0?[ft[0]-yt[0],ft[1]-yt[1]]:[yt[0]-ft[0],yt[1]-ft[1]]),Yt=Math.hypot(ft[0]-yt[0],ft[1]-yt[1]),Xt=n0(lt(Tt,Yt,0),[-Tt.ax,-Tt.az]);for(const ze of[Tt,Xt])_r(a,ze,0,Yt,q+.015,$-.04,-.04,q+.86);io(a,Tt,.01,Yt-.01,-.005,.005,q+.015,$-.04)}}if(M.step){const ot=M.width/2+.08;io(e,_,C-ot,C+ot,-.34,.02,Po-.01,q-.03),l.seed=iu,io(l,_,C-ot-.01,C+ot+.01,-.36,K+.05,q-.03,q+.006)}for(const ot of U)u(_,ot,N&&ot>Math.min(...U)-.2?F:0,Po+1.62);x===0&&yr(e,lt(_,b-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function u(g,x,b,M){const S=lt(g,x,b-.115);io(e,g,x-.03,x+.03,b-.08,b,M+.06,M+.12),io(e,g,x-.045,x+.045,b-.015,b,M-.12,M+.2),yr(e,S,M,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),l.seed=ai;for(let z=0;z<8;z++){const v=(z+.5)*Math.PI/4;l.obox(S[0]+Math.cos(v)*.0705,S[1]+Math.sin(v)*.0705,-Math.sin(v),Math.cos(v),.024,.008,M-.12,M+.1)}}function h(g){const x=n0(g.at,X2(g.turn??0)),b=Po,M=(z,v,y)=>{const[P,A]=lt(x,z,v);return new st(P,b+y,A)},S=(z,v,y,P)=>{const[A,_,T,I]=[z,v,y,P].map(G=>[G.x,G.y,G.z]);l.quad(A,_,T,I),l.quad(I,T,_,A)};if(g.kind==="dining-set"){const z=Ha.length/2,v=Ha.width/2;for(let P=0;P<7;P++){const A=-v+Ha.width*P/7+.0025,_=-v+Ha.width*(P+1)/7-.0025;l.seed=hu+P*.05,io(l,x,-z,z,A,_,b+.713,b+.74);const T=(I,G)=>M(I,G,.713).toArray();l.quad(T(-z,A),T(z,A),T(z,_),T(-z,_))}l.seed=ni;for(const P of[-v+.09,v-.09])io(l,x,-z+.05,z-.05,P-.02,P+.02,b+.66,b+.714);for(const P of[-z+.08,z-.08]){io(l,x,P-.02,P+.02,-v+.09,v-.09,b+.66,b+.714);for(const A of[-v+.09,v-.09])io(l,x,P-.025,P+.025,A-.025,A+.025,b,b+.714)}const y=(g.seats??6)/2;for(const P of[-1,1])for(let A=0;A<y;A++){const _=(A-(y-1)/2)*.6,T=E=>P*(v+.06+E),I=.24,G=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let E=1;E<G.length;E++){const[j,L]=G[E-1],[D,q]=G[E];l.seed=f2,S(M(_-I+.02,T(j),L),M(_+I-.02,T(j),L),M(_+I-.02,T(D),q),M(_-I+.02,T(D),q)),l.seed=ni;for(const C of[-I,I])Zt(l,M(_+C,T(j),L),M(_+C,T(D),q),.013)}l.seed=ni,Zt(l,M(_-I,T(.56),.95),M(_+I,T(.56),.95),.013);for(const E of[-I,I])Zt(l,M(_+E,T(.02),0),M(_+E,T(.03),.64),.014),Zt(l,M(_+E,T(.5),0),M(_+E,T(.4),.42),.014),Zt(l,M(_+E,T(0),.64),M(_+E,T(.5),.66),.018)}}else if(g.kind==="wrapped-parasol"){l.seed=lu,io(l,x,-.25,.25,-.25,.25,b,b+.09),io(l,x,-.21,.21,-.21,.21,b+.09,b+.14),l.seed=f2;const z=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],v=18,y=([P,A],_)=>Array.from({length:v+1},(T,I)=>{const G=I*2*Math.PI/v,E=A*(1+.1*Math.sin(G*5+_*.5)+.05*Math.sin(G*3-_));return M(Math.cos(G)*E,Math.sin(G)*E,P)});for(let P=1;P<z.length;P++){const A=y(z[P-1],P-1),_=y(z[P],P);for(let T=0;T<v;T++)S(A[T+1],A[T],_[T],_[T+1])}}else if(g.kind==="chiminea"){const z=g.at;l.seed=si,yr(l,z,b,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),l.seed=ai;for(let _=0;_<3;_++){const T=_*2*Math.PI/3+.4;Zt(l,M(Math.cos(T)*.12,Math.sin(T)*.12,.25),M(Math.cos(T)*.24,Math.sin(T)*.24,0),.016)}const v=Si.find(_=>_.kind==="dining-set").at,y=Math.hypot(v[0]-z[0],v[1]-z[1]),P=[(v[0]-z[0])/y,(v[1]-z[1])/y],A=n0([z[0]+P[0]*.205,z[1]+P[1]*.205],[-P[1],P[0]]);Q0(l,A,-.03,.03,ks(0,b+.3,.2,.22,.09))}}const c=Ce({key:"gateway-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  // Clean white render: only the trowel's slight waves and the brush. Solid noise, so rounded pieces stay smooth.
  float fade=1.-smoothstep(.003,.012,length(fwidth(wp)));
  float wave=fbm3(wp*2.3), trowel=fbm3(wp*vec3(4.1,6.3,4.1)+7.), grit=vnoise(wp*70.);
  s.albedo=vec3(.885,.88,.86)*(.965+.05*wave+.03*trowel);
  if(wn.y<-.5) s.albedo*=.55; // little light reaches under a moulding or an arch
  s.rough=.9-.07*trowel;
  s.height=wave*.008+trowel*.005+grit*.0006*fade;
  return s;
}`}),d=Ce({key:"gateway-stone",surface:`${fc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  if(wn.y<.6){ // the broken edge of a tread
    float split=fbm2(vec2(uv.x*7.,wp.y*60.));
    s.albedo=mix(vec3(.17,.14,.11),vec3(.36,.30,.23),split);
    r=.95; h=split*.006;
  }
  s.rough=r; s.height=h;
  return s;
}`}),w=Ce({key:"gateway-pieces",surface:`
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
}`}),i=(g,x,b,M=!0)=>{if(!x.idx.length)return;const S=new r0(x.build(),b);S.name="NP1-"+g,S.castShadow=M,S.receiveShadow=!0,o.add(S)};return i("paving",n,d,!1),i("soil",r,t.soilMound,!1),i("white",e,c),i("shutters",s,t.timberDark),i("doors",a,t.timberDark),i("glass",f,t.glass,!1),i("pieces",l,w),o}const oa=(t,o,e,n)=>[[t,e],[o,e],[o,n],[t,n]],qa=(t,o)=>{const[e,n]=Pe(t.frame,...o);return Math.abs(n)<.05&&e>-.4&&e<t.length+.05};function pu(t){const o=[],e=t.edges.map((a,f)=>a.kind==="face"&&!t.openings.some(l=>l.edge===f)),n=e.length,r=e.findIndex((a,f)=>a&&!e[(f+n-1)%n]);let s=!1;for(let a=0;a<n;a++){const f=(r+a)%n;if(!e[f]){s=!1;continue}const{a:l,b:m}=Vi(t,f);s||o.push([l]),o[o.length-1].push(m),s=!0}return o}const Ti=.026,Eh=46,Vn=Eh*Ti/2;function uu(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const r=new Y1(e);r.colorSpace=Xi;const s=Jr(r,new ve(.95,.94,.89),"W1-letters"),a=[],f=[],l=[];let m=13.21,p=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){m-=.09;continue}n.fillText(c,(p+.5)*116,149,88),o("ironBlack",m-.04,m+.04,.97,.991,1.976,2.15);for(const[w,i]of[[0,1],[1,1],[0,0],[1,0]])a.push(...D0(c0(m+(.5-w)*.079,.968,2.063+(i-.5)*.167))),f.push((p+w)*116/1536,i);const d=p*4;l.push(d,d+2,d+1,d+2,d+3,d+1),m-=.085,p++}const u=new xo;u.setAttribute("position",new I0(a,3)),u.setAttribute("uv",new I0(f,2)),u.setAttribute("aSeed",new I0(new Array(a.length/3).fill(0),1)),u.setIndex(l),u.computeVertexNormals(),s.side=To;const h=new r0(u,s);h.name="W1-sign",h.receiveShadow=!0,t.add(h)}function mu(t,o,e,n){const r=e("ironBlack"),s=e("ironGreen");function a(m,p,u,h){const c=h/2;o("lanternPane",m-c*.82,m+c*.82,p-c*.82,p+c*.82,u,u+h*1.32);for(const w of[-1,1])for(const i of[-1,1]){const g=c0(m+w*c*.78,p+i*c*.78,u),x=c0(m+w*c,p+i*c,u+h*1.35);Zt(r,g,x,.01),Zt(r,x,c0(m,p,u+h*1.87),.018)}o("ironBlack",m-c*.86,m+c*.86,p-c*.86,p+c*.86,u-.014,u+.014),o("ironBlack",m-c*1.15,m+c*1.15,p-c*1.15,p+c*1.15,u+h*1.31,u+h*1.36);const d=(w,i,g)=>D0(c0(m+(w===0||w===3?-i:i),p+(w<2?-i:i),u+h*g));for(let w=0;w<4;w++){const i=(w+1)%4;r.quad(d(i,c*1.15,1.36),d(w,c*1.15,1.36),d(w,.018,1.86),d(i,.018,1.86))}Zt(r,c0(m,p,u+h*1.72),c0(m,p,u+h*2.07),.035,.012)}function f(m,p,u,h,c){const d=m-u/2,w=m+u/2;o("painted",d-.055,w+.055,p-.19,p+.08,h-.19,h),o("terracotta",d-.05,w+.05,p-.205,p+.12,h,h+.032),o("painted",d-.07,w+.07,p-.18,p+.08,c,c+.085),o("painted",d-.105,w+.105,p-.21,p+.04,c+.085,c+.14);const i=Math.round(u/.109);for(let g=0;g<=i;g++){const x=d+g*u/i;o("ironGreen",x-.009,x+.009,p-.169,p-.15,h+.03,c)}for(const g of[h+.08,h+.48,h+.56,c-.55,c-.47,c-.04]){o("ironGreen",d-.012,w+.012,p-.178,p-.153,g,g+.021);for(const x of[d,w])o("ironGreen",x-.011,x+.011,p-.16,p+.06,g,g+.021)}}n.forEach(({s:m,face:p,width:u,sill:h,head:c},d)=>{if(d)for(const i of[-1,1]){const g=m+i*u*.25;o("timberBench",g-u*.245,g+u*.245,p+.077,p+.122,h,c);for(const x of[-1,1]){const b=g+x*(u*.25-.032);o("timberDark",b-.029,b+.029,p+.047,p+.079,h,c)}for(let x=h+.09;x<c-.05;x+=.055)o("timberDark",g-u*.25+.061,g+u*.25-.061,p+.064,p+.08,x,x+.043)}if(!d){o("timberBench",m-.405,m+.405,p+.092,p+.122,h,c),o("timber",m-.322,m+.322,p+.07,p+.092,h+.092,c-.1),o("timberBench",m-.295,m+.295,p+.062,p+.07,h+.123,c-.128);for(const g of[-1,1]){const x=m+g*.37;o("timberDark",x-.036,x+.036,p+.035,p+.1,h,c)}for(let g=0;g<48;g++){const x=m-.48+g*.02;o("painted",x,x+.02,p-.064,p+.014,h-.15-.045*Math.sin(Math.PI*(g%12)/12),h)}o("terracotta",m-.5,m+.5,p-.052,p+.119,h-.044,h+.011);for(const g of[-1,1]){const x=m+g*(u/2+.055);o("painted",x-.055,x+.055,p-.047,p+.02,h-.14,c+.043)}const i=[[m-Vn,c]];for(let g=0;g<Eh;g++){const x=g*Ti-Vn,b=m+((g+1)*Ti-Vn),M=2.59+.122*Math.cos(5.1*x);i.push([m+x,M],[b,M]),o("painted",m+x,b,.804,1.32,M-.006,M+.065),o("coping",m+x,b,.846,.99,M-.043,M-.005)}i.push([m+Vn,c]),Q0(e("stucco"),ha,.985,1.26,i);return}o("stucco",m-u/2,m+u/2,p,p+.047,h,h+.49),o("stucco",m-u/2,m+u/2,p,p+.047,c-.23,c),o("terracotta",m-u/2,m+u/2,p-.02,p+.06,h+.49,h+.515),o("stucco",m-u/2-.035,m+u/2+.035,p-.148,p+.005,0,h-.19),o("painted",m-u/2-.05,m+u/2+.05,p-.175,p-.14,0,.756),f(m,p,u,h,c),o("timberDark",m-.48,m+.48,p-.011,p+.025,4.18,5.54),f(m,p,.96,4.18,5.54);const w=m+.99;o("ironBlack",w-.05,w+.05,p-.045,p+.02,2.42,2.86),Zt(r,c0(w,p,2.56),c0(w,p-.45,2.56),.017);for(let i=0;i<22;i++){const g=x=>c0(w,p-.22+.17*Math.cos(x),2.44+.12*Math.sin(x));Zt(r,g(i*.237),g((i+1)*.237),.008)}for(const i of[.093,.303]){const g=x=>c0(w,p-i+.072*Math.cos(x)*(1-x/10),2.485+.067*Math.sin(x)*(1-x/10));for(let x=0;x<20;x++)Zt(r,g(.3*x),g(.3*(x+1)),.006)}a(w,p-.44,2.565,.225)}),uu(t,o);for(const[m,p,u]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",m,p,u-.032,u,3.52,3.6),o("stucco",m,p,u-.12,1.93,6.23,6.36),o("coping",m,p,u-.19,u-.12,6.29,6.36);const h=Math.ceil((p-m)/.166);for(let c=0;c<h;c++){const d=m+(c+.5)*(p-m)/h;Zt(e("roof"),c0(d,u-.2,6.39),c0(d,1.95,6.54),.083,.071,10)}}Zt(e("painted"),c0(19.63,1.046,.59),c0(19.63,1.046,6.28),.044);for(const m of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,m,m+.029),Zt(s,c0(19.63,1.046,m),c0(19.63,1.046,m+.029),.05,.05,10);for(let m=0;m<30;m++){const p=-1.93+m*.031,u=2.02+.14*Math.sin(m*Math.PI/30);o("stucco",8.84,9.16,p,p+.031,1.97,u),o("painted",8.8,9.2,p,p+.031,u-.01,u+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Zt(s,c0(9.58,-1.88,1.05),c0(9.58,-1.88,3.58),.057,.034,10),Zt(s,c0(9.58,-1.88,1.05),c0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let m=0;m<=30;m++){const p=-.905+m*.0314;o("steel",10.046,10.152,p,p+.006,.577,.581)}for(let m=0;m<3;m++)for(let p=0;p<2;p++)o("ironBlack",10.11+m*.06,10.14+m*.06,-1.26+.11*p,-1.17+.11*p,.578,.581);function l(m,p,u,h,c,d){const w=(x,b)=>D0(c0(x,b,Va(x)+d)),i=[w(p,h),w(p,c),w(u,c),w(u,h)];e(m).quad(i[0],i[1],i[2],i[3]);const g=d<=.005?d+.001:d-.0049;for(let x=0;x<4;x++){const b=i[x],M=i[(x+1)%4];e(m).quad([b[0],b[1]-g,b[2]],[M[0],M[1]-g,M[2]],M,b)}}l("ironBlack",8.51,8.89,-.514,-.124,.003),l("pot",8.52,8.88,-.503,-.137,.005);for(let m=0;m<19;m++)l("terracotta",8.535+.018*m,8.539+.018*m,-.49,-.15,.006);l("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[m,p,u,h]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=p-h/2,d=p+h/2,w=m-u/2,i=m+u/2;if(l("ironBlack",w,i,c,d,.003),l(m<15?"coping":"ironGreen",w+.012,i-.012,c+.012,d-.012,.005),m>15){for(let g=c+.025;g<d-.018;g+=.016)l("ironBlack",w+.018,i-.018,g,g+.005,.0065);if(m<29)for(let g=w+.025;g<i-.018;g+=.022)l("ironBlack",g,g+.004,c+.018,d-.018,.0075);for(const g of[-.019,.019])l("ironBlack",m-.01,m+.01,p+g-.015,p+g+.015,.009)}else l("ironBlack",m-.013,m+.013,p-.011,p+.011,.007)}}const p2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function vu(t,o){const e=new Io;e.name="W1";const n=new Map;function r(d){return n.has(d)||n.set(d,new Oe),n.get(d)}const s=(d,w,i)=>{const[g,x]=d===pc?Zi(w):S0(d,w);return[g,i,x]},a=(d,w,i,g,x,b,M)=>{if(d==="coping"){No(r(d),[s(w,g,M),s(w,x,M),s(i,x,M),s(i,g,M)],M-b);return}const[S,z]=S0((w+i)/2,(g+x)/2);b>0&&r(d).quad(s(w,g,b),s(i,g,b),s(i,x,b),s(w,x,b)),r(d).obox(S,z,ha.ax,ha.az,i-w,x-g,b,M)};function f(d,w,i,g=!0){const x=new r0(w.build(),i);x.name=d,x.receiveShadow=!0,x.castShadow=g,e.add(x)}const l=new Oe;for(let d=1;d<Ka.length;d++){const[w,i]=Ka[d-1],[g,x]=Ka[d],b=d===4?1.12:1.03;l.quad(s(w,-b,i),s(w,b,i),s(g,b,x),s(g,-b,x));for(const M of[-1,1]){if(M<0&&w===10.1)continue;const S=b*M,z=[s(w,S,0),s(g,S,0),s(g,S,x),s(w,S,i)];M<0&&z.reverse(),r("stucco").quad(z[0],z[1],z[2],z[3])}}const m=r("stucco");l.quad(s(10.1,-1.5,.57),s(10.1,-1.03,.57),s(11.5,-1.03,.57),s(11.5,-1.5,.57)),m.quad(s(11.5,-1.5,0),s(10.1,-1.5,0),s(10.1,-1.5,.57),s(11.5,-1.5,.57));function p(d,w,i,g){m.quad(s(d,w,0),s(d,i,0),s(d,i,g),s(d,w,g))}p(2,-1.03,1.03,.85),p(11.5,-1.12,-1.5,.57),p(11.5,1.03,1.12,.57),f("W1-paving",l,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const w=d<0?-1.08:.99,i=w+.09,g=r("painted"),x=Va(2)+.023,b=Va(6.4)+.023;g.quad(s(2,w,x),s(2,i,x),s(6.4,i,b),s(6.4,w,b));for(const[M,S,z]of[[2,6.4,i],[6.4,2,w]])g.quad(s(M,z,0),s(S,z,0),s(S,z,Va(S)+.023),s(M,z,Va(M)+.023));g.quad(s(2,w,0),s(2,i,0),s(2,i,x),s(2,w,x)),g.quad(s(6.4,i,0),s(6.4,w,0),s(6.4,w,b),s(6.4,i,b))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const u=(d,w,i,g)=>({left:S0(d,w),right:S0(d,i),base:0,top:g});ka(r("painted"),[u(11.5,-.99,-.91,.707),u(24.95,-.99,-.91,.707),u(25.78,-.878,-.758,.8)]),ka(r("soil"),[u(11.5,-1.9,-.94,.69),u(24.95,-1.9,-.94,.69),u(25.78,-1.9,-.82,.69),u(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function h(d,w,i,g){const{s:x,face:b,width:M,sill:S,head:z}=p2[d],v=x-M/2,y=x+M/2,P=d===0?1.26:1.91;d===0?Q0(r("stucco"),ha,b,P,[[w,0],[i,0],[i,g],[x+Vn,g],[x+Vn,z],[y,z],[y,S],[v,S],[v,z],[x-Vn,z],[x-Vn,g],[w,g]]):Q0(r("stucco"),ha,b,P,[[w,0],[i,0],[i,g],[w,g]],[[[v,S],[y,S],[y,z],[v,z]]]),a("timberDark",v,y,b+.12,b+.18,S,z),d&&a("painted",w,i,b-.05,b,0,.81)}h(0,11.52,15.42,2.49),h(1,15.42,19.72,6.26),h(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new r0(new Wo(.48,1.05,Cn.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(Cn.x,Cn.soil/2,Cn.z),c.receiveShadow=!0,e.add(c),mu(e,a,r,p2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(d=>{var w;d instanceof r0&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((w=d.material.map)==null||w.dispose(),d.material.dispose()))})};for(const[d,w]of n)f("W1-"+d,w,t[d]);return e}const ra=.051;function gu(t){const o=new Io;o.name="Eva-steps",o.position.set(gs.ox,0,gs.oz),o.rotation.y=Math.atan2(-gs.az,gs.ax);const e=new Oe,n=new Oe,[r,s]=P0.across;P0.risers.forEach((l,m)=>{const p=P0.risers[m+1]??P0.end,u=.5*(m+1)/P0.risers.length,h=u-ra;e.box(l,0,r,p,h,s),n.box(l,h,r,l+ra,u,s),n.quad([l+ra,h,r],[l+ra,u,r],[p,u,r],[p,h,r]),n.quad([p,h,s],[p,u,s],[l+ra,u,s],[l+ra,h,s]),n.quad([p,h,r],[p,u,r],[p,u,s],[p,h,s])});function a(l,m,p){const u=(w,i)=>e.vertex([w,i,l],[0,0,p],w,i),h=u(0,0),c=u(m,0),d=u(m,.5*m/P0.end);e.tri(h,p>0?c:d,p>0?d:c)}a(-.64,P0.end,-1),a(r,P0.risers[0],1);for(const[l,m]of[[-1.05,-.64],[s,1.05]])e.quad([P0.end,0,l],[P0.end,0,m],[P0.end,.5,m],[P0.end,.5,l]);const f=Ce({key:"eva-stone",surface:`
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
}`});for(const l of[new r0(e.build(),t.painted),new r0(n.build(),f)])l.name=l.material===f?"Eva-stone":"Eva-risers",l.castShadow=l.receiveShadow=!0,o.add(l);return o}const sc=gi.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),wu="elena-south-lawn-west-wall",ca=(t,o)=>n0(t,[o[0]-t[0],o[1]-t[1]]),Er=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function _n(t){return(o,e,n,r,s,a,f)=>{const[l,m]=lt(t,(e+n)/2,(r+s)/2);o.obox(l,m,t.ax,t.az,Math.abs(n-e),Math.abs(s-r),a,f)}}function ci(t,o,e,n){for(let r=1;r<o.length;r++){const s=o[r-1],a=o[r];_n(ca(s,a))(t,-.012,Er(s,a)+.012,-e/2,e/2,0,n)}}function ii(t,o,e,n,r=!1,s=!1,a){const f=e/2,l=Math.min(.02,f*.68),m=o.map(([c,d])=>new q0(c,d)),p=[],u=(c,d,w=0)=>{const i=[];a!==void 0&&(w=Math.max(w,a-n));const g=(x,b,M,S)=>i.push(t.vertex([c.x-d.y*x,b>0?b+w:0,c.y+d.x*x],[-d.y*M,S,d.x*M],x,b));g(-f,0,-1,0);for(const x of[-1,1])for(let b=0;b<=5;b++){const M=(x<0?b:5-b)*Math.PI/10;g(x*(f-l+l*Math.cos(M)),n-l+l*Math.sin(M),x*Math.cos(M),Math.sin(M))}g(f,0,1,0),p.push(i)},h=m.length;m.forEach((c,d)=>{const w=c.clone().sub(m[(d+h-1)%h]).normalize(),i=m[(d+1)%h].clone().sub(c).normalize();if(!r&&(d===0||d===h-1)){if(u(c,d===0?i:w,s&&d===0?y0:0),s&&d===0){const S=Pe(p0,c.x,c.y)[0],z=i.x*p0.ax+i.y*p0.az;u(c.clone().addScaledVector(i,(Co-S)/z),i,y0)}return}const g=Math.atan2(w.cross(i),w.dot(i));if(Math.abs(g)<.001){u(c,i);return}const x=f+.006,b=c.clone().addScaledVector(w,-x*Math.tan(Math.abs(g)/2)),M=b.clone().addScaledVector(new q0(-w.y,w.x),Math.sign(g)*x);for(let S=0;S<=10;S++){const z=g*S/10,v=b.clone().rotateAround(M,z),y=s&&d===1?y0*Pe(p0,v.x,v.y)[0]/Co:0;u(v,new q0(Math.cos(w.angle()+z),Math.sin(w.angle()+z)),y)}}),r&&p.push(p[0]);for(let c=1;c<p.length;c++){const d=p[c-1],w=p[c];for(let i=1;i<d.length;i++)t.tri(d[i-1],d[i],w[i]),t.tri(d[i-1],w[i],w[i-1])}if(!r)for(const c of[p[0].slice().reverse(),p[p.length-1]]){const d=c.map(g=>t.pos.slice(g*3,g*3+3)),w=new st().subVectors(new st(...d[1]),new st(...d[0])).cross(new st().subVectors(new st(...d[d.length-1]),new st(...d[0]))).normalize(),i=d.map(g=>t.vertex(g,[w.x,w.y,w.z],0,g[1]));for(let g=2;g<i.length;g++)t.tri(i[0],i[g-1],i[g])}}function xu(t){const{s:o,o:e}=Rn.lamp,n=(s,a)=>lt(vo,o+s,e+a),r=(s,a,f=16,l=[0,0])=>{const m=a.map(([u,h])=>Array.from({length:f},(c,d)=>{const w=.081+(u-2.802)*.045/.333,i=(d+.5)*2*Math.PI/f,g=f===4?Math.SQRT2:1,[x,b]=n(h*g*Math.cos(i)+l[0]*w,h*g*Math.sin(i)+l[1]*w);return[x,u,b]})),p=(u,h)=>s.horizontal(m[u].map(([c,,d])=>[c,d]),a[u][0],h);p(0,!1);for(let u=1;u<m.length;u++)for(let h=0;h<f;h++){const c=(h+1)%f;s.quad(m[u-1][h],m[u][h],m[u][c],m[u-1][c])}p(m.length-1,!0)};r(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),r(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),r(t.glass,[[2.802,.081],[3.135,.126]],4);for(const s of[-1,1])for(const a of[-1,1])r(t.ironB,[[2.797,.008],[3.14,.009]],4,[s,a]);r(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),r(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function bu(t,o,e,n,r){const s=new Oe;for(const Et of sc)s.horizontal(Et,.098);const a=new r0(s.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const f=new Oe;for(const Et of gi.borders){const ue=Et.id==="cervantes-elena-lawn-1-curb",ye=ue?[sc[0][3],...Et.points]:Et.points;ii(f,ye,.106,.145,!1,ue)}const l=gi.regions.find(Et=>Et.id==="cervantes-lawn-door-path");t.terra.horizontal(l.ring,.006);for(const Et of xa.planters)ii(f,Et.ring,Et.wall,Et.height,!0);const m=n0(B0.origin,B0.along),p=B0.steps[0],[u,h]=Pe(p0,...lt(m,p.width/2+.07,p.back)),c=.235,d=(B0.bed.height-c)*Co/y0;ii(f,[[5.02,.85],[d,.85],[u,.85],[u,h]].map(([Et,ue])=>lt(p0,Et,ue)),.14,c,!1,!0,B0.bed.height);const i=new r0(f.build(),o.lawnLime);i.name="elena-lawn-lime",i.receiveShadow=i.castShadow=!0,e.add(i);const g=(Et,ue,ye,ae,Bt)=>{const Se=_n(Et),ne=ue-ye/2,Ht=ue+ye/2,me=Math.sign(Bt);for(let Te=0;Te<10;Te++){const ie=ne+ye*Te/10;Se(t.timberDark,ie,ie+ye/10-.004,Bt,Bt+me*.033,.07,ae)}for(const Te of[ne-.09,Ht])Se(t.painted,Te,Te+.09,Bt,Bt+me*.085,0,ae+.12);Se(t.painted,ne-.1,Ht+.1,Bt,Bt+me*.12,ae,ae+.12),Se(t.terra,ne-.04,Ht+.04,Bt,Bt+me*.2,0,.1),Se(t.ironB,Ht-.17,Ht-.08,Bt+me*.03,Bt+me*.094,1,1.046)};for(const Et of Lr.walls.filter(ue=>ue.id.startsWith("elena-south-")))for(let ue=1;ue<Et.points.length;ue++){const ye=Et.points[ue-1],ae=Et.points[ue],Bt=ca(ye,ae),Se=Er(ye,ae),ne=Et.thickness/2,Ht=_n(Bt),me=Et.id==="elena-south-mouth-patio-wall"&&ue===1,Te=me?.765:0,ie=me?.142:0;if(me&&Ht(t.painted,0,Se,-ne,ne,0,ie),Ht(t.painted,Te,Se,-ne,ne,ie,Et.height),Ht(t.painted,Te-.025,Se+.025,-ne-.03,ne+.03,Et.height,Et.height+.065),me){const $t=ne+.03;t.painted.horizontal([lt(Bt,Te-.025,-$t),lt(Bt,Se+.025,-$t),lt(Bt,Se+.025,$t),lt(Bt,Te-.025,$t)],Et.height,!1)}for(const $t of Et.doors){const[re]=Pe(Bt,$t.at[0],$t.at[1]);re>0&&re<Se&&g(Bt,re,$t.width,$t.height,-ne)}for(const $t of Rn.climbers.filter(re=>re.wall===Et.id&&re.segment===ue-1)){const re=$t.side==="west"?1:-1;r.push({p:lt(Bt,$t.from,re*ne),q:lt(Bt,$t.to,re*ne),n:[re*Bt.cx,re*Bt.cz],top:$t.height+.24,base:$t.height*.46})}if(Et.id===wu&&ue===1){const $t=Rn.sign;[...$t.plaques].reverse().forEach((re,tt)=>{const[bt,ht]=lt(Bt,$t.from+$t.plaqueWidth/2+tt*($t.plaqueWidth+$t.gap),-ne);n.push({x:bt,z:ht,y:$t.y,nx:-Bt.cx,nz:-Bt.cz,text:re,w:$t.plaqueWidth,h:$t.plaqueHeight,darkTiles:!0})})}}for(const Et of Rn.facade){const ue=_n(ca(Et.face[0],Et.face[1]));for(const ye of Et.boxes)ue(t.painted,ye.along[0],ye.along[1],-ye.out[1],-ye.out[0],ye.y[0],ye.y[1])}const x=xa.planters.find(Et=>Et.id==="elena-south-east-bed-mouth");t.coir.horizontal(x.ring,.108),xu(t);const{wall:b,pergola:M,steps:S}=Xs,[z,v]=b.points,y=ca(z,v);ci(t.painted,b.points,b.thickness,b.height),ci(t.painted,b.points,b.thickness+.05,.14),g(y,b.door.along,b.door.width,b.door.height,b.thickness/2);const[P,A]=M.points,_=ca(P,A),T=Er(P,A),I=_n(_),G=M.depth/2,E=M.width/2;for(const Et of[0,T])I(t.ironG,Et-E/2,Et+E/2,-.05,.05,0,M.height),I(t.ironG,Et-E,Et+E,-.08,.08,0,.18),I(t.painted,Et-E,Et+E,-G,G,M.height-.1,M.height+.04);const j=new ln;j.moveTo(-.1,0),j.quadraticCurveTo(T/2,.36,T+.1,0),j.lineTo(T+.1,.13),j.quadraticCurveTo(T/2,.49,-.1,.13),j.closePath();const L=new En(j,{depth:.094,bevelEnabled:!1,curveSegments:24});L.rotateY(-Math.atan2(_.az,_.ax));for(const Et of[-G,0,G-.094]){const ue=new r0(L,o.painted),[ye,ae]=lt(_,0,Et);ue.position.set(ye,M.height,ae),ue.castShadow=ue.receiveShadow=!0,e.add(ue)}for(let Et=0;Et<=12;Et++){const ue=Et/12,ye=M.height+.105+.18*(1-(2*ue-1)**2);I(t.timberDark,ue*T-.022,ue*T+.022,-G-.06,G+.06,ye,ye+.05)}const D=Fa.planter,q=ji;ci(t.painted,[...q,q[0]],D.wall,D.height),t.coir.horizontal(q,D.height-.025);const C=_n(J1);C(t.painted,0,S.risers[0],-.41,.41,-.04,.005),S.risers.forEach((Et,ue)=>{const ye=S.risers[ue+1]??S.end,ae=cn*(ue+1)/S.count;C(t.painted,Et,ye,-.41,.41,0,ae),C(t.terra,Et+.065,ye,-.39,.39,ae,ae+.004)});const N=_n(gs),F=on.gatewayAlong,U=on.opening/2,B=.51+on.height;for(const Et of[-1,1]){N(t.painted,F-.15,F+.15,Et*U,Et*(U+on.pierWidth),0,B);for(let ue=0;ue<=9;ue++){const ye=F-.95+ue*.09;N(t.ironG,ye-.01,ye+.01,Et*.816,Et*.842,.54,B-.08)}for(const ue of[.54,.73,1.52,B-.3,B-.1])N(t.ironG,F-.97,F-.12,Et*.807,Et*.85,ue,ue+.03)}N(t.painted,F-.15,F+.15,-U-on.pierWidth,U+on.pierWidth,B,B+on.headHeight),N(t.painted,F-.2,F+.2,-U-.33,U+.33,B+on.headHeight,B+on.headHeight+.07);const V=Fa.gateway,[$,K]=V.points,ot=ca($,K),yt=_n(ot),ft=ca(Fa.lane.from,Fa.lane.to),Tt=-Pe(ft,...$)[1]/(ot.ax*ft.cx+ot.az*ft.cz),[Yt,Xt]=V.opening.map(Et=>Tt+Et),ze=V.pier;yt(t.painted,0,Yt,-.125,.125,0,V.height),yt(t.painted,Xt,Er($,K),-.125,.125,0,V.height);for(const Et of[Yt-ze.width,Xt])yt(t.painted,Et,Et+ze.width,-.37/2,ze.depth/2,0,ze.height);yt(t.painted,Yt,Xt,-.125,.125,V.height,ze.height),yt(t.painted,Yt-.46,Xt+.46,-.23,.23,ze.height,ze.height+.1);for(let Et=0;Et<14;Et++)yt(t.ironB,Xt-.042,Xt,.11+Et*.106,.126+Et*.106,.05,1.95);for(const Et of[.05,.88,1.92])yt(t.ironB,Xt-.046,Xt,.11,1.51,Et,Et+.04)}const ji=[...Fa.planter.ring,...Xs.cap.ring.slice(1,-1).reverse()];function yu(t){const o=a0+.3,e=a0+U1+.12,n=Ma/2+.04;for(const{side:r,bays:s}of r1){const a=(f,l,m,p,u,h,c)=>{const[d,w]=lt(We,(l+m)/2,r*(p+u)/2);f.obox(d,w,We.ax,We.az,m-l,u-p,h,c),h>0&&f.horizontal(G0(We,l,m,r*p,r*u),h,!1)};for(const f of s)a(t.stucco,f-n-.005,f+n+.005,o-.005,e+.005,vn-.005,5.8),a(t.stucco,f-n-.005,f+n+.005,e-.06,e+.005,0,vn);a(t.stucco,.003,1.02,o-.005,a0+1.005,vn-.005,5.76),a(t.painted,-.32,.035,a0-.115,o+.018,0,.74),a(t.painted,-.33,.048,a0-.126,o+.028,.74,.776)}}const u2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],li=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],Mu=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:u2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:u2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:li},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:li},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:li}],ku=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function zu(t,o){const e=(n,[r,s])=>{const a=n.to[0]-n.from[0],f=n.to[1]-n.from[1],l=Math.hypot(a,f),m=((r-n.from[0])*a+(s-n.from[1])*f)/l;return m>-.05&&m<l+.05&&Math.abs((r-n.from[0])*f-(s-n.from[1])*a)/l<.12};return Mu.find(n=>e(n,t)&&e(n,o))}function Su(t,o,e,n){const r=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),s=[(e.to[0]-e.from[0])/r,(e.to[1]-e.from[1])/r],a=s[0]*o.d[0]+s[1]*o.d[1]>0,f=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],l=i=>f+(a?i:-i),m=(i,g,x)=>[o.p[0]+o.d[0]*i+o.n[0]*g,x,o.p[1]+o.d[1]*i+o.n[1]*g],p=(i,g,x,b,M,S,z)=>{const[v,,y]=m((g+x)/2,(b+M)/2,0);i.obox(v,y,o.d[0],o.d[1],Math.abs(x-g),Math.abs(M-b),S,z)},u=(i,g,x,b=[])=>{const M=i.vertexCount,S=[g,...b].flat(),z=[o.n[0],0,o.n[1]];for(const[y,P]of S)i.vertex(m(y,x,P),z,y,P);const v=y=>y.map(([P,A])=>new q0(P,A));for(const[y,P,A]of Xn.triangulateShape(v(g),b.map(v))){const[_,T,I]=[S[y],S[P],S[A]];(T[0]-_[0])*(I[1]-_[1])-(T[1]-_[1])*(I[0]-_[0])>0?i.tri(M+y,M+A,M+P):i.tri(M+y,M+P,M+A)}},h=i=>Math.min(.24,i*.16),c=(i,g=0)=>{const x=l(i.u),b=i.width/2+g,M=h(i.width),S=[[x-b,i.y],[x+b,i.y]];for(let z=0;z<=14;z++){const v=1-z/7;S.push([x+v*b,i.top+g-M*v*v])}return S},d=i=>l(i)>=0&&l(i)<o.len,w=e.openings.filter(i=>l(i.u)-i.width/2>0&&l(i.u)+i.width/2<o.len);u(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,w.map(i=>c(i)));for(const i of w){const g=c(i),x=l(i.u),b=i.width/2,M=h(i.width);g.forEach(([v,y],P)=>{const[A,_]=g[(P+1)%g.length],T=[m(v,0,y),m(A,0,_),m(A,-.17,_),m(v,-.17,y)];t.painted.quad(T[0],T[1],T[2],T[3]),t.painted.quad(T[3],T[2],T[1],T[0])}),u(i.kind==="window"?t.glass:t.timberDark,g,-.17+.01);const S=v=>i.top-M*((v-x)/b)**2,z=-.17+.02;if(i.kind==="window"){p(t.timberDark,x-.03,x+.03,z,z+.03,i.y,i.top-.01);for(const v of[.28,.54,.8])p(t.timberDark,x-b,x+b,z,z+.025,i.y+(i.top-i.y)*v,i.y+(i.top-i.y)*v+.03);for(const v of[-1,1])p(t.timberDark,x+v*(b+.02)-.02,x+v*(b+.02)+.02,0,.42,i.y+.02,i.top-M),p(t.timberDark,x+v*(b-.03)-.03,x+v*(b-.03)+.03,z,z+.04,i.y,i.top-M);p(t.timberDark,x-b-.05,x+b+.05,0,.09,i.y-.06,i.y)}else{const v=i.width>1.4?4:2,y=i.width/v;for(let P=0;P<v;P++){const A=x-b+P*y+.012,_=A+y-.024,T=Math.min(S(A),S(_))-.03;for(const[I,G]of[[A,A+.055],[_-.055,_]])p(t.timber,I,G,z,z+.04,i.y+.02,T);for(const I of[i.y+.02,i.y+(T-i.y)*.46,T-.08])p(t.timber,A,_,z,z+.038,I,I+.08);if(i.kind==="door")for(const[I,G]of[[.12,.44],[.55,.94]])p(t.timber,A+.1,_-.1,z,z+.03,i.y+(T-i.y)*I,i.y+(T-i.y)*G);else for(let I=i.y+.13;I<T-.09;I+=.058)p(t.timber,A+.05,_-.05,z+.004,z+.03,I,I+.036)}i.y<.3&&p(t.timberDark,x+.03,x+.06,z+.04,z+.08,1.02,1.12),i.y<.3?p(t.terra,x-b,x+b,-.17,.02,0,i.y+.005):p(t.painted,x-b-.08,x+b+.08,0,.09,i.y-.07,i.y)}if(i.hood){const y=b+.3,P=Array.from({length:17},(A,_)=>{const T=2*_/16-1;return[x+T*y,i.top+.36-M*1.1*T*T]});for(let A=0;A<16;A++)for(const[_,T,I]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[G,E]=P[A],[j,L]=P[A+1],D=q=>{t.painted.quad(q[0],q[1],q[2],q[3]),t.painted.quad(q[3],q[2],q[1],q[0])};D([m(G,_,E+T),m(j,_,L+T),m(j,_,L+I),m(G,_,E+I)]),D([m(G,0,E+I),m(j,0,L+I),m(j,_,L+I),m(G,_,E+I)]),D([m(G,0,E+T),m(j,0,L+T),m(j,_,L+T),m(G,_,E+T)])}}if(i.rail){const v=i.y,y=b+.12;p(t.painted,x-y,x+y,0,.24,v-.09,v),p(t.ironB,x-y,x+y,.2,.23,v+.93,v+.96);for(let P=x-y;P<=x+y+.01;P+=.115)p(t.ironB,P-.007,P+.007,.208,.222,v,v+.93);for(const P of[-1,1])p(t.ironB,x+P*y-.01,x+P*y+.01,0,.23,v+.93,v+.96)}}if(e.bay&&d((e.bay.from+e.bay.to)/2)){const{from:i,to:g,top:x}=e.bay,[b,M]=[l(i),l(g)].sort((y,P)=>y-P),S=e.openings.find(y=>y.y<.3&&y.u>i&&y.u<g),z=[[b,0],[b,x],[M,x],[M,0]],v=c(S,.02).slice(2);u(t.stucco,[...z,[l(S.u)+S.width/2+.02,0],...v,[l(S.u)-S.width/2-.02,0]],.09);for(const y of[b,M])for(const P of[!1,!0]){const A=[m(y,0,0),m(y,.09,0),m(y,.09,x),m(y,0,x)];P&&A.reverse(),t.stucco.quad(A[0],A[1],A[2],A[3])}for(const[y,P,A]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])p(t.painted,b-y+.09,M+y-.09,0,y,x+P,x+A)}if(e.balcony&&d((e.balcony.from+e.balcony.to)/2)){const{from:i,to:g,floor:x,depth:b}=e.balcony,[M,S]=[l(i),l(g)].sort((E,j)=>E-j);p(t.timberDark,M,S,0,b,x-.1,x),p(t.painted,M-.04,S+.04,0,b+.05,x-.2,x-.1);const z=o.H-.42;for(const E of[M+.07,S-.07]){p(t.timberDark,E-.055,E+.055,b-.13,b-.02,x,z),Zt(t.timberDark,new st(...m(E,.01,x-.95)),new st(...m(E,b*.62,x-.2)),.05),p(t.timberDark,E-.03,E+.03,0,b-.1,x+.88,x+.94);for(let j=.1;j<b-.15;j+=.125)p(t.timberDark,E-.016,E+.016,j,j+.032,x,x+.88)}p(t.timberDark,M,S,b-.11,b-.04,x+.88,x+.94);for(let E=M+.17;E<S-.12;E+=.125)p(t.timberDark,E-.016,E+.016,b-.09,b-.058,x,x+.88);p(t.timberDark,M,S,b-.14,b,z,z+.14);const v=b+.3,y=z+.16,P=o.H+.02,A=Math.hypot(v,P-y),_=S-M+.3,T=[m(M-.15,v,y),m(S+.15,v,y)],I=[m(S+.15,0,P),m(M-.15,0,P)];t.roof.quadUV(T[1],T[0],I[1],I[0],[_,0],[0,0],[0,A],[_,A]),t.roof.quadUV(T[0],T[1],I[0],I[1],[0,0],[_,0],[_,A],[0,A]);const G=E=>[E[0],E[1]-.05,E[2]];t.soffit.quad(G(T[0]),G(T[1]),G(I[0]),G(I[1])),t.soffit.quad(G(I[1]),G(I[0]),G(T[1]),G(T[0])),p(t.eaveClay,M-.15,S+.15,v-.05,v+.03,y-.07,y+.05)}for(const[i,g]of e.lamps){if(!d(i))continue;const x=l(i);p(t.painted,x-.07,x+.07,0,.03,g-.02,g+.34),p(t.lantern,x-.055,x+.055,.04,.15,g+.03,g+.27);for(const S of[-1,1])for(const z of[.035,.145])p(t.painted,x+S*.06-.01,x+S*.06+.01,z,z+.018,g,g+.3);p(t.painted,x-.085,x+.085,.02,.18,g+.29,g+.33),p(t.painted,x-.075,x+.075,.025,.17,g-.02,g+.02);const[b,,M]=m(x,.1,0);n.push({x:b,y:g+.15,z:M,hanging:!1})}}function Pu(t,o,e,n){const r=Math.min(1,o),s=new O0,a=new st,f=new Rr,l=new As,m=new st,p=new ve;function u(N,F,U,B,V,$){const K=$();for(let ot=0;ot<5;ot++){const yt=ot%2?-1:1,ft=U+(ot<2?.38:ot<4?.02:-.46),Tt=F+yt*(ot<2?1.25:ot<4?.59:.13);f.set(ft,Tt,yt*k($,.12,.56),"YXZ");const Yt=B*k($,.82,1.12)*(ot===4?.78:1);s.compose(N,l.setFromEuler(f),a.set(1.16*Yt,Yt,Yt)),p.setRGB(.044+K*.048,.116+K*.056,.027+K*.01),t.add(s,p.multiplyScalar(V*(.74+.13*ot)*k($,.84,1.14)))}}const h=oe(2459);for(const N of e.slice(-6,-4)){const F=N.getAttribute("position");for(let U=0;U<240*r;U++){m.fromBufferAttribute(F,Math.floor(h()*F.count));const[B,V]=Pe(We,m.x,m.z),$=m.y-Ne;if(B>8.43||$<.62||Math.abs(V)<.57||Math.abs(V)>1.48)continue;const K=Ue.smoothstep($,.73,1.26),ot=Math.atan2(m.x-We.ox-We.ax*8.25-We.cx*Math.sign(V),m.z-We.oz-We.az*8.25-We.cz*Math.sign(V));u(m,ot,1.45-.77*K,k(h,.058,.093),.46+.84*K,h)}}const{from:c,to:d}=fo.lane,w=n0(c,[d[0]-c[0],d[1]-c[1]]),i=oe(2974),g=Math.atan2(-w.cx,-w.cz);for(let N=0;N<13;N++){const F=18.65+.1*N,U=Math.max(1.04,1.32-.341*(F-18.55)),[B,V]=lt(w,F,U);for(let $=0;$<9*r;$++){const K=.29+.345*(($*.618+i()*.23)%1),ot=k(i,.105,.177)*(K>.56?.67:1),[yt,ft]=lt(w,F+k(i,-.065,.065),U-ot);n(B,Math.min(.32,K-.024),V,yt,K,ft,.004,.0015);const Tt=g+k(i,-.54,.54);u(m.set(yt,K,ft),Tt,1.88-1.78*K,k(i,.061,.087),.22+1.52*K,i),u(m.lerp(new st(B,Math.min(.32,K-.024),V),.25),Tt+.68,1.34,.074,.23+.88*K,i)}}const x=oe(297419),[b,M]=lt(w,19.85,1.04),S=Math.atan2(w.ax,w.az),z=new st(b,.265,M);for(let N=0;N<Math.ceil(32*Math.sqrt(r));N++){const F=(N*.618+x()*.14)%1,U=.255+.338*F,B=k(x,.89,1.005),V=k(x,19.936,19.98)-.045*F*F,[$,K]=lt(w,V,B);n(b,z.y,M,$,U,K,.005,.0017),u(m.set($,U,K),S,1.46-.81*F,k(x,.071,.087),.67+.67*F,x),u(m.lerp(z,.32),g,1.26,.079,.53+.41*F,x)}const v=new st,y=[[1.3,.84,1.03,.04],[2.2,1.13,.9,-.08],[4.7,1.39,.86,.09],[5.6,1.73,.72,.04]];for(const[N,F,U,B]of y){const[V,$]=lt(Re,N,1.09),K=.36+.18*(F-.4);n(V,.308,$,V,K,$,.034,.022);const ot=[[-.195,.56,.204,.151,.14],[N===2.2?.016:.188,.59,N===2.2?.094:.197,.163,.148],[B,.58+(F-.58)*.5,.255,.172,(F-.58)*.5]];for(const[yt,[ft,Tt,Yt,Xt,ze]]of ot.entries()){const Et=oe(280600+Math.round(N*10)*3+yt),[ue,ye]=lt(Re,N+ft,1.068);n(V,K,$,ue,Tt,ye,.017,.009);const ae=new Jo(1,1),Bt=ae.getAttribute("position");for(let ne=0;ne<Bt.count;ne++){const Ht=Bt.getX(ne),me=Bt.getY(ne),Te=Bt.getZ(ne),ie=1+.084*Math.sin(6*Ht+5*me+3*Te+N),[$t,re]=lt(Re,N+ft+Yt*Ht*ie+B*me*.35,1.068+Xt*Te*ie);Bt.setXYZ(ne,$t,Tt+ze*me*ie,re)}ae.computeVertexNormals(),e.push(ae);const Se=Math.ceil((24+ze*72)*Math.sqrt(r));for(let ne=0;ne<Se;ne++){const Ht=3*Math.floor(Et()*Bt.count/3);m.fromBufferAttribute(Bt,Ht).lerp(v.fromBufferAttribute(Bt,Ht+1),Et()),m.lerp(v.fromBufferAttribute(Bt,Ht+2),1-Math.sqrt(Et()));const me=(m.y-Tt)/ze,Te=Math.atan2(m.x-ue,m.z-ye),ie=k(Et,.079,.113);u(m,Te,1.33-.83*me,ie,U*(.94+.39*me),Et)}}}const P=oe(297465);for(const N of[6.5,7.4])for(let F=0;F<6;F++){const U=N+(F-2.5)*.126,[B,V]=lt(Re,U,.841),$=k(P,.475,.535);n(B,.31,V,B,$,V,.007,.004);const K=new Jo(1,1).scale(.088,.139,.034).rotateY(-Math.atan2(Re.az,Re.ax)).translate(B,$,V);e.push(K);const ot=K.getAttribute("position");for(let yt=0;yt<Math.ceil(32*Math.sqrt(r));yt++){const ft=3*Math.floor(P()*ot.count/3);m.fromBufferAttribute(ot,ft).lerp(v.fromBufferAttribute(ot,ft+1),P());const Tt=(m.y-$)/.139;u(m,g,1.14-.62*Tt,.024,1.06+.38*Tt,P)}}const A=fo.walls.find(N=>N.id==="elena-north-patio-east"),_=A.doors[0],T=n0([Re.ox,Re.oz],[w.ax,w.az]),I=Pe(T,_.at[0],_.at[1])[0],G=(N,F,U)=>{const[B,V]=lt(T,I+N,-F);return new st(B,A.height+U,V)},E=(N,F,U)=>n(N.x,N.y,N.z,F.x,F.y,F.z,U,.65*U),j=oe(297418),L=oe(297436),D=[G(-.68,1.18,.43),G(-.21,1.13,.5),G(.27,1.17,.433),G(.65,1.15,.435),G(1.14,1.13,.245),G(1.58,1.14,.35),G(1.97,1.15,.23),G(2.41,1.13,.37)];E(G(1.27,1.17,-.19),D[4],.034);for(let N=1;N<D.length;N++){E(D[N-1],D[N],.022);for(let F=0;F<7;F++){const U=D[N-1].clone().lerp(D[N],(F+j())/7),B=N<=4,V=U.clone().addScaledVector(new st(w.ax,0,w.az),k(j,-.12,.12));V.y+=k(j,.035,.18);const $=V.clone().addScaledVector(new st(w.cx,0,w.cz),k(j,.08,.245));$.y=Math.max(A.height+(B?.435:.19),V.y+k(j,-.27,.18)),E(U,V,.009),E(V,$,.006);for(let K=0;K<Math.ceil(7*Math.sqrt(r));K++){m.copy(V).lerp($,L());const ot=Ue.smoothstep(m.y-A.height,.24,.69);u(m,g+Math.PI+k(L,-1.54,1.54),k(L,.78,1.99),k(L,.085,.118),.72+.9*ot,L)}}}const q=oe(297419),C=[G(-1.7,1.04,.391),G(-1.13,1.01,.46),G(-.73,1.04,.405),G(-.22,1.06,.42),G(.29,1.015,.401),G(.796,1.02,.39),G(.87,.98,.16),G(1.18,.96,.111),G(1.51,1.035,.189),G(1.94,.955,.12),G(2.22,.96,.192),G(2.53,1.028,.117)];E(D[4],C[7],.029);for(let N=1;N<C.length;N++){const F=C[N-1],U=C[N];E(F,U,.015);for(let B=0;B<7;B++){const V=F.clone().lerp(U,(B+.5)/7),[$]=Pe(T,V.x,V.z),K=$<I+.795,ot=K?.38:.123,yt=G($-I+k(q,-.039,.039),k(q,.912,1.22),ot+k(q,0,K?.125:.207));E(V,yt,.007);for(let ft=0;ft<Math.ceil(5*Math.sqrt(r));ft++){m.copy(V).lerp(yt,(ft+1)/5);const Tt=Math.min(.093,(m.y-A.height-(K?.3:.055))*.8);u(m,g+Math.PI+k(q,-1.25,1.25),k(q,.61,2.21),Tt,k(q,.75,1.4),q)}}}}function Au(t){const o=t.place,{trunk:e}=t,n=Math.sqrt(t.density);function r(p,u,h,c){const d=u[0]-p[0],w=u[1]-p[1],i=u[2]-p[2],g=Math.hypot(d,w,i);if(g<1e-4)return;const x=Math.min(.25,h*.55/g),b=Math.min(.25,c*.55/g);e(p[0]-x*d,p[1]-x*w,p[2]-x*i,u[0]+b*d,u[1]+b*w,u[2]+b*i,h,c)}const[s,a,f]=t.deckRow,l=[[s,f-.29],[s,f+.29],[a,f+.29],[a,f-.29]];m(Gu(l,2),.09,.82,oe(31671),0,!0);function m(p,u,h,c,d,w=!1){const i=Eu(p,.17),g=i.length,x=9,b=.13,M=V=>{if(V>x-4){const K=(V-x+4)*Math.PI/6;return[h-b+Math.sin(K)*b,(1-Math.cos(K))*b]}const $=V/(x-3);return[u+(h-b-u)*$,.13*(1-Ue.smoothstep($,0,.45))]},S=(V,$)=>{const[K,ot]=M(V),[yt,ft]=i[$%g],[Tt,Yt]=jr(i,$%g),Xt=.024*Math.sin(yt*4.1+K*3.4)+.02*Math.sin(ft*6.3-K*5)+.012*Math.sin((yt+ft)*13+K*9);return new st(yt-Tt*(ot+Xt),K+(V?Xt*.8:0),ft-Yt*(ot+Xt))},z=[],v=(V,$,K)=>z.push(...V.toArray(),...$.toArray(),...K.toArray()),y=Tr(i)>0;for(let V=0;V<x-1;V++)for(let $=0;$<g;$++){const[K,ot,yt,ft]=[S(V,$),S(V,$+1),S(V+1,$+1),S(V+1,$)];y?(v(K,yt,ot),v(K,ft,yt)):(v(K,ot,yt),v(K,yt,ft))}const P=i.map((V,$)=>S(x-1,$));for(const[V,$,K]of Xn.triangulateShape(P.map(ot=>new q0(ot.x,ot.z)),[]))(P[$].z-P[V].z)*(P[K].x-P[V].x)-(P[$].x-P[V].x)*(P[K].z-P[V].z)>0?v(P[V],P[$],P[K]):v(P[V],P[K],P[$]);const A=new xo;A.setAttribute("position",new I0(z,3)),A.computeVertexNormals();const _=A.clone(),T=_.getAttribute("position"),I=_.getAttribute("normal");for(let V=0;V<T.count;V++)T.setXYZ(V,T.getX(V)-I.getX(V)*.03,T.getY(V)-I.getY(V)*.03,T.getZ(V)-I.getZ(V)*.03);t.cores.push(_);const G=new Ms,E=new st,j=new st,L=new st,D=new st,q=new st,C=new st,N=new O0,F=new ve;for(let V=0;V<z.length;V+=9){G.a.fromArray(z,V),G.b.fromArray(z,V+3),G.c.fromArray(z,V+6),G.getNormal(E);const $=Math.floor(G.getArea()*(w?180:720)*n+c());for(let K=0;K<$;K++){j.lerpVectors(G.a,G.b,c()).lerp(G.c,1-Math.sqrt(c())),L.set(0,1,0),Math.abs(E.y)>.9&&L.set(1,0,0),L.cross(E).normalize().applyAxisAngle(E,c()*Math.PI);const ot=Ue.smoothstep(j.y,u+.15,h),yt=c()<.1+.3*ot*(.4+E.y);F.setRGB(k(c,.045,.085),k(c,.13,.215),k(c,.03,.055)).multiplyScalar((.42+.42*ot+.12*d)*(.75+.5*Iu(j))),yt&&F.multiply(new ve(1.75,1.4,.95));for(const ft of[-1,1]){D.copy(L).multiplyScalar(ft).addScaledVector(E,k(c,.18,.75)),D.y+=k(c,-.45,.2)*(1-Math.abs(E.y)),D.normalize(),q.crossVectors(D,E).normalize().applyAxisAngle(D,k(c,-.6,.6)),N.makeBasis(q,D,C.crossVectors(q,D));const Tt=k(c,.045,.074)+k(c,.008,.032)*d;N.scale(C.set(Tt*1.15,Tt,Tt)).setPosition(j),t.hedge.add(N,F.clone().multiplyScalar(k(c,.8,1.2)))}}}for(let V=0;V<Math.abs(Tr(i))*26*n;V++){const $=Math.floor(c()*g),K=S(x-1,$),[ot,yt]=jr(i,$),ft=k(c,-.05,.5),Tt=k(c,.03,.11);for(let Yt=0;Yt<5;Yt++)o(t.hedge,K.x-ot*ft,K.y+Tt*Yt/5,K.z-yt*ft,k(c,-.9,.9),Yt*2.4+V,k(c,-.7,.7),k(c,.035,.06),new ve(.1,.2,.05).multiplyScalar(k(c,.6,1.1)))}const U=_u(i,-.22);for(let V=0;V<g;V+=2){const[$,K]=U[V],[ot,yt]=i[(V+1)%g];e($+k(c,-.04,.04),u-.12,K+k(c,-.04,.04),($+ot)/2,u+k(c,.1,.24),(K+yt)/2,k(c,.008,.017),.005)}if(w)return;const B=Math.round(Tr(i)*(y?1:-1)*1.6);for(let V=0;V<B;V++){const $=Math.floor(c()*g),K=c()<.6,ot=S(K?x-1:x-4,$),[yt,ft]=jr(i,$),Tt=K?k(c,0,.35):-.03;for(let Yt=0;Yt<2;Yt++)o(t.flower,ot.x-yt*Tt,ot.y+(K?.035:0),ot.z-ft*Tt,k(c,-.5,.5)+(K?-1.2:0),Math.atan2(yt,ft),c()*6,k(c,.045,.062),new ve(.68,.018,.022))}}{const p=oe(3167),u=Hr.find(v=>{const[y,P]=Pe(v.frame,...d1.at);return y>0&&y<v.length&&Math.abs(P)<.6}),[h]=Pe(u.frame,...d1.at),c=d1.spread/2,d=(v,y,P)=>{const[A,_]=lt(u.frame,Math.min(v,u.length-.05),-B1-Math.max(.15,y));return[A,P,_]},w=(v,y,P,A,_,T,I)=>{const G=[],E=Math.max(2,Math.round(T/.2));for(let j=0;j<E;j++){const L=A+k(p,-.3,.3),D=T/E;let q=v+Math.sin(L)*D;const C=Math.min(Po+d1.height,P+Math.cos(L)*D),N=Ue.clamp(y+k(p,-.035,.035),.16,.32);Math.abs(q-h)>c&&(q=h+Math.sign(q-h)*c);const F=_*(1-.55*(j+1)/E),U=B=>Math.max(.003,B*(I?1.4:1.18));if(r(d(v,y,P),d(q,N,C),U(_*(1-.55*j/E)),U(F)),[v,y,P,A]=[q,N,C,L*.92],G.push([v,y,P]),I<3&&j&&p()<(I?.55:.7)&&w(v,y,P,A+(p()<.5?-1:1)*k(p,.5,1.15),F*.62,T*k(p,.35,.6),I+1),I>0&&P>Po+1.7){const B=I===3?5:2;for(let V=0;V<B;V++){const $=d(v+k(p,-.025,.025),y+k(p,0,.025),P+k(p,-.025,.025)),K=p()*6,ot=p()*6,yt=p()*6,ft=k(p,.055,.09),Tt=new ve(k(p,.06,.12),k(p,.15,.24),k(p,.03,.06));V<Math.round(B*n)&&o(t.leaf,...$,K,ot,yt,ft,Tt)}}}return G},i=w(h,.2,Po,-.12,.052,1.7,0);w(...i[2],.42,.036,2.3,1);const g=w(...i[4],-.55,.036,2.2,1),x=d1.spread-(u.length-h),b=(v,y,P)=>d(h-x*v,P,Po+y);let M=d(...g[4]),S=.034;[[.16,2.19],[.29,2.31],[.42,2.34],[.54,2.48],[.63,2.45],[.73,2.61],[.86,2.56],[.95,2.49],[1,2.29]].forEach(([v,y],P)=>{const A=b(v,y,.28+.035*Math.sin(P*2)),_=.031-P*.003;if(r(M,A,S,_),M=A,S=_,P<6){let T=A;for(let I=1;I<=5;I++){const G=b(v+I*.044+k(p,-.036,.036),y+I*(.25-P*.025),k(p,.26,.34));if(r(T,G,.016-I*.002,.014-I*.002),T=G,I>=3)for(let E=0;E<8;E++)o(t.leaf,...T,p()*6,p()*6,p()*6,k(p,.055,.094),new ve(.07,k(p,.13,.22),.045))}}else for(let T=0;T<12;T++){const I=b(v+k(p,-.026,.026),y+k(p,-.038,.038),.3);o(t.bract,...I,p()*6,p()*6,p()*6,k(p,.05,.075),new ve(k(p,.33,.54),.014,.19))}})}}const Iu=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),Tr=t=>t.reduce((o,[e,n],r)=>{const[s,a]=t[(r+1)%t.length];return o+e*a-s*n},0)/2;function jr(t,o){const[e,n]=t[(o+t.length-1)%t.length],[r,s]=t[(o+1)%t.length],a=Math.hypot(r-e,s-n)||1,f=Tr(t)>0?1:-1;return[(s-n)/a*f,-(r-e)/a*f]}const _u=(t,o)=>t.map(([e,n],r)=>{const[s,a]=jr(t,r);return[e+s*o,n+a*o]});function Gu(t,o){for(let e=0;e<o;e++)t=t.flatMap(([n,r],s)=>{const[a,f]=t[(s+1)%t.length],l=Math.min(.25,.14/Math.hypot(a-n,f-r));return[[n+(a-n)*l,r+(f-r)*l],[a+(n-a)*l,f+(r-f)*l]]});return t}function Eu(t,o){const e=t.map(([l,m],p)=>{const[u,h]=t[(p+1)%t.length];return Math.hypot(u-l,h-m)}),n=e.reduce((l,m)=>l+m,0),r=Math.round(n/o),s=[];let a=0,f=0;for(let l=0;l<r;l++){const m=l*n/r;for(;f+e[a]<m;)f+=e[a++];const p=(m-f)/e[a],[u,h]=t[a],[c,d]=t[(a+1)%t.length];s.push([u+(c-u)*p,h+(d-h)*p])}return s}const Tu=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.15,14.3]]].map(t=>t.map(([o,e])=>lt(Re,o,e))),Th=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function ju(t,o,e=!1){const r=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=r;const a=s.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,r);const f=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let m=1;m<f;m++)a.beginPath(),a.moveTo(m/f*512,0),a.lineTo(m/f*512,r),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=r*.06,a.strokeRect(r*.07,r*.07,512-r*.14,r-r*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(r*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,r*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,r);let m=0;for(const p of t.split(" ")){const u=p.length*34;a.fillStyle="#14181e",a.fillRect(m,15,u,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(p,m+u/2,50,u-6),m+=u+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const m=512/t.length;a.clearRect(0,0,512,r),a.font="bold "+Math.round(r*.81)+"px Georgia, serif",[...t].forEach((p,u)=>{p!==" "&&(a.fillStyle="#181923",a.fillRect(u*m+1,0,m-2,r),a.fillStyle="#fffced",a.fillText(p,(u+.5)*m,r*.54,m-5))})}const l=new Y1(s);return l.colorSpace=Xi,l.anisotropy=4,l}function fn(t,o=18){return new hc(t.map(([e,n])=>new q0(e,n)),o)}const nc=[-.57,-.834];function Du(t,o,e){const n=(h,c,d,w,...i)=>{const g=new Io;g.name=h,g.position.set(c,al(c,d),d);for(const x of i)x.castShadow=x.receiveShadow=!0,g.add(x);o.add(g),e.push({x:c,z:d,r:w})},r=po.bollards.find(h=>h.id==="np-bollard-east"),s=fn([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),a=fn([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(r.id,r.at[0]+.191,r.at[1],.12,new r0(s,t.ironGreen),new r0(a,t.ceramicWhite));const l=Th.find(h=>h.id==="o13"),m=new Oe;for(let h=0;h<27;h++){const c=h*2*Math.PI/27,d=Math.sin(c),w=-Math.cos(c);m.seed=h/27,m.obox(.22*d,.22*w,-w,d,.039,.028,h%9===0?-.015:.16,.747)}const p=fn([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),u=fn([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",l.x+nc[0],l.z+nc[1],.24,new r0(m.build(),t.timberBench),new r0(p,t.ironBlack),new r0(u,t.steel))}function qu(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Oe,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),r=o.vertex([0,.009,0],[0,1,0],0,0);let s=[];for(const[l,m,p]of t){const u=p*Math.PI/180,h=Array.from({length:e},(c,d)=>{const w=2*Math.PI*d/e,i=Math.cos(w),g=Math.sin(w),x=i*l/1e3,b=g*l/1e3;return o.vertex([x,m/1e3,b],[i*Math.sin(u),Math.cos(u),g*Math.sin(u)],x,b)});for(let c=0;c<e;c++){const d=(c+1)%e;s.length?(o.tri(s[c],h[c],h[d]),o.tri(s[c],h[d],s[d])):o.tri(n,h[c],h[d])}s=h}for(let l=0;l<e;l++)o.tri(r,s[(l+1)%e],s[l]);const a=Ce({key:"elena-lawn-cover",surface:`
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
}`}),f=new r0(o.build(),a);return f.name="elena-lawn-cover",f.position.set(-154.68,.098,61.42),f.receiveShadow=!0,f}function Wu(t,o){const e=(p,u,h=t.painted)=>{const c=po.furniture.find(w=>w.id===p),d=new r0(u.build(),h);d.name=p+(h===t.painted?"":"-canopy"),d.rotation.y=(c.turn??0)*Math.PI/180,d.position.set(c.at[0],Yn,c.at[1]),d.castShadow=d.receiveShadow=!0,o.add(d)};function n(p,u,h,c,d=!1){const w=h+c*.21;for(const i of[u-.21,u+.21]){for(const g of[w,h-c*.21])p.box(i-.015,0,g-.015,i+.015,g===w?.85:d?.62:.42,g+.015);d&&p.box(i-.02,.62,h-.23,i+.02,.66,h+.23)}p.box(u-.23,.42,h-.23,u+.23,.46,h+.23);for(let i=0;i<4;i++){const g=.515+.097*i;p.box(u-.225,g,w-.016,u+.225,g+.072,w+.016)}}const r=new Oe,s=new Oe;r.box(-.9,.725,-.45,.9,.755,.45);for(const p of[-1,1]){for(const u of[-.84,.84])r.box(u-.02,0,p*.39-.02,u+.02,.725,p*.39+.02);for(const u of[-.55,0,.55])n(r,u,p*.75,p)}n(s,0,0,1,!0),e("np-patio-dining-a",r),e("np-patio-armchair",s);const a=new Oe,f=new Oe;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const l=.79;for(let p=0;p<4;p++){const u=p*Math.PI/2,h=Math.cos(u),c=Math.sin(u),d=(w,i,g)=>[w*h-g*c,i,w*c+g*h];f.quad(d(-l,2.33,l),d(l,2.33,l),d(.03,2.77,.03),d(-.03,2.77,.03)),f.quad(d(-l,2.24,l),d(l,2.24,l),d(l,2.33,l),d(-l,2.33,l))}e("np-patio-parasol",a);const m=Ce({key:"np-patio-canvas",params:{side:To},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",f,m)}function Lu(t,o){const e=new Io;e.name="props";const n=[],r=[];for(const b of o.signs){const M=b.h??(b.text.length<=3?.18:.22),S=new Cr(b.w,M),z=Jr(ju(b.text,b.w,b.darkTiles),new ve(.8,.8,.76),"sign-"+b.text.replace(/\s/g,"")),v=new r0(S,z);v.position.set(b.x+b.nx*.012,b.y,b.z+b.nz*.012),v.lookAt(b.x+b.nx,b.y,b.z+b.nz),e.add(v)}const s=fn([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=fn([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),f=fn([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),l=fn([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),m=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],p=fn(m,32),u=p.getIndex().array,h=(m.length-1)*6,c=[],d=[];for(let b=0;b<u.length;b+=h){const M=b+h;c.push(...u.subarray(b,M-6)),d.push(...u.subarray(M-6,M))}p.setIndex(c.concat(d)),p.clearGroups(),p.addGroup(0,c.length,0),p.addGroup(c.length,d.length,1);const w=Ce({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Ne.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${We.ox},${We.oz}), vec2(${We.cx},${We.cz})));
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
    }`}),i=(b,M,S,z,v="none",y=!1,P=0)=>{const A=P?new r0(p,[w,t.soil]):new r0(y?f:z?s:a,y?t.ceramicBlue:t.pot);P&&!z&&A.scale.set(.66,.64,.66),A.position.set(b,M+(P?.012*(z?1:.7):.03),S);const _=new r0(l,P?w:t.pot);_.position.set(b,M,S),_.scale.setScalar(z?1:.7),_.receiveShadow=!0,e.add(_),A.rotation.y=b*3.1,A.castShadow=!0,A.receiveShadow=!0,e.add(A);const T=z?.5:y?.55:.31;n.push({x:b,y:M+T+(P&&z?.47-P*.055:z?.45:.26),z:S,r:P&&z?.46:z?.48:.28,n:z?520:180,flower:v,hall:!!P}),r.push({x:b,z:S,r:z?.38:.25})};for(const b of[-1,1]){const[M,S]=lt(We,8.25,b);i(M,Ne,S,!0,"none",!1,b)}const g=new Oe,x=new Oe;for(const[b,M]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[S,z]=lt(We,b,M),v=(y,P,A,_,T,I,G)=>{const[E,j]=lt(We,b+P,M+A);y.obox(E,j,We.ax,We.az,_,T,Ne+I,Ne+G)};v(g,0,0,.677,.395,0,.255),v(x,0,0,.636,.357,.255,.292);for(const y of[-1,1])v(g,y*.33,0,.04,.42,.255,.314),v(g,0,y*.19,.62,.04,.255,.314);r.push({x:S,z,r:.25}),n.push({x:S,y:Ne+.57,z,r:.28,n:180,flower:"none",hall:!0});for(let y=0;y<3;y++){const[P,A]=lt(We,b+.24*y,M);n.push({x:P,y:Ne+.81+y*.23+(M>0?.12:0),z:A,r:.34+.03*y,n:235,hall:!0})}}for(const b of[new r0(g.build(),t.painted),new r0(x.build(),t.soil)])b.castShadow=b.receiveShadow=!0,b.name="elena-hedge-bed",e.add(b);for(const[b,M,S]of[[1.78,-W0+.35,!0],[1.68,W0-.35,!0],[5.6,-W0+.3,!1]]){const[z,v]=lt(ho,b,M);i(z,y0,v,S,"none",!S)}for(const b of[-1,1]){const[M,S]=lt(Z0,ss-1.72,b*.86);i(M,y0,S,!1,"red")}i(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),i(-146,0,47.6,!1,"red");{const b=new Oe,[M,S]=lt(ho,5.75,W0-.28),z=ho.ax,v=ho.az;for(let P=-2;P<=2;P++)b.obox(M+ho.cx*P*.082,S+ho.cz*P*.082,z,v,1.5,.074,.42,.46);for(const P of[.55,.67,.79])b.obox(M+ho.cx*.17,S+ho.cz*.17,z,v,1.5,.045,P,P+.105);for(const P of[-.65,.65])b.obox(M+z*P,S+v*P,z,v,.06,.4,0,.42),b.obox(M+z*P+ho.cx*.17,S+v*P+ho.cz*.17,z,v,.05,.05,.42,.9);const y=new r0(b.build().translate(0,y0,0),t.timberBench);y.castShadow=!0,y.receiveShadow=!0,e.add(y),r.push({x:M+z*.5,z:S+v*.5,r:.35},{x:M-z*.5,z:S-v*.5,r:.35})}return Wu(t,e),e.add(qu()),Du(t,e,r),{group:e,balls:n,obstacles:r}}class J0{constructor(o,e,n=!0){ke(this,"mats",[]);ke(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new Yi(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,n){const r=[];if(e){const s=new Map;for(let a=0;a<this.mats.length;a++){const f=this.mats[a].elements,l=Math.floor(f[12]/e)+","+Math.floor(f[14]/e);let m=s.get(l);m||s.set(l,m=[]),m.push(a)}for(const a of s.values()){const f=this.geo.clone();f.setAttribute("aSeed",new T2(Float32Array.from(a,p=>p+1),1));const l=new J0(f,this.mat,this.cast);for(const p of a)l.mats.push(this.mats[p]),l.cols.push(this.cols[p]);f.computeBoundingSphere(),f.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const m=l.build(o);n&&Ru(m,n),r.push(m)}}else{const s=this.build(o);s&&r.push(s)}return r}}const ac=new O0,L1=new qd;function Ru(t,o){const e=t.geometry,n=e.index.count;e.setIndex([...e.index.array,...o]);const r=()=>e.setDrawRange(0,n);r(),t.onBeforeShadow=r,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const s=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const f=new st;t.onBeforeRender=(l,m,p)=>{if(ac.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),L1.setFromProjectionMatrix(ac),!L1.intersectsBox(s)){t.count=0;return}const u=t.boundingSphere;f.setFromMatrixPosition(p.matrixWorld),f.distanceToSquared(u.center)>(u.radius+4.5)**2?e.setDrawRange(n,o.length):r()}}function Cu(t,o,e){const n=t.geometry,r=n.index.count,s=n.getAttribute("position").array,a=(p,u)=>{const h=new xo;return h.setAttribute("position",new xi(s.subarray(p,u),3)),h.computeBoundingSphere(),h.boundingSphere},f=a(0,o*3),l=a(o*3,s.length),m=()=>n.setDrawRange(0,r);m(),t.onBeforeShadow=m,t.onAfterRender=m,t.onBeforeRender=(p,u,h)=>{ac.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse).multiply(t.matrixWorld),L1.setFromProjectionMatrix(ac);const c=L1.intersectsSphere(f)?0:e,d=L1.intersectsSphere(l)?r:e;n.setDrawRange(c,d-c)}}function Mr(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],r=[];for(const[f,l]of o)e.push(f,l,-Math.abs(f)*.35),n.push(f/t+.5,l),r.push(0,0,1);const s=[];for(let f=1;f<o.length-1;f++)s.push(0,f,f+1);const a=new xo;return a.setAttribute("position",new I0(e,3)),a.setAttribute("normal",new I0(r,3)),a.setAttribute("uv",new I0(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function hi(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],r=[];for(const[f,l]of e)n.push(f,l,-Math.abs(f)*o-l*l*.12),r.push(f/t+.5,l);const s=[];for(let f=1;f<e.length-1;f++)s.push(0,f,f+1);const a=new xo;return a.setAttribute("position",new I0(n,3)),a.setAttribute("uv",new I0(r,2)),a.setIndex(s),a.computeVertexNormals(),a}function Nu(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[s,[a,f,l]]of n.entries())for(let m=0;m<=6;m++){const p=m/3-1,u=f*p+a*.19,h=a*(1-.15*p*p*a+.019*Math.sin(8*p)*a),c=l+a*(.066*p+.085*p*p+.033*Math.cos(9*p)*a);if(t.push(Math.cos(u)*h,c,Math.sin(u)*h),o.push(m/6,a),s&&m){const d=s*7+m;e.push(d-8,d-7,d,d-8,d,d-1)}}const r=new xo;return r.setAttribute("position",new I0(t,3)),r.setAttribute("uv",new I0(o,2)),r.setIndex(e),r.computeVertexNormals(),r}function di(t=3){const o=[],e=[],n=[];for(let s=0;s<t;s++){const a=s/t*Math.PI*2,f=o.length/3,l=[[0,0,0]];for(let m=0;m<=6;m++){const p=(m/6-.5)*1.6,u=1-Math.abs(p)*.3,h=a+p*.55;l.push([Math.cos(h)*u,Math.sin(h)*u,.25+Math.abs(p)*.1])}for(const m of l)o.push(m[0],m[2],m[1]),e.push(.5+m[0]*.5,.5+m[1]*.5);for(let m=1;m<l.length-1;m++)n.push(f,f+m,f+m+1)}const r=new xo;return r.setAttribute("position",new I0(o,3)),r.setAttribute("uv",new I0(e,2)),r.setIndex(n),r.computeVertexNormals(),r}function Fu(t=22,o=.75){const e=[],n=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let l=0;l<t;l++){const m=(l/(t-1)-.5)*Math.PI*1.25,p=Math.sin(m),u=Math.cos(m),h=o*(.94+.06*Math.cos(8.4*l)),c=e.length/3,d=i=>-i*i*(.14+.04*Math.sin(4*l))*(.6+Math.abs(m)),w=4;for(let i=0;i<=w;i++){const g=i/w,x=g*h,b=[.003,.021,.018,.014,.004][i],M=p*x,S=.55+u*x,z=d(g)+Math.abs(p)*.05*g;e.push(M-u*b,S+p*b,z,M,S,z+b*.52,M+u*b,S-p*b,z-b*.15),n.push(0,g,.5,g,1,g)}for(let i=0;i<w;i++)for(let g=0;g<2;g++){const x=c+i*3+g;r.push(x,x+1,x+4,x,x+4,x+3)}}const f=new xo;return f.setAttribute("position",new I0(e,3)),f.setAttribute("uv",new I0(n,2)),f.setIndex(r),f.computeVertexNormals(),f}function Vu(t=2.6,o=34){const e=[],n=[],r=[],s=m=>new st(0,t*(.42*Math.sin(m*Math.PI*.62)-.3*m*m),-m*t),a=m=>s(Math.min(1,m+.01)).sub(s(Math.max(0,m-.01))).normalize();{const p=e.length/3;for(let u=0;u<=14;u++){const h=u/14,c=s(h),d=.035*(1-h*.8);e.push(c.x-d,c.y+.01,c.z,c.x+d,c.y+.01,c.z),n.push(.45,h,.55,h)}for(let u=0;u<14;u++){const h=p+u*2;r.push(h,h+1,h+3,h,h+3,h+2)}}const f=new st(0,1,0);for(let m=0;m<o;m++){const p=.1+m/o*.88,u=s(p),h=a(p);for(const c of[-1,1]){const d=(.7*Math.sin(Math.min(1,p*1.05+.08)*Math.PI)+.14)*(.9+.2*((m*7+(c>0?3:0))%5)/5),w=new st(c*.78,.3-p*.35,0).addScaledVector(h,.5).normalize(),i=e.length/3,g=3;for(let x=0;x<=g;x++){const b=x/g,M=u.clone().addScaledVector(w,d*b).addScaledVector(f,-.22*d*b*b),S=.042*(1-b*.75);e.push(M.x-h.x*S,M.y-h.y*S,M.z-h.z*S,M.x+h.x*S,M.y+h.y*S+.004,M.z+h.z*S),n.push(0,b,1,b)}for(let x=0;x<g;x++){const b=i+x*2;r.push(b,b+1,b+3,b,b+3,b+2)}}}const l=new xo;return l.setAttribute("position",new I0(e,3)),l.setAttribute("uv",new I0(n,2)),l.setIndex(r),l.computeVertexNormals(),l}function Bu(){const t=[],o=[],e=[],n=a=>new st(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),r=new st(0,1,0);for(let a=0;a<6;a++){const f=a===5?.12:a%2?1:-1,l=n(.12+a*.176),m=new st(f*.85,.12,a===5?-1:-.55).normalize(),p=.3-.012*a,u=new st().crossVectors(m,r).normalize();for(let h=0;h<6;h++){const c=(h+1)/6,d=l.clone().addScaledVector(m,p*c).addScaledVector(r,-.17*c*c),w=.098*(1-.45*Math.abs(c-.45));for(const i of[-1,1]){const g=u.clone().multiplyScalar(i).addScaledVector(m,.35).addScaledVector(r,-.22).normalize(),x=m.clone().multiplyScalar(w*.24),b=t.length/3,M=d.clone().addScaledVector(g,w*.5),S=d.clone().addScaledVector(g,w);for(const z of[d,M.clone().add(x),S,M.clone().sub(x)])t.push(z.x,z.y,z.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(b,b+1,b+2,b,b+2,b+3)}}}const s=new xo;return s.setAttribute("position",new I0(t,3)),s.setAttribute("uv",new I0(o,2)),s.setIndex(e),s.computeVertexNormals(),s}const ao=new O0,is=new As,ls=new Rr,Eo=new st,co=new st;function Ie(t,o,e,n,r,s,a,f,l){ls.set(r,s,a,"YXZ"),is.setFromEuler(ls),Eo.set(o,e,n),co.set(f,f,f),ao.compose(Eo,is,co),t.add(ao,l)}function e0(t,o=0){return o===1?new ve(k(t,.04,.075),k(t,.12,.2),k(t,.03,.055)):o===2?new ve(k(t,.09,.15),k(t,.18,.27),k(t,.045,.08)):new ve(k(t,.05,.11),k(t,.15,.27),k(t,.03,.065))}function Zo(t){return new ve(k(t,.55,.78),k(t,.015,.05),k(t,.2,.36))}function $u(t,o,e,n,r=[]){var xl;const s=new Io;s.name="foliage";const a=oe(20261212),f=new J0(Mr(),t.leaves),l=new J0(Mr(.55),t.leaves),m=new J0(Mr(.7),t.leaves),p=new J0(di(3),t.bracts),u=new J0(di(5),t.bracts,!1),h=new J0(Fu(),t.fronds),c=new J0(Vu(),t.fronds),d=new J0(hi(.16),t.fronds),w=new J0(Bu(),t.leaves),i=new J0(hi(.05,.2),t.leaves,!1),g=[],x=[],b=new J0(di(3),t.bracts,!1),M=new J0(Mr(.5),t.bark,!1),S=new J0(hi(.035,.15),t.leaves,!0),z=oe(4242),v=new Oe,y=[],P=[],A=[],_=[],T=[],I=[],G=Math.max(.3,e),E=G===.5;if(E)for(const W of[t.fronds,t.bark])W.defines={...W.defines,GATE_PLANT_AO:1};const j=(W,R,Y,Z,H,J,X,O,at=y)=>{const et=Math.hypot(Z-W,H-R,J-Y),pt=new Wo(O,X,et,7,1,!0);pt.translate(0,et/2,0);const dt=new st(Z-W,H-R,J-Y).normalize();pt.applyQuaternion(new As().setFromUnitVectors(new st(0,1,0),dt)),pt.translate(W,R,Y),at.push(pt)},L=(W,R)=>.055*Math.sin(18*W.x+13*W.y+22*W.z+R),D=(W,R,Y,Z,H)=>{const J=new Jo(Z,Z>.3?2:1),X=J.getAttribute("position");for(let O=0;O<X.count;O++){const at=new st().fromBufferAttribute(X,O),et=1+L(at,W);X.setXYZ(O,at.x*et,at.y*et*H,at.z*et)}J.translate(W,R,Y),g.push(J)},q=(W,R,Y,Z,H,J,X=f,O=.09,at,et=a)=>{D(W,R,Y,Z*.94,.85);const pt=Math.round(H*G);for(let dt=0;dt<pt;dt++){const rt=et()*2-1,nt=et()*Math.PI*2,Q=Z*(.79+.14*Math.cbrt(et())),ct=Math.sqrt(1-rt*rt)*Math.cos(nt),vt=Math.sqrt(1-rt*rt)*Math.sin(nt),ut=W+ct*Q,it=R+rt*Q*.85,kt=Y+vt*Q;if(!(it<.02))if(at&&et()<at.frac)Ie(at.sc,ut,it,kt,et()*6,et()*6,et()*6,at.size*k(et,.7,1.3),at.col());else{const At=Math.atan2(ct,vt);Ie(X,ut,it,kt,Math.acos(Math.max(-1,Math.min(1,rt)))+k(et,-.5,.5),At+k(et,-.6,.6),k(et,-.6,.6),O*k(et,.75,1.25),e0(et,J))}}};for(const W of r){const R=W.hall||W.retired?ds([f.mats,f.cols,u.mats,u.cols,g]):void 0;q(W.x,W.y,W.z,W.r,Math.round(W.n*1.6),1,f,.092,W.flower==="red"?{col:()=>new ve(.72,k(a,.01,.05),.03),frac:.14,sc:u,size:.032}:void 0),R==null||R()}const C=oe(2520),N=(W,R,Y,Z,H,J,X,O)=>{const at=Ne+(Z+Y)/2,[et,pt]=lt(We,W,R),dt=Ne+Y+.04;j(et,Ne+(W===8.25?.43:.28),pt,et,dt,pt,.029,.019);for(const ut of[-1,1]){const[it,kt]=lt(We,W+H*ut*.45,R+J*ut*.4);j(et,dt,pt,it,at,kt,.017,.007)}const rt=new Jo(1,4),nt=rt.getAttribute("position"),Q=ut=>Math.sign(ut)*Math.pow(Math.abs(ut),W===8.25?.72:.51);for(let ut=0;ut<nt.count;ut++){const it=nt.getX(ut),kt=nt.getY(ut),At=nt.getZ(ut),jt=Math.sin(it*7+kt*6+At*5+W*R),qt=W===8.25?1+.095*jt+.075*Math.cos(10*At-5*it+R)+.08*kt:1+.047*jt,[Vt,It]=lt(We,W+Q(it)*H*qt,R+X*kt+Q(At)*J*qt*(.94+.1*kt));nt.setXYZ(ut,Vt,at+(Q(kt)*qt+X*At*2)*(Z-Y)/2,It)}rt.computeVertexNormals(),g.push(rt);const ct=new st,vt=new st;for(let ut=0;ut<O*G;ut++){const it=Math.floor(C()*nt.count/3)*3;ct.fromBufferAttribute(nt,it).lerp(vt.fromBufferAttribute(nt,it+1),C()),ct.lerp(vt.fromBufferAttribute(nt,it+2),C()**2);const kt=Math.atan2(ct.x-et,ct.z-pt)+k(C,-.85,.85),At=Math.PI/2-(ct.y-at)*1.8+k(C,-.7,.7),jt=Ue.smoothstep((ct.y-at)/(Z-Y),.11,.46),qt=e0(C,1).multiplyScalar(k(C,.55,1.22)+(ct.y-at)*.45);W===8.25&&qt.multiplyScalar(.57+.23*jt),qt.multiply(new ve(.71+1.85*jt,.77+1.21*jt,.78+.24*jt)),Ie(f,ct.x,ct.y,ct.z,At,kt,C()*6.28,k(C,.055,ut%9===0?.19:.12),qt)}};N(8.25,-1,.49,1.36,.41,.42,-.065,1450),N(8.25,1,.47,1.16,.42,.47,.087,1450),N(9.55,-.91,.34,1.22,.72,.31,-.02,1300),N(10.08,.92,.35,1.37,.73,.37,.02,1550),N(11.15,-.93,.35,1.36,.73,.3,.015,1300),N(11.55,.94,.35,1.48,.68,.36,-.03,1500),Pu(l,G,g,j);const F=oe(2202),[U,B]=lt(We,9.66,-.94),V=Ne+1.99,[$,K]=lt(We,9.636,-.93);j($,Ne+.28,K,U,V,B,.055,.034);const ot=new Cr(1,1,1,9),yt=ot.getAttribute("position");for(let W=0;W<yt.count;W++){const R=Math.floor(W/2)/9;yt.setXYZ(W,yt.getX(W)*.043*(1-R**3),.26*R-1.06*R*R,.45*(1-(1-R)**2))}ot.computeVertexNormals();const ft=new J0(ot,t.fronds),Tt=oe(2519);for(let W=0;W<86;W++){const R=W%5===0,Y=R?k(Tt,-1.65,-1.16):k(Tt,-.41,.18),Z=W*2.4,H=k(Tt,-.42,.42),J=R?k(Tt,.39,.69):k(Tt,.7,1.14),O=-(We.cx*Math.sin(Z)+We.cz*Math.cos(Z))*(.45*Math.cos(Y)-.8*Math.sin(Y)),at=(K0.hw-.97)/Math.max(.01,O);Ie(ft,U,V,B,Y,Z,H,Math.min(J,at),e0(Tt,2).multiplyScalar(k(Tt,.32,1.02)))}for(let W=0;W<290;W++)F();for(const W of[-1,1]){const[R,Y]=lt(We,W<0?11.15:11.55,W*.94),Z=Ne+2.44;j(R,Ne+.25,Y,R,Z,Y,.046,.025);for(let H=0;H<8;H++){const J=H===0,X=k(F,10,12.8),O=W*k(F,.23,1),at=k(F,3.24,3.61),[et,pt]=J?lt(We,W<0?10.48:11.06,W<0?-.17:.09):lt(We,X,O),dt=J?W<0?3.5:3.38:at;j(R,Z,Y,et,dt,pt,.021,.006),q(et,dt,pt,k(F,.24,.43),240,2,f,.12,{col:()=>Zo(F),frac:.027,sc:p,size:.054},F)}}const Yt=oe(2521);for(const W of[-1,1]){const[R,Y]=lt(We,W<0?11.15:11.55,W*.94),[Z,H]=lt(We,W<0?10.35:10.83,W*.17),J=Ne+2.75;j(R,Ne+2.44,Y,Z,J,H,.018,.009);for(let X=0;X<7;X++){const O=.22+.13*X,at=[R+(Z-R)*O,J-.31*(1-O),Y+(H-Y)*O],et=W<0?10.5:11,[pt,dt]=lt(We,et+k(Yt,-.32,.32),W*(.64-.79*O+k(Yt,-.14,.14))),rt=k(Yt,2.82,3.13);j(...at,pt,rt,dt,.008,.002);for(let nt=0;nt<56*G;nt++){const Q=k(Yt,.18,1);Ie(f,at[0]+Q*(pt-at[0]),at[1]+Q*(rt-at[1]),at[2]+Q*(dt-at[2]),k(Yt,.3,2.95),nt*2.4,Yt()*6.28,k(Yt,.068,.145),e0(Yt,2).multiplyScalar(k(Yt,.7,1.65)))}}}for(const W of[-1,1]){const R=ko.a0+(W<0?1.7:1.1),[Y,Z]=lt(We,R,W*(ko.path+.14)),H=Ne+.49;j(Y,Ne,Z,Y,H,Z,.032,.019);for(let J=0;J<5;J++){const[X,O]=lt(We,R+k(F,-.35,.35),W*k(F,.5,1.02)),at=H+k(F,.08,W<0?.86:.49);j(Y,H,Z,X,at,O,.014,.005),q(X,at,O,k(F,.18,.32),118,2,f,.115,void 0,F)}}const Xt=oe(3164),{from:ze,to:Et}=fo.lane,ue=n0(Et,[Et[0]-ze[0],Et[1]-ze[1]]),ye=n0(ze,[Et[0]-ze[0],Et[1]-ze[1]]),ae=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Bt=[];for(const[W,[R,Y,Z,H]]of ae.entries()){const[J,X]=lt(ue,-R,Y),O=Z+k(Xt,-.04,.04);j(J,0,X,J,O,X,.078,.055);const at=W===1||W===3;if(at){Bt.push(new st(J,O,X));const et=new Ml(.055,7,-Math.PI/2);y.push(et.rotateX(-Math.PI/2).translate(J,O,X))}for(let et=0;et<19;et++){const pt=(et<6?.15:.66)+Xt()*.61,dt=H*k(Xt,.64,1.04),rt=e0(Xt,2);at&&rt.multiplyScalar(et<6?.71:.52),Ie(h,J,O,X,-pt,2.4*et+W,.19*Math.sin(3*W+et),dt,rt)}}const Se=oe(28002967);for(const{x:W,y:R,z:Y}of Bt){const Z=Se()*Math.PI*2;for(let H=0;H<24;H++){const J=H/23,X=1.07+1.43*J+k(Se,-.18,.18),O=Z+2.4*H+k(Se,-.24,.24),at=k(Se,-.5,.5),et=k(Se,.33,.435),pt=e0(Se,2).multiplyScalar(k(Se,.37,.65));pt.r*=1+.37*J,Ie(h,W,R,Y,-X,O,at,et,pt)}}for(const W of[-1,1])for(const R of[1.3,2.2,4.7,5.6,6.5,7.4]){const[Y,Z]=lt(Re,R,W*.97);for(const H of[-.23,0,.23])for(let J=0;J<32;J++){const X=-k(Xt,.18,1.35),O=k(Xt,.25,.49),at=e0(Xt,2).multiplyScalar(J%4?1:2.4);W>0&&R<6.5&&Ie(d,Y+H*Re.ax,.313,Z+H*Re.az,X,2.4*J,0,O,at)}}const ne=kl.trees[0],[Ht,me]=ne.point,Te=ds([f.mats,f.cols,g]);q(Ht,1.65,me,.65,820,1,f,.08),Te(),T.push({x:Ht,z:me,r:.14});const ie=(W=!1)=>ds([...[f,l,m,p,u,h,c,d,i,b,M,S].flatMap(R=>[R.mats,R.cols]),...W?[]:[T,I],g,x,y,A,_,v.idx]),$t=n0(B0.origin,B0.along),re=o.beds;let tt=!1,bt=!1;for(let W=0;W<re.length;W++){const R=re[W];if(R.width<.3)continue;const[Y,Z]=Pe(vo,R.x,R.z),H=Y>.7&&Y<2.2&&Z<0&&Z>-1.55,[J,X]=Pe(We,R.x,R.z),O=R.lane==="elena-north"&&(Math.abs(J+2.86)<.12&&Math.abs(X)<2.42||R.nx<0&&Math.abs(R.s-23.85)<.1),[at,et]=Pe($t,R.x,R.z),pt=R.lane==="cervantes"&&Math.abs(at-.72)<.1&&Math.abs(et+.6)<.1,dt=R.lane==="cervantes"&&Math.abs(at+1.08)<.1&&Math.abs(et+.6)<.1,rt=Math.abs(Z+1.643)<.04,nt=R.lane==="cervantes"&&Math.abs(Y-1.44)<.04&&(rt||Math.abs(Z+2.243)<.04),[Q,ct]=Pe(p0,R.x,R.z),vt=R.lane==="cervantes"&&Q>-6.71&&Q<-4.59&&Math.abs(ct-1.397)<.01;vt&&(tt=!0);const ut=R.lane==="cervantes"&&Q>-7.31&&Q<-3.98&&Math.abs(ct+1.403)<.01;ut&&(bt=!0);const it=vt||ut?ds([g,f.mats,f.cols,m.mats,m.cols,u.mats,u.cols,d.mats,d.cols]):nt?ds([g,f.mats,f.cols,u.mats,u.cols]):pt||dt?ds([g,x,f.mats,f.cols,u.mats,u.cols]):O?ie(!0):R.lane==="cervantes"&&(H||bi(R.x,R.z))?ie():void 0,At=R.lane==="cervantes"&&Math.abs(et+.6)<.1&&at>-1.8&&at<-1.4?ds([g,x,f.mats,f.cols,u.mats,u.cols]):void 0,qt=R.lane==="elena-north"&&R.nx<0&&R.s>25&&R.s<27?{cores:g.length,soil:x.length,batches:[f,l,m,d,u,S].map(wt=>({batch:wt,first:wt.mats.length}))}:void 0,Vt=re[W-1];Vt&&Vt.lane===R.lane&&Math.hypot(Vt.x-R.x,Vt.z-R.z)<.9;const It=Math.floor(R.s/6.5)+(R.nx>0?100:0),gt=oe(It*7919+R.lane.length*31)(),Gt=R.width;{const wt=Math.min(.42,Gt*.55),Mt=[new ve(.85,.8,.72),new ve(.75,.22,.42),new ve(.45,.3,.75),new ve(.9,.55,.08)][Math.floor(oe(It*31+7)()*4)];Gt>.8&&W%3===1&&q(R.x,.45,R.z,Math.min(.5,Gt*.4),180,0,f,.08),q(R.x,.18,R.z,wt,150,0,f,.07,{col:()=>Mt.clone().multiplyScalar(k(a,.8,1.1)),frac:.16,sc:u,size:.026})}{const wt=R.lane==="garden"?Ne:0,Mt=-R.nz,_t=R.nx;if(W%2===0&&Gt>.35){const Ft=new Ln(1,12,6,0,Math.PI*2,0,Math.PI/2);Ft.scale(Math.min(.6,Gt*.6),.2+.06*z(),.45),Ft.rotateY(Math.atan2(R.nx,R.nz)),Ft.translate(R.x,wt+.08,R.z),x.push(Ft);const Ut=oe(W*977+It)();if(Ut<.5){const se=Math.min(.62,Gt*.5)*k(z,.85,1.15);if(q(R.x,wt+.14+se*.75,R.z,se,560,0,f,.095,z()<.35?{col:()=>new ve(.9,.86,.8),frac:.06,sc:u,size:.02}:void 0,z),R.lane==="elena-north"&&R.nx<0&&Math.abs(R.s-29.25)<.1){const ce=oe(2461),xe=new st(0,1,0);for(let _e=0;_e<Math.round(560*Math.sqrt(G));_e++){const He=k(ce,-.63,1),Be=ce()*Math.PI*2,De=Math.sqrt(1-He*He),$e=new st(De*Math.cos(Be),He,De*Math.sin(Be)),Qe=$e.clone().multiplyScalar(.94*se);Qe.multiplyScalar(.94+L(Qe,R.x));const d0=new st(R.x+Qe.x,wt+.14+se*.75+.85*Qe.y,R.z+Qe.z);for(let w0=0;w0<4;w0++){const u0=Be+2.4*w0,b0=$e.clone().add(new st(.71*Math.cos(u0),k(ce,-.28,.68),.71*Math.sin(u0))).normalize();is.setFromUnitVectors(xe,b0).multiply(new As().setFromAxisAngle(xe,ce()*Math.PI)),co.setScalar(k(ce,.082,.132)),l.add(ao.compose(d0,is,co),e0(ce,1).multiplyScalar(k(ce,.72,1.62)))}}}}else if(Ut<.72){const se=Ut>.56,ce=Math.round(120*G);for(let xe=0;xe<ce;xe++){const _e=z()*Math.PI*2,He=Math.sqrt(z())*Math.min(.32,Gt*.4),Be=R.x+Math.cos(_e)*He,De=R.z+Math.sin(_e)*He,$e=k(z,.5,.9)*(1-He*.8),Qe=new ve(k(z,.12,.2),k(z,.2,.28),k(z,.12,.18));Ie(S,Be,wt+.1,De,k(z,-.35,.35)+(He>.2?.2:0),z()*6.3,k(z,-.3,.3),$e,Qe),se&&z()<.45&&Ie(u,Be+k(z,-.03,.03),wt+.1+$e*.95,De+k(z,-.03,.03),z()*6,z()*6,z()*6,.022,new ve(k(z,.32,.42),k(z,.2,.26),k(z,.62,.78)))}}else{for(let ce=0;ce<16;ce++){const xe=ce/16*Math.PI*2+z()*.3,_e=ce<5?k(z,.15,.4):k(z,.6,1.15),He=new ve(k(z,.17,.22),k(z,.26,.32),k(z,.22,.27));Ie(d,R.x,wt+.16,R.z,-_e,xe,0,k(z,.75,1),He)}T.push({x:R.x,z:R.z,r:.3})}}const Wt=Math.round(k(z,2,6)*G);for(let Ft=0;Ft<Wt;Ft++){const Ut=Gt/2+.16+Math.pow(z(),2)*.4,se=k(z,-.35,.35),ce=R.x-R.nx*Ut+Mt*se,xe=R.z-R.nz*Ut+_t*se;z()<.7?Ie(b,ce,wt+.004,xe,-Math.PI/2+k(z,-.2,.2),z()*6.3,0,k(z,.025,.04),Zo(z)):Ie(M,ce,wt+.006,xe,-Math.PI/2+k(z,-.25,.25),z()*6.3,0,k(z,.05,.08),new ve(k(z,.45,.6),k(z,.3,.4),k(z,.12,.18)))}}if(gt<.2){const wt=.75+.35*oe(It*13)(),Mt=new Ko(.62,wt,Math.min(Gt,.95)*.9);Mt.lookAt(new st(R.nx,0,R.nz)),Mt.translate(R.x,wt/2,R.z),g.push(Mt);const _t=340;for(let Wt=0;Wt<_t*G;Wt++){const Ft=a(),Ut=k(a,-.3,.3),se=Math.min(Gt,.95)*.45,ce=Ft<.35?k(a,-se,se):(Ft<.7?-1:1)*(se-.002),xe=R.x-R.nz*Ut+R.nx*ce,_e=R.z+R.nx*Ut+R.nz*ce,He=Ft<.35?wt-.002:k(a,.05,wt);Ie(l,xe,He,_e,k(a,-1.5,1.5),a()*6.3,k(a,-1,1),.065*k(a,.8,1.2),e0(a,1))}}else if(gt<.62){if(W%2===0){const wt=Math.min(.55,Gt*.55),Mt=gt<.52;q(R.x,wt*.95,R.z,wt,160,0,f,.07,Mt?{col:()=>new ve(k(a,.3,.4),k(a,.45,.55),k(a,.75,.9)),frac:.22,sc:u,size:.018}:{col:()=>new ve(.75,k(a,.02,.06),.04),frac:.08,sc:u,size:.025})}}else if(gt<.8){if(W%2===0){const wt=Math.round(16*G);for(let Mt=0;Mt<wt;Mt++){const _t=a()*Math.PI*2,Wt=k(a,.3,1.1);Ie(m,R.x+k(a,-.2,.2),k(a,.05,.3),R.z+k(a,-.2,.2),-Wt,_t,0,k(a,.22,.38),e0(a,0))}}}else if(gt<.88&&W%6===0&&Gt>.6){for(let wt=0;wt<3;wt++){const Mt=wt/3*Math.PI*2+a(),_t=k(a,.38,.5);q(R.x+Math.cos(Mt)*.22,_t*.95+k(a,0,.25),R.z+Math.sin(Mt)*.22,_t,200,0,f,.075,{col:()=>new ve(.9,.86,.78),frac:.05,sc:u,size:.02})}T.push({x:R.x,z:R.z,r:.35})}else q(R.x,.18,R.z,.3,90,0,f,.07);if(qt){const wt=new O0().makeBasis(new st(ye.ax,0,ye.az),new st(0,1,0),new st(ye.cx,0,ye.cz)),Mt=wt.clone().setPosition(R.x,0,R.z).invert(),[_t,Wt]=lt(ye,R.s,1.2),Ft=ce=>wt.clone().setPosition(_t,0,Wt).scale(new st(1,1,ce)).multiply(Mt),Ut=Ft(.4),se=Ft(.28);for(const{batch:ce,first:xe}of qt.batches)for(let _e=xe;_e<ce.mats.length;_e++)ce.mats[_e].premultiply(ce===d?se:Ut);for(let ce=qt.cores;ce<g.length;ce++)g[ce].applyMatrix4(Ut);for(let ce=qt.soil;ce<x.length;ce++)x[ce].applyMatrix4(Ut)}if(At){At();const wt=oe(25392463),Mt=oe(24632539),_t=(He,Be,De)=>{const[$e,Qe]=lt($t,He,Be);return new st($e,De,Qe)},Wt=new Ko(2,2,2,12,9,6).toNonIndexed(),Ft=Wt.getAttribute("position"),Ut=new st,se=new st;for(let He=0;He<Ft.count;He++){Ut.fromBufferAttribute(Ft,He),se.copy(Ut).clampScalar(-.73,.73),Ut.sub(se).setLength(.27).add(se);const{x:Be,y:De,z:$e}=Ut,d0=.356+(1.125-.071*Be+.029*Math.sin(6*Be+2*$e)+.015*Math.sin(13*Be-4*$e)-.356)*(.5+.5*De),w0=Ue.smoothstep(d0,.51,.67),u0=-.872+.153*$e+w0*(.061*$e-.055+.013*Math.sin(8*Be+5*De)),b0=_t(-2.074+.49*Be+.008*Math.sin(5*De+3*$e),u0,d0);Ft.setXYZ(He,b0.x,b0.y,b0.z)}Wt.computeVertexNormals(),g.push(Wt);const ce=new Ms,xe=new st,_e=new st;for(let He=0;He<Ft.count;He+=3){ce.setFromAttributeAndIndices(Ft,He,He+1,He+2).getNormal(xe);const De=-(xe.x*$t.cx+xe.z*$t.cz)<-.65?530:2450,$e=Math.floor(ce.getArea()*De*Math.sqrt(G)+wt());for(let Qe=0;Qe<$e;Qe++){if(_e.lerpVectors(ce.a,ce.b,wt()).lerp(ce.c,1-Math.sqrt(wt())),_e.y<.54)continue;const d0=e0(wt,1).multiplyScalar(k(wt,.78,1.52)+.43*xe.y);d0.r*=1.45,d0.b*=.78;const w0=k(wt,.038,.067)*Ue.smoothstep(_e.y,.53,.613);Ie(l,_e.x,_e.y,_e.z,k(wt,.25,2.7),wt()*6.28,wt()*6.28,w0,d0)}}for(const He of[-1.76,-1.974,-2.21,-2.406]){const Be=_t(He,-.473,.369),De=_t(He-.03,-.527,.908);j(Be.x,Be.y,Be.z,De.x,De.y,De.z,.014,.008);for(let $e=0;$e<5;$e++){const Qe=_t(He+k(Mt,-.114,.106),k(Mt,-.639,-.412),k(Mt,1.102,1.316));j(De.x,De.y,De.z,Qe.x,Qe.y,Qe.z,.006,.002);for(let d0=0;d0<40*G;d0++)_e.lerpVectors(De,Qe,Math.sqrt(Mt())),Ie(f,_e.x,_e.y,_e.z,k(Mt,.18,2.4),d0*2.4,Mt()*6.28,k(Mt,.045,.083),e0(Mt,2).multiplyScalar(k(Mt,.73,1.37)));if($e%2===0)for(let d0=0;d0<5;d0++)_e.lerpVectors(De,Qe,k(Mt,.91,1)),Ie(u,_e.x,_e.y,_e.z,Mt()*3,d0*2.4,Mt()*6.28,k(Mt,.016,.026),new ve(.39,.51,.92))}}}if(it==null||it(),nt){const wt=oe(rt?22652539:25392265),Mt=new Jo(1,3),_t=Mt.getAttribute("position"),Wt=Be=>Math.sign(Be)*Math.pow(Math.abs(Be),.69);for(let Be=0;Be<_t.count;Be++){const De=Wt(_t.getX(Be)),$e=Wt(_t.getY(Be)),Qe=Wt(_t.getZ(Be)),d0=.013*Math.sin(10*Qe+4*De)+.009*Math.cos(9*De-3*Qe),w0=(rt?.248-.094*Qe:.435-.047*Qe)+d0,u0=rt?-.122+Qe*.198:Qe*.368,b0=rt?-.012:.096,[ro,uo]=lt(vo,Y+De*((rt?.327:.389)+d0),Z+u0);_t.setXYZ(Be,ro,b0+(.5+.5*$e)*(w0-b0),uo)}Mt.computeVertexNormals(),g.push(Mt);const Ft=new Ms,Ut=new st,se=new st,ce=new st,xe=new st,_e=new st,He=new O0;for(let Be=0;Be<_t.count;Be+=3){Ft.setFromAttributeAndIndices(_t,Be,Be+1,Be+2).getNormal(Ut);const De=-Ut.x*vo.ax-Ut.z*vo.az,$e=Math.floor(2350*Math.sqrt(G)*Ft.getArea()*Math.max(.12,De,.88*Ut.y)+wt());for(let Qe=0;Qe<$e;Qe++){if(se.lerpVectors(Ft.a,Ft.b,wt()).lerp(Ft.c,1-Math.sqrt(wt())),se.y<(rt?.124:.185))continue;ce.set(0,1,0),Math.abs(Ut.y)>.94&&ce.set(1,0,0),ce.cross(Ut).normalize().applyAxisAngle(Ut,wt()*6.28).addScaledVector(Ut,k(wt,.31,1.03)).normalize(),xe.crossVectors(ce,Ut).normalize().applyAxisAngle(ce,k(wt,-.68,.68)),He.makeBasis(xe,ce,_e.crossVectors(xe,ce));const d0=e0(wt,2).multiplyScalar(k(wt,1.05,1.93)+.55*Math.max(0,Ut.y));d0.r*=1.38,d0.b*=.71;const[,w0]=Pe(vo,se.x,se.z),u0=Math.min(k(wt,.048,.076),.82*(-1.53-w0));l.add(He.scale(_e.set(1.18*u0,u0,u0)).setPosition(se),d0)}}}}if(tt){const W=oe(24632539),R=new Ko(2,2,2,22,8,6).toNonIndexed(),Y=R.getAttribute("position"),Z=new st,H=new st;for(let et=0;et<Y.count;et++){Z.fromBufferAttribute(Y,et),H.copy(Z).clampScalar(-.73,.73),Z.sub(H).setLength(.27).add(H);const{x:pt,y:dt,z:rt}=Z,Q=.36+(1.22-.032*pt+.047*Math.sin(6*pt+1.8*rt)+.026*Math.sin(14*pt-3*rt)-.36)*(.5+.5*dt),ct=Ue.smoothstep(Q,.515,.695),vt=1.172+.202*rt+ct*(.043*rt-.036+.018*Math.sin(9*pt+4*dt)),[ut,it]=lt(p0,-5.55+1.285*pt,vt);Y.setXYZ(et,ut,Q,it)}R.computeVertexNormals(),g.push(R);const J=new Ms,X=new st;for(let et=0;et<Y.count;et+=3){J.setFromAttributeAndIndices(Y,et,et+1,et+2).getNormal(X);const dt=-X.x*p0.cx-X.z*p0.cz<-.6?320:1900,rt=Math.floor(dt*J.getArea()*Math.sqrt(G)+W());for(let nt=0;nt<rt;nt++){if(Z.lerpVectors(J.a,J.b,W()).lerp(J.c,1-Math.sqrt(W())),Z.y<.528)continue;const Q=e0(W,2).multiplyScalar(k(W,.63,1.31)+.26*X.y);Q.b*=.76;const ct=k(W,.042,.074)*Ue.smoothstep(Z.y,.52,.61);Ie(l,Z.x,Z.y,Z.z,k(W,.24,2.58),W()*6.28,W()*6.28,ct,Q)}}const O=oe(28002463),at=oe(24552463);for(const et of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[pt,dt]=lt(p0,et,1.56),[rt,nt]=lt(p0,et+.026,1.48);j(pt,.364,dt,rt,1.018,nt,.016,.009);for(let Q=0;Q<5;Q++){const[ct,vt]=lt(p0,et+k(O,-.145,.114),k(O,1.34,1.56)),ut=k(O,1.23,1.446);j(rt,1.018,nt,ct,ut,vt,.006,.002);for(let it=0;it<Math.round(31*G);it++){const kt=Math.sqrt(at());Ie(f,rt+kt*(ct-rt),1.018+kt*(ut-1.018),nt+kt*(vt-nt),k(at,.2,2.41),it*2.4,at()*6,k(at,.041,.079),e0(at,2))}if(Q===1||Q===4)for(let it=0;it<4;it++)Ie(u,ct,ut,vt,O()*6,it*2.4,O()*6,k(O,.014,.024),new ve(.37,.49,.85))}}}if(bt){const W=oe(24642265),R=oe(25392464),Y=new Ko(2,2,2,30,7,6).toNonIndexed(),Z=Y.getAttribute("position"),H=new st,J=new st,X=Q=>.438+.43*Math.exp(-(((Q+6.07)/.684)**2))+.391*Math.exp(-(((Q+4.61)/.505)**2))+.078*Math.sin(5*Q-1.58);for(let Q=0;Q<Z.count;Q++){H.fromBufferAttribute(Z,Q),J.copy(H).clampScalar(-.62,.62),H.sub(J).setLength(.38).add(J);const{x:ct,y:vt,z:ut}=H,it=-5.635+1.96*ct,kt=X(it)+.041*Math.sin(8*it+3*ut)+.019*Math.cos(13*it-7*ut),At=-.013+(.5+.5*vt)*(kt+.013),jt=-1.363+.294*ut+.048*Math.sin(4*it+vt)+.023*Math.sin(10*it+4*vt)-.04*vt*vt,[qt,Vt]=lt(p0,it,jt);Z.setXYZ(Q,qt,At,Vt)}Y.computeVertexNormals(),g.push(Y);const O=new Ms,at=new st,et=new st,pt=new st,dt=new st,rt=new O0;for(let Q=0;Q<Z.count;Q+=3){O.setFromAttributeAndIndices(Z,Q,Q+1,Q+2).getNormal(at);const ct=at.x*p0.cx+at.z*p0.cz,vt=1730*Math.max(.125,ct,.86*at.y),ut=Math.floor(O.getArea()*vt*Math.sqrt(G)+R());for(let it=0;it<ut;it++){if(H.lerpVectors(O.a,O.b,R()).lerp(O.c,1-Math.sqrt(R())),H.y<.128)continue;et.set(0,1,0),Math.abs(at.y)>.94&&et.set(1,0,0),et.cross(at).normalize().applyAxisAngle(at,R()*6.28).addScaledVector(at,k(R,.29,1.19)).normalize(),pt.crossVectors(et,at).normalize().applyAxisAngle(et,k(R,-.68,.68)),rt.makeBasis(pt,et,dt.crossVectors(pt,et));const kt=k(R,.056,.092),At=e0(R,2).multiplyScalar(k(R,.85,1.57)+.43*at.y);At.b*=.81,l.add(rt.scale(dt.set(1.18*kt,kt,kt)).setPosition(H),At)}}const nt=oe(22652464);for(const Q of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[ct,vt]=lt(p0,Q,-1.402),[ut,it]=lt(p0,Q+.023,-1.264),kt=.67*X(Q);j(ct,-.012,vt,ut,kt,it,.014,.008);for(let At=0;At<5;At++){const jt=Q+k(W,-.17,.16),[qt,Vt]=lt(p0,jt,k(W,-1.325,-1.018)),It=X(jt)+k(W,.02,.168);j(ut,kt,it,qt,It,Vt,.006,.002);for(let gt=0;gt<Math.round(24*G);gt++){const Gt=Math.sqrt(nt());Ie(f,ut+Gt*(qt-ut),kt+Gt*(It-kt),it+Gt*(Vt-it),k(nt,.18,2.24),gt*2.4,nt()*6,k(nt,.046,.085),e0(nt,2).multiplyScalar(k(nt,.91,1.57)))}if(At===1||At===4)for(let gt=0;gt<5;gt++)Ie(u,qt,It,Vt,W()*6,gt*2.4,W()*6,k(W,.014,.025),new ve(.75,k(W,.059,.153),.034))}}}const ht=(W,R=P,Y=!1)=>{const Z=new Ks(W.map(([dt,rt,nt])=>{const[Q,ct]=lt(We,dt,rt);return new st(Q,nt,ct)})),H=Z.getLength(),J=W.length*(Y?6:3),X=Y?32:10,O=new yn(Z,J,1,X),at=O.getAttribute("position"),et=O.getAttribute("normal"),pt=new st;for(let dt=0;dt<=J;dt++){const rt=dt/J;Z.getPointAt(rt,pt);const nt=Z.getUtoTmapping(rt,rt*H)*(W.length-1),Q=Math.min(W.length-2,Math.floor(nt)),ct=Ue.lerp(W[Q][3],W[Q+1][3],nt-Q);for(let vt=0;vt<=X;vt++){const ut=dt*(X+1)+vt,it=2*Math.PI*vt/X,kt=Y?.04*Math.sin(7*it+4*rt+.32*Math.sin(18*rt))+.022*Math.cos(13*it-5*rt)+.013*Math.sin(8*it+61*rt):0,At=ct*(1+.075*Math.sin(6*Math.PI*vt/X+3*rt)+kt);at.setXYZ(ut,pt.x+At*et.getX(ut),pt.y+At*et.getY(ut),pt.z+At*et.getZ(ut))}}if(Y){O.computeVertexNormals();for(let dt=0;dt<=J;dt++){const rt=dt*(X+1);pt.fromBufferAttribute(et,rt).add(new st().fromBufferAttribute(et,rt+X)).normalize();for(const nt of[rt,rt+X])et.setXYZ(nt,pt.x,pt.y,pt.z)}}return R.push(O),Z},zt=[],Lt=W=>ht(W.map(([R,Y,Z,H])=>{const[J,X]=Pe(We,Ht+R,me+Y);return[J,X,Z,H]}),zt);Lt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const Dt=[],Nt=(W,R,Y,Z)=>{const H=new Jo(1,1),J=H.getAttribute("position");for(let X=0;X<J.count;X++){const O=J.getX(X),at=J.getZ(X),et=J.getY(X),pt=Z*(1+.08*Math.sin(5*O+3*at+12*W)+.06*Math.cos(6*at-4*et));J.setXYZ(X,Ht+W+O*pt,Y+et*pt*1.25,me+R+at*pt)}Dt.push(H),g.push(H)};Nt(.013,.014,1.83,.175);const Ot=oe(23422540);for(let W=0;W<7;W++){const R=W*2.4,Y=Math.sin(R),Z=Math.cos(R);W<3&&Lt([[0,.006,.228,.028],[Y*.075,Z*.075,.119,.026],[Y*.125,Z*.125,.067,.009]]);const H=k(Ot,1.42,1.68);Lt([[.014,.01,1.01+W*.018,.033],[Y*.148,Z*.148,1.18+W*.024,.021],[Y*.32,Z*.32,H,.008]]),Nt(Y*.302,Z*.302,H+.106,.127+.01*Math.cos(3*R))}const Jt=new Jo(1,5).getAttribute("position");for(let W=0;W<Jt.count;W++){const R=Jt.getX(W),Y=Jt.getY(W),Z=Jt.getZ(W),H=.475+.024*Math.sin(10*R+4*Z)+.017*Math.cos(13*Z-7*Y)+.03*Y;Jt.setXYZ(W,Ht+R*H,1.71+Y*H*.91,me+Z*H)}const de=new Ms,te=new st,le=new st,pe=Math.min(1,Math.sqrt(.5/G)),Ve=new st,we=new st;for(let W=0;W<Math.round(650*G);W++){const R=3*Math.floor(Ot()*Jt.count/3);Ve.fromBufferAttribute(Jt,R).lerp(we.fromBufferAttribute(Jt,R+1),Ot()),Ve.lerp(we.fromBufferAttribute(Jt,R+2),1-Math.sqrt(Ot()));const Y=Math.atan2(Ve.x-Ht,Ve.z-me),Z=Math.acos(Ue.clamp((Ve.y-1.71)/.48,-1,1)),H=Ve.clone().add(new st(Ve.x-Ht,Ve.y-1.71,Ve.z-me).normalize().multiplyScalar(k(Ot,.044,.103)));let J=1/0;for(const X of Dt){const O=X.getAttribute("position");for(let at=0;at<O.count;at+=3){de.setFromAttributeAndIndices(O,at,at+1,at+2).closestPointToPoint(H,te);const et=te.distanceToSquared(H);et<J&&(J=et,le.copy(te))}}H.sub(le).clampLength(0,.142).add(le),j(le.x,le.y,le.z,H.x,H.y,H.z,.0035,.0016,zt);for(let X=0;X<4;X++){we.lerpVectors(le,H,(X+1)/4);const O=e0(Ot,2).multiplyScalar(k(Ot,.61,1.44));O.r*=1.38,Ie(f,we.x,we.y,we.z,Z*.4+k(Ot,-1.02,1.02),Y+k(Ot,-1.1,1.1),Ot()*6.28,k(Ot,.056,.091)*pe,O)}}const ee=oe(268623);for(const[W,R,Y,Z]of[[23.94,1.095,.33,.155],[24.11,1.16,.4,.186],[24.34,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[H,J]=lt(ye,W,R);j(H,0,J,H,Y,J,.018,.008,P),q(H,Y,J,Z,155,1,l,.071,void 0,ee)}const Le=oe(268625);for(let W=0;W<12;W++){const[R,Y]=lt(ye,24.83+.2*W,k(Le,-1.24,-1.19));for(let Z=0;Z<24;Z++){const H=2.4*Z+W,J=k(Le,-2.39,-1.68),X=Math.sin(H)*ye.cx+Math.cos(H)*ye.cz,O=k(Le,.39,.53)*(1-.29*Math.max(0,X)),at=new ve(.24,.31,.088).multiplyScalar(k(Le,.65,1.36));Ie(ft,R,.01,Y,J,H,k(Le,-.2,.2),O,at)}}const Ye=oe(2538);for(let W=0;W<22;W++){const R=2.45-W*.228,[Y,Z]=lt(We,-2.49+.01*R,R),H=k(Ye,.275,.33);j(Y,0,Z,Y,H,Z,.022,.012,P);const J=l.mats.length;q(Y,H,Z,.166,91,1,l,.061,void 0,Ye);for(let at=J;at<l.mats.length;at++){const et=l.mats[at].elements,dt=Ue.smoothstep(et[13]+et[5]-H,.012,.14)*(.74+.26*Math.sin(21*(et[12]-Y)+1.9*W)),rt=l.cols[at];rt.r+=.115*dt,rt.g+=.064*dt,rt.b+=.009*dt}const[X,O]=lt(We,-3.18+.01*R,R);j(X,0,O,X,.145,O,.014,.007,P),q(X,k(Ye,.135,.235),O,.17,48,1,f,.081,void 0,Ye)}const Ke=oe(22032),[v0,Qt]=lt(We,-2.96,.36);for(let W=0;W<8;W++){const R=k(Ke,-3.05,-2.82),Y=.045+W*.084,[Z,H]=lt(We,R,Y),J=k(Ke,.68,.85)-.28*Math.abs(Y-.38);j(v0,0,Qt,Z,J,H,.017,.006,P);for(let X=0;X<3;X++){const O=.33+X*.23,[at,et]=lt(We,R+k(Ke,-.055,.078),Y+k(Ke,-.045,.045)),pt=J*O+.105;j(v0+(Z-v0)*O,J*O,Qt+(H-Qt)*O,at,pt,et,.006,.002,P),q(at,pt,et,k(Ke,.112,.156),52,X===2?2:1,f,.084,void 0,Ye)}}{((Z,H,J,X,O)=>{for(let at=0;at<O*G;at++){const et=z()*H,dt=(z()<.5?-1:1)*(J-.03-Math.pow(z(),3)*.4),rt=Z.ox+Z.ax*et+Z.cx*dt,nt=Z.oz+Z.az*et+Z.cz*dt;z()<.62?Ie(b,rt,X+.006,nt,-Math.PI/2+k(z,-.45,.45),z()*6.3,k(z,-.3,.3),k(z,.04,.065),Zo(z).multiplyScalar(k(z,.85,1.25))):Ie(M,rt,X+.012,nt,-Math.PI/2+k(z,-.6,.6),z()*6.3,k(z,-.6,.6),k(z,.07,.11),new ve(k(z,.42,.58),k(z,.28,.38),k(z,.1,.16)))}})(ho,ns,W0,y0,64);const R=oe(60613);((Z,H,J,X,O,at)=>{for(let et=0;et<at;et++){const pt=k(R,H,J),rt=(et%2===0?-1:1)*(X-k(R,.28,.8)),nt=Math.round(k(R,7,15));for(let Q=0;Q<nt;Q++){const ct=Math.pow(R(),.7)*k(R,.16,.32),vt=R()*Math.PI*2,ut=pt+Math.cos(vt)*ct*1.6,it=Math.max(-X+.22,Math.min(X-.22,rt+Math.sin(vt)*ct)),kt=Z.ox+Z.ax*ut+Z.cx*it,At=Z.oz+Z.az*ut+Z.cz*it;if(R()<.72)Ie(b,kt,O+.006+Q*4e-4,At,-Math.PI/2+k(R,-.3,.3),R()*6.3,k(R,-.25,.25),k(R,.075,.11),Zo(R).multiplyScalar(k(R,1,1.3)));else{const qt=R()<.5?new ve(k(R,.5,.62),k(R,.33,.42),k(R,.1,.15)):new ve(k(R,.32,.42),k(R,.2,.26),k(R,.08,.12));Ie(M,kt,O+.02,At,-Math.PI/2+k(R,-.7,.7),R()*6.3,k(R,-.9,.9),k(R,.11,.16),qt)}}}})(ho,1,ns-.3,W0,y0,3)}const ge=[];for(const W of o.climbers){const R=W.q[0]-W.p[0],Y=W.q[1]-W.p[1],Z=Math.hypot(R,Y);if(Z<1)continue;const H=R/Z,J=Y/Z,[X,O]=xs(...W.p),at=X>29&&X<29.6&&O<-1.7&&O>-2.1,et=W.p[0]===-184.28&&W.p[1]===9.32&&W.q[0]===-187.71&&W.q[1]===11.38;if(W.shadeHost){const it=po.climbers.find(_t=>_t.id==="np-bougainvillea-3"),[kt,At]=it.at,jt=(_t,Wt,Ft)=>new st(kt+H*_t+W.n[0]*Ft,Wt,At+J*_t+W.n[1]*Ft),qt=(_t,Wt,Ft)=>j(_t.x,_t.y,_t.z,Wt.x,Wt.y,Wt.z,Ft,.8*Ft),Vt=oe(42205),It=oe(42204);let gt=jt(0,Yn-.05,.08);const Gt=jt(-.04,1.04,.41);qt(gt,Gt,.039),gt=Gt;const wt=it.from,Mt=19;for(let _t=0;_t<=Mt;_t++){const Wt=_t/Mt,Ft=wt+Wt*(it.height-wt-.19),Ut=jt(.102*Math.sin(9*Wt),Ft,.425+.028*Math.sin(19*Wt));qt(gt,Ut,.037-.027*Wt),gt=Ut;for(const se of[-1,1]){const ce=Ue.smoothstep(Ft,3.69,4.15),xe=se<0?.52:.58,_e=Ue.lerp(xe,it.spread*.5-.11,ce),He=k(Vt,-.12,.18),Be=jt(se*k(Vt,.04,_e*.57),Ft+He,.49);qt(Ut,Be,.012);const De=Ft>3.7?.63:.23;for(let $e=0;$e<7;$e++){const Qe=Math.min(.14+ce*.15,it.height-Ft-.03),d0=jt(se*k(Vt,.02,_e),Ft+k(Vt,-.21,Qe),k(Vt,.49,.8));qt(Be,d0,.005);const w0=Vt()<De;for(let u0=0;u0<Math.ceil(14*G);u0++){const b0=u0%4===0?Ut.clone().lerp(Be,It()):Be.clone().lerp(d0,It());Ie(f,b0.x,b0.y,b0.z,It()*6,u0*2.4,It()*6,k(It,.082,.152),e0(It,1)),w0&&u0%2===0&&(b0.lerp(d0,k(It,.72,.97)),Ie(p,b0.x,b0.y,b0.z,It()*6,u0*2.4,It()*6,k(It,.041,.069),Zo(It)))}}}}}const pt=W.shadeHost||et||X>8&&X<26.1&&Math.abs(O)<2.3||at||W.hidden||H2(W.p,W.q)||Gh(W.p,W.q)==="traced"?ie():void 0,[dt,rt]=Pe(We,...W.p),nt=Math.hypot(dt+3.384,rt-2.459)<.05&&Math.abs(Z-17.1)<.05&&Math.abs(W.top-1.95)<.01,[Q,ct]=Pe(vo,...W.p),vt=Math.abs(Q-1.205)<.02&&Math.abs(ct+1.261)<.02,ut=Math.max(1,Math.floor(Z/3.2));for(let it=0;it<ut;it++){if(a()>.8&&W.base===void 0)continue;const kt=(it+.5)*(Z/ut)+(W.base===void 0?k(a,-.6,.6):0),At=W.base===void 0?k(a,1.4,2.6):Z,jt=W.p[0]+H*(W.stemAt??kt)+W.n[0]*.12,qt=W.p[1]+J*(W.stemAt??kt)+W.n[1]*.12;if(n(jt,qt,.05))continue;const Vt=nt&&it===0?ie():void 0,It=0;j(jt-W.n[0]*.06,It,qt-W.n[1]*.06,jt-W.n[0]*.04,W.top*.7,qt-W.n[1]*.04,.045,.028);for(let Gt=0;Gt<2;Gt++){const wt=k(a,-.5,.5);a(),j(jt-W.n[0]*.04,W.top*.45,qt-W.n[1]*.04,jt+H*wt-W.n[0]*.03,W.top-k(a,.3,.6),qt+J*wt-W.n[1]*.03,.018,.01)}const gt=Math.round(At*62*G);for(let Gt=0;Gt<gt;Gt++){const wt=k(a,-.5,.5)*At,Mt=Math.pow(a(),.7),_t=W.top+.2-Mt*(W.base===void 0?Math.min(2.4,W.top*.85):W.top-W.base)*(.55+.45*Math.cos(wt*1.4));if(_t<.25)continue;const Wt=.08+k(a,0,.3)*(1-Mt*.6)+(_t>W.top-.25?k(a,-.35,.05):0),Ft=k(a,.14,.26),Ut=a(),se=Math.round(k(a,14,26)),ce=Zo(a);Ut<.25&&ce.setRGB(k(a,.42,.55),k(a,.01,.03),k(a,.08,.14));for(let xe=0;xe<se+14;xe++){const _e=k(a,-1,1)*Ft,He=k(a,-1,.6)*Ft,Be=k(a,-.4,1)*Ft,De=W.p[0]+H*(kt+wt+_e)+W.n[0]*(Wt+Be),$e=_t+He,Qe=W.p[1]+J*(kt+wt+_e)+W.n[1]*(Wt+Be);if($e<.15||n(De,Qe,-.05)&&$e<2)continue;const d0=vt&&Pe(vo,De,Qe)[0]<1.99?ds([f.mats,f.cols,p.mats,p.cols]):void 0;if(xe<se){const w0=ce.clone().multiplyScalar(k(a,.8,1.15));Ie(p,De,$e,Qe,a()*6,a()*6,a()*6,k(a,.045,.07),w0)}else Ie(f,De,$e,Qe,a()*6,a()*6,a()*6,k(a,.08,.12),e0(a,1));d0==null||d0()}}for(const Gt of[1.2,2,2.8]){if(W.base!==void 0||Gt>W.top-.15||Gt<It+.3)continue;const wt=W.p[0]+H*kt+W.n[0]*.035,Mt=W.p[1]+J*kt+W.n[1]*.035,[_t,Wt]=Pe(ye,wt,Mt),Ft=Math.abs(H*ye.ax+J*ye.az)*(At/2+.2);Wt>1.5&&Wt<2.6&&_t+Ft>26.8&&_t-Ft<31.1||v.obox(wt,Mt,H,J,At+.4,.008,Gt-.004,Gt+.004)}Vt==null||Vt(),I.push({x:jt,z:qt,kind:"cicada"})}if(nt){const it=oe(2203),kt=oe(22033),At=(jt,qt,Vt=!1)=>{const It=ht(jt.map(([gt,Gt],wt)=>{const[Mt,_t]=Pe(We,W.p[0]+H*gt+W.n[0]*.094,W.p[1]+J*gt+W.n[1]*.094);return[Mt,_t,Gt,qt*.77**wt]}));for(let gt=1;gt<jt.length;gt++)if(!(jt[gt][1]<.9))for(let Gt=0;Gt<4;Gt++){const wt=It.getPoint((gt-1+(Gt+.85)/4)/(jt.length-1)),Mt=(Gt%2?-1:1)*k(kt,.065,.19),_t=k(kt,.032,.125),Wt=wt.clone().add(new st(H*Mt+W.n[0]*_t,k(kt,-.14,.09),J*Mt+W.n[1]*_t));j(wt.x,wt.y,wt.z,Wt.x,Wt.y,Wt.z,.004,.0015,P);for(let Ft=0;Ft<Math.round(17*G);Ft++){const{x:Ut,y:se,z:ce}=wt.clone().lerp(Wt,it());Vt&&Ft%5===0&&Ie(p,Ut,se,ce,it()*6,it()*6,it()*6,.063,Zo(it)),Ie(f,Ut,se,ce,k(it,.2,2.9),it()*6.28,it()*6.28,k(it,.082,.153),e0(it,1).multiplyScalar(k(it,.4,.95)))}}};At([[1.33,0],[1.26,.54],[1.46,.96],[1.23,1.25],[1.05,1.73],[.65,1.91]],.047),At([[1.46,.96],[1.79,1.05],[2.02,1.52],[1.91,1.88]],.024),At([[1.26,.54],[.93,.85],[.89,1.31],[.52,1.64]],.022),At([[.65,1.91],[.41,1.88],[.18,1.75],[.16,1.46]],.014,!0),At([[1.05,1.73],[.98,1.87],[1.28,1.92],[1.43,1.72]],.014),At([[2.02,1.52],[2.24,1.56],[2.42,1.86]],.012),At([[3.32,0],[3.23,.57],[3.59,.81],[3.23,1.21],[3.29,1.79]],.036),At([[3.23,1.21],[2.97,1.15],[2.79,1.63],[2.48,1.87]],.019),At([[1.91,1.88],[1.65,1.79],[1.56,1.51]],.013),At([[2.79,1.63],[3.07,1.78],[3.33,1.94],[3.49,1.66]],.016),At([[3.59,.81],[3.72,1.12],[3.58,1.41],[3.61,1.72]],.018)}if(pt==null||pt(),et)for(const it of[1,-1]){const kt=it<0,At=kt?"np-bougainvillea-1":"np-bougainvillea-2",jt=po.climbers.find(Wt=>Wt.id===At),[qt,Vt]=jt.at,It=oe(hn(At)),gt=oe(hn(At+"-leaves")),Gt=(Wt,Ft,Ut)=>new st(qt+H*it*Wt+W.n[0]*Ut,Ft,Vt+J*it*Wt+W.n[1]*Ut),wt=(Wt,Ft,Ut)=>j(Wt.x,Wt.y,Wt.z,Ft.x,Ft.y,Ft.z,Ut,.78*Ut);let Mt=Gt(0,So-.04,.108);const _t=22;for(let Wt=0;Wt<_t;Wt++){const Ft=.58+(jt.height-.72)*Wt/(_t-1);if(Ft<So+.32)continue;const Ut=Ft>2.67&&Ft<3.98,se=Ut?(kt?.024:-.114)+.018*Math.sin(Wt*1.44):.095+.05*Math.sin(Wt*.81),ce=Gt(se,Ft,.12+.02*Math.cos(Wt));if(wt(Mt,ce,.038-.025*Wt/_t),Mt=ce,Ut){ge.push({joint:ce,side:it,node:Gt});continue}const xe=Ft>3.98,_e=xe?kt?.98:.85:.52,He=Gt(k(It,.08,_e*.67),Ft+.05,xe?.35:.28);wt(ce,He,.011);const Be=Ft>(kt?3.9:3.1)||Ft>1.7&&It()<.19;for(let De=0;De<(xe?28:14);De++){const $e=Gt(k(It,.03,_e),Ft+k(It,-.17,xe?.23:.14),xe?k(It,.46,.82):k(It,.32,.67));wt(He,$e,.004);for(let Qe=0;Qe<Math.ceil(10*G);Qe++){const d0=He.clone().lerp($e,gt());if(Ie(f,d0.x,d0.y,d0.z,gt()*6,gt()*6,gt()*6,k(gt,.075,.124),e0(gt,1)),Be&&Qe%2===0){const w0=He.clone().lerp($e,k(gt,.72,1));Ie(p,w0.x,w0.y,w0.z,gt()*6,gt()*6,gt()*6,k(gt,.044,.061),Zo(gt))}}}}}}const be=(W,R,Y,Z,H)=>{const J=W===-168.46&&R===11.7&&!Yr(W,R);if(!J&&n(W,R,.3))return;const X=oe(Math.round(W*1009+R*1709)),O=oe(Math.round(R*1777+W*379)),at=new st(W+k(X,-.14,.14),Y*.49,R+k(X,-.14,.14)),et=W===-193.2&&R===20.6?So-.04:J?-.02:0;j(W,et,R,at.x,at.y,at.z,.16,.11);const pt=H?6:5;for(let dt=0;dt<=pt;dt++){const rt=dt*2*Math.PI/pt+k(X,-.25,.25),nt=dt===pt?0:Z*k(X,.36,.52),Q=new st(W+Math.cos(rt)*nt,Y*(dt===pt?.87:k(X,.65,.78)),R+Math.sin(rt)*nt);J&&(Q.y=4.56+.42*(Q.y-4.56)),j(at.x,at.y,at.z,Q.x,Q.y,Q.z,.084,.043);for(let ct=0;ct<6;ct++){const vt=rt+ct*2.4,ut=Z*k(X,.11,.27),it=Q.clone().add(new st(ut*Math.cos(vt),Z*k(X,-.025,.21),ut*Math.sin(vt)));j(Q.x,Q.y,Q.z,it.x,it.y,it.z,.034,.012);const kt=Z*k(X,.14,.21);D(it.x,it.y,it.z,kt*(J?.68:.82),J?.71:.84);for(let At=0;At<18;At++){const jt=At*2.4+vt,qt=(At+.5)/9-1,Vt=Math.sqrt(1-qt*qt),It=new st(Math.cos(jt)*Vt,qt*.84,Math.sin(jt)*Vt).multiplyScalar(kt),gt=it.clone().addScaledVector(It,.53),Gt=it.clone().add(It);J&&(Gt.y-=.19*Vt*Vt),j(it.x,it.y,it.z,Gt.x,Gt.y,Gt.z,.011,.004);for(let wt=0;wt<Math.ceil(6+6*G);wt++){const Mt=Gt.clone().lerp(gt,O()*.42);Ie(f,Mt.x,Mt.y,Mt.z,k(O,.55,2.25),Math.PI/2-jt+k(O,-1.35,1.35),k(O,-.75,.75),k(O,.1,.18),J?e0(O,2).multiplyScalar(1.28):e0(O,ct%3===0?2:0))}}}}T.push({x:W,z:R,r:.3}),I.push({x:W,z:R,kind:"cicada"})},je=(W,R,Y,Z,H)=>{const J=oe(Math.round(W*1009+R*1709)),X=oe(Math.round(R*1777+W*379)),O=(nt,Q,ct,vt)=>j(nt.x,nt.y,nt.z,Q.x,Q.y,Q.z,ct,vt,P),at=new st(W,0,R),et=new st(W+H[0],Y*.4,R+H[1]),pt=at.clone().lerp(et,.5).add(new st(-H[0]*.12,0,-H[1]*.12));O(at,pt,.17,.145),O(pt,et,.145,.125);const dt=(nt,Q,ct,vt,ut)=>{const it=e0(X,ut?0:2).multiplyScalar(1.4);Ie(w,nt.x,nt.y,nt.z,ct,Q,k(X,-.45,.45),vt*k(X,.85,1.25),it)},rt=7;for(let nt=0;nt<rt;nt++){const Q=nt===rt-1,ct=nt*2*Math.PI/(rt-1)+k(J,-.25,.25),vt=(kt,At,jt=ct)=>new st(et.x+Math.cos(jt)*kt*Z,At*Y,et.z+Math.sin(jt)*kt*Z),ut=vt(Q?.05:.2,k(J,.56,.61)),it=vt(Q?.1:k(J,.42,.5),k(J,.72,.8));O(et,ut,.082,.056),O(ut,it,.056,.032);for(let kt=0;kt<7;kt++){const At=ct+(Q?kt*.9:(kt-3)*.23)+k(J,-.1,.1),jt=Q?k(J,.12,.4):kt%2?k(J,.52,.72):k(J,.74,.93),qt=vt(jt,.97-.4*jt*jt+k(J,-.07,.06),At),Vt=ut.clone().lerp(it,k(J,.45,1)),It=Vt.clone().lerp(qt,.55).add(new st(0,.05*Y,0));O(Vt,It,.024,.015),O(It,qt,.015,.006);const gt=Math.ceil(10+8*G);for(let Gt=0;Gt<gt;Gt++){const wt=Math.sqrt((Gt+.5)/gt),Mt=wt<.5?Vt.clone().lerp(It,wt*2):It.clone().lerp(qt,wt*2-1);dt(Mt,-Math.PI/2-At+k(X,-1.5,1.5)*(1.25-.6*wt),k(X,-.55,.3)-.4*wt,1.55,Gt%3===0)}}}T.push({x:W,z:R,r:.3}),I.push({x:W,z:R,kind:"cicada"})},Ge=(W,R,Y)=>{const Z=W+k(a,-.4,.4),H=R+k(a,-.4,.4);j(W,0,R,Z,Y,H,.26,.2,A),j(Z,Y-.6,H,Z,Y+.15,H,.3,.34,A);const J=26;for(let X=0;X<J;X++){const O=X%3===0,at=O?k(a,.35,.75):k(a,-.45,.1),et=X*2.399+a()*.25;Ie(c,Z,Y+(O?.12:0),H,at,et,k(a,-.15,.15),(O?.75:1)*k(a,.9,1.15),e0(a,2))}T.push({x:W,z:R,r:.35})},Ae=(W,R,Y)=>{j(W,0,R,W,Y*.3,R,.12,.1);const Z=new Wo(.06,.5,Y-.7,10,6),H=Z.getAttribute("position");for(let X=0;X<H.count;X++){const O=H.getY(X)/(Y-.7)+.5,at=Math.sin(Math.min(1,(1-O)*1.25)*Math.PI*.5)*.5+.04,et=Math.atan2(H.getZ(X),H.getX(X)),pt=at*(.9+.15*Math.sin(et*5+O*9));H.setXYZ(X,Math.cos(et)*pt,H.getY(X),Math.sin(et)*pt)}Z.computeVertexNormals(),Z.translate(W,.7+(Y-.7)/2,R),g.push(Z);const J=Math.round(1700*G);for(let X=0;X<J;X++){const O=a(),at=.6+O*(Y-.6),et=.55*Math.sin(Math.min(1,(1-O)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,pt=a()*Math.PI*2;Ie(l,W+Math.cos(pt)*et,at,R+Math.sin(pt)*et,k(a,-1.2,0),pt+Math.PI/2,k(a,-.5,.5),k(a,.13,.18),e0(a,1))}},[Ee,mt]=lt(We,-2.93,-.24);if(!n(Ee,mt,.3)){const W=oe(22031);ht([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]],P,!0),ht([[-2.91,-.14,1.98,.086],[-2.88,-.44,2.16,.076],[-2.86,-.88,2.24,.061],[-2.89,-1.12,2.39,.038],[-2.82,-1.29,2.74,.012]],P,!0),ht([[-2.93,-.11,2.12,.074],[-2.8,-.17,2.35,.056],[-2.67,-.29,2.52,.039],[-2.62,-.34,2.77,.014]]),ht([[-2.92,-.06,2.24,.059],[-2.99,.03,2.44,.048],[-3.01,.24,2.63,.026],[-2.99,.34,2.84,.011]]),ht([[-2.88,-.44,2.16,.045],[-2.76,-.55,2.29,.038],[-2.66,-.71,2.51,.021],[-2.63,-.75,2.75,.009]]);for(const[Y,Z,H,J]of[[-2.85,-.16,1.41,.032],[-2.82,-.16,1.94,.044],[-2.83,-.44,2.18,.064],[-2.82,-.89,2.24,.073]]){const[X,O]=lt(We,Y,Z);P.push(new Ln(J,9,6).scale(1,.81,1).translate(X,H,O))}const R=oe(22034);for(const Y of[-1,1]){const Z=Y<0?-.88:.36,H=Y<0?2.24:2.56;for(let J=0;J<5;J++){const X=k(W,-3.05,-2.42),O=Y*(.32+J*.29),at=k(W,2.71,3.16),et=ht([[-2.86,Z,H,.033],[(X-2.86)/2,Z*.45+O*.55,H+(at-H)*.37,.021],[X,O,at,.008]]),[pt,dt]=lt(We,X,O);q(pt,at,dt,k(W,.26,.41),162,1,f,.155,void 0,R);const rt=et.getPoint(.64),[nt,Q]=lt(We,X+.115,O+Y*.09),ct=Math.max(2.45,at-.28);j(rt.x,rt.y,rt.z,nt,ct,Q,.014,.003,P),q(nt,ct,Q,k(W,.124,.195),59,1,f,.14,void 0,R)}}}be(-149.3,37,4.6,2.6,!0),be(-147.2,42.8,4.2,2.4,!0),be(-168.46,11.7,6,3.4,!1),be(-163,15.9,5.2,3,!1);{const Y=25*Math.PI/180,Z=(X,O,at)=>new st(-175.35+X*Math.cos(Y)+at*Math.sin(Y),Yn+O,7-X*Math.sin(Y)+at*Math.cos(Y)),H=(X,O=!1)=>{const at=X.map(([jt,qt,Vt])=>Z(jt,qt,Vt)),et=at.length-1,pt=24,dt=[],rt=[],nt=new st,Q=new st(0,1,0),ct=(jt,qt,Vt,It,gt=!1)=>{const Gt=new st(1,0,0).cross(qt).normalize(),wt=qt.clone().cross(Gt),Mt=dt.length;for(let _t=0;_t<pt;_t++){const Wt=2*Math.PI*_t/pt,Ft=Wt+.24*It+.09*Math.sin(3*It);nt.copy(wt).multiplyScalar(Math.cos(Wt)).addScaledVector(Gt,Math.sin(Wt));const Ut=Math.pow(.5+.5*Math.cos(7*Ft+Math.sin(3*Wt)),4),se=Math.hypot(2.65*Math.sin(.5*(Wt-1.25-.42*Math.sin(It))),4.3*(It-et*.62)),ce=.16*(1-Ue.smoothstep(se,.05,.59)),xe=.037*Math.sin(3*Ft)+.023*Math.sin(5*Ft+.8),_e=O?(1-Ue.smoothstep(It,.12,.97))*(.14+.105*Math.cos(5*Ft)):0,He=O?0:Ue.smoothstep(It,et-.95,et-.1)*(1-Ue.smoothstep(It,et+.22,et+.75))*(.36+.115*Math.sin(4*Wt+at[et].x)+.08*Math.cos(7*Ft))*Math.max(0,1+Math.min(0,nt.z)*3),Be=Vt*((gt?1:.935+xe-.128*Ut-ce)+_e+He);if(dt.push(jt.clone().addScaledVector(nt,Be)),!Mt)continue;const De=Mt+_t,$e=Mt+(_t+1)%pt;rt.push(De-pt,De,$e,De-pt,$e,$e-pt)}};for(let jt=0;jt<=et*6;jt++){const qt=jt/6,Vt=Math.min(et-1,Math.floor(qt)),It=at[Vt].clone().lerp(at[Vt+1],qt-Vt),gt=at[Vt+1].clone().sub(at[Vt]).normalize();jt===et*6?gt.copy(Q):Vt>0&&jt%6===0&&gt.add(at[Vt].clone().sub(at[Vt-1]).normalize()).normalize();const Gt=Ue.lerp(X[Vt][3],X[Vt+1][3],qt-Vt);ct(It,gt,Gt,qt)}const vt=at[et],ut=X[et][3],it=(jt,qt)=>ct(vt.clone().addScaledVector(Q,jt*ut),Q,qt*ut,et+jt,!0);O?(it(.45,.835),it(.86,.49)):(it(.38,.9),it(.7,.71),it(.77,.59),it(.69,.49));const kt=new xo().setFromPoints(dt);kt.setIndex(rt),kt.computeVertexNormals(),y.push(kt);const At=(jt,qt)=>{const Vt=new xo().setFromPoints(jt),It=[];for(let gt=1;gt<pt-1;gt++)It.push(0,qt?gt:gt+1,qt?gt+1:gt);return Vt.setIndex(It),Vt.computeVertexNormals(),Vt};if(y.push(At(dt.slice(0,pt),!0)),(O?y:zt).push(At(dt.slice(-pt),!1)),!O&&ut>.12){const jt=vt.x<-175.35,qt=new st(jt?-.62:.37,jt?.04:.21,1).normalize(),Vt=vt.clone().lerp(at[et-1],jt?.28:.13),It=Vt.clone().addScaledVector(qt,1.59*ut),gt=It.clone().addScaledVector(qt,.13*ut);j(Vt.x,Vt.y,Vt.z,It.x,It.y,It.z,.86*ut,.61*ut),j(It.x,It.y,It.z,gt.x,gt.y,gt.z,.61*ut,.44*ut);const Gt=new Ml(.53*ut,14);Gt.applyQuaternion(new As().setFromUnitVectors(new st(0,0,1),qt));const wt=It.clone().addScaledVector(qt,.09*ut);zt.push(Gt.translate(wt.x,wt.y,wt.z))}};H([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),H([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),H([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),H([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),H([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const J=oe(122205);for(const[X,O,at,et]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const pt=Z(X,O,at);for(let dt=0;dt<16;dt++){const rt=dt*2.4;Ie(f,pt.x+et*.68*Math.cos(rt),pt.y+et*.68,pt.z+et*.68*Math.sin(rt),k(J,.2,1.4),rt,0,k(J,.07,.14),e0(J,2))}}T.push({x:-175.35,z:7,r:.3}),I.push({x:-175.35,z:7,kind:"cicada"})}be(-158.37,62.56,4,2.2,!0),be(-139,47,5,3,!1),be(-166.5,79.7,4.2,2.4,!0);const Ct=ie();Ge(-188.4,75.6,9),Ct();for(const[W,R,Y]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171,92,10.5],[-152,90,12]])Ge(W,R,Y);const Kt=ie();Ge(-190,12,10),Ae(-187.5,22,9),Ae(-187,18,8.5),Kt(),be(-193.2,20.6,5.7,3.6,!1);for(const[W,R,Y]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Ae(W,R,Y);const he=(W,R,Y)=>{for(let H=0;H<34;H++){const J=H/34,X=.15+J*1.15,O=new ve(k(a,.1,.14),k(a,.2,.25),k(a,.15,.19));Ie(d,W,.04,R,-X,H*2.399+a()*.2,0,Y*(1.05-J*.45)*k(a,.9,1.1),O)}T.push({x:W,z:R,r:.35*Y+.2})},qe=new xo;{const W=[],R=[],Y=[],Z=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],H=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const J of[-1,1]){let X=-1;for(let O=0;O<Z.length;O++){const at=Z[O],et=J<0?O===4||O===8:O===6||O===9;for(const pt of et?[-1,1]:[0]){const dt=W.length/3;for(const rt of[0,.48,1]){const nt=J*rt,Q=nt*H[O],ct=at*(1-at),vt=at+ct*rt*.18+pt*rt*rt*.014,ut=.39*at*at*at+ct*(.23*rt*rt+.07*nt*Math.sin(19*at))+.014*pt*rt*rt+.007*(1-rt)*at;W.push(Q,vt,ut),R.push(2.5+.5*nt,at)}if(X>=0&&pt!==1)for(let rt=0;rt<2;rt++){const nt=X+rt,Q=dt+rt;J>0?Y.push(nt,nt+1,Q,Q,nt+1,Q+1):Y.push(nt,Q,nt+1,Q,Q+1,nt+1)}X=dt}}}qe.setAttribute("position",new I0(W,3)),qe.setAttribute("uv",new I0(R,2)),qe.setIndex(Y),qe.computeVertexNormals(),qe.computeBoundingSphere(),qe.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const h0=new J0(qe,t.leaves),g0=[],Xe=(W,R,Y=1,Z=!1)=>{Z&&g0.push([W,R]);for(let H=0;H<12;H++){const J=a()*6.3,X=k(a,.1,.6);if(Z){const O=k(a,-.3,.3),at=k(a,.5,.75)*Y,et=e0(a,0),pt=H/11,dt=.29*X+.42*pt,rt=(.73-.45*pt+.19*O)*Y*(W===-178.87?1:.77),nt=Math.sin(dt)*rt,Q=W+Math.sin(J)*nt,ct=Math.cos(dt)*rt,vt=R+Math.cos(J)*nt;if(j(W,0,R,Q,ct,vt,.012*Y,.005*Y),Ie(d,W,.01,R,dt+.11,J,0,rt*.75,et.clone().lerp(new ve(.18,.13,.045),pt).multiplyScalar(.68)),H===7||H===10)continue;ls.set(dt+.65*pt*pt,J+1.5*O,O,"YXZ"),co.set(.49+.16*pt,.69-.33*pt,.19+.58*pt).multiplyScalar(at);const ut=new ve(.37,.43,.23).lerp(new ve(.51,.45,.16),pt);h0.add(ao.compose(Eo.set(Q,ct,vt),is.setFromEuler(ls),co),et.lerp(ut,.81).multiplyScalar(.87+O));continue}j(W,0,R,W+Math.sin(J)*Math.sin(X)*.5*Y,Math.cos(X)*.5*Y,R+Math.cos(J)*Math.sin(X)*.5*Y,.012*Y,.01*Y),Ie(d,W+Math.sin(J)*Math.sin(X)*.5*Y,Math.cos(X)*.5*Y,R+Math.cos(J)*Math.sin(X)*.5*Y,-X-.2,J,k(a,-.3,.3),k(a,.5,.75)*Y,e0(a,0))}for(let H=0;H<4;H++){const J=W+k(a,-.25,.25),X=k(a,.85,1.1)*Y,O=R+k(a,-.25,.25);j(W,0,R,J,X,O,.009*Y,.005*Y),Ie(u,J,X,O,0,a()*6,1.4,.06,new ve(.8,.28,.03))}T.push({x:W,z:R,r:.4})},Ze=ie();Ge(-169.9,11.6,5.4),Ze();const Me=ie();Ge(-169.7,28.4,4.3),Me(),Xe(-178.87,26.5,2.4,!0),Xe(-178.15,26.19,2.1,!0);const t0=ie();Xe(-172.2,28.4),t0(),he(-178,28.1,.75);const f0=ie();he(-183.1,12.5,.9),f0(),he(-169.4,12.2,.7);const s0=(W,R,Y,Z,H,J,X=0,O=0)=>{const at=Math.hypot(Y-W,Z-R),et=(Y-W)/at,pt=(Z-R)/at,dt=new Ko(at-X,H-.08,J-.1);if(O>0){const nt=dt.getAttribute("position");for(let Q=0;Q<nt.count;Q++)nt.getX(Q)<0&&nt.setX(Q,nt.getX(Q)+O)}dt.rotateY(-Math.atan2(pt,et)),dt.translate((W+Y-X*et)/2,(H-.08)/2,(R+Z-X*pt)/2),g.push(dt);const rt=Math.round(at*J*260*G);for(let nt=0;nt<rt;nt++){const Q=k(a,0,at-X),ct=a();let vt=k(a,-.5,.5)*J,ut=k(a,.05,H);ct<.4?ut=H+k(a,-.04,.02):vt=(ct<.7?-.5:.5)*J+k(a,-.03,.03);const it=Q<O?ds([l.mats,l.cols]):void 0;Ie(l,W+et*Q-pt*vt,ut,R+pt*Q+et*vt,k(a,-1.5,1.5),a()*6.3,k(a,-1,1),.07*k(a,.8,1.2),e0(a,1)),it==null||it()}for(let nt=.3;nt<at-X;nt+=.6)T.push({x:W+et*nt,z:R+pt*nt,r:J*.5+.05})};for(const[W,R,Y]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const Z=W<=.2?ie(!0):void 0,H=W===3.1?4.75-W:0;s0(...lt(p0,W,1.23),...lt(p0,R,1.23),Y,.59,0,H);for(let J=W+.28;J<R;J+=.47){const[X,O]=lt(p0,J,1.11),at=J<W+H?ie(!0):void 0;q(X,Y-.1,O,.24,95,0,f,.072,{col:()=>new ve(.36,.45,.84),frac:.24,sc:u,size:.043}),at==null||at()}Z==null||Z()}{const W=oe(22862540),R=new Ko(2,2,2,27,9,6).toNonIndexed(),Y=R.getAttribute("position");for(let At=0;At<Y.count;At++){const jt=Y.getX(At),qt=Y.getY(At),Vt=Y.getZ(At),It=Ue.smoothstep(qt,.35,1),gt=1-Ue.smoothstep(jt,-1,-.74),Gt=1.63+1.49*jt+gt*(.093*Vt*Vt+.06*It),wt=Ue.smoothstep(Gt,2.02,3.1),Mt=1.29-.15*gt+.044*Math.sin(Gt*5+Vt)+.024*Math.cos(13*Gt-Vt)-.047*Vt*Vt,_t=Ue.lerp(Mt,1.46,wt),Wt=qt===-1?-.01:.24+(_t-.24)*(.5+.5*qt),Ft=Ue.clamp(.235+.2*Gt,.425,.835),Ut=1-Ue.smoothstep(Wt-Ft,.03,.35),se=1.284+Vt*(.235-.042*It-.046*gt)+.013*Math.sin(9*Gt+qt),ce=Ue.lerp(se,1.23+.245*Vt,wt),xe=Ue.lerp(ce,.984+.009*Math.sin(13*Gt),Ut*Math.max(0,-Vt)),[_e,He]=lt(p0,Gt,xe);Y.setXYZ(At,_e,Wt,He)}R.computeVertexNormals(),g.push(R);const Z=new st,H=new st,J=new st,X=new st,O=new st,at=new st,et=new st,pt=new O0,dt=new st,rt=new st,nt=oe(25402286),Q=oe(22862541),ct=new Ms(Z,H,J);for(let At=0;At<Y.count;At+=3){Z.fromBufferAttribute(Y,At),H.fromBufferAttribute(Y,At+1),J.fromBufferAttribute(Y,At+2),ct.getNormal(X);const jt=-X.x*p0.cx-X.z*p0.cz,qt=-X.x*p0.ax-X.z*p0.az,Vt=Math.max(.08,jt,qt*1.52,X.y*.55),It=Math.floor(685*Math.sqrt(G)*ct.getArea()*Vt+W());for(let gt=0;gt<It;gt++){et.lerpVectors(Z,H,W()).lerp(J,1-Math.sqrt(W()));const[Gt,wt]=Pe(p0,et.x,et.z);if(et.y<Math.min(.87,Math.max(.45,.26+.2*Gt)))continue;at.set(0,1,0),Math.abs(X.y)>.94&&at.set(1,0,0),at.cross(X).normalize().applyAxisAngle(X,nt()*Math.PI);const Mt=Ue.smoothstep(et.y,.58,1.37),_t=Ue.smoothstep(Gt,2.16,3.1),Wt=Ue.smoothstep(Gt,.31,2.95)*(.36+.64*Mt),Ft=e0(nt,nt()<.26+.55*Wt?2:1).multiplyScalar((k(nt,.86,1.51)+.28*Mt)*(1+.19*Wt));Ft.r*=1+.28*Mt+.21*Wt,Ft.b*=1-.14*Mt-.17*Wt;for(const Ut of[-1,1]){O.copy(at).multiplyScalar(Ut).addScaledVector(X,k(nt,.27,.83)),O.y+=k(nt,-.21,.16)+.25*Mt,O.normalize(),dt.crossVectors(O,X).normalize().applyAxisAngle(O,k(nt,-.62,.62)),pt.makeBasis(dt,O,rt.crossVectors(dt,O));const se=.89*(wt-.921);pt.scale(rt.setScalar(Math.min(se,k(nt,.049-.01*_t,.09-.025*_t)))).setPosition(et),l.add(pt,Ft.clone().multiplyScalar(k(nt,.79,1.18)))}if(et.y>1.01&&wt<1.26&&Q()<.031){const Ut=new ve(.35,.48,.91).multiplyScalar(k(Q,.81,1.13));for(let se=0;se<4;se++)Ie(u,et.x,et.y,et.z,Q()*6,se*2.4,Q()*6,k(Q,.024,.043),Ut)}}}const vt=new Ko(2,2,2,20,9,5).toNonIndexed(),ut=vt.getAttribute("position");for(let At=0;At<ut.count;At++){const jt=ut.getX(At),qt=ut.getY(At),Vt=ut.getZ(At),It=4.033+.941*jt,gt=Ue.smoothstep(It,3.1,3.44),Gt=Ue.smoothstep(It,3.77,4.38),wt=Gt*Math.sin(Math.PI*Ue.clamp((It-3.77)/1.31,0,1)),Mt=Vt*Vt*Ue.smoothstep(qt,.48,1),Wt=.588+(1.46+gt*(.029+.019*Math.sin(It*9+Vt)-.043*Mt)+wt*(.21-.109*Mt+.016*Math.cos(21*It))-.588)*(.5+.5*qt),Ft=Ue.smoothstep(Wt,.845,1.22),se=1.23+(.245+gt*(.009*Math.sin(It*11+qt)-.046*Mt)+wt*(.02-.08*qt*qt))*Vt+gt*(.042-.018*Gt)*(1-Ft),[ce,xe]=lt(p0,It,se);ut.setXYZ(At,ce,Wt,xe)}vt.computeVertexNormals(),g.push(vt);const it=oe(22862544),kt=oe(22862555);for(let At=0;At<ut.count;At+=3){ct.setFromAttributeAndIndices(ut,At,At+1,At+2),ct.getNormal(X);const jt=-X.x*p0.cx-X.z*p0.cz,qt=Math.max(0,jt,X.y*.36),Vt=Math.floor(1990*Math.sqrt(G)*ct.getArea()*qt+it());for(let It=0;It<Vt;It++){et.lerpVectors(Z,H,it()).lerp(J,1-Math.sqrt(it()));const[gt,Gt]=Pe(p0,et.x,et.z);if(et.y<.865)continue;const wt=Ue.smoothstep(gt,3.82,4.49),Mt=k(it,.042,.067)+wt*k(it,.009,.032),_t=Math.min(Mt,.88*(5.02-gt),.88*(Gt-.922));if(_t<.029)continue;at.set(0,1,0),Math.abs(X.y)>.94&&at.set(1,0,0),at.cross(X).normalize().applyAxisAngle(X,it()*6.28),O.copy(at).addScaledVector(X,k(it,.36,1.12)),O.y+=k(it,-.17,.56),O.normalize(),dt.crossVectors(O,X).normalize().applyAxisAngle(O,k(it,-.58,.58)),pt.makeBasis(dt,O,rt.crossVectors(dt,O)),pt.scale(rt.setScalar(_t)).setPosition(et);const Wt=Ue.smoothstep(et.y,.86,1.45),Ft=Ue.smoothstep(gt+.055*Math.sin(18*et.y),4.13,4.97),Ut=e0(it,it()<.81-.19*wt?2:0);Ut.r*=1.31+.19*Wt-.09*wt,Ut.b*=.78-.09*Wt+.12*wt,Ut.multiplyScalar((k(it,.94,1.82)+Wt*.42)*(.8+.2*Wt)*(1-.35*Ft)),l.add(pt,Ut),jt>.55&&kt()<wt*(.13+.32*Ft)*Wt&&(O.applyAxisAngle(X,k(kt,1.45,3.17)),dt.crossVectors(O,X).normalize(),pt.makeBasis(dt,O,rt.crossVectors(dt,O)),pt.scale(rt.setScalar(_t*k(kt,.72,.98))).setPosition(et),l.add(pt,Ut.multiplyScalar(k(kt,1.15,1.45))))}}}{const W=oe(29742806),R=(H,J,X)=>{const[O,at]=lt(Re,H,J);return new st(O,X,at)},Y=(H,J,X)=>j(H.x,H.y,H.z,J.x,J.y,J.z,X,X*.69,P),Z=[R(.08,-1.695,1.65),R(.185,-1.46,1.92),R(.19,-1.14,2.24),R(.14,-1.03,2.58),R(.03,-.72,2.64),R(-.02,-.42,2.71),R(.06,-.19,2.67),R(.03,.14,2.74),R(-.06,.34,2.69)];for(let H=1;H<Z.length;H++){const J=Z[H-1],X=Z[H];if(Y(J,X,.022-.002*H),!(H<3))for(let O=0;O<5;O++){const at=J.clone().lerp(X,(O+.5)/5),et=at.clone().add(new st(k(W,-.1,.1),k(W,.045,.24),k(W,-.105,.105)));Y(at,et,.004);const pt=W()<(H===5?.29:.78),dt=new ve(k(W,.28,.49),.017,k(W,.145,.32));for(let rt=0;rt<10;rt++){const nt=at.clone().lerp(et,rt/10);Ie(f,nt.x,nt.y,nt.z,k(W,.57,2.03),2.4*rt,W()*6,k(W,.074,.132),e0(W,1)),pt&&rt>=5&&Ie(p,nt.x,nt.y,nt.z,W()*6,2.4*rt,W()*6,k(W,.054,.086),dt.clone().multiplyScalar(k(W,.75,1.26)))}}}}const M0=oe(31702363),l0=[],k0=new J0(new xo,t.leaves),C0=new J0(k0.geo,t.leaves),T0=(W,R,Y,Z)=>{const H=Math.sin(17*W.x+11*W.y-6*W.z)*Math.cos(9*W.z+13*W.y),J=Ue.smoothstep(.54*Y-.46*H,.31,.91),X=Z?new ve(.083,.117,.068):new ve(.068,.093,.045);return R?X.lerp(Z?new ve(.222,.272,.108):new ve(.184,.213,.076),.49+.34*Y+.15*H):(X.lerp(Z?new ve(.135,.147,.071):new ve(.099,.102,.048),J),Y<.17&&X.multiplyScalar(.66)),X.multiplyScalar(.61+.74*Y+.15*H)},N0=W=>Ue.smoothstep(Math.sin(13*W.x-8*W.z+9*W.y)*Math.cos(12*W.y+7*W.z)+.41*Math.cos(24*W.z-15*W.x-17*W.y)+.24*Math.sin(38*W.y+27*W.x),.24,1.06),x0=oe(317016),Do=oe(316716),no=oe(317018),H0=new J0(k0.geo,t.leaves),_0=(W,R,Y,Z,H=1)=>{const J=(dt,rt,nt,Q)=>{j(dt.x,dt.y,dt.z,rt.x,rt.y,rt.z,nt,Q,P);const ct=P[P.length-1].getAttribute("uv");for(let vt=0;vt<ct.count;vt++)ct.setX(vt,ct.getX(vt)+2)},X=new st(0,1,0).projectOnPlane(R).normalize().applyAxisAngle(R,k(Z,-1.42,1.42)),O=W.clone().addScaledVector(X,H*k(Z,.023,.057)).addScaledVector(R,H*k(Z,.026,.043)),at=H*k(x0,.48,1.06),et=W.clone().lerp(O,k(x0,.29,.73)).addScaledVector(R,H*k(x0,-.007,.012));J(W,et,.0048*at,.0037*at),J(et,O,.0037*at,.0029*at);const pt=Z()<.5?-1:1;for(const dt of[pt,-pt]){const rt=X.clone().applyAxisAngle(R,dt*k(Z,.25,1.2)),nt=O.clone().addScaledVector(rt,H*k(Z,.022,.052)).addScaledVector(R,H*k(Z,.001,.014)),Q=dt===pt?O:et.clone().lerp(O,k(x0,0,1));J(Q,nt,.00275*at,.0011*at);const ct=rt.applyAxisAngle(R,dt*k(Z,-.68,.92)).addScaledVector(R,k(Z,.18,.66)).normalize(),vt=new st().crossVectors(ct,R).normalize().applyAxisAngle(ct,k(Z,-.61,.61)),ut=H*k(Z,.032,.064);if(ao.makeBasis(vt,ct,vt.clone().cross(ct)).scale(co.set(ut*k(Z,.78,1.19),ut,ut)).setPosition(nt),C0.add(ao,T0(nt,Z()<.31,Z(),Y)),x0()<.74){const it=Q.clone().lerp(nt,k(x0,.14,.74)),kt=ct.clone().applyAxisAngle(R,dt*k(x0,.92,2.46)),At=it.clone().addScaledVector(kt,H*k(x0,.004,.016));J(it,At,.00155*at,84e-5*at),vt.crossVectors(kt,R).normalize().applyAxisAngle(kt,k(x0,-1,1));const jt=H*k(x0,.026,.056);ao.makeBasis(vt,kt,vt.clone().cross(kt)).scale(co.set(jt*k(x0,.79,1.35),jt,jt)).setPosition(At),C0.add(ao,T0(At,x0()<.23,x0(),Y).multiplyScalar(.83))}}};{const W=k0.geo,R=[0,0,0],Y=[-.008,.361,.061],Z=[.009,.696,.013],H=[.023,1,-.174],J=[R,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],H],X=[R,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],H],O=[],at=[],et=[];for(const It of[J,X]){const gt=O.length/3;for(const Mt of[...It,Y,Z]){const _t=Mt===R||Mt===Y||Mt===Z||Mt===H;O.push(...Mt),at.push(_t?2.5:It===J?2:3,Mt[1])}const Gt=gt+It.length;for(const[Mt,_t,Wt]of[[Gt,gt,gt+3],[Gt,gt+3,gt+7],[Gt,gt+7,Gt+1],[Gt+1,gt+7,gt+10]])It===J?l0.push(Mt,Wt,_t):l0.push(Mt,_t,Wt);const wt=(Mt,_t,Wt)=>{It===J?et.push(Mt,Wt,_t):et.push(Mt,_t,Wt)};for(let Mt=gt;Mt<Gt-1;Mt++){const _t=It[Mt-gt][1]<.5;wt(_t?Gt:Gt+1,Mt,Mt+1),_t&&It[Mt-gt+1][1]>=.5&&wt(Gt,Mt+1,Gt+1)}}W.setAttribute("position",new I0(O,3)),W.setAttribute("uv",new I0(at,2)),W.setIndex(et),W.computeVertexNormals();const pt=ie();s0(...lt(Re,-.3,-1.6),...lt(Re,-3.7,-1.6),.74,.68),pt();const[dt,rt]=lt(Re,-.44,-1.79);T.push({x:dt,z:rt,r:.31});const nt=l.mats.length;s0(...lt(Re,-.3,1.6),...lt(Re,-3.7,1.6),1.1,.68),(xl=g.pop())==null||xl.dispose();const Q=new Ko(2,2,2,32,7,8).toNonIndexed(),ct=Q.getAttribute("position");for(let It=0;It<ct.count;It++){const gt=ct.getX(It),Gt=ct.getY(It),wt=ct.getZ(It),Mt=.5+.5*Gt,_t=Ue.smoothstep(gt,.76,1),Ft=(.292+.08*Ue.smoothstep(Mt,.03,.21)+.021*Math.sin(31*gt+7*wt-6*Gt)*Math.cos(15*Gt+9*wt))*(1-.19*Mt**7),Ut=(.375-.156*Ue.smoothstep(Mt,.07,.27))*(1-gt)/2+1.8*(1+gt)+_t*Ft*Math.sqrt(Math.max(0,1-wt*wt)),se=1.84-.047*Ut-.074*wt*wt+.042*Math.sin(5*Ut+wt)-.038*_t,ce=.572+.043*Math.cos(6*Ut+2*wt)+.066*_t+.02*Math.sin(17*Ut+3*wt),xe=Ue.lerp(ce,se,Mt),[_e,He]=lt(Re,-Ut,1.775-wt*Ft+.008*Math.sin(11*Ut+Gt));ct.setXYZ(It,_e,xe,He)}Q.computeVertexNormals(),g.push(Q);const vt=new Ms,ut=new st,it=new st,kt=new st,At=new st,jt=new st(0,1,0),qt=oe(3170024);let Vt=nt;for(let It=0;It<ct.count;It+=3){if(vt.a.fromBufferAttribute(ct,It),vt.b.fromBufferAttribute(ct,It+1),vt.c.fromBufferAttribute(ct,It+2),vt.getNormal(ut),ut.y<-.6)continue;const gt=-(ut.x*Re.cx+ut.z*Re.cz),Gt=-(ut.x*Re.ax+ut.z*Re.az),wt=Math.max(.28,gt,Gt,ut.y*.73),Mt=Math.floor(1080*Math.sqrt(G)*wt*vt.getArea()+M0());for(let _t=0;_t<Mt;_t++){if(it.lerpVectors(vt.a,vt.b,M0()).lerp(vt.c,1-Math.sqrt(M0())),it.y<.542)continue;const[Wt,Ft]=Pe(Re,it.x,it.z);if(Wt>-.32)continue;const Ut=Math.sin(12*Wt+7*Ft-9*it.y)*Math.cos(14*it.y+7*Wt)+.46*Math.sin(25*Wt+18*Ft+13*it.y),se=M0()<.145+.095*Ut;At.copy(Math.abs(ut.y)>.95?new st(1,0,0):jt).cross(ut).normalize().applyAxisAngle(ut,Ut*2.1+k(M0,-1.46,1.46)),kt.copy(At).addScaledVector(ut,k(M0,.45,1.35)),kt.y+=se?.68:k(M0,-.89,.07),kt.normalize(),At.crossVectors(kt,ut).normalize().applyAxisAngle(kt,k(M0,-.58,.58));const ce=Math.min(.14,Ft-1.26,2.32-Ft),xe=N0(it),_e=Math.min((se?k(M0,.023,.061):k(M0,.038,.1))*(1-.48*xe),Math.max(0,ce)/1.1,(it.y-.508)/1.1),He=new O0().makeBasis(At,kt,At.clone().cross(kt)).scale(new st(_e*k(M0,.71,1.32),_e,_e*k(M0,.59,1.36))).setPosition(it),Be=T0(it,se,M0(),!1),De=Ue.smoothstep(Ft,1.66,2.04)*(1-Math.max(0,ut.y));if(Be.multiplyScalar((.86+.27*Ut+.19*(it.y-1))*(1-.33*De)*(1-.42*xe)),gt>.52&&it.y>.65&&it.y<1.58&&no()<.48+.38*xe){const $e=kt.clone().projectOnPlane(ut).normalize(),Qe=Math.min(.068,ce*.85);for(let d0=0;d0<2;d0++){$e.applyAxisAngle(ut,k(no,1.76,3.52));const w0=$e.clone().addScaledVector(ut,k(no,.14,.42)).normalize(),u0=w0.clone().cross(ut).normalize().applyAxisAngle(w0,k(no,-.66,.66)),b0=Qe*k(no,.54,1);ao.makeBasis(u0,w0,u0.clone().cross(w0)).scale(co.set(b0*k(no,.56,.97),b0,b0*.65)).setPosition(it),H0.add(ao,T0(it,!1,no(),!1).multiplyScalar(k(no,.31,.73)))}}Vt<l.mats.length?(C0.add(He,Be),l.mats[Vt]=He.scale(co.set(.54,.46,.54)).setPosition(it.clone().addScaledVector(ut,-.013)),l.cols[Vt++]=Be.multiplyScalar(.36)):k0.add(He,Be),(gt>.66||Gt>.66)&&it.y>.71&&it.y<1.48&&Wt<-.54&&Ft>1.34&&Ft<2.15&&qt()<.027+.16*xe&&_0(it,ut,!1,qt,Math.min(1,(Ft-1.26)/.2,(2.32-Ft)/.2))}}}const V0=ie(!0);s0(m0.x0+.6,m0.z1-.55,m0.x1-2.2,m0.z1-.55,.85,.7,m0.x1-2.2-Fl),V0();const Vs=ie();s0(m0.x0+.5,m0.z0+.8,m0.x0+.5,m0.z1-2.6,.95,.7),Vs();const Ho=ie();s0(m0.x0+1.2,m0.z0+.5,m0.x1-3,m0.z0+.5,.8,.6),Ho();const kn=(W,R,Y)=>{const{point:Z,rise:H,dx:J,dz:X}=Bs[W],{inset:O,depth:at=.7,height:et=.9}=vr,pt=Y-R,dt=2.31*W,rt=kt=>{const At=kt+dt;return et+.047*Math.sin(4.1*At)+.039*Math.sin(7.6*At+dt)+.024*Math.sin(15.1*At)+(W>=4?.047:0)},nt=(kt,At)=>at*.41+Math.sin(Math.PI*At)*(.072+.044*Math.sin(5.1*kt+dt)+.021*Math.cos(12*kt+3*At))-.072*At**6,Q=new Ko(pt,1,1,Math.ceil(pt/.14),5,4),ct=Q.getAttribute("position");for(let kt=0;kt<ct.count;kt++){const At=ct.getX(kt)+pt/2+R,jt=ct.getY(kt)+.5,qt=ct.getZ(kt)*2,Vt=qt>0?nt(At,jt):at*.41-.039*jt**5;ct.setY(kt,jt*(rt(At)-.044-.072*qt**4)),ct.setZ(kt,qt*Vt)}Q.computeVertexNormals(),Q.rotateY(-Math.atan2(X,J));const[vt,ut]=Z((R+Y)/2,O);g.push(Q.translate(vt,H,ut));const it=oe(2206e3+W);for(let kt=0;kt<pt*650*G;kt++){const At=k(it,R,Y),jt=it(),qt=jt<.32,Vt=qt?1:k(it,.14,.98),It=qt?k(it,-1,1):jt<.86?1:-1,gt=It*(It>0?nt(At,Vt):at*.41-.039*Vt**5),[Gt,wt]=Z(At,O-gt-k(it,-.012,.049)),Mt=Vt*(rt(At)-.072*It**4)+k(it,-.032,.021),_t=.5+.3*Math.sin(3.8*At+dt)+.2*Math.sin(10.9*At+dt),Wt=e0(it,it()<.13+.52*_t?2:1);Wt.r*=1.23+.32*_t,Wt.g*=.68+.21*_t,Wt.multiplyScalar((.54+.68*Vt)*(.68+.69*_t)),Ie(l,Gt,H+Mt,wt,it()*6,kt*2.4,it()*6,k(it,.064,.11),Wt)}};for(const[W,R]of[[zf,mh],[vr,Bs]]){const Y=R===Bs,Z=oe(Y?22062204:22052204),{inset:H,depth:J=.7,height:X=.9}=W;for(const O of W.edges){const{solid:at,len:et,dx:pt,dz:dt,rise:rt,point:nt}=R[O];for(const[Q,ct]of at){const vt=Q+(Y&&O===4?.48:Q>0?.12:O===0?.15:-.08),ut=ct-(Y?O===2?.48:O===8?.84:-.08:ct<et||O===1?.12:O===6?.15:-.08);if(Y){kn(O,vt,ut);continue}const[it,kt]=nt((vt+ut)/2,H),At=new Ko(ut-vt,X-.075,J-.12);At.rotateY(-Math.atan2(dt,pt)),g.push(At.translate(it,rt+(X-.075)/2,kt));for(let jt=0;jt<(ut-vt)*650*G;jt++){const qt=k(Z,vt,ut),Vt=Z(),It=X+.025*Math.sin(qt*6)+.013*Math.sin(qt*11),gt=Vt<.38?It+k(Z,-.036,.02):k(Z,.09,It),Gt=Vt<.38?k(Z,-.5,.5):Vt<.82?-.46:.46,[wt,Mt]=nt(qt,H+J*Gt+k(Z,-.025,.025)),_t=e0(Z,Z()<.22?2:1).multiplyScalar(.64+.52*gt);Ie(l,wt,rt+gt,Mt,Z()*6,jt*2.4,Z()*6,k(Z,.052,.092),_t)}}}}{const W=(gt,Gt,wt)=>{const[Mt,_t]=lt(Re,gt,Gt);return new st(Mt,wt,_t)},R=(gt,Gt,wt)=>{const Mt=new Ks(gt),_t=Math.max(48,3*wt),Wt=[{p:gt[0],radius:Gt[0]}];for(let De=1;De<gt.length;De++){const $e=Math.max(1,Math.ceil(gt[De].distanceTo(gt[De-1])/.076));for(let Qe=1;Qe<=$e;Qe++)Wt.push({p:Mt.getPoint((De-1+Qe/$e)/(gt.length-1)),radius:Ue.lerp(Gt[De-1],Gt[De],Qe/$e)})}const Ft=Wt.length-1,Ut=[],se=[],ce=[],xe=(Gt[0]+Gt[Gt.length-1])*.5;for(let De=0;De<=Ft;De++){const{p:$e,radius:Qe}=Wt[De],d0=De===0||De===Ft?0:Math.max(0,Math.min(.008,.22*($e.y-Wt[De-1].p.y),.22*(Wt[De+1].p.y-$e.y)));for(let w0=0;w0<_t;w0++){const u0=w0*2*Math.PI/_t,b0=$e.y+d0*Math.sin(3*u0+De*.5),ro=.047*Math.sin(5*u0+b0*1.1)+.034*Math.cos(9*u0-b0*1.2),uo=Math.max(0,Math.sin(16*b0+2*u0))**3,zo=12*u0+1.24*Math.sin(4*u0+b0*1.61)+.63*Math.cos(7*u0-b0*2.4),Xo=Ue.smoothstep(Math.cos(zo),-.22,.95),ta=Math.sin(6*u0+31*b0+1.25*Math.sin(9*u0-b0*4.3)),sr=Math.min(.011,.082*Qe)*Xo*(.8+.2*Math.sin(5*u0+3*b0)),nr=Qe*(1+ro+.064*uo-.018)-sr-.0035*Math.max(0,ta)**4;if(ce.push(-2+xe*Math.cos(u0),xe*Math.sin(u0)),Ut.push($e.x+nr*Math.cos(u0),b0,$e.z+nr*Math.sin(u0)),De===Ft)continue;const ea=De*_t+w0,tn=De*_t+(w0+1)%_t;se.push(ea,ea+_t,tn,tn,ea+_t,tn+_t)}}const _e=Ft*_t,He=_e+_t;Ut.push(...gt[0].toArray(),...gt[gt.length-1].toArray());for(let De=0;De<_t;De++){const $e=(De+1)%_t;se.push(He,De,$e,He+1,_e+$e,_e+De)}const Be=new xo;Be.setAttribute("position",new I0(Ut,3)),ce.push(-2,0,-2,0),Be.setAttribute("uv",new I0(ce,2)),Be.setIndex(se),Be.computeVertexNormals(),y.push(Be)},Y=W(-6.022,1.554,2.236),Z=W(-5.93,1.078,2.84),H=W(-5.75,.55,3.5),J=W(-5.88,.046,4.39),X=W(-5.49,1.26,3.946);R([W(-7.567,1.724,-.051),W(-7.28,1.66,.6),W(-6.78,1.619,1.25),W(-6.36,1.58,1.75),Y,Z,H],[.202,.177,.161,.146,.142,.123,.109],20),R([Z,W(-5.993,.71,3.491),J],[.086,.072,.054],12),R([Y,W(-5.711,1.624,2.903),W(-5.638,1.463,3.268),X],[.107,.092,.074,.056],12);const O=W(-7.55,1.96,1.67),at=W(-7.37,2.73,3.28),et=W(-7.95,2.06,4.07),pt=W(-7.97,1.13,3.37),dt=W(-7.82,1.97,1.56),rt=W(-7.88,2.49,2.997);R([W(-7.57,1.84,-.046),W(-7.52,1.89,.71),O,W(-7.53,2.35,2.49),at],[.156,.126,.109,.093,.074],16),R([O,W(-7.72,2.02,2.72),et],[.088,.074,.053],12),R([W(-7.64,1.72,-.03),W(-7.79,1.61,1.03),W(-7.86,1.53,2.13),pt],[.131,.102,.081,.067],14),R([W(-7.59,1.75,.17),W(-7.77,1.84,.73),dt,W(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),R([W(-7.56,1.83,.36),W(-7.46,1.74,.92),W(-7.42,1.77,1.49)],[.132,.102,.087],10),R([W(-7.13,1.65,.791),W(-6.995,1.74,1.018),W(-6.956,1.799,1.294)],[.125,.097,.082],10),R([O,W(-7.749,2.224,2.215),rt],[.097,.085,.057],12);const nt=[],Q=[],ct=[],vt=[.016,.031,.038,.03,.014,5e-4],ut=vt.length-1,it=(ut+1)*3;for(let gt=0;gt<=ut;gt++){const Gt=gt/ut,wt=Gt*1.06,Mt=vt[gt],_t=Math.sin(wt)/1.06,Wt=(1-Math.cos(wt))/1.06,Ft=.56*Math.sin(5.65*Gt-.84)-.11*Math.sin(11.8*Gt);for(const xe of[-1,0,1]){const _e=Mt*((.84-.61*Gt)*Math.abs(xe)+xe*Ft),He=Mt*(1-.22*Math.max(0,xe*Ft)+.085*xe*Math.sin(9.5*Gt));nt.push(xe*He,_t+_e*Math.sin(wt),Wt-_e*Math.cos(wt)),Q.push(2.5+xe*.5,Gt)}if(gt===ut)continue;const Ut=gt*3,se=Ut+2,ce=it+gt;ct.push(Ut,Ut+1,Ut+4,Ut,Ut+4,Ut+3,ce,se,se+3,ce,se+3,ce+1)}for(let gt=0;gt<=ut;gt++){const Gt=gt*9+3;nt.push(nt[Gt],nt[Gt+1],nt[Gt+2]),Q.push(2.5,gt/ut)}const kt=new xo;kt.setAttribute("position",new I0(nt,3)),kt.setAttribute("uv",new I0(Q,2)),kt.setIndex(ct),kt.computeVertexNormals();const At=new J0(kt,t.fronds),jt=oe(31702974),qt=oe(31690317),Vt=Math.max(.8,G),It=(gt,Gt,wt,Mt)=>{const _t=jt()*6.28;wt=Math.ceil(wt*(1.22+.26*Vt));for(let Wt=0;Wt<wt;Wt++){const Ft=Wt/(wt-1),Ut=Ue.smoothstep(Ft,.45,.83),se=_t+Wt*2.39996+k(jt,-.095,.095),ce=k(jt,-.19,.19)+.079+1.96*Ft+.63*Ut,xe=.18+.82*Ue.smoothstep(Ft,.06,.54)-.43*Ut,_e=Math.min(1,Mt*1.18)*k(jt,.74,1.16),He=Ue.smoothstep(Ft+k(qt,-.119,.119),.3,.96),De=Ft>.94&&jt()<.17?new ve(.092,.061,.034):new ve(.14,.205,.053).lerp(new ve(.03,.045,.026),He);De.multiplyScalar(k(jt,.57,1.55)*(1-.28*Ft));const $e=.022*_e;Eo.lerpVectors(gt,Gt,.18*Ft*Ft*_e/gt.distanceTo(Gt)),Eo.x+=Math.sin(se)*$e,Eo.z+=Math.cos(se)*$e;let Qe=Mt*k(jt,.83,1.12)*(1-.25*(1-Ft)**5+.28*Ut);if(ls.set(ce,se,k(jt,-.28,.28),"YXZ"),is.setFromEuler(ls),gt!==dt&&Eo.y-Qe<2.09&&Ut>.35){const d0=new st;for(let w0=0;w0<=ut;w0++){d0.fromArray(nt,w0*9+3).multiply(co.set(_e,Qe,Qe*xe)).applyQuaternion(is).add(Eo);const[u0,b0]=Pe(Re,d0.x,d0.z);if(u0>-6.64-.75*Math.max(0,b0-2.4)||u0<-8.58||b0<2.05||b0>3.23){Qe=Eo.y-2.09;break}}}ao.compose(Eo,is,co.set(_e,Qe,Qe*xe)),At.add(ao,De)}};It(H,Z,159,1.16),It(J,W(-5.993,.71,3.491),154,1.19),It(X,W(-5.638,1.463,3.268),131,1.06),It(at,W(-7.53,2.35,2.49),165,1.17),It(et,W(-7.72,2.02,2.72),148,1.19),It(pt,W(-7.86,1.53,2.13),146,1.079),It(rt,W(-7.749,2.224,2.215),104,.846),It(dt,W(-7.77,1.84,.73),30,.46),s.add(At.build("north-garden-yucca"))}const zn=[];let Sc=0;{const W=20*Math.PI/180,R=Math.cos(W),Y=Math.sin(W),Z=ms.find(J=>J.id==="pool-link"),H=Math.round(9e3*G);for(let J=0;J<H;J++){const X=k(a,m0.x0+.9,m0.x1-.3),O=k(a,m0.z0+.9,m0.z1-1);if(Yr(X,O))continue;const at=new ve(k(a,.05,.1),k(a,.12,.2),k(a,.025,.045)),et=k(a,-.35,.35),pt=a()*6.3,dt=k(a,-.3,.3),rt=k(a,.06,.11);if(k5(X,O))continue;const nt=X+169.65,Q=O-18.1;if(Math.abs(R*nt-Y*Q)<.59+.06&&Math.abs(Y*nt+R*Q)<.42+.06)continue;const ct=Ue.smoothstep(Math.hypot(X+169,O-20),1.6,3.4),[vt,ut]=Pe(Re,X,O),it=Ue.smoothstep(Math.max(vt+6.4,-vt-10.7,ut-15.9,1.7-ut),0,1.7),kt=rt*Math.min(.36+.64*ct,.13+.87*it);Sc++,!(bn(Z,X,O).d<Z.hw+.36+.7*kt)&&(zn.push(Sc),Ie(i,X,0,O,et,pt,dt,kt,at))}}for(const W of kl.trees.slice(1)){const[R,Y]=W.point;j(R,0,Y,R,W.trunk+.54,Y,.065,.04),q(R,W.trunk+W.crownHeight/2,Y,W.crown/2,960,1,f,.076),T.push({x:R,z:Y,r:.15})}for(const W of Rn.cypresses)Ae(W.at[0],W.at[1],W.height);for(const W of xa.planters){const R=W.id===Rn.lamp.bed?ie(!0):void 0,Y=(W.o[0]+W.o[1])/2;s0(...lt(vo,W.s[0],Y),...lt(vo,W.s[1],Y),W.planting.height,.34);for(let Z=W.s[0]+.2;Z<W.s[1];Z+=.37){const[H,J]=lt(vo,Z,Y),X=W.id==="elena-south-east-bed-mouth"&&Z<1.8,O=k(Xt,1.14,1.38);q(H,X?O-.075:O,J,X?.159:.245,126,0,f,.068,{col:()=>new ve(.85,.15,.025),frac:.12,sc:u,size:.044})}R==null||R()}{const W=oe(23302358),R=oe(23302367),Y=new Ko(2,2,2,32,10,4).toNonIndexed(),Z=Y.getAttribute("position");for(let It=0;It<Z.count;It++){const gt=Z.getX(It),Gt=Z.getY(It),wt=Z.getZ(It),Mt=1-Ue.smoothstep(gt,-1,-.72),_t=Ue.smoothstep(Gt,.38,1),Wt=3.51+1.64*gt+Mt*.07*wt*wt-.035*(1-Mt)*_t,Ut=.097+(1.28-.94*Mt+.042*Math.cos(6*Wt+wt)+.026*Math.sin(15*Wt)-.042*wt*wt-.097)*(.5+.5*Gt),se=Ue.smoothstep(Ut,.16,.39),ce=.012*Math.sin(11*Wt+5*Gt),xe=-1.125+.072*wt+se*(.041-.014*_t+ce+wt*(.047-.021*_t-.021*Mt)),[_e,He]=lt(vo,Wt,xe);Z.setXYZ(It,_e,Ut,He)}Y.computeVertexNormals(),g.push(Y);const H=new Ms,J=new st,X=new st;for(let It=0;It<Z.count;It+=3){H.setFromAttributeAndIndices(Z,It,It+1,It+2),H.getNormal(J);const gt=J.x*vo.cx+J.z*vo.cz,Gt=Math.max(gt,Math.abs(J.x*vo.ax+J.z*vo.az),J.y,0),wt=Math.floor(H.getArea()*Gt*2130*Math.sqrt(G)+W());for(let Mt=0;Mt<wt;Mt++){X.lerpVectors(H.a,H.b,W()).lerp(H.c,1-Math.sqrt(W()));const[,_t]=Pe(vo,X.x,X.z),Wt=Math.min(k(W,.052,.085),.87*(_t+1.222),.87*(X.y-.153));if(Wt<.036)continue;const Ft=e0(W,W()<.24?2:0).multiplyScalar(k(W,.86,1.53)+.32*X.y);if(Ie(l,X.x,X.y,X.z,k(W,.34,2.57),W()*6.28,W()*6.28,Wt,Ft),X.y>1.13&&gt>.2&&R()<.012)for(let Ut=0;Ut<4;Ut++)Ie(u,X.x,X.y,X.z,R()*6,Ut*2.4,R()*6,.036,new ve(.87,.081,.018))}}const O=oe(23302196),at=Rn.lamp,et=d.geo.getAttribute("position");for(const[It,gt,Gt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let wt=0;wt<46;wt++){const[Mt,_t]=lt(vo,It+k(O,-.036,.036),gt+k(O,-.018,.018)),Wt=k(O,.54,1.18)*Gt;ls.set(-k(O,.16,1.08),2.4*wt,k(O,-.3,.3),"YXZ"),ao.compose(Eo.set(Mt,.104,_t),is.setFromEuler(ls),co.setScalar(Wt));let Ft=!0;for(let Ut=0;Ut<et.count;Ut++){X.fromBufferAttribute(et,Ut).applyMatrix4(ao);const[se,ce]=Pe(vo,X.x,X.z),xe=.094*Wt*Math.abs(et.getY(Ut));if(ce-xe<-1.239||ce+xe>-.856||Math.hypot(se-at.s,ce-at.o)<.096+xe||X.y-xe<.168&&(se-xe<.982||ce-xe<-1.218||ce+xe>-1.032)){Ft=!1;break}}Ft&&d.add(ao,e0(O,2).multiplyScalar(k(O,.71,1.85)))}const pt=oe(2265067);for(let It=0;It<24;It++){const[gt,Gt]=lt(vo,1.143+k(pt,-.012,.012),-1.541+k(pt,-.012,.012)),wt=k(pt,.19,1.03);Ie(d,gt,-.001,Gt,-wt,.55+k(pt,-.23,.305),k(pt,-.09,.09),k(pt,.073,.114)+.033*wt,e0(pt,2).multiplyScalar(k(pt,.82,1.68)))}const dt=(It,gt,Gt)=>{const[wt,Mt]=lt(vo,It,gt);return new st(wt,Gt,Mt)},rt=oe(22872330),nt=new st,Q=(It,gt,Gt,wt)=>j(It.x,It.y,It.z,gt.x,gt.y,gt.z,Gt,wt),ct=[1.848,-1.073,1.288];let vt=dt(1.88,-1.146,.096);for(const[It,gt,Gt,wt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...ct,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const Mt=dt(It,gt,Gt);Q(vt,Mt,.015,.011),vt=Mt;for(let _t=0;_t<4;_t++){const Wt=It-wt*(1-.45*_t),Ft=_t===0?-.963:k(rt,-1.09,-.976),Ut=dt(Wt,Ft,Gt+k(rt,-.075,.156));Q(Mt,Ut,.007,.003);for(let se=0;se<Math.round(48*G);se++)nt.lerpVectors(Mt,Ut,rt()),Ie(f,nt.x,nt.y,nt.z,rt()*3,2.4*se,rt()*6,k(rt,.038,.081),e0(rt).multiplyScalar(k(rt,.92,1.64)));if(_t===0&&(Gt<.4||Gt>1.2))for(let se=0;se<9;se++)nt.lerpVectors(Mt,Ut,k(rt,.7,1)),Ie(u,nt.x,nt.y,nt.z,2.4*se,rt()*6,rt()*6,k(rt,.023,.043),new ve(.92,k(rt,.035,.14),.012))}}const ut=oe(22872358),it=(It,gt,Gt,wt=1)=>{const Mt=new st,_t=new st,Wt=new st,Ft=new st,Ut=new st,se=new O0;let ce=ut()*Math.PI;for(const[xe,_e,He]of gt){const Be=dt(xe,_e,He);Q(It,Be,Gt,.76*Gt),Gt*=.76,Mt.subVectors(Be,It).normalize();const De=.011/(G*It.distanceTo(Be));for(let $e=De*ut();$e<1;$e+=De*k(ut,.49,1.69)){nt.lerpVectors(It,Be,$e),ce+=k(ut,.88,2.18),_t.set(0,1,0),Math.abs(Mt.y)>.93&&_t.set(1,0,0),_t.cross(Mt).normalize().applyAxisAngle(Mt,ce);const Qe=wt*k(ut,.039,.067)*(.83+Math.min(.25,55*Gt));for(const d0 of[-1,1]){Wt.copy(_t).multiplyScalar(d0).applyAxisAngle(Mt,k(ut,-.35,.35)),Wt.addScaledVector(Mt,k(ut,.16,.85)),Wt.y+=k(ut,-.24,.42),Wt.normalize(),Ft.crossVectors(Wt,Mt).normalize().applyAxisAngle(Wt,k(ut,-.89,.89)),se.makeBasis(Ft,Wt,Ut.crossVectors(Ft,Wt)),se.scale(Ut.setScalar(Qe*k(ut,.72,1.07))).setPosition(nt);const w0=e0(ut,ut()<.3?2:0).multiplyScalar(k(ut,.79,1.53));f.add(se,w0)}}It=Be}return It},kt=it(dt(...ct),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),At=it(kt,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),jt=it(kt,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);it(At,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),it(At,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const qt=it(dt(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Vt=it(qt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);it(qt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),it(qt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),it(Vt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),it(Vt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),it(Vt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),it(jt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),it(jt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const W of sc){const[R,Y,Z,H]=W;for(let J=0;J<3800*G;J++){const X=a(),O=a(),at=ct=>(1-O)*(R[ct]+(Y[ct]-R[ct])*X)+O*(H[ct]+(Z[ct]-H[ct])*X),et=at(0),pt=at(1),dt=k(a,-.38,.38),rt=a()*6.28,nt=k(a,.035,.076),Q=e0(a,2);Math.hypot(et+154.68,pt-61.42)<.445||Ie(i,et,.098,pt,dt,rt,0,nt,Q)}}{const W=oe(23422539);for(let R=0;R<3;R++){const Y=R*2.4;for(let Z=0;Z<5;Z++){const H=Y+k(W,-.35,.39),J=.094+.016*Z+k(W,-.007,.007),X=new Jo(1,0);X.scale(k(W,.013,.027),k(W,.007,.014),k(W,.021,.043)),X.rotateY(H+k(W,-.82,.82)),X.translate(Ht+J*Math.sin(H),.095,me+J*Math.cos(H)),x.push(X)}}for(let R=0;R<37;R++){const Y=W()*Math.PI*2,Z=k(W,.137,.257),H=Ht+Z*Math.sin(Y),J=me+Z*Math.cos(Y),X=W()<.39,O=Math.floor(k(W,3,8));for(let at=0;at<O;at++){const et=X?new ve(.29,.19,.058):e0(W,2),pt=k(W,.022,.047);ls.set(k(W,.43,1.26),Y+at*2.4,k(W,-.21,.21),"YXZ"),Eo.set(H+k(W,-.009,.009),.097,J+k(W,-.009,.009)),co.set(pt*k(W,1.55,2.65),pt,pt),i.add(ao.compose(Eo,is.setFromEuler(ls),co),et.multiplyScalar(k(W,.61,1.32)))}}}for(const W of[-1,1]){const[R,Y]=lt(Z0,-1.55,W*1.34);for(let J=0;J<24;J++)Ie(m,R,y0+.08,Y,-k(Xt,.14,.83),J*2.4,0,k(Xt,.65,1.42),e0(Xt,0));const[Z,H]=lt(Z0,ss-1.65,W*.83);v.obox(Z,H,1,0,.013,.013,2.82,3.46),q(Z,2.78,H,.36,325,1,f,.075);for(let J=0;J<6;J++){const X=J*2.39;for(let O=0;O<11;O++)Ie(f,Z+Math.cos(X)*.22,2.73-O*.05,H+Math.sin(X)*.22,2.1,X+O,0,.135,e0(Xt,0))}}Ge(-122.57,81.95,7.1),be(-138.07,82.45,4.3,2.2,!0),be(-142.07,86.45,5.7,3.4,!1),be(-139.07,98.45,5.5,2.6,!1);for(const[W,R]of[[-138.53,90.98],[-138,92.04],[-137.45,93.42]])Xe(W,R,2.6);s0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let W=0;W<32;W++){const R=W/32,Y=-138.39+R*3.68,Z=90.36+R*8.22;q(Y,k(Xt,1.27,1.48),Z,k(Xt,.21,.32),90,1,f,.085,{col:()=>new ve(.71,.024,.04),frac:.085,sc:u,size:.057})}s0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let W=0;W<9;W++)q(-134.95-W*.2,1.37,98.66+W*.12,.235,80,1,f,.08,{col:()=>new ve(.71,.024,.04),frac:.09,sc:u,size:.055});const Uh=ie();s0(-135.95,83.3,-125,82.1,1.15,.65),s0(-124.9,82.1,-118.3,83.5,1.14,.69),Uh(),s0(-118.2,86.22,-117.1,93.57,1.04,.85);const Oh=ie();s0(-118.6,94.7,-127.7,100.67,.87,.62,.74),Oh();for(const[W,R]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])Xe(W,R,2.38);const Hh=ie();be(-112.4,84.9,5.7,3.3,!1),Ge(-111.8,89.3,8.7),Ae(-115.2,86.8,5.4),Hh();const bs=oe(23612202);for(const W of[-1,1]){const R=(X,O,at)=>{const[et,pt]=lt(We,ko.a0+X,W*O);return[et,Ne+at,pt]},Y=R(.58,1.18,0),Z=R(.26,1.09,1.19),H=R(.205,.99,2.28);j(...Y,...Z,.031,.019),j(...Z,...H,.019,.013);const J=W>0?6:3;for(let X=0;X<J;X++){const O=.24+.77*X/(J-1),at=W>0&&(X===2||X===4||X===5),et=R(.095,O+.08,2.47+bs()*.055),pt=R(-.21,O,at?2.74+bs()*.26:2.45+bs()*.12);j(...H,...et,.01,.007),j(...et,...pt,.007,.004);const dt=R(-.25,O-.08,pt[1]-Ne-.16);j(...pt,...dt,.004,.002);for(const[rt,nt]of[[et,pt],[pt,dt]])for(let Q=0;Q<29*G;Q++){const ct=bs(),vt=rt[0]+ct*(nt[0]-rt[0]),ut=rt[1]+ct*(nt[1]-rt[1]),it=rt[2]+ct*(nt[2]-rt[2]);Ie(f,vt,ut,it,bs()*3,Q*2.4,bs()*6,k(bs,.064,.125),e0(bs,1).multiplyScalar(k(bs,.78,1.68))),at&&Q%4===0&&Ie(p,vt,ut,it,bs()*6,bs()*6,bs()*6,.078,Zo(bs))}}}const Zn=oe(2361),i1=(W,R,Y=.065)=>{const[Z,H]=lt(We,ko.a1-Y,W);return[Z,Ne+R,H]},hl=i1(-.74,.65),dl=i1(-.49,1.06);j(...i1(-1.09,0,.2),...hl,.026,.018),j(...hl,...dl,.018,.012);for(const W of[-.96,-.69,-.38,-.16,.31,.72,.94]){const R=i1(W*.78-.13,k(Zn,1.43,1.89)),Y=i1(W,k(Zn,1.94,2.24),.1);j(...dl,...R,.008,.005),j(...R,...Y,.005,.002);for(let Z=0;Z<42*G;Z++){const H=Zn(),J=R[0]+H*(Y[0]-R[0]),X=R[1]+H*(Y[1]-R[1]),O=R[2]+H*(Y[2]-R[2]);Ie(f,J,X,O,Zn()*3,Z*2.4,Zn()*6,k(Zn,.055,.098),e0(Zn,1))}}const za=(W,R,Y,Z,H,J,X)=>{const O=R<0||W<0,at=O?.138:.385,et=oe(X),pt=new Jo(1,3),dt=pt.getAttribute("position"),rt=vt=>Math.sign(vt)*Math.pow(Math.abs(vt),O?.47:.86),nt=at+H*.42;for(let vt=0;vt<dt.count;vt++){const ut=dt.getX(vt),it=dt.getY(vt),kt=dt.getZ(vt),At=Math.sin(8*ut+4*it+12*kt+X),jt=R+Z*rt(kt),[qt,Vt]=lt(ue,-W+Y*rt(ut)+.0101*jt,jt);dt.setXYZ(vt,qt,nt+H*rt(it)*(.58+.045*At),Vt)}pt.computeVertexNormals(),g.push(pt);const Q=new st,ct=new st;for(let vt=0;vt<J*G;vt++){const ut=3*Math.floor(et()*dt.count/3);if(Q.fromBufferAttribute(dt,ut).lerp(ct.fromBufferAttribute(dt,ut+1),et()),Q.lerp(ct.fromBufferAttribute(dt,ut+2),1-Math.sqrt(et())),Q.y<(O?.198:at+.004))continue;const it=Ue.smoothstep(Q.y,nt,at+H),kt=e0(et,1).multiplyScalar(k(et,.65,1.28)+.46*it);O||kt.multiplyScalar(.68),kt.r*=1.18+.3*it,Ie(l,Q.x,Q.y,Q.z,k(et,.25,1.82),vt*2.4,et()*6.28,k(et,.036,O?.063:.074),kt)}};za(1.128,-1.347,.162,.382,.235,2950,28001),za(1.38,-1.128,.205,.161,.224,1820,28002),za(1.17,1.27,.16,.22,.13,400,29671),za(1.46,1.55,.21,.18,.16,460,29672),za(1.23,1.91,.19,.22,.19,510,29673);for(const[W,[R,Y,Z,H]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())za(-1.15,R,Z,Y,H,610,21970+W);const Qs=oe(2197),Kn=oe(2799),Sa=[],Jn=(W,R,Y)=>{const[Z,H]=lt(ue,W+.0101*R,R);return new st(Z,Y,H)},tr=(W,R,Y)=>{j(W.x,W.y,W.z,R.x,R.y,R.z,Y?.005:.009,.002,Y?y:Sa);const Z=new st,H=Math.round((Y?16:24)*G);for(let J=0;J<H;J++){Z.lerpVectors(W,R,.09+.91*(J+1)/H);const X=Y?k(Kn,.22,1.44):k(Kn,1.32,2.68),O=Y?k(Kn,.031,.068):k(Kn,.075,.148),at=e0(Kn,1).multiplyScalar(k(Kn,.54,1.26));Y?at.multiply(new ve(1.74,1.11,1.44)):at.multiply(new ve(1.48,1.23,1.06)),Ie(Y?l:f,Z.x,Z.y,Z.z,X,2.4*J,Kn()*6.28,O,at)}};for(let W=0;W<28;W++){const R=-1.53+W*.112,Y=Jn(1.15,R,.115),Z=Jn(k(Qs,1.1,1.19),R,k(Qs,.19,.28));j(Y.x,Y.y,Y.z,Z.x,Z.y,Z.z,.014,.009);for(let H=0;H<6;H++){const J=Jn(k(Qs,1.01,1.3),R+k(Qs,-.096,.096),k(Qs,.34,.43)+.027*Math.cos(W*.45));tr(Z,J,!0)}}const Pa=W=>ht(W.map(([R,Y,Z,H])=>{const J=Jn(R,Y,Z),[X,O]=Pe(We,J.x,J.z);return[X,O,Z,H]}),Sa),Yh=[Pa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Pa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Pa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Pa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Pa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Pa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const l1=oe(21972799);for(const[W,R]of Yh.entries()){const Y=W===0?11:31;for(let Z=0;Z<Y;Z++){const H=R.getPointAt((W===0?.59:.38)+(W===0?.41:.62)*Z/(Y-1)),[J,X]=Pe(ue,H.x,H.z),O=Jn(k(Qs,1.38,1.66),X+k(Qs,-.13,.13),H.y+k(Qs,-.33,.26));tr(H,O,!1);const at=H.clone().lerp(O,.64);tr(at,Jn(J-.0101*X-.12,X+k(Qs,-.16,.16),O.y+.14),!1);const et=2+Math.floor(4*l1());for(let pt=0;pt<et;pt++){const dt=H.clone().lerp(O,k(l1,.22,.98)),rt=Jn(k(l1,1.26,1.62),X+k(l1,-.12,.12),dt.y+k(l1,-.23,.09));tr(dt,rt,!1)}}}{const W=Lr.walls.find(nt=>nt.id===Rn.sign.wall),[R,Y]=W.points,Z=n0(R,[Y[0]-R[0],Y[1]-R[1]]),H=(nt,Q,ct)=>{const[vt,ut]=lt(Z,nt,-W.thickness/2-ct);return new st(vt,Q,ut)},J=oe(23422286),X=oe(22862342),O=(nt,Q,ct,vt,ut)=>{j(nt.x,nt.y,nt.z,Q.x,Q.y,Q.z,ct,vt);const it=new st;for(let kt=0;kt<Math.round(ut*G);kt++){it.lerpVectors(nt,Q,J());const At=e0(J,1).multiplyScalar(k(J,.85,1.72));Ie(f,it.x,it.y,it.z,k(J,.44,2.62),kt*2.4,k(J,-.8,.8),k(J,.041,.083),At)}},at=H(1.76,.064,.29),et=H(1.65,.52,.139),pt=H(1.71,.93,.115),dt=H(1.44,1.34,.136);O(at,et,.026,.019,8),O(et,pt,.019,.014,16),O(pt,dt,.014,.009,25);const rt=[[dt,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[dt,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[pt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[et,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[nt,Q]of rt){let ct=nt;for(const[vt,[ut,it]]of Q.entries()){const kt=H(ut,it,k(J,.11,.195));O(ct,kt,.009-.0014*vt,.006-.001*vt,vt===0?19:10);const At=H(ut+.04,it+k(J,-.07,.054),k(J,.2,.26));O(kt,At,.003,.001,12);const jt=it>1?5:3;for(let qt=0;qt<jt;qt++){const Vt=ct.clone().lerp(kt,(qt+.5)/jt),[It]=Pe(Z,Vt.x,Vt.z),gt=H(It+k(X,-.035,.075),Math.min(1.51,Vt.y+k(X,-.108,.072)),k(X,.206,.312));O(Vt,gt,.003,.001,29)}ct=kt}}for(let nt=0;nt<52;nt++){const Q=H(k(J,1.42,1.95),.07,k(J,.255,.36)),ct=H(k(J,1.16,2.17),k(J,.24,.56),k(J,.15,.56));O(Q,ct,.007,.002,23)}}{const W=oe(228719),R=oe(228759),Y=new Jo(1,2),Z=Y.getAttribute("position"),H=nt=>Math.sign(nt)*Math.pow(Math.abs(nt),.65);for(let nt=0;nt<Z.count;nt++){const Q=H(Z.getX(nt)),ct=H(Z.getY(nt)),vt=H(Z.getZ(nt)),[ut,it]=lt($t,-1.014+.29*Q,-.952+.052*vt),kt=.348-.045*Q+.014*Math.sin(7*Q+3*vt);Z.setXYZ(nt,ut,.052+(.5+.5*ct)*(kt-.052),it)}Y.computeVertexNormals(),g.push(Y);for(const[nt,Q]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let ct=0;ct<9;ct++){const[vt,ut]=lt($t,nt+k(W,-.021,.021),k(W,-.974,-.935)),it=ct%3-1,[kt,At]=lt($t,nt+k(W,-.038,.043),-.948+it*.047+k(W,-.013,.013)),jt=Q+k(W,-.032,.023)-.022*Math.abs(it);j(vt,0,ut,kt,jt,At,.003,.001);for(let qt=0;qt<3;qt++)Ie(f,kt,jt,At,k(W,.46,1.37),ct*1.84+qt*2.14,k(W,-.49,.49),k(W,.029,.048),e0(W,2))}const J=new Ms,X=new st,O=new st,at=new st,et=new st,pt=new st,dt=new O0,rt=oe(228764);for(let nt=0;nt<Z.count;nt+=3){J.setFromAttributeAndIndices(Z,nt,nt+1,nt+2).getNormal(O);const Q=-O.x*$t.cx-O.z*$t.cz,ct=O.x*$t.ax+O.z*$t.az,vt=Math.max(.09,Q,-ct,.87*O.y),ut=Math.floor(5400*Math.sqrt(G)*J.getArea()*vt+R());for(let it=0;it<ut;it++){X.lerpVectors(J.a,J.b,R()).lerp(J.c,1-Math.sqrt(R()));const kt=X.y<.177;if(kt&&(X.y<.074||Q<.15))continue;const At=kt?rt:R;at.set(0,1,0),Math.abs(O.y)>.95&&at.set(1,0,0),at.cross(O).normalize().applyAxisAngle(O,At()*6.28).addScaledVector(O,k(At,.29,.96)).normalize(),et.crossVectors(at,O).normalize().applyAxisAngle(at,k(At,-.64,.64)),dt.makeBasis(et,at,pt.crossVectors(et,at));const[jt,qt]=Pe($t,X.x,X.z),Vt=Math.min(k(At,.037,.059),.88*(jt+1.356),.88*(-.818-qt)),It=e0(At,2).multiplyScalar(k(At,.65,1.31)+.48*Ue.smoothstep(X.y,.21,.39));It.r*=1.23,It.b*=.63,f.add(dt.scale(pt.setScalar(Vt)).setPosition(X),It)}}}{const W=oe(23582367),R=oe(21962245),Y=(Q,ct,vt)=>{const[ut,it]=lt($t,Q,ct);return new st(ut,vt,it)},Z=Q=>{ht(Q.map(([it,kt,At,jt])=>{const[qt,Vt]=Pe(We,...lt($t,it,kt));return[qt,Vt,At,jt]}),Sa);const[ct,vt,ut]=Q[Q.length-1];return Y(ct,vt,ut)},H=(Q,ct,vt,ut)=>j(Q.x,Q.y,Q.z,ct.x,ct.y,ct.z,vt,ut,Sa);Z([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const J=Z([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),X=Z([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),O=Z([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),at=[[J,-.862,.51,2.72],[J,-.96,.73,2.98],[J,-1.18,.64,3.18],[J,-1.29,.91,2.92],[J,-1.33,.37,3.14],[O,-1.13,1.09,3.22],[O,-1.39,.82,3.435],[O,-1.63,.51,3.43],[O,-1.71,1.1,3.16],[O,-1.89,.81,3.448],[X,-1.66,.56,2.81],[X,-1.93,.42,3.15],[X,-2.18,.59,3.01],[X,-2.12,.88,3.31],[X,-2.02,1.09,2.94],[X,-1.99,.56,2.76],[J,-1.21,.65,2.635],[O,-1.66,.69,3.2],[X,-1.99,.59,3.3]],et=new st;for(const[Q,ct,vt,ut]of at){const it=Y(ct,vt,ut);H(Q,it,k(W,.009,.015),.006);for(let kt=0;kt<12;kt++){const At=kt*2.4+k(W,-.44,.44),jt=k(W,.072,.213),qt=Q.clone().lerp(it,k(W,.26,.98)),Vt=ut+k(W,-.12,.186),It=Math.max(Math.min(Vt,qt.y)<2.98?.444:.22,vt+jt*Math.cos(At)),gt=Y(ct+jt*Math.sin(At),It,Vt);H(qt,gt,.004,.002);const Gt=Ue.smoothstep(Vt,2.68,3.49),wt=Math.round(42*G);for(let Mt=0;Mt<wt;Mt++){const _t=Math.sqrt((Mt+R())/wt);et.lerpVectors(qt,gt,_t);const Wt=Gt*_t,Ft=e0(R,R()<.39+.61*Wt?2:1).multiplyScalar(k(R,.73,1.48)+Wt*1.17);Ft.r*=1.05+.51*Wt,Ie(f,et.x,et.y,et.z,k(R,.38,2.65)-.29*Wt,At+2.4*Mt,R()*6.28,k(R,.05,.091),Ft)}}}const pt=Y(-1.64,.36,3.124),dt=Y(-1.48,-.05,3.018),rt=Y(-1.454,-.247,2.862);H(O,pt,.014,.011),H(pt,dt,.011,.009),H(dt,rt,.009,.008);const nt=oe(21962248);for(const[Q,ct,vt,ut]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const it=Y(Q,ct,vt);H(rt,it,.007,.004);for(let kt=0;kt<7;kt++){const At=2.4*kt,jt=rt.clone().lerp(it,k(nt,.31,.98)),qt=Y(Q+ut*Math.cos(At),ct+.038*Math.sin(At),vt+k(nt,-.107,.073));H(jt,qt,.003,.0015);const Vt=Math.round(34*G);for(let It=0;It<Vt;It++){et.lerpVectors(jt,qt,Math.sqrt((It+nt())/Vt));const gt=e0(nt,nt()<.39?2:1).multiplyScalar(k(nt,.73,1.48));Ie(f,et.x,et.y,et.z,k(nt,.87,2.73),At+It*2.4,nt()*6.28,k(nt,.043,.079),gt)}}}}{const W=oe(21962287),R=oe(22872197),Y=(rt,nt,Q)=>{const[ct,vt]=lt($t,rt,-Q);return new st(ct,nt,vt)},Z=(rt,nt,Q,ct)=>j(rt.x,rt.y,rt.z,nt.x,nt.y,nt.z,Q,ct),H=Y(1.13,.31,.34),J=Y(1.19,1.39,.27),X=Y(1.04,1.67,.236),O=Y(.82,2.08,.268);Z(H,J,.032,.022),Z(J,X,.022,.016),Z(X,O,.016,.011);const at=[[O,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[O,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[X,[[.81,1.92],[.69,1.86],[.65,1.61]]],[J,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[O,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[O,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[X,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[rt,nt]of at){let Q=rt;for(const[ct,[vt,ut]]of nt.entries()){const it=Y(vt,ut,k(W,.295,.359));Z(Q,it,.011-.0015*ct,.009-.0014*ct);const kt=ut>2.3?10:4;for(let At=0;At<kt;At++){const jt=Q.clone().lerp(it,(At+.5)/kt),qt=Y(vt+k(W,-.018,.098),ut+k(W,Math.abs(vt)<.46?-.01:-.075,.132),k(W,.326,.459));Z(jt,qt,.004,.0018);const Vt=new st;for(let gt=0;gt<Math.round(9*G);gt++)Vt.lerpVectors(jt,qt,R()),Ie(f,Vt.x,Vt.y,Vt.z,k(R,.42,2.41),gt*2.4,R()*6.28,k(R,.048,.103),e0(R,1));if(At%4===0)continue;const It=Zo(R);for(let gt=0;gt<Math.round(13*G);gt++)Vt.lerpVectors(jt,qt,k(R,.42,1)),Ie(p,Vt.x,Vt.y,Vt.z,R()*6,R()*6,R()*6,k(R,.027,.059),It.clone().multiplyScalar(k(R,.65,1.34)))}Q=it}}const et=oe(228741),pt=oe(219641),dt=[[O,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[O,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[X,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[X,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[O,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[O,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[O,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[rt,nt]of dt){let Q=rt;for(const[ct,vt]of nt){const ut=Y(ct,vt,k(et,.355,.452));Z(Q,ut,Q===rt?.016:.01,.007);for(let it=0;it<8;it++){const kt=Q.clone().lerp(ut,(it+.5)/8),[At]=Pe($t,kt.x,kt.z),jt=k(et,-.132,.205),qt=Y(At+k(et,-.094,.094),Math.max(Math.abs(At)<.6?2.56:0,kt.y+jt),k(et,.367,.592));Z(kt,qt,.004,.0015);const Vt=new st;for(let It=0;It<Math.round(24*G);It++)Vt.lerpVectors(kt,qt,pt()),Ie(f,Vt.x,Vt.y,Vt.z,k(pt,.32,2.7),It*2.4,pt()*6,k(pt,.046,.091),e0(pt).multiplyScalar(k(pt,.86,1.72)));if(et()<.17)for(let It=0;It<6;It++)Vt.lerpVectors(kt,qt,k(pt,.7,1)),Ie(p,Vt.x,Vt.y,Vt.z,pt()*6,pt()*6,pt()*6,k(pt,.026,.051),Zo(pt))}Q=ut}}}{const W=oe(22872196),R=new Jo(1,7),Y=R.getAttribute("position"),Z=Q=>Math.sign(Q)*Math.pow(Math.abs(Q),.58);for(let Q=0;Q<Y.count;Q++){const ct=Y.getX(Q),vt=Y.getY(Q),ut=Y.getZ(Q),it=.014*Math.sin(13*ct+9*ut+8*vt),kt=Z(vt),At=.068*Math.sin(5*ct+1.7*ut)+.044*Math.cos(8*ut-3*ct),jt=.86+.545*kt+(.5+.5*kt)*At,qt=Ue.smoothstep(kt,-.96,-.08),Vt=Ue.smoothstep(jt,.427,.62),It=Vt*Ue.smoothstep(ct,-.14,.75),gt=1.145+.125*qt+Z(ct)*(.47+.111*qt+it-.055*kt*kt)+It*(.269-.062*kt+.026*Math.cos(8*ut+4*vt)),Gt=-.56-.04*qt+Z(ut)*(.291+.024*qt+it-.052*kt*kt)-Vt*(.042+.029*Math.max(0,-ut))-.026*It,[wt,Mt]=lt($t,gt,Gt);Y.setXYZ(Q,wt,jt,Mt)}R.computeVertexNormals(),g.push(R);const H=new st,J=new st,X=Q=>{const ct=3*Math.floor(Q()*Y.count/3);H.fromBufferAttribute(Y,ct).lerp(J.fromBufferAttribute(Y,ct+1),Q()),H.lerp(J.fromBufferAttribute(Y,ct+2),1-Math.sqrt(Q()))};for(let Q=0;Q<Math.round(4900*G);Q++){if(X(W),H.y<.522)continue;const ct=Ue.smoothstep(H.y,.34,1.4),vt=e0(W,2).multiplyScalar(k(W,.75,1.46)+ct*.69);Ie(f,H.x,H.y,H.z,k(W,.12,2.36),Q*2.4,W()*6.28,k(W,.052,.082),vt)}const O=oe(22872143);for(let Q=0;Q<38;Q++){const ct=.783+.835*(Q+O())/38,vt=.303*Ue.smoothstep(ct,1.4,1.61),[ut,it]=lt($t,ct,k(O,-.909,-.849)),[kt,At]=lt($t,ct+vt+k(O,-.07,.117),k(O,-.995,-.944)),jt=k(O,.524,.736),qt=.471;j(ut,.349,it,ut,qt,it,.006,.004),j(ut,qt,it,kt,jt,At,.004,.002);for(let Vt=0;Vt<Math.round(37*G);Vt++){const It=O(),gt=e0(O,O()<.44?2:0).multiplyScalar(k(O,.82,1.51));Ie(l,ut+It*(kt-ut),qt+It*(jt-qt),it+It*(At-it),k(O,.31,2.24),Vt*2.4,O()*6,Math.min(.82*(qt+It*(jt-qt)-.425),k(O,.043,.079)),gt)}}const at=oe(25402196),et=oe(21962286);for(let Q=0;Q<340;Q++){X(et);const[ct,vt]=Pe($t,H.x,H.z);if(H.y<.76||ct>.89||vt>-.51)continue;const[ut,it]=lt($t,Math.max(.592,ct-k(et,.08,.175)),vt-.066),kt=H.y+k(et,-.018,.131);j(H.x,H.y,H.z,ut,kt,it,.005,.002);for(let At=0;At<Math.round(15*G);At++){const jt=et();Ie(l,H.x+(ut-H.x)*jt,H.y+(kt-H.y)*jt,H.z+(it-H.z)*jt,k(et,.27,2.1),At*2.4,et()*6,k(et,.045,.073),e0(et,2))}if(Q%2)for(let At=0;At<5;At++)Ie(l,ut,kt,it,et()*6,At*2.4,et()*6,k(et,.023,.045),e0(at,2))}const pt=oe(21962327);for(let Q=0;Q<192;Q++){X(pt);const[ct,vt]=Pe($t,H.x,H.z);if(H.y<.55||vt>-.77&&H.y<1.25)continue;const[ut,it]=lt($t,ct+k(pt,-.024,.024),Math.max(-1.023,vt-(vt<-.77?.044:.016))),kt=H.y+k(pt,.012,.061);j(H.x,H.y,H.z,ut,kt,it,.004,.002);const At=3+Math.floor(pt()*4),jt=vt<-.83&&ct>.89&&kt>.77&&kt<1.24&&(ct>1.58||Q%2===0),qt=Math.abs(ct-.85)<.035&&kt>1.3&&kt<1.4&&vt>-.86&&vt<-.68||Math.abs(ct-1.71)<.08&&kt>1.37&&vt>-.8&&vt<-.71;for(let Vt=0;Vt<At;Vt++){const It=k(pt,.68,1.25),gt=jt?new ve(.49*It,.63*It,.99*It):e0(at,2).multiplyScalar(It);qt&&gt.setRGB(.42*It,.56*It,.95*It),Ie(jt?u:l,ut,kt,it,k(pt,.15,2.45),Vt*2.4+Q,pt()*6.28,k(pt,.021,.044),gt)}}const dt=oe(22872146),rt=new Wd,nt=new Ms;rt.direction.set($t.cx,0,$t.cz);for(const[Q,ct]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[vt,ut]=lt($t,Q+k(dt,-.036,.051),-1.12);rt.origin.set(vt,ct-.052,ut);let it=1/0;for(let qt=0;qt<Y.count;qt+=3)nt.setFromAttributeAndIndices(Y,qt,qt+1,qt+2),rt.intersectTriangle(nt.a,nt.b,nt.c,!1,J)&&(it=Math.min(it,J.distanceTo(rt.origin)));if(!Number.isFinite(it))continue;rt.at(it,H);const[kt,At]=lt($t,Q,k(dt,-1.026,-1.011));j(H.x,H.y,H.z,kt,ct,At,.0038,.002);for(let qt=0;qt<8;qt++){const Vt=(qt+dt())*.096,It=e0(dt,2).multiplyScalar(k(dt,.83,1.38));Ie(l,H.x+Vt*(kt-H.x),H.y+Vt*(ct-H.y),H.z+Vt*(At-H.z),k(dt,.33,2.18),qt*2.4,dt()*6,k(dt,.029,.046),It)}const jt=4+Math.floor(4*dt());for(let qt=0;qt<jt;qt++){const Vt=2.4*qt,It=.025*Math.sqrt(qt/jt),[gt,Gt]=lt($t,Q+It*Math.cos(Vt),-1.036),wt=ct+It*Math.sin(Vt);j(kt,ct,At,gt,wt,Gt,.0016,.001);const Mt=k(dt,.89,1.38);Ie(u,gt,wt,Gt,k(dt,.69,1.84),k(dt,-.43,1.44),Vt,k(dt,.016,.027),new ve(.46*Mt,.61*Mt,1.04*Mt))}}}{const W=$t,R=oe(21962287),Y=oe(2287591),Z=new Jo(1,4),H=Z.getAttribute("position"),J=ct=>Math.sign(ct)*Math.pow(Math.abs(ct),.66);for(let ct=0;ct<H.count;ct++){const vt=H.getX(ct),ut=H.getY(ct),it=H.getZ(ct),kt=.018*Math.sin(7*vt+9*it+5*ut),At=1-.24*Ue.smoothstep(ut,-.36,.91),[jt,qt]=lt(W,-1-.035*ut+J(vt)*(.251+kt)*At,-.43+J(it)*(.134+kt)*At);H.setXYZ(ct,jt,.815+J(ut)*(.462+kt)-.044*vt+.028*it,qt)}Z.computeVertexNormals(),g.push(Z);const X=Z.getAttribute("normal"),O=new st,at=new st,et=new st,pt=new st,dt=new st,rt=new st,nt=new O0,Q=new Ms;for(let ct=0;ct<H.count;ct+=3){Q.setFromAttributeAndIndices(H,ct,ct+1,ct+2),et.fromBufferAttribute(X,ct);const vt=-et.x*W.cx-et.z*W.cz,ut=.18+.82*Ue.smoothstep(vt,-.45,.68),it=Math.floor(Q.getArea()*ut*2950*Math.sqrt(G)+R());for(let kt=0;kt<it;kt++){if(O.lerpVectors(Q.a,Q.b,R()).lerp(Q.c,1-Math.sqrt(R())),O.y<.458)continue;pt.set(0,1,0),Math.abs(et.y)>.94&&pt.set(1,0,0),pt.cross(et).normalize().applyAxisAngle(et,R()*Math.PI);const At=Ue.smoothstep(O.y+k(R,-.108,.108),.68,1.32),jt=Ue.smoothstep(.55*et.y+.36*vt+k(Y,-.42,.42),-.25,.93),qt=e0(R,2).multiplyScalar(k(R,.58,1.12)+.72*jt+.19*At);qt.r*=1.08+.34*jt,qt.b*=.61,O.y>1.17&&R()<.1&&qt.setRGB(.37,.13,.036);for(const Vt of[-1,1]){dt.copy(pt).multiplyScalar(Vt).applyAxisAngle(et,k(Y,-.51,.51)).addScaledVector(et,k(R,.26,1.08)),dt.y+=k(R,-.27,.31)+.54*At,dt.normalize(),rt.crossVectors(dt,et).normalize().applyAxisAngle(dt,k(R,-.78,.78)),nt.makeBasis(rt,dt,at.crossVectors(rt,dt));const It=k(R,.03,.051+.007*At)*(.93+.18*jt)*Ue.smoothstep(O.y,.39,.49);nt.scale(at.set(It*k(Y,.68,1.05),It,It)).setPosition(O),l.add(nt,qt.clone().multiplyScalar(k(R,.64,1.26)))}}}}s0(-138.08,90.62,-137.92,92.25,1.44,.8);for(const W of Np)s0(...W.from,...W.to,W.height,W.depth);for(const{at:[W,R],radius:Y,height:Z}of Vp){const H=Math.max(2,Math.round((Z-Y)/(Y*.4)));for(let J=0;J<H;J++)q(W,Y*.8+(Z-Y*1.65)*J/(H-1),R,Y*(.88+.12*Math.sin(Math.PI*(J+.6)/H)),230,0,f,.085);T.push({x:W,z:R,r:Y*.8})}for(const W of Fp)W.pollard?be(...W.at,W.height,W.crown,!0):je(...W.at,W.height,W.crown,W.lean);const Yo=oe(2680);for(const W of ou){const R=new Ks(W.path.map(H=>new st(...H)));for(let H=0;H<12;H++){const J=R.getPoint(H/12),X=R.getPoint((H+1)/12);j(J.x,J.y,J.z,X.x,X.y,X.z,.03-H*.0018,.0282-H*.0018)}const[Y,Z]=W.out;for(let H=0;H<W.leaves*G;H++){const J=Math.pow(Yo(),.75),X=R.getPoint(J),O=Yo()*Math.PI*2,at=W.spread*Math.sqrt(Yo())*(.65+.35*Math.sin(J*23)),et=Math.cos(O)*at,pt=Yo()*Math.min(.42,W.spread*.7),dt=X.x-Z*et+Y*pt,rt=X.y+Math.sin(O)*at,nt=X.z+Y*et+Z*pt;rt<.55||(Yo()<W.pink?Ie(p,dt,rt,nt,Yo()*6,Yo()*6,Yo()*6,k(Yo,.05,.08),Zo(Yo)):Ie(f,dt,rt,nt,Yo()*6,Yo()*6,Yo()*6,k(Yo,.1,.16),e0(Yo)))}}{const W=oe(220654),R=oe(220454),Y=(O,at,et)=>(j(O.x,O.y,O.z,at.x,at.y,at.z,et,et*.5),at),Z=new st,H=(O,at,et=!1,pt=1)=>{Y(O,at,.004);const dt=R()*Math.PI*2,rt=Math.ceil(5*Math.sqrt(G));for(let nt=0;nt<rt;nt++){Z.lerpVectors(O,at,(nt+.55)/rt);for(let Q=0;Q<3;Q++){const ct=e0(R,2).multiplyScalar(pt*k(R,.86,1.48));ct.r*=1.18,Ie(f,Z.x,Z.y,Z.z,k(R,.51,1.83),dt+2.094*Q+1.04*nt,k(R,-.54,.54),k(R,.075,.138),ct)}}if(et){const nt=new ve(.85,.046,.068);for(let Q=0;Q<4;Q++)Z.lerpVectors(O,at,1-.053*Q),Ie(u,Z.x,Z.y,Z.z,k(R,.4,1.6),dt+2.4*Q,.18,k(R,.023,.035),nt.clone().multiplyScalar(k(R,.81,1.25)))}},{inset:J,height:X=.9}=vr;for(const O of vr.edges){const{len:at,point:et}=Bs[O],pt=at-(O===2?.7:O===8?1.06:.18);for(let dt=O===4?.7:.25;dt<pt;dt+=k(W,.12,.28)){const[rt,nt]=et(dt,J+k(W,-.16,.16)),Q=new st(rt,So+X-.17,nt),ct=O===6?at-dt:O===7?dt:2,vt=.27+.73*Ue.smoothstep(ct,.17,.98),ut=(O===2&&dt>.52?.26:.15)*W(),it=Y(Q,Q.clone().add(new st(.03,(.16+ut)*vt,.01)),.009);for(let kt=0;kt<6;kt++){const At=kt*2.4+dt,jt=kt%2===0,qt=jt?Q.clone().lerp(it,.26+.1*kt):it,Vt=qt.clone().add(new st(.13*Math.cos(At),(k(W,.04,.19)+(jt?.06:0))*vt,.13*Math.sin(At)));H(qt,Vt,!1,jt?.66:.93)}}}for(const O of po.shrubs){if(O.kind!=="oleander")continue;const[at,et]=O.at,pt=O.scale,dt=new st(at,So-.02,et);for(let rt=0;rt<11;rt++){const nt=rt*2.4,Q=pt*k(W,.06,.36),ct=Y(dt,new st(at+Q*Math.cos(nt),So+pt*k(W,.89,1.33),et+Q*Math.sin(nt)),.017);D(ct.x,ct.y,ct.z,.16*pt,1.15);for(let vt=0;vt<12;vt++){const ut=nt+vt*2.4,it=pt*k(W,.09,.27),kt=ct.clone().add(new st(it*Math.cos(ut),pt*k(W,.05,.3),it*Math.sin(ut)));H(ct,kt,W()<.14)}}}for(const O of[2,4]){const{point:at,len:et}=Bs[O],pt=oe(220600+O),dt=(rt,nt,Q)=>{const[ct,vt]=at(O===2?et-rt:rt,J+nt);return new st(ct,So+Q,vt)};for(let rt=0;rt<15;rt++){const nt=rt*2.4,Q=.2+.046*rt,ct=Y(dt(.62,0,Q-.09),dt(.5,.14*Math.sin(nt),Q+.052),.008);for(let vt=0;vt<6;vt++){const ut=Q+k(pt,.08,.23);H(ct,dt(k(pt,.43,.55),k(pt,-.21,.21),ut))}}}}{const W=oe(22060409),R=oe(22060410),Y=(gt,Gt,wt,Mt)=>{const[_t,Wt]=Bs[gt].point(Gt,wt);return new st(_t,So+Mt,Wt)},Z=(gt,Gt,wt)=>(j(gt.x,gt.y,gt.z,Gt.x,Gt.y,Gt.z,wt,wt*.65),Gt),H=new ve(.75,.031,.038),J=new ve(.51,.57,.96),X=(gt,Gt,wt,Mt,_t)=>{Z(gt,Gt,.0045);const Wt=Math.ceil(5*Math.sqrt(G)),Ft=new st,Ut=e0(R,R()<.55?2:1).multiplyScalar(k(R,.79,1.46));Ut.r*=1.31,Ut.g*=.77;for(let se=0;se<Wt;se++){Ft.lerpVectors(gt,Gt,(se+.7)/Wt);for(const ce of[-1,1])Ie(l,Ft.x,Ft.y,Ft.z,Mt+k(R,-.46,.46),wt+ce*k(R,.31,1.22),k(R,-.55,.55),k(R,.068,.099),Ut.clone().multiplyScalar(k(R,.83,1.32)));_t&&se>=Wt-3&&Ie(u,Ft.x,Ft.y,Ft.z,k(R,.64,1.66),wt+k(R,-1.3,1.3),se*1.4,k(R,.025,.046),_t)}};for(const[gt,Gt,wt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:Mt,dz:_t}=Bs[gt],Wt=Math.atan2(-_t,Mt),Ft=Y(gt,Gt,.43,k(W,.27,.51)),Ut=Z(Ft,Y(gt,Gt,.075,k(W,.213,.285)),.011),se=k(W,-.074,.074),ce=Z(Ut,Y(gt,Gt+se,-.104,.182),.008);for(const xe of[-1,0,1]){const _e=Gt+se+xe*k(W,.062,.126),He=.06+wt+(xe===0?0:k(W,.015,.074));X(ce,Y(gt,_e,-.15,He),Wt+xe*.75,k(W,1.43,2.46)+(.075-wt)*4)}}const O=po.shrubs.find(gt=>gt.id==="np-terrace-oleander-1"),[at,et]=O.at,pt=oe(22061125),dt=new st(at,So-.02,et);for(let gt=0;gt<11;gt++){const Gt=gt*2.4,wt=k(pt,.1,.355),Mt=k(pt,1.31,1.87),_t=(se,ce)=>new st(at+se*Math.cos(Gt),So+ce,et+se*Math.sin(Gt)),Wt=Z(dt,_t(wt*.45,.79),.023),Ft=Z(Wt,_t(wt,Mt-.3),.015),Ut=Z(Ft,_t(wt*.91,Mt),.009);for(let se=0;se<12;se++){const ce=Ft.clone().lerp(Ut,se/11),xe=Gt+se*2.4,_e=k(pt,.1,.207),He=ce.clone().add(new st(_e*Math.cos(xe),k(pt,.033,.208),_e*Math.sin(xe)));X(ce,He,Math.PI/2-xe,k(pt,.46,1.53),se>5&&pt()<.26?H:void 0)}}const rt=Bs[16],nt=Math.atan2(rt.dz,-rt.dx),Q=(gt,Gt,wt=.32)=>Y(16,rt.len+gt,wt,Gt);let ct=Q(.37,-.02);const vt=oe(22060438);for(let gt=1;gt<=11;gt++){const Gt=1.91*(gt+k(vt,-.23,.16))/11,wt=ct;ct=Z(wt,Q(.37+.063*Math.sin(gt*1.6),Gt),.026-.0014*gt);for(let Mt=0;Mt<5;Mt++){const _t=(gt*5+Mt)*2.4,Wt=k(vt,.68,1),Ft=wt.clone().lerp(ct,k(vt,.08,.97)),Ut=.37+.215*Wt*Math.cos(_t),se=.39+.133*Wt*Math.sin(_t),ce=Math.min(1.95,Ft.y-So+k(vt,.06,.26)),xe=Q(Ut,ce,se);X(Ft,xe,nt+_t,.81);for(const _e of[-1,1]){const He=Q(Ut+_e*k(vt,.036,.084),Math.min(2.04,ce+k(vt,-.075,.174)),se+k(vt,-.035,.047));X(xe,He,nt+_t+_e*.83,k(vt,.48,1.88),gt>3&&vt()<.44?J:void 0)}}}for(let gt=1;gt<=9;gt++){const Gt=.37-.16*gt;ct=Z(ct,Q(Gt,2.025+.024*Math.sin(gt)),.011);for(let wt=0;wt<5;wt++){const Mt=Q(Gt+k(W,-.11,.08),k(W,1.78,2.04),k(W,.285,.47));X(ct,Mt,nt+k(W,-1.51,1.51),2.16,W()<.24?J:void 0)}}const ut=oe(22060960),it=oe(22060961),kt=Q(.54,-.025,.59),At=new ve(.93,.92,.92);for(const[gt,Gt,wt,Mt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const _t=Z(kt,Q(gt,Gt,wt),.012+.018*Mt);D(_t.x,_t.y,_t.z,Mt*.72,1.23);const Wt=k(ut,-.087,.085);for(let Ft=0;Ft<17;Ft++){const Ut=Ft*2.4+Gt*7,se=k(ut,-.6,1),ce=Mt*Math.sqrt(1-se*se)*k(ut,1.04,1.38),xe=Q(gt+ce*Math.cos(Ut)+Wt*se,Gt+Mt*se*1.38,wt+ce*Math.sin(Ut)),_e=Gt>.36&&ut()<(Gt>1?.64:.29);if(X(_t,xe,nt+Ut,k(ut,.48,1.54),_e?ut()<.35?At:J:void 0),_e&&se>-.35){const He=xe.clone().sub(_t).normalize(),Be=it()<.42?4:2;for(let De=0;De<Be;De++){const $e=Ut+De*2.4,Qe=xe.clone().addScaledVector(He,k(it,.024,.041));Qe.x+=.021*Math.cos($e),Qe.z+=.021*Math.sin($e),Qe.y+=k(it,-.012,.012),Z(xe,Qe,.0018),Ie(u,Qe.x,Qe.y,Qe.z,k(it,.62,1.63),$e,k(it,-.55,.55),k(it,.028,.042),it()<.49?At:J)}}}}const jt=oe(22040670);for(const{joint:gt,side:Gt,node:wt}of ge){const Mt=gt.y>3.81,_t=gt.y<2.87,Wt=Gt<0?.024:-.114,Ft=Z(gt,wt(Wt,gt.y+.063,.28),.013);if(Mt||_t){const Ut=Z(Ft,wt(.16,gt.y+.034,.47),.009),se=Mt?.134:.107;D(Ut.x,Ut.y,Ut.z,se,.92);for(let ce=0;ce<19;ce++){const xe=ce*2.4,_e=wt(.21+.162*Math.cos(xe),gt.y+k(jt,-.034,.144),.52+.172*Math.sin(xe));X(Ut,_e,xe,k(jt,.5,1.79))}}for(let Ut=0;Ut<12;Ut++){const se=k(jt,-.052,.207),ce=Mt||_t?k(jt,.064,.42):Wt+k(jt,-.032,.022),xe=wt(ce,gt.y+se,k(jt,.35,.62));Z(Ft,xe,.005);const _e=Math.ceil(8*Math.sqrt(G)),He=(Mt||gt.y>3.46||_t)&&jt()<(Mt?.72:.28),Be=Ut*2.4;for(let De=0;De<_e;De++){const $e=Ft.clone().lerp(xe,(De+.72)/_e);Ie(l,$e.x,$e.y,$e.z,k(R,.48,1.91),Be+2.4*De,k(R,-.63,.63),k(R,.058,.088),e0(R,1)),De%2===0&&Ie(l,$e.x,$e.y,$e.z,k(R,.9,2.19),Be+2.4*De+Math.PI,k(R,-.55,.55),k(R,.059,.087),e0(R,2)),He&&De>=_e-3&&Ie(p,$e.x,$e.y,$e.z,R()*6,Be+2.4*De,R()*6,k(R,.04,.059),Zo(R))}}}const qt=oe(22060755),Vt=Y(0,.47,.48,-.025),It=Z(Vt,Y(0,.38,.44,.31),.024);for(const[gt,Gt,wt,Mt]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const _t=Z(It,Y(0,Math.max(.09,gt*.82),.22,Math.max(.3,wt*.83)),.014),Wt=Z(_t,Y(0,gt,Gt,.27+Math.max(0,wt*.66)),.009),Ft=Z(Wt,Y(0,gt,Gt,wt),.007);for(let Ut=0;Ut<12;Ut++){const se=Ut<4?_t.clone().lerp(Wt,(Ut+1)/4):Wt.clone().lerp(Ft,(Ut-3)/8),ce=Ut*2.4+gt*3,xe=k(qt,.086,.164),_e=se.clone().add(new st(xe*Math.cos(ce),k(qt,-.095,.17),xe*Math.sin(ce)));if(_e.y<So+.17&&(Gt<0?_e.x=Math.max(_e.x,Y(0,gt,-.085,0).x):_e.z=Math.max(_e.z,Y(0,-.09,Gt,0).z)),X(se,_e,ce,k(qt,.46,2.43)),qt()<Mt){const He=Zo(qt);for(let Be=0;Be<5;Be++){const De=se.clone().lerp(_e,.6+.1*Be);Ie(p,De.x,De.y,De.z,qt()*6,Be*2.4,qt()*6,k(qt,.038,.064),He)}}}}}const Pc=new Cr(1,1,2,6),Ac=Pc.getAttribute("position");for(let W=0;W<Ac.count;W++){const R=Math.floor(W/3)/6,Y=Ac.getX(W)*(.54+.65*Math.sin(Math.PI*R))*(1-.98*R**5);Ac.setXYZ(W,Y,R,-.19*R*R+.018*Math.abs(Y))}Pc.computeVertexNormals();const er=Th.find(W=>W.id==="o13");T.push({x:er.x,z:er.z,r:.3});const[Xh,Zh]=Pe(Re,er.x+nc[0],er.z+nc[1]),fl=(W,R)=>Math.hypot(W+Xh,R-Zh)-.28,Ic=(W,R)=>W-6.46-.75*Math.max(0,R-2.4);(()=>{const W=oe(3170755),R=oe(3170756),Y=(at,et,pt)=>{const[dt,rt]=lt(Re,-at,et);return new st(dt,pt,rt)},Z=(at,et,pt)=>(j(at.x,at.y,at.z,et.x,et.y,et.z,pt,pt*.43),et),H=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],J=oe(3170180),X=oe(3169075),O=new st;for(const[at,et,pt]of H){const dt=et>2.2,rt=Z(Y(at,et,-.009),Y(at,et,pt*.21),.008),nt=W()*Math.PI*2,Q=W()>.45,ct=(vt,ut)=>Math.min(ut-1.185-.038*vt,Ic(vt,ut)*.8,fl(vt,ut),3.36-ut,8.78-vt,dt?ut-2.09:Math.hypot(7.28-vt,Math.max(0,1.66-ut))-.255);for(let vt=0;vt<12;vt++){const ut=nt+vt*2.4,it=k(X,.145,.224),kt=at+Math.cos(ut)*it,At=et+Math.sin(ut)*it;if(ct(kt,At)<.044)continue;const jt=Z(rt,Y(.38*at+.62*kt,.38*et+.62*At,pt*k(X,.28,.56)),.005),qt=Z(jt,Y(kt,At,k(X,.016,.082)),.003),Vt=Math.ceil(12*Math.sqrt(G));for(let It=0;It<Vt;It++){O.lerpVectors(jt,qt,(It+X())/Vt);const[gt,Gt]=Pe(Re,O.x,O.z),wt=Math.min(.85*ct(-gt,Gt),O.y+.024,k(X,.072,.127));if(wt<.023)continue;const Mt=e0(X,2).multiplyScalar(k(X,.36,.73));Mt.g*=.79,Ie(m,O.x,O.y,O.z,k(X,.75,2.61),ut+It*2.4,X()-.5,wt,Mt)}}for(let vt=0;vt<10;vt++){const ut=nt+vt*2.4,it=at<7&&et<1.68&&vt%3===1,kt=k(W,.128,.215)+(it?.058:0),At=at+kt*Math.cos(ut),jt=Math.max(6.53,dt?At:Math.min(it?7.012:6.964,At)),qt=Math.max(dt?2.17:1.221+.038*jt,et+kt*Math.sin(ut));if(fl(jt,qt)<.087||Ic(jt,qt)<.095)continue;const Vt=vt%3!==0,It=pt*k(W,Vt?.84:.34,Vt?1.09:.71)+(Vt?.031:0),gt=Z(rt,Y(jt,qt,It),.0036);for(let Gt=0;Gt<13;Gt++){O.lerpVectors(rt,gt,k(R,.19,Vt?.93:.99));const[wt,Mt]=Pe(Re,O.x,O.z),_t=Math.min(ct(-wt,Mt),O.y);if(_t<=.018)continue;const Wt=e0(R,1).multiplyScalar(k(R,.81,1.54));Wt.r*=1.61,Wt.g*=.81,Wt.b*=1.22,Ie(m,O.x,O.y,O.z,k(R,.51,2.13),ut+Gt*2.4,k(R,-.65,.65),Math.min(.86*_t,k(R,.082,.143)),Wt)}if(R()<(Vt?Q?.97:.82:.45)){const Gt=(Q?new ve(1.35,.238,1.34):new ve(.89,.104,.91)).multiplyScalar(k(R,.78,1.04)),wt=k(R,.024,.037);Ie(u,gt.x,gt.y,gt.z,k(R,.12,.66),ut,k(R,-.46,.46),wt,Gt.clone().multiplyScalar(.31));for(let Mt=0;Mt<4;Mt++){const _t=ut+1.57*Mt,Wt=wt*.44,Ft=Ue.smoothstep(Math.cos(_t+3*jt-2*qt),.12,.92),Ut=Gt.clone().lerp(new ve(1.92,.94,1.72),.86*Ft);Ie(u,gt.x+Wt*Math.sin(_t),gt.y+.011,gt.z+Wt*Math.cos(_t),k(J,.41,1.19),_t,.25,wt*.66,Ut.multiplyScalar(k(J,.76,1.35)))}(it||vt%4===1)&&J()>.29&&(O.lerpVectors(rt,gt,k(J,.68,.83)),Ie(u,O.x,O.y,O.z,k(J,.21,.73),ut,.35,k(J,.022,.034),Gt.clone().multiplyScalar(.68)))}}}})();{const W=oe(31692207);for(const[R,Y,Z]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[H,J]=lt(Re,-R,Y);j(H,-.018,J,H,.11,J,.083,.062);for(let X=0;X<33;X++){const O=X/32,at=O*1.42+k(W,.12,.24),et=X*2.4,pt=Re.cx*Math.sin(et)+Re.cz*Math.cos(et),dt=-Re.ax*Math.sin(et)-Re.az*Math.cos(et),rt=Math.min(pt<0?(Y-2.13)/-pt:1,dt<.75*Math.max(pt,0)?Ic(R,Y)/(.75*Math.max(pt,0)-dt):1),nt=Math.min(Z*k(W,.81,1.06),rt*.81);ls.set(at,et,k(W,-.24,.24),"YXZ"),ao.compose(Eo.set(H,.104-.06*O,J),is.setFromEuler(ls),co.set(nt*1.94,nt,nt));const Q=new ve(.126,.227,.181).lerp(new ve(.095,.12,.048),O**3);d.add(ao,Q.multiplyScalar(k(W,.68,1.34)))}}}const pl=new J0(k0.geo,t.leaves),ul=new J0(k0.geo,t.leaves),ml=new J0(Nu(),t.bracts,!1),or=new J0(new Jo(1),t.bracts,!1),Kh=(W,R,Y,Z)=>{const H=new As().setFromEuler(new Rr(R,Y,0,"YXZ")),J=W.x*11+W.z*7,X=(O,at,et,pt,dt,rt,nt,Q,ct)=>{Eo.set(at,et,pt).multiplyScalar(Z).applyQuaternion(H).add(W),is.setFromAxisAngle(co.set(0,1,0),dt).premultiply(H),O.add(ao.compose(Eo,is,co.set(rt,nt,Q).multiplyScalar(Z)),ct)};X(u,0,.11,0,J,.29,.2,.29,new ve(.187,.004,.018));for(let O=0;O<5;O++){const at=J+O*Math.PI*2/5,et=Math.sin(3*at);X(ml,0,0,0,at,.953+.047*et,.95+.21*Math.cos(at),.98+.063*et,new ve(.8,.017,.032).multiplyScalar(.93+.21*et))}X(or,0,.016,0,0,.143,.097,.143,new ve(.18,.003,.012)),X(or,0,.397,0,0,.046,.47,.046,new ve(.97,.12,.043));for(let O=0;O<12;O++){const at=J+O*2.4;X(or,.053*Math.sin(at),.52+O*.021,.053*Math.cos(at),at,.042,.049,.055,O>9?new ve(1.26,.13,.034):new ve(1.42,.77,.088))}};for(const[W,R]of Tu.entries()){const Y=E?.8:G,Z=oe(31692017+W),H=_t=>.29+.71*Ue.smoothstep(_t,.55,1.13),J=oe(31692207+W),X=oe(22073169+W),O=oe(31691701+W),at=oe(3169123+W),et=new st,pt=new st,dt=new st,rt=R.map(([_t,Wt])=>new q0(_t,Wt)),nt=rt.slice(1).map((_t,Wt)=>_t.clone().sub(rt[Wt]).normalize()),Q=rt.map((_t,Wt)=>{const Ft=nt[Math.max(Wt-1,0)],Ut=nt[Math.min(Wt,nt.length-1)],se=1/(1+Ft.dot(Ut));return new q0(-Ft.y-Ut.y,Ft.x+Ut.x).multiplyScalar(se)}),ct=[{p:rt[0],offset:Q[0],s:0}];let vt=0;for(let _t=0;_t<nt.length;_t++){const Wt=rt[_t].distanceTo(rt[_t+1]),Ft=Math.ceil(Wt/.094);for(let Ut=1;Ut<=Ft;Ut++)ct.push({p:rt[_t].clone().lerp(rt[_t+1],Ut/Ft),offset:Q[_t].clone().lerp(Q[_t+1],Ut/Ft),s:vt+Wt*Ut/Ft});vt+=Wt}const ut=oe(31690344+W),it=Array.from({length:Math.ceil(vt/.54)+2},()=>ut()),kt=ct.map(({s:_t})=>{const Wt=_t/.54,Ft=Math.floor(Wt),Ut=Ue.lerp(it[Ft],it[Ft+1],Ue.smoothstep(Wt-Ft,0,1));return{open:Ut,height:.491+Ut**3*(W?.104:.152)+k(ut,-.014,.024),lean:k(ut,-.025,.025)}}),At=oe(31690917+W),jt=oe(31690918+W),qt=(_t,Wt,Ft,Ut)=>j(_t.x,_t.y,_t.z,Wt.x,Wt.y,Wt.z,Ft,Ut,P);for(let _t=1;_t<ct.length;_t+=2+Math.floor(3*At())){const{p:Wt,offset:Ft,s:Ut}=ct[_t],se=Ft.clone().normalize(),ce=($e,Qe,d0)=>{const w0=Ue.clamp($e,-Ut-.038,vt-Ut+.038);return new st(Wt.x+w0*se.y+Qe*se.x,d0,Wt.y-w0*se.x+Qe*se.y)},xe=ce(0,k(At,-.072,.072),.442),_e=ce(k(At,-.057,.057),k(At,-.082,.082),k(At,.5,.6)),He=k(At,.025,.041);qt(xe,_e,He,He*.84);const{open:Be,height:De}=kt[_t];for(let $e=0;$e<5;$e++){const Qe=$e*2.4+Ut+k(At,-.52,.52),d0=Math.sin(Qe),w0=Math.cos(Qe),u0=ce(d0*.146,w0*.138,k(At,.558,.711)),b0=ce(d0*.251,w0*.164,k(At,.946,1.075));qt(_e,u0,He*.53,.011),qt(u0,b0,.011,.006);const ro=ce(d0*.32-w0*.091,w0*.22+d0*.063,Math.max(.539,De+k(jt,-.04,.226)));qt(u0,ro,.009,.004);for(let uo=0;uo<2;uo++){const zo=u0.clone().lerp(ro,k(jt,.48,1)),Xo=k(jt,.155,.262)*(uo===0||w0>0?1:-1),ta=d0*.287+k(jt,-.19,.18),sr=ce(ta,Xo,Math.max(.515,ro.y+k(jt,-.166,.123)));if(qt(zo,sr,.005,.002),jt()<Be*.37)continue;const nr=Math.ceil((16-5*Be)*Math.sqrt(Y));for(let ea=0;ea<nr;ea++){const tn=zo.clone().lerp(sr,k(jt,.29,1)),td=Math.min(tn.y-.468,k(jt,.061,.103)),ed=k(jt,.48,2.79),od=jt()-.5,bl=e0(jt,2).multiplyScalar(k(jt,.18,.47)).lerp(new ve(.036,.039,.027),.41);if(E){const sd=-(se.x*Re.ax+se.y*Re.az)*Xo;if(Z()>(sd>.02?1:.61))continue;bl.multiplyScalar(H(tn.y))}Ie(l,tn.x,tn.y,tn.z,ed,Qe+ea*2.4,od,td,bl)}}}}const Vt=new Ko(2,2,2,ct.length-1,8,8).toNonIndexed(),It=Vt.getAttribute("position"),gt=new Float32Array(It.count);for(let _t=0;_t<It.count;_t++){const Wt=Math.round((It.getX(_t)+1)*.5*(ct.length-1)),{p:Ft,offset:Ut,s:se}=ct[Wt],ce=.5*(It.getY(_t)+1),xe=It.getZ(_t),_e=Math.min(se,vt-se);gt[_t]=_e;const He=1-Ue.smoothstep(_e,0,.32),Be=Ue.smoothstep(ce,0,.28),{height:De,lean:$e,open:Qe}=kt[Wt],d0=De+.042*xe*xe+xe*($e+.034*Qe),w0=.134+$e*(1-ce)+Be*(.109+.015*Math.sin(8*se+2*xe)+.012*Math.sin(25*se+9*ce)-.029*ce**7),u0=w0*Math.sqrt(Math.max(0,1-xe*xe))*He,b0=(W===0&&se<vt*.5?.098:.153)*(1-Ue.smoothstep(_e,0,.68)),ro=se<vt*.5?b0-u0:u0-b0,uo=se<vt*.5?nt[0]:nt[nt.length-1],zo=1.382+.031*Math.sin(3.42*se+W)+.022*Math.cos(10*se+xe)-.054*xe**6-.046*He;It.setXYZ(_t,Ft.x+uo.x*ro+Ut.x*xe*w0,d0+(zo-d0)*ce,Ft.y+uo.y*ro+Ut.y*xe*w0)}Vt.computeVertexNormals(),g.push(Vt);const Gt=new Ms,wt=new st,Mt=new st;for(let _t=0;_t<It.count;_t+=3){Gt.setFromAttributeAndIndices(It,_t,_t+1,_t+2),Gt.getNormal(wt);const Wt=-(wt.x*Re.ax+wt.z*Re.az),Ft=Wt>.63&&Math.abs(wt.y)<.69&&Math.min(gt[_t],gt[_t+1],gt[_t+2])>.28,Ut=Math.floor(Gt.getArea()*(wt.y<-.6||Wt<-.33?154:694)*Y+J());for(let se=0;se<Ut;se++){Mt.lerpVectors(Gt.a,Gt.b,J()).lerp(Gt.c,1-Math.sqrt(J()));const ce=.5+.3*Math.sin(4*Mt.x+6*Mt.z)+.2*Math.cos(10*Mt.z+7*Mt.x),xe=Math.sin(14*Mt.x+7*Mt.z-13*Mt.y),_e=J()<.067+.12*ce+.163*Math.max(0,wt.y),He=T0(Mt,_e,J(),!0),Be=Ft?N0(Mt):0;He.multiplyScalar((.27+.47*Mt.y)*(.52+.86*ce)*(.92+.15*xe)*(1-.44*Be));const De=Ft?Math.cos(8*Mt.x-10*Mt.z+5*Mt.y)*Math.sin(14*Mt.y+6*Mt.z):0,$e=(_e?.84:1.79)+.44*xe+k(J,-.61,.61)+De*.45,Qe=Math.atan2(wt.x,wt.z)+.78*xe+k(J,-.89,.89),d0=Math.min(Mt.y-.47,(_e?k(J,.028,.066):k(J,.039,.087))*(1-.39*Be)),w0=k(J,-.93,.93);if(E&&He.multiplyScalar(H(Mt.y)),(!E||_e||Wt>.43||wt.y>.46||Z()<.36)&&Ie(Wt>.43||_e?k0:l,Mt.x,Mt.y,Mt.z,$e,Qe,w0,d0,He),Ft&&Mt.y>.604&&Mt.y<1.34){Mt.y>.68&&Mt.y<1.23&&at()<.048+.19*Be&&_0(Mt,wt,!0,at);const u0=O()<.5?-1:1,b0=O()<.41?2:1;for(let ro=0;ro<b0;ro++){const uo=u0*(ro?-1:1)*k(O,1.08,2.77);et.set(0,1,0).projectOnPlane(wt).normalize().applyAxisAngle(wt,uo).addScaledVector(wt,k(O,.44,.91)).normalize(),pt.crossVectors(et,wt).normalize().applyAxisAngle(et,k(O,-.52,.52)),dt.crossVectors(pt,et);const zo=k(O,.044,.093)*(1-.47*Be)*(1+.21*De);ao.makeBasis(pt,et,dt).scale(co.set(zo*k(O,.76,1.34),zo,zo*(1+.38*xe))).setPosition(Mt);const Xo=T0(Mt,O()<.11,O(),!0);if(E){if(ro&&zo<.079)continue;Xo.multiplyScalar(H(Mt.y))}pl.add(ao,Xo.multiplyScalar((.38+.4*Mt.y)*(.61+.67*ce)*(1-.37*Be)))}}if(Ft&&Mt.y>.68&&Mt.y<.87&&Do()<.12+.23*De){const u0=new st(wt.x*.47,-1,wt.z*.47).addScaledVector(new st(wt.z,0,-wt.x),k(Do,-.69,.69)).normalize(),b0=Mt.clone().addScaledVector(u0,k(Do,.068,.139));qt(Mt,b0,.0033,.0012);for(let ro=0;ro<6;ro++){const uo=Mt.clone().lerp(b0,(ro+1)/6),zo=u0.clone().applyAxisAngle(wt,(ro%2?1:-1)*k(Do,.24,1.36)),Xo=zo.clone().cross(wt).normalize().applyAxisAngle(zo,k(Do,-.67,.67)),ta=Math.min(k(Do,.042,.086),(uo.y-.478)*.88);ao.makeBasis(Xo,zo,Xo.clone().cross(zo)).scale(co.set(ta*k(Do,.84,1.18),ta,ta)).setPosition(uo),H0.add(ao,T0(uo,!1,Do(),!0).multiplyScalar(E?.78*H(uo.y):.78))}}if(!W&&Mt.y>1.09&&wt.y>.26&&X()<.008){const u0=Mt.clone().addScaledVector(wt,.065),b0=Math.atan2(wt.x,wt.z),ro=new st(Math.cos(b0),0,-Math.sin(b0)),uo=Mt.clone().lerp(u0,.48).addScaledVector(ro,.009);qt(Mt,uo,.005,.004),qt(uo,u0,.004,.003);for(const zo of[-1,1]){const Xo=uo.clone().addScaledVector(ro,.023*zo).addScaledVector(wt,.011);qt(uo,Xo,.0027,.0014),Ie(ul,Xo.x,Xo.y,Xo.z,1.29,b0+zo*1.24,.18*zo,.043,new ve(.092,.137,.046))}Kh(u0,k(X,.48,1.37),b0,k(X,.044,.062))}}}}{const W=oe(317029740),R=(dt,rt,nt)=>{const[Q,ct]=lt(Re,dt,rt);return new st(Q,nt,ct)},Y=(dt,rt,nt)=>(j(dt.x,dt.y,dt.z,rt.x,rt.y,rt.z,nt,nt*.57),rt),Z=(dt,rt,nt)=>{const Q=W()*Math.PI*2;for(let ct=0;ct<5;ct++){const vt=nt?new ve(.145,.196,.057):new ve(.04,.086,.041);Ie(m,dt.x,dt.y,dt.z,k(W,.68,2.19),Q+ct*2.4,k(W,-.68,.68),rt*k(W,.67,1.19),vt.multiplyScalar(k(W,.68,1.43)))}},H=(dt,rt,nt)=>{const Q=dt.clone().lerp(rt,.58);Q.y+=.082,Y(dt,Q,.009),Y(Q,rt,.006);for(let ct=0;ct<9;ct++){const vt=ct<4?dt.clone().lerp(Q,.19+.2*ct):Q.clone().lerp(rt,(ct-4)*.25),ut=ct*2.4+W(),it=vt.clone().add(new st(nt*Math.cos(ut),k(W,-.105,.146),nt*Math.sin(ut)));if(Y(vt,it,.003),Z(it,.125,ct>6),Z(it.clone().lerp(vt,.52),.103,!1),ct<3||W()<.2)continue;const kt=new ve(k(W,.42,.78),.021,k(W,.3,.62));for(let At=0;At<Math.ceil(6*Math.sqrt(G));At++){const jt=it.clone().lerp(vt,k(W,0,.46));jt.x+=k(W,-.033,.033),jt.z+=k(W,-.032,.032),Ie(p,jt.x,jt.y,jt.z,k(W,.33,2.66),At*2.4,W()*6,k(W,.029,.055),kt.clone().multiplyScalar(k(W,.66,1.34)))}}},J=R(-.152,-1.31,2.285),X=R(.064,-1.128,2.62),O=R(-.205,-1.745,2.285);for(const[dt,rt,nt]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])H(rt<-1.69?O:J,R(dt,rt,nt),.139);for(const[dt,rt,nt]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])H(X,R(dt,rt,nt),.115);H(R(.005,1.16,2.555),R(-.15,1.49,2.83),.15);for(let dt=0;dt<17;dt++){const rt=2.4*dt,nt=R(-.38,-1.79,.013),Q=Y(nt,R(-.44-.173*Math.cos(rt),-1.79+.27*Math.sin(rt),k(W,.119,.314)),.007);Z(Q,.112,!0),Z(Q.clone().lerp(nt,.36),.1,!1)}const at=(dt,rt,nt,Q,ct)=>{const vt=R(dt,rt,nt),ut=Y(vt,R(dt+.019,rt-.035,nt+.36*ct),.023);for(let it=0;it<23;it++){const kt=it*2.4,At=Q*k(W,.36,1),jt=R(dt+At*Math.sin(kt),rt+At*Math.cos(kt),nt+ct*k(W,.45,1));Y(ut,jt,.006);for(let qt=0;qt<4;qt++)Z(jt.clone().lerp(ut,.19*qt),.105,it%4===0)}};at(-.49,-3.975,0,.276,.397),at(-.55,-4.53,0,.33,.534),at(-.43,-1.78,.015,.213,.295);const et=oe(3170175),pt=(dt,rt,nt)=>{const Q=dt.clone().lerp(rt,.61);Q.y+=k(et,.024,.079),Y(dt,Q,.009),Y(Q,rt,.005);const ct=Math.ceil(19*Math.sqrt(G));for(let vt=0;vt<ct;vt++){const ut=Q.clone().lerp(rt,et()),it=Math.min(ut.y-.51,k(et,.043,.082)),kt=new ve(.058,.078,.043).multiplyScalar(k(et,.27,.94));Ie(k0,ut.x,ut.y,ut.z,k(et,1.37,2.66),nt+k(et,-1.25,1.25),et()-.5,it,kt)}};for(let dt=0;dt<9;dt++){const rt=-.52-.371*dt,nt=1.77+k(W,-.045,.045),Q=Y(R(rt,nt,.455),R(rt+.05,nt-.026,.637),k(W,.021,.038));for(let ct=0;ct<(dt===5?1:4);ct++){const vt=R(rt+k(et,-.16,.1),k(et,1.368,1.465),k(et,.558,.686));pt(Q,vt,Math.atan2(-Re.cx,-Re.cz))}for(let ct=0;ct<5;ct++){const vt=R(rt+k(W,-.2,.2),nt+k(W,-.22,.24),k(W,.73,.88));Y(Q,vt,.014),ct%2===0&&Z(vt,.078,!1)}}for(let dt=0;dt<5;dt++){const rt=1.57+dt*.099,nt=R(-3.55-.107*Math.sin(dt*.79),rt,.45),Q=Y(nt,R(-3.671,rt+k(W,-.074,.074),k(W,.53,.608)),.028);for(let ct=0;ct<4;ct++){const vt=Y(Q,R(k(W,-3.88,-3.61),rt+k(W,-.122,.122),k(W,.69,.79)),.016);ct%2&&Z(vt,.084,!1);const ut=(dt+W())*Math.PI/5,it=R(-3.6-.318*Math.sin(ut),1.775-.315*Math.cos(ut),k(W,.55,.68));Y(Q,it,.007),dt!==2&&ct%2&&pt(Q,it,Math.atan2(-Re.ax,-Re.az));const kt=Math.ceil((dt===2?5:16)*Math.sqrt(G));for(let At=0;At<kt;At++){const jt=it.clone().lerp(Q,k(W,0,.56));Ie(k0,jt.x,jt.y,jt.z,k(W,.32,2.46),At*2.4,W()-.5,Math.min(k(W,.056,.09),jt.y-.51),e0(W,1).multiplyScalar(k(W,.37,.83)))}}}}for(const W of[pl,ul,C0,H0])for(let R=0;R<W.mats.length;R++)k0.mats.push(W.mats[R]),k0.cols.push(W.cols[R]);Au({deckRow:[m0.x0+.6,Fl,m0.z1-.55],leaf:f,hedge:l,bract:p,flower:u,cores:g,density:G,place:Ie,trunk:j});const vl=new J0(Pc,t.fronds);{const W=oe(22040816),R=(H,J,X,O,at)=>{const et=Bs[10],pt=ht([0,.43,1].map(dt=>{const[rt,nt]=et.point(H+at*dt*dt,J+.065*dt),[Q,ct]=Pe(We,rt,nt);return[Q,ct,So-.04+(X+.04)*dt,.049-.022*dt]}),y);for(let dt=0;dt<102;dt++){const rt=dt/102,nt=O*k(W,.74,1.05)*(.77+.23*Math.sin(rt*Math.PI)),Q=new O0().makeRotationFromEuler(new Rr(-rt*2.68+k(W,-.13,.09),2.4*dt+W()*.19,k(W,-.18,.18),"YXZ"));Q.scale(new st(nt*.082,nt,nt)),Q.setPosition(pt.getPointAt(1-.18*rt/X));const ct=new ve(.27,.32,.085).multiplyScalar(k(W,.71,1.26)*(1-.48*rt));vl.add(Q,ct)}};R(3.48,1.66,1.86,.46,.08),R(3.48,1.96,1.27,.51,-.05),R(-.11,1.81,2.2,.51,-.1);const Y=oe(22060625),Z=oe(22040813);for(const H of[-1,1]){const J=ge.filter(Q=>Q.side===H).pop();if(!J)continue;const{joint:X,node:O}=J,at=H<0,et=(Q,ct,vt)=>(j(Q.x,Q.y,Q.z,ct.x,ct.y,ct.z,vt,vt*.66),ct),pt=et(X,O(-.08,4.03,.54),.021),dt=new st,rt=(Q,ct,vt)=>{let ut=Q;for(const[it,kt,At]of ct){const jt=et(ut,O(it,kt,At),vt);vt*=.76;const qt=8+Math.floor(Y()*5);for(let Vt=0;Vt<qt;Vt++){const It=ut.clone().lerp(jt,(Vt+Y())/qt),gt=(Vt%2?1:-1)*k(Y,.11,.26),Gt=Y()<.35,wt=kt+k(Y,-.17,.17),Mt=k(Y,.61,.96),_t=et(It,O(it+gt*.42,Math.max(3.92,wt),Mt),.005),Wt=et(_t,O(Ue.clamp(it+gt,at?-1.1:-.74,.65),Math.max(3.85,wt+(Gt?-.2:.13)),Mt+k(Y,-.13,.14)),.003),Ft=Y()<(at?.73:.49),Ut=Math.ceil(9*Math.sqrt(G));for(let se=0;se<Ut;se++){const ce=(se+.83)/Ut;ce<.5?dt.lerpVectors(It,_t,ce*2):dt.lerpVectors(_t,Wt,ce*2-1);const xe=2.4*se+Vt;for(const _e of[xe,xe+Math.PI])Ie(f,dt.x,dt.y,dt.z,k(Z,.72,2.36),_e,k(Z,-.61,.61),k(Z,.082,.138),e0(Z,se<Ut/2?1:0));Ft&&se>=Ut-3&&Ie(p,dt.x,dt.y,dt.z,Z()*6,xe,Z()*6,k(Z,.054,.083),Zo(Z))}}ut=jt}return ut},nt=rt(pt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(at){const Q=rt(nt,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);rt(Q,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),rt(Q,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),rt(nt,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),rt(pt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else rt(nt,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),rt(nt,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),rt(nt,[[-.08,4.54,.77],[.03,4.79,.68]],.009),rt(pt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const gl=[0,2,3,0,3,4,0,4,5,0,5,6],wl=W=>{const R=[];for(let Y=0;Y<8*W;Y+=8)R.push(Y,Y+1,Y+3,Y,Y+3,Y+5,Y,Y+5,Y+7);return R};s.add(h0.build("pool-strelitzia")),s.add(...k0.leafBatches("elena-gate-hedge",E?2:0,l0));const Jh=x.reduce((W,R)=>W+R.getAttribute("position").count,0),_c=x.reduce((W,R)=>W+(R.index??R.getAttribute("position")).count,0);{const W=oe(22042206);for(const[R,Y]of g0){const Z=R===-178.87?1:-1,H=new Ln(1,12,3,0,Math.PI*2,0,Math.PI/2),J=H.getAttribute("position");for(let X=0;X<J.count;X++){const O=J.getX(X),at=J.getZ(X),et=J.getY(X),pt=.1*Math.sin(9*O+5*at+R)+.06*Math.cos(11*at-4*O),dt=(O*Z>0?.335:.224)*O*(1+pt),rt=(at<0?.157:.216)*at*(1-pt),nt=.023*et*et-.005+.035*pt*(1-et);J.setXYZ(X,.919*dt+.395*rt,nt,-.395*dt+.919*rt)}H.computeVertexNormals(),H.translate(R,0,Y),x.push(H),j(R,-.012,Y,R+.018,.24,Y+.013,.119,.058);for(let X=0;X<18;X++){const O=2.4*X+k(W,-.18,.18),at=X/17,et=.045+.061*at,pt=new ve(.16,.21,.071).lerp(new ve(.58,.36,.18),at);Eo.set(R+et*Math.sin(O),.005,Y+et*Math.cos(O));const dt=.06+at*at*(.93+.37*Math.sin(3*O));ls.set(dt,O,k(W,-.42,.42),"YXZ"),co.set(k(W,.32,.6),(.49-.35*at)*k(W,.79,1.18),.24),Z<0&&co.multiplyScalar(1+.39*Math.min(0,Math.cos(O))),d.add(ao.compose(Eo,is.setFromEuler(ls),co),pt.multiplyScalar(k(W,.62,1.23)))}}}for(;zn.length<i.mats.length;)zn.push(++Sc);i.geo.setAttribute("aSeed",new T2(Uint16Array.from(zn),1));const Qh=[ml.build("patio-hibiscus-petals"),or.build("patio-hibiscus-stamens"),...f.leafBatches("leaves",E?20:0,gl),...l.leafBatches("hedge-leaves",E?16:0,gl),m.build("big-leaves"),...p.leafBatches("bougainvillea",E?20:0,wl(3)),...u.leafBatches("flowers",E?24:0,wl(5)),h.build("fan-palms"),c.build("feather-palms"),w.build("feathery-trees"),d.build("blades"),i.build("lawn-tufts"),b.build("fallen-petals"),M.build("dry-leaves"),S.build("herbs"),ft.build("elena-straps"),vl.build("north-terrace-yuccas")];if(v.vertexCount){const W=new r0(v.build(),t.ironBlack);W.castShadow=!0,W.receiveShadow=!0,s.add(W)}for(const W of Qh)W&&s.add(W);const Qn=(W,R,Y)=>{if(!W.length)return;const Z=Ys(W),H=new r0(Z,R);return H.castShadow=!0,H.receiveShadow=!0,H.name=Y,s.add(H),H};Qn(y,t.bark,"trunks"),P.length&&Qn(P,Kr(new ve(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),Sa.push(...zt),Qn(Sa,Kr(new ve(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),Qn(A,t.palmBark,"palm-trunks"),Qn(_,t.foliageCore,"hedge-cores"),Qn(g,t.foliageCore,"foliage-cores");const Gc=Qn(x,t.soilMound,"soil-mounds");return Gc&&_c&&_c<Gc.geometry.index.count&&Cu(Gc,Jh,_c),{group:s,obstacles:T,emitters:I}}function Ys(t){const o=[],e=[],n=[],r=[];for(const a of t){const f=(a.index,a),l=o.length/3,m=f.getAttribute("position"),p=f.getAttribute("normal"),u=f.getAttribute("uv");for(let h=0;h<m.count;h++)o.push(m.getX(h),m.getY(h),m.getZ(h)),p?e.push(p.getX(h),p.getY(h),p.getZ(h)):e.push(0,1,0),u?n.push(u.getX(h),u.getY(h)):n.push(0,0);if(f.index)for(let h=0;h<f.index.count;h++)r.push(f.index.getX(h)+l);else for(let h=0;h<m.count;h++)r.push(l+h);a.dispose()}const s=new xo;return s.setAttribute("position",new I0(o,3)),s.setAttribute("normal",new I0(e,3)),s.setAttribute("uv",new I0(n,2)),s.setIndex(o.length/3>65535?new G2(r,1):new E2(r,1)),s.computeBoundingSphere(),s}let X0=[],Na=[];function Ps(t,o,e,n,r=28){const s=new hc(t.map(([a,f])=>new q0(a,f)),r);return s.translate(o,e,n),s}function Di(t,o,e=0){for(const n of ms)if(bn(n,t,o).d<=n.hw+e)return!0;for(const n of Bo)if(ts(n,t,o,e))return!0;return t>m0.x0-e&&t<m0.x1+e&&o>m0.z0-e&&o<m0.z1+e}function Uu(){const t=[];for(const e of ms)for(const n of F5(e,e.front))t.push([Vo(n)]);t.push([Vo(G0(We,-2.6,fs+.01,-a0-.3,a0+.3))]);for(const{side:e,bays:n}of r1)for(const r of n)t.push([Vo(G0(We,r-Ma/2-.04,r+Ma/2+.04,e*(a0+.25),e*(a0+U1+.12)))]);t.push([Vo(G0(We,K0.a0,K0.a1,-K0.hw,K0.hw))]),t.push([Vo(G0(We,ko.a0-.01,ko.a1+.3,-1.7-.32,ko.hw+.32))]),t.push([Vo(G0(ho,-1,ns+1.05,-W0-.3,W0+.3))]),t.push([Vo([[m0.x0,m0.z0],[m0.x1,m0.z0],[m0.x1,m0.z1],[m0.x0,m0.z1]])]);for(const e of sc)t.push([Vo(e)]);t.push([Vo(sl)]),t.push([Vo(G0(J1,-.4,4.55,-.6,.6))]),t.push([Vo(G0(Z0,-1.2,ss+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([Vo(o)]),t}function Vo(t){const o=t.map(r=>[r[0],r[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function m2(t,o,e){for(const n of t){if(!R0(o,e,n[0]))continue;let r=!1;for(let s=1;s<n.length;s++)R0(o,e,n[s])&&(r=!0);if(!r)return!0}return!1}function jo(t){return(o,e,n,r,s,a,f)=>{const l=(e+n)/2,m=(r+s)/2,p=t.p[0]+t.d[0]*l+t.n[0]*m,u=t.p[1]+t.d[1]*l+t.n[1]*m;o.obox(p,u,t.d[0],t.d[1],Math.abs(n-e),Math.abs(s-r),a,f)}}function Ou(t){const o=po.roofFixtures.find(h=>h.id==="np-nw-roof-water-tanks"),[e,n]=o.at,r=o.turn*Math.PI/180,s=Math.cos(r),a=Math.sin(r),f=o.height+.963-.82;t.painted.obox(e,n,s,-a,1.98,.96,6.19,f+.14);const l=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],m=(h,c)=>new st(e+s*h+a*c,f+.3,n-a*h+s*c),p=18;for(const h of[-.48,.48]){const c=m(h,0),d=Ps(l,c.x,f,c.z,p),{position:w,normal:i,uv:g}=d.attributes,x=t.painted.vertexCount;for(let M=0;M<w.count;M++)t.painted.vertex([w.getX(M),w.getY(M),w.getZ(M)],[i.getX(M),i.getY(M),i.getZ(M)],g.getX(M),g.getY(M));const b=d.index;for(let M=0;M<b.count;M+=3)t.painted.tri(x+b.getX(M),x+b.getX(M+1),x+b.getX(M+2));d.dispose();for(const[M,S,z]of[[.41,.14,!1],[.15,1.29,!0]]){const v=Array.from({length:p},(y,P)=>{const A=2*Math.PI*P/p;return[c.x+M*Math.sin(A),c.z+M*Math.cos(A)]});t.painted.horizontal(v,f+S,z)}}const u=[m(-.48,.41),m(-.48,.5),m(.48,.5),m(.48,.41)];for(const h of u.slice(1,3))X0.push(new Ln(.025,8,6).translate(h.x,h.y,h.z));for(let h=1;h<u.length;h++)X0.push(new yn(new j2(u[h-1],u[h]),1,.022,8,!1))}function Hu(t,o,e,n,r,s){const a=(c,d)=>[o.p[0]+o.d[0]*c+o.n[0]*d,o.p[1]+o.d[1]*c+o.n[1]*d],f=a(e,.02),l=a(n,.02),m=a(n,s),p=a(e,s),u=r-s*.38;t.awning.quad([f[0],r,f[1]],[p[0],u,p[1]],[m[0],u,m[1]],[l[0],r,l[1]]),t.awning.quad([p[0],u,p[1]],[p[0],u-.2,p[1]],[m[0],u-.2,m[1]],[m[0],u,m[1]]);const h=jo(o);for(const c of[e+.05,n-.05])h(t.ironB,c-.01,c+.01,0,s,u-.02,u)}function Yu(t,o,e,n,r){const s=jo(o),a=r/2;ps(t,s,e,.85,n+.1,n+2.15),s(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const d of[e-a+.1,e,e+a-.1])s(t.timberDark,d-.05,d+.05,0,.85,n-.3,n-.12);s(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let d=e-a+.04;d<=e+a-.03;d+=.12)s(t.ironB,d-.009,d+.009,.9,.92,n,n+.95);for(const d of[-1,1]){s(t.timber,e+d*a-.035,e+d*a+.035,0,.95,n+.95,n+1);for(let w=.08;w<.9;w+=.12)s(t.ironB,e+d*a-.009,e+d*a+.009,w-.009,w+.009,n,n+.95)}if(zc(o))return;const f=(d,w)=>[o.p[0]+o.d[0]*d+o.n[0]*w,o.p[1]+o.d[1]*d+o.n[1]*w],l=n+2.55,m=f(e-a-.15,0),p=f(e+a+.15,0),u=f(e+a+.15,1.15),h=f(e-a-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([h[0],l-.42,h[1]],[u[0],l-.42,u[1]],[p[0],l,p[1]],[m[0],l,m[1]],[0,0],[r+.3,0],[r+.3,c],[0,c]),t.soffit.quad([m[0],l-.05,m[1]],[p[0],l-.05,p[1]],[u[0],l-.46,u[1]],[h[0],l-.46,h[1]]),s(t.terra,e-a-.15,e+a+.15,1.08,1.15,l-.5,l-.42);for(const d of[-1,1])s(t.timberDark,e+d*(a+.05)-.05,e+d*(a+.05)+.05,0,1.05,l-.5,l-.42),s(t.timberDark,e+d*(a+.05)-.04,e+d*(a+.05)+.04,0,.08,l-1.1,l-.42)}function Xu(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new Y1(t);return e.colorSpace=Xi,e.anisotropy=4,Ce({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function fi(t,o,e,n,r=t.pane){const s=n-.51,[a,f]=lt(o,e,0);for(const l of[-.077,.077])for(const m of[-.077,.077])o0(t.ironB,o,e+l-.006,e+l+.006,m-.006,m+.006,s,s+.245);if(o===We){X0.push(Ps([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,s+.202,f));for(const[u,h]of[[.252,.132],[.28,.084],[.345,.019]])X0.push(new pn(h,.004,6,24).rotateX(Math.PI/2).translate(a,s+u,f));const l=G0(o,e-.074,e+.074,-.074,.074);for(let u=0;u<l.length;u++){const[h,c]=l[u],[d,w]=l[(u+1)%l.length];r.quad([h,s,c],[d,s,w],[d,s+.244,w],[h,s+.244,c])}t.ironB.horizontal(G0(o,e-.083,e+.083,-.083,.083),s+.244,!1);let m=G0(o,e-.09,e+.09,-.09,.09),p=s-.012;for(const[u,h]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=G0(o,e-u,e+u,-u,u);for(let d=0;d<4;++d){const w=(d+1)%4;t.ironB.quad([m[d][0],p,m[d][1]],[m[w][0],p,m[w][1]],[c[w][0],s-h,c[w][1]],[c[d][0],s-h,c[d][1]])}m=c,p=s-h}t.ironB.horizontal(m,p,!1)}else o0(t.pane,o,e-.074,e+.074,-.074,.074,s,s+.245);o0(t.ironB,o,e-.09,e+.09,-.09,.09,s-.012,s+.01),X0.push(Ps([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,s+.245,f)),o===We?X0.push(Ps([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,s-.07,f)):X0.push(Ps([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,s-.07,f))}function v2(t,o,e,n,r,s,a,f){const l=[o.d[0]*Math.cos(a)*f+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*f+o.n[1]*Math.sin(a)],m=o.p[0]+o.d[0]*e+o.n[0]*.03,p=o.p[1]+o.d[1]*e+o.n[1]*.03,u=m+l[0]*(n/2),h=p+l[1]*(n/2),c=[l[0]*f,l[1]*f];t.timber.obox(u,h,c[0],c[1],n,.035,r,r+.06),t.timber.obox(u,h,c[0],c[1],n,.035,s-.06,s);for(const d of[-1,1])t.timber.obox(u+l[0]*d*(n/2-.025),h+l[1]*d*(n/2-.025),c[0],c[1],.05,.035,r,s);for(let d=r+.08;d<s-.08;d+=.055)t.timber.obox(u,h,c[0],c[1],n-.08,.026,d,d+.035)}function Ao(t,o,e,n,r,s,a,f=t.timber){o(f,e,e+.05,a,a+.035,r,s),o(f,n-.05,n,a,a+.035,r,s),o(f,e,n,a,a+.035,r,r+.06),o(f,e,n,a,a+.035,s-.06,s);for(let m=r+.08;m<s-.08;m+=.055)o(f,e+.04,n-.04,a+.005,a+.035-.004,m,m+.035)}function rc(t,o,e,n,r,s,a,f=!1){const l=n/2+.06,m=.016,p=f?-.005:.01;for(let u=e-l+.05;u<=e+l-.04;u+=.105)o(t.ironG,u-m/2,u+m/2,a-m,a,r-.02,s+.02);for(const u of[r+.05,(r+s)/2,s-.05])o(t.ironG,e-l,e+l,a-m*1.4,a+.004,u-.012,u+.012),o(t.ironG,e-l-.01,e-l+.01,p,a,u-.01,u+.01),o(t.ironG,e+l-.01,e+l+.01,p,a,u-.01,u+.01);if(f)for(const u of[e-l,e+l])o(t.ironG,u-.008,u+.008,a-m,a,r-.02,s+.02);else for(let u=r+.2;u<s-.1;u+=.3)o(t.ironG,e-l-.008,e-l+.008,.02,a,u-.008,u+.008),o(t.ironG,e+l-.008,e+l+.008,.02,a,u-.008,u+.008);o(t.painted,e-l-.08,e+l+.08,0,a+.07,s+.03,s+.1),o(t.painted,e-l-.04,e+l+.04,0,a+.04,s+.1,s+.15),o(t.terra,e-l-.05,e+l+.05,0,a+.05,r-.1,r-.03)}function ps(t,o,e,n,r,s){const a=n/2,f=.17;o(t.glass,e-a,e+a,-.02,.006,r,s),o(t.painted,e-a-.12,e-a,0,f,r-.02,s+.12),o(t.painted,e+a,e+a+.12,0,f,r-.02,s+.12),o(t.painted,e-a-.12,e+a+.12,0,f,s,s+.12),o(t.painted,e-a-.17,e+a+.17,0,f-.03,s+.12,s+.17),o(t.timberDark,e-.02,e+.02,0,.02,r,s),o(t.timberDark,e-a,e+a,0,.02,r+(s-r)*.62,r+(s-r)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,f+.07,r-.06,r),o(t.painted,e-a-.1,e+a+.1,0,f-.02,r-.11,r-.06)}function Zu(t,o,e,n,r){const s=n/2,a=2.12,f=r()<.7?t.timber:t.timberDark;o(f,e-s,e+s,-.04,0,0,a);const l=n>1.15?2:1,m=n/l;for(let p=0;p<l;p++){const u=e-s+p*m;for(let h=0;h<3;h++){const c=.18+h*.64;o(f,u+.09,u+m-.09,0,.022,c,c+.52)}o(t.ironB,u+m*(p===0?.85:.15)-.015,u+m*(p===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-s-.09,e-s,-.04,.1,0,a+.09),o(t.timberDark,e+s,e+s+.09,-.04,.1,0,a+.09),o(t.timberDark,e-s-.09,e+s+.09,-.04,.1,a,a+.09),o(t.painted,e-s-.24,e-s-.09,0,.2,0,a+.24),o(t.painted,e+s+.09,e+s+.24,0,.2,0,a+.24),o(t.painted,e-s-.24,e+s+.24,0,.2,a+.09,a+.24),o(t.terra,e-s-.05,e+s+.05,0,.34,0,.11),o(t.ceramic,e+s+.32,e+s+.54,0,.015,1.55,1.72),o(t.coir,e-s+.08,e+s-.08,.36,.86,0,.018),o(t.timberDark,e-s+.06,e+s-.06,.34,.36,0,.02),o(t.painted,e-s-.4,e-s-.32,0,.025,1.18,1.28),o(t.painted,e-s-.385,e-s-.335,0,.012,1.28,2.2),r()<.55&&(o(t.ironG,e+s+.3,e+s+.58,0,.1,1,1.32),o(t.ironB,e+s+.34,e+s+.54,.1,.106,1.24,1.26))}function jh(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let r=-2;r<=2;r++)o(t.ironB,e-.1,e+.1,0,.035,n+r*.028-.006,n+r*.028+.006)}function qi(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let r=.6;r<n-.3;r+=1.2)o(t.ironB,e-.06,e+.06,0,.05,r,r+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Dh(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function Ku(t,o,e){const n=jo(o),r=(c,d,w=0)=>[o.p[0]+c*o.d[0]+w*o.n[0],d,o.p[1]+c*o.d[1]+w*o.n[1]],s=e?3.01:3.45,a=e?5.035:4.62,f=.1,l=-.17,m=e?.84:.76,p=e?.11:.98,u=p+m+(e?.3:.18),h=(c,d,w,i=w,g=o.H)=>{t.stucco.quadUV(r(d,i),r(c,w),r(c,g),r(d,g),[o.len-d,i],[o.len-c,w],[o.len-c,g],[o.len-d,g])};h(0,o.len,-.02,-.02,s),h(0,p,s),h(p+m,u,s),h(u+m,o.len,s);for(const c of[p,u]){const d=c+m;t.stucco.quad(r(c,s,l),r(c,s),r(c,a),r(c,a,l)),t.stucco.quad(r(d,s),r(d,s,l),r(d,a,l),r(d,a)),n(t.painted,c,d,l,.018,s-.036,s),t.painted.quad(r(c,s-.036),r(c,s-.036,.018),r(d,s-.036,.018),r(d,s-.036));const w=b=>a+4*f*b*(1-b);for(let b=0;b<12;b++){const M=c+m*b/12,S=c+m*(b+1)/12,z=w(b/12),v=w((b+1)/12);h(M,S,z,v),t.stucco.quad(r(M,z,l),r(M,z),r(S,v),r(S,v,l)),t.timberDark.quad(r(S,a-.04,l),r(M,a-.04,l),r(M,z,l),r(S,v,l))}t.glass.quad(r(d,s,l),r(c,s,l),r(c,a-.04,l),r(d,a-.04,l)),n(t.timberDark,c,d,l,-.08,a-.055,a-.024),t.timberDark.quad(r(c,a-.055,l),r(c,a-.055,-.08),r(d,a-.055,-.08),r(d,a-.055,l));for(const b of[c,d-.032])n(t.timberDark,b,b+.032,l,-.08,s,a-.055);const i=e?.385:.345,g=s+.014,x=a-.059;for(const b of[!1,!0]){const M=!e&&b&&c===p?80*Math.PI/180:0,S=Math.cos(M),z=Math.sin(M),v=b?d-.033-i*S:c+.033,y=-.073+i*z,P=(D,q,C)=>r(v+D*S+C*z,q,y-D*z+C*S),[A,,_]=P(0,0,0),T=jo({p:[A,_],d:[o.d[0]*S-o.n[0]*z,o.d[1]*S-o.n[1]*z],n:[o.n[0]*S+o.d[0]*z,o.n[1]*S+o.d[1]*z]}),I=b?d-.033:c+.033;for(const D of[g+.12,x-.17])n(t.ironB,I-.011,I+.011,-.092,-.052,D,D+.05);const G=.036,E=(D,q,C,N)=>{T(t.timber,D,q,-.019,.019,C,N),t.timber.quad(P(D,C,-.019),P(D,C,.019),P(q,C,.019),P(q,C,-.019))};E(0,G,g,x),E(i-G,i,g,x);const j=(g+x)/2,L=e?21:11;for(const[D,q]of[[g,g+.05],[j-.03,j+.03],[x-.05,x]])E(G,i-G,D,q);for(const D of[g+.05,j+.03])for(let q=0;q<L;q++){const C=D+.003+q*(e?.0425:.041),N=G,F=i-G;t.timber.quad(P(F,C,.015),P(N,C,.015),P(N,C+.032,-.014),P(F,C+.032,-.014)),t.timberDark.quad(P(N,C,.015),P(F,C,.015),P(F,C+.026,-.014),P(N,C+.026,-.014)),t.timberDark.quad(P(N,C+.026,-.014),P(F,C+.026,-.014),P(F,C+.032,-.014),P(N,C+.032,-.014))}}}}function Ju(t,o){const e=jo(o),n=(x,b,M)=>[o.p[0]+x*o.d[0]+M*o.n[0],b,o.p[1]+x*o.d[1]+M*o.n[1]],r=(x,b,M,S,z,v,y)=>{e(x,b,M,S,z,v,y),x.quad(n(b,v,S),n(b,v,z),n(M,v,z),n(M,v,S))},s=2.96,a=5.16,f=o.len-.095,l=x=>o.len-.126*x,m=(x,b,M)=>{const S=G=>[n(0,G,0),n(o.len,G,0),n(l(.945),G,.945),n(0,G,.945)],[z,v,y,P]=S(b),[A,_,T,I]=S(M);x.quad(z,P,y,v),x.quad(A,_,T,I),x.quad(y,P,I,T),x.quad(P,z,A,I),x.quad(v,y,T,_)};m(t.painted,s-.17,s-.025),m(t.terra,s-.025,s),r(t.timberDark,0,f,.77,.895,a,a+.105),r(t.painted,0,f,.79,.946,a+.105,a+.21),r(t.painted,0,f,.93,.967,a+.116,a+.139);const p=[.19,1.31,2.52,f-.19];for(const x of p){r(t.timber,x-.05,x+.05,.78,.88,s,a-.068);for(const[b,M]of[[-.068,.079],[-.043,.114],[-.018,.15]])r(t.timberDark,x-M,x+M,.763,.895,a+b,a+Math.min(0,b+.025))}const u=(x,b)=>{r(t.timber,x,b,.803,.863,s+.845,s+.89),r(t.timber,x,b,.807,.859,s+.055,s+.09);const M=Math.ceil((b-x)/.115);for(let S=1;S<M;S++){const z=x+(b-x)*S/M;e(t.timberDark,z-.012,z+.012,.818,.848,s+.09,s+.845)}};let h=0;for(const x of p)u(h,x-.05),h=x+.05;u(h,f);const c=.99,d=o.H-.09,w=a+.21,i=x=>n(x*o.len/l(c),d-.085,0),g=x=>n(x,w-.085,c);t.soffit.quad(i(0),g(0),g(l(c)),i(l(c)));for(let x=0;x<17;x++){const b=l(c)/17,M=S=>.038*(1-Math.cos(S*Math.PI/3));for(let S=0;S<6;S++){const z=(x+S/6)*b,v=(x+(S+1)/6)*b,y=M(S),P=M(S+1),A=n(z*o.len/l(c),d+y,0),_=n(v*o.len/l(c),d+P,0),T=n(v,w+P,c),I=n(z,w+y,c);t.eaveClay.quad(A,_,T,I);const G=n(z,w+y-.032,c),E=n(v,w+P-.032,c);t.eaveClay.quad(E,G,I,T),t.painted.quad(g(v),g(z),G,E),!x&&!S&&t.painted.quad(g(z),i(z),A,I),x===16&&S===5&&t.painted.quad(i(v),g(v),T,_)}}}function Qu(t,o,e){const n=jo(o),r=o.len;if(r<2.4)return;const s=Math.max(1,Math.floor((r-.6)/2.7)),a=r/s,f=V2.some(({facade:m})=>[o.p,o.q].every(([p,u])=>m.some(([h,c])=>Math.hypot(p-h,u-c)<.001))),l=o.H>4.5;for(let m=0;m<s;m++){const p=a*(m+.5),u=e(),h=u<.62&&e()<.55;if(!f&&u<.62?(ps(t,n,p,.8,1,2),h?(Ao(t,n,p-.41,p-.01,1.01,1.99,.03,t.shutterG),Ao(t,n,p+.01,p+.41,1.01,1.99,.03,t.shutterG)):(Ao(t,n,p-.98,p-.56,1.01,1.99,0,t.shutterG),Ao(t,n,p+.56,p+.98,1.01,1.99,0,t.shutterG))):!f&&u<.8&&(ps(t,n,p,.5,1.45,1.95),rc(t,n,p,.5,1.45,1.95,.1)),l&&e()<.85){const c=e()<.5;Dh(o.p,o.q)||(ps(t,n,p,.8,3.55,4.75),c?(Ao(t,n,p-.98,p-.56,3.56,4.74,0,t.shutterG),Ao(t,n,p+.56,p+.98,3.56,4.74,0,t.shutterG)):(Ao(t,n,p-.41,p-.01,3.56,4.74,.03,t.timber),Ao(t,n,p+.01,p+.41,3.56,4.74,.03,t.timber)))}e()<.3&&jh(t,n,p+.9,.3)}r>3&&e()<.6&&qi(t,n,r-.25,o.H)}function t4(t,o,e,n,r){t.stucco.obox(o,e,1,0,.6,.48,n,n+r),t.painted.obox(o,e,1,0,.7,.58,n+r,n+r+.06);for(const s of[-1,1])t.painted.obox(o+s*.24,e,1,0,.1,.4,n+r+.06,n+r+.3);t.terra.obox(o,e,1,0,.8,.66,n+r+.3,n+r+.36),t.roof.obox(o,e,1,0,.74,.6,n+r+.36,n+r+.44)}function e4(t,o,e,n){ps(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let r=e-.82;r<=e+.83;r+=.11)o(t.ironB,r-.007,r+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function o4(t,o,e,n,r,s){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=s.p[0]+s.d[0]*e+s.n[0]*.24,f=s.p[1]+s.d[1]*e+s.n[1]*.24;r.push({x:a,y:n+.14,z:f,hanging:!1})}function s4(t,o,e,n,r,s){const{at:a,y:f}=Ar.lamp,l=f-.12,m=f+.27,p=jo(o),u=(v,y,P)=>[o.p[0]+o.d[0]*(a+v)+o.n[0]*y,P,o.p[1]+o.d[1]*(a+v)+o.n[1]*y],[h,,c]=u(0,s,l);p(t.ironB,a-.05,a+.05,0,.025,l-.32,l-.035),p(t.ironB,a-.014,a+.014,.022,s+.012,l-.109,l-.085);const d=[[.018,-.29],[s-.16,-.2],[s-.04,-.13],[s,-.16],[s-.025,-.22],[s-.076,-.2],[s-.056,-.17]].map(([v,y])=>new st(...u(0,v,l+y)));X0.push(new yn(new Ks(d),24,.011,6,!1)),X0.push(Ps([[.016,0],[.025,.015],[.025,.057],[.044,.079]],h,l-.104,c));const w=new Oe,i=(v,y)=>[u(-v,s-v,y),u(v,s-v,y),u(v,s+v,y),u(-v,s+v,y)],g=i(.079,l),x=i(.142,m),b=i(.167,m+.03),M=i(.063,m+.164);for(let v=0;v<4;v++){const y=(v+1)%4;w.quad(g[v],g[y],x[y],x[v]),t.ironB.quad(b[v],b[y],M[y],M[v]);const P=new j2(new st(...g[v]),new st(...x[v]));X0.push(new yn(P,1,.012,6,!1))}for(const[v,y,P]of[[.092,l-.026,l],[.17,m,m+.03],[.066,m+.164,m+.195]])p(t.ironB,a-v,a+v,s-v,s+v,y,P);X0.push(Ps([[.035,0],[.034,.01],[.013,.026],[0,.04]],h,m+.195,c));const S=new r0(w.build(),Ce({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:To},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));S.name="elena-corner-frost",S.receiveShadow=!0;const z=new r0(Ps([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],h,l,c,12),n.ceramicWhite);z.name="elena-corner-unlit-globe",e.add(S,z),r.push({x:h,y:l+.11,z:c,hanging:!1})}const n4=Ud.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Wi({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function a4(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function qh(t,o,e,n){const r=(s,a)=>new st(t.p[0]+t.d[0]*(o+s)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+s)+t.n[1]*n);for(const s of[-1,1]){const a=r(.049*s,0),f=new Ks([r(0,-.094),a,r(0,.094)]);X0.push(new yn(f,2,.008,6,!1))}}function r4(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function c4(t,o,e){const n=So,r=n+2.035,s=.6,a=.495,f=.58,l=(u,h,c)=>[o.p[0]+u*o.d[0]+h*o.n[0],c,o.p[1]+u*o.d[1]+h*o.n[1]],m=(u,h,c,d,w)=>t.painted.quad(l(u,c,w),l(u,d,w),l(h,d,w),l(h,c,w)),p=t.timberDark.seed;for(const u of[.4,2.3]){const h=Math.min(Math.max(u,s),o.len-s);t.timberDark.seed=11,e(t.timberDark,h-a,h+a,-.006,.028,n,r),t.timberDark.seed=10;for(const d of[-1,1]){const w=h+d*a*.5;Ao(t,e,w-a*.5+.004,w+a*.5-.004,n+.024,r-.018,.026,t.timberDark),e(t.timberDark,w-.242,w+.242,.058,.069,n+.87,n+.928);const i=h+d*(a+f)*.5;e(t.painted,i-.0425,i+.0425,-.006,.11,n,r+.075)}e(t.painted,h-f,h+f,-.006,.132,n,n+.025);const c=d=>r-.105*((d-h)/a)**2;for(let d=0;d<16;d++){const w=h-a+d*a/8,i=w+a/8,g=c(w),x=c(i);t.painted.quad(l(i,.11,x),l(w,.11,g),l(w,.11,r+.075),l(i,.11,r+.075)),t.painted.quad(l(i,.11,x),l(i,0,x),l(w,0,g),l(w,.11,g))}e(t.painted,h-f,h+f,-.006,.145,r+.075,r+.115),m(h-f,h+f,.11,.145,r+.075)}t.timberDark.seed=p}const Li=wn.find(t=>t.id==="6165501UF1366N_part5").ring,Dr=Li.slice(38,42),ua=wn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),cc=(t,o)=>t[0]===o[0]&&t[1]===o[1];function i4(t){for(let o=32;o<=36;o++)if(cc(t.p,Li[o])&&cc(t.q,Li[o+1]))return!0;return!1}const Wh=3.26;function l4(t,o){const e=Wh,n=e+.14,r=(i,g)=>{const x=Math.hypot(g[0]-i[0],g[1]-i[1]),b=[(g[0]-i[0])/x,(g[1]-i[1])/x],M=[b[1],-b[0]];return{p:i,q:g,d:b,n:M,len:x,H:o,kind:"pool"}},[s,a,f,l]=Dr;for(const i of[r(s,a),r(a,f),r(f,l)])t.stucco.quad([i.q[0],e,i.q[1]],[i.p[0],e,i.p[1]],[i.p[0],o,i.p[1]],[i.q[0],o,i.q[1]]),Ri(t,i);const m=r(a,f),p=jo(m),u=(i,g)=>[a[0]+i*m.d[0]+g*m.n[0],a[1]+i*m.d[1]+g*m.n[1]],h=(i,g,x)=>{const[b,M]=u(i,g);return[b,x,M]},c=(i,g,x,b,M,S)=>i.quad(h(g,b,S),h(g,M,S),h(x,M,S),h(x,b,S)),d=[s,a,f,l,u(4.18,1.94),u(.045,1.94)];t.painted.horizontal(d,e,!1),t.terra.horizontal(d,n);for(let i=3;i<d.length;i++){const[g,x]=d[i],[b,M]=d[(i+1)%d.length];t.painted.quad([g,e,x],[b,e,M],[b,n,M],[g,n,x])}const w=(i,g,x,b,M)=>{const S=(A,_,T,I)=>[[A-.036,T],[A+.036,T],[A+.036,I],[A-.036,I]].map(([G,E])=>[i.p[0]+G*i.d[0]+E*i.n[0],_,i.p[1]+G*i.d[1]+E*i.n[1]]),z=S(g,e-.72,b+.021,b+.067),v=S(x,e,M-.021,M),y=t.timberDark,P=S(g,e-.774,b,b+.067);jo(i)(y,g-.036,g+.036,b,b+.067,e-.774,e-.72),y.quad(P[0],P[3],P[2],P[1]),y.quad(z[0],z[3],z[2],z[1]),y.quad(v[0],v[1],v[2],v[3]);for(let A=0;A<4;A++){const _=(A+1)%4;y.quad(z[A],z[_],v[_],v[A])}};w(r(ua[1],ua[2]),.0625,.306,.11,.173),w(r(ua[2],ua[3]),1.24,1.046,0,.203),p(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),c(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const i of[1,2.8]){const g=n+2.04;p(t.timberDark,i-.47,i+.47,-.003,.027,n,g);for(const x of[-1,1]){const b=i+.235*x;Ao(t,p,b-.231,b+.231,n+.015,g-.012,.026,t.timberDark),p(t.timberDark,b-.23,b+.23,.059,.072,n+.86,n+.919);const M=i+x*.5;p(t.painted,M-.03,M+.03,0,.081,n,g+.06)}p(t.painted,i-.47,i+.47,0,.081,g,g+.06),c(t.painted,i-.47,i+.47,.027,.081,g)}Lh(t,m,n,1.82,.18,[.3,2,3.81])}function Lh(t,o,e,n,r,s){const a=jo(o),f=(M,S,z)=>[o.p[0]+M*o.d[0]+S*o.n[0],z,o.p[1]+M*o.d[1]+S*o.n[1]],l=(M,S,z,v,y,P)=>M.quad(f(S,v,P),f(S,y,P),f(z,y,P),f(z,v,P)),m=e+2.08,p=e+2.7,u=e+2.22,h=n+.24,c=M=>p+(u-p)*M/h,d=e+.055,w=e+.83;for(const M of s)a(t.timberDark,M-.053,M+.053,n-.053,n+.053,e,m);const i=(M,S,z,v)=>{for(const y of[d,w])a(t.timberDark,M,S,z,v,y,y+.053),l(t.timberDark,M,S,z,v,y);for(let y=1;y<=9;y++){const P=v-z>S-M?(M+S)/2:M+(S-M)*y/10,A=v-z>S-M?z+(v-z)*y/10:(z+v)/2;a(t.timberDark,P-.019,P+.019,A-.019,A+.019,d+.053,w)}};for(let M=1;M<s.length;M++)i(s[M-1]+.053,s[M]-.053,n-.032,n+.032);for(const M of[s[0],s[2]])i(M-.032,M+.032,0,n-.053);const g=r+18*.21,x=M=>c(M)-.08,b=(M,S,z,v,y,P,A)=>{const _=[[S,v],[z,v],[z,y],[S,y]],T=_.map(([E,j])=>f(E,j,P(j))),I=_.map(([E,j])=>f(E,j,A(j)));M===t.roof&&t.roof.quad(T[0],T[1],T[2],T[3]);const G=M===t.roof?t.painted:M;G.quad(I[0],I[3],I[2],I[1]);for(let E=0;E<4;E++){const j=(E+1)%4;G.quad(I[E],I[j],T[j],T[E])}};b(t.roof,r,g,0,h,c,x),b(t.timberDark,r,g,n-.07,n+.07,x,()=>m);for(let M=0;M<7;M++){const S=s[0]+(s[2]-s[0])*M/6,z=v=>x(v)-.082;b(t.timber,S-.043,S+.043,0,n-.07,x,z),b(t.timber,S-.043,S+.043,n+.07,h-.018,x,z)}for(let M=0;M<18;M++){const S=r+(M+.5)*.21,z=h+.096+.008*Math.sin(4.1*M),v=(y,P,A=0)=>{const _=Math.PI*y/8;return f(S-(.098-A)*Math.cos(_),P,c(P)-.012+(.089-A)*Math.sin(_))};for(let y=0;y<8;y++){const P=v(y,z),A=v(y+1,z),_=v(y,z,.021),T=v(y+1,z,.021),I=h-.25;t.eaveClay.quad(v(y,I),v(y+1,I),A,P),t.eaveClay.quad(_,T,v(y+1,I,.021),v(y,I,.021)),t.eaveClay.quad(P,A,T,_),t.eaveClay.quad(v(y,I,.021),v(y+1,I,.021),v(y+1,I),v(y,I))}for(const y of[0,8]){const P=v(y,z),A=v(y,z,.021),_=v(y,h),T=v(y,h,.021);y===0?t.eaveClay.quad(_,P,A,T):t.eaveClay.quad(T,A,P,_)}}}function pi(t){const[,o]=po.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function h4(t,o){const e=jo(o),n=3.35,r=1.18,s=(o.len-18*.21)/2,a=o.len-s;e(t.painted,s,a,-.01,r,n-.15,n);const f=(l,m)=>[o.p[0]+l*o.d[0]+m*o.n[0],n-.15,o.p[1]+l*o.d[1]+m*o.n[1]];t.painted.quad(f(s,0),f(s,r),f(a,r),f(a,0)),e(t.eaveClay,s,a,r-.01,r+.022,n-.025,n+.018);for(const l of[o.len/2-1.16,o.len/2,o.len/2+1.16]){ps(t,e,l,.79,n,n+2.05);for(const m of[-1,1]){const p=l+m*.39;e(t.timberDark,p-.032,p+.032,0,.089,n,n+2.06)}e(t.timberDark,l-.02,l+.02,.025,.083,n,n+2.03),e(t.timberDark,l-.38,l+.38,.025,.083,n+.94,n+.98)}Lh(t,o,n,r-.1,s,[s+.12,o.len/2,a-.12])}function zc(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function d4(t,o,e,n){const r=So,s=2.91,a=.715,f=.935,l=(h,c,d)=>[o.p[0]+o.d[0]*(n+h)+o.n[0]*c,d,o.p[1]+o.d[1]*(n+h)+o.n[1]*c],m=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,r,s),t.timberDark.seed=10;for(let h=0;h<4;h++){const c=n-a+h*a/2;Ao(t,e,c+.004,c+a/2-.004,r+.018,s-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+a/2-.004,.059,.069,r+.86,r+.917)}t.timberDark.seed=m;for(const h of[-1,1]){const c=n+h*a,d=n+h*f;e(t.painted,Math.min(c,d),Math.max(c,d),-.006,.345,r,3)}const p=h=>s-.1*(h/a)**2;for(let h=0;h<16;h++){const c=a*(h/8-1),d=a*((h+1)/8-1),w=p(c),i=p(d);t.painted.quad(l(d,.345,i),l(c,.345,w),l(c,.345,3),l(d,.345,3)),t.painted.quad(l(d,.345,i),l(d,0,i),l(c,0,w),l(c,.345,w))}const u=(h,c,d,w)=>{e(t.painted,n-h,n+h,0,c,d,w),t.painted.quad(l(-h,0,d),l(-h,c,d),l(h,c,d),l(h,0,d))};u(1.04,.915,3,3.105),u(1.165,1.018,3.105,3.18)}function f4(t,o,e,n){if(!zc(o))return;const r=3.4,s=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,r,s);for(const h of[-1,1]){const c=n+h*.212;Ao(t,e,c-.206,c+.206,r+.008,s-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,r+1.29,r+1.35)}const a=(h,c,d)=>[o.p[0]+o.d[0]*(n+h)+o.n[0]*d,c,o.p[1]+o.d[1]*(n+h)+o.n[1]*d],f=h=>s-.092*(h/.425)**2;for(let h=0;h<13;h++){const c=.85*(h/13-.5),d=.85*((h+1)/13-.5),w=f(c),i=f(d);t.painted.quad(a(d,i,.17),a(c,w,.17),a(c,s,.17),a(d,s,.17)),t.painted.quad(a(d,i,.17),a(d,i,0),a(c,w,0),a(c,w,.17))}const l=(h,c,d,w)=>{e(t.painted,n-h,n+h,0,c,d,w),t.painted.quad(a(-h,d,0),a(-h,d,c),a(h,d,c),a(h,d,0))};l(.61,.25,s+.17,s+.228),l(.533,.182,s+.228,s+.352),l(.688,.32,s+.352,s+.422);const m=(h,c,d)=>[a(-h,d,0),a(h,d,0),a(h,d,c),a(-h,d,c)],p=m(.56,.226,s+.422),u=m(.406,.136,s+.623);for(let h=1;h<4;h++){const c=(h+1)%4;t.painted.quad(p[h],p[c],u[c],u[h])}t.painted.quad(u[0],u[1],u[2],u[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let h=1;h<=13;h+=2)qh(o,n-.91+h*.12,3.755,.91)}function p4(t,o){const e=po.awnings.find(h=>h.id==="np-awning-blue-stripes"),n=jo(o),r=o.len/2,s=o.len*75/328,a=(h,c,d)=>[o.p[0]+o.d[0]*h+o.n[0]*c,d,o.p[1]+o.d[1]*h+o.n[1]*c],f=So,l=f+e.height+e.drop,m=l+.17,p=Math.min(o.H-.35,5.54);for(const[h,c]of[[f,l-.44],[m,p]]){n(t.timberDark,r-s,r+s,-.01,.024,h,c+.105);for(let x=0;x<4;x++){const b=r-s+x*s/2;Ao(t,n,b+.005,b+s/2-.005,h,c,.022)}for(const x of[-1,1]){const b=r+x*(s+.105);n(t.painted,b-.105,b+.105,-.01,.155,h,c+.12)}const d=s+.21,w=x=>c+.095*(1-((x-r)/d)**2),i=h===m?.32:.21,g=h===m?.224:.2;for(let x=0;x<16;x++){const b=r-d+x*d/8,M=b+d/8,S=w(b),z=w(M),v=t.painted;v.quad(a(M,.16,z),a(b,.16,S),a(b,.16,S+.15),a(M,.16,z+.15)),v.quad(a(M,.16,z),a(M,0,z),a(b,0,S),a(b,.16,S)),v.quad(a(M,i,z+.15),a(b,i,S+.15),a(b,i,S+g),a(M,i,z+g)),v.quad(a(M,i,z+g),a(b,i,S+g),a(b,0,S+g),a(M,0,z+g)),v.quad(a(M,i,z+.15),a(M,.16,z+.15),a(b,.16,S+.15),a(b,i,S+.15))}for(const x of[-1,1]){const b=r+x*d;if(h===m){const M=(S,z,v)=>{const[y,P]=x>0?[0,S]:[S,0];t.painted.quad(a(b,y,z),a(b,P,z),a(b,P,v),a(b,y,v))};M(.16,c,c+.15),M(i,c+.15,c+g)}else n(t.painted,b-.006,b+.006,0,.21,c,c+.2)}}const u=(h,c,d,w,i,g,x)=>{n(h,c-d,c+d,w,i,g,x),h.quad(a(c-d,w,g),a(c-d,i,g),a(c+d,i,g),a(c+d,w,g))};for(const h of[-1,1]){const c=r+h*(s+.105),d=f+1.69;u(t.painted,c,.045,.15,.182,d-.02,d+.22),u(t.painted,c,.017,.18,.3,d+.18,d+.21),u(t.painted,c,.018,.271,.303,d+.14,d+.19),u(t.painted,c,.087,.202,.372,d+.112,d+.15),u(t.pane,c,.062,.225,.349,d-.107,d+.112);for(const w of[-1,1])for(const i of[-1,1]){const g=.287+i*.063;u(t.painted,c+w*.063,.009,g-.009,g+.009,d-.107,d+.112)}u(t.painted,c,.078,.21,.364,d-.14,d-.107),u(t.painted,c,.024,.263,.311,d-.19,d-.14)}u(t.painted,r,s+.26,-.01,.275,m-.1,m);for(const h of[m+.06,m+.76]){n(t.ironB,r-s-.08,r+s+.08,.215,.242,h,h+.026);for(const c of[-1,1]){const d=r+c*(s+.07);n(t.ironB,d-.012,d+.012,.14,.24,h,h+.026)}}for(let h=-8;h<=8;h++){const c=r+h*s/8;n(t.ironB,c-.009,c+.009,.219,.237,m,m+.78),h%2===0&&Math.abs(h)<8&&qh(o,c,m+.39,.228)}}function u4(t){const o=po.arches.find(M=>M.id==="np-alley-arch"),[e,n]=o.from,[r,s]=o.to,a=Math.hypot(r-e,s-n),f=a/2,l=o.depth/2,m=(r-e)/a,p=(s-n)/a,u=(f*f+o.rise*o.rise)/(2*o.rise),h=M=>o.height+o.rise-u+Math.sqrt(u*u-M*M),c=(m*(-184.11-r)+p*(4.2-s))/(-p*(-184.11-r)+m*(4.2-s)),d=M=>Math.max(-l,(M-f+.002)/c),w=(M,S,z)=>[e+m*(M+f)-p*S,z,n+p*(M+f)+m*S],i=t.painted,g=M=>[w(M,d(M),h(M)),w(M,l,h(M)),w(M,l,h(M)-.04),w(M,d(M),h(M)-.04)],x=Array.from({length:33},(M,S)=>a*S/32-f);x.push(f-.002-l*c),x.sort((M,S)=>M-S);let b=g(-f);i.quad(b[3],b[2],b[1],b[0]);for(const M of x.slice(1)){const S=g(M);for(let z=0;z<4;z++){const v=(z+1)%4;i.quad(b[z],b[v],S[v],S[z])}b=S}i.quad(b[0],b[1],b[2],b[3]);for(const M of[-1,1]){const S=M*(f-.05),z=.037,v=[[-z,-z],[-z,z],[z,z],[z,-z]],y=v.map(([A,_])=>w(S+A,_,-.03)),P=v.map(([A,_])=>w(S+A,_,h(S+A)-.035));for(let A=0;A<4;A++){const _=(A+1)%4;i.quad(y[A],y[_],P[_],P[A])}i.quad(P[0],P[1],P[2],P[3])}}function ui(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",r=po.awnings.find(x=>x.id===n),[s,a]=r.wall,f=Math.hypot(a[0]-s[0],a[1]-s[1]),l=[(a[0]-s[0])/f,(a[1]-s[1])/f],m=r.out,p=jo({p:s,d:l,n:m}),u=o||e?r.depth:Math.min(1.85,r.depth),h=(o?So:1.22-.82)+r.height+r.drop,c=h-r.drop*u/r.depth,d=new Oe,w=(x,b,M)=>[s[0]+l[0]*x+m[0]*b,M,s[1]+l[1]*x+m[1]*b],i=w(0,u,c),g=w(f,u,c);if(d.quad(i,g,w(f,0,h),w(0,0,h)),o){const b=M=>.205-.015*Math.cos(M*Math.PI/4);for(let M=0;M<120;M++){const S=f*M/120,z=f*(M+1)/120;d.quadUV(w(S,u,c-b(M)),w(z,u,c-b(M+1)),w(z,u,c),w(S,u,c),[S,-b(M)],[z,-b(M+1)],[z,0],[S,0])}}else d.quad(w(0,u,c-.22),w(f,u,c-.22),g,i);p(t.painted,0,f,-.018,.065,h-.055,h+.028),p(t.painted,0,f,u-.072,u+.008,c-.04,c+.02);for(const x of[.06,f-.06])p(t.ironB,x-.014,x+.014,-.01,.046,c-.04,h),p(t.ironB,x-.014,x+.014,.045,u-.06,c-.035,c-.008);return d}function Rh(t,o,e,n,r,s,a,f){for(const d of[e,n-.05])o(f,d,d+.05,a,a+.035,r,s);for(const d of[r,s-.06])o(f,e+.05,n-.05,a,a+.035,d,d+.06);const l=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,m=e+.046,p=n-.046,u=(d,w,i)=>[t.p[0]+d*t.d[0]+(a+w)*t.n[0],i,t.p[1]+d*t.d[1]+(a+w)*t.n[1]],h=Math.round((s-r-.12)/.055),c=(s-r-.12)/h;for(let d=0;d<h;d++){const w=r+.06+d*c,i=[[.033,w],[.011,w+c],[.002,w+c],[.024,w]];for(let g=0;g<4;g++){const[x,b]=i[g],[M,S]=i[(g+1)%4],z=l?m:p,v=l?p:m;f.quad(u(z,x,b),u(v,x,b),u(v,M,S),u(z,M,S))}}}function m4(t,o,e){const[n,r]=po.awnings.find(m=>m.id==="np-awning-grey").wall,s=((n[0]+r[0])*.5-o.p[0])*o.d[0]+((n[1]+r[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-r[0],n[1]-r[1])*.3,f=Yn,l=f+2.21;e(t.glass,s-a,s+a,-.01,.012,f,l),e(t.timberDark,s-.028,s+.028,.008,.052,f,l),e(t.timberDark,s-a,s+a,.008,.05,f,f+.095),e(t.timberDark,s-a,s+a,.008,.05,l-.074,l),e(t.painted,s-a-.08,s+a+.08,-.008,.135,f,f+.031),e(t.painted,s-a-.08,s+a+.08,-.008,.118,l,l+.093);for(const m of[-1,1]){const p=s+m*a;e(t.timberDark,p-.04,p+.04,-.008,.077,f+.03,l);const u=p-m*.05;e(t.timber,u-.012,u+.012,.01,.038,f+.095,l-.074),e(t.timberDark,u-.009,u+.009,.037,.048,f+.095,l-.074);const h=p+m*.23;e(t.timberDark,h-.184,h+.184,-.008,.023,f+.05,l-.02),Rh(o,e,h-.184,h+.184,f+.05,l-.02,.022,t.timber);for(const c of[f+.26,l-.26])e(t.ironB,p-.054,p+.054,.036,.086,c,c+.047)}}function v4(t,o,e,n,r){const s=a=>{const f=a.map(([c,d,w])=>{const i=(g,x)=>[o.p[0]+o.d[0]*(e+g)+o.n[0]*x,c,o.p[1]+o.d[1]*(e+g)+o.n[1]*x];return[i(d,w),i(-d,w),i(-d,-.008),i(d,-.008)]}),l=t.painted,[m,p,u,h]=f[0];l.quad(h,u,p,m);for(let c=1;c<f.length;c++){const d=f[c-1],w=f[c];for(let i=0;i<3;i++)l.quad(d[i],d[i+1],w[i+1],w[i])}l.quad(...f[f.length-1])};s([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),s([[r+.17,.59,.108],[r+.29,.59,.108],[r+.34,.71,.285],[r+.39,.71,.285],[r+.42,.6,.165],[r+.6,.43,.085]])}function g4(t,o,e,n){const r=jo(o),s=o.len;if(s<1.4)return;const a=(o.p[0]+o.q[0])/2,f=(o.p[1]+o.q[1])/2,l=n4.some(({box:[h,c,d,w],facing:i})=>a>=h&&a<=d&&f>=c&&f<=w&&i[0]*o.n[0]+i[1]*o.n[1]>.5),m=Math.max(1,Math.floor((s-.6)/2.5)),p=s/m,u=o.H>4.5;for(let h=0;h<m;h++){const c=p*(h+.5),d=Wi(o),w=h===0&&d?3.62:3.4,i=r4(o),g=o.kind==="pool"&&zc(o),x=d&&h===0||i||g?ds([...Object.values(t).map(S=>S.idx),X0]):void 0,b=e();if(b<.42?(ps(t,r,c,.95,.85,1.95),e()<.6&&(Ao(t,r,c-.46,c-.01,.86,1.94,.008),Ao(t,r,c+.01,c+.46,.86,1.94,.008)),rc(t,r,c,.95,.85,1.95,.26),e()<.5&&jh(t,r,c+.85,.32)):b<.62?Zu(t,r,c,e()<.5?1:1.4,e):b<.78&&(ps(t,r,c,.6,1.25,1.85),rc(t,r,c,.6,1.25,1.85,.12)),o.kind==="pool"&&b<.78&&e()<.6&&!l&&!i){const S=Math.min(1,p*.42);Hu(t,o,c-S,c+S,2.45,1.15)}x&&(x(),g?d4(t,o,r,c):i?c4(t,o,r):m4(t,o,r));const M=d||i?ds([...Object.values(t).map(S=>S.idx),X0]):void 0;if(u&&o.kind==="pool"&&e()<.5)l?ps(t,r,c,.85,w,5.45):Yu(t,o,c,3.3,Math.min(1.9,p*.8));else if(u){const S=e();if(S<.55){ps(t,r,c,.9,3.55,4.85);const z=g2(e)*1.3+.15,v=g2(e)*1.3+.15;v2(t,o,c-.58,.46,3.55,4.85,Math.PI-z,1),v2(t,o,c+.58,.46,3.55,4.85,v,1)}else S<.75?l?ps(t,r,c,.85,w,5.45):e4(t,r,c,3.3):S<.85&&(ps(t,r,c,.9,3.55,4.85),Ao(t,r,c-.46,c-.01,3.56,4.84,.06),Ao(t,r,c+.01,c+.46,3.56,4.84,.06))}if(M==null||M(),u&&d&&h!==1){const S=h===0?s*39/355:.75,z=w+1.24;ps(t,r,c,S*2,w,z);for(const v of[-1,1])if(h===0){for(const P of[0,1]){const A=c+v*(P*S/2+.006),_=c+v*((P+1)*S/2-.006);Rh(o,r,Math.min(A,_),Math.max(A,_),w+.012,z-.005,.026,t.timberDark)}const y=c+v*S;r(t.timberDark,Math.min(c,y),Math.max(c,y),.056,.071,w+.58,w+.64)}else{const y=c+v*(S+.12),P=y+v*.32;r(t.timberDark,Math.min(y,P),Math.max(y,P),-.005,.012,w,z),Ao(t,r,Math.min(y,P),Math.max(y,P),w,z,.012,t.timberDark)}h===2&&v4(t,o,c,w,z)}u&&o.kind==="pool"&&f4(t,o,r,c),h%3===1&&e()<.7&&o4(t,r,Math.min(s-.3,c+p*.5),2.25,n,o)}s>3&&e()<.75&&qi(t,r,.25,o.H),s>7&&e()<.5&&qi(t,r,s-.25,o.H)}function g2(t){return t()}function Ri(t,o){const e=jo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function p1(t,o,e=1){const r=Math.max(.7,Math.min(2.2,e)),s=(.55+r)*.4,a=o.H-.06,f=(d,w)=>[o.p[0]+o.d[0]*d+o.n[0]*w,o.p[1]+o.d[1]*d+o.n[1]*w],l=f(-.05,.55),m=f(o.len+.05,.55),p=f(o.len+.05,-r),u=f(-.05,-r),h=Math.hypot(.55+r,s);t.roof.quadUV([l[0],a,l[1]],[m[0],a,m[1]],[p[0],a+s,p[1]],[u[0],a+s,u[1]],[0,0],[o.len+.1,0],[o.len+.1,h],[0,h]),t.soffit.quad([m[0],a-.05,m[1]],[l[0],a-.05,l[1]],[u[0],a+s-.05,u[1]],[p[0],a+s-.05,p[1]]),t.soffit.quad([l[0],a-.05,l[1]],[m[0],a-.05,m[1]],[p[0],a+s-.05,p[1]],[u[0],a+s-.05,u[1]]);const c=jo(o);for(let d=.18;d<o.len-.1;d+=.5)c(t.timberDark,d-.04,d+.04,0,.55-.12,a-.13,a-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[d,w]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let i=.1;i<0;i+=.21){const g=new Wo(.036,.04,.05,12,1,!1);g.rotateX(Math.PI/2),g.rotateY(Math.atan2(o.n[0],o.n[1])),g.translate(d+o.d[0]*i-o.n[0]*.028,a+.018,w+o.d[1]*i-o.n[1]*.028),Na.push(g)}}c(t.stucco,-.05,o.len+.05,-r-.14,-r+.02,o.H-.1,a+s),c(t.terra,-.06,o.len+.06,-r-.12,-r+.1,a+s-.02,a+s+.07),c(t.terra,-.06,o.len+.06,-r-.08,-r+.06,a+s+.07,a+s+.12);for(const d of[-.05,o.len+.05]){const w=f(d,.55),i=f(d,-r);t.stucco.quad([w[0],a-.05,w[1]],[i[0],a-.05,i[1]],[i[0],a+s-.03,i[1]],[w[0],a-.03,w[1]]),t.stucco.quad([w[0],a-.03,w[1]],[i[0],a+s-.03,i[1]],[i[0],a-.05,i[1]],[w[0],a-.05,w[1]])}}function sa(t,o,e,n,r,s,a,f){const l=new ln;l.moveTo(-e,n),l.lineTo(-s,n),l.lineTo(-s,a),l.absarc(0,a,s,Math.PI,0,!0),l.lineTo(s,n),l.lineTo(e,n),l.lineTo(e,r),l.lineTo(-e,r),l.lineTo(-e,n);const m=new En(l,{depth:f,bevelEnabled:!1,curveSegments:28}),[p,u]=lt(t,o,0),h=new O0().makeBasis(new st(t.az,0,-t.ax),new st(0,1,0),new st(t.ax,0,t.az));return h.setPosition(p,0,u),m.applyMatrix4(h),m}function o0(t,o,e,n,r,s,a,f){const[l,m]=lt(o,(e+n)/2,(r+s)/2);t.obox(l,m,o.ax,o.az,n-e,s-r,a,f)}function w4(t){const e=new Oe,n=new Io;n.name="architecture";const r=new Oe,s={stucco:new Oe,painted:new Oe,glass:new Oe,timber:new Oe,timberDark:new Oe,ironG:new Oe,ironB:new Oe,terra:new Oe,eaveClay:new Oe,roof:new Oe,lantern:new Oe,ceramic:new Oe,rubber:new Oe,soffit:new Oe,pane:new Oe,awning:new Oe,shutterG:new Oe,coir:new Oe,hose:new Oe},a=[],f=[],l=[],m=[],p=n0(B0.origin,B0.along),u=[];X0=[],Na=[];const h=Uu();for(const tt of z3)h.push([Vo(tt)]);h.push([Vo(ku)]);const c=wn.filter(tt=>!tt.passage||tt.passage==="Calle Elena covered walkway").map(tt=>[Vo(tt.ring),...tt.holes.map(Vo)]);let d=[];try{d=vi.difference(vi.union(c[0],...c.slice(1)),...h)}catch(tt){console.warn("pilot: clipping failed",tt),d=c.map(bt=>bt)}const w=(tt,bt)=>{for(const ht of wn)if(R0(tt,bt,ht.ring)){const zt=hn(ht.id)/4294967296;return ht.floors>=2?5.75+zt*.5:ht.floors===1?3.15+zt*.3:2.6}return 5.9};for(const tt of d){const bt=tt[0];if(Math.abs(Fo(bt))<1.5)continue;let ht=0,zt=0;for(const te of bt)ht+=te[0],zt+=te[1];ht/=bt.length,zt/=bt.length;let Lt=w(ht,zt);if(!R0(ht,zt,bt)){const te=bt[0],le=bt[1];Lt=w((te[0]+le[0])/2+.01,(te[1]+le[1])/2+.01)}s.stucco.seed=hn(String(ht.toFixed(1)))%997/997;const Dt=oe(hn(ht.toFixed(1)+"/"+zt.toFixed(1)))()<.62,Nt=tt.map((te,le)=>{const pe=te.slice(0,-1),Ve=Fo(pe);return(le===0?Ve>0:Ve<0)?pe:pe.slice().reverse()}),Ot=Nt[0],Jt=Ot.findIndex(te=>cc(te,Dr[0])),de=Jt>=0&&[...ua,Dr[3]].every((te,le)=>cc(te,Ot[(Jt+le)%Ot.length]));de&&l4(s,Lt);for(const te of Nt)for(let le=0;le<te.length;le++){const pe=de&&te===Ot&&(le-Jt+te.length)%te.length<ua.length,Ve=pe?Wh:Lt,we=te[le],ee=te[(le+1)%te.length],Le=ee[0]-we[0],Ye=ee[1]-we[1],Ke=Math.hypot(Le,Ye);if(Ke<.05)continue;const v0=[Le/Ke,Ye/Ke],Qt=[v0[1],-v0[0]],[ge,be]=Pe(bo,(we[0]+ee[0])/2,(we[1]+ee[1])/2),je=ge>-2&&ge<32&&Math.abs(be)<12?r:s.stucco,Ge=Dh(we,ee),Ae=du(we,ee,Lt),Ee=Gh(we,ee),mt=zu(we,ee);mt?Su(s,{p:we,d:v0,n:Qt,len:Ke,H:Lt},mt,f):Ge?Ku(s,{p:we,d:v0,n:Qt,len:Ke,H:Lt},Ge==="loggia"):!Ae&&Ee!=="traced"&&je.quad([ee[0],-.02,ee[1]],[we[0],-.02,we[1]],[we[0],Ve,we[1]],[ee[0],Ve,ee[1]],0,-.02);const Ct=(we[0]+ee[0])/2+Qt[0]*.5,Kt=(we[1]+ee[1])/2+Qt[1]*.5;if(S3(Ct,Kt))continue;let he="back";for(const Me of ms)bn(Me,Ct,Kt).d<Me.front+.6&&(he="lane");Ct>m0.x0&&Ct<m0.x1&&Kt>m0.z0&&Kt<m0.z1&&(he="pool");{const Me=Kt>68?_i:Ii,t0=Me[0]-Ct,f0=Me[1]-Kt,s0=Math.hypot(t0,f0);he==="back"&&s0<30&&(t0*Qt[0]+f0*Qt[1])/s0>.55&&Ke>2.5&&(he="pool")}const qe=ts(Bo[0],Ct,Kt,.6)||ts(Bo[1],Ct,Kt,.8)||ts(Bo[3],Ct,Kt,.8);qe&&(he="back");const g0=s3(Ct,Kt)||Ae||Ee==="traced"?ds([...Object.values(s).map(Me=>Me.idx),X0,Na,f]):void 0,Xe={p:we,q:ee,d:v0,n:Qt,len:Ke,H:Lt,kind:he};let Ze=.2;{const Me=(we[0]+ee[0])/2,t0=(we[1]+ee[1])/2;for(;Ze<8&&R0(Me-Qt[0]*Ze,t0-Qt[1]*Ze,bt);)Ze+=.2}if(he==="back"&&!qe&&te===Nt[0]&&Ke>2.4){const Me=(we[0]+ee[0])/2+Qt[0]*1.6,t0=(we[1]+ee[1])/2+Qt[1]*1.6;let s0=Me>y1.x0-12&&Me<y1.x1+12&&t0>y1.z0-12&&t0<y1.z1+12&&!m2(d,Me,t0);for(const M0 of Bo)ts(M0,Me,t0,.6)&&(s0=!1);s0&&Qu(s,Xe,oe(hn("b"+we[0].toFixed(2)+","+we[1].toFixed(2))))}if(a4(Xe))p4(s,Xe),l.push({p:we,q:ee,n:Qt,top:Math.min(Lt,3.2)});else if(he==="lane"||he==="pool"){const Me=oe(hn(we[0].toFixed(2)+","+we[1].toFixed(2))),t0=mt||pi(Xe)?ds([...Object.values(s).map(f0=>f0.idx),X0,f]):void 0;g4(s,Xe,Me,f),t0==null||t0(),pi(Xe)&&(ps(s,jo(Xe),Xe.len/2,1.7,Yn,Yn+2.19),h4(s,Xe)),Me()<.35&&Ke>2&&l.push({p:we,q:ee,n:Qt,top:Math.min(Lt,3.2),hidden:!!mt,shadeHost:Wi(Xe)})}pe||te!==Nt[0]||(Ee||pi(Xe)||Wi(Xe)||i4(Xe)||zc(Xe)?Ri(s,Xe):Dt||he==="lane"||he==="pool"?Ke>.8&&p1(s,Xe,Ze/2-.05):Ge==="loggia"?Ju(s,Xe):Ke>.3&&Ri(s,Xe)),g0==null||g0()}if(Dt&&Math.abs(Fo(bt))>28&&R0(ht,zt,bt)){const te=oe(hn("ch"+ht.toFixed(1))),le=ht+(te()-.5)*1.5,pe=zt+(te()-.5)*1.5;R0(le,pe,bt)&&t4(s,le,pe,Lt-.1,1.7+te()*.5)}try{const te=de?Dr.slice(0,3).concat([...Ot.slice(Jt),...Ot.slice(0,Jt)].slice(ua.length)):Ot;s.painted.horizontal(te,Lt,!0,void 0,Nt.slice(1))}catch{}}const i=We,g=6.15,x=fs;s.painted.horizontal(G0(i,0,x,-a0-.26,a0+.26),vn,!1),o0(s.stucco,i,0,x,-a0-.3,a0+.3,vn,g);const{risers:b,rampLength:M,rampAcross:S}=oo.level,z=(tt,bt,ht,zt)=>{const Lt=G0(i,tt,bt,ht,zt);for(let Dt=0;Dt<4;Dt++){const[Nt,Ot]=Lt[Dt],[Jt,de]=Lt[(Dt+1)%4];s.terra.quad([Nt,0,Ot],[Nt,Ne,Ot],[Jt,Ne,de],[Jt,0,de])}s.terra.horizontal(Lt,0,!1)};z(b[2]+.04,x,-a0,S[0]),z(oo.level.rampLength,x,S[0],a0),z(K0.a0,K0.a1,-K0.hw,K0.hw);const v=Ne/b.length;for(let tt=0;tt<2;tt++){const bt=b[tt];o0(s.painted,i,bt,b[tt+1],-a0,S[0],0,(tt+1)*v-.03),o0(s.terra,i,bt+.04,b[tt+1],-a0,S[0],(tt+1)*v-.03,(tt+1)*v),o0(s.painted,i,bt,bt+.04,-a0,S[0],(tt+1)*v-.03,(tt+1)*v+.004)}o0(s.painted,i,b[2],b[2]+.04,-a0,S[0],0,Ne+.004);{const tt=S[0],bt=a0,ht=lt(i,0,tt),zt=lt(i,0,bt),Lt=lt(i,M,tt),Dt=lt(i,M,bt);s.rubber.quad([ht[0],.005,ht[1]],[zt[0],.005,zt[1]],[Dt[0],Ne,Dt[1]],[Lt[0],Ne,Lt[1]]),s.painted.quad([ht[0],0,ht[1]],[Lt[0],0,Lt[1]],[Lt[0],Ne,Lt[1]],[ht[0],.005,ht[1]])}const y=new Set,P=[];P.push(sa(i,-.3,a0+.3,0,g,a0-.05,1.72,.3)),P.push(sa(i,x-.3,a0+.3,Ne-.01,g,1.15,Ne+1.42,.32));for(const[tt,bt]of[[x-.36,x-.3],[x+.02,x+.08]])for(const ht of[-1,1]){const zt=ht<0?-a0:1.15,Lt=ht<0?-1.15:a0;o0(s.painted,i,tt,bt,zt,Lt,Ne+1.37,Ne+1.45),s.painted.horizontal(G0(i,tt,bt,zt,Lt),Ne+1.37,!1)}for(const tt of[-1,1])o0(s.painted,i,x-.36,x+.08,tt*1.15-.04,tt*1.15+.04,Ne+1.37,Ne+1.45);for(const tt of[-1,1])o0(s.painted,i,-.36,-.28,tt*(a0-.05),tt*(a0+.3),1.67,1.75);const A=K0;o0(s.stucco,i,A.a0,A.a1+.3,-A.hw-.3,-A.hw,0,3.4);const _=(tt,bt,ht,zt,Lt,Dt,Nt)=>{const Ot=Lt>0?Math.min(ht,A.a1-.205):ht;o0(tt,i,bt,Ot,A.hw-Lt,A.hw-zt,Dt,Nt),Dt>0&&tt.horizontal(G0(i,bt,Ot,A.hw-Lt,A.hw-zt),Dt,!1)},T=.165;_(s.stucco,A.a0,A.a1+.3,-.3,-T,0,3.4);let I=A.a0;for(const[tt,bt,ht,zt]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Lt=tt-bt,Dt=tt+bt;_(s.stucco,I,Lt,-T,0,0,3.4),_(s.terra,Lt,Dt,-T,0,0,Ne+.04);const Nt=new ln;Nt.moveTo(-bt,ht),Nt.quadraticCurveTo(0,ht+2*zt,bt,ht),Nt.lineTo(bt,3.4),Nt.lineTo(-bt,3.4),Nt.closePath();const Ot=new En(Nt,{depth:T,bevelEnabled:!1,curveSegments:16}),[Jt,de]=lt(i,tt,A.hw);Ot.applyMatrix4(new O0().makeBasis(new st(i.ax,0,i.az),new st(0,1,0),new st(i.cx,0,i.cz)).setPosition(Jt,0,de)),P.push(Ot);for(let te=0;te<8;te++){const le=1.38+.084*te;_(s.ceramic,tt-.04,tt+.04,-T,-T+.012,le,le+.081)}I=Dt}_(s.painted,11.4,12.16,0,.07,2.52,2.63),_(s.painted,11.36,12.17,0,.1,2.63,2.68),_(s.stucco,I,12.33,-T,0,0,3.4),_(s.stucco,12.71,A.a1+.3,-T,0,0,3.4),_(s.stucco,12.33,12.71,-T,0,0,.82),_(s.stucco,12.33,12.71,-T,0,2.46,3.4),_(s.timberDark,12.33,12.71,-T,-.12,.82,2.46),rc(s,_,12.52,.38,.85,2.43,.095,!0);const G=v1.opening/2+v1.pierWidth/2,E=.075,j=G-v1.pierWidth/2,L=(j+E)/2,D=Ne+2,q=D-Ne-.06,C=q/2,N=A.a1;for(const tt of[-G,0,G]){const bt=tt===0?E:v1.pierWidth/2;o0(s.painted,i,N-.13,N+.13,tt-bt,tt+bt,Ne,D),o0(s.painted,i,N-.17,N+.17,tt-bt-.04,tt+bt+.04,D-.055,D)}const F=(tt,bt,ht,zt,Lt,Dt,Nt=i)=>{const Ot=Jt=>{const de=Math.abs(Jt),te=de<zt?de/zt:1+(de-zt)/(ht-zt);return Lt+Dt*(.74-.26*Math.cos(te*Math.PI))};for(const Jt of[!1,!0]){const de=new ln,te=Jt?.36:.28;de.moveTo(-ht,Jt?Ot(-ht)-.044:Lt);for(let we=1;we<=24;we++){const ee=ht*(we/12-1);de.lineTo(ee,Jt?Ot(ee)-.044:Lt)}for(let we=24;we>=0;we--){const ee=ht*(we/12-1);de.lineTo(ee,Ot(ee)-(Jt?0:.044))}de.closePath();const le=new En(de,{depth:te,bevelEnabled:!1}),[pe,Ve]=lt(Nt,tt-te/2,bt);le.applyMatrix4(new O0().makeBasis(new st(-Nt.cx,0,-Nt.cz),new st(0,1,0),new st(Nt.ax,0,Nt.az)).setPosition(pe,0,Ve)),P.push(le)}};F(N,0,A.hw,L,D,.16);for(const tt of[-1,1]){const bt=tt*L,ht=(j-E)/2,zt=bt-.0425,Lt=bt+.0425,Dt=D+.014;o0(s.ironB,i,N-.151,N-.138,zt,Lt,Dt,Dt+.08),s.ironB.horizontal(G0(i,N-.151,N-.138,zt,Lt),Dt,!1);const Nt=(de,te,le,pe)=>o0(s.ironB,i,N-te,N+te,bt+de-te,bt+de+te,Ne+le,Ne+pe);for(const de of[-1,1]){Nt(de*(ht-.02),.019,.05,q);const te=de*(ht-.02)*.63;Nt(te,.011,.05,C-.042),Nt(te,.011,C+.042,q);const[le,pe]=lt(i,N,bt+te),Ve=new pn(.045,.01,6,16);Ve.rotateY(Math.atan2(-i.cz,i.cx)).translate(le,Ne+C,pe),X0.push(Ve),Nt(de*(ht-.02)*.31,.009,.05,q);for(const we of[-1,1]){const ee=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([Le,Ye])=>{const[Ke,v0]=lt(i,N,bt+de*Le);return new st(Ke,Ne+C+we*Ye,v0)});X0.push(new yn(new Ks(ee),14,.007,5,!1))}}Nt(0,.01,.05,q);const Ot=bt+tt*(ht-.02),Jt=bt-tt*(ht-.055);o0(s.ironB,i,N-.041,N+.029,Jt-.05,Jt+.05,Ne+C-.15,Ne+C+.025);for(const de of[.17,q-.405]){o0(s.ironB,i,N-.031,N+.031,Ot-.049,Ot+.049,Ne+de,Ne+de+.045);const[te,le]=lt(i,N-.028,Ot);X0.push(Ps([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],te,Ne+de-.02,le,10))}for(const de of[.05,q-.045])o0(s.ironB,i,N-.034,N+.034,bt-ht,bt+ht,Ne+de,Ne+de+.045)}const U=ko,B=Ne+2.25;for(const tt of[-1,1]){const bt=(Lt,Dt,Nt,Ot,Jt,de,te)=>o0(Lt,i,Dt,Nt,tt>0?Ot:-Jt,tt>0?Jt:-Ot,de,te);bt(s.stucco,U.a0,U.a1+.3,U.hw,U.hw+.3,0,B),bt(s.painted,U.a0,U.a1+.3,U.hw-.04,U.hw+.34,B,B+.07),bt(s.painted,U.a0+.3,U.a1-.3,U.path,U.path+.1,Ne,Ne+.16);const ht=lt(i,tt>0?U.a0+.4:U.a1-.4,tt*U.hw),zt=lt(i,tt>0?U.a1-.4:U.a0+.4,tt*U.hw);l.push({p:ht,q:zt,n:[-i.cx*tt,-i.cz*tt],top:B+.05});for(let Lt=U.a0+.6;Lt<U.a1-.4;Lt+=.6){const[Dt,Nt]=lt(i,Lt,tt*(U.path+U.hw)/2+tt*.05);m.push({x:Dt,z:Nt,nx:i.cx*tt,nz:i.cz*tt,width:U.hw-U.path-.12,lane:"garden",s:Lt})}}for(const tt of[-1,1]){const bt=(Lt,Dt,Nt,Ot,Jt,de,te)=>o0(Lt,i,Dt,Nt,tt>0?Ot:-Jt,tt>0?Jt:-Ot,de,te);bt(s.stucco,A.a0,A.a1+.3,A.hw,A.hw+.3,3.4,6.14),bt(s.painted,A.a0,A.a1+.32,A.hw-.025,A.hw+.32,6.14,6.22),bt(s.stucco,A.a1+.1,A.a1+.3,A.hw+.3,U.hw,0,6.14),bt(s.painted,A.a1+.08,A.a1+.32,A.hw+.32,U.hw,6.14,6.22),bt(s.stucco,U.a0,U.a1+.3,U.hw,U.hw+.3,B+.07,6.14),bt(s.painted,U.a0,U.a1+.3,U.hw-.025,U.hw+.32,6.14,6.22);const ht=A.a1-(tt>0?.98:1.38),zt=tt>0?3.63:3.82;bt(s.timberDark,ht-.44,ht+.44,A.hw-.055,A.hw,zt,5.25);for(let Lt=0;Lt<2;Lt++){const Dt=ht-.395+.405*Lt;bt(s.shutterG,Dt,Dt+.385,A.hw-.071,A.hw-.055,zt+.04,5.21)}bt(s.terra,ht-.5,ht+.5,A.hw-.2,A.hw,zt-.065,zt),s.painted.horizontal(G0(i,ht-.5,ht+.5,tt*A.hw,tt*(A.hw-.2)),zt-.065,!1);for(let Lt=-4;Lt<=4;Lt++)bt(s.ironB,ht+Lt*.11-.009,ht+Lt*.11+.009,A.hw-.168,A.hw-.15,zt,zt+.88);bt(s.ironB,ht-.46,ht+.46,A.hw-.18,A.hw-.14,zt+.88,zt+.915);for(const Lt of[ht-.46,ht+.44])bt(s.ironB,Lt,Lt+.02,A.hw-.14,A.hw,zt+.88,zt+.915)}{const ht=(zt,Lt,Dt,Nt,Ot,Jt)=>o0(zt,i,27.85-Nt,27.85+Nt,-.52+Lt,-.52+Dt,Ot,Jt);for(const zt of[-1,1]){const Lt=zt*.575;ht(s.painted,Math.min(.99*zt,1.54*zt),Math.max(.99*zt,1.54*zt),.14,0,2.56);for(let Dt=-3;Dt<=3;Dt++){const Nt=Lt+Dt*.135;ht(s.ironB,Nt-.013,Nt+.013,.017,.04,2.3)}for(const Dt of[.04,2.26])ht(s.ironB,Lt-.415,Lt+.415,.021,Dt,Dt+.04);if(zt<0)for(let Dt=0;Dt<6;Dt++){const Nt=Lt-.405+Dt*.135;o0(s.timber,i,27.85+.028,27.85+.075,-.52+Nt,-.52+Nt+.133,0,2.3)}}ht(s.painted,-.16,.16,.14,0,2.3),ht(s.painted,-.99,.99,.14,2.3,2.56),F(27.85,-.52,1.27,.575,2.56,.16),o0(s.painted,i,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),o0(s.stucco,i,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const V=wn.find(tt=>tt.id==="6265201UF1366N_part2");if(V){const[tt,bt]=[...V.ring].sort((we,ee)=>Pe(i,...we)[0]-Pe(i,...ee)[0]).slice(0,2).sort((we,ee)=>Pe(i,...we)[1]-Pe(i,...ee)[1]),ht=bt[0]-tt[0],zt=bt[1]-tt[1],Lt=Math.hypot(ht,zt),Dt=Lt/2,Nt=n0([(tt[0]+bt[0])/2,(tt[1]+bt[1])/2],[zt,-ht]),Ot=(we,ee,Le,Ye,Ke,v0,Qt)=>o0(we,Nt,ee,Le,Ye,Ke,v0,Qt),Jt=2.17,de=1.08,te=4.22,le=5.7,pe=6.06,Ve=2.2;P.push(sa(Nt,0,Dt,0,te,de,Jt,.32)),Ot(s.stucco,.32,Ve,-Dt,Dt,Jt+de,pe),s.soffit.horizontal(G0(Nt,.32,Ve,-de,de),Jt+de,!1),Ot(s.painted,0,.32,-Dt,Dt,le,pe),Ot(s.painted,-.035,.32,-.083,.083,te,le),Ot(s.painted,-.055,0,-Dt,Dt,le,le+.07),Ot(s.painted,-.052,0,-Dt,Dt,te-.1,te),Ot(s.ironB,-.065,0,-.054,.054,3.55,3.92),Ot(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),Ot(s.pane,-.342,-.158,-.092,.092,3.51,3.83),Ot(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),Ot(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const we of[-.092,.092])Ot(s.ironB,-.353,-.329,we-.012,we+.012,3.51,3.83);for(const we of[-1,1]){const ee=(Le,Ye,Ke,v0,Qt,ge,be)=>Ot(Le,Ye,Ke,we>0?v0:-Qt,we>0?Qt:-v0,ge,be);ee(s.stucco,.32,Ve,de,Dt,0,Jt+de),ee(s.painted,0,.32,Dt-.16,Dt,te,le),ee(s.timberDark,.12,.32,.083,Dt-.16,te,le);for(let Le=0;Le<3;Le++){const Ye=(Dt-.3)/3,Ke=.12+Le*Ye;if(Le===2){ee(s.timberDark,.065,.12,Ke,Ke+Ye-.035,te+.06,le-.065);for(let v0=0;v0<18;v0++){const Qt=te+.092+.074*v0;ee(s.timber,.043,.065,Ke+.023,Ke+Ye-.058,Qt,Qt+.042)}}else ee(s.glass,.1,.12,Ke,Ke+Ye-.035,te+.06,le-.065);Le<2&&ee(s.timberDark,.085,.1,Ke,Ke+Ye-.035,te+.67,te+.703)}}for(const we of[-1,1]){const ee=we<0?-Dt+.16:.083,Le=we<0?-.083:Dt-.16;Ot(s.painted,-.075,.12,ee,Le,te,te+.045),s.painted.horizontal(G0(Nt,-.075,0,ee,Le),te,!1)}for(let we=0;we<16;we++){const[ee,Le]=lt(Nt,-.589,(we-7.5)*Lt/16),Ye=new pn(.074,.012,5,9,Math.PI);Ye.rotateY(Math.atan2(-Nt.cz,Nt.cx)).translate(ee,pe-.081,Le),Na.push(Ye)}p1(s,{p:bt,d:[-Nt.cx,-Nt.cz],n:[-Nt.ax,-Nt.az],len:Lt,H:pe},1.7)}o0(s.painted,i,U.a1-.032,U.a1+.232,-1.7,U.hw,B,B+.055),z(U.a0,U.a1+.3,-1.7,U.hw),o0(s.painted,i,U.a1,U.a1+.2,-1.7,U.hw,Ne,B),l.push({p:lt(i,A.a0+.2,A.hw),q:lt(i,A.a1-.2,A.hw),n:[-i.cx,-i.cz],top:3.4}),l.push({p:lt(i,A.a1-.2,-A.hw),q:lt(i,A.a0+.2,-A.hw),n:[i.cx,i.cz],top:3.4});const $=[],K=[],ot=new Oe,yt=new Oe,ft=(tt,bt,ht,zt)=>{const[Lt,Dt]=lt(i,tt,bt),Nt=new st(-Math.sign(bt)*i.cx,0,-Math.sign(bt)*i.cz),Ot=new As().setFromUnitVectors(new st(0,1,0),Nt),Jt=Ps([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);$.push(Jt.applyQuaternion(Ot).translate(Lt,Ne+ht,Dt)),$.push(new Ln(zt,14,10).translate(Lt+.045*Nt.x,Ne+ht,Dt+.045*Nt.z))};for(const{side:tt,along:bt,width:ht,height:zt,bays:Lt}of r1){const Dt=(pe,Ve,we,ee,Le,Ye,Ke)=>o0(pe,i,Ve,we,tt*a0-Math.max(tt*ee,tt*Le),tt*a0-Math.min(tt*ee,tt*Le),Ne+Ye,Ne+Ke),Nt=bt-ht/2,Ot=bt+ht/2,Jt=6.55,de=Ma/2,te=Lt[0]-de,le=Lt[1]+de;for(const[pe,Ve]of[[0,te],[Lt[0]+de,Nt-.1],[Ot+.1,Lt[1]-de],[le,Jt-.44],[Jt+.44,x]])Dt(s.painted,pe,Ve,-U1-.06,0,-Ne,2.65);Dt(ot,te,le,-.025,.016,-.04,Ss),Dt(s.painted,Nt-.1,Ot+.1,-.3,0,zt+.08,2.65),s.painted.horizontal(G0(i,Nt-.1,Ot+.1,tt*a0,tt*(a0+.27)),Ne+zt+.08,!1),Dt(s.terra,Nt-.1,Ot+.1,-.26,-.025,0,Ss);for(const pe of Lt){const Ve=pe-de,we=pe+de,ee=U1,Le=Ss;Dt(s.terra,Ve,we,-ee-.04,-.025,0,Le);const Ye=new ln;Ye.moveTo(-de,2.1),Ye.quadraticCurveTo(0,2.32,de,2.1),Ye.lineTo(de,2.65),Ye.lineTo(-de,2.65),Ye.closePath();const Ke=new En(Ye,{depth:ee+.05,bevelEnabled:!1,curveSegments:18}),[v0,Qt]=lt(i,pe,tt*a0+Math.min(tt,0)*(ee+.05));Ke.applyMatrix4(new O0().makeBasis(new st(i.ax,0,i.az),new st(0,1,0),new st(i.cx,0,i.cz)).setPosition(v0,Ne,Qt));const ge=new r0(Ke,t.painted);ge.castShadow=ge.receiveShadow=!0,n.add(ge);const be=tt>0&&pe===Lt[1],je=be?s.timberDark:s.timber,Ge=(Ae,Ee,mt,Ct,Kt,he,qe)=>Dt(Ae,pe+Ee,pe+mt,Ct-ee,Kt-ee,Le+he,Le+qe);Ge(s.timberDark,-de,de,-.07,-.015,0,2.14),Ge(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Ae of[-1,1])Ge(s.timberDark,Ae*.438-.023,Ae*.438+.023,-.016,.036,0,2.045),Ge(je,Ae*.373-.036,Ae*.373+.036,.007,.026,.02,1.98);for(const Ae of[.02,.82,1.9])Ge(je,-.34,.34,.007,.026,Ae,Ae+.08);for(let Ae=0;Ae<6;Ae++){const Ee=-.33+Ae*.11,mt=je.seed;for(const[Ct,Kt]of[[.1,.82],[.9,1.9]])be&&(je.seed=-(Kt-Ct)),Ge(je,Ee,Ee+.106,.008,.017,Ct,Kt);je.seed=mt}Ge(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Ae of[-.11,0,.11]){const[Ee,mt]=lt(i,pe+Ae,tt*(a0+ee-.034));K.push(new Wo(.011,.011,.36,10).translate(Ee,Ne+Le+1.36,mt));for(const qe of[1.19,1.53]){const[h0,g0]=lt(i,pe+Ae,tt*(a0+ee-.023));X0.push(new Ln(.017,10,6).translate(h0,Ne+Le+qe,g0))}const[Ct,Kt]=lt(i,pe,tt*(a0+ee-.051)),he=new As().setFromUnitVectors(new st(0,1,0),new st(i.ax,0,i.az));K.push(new Wo(.01,.01,.36,10).applyQuaternion(he).translate(Ct,Ne+Le+1.36+Ae,Kt))}if(ft(pe-.32,tt*(a0+ee-.025),Le+.86,.03),be)Dt(s.terra,pe-.307,pe+.307,-.82,-.203,Le,Le+.004);else{Dt(s.painted,pe-.37,pe+.37,-.82,-.14,Le,Le+.004);const Ae=(Ee,mt)=>{const Ct=tt*(a0+mt);yt.horizontal(G0(i,Ee-.035,Ee+.035,Ct-.035,Ct+.035),Ne+Le+.006,!0,(Kt,he)=>{const[qe,h0]=Pe(i,Kt,he);return[.5-tt*(qe-Ee)/.07,.5+tt*(h0-Ct)/.07]})};for(let Ee=0;Ee<10;Ee++)Ae(pe+(Ee-4.5)*.073,.18);for(const Ee of[-1,1])for(let mt=1;mt<=8;mt++)Ae(pe+Ee*.3285,.18+mt*.073)}Dt(s.coir,pe-.29,pe+.29,-.81,-.22,Le+.004,Le+.019),Dt(s.painted,Ve,Ve+.022,-.46,-.38,1.16,1.25)}Dt(s.timberDark,Nt-.1,Ot+.1,-.25,-.19,Ss,zt+.08);for(const pe of[Nt-.1,Ot])Dt(s.timberDark,pe,pe+.1,-.19,-.135,Ss,zt),Dt(s.timber,pe+.016,pe+.084,-.135,-.128,Ss,zt);Dt(s.timberDark,Nt-.1,Ot+.1,-.19,-.135,zt,zt+.08),Dt(s.timber,Nt-.084,Ot+.084,-.135,-.128,zt,zt+.064);for(const pe of[Nt,bt]){const Ve=pe+ht/2;Dt(s.timberDark,pe+.004,Ve-.004,-.19,-.16,Ss+.004,zt);for(const[we,ee]of[[.12,.79],[.9,zt-.1]]){const Le=(Ke,v0)=>{const Qt=pe+.06+Ke,ge=Ve-.06-Ke,be=we+Ke,je=ee-Ke,Ge=(Ee,mt)=>{const[Ct,Kt]=lt(i,Ee,tt*(a0+v0));return[Ct,Ne+mt,Kt]},Ae=[Ge(Qt,be),Ge(ge,be),Ge(ge,je),Ge(Qt,je)];return tt===1?Ae.reverse():Ae};let Ye=Le(0,.16);for(const[Ke,v0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const Qt=Le(Ke,v0);for(let ge=0;ge<4;++ge){const be=(ge+1)%4;(Ke===.028||Ke===.037?s.timber:s.timberDark).quad(Ye[ge],Ye[be],Qt[be],Qt[ge])}Ye=Qt}s.timber.quad(Ye[0],Ye[1],Ye[2],Ye[3],pe,we)}}for(const pe of[-.042,.042])for(const Ve of[.24,.85,1.81]){const[we,ee]=lt(i,bt+pe,tt*(a0+.154));$.push(Ps([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],we,Ne+Ve-.03,ee,10))}ft(bt+tt*(ht/2-.042),tt*(a0+.16),.85,.021),Dt(s.painted,Jt-.44,Jt+.44,-.3,0,0,.97),Dt(s.painted,Jt-.44,Jt+.44,-.3,0,2.08,2.65),s.painted.horizontal(G0(i,Jt-.44,Jt+.44,tt*a0,tt*(a0+.17)),Ne+2.08,!1),Dt(s.terra,Jt-.46,Jt+.46,-.25,.065,.96,1),s.terra.horizontal(G0(i,Jt-.46,Jt+.46,tt*a0,tt*(a0-.065)),Ne+.96,!1),Dt(s.timberDark,Jt-.44,Jt+.44,-.25,-.17,1,2.08),Ao(s,Dt,Jt-.44,Jt,1,2.08,-.16,s.timberDark),Ao(s,Dt,Jt,Jt+.44,1,2.08,-.16,s.timberDark),Dt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const pe of[5.575,5.876])Dt(s.painted,pe,pe+.029,0,.019,.17,.45);for(const pe of[.17,.422])Dt(s.painted,5.604,5.876,0,.019,pe,pe+.028);for(let pe=0;pe<10;pe++){const Ve=.198+.0224*pe;Dt(s.painted,5.604,5.876,.004,.014,Ve,Ve+.019)}}const Tt=new r0(Ys(K),t.ironGreen);Tt.name="elena-door-grilles",Tt.castShadow=Tt.receiveShadow=!0,n.add(Tt);const Yt=new r0(Ys($),t.brass);Yt.name="elena-brass-knobs",n.add(Yt);const Xt=oo.signs[0],[ze,Et]=lt(i,Math.min(Xt.along,M-Xt.width/2-.05),a0);u.push({x:ze,z:Et,y:Ne+Xt.up,nx:-i.cx,nz:-i.cz,text:Xt.text.join(" "),w:Xt.width});const ue=oo.hatch;o0(s.painted,i,ue.along-ue.width/2,ue.along+ue.width/2,a0-.025,a0,ue.up-ue.height/2,ue.up+ue.height/2);const ye=new Oe;fi(s,i,oo.lantern.along,vn,ye);const[ae,Bt]=lt(i,oo.lantern.along,0),Se=new r0(Ps([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],ae,vn-.386,Bt,16),t.ceramicWhite);Se.name="elena-unlit-globe",n.add(Se);{const tt=lt(i,-.3,a0+.3),bt=lt(i,-.3,-a0-.3),ht=bt[0]-tt[0],zt=bt[1]-tt[1],Lt=Math.hypot(ht,zt),Dt=[ht/Lt,zt/Lt];p1(s,{p:tt,d:Dt,n:[Dt[1],-Dt[0]],len:Lt,H:g})}{const tt=fo.gateway,bt=tt.opening[1],ht=tt.thickness/2,zt=new ln;zt.moveTo(-bt-.16,0),zt.lineTo(-bt,0);const Lt=tt.archCrown+.033;zt.lineTo(-bt,Lt),zt.lineTo(bt,Lt),zt.lineTo(bt,0),zt.lineTo(bt+.16,0),zt.lineTo(bt+.16,tt.top-.13),zt.quadraticCurveTo(0,tt.top+.13,-bt-.16,tt.top-.13);const Dt=new En(zt,{depth:tt.thickness,bevelEnabled:!1,curveSegments:24});Dt.rotateY(Math.atan2(Re.ax,Re.az));const[Nt,Ot]=lt(Re,-ht,0);Dt.translate(Nt,0,Ot),y.add(Dt),P.push(Dt);const Jt=(Qt,ge,be,je)=>{const Ge=new ln,Ae=.145*(Qt/.98)**2,Ee=tt.top-.005-Ae-be;Ge.moveTo(-Qt,Ee),Ge.quadraticCurveTo(0,Ee+2*Ae,Qt,Ee),Ge.lineTo(Qt,Ee+je),Ge.quadraticCurveTo(0,Ee+je+2*Ae,-Qt,Ee+je);const mt=new En(Ge,{depth:2*ge,bevelEnabled:!1,curveSegments:24}),[Ct,Kt]=lt(Re,-ge,0);return mt.rotateY(Math.atan2(Re.ax,Re.az)).translate(Ct,0,Kt)},de=Ys([Jt(.98,.21,0,.085),Jt(.94,.178,.059,.063)]);y.add(de),P.push(de),o0(s.ironB,Re,-.141,.01,-bt,bt,tt.archCrown,Lt+.002),s.ironB.horizontal(G0(Re,-.141,.01,-bt,bt),tt.archCrown,!1);const te=s.ironB.seed;for(const[Qt,ge,be,je]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const Ge=je/2,Ae=Ge-be;o0(s.ironB,Re,Qt-Ge,Qt+Ge,ge-Ge,ge+Ge,-.004,.002),s.ironB.seed=-3170,o0(s.ironB,Re,Qt-Ae,Qt+Ae,ge-Ae,ge+Ae,.002,.004),s.ironB.seed=te;for(const Ee of[-1,1]){const mt=Qt+Ee*(Ae-.045);o0(s.ironB,Re,mt-.018,mt+.018,ge-.006,ge+.006,.004,.005)}}o0(s.ironB,Re,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const Qt of[-.39,-.164])o0(s.ironB,Re,-3.45,-3.19,Qt,Qt+.014,.002,.005);for(let Qt=0;Qt<9;Qt++){const ge=-3.45+.03*Qt;o0(s.ironB,Re,ge,ge+.02,-.376,-.164,.002,.005)}s.ironB.seed=te;{const Qt=bt+.146,ge=ht+.005;o0(s.ceramic,Re,ht-.001,ge,Qt-.11,Qt+.11,1.575,1.935);const be=(je,Ge,Ae)=>{const[Ee,mt]=lt(Re,ge+.002,Qt+.081),[Ct,Kt]=lt(Re,ge+.002,Qt+.081-Ge);s.glass.quad([Ee,je,mt],[Ct,je,Kt],[Ct,je+Ae,Kt],[Ee,je+Ae,mt])};be(1.892,.157,.014);for(const[je,Ge]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])be(je,Ge,.009),be(je-.019,Ge*.81,.008);be(1.611,.169,.009)}for(const Qt of tt.points){const ge=Pe(Re,Qt[0],Qt[1])[1],be=Math.sign(ge),je=(Ze,Me,t0,f0,s0,M0,l0)=>o0(Ze,Re,Me,t0,Math.min(f0*be,s0*be),Math.max(f0*be,s0*be),M0,l0);je(s.painted,-ht,ht,bt+.16,Math.abs(ge),0,tt.height),je(s.painted,-ht-.025,ht+.025,bt+.14,Math.abs(ge),1.99,2.06);for(const Ze of[-ht-.025,ht])s.painted.horizontal(G0(Re,Ze,Ze+.025,be*(bt+.14),ge),1.99,!1);const Ge=kh(be),Ae=lt(Re,Ge.a,Ge.c),Ee=n0(Ae,[Ge.da*Re.ax+Ge.dc*Re.cx,Ge.da*Re.az+Ge.dc*Re.cz]),mt=(Ze,Me,t0,f0,s0)=>{o0(s.ironB,Ee,Ze,Me,-t0,t0,f0,s0),s.ironB.horizontal(G0(Ee,Ze,Me,-t0,t0),f0,!1)},Ct=.72/6,Kt=1.085;mt(0,.75,.014,.045,.076),mt(0,.75,.014,2.094,2.125);for(const Ze of[.015,.735])mt(Ze-.014,Ze+.014,.015,.073,2.097);for(const Ze of[Kt-.335,Kt+.335])mt(.026,.724,.009,Ze-.006,Ze+.006);for(let Ze=1;Ze<=5;Ze++){const Me=.015+Ct*Ze;if(Ze===1||Ze===5){mt(Me-.007,Me+.007,.0055,.074,Kt-.041),mt(Me-.007,Me+.007,.0055,Kt+.041,2.096);const[t0,f0]=lt(Ee,Me,0);X0.push(new pn(.041,.007,6,16).rotateY(-Math.atan2(Ee.az,Ee.ax)).translate(t0,Kt,f0))}else mt(Me-.006,Me+.006,.005,.074,2.096)}for(const Ze of[-1,1])for(const Me of[-1,1]){const t0=f0=>{const s0=f0.map(([M0,l0])=>{const[k0,C0]=lt(Ee,.375+Ze*M0,0);return new st(k0,Kt+Me*l0,C0)});X0.push(new yn(new Ks(s0),20,.0045,5,!1))};t0([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),t0([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const Ze of[-1,1])mt(.363,.387,.009,Kt+Ze*.244-.017,Kt+Ze*.244+.017);je(s.ironB,-.14,-.101,bt-.026,bt+.002,0,tt.archCrown+.003);for(const Ze of[.23,1.54])je(s.ironB,-.22,-.112,bt-.037,bt+.04,Ze,Ze+.07),s.ironB.horizontal(G0(Re,-.22,-.112,be*(bt-.037),be*(bt+.04)),Ze,!1);const[he,qe]=lt(Re,.16,be*1.01),[h0,g0]=lt(Re,.16,be*2.38);if(l.push({p:[he,qe],q:[h0,g0],n:[-Re.ax,-Re.az],top:2.42,base:1.65}),be<0){const Ze=fo.walls.find(H0=>H0.id==="elena-north-patio-east"),Me=Ze.doors[0],{from:t0,to:f0}=fo.lane,s0=n0([Re.ox,Re.oz],[f0[0]-t0[0],f0[1]-t0[1]]),M0=Pe(s0,Me.at[0],Me.at[1])[0],l0=.87,k0=l0+Ze.thickness,C0=8.75,T0=Me.width+.18,N0=M0-T0/2,x0=(H0,_0,V0,Vs,Ho,kn,zn)=>o0(H0,s0,_0,V0,-Ho,-Vs,kn,zn);x0(s.stucco,.12,C0,l0,k0,-.012,Ze.height),x0(s.painted,.12,C0,l0-.012,k0+.014,Ze.height,Ze.height+.045),s.painted.horizontal(G0(s0,.12,C0,-l0,.012-l0),Ze.height,!1),x0(e,.14,C0,.748,l0+.01,-.005,.003);for(const H0 of[M0-T0,M0]){const _0=H0-Me.width/2,V0=H0+Me.width/2;x0(s.timberDark,_0,V0,l0-.014,l0+.012,0,Me.height);for(let Ho=0;Ho<9;Ho++){const kn=_0+Ho*Me.width/9;x0(s.timberDark,kn+.002,kn+Me.width/9-.002,l0-.023,l0-.014,.018,Me.height)}for(const Ho of[_0,V0-.055])x0(s.timberDark,Ho,Ho+.055,l0-.036,l0-.023,.008,Me.height);for(const Ho of[.015,.74,Me.height-.065])x0(s.timberDark,_0+.055,V0-.055,l0-.036,l0-.023,Ho,Ho+.058);const Vs=H0<N0?_0+.08:V0-.08;x0(s.ironB,Vs-.015,Vs+.015,l0-.068,l0-.022,.916,.95),x0(s.ironB,Vs-.028,Vs+.028,l0-.095,l0-.066,.905,.961)}for(const H0 of[N0-T0,N0,N0+T0])x0(s.painted,H0-.09,H0+.09,l0-.082,l0+.02,0,Ze.height+.065);x0(s.painted,N0-T0-.09,N0+T0+.09,l0-.079,l0+.03,Me.height,Ze.height+.065),s.painted.horizontal(G0(s0,N0-T0-.09,N0+T0+.09,-l0,.079-l0),Me.height,!1);const Do=n0(lt(s0,N0,-.915),[s0.cx,s0.cz]);F(0,0,T0+.14,T0/2,Ze.height+.045,.25,Do);const no=N0+T0+.27;for(const[H0,_0,V0]of[[1.64,.105,.16],[1.38,.22,.113]])x0(s.ironB,no-_0/2,no+_0/2,l0-.014,l0+.003,H0-V0/2,H0+V0/2),x0(s.painted,no-_0/2+.012,no+_0/2-.012,l0-.018,l0-.014,H0-V0/2+.012,H0+V0/2-.012);x0(s.painted,no-.034,no+.034,l0-.025,l0+.002,1.035,1.145),x0(s.ironB,no-.014,no+.014,l0-.034,l0-.025,1.076,1.104);continue}const Xe=1.36;je(s.painted,.13,8.75,Xe,Xe+.18,0,2.78),je(s.painted,.13,8.75,Xe-.025,Xe+.205,1.87,1.94);for(const Ze of[Xe-.025,Xe+.18])s.painted.horizontal(G0(Re,.13,8.75,Ze,Ze+.025),1.87,!1);{const s0=(_0,V0,Vs,Ho,kn,zn)=>_0.horizontal(G0(Re,V0,Vs,Ho,kn),zn,!1);je(s.timberDark,2.55,4.17,Xe-.03,Xe,.62,2.02);const M0=Math.round((2.02-.65)/.049),l0=(2.02-.65)/M0;for(let _0=0;_0<M0;_0++){const V0=.635+_0*l0;je(s.timber,2.55,4.17,Xe-.045,Xe-.03,V0,V0+l0-.009),s0(s.timber,2.55,4.17,Xe-.045,Xe-.03,V0)}const k0=2.55-.065,C0=4.17+.065;je(s.painted,k0,C0,Xe-.22,Xe,.51,.6),je(s.terra,2.55-.08,4.17+.08,Xe-.24,Xe,.6,.635),s0(s.painted,k0,C0,Xe-.22,Xe,.51),s0(s.terra,k0,C0,Xe-.24,Xe-.22,.6);for(const[_0,V0]of[[2.55-.08,k0],[C0,4.17+.08]])s0(s.terra,_0,V0,Xe-.24,Xe,.6);const T0=12,N0=.011,x0=s.ironG,Do=2.02+.05;for(let _0=0;_0<=T0;_0++){const V0=2.55+1.62*_0/T0;je(x0,V0-N0,V0+N0,Xe-.212,Xe-.19,.63,Do)}const no=[.7,1.46,2.04],H0=.028;for(const _0 of no){je(x0,2.55,4.17,Xe-.22,Xe-.185,_0,_0+H0),s0(x0,2.55,4.17,Xe-.22,Xe-.185,_0);for(const V0 of[2.55,4.17])je(x0,V0-.01,V0+.01,Xe-.185,Xe,_0,_0+H0),s0(x0,V0-.01,V0+.01,Xe-.185,Xe,_0)}}for(const Ze of Mh)je(s.painted,Ze-.4,Ze+.4,.79,Xe,0,.31),je(s.coir,Ze-.36,Ze+.36,.84,Xe-.05,.31,.32)}{const ge=(Ae,Ee,mt,Ct,Kt,he,qe)=>o0(Ae,Re,-Kt,-Ct,-3.182+Ee,-3.182+mt,he,qe);ge(s.painted,-.503,.503,.146,.204,0,2.035),ge(s.ironB,-.405,.405,.201,.21,.025,1.967);const be=s.timberDark.seed;s.timberDark.seed=15,ge(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const Ae of[-1,1]){const Ee=Ae*.346;ge(s.timberDark,Ee-.034,Ee+.034,.227,.249,.05,1.93);const mt=Ae*.447;ge(s.painted,mt-.043,mt+.043,.202,.276,0,2.012)}for(const[Ae,Ee]of[[.05,.149],[.699,.788],[1.826,1.93]])ge(s.timberDark,-.313,.313,.228,.249,Ae,Ee);s.timberDark.seed=be,ge(s.terra,-.429,.429,.188,.359,.004,.041),ge(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[je,Ge]=lt(Re,-.278,-3.182-.327);X0.push(new Ln(.031,10,8).translate(je,.969,Ge));for(const[Ae,Ee,mt,Ct]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const Kt=new ln;Kt.moveTo(-Ae,mt),Kt.quadraticCurveTo(0,mt+.154,Ae,mt),Kt.lineTo(Ae,mt+Ct),Kt.quadraticCurveTo(0,mt+Ct+.154,-Ae,mt+Ct),Kt.closePath();const he=new En(Kt,{depth:Ee+.164,bevelEnabled:!1,curveSegments:18}),[qe,h0]=lt(Re,-Ee,-3.182);he.rotateY(Math.atan2(Re.ax,Re.az)).translate(qe,0,h0),y.add(he),P.push(he)}ge(s.painted,-.452,.452,.152,.24,1.97,2.084)}const le=Lr.walls.find(Qt=>Qt.id==="elena-north-corner-patio-wall");for(let Qt=0;Qt<2;Qt++){const ge=le.points[Qt],be=le.points[Qt+1],je=Math.hypot(be[0]-ge[0],be[1]-ge[1]),Ge=[(be[0]-ge[0])/je,(be[1]-ge[1])/je],Ae=[Ge[1],-Ge[0]],Ee={p:ge,d:Ge,n:Ae,H:le.height},mt=jo(Ee);mt(s.stucco,Qt===1?.012:-.12,je,-le.thickness,0,0,le.height),mt(s.painted,-.14,je+.14,-le.thickness-.03,.04,le.height,le.height+.065);const Ct=(Kt,he=0)=>[ge[0]+Kt*Ge[0]+he*Ae[0],ge[1]+Kt*Ge[1]+he*Ae[1]];if(Qt)s4(s,Ee,n,t,f,Ar.lamp.out+le.thickness/2);else{const{centre:Kt,y:he,tileW:qe,words:h0,gap:g0}=Ar.sign,[Xe,Ze]=Ct(Kt-.04);u.push({x:Xe,z:Ze,y:he,nx:Ae[0],nz:Ae[1],text:h0.join(" "),w:h0.join("").length*qe+2*g0});const Me=le.doors[0],t0=Math.hypot(Me.at[0]-ge[0],Me.at[1]-ge[1]);for(let f0=0;f0<10;f0++){const s0=t0+Me.width*(f0/10-.5);mt(s.timberDark,s0,s0+Me.width/10-.003,0,.046,0,Me.height)}mt(s.ironB,t0-.07,t0-.035,.04,.1,1.07,1.14)}for(const Kt of Ar.climbers.filter(he=>he.segment===Qt))l.push({p:Ct(Kt.from),q:Ct(Kt.to),n:Ae,top:Kt.base+Kt.height-.17,base:Kt.base,stemAt:Qt===0?.36:void 0})}const pe=B0.doorWidth/2;o0(s.painted,p,-2.5/2,B0.wallWidth/2,-.09,.09,0,B0.wallHeight+B0.rise);const Ve=s.painted.seed,we=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const Qt of B0.steps){o0(s.painted,p,-Qt.width/2,Qt.width/2,Qt.front,Qt.back,0,Qt.top-.02),o0(s.painted,p,-Qt.width/2+.001,Qt.width/2-.001,Qt.front+.002,Qt.back-.001,Qt.top-.02,Qt.top-.003);for(let ge=0;ge<6;ge++){const be=Qt.width*(ge/6-.5);o0(s.terra,p,be,be+Qt.width/6-.004,Qt.front,Qt.back-.004,Qt.top-.02,Qt.top)}}s.painted.seed=Ve,s.terra.seed=we;{const{height:Qt,ring:ge}=B0.bed,[be,je]=B0.steps,[Ge,Ae]=Pe(p,ge[0][0],ge[0][1]),[Ee,mt]=Pe(p,...lt(p0,0,.92)),Ct=je.width/2,Kt=be.width/2+.14,he=-.18/2,qe=(Me,t0)=>lt(p,Me,t0),h0=[qe(Ct,he),qe(Ct,je.back),qe(Ct,be.back),qe(Kt-.003,be.back),qe(Kt-.003,mt-.003),qe(Ee,mt-.003),qe(Ee,he)],g0=(Me,t0,f0)=>s.painted.quad([t0[0],f0,t0[1]],[Me[0],f0,Me[1]],[Me[0],Qt,Me[1]],[t0[0],Qt,t0[1]]);g0(h0[1],h0[2],je.top-.02);for(let Me=2;Me<h0.length-1;Me++)g0(h0[Me],h0[Me+1],Me===2?be.top-.02:-.012);const Xe=Qt-.06,Ze=[qe(Kt+.035,Ae+.105),qe(Kt+.035,be.back+.035),qe(Ge+.014,be.back+.035),qe(Ge+.014,he-.11),qe(Ee-.06,he-.11),qe(Ee-.06,Ae+.105)];s.painted.horizontal(h0,Qt,!0,void 0,[Ze]);for(let Me=0;Me<Ze.length;Me++)g0(Ze[Me],Ze[(Me+1)%Ze.length],Xe);s.coir.horizontal(Ze,Xe)}{const{ring:Qt,height:ge}=B0.eastPlanter,[,,[be],[,je],[Ge]]=Qt.map(([Me,t0])=>Pe(p,Me,t0)),[Ae,Ee,mt]=B0.steps,Ct=-Ee.width/2,Kt=-.18/2,he=(Me,t0)=>lt(p,Me,t0),qe=Ge+.12,h0=[he(Ct,Kt),he(Ct,mt.front),he(Ct,Ee.back-.004),he(Ct,Ae.back),he(-Ae.width/2,Ae.back),he(be,Ae.back),he(be,je+.03),he(be-.009,je+.009),he(be-.03,je),he(qe,je),he(qe,-1.119),he(Ge-.018,-1.119),he(Ge-.018,Kt),he(-2.5/2,Kt)],g0=(Me,t0,f0)=>{for(let s0=0;s0<f0;s0++){const[M0,l0]=Me[s0],[k0,C0]=Me[(s0+1)%Me.length],T0=t0[s0]??-.012;T0>=ge||s.painted.quad([M0,T0,l0],[k0,T0,C0],[k0,ge,C0],[M0,ge,l0])}};g0(h0,[mt.top,Ee.top-.02,Ee.top,Ae.top-.02],h0.length-1);const Xe=[he(Ge+.1,je+.12),he(be,je+.12),he(be,Kt-.09),he(Ge+.1,Kt-.09)];s.painted.horizontal(h0,ge,!0,void 0,[Xe]);const Ze=ge-.065;g0(Xe,Xe.map(()=>Ze),Xe.length),s.coir.horizontal(Xe,Ze)}{const Qt=B0.rise,ge=Qt+B0.doorHeight,be=pe-.054,je=be-.077,Ge=s.timberDark,Ae=Ge.seed,Ee=(Me,t0,f0)=>{const[s0,M0]=lt(p,Me,t0);return[s0,f0,M0]},mt=[[Qt+.009,Qt+.124],[Qt+.67,Qt+.819],[ge-.168,ge-.079]];o0(Ge,p,-pe,pe,-.098,-.086,Qt,ge);for(const[Me,t0]of[[mt[0][1],mt[1][0]],[mt[1][1],mt[2][0]]]){const f0=t0-Me,s0=Ne+Ss+.1;Ge.seed=-f0;for(let M0=0;M0<4;M0++){const l0=je*(M0*.5-1),k0=l0+je*.5,C0=(N0,x0)=>[M0%2?.106-N0:N0,s0+(M0<2?x0:f0-x0)],T0=(N0,x0,Do,no,H0,_0)=>Ge.quadUV(Ee(N0,x0,Me),Ee(N0,x0,t0),Ee(no,H0,t0),Ee(no,H0,Me),C0(Do,0),C0(Do,f0),C0(_0,f0),C0(_0,0));T0(l0,-.098,0,l0+.005,-.108,.003),T0(l0+.005,-.108,.003,k0-.005,-.108,.103),T0(k0-.005,-.108,.103,k0,-.098,.106)}}Ge.seed=Ae;for(const Me of[-1,1]){const t0=(f0,s0,M0,l0)=>o0(Ge,p,Me>0?f0:-s0,Me>0?s0:-f0,M0,-.097,Qt,l0);t0(je,be,-.13,ge-.079),t0(be+.009,pe,-.125,ge-.046),t0(be+.017,be+.032,-.142,ge-.061)}o0(Ge,p,-pe,pe,-.125,-.097,ge-.046,ge),o0(Ge,p,-be-.032,be+.032,-.142,-.097,ge-.061,ge-.046),Ge.horizontal(G0(p,-be-.032,be+.032,-.142,-.098),ge-.061,!1);for(const[Me,t0]of mt){const f0=(s0,M0,l0,k0)=>Ge.quadUV(Ee(-je,M0,s0),Ee(-je,k0,l0),Ee(je,k0,l0),Ee(je,M0,s0),[s0,0],[l0,0],[l0,2*je],[s0,2*je]);f0(Me,-.098,Me,-.124),f0(Me,-.124,Me+.007,-.13),f0(Me+.007,-.13,t0-.007,-.13),f0(t0-.007,-.13,t0,-.124),f0(t0,-.124,t0,-.098)}const Ct=-be+.041,Kt=Qt+.81;o0(s.ironB,p,Ct-.017,Ct+.017,-.141,-.128,Kt-.126,Kt+.058),o0(s.ironB,p,Ct-.009,Ct+.009,-.18,-.139,Kt-.009,Kt+.009),o0(s.ironB,p,Ct-.012,Ct+.079,-.184,-.17,Kt-.009,Kt+.009);const[he,qe]=lt(p,Ct+.049,-.129),h0=new st(-p.cx,0,-p.cz),g0=new As().setFromUnitVectors(new st(0,1,0),h0),Xe=Ps([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);X0.push(Xe.applyQuaternion(g0).translate(he,Kt-.091,qe));for(const Me of[-pe-B0.frame.width,pe])o0(s.painted,p,Me,Me+B0.frame.width,-.15,.1,0,2.36);o0(s.painted,p,-pe,pe,-.15,.1,ge,2.36),s.painted.horizontal(G0(p,-pe,pe,-.15,-.125),ge,!1);const Ze=(Me,t0,f0,s0,M0)=>{const l0=C0=>{const T0=Me*(C0/8-1),N0=.0275*(1+Math.cos(Math.PI*T0/Me)),x0=(Do,no)=>{const[H0,_0]=lt(p,T0,Do);return[H0,no+N0,_0]};return[x0(t0-.06,s0),x0(-t0,s0),x0(-t0,f0),x0(t0-.06,f0)]};let k0=l0(0);s.painted.quad(k0[0],k0[1],k0[2],k0[3]);for(let C0=1;C0<=16;C0++){const T0=l0(C0);for(let N0=M0?0:1;N0<4;N0++){const x0=(N0+1)%4;s.painted.quad(k0[N0],T0[N0],T0[x0],k0[x0])}k0=T0}s.painted.quad(k0[3],k0[2],k0[1],k0[0])};Ze(B0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),Ze(B0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const ee=Lr.walls.find(Qt=>Qt.id==="cervantes-north-garden-wall-west"),[Le,Ye]=ee.points,Ke=n0(Ye,[Le[0]-Ye[0],Le[1]-Ye[1]]),v0=Math.hypot(Le[0]-Ye[0],Le[1]-Ye[1]);o0(s.painted,Ke,0,v0,-.11,.11,0,ee.height+y0),o0(s.painted,Ke,0,v0,-.14,.14,ee.height+y0,ee.height+y0+.065);for(const Qt of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])l.push({p:lt(Ke,Qt,-.13),q:lt(Ke,Qt+2.12,-.13),n:[-Ke.cx,-Ke.cz],top:2.75,base:1.25});for(const Qt of[-.535,-.175])o0(s.ironB,p0,-1.015,-.665,Qt-.175,Qt+.175,0,.004),o0(e,p0,-1.004,-.676,Qt-.164,Qt+.164,.004,.006);$o.forEach((Qt,ge)=>{const be=y0*(ge+1)/$o.length,[je,Ge,Ae,Ee]=G0(p0,Qt,$o[ge+1]??Co,.02,.78),mt=(Ct,Kt,he=0)=>s.painted.quad([Ct[0],he,Ct[1]],[Kt[0],he,Kt[1]],[Kt[0],be,Kt[1]],[Ct[0],be,Ct[1]],0,he);mt(Ge,je),mt(Ee,Ae),mt(je,Ee,y0*ge/$o.length),ge===$o.length-1&&mt(Ae,Ge),o0(e,p0,Qt-.016,Qt+.095,.01,.78,be-.043,be+.004)})}bu(s,t,n,u,l);const ne=ho,Ht=6.05;o0(s.stucco,ne,zs,ns,-W0-.3,-W0,0,Ht),o0(s.stucco,ne,zs,ns,W0,W0+.3,0,Ht),o0(s.painted,ne,zs,ns,-W0,W0,Gs,Gs+.25),o0(s.stucco,ne,zs,ns,-W0-.3,W0+.3,Ht-.2,Ht),s.soffit.horizontal(G0(ne,zs,ns,-W0,W0),Gs,!1),P.push(sa(ne,zs-.3,W0+.3,0,Ht,W0-.1,y0+1.48,.3)),P.push(sa(ne,ns-.3,W0+.3,0,Ht,1.1,y0+1.73,.3));{const[tt,bt]=lt(ne,3.4,0);fi(s,ne,3.4,Gs),a.push({x:tt,y:Gs-.39,z:bt}),f.push({x:tt,y:Gs-.39,z:bt,hanging:!0});const ht=lt(ne,zs-.3,-W0-.3),zt=lt(ne,zs-.3,W0+.3),Lt=zt[0]-ht[0],Dt=zt[1]-ht[1],Nt=Math.hypot(Lt,Dt),Ot=[Lt/Nt,Dt/Nt];p1(s,{p:ht,d:Ot,n:[-ne.ax,-ne.az],len:Nt,H:Ht});const Jt=lt(ne,1.68,W0-.01);u.push({x:Jt[0],y:y0+1.74,z:Jt[1],nx:-ne.cx,nz:-ne.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const de of[-1,1]){const te=(le,pe,Ve,we,ee,Le,Ye)=>o0(le,ne,pe,Ve,de*W0-Math.max(de*we,de*ee),de*W0-Math.min(de*we,de*ee),y0+Le,y0+Ye);te(s.painted,zs,7.1,0,.045,0,.14),te(s.timberDark,2.24,3.96,0,.084,0,2.3),te(s.painted,2.18,4.02,0,.26,0,.095),te(s.terra,2.23,3.97,.08,.24,.095,.11);for(const le of[2.33,3.11]){te(s.timber,le,le+.76,.084,.11,.11,2.22);for(const[pe,Ve]of[[.2,.86],[.97,2.13]])te(s.timberDark,le+.08,le+.68,.11,.132,pe,Ve),te(s.timber,le+.11,le+.65,.132,.145,pe+.035,Ve-.035)}for(const le of[3.02,3.16])te(s.ironB,le,le+.034,.11,.19,.92,.98);te(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let le=0;le<18;le++)te(s.timber,5.16,5.88,.035,.056,1.04+.055*le,1.08+.055*le);te(s.terra,5.08,5.96,0,.13,.96,1)}}{const tt=ms.find(le=>le.id==="miguel-inner"),bt=tt.pts[tt.pts.length-2],ht=tt.pts[tt.pts.length-1],zt=n0(bt,[ht[0]-bt[0],ht[1]-bt[1]]),Lt=Math.hypot(ht[0]-bt[0],ht[1]-bt[1]);P.push(sa(zt,Lt-.6,2.6,0,3.6,.85,y0+2,.35));for(const le of[-1,1]){const pe=(ee,Le,Ye,Ke,v0,Qt,ge)=>o0(ee,Z0,Le,Ye,le>0?Ke:-v0,le>0?v0:-Ke,y0+Qt,y0+ge);pe(s.painted,-.36,ss-.94,1.27,1.55,0,3.4),pe(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const ee of[1.14,1.85]){for(const[Le,Ye]of[[.12,.84],[.95,2.15]])pe(s.timber,ee,ee+.65,1.18,1.2,Le,Ye);pe(s.ironB,ee+.53,ee+.58,1.13,1.19,.89,.95)}pe(s.painted,1.03,2.63,1.03,1.265,0,.08);const Ve=lt(Z0,ss-1,le*.54),we=lt(Z0,ss-1,le*1.7);l.push({p:Ve,q:we,n:[-Z0.ax,-Z0.az],top:3.28,base:2.48})}s.soffit.horizontal(G0(Z0,-.35,ss,-1.27,1.27),Gs,!1),o0(s.painted,Z0,-.35,ss,-1.4,1.4,Gs,Gs+.24);for(const le of[2.55,7.35])fi(s,Z0,le,Gs);for(const le of[-1,1]){const pe=1.27*le,Ve=Math.min(pe,pe-le*.05),we=Math.max(pe,pe-le*.05);o0(s.timberDark,Z0,6.35,7.26,Ve,we,y0,y0+2.14);for(let ee=0;ee<3;ee++)o0(s.timber,Z0,6.43,7.18,Ve-.02,we+.02,y0+.16+ee*.63,y0+.71+ee*.63)}P.push(sa(Z0,ss-1.18,1.55,0,4,1.05,y0+1.68,.24));const Dt=lt(zt,Lt-.6,2.6),Nt=lt(zt,Lt-.6,-2.6),Ot=Nt[0]-Dt[0],Jt=Nt[1]-Dt[1],de=Math.hypot(Ot,Jt),te=[Ot/de,Jt/de];p1(s,{p:Dt,d:te,n:[te[1],-te[0]],len:de,H:3.6})}const me=(tt,bt)=>{const[ht,zt]=Pe(p0,tt,bt);return ht>-.95&&ht<4.3&&zt<0},Te=(tt,bt)=>m2(d,tt,bt),ie=(tt,bt)=>ts(Bo[1],tt,bt,.35)||ts(Bo[2],tt,bt,.35)||ts(Bo[3],tt,bt,.35)||ts(Bo[0],tt,bt,.1);for(const tt of ms){let bt=0;for(let ht=0;ht+1<tt.pts.length;ht++){const zt=tt.pts[ht],Lt=tt.pts[ht+1],Dt=Math.hypot(Lt[0]-zt[0],Lt[1]-zt[1]),Nt=[(Lt[0]-zt[0])/Dt,(Lt[1]-zt[1])/Dt];for(const Ot of[-1,1]){const Jt=[-Nt[1]*Ot,Nt[0]*Ot],de=.3;let te=null,le=null;const pe=we=>{if(te===null)return;const ee=te,Le=we,Ye=zt[0]+Nt[0]*((ee+Le)/2)+Jt[0]*(tt.hw+.06),Ke=zt[1]+Nt[1]*((ee+Le)/2)+Jt[1]*(tt.hw+.06),v0=al(Ye,Ke);if(tt.id==="cervantes"&&Ot>0&&(ht===2||ht===1&&ee>Dt-1.3)){te=null;return}if(tt.id==="cervantes"&&ht===1&&Ot<0&&Math.abs(Le-12.6)<.01&&ee<11.28){const Qt=(he,qe,h0)=>[zt[0]+Nt[0]*he+Jt[0]*qe,h0,zt[1]+Nt[1]*he+Jt[1]*qe],ge=[[ee,.75,.87,v0+.2],[11.28,.75,.87,v0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([he,qe,h0,g0])=>[Qt(he,qe,0),Qt(he,h0,0),Qt(he,qe,g0),Qt(he,h0,g0)]),[be,je,Ge,Ae]=ge[0];s.painted.quad(je,be,Ge,Ae);for(let he=1;he<ge.length;he++){const[qe,h0,g0,Xe]=ge[he-1],[Ze,Me,t0,f0]=ge[he];s.painted.quad(qe,Ze,t0,g0),s.painted.quad(Me,h0,Xe,f0),s.painted.quad(Xe,g0,t0,f0)}const[Ee,mt,Ct,Kt]=ge[ge.length-1];s.painted.quad(Ee,mt,Kt,Ct),te=null;return}if(tt.id==="cervantes"&&ht===2){const Qt=(be,je,Ge)=>[zt[0]+Nt[0]*be+Jt[0]*je,Ge,zt[1]+Nt[1]*be+Jt[1]*je],ge=[ee,...ee<Co&&Le>Co?[Co]:[],Le];for(let be=1;be<ge.length;be++){const je=ge[be-1],Ge=ge[be],Ae=.18+y0*Math.min(1,je/Co),Ee=.18+y0*Math.min(1,Ge/Co),mt=Ot>0?.75:.87,Ct=1.62-mt;s.painted.quad(Qt(je,mt,Ae),Qt(je,Ct,Ae),Qt(Ge,Ct,Ee),Qt(Ge,mt,Ee)),s.painted.quad(Qt(je,mt,0),Qt(je,mt,Ae),Qt(Ge,mt,Ee),Qt(Ge,mt,0)),s.painted.quad(Qt(Ge,Ct,0),Qt(Ge,Ct,Ee),Qt(je,Ct,Ae),Qt(je,Ct,0))}te=null;return}s.painted.obox(Ye,Ke,Nt[0],Nt[1],Le-ee,.12,0,v0+.2),te=null},Ve=we=>{if(le===null)return;const ee=le,Le=we;if(Le-ee>.5){const Ye=tt.front+.13,Ke=zt[0]+Nt[0]*((ee+Le)/2)+Jt[0]*Ye,v0=zt[1]+Nt[1]*((ee+Le)/2)+Jt[1]*Ye,Qt=ht===2&&Ot<0&&Math.abs(ee-4.2)<.01&&Le===Dt,ge=tt.id==="cervantes"&&(Qt||bi(Ke,v0))?ds([s.stucco.idx,s.painted.idx]):void 0,be=1.85;s.stucco.obox(Ke,v0,Nt[0],Nt[1],Le-ee,.26,-.02,be),s.painted.obox(Ke,v0,Nt[0],Nt[1],Le-ee+.02,.32,be,be+.06),s.painted.obox(Ke,v0,Nt[0],Nt[1],Le-ee,.2,be+.06,be+.12),ge==null||ge();const je=[zt[0]+Nt[0]*ee+Jt[0]*tt.front,zt[1]+Nt[1]*ee+Jt[1]*tt.front],Ge=[zt[0]+Nt[0]*Le+Jt[0]*tt.front,zt[1]+Nt[1]*Le+Jt[1]*tt.front];l.push({p:je,q:Ge,n:[-Jt[0],-Jt[1]],top:be+.1})}le=null};for(let we=0;we<Dt;we+=de){const ee=we+de/2,Le=zt[0]+Nt[0]*ee+Jt[0]*(tt.hw+.06),Ye=zt[1]+Nt[1]*ee+Jt[1]*(tt.hw+.06);let Ke=!Te(Le,Ye)&&!ie(Le,Ye);for(const g0 of ms)g0!==tt&&bn(g0,Le,Ye).d<g0.hw+.1&&(Ke=!1);for(const g0 of Bo)ts(g0,Le,Ye,.05)&&(Ke=!1);Le>m0.x0&&Le<m0.x1&&Ye>m0.z0&&Ye<m0.z1&&(Ke=!1);const v0=tt.id==="pool-link"||tt.id==="elena-north"&&ee<th+8.8,Qt=tt.id==="cervantes"&&Ot>0&&Math.abs(Pe(p,Le,Ye)[0])<.72,ge=tt===oh||tt===Xr&&(bt+ee>27.4||bt+ee<(Ot>0?18.6:10)),be=tt.id==="cervantes"&&Ot<0&&me(Le,Ye);(Qt||v0||ge||be)&&(Ke=!1);const je=tt.id==="cervantes"&&bi(Le,Ye);Ke&&!je&&te===null&&(te=we),(!Ke||je)&&pe(we);const Ge=zt[0]+Nt[0]*ee+Jt[0]*(tt.front+.15),Ae=zt[1]+Nt[1]*ee+Jt[1]*(tt.front+.15);let Ee=!Te(Ge,Ae)&&!ie(Ge,Ae)&&!Di(Ge,Ae,.3);for(const g0 of ms)g0!==tt&&bn(g0,Ge,Ae).d<g0.front+.05&&(Ee=!1);Math.hypot(Ge+145.08,Ae-52.69)<3.3&&(Ee=!1),(ge||be||v0||tt.id==="elena-north"&&Ot>0&&ee>33||tt.id==="cervantes"&&Ot>0&&bt+ee>12.5)&&(Ee=!1),Ee&&le===null&&(le=we),Ee||Ve(we);const mt=(tt.hw+.15+tt.front)/2,Ct=zt[0]+Nt[0]*ee+Jt[0]*mt,Kt=zt[1]+Nt[1]*ee+Jt[1]*mt,[he,qe]=Pe(p0,Ct,Kt);!(he>-.8&&he<4.2&&qe<-.7&&qe>-3)&&Ke&&!Te(Ct,Kt)&&!Di(Ct,Kt,.1)&&Math.round(ee/de)%2===0&&m.push({x:Ct,z:Kt,nx:Jt[0],nz:Jt[1],width:tt.front-tt.hw-.2,lane:tt.id,s:bt+ee})}pe(Dt),Ve(Dt)}bt+=Dt}}{const[tt,bt]=$n.outline,ht=Nt=>tt[0]+(Nt-tt[1])*(bt[0]-tt[0])/(bt[1]-tt[1]),zt=m0.z1,Lt=zt+.2,Dt=[[m0.x0,zt],[m0.x0,Lt],[ht(Lt),Lt],[ht(zt),zt]];s.painted.horizontal(Dt,.5),Dt.forEach(([Nt,Ot],Jt)=>{const[de,te]=Dt[(Jt+1)%Dt.length];s.painted.quad([Nt,0,Ot],[de,0,te],[de,.5,te],[Nt,.5,Ot])})}yu(s),Wf(s),Cf(n,t);const $t=(tt,bt,ht=!0,zt="")=>{if(!tt.vertexCount)return;const Lt=new r0(tt.build(),bt);Lt.castShadow=ht,Lt.receiveShadow=!0,Lt.name=zt,n.add(Lt)};$t(ot,Ce({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),$t(ye,Ce({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:To},surface:`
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
  vec2 centre = axis*(${oo.lantern.along}-uCoverB[0].x);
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
}`}),!1,"elena-pendant-glass"),$t(r,hh(),!0,"eva-whitewash"),Ou(s),u4(s);const re=Pf(s);re.seed=3170;for(const[tt,bt,ht]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const zt=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];re.horizontal(zt.map(([Lt,Dt])=>lt(Re,-tt-Dt*ht,-3.182+Lt*bt)),.005)}$t(re,Af(),!0,"north-pool-north-patios"),$t(ui(s,!0),Ce({key:"np-awning-blue-stripes",params:{side:To},surface:`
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
}`}),!0,"np-awning-blue-stripes"),$t(ui(s),Ce({key:"np-awning-grey",params:{side:To},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),$t(ui(s,!1,!0),Ce({key:"np-awning-white",params:{side:To},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),$t(s.stucco,t.stucco,!0,"stucco"),$t(s.painted,t.painted,!0,"painted"),$t(s.glass,t.glass,!1,"glass"),$t(s.timber,t.timber,!0,"timber"),$t(s.timberDark,t.timberDark,!0,"timberDark"),$t(s.ironG,t.ironGreen,!0,"ironG"),$t(s.ironB,t.ironBlack,!0,"ironB"),$t(s.terra,t.terracotta,!0,"terra"),$t(s.eaveClay,t.pot,!0,"eave-course"),$t(s.roof,t.roof,!0,"roof"),$t(s.soffit,t.painted,!1,"soffit"),$t(s.lantern,t.lanternPane,!1,"lantern"),$t(s.pane,t.lanternPane,!1,"lantern-panes");{const tt=new Ln(.032,12,8);for(const bt of a){const ht=new r0(tt,t.bulb);ht.position.set(bt.x,bt.y,bt.z),ht.scale.set(1,1.35,1),n.add(ht)}}if(X0.length){const tt=new r0(Ys(X0),t.ironBlack);tt.castShadow=!0,tt.receiveShadow=!0,tt.name="lantern-iron",n.add(tt)}if(Na.length){const tt=new r0(Ys(Na),t.terracotta);tt.castShadow=!0,tt.receiveShadow=!0,tt.name="tile-mouths",n.add(tt)}$t(e,t.junctionStone,!0,"elena-inserts"),$t(yt,Xu(),!1,"elena-lion-border"),$t(s.ceramic,t.ceramicBlue,!1,"ceramic"),$t(s.awning,t.awning,!0,"awnings"),$t(s.shutterG,t.timberGreen,!0,"shutters-green"),$t(s.coir,t.coir,!1,"doormats"),$t(s.hose,t.hose,!0,"hose"),$t(s.rubber,t.rubber,!1,"rubber");for(const[tt,bt]of P.entries()){const ht=new r0(bt,tt<2||y.has(bt)?t.painted:t.stucco);ht.castShadow=!0,ht.receiveShadow=!0,n.add(ht)}return{group:n,masses:d,lanterns:f,climbers:l,beds:m,signs:u,bulbs:a}}function x4(){return{stucco:Ol(),stuccoWarm:Ol(new ve(1,.97,.92),"stuccoWarm"),painted:Z5(),glass:ef(),timber:pr(new ve(.3,.15,.07),"timber"),timberDark:pr(new ve(.16,.085,.045),"timberDark"),timberBench:pr(new ve(.11,.07,.045),"timberBench"),ironGreen:Gi(new ve(.035,.085,.055),"ironGreen"),ironBlack:Gi(new ve(.018,.018,.02),"ironBlack"),terracotta:J5(),rubber:Q5(),roof:tf(),leaves:Xc("leaves",.72),bracts:Xc("bracts",.6),fronds:Xc("fronds",.5),bark:Kr(),palmBark:Kr(new ve(.24,.19,.13),"palmbark"),pot:sf(),ceramicBlue:Jr(null,new ve(.55,.62,.78),"ceramicBlue"),ceramicWhite:Jr(null,new ve(.8,.8,.76),"ceramicWhite"),coping:nf(),steel:cf(),poolTile:hf(),awning:of(),lantern:Hl(7),lanternPane:df(),bulb:Hl(55),foliageCore:rf(),brass:af(),lawnLime:Ce({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:Ce({key:"elena-aggregate",surface:ch+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${p0.ox},${p0.oz});
  vec2 axis = vec2(${p0.ax},${p0.az});
  float across = dot(offset,vec2(-axis.y,axis.x));
  float course = floor(wp.y*5.+.5);
  float station = course < 1.5 ? ${$o[0]} : (course < 2.5 ? ${$o[1]} : ${$o[2]});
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
}`}),lawn:Ce({key:"elena-turf",uniforms:{uPoolPlan:{value:Q2()}},surface:`
${J2}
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
}`}),cushion:Ga(new ve(.72,.68,.6),"cushion"),lounger:Ga(new ve(.75,.74,.72),"loungerframe"),lifeRing:Ga(new ve(.75,.12,.06),"lifering"),lifeRingWhite:Ga(new ve(.8,.8,.78),"liferingw"),soil:Ga(new ve(.12,.08,.05),"soil"),timberGreen:pr(new ve(.035,.11,.06),"timberGreen"),coir:ff(),hose:Ga(new ve(.03,.22,.06),"hose"),soilMound:pf()}}const Ci=.104,R1=.287,Ch=.066;function b4(){return Ce({key:"north-pool-coping",surface:`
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
}`})}function y4(t,o,e){const{water:n,id:r}=o,s=new Oe,a=new Oe,f=new Oe;f.horizontal(n,R5);const l=n.map(([p,u],h)=>{const[c,d]=n[(h+n.length-1)%n.length],[w,i]=n[(h+1)%n.length],g=Math.hypot(i-d,w-c);return(x,b)=>[p+(i-d)*x/g,b,u-(w-c)*x/g]});let m=0;for(let p=0;p<n.length;p++){const u=(p+1)%n.length,h=l[p],c=l[u],d=m+Math.hypot(n[p][0]-n[u][0],n[p][1]-n[u][1]);a.quadUV(h(0,-.4),c(0,-.4),c(0,0),h(0,0),[m,-.4],[d,-.4],[d,0],[m,0]);const w=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let i=1;i<w.length;i++){const g=w[i-1],x=w[i];s.quadUV(h(...g),c(...g),c(...x),h(...x),[m,0],[d,0],[d,.03],[m,.03])}m=d}for(const[p,u,h]of[[a,e.poolTile,"mosaic"],[s,r==="north"?b4():e.coping,"coping"],[f,lf(o),"water"]]){const c=new r0(p.build(),u);c.name=r+"-"+h,c.receiveShadow=!0,c.castShadow=h==="coping",t.add(c)}}function M4(){const t=Ce({key:"north-pool-steel",uniforms:{uCourtSkyGain:i0.uSkyGain,uCourtSun:i0.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function k4(t,o,e=t.steel){const n=new Io;n.name="pool-gardens";const r=[];for(const w of o)y4(n,w,t);const s=[],a=[],f=w=>w.id==="north"?a:s,l=(w,i,g=.022)=>{const x=new Ks(i.map(M=>new st(...M))),b=new yn(x,i.length*7,g,10,!1);return w.push(b),b},m=(w,i,g)=>{if(w===a){const x=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];w.push(new hc(x.map(([b,M])=>new q0(b,M)),24).translate(i,0,g));return}w.push(new Wo(.055,.07,.028,16).translate(i,.014,g))};function p(w,i,g,x){const[b,M]=x,S=g[0]-i[0],z=g[1]-i[1],v=Math.hypot(S,z);let y=[];for(const A of[-1,1]){const[_,T]=A<0?i:g,I=b+S*A/2,G=M+z*A/2;m(w,_,T);const E=l(w,[[_,0,T],[_,.59,T],[(_+I)/2,.79,(T+G)/2],[I,.56,G],[I,-.96,G]]);w===a&&A<0&&(y=E.parameters.path.getSpacedPoints(E.parameters.tubularSegments)),r.push({x:_,z:T,r:.09})}const P=w===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const A of P){let _=b,T=M;if(w===a){const I=y.findIndex(L=>L.y<=A),G=y[I-1],E=y[I],j=G.clone().lerp(E,(A-G.y)/(E.y-G.y));_=j.x+S/2,T=j.z+z/2}w.push(new Ko(v,.028,.1).rotateY(-Math.atan2(z,S)).translate(_,A,T))}}for(const w of o)for(const i of w.ladders??[])p(f(w),...i);for(const w of o){const{steps:i}=w;if(!i)continue;const{start:[g,x],forward:[b,M]}=i;for(const S of[-.35,.35]){const z=(y,P)=>[g+y*b-S*M,P,x+y*M+S*b],v=z(-.35,0);m(f(w),v[0],v[2]),l(f(w),[v,z(-.35,.68),z(-.21,.86),z(.12,.8),z(.95,.39),z(1.11,.21),z(1.11,-.74)]),r.push({x:v[0],z:v[2],r:.08})}}for(const[w,i]of o.flatMap(g=>g.showers??[]))m(s,w,i),l(s,[[w,0,i],[w,1.8,i],[w-.03,1.99,i],[w-.19,2.13,i],[w-.33,2.13,i],[w-.36,2.09,i]],.024),s.push(new Wo(.031,.068,.046,20).translate(w-.36,2.07,i)),s.push(new Wo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(w-.041,1.04,i)),r.push({x:w,z:i,r:.07});const u=[],h=[];for(const[w,i]of o.flatMap(g=>g.covers??[]))u.push(new Wo(.14,.14,.008,48).translate(w,.004,i)),h.push(new Wo(.012,.012,.003,12).translate(w+.08,.009,i));for(const[w,i]of o.flatMap(g=>g.drains??[])){const g=new Oe;g.box(w-.19,0,i-.19,w+.19,.006,i+.19),u.push(g.build()),h.push(new Wo(.15,.15,.006,48).translate(w,.009,i));for(const x of[.054,.079,.104,.129])s.push(new pn(x,.004,6,48).rotateX(Math.PI/2).translate(w,.013,i));for(let x=0;x<4;x++)s.push(new Ko(.27,.005,.008).rotateY(x*Math.PI/4).translate(w,.014,i));s.push(new Wo(.042,.042,.01,24).translate(w,.015,i))}for(const[w,i]of[[u,t.coping],[h,t.ironBlack]]){if(!w.length)continue;const g=new r0(Ys(w),i);g.receiveShadow=!0,n.add(g)}const c=[],d=[];for(const w of o)for(const[i,g]of w.rings??[]){const{centre:x}=w,b=f(w),M=Math.atan2(x[0]-i,x[1]-g);m(b,i,g),b.push(new Wo(.025,.031,1.23,12).translate(i,.615,g));const S=z=>z.translate(0,0,Ci).rotateY(M).translate(i,.92,g);b.push(new Ko(.042,.04,.21).rotateY(M).translate(i+.08*Math.sin(M),1.135,g+.08*Math.cos(M))),c.push(S(new pn(R1,.064,14,56)));for(let z=0;z<4;z++)d.push(S(new pn(R1,Ch,14,6,.32).rotateZ(z*Math.PI/2-.16))),d.push(S(new pn(.351,.006,6,16,Math.PI/2).rotateZ(z*Math.PI/2)));r.push({x:i,z:g,r:.13})}for(const[w,i]of[[s,t.steel],[a,e],[c,t.lifeRing],[d,t.lifeRingWhite]]){if(!w.length)continue;const g=new r0(Ys(w),i);g.castShadow=g.receiveShadow=!0,n.add(g)}return{group:n,obstacles:r}}const z4=(xn.rings??[]).map(([t,o])=>{const e=Math.atan2(xn.centre[0]-t,xn.centre[1]-o),n=Math.sin(e),r=Math.cos(e);return{x:t+Ci*n,z:o+Ci*r,ax:r,az:-n}});function w2(t,o){const e=Ch+.2;for(const n of z4){const r=t-n.x,s=o-n.z;if(Math.max(Math.abs(r),Math.abs(s))>=R1+e)continue;const a=wo(r*n.ax+s*n.az,-R1,R1),f=r-a*n.ax,l=s-a*n.az,m=Math.hypot(f,l);if(m>=e)continue;if(m===0)return[t,o];const p=(e+1e-6)/m-1;return[t+f*p,o+l*p]}}function S4(t){const o=M4(),{group:e,obstacles:n}=k4(t,[xn,gc],o);P4({group:e,obstacles:n},t,o);const r=new Oe;r.box(-.535,0,-.435,.535,.046,.435),r.box(-.55,.046,-.45,.55,.51,.402),r.box(-.55,.046,.402,.55,.14,.45),r.box(-.55,.482,.402,.55,.51,.45);for(const p of[-.55,.48])r.box(p,.14,.402,p+.07,.482,.45);r.box(-.575,.51,-.475,.575,.555,.475),r.box(-.56,.555,-.46,.56,.57,.46);const s=Math.cos(.42),a=Math.sin(.42);for(let p=0;p<9;p++){const u=.159+.038*p,h=w=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([i,g])=>[w,u+s*i-a*g,.4275+a*i+s*g]),c=h(-.481),d=h(.481);for(let w=0;w<4;w++){const i=(w+1)%4;r.quad(c[w],d[w],d[i],c[i])}}const f=Ce({key:"north-pump",uniforms:{uApronSun:i0.uSunIntensity},surface:`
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
}`}),l=f.onBeforeCompile;f.onBeforeCompile=function(p,u){l.call(this,p,u),p.fragmentShader=p.fragmentShader.replace("#include <lights_fragment_end>",`
    {
      vec3 n = inverseTransformDirection(geometryNormal,viewMatrix);
      float coverage = mix(.73,.45,smoothstep(.04,.57,vPWorld.y));
      float lower = .5*(1.-n.y)*coverage;
      vec3 incident = vec3(2.45,2.55,2.75)+.64*uSunColor*uApronSun*max(0.,uSunDir.y);
      vec3 stone = vec3(.81,.73,.60)*incident;
      iblIrradiance += uBounce*lower*max(vec3(0.),stone-.6*uGroundBounce);
    }
    #include <lights_fragment_end>`)};const m=new r0(r.build(),f);return m.position.set(-171.28,0,19.6),m.rotation.y=Ue.degToRad(40.1),m.castShadow=m.receiveShadow=!0,e.add(m),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function P4(t,o,e){const n=[],r=(d,w,i,g=0)=>new Wo(d,d,i-w,16).translate(0,(w+i)/2,g);n.push(new Wo(.075,.085,.018,16).translate(0,.009,0),r(.032,1.04,1.12),new Wo(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new yn(new Ks([new st(0,.36,.02),new st(0,.36,.1),new st(0,.35,.118),new st(0,.31,.13)]),10,.012,10,!1));const s=new pn(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),a=new hc([new q0(.05,1.9),new q0(.058,1.9),new q0(.048,1.94),new q0(.026,1.98),new q0(.024,1.98)],20).translate(0,0,.38),f=Ys([r(.024,.015,2.02),s,r(.024,1.97,2.02,.38),a]),l=r(.052,1.895,1.901,.38);for(const d of po.showers.filter(w=>w.id.startsWith("np-shower-north-"))){const[w,i]=d.at,g=new Io,x=Ue.degToRad(d.id==="np-shower-north-w"?-27:27),b=new r0(Ys([...n,f.clone().rotateY(x)]),e),M=new r0(l.clone().rotateY(x),o.ironBlack);for(const S of[b,M])S.castShadow=S.receiveShadow=!0,g.add(S);g.name=d.id,g.position.set(w,0,i),g.rotation.y=Ue.degToRad(d.turn),t.group.add(g),t.obstacles.push({x:w,z:i,r:.085})}const m=po.hatches.find(d=>d.id==="np-east-deck-hatch"),[p,u]=m.size,h=Ce({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec2 q = (uv-.5)*vec2(${p},${u});
  vec2 edge = vec2(${p},${u})*.5-abs(q);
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
}`}),c=new r0(new Cr(p,u).rotateX(-Math.PI/2),h);c.name=m.id,c.rotation.y=Ue.degToRad(m.turn),c.position.set(m.at[0],0,m.at[1]),c.receiveShadow=!0,t.group.add(c)}const A4=`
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
}`,I4=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function _4(t){const o=new Io;o.name="motes";const e=[];for(const r of t){const s=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let d=0;d<r.n;d++)a[d*4]=Math.random(),a[d*4+1]=Math.random(),a[d*4+2]=Math.random(),a[d*4+3]=Math.random();const f=new xo;f.setAttribute("position",new xi(s,3)),f.setAttribute("aSeed",new xi(a,4));const l=r.a1-r.a0,m=r.c1-r.c0,p=new Hi({vertexShader:A4,fragmentShader:I4,uniforms:{uTime:i0.uTime,uSunColor:i0.uSunColor,tShadow:{value:null},uShadowMat:{value:new O0},uBoxMin:{value:new st(0,r.y0,0)},uBoxSize:{value:new st(l,r.y1-r.y0,m)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Ld,depthWrite:!1,transparent:!0}),u=new Rd(f,p);u.frustumCulled=!1;const[h,c]=lt(r.f,r.a0,r.c0);u.matrixAutoUpdate=!1,u.matrix.makeBasis(new st(r.f.ax,0,r.f.az),new st(0,1,0),new st(r.f.cx,0,r.f.cz)),u.matrix.setPosition(h,0,c),u.renderOrder=20,o.add(u),e.push(p)}return{group:o,bind:(r,s)=>{const a=r.shadow.map;for(const f of e)f.uniforms.tShadow.value=a?a.texture:null,f.uniforms.uShadowMat.value.copy(r.shadow.matrix),f.uniforms.uPx.value=s,f.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,f.visible=!!a}}}async function G4(t,o,e){const n=new Io;n.name="world";const r=x4(),s=()=>new Promise(D=>setTimeout(D,0));o(.05,"Laying the terracotta");const a=K5(gf(xf)),f=new r0(Pp(ph),a);f.receiveShadow=!0,f.name="ground",n.add(f);{const D=new xo,q=[[1,fs,-a0,.12],[oo.level.rampLength,fs,.12,a0],[fs,K0.a1,-K0.hw,K0.hw],[ko.a0,ko.a1+.3,-1.7,ko.hw]],C=[],N=[];for(const[B,V,$,K]of q){const ot=C.length/3;for(const[yt,ft]of[[B,$],[V,$],[V,K],[B,K]]){const[Tt,Yt]=lt(We,yt,ft);C.push(Tt,Ne,Yt)}N.push(ot,ot+2,ot+1,ot,ot+3,ot+2)}if(D.setAttribute("position",new I0(C,3)),D.setAttribute("normal",new I0(C.map((B,V)=>V%3===1?1:0),3)),D.setAttribute("uv",new I0(new Array(C.length/3*2).fill(0),2)),D.setIndex(N),D.computeVertexNormals(),D.getAttribute("normal").getY(0)<0){for(let B=0;B<N.length;B+=3)[N[B+1],N[B+2]]=[N[B+2],N[B+1]];D.setIndex(N),D.computeVertexNormals()}const U=new r0(D,a);U.receiveShadow=!0,n.add(U)}await s();const l=new Oe,m=(D,q,C,N,F,U,B=U)=>{const V=($,K,ot)=>{const[yt,ft]=lt(D,$,K);return[yt,ot,ft]};l.quad(V(q,N,U),V(q,F,U),V(C,F,B),V(C,N,B))},p=-1.075;m(p0,0,Co,p,.02,0,y0);const[u,h]=lt(p0,0,p),[c,d]=lt(p0,Co,p),w=[-p0.cx,0,-p0.cz];l.tri(l.vertex([u,0,h],w,0,0),l.vertex([c,y0,d],w,Co,y0),l.vertex([c,0,d],w,Co,0)),$o.forEach((D,q)=>m(p0,D,$o[q+1]??Co,.02,.78,y0*(q+1)/$o.length)),n.add(vu(r,a)),n.add(Ap(r)),n.add(Sp(r,a)),n.add(Gp(r,e.foliageDensity)),n.add(Bp(r)),n.add(nu(r)),m(p0,Co,q2,-1.12,1.12,y0);const i=(D,q=!1)=>{const C=B=>Pe(p0,...lt(ho,B,D))[1],N=q?ns:(-1.12-C(0))/(C(1)-C(0)),[F,U]=lt(ho,N,D);return[F,y0+(q?.001:0),U]};l.quad(i(-W0),i(W0),i(W0,!0),i(-W0,!0)),m(gs,0,P0.end,-.64,P0.across[0],0,.5),P0.risers.forEach((D,q)=>m(gs,D+ra,P0.risers[q+1]??P0.end,P0.across[0],P0.across[1],.5*(q+1)/P0.risers.length)),n.add(gu(r));const g=ms.find(D=>D.id==="miguel-inner");for(let D=1;D<g.pts.length;D++){const[q,C]=g.pts[D-1],[N,F]=g.pts[D],U=n0([q,C],[N-q,F-C]);m(U,-.07,Math.hypot(N-q,F-C)+.07,-1.15,1.15,y0+5e-4*D)}const x=(D,q)=>{const[C,N]=lt(Z0,-.35,D);if(q)return[C,y0+.002,N];const U=(-1.5-Pe(bo,C,N)[1])/(Z0.ax*bo.cx+Z0.az*bo.cz);return[C+Z0.ax*U,y0,N+Z0.az*U]};l.quad(x(-1.27,!0),x(1.27,!0),x(1.27,!1),x(-1.27,!1)),eh.draw(l);const b=new r0(l.build(),a);b.receiveShadow=!0,b.name="cervantes-upper-lane",n.add(b),o(.2,"Raising the walls");const M=w4(r);M.signs.push(...A3),n.add(M.group),n.add(fu(r)),n.add(mf(r,e.foliageDensity,!1)),await s(),o(.45,"Filling the pools");const S=S4(r);n.add(S.group);const z=Lu(r,M);n.add(z.group),await s();const v=[...S.obstacles,...z.obstacles],y=(D,q)=>{if(Tf(D,q))return!1;const C=I5(D,q);if(C!==void 0)return C;const[N,F]=Pe(We,D,q);if(N>=K0.a1-.34&&N<=ko.a1&&Math.abs(F)<ko.hw)return!1;const U=N>fs-.55?1.15:a0;let B=N>=-1.38&&N<K0.a1-.34&&Math.abs(F)<U-.22;if(Ai(N,F,.22)&&(B=!0),N>=0&&N<K0.a1&&Math.abs(F)<a0&&!B)return!1;for(const Et of ms){const ue=bn(Et,D,q);ue.d<=Et.hw-.05&&ue.s>=Et.walk[0]&&ue.s<=Et.walk[1]&&(B=!0)}if(!B)for(const Et of Bo)ts(Et,D,q,-.22)&&(B=!0);!B&&D>m0.x0+.25&&D<m0.x1&&q>m0.z0+.25&&q<m0.z1-.25&&(B=!0),!B&&D>-137.65&&D<-119.7&&q>85.8&&q<99.3&&(B=Yr(D,q)||D>-137.58+Math.max(0,q-89.43)*.45&&D<-121&&q>86.3&&q<98),qp(D,q)&&(B=!0);const[V,$]=Pe(J1,D,q);V>=-.56&&V<na-.22&&Math.abs($)<.31&&(B=!0);const[K,ot]=Pe(gs,D,q);if(K>=0&&K<P0.end&&(ot<-.6||ot>P0.across[1])&&Math.abs(ot)<1.4||K>2.4&&K<3.7&&Math.abs(ot)>.61&&Math.abs(ot)<1.4||(B=w3(D,q)||g5(D,q)||Dl(D,q)||(k3(D,q)??B),n3(D,q)||!B&&!o3(D,q))||D<-181&&q>9&&q<25.3&&(R0(D,q,Zl)||vs(D,q,Zl)<.25)||q>89&&q<101&&D<-134&&D>-140&&(R0(D,q,ji)||vs(D,q,ji)<.22))return!1;const[yt,ft]=Pe(Z0,D,q);if(yt>ss-1.39&&yt<ss-.78&&Math.abs(ft)>.8&&Math.abs(ft)<1.8||yt>-.78&&yt<.1&&Math.abs(ft)>.63&&Math.abs(ft)<1.9)return!1;const[Tt,Yt]=Pe(Re,D,q);if(Gf(Tt,Yt)||Tt>-1&&Tt<.4&&Math.abs(Yt)>.51&&Math.abs(Yt)<3.9)return!1;const[Xt,ze]=Pe(ho,D,q);if(Math.abs(Xt-ns+.15)<.36&&Math.abs(ze)>.9&&Math.abs(ze)<W0+.3||Xt>zs-.48&&Xt<zs+.15&&Math.abs(ze)>1.14&&Math.abs(ze)<1.94||q5(D,q,.38)||D5(D,q,.38)||w2(D,q))return!1;for(const Et of v)if(Math.hypot(D-Et.x,q-Et.z)<Et.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=$u(r,M,e.foliageDensity,(D,q,C)=>Di(D,q,C),z.balls);n.add(P.group);const A=bf(P.group,r,e.foliageDensity);for(const D of P.obstacles)v.push(D);await s();const _=[];for(const D of M.lanterns.filter(q=>q.hanging)){const q=new Cd(16761993,1.3,6.5,2);q.position.set(D.x,D.y-.9,D.z),q.castShadow=!1,n.add(q),_.push(q)}const T=[];{const[D,q]=lt(We,fs/2,0);T.push([D,q,We.ax,We.az,fs/2,a0,vn,2.4]);const[C,N]=lt(ho,(ns+zs)/2,0),[F,U]=lt(Z0,ss/2,0);T.push([F,U,Z0.ax,Z0.az,ss/2,1.27,Gs,1.5]),T.push([C,N,ho.ax,ho.az,(ns-zs)/2,W0,Gs,2.2])}o1("covered passages",T.length,i0.uCoverA.value.length),T.forEach((D,q)=>{i0.uCoverA.value[q].set(D[0],D[1],D[2],D[3]),i0.uCoverB.value[q].set(D[4],D[5],D[6],D[7])});const I=T.map(D=>({cx:D[0],cz:D[1],ax:D[2],az:D[3],halfLen:D[4]+1.2,halfWidth:D[5]+.2,height:D[6]+.2,density:.2}));{const D=K0.a0,q=ko.a1,[C,N]=lt(We,(D+q)/2,0);I.push({cx:C,cz:N,ax:We.ax,az:We.az,halfLen:(q-D)/2,halfWidth:K0.hw+.2,height:3.6,density:.18})}o1("shaft air boxes",I.length,eo.air);const G=(D,q)=>{for(const C of T){const N=D-C[0],F=q-C[1],U=N*C[2]+F*C[3],B=-N*C[3]+F*C[2];if(Math.abs(U)<C[4]&&Math.abs(B)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(U))/2)}return 0},E=(D,q)=>{for(const F of dh.mats){const U=D-F.x,B=q-F.z,V=Math.cos(F.angle),$=Math.sin(F.angle);if(Math.abs(V*U+$*B)<F.along&&Math.abs(-$*U+V*B)<F.across)return"pebble"}const[C,N]=Pe(We,D,q);if(Ai(C,N)&&Math.abs(N)>a0)return"tile";if(C>0&&C<1.65&&N>.12&&N<a0)return"rubber";for(const F of Bo)if(ts(F,D,q)&&F.kind===2)return"glaze";if(Dl(D,q)&&F2(D,q)[0]>=.15)return"tile";if(Yr(D,q)||q>85&&D>-139)return"deck";for(const F of ms)if(bn(F,D,q).d<F.hw&&F.kind===2)return"glaze";return"tile"},j=_4([{f:We,a0:.2,a1:fs,c0:-a0+.05,c1:a0-.05,y0:Ne+.1,y1:vn-.1,n:1400},{f:We,a0:fs,a1:ko.a1,c0:-1.7,c1:ko.hw,y0:Ne+.1,y1:3.3,n:1600}]);n.add(j.group),t.add(n),o(1,"Ready");const L=[...P.emitters,{x:_i[0],z:_i[1],kind:"pool"},{x:Ii[0],z:Ii[1],kind:"pool"}];return{group:n,sections:A,mats:r,arch:M,walkable:y,slide:w2,groundY:al,surfaceAt:E,coverAt:G,airs:I,lights:_,emitters:L,motes:j}}const E4=2.1,x2=3.8,T4=.75;class j4{constructor(o){ke(this,"x",0);ke(this,"z",0);ke(this,"yaw",0);ke(this,"pitch",0);ke(this,"eye",1.62);ke(this,"y",0);ke(this,"vx",0);ke(this,"vz",0);ke(this,"phase",0);ke(this,"crouchT",0);ke(this,"yawVel",0);ke(this,"dip",0);ke(this,"lastGround",0);ke(this,"onStep",null);ke(this,"speed",0);this.env=o}teleport(o,e,n,r,s){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=s!==void 0?s-this.eye:this.lastGround}update(o,e,n){var z,v,y;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,o*8);const s=e.crouch?T4:e.run?x2:E4,a=Math.sin(this.yaw),f=-Math.cos(this.yaw),l=Math.cos(this.yaw),m=Math.sin(this.yaw);let p=a*e.move.y+l*e.move.x,u=f*e.move.y+m*e.move.x;const h=Math.hypot(p,u);h>1&&(p/=h,u/=h);const c=p*s,d=u*s,w=h>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*w),this.vz+=(d-this.vz)*Math.min(1,o*w);const i=this.x,g=this.z,x=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<x;P++){const A=this.vx*o/x,_=this.vz*o/x,T=this.x+A,I=this.z+_;if(this.env.walkable(T,I)){this.x=T,this.z=I;continue}const G=(v=(z=this.env).slide)==null?void 0:v.call(z,T,I);G&&this.env.walkable(...G)?[this.x,this.z]=G:this.env.walkable(T,this.z)?(this.x=T,this.vz*=.5):this.env.walkable(this.x,I)?(this.z=I,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const b=Math.hypot(this.x-i,this.z-g);this.speed=o>0?b/o:0;const M=this.env.groundY(this.x,this.z);Math.abs(M-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=M,this.y+=(M-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const S=this.phase;this.phase+=b*(e.run?2.15:2.6),Math.floor(S/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((y=this.onStep)==null||y.call(this,this.speed))}apply(o,e,n){const r=this.eye-(this.eye-1.05)*this.crouchT,s=e,a=Math.min(1,this.speed/x2),f=Math.abs(Math.sin(this.phase))*(.022+.03*a)*s*Math.min(1,this.speed/.6),l=Math.sin(this.phase)*.012*s*Math.min(1,this.speed/.6),m=Math.sin(n*1.6)*.004*s,p=Math.cos(this.yaw),u=Math.sin(this.yaw);o.position.set(this.x+p*l,this.y+r+f+m-this.dip*s,this.z+u*l),o.rotation.order="YXZ";const h=Ue.clamp(-this.yawVel*.012,-.05,.05)*s+Math.sin(this.phase*.5)*.004*s*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*s,-this.yaw,h)}}function b2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);let f=0,l=0,m=0;for(let p=0;p<n;p++){const u=Math.random()*2-1;e?(f=.99765*f+u*.099,l=.963*l+u*.2965,m=.57*m+u*1.0526,a[p]=(f+l+m+u*.1848)*.18):a[p]=u}}return r}function D4(t,o,e){const n=t.sampleRate,r=t.createBuffer(1,Math.ceil(n*.19),n),s=r.getChannelData(0),a=o.getChannelData(0),f=Math.floor(e*n*.25),l=.96+.08*Math.random(),m=.038+.023*Math.random();function p(x,b,M){const S=Math.floor(x*n),z=[[M?125:175,.019,.085],[335,.011,.054],[820,.009,.046],[1540,.006,.034],[2780,.004,.022]];for(const[v,y,P]of z){const A=Math.random()*Math.PI*2,_=2*Math.PI*v*l/n,T=Math.exp(-1/(n*y)),I=2*T*Math.cos(_);let G=b*P*Math.sin(A-_)/T,E=b*P*Math.sin(A);const j=Math.min(s.length,S+8*y*n);for(let L=S;L<j;L++){s[L]+=E*Math.min(1,(L-S)/(.001*n));const D=I*E-T*T*G;G=E,E=D}}}p(0,1,!0),p(m,.48+.15*Math.random(),!1);let u=0;const h=1-Math.exp(-2*Math.PI*2300/n),c=Math.exp(-1/(n*.009)),d=Math.exp(-1/(n*.018)),w=Math.round((m-.012)*n);let i=.16,g=.092;for(let x=0;x<s.length;x++)u+=h*(a[f+x]-u),s[x]+=u*i*Math.min(1,x/(.0015*n)),i*=c,x>=w&&(s[x]+=u*g*(x-w)/(.018*n),g*=d);return r}function y2(t,o,e){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);for(let f=0;f<n;f++){const l=f/t.sampleRate;a[f]=(Math.random()*2-1)*Math.pow(1-l/o,3)*.5}for(const f of e){const l=Math.floor((f+s*.0031)*t.sampleRate);l<n&&(a[l]+=.6*(1-f/o))}}return r}class q4{constructor(o){ke(this,"ctx",null);ke(this,"master");ke(this,"dry");ke(this,"wetIn");ke(this,"wetOut");ke(this,"passageSend");ke(this,"courtSend");ke(this,"noise");ke(this,"pink");ke(this,"tiles",[]);ke(this,"lastTile",0);ke(this,"cicadas",[]);ke(this,"pools");ke(this,"poolGain");ke(this,"poolPanner");ke(this,"outside");ke(this,"nextSong",0);ke(this,"nextVoice",0);ke(this,"birds");ke(this,"whistle");ke(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=b2(e,3),this.pink=b2(e,6,!0),this.tiles=Array.from({length:6},(f,l)=>D4(e,this.noise,l));const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const s=e.createConvolver();s.buffer=y2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=y2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(s).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,r=3,s=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=s,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const r=o.createGain();r.gain.value=.016;const s=o.createOscillator();s.frequency.value=.07;const a=o.createGain();a.gain.value=.009,s.connect(a).connect(r.gain),s.start(),e.connect(n).connect(r).connect(this.outside)}for(const[e,n,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const s=o.createBiquadFilter();s.type="lowpass",s.frequency.value=750,s.Q.value=-3;const a=o.createGain();a.gain.value=.037;const f=o.createOscillator();f.frequency.value=1/n;const l=o.createGain();l.gain.value=.022,f.connect(l).connect(a.gain);const m=o.createGain();m.gain.value=420,f.connect(m).connect(s.frequency),f.start(),this.loop(this.pink,r).connect(s).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const s=o.createGain();s.gain.value=300,r.connect(s).connect(n.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const r of o)n.every(s=>Math.hypot(s.x-r.x,s.z-r.z)>12)&&n.push(r);for(const r of n.slice(0,7)){const s=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const f=e.createGain();f.gain.value=0;const l=e.createOscillator();l.type="square",l.frequency.value=55+Math.random()*60;const m=e.createGain();m.gain.value=.5,l.connect(m).connect(f.gain),l.start();const p=e.createGain();p.gain.value=0;const u=this.panner(r.x,3.5,r.z,2.5,1.4);s.connect(a).connect(f).connect(p).connect(u),u.connect(this.dry),u.connect(this.wetIn),this.cicadas.push({g:p,p:u,x:r.x,z:r.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const s=this.birds.filter(u=>{const h=Math.hypot(o-u.x,e-u.z);return h>5&&h<17}),a=s[Math.floor(Math.random()*s.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const f=this.panner(a.x,4.4,a.z,8,.65);f.connect(this.outside);const l=.91+Math.random()*.18;let m=n.currentTime+.04;const p=(u,h,c,d,w)=>{const i=n.createOscillator();i.setPeriodicWave(this.whistle);const g=u*(.9+Math.random()*.2);i.frequency.setValueAtTime(h*l,m),i.frequency.exponentialRampToValueAtTime(c*l,m+g*.32),i.frequency.exponentialRampToValueAtTime(d*l,m+g*.86),i.frequency.exponentialRampToValueAtTime(d*l*.92,m+g);const x=n.createGain();x.gain.setValueAtTime(0,m);const b=w*(2+Math.random()*.5);x.gain.linearRampToValueAtTime(b,m+.012),x.gain.exponentialRampToValueAtTime(b*.65,m+g*.62),x.gain.linearRampToValueAtTime(0,m+g),i.connect(x).connect(f),i.start(m),i.stop(m+g),m+=g+.008+Math.random()*.014};if(!r)p(.19,1740,2310,2100,.021),p(.1,2040,1790,1590,.016),m+=.08+Math.random()*.12,p(.13,1470,1690,2590,.019),Math.random()<.7&&p(.15,2610,2490,1780,.014);else{p(.095,2980,3550,2460,.012),m+=.1;const u=3+Math.floor(Math.random()*4);for(let h=0;h<u;h++){const c=3420-h*95;p(.062,c,c*1.15,c*.75,.012-h*.001)}}this.nextSong=m+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const r=this.ctx,s=r.currentTime,a=r.createBufferSource(),f=r.createGain(),l=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);if(o==="tile"){const h=1+Math.floor(Math.random()*(this.tiles.length-1));this.lastTile=(this.lastTile+h)%this.tiles.length,a.buffer=this.tiles[this.lastTile],a.playbackRate.value=.97+Math.random()*.06,f.gain.value=.54*l,a.connect(f).connect(this.dry),f.connect(this.wetIn),a.start(s);return}a.buffer=this.noise;const m=r.createBiquadFilter(),p=r.createBiquadFilter();let u=.06;switch(o){case"glaze":m.type="bandpass",m.frequency.value=3200,m.Q.value=1.5,u=.09;break;case"pebble":m.type="bandpass",m.frequency.value=2200,m.Q.value=.6,u=.12;break;case"rubber":m.type="lowpass",m.frequency.value=320,m.Q.value=.7,u=.08;break;case"deck":m.type="bandpass",m.frequency.value=1500,m.Q.value=1,u=.05;break;default:m.type="bandpass",m.frequency.value=2400,m.Q.value=1.1,u=.06}if(p.type="peaking",p.frequency.value=350,p.gain.value=8,f.gain.setValueAtTime(0,s),f.gain.linearRampToValueAtTime(.32*l,s+.004),f.gain.exponentialRampToValueAtTime(.001,s+u),a.playbackRate.value=.94+Math.random()*.12,a.connect(m).connect(p).connect(f),f.connect(this.dry),f.connect(this.wetIn),a.start(s,Math.random()*2,u+.02),o==="pebble")for(let h=1;h<3;h++){const c=r.createBufferSource();c.buffer=this.noise;const d=r.createGain();d.gain.setValueAtTime(0,s+h*.025),d.gain.linearRampToValueAtTime(.12*l,s+h*.025+.003),d.gain.exponentialRampToValueAtTime(.001,s+h*.025+.04),c.connect(m),c.connect(d).connect(this.dry),c.start(s+h*.025,Math.random()*2,.05)}}update(o,e,n,r,s,a){if(!this.ctx)return;const f=this.ctx,l=f.listener,m=f.currentTime;l.positionX&&(l.positionX.setTargetAtTime(o,m,.05),l.positionY.setTargetAtTime(e,m,.05),l.positionZ.setTargetAtTime(n,m,.05),l.forwardX.setTargetAtTime(Math.sin(r),m,.05),l.forwardY.value=0,l.forwardZ.setTargetAtTime(-Math.cos(r),m,.05),l.upX.value=0,l.upY.value=1,l.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*s,m,.3),this.courtSend.gain.setTargetAtTime(.25*(1-s),m,.3),this.cicadas.forEach((h,c)=>{const d=Math.max(0,Math.sin(a*(.09+c*.013)+c*2.1));h.g.gain.setTargetAtTime(.019*d*d*(1-.6*s),m,.5)});let p=1/0,u;for(const h of this.pools){const c=Math.hypot(o-h.x,n-h.z);c<p&&(p=c,u=h)}u&&(this.poolPanner.positionX.value=u.x,this.poolPanner.positionZ.value=u.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-p/14),m,.4),this.outside.gain.setTargetAtTime(1-s*.59,m,.32),this.enabled&&m>=this.nextSong&&this.song(o,n)}}const Nh=n0([-100.46,74.56],[45.08,-26.42]),Gn=(t,o)=>lt(Nh,t,o),c6=(t,o)=>Pe(Nh,t,o),W4={x0:-125,x1:-46,z0:38,z1:154};function Wa(t,o,e,n,r,s,a){const[f,l]=Gn(n,r);return{id:t,label:o,photo:"IMG_"+e,x:f,z:l,yaw:s,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Fh=[Wa("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),Wa("E2A","Eva · pool gate",2504,.045,0,239.6,-12),Wa("E2B","Eva · bench",2727,38.4,0,235,-20),Wa("E2C","Teodoro · inland",2493,0,40,329.6,-15),Wa("E2D","Eva · paving",2732,18.8,0,218,-45),Wa("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[kr,M2]=S2.find(t=>t.id==="jorge").points,L4=n0([kr[0],kr[1]],[M2[0]-kr[0],M2[1]-kr[1]]),P1=(t,o)=>lt(L4,t,o),R4={x0:-140,x1:-15,z0:100,z1:198};function La(t,o,e,n,r,s,a,f){const[l,m]=P1(n,r);return{id:t,label:o,photo:"IMG_"+e,x:l,z:m,yaw:s,pitch:a,fov:62,note:f}}const Vh=[La("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),La("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),La("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),La("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),La("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),La("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],C4=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),N4=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],F4={x0:-130,x1:49,z0:90,z1:245},Bh=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...N4,...C4],ic=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:St(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function V4(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?ic[0]:ic.find(e=>e.id===o)??null}function u1(t,o,e,n,r,s,a=s+.3){const f=n0(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:f,strip:s,mouth:a,length:Pe(f,...n)[0],cross:Pe(f,...r)[0]}}const $h=[u1("elena",Gn(-24.5,0),"eva",Gn(-13,0),Gn(-16.9,0),.5),u1("elena",Gn(56,0),"eva",Gn(47,0),Gn(51.4,0),.36),u1("eva",Gn(0,76),"jorge",P1(93.415,-2),[-60.1,142.8],.34),u1("jorge",P1(39,0),"coast",P1(39,6),P1(39,2.4),4),u1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],k2=.7,B4=.4;function $4(t,o,e){return $h.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[r,s]=Pe(n.frame,o,e);return Math.abs(s)>n.strip?!1:t===n.a?r>=0&&r<=n.cross+k2:r>=n.cross-k2&&r<=n.length})}function U4(t,o,e){for(const n of $h){if(t!==n.a&&t!==n.b)continue;const[r,s]=Pe(n.frame,o,e);if(r<0||r>n.length||Math.abs(s)>n.mouth)continue;const a=t===n.a?1:-1;if((r-n.cross)*a<B4)continue;const f=Math.max(-n.strip+.05,Math.min(n.strip-.05,s));return{to:a>0?n.b:n.a,spot:lt(n.frame,r,f),back:lt(n.frame,n.cross-a*.8,f)}}return null}const[zr,Sr]=vd.points,Pr=n0([(zr[0]+Sr[0])/2,(zr[1]+Sr[1])/2],[Sr[1]-zr[1],zr[0]-Sr[0]]);function O4(t,o,e,n){if(t!=="coast")return null;const[r,s]=Pe(Pr,o,e),a=Math.sin(n)*Pr.ax-Math.cos(n)*Pr.az;return Math.abs(r)>.75||Math.abs(s)>.6||a*-Math.sign(r)<.6?null:lt(Pr,-Math.sign(r)*1.1,0)}const j0=t=>document.getElementById(t);function m1(t,o){j0("loader-bar").style.width=Math.round(t*100)+"%",j0("loader-text").textContent=o}function Ni(t){const o=j0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",j0("loader").hidden=!0}const H4=()=>new Promise(t=>requestAnimationFrame(()=>t()));function Y4(t,o){if(ts(Bo[1],t,o)||ts(Bo[2],t,o))return"Calle Elena · covered walkway";if(ts(Bo[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>m0.x0&&t<m0.x1&&o>m0.z0&&o<m0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(R0(t,o,Ja)||R0(t,o,Qa))return"Main car park · provisional";if(t>-92&&N1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const r of ms){const s=bn(r,t,o).d;s<n&&(n=s,e=r.name)}return e}const _s={elena:{views:[...Ki,...ic],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:Fh,bounds:W4,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Vh,bounds:R4,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:Bh,bounds:F4,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function X4(){var Ee;Yd(),Xd();const t=W3(),o=(Ee=t.cam)==null?void 0:Ee.toUpperCase();let e=["eva","jorge","coast"].find(mt=>_s[mt].views.some(Ct=>Ct.id===o))??"elena";const n=()=>_s[e].views[0];yf();{const mt=new URLSearchParams(location.search);mt.get("el")&&(Oa.el=Number(mt.get("el"))),mt.get("az")&&(Oa.az=Number(mt.get("az")))}h1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=j0("view"),s=new Xl(t.time?{time:t.time}:{});t.quality?s.value.quality=t.quality:h1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(s.value.quality=Xl.defaultQuality(!0)),(t.cam||!t.hud)&&(s.value.flashlight=!1);let a;try{a=new s5(r,()=>s.value)}catch(mt){Ni("WebGL 2 is required. "+mt.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){Ni("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const f=a.renderer,l=new Oi,m=new Nd(62,16/9,.05,400);l.add(m),m1(.05,"Lighting the sky");const p=new h5(f);l.add(p.dome);const u=new Fd(16777215,1);u.castShadow=!0,l.add(u,u.target),a.sun=u;const h=new Vd(16773596,0,22,.42,.55,1.6);h.position.set(.12,-.18,0),h.target.position.set(0,-.3,-4),m.add(h,h.target);let c=n().shafts??1,d=n().warm??0;const w={x0:-203,x1:-137,z0:-4,z1:47};let i=!1,g=0;a.viewEV=n().ev??0;let x=Wl(s.value.time);const b=()=>_s[e].bounds??(i?w:[void 0,a3,r3][g]),M=()=>{Mf(u,x.dir,Wn[s.value.quality].shadowSize,b()),f.shadowMap.needsUpdate=!0},S=()=>g>0&&s.value.time==="golden"?.85:d,z=()=>{i0.uSkyWarm.value=S(),x=Wl(s.value.time),u.color.copy(x.colour),u.intensity=i0.uSunIntensity.value,a.sunColor.copy(x.colour).multiplyScalar(i0.uSunIntensity.value/7),a.shaftGain=(s.value.time==="golden"?3.45:1)*c,a.flare=s.value.time==="midday"?.5:1,M(),p.refreshEnvironment(l);const mt=Math.max(.1,Math.sin(x.sun.elevation*Math.PI/180)),Ct=i0.uSunIntensity.value*Math.pow(mt,.6)*.42*(1+.9*i0.uSkyWarm.value);i0.uGroundBounce.value.setRGB(x.colour.r*.4*Ct,x.colour.g*.26*Ct,x.colour.b*.17*Ct)},v=Wn[s.value.quality];a.setQuality(v);const y=()=>Math.min(window.devicePixelRatio||1,2),P=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],A=()=>{const[mt,Ct]=P();a.fit(mt,Ct,t.w?1:y()),m.aspect=mt/Ct,m.fov=mt<Ct?78:62,m.updateProjectionMatrix()};A(),z(),m1(.15,"Building "+_s[e].name),await H4();const T={elena:async()=>{var he;const mt=kf().catch(qe=>(console.warn("Miguel banana unavailable",qe),null)),Ct=await G4(l,(qe,h0)=>m1(.15+.7*qe,h0),Wn[s.value.quality]),Kt=await mt;return Kt&&((he=Ct.group.getObjectByName("W1"))==null||he.add(Kt)),Ct},eva:async()=>(await Tc(async()=>{const{buildEva:mt}=await import("./index-BzE-tdc0.js");return{buildEva:mt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(l),jorge:async()=>(await Tc(async()=>{const{buildJorge:mt}=await import("./index-D3LqzSsq.js");return{buildJorge:mt}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(l),coast:async()=>(await Tc(async()=>{const{buildCoast:mt}=await import("./index-D7SAdqit.js");return{buildCoast:mt}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(l)},I={},G=async mt=>{const Ct=I[mt];if(Ct)return Ct;const Kt=await T[mt](),he=Kt.walkable;return Kt.walkable=(qe,h0)=>he(qe,h0)||$4(mt,qe,h0),I[mt]=Kt};let E=await G(e);a.setAirBoxes(E.airs),f.shadowMap.needsUpdate=!0;const j=new j4({walkable:(mt,Ct)=>E.walkable(mt,Ct),groundY:(mt,Ct)=>E.groundY(mt,Ct),slide:(mt,Ct)=>{var Kt;return(Kt=E.slide)==null?void 0:Kt.call(E,mt,Ct)}});function L(mt=!1){var g0;const Ct=e==="elena"&&(g>0?j.x>-103||j.z<-15:j.x>-95||j.z<-25),Kt=g===2?j.z>22&&j.x>-48:j.z>28&&j.x>-42,he=Ct?Kt?2:1:0,qe=i?3:0,h0=e==="elena"&&!Ct&&j.x>-195-qe&&j.x<-143+qe&&j.z>1-qe&&j.z<37+qe;(he!==g||h0!==i)&&(i=h0,g=he,i0.uSkyWarm.value!==S()?z():M()),(g0=E.sections)!=null&&g0.update(j.x,j.z,mt)&&(f.shadowMap.needsUpdate=!0)}const D=new q4(E.emitters);D.setEnabled(s.value.sound);let q=_s[e].bounds?_s[e].views.find(mt=>mt.id===o):q3(t.cam)??V4(t.cam)??null;const C=(mt,Ct=!0)=>{j.teleport(mt.x,mt.z,mt.yaw,mt.pitch,mt.y),L(!0);const Kt=mt.time??"golden";Ct&&(a.viewEV=mt.ev??0);const he=mt.sunEl??NaN,qe=mt.sunAz??NaN;Ct&&(d=mt.warm??0);const h0=Ct?S():i0.uSkyWarm.value,g0=!(Object.is(Nn.el,he)&&Object.is(Nn.az,qe))||h0!==i0.uSkyWarm.value;if(i0.uSkyWarm.value=h0,Ct&&(c=mt.shafts??1,a.shaftGain=(s.value.time==="golden"?3.45:1)*c,Nn.el=he,Nn.az=qe),Ct&&(!t.time&&s.value.time!==Kt||g0)){t.time||(s.value.time=Kt),z();const Ze=document.getElementById("s-time");Ze&&(Ze.value=Kt)}if(a.glareWorld=null,a.glareAmt=0,Ct&&mt.glare){j.apply(m,0,0),m.updateMatrixWorld();const Me=new st(mt.glare[0]*2-1,mt.glare[1]*2-1,.5).unproject(m).sub(m.position).normalize();a.glareWorld=m.position.clone().addScaledVector(Me,11),a.glareAmt=mt.glare[2]}const Xe=j0("compare");Xe.src="photos-ref/"+mt.photo+".jpg"};C(q??n(),!!q);const N=Zd(location.search),F=!!N&&E.walkable(N[0],N[1]);F&&(j.teleport(...N),a.glareWorld=null,a.glareAmt=0,L(!0));for(const mt of document.querySelectorAll(".to-base")){const Ct=()=>{mt.href=zl(j,(q==null?void 0:q.id)??null)};for(const Kt of["pointerdown","contextmenu","focus","click"])mt.addEventListener(Kt,Ct)}j.apply(m,0,0),m1(.92,"Compiling shaders"),await f.compileAsync(l,m),m1(1,"Ready"),j0("loader").hidden=!0;let U=t.autostart||!t.hud?"play":"title",V=!!q&&(!t.hud||t.autostart)&&!t.hud;const $=new Set,K={move:new q0,run:!1,crouch:!1,lookDX:0,lookDY:0};let ot=!1,yt=!1;const ft={id:-1,x:0,y:0,cx:0,cy:0},Tt={id:-1,x:0,y:0};let Yt=!1,Xt=0,ze=0;const Et=.0022,ue=j0("hud"),ye=j0("panel"),ae=j0("title"),Bt=mt=>{const Ct=j0("toast");Ct.textContent=mt,Ct.classList.add("show"),clearTimeout(Bt.h),Bt.h=window.setTimeout(()=>Ct.classList.remove("show"),1800)};let Se;const ne=mt=>{U=mt,Se==null||Se.setEnabled(mt==="play"&&t.hud),ae.hidden=mt!=="title",ue.hidden=mt==="title"||!t.hud,ye.hidden=mt!=="pause",mt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};ne(U),N&&!F&&Bt("You can't stand at that spot in Afterlight yet");const Ht=()=>{U==="play"&&s.value.sound&&D.start()};window.addEventListener("click",Ht),window.addEventListener("pointerdown",Ht),window.addEventListener("touchend",Ht,{passive:!0});const me=()=>{if(!(h1||!t.hud))try{const mt=r.requestPointerLock();mt&&typeof mt.catch=="function"&&mt.catch(()=>{})}catch{}};j0("explore").addEventListener("click",()=>{V=!1,ne("play"),me()});const Te=()=>ne("pause");j0("title-gear").addEventListener("click",Te),j0("btn-pause").addEventListener("click",Te),j0("panel-close").addEventListener("click",()=>ne(ae.hidden||U!=="title"?"play":"title")),j0("btn-resume").addEventListener("click",()=>{ne("play"),me()}),j0("btn-restart").addEventListener("click",()=>{C(n()),ne("play"),me(),Bt(_s[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&U==="play"&&!h1&&!(Se!=null&&Se.isBusy())&&ne("pause")}),r.addEventListener("click",()=>{U==="play"&&!document.pointerLockElement&&me()}),window.addEventListener("keydown",mt=>{var Ct,Kt;Se!=null&&Se.isBusy()||(mt.repeat||Ht(),$.add(mt.code),mt.code==="Escape"&&(U==="pause"?(ne("play"),me()):U==="play"&&ne("pause")),U==="play"&&(mt.code==="KeyF"&&!mt.shiftKey&&(s.set("flashlight",!s.value.flashlight),Bt(s.value.flashlight?"Torch on":"Torch off")),mt.code==="KeyF"&&mt.shiftKey&&((Kt=(Ct=document.documentElement).requestFullscreen)==null||Kt.call(Ct)),mt.code==="KeyG"&&(s.set("bounce",!s.value.bounce),Bt(s.value.bounce?"Bounced light on":"Bounced light off")),mt.code==="KeyC"&&(ot=!ot),mt.code==="KeyP"&&Jt()))}),window.addEventListener("keyup",mt=>$.delete(mt.code)),window.addEventListener("blur",()=>$.clear()),document.addEventListener("mousemove",mt=>{U==="play"&&(document.pointerLockElement===r?(K.lookDX+=mt.movementX*Et,K.lookDY+=mt.movementY*Et):Yt&&(K.lookDX+=(mt.clientX-Xt)*Et*1.4,K.lookDY+=(mt.clientY-ze)*Et*1.4,Xt=mt.clientX,ze=mt.clientY))}),r.addEventListener("mousedown",mt=>{Yt=!0,Xt=mt.clientX,ze=mt.clientY}),window.addEventListener("mouseup",()=>Yt=!1);const ie=j0("stick"),$t=ie.querySelector("i");ie.addEventListener("touchstart",mt=>{const Ct=mt.changedTouches[0],Kt=ie.getBoundingClientRect();ft.id=Ct.identifier,ft.cx=Kt.left+Kt.width/2,ft.cy=Kt.top+Kt.height/2,ft.x=(Ct.clientX-ft.cx)/(Kt.width/2),ft.y=(Ct.clientY-ft.cy)/(Kt.height/2),mt.preventDefault()},{passive:!1});const re=mt=>{for(const Ct of Array.from(mt.changedTouches))if(Ct.identifier===ft.id){const Kt=ie.getBoundingClientRect();let he=(Ct.clientX-ft.cx)/(Kt.width/2),qe=(Ct.clientY-ft.cy)/(Kt.height/2);const h0=Math.hypot(he,qe);h0>1&&(he/=h0,qe/=h0),ft.x=he,ft.y=qe,$t.style.transform="translate("+he*34+"px,"+qe*34+"px)"}else Ct.identifier===Tt.id&&(K.lookDX+=(Ct.clientX-Tt.x)*.0048,K.lookDY+=(Ct.clientY-Tt.y)*.0048,Tt.x=Ct.clientX,Tt.y=Ct.clientY);mt.preventDefault()},tt=mt=>{for(const Ct of Array.from(mt.changedTouches))Ct.identifier===ft.id&&(ft.id=-1,ft.x=ft.y=0,$t.style.transform=""),Ct.identifier===Tt.id&&(Tt.id=-1)};r.addEventListener("touchstart",mt=>{if(U!=="play")return;const Ct=mt.changedTouches[0];Tt.id<0&&(Tt.id=Ct.identifier,Tt.x=Ct.clientX,Tt.y=Ct.clientY),mt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",re,{passive:!1}),window.addEventListener("touchend",tt),window.addEventListener("touchcancel",tt),j0("btn-crouch").addEventListener("click",()=>ot=!ot),j0("btn-run").addEventListener("click",()=>{yt=!yt,j0("btn-run").classList.toggle("on",yt)}),j0("btn-torch").addEventListener("click",()=>s.set("flashlight",!s.value.flashlight));const bt=[["exposure",mt=>(mt>=0?"+":"")+mt.toFixed(1)+" EV"],["bodycam",mt=>Math.round(mt*100)+"%"],["motion",mt=>Math.round(mt*100)+"%"],["sharpness",mt=>Math.round(mt*100)+"%"]];for(const[mt,Ct]of bt){const Kt=j0("s-"+mt),he=j0("o-"+mt);Kt.value=String(s.value[mt]),he.textContent=Ct(Number(Kt.value)),Kt.addEventListener("input",()=>{s.set(mt,Number(Kt.value)),he.textContent=Ct(Number(Kt.value))})}const ht=j0("s-quality"),zt=()=>ht.querySelectorAll("button").forEach(mt=>mt.classList.toggle("on",mt.dataset.q===s.value.quality));zt(),ht.querySelectorAll("button").forEach(mt=>mt.addEventListener("click",()=>{const Ct=mt.dataset.q;s.set("quality",Ct),a.setQuality(Wn[Ct]),A(),z(),zt(),Bt(Wn[Ct].label)}));const Lt=j0("s-time");Lt.value=s.value.time,Lt.addEventListener("change",()=>{s.set("time",Lt.value),z()});const Dt=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[mt,Ct]of Dt){const Kt=j0(mt);Kt.checked=!!s.value[Ct],Kt.addEventListener("change",()=>s.set(Ct,Kt.checked))}s.on((mt,Ct)=>{for(const[Kt,he]of Dt)he===Ct&&(j0(Kt).checked=!!mt[he]);Ct==="sound"&&(D.setEnabled(mt.sound),mt.sound&&D.start())});const Nt=j0("photo-views");for(const mt of[...Ki,...ic,...Bh,...Vh,...Fh]){const Ct=document.createElement("button");Ct.innerHTML="<b>"+mt.id+"</b>"+mt.label,Ct.title=mt.note+" ("+mt.photo+")",Ct.addEventListener("click",()=>{ne("play"),me();const Kt=Object.keys(_s).find(he=>_s[he].views.includes(mt));Kt===e?C(mt):we(Kt,()=>C(mt))}),Nt.appendChild(Ct)}const Ot=j0("t-compare");Ot.addEventListener("change",()=>j0("compare").hidden=!Ot.checked);const Jt=()=>{a.render(l,m,{time:performance.now()/1e3,dt:1/60});const mt=r.toDataURL("image/jpeg",.92),Ct=document.createElement("a"),Kt=new Date,he=qe=>String(qe).padStart(2,"0");Ct.download="villacana-"+Kt.getFullYear()+"-"+he(Kt.getMonth()+1)+"-"+he(Kt.getDate())+"T"+he(Kt.getHours())+"-"+he(Kt.getMinutes())+"-"+he(Kt.getSeconds())+".jpg",Ct.href=mt,Ct.click(),Bt("Still saved")};j0("btn-save").addEventListener("click",Jt),t.hud&&(Se=Od({source:"afterlight",scene:l,camera:m,canvas:r,ignoreObject:p.dome,standing:()=>({position:[j.x,j.y,j.z],view:"first"}),links:()=>({openUrl:new URL(Kd(j,(q==null?void 0:q.id)??null),location.href).href,inspectUrl:new URL(zl(j,(q==null?void 0:q.id)??null),location.href).href}),resetInput:()=>{$.clear(),Yt=!1,ft.id=Tt.id=-1,ft.x=ft.y=0},draw:()=>a.render(l,m,{time:performance.now()/1e3,dt:1/60}),onBusyChange:mt=>{mt&&document.pointerLockElement&&document.exitPointerLock()}}),Se.setEnabled(U==="play")),window.addEventListener("resize",A);const de=j0("veil");let te=!1,le=0;const pe=mt=>new Promise(Ct=>setTimeout(Ct,mt)),Ve=async(mt,Ct)=>{if(!te){te=!0,le=performance.now(),de.textContent=mt,de.classList.add("on");try{await pe(200),await Ct()}finally{te=!1,de.classList.remove("on")}}},we=(mt,Ct,Kt)=>Ve(I[mt]?"":"Opening "+_s[mt].name,async()=>{let he;try{const qe=!I[mt];he=await G(mt),qe&&D.add(he.emitters)}catch(qe){console.warn("Could not open "+mt,qe),Kt==null||Kt(),Bt("Could not open "+_s[mt].name+". Check your connection");return}l.remove(E.group),l.add(he.group),E=he,e=mt,q=n(),i=!1,g=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(E.airs),z(),Ct(),L(!0),j.apply(m,0,0),await f.compileAsync(l,m),f.shadowMap.needsUpdate=!0}),ee=(mt,Ct)=>j.teleport(mt,Ct,j.yaw*180/Math.PI,j.pitch*180/Math.PI),Le=()=>{if(te)return;const mt=U4(e,j.x,j.z);if(mt){we(mt.to,()=>ee(...mt.spot),()=>ee(...mt.back));return}const Ct=O4(e,j.x,j.z,j.yaw);Ct&&Ve("",()=>ee(...Ct))};let Ye=performance.now(),Ke=0,v0=0,Qt=0,ge=0,be="",je=0;const Ge={camera:m,pipeline:a,scene:l,store:s,player:j,frames:0,fps:0,openPanel:Te,goHero:C,updateSections:L,get world(){return E},get region(){return e},get moving(){return te},builds:()=>I};window.__pilot=Ge;const Ae=mt=>{const Ct=Math.min(.1,(mt-Ye)/1e3);if(Ye=mt,te&&de.classList.contains("on")&&mt-le>200){requestAnimationFrame(Ae);return}const Kt=mt/1e3;i0.uTime.value=Kt;const he=s.value;if(i0.uBounce.value+=((he.bounce?1:0)-i0.uBounce.value)*Math.min(1,Ct*6),h.intensity=he.flashlight?14:0,te)j.speed=0;else if(U==="play"&&!V){const qe=h0=>$.has(h0)?1:0;K.move.set(qe("KeyD")-qe("KeyA")+ft.x,qe("KeyW")+qe("ArrowUp")-qe("KeyS")-qe("ArrowDown")-ft.y),K.lookDX+=(qe("ArrowRight")-qe("ArrowLeft"))*Ct*1.8,K.run=$.has("ShiftLeft")||$.has("ShiftRight")||yt||Math.hypot(ft.x,ft.y)>.95,K.crouch=ot,j.update(Ct,K,he.motion),Le()}else U==="title"&&(K.lookDX=Math.sin(Kt*.15)*6e-4,K.lookDY=0,K.move.set(0,0),j.update(Ct,K,he.motion));if(K.lookDX=0,K.lookDY=0,j.apply(m,V?0:he.motion,Kt),L(),p.follow(m),D.update(m.position.x,m.position.y,m.position.z,j.yaw,E.coverAt(j.x,j.z),Kt),U==="play"&&t.hud){const qe=_s[e].place??Y4(j.x,j.z);qe!==be&&(be=qe,je=Kt,j0("place").textContent=qe),j0("place").style.opacity=Kt-je<3.5?"1":"0"}E.motes.group.visible=he.shafts,E.motes.bind(u,a.height/(2*Math.tan(m.fov*Math.PI/360))),a.render(l,m,{time:Kt,dt:Ct}),Ke++,ge++,Qt+=Ct,Qt>1&&(v0=ge/Qt,ge=0,Qt=0),Ge.frames=Ke,Ge.fps=Math.round(v0),requestAnimationFrame(Ae)};j.onStep=mt=>D.step(E.surfaceAt(j.x,j.z),mt,K.crouch),requestAnimationFrame(Ae)}X4().catch(t=>Ni(String(t&&t.message?t.message:t)));export{Oe as M,Nh as a,_4 as b,L4 as c,P1 as d,Z2 as e,k4 as f,x4 as g,c6 as l,oe as m,vc as p,Zt as r,D0 as x};
