const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-D3PtjNlP.js","./materials-DZcirYF4.js","./asset-DmZE65Zp.js","./RoundedBoxGeometry-BVWFOnb9.js","./middle_pool-BDFqw3q0.js","./geom-nXPzhRTs.js","./materials-BenKROu-.js","./slice-buildings-BDvmQtlV.js","./main-pool-lawn-BBuc5OkQ.js","./silvia-paving-DPrsZBep.js","./notes-tool-DiZWk33C.js","./notes-export-BFSnyJ-K.js","./play-notes-store-C9-3gUoS.js","./notes-tool-C438SVc1.css","./catalog-D_oKMJO7.js","./modulepreload-polyfill-B5Qt9EMX.js","./site-links-BFOZq_-j.js","./index-CQl-D_fr.js","./index-DXYPb9jT.js","./ground_plan_main_pool-DdH2ODlo.js","./dali_car_park_details-2U1gmpIx.js"])))=>i.map(i=>d[i]);
var ud=Object.defineProperty;var md=(t,o,e)=>o in t?ud(t,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[o]=e;var Se=(t,o,e)=>md(t,typeof o!="symbol"?o+"":o,e);import"./modulepreload-polyfill-B5Qt9EMX.js";import{N as Yi,O as z0,P as r0,Q as pt,R as me,S as Zo,T as G1,U as j2,s as gd,V as B0,W as ws,X as xn,Y as xo,K as Ka,Z as vd,$ as Ma,a0 as mo,a1 as X1,a2 as Fr,a3 as wd,a4 as xd,a5 as Xi,a6 as Vo,a7 as Yn,m as Va,a8 as Js,a9 as Zi,n as lo,aa as q2,ab as ro,ac as x1,ad as U0,ae as bd,af as yd,ag as kt,ah as ka,ai as ps,aj as wo,ak as Ki,al as Lc,am as E1,an as yi,ao as cn,ap as D2,aq as Us,ar as W2,as as Md,at as L2,au as Mi,av as kd,aw as zd,ax as Nr,ay as Sd,az as ki,aA as Vr,aB as nn,t as Pd,_ as Rc}from"./middle_pool-BDFqw3q0.js";import{C as ue,V as ds,a as at,D as Ad,R as Ji,H as uc,B as uo,F as P0,O as Id,S as Qi,M as l0,b as tl,W as R2,L as N1,c as L0,d as H0,U as zi,A as _d,e as Gd,f as Ed,N as Td,g as jd,P as qd,h as Dd,i as Wd,I as zs,j as Ld,k as Rd,l as Cd,m as Fd,n as Kn,o as C2,p as F2,q as Nd,r as Vd,s as jo,G as Ao,t as Z1,u as Ce,v as Il,w as el,x as tn,Q as Gs,y as dn,z as Bd,E as $d,J as ol,K as Lo,T as jn,X as Br,Y as ks,Z as $r,_ as mc,$ as fa,a0 as Ud,a1 as _l,a2 as Ur,a3 as ts,a4 as Od,a5 as N2,a6 as Gl,a7 as kn,a8 as El,a9 as mn,aa as V2,ab as Hd,ac as Yd,ad as Xd,ae as Zd,af as Kd,ag as Jd}from"./materials-DZcirYF4.js";import{c as ko,d as ln,a as ss,b as gc,t as Qd,e as va,p as t3,f as Cc,g as Cn,l as Tl,h as e3,i as Tr,m as o3}from"./notes-tool-DiZWk33C.js";import{a as s3}from"./asset-DmZE65Zp.js";import{b as n3}from"./play-notes-store-C9-3gUoS.js";import{m as a3,r as r3,b as jl,a as c3}from"./site-links-BFOZq_-j.js";import"./geom-nXPzhRTs.js";import"./notes-export-BFSnyJ-K.js";const rs={axis:Yi.axis,apron:{pitch:.4,crossPhase:.92,edge:1.035},lane:{pitch:.36,crossPhase:.72,edge:.835},slot:10.1,slotHalfBand:.082,crossing:11.5,crossingHalfBand:.056,aggregate:.115,miguelInset:.84},E0={origin:[-167.692,120.859],along:[28.143,-17.024],end:34.56219260415519,clay:{pitch:.43,halfJoint:.014,halfBand:.86,phase:-.08},porch:{pitch:.225,halfJoint:.004,insert:.034},face:{lane:0,porch:1,tread:2},drains:[.45,26.08],drainHalfWidth:.066,blendStart:32,gate:3.45,ramp:{pitch:.42,halfJoint:.0045,crossPhase:.19,end:z0.end,stoneFrom:z0.across[0]}},ql={along:8*E0.ramp.pitch-E0.gate,across:2*E0.ramp.pitch-(E0.ramp.crossPhase+1.5*E0.ramp.pitch)},pe=t=>Number.isInteger(t)?t.toFixed(1):String(t),{axis:Dl,apron:Fc,lane:Nc}=rs,B2=`
vec2 cervantesPosition(vec2 p) {
  vec2 axis = normalize(vec2(${Dl.along.map(pe)}));
  vec2 d = p - vec2(${Dl.origin.map(pe)});
  return vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x)));
}
vec2 cervantesGrid(vec2 w, out float pitch, out float edge) {
  bool apron = w.x < ${pe(rs.crossing)};
  pitch = apron ? ${pe(Fc.pitch)} : ${pe(Nc.pitch)};
  edge = (apron ? ${pe(Fc.edge)} : ${pe(Nc.edge)}) - abs(w.y);
  return vec2(w.x - (apron ? ${pe(rs.slot)} : ${pe(rs.crossing)}),
              w.y + (apron ? ${pe(Fc.crossPhase)} : ${pe(Nc.crossPhase)}));
}
bool cervantesBreak(vec2 w) {
  return abs(w.x-${pe(rs.slot)}) < ${pe(rs.slotHalfBand)}
      || abs(w.x-${pe(rs.crossing)}) < ${pe(rs.crossingHalfBand)}
      || w.x > 44.08 || w.x < 2.10;
}
`,{clay:Wl,ramp:i3,porch:Ll}=E0,l3=`
vec2 evaGrid(vec2 p, float approach) {
  vec2 lane = p + vec2(${pe(Wl.phase)},0.);
  vec2 landing = (p + vec2(${pe(ql.along)},${pe(ql.across)}))
                  * (${pe(Wl.pitch)}/${pe(i3.pitch)});
  return mix(lane,landing,approach);
}
vec3 porchInsert(vec3 clay, vec2 cell, float fw) {
  vec2 q = ${pe(Ll.pitch/2)} - abs(cell);
  float r = max(q.x,q.y);
  if (r >= ${pe(Ll.insert)}) return clay;
  float motif = 1.-smoothstep(.002,.003+fw,abs(q.x-q.y));
  float blue = max(motif,step(.022,r)*(1.-step(.027,r)));
  return mix(vec3(.85,.82,.69),vec3(.027,.115,.32),blue);
}
`,vc=`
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
`,Ns=r0(rs.axis.origin,rs.axis.along),fs=(t,o)=>me(Ns,t,o),k0=(t,o)=>pt(Ns,t,o),$2=30,h3=r0(ko.foot,[ko.toward[0]-ko.foot[0],ko.toward[1]-ko.foot[1]]),sl=t=>pt(h3,$2,-t),wc=fs(...sl(0))[0],Ja=[[2,.85],[6.4,.95],[rs.slot,.57],[rs.crossing,.57],[wc,.6]];function Ba(t){for(let o=1;o<Ja.length;o++){const[e,n]=Ja[o-1],[r,s]=Ja[o];if(t<=r)return n+(s-n)*Math.max(0,(t-e)/(r-e))}return .6}function d3(t,o){const[e,n]=fs(t,o);return e>=2&&e<wc&&Math.abs(n)<1.15?Ba(e):void 0}function f3(t,o){const[e,n]=fs(t,o);return e>=2.2&&e<wc+.35&&Math.abs(n)<(e<=11.45?.78:.69)}function Si(t,o){const[e,n]=fs(t,o);return e<25.6&&Math.abs(n)<2.3}function p3(t,o){const[e,n]=fs(t,o);return e>14&&e<25.7&&n>0&&n<2.25}function u3(t,o){const[e,n]=fs(t,o);return n>0&&n<1.25&&(Math.abs(e-17.48)<.93&&n>.67||Math.abs(e-22.83)<.86&&n>.54)}function os(t){const o=t.map(e=>e.length);return()=>t.forEach((e,n)=>{e.length=o[n]})}const Fn={x:-170.47,z:63.99,turn:-45,soil:.6};function U2(){const t=Yi.planters.find(o=>o.id==="cervantes-east-north-thuja-planter");if(!t)throw new Error("Cervantes thuja planter is missing from data/cervantes_lane_edges.json");return t}const O2=-.54,gs=t=>t+O2,Ro={x0:-125,x1:36,z0:-86,z1:103},m3={x0:-124,x1:-14,z0:-84,z1:52},g3={x0:-56,x1:36,z0:4,z1:104},[Or,T1]=Zo.wall.points,b1=Math.hypot(T1[0]-Or[0],T1[1]-Or[1]),hs=r0(T1,[T1[0]-Or[0],T1[1]-Or[1]]);function io(t,o){return pt(hs,t,-o)}function V1(t,o){const[e,n]=me(hs,t,o);return[e,-n]}const Vc=G1.frame.origin,Rl=G1.frame.toward,Xn=r0(Vc,[Rl[0]-Vc[0],Rl[1]-Vc[1]]);function gn(t,o){return pt(Xn,t,o)}function v3(t,o){return me(Xn,t,o)}const xc=t=>{const o=j2.streets.find(e=>e.id===t);if(!o)throw new Error("Missing street in street_layout.json: "+t);return o.points},Qa=j2.mainParkingRing,Hr=xc("picasso"),B1=xc("picasso-beach-lane"),Bn=xc("picasso-access"),Yr=xc("bolivia"),j1=B1[0],Xr=B1[B1.length-1],$a=Math.hypot(Xr[0]-j1[0],Xr[1]-j1[1]),Ua=r0(j1,[Xr[0]-j1[0],Xr[1]-j1[1]]);function Cs(t,o){return pt(Ua,t,-o)}function H2(t,o){const[e,n]=me(Ua,t,o);return[e,-n]}const t1=[[-116,-61.5],[-114.5,-66.5],[-108.5,-72],[-104,-76.5],[-87.5,-84],[-82,-80],[-82,-62.5],[-90,-64.5],[-111.5,-53.8]],Hs=[[-62.5,34.5],[-40.5,22.8],[-34,29],[-45,49.5],[-56.5,50]],Zr=Zo.island.centre,Y2=Zo.island.radius,Cl=Math.atan2(-Xn.cz,-Xn.cx),Fl=Math.atan2(-hs.az,-hs.ax),[Bc,Nl]=Zo.centreRow.points,Pi=r0(Bc,[Nl[0]-Bc[0],Nl[1]-Bc[1]]),w3=Math.atan2(Pi.az,Pi.ax),[$c,Vl]=Zo.southRow.points,x3=r0($c,[Vl[0]-$c[0],Vl[1]-$c[1]]),X2=[...[8,16,26,36,48,58,68].map((t,o)=>{const[e,n]=gn(t,.35);return{id:`west-n-${o}`,x:e,z:n,angle:Cl,length:4.15,width:1.76,height:1.44+o%3*.08,seed:.12+o*.13}}),...[83,91].map((t,o)=>{const[e,n]=gn(t,.35);return{id:`west-s-${o}`,x:e,z:n,angle:Cl,length:4.2,width:1.78,height:1.5,seed:.31+o*.27}}),...[6.25,16.25,28.75,41.25,53.75,63.75].map((t,o)=>{const e=o%2===0,[n,r]=pt(Pi,t,e?-2.4:2.4);return{id:`centre-${o}`,x:n,z:r,angle:w3+(e?Math.PI/2:-Math.PI/2),length:4.2,width:1.78,height:1.45+o%2*.12,seed:.08+o*.17}}),{id:"south-0",x:-46.8,z:25.6,angle:Fl,length:4.25,width:1.8,height:1.52,seed:.22},{id:"south-1",x:-44.2,z:24.3,angle:Fl,length:3.9,width:1.72,height:1.46,seed:.78}],$1=ln.centreRowPalms.items.map(t=>t.at),b3=[[-36.86,27.53],[-44.13,15.56],[-41.78,14.14],[-34.3,25.97]],y3=[[-102.6,-65.2],[-100.8,-68.6],[-98,-67.1],[-99.8,-63.7]],M3=ss.parterre.corners,Ai=xn.mouth.bollard;function At(t,o){let e=gd(t,o)+O2;const[n,r]=fs(t,o);if(n>=122&&n<=130&&Math.abs(r)<=4){const s=xo((128-n)/5,0,1);e=e+(-.27-e)*s*xo((4-Math.abs(r))/1.5,0,1)}return e}function k3(t,o){const[e,n]=fs(t,o);return!!(e>=123&&e<=143&&Math.abs(n)<=5.5||t>=Ro.x0&&t<=Ro.x1&&o>=Ro.z0&&o<=Ro.z1&&(B0(t,o,Qa)||B0(t,o,t1)||B0(t,o,Hs)||ws(t,o,Bn)<=5.5||ws(t,o,Hr)<=7.5||ws(t,o,B1)<=6.5||ws(t,o,Yr)<=6))}function z3(t,o){if(!k3(t,o))return;let e=At(t,o);const[n,r]=V1(t,o);if(n>=-.8&&n<=27){const h=n>=2&&n<=10.2?-2.4:0,i=n>=14?2.6:1.65;r>=h&&r<=i&&(e+=.12*xo((27-n)/2.2,0,1))}const[s,a]=H2(t,o);if(s>=0&&s<=$a&&a>=-2.95&&a<=-1.65&&(e+=.12),B0(t,o,Hs)){const[,h]=me(x3,t,o);if(h>=1.95&&h<=3.25)e+=.28*xo((h-1.95)/1.3,0,1);else if(h>3.25){const i=xo((h-3.25)/2.4,0,1);e+=.28*(1-i)+.02*i}}return e}function S3(t,o,e=.28){for(const n of X2){const r=t-n.x,s=o-n.z,a=Math.cos(n.angle),h=Math.sin(n.angle),i=r*a+s*h,p=-r*h+s*a;if(Math.abs(i)<n.length*.5+e&&Math.abs(p)<n.width*.5+e)return!0}return!1}function P3(t,o){if(t<Ro.x0||t>Ro.x1||o<Ro.z0||o>Ro.z1)return!1;let e=!1;const[n,r]=fs(t,o);n>=122.3&&n<=141.5&&Math.abs(r)<(n<134?.68:1.55)&&(e=!0),!e&&ws(t,o,Bn)<=.85&&(e=!0),!e&&(B0(t,o,Qa)||B0(t,o,t1))&&(e=!0),!e&&B0(t,o,Hs)&&(e=!0),!e&&(ws(t,o,Yr)<=2.3||ws(t,o,Hr)<=2.75)&&(e=!0);const[s,a]=H2(t,o);if(!e&&s>=-1.5&&s<=$a+2.5&&a>=-2.7&&a<=1.65&&(e=!0),!e)return!1;const[h,i]=V1(t,o);if(h>=-b1-.25&&h<=.35&&Math.abs(i)<.45)return!1;const[p,u]=v3(t,o);if(!(p>=74.7&&p<=78.3)&&p>=.5&&p<=105.5&&Math.abs(u-3.2)<.42||Math.hypot(t-Zr[0],o-Zr[1])<Y2+.35)return!1;for(const[l,c]of $1)if(Math.hypot(t-l,o-c)<.85)return!1;if(B0(t,o,b3)||B0(t,o,y3)||B0(t,o,M3)||S3(t,o))return!1;for(const[l,c]of[[-10.1,49.2],[-9.1,50.6]]){const d=t-l,v=o-c,f=d*hs.ax+v*hs.az,w=-d*hs.az+v*hs.ax;if(Math.abs(f)<.78+.28&&Math.abs(w)<.56+.28)return!1}return!(Math.hypot(t-Ai[0],o-Ai[1])<.48)}const q1=93.6,y1=q1-gc.end,M0=-.27,M1=-gc.across[0],ha=gc.risers.map(t=>q1-t),Oa=71.7,e1=123;function Ca(t,o){return o<M1?M0*ha.filter(e=>t>e).length/ha.length:M0*xo((t-y1)/gc.end,0,1)}function A3(t,o){const[e,n]=fs(t,o);return e>=Oa&&e<=e1&&Math.abs(n)<=.95?Ca(e,n):e>=94.6&&e<=96.6&&n>=-2&&n<-.95?M0:z3(t,o)}function I3(t,o){const[e,n]=fs(t,o);return e>=64&&e<=e1+.25&&Math.abs(n)<(e<71.7?.56:.61)||e>=94.85&&e<=96.35&&n>-1.76&&n<0||P3(t,o)}function Uc(t,o){const[e,n]=k0(t,o);return{x:e,z:n}}const _3=[[26,-.45,1.5],[29.7,-.45,1.5]],qn=r0(Ka.center,Ka.forward),vn=(t,o)=>pt(qn,t,o),Z2=(t,o)=>me(qn,t,o),{beds:G3,openings:E3,doorway:Oc,paving:Ii}=vd,_i=[...Ii.sections,..._3],o1=_i.slice(1).flatMap(([t,o,e],n)=>{const[r,s,a]=_i[n];return r<t?[{a:r,b:t,l:s,r:o,t:a,s:e}]:[]});function Bl(t,o){if(o<96||o>131||t<-132||t>-110)return!1;const[e,n]=Z2(t,o),r=.23;if(e<-7.6||e>_i.at(-1)[0]-r)return!1;if(e<.35)return Math.abs(n)<Ka.opening/2-r;const s=o1.find(h=>e<=h.b),a=(e-s.a)/(s.b-s.a);return n>s.l+(s.r-s.l)*a+r&&n<s.t+(s.s-s.t)*a-r}const K2=E3.map(t=>{const[o,e]=t.facade,n=e[0]-o[0],r=e[1]-o[1],s=r0(o,[n,r]);return{...t,frame:s,mid:Math.hypot(n,r)*t.at}}),bo=r0([...E0.origin],[...E0.along]),fo=E0.end,k1=[0,10,18,20.78,22.212226,23.61,29.5,fo],es=t=>-.88552083*Math.max(0,(t-29.5)/(fo-29.5)),U1=-2.1,ir=t=>(U1+es(t)-1.081)/2,Qs=(t,o=0)=>pt(bo,t,o+es(t)),Hc=[.81,.8,.61,.6,.6,.6,.55,.5+.1*(E0.gate-E0.ramp.end)/13.2];function W0(t){const o=Math.max(1,k1.findIndex(e=>e>=t));return Hc[o-1]+(Hc[o]-Hc[o-1])*(t-k1[o-1])/(k1[o]-k1[o-1])}function bc(t,o){const[e,n]=me(bo,t,o);return[e,n-es(e)]}function T3(t,o){const[e,n]=bc(t,o);if(Math.abs(e-22.212226)<.77&&n>=-2.1&&n<-1)return .6;if(e>=-1e-7&&e<=fo&&Math.abs(n)<=1)return W0(e)}function j3(t,o){const[e,n]=bc(t,o);if(!(e<-.5||e>fo||Math.abs(n)>1.5))return Math.abs(e-22.212226)<.77&&n<-.74?!0:e>=-1e-7&&Math.abs(n)<(e>fo-.45?.61:.77)}const q3=[[11.48,34.21,-3.5,.1],[24.2,32.94,.1,3.4]].map(([t,o,e,n])=>[[t,e],[o,e],[o,n],[t,n]].map(([r,s])=>pt(bo,r,s)));function D3(t,o){const[e,n]=me(bo,t,o);return e>11&&e<34.6&&n>-4.2&&n<5.4}const W3=[[2706,4.2,59,-13,"Eva gardens"],[2708,21.7,62,-10,"Timber gate"],[2709,28.6,17,-23,"Eva porch"],[2710,31.6,49,-12,"Pool approach"],[2549,21,239,-11,"Toward Dalí"]].map(([t,o,e,n,r])=>{const[s,a]=Qs(Number(o));return{id:"W2-"+t,label:String(r),photo:"IMG_"+t,x:s,z:a,yaw:Number(e),pitch:Number(n),fov:68,ev:.64,note:"Estimated framing on Calle Eva west"}}),L3=[{s:11.45,c:-2.34,y:2.29,nx:-bo.ax,nz:-bo.az},{s:26.68,c:1.04,y:2.03,nx:-bo.cx,nz:-bo.cz}].map(({s:t,c:o,y:e,nx:n,nz:r})=>{const[s,a]=pt(bo,t,o);return{x:s,y:e,z:a,nx:n,nz:r,w:.69,text:"CALLE EVA"}}),z1={x0:-186,x1:-117,z0:10,z1:126},R3={x0:-250,x1:-100,z0:-20,z1:140},C3=36.4552,F3=-5.05,[N3,V3]=vn(-1.45,0),[B3,$3]=vn(12,.14),nl=[{id:"H1",label:"Calle Elena",photo:"IMG_2520",x:-155.33,z:38.82,yaw:240.29,pitch:-10,fov:65,shafts:.32,ev:.45,note:"Covered walkway from the portal steps, looking west to the arch"},{id:"H2",label:"Portal steps",photo:"IMG_2459",x:-153.56,z:38.15,yaw:240.29,pitch:-21,fov:65,shafts:.32,ev:.45,note:"White-nosed steps and the red ramp at the walkway portal"},{id:"H3",label:"Junction",photo:"IMG_2540",x:-146.3,z:53.25,yaw:239,pitch:0,fov:62,ev:.2,note:"Elena/Cervantes junction, looking west along Cervantes"},{id:"H4",label:"Calle Miguel",photo:"IMG_2541",x:-170.18,z:70.26,yaw:162,pitch:-5,fov:62,ev:.45,note:"Inside the Calle Miguel covered passage"},{id:"H5",label:"Calle Miguel arch",photo:"IMG_2544",x:-168.75,z:74.6,yaw:342,pitch:2,fov:62,sunEl:29,sunAz:12,ev:.25,shafts:2,glare:[.385,.5,.6],note:"Looking back north through the Calle Miguel arch"},{id:"H6",label:"Elena north",photo:"IMG_2974",x:-153.77,z:38.905,yaw:325,pitch:-8,fov:67,note:"Calle Elena from the walkway mouth toward the north pool"},{id:"H7",label:"Grille",photo:"IMG_2461",x:-149.75,z:43.65,yaw:238,pitch:-2,fov:62,note:"Green twisted-iron grille and shutters at hand distance"},{id:"H8",label:"North pool",photo:"IMG_2204",x:-183.1,z:24.6,yaw:78,pitch:-7,fov:62,sunEl:15,sunAz:215,warm:.28,ev:-.1,note:"North pool from the west deck: open water, stone coping and sunlit houses beyond"},{id:"H9",label:"Elena doorways",photo:"IMG_2537",x:-158.1,z:42.68,yaw:330.29,pitch:-13,fov:62,shafts:.32,ev:.45,note:"Across the hallway from one recessed entrance to its opposite"},{id:"H10",label:"Pool garden gate",photo:"IMG_3165",x:-157.55,z:31.29,yaw:330,pitch:-7,fov:62,ev:.3,note:"Open iron gates from Calle Elena onto the stone path"},{id:"H11",label:"Cervantes steps",photo:"IMG_2286",x:-151.8,z:56.7,yaw:239,pitch:-11,fov:62,ev:.25,note:"Three risers and the ramp towards Miguel"},{id:"H12",label:"Elena corner",photo:"IMG_2800",x:-145.35,z:52.76,yaw:308,pitch:-4,fov:62,ev:.3,note:"Fan palms and street tiles at the turn into Elena"},{id:"H13",label:"Miguel inner lane",photo:"IMG_2544",x:-168.75,z:74.6,yaw:155,pitch:-6,fov:62,ev:.25,note:"From the passage towards the inner lane"},{id:"H14",label:"Elena south",photo:"IMG_2330",x:-153.55,z:58.01,yaw:148,pitch:-7,fov:62,ev:.24,note:"From the Cervantes junction past the two lawns towards the middle pool"},{id:"H15",label:"Middle pool entrance",photo:"IMG_2331",x:-138.37,z:82.54,yaw:145,pitch:-6,fov:62,ev:.22,note:"Elena through the open pergola onto stone paving"},{id:"H16",label:"Middle pool",photo:"IMG_2195",x:-136.5,z:93,yaw:78,pitch:-11,fov:62,sunEl:26,sunAz:228,note:"From the west path across the water"},{id:"H17",label:"North pool garden",photo:"IMG_2204",x:-170,z:21.5,yaw:278,pitch:-12,fov:62,sunEl:24,sunAz:213,note:"From the lawn looking west over the north pool"},{id:"H18",label:"Miguel turn",photo:"IMG_2469",x:-168.25,z:66.52,yaw:198,pitch:-3,fov:62,ev:.26,note:"Approach to the passage from Cervantes"},{id:"H19",label:"Miguel courtyard",photo:"IMG_2546",x:-156.5,z:95.9,yaw:149,pitch:-4,fov:62,ev:.34,note:"The second arch, estimated from the courtyard outline and photo pins"},{id:"H20",label:"Eva steps",photo:"IMG_2333",x:-133.55,z:99.15,yaw:239,pitch:-11,fov:62,note:"From the middle pool towards the stone steps and open gate"},{id:"H21",label:"Elena lawn corner",photo:"IMG_2342",x:-152.46,z:58.47,yaw:229,pitch:-47,fov:62,ev:.42,time:"midday",note:"Look across the drain towards the rounded lawn rim"},{id:"H22",label:"Elena ramp detail",photo:"IMG_2328",x:-152.11,z:57.02,yaw:239,pitch:-22,fov:65,ev:.42,time:"midday",note:"Tile courses, inspection covers and the three steps"},{id:"W1",label:"Cervantes west",photo:"IMG_2468",x:-169.79521,z:67.423385,yaw:239.2,pitch:-11,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"W1E",label:"Cervantes east",photo:"IMG_2274",x:-180.18272,z:73.824325,yaw:59,pitch:-8,fov:62,ev:.25,time:"midday",note:"Estimated view along Cervantes"},{id:"D2",label:"Pintor Dalí south",photo:"IMG_2269",x:-194.62,z:82.22,yaw:153.53,pitch:-8,fov:62,time:"midday",note:"From Cervantes toward Eva, estimated along the aisle"},{id:"D2R",label:"Pintor Dalí north",photo:"IMG_2270",x:-174.072065,z:123.487328,yaw:333.53,pitch:-9,fov:62,time:"midday",note:"From the Eva turn back toward Cervantes"},{id:"D2E",label:"Eva turn",photo:"IMG_2552",x:-171.9,z:123.35,yaw:59,pitch:-16,fov:62,time:"midday",note:"Looking into Eva past the last bay, estimated"},...W3,{id:"E1",label:"Alberto approach",photo:"IMG_2449",...Uc(89,0),yaw:59.2,pitch:-22,fov:62,time:"midday",note:"Reverse approach down Cervantes, estimated"},{id:"E1R",label:"Alberto steps",photo:"IMG_2448",...Uc(97,0),yaw:239.2,pitch:-20,fov:62,time:"midday",note:"Two steps beside the tiled ramp, estimated"},{id:"E1S",label:"Cervantes seat",photo:"IMG_3203",...Uc(122,.48),yaw:259,pitch:-21,fov:62,time:"midday",note:"Private brick steps at the seat pillar, estimated"},{id:"MP1",label:"West planter steps",photo:"IMG_2331",x:-137,z:88.24,yaw:249,pitch:-17,fov:62,time:"midday",note:"Side flight and upper bank, estimated from the fork"},{id:"MP1R",label:"West planter return",photo:"IMG_2331",x:-142.29,z:90.88,yaw:70,pitch:-19,fov:62,time:"midday",note:"Reverse check looking down towards the middle pool"},{id:"MP2",label:"South gate gardens",photo:"IMG_2334",x:N3,z:V3,yaw:148.56,pitch:-12,fov:62,y:1.62,time:"midday",note:"Estimated sightline along the three planted borders"},{id:"MP2R",label:"Garden lane return",photo:"IMG_2334",x:B3,z:$3,yaw:329,pitch:-11,fov:62,y:1.62,time:"midday",note:"Reverse check from the provisional Silvia approach"},{id:"NP1",label:"North patios",photo:"IMG_2205",x:-173.77,y:1.62,z:14.33,yaw:350,pitch:4,fov:62,ev:.3,note:"From the pool apron towards the pollard and the three private patios"},{id:"NP2",label:"West terrace",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:343,pitch:6,fov:62,ev:.3,note:"From the return circuit towards the striped shade and raised garden"},{id:"NP3",label:"Patio alley",photo:"IMG_2204",x:-173.77,y:1.62,z:14.33,yaw:316,pitch:5,fov:62,ev:.3,note:"Left from the pollard towards the parasol and alley mouth"},{id:"NP4",label:"West garden stair",photo:"IMG_2204",x:-182.98,y:1.62,z:21.72,yaw:302,pitch:-2,fov:62,ev:.3,note:"The tiled private stair from the public apron"},{id:"NP5",label:"Elena front garden",photo:"IMG_3167",x:-174.6,y:1.62,z:25.8,yaw:133,pitch:5,fov:48,ev:.3,note:"From the pool path towards the raised private terrace beside Calle Elena"},{id:"NP6",label:"Elena patio steps",photo:"IMG_3170",x:-162.35,y:1.62,z:22.56,yaw:170,pitch:-8,fov:55,ev:.3,note:"Looking back to the arched gate, curved bed and flight beside the yucca"},{id:"NP7",label:"Gateway flowers",photo:"IMG_3169",x:-165.09,y:1.62,z:18.7,yaw:165,pitch:-4,fov:60,ev:.3,note:"From the fork towards the yucca, low border and arched entrance to Calle Elena"}];function U3(t){if(!t)return null;const o=t.toUpperCase();return nl.find(e=>e.id===o)??null}const Rn={performance:{label:"Performance",maxPixels:975e3,rayScale:.333,steps:25,reflectionScale:.35,msaa:4,shadowSize:2048,gtao:"off",ssr:"off",foliageDensity:.5,giStep:2},balanced:{label:"Balanced",maxPixels:37e5,rayScale:.43,steps:48,reflectionScale:.45,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:.8,giStep:1},high:{label:"Native",maxPixels:1/0,rayScale:.5,steps:64,reflectionScale:.56,msaa:4,shadowSize:4096,gtao:"half",ssr:"half",foliageDensity:1,giStep:1},ultra:{label:"Ultra",maxPixels:1/0,rayScale:.66,steps:96,reflectionScale:.85,msaa:4,shadowSize:4096,gtao:"full",ssr:"full",foliageDensity:1,giStep:1}},lr={grain:.019,halo:.032,fringe:0,distort:.103},$l={exposure:0,bodycam:1,motion:1,sharpness:.95,quality:"balanced",time:"golden",bounce:!0,shafts:!0,reflections:!0,ao:!0,flashlight:!1,sound:!0,grain:!0,tone:"filmic"};function O3(){const t=new URLSearchParams(location.search),o=t.get("q"),e=t.get("t"),n=r=>{const s=t.get(r);return s?Number(s):null};return{cam:t.get("cam"),hud:t.get("hud")!=="0",quality:o&&o in Rn?o:null,time:e==="golden"||e==="afternoon"||e==="midday"?e:null,autostart:t.get("autostart")==="1"||t.has("cam"),w:n("w"),h:n("h"),debug:t.get("debug")}}const u1=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches;function hr(){const t=new Ad(new Uint16Array(4),1,1,1);return t.format=Ji,t.type=uc,t.needsUpdate=!0,t}const p0={uTime:{value:0},uSunDir:{value:new at(0,1,0)},uSunColor:{value:new ue(1,1,1)},uSunIntensity:{value:5},uSkyHorizon:{value:new ue(.8,.6,.4)},uSkyZenith:{value:new ue(.1,.2,.4)},uSkyMid:{value:new ue(.6,.7,.8)},uSkyGain:{value:2.2},uExpTex:{value:null},uSkyGlow:{value:new ue(1,.5,.2)},uSkyGround:{value:new ue(.2,.15,.1)},uBounce:{value:1},uProbeA:{value:hr()},uProbeB:{value:hr()},uProbeC:{value:hr()},uProbeD:{value:hr()},uProbeOrigin:{value:new at(0,0,0)},uProbeSize:{value:new at(1,1,1)},uProbeOn:{value:0},uPcss:{value:new ds(100,.02,.0092,14)},uWind:{value:1},uFlash:{value:0},uCoverA:{value:[0,1,2,3].map(()=>new ds(0,0,1,0))},uCoverB:{value:[0,1,2,3].map(()=>new ds(0,0,-100,1))},uGroundBounce:{value:new ue(.25,.14,.08)},uSkyWarm:{value:0}},al=new uo;al.setAttribute("position",new P0([-1,-1,0,3,-1,0,-1,3,0],3));al.setAttribute("uv",new P0([0,0,2,0,0,2],2));const H3="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",K1=`
vec3 octDec(vec2 e){ vec3 n = vec3(e, 1.0 - abs(e.x) - abs(e.y)); if (n.z < 0.0) { n.xy = (1.0 - abs(n.yx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.y >= 0.0 ? 1.0 : -1.0); } return normalize(n); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Y3=new Id(-1,1,1,-1,0,1),J2=new Qi,rl=new l0(al,void 0);rl.frustumCulled=!1;J2.add(rl);function Bs(t,o,e={}){return new tl({vertexShader:H3,fragmentShader:t,uniforms:o,defines:e,depthTest:!1,depthWrite:!1,toneMapped:!1})}function $s(t,o,e){rl.material=o,t.setRenderTarget(e),t.render(J2,Y3)}function en(t,o,e={}){return new R2(Math.max(1,Math.floor(t)),Math.max(1,Math.floor(o)),{type:uc,format:Ji,minFilter:N1,magFilter:N1,depthBuffer:!1,generateMipmaps:!1,...e})}const X3=`
uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProjInv; uniform mat4 uProj; uniform vec2 uRes; uniform float uRadius; uniform float uFrame;
varying vec2 vUv;
${K1}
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
}`,Z3=`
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
}`;class K3{constructor(o,e){Se(this,"rt");Se(this,"tmp");Se(this,"gtao");Se(this,"blur");Se(this,"frame",0);this.rt=en(o,e,{type:zi}),this.tmp=en(o,e,{type:zi}),this.gtao=Bs(X3,{tDepth:{value:null},tG:{value:null},uProjInv:{value:new H0},uProj:{value:new H0},uRes:{value:new L0(o,e)},uRadius:{value:1.1},uFrame:{value:0}}),this.blur=Bs(Z3,{tAO:{value:null},tDepth:{value:null},uTexel:{value:new L0(1/o,1/e)},uProjInv:{value:new H0}})}resize(o,e){this.rt.setSize(o,e),this.tmp.setSize(o,e),this.gtao.uniforms.uRes.value.set(o,e),this.blur.uniforms.uTexel.value.set(1/o,1/e)}render(o,e,n,r){const s=this.gtao.uniforms;s.tDepth.value=n,s.tG.value=r,s.uProjInv.value.copy(e.projectionMatrixInverse),s.uProj.value.copy(e.projectionMatrix),s.uFrame.value=this.frame++%16,$s(o,this.gtao,this.tmp);const a=this.blur.uniforms;a.tAO.value=this.tmp.texture,a.tDepth.value=n,a.uProjInv.value.copy(e.projectionMatrixInverse),$s(o,this.blur,this.rt)}dispose(){this.rt.dispose(),this.tmp.dispose()}}const J3=`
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
}`,Q3=`
uniform sampler2D tLow; uniform sampler2D tHigh; uniform vec2 uTexel; uniform float uMix;
varying vec2 vUv;
void main(){
  vec3 s = vec3(0.0);
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, 1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 1)).rgb;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, 0)).rgb * 2.0; s += texture2D(tLow, vUv).rgb * 4.0; s += texture2D(tLow, vUv + uTexel * vec2(1, 0)).rgb * 2.0;
  s += texture2D(tLow, vUv + uTexel * vec2(-1, -1)).rgb; s += texture2D(tLow, vUv + uTexel * vec2(0, -1)).rgb * 2.0; s += texture2D(tLow, vUv + uTexel * vec2(1, -1)).rgb;
  s /= 16.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s * uMix, 1.0);
}`;class t5{constructor(o,e){Se(this,"down",[]);Se(this,"up",[]);Se(this,"downMat");Se(this,"upMat");Se(this,"levels",5);this.downMat=Bs(J3,{tSrc:{value:null},uTexel:{value:new L0},uClamp:{value:40}}),this.upMat=Bs(Q3,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new L0},uMix:{value:.9}}),this.build(o,e)}build(o,e){for(const n of[...this.down,...this.up])n.dispose();this.down=[],this.up=[];for(let n=0;n<this.levels;n++){const r=Math.pow(2,n+1);this.down.push(en(o/r,e/r)),this.up.push(en(o/r,e/r))}}resize(o,e){this.build(o,e)}get output(){return this.up[0].texture}render(o,e,n,r){let s=e,a=n,h=r;for(let m=0;m<this.levels;m++)this.downMat.uniforms.tSrc.value=s,this.downMat.uniforms.uTexel.value.set(1/a,1/h),$s(o,this.downMat,this.down[m]),s=this.down[m].texture,a=this.down[m].width,h=this.down[m].height;let i=this.down[this.levels-1].texture,p=this.down[this.levels-1].width,u=this.down[this.levels-1].height;for(let m=this.levels-1;m>=0;m--)this.upMat.uniforms.tLow.value=i,this.upMat.uniforms.tHigh.value=this.down[m].texture,this.upMat.uniforms.uTexel.value.set(1/p,1/u),this.upMat.uniforms.uMix.value=m===this.levels-1?0:.85,$s(o,this.upMat,this.up[m]),i=this.up[m].texture,p=this.up[m].width,u=this.up[m].height}dispose(){for(const o of[...this.down,...this.up])o.dispose()}}const e5=`
#include <packing>
uniform sampler2D tDepth; uniform vec2 uShaftRes; uniform float uNear; uniform float uFar;
uniform sampler2D tColor; uniform sampler2D tG; uniform sampler2D tAO; uniform sampler2D tShaft; uniform sampler2D tSSR;
uniform float uAO; uniform float uShaft; uniform float uSSR;
uniform mat4 uClipToCourt; uniform bool uLocalDaylight;
uniform vec4 uHazeCol; uniform vec2 uGRes;
varying vec2 vUv;
${K1}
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
}`,o5=`
uniform sampler2D tHdr; uniform sampler2D tBloom; uniform sampler2D tExp; uniform sampler2D tG;
uniform vec2 uRes; uniform float uEV; uniform float uCourt; uniform float uBodycam; uniform float uSharp; uniform float uGrain; uniform float uTime;
uniform float uTone; uniform float uBloomAmt; uniform float uHalo; uniform float uFringe; uniform float uDistort; uniform float uAutoExp;
uniform vec3 uSunUV; uniform vec3 uSunCol; uniform float uFlare; uniform float uWarm; uniform vec3 uGlare;
varying vec2 vUv;
${K1}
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
}`,s5=`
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
}`;class n5{constructor(o,e){Se(this,"merged");Se(this,"ldr");Se(this,"fxaa");Se(this,"merge");Se(this,"comp");this.merged=en(o,e,{generateMipmaps:!0,minFilter:Gd}),this.ldr=en(o,e,{type:zi}),this.fxaa=Bs(s5,{tSrc:{value:null},uRes:{value:new L0(o,e)}}),this.merge=Bs(e5,{tColor:{value:null},tG:{value:null},tAO:{value:null},tShaft:{value:null},tSSR:{value:null},tDepth:{value:null},uLocalDaylight:{value:!1},uClipToCourt:{value:new H0},uShaftRes:{value:new L0(1,1)},uNear:{value:.05},uFar:{value:400},uAO:{value:1},uShaft:{value:1},uSSR:{value:1},uHazeCol:{value:new ds(0,0,0,0)},uGRes:{value:new L0(o,e)}}),this.comp=Bs(o5,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},tG:{value:null},uRes:{value:new L0(o,e)},uEV:{value:0},uCourt:{value:0},uBodycam:{value:1},uSharp:{value:.95},uGrain:{value:lr.grain},uTime:{value:0},uTone:{value:0},uBloomAmt:{value:.04},uHalo:{value:lr.halo},uFringe:{value:lr.fringe},uDistort:{value:lr.distort},uAutoExp:{value:1},uSunUV:{value:new at},uSunCol:{value:new ue},uFlare:{value:1},uGlare:{value:new at},uWarm:p0.uSkyWarm})}resize(o,e){this.merged.setSize(o,e),this.ldr.setSize(o,e),this.comp.uniforms.uRes.value.set(o,e),this.fxaa.uniforms.uRes.value.set(o,e),this.merge.uniforms.uGRes.value.set(o,e)}setHaze(o,e,n,r){this.merge.uniforms.uHazeCol.value.set(o,e,n,r)}mergeInputs(o,e,n,r,s,a,h,i,p,u=!1){const m=this.merge.uniforms;m.tDepth.value=h??null,m.uLocalDaylight.value=!!(u&&h&&(i!=null&&i.isPerspectiveCamera)&&!(i instanceof _d)&&!o.xr.isPresenting),i&&m.uLocalDaylight.value&&m.uClipToCourt.value.makeTranslation(151.8,0,-58.4).multiply(i.matrixWorld).multiply(i.projectionMatrixInverse),i&&(m.uNear.value=i.near,m.uFar.value=i.far),p&&m.uShaftRes.value.copy(p),m.tColor.value=e,m.tG.value=n,m.tAO.value=r,m.tShaft.value=s,m.tSSR.value=a,m.uAO.value=r?1:0,m.uShaft.value=s?1:0,m.uSSR.value=a?1:0,$s(o,this.merge,this.merged)}finish(o,e,n,r,s){const a=this.comp.uniforms;a.uSunUV.value.copy(s.sunUV),a.uSunCol.value.copy(s.sunCol),a.uFlare.value=s.flare,s.glare?a.uGlare.value.copy(s.glare):a.uGlare.value.set(0,0,0),a.tHdr.value=e,a.tBloom.value=n,a.tExp.value=r,a.tG.value=s.gbuf,a.uCourt.value=s.court&&e===this.merged.texture&&this.merge.uniforms.uLocalDaylight.value?1:0,a.uEV.value=s.ev,a.uBodycam.value=s.bodycam,a.uSharp.value=s.sharp,a.uGrain.value=s.grain,a.uTime.value=s.time,a.uTone.value=s.tone,a.uAutoExp.value=s.auto?1:0,$s(o,this.comp,this.ldr),this.fxaa.uniforms.tSrc.value=this.ldr.texture,$s(o,this.fxaa,null)}dispose(){this.merged.dispose(),this.ldr.dispose()}}const a5=`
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
}`;class r5{constructor(){Se(this,"a",en(1,1));Se(this,"b",en(1,1));Se(this,"mat");Se(this,"first",1);this.mat=Bs(a5,{tColor:{value:null},tG:{value:null},tPrev:{value:null},uDt:{value:.016},uFirst:{value:1},uKey:{value:.12},uSize:{value:new L0(1,1)}})}get texture(){return this.a.texture}render(o,e,n,r,s,a){const h=this.mat.uniforms;h.tColor.value=e,h.tG.value=a,h.tPrev.value=this.a.texture,h.uDt.value=Math.min(s,.1),h.uFirst.value=this.first,h.uSize.value.set(n,r),this.first=0,$s(o,this.mat,this.b);const i=this.a;this.a=this.b,this.b=i}reset(){this.first=1}dispose(){this.a.dispose(),this.b.dispose()}}const ao={segments:24,rectangles:8,mats:4,air:4};function s1(t,o,e){if(o>e)throw new RangeError(`Pilot ${t}: ${o} entries exceed capacity ${e}`)}function Ia(t){return{value:Array.from({length:t},()=>new ds(0,0,0,0))}}function dr(t,o){const e=new Map;for(const n of t){if(!n.id||e.has(n.id))throw Error(`Invalid or duplicate ${o} ID: ${n.id}`);e.set(n.id,n)}return e}function c5(t){const o=dr(t,"section"),e=new Map;let n=0,r=0,s=0;for(const w of o.values()){e.set(w.id,dr(w.lanes,w.id+" lane")),dr(w.rectangles,w.id+" rectangle"),dr(w.mats,w.id+" mat");for(const b of w.lanes){if(b.pts.length<2)throw Error(`Empty lane ${w.id}/${b.id}`);n+=b.pts.length-1}r+=w.rectangles.length,s+=w.mats.length}s1("lane segments",n,ao.segments),s1("rectangles",r,ao.rectangles),s1("mats",s,ao.mats);const a=Ia(ao.segments),h=Ia(ao.segments),i=Ia(ao.rectangles),p=Ia(ao.rectangles),u=Ia(ao.rectangles),m=Ia(ao.mats),l={value:new ds(0,0,0,0)};let c=0,d=0,v=0;for(const w of o.values()){const b=e.get(w.id);for(const M of[...b.keys()].sort()){const S=b.get(M);let k=0;for(let z=1;z<S.pts.length;z++){const[g,x]=S.pts[z-1],[P,A]=S.pts[z],E=Math.hypot(P-g,A-x);if(!(E>0&&Number.isFinite(E)&&S.hw>0))throw Error(`Invalid segment ${w.id}/${M}/${z-1}`);a.value[c].set(g,x,P,A),h.value[c++].set(S.hw,S.front,k,S.kind),k+=E}}for(const M of w.rectangles)i.value[d].set(M.f.ox,M.f.oz,M.f.ax,M.f.az),p.value[d].set(M.a0,M.a1,M.c0,M.c1),u.value[d++].set(M.kind,M.y,0,0);for(const M of w.mats)m.value[v].set(M.x,M.z,M.along,M.angle),l.value.setComponent(v++,M.across)}function f(w,b,M){var k,z;const S=(z=(k=e.get(w))==null?void 0:k.get(b))==null?void 0:z.pts;if(!(S!=null&&S[M])||!S[M+1])throw Error(`Missing paving axis ${w}/${b}/${M}`);return{value:new ds(...S[M],...S[M+1])}}return{segment:f,uniforms:{uLaneA:a,uLaneB:h,uRectA:i,uRectB:p,uRectC:u,uMatA:m,uMatAcross:l}}}const i5=`
#include <packing>
uniform sampler2D tDepth; uniform sampler2D tShadow; uniform mat4 uInvViewProj; uniform mat4 uShadowMat; uniform vec3 uCam;
uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uFrame; uniform float uGain; uniform float uBias; uniform float uHaze;
uniform vec4 uAirA[${ao.air}]; uniform vec4 uAirB[${ao.air}]; uniform float uTime; uniform float uNear; uniform float uFar;
varying vec2 vUv;
${K1}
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
}`;class l5{constructor(o,e,n,r){Se(this,"rt");Se(this,"mat");Se(this,"frame",0);Se(this,"invVP",new H0);s1("shaft air boxes",r.length,ao.air),this.rt=en(o,e);const s=Array.from({length:ao.air},()=>new ds),a=Array.from({length:ao.air},()=>new ds);r.forEach((h,i)=>{s[i].set(h.cx,h.cz,h.halfLen,h.halfWidth),a[i].set(h.ax,h.az,h.density,h.height)}),this.mat=Bs(i5,{tDepth:{value:null},tShadow:{value:null},uInvViewProj:{value:this.invVP},uShadowMat:{value:new H0},uCam:{value:new at},uSunDir:{value:new at},uSunColor:{value:new ue},uFrame:{value:0},uGain:{value:1},uBias:{value:3e-4},uHaze:{value:15e-5},uTime:{value:0},uNear:{value:.05},uFar:{value:400},uAirA:{value:s},uAirB:{value:a}},{STEPS:String(n)})}setSteps(o){this.mat.defines.STEPS=String(o),this.mat.needsUpdate=!0}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s,a){const h=r.shadow.map;if(!h)return!1;const i=this.mat.uniforms;return this.invVP.copy(e.projectionMatrix).multiply(e.matrixWorldInverse).invert(),i.tDepth.value=n,i.tShadow.value=h.texture,i.uShadowMat.value.copy(r.shadow.matrix),i.uCam.value.copy(e.position),i.uSunDir.value.copy(r.position).sub(r.target.position).normalize(),i.uSunColor.value.copy(s),i.uFrame.value=this.frame++%32,i.uTime.value=performance.now()/1e3,i.uNear.value=e.near,i.uFar.value=e.far,i.uGain.value=a,i.uBias.value=Math.abs(r.shadow.bias)*1.5+2e-4,$s(o,this.mat,this.rt),!0}dispose(){this.rt.dispose()}}const h5=`
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tG; uniform mat4 uProj; uniform mat4 uProjInv; uniform float uFrame;
varying vec2 vUv;
${K1}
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
}`;class d5{constructor(o,e,n){Se(this,"rt");Se(this,"mat");Se(this,"frame",0);this.rt=en(o,e),this.mat=Bs(h5,{tColor:{value:null},tDepth:{value:null},tG:{value:null},uProj:{value:new H0},uProjInv:{value:new H0},uFrame:{value:0}},{SSR_STEPS:String(n)})}resize(o,e){this.rt.setSize(o,e)}render(o,e,n,r,s){const a=this.mat.uniforms;a.tColor.value=n,a.tDepth.value=r,a.tG.value=s,a.uProj.value.copy(e.projectionMatrix),a.uProjInv.value.copy(e.projectionMatrixInverse),a.uFrame.value=this.frame++%16,$s(o,this.mat,this.rt)}dispose(){this.rt.dispose()}}const f5=`
uniform sampler2D tSrc; uniform float uMode; uniform float uScale;
varying vec2 vUv;
void main(){
  vec4 c = texture2D(tSrc, vUv);
  if (uMode > 0.5 && uMode < 1.5) c = vec4(vec3(pow(c.r, 0.45)), 1.0);
  if (uMode > 1.5) c = vec4(c.rgb * uScale, 1.0);
  gl_FragColor = vec4(c.rgb, 1.0);
}`;class p5{constructor(o,e){Se(this,"renderer");Se(this,"sceneRT");Se(this,"width",2);Se(this,"height",2);Se(this,"preset",Rn.balanced);Se(this,"caps");Se(this,"ao",null);Se(this,"shafts",null);Se(this,"ssr",null);Se(this,"bloom");Se(this,"exposure",new r5);Se(this,"comp");Se(this,"debugMat",Bs(f5,{tSrc:{value:null},uMode:{value:0},uScale:{value:1}}));Se(this,"airs",[]);Se(this,"sun",null);Se(this,"sunColor",new ue(1,1,1));Se(this,"shaftGain",1);Se(this,"flare",1);Se(this,"glareWorld",null);Se(this,"glareAmt",0);Se(this,"glareV",new at);Se(this,"hazeDensity",.03);Se(this,"hazeScale",1.1);Se(this,"preRender",[]);Se(this,"debug",null);Se(this,"fixedExposure",null);Se(this,"viewEV",0);Se(this,"sunUV",new at);Se(this,"sunTmp",new at);Se(this,"camera",null);Se(this,"shaftResV",new L0(1,1));this.settings=e;const n=new Ed({canvas:o,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1,preserveDrawingBuffer:!1});this.renderer=n,n.toneMapping=Td,n.outputColorSpace=jd,n.shadowMap.enabled=!0,n.shadowMap.type=qd,n.shadowMap.autoUpdate=!1,n.autoClear=!0,n.setClearColor(0,1);const r=n.getContext(),s=typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext;this.caps={webgl2:s,halfFloat:!!r.getExtension("EXT_color_buffer_half_float")||!!r.getExtension("EXT_color_buffer_float"),msaa:0,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}setMergeHaze(){const o=p0.uSkyWarm.value,e=this.hazeScale;this.comp.setHaze(this.sunColor.r*e,this.sunColor.g*e*.8,this.sunColor.b*e*.5,o>0?this.hazeDensity*o:0)}courtEnabled(o){return o.time==="midday"&&o.tone==="filmic"&&this.fixedExposure===null}setQuality(o){this.preset=o,this.build()}fit(o,e,n,r=1){let s=o*n,a=e*n;const h=this.preset.maxPixels,i=Math.min(1,Math.sqrt(h/(s*a)))*r;s=Math.max(2,Math.round(s*i)),a=Math.max(2,Math.round(a*i)),!(s===this.width&&a===this.height&&this.sceneRT)&&(this.width=s,this.height=a,this.renderer.setPixelRatio(1),this.renderer.setSize(s,a,!1),this.build())}build(){var p,u,m,l;const o=this.width,e=this.height,n=this.preset,r=Math.min(n.msaa,this.caps.maxSamples);this.caps.msaa=r,(p=this.sceneRT)==null||p.dispose();const s=new Dd(o,e);s.type=Wd,this.sceneRT=new R2(o,e,{type:uc,format:Ji,count:2,samples:r,minFilter:N1,magFilter:N1,depthBuffer:!0,depthTexture:s,generateMipmaps:!1}),this.sceneRT.textures[0].name="hdr",this.sceneRT.textures[1].name="gbuf";const a=c=>[Math.max(2,Math.round(o*c)),Math.max(2,Math.round(e*c))];if((u=this.ao)==null||u.dispose(),this.ao=null,n.gtao!=="off"){const[c,d]=a(n.gtao==="half"?.5:1);this.ao=new K3(c,d)}(m=this.shafts)==null||m.dispose();const[h,i]=a(n.rayScale);if(this.shafts=new l5(h,i,n.steps,this.airs),(l=this.ssr)==null||l.dispose(),this.ssr=null,n.ssr!=="off"){const[c,d]=a(n.ssr==="half"?.5:1);this.ssr=new d5(c,d,n.ssr==="full"?40:28)}this.bloom?this.bloom.resize(o,e):this.bloom=new t5(o,e),this.comp?this.comp.resize(o,e):this.comp=new n5(o,e),this.exposure.reset()}shaftRes(){return this.shafts&&this.shaftResV.set(this.shafts.rt.width,this.shafts.rt.height),this.shaftResV}setAirBoxes(o){this.airs=o,this.sceneRT&&this.build()}render(o,e,n){const r=this.renderer,s=this.settings();for(const l of this.preRender)l(r,o,e);this.camera=e,p0.uExpTex.value=this.exposure.texture,r.setRenderTarget(this.sceneRT),r.setClearColor(0,1),r.clear(!0,!0,!0),r.render(o,e);const a=this.sceneRT.depthTexture,h=this.sceneRT.textures[0],i=this.sceneRT.textures[1];let p=null;this.ao&&s.ao&&(this.ao.render(r,e,a,i),p=this.ao.rt.texture);let u=null;this.shafts&&s.shafts&&this.sun&&this.shafts.render(r,e,a,this.sun,this.sunColor,this.shaftGain)&&(u=this.shafts.rt.texture);let m=null;this.ssr&&s.reflections&&(this.ssr.render(r,e,h,a,i),m=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(r,h,i,p,u,m,a,e,this.shaftRes(),this.courtEnabled(s)),this.finishFrom(this.comp.merged.texture,n,s),r.setRenderTarget(null)}finishFrom(o,e,n){const r=this.renderer;if(this.bloom.render(r,o,this.width,this.height),this.exposure.render(r,this.comp.merged.texture,this.width,this.height,e.dt,this.sceneRT.textures[1]),this.debug){const s=this.debugMat.uniforms;let a=o;s.uMode.value=0,this.debug==="ao"&&this.ao?(a=this.ao.rt.texture,s.uMode.value=0):this.debug==="shafts"&&this.shafts?(a=this.shafts.rt.texture,s.uMode.value=2,s.uScale.value=1):this.debug==="g"?(a=this.sceneRT.textures[1],s.uMode.value=2,s.uScale.value=1):this.debug==="depth"?(a=this.sceneRT.depthTexture,s.uMode.value=1):this.debug==="ssr"&&this.ssr?(a=this.ssr.rt.texture,s.uMode.value=2):this.debug==="bloom"?(a=this.bloom.output,s.uMode.value=2,s.uScale.value=1):this.debug==="hdr"&&(a=this.sceneRT.textures[0],s.uMode.value=2,s.uScale.value=.3),s.tSrc.value=a,$s(r,this.debugMat,null);return}if(this.sunUV.set(0,0,0),this.sun&&this.camera){const s=this.sunTmp.copy(this.sun.position).sub(this.sun.target.position).normalize(),a=s.clone().multiplyScalar(300).add(this.camera.position).project(this.camera);new at(0,0,-1).applyQuaternion(this.camera.quaternion).dot(s)>0&&Math.abs(a.x)<.98&&Math.abs(a.y)<.98&&this.sunUV.set(a.x*.5+.5,a.y*.5+.5,1)}if(this.glareV.set(0,0,0),this.glareWorld&&this.glareAmt>0&&this.camera){const s=this.glareWorld.clone().project(this.camera),a=this.glareWorld.clone().sub(this.camera.position),h=new at(0,0,-1).applyQuaternion(this.camera.quaternion);a.dot(h)>0&&Math.abs(s.x)<.95&&Math.abs(s.y)<.95&&this.glareV.set(s.x*.5+.5,s.y*.5+.5,this.glareAmt)}this.comp.finish(r,o,this.bloom.output,this.exposure.texture,{court:this.courtEnabled(n),glare:this.glareV,gbuf:this.sceneRT.textures[1],sunUV:this.sunUV,sunCol:this.sunColor,flare:this.flare,ev:n.exposure+this.viewEV,bodycam:n.bodycam,sharp:n.sharpness,grain:n.grain?.019:0,time:e.time,tone:n.tone==="neutral"?0:1,auto:this.fixedExposure===null})}get mergedTexture(){return this.comp.merged.texture}renderHDR(o,e){const n=this.renderer,r=this.settings();for(const m of this.preRender)m(n,o,e);n.setRenderTarget(this.sceneRT),n.setClearColor(0,1),n.clear(!0,!0,!0),n.render(o,e);const s=this.sceneRT.depthTexture,a=this.sceneRT.textures[0],h=this.sceneRT.textures[1];let i=null;this.ao&&r.ao&&(this.ao.render(n,e,s,h),i=this.ao.rt.texture);let p=null;this.shafts&&r.shafts&&this.sun&&this.shafts.render(n,e,s,this.sun,this.sunColor,this.shaftGain)&&(p=this.shafts.rt.texture);let u=null;return this.ssr&&r.reflections&&(this.ssr.render(n,e,a,s,h),u=this.ssr.rt.texture),this.setMergeHaze(),this.comp.mergeInputs(n,a,h,i,p,u,s,e,this.shaftRes(),this.courtEnabled(r)),this.comp.merged.texture}}const Ys=Math.PI/180;function u5(t,o,e){const r=t.getTime()/864e5+24405875e-1-2451545,s=(280.46+.9856474*r)%360,a=(357.528+.9856003*r)%360*Ys,h=(s+1.915*Math.sin(a)+.02*Math.sin(2*a))*Ys,i=(23.439-4e-7*r)*Ys,p=Math.asin(Math.sin(i)*Math.sin(h)),u=Math.atan2(Math.cos(i)*Math.sin(h),Math.cos(h)),l=((280.46061837+360.98564736629*r)%360+e)*Ys-u,c=o*Ys,d=Math.sin(c)*Math.sin(p)+Math.cos(c)*Math.cos(p)*Math.cos(l),v=Math.asin(d),f=Math.atan2(Math.sin(l),Math.cos(l)*Math.sin(c)-Math.tan(p)*Math.cos(c))+Math.PI;return{elevation:v/Ys,azimuth:(f/Ys%360+360)%360}}function m5(t){const o=t.elevation*Ys,e=t.azimuth*Ys;return[Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o)]}function g5(t){const o=Math.max(t,1.5),e=1/(Math.sin(o*Ys)+.15*Math.pow(o+3.885,-1.253)),r=[.115,.17,.27].map(a=>Math.exp(-a*e)),s=Math.max(...r);return[r[0]/s,r[1]/s,r[2]/s]}const v5={golden:{when:"2026-10-10T17:10:00Z",label:"Golden hour",horizon:[1,.6,.3],mid:[.36,.66,1],zenith:[.05,.3,.92],glow:[1,.52,.2],ground:[.22,.15,.11],sunPower:8.5,el:7.5,az:241},afternoon:{when:"2026-09-20T15:30:00Z",label:"Late afternoon",horizon:[.98,.84,.66],mid:[.6,.74,.95],zenith:[.2,.42,.95],glow:[1,.72,.4],ground:[.3,.24,.18],sunPower:9.5},midday:{when:"2026-10-10T11:00:00Z",label:"Photo light (midday)",horizon:[.72,.84,.98],mid:[.5,.68,.98],zenith:[.2,.4,.88],glow:[1,.92,.78],ground:[.34,.3,.25],sunPower:11}},Ha={el:NaN,az:NaN},Nn={el:NaN,az:NaN};function Ul(t){const o=v5[t],e=u5(new Date(o.when),C3,F3);o.el!==void 0&&o.az!==void 0&&(e.elevation=o.el,e.azimuth=o.az),t==="golden"&&Number.isFinite(Nn.el)&&Number.isFinite(Nn.az)&&(e.elevation=Nn.el,e.azimuth=Nn.az),Number.isFinite(Ha.el)&&(e.elevation=Ha.el),Number.isFinite(Ha.az)&&(e.azimuth=Ha.az);const n=m5(e),r=new at(n[0],n[1],n[2]).normalize(),s=g5(t==="golden"?Math.min(e.elevation,p0.uSkyWarm.value>0?5.5:8.5):e.elevation),a=new ue(s[0],s[1],s[2]);return p0.uSunDir.value.copy(r),p0.uSunColor.value.copy(a),p0.uSunIntensity.value=o.sunPower*(.55+.45*Math.min(1,Math.sin(e.elevation*Math.PI/180)*3)),p0.uSkyHorizon.value.setRGB(...o.horizon),p0.uSkyMid.value.setRGB(...o.mid),p0.uSkyZenith.value.setRGB(...o.zenith),p0.uSkyGlow.value.setRGB(...o.glow),p0.uSkyGround.value.setRGB(...o.ground),{preset:t,sun:e,dir:r,colour:a}}const w5=`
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
}`,x5=`
varying vec3 vDir;
void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * vec4(p.xyz, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,Ol=`
layout(location = 1) out highp vec4 gNormal;
varying vec3 vDir;
uniform vec3 uSunColor; uniform float uDisc; uniform float uSkyGain;
#ifdef MRT
uniform sampler2D uExpTex;
#endif
${w5}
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
}`;function Hl(t,o){const e={};t?e.MRT="1":e.ENVCOOL="1",o&&(e.DISC="1",e.MOUNTAINS="1");const n=t?Ol:Ol.replace("layout(location = 1) out highp vec4 gNormal;","");return new tl({vertexShader:x5,fragmentShader:n,defines:e,uniforms:{uSunDir:p0.uSunDir,uSunColor:p0.uSunColor,uSkyHorizon:p0.uSkyHorizon,uSkyMid:p0.uSkyMid,uSkyGain:t?p0.uSkyGain:{value:1},uExpTex:p0.uExpTex,uSkyZenith:p0.uSkyZenith,uSkyGlow:p0.uSkyGlow,uSkyGround:p0.uSkyGround,uSkyWarm:p0.uSkyWarm,uDisc:{value:60}},side:Fd,depthWrite:!1,depthTest:!1,toneMapped:!1})}class b5{constructor(o){Se(this,"dome");Se(this,"cubeRT");Se(this,"cubeCam");Se(this,"capScene",new Qi);Se(this,"pmrem");Se(this,"envRT",null);this.renderer=o;const e=new zs(1,3);this.dome=new l0(e,Hl(!0,!0)),this.dome.renderOrder=-1e3,this.dome.frustumCulled=!1;const n=new l0(e,Hl(!1,!1));n.frustumCulled=!1,this.capScene.add(n),this.cubeRT=new Ld(128,{type:uc,generateMipmaps:!1}),this.cubeCam=new Rd(.1,10,this.cubeRT),this.pmrem=new Cd(o)}refreshEnvironment(o){this.cubeCam.update(this.renderer,this.capScene);const e=this.pmrem.fromCubemap(this.cubeRT.texture);this.envRT&&this.envRT.dispose(),this.envRT=e,o.environment=e.texture}follow(o){this.dome.position.copy(o.position),this.dome.scale.setScalar(100)}}class Ke{constructor(){Se(this,"pos",[]);Se(this,"nor",[]);Se(this,"uv",[]);Se(this,"idx",[]);Se(this,"seeds",[]);Se(this,"seed",0);Se(this,"extra",{});Se(this,"extraSize",{})}get vertexCount(){return this.pos.length/3}addAttr(o,e){this.extra[o]||(this.extra[o]=new Array(this.vertexCount*e).fill(0),this.extraSize[o]=e)}vertex(o,e,n,r,s){const a=this.vertexCount;this.pos.push(o[0],o[1],o[2]),this.nor.push(e[0],e[1],e[2]),this.uv.push(n,r),this.seeds.push(this.seed);for(const h of Object.keys(this.extra)){const i=this.extraSize[h],p=s&&s[h]?s[h]:new Array(i).fill(0);for(let u=0;u<i;u++)this.extra[h].push(p[u])}return a}tri(o,e,n){this.idx.push(o,e,n)}quad(o,e,n,r,s=0,a=0,h){const i=a1(o,e,r),p=Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2]),u=Math.hypot(r[0]-o[0],r[1]-o[1],r[2]-o[2]),m=this.vertex(o,i,s,a,h),l=this.vertex(e,i,s+p,a,h),c=this.vertex(n,i,s+p,a+u,h),d=this.vertex(r,i,s,a+u,h);this.tri(m,l,c),this.tri(m,c,d)}quadUV(o,e,n,r,s,a,h,i){const p=a1(o,e,r),u=this.vertex(o,p,s[0],s[1]),m=this.vertex(e,p,a[0],a[1]),l=this.vertex(n,p,h[0],h[1]),c=this.vertex(r,p,i[0],i[1]);this.tri(u,m,l),this.tri(u,l,c)}box(o,e,n,r,s,a){this.quad([o,e,a],[r,e,a],[r,s,a],[o,s,a],o,e),this.quad([r,e,n],[o,e,n],[o,s,n],[r,s,n],-r,e),this.quad([r,e,a],[r,e,n],[r,s,n],[r,s,a],a,e),this.quad([o,e,n],[o,e,a],[o,s,a],[o,s,n],-n,e),this.quad([o,s,a],[r,s,a],[r,s,n],[o,s,n],o,-a),this.quad([o,e,n],[r,e,n],[r,e,a],[o,e,a],o,n)}obox(o,e,n,r,s,a,h,i){const p=-r,u=n,m=s/2,l=a/2,c=(M,S)=>[o+n*M+p*S,e+r*M+u*S],d=c(-m,-l),v=c(m,-l),f=c(m,l),w=c(-m,l),b=(M,S)=>this.quad([M[0],h,M[1]],[S[0],h,S[1]],[S[0],i,S[1]],[M[0],i,M[1]],0,h);b(v,d),b(f,v),b(w,f),b(d,w),this.quad([d[0],i,d[1]],[w[0],i,w[1]],[f[0],i,f[1]],[v[0],i,v[1]],0,0)}horizontal(o,e,n=!0,r,s=[]){const a=[...o];for(const l of s)a.push(...l);const h=o.map(l=>new L0(l[0],l[1])),i=s.map(l=>l.map(c=>new L0(c[0],c[1]))),p=Kn.triangulateShape(h,i),u=n?[0,1,0]:[0,-1,0],m=this.vertexCount;for(const l of a){const c=r?r(l[0],l[1]):[l[0],l[1]];this.vertex([l[0],e,l[1]],u,c[0],c[1])}for(const l of p){const c=a[l[0]],d=a[l[1]],v=a[l[2]];(d[0]-c[0])*(v[1]-c[1])-(d[1]-c[1])*(v[0]-c[0])<0===n?this.tri(m+l[0],m+l[1],m+l[2]):this.tri(m+l[0],m+l[2],m+l[1])}}merge(o){const e=this.vertexCount;this.pos.push(...o.pos),this.nor.push(...o.nor),this.uv.push(...o.uv),this.seeds.push(...o.seeds);for(const n of o.idx)this.idx.push(n+e)}build(){const o=new uo;o.setAttribute("position",new P0(this.pos,3)),o.setAttribute("normal",new P0(this.nor,3)),o.setAttribute("uv",new P0(this.uv,2)),o.setAttribute("aSeed",new P0(this.seeds,1));for(const e of Object.keys(this.extra))o.setAttribute(e,new P0(this.extra[e],this.extraSize[e]));return o.setIndex(this.vertexCount>65535?new C2(this.idx,1):new F2(this.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}}function a1(t,o,e){const n=o[0]-t[0],r=o[1]-t[1],s=o[2]-t[2],a=e[0]-t[0],h=e[1]-t[1],i=e[2]-t[2];let p=r*i-s*h,u=s*a-n*i,m=n*h-r*a;const l=Math.hypot(p,u,m)||1;return p/=l,u/=l,m/=l,[p,u,m]}const y5=`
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
`,M5=`
varying vec3 vPWorld;
varying vec3 vPNormal;
varying vec2 vPUv;
varying float vPSway;
varying float vPSeed;
attribute float aSeed;
uniform float uTime;
uniform float uWind;
`;function cl(t,o=!1){const e=o?"np-awning-white":t?"np-awning-blue-stripes":"np-awning-grey",n=mo.awnings.find(c=>c.id===e),r=X1.terraces.find(c=>c.id===(t?"north-pool-west-terrace":"north-pool-north-patios")).rise,[s,a]=t?[...n.wall].reverse():n.wall,h=a[0]-s[0],i=a[1]-s[1],p=Math.hypot(h,i),u=r+n.height+n.drop,m=t||o?n.depth:Math.min(1.85,n.depth),l=u-n.drop*m/n.depth;return{start:`vec2(${s.map(pe).join(",")})`,along:`vec2(${pe(h/p)},${pe(i/p)})`,width:pe(p),top:pe(u),reach:pe(m),lip:pe(l)}}const _a=cl(!0),Ga=cl(!1),Xs=cl(!1,!0),k5=`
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
  vec2 start = west ? ${_a.start} : (porch ? ${Xs.start} : ${Ga.start});
  vec2 along = west ? ${_a.along} : (porch ? ${Xs.along} : ${Ga.along});
  vec2 front = vec2(-along.y,along.x);
  vec2 delta = wp.xz-start;
  float x = dot(delta,along), width = west ? ${_a.width} : (porch ? ${Xs.width} : ${Ga.width});
  float offset = dot(delta,front);
  // Include the raised blue jambs. Clip the sheet to the forward
  // hemisphere of the receiver. Keep the neighbouring returns clear.
  // The dining head and sill stand 118 and 135 mm off the grey wall.
  // Include their painted lips only across the screen and its 80 mm ends.
  bool dining = abs(x-.5*width) <= .30*width+.081;
  float limit = porch ? .18 : west ? .23 : (dining ? .140 : .015);
  if(offset<-.015 || offset>limit || dot(wn.xz,front)<.999) return 0.;
  float top = west ? ${_a.top} : (porch ? ${Xs.top} : ${Ga.top});
  float lip = west ? ${_a.lip} : (porch ? ${Xs.lip} : ${Ga.lip});
  float reach = west ? ${_a.reach} : (porch ? ${Xs.reach} : ${Ga.reach});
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
`,z5=`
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
      vec2 axis = ${Xs.along};
      vec2 front = vec2(-axis.y,axis.x);
      vec2 delta = vPWorld.xz-${Xs.start};
      float depth = dot(delta,front);
      float along = dot(delta,axis);
      float porch = smoothstep(-1.12,-.92,along)*(1.-smoothstep(${Xs.width},${Xs.width}+.10,along))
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
`;function Be(t){const o={color:16777215,roughness:1,metalness:0,...t.params??{}},e=t.physical?new Nd({...o,clearcoat:1}):new Vd(o);return e.shadowSide=jo,e.onBeforeCompile=n=>{if(n.uniforms.uTime=p0.uTime,n.uniforms.uWind=p0.uWind,n.uniforms.uSunDir=p0.uSunDir,n.uniforms.uSunColor=p0.uSunColor,n.uniforms.uBounce=p0.uBounce,n.uniforms.uProbeOn=p0.uProbeOn,n.uniforms.uProbeA=p0.uProbeA,n.uniforms.uProbeB=p0.uProbeB,n.uniforms.uProbeC=p0.uProbeC,n.uniforms.uProbeD=p0.uProbeD,n.uniforms.uProbeOrigin=p0.uProbeOrigin,n.uniforms.uProbeSize=p0.uProbeSize,n.uniforms.uPcss=p0.uPcss,n.uniforms.uFlash=p0.uFlash,n.uniforms.uCoverA=p0.uCoverA,n.uniforms.uCoverB=p0.uCoverB,n.uniforms.uGroundBounce=p0.uGroundBounce,n.uniforms.uSkyWarm=p0.uSkyWarm,t.uniforms)for(const u of Object.keys(t.uniforms))n.uniforms[u]=t.uniforms[u];n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${M5}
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
          }`));const r=t.key==="stucco"||t.key==="stuccoWarm",s=r||t.key==="painted"||t.key==="timberDark"?k5:"";let a=n.fragmentShader;a=a.replace("#include <common>",`#include <common>
${y5}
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
`:"")+z5;a=a.replace("#include <lights_fragment_maps>",h?`#define ${h}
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
       gNormal = vec4(octEnc(normal), material.roughness${t.translucency||t.key==="foliagecore"?" + 2.0":""}, ${t.transparent?"0.0":"g_sunVis"});`),n.fragmentShader=a},e.customProgramCacheKey=()=>t.key,e}function Xt(t){let o=t>>>0;return()=>{o=o+1831565813>>>0;let e=o;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function fn(t){let o=2166136261;for(let e=0;e<t.length;e++)o^=t.charCodeAt(e),o=Math.imul(o,16777619);return o>>>0}function y(t,o,e){return o+(e-o)*t()}function h0(t,o,e){const[n,r]=k0(t,o);return new at(n,e,r)}const F0=t=>[t.x,t.y,t.z];function Zt(t,o,e,n,r=n,s=6){const a=e.clone().sub(o).normalize(),h=a.clone().cross(Math.abs(a.y)>.9?new at(1,0,0):new at(0,1,0)).normalize(),i=a.clone().cross(h),p=u=>h.clone().multiplyScalar(Math.cos(u*2*Math.PI/s)).addScaledVector(i,Math.sin(u*2*Math.PI/s));for(let u=0;u<s;u++){const m=p(u),l=p(u+1);if(s>=6&&n>=.01)for(const[c,d,v]of[[o,n,-1],[e,r,1]]){const f=F0(a.clone().multiplyScalar(v)),w=t.vertex(F0(c),f,0,0),b=M=>t.vertex(F0(c.clone().addScaledVector(M,d)),f,M.dot(h)*d,M.dot(i)*d);t.tri(w,b(v>0?m:l),b(v>0?l:m))}t.quad(F0(o.clone().addScaledVector(m,n)),F0(o.clone().addScaledVector(l,n)),F0(e.clone().addScaledVector(l,r)),F0(e.clone().addScaledVector(m,r)))}}const Pn=(t,o,e)=>new at(o*Math.cos(t),e,o*Math.sin(t));function yc(t,o,e,n){function r(i,p,u){e(i,p,.005,.0015,3);const m=t()*.5;for(let l=0;l<11;l++){const c=l*2.4+p.x*.9,d=l%2===0||o>=.75,v=.06+t()*.085,f=.023+t()*.025,w=.035+t()*.086,b=.045+t()*.075,M=m+.18*t();d&&n(i.clone().lerp(p,l/10),c,v,f,w,b,M)}if(u&&t()<.34)for(let l=0;l<6;l++)n(p,l*1.047,.044,.03,.055+t()*.029,.025,u)}function s(i,p,u,m,l=0){for(let c=0;c<8;c++){const d=c*2.4+p,v=i.clone().add(Pn(d,m*.58,u*(.34+t()*.31)));e(i,v,.017,.006,5);for(let f=0;f<5;f++){const w=d+f*.91-1.82,b=v.clone().add(Pn(w,m*(.34+t()*.45),u*(.08+t()*.35)));r(v,b,l)}}}function a(i,p,u,m){e(i,p,.026,.017),e(p,u,.018,.009);for(let l=0;l<8;l++){const c=u.clone().lerp(p,t()**2),d=c.clone().add(Pn(2.4*l,.19+t()*.24,t()*.45-.12));e(c,d,.009,.004,4);for(let v=0;v<4;v++)r(d,d.clone().add(Pn(v*1.57,.12+t()*.15,t()*.43-.22)),m)}}function h(i,p,u){e(i,p,.133,.085,9);for(const m of u)e(p,m,.078,.051,9);for(let m=0;m<13;m++){const l=u[m%u.length],c=l.clone().add(Pn(m*2.4,.23+t()*.23,.04+t()*.2)),d=c.clone().add(Pn(m*2.4+.38,.39+t()*.64,.11+t()*.84));e(l,c,.042,.03),e(c,d,.03,.013);for(let v=0;v<12;v++){const f=d.clone().add(Pn(v*2.4,.52,t()*.83-.31));e(d,f,.014,.004,4);for(let w=0;w<6;w++)r(f,f.clone().add(Pn(w,.28,t()*.55-.26)),0)}}}return{climber:a,shrub:s,tree:h}}const Yl=new at(0,1,0),fr=(t,o,e)=>new at(o*Math.cos(t),e,o*Math.sin(t));function S5(t,o){const e=new Ao;e.name="W1-planting";let n=Xt(3090);const r=new Ke,s=new Ke,a=new Ke;function h(w){const[b,M]=fs(w.x,w.z);if(b<10.1){if(b<=8.5)return w;const z=b-8.5-.3*Math.tanh((b-8.5)/.3);return new at(w.x-Ns.ax*z,w.y,w.z-Ns.az*z)}const S=-M-1.55;if(S<=0)return w;const k=S-.3*Math.tanh(S/.3);return new at(w.x+Ns.cx*k,w.y,w.z+Ns.cz*k)}function i(w,b,M,S,k,z,g,x=2){const P=fr(b+Math.PI/2,1,0),A=fr(b,M,k);r.seed=g;const E=P.clone().multiplyScalar(8e-4);let j=[w.clone().sub(E),w,w.clone().add(E)];for(let I=1;I<=x;I++){const _=I/x,G=w.clone().addScaledVector(A,_).addScaledVector(Yl,-z*_*_),T=S*(.035+.965*Math.sin(_*Math.PI)**.64),R=G.clone().addScaledVector(Yl,-.24*T),q=[R.clone().addScaledVector(P,-T),G,R.clone().addScaledVector(P,T)];for(let W=0;W<2;W++)r.quadUV(F0(h(j[W])),F0(h(q[W])),F0(h(q[W+1])),F0(h(j[W+1])),[W/2,(I-1)/x],[W/2,_],[(W+1)/2,_],[(W+1)/2,(I-1)/x]);j=q}}const{climber:p,shrub:u,tree:m}=yc(()=>n(),o,(w,b,M,S,k)=>{if(Zt(s,h(w),h(b),Math.max(M,.007),Math.max(S,.0035),k),k===5&&w.y<.69)for(let z=1;z<=6;z++)i(w.clone().lerp(b,z/7),z*2.4+b.z,.118,.052,.095,.064,.29)},(w,b,M,S,k,z,g)=>{const x=g>.7?.93:w.y>1.55?1.57:1.17;i(w,b,M*x,S*x,k,z*x,g)});for(let w=11.82;w<25.6;w+=.245+n()*.1)u(h0(w,-1.31,.678),w,.59+.19*n(),.22);n=Xt(4094428816);for(const[w,b,M]of[[11.96,1.72,.91],[13.3,1.44,.91],[15.5,1.49,.91],[17.7,1.82,.91],[20.7,1.64,.91],[22.43,1.67,.91],[25,1.6,.78]]){const S=h0(w,-1.76,.67);for(let k=-2;k<=2;k++){const z=S.clone().lerp(h0(w+k*.38,-1.68,.69+b),.62),g=h0(w+k*.43,-1.73+n()*.14,.67+b+n()*.37);p(S,z,g,M)}}n=Xt(3092);for(let w=-3;w<=3;w++)p(h0(28.25,-1.76,.68),h0(28.25+w*.18,-1.8,1.46),h0(28.25+w*.41,-1.69,1.87+.17*n()),.91);n=Xt(3685289768);for(const w of[19.13,23.93,24.33]){const b=h0(w,-1.4,1.43+n()*.35);Zt(s,h0(w+.09,-1.39,.67),b,.038,.023);for(let M=0;M<23;M++)i(b,M*2.4,.3+n()*.25,.078,.26+n()*.48,.14+M*.04,.735,8)}n=Xt(687629809);const l=h0(7.5,-2.03,2.36);Zt(a,h0(7.26,-1.85,1.37),l,.165,.121,9);for(let w=0;w<17;w++){const b=w*2.4,M=l.clone().add(fr(b,.48,.71-w*.056));Zt(s,l,M,.026,.015);for(let S=-8;S<=8;S++)i(M,b+S*.123,.69-.003*S*S,.047,.75-w*.044,.25+n()*.31,.33+n()*.29,4)}n=Xt(2770714907);for(let w=6.57;w<8.82;w+=.31)u(h0(w,-1.3,1.38),w,.19,.24,.81);n=Xt(724199201);const c=h0(11.84,-1.65,1.31);Zt(a,h0(11.82,-1.54,.684),h(c),.14,.109,9);for(let w=0;w<19;w++){const b=w*2.4,M=.63+.15*n(),S=.95-.032*w;let k=c;for(let z=1;z<=20;z++){const g=z/20,x=c.clone().add(fr(b,M*g,S*g-.38*g*g));if(Zt(s,h(k),h(x),.009,.007,3),z>=3)for(const P of[-1,1])i(x,b+P*1.12,.176*Math.sin(g*2.99),.011,.088,.045,.24);k=x}}n=Xt(1164211280);for(const w of[11.68,12.18,12.7,13.27,13.82,15.8,16.48,22.81,24.26])u(h0(w,-1.53,.68),w,(w<14?1.51:.91)+.39*n(),.35,w<13?.81:.91);n=Xt(3090);for(const w of[12.03,12.57,13.07,13.62,14.07])u(h0(w,-1.43,.68),w,1.39+n()*.38,.29);n=Xt(1925033327);const d=h0(13.43,2.26,2.57);m(h0(13.75,2.33,0),d,[h0(13.04,2.37,3.15),h0(13.79,2.13,2.96),h0(13.39,1.76,3.34)]);const v=Be({key:"W1-garden",translucency:!0,surface:`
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
}`});v.side=jo;const f=new l0(r.build(),v);f.name="W1-garden",f.castShadow=f.receiveShadow=!0,e.add(f);for(const[w,b,M]of[["W1-bark",s,t.bark],["W1-palmBark",a,t.palmBark]]){const S=new l0(b.build(),M);S.name=w,S.castShadow=S.receiveShadow=!0,e.add(S)}return e.userData.dispose=()=>{e.removeFromParent();for(const w of e.children)w instanceof l0&&w.geometry.dispose();v.dispose()},e}const Kr=r0(k0(0,0),[22.77,45.73]),pa=(t,o=0)=>pt(Kr,t,-o);function Dn(t,o){const[e,n]=me(Kr,t,o);return[e,-n]}const Wn=t=>.85-.04*xo((t-2)/42,0,1),zn=[1.35,2.8],r1=zn[0]-.38,Jr=t=>{const o=xo((1.56-t)/.56,0,1);return zn[0]-(zn[0]-r1)*o*o},Q2=(t,o)=>W0(t)-.39*xo((o-1)/4.3,0,1);function P5(t,o){const[e,n]=Dn(t,o);if(!(e<-2||e>53||n<-2.4||n>10.5)){if(e>44){const[r,s]=bc(t,o);if(r>=Jr(s)&&r<=zn[1]&&s>=1&&s<=5.3)return Q2(r,s);if(r<=0&&Math.abs(s)<=1)return Wn(e)}if(n<=1.85||fs(t,o)[0]<=2&&e<2)return Wn(e)}}function A5(t,o){const[e,n]=Dn(t,o);if(e<-1.45||e>53||n<-1.83||n>10.5)return!1;if(e<47.75&&n<1.72)return!0;if(e<2){const[a,h]=fs(t,o);return a<2.35&&Math.abs(h)<.77}if(e<44)return!1;const[r,s]=bc(t,o);return r<=.05&&Math.abs(s)<.76||r>Jr(s)+.2&&r<zn[1]-.2&&s>.65&&s<5.05}const bn=[{id:"6165501UF1366N_part1",floors:1,ring:[[-195.13,16.11],[-195.63,15.28],[-192.01,13.19],[-191.57,14.07],[-191.19,14.76],[-193.54,16.05],[-194.78,16.74]],holes:[],passage:null},{id:"6165501UF1366N_part2",floors:2,ring:[[-201.87,39.91],[-201.94,39.79],[-206.47,32.16],[-206.35,32.09],[-206.48,31.87],[-206.18,31.7],[-202.36,29.43],[-198.69,27.24],[-194.93,25],[-194.84,25.17],[-194.47,24.95],[-189.97,32.55],[-189.88,32.67]],holes:[],passage:null},{id:"6165501UF1366N_part3",floors:2,ring:[[-220.13,19.54],[-221.62,16.99],[-220.98,16.62],[-219.88,15.97],[-213.63,11.98],[-211.9,14.84],[-218.11,18.93],[-219.35,19.67],[-219.86,19.98]],holes:[],passage:"North row alley, Dalí end"},{id:"6165501UF1366N_part4",floors:2,ring:[[-220.98,16.62],[-223.53,12.31],[-223.37,12.22],[-223.47,12.05],[-223.26,11.96],[-225.54,8.06],[-221.69,5.8],[-218.08,3.67],[-217.93,3.58],[-217.48,4.41],[-213.98,2.35],[-214.48,1.5],[-214.26,1.38],[-210.45,-.87],[-206.56,-3.16],[-206.11,-2.38],[-202.74,-4.45],[-203.28,-5.34],[-199.45,-7.56],[-199.3,-7.33],[-195.33,-9.57],[-193.34,-6.02],[-193.14,-6.1],[-192.91,-6.24],[-191.26,-3.47],[-190.8,-2.71],[-190.38,-2.01],[-197.58,2.35],[-198.38,2.83],[-199.01,1.77],[-202.24,3.74],[-201.59,4.8],[-207.84,8.58],[-209.46,9.57],[-210.14,8.41],[-213.32,10.38],[-212.69,11.41],[-213.63,11.98],[-219.88,15.97]],holes:[],passage:null},{id:"6165501UF1366N_part5",floors:2,ring:[[-198.73,18.24],[-198.83,18.08],[-202.75,20.43],[-203.01,20.59],[-203.4,19.85],[-206.82,21.88],[-206.32,22.6],[-206.35,22.62],[-207.53,23.31],[-210.14,24.86],[-210.42,25.02],[-210.5,24.91],[-214.22,27.11],[-216.39,23.65],[-216.89,23.94],[-219.35,19.67],[-218.11,18.93],[-211.9,14.84],[-211.18,14.4],[-210.61,15.35],[-207.73,13.65],[-207.25,13.36],[-207.75,12.49],[-207.95,12.16],[-207.76,12.04],[-200.08,7.46],[-199.45,8.53],[-196.22,6.63],[-196.61,5.95],[-188.52,1.11],[-186,5.34],[-186.48,5.63],[-185.74,6.88],[-184.28,9.32],[-187.71,11.38],[-187.62,11.53],[-187.5,11.75],[-189.03,12.63],[-191.57,14.07],[-192.01,13.19],[-195.63,15.28],[-195.13,16.11]],holes:[],passage:null},{id:"6165501UF1366N_part6",floors:2,ring:[[-188.52,1.11],[-195.76,5.43],[-195.96,5.09],[-197.58,2.35],[-190.38,-2.01]],holes:[],passage:"North row alley"},{id:"6264401UF1366S_part2",floors:1,ring:[[-119.99,118.82],[-121.03,119.51],[-122.55,116.73],[-121.64,116.21]],holes:[],passage:null},{id:"6264401UF1366S_part3",floors:2,ring:[[-159.87,139.03],[-162.45,134.66],[-162.14,134.5],[-164.29,130.77],[-160.61,128.69],[-160.76,128.43],[-160.69,128.39],[-157.02,126.14],[-156.85,126.02],[-156.5,126.7],[-152.83,124.5],[-153.13,123.98],[-152.95,123.86],[-149.32,121.69],[-152.18,117.07],[-144.51,112.45],[-146.42,109.2],[-139,104.67],[-136.57,108.71],[-144.11,113.15],[-141.75,117.2],[-137.75,114.73],[-137.46,115.33],[-134.19,113.33],[-134.55,112.67],[-130.71,110.57],[-130.81,110.36],[-126.84,108.03],[-124.52,112.05],[-124.17,111.86],[-121.64,116.21],[-122.55,116.73],[-121.03,119.51],[-119.99,118.82],[-117.45,123.3],[-117.78,123.49],[-115.38,127.35],[-119.22,129.77],[-119.31,129.58],[-123.01,131.81],[-123.14,131.89],[-123.56,131.19],[-126.93,133.2],[-126.49,133.91],[-126.74,134.07],[-130.58,136.36],[-134.29,138.57],[-138.26,140.95],[-141.84,143.09],[-141.93,143.14],[-142.37,142.42],[-145.8,144.47],[-145.3,145.32],[-145.75,145.59],[-149.14,147.62],[-149.39,147.77],[-149.48,147.36],[-153.18,149.62],[-155.33,145.99],[-155.61,146.19],[-158.24,141.78],[-157.23,141.25],[-158.94,138.52]],holes:[[[-131.45,125.65],[-130.92,126.63],[-127.27,124.44],[-127.79,123.57],[-127.01,123.25],[-128.68,120.3],[-129.45,120.73],[-129.93,119.79],[-133.55,121.96],[-132.97,123.01],[-136.95,125.37],[-138.54,122.53],[-146.27,127.16],[-144.53,129.88],[-148.45,132.25],[-149.03,131.18],[-152.57,133.27],[-152.05,134.3],[-152.81,134.67],[-151.15,137.6],[-150.26,137.12],[-149.8,137.96],[-146.32,135.87],[-146.88,134.87]]],passage:null},{id:"6264501UF1366S_part1",floors:2,ring:[[-112.4,125.86],[-124.08,106.29],[-116.64,101.87],[-117.32,100.67],[-115.53,99.62],[-113.21,98.27],[-112.53,99.32],[-105.42,95.06],[-106.08,93.9],[-101.92,91.38],[-101.24,92.53],[-97.85,90.4],[-93.95,87.95],[-88.71,96.87],[-87.45,99.02],[-87.15,99.53],[-82.3,107.7],[-86.19,110.11],[-89.54,112.18],[-88.93,113.23],[-89.16,113.37],[-92.89,115.58],[-93.07,115.69],[-93.61,114.64],[-97.21,116.77],[-100.93,118.97],[-100.3,120.07],[-100.43,120.14],[-104.22,122.38],[-104.43,122.5],[-104.94,121.4],[-108.65,123.62]],holes:[[[-96.71,101.13],[-99.62,102.92],[-99.35,103.36],[-108.04,108.61],[-108.28,108.12],[-111.38,109.98],[-109.74,112.78],[-106.69,110.99],[-107,110.46],[-98.22,105.16],[-97.87,105.71],[-95,103.95]]],passage:null},{id:"6264501UF1366S_part2",floors:2,ring:[[-107.55,91.45],[-108.69,92.14],[-109.47,90.86],[-109.83,91.09],[-111.1,89.06],[-110.6,88.75],[-111.28,87.65],[-111.69,87.91],[-112.91,86],[-112.56,85.77],[-113.25,84.44],[-103.14,78.37],[-102.43,79.57],[-102.03,79.33],[-100.84,81.38],[-101.3,81.65],[-100.99,82.18],[-100.62,82.84],[-100.12,82.56],[-98.98,84.59],[-99.3,84.77],[-98.59,86.02],[-99.88,86.81]],holes:[],passage:null},{id:"6265201UF1366N_part1",floors:1,ring:[[-172.64,36.25],[-173.11,35.51],[-169.89,33.43],[-169.4,34.22],[-169,34.82],[-168.79,35.13],[-172.04,37.22]],holes:[],passage:null},{id:"6265201UF1366N_part2",floors:2,ring:[[-192.99,63.15],[-194.53,60.39],[-193.6,59.81],[-187.27,56.03],[-185.6,58.87],[-191.9,62.63]],holes:[],passage:"Calle Elena, Dalí end"},{id:"6265201UF1366N_part3",floors:2,ring:[[-194.53,60.39],[-197.18,56.09],[-196.83,55.92],[-199.13,52.23],[-195.25,49.93],[-195.38,49.75],[-191.69,47.49],[-191.55,47.41],[-191.15,48.15],[-187.81,46.15],[-188.23,45.4],[-187.94,45.24],[-184.13,43.08],[-187.07,38.36],[-183.22,36.04],[-179.41,33.73],[-177.6,36.7],[-176.51,38.49],[-176.45,38.58],[-172.64,36.25],[-172.04,37.22],[-168.79,35.13],[-169,34.82],[-169.4,34.22],[-169.17,34.08],[-165.46,31.77],[-161.63,29.31],[-159.26,33.27],[-156.58,37.52],[-156.53,37.61],[-157.33,38.12],[-163.54,41.78],[-164.47,42.33],[-165.14,41.21],[-168.39,43.17],[-167.68,44.37],[-171.68,46.73],[-173.32,43.94],[-180.93,48.45],[-179.25,51.31],[-183.18,53.63],[-183.81,52.55],[-187.15,54.55],[-186.53,55.6],[-187.27,56.03],[-193.6,59.81]],holes:[],passage:null},{id:"6265201UF1366N_part4",floors:2,ring:[[-187.93,71.05],[-190.1,67.33],[-190.39,67.52],[-192.99,63.15],[-191.9,62.63],[-185.6,58.87],[-184.94,58.22],[-184.36,59.2],[-181.02,57.26],[-181.61,56.23],[-166.13,47.06],[-165.6,47.98],[-162.3,46.08],[-162.9,45.02],[-161.97,44.48],[-155.58,40.95],[-154.75,40.43],[-152.13,44.6],[-152.47,44.73],[-150.01,48.72],[-153.82,50.96],[-154.09,51.12],[-154.24,50.96],[-157.84,53.13],[-158.36,52.25],[-161.82,54.33],[-161.15,55.18],[-161.31,55.28],[-165.14,57.54],[-165.23,57.59],[-165.4,57.33],[-169.02,59.62],[-172.79,62],[-176.63,64.42],[-176.7,64.46],[-177.18,63.79],[-180.64,65.86],[-180.04,66.68],[-180.26,66.81],[-184.01,69.08],[-184.31,68.73]],holes:[],passage:null},{id:"6265201UF1366N_part5",floors:2,ring:[[-154.75,40.43],[-155.58,40.95],[-161.97,44.48],[-163.54,41.78],[-157.33,38.12],[-156.53,37.61],[-155.79,37.17],[-154.06,40]],holes:[],passage:"Calle Elena covered walkway"},{id:"6265201UF1366N_part6",floors:1,ring:[[-198.92,43.75],[-200.45,41.13],[-192.72,36.51],[-190.4,40.51],[-194.37,42.94],[-198.06,45.2]],holes:[],passage:null},{id:"6265401UF1366N_part1",floors:2,ring:[[-149.83,1.57],[-145.45,8.78],[-148.26,10.52],[-152.6,3.41],[-152.42,3.3]],holes:[],passage:"Walk-through from Isabel de Oyarzábal"},{id:"6265401UF1366N_part2",floors:2,ring:[[-129.62,41.86],[-130.19,40.92],[-134.08,34.22],[-131.27,32.56],[-127.46,39.35],[-126.97,40.16],[-126.58,40.93],[-129.28,42.44]],holes:[],passage:"Walk-through from Cervantes"},{id:"6265401UF1366N_part3",floors:2,ring:[[-155.95,26.52],[-151.46,23.88],[-151.61,23.59],[-153.87,19.79],[-154.74,20.31],[-156.79,16.88],[-156.05,16.44],[-160.67,8.75],[-160.33,8.53],[-156.64,6.31],[-156.86,5.97],[-152.6,3.41],[-148.26,10.52],[-147.74,11.38],[-148.62,11.92],[-148.87,12.01],[-146.88,15.38],[-146.85,15.43],[-145.6,14.67],[-143.29,18.53],[-145.97,20.14],[-141.37,27.89],[-138.75,26.26],[-136.42,30.22],[-137.44,30.77],[-135.57,34.24],[-134.47,33.56],[-134.08,34.22],[-130.19,40.92],[-129.62,41.86],[-134.03,44.46],[-134.28,44.04],[-137.87,46.22],[-140.03,42.67],[-140.39,42.89],[-142.91,38.77],[-141.97,38.22],[-143.96,34.8],[-144.59,35.22],[-147.05,31.37],[-151.55,34.27]],holes:[],passage:null},{id:"6265401UF1366N_part4",floors:2,ring:[[-126.97,40.16],[-127.46,39.35],[-131.27,32.56],[-131.68,31.87],[-130.78,31.34],[-132.73,28],[-133.78,28.62],[-143.05,13.03],[-141.98,12.41],[-143.91,9.16],[-144.87,9.74],[-145.45,8.78],[-149.83,1.57],[-148.06,.58],[-145.41,-.9],[-145.25,-.59],[-141.35,-2.94],[-139.3,.39],[-139.11,.69],[-138.97,.93],[-139.14,1.03],[-137,4.56],[-136.78,4.91],[-137.43,5.32],[-135.52,8.38],[-134.92,8.01],[-134.59,8.58],[-132.52,12.12],[-132.49,12.16],[-132.68,12.27],[-130.4,16.05],[-128.19,19.72],[-128.06,19.92],[-127.88,19.82],[-125.73,23.56],[-125.6,23.78],[-126.22,24.18],[-124.17,27.53],[-123.4,27.04],[-123.34,27.14],[-121.19,30.83],[-121.03,31.1],[-121.24,31.21],[-119.1,34.92],[-122.76,37.05],[-122.57,37.42],[-122.51,37.58]],holes:[],passage:null},{id:"6265501UF1366N_part2",floors:2,ring:[[-132.97,-5.39],[-136.36,-11.13],[-132.7,-13.42],[-134.36,-16.34],[-131.54,-17.88],[-133.19,-20.59],[-140.3,-32.27],[-142.01,-35.19],[-144.84,-33.38],[-146.63,-36.27],[-148.32,-39.21],[-144.18,-41.67],[-142.29,-42.74],[-138.9,-37.11],[-137.37,-38.05],[-133.86,-32.24],[-133.92,-32.2],[-132.35,-29.27],[-132.73,-29.06],[-131.04,-26.14],[-130.5,-26.45],[-127.05,-20.56],[-128.34,-19.74],[-129.68,-18.96],[-126.38,-13.15],[-126.98,-12.78],[-125.37,-9.89]],holes:[],passage:null},{id:"6265601UF1366N_part1",floors:2,ring:[[-145.09,70],[-147.61,65.7],[-147.27,65.52],[-149.7,61.55],[-145.77,59.2],[-145.67,59.35],[-142.18,57.24],[-141.95,57.1],[-141.76,57.55],[-138.13,55.46],[-138.48,54.88],[-138.42,54.85],[-134.68,52.65],[-134.61,52.81],[-130.74,50.47],[-126.97,48.19],[-127.04,48.07],[-123.18,45.76],[-123.07,45.7],[-122.65,46.47],[-122.54,46.4],[-119.28,44.44],[-119.83,43.5],[-119.62,43.38],[-115.88,41.28],[-115.74,41.2],[-115.62,41.36],[-114.83,40.86],[-115.15,40.37],[-113.29,39.26],[-113.1,39.76],[-111.98,39.14],[-109.84,42.91],[-109.49,42.67],[-106.94,47.03],[-107.8,47.54],[-106.22,50.3],[-105.31,49.72],[-102.73,54.14],[-103.01,54.29],[-100.85,57.98],[-101.83,58.54],[-101.51,59.12],[-103.46,60.19],[-103.79,59.65],[-104.53,60.1],[-104.34,60.4],[-104.47,60.47],[-108.29,62.7],[-108.35,62.74],[-108.74,61.91],[-112.26,63.95],[-111.74,64.76],[-112,64.92],[-115.74,67.12],[-113.21,71.25],[-112.95,71.66],[-113.42,71.94],[-113.18,72.36],[-115.25,73.56],[-115.48,73.18],[-118.11,74.79],[-117.91,75.14],[-119.97,76.32],[-120.14,76.02],[-120.6,76.29],[-123.35,71.79],[-127.16,74.08],[-130.65,76.13],[-134.32,78.26],[-134.17,78.5],[-138.19,80.85],[-140.57,76.91],[-140.88,77.08],[-143.41,72.68],[-142.5,72.17],[-144.11,69.4]],holes:[[[-122.73,63.91],[-121.33,63.04],[-121.51,62.74],[-119.68,61.56],[-119.44,61.94],[-118.99,61.66],[-120.65,58.91],[-116.79,56.54],[-116.23,57.47],[-112.75,55.36],[-113.28,54.48],[-112.55,54.04],[-114.16,51.32],[-114.9,51.77],[-115.5,50.77],[-118.86,52.83],[-118.22,53.87],[-133.69,63.23],[-134.43,62.02],[-138,64.32],[-137.43,65.21],[-138.15,65.67],[-136.37,68.51],[-135.63,68.04],[-135.03,68.99],[-131.55,66.81],[-132.1,65.91],[-128.25,63.47],[-126.51,66.24],[-125.95,65.89],[-126.17,65.53],[-124.36,64.38],[-124.13,64.76]]],passage:null},{id:"6265801UF1366N_part1",floors:0,ring:[[-155.42,75.07],[-155.85,75.36],[-157.9,72],[-157.34,71.66],[-156.57,71.21],[-154.62,74.59]],holes:[],passage:null},{id:"6265801UF1366N_part2",floors:1,ring:[[-174.44,86.39],[-175.2,86.86],[-177.27,83.4],[-176.6,83],[-175.59,82.38],[-173.56,85.85]],holes:[],passage:null},{id:"6265801UF1366N_part3",floors:1,ring:[[-162.99,105.49],[-163.85,106.02],[-165.93,102.49],[-165.15,102.08],[-164.33,101.64],[-162.32,105.07]],holes:[],passage:null},{id:"6265801UF1366N_part4",floors:1,ring:[[-170.31,68.49],[-169.68,69.4],[-172.48,71.07],[-172.97,70.18]],holes:[],passage:null},{id:"6265801UF1366N_part5",floors:2,ring:[[-158.63,113.26],[-160.91,109.26],[-160.7,109.13],[-160.74,109.06],[-162.8,105.8],[-162.99,105.49],[-162.32,105.07],[-164.33,101.64],[-165.15,102.08],[-165.28,101.86],[-165.96,100.7],[-167.38,98.31],[-169.75,94.32],[-172,90.51],[-174.35,86.56],[-174.44,86.39],[-173.56,85.85],[-175.59,82.38],[-176.6,83],[-176.7,82.83],[-178.83,79.26],[-178.91,79.11],[-178.53,78.95],[-180.81,75.29],[-177.11,73.1],[-177.34,72.8],[-172.97,70.18],[-172.48,71.07],[-169.68,69.4],[-170.31,68.49],[-165.96,65.93],[-165.77,66.31],[-162.15,64.15],[-159.99,67.85],[-159.69,67.67],[-157.54,71.32],[-157.34,71.66],[-157.9,72],[-155.85,75.36],[-155.42,75.07],[-155.22,75.41],[-153.1,79.02],[-148.99,76.56],[-148.47,76.23],[-146.2,80.04],[-143.9,83.92],[-148.43,86.72],[-146.12,90.6],[-146.7,90.97],[-144.69,94.37],[-144.14,94],[-141.9,97.81],[-141.74,97.69],[-140.28,100.15],[-139.37,101.67],[-143.4,104.02],[-143.21,104.28],[-147.49,106.94],[-150.18,108.52],[-154.55,111.13],[-154.68,110.9]],holes:[[[-153.46,100.43],[-151.86,99.56],[-152.25,98.85],[-151.31,98.32],[-153.25,94.86],[-154.4,95.52],[-156.7,91.48],[-154.02,89.94],[-158.51,82.11],[-161.21,83.81],[-163.61,79.97],[-162.45,79.24],[-164.56,75.84],[-165.51,76.43],[-166.08,75.51],[-168.87,77.26],[-168.4,78.01],[-169.32,78.57],[-167.18,82.08],[-166.24,81.51],[-156.96,97.01],[-157.94,97.59],[-156.27,100.49],[-155.9,101.12],[-154.97,100.58],[-154.67,101.1]]],passage:null},{id:"6266601UF1366N_part2",floors:2,ring:[[-189.36,-3.46],[-191.51,-6.98],[-191.16,-7.2],[-190.91,-7.34],[-190.93,-7.38],[-193.38,-11.25],[-189.39,-13.6],[-185.85,-15.68],[-185.54,-15.87],[-184.95,-14.86],[-181.6,-16.83],[-182.25,-17.86],[-178.25,-20.26],[-178.05,-19.91],[-170.43,-24.51],[-170.61,-24.84],[-166.94,-27.03],[-166.66,-27.2],[-166.22,-26.48],[-162.72,-28.49],[-163.3,-29.51],[-159.52,-31.76],[-159.28,-31.91],[-158.98,-31.49],[-155.61,-33.56],[-153.42,-29.85],[-152.94,-30.13],[-150.42,-25.89],[-151.47,-25.27],[-157.64,-21.46],[-158.58,-20.91],[-159.15,-21.88],[-162.28,-19.98],[-161.56,-18.84],[-177.15,-9.48],[-177.9,-10.68],[-181.14,-8.66],[-180.54,-7.69],[-181.42,-7.15],[-188.81,-2.56]],holes:[],passage:null},{id:"6266601UF1366N_part3",floors:2,ring:[[-186.66,.96],[-188.11,1.67],[-188.37,1.36],[-190.72,-2.57],[-189.36,-3.46],[-188.81,-2.56],[-181.42,-7.15],[-179.65,-4.28],[-187.03,.33]],holes:[],passage:"North row alley"},{id:"6266601UF1366N_part4",floors:2,ring:[[-186.66,.96],[-187.03,.33],[-179.65,-4.28],[-178.91,-4.72],[-178.31,-3.69],[-177.26,-4.32],[-174.93,-5.74],[-175.7,-6.94],[-171.78,-9.41],[-170.03,-6.58],[-162.59,-11.25],[-164.24,-13.89],[-160.17,-16.47],[-159.46,-15.32],[-156.19,-17.25],[-156.69,-18.12],[-155.95,-18.55],[-149.78,-22.53],[-148.82,-23.06],[-146.22,-18.65],[-146.49,-18.5],[-144.41,-14.89],[-144.33,-14.77],[-147.95,-12.66],[-147.77,-12.34],[-151.9,-10.02],[-152.26,-10.71],[-155.54,-8.87],[-155.04,-8.02],[-155.13,-7.97],[-155.35,-7.84],[-159.14,-5.68],[-156.41,-1.14],[-164.15,3.54],[-166.83,-.9],[-170.69,1.45],[-171.27,.53],[-174.66,2.51],[-174.06,3.53],[-181.78,8.14],[-184.11,4.2],[-184.52,4.45],[-185.96,2.1]],holes:[],passage:null},{id:"6266801UF1366N_part1",floors:2,ring:[[-109.77,18.16],[-115.65,21.81],[-118.45,17.28],[-118.05,17.03],[-118.8,15.74],[-116.24,14.23],[-119.57,8.82],[-122.15,10.28],[-122.83,9.1],[-123.1,9.26],[-125.79,4.63],[-120.04,1.16],[-118.33,3.98],[-115.31,2.25],[-113.74,4.95],[-112,7.91],[-110.35,10.73],[-108.59,13.73],[-111.42,15.42]],holes:[],passage:null},{id:"6266801UF1366N_part4",floors:1,ring:[[-120.04,1.16],[-120.71,-0],[-123.41,-4.64],[-118.61,-7.46],[-117.52,-5.54],[-118.26,-5.1],[-117.68,-4.09],[-118.72,-3.52],[-117.11,-.6],[-118.01,-.06]],holes:[],passage:null},{id:"6266801UF1366N_part8",floors:2,ring:[[-117.11,-.6],[-118.72,-3.52],[-117.68,-4.09],[-118.26,-5.1],[-117.52,-5.54],[-116.34,-6.26],[-115.81,-5.35],[-110.35,-8.61],[-110.9,-9.53],[-109.77,-10.21],[-108.86,-10.75],[-108.39,-9.82],[-107.19,-10.44],[-106.11,-8.53],[-105.56,-7.56],[-103.94,-4.71],[-106.78,-2.97],[-109.64,-1.21],[-111.3,-.2],[-112.44,.49],[-115.31,2.25],[-116.79,-.09]],holes:[],passage:null},{id:"6365201UF1366N_part11",floors:1,ring:[[-100.88,27.36],[-99.21,30.13],[-100.14,30.71],[-104.94,33.69],[-103.23,36.46],[-106.83,38.77],[-110.34,32.99]],holes:[],passage:null}],I5=[[-173.33,21.27],[-173.21,21.49],[-173.1,21.69],[-172.99,21.88],[-172.89,22.06],[-172.8,22.23],[-172.74,22.41],[-172.71,22.58],[-172.7,22.75],[-172.74,22.93],[-172.79,23.13],[-172.86,23.35],[-172.96,23.6],[-173.08,23.87],[-173.25,24.13],[-173.48,24.36],[-173.76,24.58],[-174.09,24.79],[-174.4,24.95],[-174.68,25.07],[-174.94,25.15],[-175.17,25.19],[-175.42,25.19],[-175.67,25.14],[-175.94,25.04],[-176.21,24.91],[-176.45,24.77],[-176.65,24.62],[-176.81,24.48],[-176.93,24.33],[-177.02,24.17],[-177.09,23.99],[-177.14,23.81],[-177.15,23.6],[-177.17,23.41],[-177.18,23.21],[-177.19,23.02],[-177.19,22.83],[-177.2,22.69],[-177.2,22.6],[-177.2,22.55],[-177.29,22.55],[-177.46,22.54],[-177.72,22.53],[-178.07,22.52],[-178.34,22.51],[-178.51,22.5],[-178.6,22.5],[-178.61,22.64],[-178.62,22.92],[-178.65,23.33],[-178.68,23.89],[-178.79,24.33],[-178.97,24.66],[-179.23,24.88],[-179.57,24.98],[-179.91,25.03],[-180.27,25.03],[-180.64,24.98],[-181.01,24.87],[-181.35,24.73],[-181.64,24.54],[-181.88,24.32],[-182.08,24.07],[-182.24,23.81],[-182.36,23.55],[-182.44,23.29],[-182.48,23.04],[-182.5,22.78],[-182.49,22.51],[-182.46,22.24],[-182.4,21.98],[-182.29,21.68],[-182.11,21.37],[-181.88,21.03],[-181.58,20.66],[-181.31,20.34],[-181.07,20.07],[-180.85,19.83],[-180.67,19.64],[-180.51,19.47],[-180.4,19.31],[-180.33,19.18],[-180.29,19.06],[-180.27,18.94],[-180.27,18.8],[-180.27,18.65],[-180.3,18.48],[-180.31,18.35],[-180.33,18.24],[-180.34,18.15],[-180.34,18.09],[-180.25,18],[-180.07,17.89],[-179.8,17.74],[-179.44,17.57],[-179.14,17.47],[-178.9,17.43],[-178.74,17.47],[-178.63,17.58],[-178.52,17.67],[-178.41,17.73],[-178.28,17.78],[-178.15,17.8],[-178.03,17.81],[-177.92,17.81],[-177.81,17.78],[-177.72,17.75],[-177.65,17.69],[-177.6,17.62],[-177.56,17.54],[-177.53,17.44],[-177.49,17.31],[-177.42,17.15],[-177.33,16.96],[-177.22,16.75],[-177.11,16.55],[-176.99,16.37],[-176.88,16.22],[-176.77,16.08],[-176.64,15.95],[-176.5,15.82],[-176.34,15.7],[-176.16,15.57],[-175.98,15.46],[-175.79,15.37],[-175.6,15.28],[-175.39,15.21],[-175.18,15.16],[-174.97,15.14],[-174.74,15.14],[-174.51,15.18],[-174.29,15.22],[-174.08,15.27],[-173.88,15.33],[-173.69,15.41],[-173.52,15.48],[-173.38,15.56],[-173.25,15.64],[-173.14,15.71],[-173.03,15.78],[-172.9,15.83],[-172.77,15.88],[-172.63,15.9],[-172.52,15.95],[-172.43,16],[-172.38,16.06],[-172.34,16.14],[-172.32,16.21],[-172.31,16.29],[-172.3,16.36],[-172.31,16.44],[-172.31,16.49],[-172.31,16.53],[-172.31,16.55],[-172.34,16.58],[-172.39,16.63],[-172.48,16.72],[-172.59,16.83],[-172.68,16.92],[-172.73,16.97],[-172.76,17],[-172.87,17.2],[-173.09,17.59],[-173.43,18.17],[-173.87,18.96],[-174.21,19.54],[-174.43,19.93],[-174.54,20.13],[-174.53,20.14],[-174.52,20.17],[-174.5,20.2],[-174.46,20.25],[-174.4,20.3],[-174.31,20.35],[-174.19,20.4],[-174.03,20.45],[-173.9,20.51],[-173.78,20.59],[-173.69,20.68],[-173.62,20.79],[-173.53,20.92],[-173.44,21.08]],il=t=>xd.find(o=>o.id===t),O0=il("north-pool-gateway-patio"),pn=il("north-pool-gateway-planter"),$n=il("north-pool-gateway-west-bed"),yo=O0.rise,Xl=O0.face.thickness,Yc=t=>(t.face.height??t.rise)+t.face.coping.height,J1=Fr.surfaces.find(t=>t.id==="north-pool-patio-front-paving").outline,S1=t=>Vo(t.outline)>0?1:-1,Q1=(t,o)=>Xi(t,o),cs=wd(O0)[0],To=r0(cs.foot,cs.up),Is={r:.14,across:cs.width/2+.14,front:-.06,back:cs.run+.05},D1=O0.insetSteps[0],In=Q1(O0,D1.edge),Fs={...D1,run:(D1.risers-1)*D1.tread,width:In.length},jr=r0([(In.a[0]+In.b[0])/2-In.n[0]*Fs.run,(In.a[1]+In.b[1])/2-In.n[1]*Fs.run],In.n);function th(t){const o=[];let e=-2;for(const n of[...t.planting.edges].sort((r,s)=>r-s)){const r=Q1(t,n);n!==e+1&&o.push([r.a]),o[o.length-1].push(r.b),e=n}return o}function W1(t,o){const e=n=>{const[r,s]=t[n],[a,h]=t[n+1],i=Math.hypot(a-r,h-s);return[-(h-s)/i,(a-r)/i]};return t.map(([n,r],s)=>{const a=e(Math.max(0,s-1)),h=e(Math.min(t.length-2,s)),i=[a[0]+h[0],a[1]+h[1]],p=o*2/Math.max(i[0]**2+i[1]**2,.8);return[n+i[0]*p,r+i[1]*p]})}const _5=th(O0).map(t=>{const{inset:o,depth:e}=O0.planting,n=S1(O0),r=.1,s=(p,u)=>{const m=Math.hypot(u[0]-p[0],u[1]-p[1]);return[p[0]+(u[0]-p[0])*r/m,p[1]+(u[1]-p[1])*r/m]},a=t[t.length-1];Math.hypot(a[0]-$n.outline[0][0],a[1]-$n.outline[0][1])<.002&&(t=[...t,$n.outline[1]]);const h=t.length,i=[s(t[0],t[1]),...t.slice(1,-1),s(t[h-1],t[h-2])];return[...W1(i,n*(o-e/2)),...W1(i,n*(o+e/2)).reverse()]}),Gi=mo.furniture.filter(t=>t.id.startsWith("station-"));mo.climbers.find(t=>t.id==="gateway-patio-climber");const Qr=.14,Ya={length:1.8,width:.9},G5=mo.frontDoors.filter(t=>t.id.startsWith("gateway-patio-door")),Ei=Qd.walls.filter(t=>t.building==="6265201UF1366N_part3").map(t=>{const o=bn.find(a=>a.id===t.building).ring,e=o[t.edge],n=o[(t.edge+1)%o.length],r=r0(e,[n[0]-e[0],n[1]-e[1]]),s=Math.hypot(n[0]-e[0],n[1]-e[1]);return{p:e,q:n,frame:r,length:s,windows:t.parts.map(a=>({at:a.along,width:a.width??.95})),door:G5.find(a=>{const[h,i]=me(r,...a.at);return Math.abs(i)<.1&&h>0&&h<s})}}),Ti=bn.find(t=>t.id==="6265201UF1366N_part1").ring,[,L1,O1]=Ti,pr=r0(L1,[O1[0]-L1[0],O1[1]-L1[1]]),E5={frame:pr,width:me(pr,...O1)[0],depth:(me(pr,...Ti[5])[1]+me(pr,...Ti[6])[1])/2},eh=(t,o)=>Math.hypot(t[0]-L1[0],t[1]-L1[1])<.001&&Math.hypot(o[0]-O1[0],o[1]-O1[1])<.001,T5=O0.edges.flatMap((t,o)=>t.kind==="house"?[Q1(O0,o)]:[]),oh=(t,o)=>eh(t,o)||T5.some(e=>Yn(...t,...e.a,...e.b)<.05&&Yn(...o,...e.a,...e.b)<.05),ur=[...O0.outline,...pn.outline,...$n.outline,...J1].reduce((t,[o,e])=>[Math.min(t[0],o),Math.min(t[1],e),Math.max(t[2],o),Math.max(t[3],e)],[1/0,1/0,-1/0,-1/0]),ll=(t,o)=>t>ur[0]-.5&&t<ur[2]+.5&&o>ur[1]-.5&&o<ur[3]+.5,Zl=Math.min(...J1.map(t=>t[0]))-.3,j5=(t,o)=>ll(t,o)&&(B0(t,o,O0.outline)||B0(t,o,pn.outline)||B0(t,o,$n.outline)||B0(t,o,J1)),sh=(t,o)=>{const[e,n]=me(jr,t,o);return e>=0&&e<Fs.run&&Math.abs(n)<=Fs.width/2?e:void 0};function q5(t,o){if(!ll(t,o))return;const e=sh(t,o);if(e!==void 0)return yo*(Math.floor(e/Fs.tread)+1)/Fs.risers;if(!B0(t,o,O0.outline))return;const[n,r]=me(To,t,o);if(n>=0&&n<cs.run&&Math.abs(r)<=cs.width/2)return cs.riser*(Math.floor(n/cs.stair.tread+1e-9)+1);for(const{frame:s,door:a}of Ei)if(a!=null&&a.step){const[h,i]=me(s,t,o),[p]=me(s,...a.at);if(i>-.36-Qr&&Math.abs(h-p)<a.width/2+.1)return yo+a.step}return yo}const Ln=.2,D5=O0.edges.flatMap((t,o)=>{if(t.open||o===O0.openings[0].edge||o===D1.edge)return[];const{a:e,b:n,n:r}=Q1(O0,o),s=t.kind==="house"?0:Xl/2;return[{a:[e[0]+r[0]*s,e[1]+r[1]*s],b:[n[0]+r[0]*s,n[1]+r[1]*s],r:(t.kind==="house"?.14+Qr:Xl/2)+Ln}]}),W5={a:pt(To,Is.front+Is.r,Is.across),b:pt(To,Is.back,Is.across),r:Is.r+Ln},L5=[...D5,W5],Xc=(t,o,e,n)=>B0(t,o,e)||e.some((r,s)=>Yn(t,o,...r,...e[(s+1)%e.length])<n);function R5(t,o){if(!ll(t,o))return;const e=B0(t,o,O0.outline)||sh(t,o)!==void 0;if(Xc(t,o,$n.outline,Ln)||Xc(t,o,pn.outline,Ln)||L5.some(n=>Yn(t,o,...n.a,...n.b)<n.r))return!1;if(!e)return C5(t,o)?!0:void 0;if(_5.some(n=>Xc(t,o,n,Ln-.05)))return!1;for(const n of Gi){const[r,s]=me(r0(n.at,nh(n.turn??0)),t,o);if(n.kind==="dining-set"){if(Math.abs(r)<Ya.length/2+.1+Ln&&Math.abs(s)<Ya.width/2+.6+Ln)return!1}else if(Math.hypot(r,s)<.28+Ln)return!1}return!0}const nh=t=>[Math.cos(t*Math.PI/180),-Math.sin(t*Math.PI/180)],Kl=Q1(pn,35),C5=(t,o)=>B0(t,o,J1)&&Yn(t,o,...Kl.a,...Kl.b)>1.2,hn=.5,ca=6.19;function F5(t,o){const e=[],n=([G,T],R)=>[G,R,T],r=(G,T,R)=>n(pt(t,G,T),R),s=(G,T,R)=>n(pt(o,G,T),R),a=Js.steps.width/2,h=Js.steps.risers[0],i=Js.steps.end,p=Va.planter.ring,u=p.reduce((G,T,R)=>T[1]>p[G][1]?R:G,0),m=p.slice(u+1).map(G=>n(G,0)),l=m[0],c=m[m.length-1],d=r(h,-a,0),v=r(i,-a,hn),f=r(ca,-a,hn),w=r(ca,a,hn),b=s(z0.end,z0.across[1],hn),M=s(z0.end,1.05,hn),S=[-139.4,hn,99.8],k=[-141.1,0,99.8],z=r(ca+1.6,-a,0),g=(G,T,R,q)=>e.push([G,T,R],[G,R,q]);g(d,v,S,c);for(let G=1;G<m.length;G++)e.push([m[G],S,m[G-1]]);e.push([l,S,M]),g(v,f,k,S),e.push([f,z,k],[k,M,S]);const x=n(Qs(fo,-1),W0(fo)),P=34.18,A=n(Qs(P,-1),W0(P)),E=n(Qs(P,-1.45),0);e.push([k,x,M],[k,E,x],[x,E,A]),g(l,M,b,s(.62,z0.across[1],0));const j=r(i,a,hn),I=r(ca,1.6,0);g(v,j,w,f),g(f,w,r(ca+1.6,a,0),z),g(j,w,I,r(h,a,0)),e.push([w,I,r(ca+1.6,a,0)]);const _=e.map(([G,T,R])=>{const q=T[0]-G[0],W=T[2]-G[2],C=R[0]-G[0],N=R[2]-G[2],V=q*N-W*C,B=T[1]-G[1],F=R[1]-G[1],H=(W*F-B*N)/V,K=(B*C-q*F)/V,dt=Math.hypot(H,1,K),vt=[H/dt,1/dt,K/dt];return{a:G,b:T,c:R,dx:q,dz:W,ex:C,ez:N,det:V,normal:vt}});return{height(G,T){if(!(G<-146||G>-135||T<87||T>102))for(const{a:R,b:q,c:W,dx:C,dz:N,ex:V,ez:B,det:F}of _){const H=((G-R[0])*B-(T-R[2])*V)/F,K=((T-R[2])*C-(G-R[0])*N)/F;if(H>=-1e-8&&K>=-1e-8&&H+K<=1+1e-8)return(1-H-K)*R[1]+H*q[1]+K*W[1]}},draw(G){for(const{a:T,b:R,c:q,det:W,normal:C}of _){const N=V=>G.vertex(V,C,V[0],V[2]);G.tri(N(T),N(W<0?R:q),N(W<0?q:R))}}}}const N5=[[-176.54,13.03],[-176.36,12.97],[-176.17,12.92],[-175.98,12.88],[-175.79,12.84],[-175.6,12.82],[-175.4,12.8],[-175.21,12.79],[-175.01,12.79],[-174.81,12.8],[-174.61,12.81],[-174.42,12.83],[-174.22,12.86],[-174.03,12.9],[-173.83,12.95],[-173.64,13],[-173.45,13.05],[-173.26,13.12],[-173.07,13.18],[-172.88,13.26],[-172.69,13.33],[-172.5,13.41],[-172.31,13.5],[-172.13,13.58],[-171.94,13.68],[-171.76,13.78],[-171.58,13.88],[-171.41,13.99],[-171.24,14.11],[-171.07,14.24],[-170.92,14.38],[-170.77,14.53],[-170.63,14.69],[-170.51,14.85],[-170.39,15.03],[-170.29,15.21],[-170.2,15.4],[-170.12,15.6],[-170.06,15.8],[-170.01,16],[-169.98,16.21],[-169.95,16.43],[-169.94,16.64],[-169.95,16.86],[-169.97,17.08],[-170,17.3],[-170.05,17.51],[-170.1,17.73],[-170.16,17.93],[-170.23,18.14],[-170.29,18.33],[-170.36,18.52],[-170.41,18.7],[-170.46,18.88],[-170.5,19.05],[-170.52,19.21],[-170.55,19.38],[-170.56,19.54],[-170.56,19.69],[-170.56,19.85],[-170.55,20.01],[-170.53,20.16],[-170.51,20.32],[-170.49,20.48],[-170.46,20.65],[-170.43,20.81],[-170.4,20.98],[-170.38,21.15],[-170.35,21.32],[-170.33,21.5],[-170.32,21.67],[-170.31,21.85],[-170.31,22.03],[-170.31,22.21],[-170.33,22.39],[-170.35,22.57],[-170.38,22.75],[-170.41,22.93],[-170.46,23.11],[-170.51,23.28],[-170.57,23.45],[-170.64,23.63],[-170.71,23.79],[-170.79,23.96],[-170.88,24.12],[-170.97,24.28],[-171.07,24.44],[-171.18,24.59],[-171.29,24.73],[-171.41,24.88],[-171.53,25.02],[-171.66,25.15],[-171.8,25.28],[-171.94,25.4],[-172.08,25.52],[-172.23,25.63],[-172.38,25.73],[-172.54,25.83],[-172.7,25.92],[-172.86,26.01],[-173.03,26.09],[-173.2,26.17],[-173.37,26.24],[-173.54,26.3],[-173.71,26.36],[-173.89,26.41],[-174.07,26.45],[-174.25,26.49],[-174.43,26.51],[-174.61,26.53],[-174.79,26.54],[-174.97,26.54],[-175.16,26.53],[-175.34,26.51],[-175.52,26.49],[-175.69,26.45],[-175.87,26.41],[-176.04,26.36],[-176.21,26.31],[-176.38,26.26],[-176.54,26.2],[-176.7,26.15],[-176.86,26.1],[-177.02,26.05],[-177.17,26.01],[-177.33,25.98],[-177.48,25.95],[-177.64,25.94],[-177.8,25.93],[-177.96,25.93],[-178.13,25.94],[-178.31,25.96],[-178.49,25.99],[-178.67,26.02],[-178.87,26.06],[-179.07,26.1],[-179.27,26.14],[-179.48,26.17],[-179.7,26.2],[-179.91,26.21],[-180.13,26.22],[-180.35,26.21],[-180.56,26.19],[-180.77,26.16],[-180.98,26.12],[-181.19,26.07],[-181.4,26],[-181.59,25.92],[-181.79,25.83],[-181.98,25.73],[-182.16,25.62],[-182.33,25.5],[-182.5,25.37],[-182.65,25.23],[-182.8,25.08],[-182.94,24.92],[-183.07,24.75],[-183.19,24.58],[-183.3,24.39],[-183.4,24.21],[-183.49,24.02],[-183.56,23.82],[-183.63,23.62],[-183.68,23.41],[-183.73,23.21],[-183.76,23],[-183.78,22.78],[-183.79,22.57],[-183.78,22.36],[-183.77,22.15],[-183.74,21.94],[-183.71,21.73],[-183.66,21.52],[-183.6,21.31],[-183.53,21.11],[-183.46,20.92],[-183.38,20.73],[-183.29,20.54],[-183.21,20.36],[-183.12,20.18],[-183.03,20.01],[-182.94,19.84],[-182.86,19.68],[-182.78,19.52],[-182.7,19.36],[-182.63,19.2],[-182.57,19.05],[-182.51,18.9],[-182.45,18.75],[-182.4,18.6],[-182.35,18.45],[-182.31,18.3],[-182.27,18.15],[-182.22,17.99],[-182.18,17.84],[-182.14,17.69],[-182.09,17.54],[-182.04,17.39],[-181.98,17.24],[-181.92,17.09],[-181.85,16.94],[-181.78,16.8],[-181.7,16.66],[-181.61,16.53],[-181.51,16.4],[-181.41,16.27],[-181.3,16.15],[-181.19,16.03],[-181.08,15.92],[-180.96,15.82],[-180.83,15.71],[-180.71,15.62],[-180.58,15.52],[-180.45,15.43],[-180.32,15.34],[-180.19,15.26],[-180.05,15.17],[-179.92,15.09],[-179.79,15.01],[-179.65,14.93],[-179.52,14.85],[-179.39,14.76],[-179.26,14.68],[-179.13,14.59],[-178.99,14.5],[-178.86,14.41],[-178.73,14.32],[-178.59,14.22],[-178.46,14.12],[-178.32,14.02],[-178.17,13.92],[-178.03,13.82],[-177.88,13.71],[-177.73,13.61],[-177.57,13.52],[-177.41,13.42],[-177.24,13.33],[-177.07,13.25],[-176.9,13.17],[-176.72,13.1]],V5=[[-126.24,92.48],[-126.1,92.6],[-125.98,92.71],[-125.89,92.8],[-125.83,92.88],[-125.78,92.93],[-125.74,92.99],[-125.7,93.05],[-125.66,93.11],[-125.62,93.16],[-125.58,93.22],[-125.55,93.28],[-125.52,93.35],[-125.5,93.41],[-125.47,93.48],[-125.45,93.55],[-125.43,93.62],[-125.4,93.69],[-125.38,93.75],[-125.37,93.82],[-125.35,93.89],[-125.34,93.97],[-125.34,94.03],[-125.33,94.1],[-125.33,94.17],[-125.33,94.24],[-125.33,94.32],[-125.34,94.39],[-125.34,94.46],[-125.35,94.53],[-125.36,94.6],[-125.38,94.67],[-125.39,94.74],[-125.42,94.81],[-125.44,94.88],[-125.46,94.94],[-125.49,95.01],[-125.51,95.07],[-125.54,95.14],[-125.57,95.2],[-125.61,95.26],[-125.64,95.32],[-125.68,95.38],[-125.72,95.44],[-125.76,95.49],[-125.81,95.55],[-125.86,95.6],[-125.91,95.66],[-125.97,95.72],[-126.04,95.78],[-126.11,95.84],[-126.18,95.89],[-126.25,95.94],[-126.31,95.98],[-126.39,96.02],[-126.46,96.06],[-126.54,96.1],[-126.62,96.14],[-126.7,96.17],[-126.78,96.2],[-126.87,96.23],[-126.95,96.25],[-127.04,96.27],[-127.12,96.29],[-127.2,96.3],[-127.29,96.31],[-127.37,96.31],[-127.45,96.31],[-127.54,96.31],[-127.63,96.31],[-127.72,96.3],[-127.8,96.29],[-127.89,96.28],[-127.98,96.26],[-128.06,96.24],[-128.15,96.22],[-128.23,96.19],[-128.31,96.17],[-128.39,96.13],[-128.47,96.09],[-128.54,96.05],[-128.62,96.01],[-128.69,95.96],[-128.76,95.91],[-128.83,95.86],[-128.9,95.81],[-128.96,95.75],[-129.03,95.69],[-129.09,95.63],[-129.14,95.57],[-129.21,95.47],[-129.28,95.35],[-129.36,95.21],[-129.45,95.03],[-129.52,94.85],[-129.57,94.66],[-129.61,94.45],[-129.64,94.25],[-129.65,94.07],[-129.67,93.93],[-129.68,93.83],[-129.68,93.76],[-129.79,93.69],[-130.01,93.61],[-130.32,93.53],[-130.75,93.43],[-131.07,93.37],[-131.31,93.33],[-131.45,93.31],[-131.49,93.31],[-131.54,93.32],[-131.58,93.33],[-131.62,93.34],[-131.67,93.34],[-131.71,93.35],[-131.75,93.37],[-131.79,93.38],[-131.84,93.39],[-131.88,93.4],[-131.92,93.41],[-131.96,93.42],[-132,93.43],[-132.04,93.45],[-132.08,93.46],[-132.12,93.48],[-132.16,93.5],[-132.2,93.52],[-132.24,93.54],[-132.28,93.56],[-132.32,93.57],[-132.36,93.59],[-132.4,93.61],[-132.43,93.64],[-132.47,93.66],[-132.5,93.69],[-132.54,93.71],[-132.57,93.74],[-132.61,93.77],[-132.64,93.8],[-132.68,93.82],[-132.71,93.85],[-132.74,93.88],[-132.77,93.91],[-132.8,93.94],[-132.83,93.97],[-132.87,94],[-132.89,94.03],[-132.92,94.06],[-132.95,94.09],[-132.97,94.13],[-133,94.17],[-133.04,94.21],[-133.09,94.25],[-133.14,94.29],[-133.21,94.31],[-133.29,94.31],[-133.38,94.29],[-133.5,94.24],[-133.59,94.19],[-133.68,94.13],[-133.75,94.08],[-133.82,94.01],[-133.88,93.95],[-133.93,93.89],[-133.99,93.82],[-134.03,93.75],[-134.08,93.68],[-134.13,93.61],[-134.18,93.53],[-134.22,93.46],[-134.26,93.38],[-134.31,93.3],[-134.34,93.22],[-134.38,93.14],[-134.41,93.06],[-134.44,92.98],[-134.46,92.89],[-134.48,92.81],[-134.5,92.72],[-134.52,92.64],[-134.53,92.55],[-134.55,92.47],[-134.56,92.38],[-134.57,92.3],[-134.57,92.21],[-134.58,92.12],[-134.58,92.03],[-134.57,91.95],[-134.57,91.86],[-134.56,91.78],[-134.55,91.69],[-134.54,91.61],[-134.52,91.52],[-134.5,91.44],[-134.48,91.35],[-134.45,91.27],[-134.43,91.18],[-134.4,91.1],[-134.37,91.01],[-134.34,90.93],[-134.3,90.85],[-134.27,90.78],[-134.23,90.7],[-134.19,90.63],[-134.14,90.56],[-134.1,90.5],[-134.05,90.43],[-134,90.37],[-133.96,90.31],[-133.91,90.24],[-133.85,90.18],[-133.8,90.12],[-133.74,90.07],[-133.69,90.01],[-133.63,89.96],[-133.57,89.91],[-133.51,89.86],[-133.44,89.82],[-133.38,89.77],[-133.31,89.73],[-133.24,89.69],[-133.17,89.64],[-133.1,89.6],[-133.03,89.57],[-132.96,89.53],[-132.88,89.5],[-132.81,89.48],[-132.73,89.45],[-132.66,89.42],[-132.59,89.4],[-132.51,89.37],[-132.44,89.35],[-132.36,89.33],[-132.29,89.32],[-132.21,89.3],[-132.13,89.29],[-132.05,89.28],[-131.97,89.28],[-131.89,89.27],[-131.81,89.27],[-131.73,89.27],[-131.65,89.28],[-131.57,89.28],[-131.49,89.29],[-131.41,89.3],[-131.33,89.31],[-131.22,89.31],[-131.09,89.3],[-130.92,89.28],[-130.73,89.25],[-130.56,89.21],[-130.42,89.16],[-130.31,89.09],[-130.22,89],[-130.14,88.91],[-130.08,88.8],[-130.03,88.69],[-129.99,88.55],[-129.95,88.41],[-129.9,88.24],[-129.85,88.06],[-129.78,87.87],[-129.71,87.7],[-129.63,87.56],[-129.54,87.45],[-129.45,87.38],[-129.35,87.32],[-129.25,87.29],[-129.15,87.28],[-129.04,87.28],[-128.92,87.31],[-128.77,87.34],[-128.6,87.39],[-128.4,87.45],[-128.19,87.49],[-127.98,87.52],[-127.74,87.52],[-127.5,87.51],[-127.16,87.49],[-126.75,87.46],[-126.24,87.43],[-125.64,87.38],[-125.17,87.35],[-124.83,87.34],[-124.62,87.33],[-124.53,87.34],[-124.44,87.35],[-124.36,87.36],[-124.27,87.38],[-124.18,87.4],[-124.09,87.42],[-124.01,87.45],[-123.92,87.48],[-123.84,87.52],[-123.75,87.56],[-123.67,87.6],[-123.59,87.64],[-123.52,87.69],[-123.44,87.74],[-123.37,87.79],[-123.3,87.85],[-123.23,87.9],[-123.17,87.96],[-123.1,88.03],[-123.04,88.09],[-122.98,88.16],[-122.92,88.23],[-122.87,88.3],[-122.81,88.38],[-122.76,88.45],[-122.72,88.53],[-122.68,88.61],[-122.64,88.69],[-122.61,88.78],[-122.58,88.86],[-122.55,88.95],[-122.52,89.04],[-122.5,89.13],[-122.48,89.22],[-122.46,89.31],[-122.45,89.4],[-122.44,89.49],[-122.44,89.57],[-122.43,89.66],[-122.43,89.75],[-122.44,89.84],[-122.46,89.96],[-122.51,90.1],[-122.59,90.28],[-122.69,90.49],[-122.79,90.67],[-122.91,90.84],[-123.02,90.98],[-123.14,91.1],[-123.24,91.2],[-123.32,91.27],[-123.38,91.32],[-123.42,91.34],[-123.46,91.37],[-123.5,91.39],[-123.54,91.41],[-123.59,91.44],[-123.63,91.46],[-123.67,91.48],[-123.71,91.5],[-123.76,91.51],[-123.8,91.53],[-123.84,91.55],[-123.89,91.56],[-123.93,91.58],[-123.98,91.59],[-124.02,91.6],[-124.07,91.61],[-124.12,91.62],[-124.17,91.63],[-124.21,91.64],[-124.26,91.64],[-124.31,91.65],[-124.36,91.65],[-124.4,91.65],[-124.45,91.65],[-124.49,91.66],[-124.54,91.66],[-124.58,91.66],[-124.63,91.66],[-124.68,91.65],[-124.73,91.65],[-124.77,91.65],[-124.82,91.64],[-124.87,91.64],[-124.92,91.63],[-124.96,91.62],[-125.01,91.61],[-125.05,91.6],[-125.1,91.59],[-125.14,91.57],[-125.18,91.55],[-125.23,91.54],[-125.29,91.51],[-125.37,91.46],[-125.47,91.41],[-125.58,91.34],[-125.72,91.36],[-125.86,91.45],[-126.02,91.63],[-126.19,91.9],[-126.29,92.12],[-126.3,92.32]],hl=[[-128.57,85.48],[-128.4,85.47],[-128.23,85.47],[-128.06,85.47],[-127.89,85.47],[-127.72,85.47],[-127.55,85.47],[-127.37,85.47],[-127.19,85.46],[-127.01,85.46],[-126.83,85.45],[-126.64,85.44],[-126.45,85.43],[-126.26,85.42],[-126.06,85.41],[-125.86,85.39],[-125.65,85.38],[-125.44,85.38],[-125.22,85.38],[-125,85.38],[-124.78,85.39],[-124.56,85.41],[-124.34,85.44],[-124.12,85.48],[-123.9,85.52],[-123.69,85.58],[-123.47,85.66],[-123.27,85.74],[-123.06,85.83],[-122.86,85.94],[-122.67,86.05],[-122.49,86.18],[-122.31,86.31],[-122.14,86.46],[-121.97,86.61],[-121.82,86.77],[-121.67,86.94],[-121.54,87.12],[-121.41,87.3],[-121.3,87.49],[-121.19,87.69],[-121.09,87.89],[-121.01,88.1],[-120.94,88.31],[-120.88,88.53],[-120.83,88.75],[-120.8,88.97],[-120.78,89.19],[-120.77,89.42],[-120.78,89.64],[-120.8,89.87],[-120.83,90.1],[-120.88,90.32],[-120.95,90.54],[-121.03,90.76],[-121.12,90.97],[-121.22,91.18],[-121.33,91.38],[-121.46,91.58],[-121.59,91.77],[-121.73,91.95],[-121.87,92.13],[-122.02,92.3],[-122.17,92.46],[-122.31,92.61],[-122.45,92.76],[-122.59,92.9],[-122.71,93.04],[-122.82,93.17],[-122.92,93.31],[-123.01,93.44],[-123.1,93.57],[-123.17,93.71],[-123.24,93.84],[-123.29,93.98],[-123.35,94.12],[-123.4,94.26],[-123.44,94.4],[-123.49,94.54],[-123.53,94.69],[-123.57,94.84],[-123.62,94.99],[-123.67,95.14],[-123.72,95.29],[-123.78,95.44],[-123.84,95.58],[-123.91,95.73],[-123.98,95.87],[-124.06,96.01],[-124.15,96.15],[-124.24,96.28],[-124.34,96.41],[-124.45,96.54],[-124.56,96.66],[-124.67,96.77],[-124.79,96.88],[-124.92,96.99],[-125.04,97.09],[-125.18,97.18],[-125.31,97.27],[-125.45,97.35],[-125.6,97.43],[-125.75,97.5],[-125.89,97.57],[-126.05,97.62],[-126.2,97.68],[-126.36,97.72],[-126.52,97.76],[-126.67,97.79],[-126.83,97.82],[-127,97.84],[-127.16,97.85],[-127.32,97.85],[-127.48,97.85],[-127.64,97.84],[-127.8,97.82],[-127.96,97.8],[-128.11,97.77],[-128.27,97.73],[-128.42,97.69],[-128.57,97.63],[-128.72,97.58],[-128.86,97.51],[-129,97.45],[-129.14,97.37],[-129.27,97.29],[-129.4,97.2],[-129.53,97.11],[-129.65,97.02],[-129.76,96.92],[-129.87,96.82],[-129.98,96.71],[-130.08,96.6],[-130.18,96.5],[-130.28,96.39],[-130.37,96.29],[-130.46,96.18],[-130.54,96.09],[-130.63,95.99],[-130.72,95.9],[-130.8,95.82],[-130.89,95.74],[-130.98,95.67],[-131.08,95.6],[-131.18,95.54],[-131.28,95.48],[-131.39,95.44],[-131.51,95.4],[-131.65,95.37],[-131.79,95.35],[-131.96,95.34],[-132.14,95.34],[-132.35,95.36],[-132.58,95.38],[-132.83,95.4],[-133.07,95.41],[-133.31,95.4],[-133.54,95.37],[-133.76,95.32],[-133.96,95.25],[-134.15,95.17],[-134.33,95.08],[-134.5,94.97],[-134.66,94.85],[-134.81,94.73],[-134.95,94.59],[-135.08,94.45],[-135.2,94.3],[-135.31,94.14],[-135.42,93.98],[-135.52,93.81],[-135.61,93.64],[-135.69,93.47],[-135.76,93.28],[-135.82,93.1],[-135.88,92.91],[-135.92,92.73],[-135.96,92.53],[-135.99,92.34],[-136,92.15],[-136.01,91.95],[-136.01,91.76],[-136,91.56],[-135.98,91.37],[-135.96,91.18],[-135.92,90.99],[-135.87,90.8],[-135.82,90.61],[-135.76,90.43],[-135.68,90.25],[-135.61,90.07],[-135.52,89.89],[-135.43,89.73],[-135.32,89.56],[-135.22,89.4],[-135.1,89.25],[-134.98,89.1],[-134.85,88.96],[-134.71,88.82],[-134.57,88.69],[-134.43,88.57],[-134.28,88.45],[-134.13,88.35],[-133.97,88.24],[-133.81,88.15],[-133.65,88.06],[-133.48,87.97],[-133.32,87.9],[-133.16,87.82],[-133,87.75],[-132.84,87.68],[-132.69,87.62],[-132.54,87.55],[-132.39,87.48],[-132.25,87.41],[-132.11,87.34],[-131.98,87.26],[-131.85,87.18],[-131.73,87.09],[-131.61,87],[-131.49,86.9],[-131.37,86.8],[-131.25,86.7],[-131.13,86.59],[-131.01,86.48],[-130.88,86.37],[-130.76,86.26],[-130.62,86.16],[-130.49,86.06],[-130.35,85.96],[-130.2,85.88],[-130.05,85.8],[-129.9,85.73],[-129.74,85.67],[-129.58,85.62],[-129.41,85.57],[-129.25,85.54],[-129.08,85.51],[-128.91,85.5],[-128.74,85.48]],B5=I5;function Jl(t){const[o,e,n,r]=Zi(t);return(s,a,h=0)=>{if(s<o-h||s>n+h||a<e-h||a>r+h)return!1;if(B0(s,a,t))return!0;if(h>0){for(let i=0,p=t.length-1;i<t.length;p=i++)if(Yn(s,a,...t[p],...t[i])<h)return!0}return!1}}function ah(t){const o=t.water,e=Kn.area(o.map(([r,s])=>new L0(r,s)));if(!Number.isFinite(e)||!e||o.some(([r,s],a)=>{const[h,i]=o[(a+1)%o.length],[p,u]=o[(a+2)%o.length];return h===r&&i===s||p===r&&u===s}))throw Error("Invalid water outline: "+t.id);const n=e<0?[...o].reverse():o;return{...t,water:n,wet:Jl(n),apron:Jl(t.deck)}}const yn=ah({id:"north",centre:[-176.66,20.09],water:B5,deck:N5,depths:[1.78,.9],ladders:[[[-178.11,23.3],[-177.61,23.28],[-177.88,22.37]],[[-172.45,17.46],[-172,17.43],[-172.72,16.35]]],steps:{start:[-179.26,17.59],forward:[.44,.898]},rings:[[-181.36,16],[-170.94,16.86],[-178.35,24.68]]}),Mc=ah({id:"middle",centre:[-128.57,91.95],water:V5,deck:hl,depths:[1.78,.9],ladders:[[[-134.86,92.71],[-134.94,92.21],[-134.17,92.55]]],steps:{start:[-125.17,87.38],forward:[.25,.968],bend:[-124.56,89.45]},showers:[[-121.7,90.21],[-121.7,90.59]],drains:[[-136.5,93]],covers:[[-135.1,93.7]],rings:[[-121.37,89.15],[-135.77,95.35]]}),$5=yn.wet,U5=Mc.wet;function tc(t,o){return yn.apron(t,o)||Mc.apron(t,o)}function rh(t){function o(n,r){t.beginPath();for(const[s,a]of n)t.lineTo(s,a);t.closePath(),t.fillStyle=r,t.fill()}function e(n,r){t.strokeStyle=r,t.lineWidth=n,t.stroke()}return{draw:o,edge:e}}function O5(t,{deck:o,water:e}){t.save();const{draw:n,edge:r}=rh(t);n(o,"#00ff00"),r(.08,"rgba(0,255,115,0.29)"),n(e,"#ffff00"),r(.055,"#00ff00"),t.globalCompositeOperation="lighter";for(let s=0;s<8;s++)r(.72+s*.03,"#00000e");t.restore()}let Zc;const ch=`
uniform sampler2D uPoolPlan;
vec3 readPool(vec2 p, bool middle) {
  vec2 local = (p - (middle ? vec2(-141.0,80.0) : vec2(-189.0,8.0))) / 24.0;
  if (max(abs(local.x-0.5),abs(local.y-0.5)) >= 0.5) return vec3(0.0);
  return texture2D(uPoolPlan,vec2(local.x*0.5+(middle ? 0.5 : 0.0),local.y)).rgb;
}
`;function ih(){if(Zc)return Zc;const t=document.createElement("canvas");t.width=2048,t.height=1024;const o=t.getContext("2d");o.fillStyle="black",o.fillRect(0,0,2048,1024);const e=1024/24,{draw:n,edge:r}=rh(o);for(const[a,h,i,p]of[[0,-189,8,yn],[1024,-141,80,Mc]]){if(o.save(),o.beginPath(),o.rect(a,0,1024,1024),o.clip(),o.setTransform(e,0,0,e,a-h*e,-i*e),o.lineJoin="round",!a){const u=Fr.surfaces.find(m=>m.id==="north-pool-lawn");n(u.outline,"#004000");for(const m of Fr.surfaces)if(m.finish==="crazy-paving"){m.outline&&n(m.outline,"#400000");for(const l of m.lines??[]){o.beginPath();for(const[c,d]of l)o.lineTo(c,d);r(m.width,"#400000")}}}O5(o,p),o.restore()}const s=new Z1(t);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=N1,Zc=s,s}const[Kc,Ql]=lo.gateway.points,P1=r0(lo.lane.from,[lo.lane.to[0]-lo.lane.from[0],lo.lane.to[1]-lo.lane.from[1]]),R1=r0(Kc,[Ql[0]-Kc[0],Ql[1]-Kc[1]]),lh=-me(R1,P1.ox,P1.oz)[1]/(R1.cx*P1.ax+R1.cz*P1.az),Te=r0(pt(P1,lh,0),[R1.cx,R1.cz]),m0=r0(ko.foot,[ko.toward[0]-ko.foot[0],ko.toward[1]-ko.foot[1]]),b0=.6,Fo=ko.end,Yo=ko.risers,{foot:Jc,toward:t2}=Js.steps,tr=r0(Jc,[t2[0]-Jc[0],t2[1]-Jc[1]]),vo=r0(Ma.axis.origin,Ma.axis.along),wa={id:"elena-south",name:"Calle Elena (south)",pts:q2.find(t=>t.id==="elena-south").points,hw:.75,front:1.37,walk:[0,99],kind:1},xs=r0(z0.foot,[z0.toward[0]-z0.foot[0],z0.toward[1]-z0.foot[1]]),hh=F5(tr,xs),dl=15.8,n1=[-154.45,99.4],ec=pt(xs,dl,0),to=r0(n1,[ec[0]-n1[0],ec[1]-n1[1]]),is=Math.hypot(ec[0]-n1[0],ec[1]-n1[1]),dh={id:"eva-west",name:"Calle Eva",pts:[wa.pts[wa.pts.length-1],z0.foot,pt(xs,3.45,0)],hw:1,front:1.8,walk:[0,99],kind:1},fh={id:"miguel-inner",name:"Calle Miguel inner walk",pts:[[-168.53,75.51],[-163.6,83.7],n1],hw:.85,front:2.3,walk:[0,99],kind:2},vs=[{id:"pool-link",name:"North pool path",pts:[[-168.6,19.7],[-164.75,18.93]],hw:.8,front:2.2,walk:[0,99],kind:1},{id:"elena-north",name:"Calle Elena",pts:[lo.lane.from,lo.lane.to],hw:.75,front:2,walk:[0,99],kind:1},{id:"cervantes",name:"Calle Miguel de Cervantes",pts:[[-133,45.55],[-142.06,50.89],[-154.127,58.085],[-158.44,60.66],[-162.75,63.22],[-186.03,77.1],[-192,80.7]],hw:.75,front:1.9,walk:[7.5,54.5],kind:1},wa,fh,dh],be=r0(ro.frame.origin,ro.frame.along),us=ro.frame.length,i0=ro.frame.halfWidth,Oe=ro.level.rise,wn=Oe+2.65,As=.087,H1=.94,za=.94,c1=ro.doors.map(t=>{const o=Math.max(t.along,ro.level.rampLength+za+.26+t.width/2),e=t.width/2+.26+za/2;return{...t,along:o,bays:[o-e,o+e]}});function ji(t,o,e=0){return Math.abs(o)<=i0+H1-e&&c1.some(n=>n.side*o>0&&n.bays.some(r=>Math.abs(r-t)<za/2-e))}const mr=x1.points.map(([t,o])=>me(be,t,o)),eo={a0:us,a1:(mr[0][0]+mr[1][0])/2,hw:Math.abs(mr[0][1]-mr[1][1])/2},H5={a0:-1.6},zo={a0:eo.a1,a1:eo.a1+5,hw:1.7,path:.95},po=r0([-170.75,68.45],[.3,.954]),Ps=1.15,ls=7.4,N0=1.45,qs=b0+2.85,qi=[-176.66,20.09],Di=[-128.57,91.95],Y5=-.16,x0={x0:-185,x1:-168.3,z0:10.6,z1:29.4},Ho=[{id:"walk-apron",f:be,a0:H5.a0,a1:.02,c0:-i0,c1:i0,kind:1,y:0},{id:"walkway",f:be,a0:0,a1:us,c0:-i0,c1:i0,kind:2,y:Oe},{id:"walk-court",f:be,a0:eo.a0,a1:eo.a1,c0:-eo.hw,c1:eo.hw,kind:2,y:Oe},{id:"miguel",f:po,a0:0,a1:ls,c0:-N0,c1:N0,kind:2,y:b0},{id:"junction",f:r0([-145.08,52.69],[.5034,.864]),a0:-1.6,a1:1.6,c0:-1.6,c1:1.6,kind:1,y:0},{id:"walk-garden",f:be,a0:zo.a0,a1:zo.a1-.5,c0:-.95,c1:zo.path,kind:1,y:Oe},{id:"miguel-return",f:to,a0:-.25,a1:is,c0:-1.27,c1:1.27,kind:2,y:b0}];function X5(t,o){if(t<0)return 0;const{rampAcross:e,rampLength:n,risers:r}=ro.level;return o>e[0]?Math.min(1,t/n)*Oe:Oe*r.filter(s=>t>=s).length/r.length}function Z5(t,o){return t<0?0:t>=z0.end?.5+(b0-.5)*Math.min(1,(t-z0.end)/(dl-z0.end)):o>=z0.across[0]&&o<=z0.across[1]?.5*z0.risers.filter(e=>t>=e).length/z0.risers.length:.5*t/z0.end}function fl(t,o){const e=q5(t,o);if(e!==void 0)return e;const n=A3(t,o);if(n!==void 0)return n;const r=d3(t,o);if(r!==void 0)return r;const s=T3(t,o);if(s!==void 0)return s;const a=P5(t,o);if(a!==void 0)return a;const[h,i]=me(be,t,o);if(h>=0&&h<=us&&Math.abs(i)<=i0)return X5(h,i);if(ji(h,i))return Oe+As;if(h>us&&h<=eo.a1&&Math.abs(i)<=eo.hw||h>eo.a1&&h<=zo.a1+.3&&Math.abs(i)<=zo.hw+.3)return Oe;const[p,u]=me(tr,t,o);if(p>=0&&p<=Js.steps.end&&Math.abs(u)<=Js.steps.width/2)return hn*Js.steps.risers.filter(S=>p>=S).length/Js.steps.count;const m=hh.height(t,o);if(m!==void 0)return m;const[l,c]=me(m0,t,o);if(l>0&&Math.abs(c)<2.2)return l>=Fo?b0:c>=ko.across[0]?b0*Yo.filter(S=>l>=S).length/Yo.length:b0*l/Fo;const[d,v]=me(xs,t,o);if(d>=0&&d<dl+1.1&&Math.abs(v)<1.1)return Z5(d,v);const[f,w]=me(to,t,o);if(f>-.5&&f<=is&&Math.abs(w)<1.4)return b0;const[b,M]=me(po,t,o);return b>-1&&b<ls+1&&Math.abs(M)<2||Mn(fh,t,o).d<2?b0:0}function Mn(t,o,e){let n={d:1/0,s:0,side:0},r=0;for(let s=0;s+1<t.pts.length;s++){const a=t.pts[s],h=t.pts[s+1],i=h[0]-a[0],p=h[1]-a[1],u=Math.hypot(i,p);let m=((o-a[0])*i+(e-a[1])*p)/(u*u);m=Math.max(0,Math.min(1,m));const l=a[0]+i*m,c=a[1]+p*m,d=Math.hypot(o-l,e-c);d<n.d&&(n={d,s:r+m*u,side:Math.sign(i*(e-a[1])-p*(o-a[0]))}),r+=u}return n}function ns(t,o,e,n=0){const[r,s]=me(t.f,o,e);return r>=t.a0-n&&r<=t.a1+n&&s>=t.c0-n&&s<=t.c1+n}function G0(t,o,e,n,r){return[pt(t,o,n),pt(t,e,n),pt(t,e,r),pt(t,o,r)]}function K5(t,o){const e=[];for(let n=0;n+1<t.pts.length;n++){const r=t.pts[n],s=t.pts[n+1],a=s[0]-r[0],h=s[1]-r[1],i=Math.hypot(a,h),p=a/i,u=h/i,m=-u*o,l=p*o,c=.02;if(e.push([[r[0]-p*c+m,r[1]-u*c+l],[s[0]+p*c+m,s[1]+u*c+l],[s[0]+p*c-m,s[1]+u*c-l],[r[0]-p*c-m,r[1]-u*c-l]]),n>0){const d=[];for(let v=0;v<16;v++){const f=v/16*Math.PI*2;d.push([r[0]+Math.cos(f)*o,r[1]+Math.sin(f)*o])}e.push(d)}}return e}function No(t,o,e,n){const r=o.map(([s,a,h])=>[s,n??a-e,h]);if(r.some((s,a)=>!(s[1]<o[a][1])))throw Error("Slab needs positive thickness");t.quad(...o),t.quad(r[3],r[2],r[1],r[0]);for(let s=0;s<4;s++){const a=(s+1)%4;t.quad(r[s],r[a],o[a],o[s])}}function i1(t,o){if(o.length<2)throw Error("Sweep needs at least two sections");const e=o.length-1;for(let m=1;m<=e;m++){const l=o[m-1],c=o[m];for(let d=0;d<4;d++){const v=(d+1)%4;t.quad(l[d],l[v],c[v],c[d])}}const[n,r,s,a]=o[0];t.quad(a,s,r,n);const[h,i,p,u]=o[e];t.quad(h,i,p,u)}function Sa(t,o){i1(t,o.map(({left:e,right:n,base:r,top:s})=>{if(!(s>r)||e[0]===n[0]&&e[1]===n[1])throw Error("Wall needs positive height and width");return[[e[0],r,e[1]],[e[0],s,e[1]],[n[0],s,n[1]],[n[0],r,n[1]]]}))}function so(t,o,e,n,r,s=[]){if(!(n>e))throw Error("Wall needs positive thickness");const a=[r,...s].map((m,l)=>{const c=m[0],d=m.at(-1);d&&c[0]===d[0]&&c[1]===d[1]&&(m=m.slice(0,-1));const v=Vo(m);if(!v)throw Error("Empty wall contour");return v>0==(l===0)?m:[...m].reverse()}),h=([m,l],c)=>{const[d,v]=pt(o,m,c);return[d,l,v]},i=a.map(m=>m.map(([l,c])=>new L0(l,c))),p=Kn.triangulateShape(i[0],i.slice(1)),u=a.flat();for(const m of[-1,1]){const l=t.vertexCount,c=[o.cx*m,0,o.cz*m];for(const d of u)t.vertex(h(d,m<0?e:n),c,...d);for(const[d,v,f]of p)m>0?t.tri(l+d,l+v,l+f):t.tri(l+d,l+f,l+v)}for(const m of a)m.forEach((l,c)=>{const d=m[(c+1)%m.length];t.quad(h(l,e),h(d,e),h(d,n),h(l,n))})}const J5=()=>Be({key:"eva-mat",surface:`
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
}`}),Q5=()=>Be({key:"eva-cover",surface:`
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
}`});function ph(t,o,e){const n=Xt(2708),r=t(Be({key:"eva-leaf",params:{side:jo},translucency:!0,surface:`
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
}`})),s=t(o.bark),a=new at(0,1,0),h=x=>x.toArray();function i(x,P,A,E=A*.65){E=Math.max(E,.0035);const j=P.clone().sub(x).normalize(),I=j.clone().cross(Math.abs(j.y)>.96?new at(1,0,0):a).normalize(),_=j.clone().cross(I),G=A>.036?8:3;let T=x.clone().addScaledVector(I,A),R=P.clone().addScaledVector(I,E);for(let q=1;q<=G;q++){const W=Math.PI*2*q/G,C=I.clone().multiplyScalar(Math.cos(W)).addScaledVector(_,Math.sin(W)),N=x.clone().addScaledVector(C,A),V=P.clone().addScaledVector(C,E);s.quad(h(T),h(N),h(V),h(R)),A>.024&&(s.quad(h(x),h(N),h(N),h(T)),s.quad(h(P),h(R),h(R),h(V))),T=N,R=V}}function p(x,P,A,E,j,I=0,_=n,G=1){if(A<.001)return;const T=Math.cos(P),R=Math.sin(P),q=x.clone().add(new at(T*A,E,R*A*G)),W=x.clone().lerp(q,.49);W.y+=A*.21,r.seed=I+_();for(const C of[-1,1]){const N=W.clone().add(new at(R*j*C,-j*.38,-T*j*C*G)),V=x.clone().lerp(q,.81).add(new at(R*j*C*.66,A*.08,-T*j*C*G*.66));r.quadUV(h(x),h(N),h(V),h(q),[.5,0],[.5+C*.5,.48],[.5+C*.33,.81],[.5,1])}}function u(x,P,A,E=0,j=1){const I=n()*6;for(let _=0;_<A;_++){const G=P*(.51+.6*n());p(x,I+_*2.4,G,G*(n()*1.9-.96),G*(E?.43:.24),E,n,j)}}function m(x,P,A,E,j=0,I=1){const _=s.idx.length,G=r.idx.length;for(let T=0;T<E*(.55+e*.45);T++){const R=T*2.4,q=A*Math.sqrt(n()),W=x.clone().add(new at(Math.cos(R)*q,P*(.5+n()*.51),Math.sin(R)*q*I));i(x,W,.009,.003);for(let C=1;C<=3;C++)u(x.clone().lerp(W,C/3),.089+A*.13,6,0,I);j&&n()<.23&&u(W,.048,7,j,I)}x.x>r1-A-.12&&x.x<zn[1]+A+.12&&x.z>1&&(s.idx.length=_,r.idx.length=G)}for(const[x,P]of[[.17,5.8],[7.21,18.76],[20.66,24.06]]){for(let A=x;A<P;A+=.14)m(new at(A,W0(A)+.05,1.31),.35+n()*.059,.137,9);for(let A=x+.51;A<P;A+=1.26+n()*.75)m(new at(A,W0(A)+.05,2.1+n()*.49),.4+n()*.48,.31,18,1)}for(const[x,P]of[[16.42,20.64],[23.73,29.43],[32.12,34.13]])for(let A=x;A<P;A+=.26){const E=x>32?x+(A-x)*.9:Math.max(x+.15,Math.min(A,P-.22));m(new at(E,x>32?W0(E)+.17:W0(x)+.26,x>32?ir(E):-1.26),.46+n()*.36,.17,14,n()<.5?2:1,x>32?(ir(E)-U1)/.32:.72)}function l(x,P,A,E,j){const I=x.clone().add(new at(Math.cos(P)*A,A*(.31+n()),Math.sin(P)*A));if(x.x<22?(E===3&&(I.y+=.76*A),I.z=Math.max(-1.24,Math.min(I.y<2.98?-.99:.72,I.z))):(I.x=Math.min(I.x,31.75),I.z=Math.max(-3.19,Math.min(-2.28,I.z))),j>.035){const _=x.clone().lerp(I,.43);_.y-=.09*A,_.x+=.11*A*Math.sin(P),i(x,_,j,j*.83),i(_,I,j*.83,j*.64)}else i(x,I,j,j*.64);if(E)for(let _=0;_<3;_++)l(I,P+_*2.1+n(),A*.66,E-1,j*.56);else{const _=x.x<22?.315:.263;for(let G=0;G<4;G++)u(x.clone().lerp(I,.25*(G+1)),_,9)}}const c=new at(31.47,.82,-3.05),d=t(o.pot);for(let x=0;x<20;x++){const P=(A,E,j)=>[c.x+Math.cos(A*Math.PI/10)*E,j,c.z+Math.sin(A*Math.PI/10)*E];d.quad(P(x,.18,.82),P(x,.265,1.24),P(x+1,.265,1.24),P(x+1,.18,.82)),d.quad(P(x,.27,1.19),P(x,.27,1.26),P(x+1,.27,1.26),P(x+1,.27,1.19)),t(o.soil).quad(P(x,0,1.24),P(x+1,.27,1.24),P(x+1,.27,1.24),P(x,.27,1.24))}const v=new at(31.31,2.14,-2.91);i(c,v,.042);for(let x=0;x<8;x++)l(v,x*2.4,.23+.03*x,1,.018);m(new at(31.47,1.21,-3.05),.32,.21,14);const f=new at(17.34,.87,-1.31),w=new at(17.04,2.73,-1.03),b=new at(17.37,1.63,-1.26),M=[[f,.135],[f.clone().lerp(b,.68),.111],[b,.11],[b.clone().lerp(w,.22),.099],[w,.078]];for(let x=0;x<12;x++){let P=function(A,E){const[j,I]=M[A],_=E*Math.PI/6;return h(j.clone().add(new at(Math.cos(_)*I,0,Math.sin(_)*I)))};for(let A=1;A<M.length;A++)s.quad(P(A-1,x),P(A,x),P(A,x+1),P(A-1,x+1));s.quad(h(w),P(4,x+1),P(4,x+1),P(4,x))}for(const x of[-1,1]){const P=b.clone().lerp(w,x<0?.39:.68),A=P.clone().add(new at(x*.24,.32,.055)),E=A.clone().add(new at(x*.46,.43,.19));i(P,A,.069,.054),i(A,E,.057,.039),l(E,x<0?2.7:.31,.58,2,.039)}for(let x=0;x<12;x++)l(w,x*2.4,.32+n()*.2,2,.028);for(let x=0;x<6;x++)l(w,x*1.04,.73+n()*.36,3,.081);for(let x=0;x<5;x++){const P=new at(8.97+n()*.77,.83,-2.98+n()*.5),A=P.clone().add(new at(n()*.48-.24,1.1+n(),n()*.54-.27));i(P,A,.094,.063);for(let E=0;E<9;E++){const j=.5+x*.82+E*Math.PI+.24*n(),I=A.clone().add(new at(Math.cos(j)*n()*.83,.32+n()*.76,Math.sin(j)*n()*.87));i(A,I,.03,.015);const _=.29+n()*.73,G=.53+n()*.91,T=.213+n()*.14;r.seed=.18+n()*.77;const R=Math.cos(j),q=Math.sin(j);for(const W of[-1,1]){let C=I,N=I.clone().add(new at(q*.005*W,0,-R*.005*W));for(let V=1;V<=9;V++){const B=V/9,F=T*Math.pow(Math.sin(Math.PI*B),.56),H=.24*Math.sin(B*Math.PI),K=I.clone().add(new at(R*_*B,G*B+H,q*_*B)),dt=K.clone().add(new at(q*F*W,-F*(.35+.27*Math.sin(B*11+x)),-R*F*W)),vt=(V-1)/9;if(V===1||V===9||(E+3*x+V*2+W)%13!==0)r.quadUV(h(C),h(K),h(dt),h(N),[.5,vt],[.5,B],[.5+.5*W,B],[.5+.5*W,vt]);else{const Dt=N.clone().lerp(dt,.8);r.quadUV(h(C),h(K),h(Dt),h(N),[.5,vt],[.5,B],[.5+.5*W,B],[.5+.5*W,vt])}C=K,N=dt}}}}const S=Xt(2706);function k(x){let P=x;const A=3+Math.floor(S()*5);for(let E=0;E<A;E++){const j=P.clone().add(new at(S()*.13-.065,-.108,-.027));i(P,j,.008,.006);for(let I=0;I<6;I++){const _=.086+S()*.105;p(j,I*2.4+E,_,_*(S()-.72),_*.32,0,S)}P=j}}function z(x,P,A,E,j=1){const I=(G,T,R,q=0)=>u(G,T,R,q,j),_=x.clone().lerp(P,.68);x.x>33&&_.set(34.25,2.98,-1.68),_.x-=.16,i(x,_,.032),i(_,P,.024);for(let G=0;G<6;G++){const T=.28+.12*G,R=x.clone().lerp(_,T),q=G%2?1:-1,W=R.clone().add(new at((.09+n()*.21)*q,.21+n()*.19,(x.z>0?-.06:.06)*j));for(let C=1;C<=3;C++){const N=R.clone().lerp(W,C/4),V=N.clone().add(new at(q*(.06+.17*n()),n()*.29-.095,(x.z>0?-1:1)*.085*j));i(N,V,.005,.002),I(V,.165,6),E&&G>2&&n()<.42&&I(V,.065,6,E)}i(R,W,.009),I(W,.177,9),I(R,.126,6)}for(const G of[-1,1]){let T=P;for(let R=1;R<=12;R++){const q=P.clone().addScaledVector(A,R*G/12);q.y+=.13*Math.sin(R*.75)+.16*Math.sin(R*.49+x.x)-.095*n(),i(T,q,.014),q.z>3&&q.x>7.45&&q.x<14.2&&R%2===0&&k(q);for(let W=0;W<6;W++){const C=q.clone().add(new at(n()*.38-.19,n()*.66-.36,(n()*.36-.18)*j));i(q,C,.004),I(C,.194,8),I(q.clone().lerp(C,.49),.154,5),E&&n()<.71&&I(C,.099,9,E)}T=q}}}for(const[x,P,A]of[[3.56,3.36,1],[8.46,3.32,2],[12.35,3.32,1],[16.63,4.37,0],[22,4.33,1]])z(new at(x,W0(x),P),new at(x,W0(x)+2.06,P-.04),new at(x===16.63?1.34:x===22?1.02:1.81,0,0),A);z(new at(27.6,.94,.94),new at(27.6,2.78,.935),new at(.78,0,0),1,.165),z(new at(28.87,.86,-1.22),new at(28.68,3.68,-1.19),new at(1.49,0,0),1),z(new at(33.73,W0(33.73)+.17,ir(33.73)),new at(34.33,3.38,-.89),new at(0,0,.96),1,.52),z(new at(11.27,.77,-5.43),new at(11.24,2.67,-4.58),new at(0,0,1.68),1),z(new at(24.05,.63,1.69),new at(24.09,2.74,2.16),new at(0,0,.94),1);for(let x=0;x<15;x++){const P=32.2+x*.108,A=new at(P,W0(P)+.185,ir(P));for(let E=0;E<13;E++)p(A,E*2.4,.18+n()*.21,.08+n()*.36,.019,0,n,(A.z-U1)/.4)}for(let x=16.58;x<20.63;x+=.3){const P=new at(x,W0(16.3)+.295,-1.13);for(let A=0;A<9;A++)p(P,A*2.4,.088+n()*.15,.15+n()*.21,.012)}for(const x of[18.52,20.86]){const P=new at(x,.65,4.1);i(P,P.clone().addScaledVector(a,2.54),.048);for(let A=0;A<10;A++)m(P.clone().addScaledVector(a,.236*A),.36,A>7?.12:.23,13)}const g=new at(17.86,3.17,3.82);i(new at(18,.65,3.82),g,.103,.082);for(let x=0;x<14;x++){const P=x*2.4,A=Math.cos(P),E=Math.sin(P);let j=g;for(let I=1;I<=17;I++){const _=I/17,G=g.clone().add(new at(A*_*1.43,2.37*_-(1.1+x*.128)*_*_,E*_*1.43));i(j,G,.013*(1-_*.8));for(const T of[-1,1])p(G,P+T*1.24,.38*Math.sin(Math.PI*_)+.04,-.215*_,.032);j=G}}for(const x of[16.61,16.93,17.77,18.12,18.51,18.96,19.41,19.86,20.37])m(new at(x,W0(16.3)+.28,-1.25),.57+n()*.32,.146,18);for(const x of[5.81,7.19,18.76,20.64])for(let P=0;P<5;P++)m(new at(x,W0(x)+.05,1.47+P*.125),.25+n()*.13,.092,7)}const tf=`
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
`,[ef,gr]=o1,of=`
  vec2 offsetMP=wp.xz-vec2(${pe(qn.ox)},${pe(qn.oz)});
  vec2 mp=vec2(dot(offsetMP,vec2(${pe(qn.ax)},${pe(qn.az)})),
               dot(offsetMP,vec2(${pe(qn.cx)},${pe(qn.cz)})));
  if (wp.y<.01 && abs(mp.y)<2.6) {
    if(mp.x>=${pe(Ka.paving.along[0])} && mp.x<${pe(o1[0].a)} &&
       mp.y>=${pe(Ka.paving.across[0])} && mp.y<=${pe(Ka.paving.across[1])}){
      c=brokenStone(p,g_fw,rough,h);
      glaze=0.;
    }
    vec2 bounds=vec2(1.,-1.);
    ${o1.map(({a:t,b:o,l:e,r:n,t:r,s})=>`
    if(mp.x>=${pe(t)} && mp.x<${pe(o)}) bounds=mix(vec2(${pe(e)},${pe(r)}),vec2(${pe(n)},${pe(s)}),(mp.x-${pe(t)})/${pe(o-t)});`).join("")}
    bool apron=mp.x>=${pe(Oc.along[0])} && mp.x<${pe(Oc.along[1])} && mp.y<${pe(Oc.across[1])};
    if(mp.y>=bounds.x && (mp.y<=bounds.y || apron)){
      float pitch=${pe(Ii.tilePitch)};
      // Cut the edge tile at the coping return. Bring the grid into
      // alignment over the next section without a jump mid-row.
      float right=bounds.y;
      if(mp.x>=${pe(gr.a)} && mp.x<${pe(gr.b)})
        right=mix(${pe(ef.s)},right,smoothstep(${pe(gr.a)},${pe(gr.b)},mp.x));
      vec2 tile=vec2((mp.y-bounds.x)*${pe(Ii.columns)}*pitch/(right-bounds.x),mp.x-${pe(o1[0].a)});
      c=terracottaTile(tile,pitch,7.,rough,h)*vec3(1.,1.12,1.22);
      float edge=tileLattice(tile,vec2(pitch),0.).edge;
      float joint=1.-smoothstep(.008,.016+g_fw,edge);
      c=mix(c,vec3(.41,.37,.34)*(.85+.3*vnoise2(p*54.)),joint);
      glaze=0.;
    }
  }`;function Qc(t){return t.slice(1).reduce((o,[e,n],r)=>{const[s,a]=t[r];return`(${o} + ${pe(+(e-s).toFixed(4))} * westRamp(${pe(a)},${pe(n)},p.y))`},pe(t[0][0]))}const C1=X1.terraces.find(t=>t.id==="north-pool-west-terrace").outline.slice(0,10),uh=Fr.surfaces.find(t=>t.id==="north-pool-lawn-path"),sf=uh.lines[0].slice(7,17),ti=C1.slice(1).map(([t,o],e)=>{const n=t-C1[e][0],r=o-C1[e][1],s=Math.hypot(n,r);return[-r/s,n/s]}),nf=C1.map(([t,o],e)=>{const[n,r]=ti[Math.max(0,e-1)],[s,a]=ti[Math.min(e,ti.length-1)],h=uh.width/(1+n*s+r*a);return[t+h*(n+s),o+h*(r+a)]}),af=new ds(be.ox,be.oz,be.ax,be.az),mh=`
vec2 wallUV(vec3 wp, vec3 wn){ return abs(wn.y) > 0.7 ? wp.xz : vec2(dot(wp.xz, normalize(vec2(-wn.z, wn.x) + 1e-5)), wp.y); }
`;function e2(t=new ue(1,1,1),o="stucco"){return Be({key:o,uniforms:{uTint:{value:t},uWalkF:{value:af}},surface:mh+`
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
}`})}const gh=`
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
`;function rf(){const{risers:t,stepAcross:o}=ro.level;return Be({key:"painted",surface:mh+gh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  float facePixel = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 uphill = vec2(${pe(m0.ax)},${pe(m0.az)});
  if (wp.y >= 0. && wp.y < .601 && dot(wn.xz,uphill) < -.999) {
    vec2 delta = wp.xz-vec2(${pe(m0.ox)},${pe(m0.oz)});
    float crossStep = dot(delta,vec2(-uphill.y,uphill.x));
    float course = floor(wp.y*5.);
    float station = course < .5 ? ${pe(Yo[0])} : (course < 1.5 ? ${pe(Yo[1])} : ${pe(Yo[2])});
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

  vec2 axis = vec2(${pe(be.ax)},${pe(be.az)});
  vec2 rel = wp.xz - vec2(${pe(be.ox)},${pe(be.oz)});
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
  float rise = ${pe(Oe/t.length)};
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
}`})}const vh=`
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
    vec2 lo = vec2(${pe(ro.pebbleMat.along[0])},${pe(ro.pebbleMat.across[0])});
    vec2 hi = vec2(${pe(ro.pebbleMat.along[1])},${pe(ro.pebbleMat.across[1])});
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
      if (cell.x >= floor(${pe(ro.frame.length)}/.06)) {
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
`;function cf(t){const o=mo.hatches.find(s=>s.id==="np-east-deck-hatch"),n=yn.ladders.flatMap(([s,a])=>[s,a]).map(s=>`vec2(${s.map(pe).join(",")})`).join(","),r=Ce.degToRad(o.turn);return Be({key:"ground",physical:!0,uniforms:{...t,uPoolPlan:{value:ih()}},surface:vh+B2+vc+`
uniform vec4 uLaneA[${ao.segments}]; uniform vec4 uLaneB[${ao.segments}];
uniform vec4 uGateway, uEva, uSouth, uElenaGrid, uCervantesRise, uMatAcross;
uniform vec4 uRectA[${ao.rectangles}]; uniform vec4 uRectB[${ao.rectangles}]; uniform vec4 uRectC[${ao.rectangles}];
uniform vec4 uMatA[${ao.mats}];
${ch}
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
      elenaHall = elena && distance(uRectA[i].xy,vec2(${pe(be.ox)},${pe(be.oz)})) < 0.01;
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
    float wallX = ${Qc(C1)};
    float pathX = ${Qc(sf)};
    float vergeX = ${Qc(nf)};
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
  bool inlaid=kind==2. && w1.y>${pe(rs.miguelInset)};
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
      bool ramp=w1.x<${pe(rs.slot)};
      if(ramp) c=mix(c,vec3(.74,.51,.36),.36+.21*vnoise2(p*4.));
      float jointStrength=mix(.42,1.,resolved(.024));
      c=mix(c,(ramp?vec3(.70,.64,.55):vec3(.48,.45,.405))*(.84+.32*scale),mortar*jointStrength);
      // Aggregate crosses the lane under the drain and separates the
      // two tile modules at the transverse path. No clipped half-joints.
      if(cervantesBreak(w1)) edgeD=0.;
    }
    float margin = west ? ${pe(rs.aggregate)} : 0.115;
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
  ${tf}
  ${of}
  s.albedo = c;
  s.rough = clamp(rough, 0.05, 1.0);
  s.height = h;
  s.clear = glaze;
  s.ccRough = 0.14;
  return s;
}`})}function lf(t="terracotta"){const o=U0.steps.map(({front:e,back:n,width:r,top:s})=>`vec4(${[e,n,r,s].map(pe).join(",")})`);return Be({key:t,surface:vh+`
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
    vec2 d = wp.xz-vec2(${U0.origin.map(pe).join(",")});
    vec2 along = vec2(${U0.along.map(pe).join(",")});
    float a = dot(d,along), c = dot(d,vec2(-along.y,along.x));
    float course = floor(wp.y/${pe(U0.steps[0].top)}+.5);
    vec4 run = course<1.5 ? ${o[0]} : (course<2.5 ? ${o[1]} : ${o[2]});
    float depth = run.w-wp.y;
    // Centre the tone changes inside the 4 mm gaps. The scribed
    // corner continues the first tile of the lower back row.
    float count = floor(run.z/${pe(U0.tile)}+.5);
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
}`})}function hf(){return Be({key:"rubber",surface:`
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
  if (local.x>=-.001 && local.x<${pe(ro.level.rampLength)}+.001 &&
      local.y>=${pe(ro.level.rampAcross[0])}-.001 && local.y<=${pe(i0)}+.001) {
    vec2 ramp=vec2(local.x*1.029,local.y-${pe(ro.level.rampAcross[0])});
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
}`})}function df(){return Be({key:"roof",surface:`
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
}`})}function vr(t=new ue(.28,.14,.07),o="timber"){return Be({key:o,physical:!0,uniforms:{uTone:{value:t}},surface:`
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
    float foot = 1.-smoothstep(.02,.30,wp.y-${pe(Oe+As)});
    vec3 stain = uTone*vec3(.31,.245,.205) + vec3(.017,.005,.002);
    s.albedo = stain*(1.+figure+.045*foot);
    s.rough = .46-.14*figure+.07*foot;
    s.clear = .21-.08*foot;
    s.ccRough = .34;
    s.height = .00030*figure;
    if (panel) {
      float y = wp.y-${pe(Oe+As)};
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
    float bottom = ${pe(Oe+As)} + (-vPSeed > .85 ? .90 : .10);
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
}`})}function Wi(t,o){return Be({key:o,uniforms:{uIron:{value:t}},surface:`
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
}`})}function ff(){return Be({key:"glass",physical:!0,surface:`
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
}`})}function pf(){const t=Be({key:"awning",surface:`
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
}`});return t.side=jo,t}function ei(t="leaves",o=.55){const e=Be({key:t,translucency:!0,uniforms:{uLeafRough:{value:o}},vertexBegin:`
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
}`});return e.side=jo,e}function oc(t=new ue(.2,.15,.11),o="bark"){return Be({key:o,uniforms:{uBark:{value:t}},surface:`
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
}`})}function uf(){return Be({key:"pot",surface:`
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
}`})}function sc(t=null,o=new ue(.78,.78,.74),e="ceramic"){return Be({key:e,physical:!0,params:t?{map:t}:{},uniforms:{uCer:{value:o}},surface:`
uniform vec3 uCer;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = uCer * (0.95 + 0.08 * fbm3(wp * 5.0));
  s.rough = 0.3;
  s.clear = 0.9; s.ccRough = 0.08;
  return s;
}`})}function mf(){return Be({key:"coping",surface:`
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
}`})}function gf(){return Be({key:"brass",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(0.62,0.37,0.11);
  s.metal = 0.63;
  s.rough = 0.32 + 0.1 * vnoise(wp * 70.0);
  return s;
}`})}function vf(){return Be({key:"foliagecore",surface:`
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
    vec2 g=mat2(${Te.ax},${Te.cx},${Te.az},${Te.cz})*
           (wp.xz-vec2(${Te.ox},${Te.oz}));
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
}`})}function wf(){return Be({key:"steel",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.56, 0.57, 0.58);
  s.metal = 1.0;
  s.rough = 0.28 + 0.1 * vnoise(wp * 40.0);
  return s;
}`})}function xf({id:t,centre:o,depths:e,steps:n}){function r(h,i,p){const[u,m,l]=yn.ladders[h],c=(d,v)=>`vec2(${d.toFixed(5)},${v.toFixed(5)})`;return{centre:c(l[0]+i,l[1]+p),halfSpan:c((m[0]-u[0])/2,(m[1]-u[1])/2)}}const s=r(0,-.00127,-.05865),a=r(1,-.02705,-.05985);return Be({key:"water",uniforms:{uNorthPool:{value:t==="north"?1:0},uBasin:{value:new ds(...o,...e)},uFlight:{value:n?new ds(...n.start,...n.forward):new ds},uBend:{value:new at(...(n==null?void 0:n.bend)??[0,0],n!=null&&n.bend?2:n?1:0)}},physical:!0,surface:`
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
}`})}function bf(){return Be({key:"pooltile",physical:!0,surface:`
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
}`})}function o2(t=6){return Be({key:"lanternglass",uniforms:{uGlow:{value:t}},surface:`
uniform float uGlow;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.6, 0.5, 0.35);
  s.rough = 0.15;
  s.emissive = vec3(1.0, 0.62, 0.28) * uGlow * (0.94 + 0.06 * sin(uTime * 7.0 + wp.x * 3.0));
  return s;
}`})}function yf(){const t=Be({key:"lanternpane",transparent:!0,surface:`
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
}`});return t.transparent=!0,t.depthWrite=!1,t.side=jo,t}function Ea(t,o){return Be({key:o,uniforms:{uCloth:{value:t}},surface:`
uniform vec3 uCloth;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float weave = sin(uv.x * 900.0) * sin(uv.y * 900.0);
  s.albedo = uCloth * (0.9 + 0.1 * fbm3(wp * 4.0));
  s.rough = 0.9;
  s.height = weave * 0.0002;
  return s;
}`})}function Mf(){return Be({key:"coir",surface:`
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
  vec2 rel = wp.xz - vec2(${pe(be.ox)},${pe(be.oz)});
  vec2 axis = vec2(${pe(be.ax)},${pe(be.az)});
  float across = dot(rel, vec2(-axis.y,axis.x));
  float mid = across > 0. ? ${pe(c1.find(t=>t.side>0).bays[1])}
                          : ${pe(c1.find(t=>t.side<0).bays[1])};
  vec2 matP = vec2(dot(rel,axis)-mid,abs(across)-${pe(i0+.515)});
  float aa = max(pfwidth(matP),.001);
  if (wn.y > .9 && abs(wp.y - ${pe(Oe+As+.019)}) < .002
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
}`})}function kf(){return Be({key:"soilmound",surface:`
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
    vec2 g=mat2(${Te.ax},${Te.cx},${Te.az},${Te.cz})*(wp.xz-vec2(${Te.ox},${Te.oz}));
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
}`})}function zf(t,o,e){const n=t.painted,r=t.ironBlack,s=t.timberDark;e(t.ironGreen,33.11,33.44,.203,.41,1.53,1.89),e(r,33.15,33.4,.193,.21,1.76,1.8),e(t.ironGreen,33.09,33.46,.182,.42,1.883,1.92),e(t.brass,33.24,33.29,.193,.21,1.615,1.65),i1(o(n),Array.from({length:25},(u,m)=>{const l=-5.22+m*.052,c=2.98-.4*(l+4.6)**2;return[[11.72,2.69,l],[11.72,c,l],[11.36,c,l],[11.36,2.69,l]]}));for(let u=0;u<12;u++){const m=-5.074+u*.079;e(s,11.51,11.55,m,m+.075,.805,2.73)}e(t.brass,11.45,11.53,-4.4,-4.25,1.72,1.756);for(const u of[-5.66,-3.39]){e(n,11.65,11.78,u-.63,u+.63,4,5.92),e(s,11.63,11.66,u-.5,u+.5,4.1,5.72);for(let m=0;m<24;m++)e(s,11.592,11.633,u-.48,u+.48,4.11+m*.066,4.161+m*.066);e(n,11.55,11.79,u-.66,u+.66,5.73,5.85)}function a(u,m,l,c,d,v,f){const w=u-l/2,b=u+l/2,M=(z,g,x,P,A,E,j)=>e(z,g,x,m+(v>0?P:-A),m+(v>0?A:-P),c+E,c+j),S=f==="gate";S||M(t.glass,w,b,0,.035,0,d);for(const z of[w-.06,b])M(n,z,z+.06,-.012,S?.11:.122,-.04,d+.065);if(M(n,w-.09,b+.09,0,.11,d,d+.085),M(t.terracotta,w-.08,b+.08,0,.14,-.04,0),f==="grille"){for(let z=w;z<=b;z+=.106)M(r,z,z+.016,.118,.134,0,d);for(const z of[0,.19,d*.53,d-.18,d-.025])M(r,w,b,.104,.126,z,z+.024);for(const z of[w,b-.032])M(r,z,z+.032,.035,.14,0,d);M(s,u-.024,u+.024,.034,.06,0,d);return}const k=Math.ceil(l/.088);for(let z=0;z<k;z++){const g=w+z*l/k;M(z%5===1?t.timberBench:s,g,g+l/k-.003,.034,.063,.01,d)}for(const z of[w,u-.024,b-.048])M(s,z,z+.048,.06,.081,0,d);if(S){for(const z of[.01,d-.13])M(s,w,b,.064,.085,z,z+.112);M(t.brass,b-.14,b-.084,.064,.108,.89,1.04),M(t.steel,b-.22,b-.085,.106,.135,.96,.985)}else for(let z=.07;z<d-.06;z+=.06)M(s,w+.04,b-.04,.061,.09,z,z+.039)}a(12.43,-1.96,.89,.78,2.1,1,"gate"),a(6.5,3.58,.94,.77,1.92,-1,"gate"),a(19.7,4.54,1.54,.65,2,-1,"gate"),a(25.515,1.14,1,.57,2.1,-1,"gate"),a(29.245,1.92,1.05,.87,2.09,-1,"gate"),a(32.49,.61,.83,.57,2.1,-1,"gate");for(const[u,m,l]of[[14.91,-1.8,1.27],[18.42,-1.5,1.34],[25.37,-1.49,1.56],[28.18,-1.49,1.14],[33,-2.27,1.14]])a(u,m,l,1.58,1.55,1,"grille");for(const[u,m,l]of[[12.63,-1.8,1.07],[15,-1.8,1.26],[19.45,-1.5,.91],[24.9,-1.49,1.3],[28.14,-1.49,1.18],[31.35,-1.8,.97]])a(u,m,l,4.19,1.56,1,"shutter");for(const[u,m]of[[17,4.79],[21.8,4.79],[26,3.14],[30.7,.99]])a(u,m,1.38,4.05,1.63,-1,"shutter");for(const[u,m,l]of[[11.69,16.3,-1.8],[16.3,29.54,-1.49],[29.54,32,-1.8],[32,34.2,-2.27]])e(n,u,m,l-.22,l+.108,6.18,6.36),e(n,u,m,l-.16,l+.045,6.36,6.47);e(n,11.76,13.12,-1.82,-1.36,2.99,3.09);for(const u of[11.87,12.91])e(s,u,u+.078,-1.8,-1.38,2.89,2.99);e(t.awning,14.1,15.68,-1.81,-1.28,3.19,3.235),e(t.awning,14.1,15.68,-1.31,-1.28,3.06,3.2);for(const u of[29.55,31.97]){const m=u<31;e(n,m?u-.03:32,m?29.68:32.18,-1.9,-1.635,.32,1.15),e(n,m?u:32,m?29.68:u+.17,-1.86,-1.67,1.15,3.2),e(n,u-.03,u+.2,-1.9,-1.64,1.57,1.606)}i1(o(n),Array.from({length:43},(u,m)=>{const l=Math.cos(Math.PI*(1-m/42)),c=30.845+1.155*l,d=3.12-.63*(1-Math.sqrt(1-l*l));return[[c,d,-2.08],[c,3.15,-2.08],[c,3.15,-1.765],[c,d,-1.765]]})),e(t.soil,27.25,27.94,.875,1.035,.82,.961),e(n,27.19,28,.832,.875,.42,.998);for(const u of[27.19,27.94])e(n,u,u+.06,.875,1.035,.42,.998);for(const[u,m]of[[24.24,25.01],[26.02,28.42],[29.84,32.04]])e(n,u,m,.947,1.08,.41,.91),e(n,u,m,.932,1.08,.91,.938);e(n,31.41,31.91,-3.501,-3.48,1.04,1.42),e(t.steel,31.45,31.87,-3.481,-3.474,1.08,1.385),e(r,31.95,32.02,-1.88,-1.21,2.95,3.006),e(r,31.85,32.09,-1.46,-1.2,2.86,2.95),e(t.lanternPane,31.88,32.06,-1.43,-1.22,2.59,2.86),e(r,31.855,32.08,-1.45,-1.19,2.54,2.59);for(const u of[31.86,32.056])for(const m of[-1.44,-1.226])e(r,u,u+.02,m,m+.02,2.58,2.89);const h=Wi(new ue(.19,.082,.054),"eva-oxide");h.name="oxidised-iron";const i=Q5();i.name="cast-lid";const p=o(i);for(let u=0;u<48;u++){let m=function(d,v){const f=29.99+Math.cos(d)*.192;return[f,W0(f)+v,-.63+Math.sin(d)*.192]};const l=u*Math.PI/24,c=(u+1)*Math.PI/24;for(const d of[1,-1]){const v=d>0?.004:-.01,f=[0,d,0],w=p.vertex([29.99,W0(29.99)+v,-.63],f,0,0),b=M=>p.vertex(m(M,v),f,.192*Math.cos(M),.192*Math.sin(M));p.tri(w,b(d>0?c:l),b(d>0?l:c))}p.quad(m(l,-.01),m(l,.004),m(c,.004),m(c,-.01))}for(const[u,m,l]of[[0,9.79,-1.06],[0,r1,1.06],[zn[1],5.95,1.06],[7.05,18.9,1.06],[20.5,24.24,1.06]])for(let c=u;c<m;c+=.54){const d=Math.min(m,c+.54);e(n,c,d,l-.06,l+.06,.21,W0(c)+.114),e(n,c,d,l-.049,l+.049,W0(c)+.112,W0(c)+.124)}for(const u of[.45,26.08]){const m=W0(u);for(let l=0;l<57;l++)e(h,u-.055,u+.055,-1+l*.035,-.982+l*.035,m-.004,m+.007);for(const l of[u-.066,u+.055])e(h,l,l+.011,-1,1,m-.008,m+.008)}for(const[u,m,l]of[[2.6,-1.9,.63],[2.2,-2.7,.57],[31.92,.24,.29],[30.7,-.08,.26]]){const c=W0(u)+(u<4?.075:.007);e(h,u-l/2,u+l/2,m-l*.42,m+l*.42,c-.03,c),e(h,u-l*.46,u+l*.46,m-l*.38,m+l*.38,c,c+.004);for(let d=-5;d<=5;d++){const v=u+d*l*.075;e(h,v-.004,v+.004,m-l*.34,m+l*.34,c+.004,c+.006)}}for(const[u,m]of[[9.77,-1.58],[2.2,-3.35],[1.8,-1.76]]){const l=W0(u),c=u===1.8?2.83:.61;if(e(t.ironGreen,u-.065,u+.065,m-.065,m+.065,l,l+c),e(t.lanternPane,u-.11,u+.11,m-.11,m+.11,l+c-.16,l+c+.042),e(r,u-.133,u+.133,m-.133,m+.133,l+c+.04,l+c+.086),c>1){for(let d=0;d<9;d++){const v=.18-.017*d;e(r,u-v,u+v,m-v,m+v,l+c+.086+d*.02,l+c+.106+d*.02)}e(t.steel,u-.16,u+.16,m-.02,m+.086,l+2.28,l+2.39)}}}const wh=()=>Be({key:"eva-pressed-clay",surface:l3+`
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
}`}),xh=()=>Be({key:"eva-lime",surface:`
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
}`}),pl=()=>Be({key:"eva-earth",surface:`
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
}`});function Sf(t,o=1,e=!0){const n=new Ao;n.name="W2",n.position.set(bo.ox,0,bo.oz),n.rotation.y=Math.atan2(-bo.az,bo.ax);const r=wh(),s=xh(),a=pl(),h=new Map;function i(g){return h.has(g)||h.set(g,new Ke),h.get(g)}function p(g,x,P,A,E,j,I){i(g).box(x,j,A,P,I,E)}function u(g,x,P,A,E,j=0,I=!1){const _=[x,...k1.filter(T=>T>x&&T<P),P];function G(T,R){return[T,W0(T)+j,R+(I?es(T):0)]}for(let T=1;T<_.length;T++){const R=_[T-1],q=_[T];i(g).quadUV(G(R,A),G(R,E),G(q,E),G(q,A),[R,A],[R,E],[q,E],[q,A])}}let m=0;for(const g of E0.drains)u(r,m,g-E0.drainHalfWidth,-1,1),u(t.ironBlack,g-E0.drainHalfWidth,g+E0.drainHalfWidth,-1,1),m=g+E0.drainHalfWidth;u(r,m,fo,-1,1,0,!0);const l=g=>{const[x,P]=me(bo,...pt(xs,E0.ramp.end,-g));return[x,.5,P]};i(r).quadUV([fo,W0(fo),es(fo)-1],[fo,W0(fo),es(fo)+1],l(1.05),l(-1.05),[fo,-1],[fo,1],[fo+E0.gate-E0.ramp.end,1.05],[fo+E0.gate-E0.ramp.end,-1.05]),u(t.lawn,0,9.9,-6,-1,.07);for(const[g,x,P]of[[0,r1,3.6],[zn[1],5.95,3.6],[7.05,15.19,3.6],[15.19,18.9,4.63],[20.5,24.24,4.63]])u(a,g,x,1,P,.06);for(const[g,x,P]of[[5.95,7.05,3.6],[18.9,20.5,4.63]]){u(r,g,x,1,P);for(const A of[g-.11,x])p(s,A,A+.11,1.1,P,.25,W0(A)+.115)}u(r,20.78,23.61,-1.5,-1),u(r,11.45,16.3,-1.82,-1),u(r,9.9,11.45,-5.15,-1),p(s,9.79,9.9,-6,-1,.26,W0(9.9)+.12),u(a,9.9,11.45,-6,-5.15,.06),p(s,9.9,11.45,-5.25,-5.15,.26,.918),u(r,24.24,29.5,1,1.24),p(s,24.32,28.55,1.21,3.24,.3,.67);function c(g,x,P,A,E=2){p(s,g,x,P,A,0,W0((g+x)/2)+E)}c(2.9,3.12,3.6,10.1);for(const g of[6.5,10.84,15.19])c(g,g+.19,3.71,10.4,1.86);c(2.9,6.025,3.49,3.71),c(6.975,15.19,3.49,3.71),c(15.19,15.41,3.6,4.72),c(15.19,18.9,4.51,4.73),c(20.5,24.25,4.51,4.73),p(t.timber,6.025,6.975,3.58,3.67,.73,2.69),p(t.timber,18.9,20.5,4.54,4.65,.6,2.68),c(11.66,11.86,-6.35,-1.801,5.7),c(11.45,11.69,-6.2,-5.075),c(11.45,11.69,-4.125,-1.78),p(t.timber,11.54,11.64,-5.075,-4.125,.8,2.75),c(11.69,11.92,-3.52,-1.8,5.68),c(12.94,16.3,-3.52,-1.8,5.68),p(t.timberDark,11.92,12.94,-3.52,-1.96,.72,2.91),p(s,11.92,12.94,-3.52,-1.8,2.91,6.45),p(t.terracotta,11.92,12.94,-2,-1.77,.56,.78),c(16.3,20.78,-3.51,-1.5,5.65),c(23.61,29.54,-3.51,-1.49,5.72),p(s,20.78,23.61,-3.52,-1.49,3.66,6.31);for(const[g,x]of[[16.3,20.78],[23.61,29.54]]){p(t.painted,g,x,-1.5,-1,0,W0(g)+.29);const A=W0(g)+.29;p(a,g+.066,x-.066,-1.5+.01,-1.078,A,A+.022),p(s,g,x,-1.078,-.992,A,A+.067);for(const E of[g,x-.066])p(s,E,E+.066,-1.5,-1.078,A,A+.067)}c(29.54,29.68,-3.51,-1.8,5.77),c(32,34.2,-3.51,-2.27,5.77),p(s,29.68,32,-3.51,-1.8,3.13,6.31);function d(g,x,P,A,E,j,I=E0.face.tread){const _=i(t.terracotta),G=[[g,j,P],[g,j,A],[x,j,A],[x,j,P]],T=G.map(([q,,W])=>[q,E,W]);_.quad(T[3],T[2],T[1],T[0]);for(let q=0;q<4;q++){const W=(q+1)%4;_.quad(T[q],T[W],G[W],G[q])}const R=i(r);R.seed=I,R.quadUV([g,j,P],[g,j,A],[x,j,A],[x,j,P],[g,P],[g,A],[x,A],[x,P]),R.seed=E0.face.lane}d(29.68,32,-3.51,-1.8,.3,.82,E0.face.porch),p(t.painted,29.68,30.82,-1.8,-1.25,.3,.68),p(t.painted,29.68,30.82,-1.8,-1.57,.68,.804),d(29.68,30.82,-1.57,-1.235,.68,.696),d(29.68,30.82,-1.8,-1.56,.804,.82);const v=(g,x)=>[g,W0(g)+x,es(g)-1],f=(g,x)=>[[30.82,x,-1.8],v(30.82,g),v(32,g),[32,x,-1.8]];No(i(t.painted),f(0,.805),0,.32);const w=J5();w.name="porch-mat",No(i(w),f(.015,.82),.015);for(const[g,x,P]of[[29.54,29.68,-1.81],[29.68,30.82,-1.25]]){const A=(j,I)=>[j,W0(j),I],E=j=>es(j)-1;i(r).quadUV(A(g,P),A(g,E(g)),A(x,E(x)),A(x,P),[g,P-es(g)],[g,-1],[x,-1],[x,P-es(x)])}function b(g,x,P,A,E,j){const I=(_,G)=>[_,W0(_)+E,G];No(i(j),[I(g,A),I(g,es(g)-1-P),I(x,es(x)-1-P),I(x,A)],0,.25)}const M=34.18,S=(g,x)=>[g,W0(g)+.19,x];b(32.08,M-.08,0,-2.27,.17,s),No(i(a),[S(32.08,U1),S(32.08,es(32.08)-1.081),S(M-.08,es(M-.08)-1.081),S(M-.08,U1)],.02);for(const g of[32,M-.08])b(g,g+.08,0,-2.27,.24,s);const k=(g,x)=>[g,W0(g)+.24,es(g)-1-x];No(i(s),[k(32.08,.081),k(32.08,0),k(M-.08,0),k(M-.08,.081)],.07),b(M,fo,0,-1.96,.17,s),c(34.18,fo,-2.32,-1.91,2.27);const z=fo-32.94;i(s).obox(32.94+z/2,.85,.985,-.1724,z*1.024,1,0,2.78),u(r,29.5,fo,1,1.5,0,!0),c(24.24,25.01,1.04,1.23,2.08),c(26.02,28.65,1.04,1.23,2.08),c(24.24,24.44,1.23,3.43,2.08),c(24.24,28.65,3.14,3.43,5.68),p(t.timberDark,25.01,26.02,1.14,1.24,.5,2.68),i1(i(t.painted),Array.from({length:31},(g,x)=>{const P=24.82+x*.047,A=2.91-.31*(P-25.5)**2;return[[P,2.66,.98],[P,A,.98],[P,A,1.32],[P,2.66,1.32]]}));for(const g of[24.9,26.02])p(s,g,g+.11,.986,1.31,.32,2.69);for(const[g,x]of[[24.24,24.9],[26.13,28.42]])p(s,g,x,1.006,1.262,2.61,2.716);p(s,24.207,24.47,1.262,3.19,2.61,2.716),c(29.84,32.04,.99,3.43,5.68),p(s,28.65,29.84,1.04,3.42,3.01,6.26),p(t.timberDark,28.65,29.84,1.92,3.42,.45,3.01),p(t.painted,28.65,29.84,.93,1.96,.45,.71),p(t.painted,28.65,29.84,1.22,1.96,.71,.87),p(s,28.42,28.65,1.04,3.43,.42,6.26),p(t.timberDark,32.04,32.94,.61,3.42,.45,2.7),p(s,32.04,32.94,.46,3.42,2.7,6.26),p(t.terracotta,32.04,32.94,.43,.66,.4,.57),p(s,31.91,32.04,.46,1.02,.31,6.26),p(s,32.94,33.05,.44,1.03,.31,6.26),d(28.65,29.84,.918,1.23,.71,.725),d(28.65,29.84,1.216,1.96,.87,.885),zf(t,i,p),e&&ph(i,t,o);for(const[g,x]of h){const P=new l0(x.build(),g);P.name=g===r?"W2-clay":g===s?"W2-lime":g===a?"W2-earth":"W2-"+(Object.keys(t).find(A=>t[A]===g)??(g.name||"leaves")),P.castShadow=P.receiveShadow=!0,n.add(P)}return n}function Pf(t,o){const e=new Ao;e.name="W2-planting",e.position.set(bo.ox,0,bo.oz),e.rotation.y=Math.atan2(-bo.az,bo.ax);const n=new Map;ph(a=>(n.has(a)||n.set(a,new Ke),n.get(a)),t,o);const r=new Set(Object.values(t)),s=Array.from(n,([a,h])=>{const i=new l0(h.build(),a);return i.name="W2-"+(Object.keys(t).find(p=>t[p]===a)??"leaves"),i.castShadow=i.receiveShadow=!0,e.add(i),i});return n.clear(),e.userData.dispose=()=>{e.removeFromParent();for(const a of s)a.geometry.dispose(),r.has(a.material)||a.material.dispose()},e}function oi(t,o,e,n,r,s=r*.86){const[a,h]=pt(o,e,n);return{id:t,x:a,z:h,angle:Math.atan2(o.az,o.ax),along:r,across:s}}const{along:wr,across:xr}=ro.pebbleMat,bh={id:"B0",lanes:vs,rectangles:Ho,mats:[oi("walkway",be,(wr[0]+wr[1])/2,(xr[0]+xr[1])/2,(wr[1]-wr[0])/2,(xr[1]-xr[0])/2),oi("inner",to,4.85,0,.76),oi("miguel",po,4.9,0,.8)]};function si(t){return{value:new ds(t.ox,t.oz,t.ax,t.az)}}function Af(t){const o=c5(t);return{...o.uniforms,uElenaGrid:o.segment("B0","elena-north",0),uCervantesRise:o.segment("B0","cervantes",2),uEva:si(xs),uSouth:si(vo),uGateway:si(Te),uDeck:{value:new ds(x0.x0,x0.x1,x0.z0,x0.z1)}}}function da(t,o){const e=t.map(r=>r[0]),n=t.map(r=>r[1]);return{x0:Math.min(...e)-o,x1:Math.max(...e)+o,z0:Math.min(...n)-o,z1:Math.max(...n)+o}}function yh(t){return da(t.flatMap(({x0:o,x1:e,z0:n,z1:r})=>[[o,n],[e,r]]),0)}const _n={cervantes:sl(0),west:k0(2,0),eva:Qs(0),east:Qs(fo),south:vn(0,0),alberto:k0(Oa,0)},ua=[{id:"B0",bounds:z1,joins:["cervantes","east","south","alberto"],surface:bh},{id:"E1",bounds:da([_n.alberto,k0(e1,0)],6),joins:["alberto"]},{id:"W1",bounds:da([_n.west,_n.cervantes,k0(29,-2)],4),joins:["west","cervantes"]},{id:"D2",bounds:da([pa(-2,-2),pa(-2,10.5),pa(53,-2),pa(53,10.5),_n.west,_n.eva],3),joins:["west","eva"]},{id:"W2",bounds:da([_n.eva,_n.east],4),joins:["eva","east"]},{id:"MP2",bounds:da(o1.flatMap(({a:t,b:o,l:e,r:n,t:r,s})=>[vn(t,e),vn(t,r),vn(o,n),vn(o,s)]),4),joins:["south"]}],A1=yh(ua.map(t=>t.bounds)),If={x0:-245,x1:-75,z0:-35,z1:135},Mh=yh([If,R3,da([[A1.x0,A1.z0],[A1.x1,A1.z1]],12)]),_f=ua.flatMap(t=>t.surface?[t.surface]:[]);function Gf(t,o,e){const n=[{id:"W1",build:()=>S5(o,e)},{id:"W2",build:()=>Pf(o,e)}],r=new Set(ua.map(a=>a.id));if(r.size!==ua.length)throw Error("Duplicate section ID");for(const[a,[h,i]]of Object.entries(_n)){const p=ua.filter(u=>u.joins.includes(a));if(p.length!==2||p.some(({bounds:u})=>h<u.x0||h>u.x1||i<u.z0||i>u.z1))throw Error("Unpaired or uncovered join "+a)}const s=n.map(({id:a,build:h})=>{if(!r.delete(a))throw Error("Unknown or duplicate garden "+a);const i=ua.find(l=>l.id===a).bounds;let p;function u(){p==null||p.userData.dispose(),p=void 0}function m(l,c,d){const v=Math.hypot(Math.max(0,i.x0-l,l-i.x1),Math.max(0,i.z0-c,c-i.z1));if(!p&&v<=26)p=h(),t.add(p),p.updateWorldMatrix(!0,!0);else if(p&&v>(d?26:32))u();else return!1;return!0}return{update:m,release:u}});return{update(a,h,i=!1){let p=!1;for(const u of s)u.update(a,h,i)&&(p=!0);return p},dispose(){for(const a of s)a.release()}}}function Ef(){const t=Il.shadowmap_pars_fragment;if(t.includes("PILOT_PCSS"))return;const o=`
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
float BASE_SHADOW_LOOKUP(`;Il.shadowmap_pars_fragment=t.replace("float getShadow(",o)}function Tf(t,o,e,n){const r=n??A1,s=n??Mh,a=new at((r.x0+r.x1)/2,2,(r.z0+r.z1)/2);t.target.position.copy(a),t.target.updateMatrixWorld();const h=a.clone().addScaledVector(o,200);t.position.copy(h),t.updateMatrixWorld();const i=t.shadow.camera;i.position.copy(h),i.lookAt(a),i.updateMatrixWorld(!0);const p=i.matrixWorldInverse.copy(i.matrixWorld).invert(),u=n?[n]:ua.map(P=>P.bounds);let m=1/0,l=-1/0,c=1/0,d=-1/0;const v=new at;for(const P of u)for(const A of[P.x0-3,P.x1+3])for(const E of[P.z0-3,P.z1+3])for(const j of[n?-4:-.5,8])v.set(A,j,E).applyMatrix4(p),m=Math.min(m,v.x),l=Math.max(l,v.x),c=Math.min(c,v.y),d=Math.max(d,v.y);let f=1/0,w=-1/0;for(const P of[s.x0,s.x1])for(const A of[s.z0,s.z1])for(const E of[n?-4:-1,14])v.set(P,E,A).applyMatrix4(p),f=Math.min(f,-v.z),w=Math.max(w,-v.z);i.left=m,i.right=l,i.bottom=c,i.top=d,i.near=Math.max(.5,f-5),i.far=w+5,i.updateProjectionMatrix();const b=l-m,M=d-c,S=e/Math.max(b,M),k=Math.min(e,Math.max(256,Math.ceil(b*S/64)*64)),z=Math.min(e,Math.max(256,Math.ceil(M*S/64)*64));t.shadow.mapSize.set(k,z),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null);const g=i.far-i.near,x=Math.max(b,M)/e;return t.shadow.bias=-.05/g,t.shadow.normalBias=x*2.6,t.shadow.radius=1,p0.uPcss.value.set(g,x,2*Math.tan(.265*Math.PI/180),14),{range:g,texelM:x}}const s2="villacana-pilot-settings-v2";class n2{constructor(o={}){Se(this,"value");Se(this,"listeners",[]);let e={};try{e=JSON.parse(localStorage.getItem(s2)??"{}")}catch{}this.value={...$l,...e,...o},this.value.quality in Rn||(this.value.quality=$l.quality)}set(o,e){if(this.value[o]!==e){this.value[o]=e;try{localStorage.setItem(s2,JSON.stringify(this.value))}catch{}for(const n of this.listeners)n(this.value,o)}}on(o){this.listeners.push(o)}static defaultQuality(o){return o?"performance":"balanced"}}async function jf(){const{scene:t}=await new bd().loadAsync(s3("/models/plants/banana.glb"));return t.name="miguel-banana-1",t.position.set(Fn.x,Fn.soil-.012,Fn.z),t.rotation.y=Fn.turn*Math.PI/180,t.traverse(o=>{var r;if(!(o instanceof l0))return;const e=o.material,n=e.name==="banana-leaf";o.material=Be({key:e.name,params:{side:jo,map:e.map,alphaTest:e.alphaTest},translucency:n,alphaTest:e.alphaTest,uniforms:{uAtlas:{value:e.map},uGlow:{value:e.emissiveMap??e.map}},surface:`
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
}`}),o.castShadow=o.receiveShadow=!0,(r=e.normalMap)==null||r.dispose(),o.material.addEventListener("dispose",()=>{var s;return(s=e.emissiveMap)==null?void 0:s.dispose()}),e.dispose()}),t}const kc=X1.terraces.find(t=>t.id==="north-pool-north-patios"),er=X1.terraces.find(t=>t.id==="north-pool-west-terrace"),So=er.rise,a2=er.outline,br=er.planting,Zn=kc.rise,qf=kc.planting;function kh({outline:t,openings:o,rise:e,edges:n}){return n.map(({kind:r},s)=>{const a=t[s],h=t[(s+1)%t.length],i=Math.hypot(h[0]-a[0],h[1]-a[1]),p=(h[0]-a[0])/i,u=(h[1]-a[1])/i,m=(d,v=0)=>[a[0]+p*d+u*v,a[1]+u*d-p*v],l=o.find(d=>d.edge===s),c=l?[[0,l.at],[l.at+l.width,i]]:[[0,i]];return{kind:r,point:m,dx:p,dz:u,len:i,solid:c,cut:l,rise:e}})}const zh=kh(kc),Os=kh(er);function Df(t,o){const e=[],{thickness:n,coping:r}=er.face;for(const{point:s,kind:a,dx:h,dz:i,len:p,cut:u,rise:m}of Os){const l=(E,j,I,_,G,T,R)=>{const[q,W]=s((j+I)/2,(_+G)/2);E.obox(q,W,h,i,I-j,G-_,T,R)};if(!u){if(e.push(s(0)),a==="house")continue;l(t.stucco,-.04,p+.04,0,n,-.06,m-.005),a==="face"&&l(t.painted,-.04,p+.04,-r.overhang,n,m-.005,m+r.height);continue}const{stair:c,width:d}=u,v=m/c.risers,f=(c.risers-1)*c.tread;e.push(s(0),s(0,f),s(d,f),s(d));for(const E of[-n,d])l(t.stucco,E,E+n,0,f,-.06,m-.005),l(t.painted,E,E+n,0,f,m-.005,m+r.height);const w=(E,j,I)=>{const[_,G]=s(E,j);return[_,I,G]};for(let E=0;E<c.risers;E++){const j=E*c.tread,I=E*v,_=E===c.risers-1;l(t.terra,0,d,j,_?j+.04:f,I,I+v-(_?.004:0));const G=Math.round(d/(v*.8));o.quadUV(w(0,j-.002,I),w(d,j-.002,I),w(d,j-.002,I+v),w(0,j-.002,I+v),[0,0],[G,0],[G,1],[0,1])}const b=d-.08,M=.12,S=f+.35,k=E=>v+.9+(m-v)*(E-M)/(S-M);for(const E of[M,f/2,S]){const j=v*Math.min(c.risers,1+Math.floor(E/c.tread));l(t.ironB,b-.02,b+.02,E-.02,E+.02,j-.004,k(E)),l(t.ironB,b-.049,b+.049,E-.05,E+.05,j-.003,j+.012),l(t.ironB,b-.031,b+.031,E-.031,E+.031,j+.011,j+.037),l(t.ironB,b-.025,b+.025,E-.025,E+.025,k(E)-.067,k(E)-.036)}const z=t.ironB,g=.0225,x=E=>[w(b-g,E,k(E)-g),w(b+g,E,k(E)-g),w(b+g,E,k(E)+g),w(b-g,E,k(E)+g)],P=x(M-g),A=x(S+g);z.quad(...P),z.quad(A[3],A[2],A[1],A[0]);for(let E=0;E<4;E++){const j=(E+1)%4;z.quad(P[E],A[E],A[j],P[j])}}o.horizontal(e,So),Rf(t,So,o)}function Wf(t){const o=new Ke,e=[],{thickness:n,coping:r}=kc.face,s=Zn;for(const{kind:a,point:h,dx:i,dz:p,solid:u,cut:m}of zh){const l=(M,S,k,z,g,x,P)=>{const[A,E]=h((S+k)/2,(z+g)/2);M.obox(A,E,i,p,k-S,g-z,x,P)};if(e.push(h(0)),a==="house")continue;for(const[M,S]of u){const k=M===0?M-.02:M,z=m&&M===0?S:S+.02;l(t.stucco,k,z,0,n,-.06,s-.005),a==="face"&&l(t.painted,k,z,-r.overhang,n,s-.005,s+r.height)}if(!m)continue;const{at:c,width:d,stair:v}=m,f=c+d,w=v.tread,b=s/v.risers;e.push(h(c),h(c,w),h(f,w),h(f)),l(t.stucco,c,f,0,w,-.06,b-.004),l(t.stucco,c,f,w,w+.04,b-.006,s-.004),o.horizontal([h(c),h(c,w),h(f,w),h(f)],b);for(const M of[0,w]){const S=M===0?b:s;l(t.painted,c,f,M-.004,M+.052,S-.018,S+.006)}for(const M of[c-n,f])l(t.stucco,M,M+n,n-.002,w,-.06,s-.005),l(t.painted,M,M+n,n,w,s-.005,s+r.height)}return o.horizontal(e,s),Df(t,o),o}const Sh=[0,.2,.7,.7],Ph=[.86,.2,1,.9],Ah=[0,0,.7,.7];function ni(t,o,e){const{at:n,turn:r=0}=mo.furniture.find(c=>c.id===t),s=t==="nw-terrace-bistro"?".2,.205":".205,.2",a=r*Math.PI/180,h=Math.cos(a),i=Math.sin(a),[p,u,m,l]=o;return`{
    vec2 q=mat2(${h},${i},${-i},${h})*(wp.xz-vec2(${n.join(",")}));
    if(dot(q,q)<6.25){
      contact*=footprint(q-vec2(${p},${u}),vec2(${m/2-.048},${l/2-.048}),.0205,.755);
      ${e.map(([c,d])=>`contact*=footprint(q-vec2(${c},${d}),vec2(${s}),.015,.455);`).join(`
`)}
    }
  }`}function ai(t,o){const{at:e,turn:n=0}=mo.furniture.find(h=>h.id===t),r=n*Math.PI/180,s=Math.cos(r),a=Math.sin(r);return`{
    vec2 q=mat2(${s},${a},${-a},${s})*(wp.xz-vec2(${e.join(",")}));
    ${o}
  }`}function Lf(){return Be({key:"north-patio-stone",surface:vc+`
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
    ${ai("np-patio-parasol",`
      float edge=length(max(abs(q)-.21,vec2(0.)));
      contact*=.40+.60*smoothstep(.0,.084,edge);`)}
    ${ai("np-patio-armchair",`
      contact*=footprint(q,vec2(.21),.015,.46);`)}
    ${ai("np-patio-dining-a",`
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
    ${ni("nw-terrace-table",Sh,[[0,-.42]])}
    ${ni("nw-terrace-dining",Ph,[[.61,-.55],[1.11,-.55],[.61,.95],[1.11,.95]])}
    ${ni("nw-terrace-bistro",Ah,[[-.62,0],[.62,0]])}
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
}`})}function Rf(t,o,e){const n=t.painted;function r(d){const{at:v,turn:f=0}=mo.furniture.find(g=>g.id===d),w=f*Math.PI/180,b=Math.cos(w),M=Math.sin(w);function S(g,x,P,A,E,j){const I=v[0]+b*g+M*x,_=v[1]-M*g+b*x;if(n.obox(I,_,b,-M,P,A,o+E,o+j),E>0){const G=(T,R)=>[I+(T*b*P+R*M*A)/2,o+E,_+(R*b*A-T*M*P)/2];n.quad(G(-1,-1),G(1,-1),G(1,1),G(-1,1))}}function k(g,x,P,A){for(const I of[-1,1]){for(const _ of[-1,1])S(g+I*(P/2-.048),x+_*(A/2-.048),.041,.041,0,.728);S(g,x+I*(A/2-.048),P-.112,.032,.667,.725),S(g+I*(P/2-.048),x,.032,A-.112,.667,.725)}const E=8,j=(P-.06)/E;for(const I of[-1,1])S(g+I*(P/2-.015),x,.03,A,.725,.755),S(g,x+I*(A/2-.015),P-.06,.03,.725,.755);for(let I=0;I<E;I++)S(g+(I-3.5)*j,x,j-.004,A-.06,.726,.754)}function z(g,x,P,A=!1){const E=(j,I,_,G,T,R)=>A?S(g+I*P,x+j,G,_,T,R):S(g+j,x+I*P,_,G,T,R);for(const j of[-1,1])E(j*.205,-.2,.03,.03,0,.42),E(j*.205,.2,.03,.03,0,.865);E(0,0,.46,.46,.42,.455);for(let j=0;j<5;j++){const I=.485+j*.08;E(0,.2,.397,.022,I,I+.057)}}return{table:k,chair:z}}const s=r("nw-terrace-table");s.table(...Sh),s.chair(0,-.42,-1);const[a,h]=mo.furniture.find(d=>d.id==="nw-terrace-folded-parasol").at;n.obox(a,h,1,0,.43,.43,o,o+.075),n.obox(a,h,1,0,.042,.042,o+.075,o+2.54),n.obox(a,h,1,0,.076,.076,o+2.51,o+2.56);const i=(d,v,f)=>{const w=d*Math.PI/8;return[a+f*Math.cos(w),o+v,h+f*Math.sin(w)]},p=d=>i(d,d%2?1.17:1.08,d%2?.117:.169),u=d=>i(d,2.2,d%2?.054:.08),m=d=>i(d,2.52,.032);for(let d=0;d<16;d++)e.quad(p(d),p(d+1),i(d+1,1.26,.02),i(d,1.26,.02)),e.quad(p(d),u(d),u(d+1),p(d+1)),e.quad(u(d),m(d),m(d+1),u(d+1));const l=r("nw-terrace-dining");l.table(...Ph);for(const d of[-1,1])for(const v of[-.25,.25])l.chair(.86+v,.2+d*.75,d);const c=r("nw-terrace-bistro");c.table(...Ah);for(const d of[-1,1])c.chair(.62*d,0,d,!0)}const{grilleStation:Ih,lantern:Cf,shoulderStations:Xa}=yd,_h=-.36,Gh=[{centre:Xa[0],shift:_h},{centre:Xa[1],shift:0},{centre:Ih,shift:0}],nc=[1.3,2.2,4.7,5.6,6.5,7.4];function Eh(t){const o=(t<0?29:21)*Math.PI/180,e=-.165,n=t*(lo.gateway.opening[1]-.022),r=Math.cos(o),s=-t*Math.sin(o);return{a:e-.75*r,c:n-.75*s,da:r,dc:s}}function Ff(t,o){if(t<-1.116||t>8.96||o<-1.56||o>1.57)return!1;const e=(n,r,s,a)=>{const h=Math.max(n-t,0,t-r),i=Math.max(s-o,0,o-a);return h*h+i*i<.2*.2};if(t<-.1){const{a:n,c:r,da:s,dc:a}=Eh(o<0?-1:1),h=Math.max(0,Math.min(.75,(t-n)*s+(o-r)*a));return Math.hypot(t-n-h*s,o-r-h*a)<.216}if(o<0)return!1;for(const n of nc)if(e(n-.4,n+.4,.79,1.36))return!0;return!1}const xa=r0(lo.lane.to,[lo.lane.to[0]-lo.lane.from[0],lo.lane.to[1]-lo.lane.from[1]]),Th=.0101,Rs=.742,Nf=(t,o)=>pt(xa,-t+Th*o,o);function Vf(t,o){if(Math.abs(t-xa.ox)>2.1||Math.abs(o-xa.oz)>2.1)return!1;const[e,n]=me(xa,t,o),r=-e+Th*n;return Math.abs(n)>=1.43||Math.abs(r)>=1.43?!1:r<-.705||r>.705&&Math.abs(n)>.705}function Bf(t){const o=(e,n,r,s)=>{const a=s.map(([h,i])=>Nf(h,n*i));n<0&&a.reverse(),e.horizontal(a,r);for(let h=0;h<a.length;h++){const[i,p]=a[h],[u,m]=a[(h+1)%a.length];e.quad([i,-.012,p],[u,-.012,m],[u,r,m],[i,r,p])}};for(const e of[1,-1]){const n=e>0,r=n?5.91:1.67,s=n?7.34:1.81,a=Rs,h=.886,i=h-.006;o(t.painted,e,n?.5:.208,[[a,a],[r,a],[r,h],[h,h],[h,s],[a,s]]),n?o(t.coir,e,.385,[[i,i],[r,i],[r,2.09],[1.93,2.09],[1.93,s],[i,s]]):o(t.coir,e,.138,[[i,i],[r,i],[r,s],[i,s]])}}function $f(t){const[,o,e]=vs.find(h=>h.id==="cervantes").pts,n=r0(o,[e[0]-o[0],e[1]-o[1]]),r=(h,i,p,u,m,l,c)=>{const[d,v,f,w]=G0(n,i,p,-m,-u),b=([M,S],k)=>[M,k,S];h.quad(b(w,l),b(f,l),b(f,c),b(w,c)),h.quad(b(v,l),b(d,l),b(d,c),b(v,c)),h.horizontal([d,v,f,w],c)};r(t.stucco,.9,6,1.9,2.16,-.02,1.85),r(t.painted,.91,5.99,1.87,2.19,1.85,1.91),bs(t.painted,n,1.85,.91,5.99,-1.9,-1.87),bs(t.painted,n,1.85,.91,5.99,-2.19,-2.16),r(t.painted,.9,6,1.93,2.13,1.91,1.97),r(t.painted,1.8,5.1,.75,.87,0,.2);const[s,a]=pt(n,3.45,-1.385);t.coir.obox(s,a,n.ax,n.az,4.55,1.045,-.01,.138)}function Uf(t){const o=new Ke,e=(s,a,h,i,p,u)=>{const[m,l]=pt(xa,-(s+a)/2,(h+i)/2);o.obox(m,l,xa.ax,xa.az,a-s,i-h,p,u)};o.seed=-1,e(.768,1.205,-Rs,Rs,-.006,.0015),o.seed=0,e(.9,1.06,-Rs,Rs,.0015,.003),o.seed=1,e(.9,.914,-Rs,Rs,.003,.006),e(1.046,1.06,-Rs,Rs,.003,.006);for(let s=0;s<=49;s++){const a=(s-24.5)*.03;e(.914,1.046,Math.max(-Rs,a-.008),Math.min(Rs,a+.008),.003,.006)}const n=Be({key:"elena-corner-drain",surface:`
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
}`}),r=new l0(o.build(),n);r.name="elena-corner-drain",r.receiveShadow=!0,t.add(r)}function bs(t,o,e,n,r,s,a){t.horizontal(G0(o,n,r,s,a),e,!1)}function jh(t){const o=(n,r,s,a,h,i,p)=>{const[u,m]=pt(t,(r+s)/2,(a+h)/2);n.obox(u,m,t.ax,t.az,s-r,h-a,i,p)};return{box:o,cap:(n,r,s,[a,h,i,p],[u,m,l,c])=>{o(n,a,h,i,p,r,s),a<u&&bs(n,t,r,a,u,i,p),m<h&&bs(n,t,r,m,h,i,p),i<l&&bs(n,t,r,u,m,i,l),c<p&&bs(n,t,r,u,m,c,p)}}}function Of(t){const{from:o,to:e}=lo.lane,n=r0(o,[e[0]-o[0],e[1]-o[1]]),{box:r,cap:s}=jh(n);r(t.stucco,19.46,19.68,-2.15,-.935,-.02,1.89),s(t.painted,1.89,1.96,[19.43,19.71,-2.19,-.915],[19.46,19.68,-2.15,-.935]);const{sill:a,height:h,width:i}=lo.gardenWindow,p=-1.5-i/2,u=-1.5+i/2,m=a+h;r(t.timberDark,19.675,19.715,p,u,a,m);for(let g=0;g<24;g++){const x=a+g*h/24;r(t.timberDark,19.713,19.73,p+.025,u-.025,x,x+h/24-.007),g>0&&bs(t.timberDark,n,x,19.715,19.73,p+.025,u-.025)}r(t.painted,19.66,19.84,p-.045,u+.045,a-.075,a-.021),bs(t.painted,n,a-.075,19.68,19.84,p-.045,u+.045),s(t.terra,a-.021,a+.005,[19.66,19.855,p-.053,u+.053],[19.66,19.84,p-.045,u+.045]);for(let g=0;g<=6;g++){const x=p+.02+g*(i-.04)/6;r(t.ironG,19.782,19.802,x-.009,x+.009,a,m)}for(const g of[a+.05,m-.055]){r(t.ironG,19.798,19.822,p,u,g,g+.023);for(const x of[p+.02,u-.02])r(t.ironG,19.672,19.8,x-.012,x+.012,g,g+.023)}const l=pt(n,18.55,1.16),c=pt(n,19.55,.819),d=c[0]-l[0],v=c[1]-l[1],f=Math.hypot(d,v);t.painted.obox((l[0]+c[0])/2,(l[1]+c[1])/2,d/f,v/f,f,.119,0,.202),r(t.painted,19.985,20.099,.826,1.11,0,.201);for(const g of[-1,1]){const x=g*(i0+.125),P=(A,E,j,I,_)=>{const[G,T]=pt(be,(A+E)/2,x);t.painted.obox(G,T,be.ax,be.az,E-A,2*j,I,_),bs(t.painted,be,I,A,E,x-j,x+j)};P(-.325,-.29,.153,.776,1.633),P(-.339,.014,.182,1.633,1.67),P(-.357,.043,.201,1.67,1.75),P(-.367,.049,.206,1.75,1.768)}const{station:w,offset:b}=Cf,M=(g,x,P,A,E,j)=>{r(t.ironB,g,x,P,A,E,j),bs(t.ironB,n,E,g,x,P,A)};M(w-.044,w+.044,1.333,1.373,1.816,2.112);for(const g of[1.86,2.046])M(w-.018,20.076,1.35,1.389,g,g+.032);M(w-.016,w+.016,b-.016,1.35,1.971,2.001),M(w-.021,w+.021,b-.021,b+.021,1.95,2.04);const S=(g,x)=>{const P=g/28,A=P*Math.PI*1.7,E=.128-.105*P+(x<2?.009:-.009),[j,I]=pt(n,w+(x===0||x===3?.011:-.011),1.208+E*Math.cos(A));return[j,1.93-E*Math.sin(A),I]};for(let g=0;g<28;g++)for(let x=0;x<4;x++){const P=(x+1)%4;t.ironB.quad(S(g,x),S(g,P),S(g+1,P),S(g+1,x))}t.ironB.quad(S(28,0),S(28,1),S(28,2),S(28,3));const k=(g,x,P)=>M(w-g,w+g,b-g,b+g,x,P);k(.047,2.021,2.04),k(.081,2.04,2.066),k(.129,2.292,2.316),k(.032,2.36,2.381),k(.015,2.381,2.431);const z=(g,x,P,A,E,j)=>{const I=(_,G,T,R=0)=>{const q=_%4<2?1:-1,W=(_+1)%4<2?1:-1,[C,N]=pt(n,w+q*G-W*R,b+W*G+q*R);return[C,T,N]};for(let _=0;_<4;_++)if(g.quad(I(_,P,x),I(_+1,P,x),I(_+1,E,A),I(_,E,A)),j)for(const G of[_,_+1]){const T=G===_?j:-j,R=I(G,P+.002,x),q=I(G,P+.002,x,T),W=I(G,E+.002,A,T),C=I(G,E+.002,A);T>0?t.ironB.quad(R,q,W,C):t.ironB.quad(q,R,C,W)}};z(t.ceramic,2.065,.072,2.294,.112,.012),z(t.ironB,2.315,.121,2.369,.03,0),z(t.ironB,2.384,.014,2.404,.027,0),z(t.ironB,2.404,.027,2.428,.012,0),t.coir.obox((l[0]+c[0])/2+.15*n.cx,(l[1]+c[1])/2+.15*n.cz,d/f,v/f,f,.18,0,.174),r(t.coir,19.51,19.994,.864,1.34,0,.175),r(t.stucco,10.655,10.855,2.38,2.58,-.02,2.01),s(t.painted,2.01,2.075,[10.625,10.885,2.37,2.58],[10.655,10.855,2.38,2.58]);for(const{centre:g,shift:x}of Gh){const[P,A]=pt(n,0,x);Hf(t,{...n,ox:P,oz:A},g,x?2.24:2.04)}Bf(t),$f(t),r(t.stucco,32.965,33.115,2.045,2.335,-.02,1.84),r(t.painted,32.96,33.13,2.025,2.35,1.84,1.945),r(t.stucco,36.54,37.035,-2.695,-2.065,-.02,1.845),r(t.painted,36.53,37.065,-2.71,-2.04,1.845,1.965),r(t.stucco,36.855,37.165,-3.555,-3.45,-.02,1.855),r(t.painted,36.84,37.18,-3.56,-3.445,1.855,1.975)}function Hf(t,o,e,n){const{box:r,cap:s}=jh(o),a=(i,p,u,m,l,c,d)=>r(i,e+p,e+u,m,l,c,d);a(t.stucco,-.565,.565,1.925,2.415,1.81,2.565),a(t.painted,-.565,.565,1.925,n,.34,1.82),a(t.painted,-.63,.63,1.57,2.02,.055,.37),bs(t.painted,o,.055,e-.63,e+.63,1.57,2.02),s(t.terra,.37,.405,[e-.657,e+.657,1.546,2.02],[e-.63,e+.63,1.57,2.02]),a(t.terra,-.475,.475,1.805,1.95,1.365,1.404),bs(t.terra,o,1.365,e-.475,e+.475,1.805,1.925),bs(t.stucco,o,1.81,e-.565,e+.565,n,2.415),s(t.painted,2.436,2.485,[e-.578,e+.578,1.851,2.395],[e-.565,e+.565,1.925,2.395]),s(t.painted,2.485,2.585,[e-.6,e+.6,1.79,2.41],[e-.578,e+.578,1.851,2.395]);for(const i of[.46,1.14,1.98,2.39]){a(t.ironG,-.557,.557,1.606,1.629,i,i+.018);for(const p of[-.548,.548])a(t.ironG,p-.01,p+.01,1.615,1.932,i,i+.018)}const h=(i,p,u)=>{const[m,l]=pt(o,e+i,p);return[m,u,l]};for(let i=0;i<11;i++){const p=(i-5)*.109,u=i%2===1,m=(c,d)=>{const v=u?20:1,f=(w,b)=>{const M=Math.PI*(4*w/v+b/2+.25);return h(p+.013*Math.cos(M),1.608+.013*Math.sin(M),c+(d-c)*w/v)};for(let w=0;w<v;w++)for(let b=0;b<4;b++)t.ironG.quad(f(w,b),f(w+1,b),f(w+1,b+1),f(w,b+1))};if(!u){m(.4,2.409);continue}m(.4,1.526),m(1.654,2.409);const l=(c,d,v)=>{const f=Math.PI*c/8;return h(p+(.045+d)*Math.cos(f),v,1.59+(.069+d)*Math.sin(f))};for(let c=0;c<16;c++){for(const d of[1.598,1.618]){const v=d===1.618?c:c+1,f=2*c+1-v;t.ironG.quad(l(v,.008,d),l(f,.008,d),l(f,-.008,d),l(v,-.008,d))}for(const d of[-.008,.008]){const v=d<0?c:c+1,f=2*c+1-v;t.ironG.quad(l(v,d,1.618),l(f,d,1.618),l(f,d,1.598),l(v,d,1.598))}}}}function Yf(t,o){const e=new Ke;for(const{centre:s,shift:a}of Gh){const[h,i]=pt(o,0,a),p={...o,ox:h,oz:i},u=(m,l,c,d,v,f)=>{const[w,b]=pt(p,s+m,(c+d)/2);e.obox(w,b,p.ax,p.az,l,d-c,v,f)};e.seed=-1,u(0,.88,1.896,1.95,1.4,2.425);for(const m of[-.22,.22]){e.seed=0;for(const l of[m-.194,m+.194])u(l,.044,1.853,1.904,1.403,2.43);for(const l of[1.403,1.889,2.377]){u(m,.35,1.852,1.905,l,l+.052);const c=s+m;l>1.404&&bs(e,p,l,c-.172,c+.172,1.852,1.896)}for(let l=0;l<22;l++){e.seed=1+l+(m>0?22:0);const c=1.456+.039*l+(l>=11?.052:0),d=(f,w,b)=>{const[M,S]=pt(p,s+m+f*.174,1.852+w);return[M,c+b,S]},v=(f,w,b,M)=>e.quad(d(1,f,w),d(-1,f,w),d(-1,b,M),d(1,b,M));v(0,0,0,.007),v(0,.007,.003,.0115),v(.003,.0115,.048,.034),v(.048,.024,0,0)}}}const n=Be({key:"elena-grille-shutter",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  vec2 lane = vec2(${o.ax},${o.az});
  vec2 p = wp.xz - vec2(${o.ox},${o.oz});
  float station = dot(p,lane);
  bool gate = abs(station - ${Xa[0]}) < 1.;
  float u = gate ? station - ${Xa[0]} :
    (abs(station - ${Xa[1]}) < 1. ? station - ${Xa[1]} : station - ${Ih});
  float depth = dot(p,vec2(-lane.y,lane.x)) - 1.852 - (gate ? ${_h} : 0.);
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
}`}),r=new l0(e.build(),n);r.name="elena-grille-shutter",r.castShadow=r.receiveShadow=!0,t.add(r)}function Xf(t,o){const{from:e,to:n}=lo.lane,r=r0(e,[n[0]-e[0],n[1]-e[1]]);Yf(t,r),Uf(t);const s=(P,A,E)=>{const[j,I]=pt(r,P,A);return new at(j,E,I)},a=Xt(2461),h=new Ke,i=[],p=[],u=new at(0,1,0),m=(P,A,E,j)=>{const I=A.clone().sub(P).normalize(),_=new at(-r.cx,0,-r.cz).cross(I).normalize(),G=I.clone().cross(_),T=(W,C,N)=>{const V=N*Math.PI/3;return W.clone().addScaledVector(_,C*Math.cos(V)).addScaledVector(G,C*Math.sin(V)).toArray()},R=P.clone().addScaledVector(I,-E*.55),q=A.clone().addScaledVector(I,j*.55);for(let W=0;W<6;W++)h.quad(T(R,E,W),T(R,E,W+1),T(q,j,W+1),T(q,j,W))},l=(P,A)=>{m(P,A,.007,.002);for(let E=0;E<9;E++){const j=P.clone().lerp(A,.2+.1*E),I=E*2.4+a()*.5,_=new at(Math.cos(I),a()-.53,Math.sin(I)).normalize(),G=new Gs().setFromUnitVectors(u,_);G.multiply(new Gs().setFromAxisAngle(u,a()*Math.PI));const T=.061+.047*a();i.push(new H0().compose(j,G,new at(T,T,T))),p.push(new ue(.066,.147,.031).multiplyScalar(.58+a()*.83))}},c=(P,A,E)=>{const j=new tn(P),I=6*(P.length-1),_=j.getPoints(I),G=new at(-r.cx,0,-r.cz),T=_.map((R,q)=>{const W=j.getTangent(q/I),C=G.clone().cross(W).normalize(),N=W.clone().cross(C),V=Ce.lerp(A,E,q/I)*(1+.06*Math.cos(1.2*q));return Array.from({length:10},(B,F)=>{const H=F*Math.PI/5+.016*q,K=V*(1+.09*Math.cos(3*H+.13*q));return R.clone().addScaledVector(C,K*Math.cos(H)).addScaledVector(N,K*Math.sin(H)).toArray()})});for(let R=1;R<T.length;R++){const q=T[R-1],W=T[R];for(let C=0;C<10;C++)h.quad(q[C],q[(C+1)%10],W[(C+1)%10],W[C])}return _},d=s(28.33,1.875,1.015),v=c([s(28.28,1.83,0),s(28.29,1.87,.48),s(28.31,1.89,.82),d,s(28.43,1.84,1.19),s(28.47,1.79,1.36),s(28.46,1.81,1.58),s(28.41,1.84,1.74),s(28.34,1.87,1.88)],.064,.026),f=[c([d,s(28.27,1.89,1.14),s(28.2,1.87,1.23),s(28.03,1.85,1.26),s(27.79,1.82,1.39)],.044,.019),c([v[24],s(28.49,1.77,1.24),s(28.53,1.73,1.37)],.022,.006),c([v[48],s(28.23,1.86,1.93),s(28.06,1.85,2.04),s(27.94,1.82,2.18),s(27.81,1.81,2.42)],.029,.012),c([v[43],s(28.43,1.78,1.96),s(28.39,1.76,2.11),s(28.32,1.79,2.32)],.019,.005),c([v[17],s(28.33,1.78,.99),s(28.24,1.77,1.15)],.015,.005)];for(const P of f)for(let A=0;A<7;A++){const E=P[Math.round((P.length-1)*(.13+.14*A))],j=new at((a()-.5)*.27,a()*.22-.075,(a()-.5)*.27);l(E,E.clone().add(j).addScaledVector(new at(r.cx,0,r.cz),-.105))}for(let P=0;P<13;P++){const A=18.65+.1*P,E=Math.max(1.04,1.32-.341*(A-18.55)),j=s(A,E,.15),I=s(A,E,.35+a()*.09);m(j,I,.016,.011);for(let _=0;_<11;_++){const G=_*2.4+a()*.3,T=s(A+.105*Math.cos(G),E+.15*Math.sin(G),.43+a()*.21);l(j.clone().lerp(I,.35+.065*_),T)}}const w=[c([f[0][12],s(28.16,1.83,1.36),s(28.22,1.81,1.51)],.024,.008),c([f[0][20],s(27.87,1.83,1.48),s(27.91,1.85,1.67),s(27.86,1.84,1.83),f[2][15]],.028,.008),c([f[2][7],s(28.15,1.82,2.08),s(28.21,1.81,2.32),s(28.16,1.8,2.53)],.015,.004)],b=new at(-r.cx,0,-r.cz),M=new at(r.ax,0,r.az),S=(P,A,E,j,I)=>{const _=new Gs().setFromUnitVectors(u,A.normalize());_.multiply(new Gs().setFromAxisAngle(u,a()*Math.PI)),i.push(new H0().compose(P,_,new at(E*j,E,E))),p.push(I)};for(const P of[...w,f[0],f[2],f[3],v.slice(15)])for(let A=2;A<P.length;A+=3){const E=P[A],j=a()*.18+.055,I=E.clone().addScaledVector(M,(a()-.5)*.3).addScaledVector(b,.045+a()*.105).addScaledVector(u,j);m(E,I,.005,.0018);for(let _=0;_<8;_++){const G=_*2.4+A,T=M.clone().multiplyScalar(Math.cos(G)).addScaledVector(b,.4+.65*Math.sin(G)).addScaledVector(u,a()-.9),R=new ue(.042,.087,.027).lerp(new ue(.145,.182,.044),a()**3);S(E.clone().lerp(I,.16+.12*_),T,.078+.046*a(),1.24,R)}}const k=(P,A,E,j)=>{const I=s(P,1.45,A);for(let _=0;_<212;_++){const G=.5+.5*Math.cos(_*2.39996),T=a()*Math.PI*1.26-.63*Math.PI,R=1.36*G-.36,q=Math.sqrt(1-R*R),W=M.clone().multiplyScalar(q*Math.sin(T)).addScaledVector(b,q*Math.cos(T)).addScaledVector(u,.85*R),C=I.clone().addScaledVector(W,E*.87),N=I.clone().addScaledVector(W,E*(.96+.12*a())).addScaledVector(u,.015+a()*.032);m(C,N,.003,.0016);const B=j&&a()<.29?new ue(.32,.35,.076):new ue(.059,.126,.038);for(let F=0;F<5;F++){const H=2.4*F+_,K=W.clone().multiplyScalar(.6).addScaledVector(u,.24+a()*.56).addScaledVector(b,.85*Math.cos(H)).addScaledVector(M,.85*Math.sin(H)),dt=B.clone().multiplyScalar((.54+a()*.82)*(.82+.38*G));S(C.clone().lerp(N,.32+.17*F),K,.071+a()*.043,1.08,dt)}}};k(28.05,.45,.395,!0),k(29.85,.45,.395,!1);const z=new uo;z.setAttribute("position",new P0([0,0,0,-.28,.36,-.075,-.19,.69,-.06,0,1,-.2,.19,.69,-.06,.28,.36,-.075,0,.47,.015],3)),z.setAttribute("uv",new P0([.5,0,0,.36,.16,.69,.5,1,.84,.69,1,.36,.5,.47],2)),z.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),z.computeVertexNormals();const g=new el(z,o.leaves,i.length);i.forEach((P,A)=>{g.setMatrixAt(A,P),g.setColorAt(A,p[A])});const x=new l0(h.build(),o.bark);x.name="elena-grille-cane",g.name="elena-grille-leaves";for(const P of[x,g])P.castShadow=P.receiveShadow=!0,t.add(P)}const Zf=new Set(bn.map(t=>t.id)),Kf=new Set(["6465301UF1366N_part2","6465301UF1366N_part3","6465301UF1366N_part4","6465801UF1366N_part2","6465801UF1366N_part3"]),Ye=(t,o,e)=>[t,o,e],o0=(t,o,e)=>new at(t,o,e);function Jf(){const t=Be({key:"x3-plaster-clean",surface:`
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
}`});return t.name="x3-plaster-clean",t}function Es(t){const o=[];for(const e of t){const n=o[o.length-1];(!n||Math.hypot(e[0]-n[0],e[1]-n[1])>.02)&&o.push([e[0],e[1]])}for(;o.length>1;){const e=o[0],n=o[o.length-1];if(Math.hypot(e[0]-n[0],e[1]-n[1])<=.02)o.pop();else break}return o}function Ws(t,o){return Vo(t)>0===o?t:[...t].reverse()}function Qf(t){if(t.length<3||t.length>10)return!1;let o=0;for(let e=0;e<t.length;e++){const n=t[e],r=t[(e+1)%t.length],s=t[(e+2)%t.length],a=(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0]);if(Math.abs(a)<1e-4)continue;const h=a>0?1:-1;if(o===0)o=h;else if(o!==h)return!1}return o!==0}function Vs(t){let o=1/0;for(const[e,n]of t)o=Math.min(o,At(e,n));return Number.isFinite(o)?o:-1}function Bt(t,o,e,n,r,s,a,h,i,p=h){if(s<=1e-4||a<=1e-4||i<=h)return;const u=-r,m=n,l=s*.5,c=a*.5,d=(k,z)=>[o+n*k+u*z,e+r*k+m*z],v=d(-l,-c),f=d(l,-c),w=d(l,c),b=d(-l,c),M=h-p,S=(k,z)=>t.quad(Ye(k[0],h,k[1]),Ye(z[0],h,z[1]),Ye(z[0],i,z[1]),Ye(k[0],i,k[1]),0,M);S(f,v),S(w,f),S(b,w),S(v,b),t.quad(Ye(v[0],i,v[1]),Ye(b[0],i,b[1]),Ye(w[0],i,w[1]),Ye(f[0],i,f[1])),t.quad(Ye(f[0],h,f[1]),Ye(w[0],h,w[1]),Ye(b[0],h,b[1]),Ye(v[0],h,v[1]))}function S0(t,o,e,n,r,s,a=r,h=s,i=Math.min(r,a),p=t,u=t){const m=e[0]-o[0],l=e[1]-o[1],c=Math.hypot(m,l);if(c<.01||s<=r||h<=a)return;const d=m/c,f=-(l/c)*n*.5,w=d*n*.5,b=[o[0]-f,o[1]-w],M=[o[0]+f,o[1]+w],S=[e[0]-f,e[1]-w],k=[e[0]+f,e[1]+w],z=r-i,g=a-i;p.quadUV(Ye(S[0],a,S[1]),Ye(b[0],r,b[1]),Ye(b[0],s,b[1]),Ye(S[0],h,S[1]),[0,g],[c,z],[c,s-i],[0,h-i]),u.quadUV(Ye(M[0],r,M[1]),Ye(k[0],a,k[1]),Ye(k[0],h,k[1]),Ye(M[0],s,M[1]),[0,z],[c,g],[c,h-i],[0,s-i]),t.quadUV(Ye(b[0],r,b[1]),Ye(M[0],r,M[1]),Ye(M[0],s,M[1]),Ye(b[0],s,b[1]),[0,z],[n,z],[n,s-i],[0,s-i]),t.quadUV(Ye(k[0],a,k[1]),Ye(S[0],a,S[1]),Ye(S[0],h,S[1]),Ye(k[0],h,k[1]),[0,g],[n,g],[n,h-i],[0,h-i]),t.quad(Ye(b[0],s,b[1]),Ye(M[0],s,M[1]),Ye(k[0],h,k[1]),Ye(S[0],h,S[1])),t.quad(Ye(S[0],a,S[1]),Ye(k[0],a,k[1]),Ye(M[0],r,M[1]),Ye(b[0],r,b[1]))}function $0(t,o,e,n,r,s=r,a=.08){const h=e[0]-o[0],i=e[1]-o[1],p=Math.hypot(h,i);if(p<.01)return;const u=h/p,m=i/p,l=-m,c=u,d=.02,v=[o[0]-u*d,o[1]-m*d],f=[e[0]+u*d,e[1]+m*d],w=n*.5,b=n*.34,M=a*.42;i1(t,[[Ye(v[0]-l*w,r,v[1]-c*w),Ye(v[0]-l*w,r+M,v[1]-c*w),Ye(v[0]+l*w,r+M,v[1]+c*w),Ye(v[0]+l*w,r,v[1]+c*w)],[Ye(f[0]-l*w,s,f[1]-c*w),Ye(f[0]-l*w,s+M,f[1]-c*w),Ye(f[0]+l*w,s+M,f[1]+c*w),Ye(f[0]+l*w,s,f[1]+c*w)]]),i1(t,[[Ye(v[0]-l*w,r+M,v[1]-c*w),Ye(v[0]-l*b,r+a,v[1]-c*b),Ye(v[0]+l*b,r+a,v[1]+c*b),Ye(v[0]+l*w,r+M,v[1]+c*w)],[Ye(f[0]-l*w,s+M,f[1]-c*w),Ye(f[0]-l*b,s+a,f[1]-c*b),Ye(f[0]+l*b,s+a,f[1]+c*b),Ye(f[0]+l*w,s+M,f[1]+c*w)]])}function Xo(t,o,e,n,r,s=[],a=n){const h=Es(e),i=Vo(h);if(h.length<3||Math.abs(i)<.1||r<=n)return;const p=i>0?h:[...h].reverse(),u=s.map(Es).filter(c=>c.length>=3&&Math.abs(Vo(c))>.05).map(c=>Vo(c)<0?c:[...c].reverse());o.horizontal(p,r,!0,void 0,u),t.horizontal(p,n,!1,void 0,u);const m=n-a,l=(c,d)=>{const f=Vo(c)>0===d?c:[...c].reverse();for(let w=0;w<f.length;w++){const b=f[w],M=f[(w+1)%f.length];Math.hypot(M[0]-b[0],M[1]-b[1])<1e-4||t.quad(Ye(M[0],n,M[1]),Ye(b[0],n,b[1]),Ye(b[0],r,b[1]),Ye(M[0],r,M[1]),0,m)}};l(p,!0);for(const c of u)l(c,!1)}function tp(t,o,e,n,r=[]){const s=Es(e);if(s.length<3||Math.abs(Vo(s))<.25)return;const a=Ws(s,!0),h=r.map(Es).filter(i=>i.length>=3&&Math.abs(Vo(i))>.1).map(i=>Ws(i,!1));for(let i=0;i<a.length;i++){const p=a[i],u=a[(i+1)%a.length],m=u[0]-p[0],l=u[1]-p[1],c=Math.hypot(m,l);if(c<.1)continue;const d=l/c,v=-m/c,f=(p[0]+u[0])*.5+d*.06,w=(p[1]+u[1])*.5+v*.06;Bt(o,f,w,m/c,l/c,c+.16,.24,n-.06,n+.14)}if(h.length===0&&Qf(a)){const[i,p]=ka(a),u=n+.12,m=n+.72,l=a.map(([d,v])=>[kt(d,i,.34),kt(v,p,.34)]),c=a.map(([d,v])=>{const f=d-i,w=v-p,b=Math.hypot(f,w)||1;return[d+f/b*.14,v+w/b*.14]});for(let d=0;d<a.length;d++){const v=(d+1)%a.length;t.quad(Ye(c[v][0],u,c[v][1]),Ye(c[d][0],u,c[d][1]),Ye(l[d][0],m,l[d][1]),Ye(l[v][0],m,l[v][1]))}t.horizontal(l,m,!0)}else Xo(t,t,a,n+.02,n+.24,h)}function r2(t,o,e,n,r,s,a,h,i,p,u,m=!0){const l=o(t.base.glass),c=o(t.base.timberDark),d=o(t.plaster);Bt(l,e+a*.02,n+h*.02,r,s,p,.04,i+.04,i+u-.04),Bt(c,e+a*.032,n+h*.032,r,s,p+.06,.05,i,i+.05),Bt(c,e+a*.032,n+h*.032,r,s,p+.06,.05,i+u-.05,i+u);for(const v of[-.5,0,.5])Bt(c,e+r*(v*p)+a*.035,n+s*(v*p)+h*.035,r,s,.045,.05,i+.04,i+u-.04);if(Bt(d,e+a*.055,n+h*.055,r,s,p+.14,.11,i-.05,i+.01),m){const v=p*.44;for(const f of[-1,1]){const w=f*(p*.5+v*.5+.03);Bt(c,e+r*w+a*.04,n+s*w+h*.04,r,s,v,.04,i+.02,i+u-.02)}}}function ba(t,o,e,n,r,s,a,h,i,p,u,m,l=.035){Bt(e(t),n+h*(l*.5),r+i*(l*.5),s,a,u+.05,l,p-m*.5-.025,p+m*.5+.025),Bt(e(o),n+h*(l+.012),r+i*(l+.012),s,a,u,.024,p-m*.5,p+m*.5)}function Mo(t,o,e,n,r,s,a=r,h=s){const i=e[0]-o[0],p=e[1]-o[1],u=Math.hypot(i,p);if(u<.16)return;const m=s-.08,l=h-.08;if(m<=r+.05||l<=a+.05)return;const c=Math.min(.06,u*.15),d=i/u,v=p/u,f=[o[0]+d*c,o[1]+v*c],w=[e[0]-d*c,e[1]-v*c],b=Math.max(.02,n-.22);S0(t,f,w,b,r,m,a,l)}function c2(t,o){const e=Es(t),n=Math.abs(Vo(e));if(e.length<3||n<1)return null;const r=Ws(e,!0),s=r.length,a=[];for(let i=0;i<s;i++){const p=r[(i-1+s)%s],u=r[i],m=r[(i+1)%s],l=u[0]-p[0],c=u[1]-p[1],d=Math.hypot(l,c),v=m[0]-u[0],f=m[1]-u[1],w=Math.hypot(v,f);if(d<1e-4||w<1e-4)return null;const b=-c/d,M=l/d,S=-f/w,k=v/w,z=b+S,g=M+k,x=Math.hypot(z,g);if(x<.001)a.push([u[0]+b*o,u[1]+M*o]);else{const P=z/x,A=g/x,E=P*b+A*M,j=xo(o/Math.max(.35,E),o*.5,o*2.4);a.push([u[0]+P*j,u[1]+A*j])}}if(Vo(a)<Math.max(.25,n*.2))return null;for(const i of a)if(!B0(i[0],i[1],r))return null;return a}function ya(t,o,e,n,r=.14){const s=n-.08;if(s<=e+.1)return;const a=c2(o,r)??c2(o,r*.65);if(a){Xo(t,t,a,e,s);return}const h=Ws(Es(o),!0);for(let i=0;i<h.length;i++){const p=h[i],u=h[(i+1)%h.length],m=u[0]-p[0],l=u[1]-p[1],c=Math.hypot(m,l);if(c<.6)continue;const d=-l/c,v=m/c,f=m/c,w=l/c,b=[p[0]+f*.2+d*r,p[1]+w*.2+v*r],M=[u[0]-f*.2+d*r,u[1]-w*.2+v*r];B0((b[0]+M[0])*.5,(b[1]+M[1])*.5,h)&&S0(t,b,M,.04,e,s)}}function ep(t,o,e,n,r,s,a,h){const i=Math.hypot(n,r)||1,p=n/i,m=r/i,l=-p,c=a*.5,d=h*.5,v=Ye(o-m*c,s-d,e-l*c),f=Ye(o+m*c,s-d,e+l*c),w=Ye(o+m*c,s+d,e+l*c),b=Ye(o-m*c,s+d,e-l*c);t.quadUV(v,f,w,b,[0,0],[1,0],[1,1],[0,1])}function Un(t,o,e,n,r,s,a,h,i,p,u=.024,m,l=.025){const c=Math.hypot(s,a)||1,d=s/c,v=a/c,f=v,w=-d;if(m){const b=Math.max(.014,u-.004);Bt(o(m),n+d*(b*.5+.002),r+v*(b*.5+.002),f,w,i+l*2,b,h-p*.5-l,h+p*.5+l)}ep(o(t.sign(e)),n+d*u,r+v*u,d,v,h,i,p)}function op(t,o,e,n,r,s,a){const h=Math.hypot(r,s)||1,i=r/h,p=s/h,u=-p,m=i,l=o(t.base.ironBlack),c=o(t.base.timberDark),d=1.65;for(const v of[-.72,.72]){const f=e+u*v,w=n+m*v;Bt(l,f+i*.2,w+p*.2,u,m,.055,.06,a-.06,a+.44),Bt(l,f-i*.22,w-p*.22,u,m,.055,.06,a-.06,a+.44),Bt(l,f-i*.01,w-p*.01,u,m,.05,.48,a+.41,a+.46),Bt(l,f+i*.02,w+p*.02,u,m,.045,.42,a+.61,a+.65),Bt(l,f+i*.2,w+p*.2,u,m,.045,.045,a+.44,a+.63),Zt(l,o0(f-i*.22,a+.42,w-p*.22),o0(f-i*.31,a+.86,w-p*.31),.022,.018,6)}Bt(l,e,n,u,m,d-.16,.04,a+.38,a+.42);for(const v of[.18,.06,-.06,-.18])Bt(c,e+i*v,n+p*v,u,m,d,.085,a+.44,a+.475);for(const[v,f]of[[-.24,.56],[-.27,.69],[-.3,.82]])Bt(c,e+i*v,n+p*v,u,m,d,.045,a+f-.04,a+f+.04)}function i2(t,o,e,n,r,s,a=1.36,h=1.02,i=1.32){const p=o(t.greyBin),u=o(t.base.ironBlack),m=o(t.base.steel),l=At(e,n),c=-s,d=r,v=.1;for(const b of[-a*.38,a*.38])for(const M of[-h*.36,h*.36]){const S=e+r*b+c*M,k=n+s*b+d*M;Bt(u,S,k,r,s,.18,.08,l-.01,l+v*2)}const f=l+v*1.8,w=l+i-.14;Bt(p,e,n,r,s,a,h,f,w,l),Bt(p,e,n,r,s,a+.08,h+.08,w-.08,w+.02,l);for(const b of[-a*.28,0,a*.28])Bt(p,e+r*b,n+s*b,r,s,.06,h+.05,f+.08,w-.08,l);Bt(u,e,n,r,s,a+.04,h+.04,w+.02,w+.12),Bt(u,e,n,r,s,a-.08,h-.14,w+.12,l+i);for(const b of[-1,1])Bt(m,e+r*(b*(a*.5+.05)),n+s*(b*(a*.5+.05)),r,s,.08,.08,w-.24,w-.16)}function sp(t,o,e,n,r,s,a,h,i,p,u){const m=o(t.plaster),l=o(t.base.glass),c=o(t.base.timberDark),d=o(t.base.ironGreen),v=p*.5,f=i+u-v,w=10;for(let M=0;M<w;M++){const S=-v+p*M/w,k=-v+p*(M+1)/w,z=(S+k)*.5,g=Math.sqrt(Math.max(0,v*v-z*z)),x=k-S+.004;Bt(l,e+r*z+a*.02,n+s*z+h*.02,r,s,x,.04,i+.03,f+g);const P=v+.07,A=Math.sqrt(Math.max(0,P*P-z*z));Bt(m,e+r*z+a*.04,n+s*z+h*.04,r,s,x+.01,.06,f+g,f+A)}Bt(m,e+a*.06,n+h*.06,r,s,p+.2,.12,i-.07,i+.02);for(const M of[-1,1])Bt(c,e+r*(M*(v+.02))+a*.03,n+s*(M*(v+.02))+h*.03,r,s,.05,.05,i,f);const b=.065;for(const M of[-.72,-.36,0,.36,.72]){const S=M*v,k=f+Math.sqrt(Math.max(0,v*v-S*S))-.02;Zt(d,o0(e+r*S+a*b,i+.01,n+s*S+h*b),o0(e+r*S+a*b,k,n+s*S+h*b),.012,.012,6)}for(const M of[i+.35,f])Zt(d,o0(e-r*v+a*b,M,n-s*v+h*b),o0(e+r*v+a*b,M,n+s*v+h*b),.012,.012,6)}function Fa(t,o,e,n,r,s,a,h,i,p,u,m=.22){const l=o(t.plaster),c=o(t.base.glass),d=o(t.base.ironBlack),v=o(t.base.timberDark),f=p*.5,w=Math.min(f,u*m),b=i+u-w,M=10;for(let S=0;S<M;S++){const k=-f+p*S/M,z=-f+p*(S+1)/M,g=(k+z)*.5,x=z-k+.004,P=g/f,A=b+w*Math.sqrt(Math.max(0,1-P*P));Bt(d,e+r*g+a*.018,n+s*g+h*.018,r,s,x,.036,i+.02,A),Bt(c,e+r*g+a*.032,n+s*g+h*.032,r,s,x,.022,i+.05,A-.03);const E=f+.08,j=g/E,I=b+(w+.08)*Math.sqrt(Math.max(0,1-j*j));Bt(l,e+r*g+a*.048,n+s*g+h*.048,r,s,x+.012,.08,A,I)}for(const S of[-1,1])Bt(l,e+r*(S*(f+.045))+a*.042,n+s*(S*(f+.045))+h*.042,r,s,.09,.075,i,b+.02),Bt(v,e+r*(S*(f-.02))+a*.038,n+s*(S*(f-.02))+h*.038,r,s,.036,.035,i+.03,b);Bt(v,e+a*.04,n+h*.04,r,s,.036,.035,i+.03,i+u-.04),Bt(l,e+a*.06,n+h*.06,r,s,p+.2,.12,i-.055,i+.015),Bt(d,e+a*.04,n+h*.04,r,s,p+.14,.04,i-.075,i-.055)}function np(t,o){const e=U2(),n=o(t.plaster),r=o(t.base.soil),[s,a]=e.s,h=e.wall*.5,i=e.o[0]-h,p=e.o[1]+h,u=(i+p)*.5,m=(l,c,d,v,f)=>{const w=k0(l[0],l[1]),b=k0(c[0],c[1]),M=At(w[0],w[1]),S=At(b[0],b[1]);S0(d,w,b,v,M-.3,M+f,S-.3,S+f)};m([s,i],[a,i],n,e.wall,e.height),m([s,p],[a,p],n,e.wall,e.height),m([s+h,i-h],[s+h,p+h],n,e.wall,e.height),m([a-h,i-h],[a-h,p+h],n,e.wall,e.height),m([s+h,u],[a-h,u],r,Math.abs(i-p)-e.wall,e.height-.06)}function ap(t,o,e){const n=o(t.base.ironBlack),r=o(t.base.steel),[s,a]=Zo.wall.points,h=gs(Zo.wall.top),i=.26,p=Math.max(1,Math.round(b1/12)),u=(a[0]-s[0])/b1,m=(a[1]-s[1])/b1,l=Array.from({length:p+1},(k,z)=>{const g=z/p,x=kt(s[0],a[0],g),P=kt(s[1],a[1],g),A=i*.5;return{u:g*b1,g:At(x,P),left:[x+m*A,P-u*A],right:[x-m*A,P+u*A]}}),c=(k,z,g,x,P,A)=>e.quadUV(Ye(k[0],z-.3,k[1]),Ye(x[0],P-.3,x[1]),Ye(x[0],h,x[1]),Ye(k[0],h,k[1]),[g,-.3],[A,-.3],[A,h-P],[g,h-z]);for(let k=0;k<p;k++){const z=l[k],g=l[k+1];c(g.left,g.g,g.u,z.left,z.g,z.u),c(z.right,z.g,z.u,g.right,g.g,g.u)}const d=l[0],v=l[p];c(d.left,d.g,0,d.right,d.g,i),c(v.right,v.g,0,v.left,v.g,i),$0(e,s,a,i+.08,h,h,.09);const f=Math.min(...l.map(k=>k.g))-.3;Mo(o(t.plaster),s,a,i,f,h);const w=hs.ax,b=hs.az,M=-hs.cx,S=-hs.cz;for(const k of[-2.5,-3.25,-4,-4.75,-5.5]){const[z,g]=io(k,i*.5),P=At(z,g)+.16,A=.24;Bt(e,z+M*.01,g+S*.01,w,b,A+.07,.03,P-.035,P+A+.035),Bt(n,z+M*.022,g+S*.022,w,b,A,.024,P,P+A);for(const E of[.33,.67])Bt(r,z+M*.034,g+S*.034,w,b,A-.02,.014,P+A*E-.01,P+A*E+.01)}}function rp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=Zo.gatehouse.ring,[a,h]=ka(s),i=At(a,h),p=Vs(s),u=i+Zo.gatehouse.height;Xo(e,e,s,p-.3,u,[],i),ya(n,s,p-.3,u,.14);const m=Ws(Es(s),!0);for(let l=0;l<m.length;l++){const c=m[l],d=m[(l+1)%m.length],v=d[0]-c[0],f=d[1]-c[1],w=Math.hypot(v,f),b=f/w,M=-v/w;Bt(r,(c[0]+d[0])*.5+b*.05,(c[1]+d[1])*.5+M*.05,v/w,f/w,w+.16,.16,u-.14,u-.03),$0(e,c,d,.3,u,u,.1)}for(const l of ps.windows){const c=s[l.face[0]],d=s[l.face[1]],v=d[0]-c[0],f=d[1]-c[1],w=Math.hypot(v,f),b=v/w,M=f/w;let S=f/w,k=-v/w;const z=kt(c[0],d[0],l.along),g=kt(c[1],d[1],l.along);(z-a)*S+(g-h)*k<0&&(S=-S,k=-k),sp(t,o,z,g,b,M,S,k,i+l.sill,l.width,l.height)}{const l=ps.plaque,c=s[l.face[0]],d=s[l.face[1]],v=d[0]-c[0],f=d[1]-c[1],w=Math.hypot(v,f),b=v/w,M=f/w;let S=f/w,k=-v/w;const z=kt(c[0],d[0],l.along),g=kt(c[1],d[1],l.along);(z-a)*S+(g-h)*k<0&&(S=-S,k=-k),ba(t.base.ceramicWhite,t.base.ceramicBlue,o,z,g,b,M,S,k,i+l.y,l.width,l.height)}for(const l of ps.wings){const c=l.from,d=l.to,v=At(c[0],c[1]),f=At(d[0],d[1]);S0(e,c,d,l.thickness,v-.3,v+l.heights[0],f-.3,f+l.heights[1],Math.min(v,f)),$0(e,c,d,l.thickness+.06,v+l.heights[0],f+l.heights[1],.07),Mo(n,c,d,l.thickness,v-.3,v+l.heights[0],f-.3,f+l.heights[1])}{const[l,c]=ps.plinth.at,[d,v]=ps.plinth.face,f=Math.hypot(d,v)||1,w=d/f,b=v/f,M=-b,S=w,k=At(l,c),z=ps.plinth.width,g=ps.plinth.height,x=ps.plinth.depth;Bt(e,l,c,M,S,z,x,k-.3,k+g,k),Bt(n,l,c,M,S,z-.16,x-.16,k-.3,k+g-.06,k),Bt(e,l,c,M,S,z+.08,x+.08,k+g,k+g+.06,k),Un(t,o,"picasso",l+w*(x*.5),c+b*(x*.5),w,b,k+g-.21,1.14,.24,.02,t.base.ceramicWhite,.012)}{const l=ps.pillar,[c,d]=[-111.8,-64.1],[v,f]=l.face,w=Math.hypot(v,f)||1,b=v/w,M=f/w,S=-M,k=b,z=At(c,d)+.22,g=.38,x=1.55;Bt(n,c,d,S,k,g,g,z-.5,z+x,z),Bt(n,c,d,S,k,g+.07,g+.07,z+x,z+x+.055,z);const P=c+b*(g*.5),A=d+M*(g*.5);ba(t.base.ironBlack,t.base.ceramicWhite,o,P,A,S,k,b,M,z+x*.68,g*.72,.22,.018),ba(t.base.ceramicWhite,t.disabledBlue,o,P,A,S,k,b,M,z+x*.48,g*.66,.13,.018)}{const l=[[-153,-43],[-138,-52],[-129,-57.1],[-121.6,-61.2],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-115.8,-65.25],[-113.6,-66.3]];for(let j=0;j+1<l.length;j++){const I=l[j],_=l[j+1],G=At(I[0],I[1]),T=At(_[0],_[1]),R=G+2.05,q=T+2.05;S0(e,I,_,.26,G-.35,R,T-.35,q,Math.min(G,T)),$0(e,I,_,.32,R,q,.07),Mo(n,I,_,.26,G-.35,R,T-.35,q)}const c=ps.juanGrisMouth,[d,v]=c.plaque.face,f=-v,w=d,[b,M]=c.plaque.at,S=At(b,M);Un(t,o,"juangris",b+d*.13,M+v*.13,d,v,S+c.plaque.y+.14,c.plaque.width,c.plaque.height,.025,t.base.ceramicWhite,.012);const[k,z]=c.planter.at,g=At(k,z);Bt(e,k,z,f,w,c.planter.width,c.planter.depth,g-.25,g+c.planter.height,g),Bt(o(t.base.soil),k,z,f,w,c.planter.width-.14,c.planter.depth-.14,g+c.planter.height-.04,g+c.planter.height+.02);const[x,P]=c.cctv.at,A=At(x,P),E=o(t.base.steel);Zt(E,o0(x,A-.2,P),o0(x,A+c.cctv.poleHeight+.6,P),.025,.022,8),Bt(o(t.base.painted),x+d*.1,P+v*.1,f,w,.14,.16,A+c.cctv.poleHeight+.48,A+c.cctv.poleHeight+.6)}{const l=o(t.base.ironBlack),c=o(t.base.glass),d=[-108.34,-73.47],v=.918,f=-.397,w=-.397,b=-.918,M=-w,S=-b,k=(K,dt)=>[d[0]+v*K+w*dt,d[1]+f*K+b*dt],z=k(4,4.4),g=k(30.5,4.4),x=At(z[0],z[1]),P=At(g[0],g[1]);S0(e,z,g,.26,x-.7,x+1.25,P-.7,P+1.25,Math.min(x,P)),$0(e,z,g,.32,x+1.25,P+1.25,.06),Mo(n,z,g,.26,x-.7,x+1.25,P-.7,P+1.25);const A=k(17.5,11.05),E=At(A[0],A[1]),j=24,I=8.5,_=7.4;Bt(e,A[0],A[1],v,f,j,I,E-1,E+_,E),Bt(n,A[0],A[1],v,f,j-.32,I-.32,E-1,E+_-.1,E);const G=k(17.5-j*.5,6.8),T=k(17.5+j*.5,6.8),R=k(17.5-j*.5,15.3),q=k(17.5+j*.5,15.3),W=E+_+.42;for(const[K,dt]of[[G,T],[T,q],[q,R],[R,G]])S0(e,K,dt,.3,E+_-.05,W),$0(e,K,dt,.38,W,W,.07);const C=k(25.2,11.4),N=_+1.35;Bt(e,C[0],C[1],v,f,7.2,7.6,E+_-.2,E+N,E),Bt(e,C[0],C[1],v,f,7.46,7.86,E+N,E+N+.08,E);const V=k(22.6,6.8),B=At(V[0],V[1]);Bt(l,V[0]+M*.03,V[1]+S*.03,v,f,2.35,.08,B-.05,B+2.55),Bt(e,V[0]+M*.08,V[1]+S*.08,v,f,2.65,.14,B+2.55,B+2.75),Bt(l,V[0]+M*.03,V[1]+S*.03,v,f,1.85,.08,B+3.45,B+5.75),Bt(c,V[0]+M*.05,V[1]+S*.05,v,f,1.68,.04,B+3.5,B+5.68),Bt(e,V[0]+M*.34,V[1]+S*.34,v,f,2.25,.68,B+3.28,B+3.45);const F=[V[0]-v*1.05+M*.62,V[1]-f*1.05+S*.62],H=[V[0]+v*1.05+M*.62,V[1]+f*1.05+S*.62];Zt(l,o0(F[0],B+4.42,F[1]),o0(H[0],B+4.42,H[1]),.022,.022,6);for(let K=0;K<=6;K++){const dt=K/6,vt=kt(F[0],H[0],dt),Dt=kt(F[1],H[1],dt);Zt(l,o0(vt,B+3.45,Dt),o0(vt,B+4.42,Dt),.012,.012,5)}for(const K of[10.5,16.5]){const dt=k(K,6.8);Fa(t,o,dt[0],dt[1],v,f,M,S,E+4.15,1.25,1.35,.16)}}}function cp(t,o,e){const n=o(t.plaster),r=o(t.binDado),s=o(t.concrete),a=o(t.base.timberGreen),h=o(t.base.ironGreen),i=o(t.base.ironBlack),p=o(t.base.steel),u=o(t.base.lifeRing),m=o(t.base.glass),l=o(t.base.painted),c=wo.binYard,d=c.front[0],v=c.front[1],f=c.northEnd[1],w=c.southEnd[1],b=c.roadFace[0],M=c.roadFace[1],S=At((d[0]+v[0])*.5,(d[1]+v[1])*.5),k=S+2.65,z=c.thickness;Xo(s,s,[d,v,f,b,M],S-.3,S+.02,[],S);{const[P,A]=io(-11,-1.6),[E,j]=io(-3,-1.6);S0(i,[P,A],[E,j],.12,S-.02,S+.03)}const x=(P,A,E)=>{const j=Math.hypot(A[0]-P[0],A[1]-P[1])||1;return[P[0]+(A[0]-P[0])*E/j,P[1]+(A[1]-P[1])*E/j]};{const P=Math.hypot(v[0]-d[0],v[1]-d[1]),A=(v[0]-d[0])/P,E=(v[1]-d[1])/P,j=E,I=-A,_=c.doorway.at-c.doorway.width*.5,G=c.doorway.at+c.doorway.width*.5,T=S+c.doorway.height,R=x(d,v,_),q=x(d,v,G);S0(e,d,R,z,S-.3,k,S-.3,k,S,e,r),S0(e,q,v,z,S-.3,k,S-.3,k,S,e,r),S0(e,R,q,z,T,k,T,k,S,e,r),$0(e,d,v,z+.06,k,k,.07),Mo(n,d,R,z,S-.3,k),Mo(n,q,v,z,S-.3,k),Mo(n,R,q,z,T,k);const W=x(d,v,c.doorway.at);Bt(i,W[0],W[1],A,E,c.doorway.width,.08,S-.05,T);for(const N of[-1,1]){const V=N*(c.doorway.width*.25);Bt(a,W[0]+A*V+j*.03,W[1]+E*V+I*.03,A,E,c.doorway.width*.48,.05,S+.02,T-.02),Bt(p,W[0]+A*(N*.08)+j*.065,W[1]+E*(N*.08)+I*.065,A,E,.025,.035,S+.95,S+1.15)}const C=(N,V)=>{const[B,F]=x(d,v,N);return[B+j*(z*.5),F+I*(z*.5),S+V]};{const[N,V,B]=C(5.5,1.93);Un(t,o,"rubbish",N,V,j,I,B,.72,.92,.026,t.base.steel,.018)}{const[N,V,B]=C(7.6,1.69);Un(t,o,"moto-p",N,V,j,I,B,.54,.54,.022,t.base.ceramicWhite,.008)}{const[N,V,B]=C(8.9,1.28);Bt(u,N+j*.09,V+I*.09,A,E,.37,.18,B-.38,B+.38),Bt(m,N+j*.185,V+I*.185,A,E,.16,.02,B+.04,B+.24);const[F,H,K]=C(8.95,2.06);Un(t,o,"extintor",F,H,j,I,K,.26,.34,.022,t.base.ceramicWhite,.008)}for(const N of[6.3,7.35,8.4]){const[V,B]=x(d,v,N),F=At(V,B),H=.76,K=.16,dt=V+j*(z*.5),vt=B+I*(z*.5);Bt(i,dt+j*.009,vt+I*.009,A,E,H,.02,F+.005,F+K),Bt(e,dt+j*.02,vt+I*.02,A,E,H+.16,.032,F+K,F+K+.04);for(const Dt of[-1,1])Bt(e,dt+A*(Dt*(H*.5+.045))+j*.02,vt+E*(Dt*(H*.5+.045))+I*.02,A,E,.09,.032,F-.02,F+K+.04)}{const[N,V,B]=C(3.24,1.97);Bt(l,N+j*.06,V+I*.06,A,E,.3,.12,B-.23,B+.23),Bt(u,N+j*.115,V+I*.115,A,E,.2,.02,B-.15,B+.15)}{const[N,V]=x(d,v,9.1);Bt(e,N+j*(z*.5+.25),V+I*(z*.5+.25),A,E,1,.5,S-.25,S+.45,S),Bt(o(t.base.soil),N+j*(z*.5+.25),V+I*(z*.5+.25),A,E,.86,.36,S+.41,S+.46)}}{const P=Math.min(At(v[0],v[1]),At(f[0],f[1]));S0(e,v,f,z,P-.3,k,P-.3,k,S,e,r),$0(e,v,f,z+.06,k,k,.07),Mo(n,v,f,z,P-.3,k)}{const P=At(d[0],d[1]),A=At(w[0],w[1]);S0(e,d,w,z,P-.3,k,A-.3,k,S,r,e),$0(e,d,w,z+.06,k,k,.07),Mo(n,d,w,z,P-.3,k,A-.3,k)}{const P=b[0]-f[0],A=b[1]-f[1],E=Math.hypot(P,A),j=P/E,I=A/E,_=-I,G=j,T=[f[0]+_*.16,f[1]+G*.16],R=[b[0]+_*.16,b[1]+G*.16];S0(r,T,R,.06,S-.05,Math.min(k,gs(Zo.wall.top)),S-.05,Math.min(k,gs(Zo.wall.top)),S,r,r);const[q,W]=io(-.75,-.2);ba(t.base.ironBlack,t.base.ceramicWhite,o,q,W,j,I,_,G,S+1.45,.7,.68)}{const P=Math.hypot(M[0]-b[0],M[1]-b[1]),A=(M[0]-b[0])/P,E=(M[1]-b[1])/P,j=E,I=-A,_=Math.min(At(b[0],b[1]),At(M[0],M[1])),G=c.streetDoor,T=Math.max(.02,G.at-G.width*.5),R=Math.min(P-.02,G.at+G.width*.5),q=x(b,M,T),W=x(b,M,R),C=_+G.height;T>.05&&(S0(e,b,q,z,_-.3,k,_-.3,k,S,e,r),Mo(n,b,q,z,_-.3,k)),P-R>.05&&(S0(e,W,M,z,_-.3,k,_-.3,k,S,e,r),Mo(n,W,M,z,_-.3,k)),S0(e,q,W,z,C,k,C,k,S,e,r),$0(e,b,M,z+.06,k,k,.07),Mo(n,q,W,z,C,k);const N=x(b,M,G.at);Bt(i,N[0],N[1],A,E,G.width,.08,_-.05,C),Bt(a,N[0]+j*(z*.5+.04),N[1]+I*(z*.5+.04),A,E,G.width+.1,.06,_+.02,C+.02);for(let H=-3;H<=3;H++){const K=H*(G.width/7);Bt(h,N[0]+A*K+j*(z*.5+.075),N[1]+E*K+I*(z*.5+.075),A,E,.03,.018,_+.04,C)}const V=[b[0]-A*1.65+j*(z*.5+.09),b[1]-E*1.65+I*(z*.5+.09)],B=[M[0]-A*.35+j*(z*.5+.09),M[1]-E*.35+I*(z*.5+.09)];S0(i,V,B,.14,C+.02,C+.14);for(const H of[-.52,.52])Bt(p,N[0]+A*H+j*(z*.5+.08),N[1]+E*H+I*(z*.5+.08),A,E,.09,.08,C-.04,C+.09);const F=x(b,M,1.9);Bt(l,F[0]+j*(z*.5+.04),F[1]+I*(z*.5+.04),A,E,.14,.08,_+1.15,_+1.38),Bt(i,F[0]+j*(z*.5+.07),F[1]+I*(z*.5+.07),A,E,.16,.14,_+2.38,_+2.52)}{const P=d,A=[-41.6,30.35],E=At(P[0],P[1]),j=At(A[0],A[1]),I=2.05,_=1.55;S0(e,P,A,.24,E-.3,E+I,j-.3,j+_,Math.min(E,j)),$0(e,P,A,.3,E+I,j+_,.07),Mo(n,P,A,.24,E-.3,E+I,j-.3,j+_);const G=A[0]-P[0],T=A[1]-P[1],R=Math.hypot(G,T),q=G/R,W=T/R,C=-W,N=q,V=o(t.base.pot),B=o(t.base.soil),F=o(t.leaf);F.seed=.65;for(let H=0;H<5;H++){const K=.14+H*.18,dt=kt(P[0],A[0],K)+C*.2,vt=kt(P[1],A[1],K)+N*.2,Tt=At(dt,vt)+1.05+H%2*.26;Bt(V,dt,vt,q,W,.2,.16,Tt-.16,Tt-.04),Bt(V,dt,vt,q,W,.26,.2,Tt-.04,Tt+.06),Bt(B,dt,vt,q,W,.21,.15,Tt+.04,Tt+.08),Bt(F,dt+C*.02,vt+N*.02,q,W,.24,.18,Tt+.07,Tt+.24)}}}function ip(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.maroonMetal),a=o(t.base.ironBlack),h=o(t.base.ironGreen),i=o(t.greyBin),p=o(t.base.steel),u=o(t.base.timberDark),m=o(t.base.timberBench),l=o(t.base.painted),c=wo.recess.points,d=gs(wo.recess.top);for(let v=0;v+1<c.length;v++){const f=c[v],w=c[v+1],b=At(f[0],f[1]),M=At(w[0],w[1]);S0(e,f,w,wo.recess.thickness,b-.3,d,M-.3,d,Math.min(b,M)),$0(e,f,w,wo.recess.thickness+.06,d,d,.07)}{const v=c[0],f=c[1],w=f[0]-v[0],b=f[1]-v[1],M=Math.hypot(w,b),S=w/M,k=b/M,z=k,g=-S,x=[v[0]+S*.65+z*.34,v[1]+k*.65+g*.34],P=[f[0]-S*.75+z*.34,f[1]-k*.75+g*.34],A=At(x[0],x[1])+.12,E=At(P[0],P[1])+.12,j=.44;S0(e,x,P,.42,A-.3,A+j,E-.3,E+j,Math.min(A,E)),$0(e,x,P,.5,A+j,E+j,.07),Mo(n,x,P,.42,A-.3,A+j,E-.3,E+j);for(const I of[.16,.22]){const _=v[0]+S*.155+z*I,G=v[1]+k*.155+g*I;Zt(l,o0(_,A-.1,G),o0(_,d-.04,G),.02,.02,8)}}{const v=wo.buildings[0],f=v.ring,w=gs(v.top),b=Vs(f),[M,S]=ka(f),k=At(M,S)+.12;Xo(n,n,f,b-.3,w,[],k);const z=Ws(Es(f),!0),g=z.map(([K,dt])=>{const vt=K-M,Dt=dt-S,Tt=Math.hypot(vt,Dt)||1;return[K+vt/Tt*.18,dt+Dt/Tt*.18]}),x=z.map(([K,dt])=>[kt(K,M,.32),kt(dt,S,.32)]);Xo(r,r,g,w-.06,w+.05);for(let K=0;K<g.length;K++){const dt=(K+1)%g.length;r.quad(Ye(g[dt][0],w+.05,g[dt][1]),Ye(g[K][0],w+.05,g[K][1]),Ye(x[K][0],w+.24,x[K][1]),Ye(x[dt][0],w+.24,x[dt][1]))}r.horizontal(x,w+.24,!0);const P=f[3],A=f[2],E=A[0]-P[0],j=A[1]-P[1],I=Math.hypot(E,j),_=E/I,G=j/I,T=G,R=-_,q=Math.min(At(P[0],P[1]),At(A[0],A[1]))+.12,W=(K,dt,vt,Dt)=>{const Tt=P[0]+_*K,Ct=P[1]+G*K,jt=Math.min(q+vt,w-.16);Bt(a,Tt+T*.02,Ct+R*.02,_,G,dt+.08,.05,q,jt+.04,q),Bt(s,Tt+T*.036,Ct+R*.036,_,G,dt,.04,q+.02,jt,q),Dt&&Bt(a,Tt+T*.058,Ct+R*.058,_,G,.03,.02,q+.02,jt),ba(t.base.ironBlack,t.yellowBin,o,Tt+_*(dt*.26)+T*.055,Ct+G*(dt*.26)+R*.055,_,G,T,R,(q+jt)*.56,.18,.22,.018)};W(1.42,1.78,2.04,!0),W(3.38,.94,1.88,!1);const C=f[0],N=f[1],V=1.15,B=8,F=[.06,.35,.65,.94],H=[];for(const K of F){const dt=[kt(P[0],A[0],K),kt(P[1],A[1],K)],vt=[kt(C[0],N[0],K),kt(C[1],N[1],K)],Dt=[];for(let Tt=0;Tt<=B;Tt++){const Ct=Tt/B,jt=w+.1+Math.sin(Ct*Math.PI)*V;Dt.push(o0(kt(dt[0],vt[0],Ct),jt,kt(dt[1],vt[1],Ct)))}H.push(Dt);for(let Tt=0;Tt<B;Tt++)Zt(h,Dt[Tt],Dt[Tt+1],.018,.018,6)}for(let K=1;K<B;K++)for(let dt=0;dt+1<H.length;dt++)Zt(h,H[dt][K],H[dt+1][K],.01,.01,5)}{const[v,f]=wo.serviceGate.points,w=Math.min(At(v[0],v[1]),At(f[0],f[1]))+.12,b=w+wo.serviceGate.height,M=f[0]-v[0],S=f[1]-v[1],k=Math.hypot(M,S),z=M/k,g=S/k,x=g,P=-z,A=(v[0]+f[0])*.5,E=(v[1]+f[1])*.5;Bt(i,A,E,z,g,k,.08,w-.2,b),Bt(a,A+x*.045,E+P*.045,z,g,.035,.025,w,b),Bt(p,A+x*.045,E+P*.045,z,g,k+.06,.03,b-.05,b+.02)}{const v=wo.buildings[1],f=v.ring,w=gs(v.top),b=Vs(f),[M,S]=ka(f),k=At(M,S)+.12;Xo(n,n,f,b-.3,w,[],k);const z=Ws(Es(f),!0);for(let q=0;q<z.length;q++)$0(n,z[q],z[(q+1)%z.length],.24,w,w,.06);const g=f[3],x=f[2],P=x[0]-g[0],A=x[1]-g[1],E=Math.hypot(P,A),j=P/E,I=A/E,_=I,G=-j,T=(g[0]+x[0])*.5,R=(g[1]+x[1])*.5;Bt(a,T+_*.02,R+G*.02,j,I,.86,.04,k+.4,w-.25),Bt(i,T+_*.036,R+G*.036,j,I,.78,.03,k+.44,w-.29)}{const[v,f]=wo.slattedGate.points,w=At(v[0],v[1]),b=At(f[0],f[1]),M=wo.slattedGate.height,S=f[0]-v[0],k=f[1]-v[1],z=Math.hypot(S,k),g=S/z,x=k/z,P=x,A=-g;S0(u,v,f,.08,w-.3,w+M,b-.3,b+M);const E=4;for(let I=0;I<=E;I++){const _=I/E,G=kt(v[0],f[0],_),T=kt(v[1],f[1],_),R=kt(w,b,_);Bt(a,G,T,g,x,.09,.14,R-.3,R+M+.04)}const j=15;for(let I=0;I<j;I++){const _=.12+I/j*(M-.2),G=[v[0]+P*.055,v[1]+A*.055],T=[f[0]+P*.055,f[1]+A*.055];S0(m,G,T,.03,w+_,w+_+.09,b+_,b+_+.09)}}}function lp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.sandstone),h=o(t.concrete),i=o(t.base.ironBlack),p=o(t.base.ironGreen),u=o(t.base.steel),m=o(t.base.glass),l=o(t.base.timberDark),c=o(t.breezeBlock),d=Ki.buildings,v=k=>d.find(z=>z.id===k),f=wo.hotelWing.ring,w=gs(wo.hotelWing.top),b=Vs(f);Xo(e,r,f,b-.35,w,[],b),ya(n,f,b-.35,w,.14);{const k=f[2],z=f[1],g=z[0]-k[0],x=z[1]-k[1],P=Math.hypot(g,x),A=g/P,E=x/P,j=-E,I=A;Bt(s,(k[0]+z[0])*.5+j*.08,(k[1]+z[1])*.5+I*.08,A,E,P+.2,.24,w-.14,w+.08);{const R=[k[0]+A*6+j*.14,k[1]+E*6+I*.14],q=[k[0]+A*27+j*.14,k[1]+E*27+I*.14],W=At(R[0],R[1]),C=At(q[0],q[1]);S0(a,R,q,.26,W-.3,W+.72,C-.3,C+.72,Math.min(W,C)),$0(h,R,q,.32,W+.72,C+.72,.05)}const _=Lc.features.find(R=>R.id==="picasso-stone-plinth");if(_){const[R,q]=_.points,W=At(R[0],R[1]),C=At(q[0],q[1]);S0(a,R,q,.24,W-.3,W+_.height,C-.3,C+_.height,Math.min(W,C)),$0(h,R,q,.3,W+_.height,C+_.height,.05)}{const R=Lc.ramp.ring,q=Vs(R),W=q+Lc.ramp.rise,C=R[0],N=R[1],V=R[3],B=4;for(let K=0;K<B;K++){const dt=K/B,vt=(K+1)/B,Dt=kt(q+.16,W,vt),Tt=[kt(C[0],N[0],dt),kt(C[1],N[1],dt)],Ct=[kt(C[0],N[0],vt),kt(C[1],N[1],vt)],jt=[kt(V[0],R[2][0],vt),kt(V[1],R[2][1],vt)],Ht=[kt(V[0],R[2][0],dt),kt(V[1],R[2][1],dt)];No(h,[Ye(Tt[0],Dt,Tt[1]),Ye(Ht[0],Dt,Ht[1]),Ye(jt[0],Dt,jt[1]),Ye(Ct[0],Dt,Ct[1])],0,q-.25)}const F=o0(C[0],q+.96,C[1]),H=o0(N[0],W+.96,N[1]);Zt(i,F,H,.02,.02,8),Zt(i,o0(C[0],q+.52,C[1]),o0(N[0],W+.52,N[1]),.014,.014,6);for(let K=0;K<=3;K++){const dt=K/3,vt=kt(C[0],N[0],dt),Dt=kt(C[1],N[1],dt),Tt=kt(q,W,dt);Zt(i,o0(vt,Tt-.1,Dt),o0(vt,Tt+.96,Dt),.018,.018,6)}}const G=I,T=-j;for(const R of[10,13.8,17.6,21.4,25.2,29,32.8,36.6]){const q=k[0]+A*R,W=k[1]+E*R,C=w-1.06,N=1.65,V=1.1,B=N*.5,F=V*.5;Bt(e,q+j*.032,W+I*.032,A,E,N+.14,.06,C+F,C+F+.055),Bt(e,q+j*.032,W+I*.032,A,E,N+.14,.06,C-F-.055,C-F);for(const dt of[-1,1])Bt(e,q+A*(dt*(B+.035))+j*.032,W+E*(dt*(B+.035))+I*.032,A,E,.07,.06,C-F,C+F);const H=q+j*.024,K=W+I*.024;c.quadUV(Ye(H-G*B,C-F,K-T*B),Ye(H+G*B,C-F,K+T*B),Ye(H+G*B,C+F,K+T*B),Ye(H-G*B,C+F,K-T*B),[0,0],[N,0],[N,V],[0,V])}{const W=At(-18.6,36.2),C=5.25;Bt(h,-18.6,36.2,A,E,.34,.34,W-.2,W+.18),Zt(p,o0(-18.6,W+.14,36.2),o0(-18.6,W+1.4,36.2),.07,.056,8),Zt(u,o0(-18.6,W+1.38,36.2),o0(-18.6,W+C,36.2),.054,.038,8);const N=o0(-18.6+j*.85,W+C+.24,36.2+I*.85);Zt(u,o0(-18.6,W+C-.06,36.2),N,.024,.018,6),Bt(i,N.x+j*.14,N.z+I*.14,A,E,.22,.36,N.y-.04,N.y+.06),Bt(o(t.base.ceramicWhite),N.x+j*.14,N.z+I*.14,A,E,.16,.26,N.y-.06,N.y-.035)}}const M=v("6465301UF1366N_part2");if(M){const k=M.ring,z=Vs(k),g=gs(3.15);Xo(e,e,k,z-.35,g,[],z),ya(n,k,z-.35,g,.14);const x=Ws(Es(k),!0),[P,A]=ka(x),E=x.map(([_,G])=>{const T=_-P,R=G-A,q=Math.hypot(T,R)||1;return[_+T/q*.34,G+R/q*.34]});Xo(e,h,E,g-.18,g+.06);const j=k[7],I=k[0];Zt(u,o0(j[0],g+.95,j[1]),o0(I[0],g+.95,I[1]),.02,.02,6);for(let _=0;_<=5;_++){const G=_/5,T=kt(j[0],I[0],G),R=kt(j[1],I[1],G);Zt(u,o0(T,g,R),o0(T,g+.95,R),.016,.016,6)}if(x.length>=4){const _=x[2],G=x[3],T=G[0]-_[0],R=G[1]-_[1],q=Math.hypot(T,R)||1,W=T/q,C=R/q,N=R/q,V=-T/q;{const B=kt(_[0],G[0],.35),F=kt(_[1],G[1],.35),H=At(B,F),K=1.56,dt=2.08;Bt(i,B+N*.018,F+V*.018,W,C,K+.08,.036,H-.05,H+dt+.04),Bt(u,B+N*.032,F+V*.032,W,C,K,.032,H+.01,H+dt-.01);const vt=11;for(let Dt=0;Dt<vt;Dt++){const Tt=kt(-K*.46,K*.46,Dt/(vt-1));Bt(Dt%2===0?o(t.base.painted):u,B+W*Tt+N*.052,F+C*Tt+V*.052,W,C,.045,.016,H+.03,H+dt-.03)}Bt(i,B+N*.058,F+V*.058,W,C,.024,.016,H+.02,H+dt-.02),Bt(i,B+W*.08+N*.068,F+C*.08+V*.068,W,C,.035,.03,H+.96,H+1.12)}{const B=kt(_[0],G[0],.78),F=kt(_[1],G[1],.78),H=At(B,F),K=.72,dt=.86,vt=H+.52;Bt(i,B+N*.018,F+V*.018,W,C,K+.05,.034,vt-.025,vt+dt+.025);for(let Dt=0;Dt<9;Dt++){const Tt=kt(vt+.05,vt+dt-.05,Dt/8);Bt(u,B+N*.038,F+V*.038,W,C,K-.02,.022,Tt-.018,Tt+.018)}}}{const _=hs.ax,G=hs.az;i2(t,o,-10.1,49.2,_,G,1.38,1.04,1.34),i2(t,o,-9.1,50.6,_,G,1.38,1.04,1.34)}}const S=v("6465301UF1366N_part4");if(S){const k=S.ring,z=Vs(k),g=gs(12.8);Xo(e,h,k,z-.4,g,[],z),ya(n,k,z-.4,g,.16);const x=Ws(Es(k),!0);for(let T=0;T<x.length;T++){const R=x[T],q=x[(T+1)%x.length];S0(e,R,q,.32,g-.05,g+.55),$0(s,R,q,.4,g+.55,g+.55,.08)}const P=(T,R,q,W,C,N)=>{const V=R[0]-T[0],B=R[1]-T[1],F=Math.hypot(V,B),H=V/F,K=B/F,dt=[gs(4.1),gs(6.95),gs(9.8)],vt=(F-1.6)/C;for(const Ct of dt){const jt=(T[0]+R[0])*.5+q*(N*.5),Ht=(T[1]+R[1])*.5+W*(N*.5);Bt(e,jt,Ht,H,K,F-.25,N,Ct-.24,Ct),Bt(h,jt,Ht,H,K,F-.4,N-.08,Ct-.27,Ct-.235);const fe=Ct+.09,Et=Ct+1.04,ae=T[0]+H*.3+q*(N-.06),ve=T[1]+K*.3+W*(N-.06),ee=R[0]-H*.3+q*(N-.06),Ut=R[1]-K*.3+W*(N-.06);Zt(u,o0(ae,Et,ve),o0(ee,Et,Ut),.024,.024,6),Zt(u,o0(ae,fe,ve),o0(ee,fe,Ut),.016,.016,6);const Pe=Math.floor((F-.6)/.28);for(let ie=0;ie<=Pe;ie++){const Kt=ie/Pe,Ae=kt(ae,ee,Kt),je=kt(ve,Ut,Kt),Xe=ie%12===0?.02:.01;Zt(u,o0(Ae,Ct,je),o0(Ae,Et,je),Xe,Xe,4)}for(let ie=0;ie<=C;ie++){const Kt=.8+ie*vt,Ae=T[0]+H*Kt+q*(N*.48),je=T[1]+K*Kt+W*(N*.48);if(Bt(e,Ae,je,H,K,.2,N*.94,Ct,Ct+2.68),Bt(n,Ae,je,H,K,.05,N*.75,Ct+.06,Ct+2.55),ie<C){const Xe=.8+(ie+.5)*vt,Qt=T[0]+H*Xe,Ot=T[1]+K*Xe,et=vt*.74;Bt(h,Qt+q*.018,Ot+W*.018,H,K,vt-.22,.035,Ct,Ct+2.64),Bt(i,Qt+q*.032,Ot+W*.032,H,K,et+.04,.04,Ct+.01,Ct+2.24),Bt(m,Qt+q*.056,Ot+W*.056,H,K,et-.04,.025,Ct+.04,Ct+2.19),Bt(l,Qt+q*.072,Ot+W*.072,H,K,et+.06,.055,Ct+2.18,Ct+2.25),Bt(l,Qt+q*.072,Ot+W*.072,H,K,et+.06,.055,Ct,Ct+.05);for(const zt of[-.5,-.16,.16,.5])Bt(l,Qt+H*(zt*et)+q*.074,Ot+K*(zt*et)+W*.074,H,K,.052,.055,Ct+.04,Ct+2.2)}}}const Dt=(T[0]+R[0])*.5+q*(N*.52),Tt=(T[1]+R[1])*.5+W*(N*.52);Bt(e,Dt,Tt,H,K,F-.15,N+.12,g-.26,g),Bt(h,Dt,Tt,H,K,F-.3,N,g-.29,g-.255)},A=[-20.86,10.89],E=[11.55,48.76],j=Math.hypot(E[0]-A[0],E[1]-A[1]);P(A,E,-37.87/j,(E[0]-A[0])/j,11,1.65);const I=[-20,10.16],_=[-9.34,1.2],G=Math.hypot(_[0]-I[0],_[1]-I[1]);P(I,_,(_[1]-I[1])/G,-10.66/G,3,1.35)}}function hp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.base.ironBlack),a=o(t.base.steel),h=o(t.base.painted),i=o(t.base.timberDark),p=o(t.base.awning);{const[u,m]=xn.tower.centre,l=xn.tower.turn*Math.PI/180,c=Math.cos(l),d=Math.sin(l),v=gs(xn.tower.top),f=At(u,m),w=f-.55,b=2.7*.5,M=2.15*.5,S=(G,T,R)=>[u+G*c-T*d,R,m+G*d+T*c],k=[[-1,-1],[1,-1],[1,1],[-1,1]],z=k.map(([G,T])=>S(G*b,T*b,w)),g=k.map(([G,T])=>S(G*M,T*M,v));for(let G=0;G<4;G++){const T=(G+1)%4;e.quadUV(z[T],z[G],g[G],g[T],[0,w-f],[2.7,w-f],[2.42,v-f],[.28,v-f])}e.quad(g[0],g[3],g[2],g[1]),e.quad(z[0],z[1],z[2],z[3]),Bt(n,u,m,c,d,1.85,1.85,w,v-.12,f),Bt(e,u,m,c,d,2.3,2.3,v-.16,v+.06);const x=v-1.56,P=v-.34,A=((x+P)*.5-w)/(v-w),E=kt(b,M,A),j=[{nx:d,nz:-c,tx:c,tz:d},{nx:c,nz:d,tx:-d,tz:c},{nx:-d,nz:c,tx:-c,tz:-d},{nx:-c,nz:-d,tx:d,tz:-c}];for(const G of j)for(const T of[-.36,0,.36]){const R=u+G.nx*(E+.012)+G.tx*T,q=m+G.nz*(E+.012)+G.tz*T;Bt(s,R+G.nx*.008,q+G.nz*.008,G.tx,G.tz,.13,.036,x,P);for(const W of[-1,1])Bt(e,R+G.tx*(W*.088)+G.nx*.032,q+G.tz*(W*.088)+G.nz*.032,G.tx,G.tz,.048,.075,x-.04,P+.04);Bt(e,R+G.nx*.034,q+G.nz*.034,G.tx,G.tz,.224,.078,P,P+.05),Bt(e,R+G.nx*.034,q+G.nz*.034,G.tx,G.tz,.224,.078,x-.05,x)}const I=v+2.85;Bt(a,u,m,c,d,.24,.24,v+.04,v+.12),Zt(a,o0(u,v+.06,m),o0(u,I,m),.032,.018,8);const _=(G,T,R,q,W)=>{const C=-R,N=T;Zt(a,o0(u-T*q*.4,G,m-R*q*.4),o0(u+T*q*.6,G,m+R*q*.6),.014,.012,6);for(let V=0;V<W;V++){const B=V/(W-1),F=u+T*kt(-q*.38,q*.56,B),H=m+R*kt(-q*.38,q*.56,B),K=kt(.44,.19,B);Zt(a,o0(F-C*K,G,H-N*K),o0(F+C*K,G,H+N*K),.009,.009,5)}};_(v+1.88,c,d,1.35,6),_(v+2.58,-d,c,1.05,5)}{const u=E1.ninetyMiles,m=u.ring,l=gs(u.top),c=Vs(m);Xo(e,e,m,c-.55,l,[],c),ya(n,m,c-.55,l,.14);const d=Ws(Es(m),!0);for(let G=0;G<d.length;G++){const T=d[G],R=d[(G+1)%d.length];$0(e,T,R,.28,l,l,.08)}const v=m[0],f=m[1],w=f[0]-v[0],b=f[1]-v[1],M=Math.hypot(w,b),S=w/M,k=b/M,[z,g]=ka(m);let x=b/M,P=-w/M;((v[0]+f[0])*.5-z)*x+((v[1]+f[1])*.5-g)*P<0&&(x=-x,P=-P);const A=E1.sign,E=v[0]+S*A.along,j=v[1]+k*A.along;Un(t,o,"90miles",E,j,x,P,l-A.below-A.height*.5,A.width,A.height,.032,t.base.ironBlack,.02);const I=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[5.41,78.23]],_=[2.45,2.2,2];for(let G=0;G+1<I.length;G++){const T=I[G],R=I[G+1],q=At(T[0],T[1]),W=At(R[0],R[1]),C=_[G];S0(e,T,R,.26,q-.55,q+C,W-.55,W+C,Math.min(q,W)),$0(e,T,R,.32,q+C,W+C,.07),Mo(n,T,R,.26,q-.55,q+C,W-.55,W+C);const N=R[0]-T[0],V=R[1]-T[1],B=Math.hypot(N,V),F=N/B,H=V/B,K=H,dt=-F,vt=(T[0]+R[0])*.5,Dt=(T[1]+R[1])*.5,Tt=(q+W)*.5;if(G===0){Bt(s,vt+K*.132,Dt+dt*.132,F,H,1.42,.045,Tt-.08,Tt+2.1);for(const ve of[-1,1])Bt(h,vt+F*(ve*.33)+K*.15,Dt+H*(ve*.33)+dt*.15,F,H,.62,.036,Tt-.02,Tt+2.04);Bt(e,vt+K*.165,Dt+dt*.165,F,H,1.56,.075,Tt+2.1,Tt+2.2);const Ct=1.45,jt=.98,Ht=[vt-F*Ct+K*.14,Dt-H*Ct+dt*.14],fe=[vt+F*Ct+K*.14,Dt+H*Ct+dt*.14],Et=[fe[0]+K*jt,fe[1]+dt*jt],ae=[Ht[0]+K*jt,Ht[1]+dt*jt];No(p,[Ye(Ht[0],Tt+2.38,Ht[1]),Ye(fe[0],Tt+2.38,fe[1]),Ye(Et[0],Tt+2.04,Et[1]),Ye(ae[0],Tt+2.04,ae[1])],.055),S0(p,ae,Et,.035,Tt+1.88,Tt+2.04),Zt(s,o0(ae[0],Tt+2,ae[1]),o0(Et[0],Tt+2,Et[1]),.018,.018,6);for(const[ve,ee]of[[Ht,ae],[fe,Et]])Zt(s,o0(ve[0],Tt+2.06,ve[1]),o0(ee[0],Tt+2,ee[1]),.014,.014,6),Zt(s,o0(ve[0],Tt+1.72,ve[1]),o0(ee[0],Tt+2,ee[1]),.012,.012,6)}else G===1&&(Bt(s,vt+K*.132,Dt+dt*.132,F,H,1.08,.05,Tt-.08,Tt+1.92),Bt(i,vt+K*.15,Dt+dt*.15,F,H,.98,.04,Tt-.02,Tt+1.88))}}{const u=E1.gardenWall,m=u.points;for(let l=0;l+1<m.length;l++){const c=m[l],d=m[l+1],v=At(c[0],c[1]),f=At(d[0],d[1]);S0(e,c,d,u.thickness,v-.45,v+u.height,f-.45,f+u.height,Math.min(v,f)),$0(e,c,d,u.thickness+.06,v+u.height,f+u.height,.07),Mo(n,c,d,u.thickness,v-.45,v+u.height,f-.45,f+u.height)}for(const l of[m[0],m[m.length-1]]){const c=At(l[0],l[1]);Bt(e,l[0],l[1],1,0,.34,.34,c-.45,c+u.height+.12,c),Bt(r,l[0],l[1],1,0,.4,.4,c+u.height+.12,c+u.height+.18)}}}function dp(t,o,e){const n=o(t.plaster),r=o(t.base.terracotta),s=o(t.concrete),a=o(t.sandstone),h=o(t.base.ironGreen),i=o(t.base.ironBlack),p=o(t.base.painted);{const m=xn.eastTerrace,l=m.ring,c=[l[2],l[1],l[0]];for(let q=0;q+1<c.length;q++){const W=c[q],C=c[q+1],N=Math.hypot(C[0]-W[0],C[1]-W[1]),V=Math.max(1,Math.round(N/5));for(let B=0;B<V;B++){const F=[kt(W[0],C[0],B/V),kt(W[1],C[1],B/V)],H=[kt(W[0],C[0],(B+1)/V),kt(W[1],C[1],(B+1)/V)],K=At(F[0],F[1]),dt=At(H[0],H[1]);S0(e,F,H,m.wallThickness,K-.35,K+m.wallHeight,dt-.35,dt+m.wallHeight,Math.min(K,dt)),$0(r,F,H,m.wallThickness+.08,K+m.wallHeight,dt+m.wallHeight,.07),Mo(n,F,H,m.wallThickness,K-.35,K+m.wallHeight,dt-.35,dt+m.wallHeight)}}const d=Vs(l);Xo(s,s,l,d-.3,d+.14);const v=Ki.buildings.find(q=>q.id==="6465801UF1366N_part3"),f=l[3],w=l[4],M=(At(f[0],f[1])+At(w[0],w[1]))*.5+3.6;if(v){const q=Vs(v.ring);Xo(e,e,v.ring,q-.35,M,[],q),ya(n,v.ring,q-.35,M,.14)}const S=w[0]-f[0],k=w[1]-f[1],z=Math.hypot(S,k),g=S/z,x=k/z,P=-x,A=g,E=1.8,j=.2,I=[f[0]-g*.2,f[1]-x*.2],_=[w[0]+g*.2,w[1]+x*.2],G=[_[0]+P*E,_[1]+A*E],T=[I[0]+P*E,I[1]+A*E];No(n,[Ye(I[0],M,I[1]),Ye(T[0],M,T[1]),Ye(G[0],M,G[1]),Ye(_[0],M,_[1])],j);const R=M-j;for(let q=.9;q<=z-.5;q+=2.6){const W=[f[0]+g*q-P*.08,f[1]+x*q-A*.08],C=[f[0]+g*q+P*(E-.14),f[1]+x*q+A*(E-.14)];S0(n,W,C,.22,R-.34,R+.02,R-.22,R+.02)}}const u=Cs(34.65,-2.78);{const m=yi.points,l=[m[0],m[1],u],c=yi.thickness,d=(v,f,w,b,M,S,k)=>{const z=At(v[0],v[1])+.12,g=v[0]+b*(c*.5),x=v[1]+M*(c*.5);Bt(i,g+b*.012,x+M*.012,f,w,S+.08,.03,z-.04,z+k+.04),Bt(e,g+b*.04,x+M*.04,f,w,S+.22,.075,z+k+.03,z+k+.13);for(const P of[-1,1]){Bt(e,g+f*(P*(S*.5+.065))+b*.038,x+w*(P*(S*.5+.065))+M*.038,f,w,.09,.07,z-.04,z+k+.06);const A=g+f*(P*S*.25)+b*.025,E=x+w*(P*S*.25)+M*.025;Bt(p,A,E,f,w,S*.47,.035,z,z+k);for(const[j,I]of[[.14,k*.44],[k*.52,k-.14]])Bt(i,A+b*.018,E+M*.018,f,w,S*.34,.012,z+j,z+I),Bt(p,A+b*.022,E+M*.022,f,w,S*.3,.014,z+j+.025,z+I-.025)}Bt(i,g+b*.044,x+M*.044,f,w,.018,.012,z,z+k)};for(let v=0;v+1<l.length;v++){const f=l[v],w=l[v+1],b=w[0]-f[0],M=w[1]-f[1],S=Math.hypot(b,M),k=b/S,z=M/S,g=z,x=-k,P=Math.max(2,Math.round(S/4.2));for(let A=0;A<P;A++){const E=[kt(f[0],w[0],A/P),kt(f[1],w[1],A/P)],j=[kt(f[0],w[0],(A+1)/P),kt(f[1],w[1],(A+1)/P)],I=At((E[0]+j[0])*.5,(E[1]+j[1])*.5),_=v===1&&A===P-1?2.38:v===1?2.22:2.12,G=I+_,T=Math.min(At(E[0],E[1]),At(j[0],j[1]));S0(e,E,j,c,T-.45,G,T-.45,G,T),$0(e,E,j,c+.08,G,G,.08),Mo(n,E,j,c,T-.45,G);const R=At(E[0],E[1]);Bt(e,E[0]+g*.09,E[1]+x*.09,k,z,.38,c+.2,R-.45,G+.1,R),Bt(e,E[0]+g*.09,E[1]+x*.09,k,z,.44,c+.26,G+.1,G+.16)}if(v===l.length-2){const A=At(w[0],w[1]),E=2.46;Bt(e,w[0]+g*.08,w[1]+x*.08,k,z,.46,c+.24,A-.45,A+E,A),Bt(e,w[0]+g*.08,w[1]+x*.08,k,z,.52,c+.3,A+E,A+E+.08,A);const j=[w[0]-g*4.2,w[1]-x*4.2],I=At(j[0],j[1]);S0(e,w,j,.28,A-.45,A+2.25,I-.45,I+2.25,Math.min(A,I)),$0(e,w,j,.34,A+2.25,I+2.25,.07),Mo(n,w,j,.28,A-.45,A+2.25,I-.45,I+2.25)}v===1&&(d([kt(f[0],w[0],.72),kt(f[1],w[1],.72)],k,z,g,x,1.62,1.98),d([kt(f[0],w[0],.28),kt(f[1],w[1],.28)],k,z,g,x,1.5,1.88))}}{const m=Cs(35.65,-2.92),l=[u,m,[23.2,98.8],[18.5,99.6],[11.5,102]],c=.78,d=1.38;for(let v=0;v+1<l.length;v++){const f=l[v],w=l[v+1],b=At(f[0],f[1]),M=At(w[0],w[1]),S=Math.min(b,M);S0(a,f,w,.34,b-.4,b+c,M-.4,M+c,S),$0(s,f,w,.4,b+c,M+c,.06);const k=Math.hypot(w[0]-f[0],w[1]-f[1]),z=b+c+.06+d,g=M+c+.06+d,x=b+c+.14,P=M+c+.14;Zt(h,o0(f[0],z,f[1]),o0(w[0],g,w[1]),.022,.022,6),Zt(h,o0(f[0],x,f[1]),o0(w[0],P,w[1]),.018,.018,6);const A=Math.max(1,Math.round(k/2.2));for(let j=0;j<=A;j++){const I=j/A,_=kt(f[0],w[0],I),G=kt(f[1],w[1],I),T=kt(b+c+.04,M+c+.04,I),R=kt(z+.04,g+.04,I);Bt(h,_,G,1,0,.055,.055,T,R)}const E=Math.max(2,Math.floor(k/.15));for(let j=1;j<E;j++){const I=j/E,_=kt(f[0],w[0],I),G=kt(f[1],w[1],I),T=kt(x,P,I),R=kt(z,g,I);Zt(h,o0(_,T,G),o0(_,R,G),.01,.01,4)}}}}function fp(t,o,e){const n=o(t.plaster),r=o(t.base.roof),s=o(t.base.terracotta),a=o(t.concrete),h=o(t.greyBin),i=o(t.base.glass),p=o(t.base.timberDark),u=o(t.base.timber),m=o(t.azulejo),l=o(t.base.ironBlack),c=o(t.base.ironGreen),d=o(t.base.steel),v=o(t.base.lawn),f=Ki.buildings;for(const w of f){if(!w.floors||w.floors<=0||!w.ring||w.ring.length<3||Zf.has(w.id)||Kf.has(w.id))continue;const b=Es(w.ring);if(b.length<3||Math.abs(Vo(b))<1)continue;const[M,S,k,z]=Zi(b),[g,x]=ka(b),P=g>=-118&&k>=-118,A=g>=-136&&x<=-25;if(!P&&!A||M>44||z<-85||S>106)continue;const E=Vs(b),j=At(g,x),I=w.floors>=5,_=w.id==="6364501UF1366S_part5",G=w.id==="6365201UF1366N_part2",T=w.id==="6265501UF1366N_part4",R=w.id==="6265501UF1366N_part5",q=I?xo(w.floors,5,11)*3.05:T?3.45:w.floors===1?3.25:6.15,W=j+q,C=_||T||R,N=T||R||_||G||I,V=N?e:n;if(Xo(V,I?a:C?V:r,b,E-.45,W,w.holes??[],E),N&&ya(n,b,E-.45,W,.14),I){const B=Ws(b,!0);for(let F=0;F<B.length;F++){const H=B[F],K=B[(F+1)%B.length];S0(e,H,K,.34,W-.05,W+.7),$0(e,H,K,.4,W+.7,W+.7,.07);const dt=K[0]-H[0],vt=K[1]-H[1],Dt=Math.hypot(dt,vt);if(Dt<4.5)continue;const Tt=dt/Dt,Ct=vt/Dt,jt=vt/Dt,Ht=-dt/Dt,fe=Math.min(w.floors,10),Et=1.25,ae=Math.max(2,Math.floor((Dt-1.2)/3.8)),ve=(Dt-1.2)/ae;for(let ee=1;ee<fe;ee++){const Ut=j+ee*3.05;Bt(e,(H[0]+K[0])*.5+jt*(Et*.5),(H[1]+K[1])*.5+Ht*(Et*.5),Tt,Ct,Dt-.5,Et,Ut-.2,Ut+.04),Bt(a,(H[0]+K[0])*.5+jt*(Et*.5),(H[1]+K[1])*.5+Ht*(Et*.5),Tt,Ct,Dt-.65,Et-.08,Ut-.23,Ut-.195);const Pe=H[0]+Tt*.45+jt*(Et-.06),ie=H[1]+Ct*.45+Ht*(Et-.06),Kt=K[0]-Tt*.45+jt*(Et-.06),Ae=K[1]-Ct*.45+Ht*(Et-.06);Zt(d,o0(Pe,Ut+1.04,ie),o0(Kt,Ut+1.04,Ae),.022,.022,5),Zt(d,o0(Pe,Ut+.12,ie),o0(Kt,Ut+.12,Ae),.015,.015,5);const je=Math.max(4,Math.floor((Dt-.9)/.55));for(let Xe=0;Xe<=je;Xe++){const Qt=Xe/je,Ot=kt(Pe,Kt,Qt),et=kt(ie,Ae,Qt);Zt(d,o0(Ot,Ut+.04,et),o0(Ot,Ut+1.04,et),.011,.011,4)}for(let Xe=0;Xe<=ae;Xe++){const Qt=.6+Xe*ve;if(Bt(e,H[0]+Tt*Qt+jt*(Et*.48),H[1]+Ct*Qt+Ht*(Et*.48),Tt,Ct,.18,Et*.92,Ut+.04,Ut+2.86),Xe<ae){const Ot=.6+(Xe+.5)*ve,et=H[0]+Tt*Ot,zt=H[1]+Ct*Ot,ut=ve*.72;Bt(a,et+jt*.016,zt+Ht*.016,Tt,Ct,ve-.2,.032,Ut+.04,Ut+2.8),Bt(l,et+jt*.03,zt+Ht*.03,Tt,Ct,ut,.036,Ut+.06,Ut+2.26),Bt(i,et+jt*.052,zt+Ht*.052,Tt,Ct,ut-.08,.024,Ut+.1,Ut+2.22),Bt(p,et+jt*.066,zt+Ht*.066,Tt,Ct,ut+.04,.045,Ut+2.2,Ut+2.27);for(const It of[-.5,0,.5])Bt(p,et+Tt*(It*ut)+jt*.066,zt+Ct*(It*ut)+Ht*.066,Tt,Ct,.05,.045,Ut+.08,Ut+2.22)}}}}}else{const B=Ws(b,!0);if(C)for(let F=0;F<B.length;F++){const H=B[F],K=B[(F+1)%B.length];S0(e,H,K,.28,W-.05,W+.34),$0(e,H,K,.34,W+.34,W+.34,.07)}else tp(r,s,b,W,w.holes??[]);for(let F=0;F<B.length;F++){if(_&&(F===4||F===8||F===19)||G&&(F===0||F===6)||T||R)continue;const H=B[F],K=B[(F+1)%B.length],dt=K[0]-H[0],vt=K[1]-H[1],Dt=Math.hypot(dt,vt);if(Dt<3.6)continue;const Tt=(H[0]+K[0])*.5,Ct=(H[1]+K[1])*.5;if(Tt<-122||Tt>34||Ct<-75||Ct>92)continue;const jt=dt/Dt,Ht=vt/Dt,fe=vt/Dt,Et=-dt/Dt,ae=At(Tt,Ct),ve=Math.min(3,Math.max(1,Math.floor((Dt-1.2)/3.4)));for(let ee=0;ee<ve;ee++){const Ut=(ee+.5)/ve,Pe=kt(H[0],K[0],Ut),ie=kt(H[1],K[1],Ut),Kt=At(Pe,ie);r2(t,o,Pe,ie,jt,Ht,fe,Et,Kt+1.05,1.05,1.2,!0),w.floors>=2&&r2(t,o,Pe,ie,jt,Ht,fe,Et,Kt+3.95,1.05,1.2,!0)}Dt>5&&F===0&&ba(t.base.timberDark,t.base.ceramicWhite,o,H[0]+jt*.75,H[1]+Ht*.75,jt,Ht,fe,Et,ae+1.55,.24,.18,.025)}if(T){const F=B[0],H=B[1],K=H[0]-F[0],dt=H[1]-F[1],vt=Math.hypot(K,dt)||1,Dt=K/vt,Tt=dt/vt,Ct=dt/vt,jt=-K/vt;{const Ht=kt(F[0],H[0],.84),fe=kt(F[1],H[1],.84),Et=At(Ht,fe),ae=1.02,ve=2.08;Bt(l,Ht+Ct*.02,fe+jt*.02,Dt,Tt,ae+.08,.04,Et-.05,Et+ve+.04),Bt(u,Ht+Ct*.036,fe+jt*.036,Dt,Tt,ae,.04,Et,Et+ve);for(const ee of[-.46,0,.46])Bt(p,Ht+Dt*(ee*ae)+Ct*.056,fe+Tt*(ee*ae)+jt*.056,Dt,Tt,.045,.018,Et+.02,Et+ve-.02);Bt(d,Ht-Dt*.36+Ct*.068,fe-Tt*.36+jt*.068,Dt,Tt,.03,.035,Et+.98,Et+1.12),ba(t.base.ironBlack,t.base.ceramicWhite,o,Ht-Dt*.72,fe-Tt*.72,Dt,Tt,Ct,jt,Et+1.56,.22,.16,.02),Bt(l,Ht-Dt*.72+Ct*.08,fe-Tt*.72+jt*.08,Dt,Tt,.14,.14,Et+1.78,Et+2.04)}{const Ht=kt(F[0],H[0],.48),fe=kt(F[1],H[1],.48);Fa(t,o,Ht,fe,Dt,Tt,Ct,jt,At(Ht,fe)+1.02,1.56,1.16,.16);const Et=kt(F[0],H[0],.16),ae=kt(F[1],H[1],.16);Fa(t,o,Et,ae,Dt,Tt,Ct,jt,At(Et,ae)+1.04,.9,1.08,.24)}{const Ht=kt(F[0],H[0],.52)-Ct*1.4,fe=kt(F[1],H[1],.52)-jt*1.4,Et=2.45;Bt(e,Ht,fe,Dt,Tt,3.6,3.2,W-.1,W+Et,j),Bt(n,Ht,fe,Dt,Tt,3.3,2.9,W-.1,W+Et-.08,j),Bt(e,Ht,fe,Dt,Tt,3.74,3.34,W+Et,W+Et+.07,j),Fa(t,o,Ht+Ct*1.6,fe+jt*1.6,Dt,Tt,Ct,jt,W+.72,.78,1.02,.32)}if(B.length>=8){const Ht=B[7],fe=B[0],Et=fe[0]-Ht[0],ae=fe[1]-Ht[1],ve=Math.hypot(Et,ae)||1,ee=Et/ve,Ut=ae/ve,Pe=ae/ve,ie=-Et/ve,Kt=(Ht[0]+fe[0])*.5,Ae=(Ht[1]+fe[1])*.5;Fa(t,o,Kt,Ae,ee,Ut,Pe,ie,At(Kt,Ae)+1.05,1.15,1.12,.22)}}if(R)for(let F=0;F<B.length;F++){const H=B[F],K=B[(F+1)%B.length],dt=K[0]-H[0],vt=K[1]-H[1],Dt=Math.hypot(dt,vt);if(Dt<3)continue;const Tt=dt/Dt,Ct=vt/Dt,jt=vt/Dt,Ht=-dt/Dt;if(jt<.25&&Ht>-.25)continue;const fe=(H[0]+K[0])*.5,Et=(H[1]+K[1])*.5,ae=At(fe,Et);Fa(t,o,fe,Et,Tt,Ct,jt,Ht,ae+3.85,1.05,1.18,.24)}if(G){const F=va.southGableWall,[H,K]=F.wallStart,[dt,vt]=F.wallEnd,Dt=dt-H,Tt=vt-K,Ct=Math.hypot(Dt,Tt)||1,jt=Dt/Ct,Ht=Tt/Ct,fe=Tt/Ct,Et=-Dt/Ct,ae=-fe,ve=-Et,ee=o(t.base.painted),Ut=F.window,Pe=kt(H,dt,Ut.t),ie=kt(K,vt,Ut.t),Kt=At(Pe,ie),Ae=Ut.width*.5,je=Kt+Ut.sillHeight,Xe=Kt+Ut.springHeight,Qt=Ut.archTopHeight-Ut.springHeight,Ot=10;for(let ut=0;ut<Ot;ut++){const It=-Ae+Ut.width*ut/Ot,Ft=-Ae+Ut.width*(ut+1)/Ot,Lt=(It+Ft)*.5,Vt=Ft-It+.004,ne=Lt/Ae,Jt=Xe+Qt*Math.sqrt(Math.max(0,1-ne*ne));Bt(i,Pe+jt*Lt+fe*.015,ie+Ht*Lt+Et*.015,jt,Ht,Vt,.03,je+.01,Jt);const re=Ae+.07,oe=Lt/re,de=Xe+(Qt+.08)*Math.sqrt(Math.max(0,1-oe*oe));Bt(e,Pe+jt*Lt+fe*.025,ie+Ht*Lt+Et*.025,jt,Ht,Vt+.012,.05,Jt,de)}Bt(e,Pe+fe*.045,ie+Et*.045,jt,Ht,Ut.width+.14,.09,je-.05,je+.01);const et=Ut.grilleDepth,zt=Xe+.04;for(let ut=0;ut<Ut.verticalBars;ut++){const It=kt(-Ae,Ae,ut/(Ut.verticalBars-1)),Ft=Pe+jt*It+fe*et,Lt=ie+Ht*It+Et*et;Zt(l,o0(Ft,je+.01,Lt),o0(Ft,zt,Lt),.01,.01,6)}for(let ut=0;ut<Ut.horizontalBars;ut++){const It=kt(je+.06,zt-.06,ut/(Ut.horizontalBars-1));Zt(l,o0(Pe-jt*(Ae+.015)+fe*et,It,ie-Ht*(Ae+.015)+Et*et),o0(Pe+jt*(Ae+.015)+fe*et,It,ie+Ht*(Ae+.015)+Et*et),.011,.011,6)}for(const ut of[-1,1])for(const It of[je+.12,zt-.1]){const Ft=Pe+jt*(ut*Ae),Lt=ie+Ht*(ut*Ae);Zt(l,o0(Ft,It,Lt),o0(Ft+fe*et,It,Lt+Et*et),.009,.009,5)}{const ut=kt(H,dt,.91),It=kt(K,vt,.91),Ft=At(ut,It),Lt=Ft+.44,Vt=Ft+1.04;Bt(ee,ut+fe*.011,It+Et*.011,jt,Ht,.44,.022,Lt-.01,Vt+.01),Bt(l,ut+fe*.014,It+Et*.014,jt,Ht,.38,.024,Lt+.025,Vt-.025),Bt(ee,ut+fe*.018,It+Et*.018,jt,Ht,.35,.028,Lt+.038,Vt-.038),Bt(d,ut-jt*.12+fe*.033,It-Ht*.12+Et*.033,jt,Ht,.03,.01,(Lt+Vt)*.5-.028,(Lt+Vt)*.5+.028)}{const ut=F.downpipe,It=kt(H,dt,ut.t)+fe*ut.offsetFromWall,Ft=kt(K,vt,ut.t)+Et*ut.offsetFromWall,Lt=At(It,Ft);Zt(ee,o0(It,Lt+ut.bottomHeight,Ft),o0(It,Lt+ut.topHeight,Ft),ut.radius,ut.radius,10),Zt(ee,o0(It,Lt+ut.topHeight-.1,Ft),o0(It,Lt+ut.topHeight+.02,Ft),ut.radius*1.15,ut.radius*1.55,10);for(const Vt of[.14,.52,.88]){const ne=Lt+kt(ut.bottomHeight,ut.topHeight,Vt);Zt(ee,o0(It,ne-.015,Ft),o0(It,ne+.015,Ft),ut.radius*1.18,ut.radius*1.18,10)}}for(let It=0;It<6;It++){const Ft=[kt(H,dt,It/6)+fe*.015,kt(K,vt,It/6)+Et*.015],Lt=[kt(H,dt,(It+1)/6)+fe*.015,kt(K,vt,(It+1)/6)+Et*.015],Vt=At(Ft[0],Ft[1]),ne=At(Lt[0],Lt[1]);S0(h,Ft,Lt,.03,Vt-.06,Vt+.14,ne-.06,ne+.14,Math.min(Vt,ne))}{const ut=[H+ae*.14,K+ve*.14],It=[dt+ae*.14,vt+ve*.14];$0(e,ut,It,.34,W+.06,W+.06,.14);const Ft=Math.floor((Ct-.6)/.22);for(let Lt=0;Lt<=Ft;Lt++){const Vt=.04+.92*(Lt/Math.max(1,Ft)),ne=kt(H,dt,Vt),Jt=kt(K,vt,Vt);Zt(s,o0(ne+ae*.24,W+.14,Jt+ve*.24),o0(ne+ae*.95,W+.34,Jt+ve*.95),.085,.08,6)}}{const ut=kt(H,dt,.56)+ae*1.15,It=kt(K,vt,.56)+ve*1.15,Ft=W-.05,Lt=W+1.08;Bt(e,ut,It,jt,Ht,1.18,.64,Ft,Lt,j),Bt(n,ut,It,jt,Ht,.9,.36,Ft,Lt-.08,j),Bt(e,ut,It,jt,Ht,1.24,.7,Lt-.08,Lt+.04,j);const Vt=Lt+.04,ne=Vt+.36,Jt=.44,re=.52;Bt(l,ut,It,jt,Ht,Jt*.62,re*.78,Vt,Vt+.22);const oe=6;for(let de=0;de<oe;de++){const he=de/oe,$e=(de+1)/oe,ye=(he+$e)*.5,te=Jt*(1-ye*.85),qe=kt(Vt,ne,he),e0=kt(Vt,ne,$e)+.015;for(const Je of[-1,1]){const w0=Je*(te*.5);Bt(s,ut+jt*w0,It+Ht*w0,jt,Ht,.075,re,qe,e0)}}Zt(s,o0(ut-ae*(re*.52),ne+.02,It-ve*(re*.52)),o0(ut+ae*(re*.52),ne+.02,It+ve*(re*.52)),.055,.055,6)}{const ut=k0(136.15,-1.9),It=k0(139.55,-1.9),Ft=k0(136.15,-4.1),Lt=k0(139.55,-4.1),Vt=.44,ne=At(ut[0],ut[1]),Jt=At(It[0],It[1]),re=At(Ft[0],Ft[1]);S0(e,ut,It,.28,ne-.35,ne+Vt,Jt-.35,Jt+Vt,Math.min(ne,Jt)),$0(e,ut,It,.34,ne+Vt,Jt+Vt,.055),Mo(n,ut,It,.28,ne-.35,ne+Vt,Jt-.35,Jt+Vt),S0(e,ut,Ft,.28,ne-.35,ne+Vt,re-.35,re+Vt,Math.min(ne,re)),$0(e,ut,Ft,.34,ne+Vt,re+Vt,.055),Mo(n,ut,Ft,.28,ne-.35,ne+Vt,re-.35,re+Vt);const oe=Math.min(ne,Jt,re)+Vt-.04;Xo(v,v,[ut,It,Lt,Ft],oe-.35,oe);const[de,he]=va.junctionLantern.at,$e=At(de,he);Bt(e,de,he,jt,Ht,.54,.54,$e-.3,$e+Vt+.02,$e),Bt(c,de,he,jt,Ht,.28,.28,$e+Vt+.01,$e+Vt+.06);for(const ye of[-.1,.1])for(const te of[-.1,.1]){const qe=de+jt*ye-Ht*te,e0=he+Ht*ye+jt*te;Zt(d,o0(qe,$e+Vt+.05,e0),o0(qe,$e+Vt+.085,e0),.013,.013,6)}}}}}{const w=[-62.95,53.61],b=[-49.77,45.71],M=b[0]-w[0],S=b[1]-w[1],k=Math.hypot(M,S),z=M/k,g=S/k,x=g,P=-z,A=kt(w[0],b[0],.72),E=kt(w[1],b[1],.72),j=At(A,E),I=2.6,_=.55,G=j+2.05,T=.98;for(const Et of[-1,1]){const ae=A+z*(Et*(T+.24))+x*(_*.5),ve=E+g*(Et*(T+.24))+P*(_*.5);Bt(e,ae,ve,z,g,.48,_,j-.3,j+3.2,j)}const R=10;for(let Et=0;Et<R;Et++){const ae=kt(-T,T,Et/R),ve=kt(-T,T,(Et+1)/R),ee=(ae+ve)*.5,Ut=G+Math.sqrt(Math.max(0,T*T-ee*ee));Bt(e,A+z*ee+x*(_*.5),E+g*ee+P*(_*.5),z,g,ve-ae+.02,_,Ut,j+3.2,j)}Bt(e,A+x*(_*.52),E+P*(_*.52),z,g,I+.14,_+.1,j+3.18,j+3.3,j),Bt(i,A+x*.06,E+P*.06,z,g,1.72,.05,j+.04,j+2.38),Bt(p,A+x*.09,E+P*.09,z,g,.07,.06,j+.04,j+2.38),Bt(p,A+x*.09,E+P*.09,z,g,1.8,.06,j+2.36,j+2.44);for(const Et of[-1,1])Bt(p,A+z*(Et*.88)+x*.09,E+g*(Et*.88)+P*.09,z,g,.07,.06,j+.04,j+2.38);const q=kt(w[0],b[0],.48),W=kt(w[1],b[1],.48),C=At(q,W);Un(t,o,"oficinas-board",q,W,x,P,C+2.15,1.35,.92,.032,t.base.timberDark,.035);for(const[Et,ae,ve,ee]of[[.34,1.35,.05,2.22],[.18,1.15,.95,2.15]]){const Ut=kt(w[0],b[0],Et),Pe=kt(w[1],b[1],Et),ie=At(Ut,Pe);Bt(i,Ut+x*.03,Pe+P*.03,z,g,ae-.14,.04,ie+ve+.06,ie+ee-.06),Bt(p,Ut+x*.05,Pe+P*.05,z,g,ae,.06,ie+ee-.08,ie+ee),Bt(p,Ut+x*.05,Pe+P*.05,z,g,ae,.06,ie+ve,ie+ve+.08);for(const Kt of[-1,1])Bt(p,Ut+z*(Kt*(ae*.5-.04))+x*.05,Pe+g*(Kt*(ae*.5-.04))+P*.05,z,g,.08,.06,ie+ve,ie+ee);Bt(e,Ut+x*.16,Pe+P*.16,z,g,ae+.36,.26,ie+ee+.04,ie+ee+.16,ie)}const N=[-49.37,46.04],V=[-45.29,43.53],B=V[0]-N[0],F=V[1]-N[1],H=Math.hypot(B,F),K=B/H,dt=F/H,vt=dt,Dt=-K,Tt=kt(N[0],V[0],.5),Ct=kt(N[1],V[1],.5),jt=At(Tt,Ct);Bt(i,Tt+vt*.04,Ct+Dt*.04,K,dt,1.45,.05,jt+.05,jt+2.25),Bt(p,Tt+vt*.06,Ct+Dt*.06,K,dt,1.55,.06,jt+2.22,jt+2.3),Bt(p,Tt+vt*.06,Ct+Dt*.06,K,dt,.07,.06,jt+.05,jt+2.25),Un(t,o,"comunidad",Tt,Ct,vt,Dt,jt+2.86,2.45,.56,.03,t.base.timberDark,.02);const Ht=-47.6,fe=35.8;op(t,o,Ht,fe,-.45,-.89,At(Ht,fe)+.04)}{const w=cn.frame.origin,b=cn.frame.toward,M=r0(w,[b[0]-w[0],b[1]-w[1]]),S=(I,_)=>pt(M,I,-_),k=M.ax,z=M.az,g=.62,x=1.05,P=cn.wall.thickness,A=cn.wall.pierWidth,E=(I,_)=>{const[G,T]=S(I,_),R=At(G,T);Bt(n,G,T,k,z,A,A,R-.28,R+x,R),Bt(n,G,T,k,z,A+.06,A+.06,R+x,R+x+.05)},j=(I,_,G,T,R,q)=>{const W=S(I,_),C=S(G,T);if(Math.hypot(C[0]-W[0],C[1]-W[1])<.15)return;const N=At(W[0],W[1]),V=At(C[0],C[1]);S0(n,W,C,q,N-.28,N+R,V-.28,V+R,Math.min(N,V)),$0(n,W,C,q+.05,N+R,V+R,.05)};for(const I of cn.patios){const _=I.kind==="verge",G=_?cn.wall.vergeHeight:g,T=_?cn.wall.vergeThickness:P,R="gate"in I&&Array.isArray(I.gate)?I.gate:null;if(R){const[q,W]=R;q-I.s0>.35&&j(I.s0,I.oFront,q-A*.4,I.oFront,G,T),I.s1-W>.35&&j(W+A*.4,I.oFront,I.s1,I.oFront,G,T),E(q,I.oFront),E(W,I.oFront);const C=S(q+A*.45,I.oFront),N=S(W-A*.45,I.oFront),V=Math.min(At(C[0],C[1]),At(N[0],N[1]));if(Math.hypot(N[0]-C[0],N[1]-C[1])>.3){S0(p,C,N,.045,V+.22,V+.29),S0(p,C,N,.045,V+.78,V+.85);const F=7;for(let H=0;H<F;H++){const K=(H+.5)/F,dt=kt(C[0],N[0],K),vt=kt(C[1],N[1],K);Bt(u,dt,vt,k,z,.065,.032,V+.06,V+.96)}}}else j(I.s0,I.oFront,I.s1,I.oFront,G,T);if(_||(E(I.s0,I.oFront),E(I.s1,I.oFront)),I.northWall&&j(I.s0,I.oFront,I.s0,I.oBack,g+.25,P),I.southWall&&j(I.s1,I.oFront,I.s1,I.oBack,g+.25,P),I.bench&&R){const q=R[0]>(I.s0+I.s1)*.5?I.s0+1.35:I.s1-1.35,[W,C]=S(q,I.oFront-.55),N=At(W,C);Bt(n,W,C,k,z,1.15,.42,N-.22,N+.46,N),Bt(m,W,C,k,z,1.18,.44,N+.46,N+.5)}}}}function pp(t,o){const e=o(Jf());ap(t,o,e),np(t,o),rp(t,o,e),cp(t,o,e),ip(t,o,e),lp(t,o,e),hp(t,o,e),dp(t,o,e),fp(t,o,e)}const qh=()=>Be({key:"e1-clay",surface:B2+`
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
}`});function An(t,o,e,n,r){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quad(o,e,n,r):t.quad(o,r,n,e)}function ac(t,o,e,n,r,s,a,h,i){(e[2]-o[2])*(r[0]-o[0])-(e[0]-o[0])*(r[2]-o[2])>=0?t.quadUV(o,e,n,r,s,a,h,i):t.quadUV(o,r,n,e,s,i,h,a)}function ma(t,o,e,n,r,s,a,h,i,p){const u=a1(o,e,r);u[0]*p[0]+u[1]*p[1]+u[2]*p[2]>=0?t.quadUV(o,e,n,r,s,a,h,i):t.quadUV(o,r,n,e,s,i,h,a)}function Z0(t,o,e,n){const[r,s,a,h]=o,p=(s[2]-r[2])*(h[0]-r[0])-(s[0]-r[0])*(h[2]-r[2])>=0?[r,s,a,h]:[r,h,a,s],u=Math.min(p[0][1],p[1][1],p[2][1],p[3][1]),m=n!==void 0?Math.min(n,u-.02):void 0;No(t,p,Math.max(.02,e),m)}function Li(t,o,e,n,r,s,a){const h=(e[2]-o[2])*(n[0]-o[0])-(e[0]-o[0])*(n[2]-o[2]);if(Math.abs(h)<1e-8)return;const[i,p,u,m,l,c]=h>0?[o,e,n,r,s,a]:[o,n,e,r,a,s],d=a1(i,p,u),v=t.vertex(i,d,m[0],m[1]),f=t.vertex(p,d,l[0],l[1]),w=t.vertex(u,d,c[0],c[1]);t.tri(v,f,w)}function yr(t,o,e,n){if(t.length<3)return[];const r=[],s=a=>n?a[o]>=e-1e-9:a[o]<=e+1e-9;for(let a=0;a<t.length;a++){const h=t[a],i=t[(a+t.length-1)%t.length],p=s(h),u=s(i);if(p!==u){const m=h[o]-i[o],l=Math.abs(m)>1e-12?(e-i[o])/m:0,c=o===0?1:0,d=[0,0];d[o]=e,d[c]=i[c]+l*(h[c]-i[c]),r.push(d)}p&&r.push(h)}return r}function _o(t,o,e,n,r=[],s=(a,h)=>[a,h]){const a=v=>v.length>1&&v[0][0]===v[v.length-1][0]&&v[0][1]===v[v.length-1][1]?v.slice(0,-1):[...v],h=a(o);if(h.length<3)return;const i=r.map(a).filter(v=>v.length>=3),p=[...h,...i.flat()],u=Kn.triangulateShape(h.map(([v,f])=>new L0(v,f)),i.map(v=>v.map(([f,w])=>new L0(f,w)))),[m,l]=Zi(h),c=Math.floor(m/e)*e,d=Math.floor(l/e)*e;for(const[v,f,w]of u){const b=[p[v],p[f],p[w]],M=Math.min(b[0][0],b[1][0],b[2][0]),S=Math.max(b[0][0],b[1][0],b[2][0]),k=Math.min(b[0][1],b[1][1],b[2][1]),z=Math.max(b[0][1],b[1][1],b[2][1]),g=Math.floor((M-c)/e),x=Math.floor((S-c)/e),P=Math.floor((k-d)/e),A=Math.floor((z-d)/e);for(let E=g;E<=x;E++){const j=c+E*e,I=j+e;let _=yr(b,0,j,!0);if(_=yr(_,0,I,!1),!(_.length<3))for(let G=P;G<=A;G++){const T=d+G*e,R=T+e;let q=yr(_,1,T,!0);if(q=yr(q,1,R,!1),q.length<3)continue;const W=[q[0][0],n(q[0][0],q[0][1]),q[0][1]],C=s(q[0][0],q[0][1]);for(let N=1;N+1<q.length;N++){const V=q[N],B=q[N+1],F=[V[0],n(V[0],V[1]),V[1]],H=[B[0],n(B[0],B[1]),B[1]];Li(t,W,F,H,C,s(V[0],V[1]),s(B[0],B[1]))}}}}}function Go(t,o,e,n,r,s,a,h,i,p){const u=Math.max(1,Math.ceil(Math.abs(n-e)/a)),m=Math.max(1,Math.ceil(Math.abs(s-r)/h));for(let l=0;l<u;l++){const c=kt(e,n,l/u),d=kt(e,n,(l+1)/u);for(let v=0;v<m;v++){const f=kt(r,s,v/m),w=kt(r,s,(v+1)/m),[b,M]=pt(o,c,f),[S,k]=pt(o,c,w),[z,g]=pt(o,d,w),[x,P]=pt(o,d,f),A=[b,i(b,M),M],E=[S,i(S,k),k],j=[z,i(z,g),g],I=[x,i(x,P),P],_=p?p(c,f,b,M):[c,f],G=p?p(c,w,S,k):[c,w],T=p?p(d,w,z,g):[d,w],R=p?p(d,f,x,P):[d,f];ac(t,A,E,j,I,_,G,T,R)}}}function Y1(t,o,e=!1){const n=[],r=e?t.length:t.length-1;let s=0;for(let a=0;a<r;a++){const h=t[a],i=t[(a+1)%t.length],p=Math.hypot(i[0]-h[0],i[1]-h[1]);if(p<1e-5)continue;const u=Math.max(1,Math.ceil(p/o));for(let m=0;m<u;m++){const l=m/u;n.push({p:[kt(h[0],i[0],l),kt(h[1],i[1],l)],s:s+p*l})}s+=p}return!e&&t.length>0&&n.push({p:t[t.length-1],s}),n}function zc(t,o){const e=t.length,n=[];for(let r=0;r<e;r++){const s=t[o?(r-1+e)%e:Math.max(0,r-1)],a=t[r],h=t[o?(r+1)%e:Math.min(e-1,r+1)];let i=a[0]-s[0],p=a[1]-s[1];const u=Math.hypot(i,p);u>1e-6&&(i/=u,p/=u);let m=h[0]-a[0],l=h[1]-a[1];const c=Math.hypot(m,l);c>1e-6&&(m/=c,l/=c);let d=u>1e-6&&c>1e-6?i+m:c>1e-6?m:i,v=u>1e-6&&c>1e-6?p+l:c>1e-6?l:p;const f=Math.hypot(d,v)||1;d/=f,v/=f;const w=-v,b=d;let M=1;if(u>1e-6&&c>1e-6){const S=-p,k=i,z=w*S+b*k;M=z>.35?xo(1/z,1,1.4):1.4}n.push({nx:w,nz:b,scale:M})}return n}function l2(t,o,e,n,r,s,a,h=0,i){const p=Y1(o,r,!1);if(p.length<2)return;const u=zc(p.map(c=>c.p),!1),m=[];for(let c=0;c<=s;c++)m.push(kt(-e,n,c/s));const l=p.map((c,d)=>{const v=u[d];return m.map(f=>{const w=c.p[0]+v.nx*f*v.scale,b=c.p[1]+v.nz*f*v.scale;return[w,a(w,b),b]})});for(let c=0;c+1<l.length;c++){const d=p[c].s,v=p[c+1].s;for(let f=0;f<s;f++){const w=m[f],b=m[f+1];ac(t,l[c][f],l[c][f+1],l[c+1][f+1],l[c+1][f],[d,w],[d,b],[v,b],[v,w])}if(h>0){const f=i??t,w=l[c][0],b=l[c+1][0],M=u[c],S=[-M.nx,0,-M.nz];ma(f,[w[0],w[1]-h,w[2]],[b[0],b[1]-h,b[2]],b,w,[d,0],[v,0],[v,h],[d,h],S);const k=l[c][s],z=l[c+1][s],g=[M.nx,0,M.nz];ma(f,[k[0],k[1]-h,k[2]],[z[0],z[1]-h,z[2]],z,k,[d,0],[v,0],[v,h],[d,h],g)}}}function Dh(t,o){const e=o.length;if(e<3)return;const n=o.map(({left:r,right:s,base:a,top:h})=>{const i=Math.max(h,a+.04);return[[r[0],a,r[1]],[r[0],i,r[1]],[s[0],i,s[1]],[s[0],a,s[1]]]});for(let r=0;r<e;r++){const s=n[r],a=n[(r+1)%e];for(let h=0;h<4;h++){const i=(h+1)%4;t.quad(s[h],s[i],a[i],a[h])}}}function Ms(t,o,e,n,r,s,a,h=.85){const i=Y1(o,h,a);if(i.length<(a?3:2))return;const p=i.map(c=>c.p),u=zc(p,a),m=e*.5,l=p.map((c,d)=>{const v=u[d],f=v.nx*m*v.scale,w=v.nz*m*v.scale,b=[c[0]-f,c[1]-w],M=[c[0]+f,c[1]+w],S=s(b[0],b[1]),k=s(M[0],M[1]),z=Math.min(S,k)-r,g=Math.max(Math.max(S,k)+n,z+.04);return{left:b,right:M,base:z,top:g}});a?Dh(t,l):Sa(t,l)}function h2(t,o,e,n,r,s){for(let a=0;a<s;a++){const h=a/s*Math.PI*2,i=(a+1)/s*Math.PI*2,p=Math.cos(h),u=Math.sin(h),m=Math.cos(i),l=Math.sin(i);for(let c=0;c+1<r.length;c++){const[d,v]=r[c],[f,w]=r[c+1];if(Math.hypot(f-d,w-v)<1e-5)continue;const b=[o+d*p,e+v,n+d*u],M=[o+f*p,e+w,n+f*u],S=[o+f*m,e+w,n+f*l],k=[o+d*m,e+v,n+d*l];if(d<1e-5&&f>1e-5){const z=a1(b,S,M),g=t.vertex(b,z,0,v),x=t.vertex(S,z,i*f,w),P=t.vertex(M,z,h*f,w);t.tri(g,x,P)}else if(f<1e-5&&d>1e-5){const z=a1(b,M,k),g=t.vertex(b,z,h*d,v),x=t.vertex(M,z,0,w),P=t.vertex(k,z,i*d,v);t.tri(g,x,P)}else t.quadUV(b,M,S,k,[h*d,v],[h*f,w],[i*f,w],[i*d,v])}}}function d2(t,o,e,n,r,s){const a=[0,1,0],h=t.vertex([o,e,n],a,o,n),i=t.vertexCount;for(let p=0;p<s;p++){const u=p/s*Math.PI*2,m=o+Math.cos(u)*r,l=n+Math.sin(u)*r;t.vertex([m,e,l],a,m,l)}for(let p=0;p<s;p++){const u=(p+1)%s;t.tri(h,i+u,i+p)}}function Do(t){const o=D2.surfaces.find(e=>e.id===t);if(!o)throw new Error("Missing surface in ground_plan_picasso.json: "+t);return o.outline}function ri(t,o){const e=Vo(t)<0,n=zc(t,!0),r=e?-1:1;return t.map((s,a)=>[s[0]+n[a].nx*o*r*n[a].scale,s[1]+n[a].nz*o*r*n[a].scale])}function Ls(t,o,e,n,r){const s=o.length>1&&o[0][0]===o[o.length-1][0]&&o[0][1]===o[o.length-1][1]?o.slice(0,-1):o;if(s.length<3)return;const a=Vo(s)<0,h=Y1(s,e,!0),i=h.length;for(let p=0;p<i;p++){const u=h[p].p,m=h[(p+1)%i].p,l=m[0]-u[0],c=m[1]-u[1],d=Math.hypot(l,c);if(d<1e-5)continue;const v=a?1:-1,f=[-c/d*v,0,l/d*v],w=n(u[0],u[1]),b=n(m[0],m[1]),M=h[p].s,S=p+1<i?h[p+1].s:M+d;ma(t,[u[0],w-r,u[1]],[m[0],b-r,m[1]],[m[0],b,m[1]],[u[0],w,u[1]],[M,0],[S,0],[S,r],[M,r],f)}}function up(t,o,e){if(B0(t,o,e))return 0;let n=1/0;const r=e.length;for(let s=0;s<r;s++){const a=e[s],h=e[(s+1)%r];n=Math.min(n,Yn(t,o,a[0],a[1],h[0],h[1]))}return n}function mp(t){const[o,e]=gn(t,0),n=Xn.cx,r=Xn.cz;for(let s=0;s+1<Bn.length;s++){const[a,h]=Bn[s],[i,p]=Bn[s+1],u=i-a,m=p-h,l=n*m-r*u;if(Math.abs(l)<1e-9)continue;const c=((a-o)*m-(h-e)*u)/l,d=((a-o)*r-(h-e)*n)/l;if(d>=-1e-4&&d<=1+1e-4)return c}return 8}function gp(t,o,e){const n=qh(),r=$1.every(([s,a])=>Number.isFinite(s)&&Number.isFinite(a))?$1:ln.centreRowPalms.items.map(s=>s.at);{const s=o(n),a=o(t.base.junctionStone),h=o(t.base.ironBlack),i=o(t.concrete),p=o(t.base.lawn),u=M=>M<=134.58?-.95:M<=135.8?kt(-.95,-2.18,Us(134.58,135.8,M)):M<=140.1?-2.18:kt(-2.18,-2.02,Us(140.1,140.5,M)),m=M=>M<=134?.95:M<=135.8?kt(.95,2.02,Us(134,135.8,M)):M<=140.1?2.02:kt(2.02,1.9,Us(140.1,140.5,M)),l=M=>kt(0,.006,Us(123,124.2,M)),c=(M,S,k=0)=>{const[z,g]=k0(M,S);return[z,At(z,g)+k,g]},d=[],v=(M,S,k)=>{const z=Math.max(1,Math.ceil((S-M)/k));for(let g=0;g<z;g++)d.push(kt(M,S,g/z))};v(123,134,.5),v(134,134.58,.3),v(134.58,135.8,.3),v(135.8,140.1,.45),v(140.1,140.5,.25),d.push(140.5);for(let M=0;M+1<d.length;M++){const S=d[M],k=d[M+1],z=u(S),g=m(S),x=u(k),P=m(k),A=l(S),E=l(k),j=[z,z*.5,0,g*.5,g],I=[x,x*.5,0,P*.5,P];for(let q=0;q<4;q++)An(s,c(S,j[q],A),c(S,j[q+1],A),c(k,I[q+1],E),c(k,I[q],E));const _=c(S,z,A),G=c(k,x,E),T=c(S,g,A),R=c(k,P,E);s.quad([G[0],G[1]-.45,G[2]],[_[0],_[1]-.45,_[2]],_,G),s.quad([T[0],T[1]-.45,T[2]],[R[0],R[1]-.45,R[2]],R,T)}{const S=l(140.5),k=c(140.5,u(140.5),S),z=c(140.5,m(140.5),S);s.quad([z[0],z[1]-.45,z[2]],[k[0],k[1]-.45,k[2]],k,z)}const f=[{s0:134.02,s1:134.28,o0:-.95,o1:.95,segs:2},{s0:135.7,s1:136,o0:-2,o1:1.8,segs:4},{s0:134.32,s1:134.58,o0:-11.45,o1:-.75,segs:12}];for(const M of f)for(let S=0;S<M.segs;S++){const k=kt(M.o0,M.o1,S/M.segs),z=kt(M.o0,M.o1,(S+1)/M.segs);Z0(a,[c(M.s0,k,.011),c(M.s0,z,.011),c(M.s1,z,.011),c(M.s1,k,.011)],.04)}const w=[{s:135.25,o:.28,ls:.65,lo:.42,kind:"iron"},{s:135.25,o:-.35,ls:.56,lo:.34,kind:"concrete"},{s:132.4,o:-.15,ls:.38,lo:.38,kind:"iron"}];for(const M of w){const S=M.ls*.5,k=M.lo*.5;Z0(h,[c(M.s-S,M.o-k,.012),c(M.s-S,M.o+k,.012),c(M.s+S,M.o+k,.012),c(M.s+S,M.o-k,.012)],.03);const z=S-.035,g=k-.035,x=M.kind==="concrete"?i:h,P=M.kind==="concrete"?.015:.014;Z0(x,[c(M.s-z,M.o-g,P),c(M.s-z,M.o+g,P),c(M.s+z,M.o+g,P),c(M.s+z,M.o-g,P)],.025)}const b=(M,S,k,z,g,x)=>{for(let P=0;P<g;P++){const A=kt(M,S,P/g),E=kt(M,S,(P+1)/g);for(let j=0;j<x;j++){const I=kt(k,z,j/x),_=kt(k,z,(j+1)/x);An(p,c(A,I,.004),c(A,_,.004),c(E,_,.004),c(E,I,.004))}}};b(123,125.95,-4.85,-.95,4,4),b(125.95,134.58,-11.45,-.95,10,10)}{const s=o(n),a=o(t.base.painted),h=o(t.base.junctionStone),i=o(t.base.lawn),p=o(t.plaster);l2(s,Bn,.95,.95,1,2,(b,M)=>At(b,M)+.003,.45,p);for(const b of t3.flights){if(b.id==="picasso-path-cervantes-steps")continue;const M=b.foot,S=b.toward,k=r0(M,[S[0]-M[0],S[1]-M[1]]),z=0,g=b.risers,[x,P]=pt(k,z,0),[A,E]=pt(k,b.end,0),j=At(x,P),I=At(A,E),_=Math.max(.05,I-j),G=Math.min(j,I)-.25,T=-.95,R=b.across[1],q=(F,H,K)=>{const[dt,vt]=pt(k,F,H);return[dt,K,vt]};if(g[0]>z+.02){const F=j+.006;Z0(s,[q(z,T,F),q(z,R,F),q(g[0],R,F),q(g[0],T,F)],.032,F-.032),Z0(a,[q(z,T,F-.032),q(z,R,F-.032),q(g[0],R,F-.032),q(g[0],T,F-.032)],.1,G)}g.forEach((F,H)=>{const K=H+1<g.length?g[H+1]:b.end,[dt,vt]=pt(k,K,(T+R)*.5),Dt=j+_*(H+1)/g.length+.008,Tt=H+1===g.length?I+.008:Math.max(Dt,At(dt,vt)+.008),Ct=Tt-.032;Z0(a,[q(F,T,Ct),q(F,R,Ct),q(K,R,Ct),q(K,T,Ct)],.1,G);const jt=Math.min(F+.085,K);Z0(h,[q(F,T,Tt),q(F,R,Tt),q(jt,R,Tt),q(jt,T,Tt)],.032,Ct),K>jt+.005&&Z0(s,[q(jt,T,Tt),q(jt,R,Tt),q(K,R,Tt),q(K,T,Tt)],.032,Ct)});const W=R,C=.95,N=8,V=Math.max(.1,b.end-z),B=F=>{const H=xo((F-z)/V,0,1),[K,dt]=pt(k,F,(W+C)*.5),vt=kt(j,I,H);return H<=.001||H>=.999?vt+.006:Math.max(vt,At(K,dt))+.008};for(let F=0;F<N;F++){const H=kt(z,b.end,F/N),K=kt(z,b.end,(F+1)/N),dt=B(H),vt=B(K);Z0(s,[q(H,W,dt),q(H,C,dt),q(K,C,vt),q(K,W,vt)],.038),Z0(a,[q(H,W,dt-.038),q(H,C,dt-.038),q(K,C,vt-.038),q(K,W,vt-.038)],.1,G)}}const{offset:u,thickness:m,coping:l,below:c}=G1.wall,d=G1.lawnBelowPath;for(const[b,M]of G1.spans){const S=Math.max(2,Math.ceil((M-b)/1)),k=Array.from({length:S+1},(z,g)=>{const x=kt(b,M,g/S),P=mp(x),A=gn(x,P),E=gn(x,u),j=gn(x,u+m),I=gn(x,Math.max(u+m+.3,P-.95)),_=At(A[0],A[1])-d,G=At(E[0],E[1]),T=Math.min(G,_)-c,R=Math.max(_,G+.08)+l;return{outer:E,inner:j,edge:I,lawnY:_,footY:T,wallTopY:R}});Sa(p,k.map(z=>({left:z.outer,right:z.inner,base:z.footY,top:z.wallTopY})));for(let z=0;z+1<k.length;z++){const g=k[z],x=k[z+1],P=[(g.inner[0]+g.edge[0])*.5,(g.inner[1]+g.edge[1])*.5],A=[(x.inner[0]+x.edge[0])*.5,(x.inner[1]+x.edge[1])*.5];An(i,[g.inner[0],g.lawnY,g.inner[1]],[P[0],g.lawnY,P[1]],[A[0],x.lawnY,A[1]],[x.inner[0],x.lawnY,x.inner[1]]),An(i,[P[0],g.lawnY,P[1]],[g.edge[0],g.lawnY,g.edge[1]],[x.edge[0],x.lawnY,x.edge[1]],[A[0],x.lawnY,A[1]])}for(const z of[k[0],k[k.length-1]]){const g=Y1([z.inner,z.edge],1,!1).map(P=>P.p),x=zc(g,!1);Sa(p,g.map((P,A)=>{const E=x[A].nx*.09,j=x[A].nz*.09,I=Math.min(At(P[0],P[1]),z.lawnY)-c;return{left:[P[0]-E,P[1]-j],right:[P[0]+E,P[1]+j],base:I,top:Math.max(z.lawnY+l,I+.08)}}))}}const v=Do("picasso-west-lawn-strip");_o(i,v,1.5,(b,M)=>At(b,M)+.04),Ms(p,v,.12,.06,.45,At,!0,1);const f=Do("picasso-west-brick-path"),w=o(t.base.terracotta);_o(w,f,1.5,(b,M)=>At(b,M)+.012),Ls(w,f,1.5,(b,M)=>At(b,M)+.012,.45);{const b=[f[1],f[2],f[3]],M=o(t.concrete),S=o(t.base.pot);Ms(M,b,.18,.018,.22,At,!1,.8);const k=.09,z=.11,g=.094;for(let x=0;x+1<b.length;x++){const P=b[x],A=b[x+1],E=Math.hypot(A[0]-P[0],A[1]-P[1]);if(E<.05)continue;const j=r0(P,[A[0]-P[0],A[1]-P[1]]),I=Math.max(1,Math.floor(E/z));for(let _=0;_<I;_++){const G=(_+.5)*(E/I)-g*.5,T=G+g,R=(q,W)=>{const[C,N]=pt(j,q,W);return[C,At(C,N)+.03,N]};Z0(S,[R(G,-k),R(G,k),R(T,k),R(T,-k)],.06)}}}}{const s=o(t.asphalt),a=o(t.asphaltStripe),h=o(t.disabledBlue),i=o(t.concrete),p=o(t.plaster),u=o(t.base.soil),m=o(t.base.lawn),l=o(t.base.terracotta);_o(s,Qa,2,(E,j)=>At(E,j)),Ls(s,Qa,2,(E,j)=>At(E,j),.45),_o(s,t1,2,(E,j)=>At(E,j)-.002),Ls(s,t1,2,(E,j)=>At(E,j)-.002,.45);const c=(E,j)=>At(E,j)+.016,d=.11;for(const[E,j]of[[2,74],[79,97.5]]){Go(a,Xn,E,j,2.95-d*.5,2.95+d*.5,1.2,.2,c);const I=Math.round((j-E)/2.5);for(let _=0;_<=I;_++){const G=_===I?j:E+_*2.5;Go(a,Xn,G-d*.5,G+d*.5,2.95-4.8,2.95,.2,1.2,c)}}const[v,f]=Zo.centreRow.points,w=Math.hypot(f[0]-v[0],f[1]-v[1]),b=r0(v,[f[0]-v[0],f[1]-v[1]]),M=r.map(([E,j])=>me(b,E,j)[0]),S=(E,j)=>M.some(I=>Math.abs(E-I)<j),k=Math.ceil(w/1);for(let E=0;E<k;E++){const j=kt(0,w,E/k),I=kt(0,w,(E+1)/k);S((j+I)*.5,.65)||Go(a,b,j,I,-.06,.06,1,.2,c)}const z=Math.floor(w/2.5);for(let E=0;E<=z;E++){const j=Math.min(w,E*2.5);S(j,.85)||(Go(a,b,j-d*.5,j+d*.5,-4.8,0,.2,1.2,c),Go(a,b,j-d*.5,j+d*.5,0,4.8,.2,1.2,c))}const[g,x]=Zo.southRow.points,P=r0(g,[x[0]-g[0],x[1]-g[1]]),A=[0,3.2,6.4,8.9,11.4,14];Go(a,P,0,14,2.2-d*.5,2.2+d*.5,1,.2,c);for(const E of A)Go(a,P,E-d*.5,E+d*.5,-2.5,2.2,.2,1.2,c);for(const[E,j]of[[0,3.2],[3.2,6.4]]){const I=(E+j)*.5,_=-.25,G=.68;Go(h,P,I-G,I+G,_-G,_+G,G,G,c);const T=(C,N)=>At(C,N)+.02,R=.09;Go(a,P,I-G-R,I+G+R,_-G-R,_-G,G,.1,T),Go(a,P,I-G-R,I+G+R,_+G,_+G+R,G,.1,T),Go(a,P,I-G-R,I-G,_-G,_+G,.1,G,T),Go(a,P,I+G,I+G+R,_-G,_+G,.1,G,T);const q=(C,N)=>{const[V,B]=pt(P,I-C,_+N);return[V,T(V,B),B]},W=(C,N,V,B)=>{An(a,q(C,V),q(N,V),q(N,B),q(C,B))};{const F=q(-.1,.34);for(let H=0;H<8;H++){const K=H/8*Math.PI*2,dt=(H+1)/8*Math.PI*2,vt=q(-.1+Math.cos(K)*.075,.34+Math.sin(K)*.075),Dt=q(-.1+Math.cos(dt)*.075,.34+Math.sin(dt)*.075);Li(a,F,vt,Dt,[F[0],F[2]],[vt[0],vt[2]],[Dt[0],Dt[2]])}}W(-.14,-.055,-.04,.23),W(-.08,.16,.07,.145),W(-.14,.21,-.06,.02),An(a,q(.14,-.02),q(.22,-.02),q(.34,-.34),q(.26,-.34)),W(.26,.4,-.34,-.265);{const F=115*Math.PI/180,H=348*Math.PI/180,K=12;for(let dt=0;dt<K;dt++){const vt=kt(F,H,dt/K),Dt=kt(F,H,(dt+1)/K),Tt=Math.cos(vt),Ct=Math.sin(vt),jt=Math.cos(Dt),Ht=Math.sin(Dt);An(a,q(-.1+Tt*.14,-.17+Ct*.14),q(-.1+Tt*.22,-.17+Ct*.22),q(-.1+jt*.22,-.17+Ht*.22),q(-.1+jt*.14,-.17+Ht*.14))}}}{const G=V=>-.32*Math.sin(xo((V-1.5)/7,0,1)*Math.PI),T=V=>{const[B,F]=pt(P,V,1.95),H=At(B,F)+.008,K=2.38+G(V),dt=Math.max(K+.92,3.28),[vt,Dt]=pt(P,V,K),[Tt,Ct]=pt(P,V,dt),jt=Math.max(At(vt,Dt)+.28,At(Tt,Ct)+.16);return{yFoot:H,yTop:jt}},R=T(2.452),q=T(3.948),W=Math.min(R.yFoot,q.yFoot)-.14,C=(V,B,F,H)=>{const[K,dt]=pt(P,V,B);return[K,kt(H.yFoot,H.yTop,F),dt]},N=4;for(let V=0;V<N;V++){const B=V/N,F=(V+1)/N,H=kt(1.95,3.25,B),K=kt(1.95,3.25,F);Z0(i,[C(2.452,H,B,R),C(2.452,K,F,R),C(3.948,K,F,q),C(3.948,H,B,q)],.14,W)}}{const[E,j]=wo.binYard.front,I=r0(E,[j[0]-E[0],j[1]-E[1]]);Go(a,I,5.2,7.3,-2.35,-2.25,1,.1,c),Go(a,I,7.25,7.35,-2.75,-1.9,.1,.5,c)}{const j=Y2,_=j-.24,[G,T]=Zr,R=Array.from({length:36},(N,V)=>{const B=V/36*Math.PI*2,F=Math.cos(B),H=Math.sin(B),K=[G+F*j,T+H*j],dt=[G+F*_,T+H*_],vt=At(K[0],K[1]),Dt=At(dt[0],dt[1]);return{left:K,right:dt,base:Math.min(vt,Dt)-.12,top:Math.max(vt,Dt)+.18}});Dh(p,R);const q=3,W=(N,V)=>{const B=V/36*Math.PI*2,F=G+Math.cos(B)*N,H=T+Math.sin(B)*N;return[F,At(F,H)+.14,H]},C=[G,At(G,T)+.14,T];for(let N=0;N<36;N++){const V=(N+1)%36,B=(_+.02)/q,F=W(B,N),H=W(B,V);Li(u,C,H,F,[G,T],[H[0],H[2]],[F[0],F[2]]);for(let K=1;K<q;K++){const dt=(_+.02)*K/q,vt=(_+.02)*(K+1)/q;An(u,W(dt,N),W(vt,N),W(vt,V),W(dt,V))}}}for(const[E,j]of r){const I={ox:E,oz:j,ax:b.ax,az:b.az,cx:b.cx,cz:b.cz},_=.44,G=[pt(I,-_,-_),pt(I,_,-_),pt(I,_,_),pt(I,-_,_)];Ms(p,G,.12,.16,.1,At,!0,.5);const T=.4,R=At(E,j)+.13,q=(W,C)=>{const[N,V]=pt(I,W,C);return[N,R,V]};Z0(u,[q(-T,-T),q(-T,T),q(T,T),q(T,-T)],.14)}{const E=Do("picasso-gatehouse-island"),j=Do("picasso-gatehouse-lawn");_o(l,E,1.5,(_,G)=>At(_,G)+.15),Ms(p,E,.18,.165,.12,At,!0,.8),_o(m,j,1.2,(_,G)=>At(_,G)+.195),Ms(p,j,.14,.215,.08,At,!0,.8);const I=Do("picasso-entry-planter");_o(u,I,1,(_,G)=>At(_,G)+.22),Ms(p,I,.18,.25,.12,At,!0,.7)}}{const s=o(t.azulejo),a=o(t.base.terracotta),h=o(t.plaster),i=o(t.base.soil),p=o(t.gravel),u=o(t.base.coping),m=o(t.base.poolTile),[l,c]=Zo.southRow.points,d=r0(l,[c[0]-l[0],c[1]-l[1]]),v=[-d.cx,0,-d.cz],f=-1.2,w=2.45,b=3.95,M=13.4,S=G=>{const T=xo((G-1.5)/7,0,1);return-.32*Math.sin(T*Math.PI)},k=G=>{const T=2.38+S(G),R=T+.44,q=Math.max(R+.48,3.28),[W,C]=pt(d,G,T),[N,V]=pt(d,G,R),[B,F]=pt(d,G,q),H=At(W,C),K=Math.max(H+.28,At(B,F)+.16),dt=(H+K)*.5;return{c1:T,c2:R,c3:q,x1:W,z1:C,x2:N,z2:V,x3:B,z3:F,y0:H,y1:dt,y2:K}},z=[[f,w,8],[b,M,20]];for(const[G,T,R]of z){for(let q=0;q<R;q++){const W=kt(G,T,q/R),C=kt(G,T,(q+1)/R),N=k(W),V=k(C);ma(s,[N.x1,N.y0-.02,N.z1],[V.x1,V.y0-.02,V.z1],[V.x1,V.y1-.025,V.z1],[N.x1,N.y1-.025,N.z1],[W,0],[C,0],[C,.154],[W,.154],v);const[B,F]=pt(d,W,N.c1-.02),[H,K]=pt(d,C,V.c1-.02);Z0(a,[[B,N.y1,F],[N.x2,N.y1,N.z2],[V.x2,V.y1,V.z2],[H,V.y1,K]],.032),ma(s,[N.x2,N.y1,N.z2],[V.x2,V.y1,V.z2],[V.x2,V.y2-.025,V.z2],[N.x2,N.y2-.025,N.z2],[W,0],[C,0],[C,.154],[W,.154],v);const[dt,vt]=pt(d,W,N.c2-.02),[Dt,Tt]=pt(d,C,V.c2-.02);Z0(a,[[dt,N.y2,vt],[N.x3,N.y2,N.z3],[V.x3,V.y2,V.z3],[Dt,V.y2,Tt]],.035)}for(const[q,W]of[[G,G+.06],[T-.06,T]]){const C=k(q),N=k(W),V=Math.min(C.y0,N.y0)-.14,B=(F,H,K)=>{const[dt,vt]=pt(d,F,H);return[dt,K,vt]};Z0(h,[B(q,C.c1+.004,C.y1-.025),B(q,C.c2+.004,C.y1-.025),B(W,N.c2+.004,N.y1-.025),B(W,N.c1+.004,N.y1-.025)],.12,V),Z0(h,[B(q,C.c2+.004,C.y2-.025),B(q,C.c3,C.y2-.025),B(W,N.c3,N.y2-.025),B(W,N.c2+.004,N.y2-.025)],.14,V)}}const g=ss.parterre.corners,x=Do("picasso-formal-garden-courtyard"),[P]=me(d,Hs[0][0],Hs[0][1]),[A]=me(d,Hs[1][0],Hs[1][1]),E=[pt(d,P,3.25),pt(d,A,3.25),x[1],x[0],x[10],x[9],Hs[3],Hs[4]],j=(G,T)=>{const[R,q]=me(d,G,T),W=At(G,T);if(R>=f-.5&&R<=M+.5&&q<5.65){const C=k(xo(R,f,M)),N=Math.max(.02,C.y2-At(C.x3,C.z3));return W+kt(N,.02,Us(3.25,5.65,q))}return W+.02};_o(a,E,1.8,j),Ls(a,E,1.8,j,.45),_o(a,x,1.8,(G,T)=>At(G,T)+.02,[g]),Ls(a,x,1.8,(G,T)=>At(G,T)+.02,.45);const I=[[-59.2,32],[-57.5,31.3],[-55.3,32.8],[-53.6,35],[-54.4,36.6],[-56.8,35.5],[-58.8,33.8]];Ms(h,I,.2,.24,.12,At,!0,.7),_o(i,ri(I,.08),1,(G,T)=>At(G,T)+.18);const _=[[-51.4,34.4],[-49.5,32.2],[-46.8,30.6],[-45,31.5],[-46.2,33.4],[-48.6,34.8],[-50.8,35.6]];Ms(h,_,.2,.24,.12,At,!0,.7),_o(i,ri(_,.08),1,(G,T)=>At(G,T)+.18),Ms(h,g,ss.parterre.kerb.width,ss.parterre.kerb.height,.14,At,!0,.9),_o(p,ri(g,ss.parterre.kerb.width*.45),1.5,(G,T)=>At(G,T)+.04);{const{centre:G,outerRadius:T,rimHeight:R,tierHeight:q}=ss.parterre.fountain,[W,C]=G,N=At(W,C)+.04,V=T-.2,B=[[T+.04,-.1],[T,R-.06],[T+.05,R-.05],[T+.05,R],[V-.02,R],[V-.02,R-.06],[V,R-.06],[V,.08]];h2(u,W,N,C,B,32),d2(m,W,N+R-.08,C,V-.01,32),h2(u,W,N,C,[[.34,.08],[.32,.24],[.22,.34],[.18,.72],[.28,.8],[.62,.88],[.66,.94],[.58,.95],[.16,.88],[.13,1.16],[.32,1.24],[.34,1.28],[.12,1.25],[.06,q],[0,q]],24),d2(m,W,N+.92,C,.56,24)}}{const s=o(t.asphalt),a=o(t.concrete),h=o(t.laneConcrete),i=o(t.base.junctionStone),p=o(t.base.ironBlack),u=o(t.castIronGrate),m=o(t.base.terracotta),l=[Yr[0],...Hr];l2(s,l,3.2,3.2,1.5,4,At,.45),Go(s,hs,0,24,-12,-3,2,2.25,(M,S)=>At(M,S)-.005,(M,S,k,z)=>[k,z]);const c=Do("picasso-hotel-apron");_o(s,c,2,(M,S)=>At(M,S)-.004),Ls(s,c,2,(M,S)=>At(M,S)-.004,.45);const d=Do("picasso-beach-road-forecourt");_o(s,d,2,(M,S)=>At(M,S)-.004),Ls(s,d,2,(M,S)=>At(M,S)-.004,.45);{const M=[[-18,47],[-13.8,57.5],[-8,64.4],[-4.7,68.8],[-.7,72.5],[2,73.2],[3.6,70.6],[-2.5,66.8],[-8,60.5],[-14.5,47.8]],S=(k,z)=>{const[g]=V1(k,z),[x,P]=io(xo(g,24,68),7.2);return Math.min(At(k,z),At(x,P)+.08)-.007};_o(s,M,1.5,S),Ls(s,M,1.5,S,.55)}const v=Do("picasso-service-pavement");_o(a,v,1.2,(M,S)=>At(M,S)+.12),Ls(a,v,1.2,(M,S)=>At(M,S)+.12,.48);const f=[v[0],v[14],v[13],v[12]];Ms(i,f,.14,.125,.45,At,!1,.8);{const M=[[24.2,3.6,-1.7,.12],[27.5,3.85,-1.8,.085],[33,3.95,-1.2,.08],[36.3,4,-.5,.08],[42.5,3.85,.8,.08],[46.1,3.8,1.6,.08],[49.05,4.3,2.5,.07]],S=[];for(let g=0;g+1<M.length;g++){const[x,P,A,E]=M[g],[j,I,_,G]=M[g+1],T=Math.max(2,Math.ceil((j-x)/1.4));for(let R=0;R<T;R++){const q=R/T,W=(R+1)/T,C=kt(x,j,q),N=kt(x,j,W),V=kt(P,I,q),B=kt(P,I,W),F=kt(A,_,q),H=kt(A,_,W),K=At(...io(C,V))+kt(E,G,q),dt=At(...io(N,B))+kt(E,G,W),[vt,Dt]=io(C,V),[Tt,Ct]=io(N,B),[jt,Ht]=io(C,F),[fe,Et]=io(N,H);g===0&&R===0&&S.push([vt,Dt]),S.push([Tt,Ct]),Z0(a,[[jt,K,Ht],[vt,K,Dt],[Tt,dt,Ct],[fe,dt,Et]],.52)}}Ms(i,S,.14,.09,.48,At,!1,.8);const k=[[-7.33,64.06],[-4.2,68.4],[-.2,72.1],[1.36,72.03]],z=[];for(let g=0;g+1<k.length;g++){const x=k[g],P=k[g+1],A=Math.hypot(P[0]-x[0],P[1]-x[1]);if(A<.05)continue;const E=r0(x,[P[0]-x[0],P[1]-x[1]]),j=Math.max(2,Math.ceil(A/1.4));for(let I=0;I<j;I++){const _=kt(0,A,I/j),G=kt(0,A,(I+1)/j),[T,R]=pt(E,_,-.78),[q,W]=pt(E,G,-.78),[C,N]=pt(E,_,.3),[V,B]=pt(E,G,.3),F=At(T,R)+.06,H=At(q,W)+.06;I===0&&z.push([T,R]),z.push([q,W]),Z0(a,[[C,F,N],[T,F,R],[q,H,W],[V,H,B]],.52)}}Ms(i,z,.14,.07,.48,At,!1,.8)}{const M=wo.binStoreDetails.street.ramp,S=.13,k=S+M.width,z=4,g=(x,P,A)=>{const[E,j]=io(x,P);return[E,At(E,j)+A,j]};for(let x=0;x<z;x++){const P=kt(M.to,M.from,x/z),A=kt(M.to,M.from,(x+1)/z),E=kt(.01,M.rise,x/z),j=kt(.01,M.rise,(x+1)/z);Z0(a,[g(P,k,E),g(P,S,E),g(A,S,j),g(A,k,j)],.14)}Z0(a,[g(0,k,M.rise),g(0,S,M.rise),g(1.55,S,M.rise),g(1.55,k,M.rise)],.14)}const w=Do("picasso-beach-lane-concrete");_o(a,w,1.6,(M,S)=>At(M,S)-.008),Ls(a,w,1.6,(M,S)=>At(M,S)-.008,.45),Go(h,Ua,0,$a,-1.7,1.7,1,.85,(M,S)=>At(M,S)+.004,(M,S)=>[M,-S]);{const M=$a-.55,S=Math.ceil(M/1),k=(z,g,x)=>{const[P,A]=Cs(z,g);return[P,At(P,A)+x,A]};for(let z=0;z<S;z++){const g=kt(0,M,z/S),x=kt(0,M,(z+1)/S);Z0(a,[k(g,-1.65,.12),k(g,-2.95,.12),k(x,-2.95,.12),k(x,-1.65,.12)],.48)}Ms(i,[Cs(0,-1.65),Cs(M,-1.65)],.14,.125,.45,At,!1,1)}const b=(M,S,k,z)=>{const g=k*.5,x=z*.5,P=S-g,A=S+g,E=M-x,j=M+x,I=(H,K)=>At(...Cs(H,K)),[_,G,T,R]=[I(E,P),I(E,A),I(j,P),I(j,A)],q=(H,K,dt)=>{const[vt,Dt]=Cs(H,K),Tt=(K-P)/(A-P);return[vt,kt(kt(_,G,Tt),kt(T,R,Tt),(H-E)/(j-E))+dt,Dt]},W=.035,C=Math.max(4,Math.round(k/.5));Z0(p,[q(E,A,.008),q(E,P,.008),q(j,P,.008),q(j,A,.008)],.045),Z0(p,[q(E,A,.015),q(E,P,.015),q(E+W,P,.015),q(E+W,A,.015)],.04),Z0(p,[q(j-W,A,.015),q(j-W,P,.015),q(j,P,.015),q(j,A,.015)],.04),Z0(p,[q(E,P+W,.015),q(E,P,.015),q(j,P,.015),q(j,P+W,.015)],.04),Z0(p,[q(E,A,.015),q(E,A-W,.015),q(j,A-W,.015),q(j,A,.015)],.04);const N=P+W,V=A-W,B=E+W,F=j-W;for(let H=0;H<C;H++){const K=kt(N,V,H/C),dt=kt(N,V,(H+1)/C),vt=H/C*k,Dt=(H+1)/C*k;ac(u,q(B,K,.016),q(B,dt,.016),q(F,dt,.016),q(F,K,.016),[vt,0],[Dt,0],[Dt,.5],[vt,.5])}};b(16,0,3.3,.38);{const[M,S]=xn.mouth.grate.centre,[k,z]=me(Ua,M,S);b(k,-z,xn.mouth.grate.length,xn.mouth.grate.width)}Go(m,Ua,34.95,$a,-5.5,6.5,.55,.85,(M,S)=>At(M,S)-.02,(M,S,k,z)=>[k,z]),Go(m,Ua,$a,40,-5.5,6.5,.85,.85,(M,S)=>At(M,S)+.003,(M,S,k,z)=>[k,z]),Ls(m,[Cs(34.95,5.5),Cs(34.95,-6.5),Cs(40,-6.5),Cs(40,5.5)],1.5,(M,S)=>At(M,S)-.02,.45)}{const s=o(e),a=[Yr[0],...Hr],h=[k0(123,0),k0(140.5,0)],i=Do("picasso-service-pavement"),p=[Qa,t1,Hs,Do("picasso-formal-garden-courtyard"),i,Do("picasso-hotel-apron"),Do("picasso-beach-road-forecourt"),Do("picasso-beach-lane-concrete"),Do("picasso-west-lawn-strip"),Do("picasso-west-brick-path")],u=(S,k)=>{let z=Math.min(Math.max(0,ws(S,k,a)-3.2),Math.max(0,ws(S,k,Bn)-1),Math.max(0,ws(S,k,B1)-3),Math.max(0,ws(S,k,h)-2.2));if(z>0){for(const T of p)if(z=Math.min(z,up(S,k,T)),z===0)break}const g=Us(-112,-118,S)*Us(-32,-38,k),x=kt(.1,.12,g);let P=z<=4?.35:kt(.35,x,Us(4,8,z)),A=At(S,k);const[E,j]=V1(S,k),I=S>=-15&&S<=12&&k>=45&&k<=78,_=E>=20&&E<=78&&j>=-4&&j<=8;if((I||_)&&(P=Math.max(P,.45),_||j<=9.5)){const[T,R]=io(xo(E,20,74),7.5);A=Math.min(A,At(T,R))}let G=A-P;return k>=100&&S>=10?G=Math.min(G,-2.65):k>=102.5&&S>=-60&&(G=Math.min(G,-2.05)),G},m=k0(123,-6),l=k0(123,3),c=Math.max(-75,k0(123,0)[0]+18),d=[m,[-118,-35],[-145,-35],[-145,-95],[-115,-95],[-115,Ro.z0],[Ro.x1,Ro.z0],[Ro.x1,Ro.z1],[-84,Ro.z1],[-84,34],l];_o(s,d,2,u,[i]);const v=(S,k,z)=>{const g=Y1(S,k,!1),x=(P,A,E,j,I,_,G,T,R)=>{const q=Math.max(I,G),W=Math.max(_,T),C=Math.min(I,G)-.04,N=Math.min(_,T)-.04,B=I+_>=G+T?R:[-R[0],0,-R[2]];ma(s,[P[0],C,P[1]],[A[0],N,A[1]],[A[0],W,A[1]],[P[0],q,P[1]],[E,C],[j,N],[j,W],[E,q],B)};for(let P=0;P+1<g.length;P++){const A=g[P].p,E=g[P+1].p,j=g[P].s,I=g[P+1].s,_=E[0]-A[0],G=E[1]-A[1],T=Math.hypot(_,G);if(T<1e-5)continue;const R=[-G/T,0,_/T],q=u(A[0],A[1]),W=u(E[0],E[1]),C=z(A[0],A[1]),N=z(E[0],E[1]),V=q-C,B=W-N;if(V*B<-1e-6){const F=-V/(B-V),H=[kt(A[0],E[0],F),kt(A[1],E[1],F)],K=kt(j,I,F),dt=kt(q,W,F);x(A,H,j,K,q,dt,C,dt,R),x(H,E,K,I,dt,W,dt,N,R)}else x(A,E,j,I,q,W,C,N,R)}};v([[-145,-35],[-118,-35],m],1,()=>0),v([l,[-84,34],[-84,Ro.z1],[c,Ro.z1]],1,()=>0);const f=-.27-.014,w=[-6,-5,-4,-3,-2,-1,0,1,2,3],b=w.map(S=>k0(123,S)),M=S=>S<=-5?kt(0,f,xo(S+6,0,1)):S>=2?kt(f,0,xo(S-2,0,1)):f;for(let S=0;S+1<w.length;S++){const k=w[S],z=w[S+1],g=b[S],x=b[S+1],P=x[0]-g[0],A=x[1]-g[1],E=Math.hypot(P,A);if(E<1e-5)continue;const j=[-A/E,0,P/E],I=u(g[0],g[1]),_=u(x[0],x[1]),G=M(k),T=M(z),R=I-G,q=_-T,W=(C,N,V,B,F,H,K,dt)=>{const vt=Math.max(F,K),Dt=Math.max(H,dt),Tt=Math.min(F,K)-.04,Ct=Math.min(H,dt)-.04,jt=F+H>=K+dt?j:[-j[0],0,-j[2]];ma(s,[C[0],Tt,C[1]],[N[0],Ct,N[1]],[N[0],Dt,N[1]],[C[0],vt,C[1]],[V,Tt],[B,Ct],[B,Dt],[V,vt],jt)};if(R*q<-1e-6){const C=-R/(q-R),N=[kt(g[0],x[0],C),kt(g[1],x[1],C)],V=kt(k,z,C),B=kt(I,_,C);W(g,N,k,V,I,B,G,B),W(N,x,V,z,B,_,B,T)}else W(g,x,k,z,I,_,G,T)}}{const s=o(t.sea),a=-120,h=220,i=106,p=330,u=-2.6,m=1.2,l=12,c=8;for(let d=0;d<l;d++){const v=kt(a,h,d/l),f=kt(a,h,(d+1)/l);for(let w=0;w<c;w++){const b=kt(i,p,w/c),M=kt(i,p,(w+1)/c),S=kt(u,m,w/c),k=kt(u,m,(w+1)/c);ac(s,[v,S,b],[f,S,b],[f,k,M],[v,k,M],[v,b],[f,b],[f,M],[v,M])}}}}const go=`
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
`;function vp(t){if(typeof document>"u")return Be({key:`x3-sign-${t}-fallback`,surface:"PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){ PS s = newPS(); s.albedo = vec3(0.85); s.rough = 0.55; return s; }"});const o=document.createElement("canvas"),e=t==="picasso"||t==="juangris"||t==="comunidad"||t==="90miles";o.width=e?512:256,o.height=e?128:256;const n=o.getContext("2d");if(n)if(t==="picasso"||t==="juangris"){n.fillStyle="#f2efe8",n.fillRect(0,0,o.width,o.height),n.strokeStyle="#222938",n.lineWidth=6,n.strokeRect(6,6,o.width-12,o.height-12),n.fillStyle="#172235",n.font="bold 46px Georgia, serif",n.textAlign="center",n.textBaseline="middle";const a=t==="picasso"?"CALLE DE PICASSO":"CALLE DE JUAN GRIS";n.fillText(a,o.width/2,o.height/2+2,o.width-36),n.strokeStyle="rgba(80,80,75,0.22)",n.lineWidth=2;for(let h=64;h<o.width;h+=64)n.beginPath(),n.moveTo(h,8),n.lineTo(h,o.height-8),n.stroke()}else t==="moto-p"?(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.font="bold 150px Arial, sans-serif",n.textAlign="left",n.textBaseline="middle",n.fillText("P",32,118),n.strokeStyle="#ffffff",n.lineWidth=9,n.beginPath(),n.arc(146,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(212,198,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(146,198),n.lineTo(170,168),n.lineTo(202,168),n.lineTo(212,198),n.moveTo(192,150),n.lineTo(210,150),n.stroke()):t==="extintor"?(n.fillStyle="#c11818",n.fillRect(0,0,256,256),n.strokeStyle="#f5f5f5",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#ffffff",n.fillRect(102,76,52,98),n.fillRect(114,56,28,22),n.beginPath(),n.moveTo(142,62),n.lineTo(180,48),n.lineTo(184,62),n.lineTo(144,72),n.fill(),n.font="bold 36px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("EXTINTOR",128,214)):t==="rubbish"?(n.fillStyle="#f4f2ec",n.fillRect(0,0,256,256),n.strokeStyle="#8a8a85",n.lineWidth=8,n.strokeRect(4,4,248,248),n.fillStyle="#1c1f24",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Arial, sans-serif",n.fillText("RUBBISH",128,56),n.font="bold 30px Arial, sans-serif",n.fillText("COLLECTION",128,96),n.fillStyle="#4a4e54",n.fillRect(36,128,184,3),n.fillStyle="#1c1f24",n.font="bold 32px Arial, sans-serif",n.fillText("DEPOSITO",128,168),n.fillText("BASURA",128,208)):t==="comunidad"?(n.fillStyle="#efeae0",n.fillRect(0,0,512,128),n.fillStyle="#1d2833",n.textAlign="center",n.textBaseline="middle",n.font="bold 34px Georgia, serif",n.fillText("COMUNIDAD VILLACANA",256,46),n.font="bold 30px Georgia, serif",n.fillText("OFICINAS",256,92)):t==="oficinas-board"?(n.fillStyle="#f2efe7",n.fillRect(0,0,256,256),n.strokeStyle="#3a424a",n.lineWidth=8,n.strokeRect(8,8,240,240),n.fillStyle="#22303c",n.textAlign="center",n.font="bold 24px Georgia, serif",n.fillText("OFICINAS",128,62),n.fillText("VILLACANA",128,96),n.fillStyle="#5c6770",n.fillRect(42,120,172,3),n.fillRect(52,146,152,8),n.fillRect(62,172,132,8),n.fillRect(58,198,140,8)):t==="90miles"?(n.fillStyle="#141618",n.fillRect(0,0,512,128),n.strokeStyle="#d8d4ca",n.lineWidth=4,n.strokeRect(6,6,500,116),n.fillStyle="#f4f2ec",n.textAlign="center",n.textBaseline="middle",n.font="italic bold 66px Georgia, serif",n.fillText("90 miles",256,66)):t==="wheelchair"&&(n.fillStyle="#0e4ea3",n.fillRect(0,0,256,256),n.strokeStyle="#f4f6f9",n.lineWidth=10,n.strokeRect(10,10,236,236),n.fillStyle="#ffffff",n.strokeStyle="#ffffff",n.lineWidth=16,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.arc(114,62,16,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(114,86),n.lineTo(116,148),n.lineTo(172,148),n.lineTo(192,196),n.moveTo(116,118),n.lineTo(158,118),n.stroke(),n.beginPath(),n.arc(114,166,44,.25*Math.PI,1.38*Math.PI),n.stroke());const r=new Z1(o);r.anisotropy=4,r.needsUpdate=!0;const s=Be({key:`x3-sign-${t}`,uniforms:{uSign:{value:r}},surface:go+`
uniform sampler2D uSign;
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  vec3 texC = texture2D(uSign, clamp(uv, 0.0, 1.0)).rgb;
  s.albedo = pow(max(texC, vec3(0.0)), vec3(2.2));
  s.emissive = x3Bounce(s.albedo, wn, 0.92);
  s.rough = 0.50;
  return s;
}`});return s.name=`x3-sign-${t}`,s}function wp(t){const o=new Map,e=A=>{let E=o.get(A);return E||(E=vp(A),o.set(A,E)),E},n=Be({key:"x3-asphalt",surface:go+`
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
}`}),h=Be({key:"x3-lane-concrete",surface:go+`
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
}`}),i=Be({key:"x3-azulejo",surface:go+`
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
}`}),p=Be({key:"x3-gravel",surface:go+`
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
}`}),u=Be({key:"x3-bin-dado",surface:go+`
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
}`}),m=Be({key:"x3-plaster",surface:go+`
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
}`}),l=Be({key:"x3-sandstone",surface:go+`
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
}`}),c=Be({key:"x3-red-stripe",surface:go+`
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
}`}),d=Be({key:"x3-blue-bollard",surface:go+`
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
}`}),f=Be({key:"x3-car-glass",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  s.albedo = vec3(0.035, 0.05, 0.065);
  s.emissive = x3Bounce(vec3(0.14, 0.18, 0.22), wn, 0.35);
  s.rough = 0.05;
  s.metal = 0.22;
  s.clear = 0.96;
  s.ccRough = 0.03;
  return s;
}`}),w=Be({key:"x3-tyre",surface:`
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
}`}),M=Be({key:"x3-green-igloo",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.0);
  s.albedo = vec3(0.08, 0.38, 0.18) * (0.88 + 0.18 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.65);
  s.rough = 0.42;
  s.clear = 0.22;
  return s;
}`}),S=Be({key:"x3-grey-bin",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float scuff = fbm3(wp * 4.5);
  s.albedo = vec3(0.30, 0.32, 0.34) * (0.86 + 0.22 * scuff);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.rough = 0.58;
  return s;
}`}),k=Be({key:"x3-maroon-metal",surface:go+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float slat = smoothstep(0.25, 0.75, fract(uv.y * 16.0));
  s.albedo = vec3(0.28, 0.10, 0.08) * (0.78 + 0.28 * slat);
  s.emissive = x3Bounce(s.albedo, wn, 0.68);
  s.metal = 0.32;
  s.rough = 0.52;
  s.height = slat * 0.003;
  return s;
}`}),z=Be({key:"x3-foliage",params:{side:jo},translucency:!0,surface:go+`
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
}`}),g=Be({key:"x3-sea",surface:`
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
}`}),x=Be({key:"x3-breeze-block",surface:go+`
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
}`});return{base:t,asphalt:n,asphaltStripe:r,disabledBlue:s,concrete:a,laneConcrete:h,azulejo:i,gravel:p,binDado:u,plaster:m,sandstone:l,redStripe:c,blueBollard:d,carPaint:v,carGlass:f,tyre:w,yellowBin:b,greenIgloo:M,greyBin:S,maroonMetal:k,leaf:z,sea:g,breezeBlock:x,castIronGrate:P,sign:e}}const _t=(t,o,e)=>new at(t,o,e);function xp(t,o,e){let n=e[0],r=1/0;for(let s=0;s+1<e.length;s++){const[a,h]=e[s],[i,p]=e[s+1],u=i-a,m=p-h,l=u*u+m*m,c=l>1e-9?Math.max(0,Math.min(1,((t-a)*u+(o-h)*m)/l)):0,d=a+u*c,v=h+m*c,f=(t-d)*(t-d)+(o-v)*(o-v);f<r&&(r=f,n=[d,v])}return n}function ci(t,o){const[e,n]=xp(t,o,Bn);return At(e,n)-.03}function Y0(t,o,e,n,r,s,a,h,i,p,u){const m=-r,l=n,c=(d,v,f)=>[o+n*d+m*f,v,e+r*d+l*f];t.quad(c(s,p,i),c(a,p,i),c(a,u,i),c(s,u,i)),t.quad(c(a,p,h),c(s,p,h),c(s,u,h),c(a,u,h)),t.quad(c(a,p,i),c(a,p,h),c(a,u,h),c(a,u,i)),t.quad(c(s,p,h),c(s,p,i),c(s,u,i),c(s,u,h)),t.quad(c(s,u,i),c(a,u,i),c(a,u,h),c(s,u,h)),t.quad(c(s,p,h),c(a,p,h),c(a,p,i),c(s,p,i))}function as(t,o,e){const[n,r,s,a]=o,[h,i,p,u]=e;t.quad(a,s,p,u),t.quad(r,n,h,i),t.quad(s,r,i,p),t.quad(n,a,u,h),t.quad(u,p,i,h),t.quad(n,r,s,a)}function Sc(t,o,e,n,r,s,a,h){const i=new at(-Math.sin(e),0,Math.cos(e)).multiplyScalar(r*.5),p=o.clone().add(new at(Math.cos(e)*n,s-a,Math.sin(e)*n)),u=o.clone().lerp(p,.48);u.y+=a*.28,t.seed=h,t.quad(F0(o),F0(u.clone().add(i)),F0(p),F0(u.sub(i)))}function no(t,o,e,n,r,s,a,h){const i=e.clone().normalize(),p=Math.abs(i.y)>.92?_t(1,0,0):_t(0,1,0),u=i.clone().cross(p).normalize(),m=u.clone().cross(i).normalize(),l=Math.cos(s),c=Math.sin(s),d=u.clone().multiplyScalar(l).addScaledVector(m,c).multiplyScalar(r*.5),v=m.clone().multiplyScalar(l).addScaledVector(u,-c),f=o.clone().addScaledVector(i,n),w=o.clone().addScaledVector(i,n*.48).addScaledVector(v,a);t.seed=h,t.quad(F0(o),F0(w.clone().add(d)),F0(f),F0(w.clone().sub(d)))}function rc(t,o,e,n,r,s,a,h,i,p,u){const m=n.clone().addScaledVector(r,s);Zt(t,n,m,.011,.004,4);for(let l=0;l<i;l++){const c=.25+.75*l/Math.max(1,i-1),d=n.clone().lerp(m,c),v=l*2.39996+e()*.55,f=a*y(e,.78,1.22),w=h*y(e,.8,1.2),b=f*y(e,.22,.65),M=f*y(e,.16,.44);Sc(o,d,v,f,w,b,M,y(e,p,u))}}function an(t,o,e,n,r,s,a,h=18,i){const p=i??At(r,s),u=n()*Math.PI*2,m=y(n,.18,.52),l=11;let c=_t(r,p-.18,s);for(let f=1;f<=l;f++){const w=f/l,b=Math.sin(w*Math.PI*.78)*m,M=_t(r+Math.cos(u)*b,p-.18+(a+.18)*w,s+Math.sin(u)*b),S=kt(.29,.145,(f-1)/l)*(f===1?1.12:1),k=kt(.29,.145,w)*(1+.05*(f%2*2-1));Zt(t,c,M,S,k,7),c=M}const d=c.clone().add(_t(0,.34,0));Zt(t,c.clone().add(_t(0,-.18,0)),d,.21,.16,7);for(let f=0;f<6;f++){const w=f/6*Math.PI*2+n()*.3,b=c.clone().add(_t(Math.cos(w)*.14,-.08,Math.sin(w)*.14)),M=c.clone().add(_t(Math.cos(w)*.44,-.68-n()*.28,Math.sin(w)*.44));Zt(t,b,M,.036,.012,4)}const v=c.clone().add(_t(0,.18,0));for(let f=0;f<h;f++){const w=f<5?0:f<12?1:2,b=f*2.39996+n()*.28,M=Math.cos(b),S=Math.sin(b),k=-S,z=M,g=(w===0?1.85:w===1?2.55:2.35)*y(n,.88,1.14),x=w===0?1.35:w===1?.72:.12,P=w===0?-.15:w===1?-.85:-1.55,A=5;let E=v.clone();for(let j=1;j<=A;j++){const I=j/A,_=Math.sin(I*Math.PI*.85)*x+I*I*P,G=v.clone().add(_t(M*g*I,_,S*g*I));Zt(o,E,G,kt(.028,.008,(j-1)/A),kt(.028,.005,I),4);const T=j===1?1:2;for(let R=0;R<T;R++){const q=(R+.5)/T,W=(j-1+q)/A;if(W<.16)continue;const C=E.clone().lerp(G,q),N=Math.sin(Math.min(1,(W-.12)/.88)*Math.PI),V=(.36+.44*N)*y(n,.88,1.12),B=.055+.03*N,F=y(n,.55,.88);for(const H of[-1,1]){const K=_t(k*H*.76+M*.48,.24-.55*W,z*H*.76+S*.48).normalize(),dt=C.clone().addScaledVector(K,V*.52);dt.y+=.05;const vt=C.clone().addScaledVector(K,V);vt.y-=V*.36;const Dt=_t(M*B*.5,.02,S*B*.5);e.seed=F,e.quad(F0(C),F0(dt.clone().add(Dt)),F0(vt),F0(dt.clone().sub(Dt)))}}E=G}}}function Ta(t,o,e,n,r,s,a,h=0){const i=At(r,s)+h,p=1.05*a,u=_t(r,i-.16-h,s),m=_t(r+y(n,-.06,.06),i+p,s+y(n,-.06,.06));Zt(t,u,m,.19*a,.15*a,7);const l=13;for(let c=0;c<l;c++){const d=c*2.39996+n()*.25,v=c<4?.88:c<9?.52:.16,f=(.72+n()*.28)*a,w=Math.cos(d),b=Math.sin(d),M=m.clone().add(_t(w*f*Math.cos(v),Math.sin(v)*f,b*f*Math.cos(v)));Zt(o,m,M,.022*a,.014*a,4);const S=(.62+n()*.16)*a;for(let k=-3;k<=3;k++){const z=d+k*.26,g=S*(1-Math.abs(k)*.07),x=(.24-Math.abs(k)*.04)*a,P=(.28+Math.abs(k)*.05)*a;Sc(e,M,z,g,.095*a,x,P,y(n,.42,.78))}}}function bp(t,o,e,n,r,s,a=.16){const h=At(n,r),i=h+a,p=_t(n,i+.68,r);Zt(t,_t(n,h-.15,r),p,.19,.135,8);const u=_t(n,i+s,r);Zt(o,p.clone().add(_t(0,-.06,0)),u,.115,.062,6);for(let m=0;m<18;m++){const l=m*2.39996+y(e,-.18,.18),c=m/18,d=_t(n+Math.cos(l)*.05,i+.56+c*.55,r+Math.sin(l)*.05),v=.28+y(e,.14,.62),f=n+Math.cos(l)*v,w=r+Math.sin(l)*v,b=_t(f,d.y+y(e,.16,.34),w),M=i+s*y(e,.62,.98),S=_t(f+Math.cos(l)*.05,M,w+Math.sin(l)*.05);if(Zt(o,d,b,.088,.072,6),Zt(o,b,S,.074,.042,6),m%2===0){const k=b.clone().lerp(S,.38),z=k.x+Math.cos(l+.35)*.22,g=k.z+Math.sin(l+.35)*.22,x=_t(z,k.y+.16,g),P=_t(z,M-y(e,.12,.36),g);Zt(o,k,x,.058,.048,6),Zt(o,x,P,.05,.03,6)}}}function ii(t,o,e,n,r,s,a=0){const h=At(n,r),i=_t(n,h+a+.42*s,r);Zt(t,_t(n,h-.14,r),i,.085*s,.065*s,6);for(let p=0;p<20;p++){const u=p/20,m=p*2.39996+e()*.2,l=(.58+.26*(1-Math.abs(u-.5)))*s,c=(.58*u-.06)*s,d=.07*s,v=i.clone().add(_t(0,(u-.5)*.14*s,0));Sc(o,v,m,l,.075*s,c,d,y(e,.32,.65))}}function cc(t,o,e,n,r,s=20,a=1,h=1){const i=r.length;if(i<2)return;const p=[];for(let l=0;l<i;l++){const c=r[Math.max(0,l-1)],d=r[Math.min(i-1,l+1)],v=d[0]-c[0],f=d[1]-c[1],w=Math.hypot(v,f)||1;p.push([f/w,-v/w])}const u=s+1,m=t.vertexCount;for(let l=0;l<i;l++){const[c,d]=r[l],[v,f]=p[l],w=h>1e-6?Math.max(0,Math.min(1,d/h)):0;for(let b=0;b<=s;b++){const M=b/s*Math.PI*2,S=Math.cos(M),k=Math.sin(M),z=b/s*a;t.vertex([o+S*c,e+d,n+k*c],c<1e-5?[0,f>=0?1:-1,0]:[S*v,f,k*v],z,w)}}for(let l=0;l+1<i;l++)for(let c=0;c<s;c++){const d=m+l*u+c,v=m+l*u+c+1,f=m+(l+1)*u+c,w=m+(l+1)*u+c+1;t.tri(v,d,f),t.tri(v,f,w)}}function ja(t,o,e,n,r,s,a,h=10,i=6){const p=h+1,u=t.vertexCount;for(let m=0;m<=i;m++){const l=-Math.PI*.5+m/i*Math.PI,c=Math.cos(l),d=Math.sin(l);for(let v=0;v<=h;v++){const f=v/h*Math.PI*2,w=Math.cos(f),b=Math.sin(f),M=w*c,S=d,k=b*c;t.vertex([o+M*r,e+S*s,n+k*a],[M,S,k],v/h,m/i)}}for(let m=0;m<i;m++)for(let l=0;l<h;l++){const c=u+m*p+l,d=u+m*p+l+1,v=u+(m+1)*p+l,f=u+(m+1)*p+l+1;t.tri(d,c,v),t.tri(d,v,f)}}function yp(t,o,e=2){let n=t.map(r=>[r[0],r[1]]);for(let r=0;r<e&&!(n.length<3);r++){const s=[];o||s.push(n[0]);const a=o?n.length:n.length-1;for(let h=0;h<a;h++){const i=n[h],p=n[(h+1)%n.length];s.push([i[0]*.75+p[0]*.25,i[1]*.75+p[1]*.25]),s.push([i[0]*.25+p[0]*.75,i[1]*.25+p[1]*.75])}o||s.push(n[n.length-1]),n=s}return n}function Za(t,o,e,n,r,s,a,h=0,i=.12,p=.38,u=2,m){const l=u>0?yp(n,a,u):[...n],c=l.length;if(c<(a?3:2))return;const v=r*.82*.5,f=s*.93,w=Math.min(.1,f*.2),b=Math.min(.075,v*.28),M=[];for(let g=0;g<c;g++){const x=l[a?(g-1+c)%c:Math.max(0,g-1)],P=l[g],A=l[a?(g+1)%c:Math.min(c-1,g+1)];let E=P[0]-x[0],j=P[1]-x[1];const I=Math.hypot(E,j);I>1e-6&&(E/=I,j/=I);let _=A[0]-P[0],G=A[1]-P[1];const T=Math.hypot(_,G);T>1e-6&&(_/=T,G/=T);let R=I>1e-6&&T>1e-6?E+_:T>1e-6?_:E,q=I>1e-6&&T>1e-6?j+G:T>1e-6?G:j;const W=Math.hypot(R,q)||1;R/=W,q/=W;const C=-q,N=R;let V=1;if(I>1e-6&&T>1e-6){const B=C*-j+N*E;V=B>.4?Math.min(1.35,1/B):1.35}M.push({rx:C,rz:N,scale:V})}const S=l.map(([g,x])=>At(g,x)),k=(g,x,P)=>[l[g][0]+M[g].rx*x*M[g].scale,P,l[g][1]+M[g].rz*x*M[g].scale],z=a?c:c-1;for(let g=0;g<z;g++){const x=(g+1)%c,P=S[g]-.14,A=S[x]-.14,E=S[g]+h+f,j=S[x]+h+f,I=E-w,_=j-w;t.quad(k(g,v,P),k(x,v,A),k(x,v*.96,_),k(g,v*.96,I)),t.quad(k(g,v*.96,I),k(x,v*.96,_),k(x,v-b,j),k(g,v-b,E)),t.quad(k(x,-v,A),k(g,-v,P),k(g,-v*.96,I),k(x,-v*.96,_)),t.quad(k(x,-v*.96,_),k(g,-v*.96,I),k(g,-(v-b),E),k(x,-(v-b),j)),t.quad(k(g,-(v-b),E),k(g,v-b,E),k(x,v-b,j),k(x,-(v-b),j)),t.quad(k(g,v,P),k(g,-v,P),k(x,-v,A),k(x,v,A))}if(!a)for(const g of[0,c-1]){const x=g===0?v:-v,P=S[g]-.14,A=S[g]+h+f,E=A-w,j=Math.sign(x)*(v-b);t.quad(k(g,-x,P),k(g,x,P),k(g,x*.96,E),k(g,-x*.96,E)),t.quad(k(g,-x*.96,E),k(g,x*.96,E),k(g,j,A),k(g,-j,A))}for(let g=0;g<z;g++){const x=l[g],P=l[(g+1)%c],A=P[0]-x[0],E=P[1]-x[1],j=Math.hypot(A,E);if(j<.04)continue;const I=A/j,_=E/j,G=-_,T=I,R=(m==null?void 0:m.columns[g])??Math.max(1,Math.round(j/.19)),q=(m==null?void 0:m.leafScale)??1;for(let W=0;W<R;W++){const C=(W+.5+y(e,-.22,.22))/R,N=x[0]+A*C,V=x[1]+E*C,B=At(N,V)+h,F=s>.9?4:3;for(const H of[-1,1])for(let K=0;K<F;K++){const dt=(K+.5+y(e,-.2,.2))/F,vt=B+s*(.08+.84*dt),Dt=H*v*(K===F-1?.88:.98),Tt=_t(N+G*Dt,vt,V+T*Dt),Ct=_t(G*H*y(e,.45,.95)+I*y(e,-.75,.75),y(e,-.22,.62),T*H*y(e,.45,.95)+_*y(e,-.75,.75));no(o,Tt,Ct,y(e,.12,.19)*q,y(e,.08,.13)*q,y(e,-1.1,1.1),.02,y(e,i,p))}for(const H of[-.6,0,.6]){const K=H*v+y(e,-.04,.04),dt=_t(N+G*K,B+s*y(e,.88,.97),V+T*K),vt=_t(G*y(e,-.65,.65)+I*y(e,-.75,.75),y(e,.28,.8),T*y(e,-.65,.65)+_*y(e,-.75,.75));no(o,dt,vt,y(e,.13,.2)*q,y(e,.09,.14)*q,y(e,-1.2,1.2),.022,y(e,i,p))}}}}function Mp(t,o,e){const n=U2(),[r,s]=n.s,[a,h]=n.o,i=(a+h)/2,p=(a-h)/2,u=s-p,m=(a-h)*.8,l=n.height-.04;Za(t,o,e,[k0(r+n.wall,i),k0((r+s)/2,i),k0(s-n.wall,i)],m,1.24,!1,l,.16,.44,0,{columns:[17,16],leafScale:.7}),Za(t,o,e,[k0(u,i),k0(u,-3.1),k0(u,-4.85)],m,.94,!1,l,.1,.34,0,{columns:[9,9],leafScale:.7})}function qa(t,o,e,n,r,s,a=0){const h=At(n,r)+a,i=_t(n,h-.14,r),p=16;for(let u=0;u<p;u++){const m=u<6?0:u<12?1:2,l=u*2.39996+y(e,-.22,.22),c=(m===0?.22:m===1?.52:.76)*s*y(e,.82,1.18),d=(m===0?1.42:m===1?1.12:.78)*s*y(e,.86,1.14),v=Math.cos(l),f=Math.sin(l),w=_t(n+v*c,h+d,r+f*c);Zt(t,i,w,.026*s,.015*s,5);const b=(m===0?.78:m===1?.88:.74)*s*y(e,.88,1.14),M=(.28+.08*(1-m*.2))*s*y(e,.88,1.14),S=_t(v*.82,m===0?.72:m===1?.42:.16,f*.82).normalize(),k=w.clone().addScaledVector(S,b*.54),z=_t(v*.94,m===0?.24:m===1?-.14:-.36,f*.94).normalize(),g=y(e,.44,.82);no(o,w,S,b*.62,M,y(e,-.35,.35),.045*s,g),no(o,k,z,b*.58,M*.86,y(e,-.45,.45),.035*s,g+.04)}}function Mr(t,o,e,n,r,s,a,h,i=0,p=.14,u=.38,m=At,l){const c=h?r.length:r.length-1,d=s*.76,v=a*.9;for(let f=0;f<c;f++){const w=r[f],b=r[(f+1)%r.length],M=b[0]-w[0],S=b[1]-w[1],k=Math.hypot(M,S);if(k<.05)continue;const z=M/k,x=-(S/k),P=z,A=Math.max(1,Math.ceil(k/1.2));for(let I=0;I<A;I++){const _=I/A,G=(I+1)/A,T=w[0]+M*_,R=w[1]+S*_,q=w[0]+M*G,W=w[1]+S*G,C=m(T,R),N=m(q,W),V=d*.5,B=[[T-x*V,C-.12,R-P*V],[q-x*V,N-.12,W-P*V],[q+x*V,N-.12,W+P*V],[T+x*V,C-.12,R+P*V]],F=[[T-x*V*.94,C+i+v,R-P*V*.94],[q-x*V*.94,N+i+v,W-P*V*.94],[q+x*V*.94,N+i+v,W+P*V*.94],[T+x*V*.94,C+i+v,R+P*V*.94]];as(t,B,F)}const j=Math.max(1,Math.round(((l==null?void 0:l[f])??k)/.42));for(let I=0;I<j;I++){const _=(I+.5)/j,G=w[0]+M*_+(n()-.5)*.06,T=w[1]+S*_+(n()-.5)*.06,R=m(G,T),q=R+i,W=_t(G,R-.12,T),C=_t(G,q+a*y(n,.78,.88),T);Zt(o,W,C,.018,.008,4),rc(o,e,n,C.clone(),_t((n()-.5)*.4,.92,(n()-.5)*.4).normalize(),.1,.22,.12,5,p,u);for(const N of[-1,1]){const V=q+a*y(n,.36,.72),B=_t(G,V,T),F=_t(x*N,y(n,.08,.45),P*N).normalize();rc(o,e,n,B,F,s*.44,.21,.11,4,p,u)}}}}function f2(t,o,e,n,r,s,a,h,i=36,p=0,u=.14,m=.4){const c=a*.84*.5,d=h*.94,v=Math.min(.11,d*.18),f=Math.min(.085,c*.24),w=[],b=[],M=[];for(let I=0;I<i;I++){const _=I/i*Math.PI*2,G=Math.cos(_),T=Math.sin(_);w.push(G),b.push(T),M.push(At(n+G*s,r+T*s))}const S=(I,_,G)=>[n+w[I]*_,G,r+b[I]*_],k=s+c,z=s+c*.98,g=s+c-f,x=Math.max(.2,s-c),P=Math.max(.2,s-c*.98),A=Math.max(.2,s-c+f);for(let I=0;I<i;I++){const _=(I+1)%i,G=M[I]-.12,T=M[_]-.12,R=M[I]+p+d,q=M[_]+p+d,W=R-v,C=q-v;t.quad(S(_,k,T),S(I,k,G),S(I,z,W),S(_,z,C)),t.quad(S(_,z,C),S(I,z,W),S(I,g,R),S(_,g,q)),t.quad(S(I,x,G),S(_,x,T),S(_,P,C),S(I,P,W)),t.quad(S(I,P,W),S(_,P,C),S(_,A,q),S(I,A,R)),t.quad(S(I,A,R),S(_,A,q),S(_,g,q),S(I,g,R)),t.quad(S(_,x,T),S(I,x,G),S(I,k,G),S(_,k,T))}const E=2*Math.PI*s,j=Math.max(i*2,Math.round(E/.21));for(let I=0;I<j;I++){const _=(I+y(e,-.25,.25))/j*Math.PI*2,G=Math.cos(_),T=Math.sin(_),R=-T,q=G,W=At(n+G*s,r+T*s)+p;for(let C=0;C<3;C++){const N=(C+.5+y(e,-.18,.18))/3,V=W+h*(.14+.78*N),B=s+c*(C===2?.88:.96),F=_t(n+G*B,V,r+T*B);for(let H=0;H<2;H++){const K=y(e,-.85,.85),dt=_t(G*y(e,.45,.95)+R*K,y(e,-.25,.65),T*y(e,.45,.95)+q*K);no(o,F,dt,y(e,.16,.24),y(e,.11,.16),y(e,-1.1,1.1),y(e,.015,.035),y(e,u,m))}}for(let C=0;C<2;C++){const N=W+h*(.34+.42*C+y(e,-.06,.06)),V=Math.max(.2,s-c*.94),B=_t(n+G*V,N,r+T*V),F=y(e,-.75,.75),H=_t(-G*y(e,.45,.9)+R*F,y(e,-.15,.55),-T*y(e,.45,.9)+q*F);no(o,B,H,y(e,.16,.23),y(e,.11,.16),y(e,-1,1),.025,y(e,u,m))}for(const C of[-c*.62,0,c*.62]){const N=s+C+y(e,-.05,.05),V=_t(n+G*N,W+h*y(e,.88,.96),r+T*N),B=_t(G*y(e,-.65,.65)+R*y(e,-.75,.75),y(e,.28,.78),T*y(e,-.65,.65)+q*y(e,-.75,.75));no(o,V,B,y(e,.17,.25),y(e,.12,.17),y(e,-1.2,1.2),.025,y(e,u,m))}}}function rn(t,o,e,n,r,s,a,h,i,p=.24,u=5,m){const l=m??At(n,r),c=s*y(e,.34,.42),d=_t(n,l-.18,r),v=_t(n+y(e,-.14,.14),l+c*.55,r+y(e,-.14,.14)),f=_t(n+y(e,-.22,.22),l+c,r+y(e,-.22,.22));Zt(t,d,v,p*1.15,p*.92,8),Zt(t,v,f,p*.92,p*.74,8);for(let w=0;w<u;w++){const b=w/u*Math.PI*2+y(e,-.35,.35),M=a*y(e,.35,.56),S=(s-c)*y(e,.44,.65),k=f.clone().add(_t(Math.cos(b)*M,S,Math.sin(b)*M));Zt(t,f,k,p*.52,p*.32,7);for(let z=0;z<3;z++){const g=b+(z-1)*.65+y(e,-.22,.22),x=a*y(e,.32,.55),P=(s-c)*y(e,.18,.46),A=k.clone().add(_t(Math.cos(g)*x,P,Math.sin(g)*x));Zt(t,k,A,p*.28,p*.11,5);for(let E=0;E<4;E++){const j=g+(E-1.5)*.85+e()*.3,I=_t(Math.cos(j),y(e,-.15,.58),Math.sin(j)).normalize(),_=k.clone().lerp(A,.55+.45*(E/3));rc(t,o,e,_,I,y(e,.65,1.15),y(e,.42,.68),y(e,.24,.38),7,h,i)}}}}function kp(t,o,e,n,r,s,a,h=.34){const i=At(n,r),p=s*y(e,.33,.39),u=_t(n,i-.22,r),m=_t(n+y(e,-.12,.12),i+p*.54,r+y(e,-.12,.12)),l=_t(n+y(e,-.18,.18),i+p,r+y(e,-.18,.18));Zt(t,u,m,h*1.18,h*.94,8),Zt(t,m,l,h*.94,h*.78,8);const c=(f,w,b)=>{for(let M=0;M<b;M++){const S=M*2.39996+e()*.65,k=y(e,-.45,.72),z=w*y(e,.08,.68),g=Math.cos(k),x=_t(Math.cos(S)*g,Math.sin(k),Math.sin(S)*g),P=f.clone().addScaledVector(x,z),A=x.clone().add(_t(y(e,-.35,.35),y(e,-.25,.42),y(e,-.35,.35))),E=y(e,.45,.75),j=E*y(e,.68,.86);no(o,P,A,E,j,y(e,-1.25,1.25),E*y(e,.08,.18),y(e,1.55,1.98))}},d=7;for(let f=0;f<d;f++){const w=f/d*Math.PI*2+y(e,-.24,.24),b=f%3===0,M=a*y(e,b?.3:.42,b?.5:.64),S=(s-p)*y(e,b?.48:.28,b?.68:.52),k=l.clone().add(_t(Math.cos(w)*M,S,Math.sin(w)*M));Zt(t,l,k,h*.54,h*.32,7);for(let z=0;z<4;z++){const g=w+(z-1.5)*.54+y(e,-.18,.18),x=a*y(e,.32,.56),P=(s-p)*y(e,b?.16:.04,b?.44:.34),A=k.clone().add(_t(Math.cos(g)*x,P,Math.sin(g)*x));A.y=Math.max(i+4.35,A.y),Zt(t,k,A,h*.28,h*.11,5);const E=k.clone().lerp(A,.58);c(E,.95,10);for(let j=0;j<3;j++){const I=g+(j-1)*.72+y(e,-.22,.22),_=y(e,.85,1.45),G=y(e,-.18,.78),T=k.clone().lerp(A,.7+.3*(j/2)),R=T.clone().add(_t(Math.cos(I)*_,G,Math.sin(I)*_));R.y=Math.max(i+4.15,R.y),Zt(t,T,R,.036,.012,4),c(R,1.05,14)}}}const v=i+s*.76;for(let f=0;f<18;f++){const w=f*2.39996+e()*.4,b=a*y(e,.14,.72),M=v+(1-b/(a*.85)*.55)*s*.19+y(e,-.4,.45);c(_t(n+Math.cos(w)*b,M,r+Math.sin(w)*b),1.15,10)}}function Co(t,o,e,n,r=3,s=0,a=0){if(o.length<2)return;const h=[],i=[],p=o.length;for(let g=0;g+1<p;g++){const x=o[Math.max(0,g-1)],P=o[g],A=o[g+1],E=o[Math.min(p-1,g+2)],j=e[Math.max(0,g-1)],I=e[g],_=e[g+1],G=e[Math.min(p-1,g+2)],T=g===p-2?r+1:r;for(let R=0;R<T;R++){const q=R/r,W=q*q,C=W*q,N=(V,B,F,H)=>.5*(2*B+(-V+F)*q+(2*V-5*B+4*F-H)*W+(-V+3*B-3*F+H)*C);h.push(_t(N(x.x,P.x,A.x,E.x),N(x.y,P.y,A.y,E.y),N(x.z,P.z,A.z,E.z))),i.push(Math.max(.004,N(j,I,_,G)))}}const u=h.length,m=n+1,l=[];for(let g=0;g<u;g++){const x=h[Math.max(0,g-1)],P=h[Math.min(u-1,g+1)];l.push(P.clone().sub(x).normalize())}const c=[],d=[],v=l[0],f=Math.abs(v.y)>.92?_t(1,0,0):_t(0,1,0);let w=v.clone().cross(f).normalize();for(let g=0;g<u;g++){const x=l[g],P=w.clone().addScaledVector(x,-w.dot(x));w=P.lengthSq()>1e-8?P.normalize():x.clone().cross(Math.abs(x.y)>.9?_t(1,0,0):_t(0,1,0)).normalize();const A=x.clone().cross(w).normalize();c.push(w.clone()),d.push(A)}const b=[],M=[],S=[0];for(let g=1;g<u;g++)S.push(S[g-1]+h[g].distanceTo(h[g-1]));for(let g=0;g<u;g++){const x=g/Math.max(1,u-1),P=g===0?i[1]-i[0]:g===u-1?i[u-1]-i[u-2]:(i[g+1]-i[g-1])*.5,A=g===0?Math.max(1e-4,S[1]-S[0]):g===u-1?Math.max(1e-4,S[u-1]-S[u-2]):Math.max(1e-4,(S[g+1]-S[g-1])*.5),E=P/A,j=[],I=[];for(let _=0;_<=n;_++){const G=_/n*Math.PI*2,T=Math.cos(G),R=Math.sin(G),q=c[g].clone().multiplyScalar(T).addScaledVector(d[g],R),W=s>0?1+s*(.62*Math.sin(G*5+a+x*4.2)+.38*Math.cos(G*3-a*1.3+x*6.5)):1,C=i[g]*W,N=h[g].clone().addScaledVector(q,C),V=q.clone().addScaledVector(l[g],-E).normalize();j.push(F0(N)),I.push(F0(V))}b.push(j),M.push(I)}const k=t.vertexCount;for(let g=0;g<u;g++){const x=S[g];for(let P=0;P<=n;P++)t.vertex(b[g][P],M[g][P],P/n*(2*Math.PI*i[g]),x)}for(let g=0;g+1<u;g++)for(let x=0;x<n;x++){const P=k+g*m+x,A=k+g*m+x+1,E=k+(g+1)*m+x,j=k+(g+1)*m+x+1;t.tri(P,A,j),t.tri(P,j,E)}const z=(g,x)=>{const P=x?l[g]:l[g].clone().negate(),A=F0(P),E=h[g].clone().addScaledVector(P,x?i[g]*.25:0),j=t.vertex(F0(E),A,0,0),I=t.vertexCount;for(let _=0;_<n;_++)t.vertex(b[g][_],A,0,0);for(let _=0;_<n;_++){const G=(_+1)%n;x?t.tri(j,I+_,I+G):t.tri(j,I+G,I+_)}};z(0,!1),z(u-1,!0)}function m1(t,o,e,n,r,s,a){const h=n.clone().normalize(),i=e.clone(),p=e.clone().addScaledVector(h,.1),u=e.clone().addScaledVector(h,.23),m=e.clone().addScaledVector(h,.34),l=e.clone().addScaledVector(h,.41);Co(t,[i,p,u,m,l],[r,s*.96,s*1.12,s*.88,s*.34],14,2,.1,o()*Math.PI*2);for(let c=0;c<5;c++){const d=c/5*Math.PI*2+y(o,-.28,.28),v=u.clone().add(_t(Math.cos(d)*s*.32,-.03,Math.sin(d)*s*.32)),f=v.clone().add(_t(Math.cos(d)*s*.56,y(o,.02,.09),Math.sin(d)*s*.56)),w=f.clone().add(_t(Math.cos(d)*s*.22,.05,Math.sin(d)*s*.22));Co(t,[v,f,w],[s*.46,s*.4,s*.14],10,2,.08,c)}for(let c=0;c<a;c++){const d=c/a*Math.PI*2+y(o,-.32,.32),v=s*y(o,.22,.68),f=m.clone().add(_t(Math.cos(d)*v,y(o,-.05,.04),Math.sin(d)*v)),w=y(o,.22,.42),b=y(o,.06,.18),M=f.clone().add(_t(Math.cos(d)*b*.68,w*.52,Math.sin(d)*b*.68)),S=M.clone().add(_t(Math.cos(d+y(o,-.3,.3))*b*.36,w*.48,Math.sin(d+y(o,-.3,.3))*b*.36)),k=y(o,.02,.03);if(Co(t,[f,M,S],[k,k*.58,.007],8,2),c%2===0){const z=d+(c%4===0?.65:-.65),g=y(o,.14,.24),x=M.clone().add(_t(Math.cos(z)*g*.55,g*.84,Math.sin(z)*g*.55));Co(t,[M,M.clone().lerp(x,.55),x],[k*.55,k*.35,.006],6,1)}}}function zp(t,o,e,n){const r=At(e,n),s=(d,v,f)=>_t(e+d,r+v,n+f),a=[s(0,-.2,0),s(.014,.16,-.01),s(.044,.66,-.026),s(.056,1.24,-.016),s(.02,1.76,.016),s(-.02,2.18,.028)];Co(t,a,[.3,.236,.204,.194,.21,.242],16,3,.055,.4);for(let d=0;d<5;d++){const v=d/5*Math.PI*2+y(o,-.22,.22),f=s(Math.cos(v)*.26,-.18,Math.sin(v)*.26),w=s(Math.cos(v)*.18,.12,Math.sin(v)*.18),b=s(Math.cos(v)*.09,.48,Math.sin(v)*.09);Co(t,[f,w,b],[.105,.078,.032],10,2)}const i=a[a.length-1];Co(t,[s(-.08,1.84,.05),s(-.22,1.96,.1),s(-.28,2.02,.12)],[.082,.056,.024],10,2,.08,1.1);const p=[i.clone().add(_t(.04,-.04,-.02)),s(.24,2.66,-.15),s(.42,3.2,-.27),s(.48,3.68,-.34),s(.46,4.04,-.34)];Co(t,p,[.158,.136,.122,.114,.124],12,3,.05,.9),m1(t,o,p[4],_t(.06,1,-.05),.124,.182,8);const u=[p[2].clone(),s(.64,3.38,-.18),s(.79,3.68,-.09)];Co(t,u,[.106,.092,.1],12,2,.06,2.1),m1(t,o,u[2],_t(.26,.95,.14),.1,.154,7);const m=[i.clone().add(_t(-.04,-.04,.02)),s(-.24,2.62,.14),s(-.38,3.16,.25),s(-.44,3.64,.3),s(-.4,3.98,.29)];Co(t,m,[.152,.132,.118,.11,.12],12,3,.05,1.7),m1(t,o,m[4],_t(-.08,1,.06),.12,.176,8);const l=[i.clone().add(_t(-.1,.08,.06)),s(-.46,2.64,.28),s(-.76,3,.45),s(-.84,3.44,.49)];Co(t,l,[.122,.102,.092,.1],12,3,.06,2.8),m1(t,o,l[3],_t(-.18,.98,.12),.1,.152,7);const c=[i.clone().add(_t(-.02,0,-.04)),s(-.08,2.74,-.34),s(-.14,3.28,-.56),s(-.12,3.72,-.62)];Co(t,c,[.132,.112,.1,.108],12,3,.05,3.6),m1(t,o,c[3],_t(-.04,.98,-.18),.108,.156,7)}function Sp(t,o,e,n,r,s,a){const h=At(r,s),i=[_t(r,h-.2,s),_t(r,h+a*.35,s),_t(r,h+a*.72,s),_t(r,h+a,s)];Co(t,i,[.3,.22,.12,.028],12,3);const p=19;for(let m=0;m<p;m++){const l=m/(p-1),c=h+kt(2.4,a-.18,l),d=kt(3.45,.38,Math.pow(l,.9)),v=m<7?8:m<14?7:6,f=m*.68;for(let w=0;w<6;w++){const b=f+w/6*Math.PI*2+y(n,-.18,.18),M=_t(r+Math.cos(b)*.14,c-.04,s+Math.sin(b)*.14),S=_t(Math.cos(b)*.85,.52,Math.sin(b)*.85);no(e,M,S,kt(.64,.28,l),kt(.24,.13,l),y(n,-.45,.45),.035,y(n,.08,.24))}for(let w=0;w<v;w++){const b=f+w/v*Math.PI*2+y(n,-.07,.07),M=Math.cos(b),S=Math.sin(b),k=-S,z=M,g=_t(r,c,s),x=_t(r+M*d*.56,c-d*.06,s+S*d*.56),P=_t(r+M*d,c+d*.19,s+S*d);Zt(t,g,x,kt(.052,.02,l),kt(.032,.012,l),5),Zt(o,g.clone().lerp(x,.18),x.clone().add(_t(0,.03,0)),kt(.14,.06,l),kt(.11,.045,l),6),Zt(o,x.clone().add(_t(0,.03,0)),P.clone().add(_t(0,.04,0)),kt(.11,.045,l),kt(.042,.018,l),6);const A=Math.max(5,Math.round(d*4.2));for(let E=1;E<=A;E++){const j=E/A,I=j<.56?g.clone().lerp(x,j/.56):x.clone().lerp(P,(j-.56)/.44),_=kt(1,.58,j*.72)*kt(1,.48,l);for(const G of[-1,1]){const T=_t(M*.64+k*G*.74,y(n,.24,.58),S*.64+z*G*.74);no(e,I,T,y(n,.34,.48)*_,y(n,.14,.2)*_,y(n,-.55,.55),.03,y(n,.08,.3));const R=_t(M*.42+k*G*.46,y(n,.72,1.08),S*.42+z*G*.46);no(e,I.clone().add(_t(0,.03,0)),R,y(n,.24,.36)*_,y(n,.11,.16)*_,y(n,-.7,.7),.025,y(n,.1,.34))}}for(let E=0;E<4;E++){const j=_t(M*.78+k*(E-1.5)*.36,y(n,.55,.98),S*.78+z*(E-1.5)*.36);no(e,P,j,kt(.38,.2,l),kt(.15,.09,l),y(n,-.45,.45),.025,y(n,.1,.32))}}}const u=_t(r,h+a-.22,s);Zt(o,u,u.clone().add(_t(0,.65,0)),.075,.014,6);for(let m=0;m<10;m++){const l=m*2.39996+n()*.22,c=u.clone().add(_t(Math.cos(l)*.05,m*.06,Math.sin(l)*.05)),d=_t(Math.cos(l)*.32,1,Math.sin(l)*.32);no(e,c,d,y(n,.26,.38),y(n,.1,.15),y(n,-.45,.45),.02,y(n,.08,.28))}}function Pp(t,o,e,n,r,s,a,h,i){const p=At(n,r),u=y(e,-.07,.07),m=y(e,-.07,.07),l=e()*Math.PI*2,c=10,d=[0,.16,.38,.58,.75,.87,.94],v=[.94,.98,.94,.82,.64,.38,.18],f=[];for(let g=0;g<d.length;g++){const x=d[g],P=g===0?p-.22:p+s*x,A=n+u*x,E=r+m*x,j=a*v[g],I=[];for(let _=0;_<c;_++){const G=_/c*Math.PI*2+l*.25,T=1+.08*Math.sin(G*2+l+x*3.1)+.05*Math.cos(G*3-l*1.4+x*4.5),R=j*T;I.push([A+Math.cos(G)*R,P,E+Math.sin(G)*R])}f.push(I)}for(let g=0;g+1<f.length;g++){const x=f[g],P=f[g+1];for(let A=0;A<c;A++){const E=(A+1)%c;t.quad(x[E],x[A],P[A],P[E])}}const w=[n+u*.97,p+s*.97,r+m*.97],b=f[f.length-1],M=[0,1,0],S=t.vertex(w,M,0,0);for(let g=0;g<c;g++){const x=(g+1)%c,P=t.vertex(b[x],M,0,0),A=t.vertex(b[g],M,0,0);t.tri(S,P,A)}const k=12;for(let g=0;g<k;g++){const x=.06+g/(k-1)*.88,P=p+s*x,A=n+u*x,E=r+m*x,j=x<.36?kt(.95,.98,x/.36):kt(.98,.22,Math.pow((x-.36)/.64,1.25)),I=a*j,_=8;for(let G=0;G<_;G++){const T=l+g*.48+G/_*Math.PI*2+y(e,-.18,.18),R=Math.cos(T),q=Math.sin(T),C=R*h+q*i>-.15?4:1,N=_t(A+R*I*.9,P,E+q*I*.9),V=-q,B=R;for(let F=0;F<C;F++){const H=N.clone().add(_t(V*y(e,-.16,.16)+R*y(e,-.04,.05),y(e,-.2,.22),B*y(e,-.16,.16)+q*y(e,-.04,.05))),K=_t(R*y(e,.36,.72)+V*y(e,-.34,.34),y(e,.65,1.08),q*y(e,.36,.72)+B*y(e,-.34,.34)),dt=kt(.37,.23,x)*y(e,.84,1.18),vt=dt*y(e,.44,.58);no(o,H,K,dt,vt,y(e,-.75,.75),dt*.09,y(e,.1,.46))}}}const z=_t(n+u*.94,p+s*.92,r+m*.94);for(let g=0;g<12;g++){const x=g*2.39996+e()*.35,P=a*y(e,.06,.24),A=z.clone().add(_t(Math.cos(x)*P,y(e,-.14,.16),Math.sin(x)*P)),E=_t(Math.cos(x)*y(e,.28,.55),y(e,.75,1.05),Math.sin(x)*y(e,.28,.55)),j=y(e,.23,.33);no(o,A,E,j,j*y(e,.46,.6),y(e,-.8,.8),j*.09,y(e,.12,.44))}}function p2(t,o,e,n,r,s=0){const a=o(t.base.ironGreen),h=o(t.base.steel),i=o(t.base.ceramicWhite),p=At(e,n)+s;Zt(a,_t(e,p-.18-s,n),_t(e,p+.04,n),.075,.075,8),Y0(a,e,n,1,0,-.14,.14,-.14,.14,p-.02,p+.035);for(const d of[-.1,.1])for(const v of[-.1,.1])Zt(h,_t(e+d,p+.03,n+v),_t(e+d,p+.055,n+v),.012,.012,6);const u=p+r-.56;Zt(a,_t(e,p+.035,n),_t(e,p+.52,n),.095,.068,10),Zt(a,_t(e,p+.52,n),_t(e,u,n),.056,.038,10),Zt(a,_t(e,p+.49,n),_t(e,p+.55,n),.088,.078,10);const m=u+.09,l=m+.28,c=l+.19;Zt(a,_t(e,u,n),_t(e,m,n),.065,.14,6),Zt(i,_t(e,m,n),_t(e,l,n),.135,.195,6);for(let d=0;d<6;d++){const v=d/6*Math.PI*2;Zt(a,_t(e+Math.cos(v)*.142,m,n+Math.sin(v)*.142),_t(e+Math.cos(v)*.202,l,n+Math.sin(v)*.202),.011,.011,4)}Zt(a,_t(e,l,n),_t(e,c,n),.25,.025,6),Zt(a,_t(e,c,n),_t(e,c+.08,n),.024,.008,6)}function u2(t,o,e,n,r=.87){const s=o(t.redStripe),a=o(t.base.ironBlack),h=At(e,n);cc(a,e,h,n,[[.094,-.14],[.092,.015],[.086,.035],[.075,.045]],20,1,.2);const i=.074;cc(s,e,h,n,[[i,.01],[i,r*.34],[i,r*.69],[i,r-.042],[i*.94,r-.022],[i*.72,r-.007],[i*.36,r],[0,r+.004]],20,1,r)}function m2(t,o,e,n,r=0){const s=o(t.base.painted),a=o(t.base.lifeRing),h=o(t.redStripe),i=o(t.base.ironBlack),p=o(t.base.steel),u=n[0]-e[0],m=n[1]-e[1],l=Math.hypot(u,m)||1,c=u/l,d=m/l,v=At(e[0],e[1]),f=At(n[0],n[1]);Y0(i,e[0],e[1],c,d,-.21,.21,-.19,.19,v-.12,v+.08),Y0(s,e[0],e[1],c,d,-.19,.19,-.17,.17,v+.08,v+1.04),Y0(a,e[0],e[1],c,d,-.2,.2,-.18,.18,v+1.04,v+1.12),Zt(p,_t(e[0]-d*.17,v+.95,e[1]+c*.17),_t(e[0]-d*.25,v+.95,e[1]+c*.25),.075,.068,12);const w=-d,b=c,M=.21,S=_t(e[0]+w*M+c*.05,v+.95,e[1]+b*M+d*.05),k=_t(n[0]+w*M-c*.02,f+.95,n[1]+b*M-d*.02),z=S.distanceTo(k),g=e[0]+w*M,x=v+.95,P=e[1]+b*M,A=r*Math.PI/180,E=Math.cos(A),j=Math.sin(A),I=r>0?0:(f-v)/Math.max(.1,z),_=(vt,Dt,Tt)=>[g+c*(vt*E-Dt*j)+w*Tt,x+vt*j+Dt*E+vt*I,P+d*(vt*E-Dt*j)+b*Tt],G=2,T=2+z+.04,R=_(-.04,-.045,-.024),q=_(z,-.045,-.024),W=_(z,-.045,.024),C=_(-.04,-.045,.024),N=_(-.04,.045,-.024),V=_(z,.045,-.024),B=_(z,.045,.024),F=_(-.04,.045,.024);h.quadUV(C,W,B,F,[G,0],[T,0],[T,.09],[G,.09]),h.quadUV(q,R,N,V,[T,0],[G,0],[G,.09],[T,.09]),h.quadUV(F,B,V,N,[G,0],[T,0],[T,.05],[G,.05]),h.quadUV(R,q,W,C,[G,0],[T,0],[T,.05],[G,.05]),h.quadUV(W,q,V,B,[T,0],[T+.05,0],[T+.05,.09],[T,.09]),h.quadUV(R,C,F,N,[G,0],[G+.05,0],[G+.05,.09],[G,.09]);const H=n[0]+w*M,K=n[1]+b*M,dt=At(H,K);Y0(p,H,K,c,d,-.11,.11,-.11,.11,dt-.1,dt+.025),Y0(a,H,K,c,d,-.04,.04,-.04,.04,dt+.025,dt+.91),Zt(a,_t(H,dt+.9,K),_t(H+w*.075,dt+1.03,K+b*.075),.018,.014,6),Zt(a,_t(H,dt+.9,K),_t(H-w*.075,dt+1.03,K-b*.075),.018,.014,6),Y0(i,H,K,c,d,-.09,-.04,-.04,.04,dt+.52,dt+.64)}function Ap(t,o,e){const n=o(t.carPaint),r=o(t.carGlass),s=o(t.tyre),a=o(t.base.steel),h=o(t.base.ironBlack),i=o(t.base.ceramicWhite),p=o(t.base.lifeRing),u=e.length,m=e.width,l=e.height,c=Math.cos(e.angle),d=Math.sin(e.angle),v=-d,f=c,w=u*.31,b=At(e.x-c*w,e.z-d*w),M=At(e.x+c*w,e.z+d*w),S=ee=>kt(b,M,ee/(2*w)+.5),k=(ee,Ut,Pe)=>[e.x+c*ee+v*Pe,S(ee)+Ut,e.z+d*ee+f*Pe],z=(ee,Ut,Pe,ie,Kt)=>[k(ee,Kt,Pe),k(Ut,Kt,Pe),k(Ut,Kt,ie),k(ee,Kt,ie)],g=(ee,Ut,Pe=!0)=>{const ie=Ut.length,Kt=Ut[0].length,Ae=Array.from({length:ie},()=>Array.from({length:Kt},()=>[0,0,0])),je=(Ot,et,zt)=>{const ut=Ut[Ot+1][et],It=Ut[Ot][et],Ft=Ut[Ot+1][zt],Lt=It[0]-ut[0],Vt=It[1]-ut[1],ne=It[2]-ut[2],Jt=Ft[0]-ut[0],re=Ft[1]-ut[1],oe=Ft[2]-ut[2],de=Vt*oe-ne*re,he=ne*Jt-Lt*oe,$e=Lt*re-Vt*Jt;for(const[ye,te]of[[Ot+1,et],[Ot,et],[Ot,zt],[Ot+1,zt]])Ae[ye][te][0]+=de,Ae[ye][te][1]+=he,Ae[ye][te][2]+=$e};for(let Ot=0;Ot+1<ie;Ot++)for(let et=0;et+1<Kt;et++)je(Ot,et,et+1);const Xe=ee.vertexCount;for(let Ot=0;Ot<ie;Ot++)for(let et=0;et<Kt;et++){const zt=Ae[Ot][et],ut=Math.hypot(zt[0],zt[1],zt[2])||1;ee.vertex(Ut[Ot][et],[zt[0]/ut,zt[1]/ut,zt[2]/ut],Ot/Math.max(1,ie-1),et/Math.max(1,Kt-1))}for(let Ot=0;Ot+1<ie;Ot++)for(let et=0;et+1<Kt;et++){const zt=Xe+(Ot+1)*Kt+et,ut=Xe+Ot*Kt+et,It=Xe+Ot*Kt+(et+1),Ft=Xe+(Ot+1)*Kt+(et+1);ee.tri(zt,ut,It),ee.tri(zt,It,Ft)}if(Pe)for(let Ot=0;Ot+1<ie;Ot++)ee.quad(Ut[Ot+1][Kt-1],Ut[Ot][Kt-1],Ut[Ot][0],Ut[Ot+1][0]);const Qt=(Ot,et)=>{let zt=0,ut=0,It=0;for(const Jt of Ot)zt+=Jt[0],ut+=Jt[1],It+=Jt[2];const Ft=[zt/Kt,ut/Kt,It/Kt],Lt=et?[c,0,d]:[-c,0,-d],Vt=ee.vertex(Ft,Lt,0,0),ne=ee.vertexCount;for(let Jt=0;Jt<Kt;Jt++){const re=et?ie-1:0,oe=Ae[re][Jt],de=Math.hypot(oe[0],oe[1],oe[2])||1;let he=Lt[0]*.65+oe[0]/de*.35,$e=Lt[1]*.65+oe[1]/de*.35,ye=Lt[2]*.65+oe[2]/de*.35;const te=Math.hypot(he,$e,ye)||1;ee.vertex(Ot[Jt],[he/te,$e/te,ye/te],0,0)}for(let Jt=0;Jt<Kt;Jt++){const re=(Jt+1)%Kt;et?ee.tri(Vt,ne+Jt,ne+re):ee.tri(Vt,ne+re,ne+Jt)}};Qt(Ut[0],!1),Qt(Ut[ie-1],!0)},x=(ee,Ut,Pe,ie,Kt,Ae,je,Xe,Qt,Ot,et,zt,ut)=>[k(ee,Ut,-Pe),k(ee,ie,-Kt),k(ee,Ae,-je),k(ee,Xe,-Qt),k(ee,Ot,-et),k(ee,zt,-ut),k(ee,zt,ut),k(ee,Ot,et),k(ee,Xe,Qt),k(ee,Ae,je),k(ee,ie,Kt),k(ee,Ut,Pe)],P=l>1.53,A=l<=1.47,E=P?.325:.295,j=.2,I=m*.5,_=u*.5,G=P?.24:.2,T=P?.92:.83,R=P?.86:.76,q=P?.66:.57,W=P?.92:A?.86:.81;for(const ee of[-1,1]){const Ut=ee*w,Pe=S(Ut)+E;for(const ie of[-1,1]){const Kt=ie*(I-.018),Ae=Kt-ie*j,je=_t(e.x+c*Ut+v*Ae,Pe,e.z+d*Ut+f*Ae),Xe=_t(e.x+c*Ut+v*Kt,Pe,e.z+d*Ut+f*Kt);Zt(s,je,Xe,E,E,18);const Qt=Kt+ie*.016,Ot=Ae-ie*.035;Zt(h,_t(e.x+c*Ut+v*Ot,Pe+.022,e.z+d*Ut+f*Ot),_t(e.x+c*Ut+v*Qt,Pe+.022,e.z+d*Ut+f*Qt),E*1.13,E*1.09,16);const et=_t(e.x+c*Ut+v*(Kt-ie*.006),Pe,e.z+d*Ut+f*(Kt-ie*.006)),zt=_t(e.x+c*Ut+v*(Kt+ie*.015),Pe,e.z+d*Ut+f*(Kt+ie*.015));Zt(a,et,zt,E*.68,E*.6,16);const ut=_t(e.x+c*Ut+v*(Kt+ie*.022),Pe,e.z+d*Ut+f*(Kt+ie*.022));Zt(h,zt,ut,E*.22,E*.16,10)}}as(h,z(-_+.14,_-.14,-I+.16,I-.16,G-.04),z(-_+.1,_-.1,-I+.1,I-.1,G+.08)),n.seed=e.seed;const C=_*.43,N=A||P?-_+.28:-_*.64,V=kt(C,_-.22,.38),B=kt(C,_-.16,.74),F=[x(-_,G+.1,I*.64,G+.17,I*.76,.52,I*.81,W-.16,I*.78,W-.06,I*.7,W-.03,I*.48),x(-_+.13,G+.03,I*.82,G+.09,I*.93,.55,I*.97,W-.09,I*.94,W-.01,I*.86,W+.02,I*.66),x(N,G,I*.89,G+.06,I*.97,.56,I,T-.08,I*.98,T,I*.91,T+.03,I*.72),x(kt(N,C,.34),G,I*.9,G+.06,I*.98,.55,I,T-.08,I*.98,T,I*.91,T+.025,I*.74),x(kt(N,C,.72),G,I*.9,G+.06,I*.98,.55,I,T-.08,I*.97,T-.01,I*.9,T+.02,I*.72),x(C,G,I*.89,G+.06,I*.97,.54,I,R-.06,I*.96,R+.01,I*.88,R+.055,I*.62),x(V,G+.01,I*.88,G+.07,I*.96,.51,I*.98,kt(R,q,.3)-.05,I*.93,kt(R,q,.28),I*.84,kt(R,q,.24)+.048,I*.56),x(B,G+.02,I*.84,G+.08,I*.92,.47,I*.94,kt(R,q,.74)-.04,I*.88,kt(R,q,.74)+.01,I*.78,kt(R,q,.72)+.045,I*.5),x(_-.13,G+.04,I*.76,G+.1,I*.86,.44,I*.89,q-.02,I*.82,q+.025,I*.72,q+.04,I*.44),x(_,G+.09,I*.58,G+.15,I*.69,.41,I*.74,q-.07,I*.68,q-.03,I*.58,q-.015,I*.34)];g(n,F,!0);const H=_*.06,K=P?-_+.34:A?-_+.42:-_*.44,dt=kt(K,H,.52),vt=P?-_+.14:A?-_+.16:-_*.64,Dt=C-.01,Tt=I*.88,Ct=I*.69,jt=I*.5,Ht=l-.06,fe=(ee,Ut,Pe,ie,Kt,Ae,je)=>[k(ee,Ut,-Kt),k(ee,Pe,-Ae),k(ee,ie,-je),k(ee,ie,je),k(ee,Pe,Ae),k(ee,Ut,Kt)],Et=kt(T,Ht,.54),ae=kt(Tt,Ct,.46)+.025;g(r,[fe(vt,T-.02,T+.04,T+.08,Tt*.82,Tt*.78,Tt*.7),fe(kt(vt,K,.65),T-.02,kt(T,Ht,.48),kt(T,Ht,.82),Tt*.94,ae*.94,Ct*.96),fe(K+.06,T-.02,Et,Ht-.008,Tt,ae,Ct),fe(dt,T-.02,Et+.01,Ht+.006,Tt,ae+.01,Ct+.008),fe(H-.04,T-.02,Et,Ht-.01,Tt*.98,ae*.98,Ct*.98),fe(kt(H,Dt,.58),T-.02,kt(T,Ht,.36),kt(T,Ht,.56),Tt*.94,Tt*.86,Ct*.95),fe(Dt,T-.02,T+.03,T+.06,Tt*.84,Tt*.78,Tt*.68)],!1);const ve=(ee,Ut,Pe,ie,Kt)=>[k(ee,Ut-.018,-ie),k(ee,Ut,-ie*.94),k(ee,kt(Ut,Pe,.68),-kt(ie,Kt,.55)),k(ee,Pe,-Kt),k(ee,Pe,Kt),k(ee,kt(Ut,Pe,.68),kt(ie,Kt,.55)),k(ee,Ut,ie*.94),k(ee,Ut-.018,ie)];g(n,[ve(K-.04,Ht-.018,l-.038,Ct*.98,jt*.92),ve(K+.18,Ht+.002,l-.006,Ct+.014,jt+.02),ve(dt,Ht+.012,l+.008,Ct+.018,jt+.025),ve(H-.16,Ht+.004,l-.008,Ct+.012,jt+.015),ve(H+.04,Ht-.02,l-.044,Ct*.97,jt*.9)],!0);for(const ee of[-1,1]){const Ut=ee*(Tt*.85),Pe=ee*(Ct*.96),ie=ee*(Tt*.96),Kt=ee*(Ct*.98);Zt(n,_t(...k(Dt,T-.01,Ut)),_t(...k(H,Ht,Pe)),.032,.026,8);const Ae=kt(K,H,.5);Zt(h,_t(...k(Ae,T-.01,ie)),_t(...k(Ae,Ht,Kt)),.03,.026,8),Zt(n,_t(...k(vt+.05,T-.01,ie)),_t(...k(K+.04,Ht,Kt)),.052,.042,8);const je=C-.16,Xe=_t(...k(je,T+.01,ee*(I*.91))),Qt=_t(...k(je-.03,T+.048,ee*(I+.1)));Zt(h,Xe,Qt,.016,.014,6);const Ot=Math.min(ee*(I+.03),ee*(I+.14)),et=Math.max(ee*(I+.03),ee*(I+.14)),zt=Math.min(ee*(I+.045),ee*(I+.125)),ut=Math.max(ee*(I+.045),ee*(I+.125));as(n,z(je-.08,je+.02,Ot,et,T+.018),z(je-.06,je+.01,zt,ut,T+.095))}as(h,z(_-.09,_-.002,-.44,.44,G+.08),z(_-.1,_+.004,-.4,.4,G+.18)),as(h,z(_-.09,_+.005,-.33,.33,q-.155),z(_-.11,_-.008,-.3,.3,q-.055));for(const ee of[-1,1]){const Ut=ee*.33,Pe=ee*(I*.77),ie=ee*(I*.95),Kt=Math.min(Ut,Pe),Ae=Math.max(Ut,Pe),je=q-.135,Xe=q-.048;as(h,z(_-.11,_+.002,Kt,Ae,je-.014),z(_-.13,_-.012,Kt,Ae,Xe+.014));const Qt=ee>0?[k(_+.008,je,Ut),k(_-.045,je+.01,Pe)]:[k(_-.045,je+.01,Pe),k(_+.008,je,Ut)],Ot=ee>0?[k(_-.012,Xe,Ut),k(_-.07,Xe+.015,Pe)]:[k(_-.07,Xe+.015,Pe),k(_-.012,Xe,Ut)];i.quad(Qt[1],Qt[0],Ot[0],Ot[1]);const et=k(_-.045,je+.01,Pe),zt=k(_-.23,je+.042,ie),ut=k(_-.07,Xe+.015,Pe),It=k(_-.26,Xe+.048,ie);ee>0?i.quad(zt,et,ut,It):i.quad(et,zt,It,ut);const Ft=ee*(I*.81),Lt=ee*(I*.965),Vt=W-.21,ne=W-.09,Jt=Math.min(Ut,Ft),re=Math.max(Ut,Ft);as(h,z(-_-.006,-_+.08,Jt,re,Vt-.012),z(-_+.006,-_+.095,Jt,re,ne+.012));const oe=k(-_-.01,Vt,Ut),de=k(-_+.042,Vt+.01,Ft),he=k(-_+.01,ne,Ut),$e=k(-_+.064,ne+.01,Ft);ee>0?p.quad(oe,de,$e,he):p.quad(de,oe,he,$e);const ye=k(-_+.23,Vt+.025,Lt),te=k(-_+.24,ne+.025,Lt);ee>0?p.quad(de,ye,te,$e):p.quad(ye,de,$e,te)}as(h,z(-_-.002,-_+.09,-I*.6,I*.6,G+.08),z(-_+.008,-_+.1,-I*.64,I*.64,G+.17)),as(i,z(_-.025,_+.01,-.23,.23,G+.16),z(_-.03,_+.008,-.23,.23,G+.255)),as(i,z(-_-.01,-_+.025,-.23,.23,G+.2),z(-_-.008,-_+.03,-.23,.23,G+.295))}function kr(t,o,e,n,r,s,a,h,i,p,u){const m=e(t),l=e(o.base.ironBlack),c=e(o.tyre),d=-a,v=s,f=u??At(n,r),w=h*.5,b=i*.5;for(const S of[-1,1])for(const k of[-1,1]){const z=n+s*S*(w-.16)+d*k*(b-.16),g=r+a*S*(w-.16)+v*k*(b-.16);Zt(c,_t(z-s*.03,f+.1,g-a*.03),_t(z+s*.03,f+.1,g+a*.03),.1,.1,8)}const M=(S,k,z)=>[n+s*S+d*z,f+k,r+a*S+v*z];as(m,[M(-w+.07,.18,-b+.07),M(w-.07,.18,-b+.07),M(w-.07,.18,b-.07),M(-w+.07,.18,b-.07)],[M(-w+.02,p-.16,-b+.02),M(w-.02,p-.16,-b+.02),M(w-.02,p-.16,b-.02),M(-w+.02,p-.16,b-.02)]),Y0(m,n,r,s,a,-w-.02,w+.02,-b-.02,b+.02,f+p-.16,f+p-.08),as(m,[M(-w,p-.08,-b),M(w,p-.08,-b),M(w,p-.08,b),M(-w,p-.08,b)],[M(-w+.1,p,-b+.08),M(w-.1,p,-b+.08),M(w-.1,p,b-.08),M(-w+.1,p,b-.08)]);for(const S of[-1,1])Zt(l,_t(n+s*S*(w-.02),f+p*.56,r+a*S*(w-.02)),_t(n+s*S*(w+.07),f+p*.56,r+a*S*(w+.07)),.032,.028,6);Y0(l,n,r,s,a,-w*.6,w*.6,b+.01,b+.05,f+p-.14,f+p-.1)}function Ip(t,o,e,n,r,s){const a=o(t.greenIgloo),h=o(t.base.ironBlack),i=o(t.base.steel),p=At(e,n);Zt(h,_t(e,p-.08,n),_t(e,p+.1,n),.74,.72,12);const u=[[.08,.73],[.62,.71],[1.08,.63],[1.38,.45],[1.56,.24],[1.64,.08]];for(let d=0;d+1<u.length;d++)Zt(a,_t(e,p+u[d][0],n),_t(e,p+u[d+1][0],n),u[d][1],u[d+1][1],12);Zt(i,_t(e,p+1.63,n),_t(e,p+1.78,n),.06,.04,8);const m=Math.hypot(r,s)||1,l=r/m,c=s/m;Zt(h,_t(e+l*.56,p+1.16,n+c*.56),_t(e+l*.69,p+1.2,n+c*.69),.14,.13,10)}function _p(t,o,e,n,r,s){const a=o(t.base.timberBench),h=o(t.base.ironBlack),i=At(e,n),p=Math.hypot(r,s)||1,u=r/p,l=s/p,c=-u,d=1.55;for(let v=0;v<4;v++){const f=-.15+v*.105;Y0(a,e,n,l,c,-d*.5,d*.5,f-.044,f+.044,i+.425,i+.458)}for(let v=0;v<3;v++){const f=-.22-v*.025,w=i+.54+v*.115;Y0(a,e,n,l,c,-d*.5,d*.5,f-.016,f+.016,w,w+.088)}for(const v of[-d*.5+.14,d*.5-.14])Y0(h,e,n,l,c,v-.024,v+.024,.15,.2,i-.08,i+.44),Y0(h,e,n,l,c,v-.024,v+.024,-.25,-.2,i-.08,i+.86),Y0(h,e,n,l,c,v-.02,v+.02,-.22,.19,i+.39,i+.43),Y0(h,e,n,l,c,v-.022,v+.022,-.22,.18,i+.61,i+.645),Y0(h,e,n,l,c,v-.018,v+.018,.14,.18,i+.43,i+.62)}function Gp(t,o,e,n,r,s){const a=o(t.base.steel),h=o(t.base.ceramicWhite),i=o(t.base.ironBlack),p=o(t.carGlass),u=At(e,n),m=Math.hypot(r,s)||1,l=r/m,c=s/m,d=c,v=-l,f=3.25;Zt(a,_t(e,u-.15,n),_t(e,u+f,n),.042,.036,10);const w=u+.84,b=u+2.28;Y0(a,e,n,d,v,-.37,.37,.04,.072,w-.02,b+.02),Y0(h,e,n,d,v,-.34,.34,.072,.08,w,b),Y0(h,e,n,d,v,-.34,.34,.032,.04,w,b),Y0(i,e,n,d,v,-.055,.055,.02,.14,u+2.7,u+2.79);const M=u+f;Zt(i,_t(e,M-.02,n),_t(e+l*.42,M+.13,n+c*.42),.034,.028,6);const S=e+l*.44,k=n+c*.44,z=M+.14,g=(x,P,A)=>[S+d*x+l*A,z+P+A*.3,k+v*x+c*A];as(i,[g(-.14,-.025,-.34),g(.14,-.025,-.34),g(.14,-.025,.34),g(-.14,-.025,.34)],[g(-.14,.025,-.34),g(.14,.025,-.34),g(.14,.025,.34),g(-.14,.025,.34)]),as(p,[g(-.12,.025,-.31),g(.12,.025,-.31),g(.12,.025,.31),g(-.12,.025,.31)],[g(-.12,.034,-.31),g(.12,.034,-.31),g(.12,.034,.31),g(-.12,.034,.31)]),as(h,[g(-.1,-.034,.02),g(.1,-.034,.02),g(.1,-.034,.3),g(-.1,-.034,.3)],[g(-.1,-.024,.02),g(.1,-.024,.02),g(.1,-.024,.3),g(-.1,-.024,.3)])}function Ep(t,o,e,n,r,s){const a=o(t.base.steel),h=o(t.disabledBlue),i=o(t.sign("wheelchair")),p=At(e,n),u=Math.hypot(r,s)||1,m=r/u,l=s/u,c=l,d=-m,v=2.15;Zt(a,_t(e,p-.14,n),_t(e,p+v,n),.032,.03,12);const f=.25,w=p+v-.5,b=p+v;Y0(a,e,n,c,d,-f,f,.024,.042,w,b),Y0(h,e,n,c,d,-.242,f-.008,.042,.05,w+.008,b-.008);const M=(k,z,g)=>[e+c*k+m*g,z,n+d*k+l*g],S=f-.008;i.quadUV(M(-S,w+.008,.052),M(S,w+.008,.052),M(S,b-.008,.052),M(-S,b-.008,.052),[0,0],[1,0],[1,1],[0,1])}function Tp(t,o){var p;const e=Xt(39601),n=o(t.base.bark),r=o(t.base.palmBark),s=o(t.base.timberGreen),a=o(t.base.foliageCore),h=o(t.leaf),i=yc(e,.55,(u,m,l,c,d)=>Zt(n,u,m,l,c,d),(u,m,l,c,d,v,f)=>Sc(h,u,m,l,c,d,v,f));{const[u,m]=Zr,l=.16;f2(a,h,e,u,m,4.45,.85,.78,36,l,.14,.4);const c=ln.island.tallPalm;an(r,s,h,e,c.x,c.z,c.height,18);const d=ln.island.euphorbia;bp(n,s,e,d.x,d.z,d.height,l);for(const v of ln.island.plants){const[f,w]=v.at;Ta(r,s,h,e,f,w,v.scale,l)}for(const[v,f,w]of[[u+1.55,m-1.25,.95],[u-1.35,m+1.85,.85],[u+2,m+.15,.8]])ii(n,h,e,v,f,w,l)}{const u=ln.centreRowPalms.items,m=[9.6,10.6,9.1,11,8.6,10.1];for(let z=0;z<$1.length;z++){const[g,x]=$1[z],P=(p=u[z])==null?void 0:p.at,A=Number.isFinite(g)?g:P?P[0]:-80,E=Number.isFinite(x)?x:P?P[1]:-30;an(r,s,h,e,A,E,m[z%m.length],16)}Mp(a,h,e);const l=va.junctionLawn,[c,d]=k0(l.pollardedTree.s,l.pollardedTree.o);zp(n,e,c,d);{const[z,g]=k0(129.6,-6.4),x=At(z,g),P=(_,G,T)=>_t(z+_,x+G,g+T);Co(n,[P(0,-.18,0),P(.05,.55,.04),P(.09,1.25,-.02),P(.02,1.85,-.06)],[.18,.145,.132,.125],12,2,.04,.7);const A=P(.02,1.85,-.06),E=[.2,1.85,3.45,5.05];for(const _ of E){const G=y(e,.95,1.35),T=A.clone().add(_t(Math.cos(_)*G*.55,y(e,.45,.72),Math.sin(_)*G*.55)),R=A.clone().add(_t(Math.cos(_)*G,y(e,.95,1.32),Math.sin(_)*G));Co(n,[A,T,R],[.095,.062,.028],8,2),ja(a,R.x,R.y+.12,R.z,.55,.36,.55,8,5);for(let q=0;q<18;q++){const W=q*2.39996+e()*.4,C=y(e,-.25,.85),N=Math.cos(C),V=_t(Math.cos(W)*N,Math.sin(C),Math.sin(W)*N),B=R.clone().addScaledVector(V,y(e,.12,.58)),F=y(e,.24,.36);no(h,B,V,F,F*.58,y(e,-1,1),.03,y(e,.38,.78))}}ja(a,z,x+3.2,g,.92,.42,.92,10,6);for(let _=0;_<26;_++){const G=_*2.39996+e()*.35,T=y(e,.15,1.45),R=_t(z+Math.cos(G)*T,x+y(e,2.85,3.68),g+Math.sin(G)*T),q=_t(Math.cos(G)*.75,y(e,.1,.85),Math.sin(G)*.75),W=y(e,.24,.38);no(h,R,q,W,W*.56,y(e,-1.1,1.1),.03,y(e,.4,.8))}const[j,I]=k0(129.1,-7.2);qa(s,h,e,j,I,.52)}const[v,f]=k0(l.featheryTree.s,l.featheryTree.o);rn(n,h,e,v,f,4.6,2.1,.34,.74,.18,5);const[w,b]=k0(l.birdOfParadise.s,l.birdOfParadise.o);qa(s,h,e,w,b,.8);const[M,S]=va.junctionLantern.at,k=Math.max(.14,ci(M,S)+.055-At(M,S));p2(t,o,M,S,va.junctionLantern.height,k);for(const z of ln.westStripTrees.items){const[g,x]=z.at,P=ci(g,x);z.kind==="palm"?an(r,s,h,e,g,x,9.4*z.scale,16,P):rn(n,h,e,g,x,5.8*z.scale,2.5*z.scale,.26,.64,.19,4,P)}for(const[z,g]of[[10,24],[32,46],[54,68],[82,95]])Mr(a,n,h,e,[gn(z,3.65),gn(g,3.65)],.55,.65,!1,0,.16,.38,ci)}{const u=o(t.plaster),m=o(t.base.timberDark),l=o(t.base.ironBlack),c=-42.75,d=-41.25,v=7.75,[f,w]=io(0,0),[b,M]=io(0,-1),S=Math.hypot(b-f,M-w)||1,k=(b-f)/S,z=(M-w)/S,g=(G,T)=>{const R=Math.abs(T-G),q=[],W=Math.max(2,Math.round(R/4));for(let F=0;F<=W;F++)q.push(io(kt(G,T,F/W),v));Za(a,h,e,q,1.04,3.65,!1,0,.1,.42,0);const C=G+.4,N=T-.4;if(N<=C)return;const B=Math.max(2,Math.round((N-C)/1.18)+1);for(let F=0;F<B;F++){const H=B>1?F/(B-1):.5,K=kt(C,N,H),dt=F===0||F===B-1,vt=dt?.04:y(e,0,.16),[Dt,Tt]=io(K,v+vt),Ct=5.1+.55*Math.sin(K*.14+.5)+.32*Math.cos(K*.33)+y(e,-.28,.34),jt=Math.max(4.35,Math.min(6.1,Ct)),Ht=dt?.6:y(e,.6,.7);Pp(a,h,e,Dt,Tt,jt,Ht,k,z)}};g(-98,c-.38),g(d+.38,-11.2);{const G=io(c,v),T=io(d,v),R=T[0]-G[0],q=T[1]-G[1],W=Math.hypot(R,q)||1,C=R/W,N=q/W,V=io((c+d)*.5,v),B=At(V[0],V[1]);for(const H of[c-.18,d+.18]){const[K,dt]=io(H,v-.1),vt=At(K,dt);Y0(u,K,dt,C,N,-.18,.18,-.2,.2,vt-.16,vt+2.28),Y0(u,K,dt,C,N,-.22,.22,-.24,.24,vt+2.28,vt+2.36)}const F=9;for(let H=0;H<F;H++){const K=kt(-W*.48,W*.48,H/F),dt=kt(-W*.48,W*.48,(H+.86)/F);Y0(m,V[0],V[1],C,N,K,dt,-.028,.028,B+.05,B+2.02)}Y0(m,V[0],V[1],C,N,-W*.49,W*.49,-.045,.045,B+.35,B+.47),Y0(m,V[0],V[1],C,N,-W*.49,W*.49,-.045,.045,B+1.56,B+1.68),Y0(l,V[0],V[1],C,N,W*.34,W*.46,-.06,.06,B+1.02,B+1.12)}const x=[[-36,7.1,11.6,5.1],[-42.7,-4.6,11,4.7],[-51.9,-20.1,10.6,4.5],[-2.2,48.2,12.4,5.4],[1.8,49,11.4,4.9]];for(const[G,T,R,q]of x)kp(n,h,e,G,T,R,q,.34);for(const G of ln.eastRoadTrees.items.slice(0,4)){const[T,R]=G.at;rn(n,h,e,T,R,9.2*G.scale,3.1*G.scale,.22,.52,.24,5)}const[P,A]=[-100.4,-70.6];an(r,s,h,e,P,A,11.2,18,At(P,A)+.195);const[E,j]=io(3.45,-5.6),[I,_]=io(8.2,-4.4);an(r,s,h,e,E,j,11.8,18),an(r,s,h,e,I,_,10.6,16)}{const u=ss.parterre.corners,[m,l,c,d]=u,v=(m[0]+l[0]+c[0]+d[0])/4,f=(m[1]+l[1]+c[1]+d[1])/4,w=l[0]-m[0],b=l[1]-m[1],M=Math.hypot(w,b)||1,S=w/M,k=b/M,z=d[0]-m[0],g=d[1]-m[1],x=Math.hypot(z,g)||1,P=z/x,A=g/x,E=M*.5,j=x*.5,I=(Qt,Ot)=>[v+S*Qt+P*Ot,f+k*Qt+A*Ot],_=ss.parterre.hedge.inset,G=E-_,T=j-_,R=-j+1.2;Mr(a,n,h,e,[I(-G,R),I(G,R),I(G,T),I(-G,T)],.55,.65,!0,.04,.14,.36,At,[2*G,2*T,2*G,2*T]);const[q,W]=ss.parterre.fountain.centre;f2(a,h,e,q,W,ss.parterre.innerRingRadius,.36,.48,28,.04,.14,.36);for(const Qt of[-1,1])for(const Ot of[-1,1]){const et=[I(Qt*(G-1.15),Ot*(T-1.25)),I(Qt*.9,Ot*(T-1.25)),I(Qt*.9,Ot*3.8),I(Qt*(G-1.15),Ot*1.6)];Mr(a,n,h,e,et,.32,.44,!0,.04,.14,.38);const[zt,ut]=I(Qt*(G-2),Ot*(T-2.3));i.shrub(_t(zt,At(zt,ut)-.1,ut),Qt*2+Ot,.52,.55,1.68)}const[C,N]=ss.parterre.nwCorner.topiaryAt,V=At(C,N);Zt(n,_t(C,V-.14,N),_t(C,V+.55,N),.13,.1,8),Zt(a,_t(C,V+.42,N),_t(C,V+1.38,N),.56,.54,12);for(let Qt=0;Qt<18;Qt++){const Ot=Qt/18*Math.PI*2,et=V+.48+Qt%3*.32;rc(n,h,e,_t(C,et,N),_t(Math.cos(Ot),.25,Math.sin(Ot)).normalize(),.52,.22,.12,4,.12,.34)}const[B,F]=ss.parterre.nwCorner.yuccaAt;ii(n,h,e,B,F,.72);const H=.18;Za(a,h,e,[[-50.95,34.25],[-49.35,32.5],[-46.9,31.12],[-45.6,31.72],[-46.55,33.15],[-48.65,34.38],[-50.5,35.12]],.44,.58,!0,H,.12,.38,2),Za(a,h,e,[[-58.65,32.25],[-57.38,31.75],[-55.62,33.05],[-54.18,34.95],[-54.72,36.08],[-56.65,35.12],[-58.32,33.7]],.44,.58,!0,H,.12,.38,2);for(const Qt of ln.southEnd.plants){const[Ot,et]=Qt.at;Qt.kind==="norfolk_pine"?Sp(n,a,h,e,Ot,et,13.5):Qt.kind==="fan_palm"?Ta(r,s,h,e,Ot,et,Qt.scale,H):Qt.kind==="bird_of_paradise"?qa(s,h,e,Ot,et,Qt.scale*1.12,H):an(r,s,h,e,Ot,et,9.2*Qt.scale,16,At(Ot,et)+H)}qa(s,h,e,-47.4,32.2,1.18,H),qa(s,h,e,-48.6,33.3,1.05,H),Ta(r,s,h,e,-49.7,33.6,.88,H),Ta(r,s,h,e,-55.4,34.6,.86,H),ii(n,h,e,-47,32.5,.78,H);const vt=ss.courtyard;rn(n,h,e,vt.shadeTree.at[0],vt.shadeTree.at[1],7.4,3.4,.26,.66,.24,5),an(r,s,h,e,vt.officePalm.at[0],vt.officePalm.at[1],10.6,16);for(const Qt of vt.southPalms)Ta(r,s,h,e,Qt.at[0],Qt.at[1],Qt.scale);const[Dt,Tt]=wo.binYard.front,Ct=Tt[0]-Dt[0],jt=Tt[1]-Dt[1],Ht=Math.hypot(Ct,jt)||1,fe=Ct/Ht,Et=jt/Ht,ae=-.8547,ve=.5191,ee=(Qt,Ot)=>[Dt[0]+fe*Qt+ae*Ot,Dt[1]+Et*Qt+ve*Ot],Ut=At((Dt[0]+Tt[0])*.5,(Dt[1]+Tt[1])*.5),Pe=Ut+2.72;for(const[Qt,Ot]of[[3.75,.34],[10.4,-.32]]){const[et,zt]=ee(Qt,Ot),[ut,It]=ee(Qt+.15,Ot*.6),[Ft,Lt]=ee(Qt+.3,.02),Vt=_t(et,At(et,zt)-.16,zt),ne=_t(ut,Ut+1.35,It),Jt=_t(Ft,Pe+.12,Lt);Co(n,[Vt,ne,Jt],[.09,.068,.05],10,2)}{const[Ot,et]=ee(.25,.04);let zt=_t(Ot,Pe+.12,et);for(let ut=1;ut<=12;ut++){const It=kt(.25,13.85,ut/12),[Ft,Lt]=ee(It,.05+.08*Math.sin(It*1.1)),Vt=_t(Ft,Pe+.12+.07*Math.cos(It*1.4),Lt);Zt(n,zt,Vt,.042,.034,6),zt=Vt}}const ie=36;for(let Qt=0;Qt<ie;Qt++){const Ot=Qt/(ie-1),et=kt(.28,13.82,Ot),[zt,ut]=ee(et,.1+.07*Math.sin(et*1.35)),It=Math.exp(-Math.pow((et-4.8)/2.6,2))*.14,Ft=.8+.15*Math.sin(et*.85+.3)+.1*Math.cos(et*1.95-.6)+It+y(e,-.05,.05),Lt=Math.max(.62,Math.min(1.12,Ft)),Vt=y(e,.44,.62);ja(a,zt+ae*.06,Pe+Lt*.36,ut+ve*.06,.34,Lt*.42,.34,8,5);for(let Jt=0;Jt<32;Jt++){const re=Jt*2.39996+e()*.45,oe=y(e,-.12,.96),de=Math.cos(oe),he=_t(Math.cos(re)*de,Math.sin(oe),Math.sin(re)*de),$e=y(e,-.34,.34),ye=y(e,-.32,Vt*.82),te=y(e,.02,Lt*.92),qe=_t(zt+fe*$e+ae*ye,Pe+te,ut+Et*$e+ve*ye),e0=Jt%6===0,Je=e0?y(e,.12,.17):y(e,.14,.2);no(h,qe,he,Je,Je*y(e,.62,.78),y(e,-1.3,1.3),Je*.13,e0?y(e,1.06,1.44):y(e,.22,.62))}const ne=.44+.08*Math.sin(et*1.4+.9)+y(e,-.05,.06);for(let Jt=0;Jt<16;Jt++){const re=(Jt+y(e,.05,.95))/16,oe=-re*ne,de=kt(.4,.16,re)+y(e,-.05,.07),he=y(e,-.26,.26),$e=_t(zt+fe*he+ae*de,Pe+.14+oe,ut+Et*he+ve*de),ye=_t(ae*y(e,.32,.78)+fe*y(e,-.45,.45),y(e,-.96,-.22),ve*y(e,.32,.78)+Et*y(e,-.45,.45)),te=Jt%6===1,qe=te?y(e,.11,.16):y(e,.13,.19);no(h,$e,ye,qe,qe*y(e,.6,.76),y(e,-1.1,1.1),qe*.13,te?y(e,1.06,1.44):y(e,.22,.6))}for(let Jt=0;Jt<7;Jt++){const re=(Jt+.5)/7,oe=_t(zt-ae*y(e,.18,.36)+fe*y(e,-.22,.22),Pe+.14-re*.36,ut-ve*y(e,.18,.36)+Et*y(e,-.22,.22)),de=_t(-ae*.55+fe*y(e,-.35,.35),y(e,-.75,.15),-ve*.55+Et*y(e,-.35,.35)),he=Jt===0,$e=y(e,.13,.19);no(h,oe,de,$e,$e*.68,y(e,-1,1),$e*.12,he?y(e,1.08,1.42):y(e,.24,.56))}}const Kt=wo.binStoreDetails.front.shrub;Mr(a,n,h,e,[ee(Kt.from,.48),ee(Kt.to,.48)],Kt.depth,Kt.height,!1,0,.12,.34);const Ae=wo.binStoreDetails.front.planter,[je,Xe]=ee(Ae.t,.375);i.shrub(_t(je,Ut+.42,Xe),9.1,Ae.plantHeight,.42,1.24)}{const[u,m]=Zo.barriers;m2(t,o,u.pivot,u.restPost,0),u.bollard&&u2(t,o,u.bollard[0],u.bollard[1],.87),m2(t,o,m.pivot,m.restPost,68);const[l,c]=ps.lantern.at;p2(t,o,l,c,3.55,.05);{const Kt=cn.frame.origin,Ae=cn.frame.toward,je=r0(Kt,[Ae[0]-Kt[0],Ae[1]-Kt[1]]),Xe=(Qt,Ot)=>pt(je,Qt,1.25);Za(a,h,e,[Xe(.85),Xe(3.55),Xe(6.2)],.54,.72,!1,.58,.14,.38,0)}{const Kt=ps.juanGrisMouth.planter,[Ae,je]=Kt.at,Xe=At(Ae,je);i.climber(_t(Ae,Xe+Kt.height-.12,je),_t(Ae-.15,Xe+1.05,je-.1),_t(Ae-.42,Xe+1.78,je-.2),1.26);for(let Qt=0;Qt<26;Qt++){const Ot=Qt/26,et=_t(Ae-Ot*.48+y(e,-.18,.18),Xe+Kt.height+.16+Ot*1.18,je-Ot*.22+y(e,-.12,.18)),zt=_t(y(e,-.6,.6),y(e,-.35,.75),y(e,.2,.9)),ut=Qt%4===0,It=ut?y(e,.11,.16):y(e,.12,.18);no(h,et,zt,It,It*.68,y(e,-1.1,1.1),.02,ut?y(e,1.06,1.44):y(e,.24,.58))}}{rn(n,h,e,-118.4,-59.1,4.6,2.1,.2,.52,.16,5);const Kt=[[-121.3,-61.35],[-119.9,-62.28],[-118.4,-63.2],[-117.1,-64.15],[-116,-65.05]],[Ae,je]=ps.juanGrisMouth.plaque.face;for(let Qt=0;Qt+1<Kt.length;Qt++){const Ot=Kt[Qt],et=Kt[Qt+1],zt=4;for(let ut=0;ut<zt;ut++){const It=(ut+.5)/zt,Ft=kt(Ot[0],et[0],It)-Ae*.14,Lt=kt(Ot[1],et[1],It)-je*.14,Vt=At(Ft,Lt)+1.96;ja(a,Ft,Vt+.18,Lt,.28,.22,.28,7,4);for(let ne=0;ne<19;ne++){const Jt=ne%4===0,re=_t(Ft+y(e,-.35,.35)+Ae*y(e,-.22,.28),Vt+y(e,-.22,.52),Lt+y(e,-.35,.35)+je*y(e,-.22,.28)),oe=_t(Ae*y(e,-.2,.85)+y(e,-.4,.4),y(e,-.45,.85),je*y(e,-.2,.85)+y(e,-.4,.4)),de=Jt?y(e,.12,.17):y(e,.13,.2);no(h,re,oe,de,de*.7,y(e,-1.2,1.2),de*.12,Jt?y(e,1.06,1.44):y(e,.22,.6))}}}const Xe=[[-122.4,-63.4,8.4],[-120.8,-64.4,7.6],[-119.2,-65.6,9.5],[-117.4,-67,8.9]];for(const[Qt,Ot,et]of Xe)an(r,s,h,e,Qt,Ot,et,16);rn(n,h,e,-118.2,-66,4.9,2.2,.22,.56,.18,5),rn(n,h,e,-121.6,-63,4.3,1.9,.24,.58,.16,4)}const d=.195,v=.22;for(const Kt of ps.planting){const[Ae,je]=Kt.at;Kt.kind==="bird_of_paradise"?qa(s,h,e,Ae,je,Kt.scale,d):Kt.kind==="cycad"?Ta(r,s,h,e,Ae,je,Kt.scale*.65,d):Kt.kind==="feathery_tree"?rn(n,h,e,Ae,je,5.4*Kt.scale,2.3*Kt.scale,.32,.68,.17,4,At(Ae,je)+d):Kt.kind==="bougainvillea"&&i.shrub(_t(Ae,At(Ae,je)+v-.04,je),Ae,1.2*Kt.scale,.85*Kt.scale,1.28)}{const Kt=D2.surfaces.find(Qt=>Qt.id==="picasso-entry-planter"),Ae=(Kt==null?void 0:Kt.outline)??[],je=[[-111.24,-62.62,.34],[-111.52,-63.08,.42],[-111.88,-63.52,.4],[-112.22,-64.45,.46],[-112.55,-65.2,.48],[-112.9,-66.15,.46]],Xe=o(t.base.bark);for(const[Qt,Ot,et]of je){const zt=At(Qt,Ot)+v;ja(Xe,Qt,zt+.02,Ot,et*.92,.075,et*.92,8,4),ja(a,Qt,zt+et*.32,Ot,et*.72,et*.42,et*.72,8,5);for(let ut=0;ut<22;ut++){const It=ut*2.39996+e()*.5,Ft=et*y(e,.1,.95),Lt=zt+y(e,.05,et*.88),Vt=_t(Qt+Math.cos(It)*Ft,Lt,Ot+Math.sin(It)*Ft),ne=_t(Math.cos(It)*y(e,.35,.95),y(e,.25,.95),Math.sin(It)*y(e,.35,.95)),Jt=ut%5===0,re=Jt?y(e,.09,.14):y(e,.11,.18);no(h,Vt,ne,re,re*.72,y(e,-1.1,1.1),.02,Jt?y(e,1.08,1.44):y(e,.16,.56))}}for(const[Qt,Ot]of Ae){const et=kt(Qt,-112,.28),zt=kt(Ot,-64.3,.28);if(Math.hypot(et- -111.8,zt- -64.1)<.42)continue;const ut=At(et,zt)+v;for(let It=0;It<8;It++){const Ft=It*2.39996+e()*.4,Lt=_t(et+Math.cos(Ft)*.14,ut+y(e,.04,.18),zt+Math.sin(Ft)*.14),Vt=_t(Math.cos(Ft)*.7,y(e,.3,.9),Math.sin(Ft)*.7),ne=y(e,.1,.16);no(h,Lt,Vt,ne,ne*.7,y(e,-1,1),.018,It===0?y(e,1.1,1.42):y(e,.18,.54))}}}for(const Kt of X2)Ap(t,o,Kt);const[f,w]=Zo.southRow.points,b=r0(f,[w[0]-f[0],w[1]-f[1]]),[M,S]=pt(b,6.35,2.05);Ep(t,o,M,S,-b.cx,-b.cz);const[k,z]=pt(b,-1.55,1.85);u2(t,o,k,z,.87);const[g,x]=ss.parterre.nwCorner.benchAt;_p(t,o,g,x,-.85,.52);const[P,A]=ss.parterre.nwCorner.signAt;Gp(t,o,P,A,-.52,-.85);const[E,j]=wo.binYard.front,I=j[0]-E[0],_=j[1]-E[1],G=Math.hypot(I,_)||1,T=I/G,R=_/G,q=wo.frame.east,W=At((E[0]+j[0])*.5,(E[1]+j[1])*.5)+.02,C=wo.binStoreDetails.containers,[N,V,B]=C.size;for(let Kt=0;Kt<C.count;Kt++){const Ae=kt(C.from,C.to,Kt/Math.max(1,C.count-1)),je=E[0]+T*Ae+q[0]*C.inward,Xe=E[1]+R*Ae+q[1]*C.inward;kr(t.yellowBin,t,o,je,Xe,T,R,N,V,B,W)}{const Kt=o(t.base.ironBlack),Ae=o(t.base.ceramicWhite),je=wo.binStoreDetails.inside.lantern,Xe=-11.5+je.fromNorthWall,[Qt,Ot]=io(Xe,-.14),[et,zt]=io(Xe,-.14-je.out),ut=Math.min(W+je.y,W+2.35);Y0(Kt,Qt,Ot,T,R,-.05,.05,-.02,.02,ut-.34,ut+.08),Zt(Kt,_t(Qt,ut,Ot),_t(et,ut,zt),.018,.016,6),Zt(Kt,_t(Qt,ut-.3,Ot),_t(kt(Qt,et,.72),ut,kt(Ot,zt,.72)),.013,.012,5),Zt(Kt,_t(et,ut,zt),_t(et,ut+.08,zt),.04,.1,6),Zt(Ae,_t(et,ut+.08,zt),_t(et,ut+.32,zt),.1,.15,6),Zt(Kt,_t(et,ut+.32,zt),_t(et,ut+.48,zt),.19,.02,6)}const F=[-34.24,9.81],H=[-5.33,43.75],K=Math.hypot(H[0]-F[0],H[1]-F[1])||1,dt=(H[0]-F[0])/K,vt=(H[1]-F[1])/K,Dt=-vt,Tt=dt,Ct=(Kt,Ae)=>[F[0]+dt*Kt+Dt*Ae,F[1]+vt*Kt+Tt*Ae];for(const Kt of[17.4,19.3]){const[Ae,je]=Ct(Kt,1.05);Ip(t,o,Ae,je,Dt,Tt)}const[jt,Ht]=Ct(21.4,1);kr(t.disabledBlue,t,o,jt,Ht,dt,vt,1.32,1.04,1.44);const[fe,Et]=Ct(23.1,1);kr(t.yellowBin,t,o,fe,Et,dt,vt,1.32,1.04,1.44);const[ae,ve,ee]=E1.containers.size,Ut=Math.atan2(49.6-48.9,-6.6- -8),Pe=Math.cos(Ut),ie=Math.sin(Ut);for(const[Kt,Ae]of E1.containers.centres)kr(t.greyBin,t,o,Kt,Ae,Pe,ie,ae,ve,ee);{const[Kt,Ae]=Ai,je=At(Kt,Ae),Xe=o(t.blueBollard),Qt=o(t.base.ironBlack);cc(Qt,Kt,je,Ae,[[.152,-.14],[.15,.012],[.144,.03],[.132,.04]],20,1,.2);const Ot=.78,et=.136;cc(Xe,Kt,je,Ae,[[et,.015],[et,Ot*.36],[et,Ot*.52],[et,Ot*.64],[et,Ot*.8],[et,Ot-.048],[et*.94,Ot-.024],[et*.72,Ot-.008],[et*.36,Ot],[0,Ot+.004]],20,1,Ot);const zt=xn.eastTerrace.ring,ut=zt[3],It=zt[4],Ft=It[0]-ut[0],Lt=It[1]-ut[1],Vt=Math.hypot(Ft,Lt)||1,ne=Ft/Vt,Jt=Lt/Vt,re=-Jt,oe=ne,de=(At(ut[0],ut[1])+At(It[0],It[1]))*.5,he=de+3.6,$e=[.81,.84,.87,.9,.93,.955,.98];for(let Ie=0;Ie<$e.length;Ie++){const Ge=$e[Ie],We=ut[0]+Ft*Ge+re*1.45,Ue=ut[1]+Lt*Ge+oe*1.45,wt=_t(We,he+y(e,.05,.28),Ue),Nt=y(e,.85,1.55),ge=y(e,.25,.82),Fe=y(e,-.4,.4),Ne=_t(We+re*Nt*.52+ne*Fe*.5,wt.y-ge*.32,Ue+oe*Nt*.52+Jt*Fe*.5),Le=_t(We+re*Nt+ne*Fe,Math.max(de+2.65,wt.y-ge),Ue+oe*Nt+Jt*Fe);Co(n,[wt,Ne,Le],[.016,.01,.005],6,2);for(let He=0;He<18;He++){const ze=.16+.84*(He/17),t0=ze<.5?wt.clone().lerp(Ne,ze*2):Ne.clone().lerp(Le,(ze-.5)*2),u0=He%2===0?1:-1,g0=_t(re*y(e,.45,.9)+ne*u0*y(e,.25,.72),y(e,-.75,.15),oe*y(e,.45,.9)+Jt*u0*y(e,.25,.72)),j0=y(e,.12,.19);no(h,t0,g0,j0,j0*y(e,.24,.34),y(e,-.9,.9),.014,y(e,.34,.68))}}{const Ie=ut[0]+Ft*.68-re*2.8,Ge=ut[1]+Lt*.68-oe*2.8;rn(n,h,e,Ie,Ge,7.6,2.5,.1,.34,.24,5)}const ye=yi.points,te=ye[1],qe=ye[2],e0=qe[0]-te[0],Je=qe[1]-te[1],w0=Math.hypot(e0,Je)||1,se=e0/w0,we=Je/w0,_e=we,Me=-se,De=1.95;for(let Ie=0;Ie<12;Ie++){const Ge=kt(.42,.94,Ie/11),We=te[0]+e0*Ge-_e*.48,Ue=te[1]+Je*Ge-Me*.48,Nt=At(We,Ue)+De,ge=y(e,.32,.86),Fe=_t(We+_e*.26,Nt+ge*.55,Ue+Me*.26);Zt(n,_t(We,Nt-.5,Ue),Fe,.022,.01,5);for(let Ne=0;Ne<14;Ne++){const Le=Ne*2.39996+e()*.5,He=_t(We+se*y(e,-.35,.35)+_e*y(e,-.05,.42),Nt+y(e,-.04,ge),Ue+we*y(e,-.35,.35)+Me*y(e,-.05,.42)),ze=_t(_e*y(e,.2,.85)+se*Math.cos(Le)*.55,y(e,.15,.95),Me*y(e,.2,.85)+we*Math.cos(Le)*.55),t0=Ne===0&&Ie%2===0,u0=y(e,.11,.18);no(h,He,ze,u0,u0*y(e,.42,.64),y(e,-1,1),.018,t0?y(e,1.08,1.42):y(e,.18,.58))}}}}}function jp(t,o){const e=new Ao;e.name="X3";const n=wp(t),r=new Map;function s(a){let h=r.get(a);return h||(h=new Ke,r.set(a,h)),h}gp(n,s,o),pp(n,s),Tp(n,s);for(const[a,h]of r){if(h.vertexCount===0)continue;const i=new l0(h.build(),a);i.receiveShadow=!0,i.castShadow=a!==o&&a!==n.asphalt&&a!==n.asphaltStripe&&a!==n.disabledBlue&&a!==n.laneConcrete&&a!==n.gravel&&a!==n.sea&&a!==n.castIronGrate&&a.name!=="x3-plaster-clean",i.name="X3-"+(a.name||"mesh"),e.add(i)}return e}function qp(t,o){const e=Xt(2446),n=o(t.bark),r=o(Be({key:"e1-garden",params:{side:jo},translucency:!0,surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 n){
      PS s=newPS();
      s.albedo=mix(vec3(.018,.068,.012),vec3(.16,.31,.035),vPSeed);
      if(vPSeed>1.)s.albedo=vec3(.73,.038,.185);
      s.trans=.32;s.rough=.64;return s;
    }`})),s=yc(e,.65,(l,c,d,v,f)=>Zt(n,l,c,d,v,f),(l,c,d,v,f,w,b)=>{const M=new at(-Math.sin(c),0,Math.cos(c)).multiplyScalar(v*.5),S=l.clone().add(new at(Math.cos(c)*d,f-w,Math.sin(c)*d)),k=l.clone().lerp(S,.48);k.y+=w*.26,r.seed=b,r.quad(F0(l),F0(k.clone().add(M)),F0(S),F0(k.sub(M)))}),{pollardedTree:a,floweringShrub:h,lantern:i}=va.furtherNorthLawn,p=h0(a.s,a.o,M0+1.78);Zt(n,h0(a.s,a.o,M0),p,.21,.16,9);for(let l=0;l<7;l++){const c=h0(a.s+.48*Math.cos(l*2.4),a.o+.46*Math.sin(l*2.4),M0+2.25+e()*.44);Zt(n,p,c,.11,.064,8),s.shrub(c,l,.42,.21)}s.shrub(h0(h.s,h.o,M0),h.s,h.height,h.radius,1.2);for(const l of[-1,1])s.climber(h0(104.2+l*.83,-4.35,M0),h0(104.2+l*.76,-4.38,1.43),h0(104.2+l*1.63,-4.39,1.83),1.25);const u=o(t.ironGreen);Zt(u,h0(i.s,i.o,M0),h0(i.s,i.o,i.height+M0),.048,.033,10),Zt(u,h0(i.s,i.o,i.height+M0),h0(i.s,i.o,i.height+M0+.08),.09,.2,8),Zt(o(t.ceramicWhite),h0(i.s,i.o,i.height+M0+.08),h0(i.s,i.o,i.height+M0+.35),.15,.21,8),Zt(u,h0(i.s,i.o,i.height+M0+.35),h0(i.s,i.o,i.height+M0+.55),.26,.017,8);const m=o(t.timberGreen);for(const l of va.candelabraCacti.items){const c=h0(l.s,l.o,.88);Zt(n,h0(l.s,l.o,-.36),c,l.trunkRadius,l.trunkRadius*.68,9);for(let d=0;d<22;d++){const v=d*2.4,f=(.12+.32*e())*l.spread,w=l.s+Math.cos(v)*f,b=l.o+Math.sin(v)*f*.68,M=h0(w,b,1.5+e()*.61),S=h0(w,b,l.height-.9*e());Zt(m,c,M,.105,.086,6),Zt(m,M,S,.091,.045,6);const k=h0(w+.19*Math.cos(v),b+.19*Math.sin(v),M.y+.35);Zt(m,M,k,.071,.056,6),Zt(m,k,h0(w+.19*Math.cos(v),b+.19*Math.sin(v),S.y-.26),.055,.027,6)}}return s}function Dp(t,o){const e=new Ao;e.name="E1";const n=new Map;function r(d){return n.has(d)||n.set(d,new Ke),n.get(d)}function s(d,v,f){const[w,b]=k0(d,v);return[w,f,b]}function a(d,v,f,w,b,M,S,k=S){No(r(d),[s(v,w,S),s(v,b,S),s(f,b,k),s(f,w,k)],0,M)}const h=r(o),i=[[Oa,0],[Oa+.5,-.012],[90.8,-.012],[93.1,M0-.014],[e1,M0-.014]];for(let d=1;d<i.length;d++){const[v,f]=i[d-1],[w,b]=i[d];h.quad(s(v,-6,0),s(v,-5,f),s(w,-5,b),s(w,-6,0)),h.quad(s(v,-5,f),s(v,2,f),s(w,2,b),s(w,-5,b)),h.quad(s(v,2,f),s(v,3,0),s(w,3,0),s(w,2,b))}a(t.stucco,97.58,108.64,.856,2.1,-.4,.002);const p=qh();a(p,Oa,y1,-.95,.95,-.4,0),a(p,y1,q1,M1,.95,-.4,0,M0);for(const[d,v]of[y1,ha[1],ha[0]].entries()){const f=[ha[1],ha[0],q1][d],w=Ca((v+f)/2,-.4);a(t.stucco,v,f,-.95,M1,-.4,w-.032);const b=d===2?f:f-.085;a(p,v,b,-.95,M1,w-.032,w),b<f&&a(t.junctionStone,b,f,-.95,M1,w-.032,w)}a(p,q1,96.6,-.95,.95,-.4,M0),a(p,94.6,96.6,-2,-.95,-.4,M0),a(p,96.6,e1,-.95,.95,-.4,M0),a(t.lawn,96.6,110.75,-4.8,-.95,-.4,M0);const u=Cc.gardenWall;a(t.stucco,...Da(u.s),-4.76,-4.54,-.4,M0+u.heightStart,M0+u.heightEnd),a(t.stucco,...Da(u.s),-4.23,-4.07,-.4,M0+.15,M0+.38),a(t.stucco,Oa,78.2,1.25,1.45,-.4,1.85),a(t.stucco,78.2,93,1.25,1.45,-.4,2.1,2.1+Ca(93,.6));for(const d of[83.5,90]){a(t.timberDark,d-.47,d+.47,1.2,1.26,0,1.89);for(let v=0;v<8;v++)a(t.timber,d-.45+v*.114,d-.344+v*.114,1.18,1.21,.02,1.86)}for(let d=0;d<24;d++){const v=u.door.s-.575+d*.048,f=w=>Math.sqrt(Math.max(0,w*w-(v+.024-u.door.s)**2));a(t.painted,v,v+.048,-4.55,-4.46,M0,M0+1.58+f(.58)),Math.abs(v+.024-u.door.s)<.46&&a(t.timberDark,v,v+.047,-4.47,-4.44,M0,M0+1.49+f(.46))}const m=qp(t,r);for(const d of Yi.planters){const[v,f]=d.s;if(v<71||f>e1)continue;const[w,b]=[...d.o].sort((k,z)=>k-z),M=k=>Math.max(Ca(k,w),Ca(k,b),Ca(k,.5))+d.height,S=[v,y1,...ha.slice().reverse(),f].filter(k=>k>=v&&k<=f);for(let k=1;k<S.length;k++){const z=S[k-1],g=S[k];a(t.painted,z,g,w,b,-.4,M(z),M(g));const x=Math.min(.055,(b-w)*.2);a(t.soil,z+.025,g-.025,w+x,b-x,-.38,M(z)+.006,M(g)+.006);const P=d.height>.3||d.id==="cervantes-alberto-corner-bed";P&&d.coping!=="brick"&&a(t.foliageCore,z+.008,g-.008,w+.074,b-.074,Math.min(M(z),M(g)),M(z)+.89,M(g)+.89);const A=Math.ceil((g-z)/.5);for(let E=0;E<A;E++){const j=(E+.5)/A,I=z+(g-z)*j,_=h0(I,(w+b)/2,M(z)*(1-j)+M(g)*j);m.shrub(_,I,d.coping==="brick"?.36:P?1.16:.44,Math.min(.315,(b-w)*.4),P?0:1.25)}}d.coping==="brick"&&a(t.terracotta,v,f,w-.015,w+.135,M(v),M(v)+.038)}const l=Cc.seatPillar;a(t.stucco,...Da(l.s),-1.8,-.95,-.4,M0+l.seatHeight),a(t.stucco,...Da(l.s),-1.8,-1.37,M0+l.seatHeight,M0+l.pillarHeight),a(t.stucco,118.56,119.29,-1.8,-1.37,M0+l.pillarHeight,M0+l.crestHeight),a(t.painted,119.4,119.426,-1.753,-1.412,M0+.54,M0+1.28),a(t.coping,119.426,119.431,-1.723,-1.442,M0+.57,M0+1.25),a(t.ceramicBlue,118.82,119.03,-1.37,-1.346,M0+1.15,M0+1.36);const c=Cc.brickSteps;for(let d=0;d<c.risers;d++){const v=-.95-d*.28,f=M0+c.totalRise*(d+1)/c.risers;a(t.painted,...Da(c.s),v-.28,v,-.4,f-.036);for(let w=0;w<6;w++){const b=c.s[0]+w*.126;a(t.terracotta,b,b+.124,v-.28,v+.015,f-.036,f)}}a(t.terracotta,...Da(c.s),-2.18,-1.79,-.4,M0+c.totalRise);for(const[d,v]of n){const f=new l0(v.build(),d);f.receiveShadow=!0,f.castShadow=d!==o,f.name="E1-"+d.name,e.add(f)}return e.add(jp(t,o)),e}function Da(t){return[t[0],t[1]]}function Wp({x0:t,x1:o,z0:e,z1:n}){const[r,s]=k0(71.7,-6),[a,h]=k0(123,-6),[i,p]=k0(123,3),[u,m]=k0(71.7,3),l=Math.min(n,Ro.z1),c=new dn([[t,-n],[t,-e],[-118,-e],[a,-h],[r,-s],[u,-m],[i,-p],[-84,-34],[-84,-l],[o,-l],[o,-n]].map(([d,v])=>new L0(d,v)));return new Bd(c).rotateX(-Math.PI/2)}function Lp(t){const o=new Ao;o.name="D2";const e=Be({key:"dali-asphalt",surface:`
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
}`}),n=new Map;function r(b){return n.has(b)||n.set(b,new Ke),n.get(b)}function s(b,M,S=Wn(b)){const[k,z]=pa(b,M);return[k,S,z]}const a=[[-70,2],[-2,2],[...Dn(...k0(2,-1.03))],[...Dn(...k0(2,1.03))],[2,6.49],[44,6.49],[...Dn(...Qs(0,-1))],[...Dn(...Qs(0,1))],[...Dn(...Qs(0,3.6))],[51,2],[105,2]];for(let b=1;b<a.length;b++){const[M,S]=a[b-1],[k,z]=a[b];r(e).quadUV(s(M,-2.4),s(k,-2.4),s(k,z),s(M,S),[M,-2.4],[k,-2.4],[k,z],[M,S]),r(t.stucco).quad(s(M,S),s(k,z),s(k,z,0),s(M,S,0))}function h(b,M,S,k,z,g,x){const[P,A]=pa((M+S)/2,(k+z)/2);r(b).obox(P,A,Kr.ax,Kr.az,S-M,z-k,g,x)}for(let b=-70;b<105;b++){const M=Wn(b);h(t.painted,b,b+1,-2.46,-2.19,0,M+.12),h(t.stucco,b,b+1,-2.65,-2.4,M+.1,M+.42),h(t.foliageCore,b,b+1,-3.8,-2.36+.035*Math.sin(b*2),M+.4,M+1.96+.05*Math.sin(b))}const i=Xt(2269),p=new el(new zs(1,1),t.foliageCore,352),u=new $d;for(let b=0;b<16;b++){const M=-64+b*11+i()*3,S=6+i()*5;h(t.bark,M-.17,M+.17,-5.78,-5.44,0,S);for(let k=0;k<22;k++){const z=k*2.4,[g,x]=pa(M+Math.min(2.4,k*.23)*Math.sin(z),-5.6+Math.min(2.4,k*.23)*Math.cos(z));u.position.set(g,S-1.6+i()*3.6,x),u.scale.set(1.1+i(),1.35+i()*1.7,1.1+i()),u.rotation.set(.22*i(),z,.33*i()),u.updateMatrix(),p.setMatrixAt(b*22+k,u.matrix)}}p.name="D2-west-screen",p.castShadow=p.receiveShadow=!0,o.add(p);for(const[b,M]of[[-160,-24],[50,180]])r(t.lawn).quad(s(b,-35,-.12),s(M,-35,-.12),s(M,48,-.12),s(b,48,-.12));for(const[b,M]of[[-70,-2],[51,105]])r(t.lawn).quad(s(b,2),s(M,2),s(M,6.5),s(b,6.5));for(const b of[-69,103])h(t.lawn,b-1,b+1,2,14,0,.78),h(t.foliageCore,b-1,b+1,2,14,.79,2.55);for(let b=2;b<44;b++){const M=Wn(b);if(h(t.painted,b,b+1,6.46,6.58,0,M+.1),b>=3&&b<40){const S=k=>Wn(k)-.23*xo((35.5-k)/16,0,1);No(r(t.lawn),[s(b,6.58,M+.04),s(b+1,6.58,Wn(b+1)+.04),s(b+1,9.1,S(b+1)),s(b,9.1,S(b))],0,0)}}for(const[b,M]of[[-186.42,86.57],[-178.4,102.68],[-173.2,113.1]]){const[S]=Dn(b,M),k=6.78,z=Wn(S);h(t.stucco,S-.14,S+.14,k-.14,k+.14,z-.04,z+.052);const g=(x,P,A,E)=>h(x,S-P,S+P,k-P,k+P,z+A,z+E);g(t.ironBlack,.1,0,.29),g(t.ironBlack,.049,.27,2.65),g(t.ironBlack,.17,2.65,2.72),g(t.lanternPane,.135,2.72,3.09);for(const x of[-.14,.14])for(const P of[-.14,.14])h(t.ironBlack,S+x-.013,S+x+.013,k+P-.013,k+P+.013,z+2.72,z+3.09);g(t.ironBlack,.2,3.09,3.15),g(t.ironBlack,.13,3.15,3.2)}for(const b of[-1,1]){const M=(P,A,E)=>{const[j,I]=k0(P,A*b);return[j,E,I]},S=b<0?-2:2,k=M(2,1.08,.87),z=M(6.4,1.1,.94),g=s(S,6.49,.89),x=s(S,2,.87);if(b>0){const P=M(6.4,2.22,.938);No(r(t.lawn),[k,g,P,z],0,0)}else No(r(t.lawn),[x,k,z,g],0,0)}const[m,l]=zn,c=r(wh());function d(b,M,S=Q2(b,M)){const[k,z]=Qs(b,M);return[k,S,z]}const v=r(t.painted),f=r(pl()),w=[1,1.07,1.14,1.21,1.28,1.35,1.42,1.49,1.56,3.6,5.3];for(let b=1;b<w.length;b++){const M=w[b-1],S=w[b],k=Jr(M),z=Jr(S);if(c.quadUV(d(k,M),d(z,S),d(l,S),d(l,M),[k,M],[z,S],[l,S],[l,M]),S<=3.6){const g=(x,P)=>d(x,P,.88-.001*x);f.quad(g(r1,M),g(r1,S),g(z,S),b===1?g(z,S):g(k,M))}for(const[g,x]of[[k-.1,z-.1],[l,l]]){const P=(A,E)=>d(A,E,.93);v.quad(P(g,M),P(x,S),P(x+.1,S),P(g+.1,M)),v.quad(d(g,M,0),d(x,S,0),P(x,S),P(g,M)),v.quad(P(g+.1,M),P(x+.1,S),d(x+.1,S,0),d(g+.1,M,0)),b===1&&v.quad(d(g,M,0),P(g,M),P(g+.1,M),d(g+.1,M,0)),b===w.length-1&&v.quad(P(x,S),d(x,S,0),d(x+.1,S,0),P(x+.1,S))}}No(r(t.lawn),[d(0,5.3,.41),d(0,10,.41),d(2.9,10,.41),d(2.9,5.3,.41)],0,0),No(r(t.lawn),[d(0,3.6,.83),d(0,5.3,.83),d(m-.1,5.3,.83),d(m-.1,3.6,.83)],0,0),r(t.stucco).quad(d(m,5.3),d(m,5.3,0),d(l,5.3,0),d(l,5.3)),f.quad(d(0,3.6,.88),d(0,3.6,0),d(m-.1,3.6,0),d(m-.1,3.6,.88)),f.quad(d(0,1,0),d(0,3.6,0),d(0,3.6,.88),d(0,1,.88));for(const[b,M]of n){const S=new l0(M.build(),b);S.name="D2-"+b.name,S.receiveShadow=!0,S.castShadow=b!==e&&M!==c,o.add(S)}return o}function Rp(t,o,e,n){const r=t.outline,s=r.length;function a(b,M){return r.map(([S,k],z)=>{const g=r[(z+s-1)%s],x=r[(z+1)%s],[P,A]=vn(S-b*Math.sign(x[1]-g[1]),k+b*Math.sign(x[0]-g[0]));return[P,M,A]})}const h=t.height,i=t.wall,p=h-.052,u=a(.012,0),m=a(.012,h-.04),l=a(0,h-.04),c=a(0,h),d=a(i,h),v=a(i,p);function f(b,M,S){for(let k=0;k<s;k++){const z=(k+1)%s;b.quad(M[k],S[k],S[z],M[z])}}f(o,u,m),f(e,m,l),f(e,l,c),f(e,c,d),f(o,d,v);function w(b,M,S){const k=M.map(z=>b.vertex(z,[0,S,0],z[0],z[2]));for(const[z,g,x]of Kn.triangulateShape(M.map(([P,,A])=>new L0(P,A)),[]))b.tri(k[z],k[S>0?x:g],k[S>0?g:x])}return w(n,v,1),w(o,u,-1),p}function Cp(t,o,e,n){const{width:r,bottom:s,height:a,projection:h,bars:i,mid:p,frame:u}=t;function m(v,f,w,b,M,S,k){const z=(g,x)=>{const[P,A]=pt(u,p+g,-x);return[P,k,A]};No(v,[z(f,M),z(f,b),z(w,b),z(w,M)],k-S)}const l=r/2,c=h,d=s+a;m(n,-l-.07,l+.07,0,c+.035,s-.055,s),m(o,-l,l,0,.038,s,d);for(const v of[-l,0,l])m(o,v-.025,v+.025,.038,.073,s,d);for(let v=s+.045;v<d-.05;v+=.088)for(const f of[-1,1]){const w=f*l/2;m(o,w-l/2+.028,w+l/2-.028,.038,.06,v,v+.078)}for(let v=0;v<i;v++){const f=-l+v*r/(i-1);m(e,f-.012,f+.012,c-.012,c+.012,s,d)}for(const v of[-1,1]){const f=v*l;m(e,f-.012,f+.012,c/2-.012,c/2+.012,s,d);for(const w of[s+.04,s+.48,d-.1])m(e,f-.016,f+.016,.065,c-.012,w,w+.03)}for(const v of[s+.04,s+.48,d-.1])m(e,-l-.025,l+.025,c+.012,c+.04,v,v+.03)}function Fp(t,o){const e=new Ao;e.name="MP2";const n=new Map;function r(u){return n.has(u)||n.set(u,new Ke),n.get(u)}const s=new Ke,a=r("bark");function h(u,m,l,c,d,v,f){const w=new at(Math.cos(m),0,Math.sin(m)),b=new at(-w.z,0,w.x);s.seed=f;const M=(S,k)=>F0(u.clone().addScaledVector(w,l*S).addScaledVector(b,c*k).add(new at(0,d*S-v*S*S-.26*c*Math.abs(k),0)));for(const S of[-1,1])s.quad(M(0,0),M(.48,0),M(.48,S),M(0,S*.03)),s.quad(M(.48,0),M(1,0),M(1,S*.035),M(.48,S))}for(const u of G3){const m=Rp(u,r("stucco"),r("coping"),r("soilMound")),l=u.planting;for(let c=0,d=l.along[0];d<=l.along[1]+1e-6;d+=l.spacing,c++){const v=Xt(fn(u.id+"-"+c)),[f,w]=vn(d,l.across),b=new at(f,m-.009,w);if(l.kind==="mixed"&&c%2)for(let M=0;M<30;M++)h(b,M*2.4,.09+.16*v(),.012+.015*v(),.34+.37*v(),.075+.22*v(),.35+.35*v());else{const M=yc(v,o,(k,z,g,x,P)=>Zt(a,k,z,g,x,P),h),S=l.scale*(u.id==="south-lane-right-far-bed"&&c===0?.42:.68);M.shrub(b,v()*6.28,l.scale*l.heightScale*(.93+.16*v()),S)}}}for(const u of K2)Cp(u,r("timberDark"),r("ironBlack"),r("terracotta"));const i=Be({key:"MP2-leaf",translucency:!0,surface:`
 PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
   PS s=newPS();
   float tone=clamp(vPSeed+.17*vnoise(wp*42.),0.,1.);
   s.albedo=mix(vec3(.025,.082,.016),vec3(.27,.405,.062),tone);
   s.trans=.55; s.rough=.67;
   return s;
 }`});i.side=jo;function p(u,m,l){const c=new l0(m.build(),l);c.name="MP2-"+u,c.castShadow=c.receiveShadow=!0,e.add(c)}p("leaves",s,i);for(const[u,m]of n)p(u,m,t[u]);return e.userData.dispose=()=>{e.removeFromParent();for(const u of e.children)u instanceof l0&&u.geometry.dispose();i.dispose()},e}const Wh=t=>{const o=kd.surfaces.find(e=>e.id===t);if(!o)throw Error("Missing middle pool surface: "+t);return o},ul=t=>{const o=Wh(t),e=o.outline;return o.hard?e:zd(e,!0,o.corners??.3,o.corners??.3)},g2=t=>[...t,t[0]],Pc=Wh("middle-pool-north-path"),ml=Pc.lines.map(t=>W2(t)),gl=Pc.width/2,Np=Md(ml.map(t=>L2(t,gl)),Pc.joins,.2),Vp=Mi.difference([g2(ul("middle-pool-north-lawn"))],[g2(hl)]).map(t=>t.map(o=>o.slice(0,-1))),Bp=ul("middle-pool-north-garden"),$p=ul("middle-pool-north-front-patio"),Up=(t,o)=>ml.some(e=>ws(t,o,e)<gl-.12),ia=X1.terraces.find(t=>t.id==="middle-pool-north-terrace"),Ds={ring:ia.outline,level:ia.rise,wall:ia.outline.slice(0,ia.planting.edges.length+1),wallHeight:ia.face.height,wallThickness:ia.face.thickness};function Op(t,o,e){const n=[];let r=0;return t.forEach((s,a)=>{a&&(r+=Math.hypot(s[0]-t[a-1][0],s[1]-t[a-1][1])),r>=o&&r<=e&&n.push(s)}),n}function Lh(t,o){const e=Nr(t,o),n=Nr(t,-o);return e[e.length>>1][1]<n[n.length>>1][1]?e:n}const Hp=Pc.edges.filter(t=>t.kind==="hedge").map(t=>({line:Lh(Op(ml[t.line],t.span[0],t.span[1]),gl+t.width/2),height:t.height,depth:t.width})),Yp={line:Lh(Ds.wall,ia.planting.inset),height:Ds.wallHeight+.45,depth:.8},Xp=[...Hp,Yp].flatMap(({line:t,height:o,depth:e})=>{const n=Math.max(1,Math.round(1/Math.hypot(t[1][0]-t[0][0],t[1][1]-t[0][1]))),r=t.filter((s,a)=>a%n===0||a===t.length-1);return r.slice(1).map((s,a)=>{const h=r[a],i=Math.hypot(s[0]-h[0],s[1]-h[1]),p=(s[0]-h[0])/i*.15,u=(s[1]-h[1])/i*.15,m=a===0?0:1,l=a===r.length-2?0:1;return{from:[h[0]-p*m,h[1]-u*m],to:[s[0]+p*l,s[1]+u*l],height:o,depth:e}})}),Ac={sides:[{id:"middle-pool-north-front-patios",name:"Middle pool · front patios of the north row",confidence:"estimated",front:[[-138.19,80.85],[-127.16,74.08]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2341.jpg","IMG_2505.jpg","IMG_2679.jpg"],trust:"Photographed: tiled patios against the houses with tables, chairs and parasols, a tall hedge between neighbours, lawn in front, two feathery trees just behind the hedge, and a low curving white wall under that hedge. Estimated: patio depth, where each piece stands and the line of the wall (about 1 m), from the photos and the aerial. The floor is drawn level with the doors; the laser survey has this ground 0.3-0.6 m higher.",level:.02,patios:[],lawns:[],walls:[],hedges:[{from:[.5,.5],to:[.5,2.6],height:1.3,depth:.6},{from:[6.1,.5],to:[6.1,3],height:1.5,depth:.75}],trees:[{at:[6.6,4.9],height:6.2,crown:3.4,lean:[.05,-.15]},{at:[8.6,5.7],height:6.6,crown:3.6,lean:[-.1,.5]}],furniture:[{kind:"table",at:[3.3,1.55],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[3.3,1.55],color:"white"},{kind:"parasol",at:[5.2,.7],color:"white",closed:!0},{kind:"table",at:[8.9,1.6],turn:-.15,chairs:4,wood:!0},{kind:"parasol",at:[8.9,1.6],color:"dark"},{kind:"recliner",at:[10.9,4.3],turn:1.2}]},{id:"middle-pool-west-front-patios",name:"Middle pool · front patios of the west row",confidence:"estimated",front:[[-139.37,101.67],[-146.12,90.6]],evidence:["IMG_2245.jpg","IMG_2246.jpg","IMG_2247.jpg","IMG_2505.jpg","IMG_2679.jpg","IMG_2680.jpg"],trust:"Photographed: raised, stone-paved patios behind the planter, up to the arched doors, with cream and white parasols, a table and grey reclining chairs. Estimated: their edges and where each piece stands (about 1 m). The 0.5 m level is that of the side steps that lead up to them.",level:.515,patios:[{paving:"stone",ring:[[1,-.8],[12.95,-.8],[12.95,0],[17.4,0],[17.4,2.3],[11.8,2.3],[11.8,3.4],[9.8,3.4],[9.5,5.4],[1.1,4.4],[1,3]]}],lawns:[],walls:[],hedges:[{from:[7.6,.5],to:[7.6,3],height:1.2,depth:.6},{from:[12.2,2.75],to:[17.2,2.75],height:.75,depth:.7}],trees:[],furniture:[{kind:"table",at:[5.4,2.4],turn:.2,chairs:4,wood:!0},{kind:"parasol",at:[5.4,2.4],color:"cream"},{kind:"parasol",at:[8.7,1.2],color:"white",closed:!0},{kind:"recliner",at:[2,3.2],turn:1.35},{kind:"recliner",at:[3.5,3.5],turn:1.75}]},{id:"middle-pool-east-front-patio",name:"Middle pool · front patio beside the east gate",confidence:"estimated",front:[[-113.25,84.44],[-108.69,92.14]],evidence:["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg","/map/ground.jpg"],trust:"Photographed: a clipped hedge in front of the house behind the pool-side one, a dark leaning feathery tree beside the gate, a thick pollarded tree at the south end, and a white meter box with a tiled top at the end of the hedge. An Apple 3D map view (sent by Dave, 26 December 2026) shows terracotta paving against the house, an orange canopy at its south end and lawn outside it. Estimated: their exact places (about 1 m; the pollarded tree about 0.5 m, from the December 2020 upstairs view). Inferred: the paving edges and the table under the canopy.",level:.02,patios:[{paving:"terracotta",ring:[[.3,-.4],[8.6,-.4],[8.6,2.9],[.3,2.9]]}],lawns:[[[.3,2.9],[8.6,2.9],[8.6,4.2],[6.5,6.2],[5.7,7],[.4,4.5]]],walls:[],hedges:[{from:[.5,3.2],to:[6.6,3.2],height:1.15,depth:.6}],trees:[{at:[.6,2.35],height:6.4,crown:3.3,lean:[-.55,.1]},{at:[7.1,8.65],height:4.6,crown:2.6,lean:[0,0],pollard:!0}],furniture:[{kind:"table",at:[7.2,1.5],turn:.1,chairs:4,wood:!0},{kind:"parasol",at:[7.2,1.5],color:"orange"},{kind:"meter-box",at:[-.9,5.35],turn:.15}]},{id:"middle-pool-south-front-gardens",name:"Middle pool · front patios of the south row",confidence:"photographed",front:[[-124.08,106.29],[-105.42,95.2]],evidence:["reference/photos/02-pool-from-upper-floor-2020-12.png","IMG_2193.jpg","IMG_2194.jpg"],trust:"Read off the December 2020 view from an upper window across the pool, through its solved camera (pool edge and house corners fit to a few tenths of a metre): a pale slab with a striped mat, a terracotta patio with a covered barbecue, a grey stone patio with a covered table, then terracotta again, with shrubs and a small pollarded tree between them, a big clipped shrub by the lane gate, two low garden lights, a strip of lawn and the stone path. Inferred: the last patio east of 16.5 m, which is out of the picture. The barbecue and covers are as in 2020.",level:.02,mirror:!0,patios:[{paving:"stone",ring:[[1.5,-.2],[3.8,-.2],[3.75,2.5],[2.5,2.75],[1.5,2.3]]},{paving:"terracotta",ring:[[4.8,-.2],[8.6,-.2],[8.5,2.4],[4.8,2.4]]},{paving:"stone",ring:[[9.6,-.2],[13.4,-.2],[13.1,2.4],[12.6,2.9],[10,2.75]]},{paving:"terracotta",ring:[[14.5,-.2],[21.4,-.2],[21.4,3.2],[14.6,3.2]]}],lawns:[[[-.4,-.2],[21.4,-.2],[21.4,4.4],[15.2,4.8],[11,4.55],[6,4.5],[-.4,4.4]],[[-1.4,5.4],[3.4,5.4],[7.5,5.2],[7.5,6.4],[3.6,7.4],[-1.4,7.6]],[[9.5,4.3],[21.4,4.3],[17.6,6.2],[14.8,10],[12.4,8.6],[10.5,5.6]]],path:[[-127.5,102.05],[-125.27,100.65],[-123.6,99.12],[-121.3,97.75],[-119.5,96.9],[-118,95.65],[-117.75,94.3]],pathWidth:1.05,walls:[],hedges:[{from:[.35,3.3],to:[2,3.55],height:1.2,depth:1.4}],shrubs:[{at:[4.3,.75],radius:.52,height:1.75},{at:[9.1,1.2],radius:.5,height:1.6},{at:[11.3,.4],radius:.36,height:1.35},{at:[.7,.55],radius:.42,height:1.7}],trees:[{at:[9.08,2.25],height:3,crown:1.5,lean:[0,0],pollard:!0}],furniture:[{kind:"mat",at:[2.7,.75],turn:.12},{kind:"covered",at:[6.75,1.4],size:[1.15,.8,.95],color:"green"},{kind:"covered",at:[10.35,1.35],size:[1.25,.95,.76],color:"grey"},{kind:"light",at:[3,3.35]},{kind:"light",at:[9.9,3.8]}]}]};function Ic(t){const[[o,e],[n,r]]=t.front,s=Math.hypot(n-o,r-e),a=(n-o)/s,h=(r-e)/s,i="mirror"in t&&t.mirror?-1:1;return([p,u])=>[o+a*p-h*u*i,e+h*p+a*u*i]}const Zp=[...Xp,...Ac.sides.flatMap(t=>{const o=Ic(t);return t.hedges.map(e=>({from:o(e.from),to:o(e.to),height:e.height+t.level,depth:e.depth}))})],Kp=Ac.sides.flatMap(t=>{const o=Ic(t);return t.trees.map(e=>({...e,at:o(e.at)}))}),Jp=Ac.sides.flatMap(t=>{const o=Ic(t);return"shrubs"in t?t.shrubs.map(e=>({...e,at:o(e.at)})):[]});function Qp(t){const o=new Ao;o.name="MP1-patios";const e=new Ke,n=new Ke,r=new Ke,s=new Ke,a=new Ke,h=new Ke,i=new Ke,p=new Ke;for(const[b,...M]of Vp)r.horizontal(b,.012,!0,void 0,M);r.horizontal(Bp,.012),e.horizontal($p,.022);for(const[b,...M]of Np)n.horizontal(b,.022,!0,void 0,M);s.horizontal(Ds.ring,Ds.level),Ds.ring.forEach(([b,M],S)=>{const[k,z]=Ds.ring[(S+1)%Ds.ring.length],g=Ds.level;a.quad([b,0,M],[b,g,M],[k,g,z],[k,0,z]),a.quad([k,0,z],[k,g,z],[b,g,M],[b,0,M])});const u=Ds.wall,m=Nr(u,Ds.wallThickness),l=Nr(u,-Ds.wallThickness),c=m[2][1]<l[2][1]?m:l;Sa(a,u.map((b,M)=>({left:c===m?c[M]:b,right:c===m?b:c[M],base:0,top:Ds.wallHeight})));for(const b of Ac.sides){const M=Ic(b),S=b.level;for(const k of b.patios){const z=k.ring.map(M);(k.paving==="stone"?n:e).horizontal(z,S),S>.1&&z.forEach(([g,x],P)=>{const[A,E]=z[(P+1)%z.length];a.quad([g,0,x],[g,S,x],[A,S,E],[A,0,E]),a.quad([A,0,E],[A,S,E],[g,S,x],[g,0,x])})}for(const k of b.lawns)r.horizontal(k.map(M),S-.008);"path"in b&&n.horizontal(L2(W2(b.path),b.pathWidth/2),S+.004);for(const k of b.walls){const z=k.points.map(M),g=k.thickness/2;Sa(a,z.map(([x,P],A)=>{const[E,j]=z[Math.max(0,A-1)],[I,_]=z[Math.min(z.length-1,A+1)],G=Math.hypot(I-E,_-j),T=-(_-j)/G*g,R=(I-E)/G*g;return{left:[x-T,P-R],right:[x+T,P+R],base:0,top:k.height}}))}for(const k of b.furniture){const[z,g]=M(k.at),[x,P]=M([k.at[0]+1,k.at[1]]);d(k,z,S,g,Math.atan2(P-g,x-z)+(k.turn??0))}}function d(b,M,S,k,z){const g=Math.cos(z),x=Math.sin(z),P=(j,I)=>[M+g*j-x*I,k+x*j+g*I],A=(j,I,_)=>{const[G,T]=P(j,I);return new at(G,S+_,T)},E=(j,I,_,G,T,R,q,W=0)=>j.obox(...P(I,_),Math.cos(z+W),Math.sin(z+W),G,T,S+R,S+q);if(b.kind==="table"){E(p,0,0,1.3,.8,.71,.745);for(const I of[-.57,.57])for(const _ of[-.33,.33])E(i,I,_,.05,.05,0,.71);[[-.32,-.72,0],[.32,-.72,0],[-.32,.72,Math.PI],[.32,.72,Math.PI]].slice(0,b.chairs).forEach(([I,_,G])=>{const T=Math.cos(G);E(p,I,_,.45,.42,.42,.45);for(const R of[-.21,.21])E(i,I+R,_+.19*T,.035,.035,0,.42),E(i,I+R,_-.2*T,.035,.035,0,.88),E(i,I+R,_,.045,.42,.62,.65);for(const R of[.58,.7,.8])E(p,I,_-.2*T,.4,.022,R,R+.075)})}else if(b.kind==="recliner"){h.seed=.3;const j=[[-.75,1.08],[-.28,.44],[.24,.42],[.72,.28]];for(let I=1;I<j.length;I++){const[_,G]=j[I-1],[T,R]=j[I],q=[A(_,-.24,G),A(_,.24,G),A(T,.24,R),A(T,-.24,R)].map(W=>[W.x,W.y,W.z]);h.quad(q[0],q[1],q[2],q[3]),h.quad(q[3],q[2],q[1],q[0]);for(const W of[-.26,.26])Zt(i,A(_,W,G),A(T,W,R),.014)}for(const I of[-.28,.28])Zt(i,A(-.42,I,.01),A(.3,I,.62),.014),Zt(i,A(.4,I,.01),A(-.4,I,.62),.014),Zt(i,A(-.42,I,.63),A(.32,I,.63),.02)}else if(b.kind==="covered"){const[j,I,_]=b.size,G=h;G.seed=b.color==="green"?2:.3;const T=(W,C)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([N,V])=>{const B=A(N*j*W/2,V*I*W/2,C);return[B.x,B.y,B.z]}),R=[T(.97,.02),T(1.03,_*.45),T(1,_-.04),T(.9,_)],q=W=>{G.quad(W[0],W[1],W[2],W[3]),G.quad(W[3],W[2],W[1],W[0])};for(let W=1;W<R.length;W++)for(let C=0;C<4;C++)q([R[W-1][C],R[W-1][(C+1)%4],R[W][(C+1)%4],R[W][C]]);q(R[3])}else if(b.kind==="mat")for(let j=0;j<12;j++)h.seed=j%2?1:0,E(h,-.55+j*.1,0,.1,.85,.004,.016);else if(b.kind==="light")E(i,0,0,.11,.11,0,.3),E(a,0,0,.13,.13,.3,.44),E(i,0,0,.17,.17,.44,.475);else if(b.kind==="meter-box")E(a,0,0,.95,.42,0,.98),E(e,0,0,1.05,.52,.98,1.03),E(i,0,.215,.4,.012,.5,.72);else if(b.kind==="parasol"){h.seed=b.color==="orange"?3:b.color==="dark"?0:b.color==="cream"?.7:1;const j=8,I=2.62;E(i,0,0,.42,.42,0,.07),Zt(p,A(0,0,.05),A(0,0,I+.06),.021);const _=(T,R)=>Array.from({length:j+1},(q,W)=>{const C=A(Math.cos(W*2*Math.PI/j)*T,Math.sin(W*2*Math.PI/j)*T,R);return[C.x,C.y,C.z]}),G=b.closed?[_(.03,I),_(.1,2.2),_(.14,1.45),_(.07,1.3)]:[_(.03,I),_(1.4,2.12),_(1.4,1.98)];for(let T=1;T<G.length;T++)for(let R=0;R<j;R++){const[q,W,C,N]=[G[T-1][R],G[T-1][R+1],G[T][R+1],G[T][R]];h.quad(q,W,C,N),h.quad(N,C,W,q)}if(!b.closed)for(let T=0;T<j;T++){const[R,q,W]=G[1][T];Zt(p,A(0,0,1.95),new at(R,q-.02,W).lerp(A(0,0,I-.04),.45),.009)}}}const v=Be({key:"patio-stone",surface:`${vc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float r,h;
  s.albedo=brokenStone(wp.xz,pfwidth(wp.xz),r,h);
  s.rough=r; s.height=h;
  return s;
}`}),f=Be({key:"patio-cloth",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float weave=vnoise(wp*160.);
  vec3 pale=mix(vec3(.60,.52,.38),vec3(.80,.79,.75),smoothstep(.7,1.,vPSeed));
  s.albedo=mix(vec3(.075,.08,.09),mix(vec3(.24,.24,.24),pale,smoothstep(.3,.7,vPSeed)),smoothstep(0.,.3,vPSeed))*(.92+.1*weave);
  if(vPSeed>1.5) s.albedo=(vPSeed>2.5 ? vec3(.62,.19,.05) : vec3(.05,.13,.08))*(.92+.1*weave);
  s.trans=.25*smoothstep(.3,.7,vPSeed)*(1.-step(1.5,vPSeed)*step(vPSeed,2.5)); s.rough=.9;
  return s;
}`}),w=(b,M,S,k=!0)=>{if(!M.idx.length)return;const z=new l0(M.build(),S);z.name="MP1-patio-"+b,z.castShadow=k,z.receiveShadow=!0,o.add(z)};return w("tiles",e,t.terracotta,!1),w("stone",n,v,!1),w("lawns",r,t.lawn,!1),w("walls",a,t.painted),w("soil",s,pl(),!1),w("cloth",h,f),w("frames",i,t.lounger),w("wood",p,t.timber),o}const tu="6265801UF1366N_part5",eu=.515,ou=.17,su=[{id:"south-house",corners:[54,52],from:.35,top:7.5,openings:[{kind:"shutters",opening:[2.02,2.92,4.63,5.72],sag:.12,leaves:2,ajar:!0},{kind:"shutters",opening:[1.55,3.4,.515,2.93],sag:.2,leaves:4,ajar:!0}],panels:[{u:[1.1,3.87],y:[.515,4.52],out:.12,bands:[3.5,4,4.12,4.52]}],windowHood:{u:[1.93,3.03],y:[4.6,6],cornice:6.25,top:6.52},awning:{u:[1.15,3.82],y:3.4,drop:.36,out:.42},lanterns:[[3.63,2.25]]},{id:"twin-windows",corners:[51,50],top:7.15,openings:[{kind:"shutters",opening:[1.1,1.93,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[2.22,3.07,4.58,5.75],sag:.16,leaves:2},{kind:"shutters",opening:[1.24,3.02,.515,2.95],sag:.2,leaves:4}],column:{u:2.075,y:[4.58,5.55]},sill:{u:[1.05,3.12],y:4.58},doorHoods:[{u:[.97,3.28],y:3.12,rise:.16}],lanterns:[[3.72,2.35]]},{id:"balcony-house",corners:[49,48],top:6.75,flat:!1,openings:[{kind:"shutters",opening:[.62,1.3,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[1.72,2.4,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[2.85,3.55,3.36,5.52],sag:.14,leaves:2},{kind:"shutters",opening:[.72,1.6,.515,2.85],sag:.16,leaves:2},{kind:"shutters",opening:[2.5,3.35,.515,2.85],sag:.16,leaves:2}]},{id:"french-window",corners:[47,46],top:7.15,openings:[{kind:"shutters",opening:[1.66,2.36,3.36,5.38],sag:.14,leaves:2},{kind:"shutters",opening:[1.05,2.72,.515,2.8],sag:.18,leaves:4}],railings:[{u:[1.58,2.52],y:[3.32,4.15],out:.26}],doorHoods:[{u:[.85,2.95],y:2.97,rise:.15}],lanterns:[[.5,2.4]]},{id:"return",corners:[45,46],top:7.12,openings:[{kind:"window",opening:[2.6,2.94,4.76,5.38],sag:.07},{kind:"window",opening:[3.92,4.26,4.68,5.28],sag:.07},{kind:"shutters",opening:[.65,1.4,3.42,5.5],sag:.16,leaves:2}],railings:[{u:[.55,1.5],y:[3.38,4.2],out:.24}],cornice:{u:[0,2.05],y:6.35,out:.12},trust:"The two small windows are measured in IMG_2679. The end part with a cornice and a tall shuttered window is seen only in IMG_2680, partly behind a tree: its sizes are estimated."}],nu=[{corners:[52,51],top:7.5},{corners:[50,49],top:7.15},{corners:[48,47],top:7.15}],au={u:[.35,1.85],top:7.5,over:{y:6}},ru={corners:[50,47],u:[-.06,3.5],out:.72,deck:[3.18,3.34],rail:4.2,beam:5.5,posts:[0,1.1,2.22,3.38],braces:[.2,1.72,3.25],braceFoot:2.45,roof:{u:[-.38,3.72],eave:[.98,5.68],ridge:6.75}},cu=[{id:"over the twin windows' door",corners:[51,50],path:[[.42,.5],[.5,2.4],[.8,3.7],[1.7,4.15],[2.9,3.62]],leaves:700,spread:.22,pink:.3},{id:"beside the balcony",corners:[51,50],path:[[4.1,.5],[4,1.9],[3.75,2.9],[3.9,3.9]],leaves:1100,spread:.32,pink:0},{id:"bougainvillea by the french window",corners:[47,46],path:[[.86,.5],[.72,1.9],[.3,2.5],[.42,3.6],[.7,4.6]],leaves:2600,spread:.36,pink:0},{id:"its flowering top",corners:[47,46],path:[[.55,4.3],[.4,5.1],[1,5.55]],leaves:900,spread:.32,pink:.75},{id:"climber in the corner",corners:[47,46],path:[[3.5,.5],[3.55,1.6],[3.6,2.7],[3.55,3.75]],leaves:15e3,spread:1.05,pink:.04},{id:"climber along the return",corners:[45,46],path:[[4.7,1],[4.3,2],[3.6,1.7],[2.7,1.9],[1.9,2.5]],leaves:8e3,spread:.6,pink:.05}],Zs={building:tu,patio:eu,recess:ou,fronts:su,steps:nu,corner:au,balcony:ru,vines:cu},iu=Zs.fronts,lu=bn.find(t=>t.id===Zs.building).ring,ic=t=>lu[t];function I1([t,o]){const[e,n]=ic(t),[r,s]=ic(o),a=Math.hypot(r-e,s-n),h=(r-e)/a,i=(s-n)/a,p=t<o?1:-1;return{len:a,at:(u,m,l)=>[e+h*u+i*p*l,m,n+i*u-h*p*l]}}const zr=(t,o,e)=>{const[n,r]=ic(o),[s,a]=ic(e),h=(s-n)**2+(a-r)**2,i=((t[0]-n)*(s-n)+(t[1]-r)*(a-r))/h;return i>-.02&&i<1.02&&Math.hypot(t[0]-n-i*(s-n),t[1]-r-i*(a-r))<.06},hu=[...Zs.fronts,...Zs.steps].map(t=>t.corners),du=[[44,45],[53,55]];function Rh(t,o){const e=n=>zr(t,n[0],n[1])&&zr(o,n[0],n[1]);return hu.some(e)?"traced":du.some(e)||zr(t,54,52)&&!zr(o,54,52)&&Math.hypot(o[0]-t[0],o[1]-t[1])>3?"flat":void 0}const fu=Zs.vines.map(t=>{const o=I1(t.corners),[e,,n]=o.at(0,0,0),[r,,s]=o.at(0,0,1);return{...t,path:t.path.map(([a,h])=>o.at(a,h,.06)),out:[r-e,s-n]}});function pu([t,o,,e],n,r=0){const a=(t+o)/2,h=(o-t)/2;return Array.from({length:15},(i,p)=>{const u=1-2*p/14;return[a+(h-r)*u,e-r-n*u*u]})}function uu(t){var z;const o=new Ao;o.name="MP1-west-fronts";const e=new Ke,n=new Ke,r=new Ke,s=new Ke,a=new Ke,h=new Ke,i=new Ke,p=new Ke,u=new Ke,m=(g,x,P,A,E,j,I,_)=>{const[G,,T]=x.at((P+A)/2,0,(E+j)/2),[R,,q]=x.at(0,0,0),[W,,C]=x.at(1,0,0);g.obox(G,T,W-R,C-q,A-P,Math.abs(j-E),I,_);const N=[[P,E],[A,E],[A,j],[P,j]].map(([K,dt])=>x.at(K,I,dt)),[V,B,,F]=N;(B[2]-V[2])*(F[0]-V[0])-(B[0]-V[0])*(F[2]-V[2])<0||N.reverse(),g.quad(N[0],N[1],N[2],N[3])},l=(g,x,P,A,E=[])=>{const j=[P,...E].flat(),I=q=>q.map(([W,C])=>new L0(W,C)),_=x.at(0,0,0),G=x.at(0,0,1),T=[G[0]-_[0],0,G[2]-_[2]],R=j.map(([q,W])=>g.vertex(x.at(q,W,A),T,q,W));for(const[q,W,C]of Kn.triangulateShape(I(P),E.map(I))){const[N,V,B]=[q,W,C].map(H=>new at(...x.at(j[H][0],j[H][1],A))),F=V.sub(N).cross(B.sub(N)).dot(new at(...T))>0;g.tri(R[q],R[F?W:C],R[F?C:W])}},c=(g,x,P)=>{for(let A=1;A<x.length;A++)g.quad(x[A-1],x[A],P[A],P[A-1]),g.quad(P[A-1],P[A],x[A],x[A-1])},d=g=>{const[x,P,A]=g.opening;return[[x,A],[P,A],...pu(g.opening,g.sag)]},v=(g,x,P)=>{const[A,E,j,I]=x.opening,_=(A+E)/2,G=(E-A)/2,T=W=>I-x.sag*((W-_)/G)**2;if(l(s,g,d(x),-P+.005),x.kind==="window"){for(const W of[A,E-.045])m(r,g,W,W+.045,-P,-P+.05,j,T(W+.02));m(r,g,A,E,-P,-P+.05,j,j+.05),m(r,g,A,E,-P,-P+.05,I-x.sag-.02,I-.01),m(i,g,A-.03,E+.03,-P,.03,j-.045,j);return}const R=x.leaves??2,q=(E-A)/R;for(let W=0;W<R;W++){if(x.ajar&&W>0&&W<R-1||x.ajar&&R===2&&W===0)continue;const C=A+W*q+.008,N=C+q-.016,V=-P+.02,B=.04,F=Math.min(T(C),T(N));for(const vt of[C,N-.06])m(r,g,vt,vt+.06,V,V+B,j+.01,Math.min(T(vt),T(vt+.06)));const H=Array.from({length:7},(vt,Dt)=>C+(N-C)*Dt/6);l(r,g,[[C,F-.1],[N,F-.1],...H.slice().reverse().map(vt=>[vt,T(vt)])],V+B);const K=F-j,dt=K>1.6?[.01,K*.42,K-.12]:[.01,K*.5,K-.12];for(const vt of dt)m(r,g,C,N,V,V+B,j+vt,j+vt+.08);for(let vt=j+.12;vt<F-.1;vt+=.055)m(r,g,C+.05,N-.05,V+.004,V+B-.01,vt,vt+.037)}},f=(g,x,P,A)=>{const E=(j,I,_)=>Array.from({length:17},(G,T)=>{const R=2*T/16-1;return g.at((x[0]+x[1])/2+R*((x[1]-x[0])/2+_),P+j+A*(1-R*R),I)});for(const[j,I,_]of[[0,.07,.07],[.07,.13,.13],[.13,.17,.09]])c(n,E(j,_,_),E(I,_,_)),c(n,E(j,0,_),E(j,_,_)),c(n,E(I,0,_),E(I,_,_))},w=(g,x,P,A)=>{const E=(I,_,G)=>new at(...g.at(I,G,_));m(n,g,x[0],x[1],0,A+.03,P[0]-.09,P[0]),m(i,g,x[0]-.01,x[1]+.01,0,A+.04,P[0],P[0]+.02);for(const I of[P[0]+.08,P[1]]){Zt(a,E(x[0],A,I),E(x[1],A,I),.011);for(const _ of x)Zt(a,E(_,0,I),E(_,A,I),.011)}const j=Math.round((x[1]-x[0])/.1);for(let I=0;I<=j;I++){const _=x[0]+(x[1]-x[0])*I/j;Zt(a,E(_,A,P[0]+.02),E(_,A,P[1]),.007)}},b=(g,x,P)=>{m(n,g,x-.055,x+.055,0,.03,P-.05,P+.42),m(u,g,x-.06,x+.06,.06,.18,P+.04,P+.28);for(const A of[-.065,.05])for(const E of[.055,.17])m(n,g,x+A,x+A+.015,E,E+.015,P+.02,P+.3);m(n,g,x-.08,x+.08,.03,.2,P+.28,P+.32),m(n,g,x-.045,x+.045,.07,.165,P+.32,P+.38),m(n,g,x-.075,x+.075,.03,.195,P,P+.035)};for(const g of iu){const x=I1(g.corners),P=g.from??0,A=(z=g.panels)==null?void 0:z[0],E=I=>A&&I.opening[3]<A.y[1]?A.out:0,j=g.openings.filter(I=>!E(I));if(e.seed=.4,l(e,x,[[P,-.02],[x.len,-.02],[x.len,g.top],[P,g.top]],0,j.map(d)),m(e,x,P,x.len,-.28,-.005,Math.max(5.6,...g.openings.map(I=>I.opening[3]+.04)),g.top-.001),A){const I=g.openings.filter(T=>E(T)>0),[_,G]=A.u;l(e,x,[[_,A.y[0]],[G,A.y[0]],[G,A.y[1]],[_,A.y[1]]],A.out,I.map(d)),c(e,[x.at(G,A.y[0],0),x.at(G,A.y[1],0),x.at(_,A.y[1],0),x.at(_,A.y[0],0)],[x.at(G,A.y[0],A.out),x.at(G,A.y[1],A.out),x.at(_,A.y[1],A.out),x.at(_,A.y[0],A.out)]);for(const T of A.bands)m(n,x,_,G+.05,0,A.out+.05,T,T+.05),m(n,x,_,G+.03,0,A.out+.025,T-.035,T)}for(const I of g.openings){const _=E(I),G=Zs.recess,T=[...d(I),d(I)[0]],R=_?_-.012:G;c(e,T.map(([q,W])=>x.at(q,W,_)),T.map(([q,W])=>x.at(q,W,_-R))),v({len:x.len,at:(q,W,C)=>x.at(q,W,C+_)},I,R)}if(g.windowHood){const{u:[I,_],y:G,cornice:T,top:R}=g.windowHood,q=g.openings[0].opening;for(const[N,V]of[[I,q[0]-.03],[q[1]+.03,_]])m(n,x,N,V,0,.06,G[0],G[1]);m(n,x,I,_,0,.06,q[3]+.05,G[1]),m(n,x,I-.04,_+.04,0,.1,G[1],G[1]+.05),m(n,x,I-.03,_+.03,0,.05,G[1]+.05,T),m(n,x,I-.17,_+.17,0,.22,T,T+.05);const W=(N,V)=>x.at(N,T+.05,V),C=(N,V)=>x.at(N,R,V);c(n,[W(I-.13,0),W(I-.13,.18),W(_+.13,.18),W(_+.13,0)],[C(I,0),C(I,.05),C(_,.05),C(_,0)]),m(n,x,I-.02,_+.02,0,.08,R,R+.04)}if(g.awning){const{u:[I,_],y:G,drop:T,out:R}=g.awning,q=(A==null?void 0:A.out)??0;m(n,x,I,_,q,q+.12,G-.02,G+.08);const W=(N,V,B)=>x.at(N,B,V);c(p,[W(I,q+.04,G),W(_,q+.04,G)],[W(I,q+R,G-T*.5),W(_,q+R,G-T*.5)]);const C=Array.from({length:57},(N,V)=>I+(_-I)*V/56);c(p,C.map(N=>W(N,q+R,G-T*.5)),C.map((N,V)=>W(N,q+R,G-T*.82-.07*Math.abs(Math.sin(V*Math.PI/8)))))}if(g.column){const{u:I,y:[_,G]}=g.column,T=R=>new at(...x.at(I,R,.02));Zt(n,T(_),T(G-.1),.085,.075,14);for(const[R,q]of[[0,.1],[G-_-.16,.095],[G-_-.08,.115]])Zt(n,T(_+R),T(_+R+.05),q,q,14)}g.sill&&m(i,x,g.sill.u[0],g.sill.u[1],-.1,.05,g.sill.y-.05,g.sill.y);for(const I of g.doorHoods??[]){f(x,I.u,I.y,I.rise);const _=g.openings[g.openings.length-1].opening;for(const[G,T]of[[I.u[0]+.06,_[0]-.04],[_[1]+.04,I.u[1]-.06]])m(n,x,G,T,0,.045,Zs.patio,I.y+.02)}for(const I of g.railings??[])w(x,I.u,I.y,I.out);if(g.cornice){const{u:[I,_],y:G,out:T}=g.cornice;for(const[R,q]of[[0,.06],[.06,.12],[.34,.08],[.4,.15]])m(n,x,I,_,0,T+q-.06,G+R,G+R+.06)}for(const[I,_]of g.lanterns??[])b({len:x.len,at:(G,T,R)=>x.at(G,T,R+((A==null?void 0:A.out)??0))},I,_)}for(const g of Zs.steps){const x=I1(g.corners);l(e,x,[[0,-.02],[x.len,-.02],[x.len,g.top],[0,g.top]],0);const P=g.corners[0]===50?[0,2.6]:g.corners[0]===48?[-1.9,x.len]:[0,1.2];m(e,x,P[0],P[1],-.26,-.002,5.6,g.top-.002)}{const{u:[g,x],top:P,over:A}=Zs.corner,E=I1([54,52]);m(e,E,g,x,-2.1,-.004,-.02,P-.002),m(e,E,g,x,-4.2,-2.1,A.y,P-.002)}{const g=Zs.balcony,x=I1(g.corners),[P,A]=g.u,E=(F,H,K)=>new at(...x.at(F,H,K)),j=-.68;m(n,x,P,A,j,g.out+.06,g.deck[0],g.deck[1]),m(n,x,P-.02,A+.02,.02,g.out+.1,g.deck[1]-.06,g.deck[1]-.005);for(const F of g.posts)m(r,x,F-.05,F+.05,g.out-.1,g.out,g.deck[1],g.beam),m(r,x,F-.18,F+.18,g.out-.095,g.out-.005,g.beam-.09,g.beam),m(r,x,F-.11,F+.11,g.out-.095,g.out-.005,g.beam-.17,g.beam-.09);m(r,x,P-.05,A+.05,g.out-.12,g.out+.02,g.beam,g.beam+.13),m(r,x,P,A,g.out-.09,g.out-.01,g.rail-.06,g.rail),m(r,x,P,A,g.out-.08,g.out-.02,g.deck[1]+.07,g.deck[1]+.12);for(let F=P+.13;F<A-.05;F+=.135)m(r,x,F-.02,F+.02,g.out-.07,g.out-.03,g.deck[1]+.1,g.rail-.04);for(const F of[P+.03,A-.03]){m(r,x,F-.03,F+.03,0,g.out-.05,g.rail-.06,g.rail),m(r,x,F-.05,F+.05,j,g.out,g.beam,g.beam+.13);for(let H=.1;H<g.out-.12;H+=.135)m(r,x,F-.02,F+.02,H,H+.04,g.deck[1],g.rail-.04)}for(const F of g.braces)Zt(r,E(F,g.braceFoot,j+.03),E(F,g.deck[0]+.02,.1),.05,.05,6);const I=g.roof,[_,G]=I.u,[T,R]=I.eave,q=j-.02,W=Math.hypot(T-q,I.ridge-R),C=(F,H,K)=>x.at(F,K,H),N=.21,V=Math.round((G-_)/N),B=7;for(let F=0;F<V;F++){const H=_+(F+.5)*(G-_)/V;for(let K=0;K<B;K++){const dt=K/B,vt=(K+1.12)/B,Dt=(Tt,Ct)=>E(H,R+(I.ridge-R)*Tt+Ct,T+(q-T)*Tt);h.seed=(F*7+K*13)%17/17,Zt(h,Dt(dt,.05),Dt(Math.min(1,vt),.02),.088,.07,10)}}h.quadUV(C(_,T,R),C(G,T,R),C(G,q,I.ridge),C(_,q,I.ridge),[0,0],[G-_,0],[G-_,W],[0,W]),h.quadUV(C(G,T,R),C(_,T,R),C(_,q,I.ridge),C(G,q,I.ridge),[0,0],[G-_,0],[G-_,W],[0,W]),c(n,[C(_,T-.04,R-.03),C(G,T-.04,R-.03)],[C(_,j,g.beam+.1),C(G,j,g.beam+.1)]),m(n,x,_,G,T-.08,T-.02,R-.09,R);for(const F of[_,G])c(n,[C(F,T-.02,R-.09),C(F,q,R-.09)],[C(F,T-.02,R),C(F,q,I.ridge)]);Zt(h,E(_,I.ridge+.03,q+.04),E(G,I.ridge+.03,q+.04),.1,.1,10)}const M=Be({key:"west-awning",translucency:!0,surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  s.albedo=vec3(.80,.76,.68)*(.95+.06*vnoise(wp*120.));
  s.trans=.2; s.rough=.9;
  return s;
}`});M.side=jo;const S=Be({key:"west-tiles",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float patchy=vnoise(wp*7.), grain=vnoise(wp*60.);
  vec3 clay=mix(vec3(.62,.37,.16),vec3(.52,.23,.10),smoothstep(.35,.75,vPSeed));
  clay=mix(clay,vec3(.70,.50,.27),smoothstep(.8,.95,vPSeed));
  s.albedo=mix(clay,vec3(.27,.20,.13),.55*smoothstep(.55,.85,patchy))*(.88+.2*grain);
  s.rough=.92; s.height=grain*.002;
  return s;
}`}),k=(g,x,P,A=!0)=>{if(!x.idx.length)return;const E=new l0(x.build(),P);E.name="MP1-west-"+g,E.castShadow=A,E.receiveShadow=!0,o.add(E)};return k("walls",e,t.stucco),k("mouldings",n,t.painted),k("shutters",r,t.timber),k("glass",s,t.glass,!1),k("iron",a,t.ironBlack),k("tiles",h,S),k("sills",i,t.terracotta),k("awning",p,M),k("lanterns",u,t.glass,!1),o}const v2=new at,w2=new at,x2=new at;function On(t,o,e,n){const r=(a,h)=>h.set(t.pos[a*3],t.pos[a*3+1],t.pos[a*3+2]),s=r(o,new at);r(e,v2).sub(s),r(n,w2).sub(s),x2.set(t.nor[o*3]+t.nor[e*3]+t.nor[n*3],t.nor[o*3+1]+t.nor[e*3+1]+t.nor[n*3+1],t.nor[o*3+2]+t.nor[e*3+2]+t.nor[n*3+2]),v2.cross(w2).dot(x2)<0?t.tri(o,n,e):t.tri(o,e,n)}function Sr(t,[o,e],n,r,s=14,a=0,h=Math.PI*2){const i=t.vertexCount;let p=0;r.forEach(([m,l],c)=>{const[d,v]=r[Math.max(0,c-1)],[f,w]=r[Math.min(r.length-1,c+1)],b=Math.hypot(f-d,w-v)||1,M=(w-v)/b,S=-(f-d)/b;c&&(p+=Math.hypot(m-d,l-v));for(let k=0;k<=s;k++){const z=a+(h-a)*k/s;t.vertex([o+Math.cos(z)*m,n+l,e+Math.sin(z)*m],[Math.cos(z)*M,S,Math.sin(z)*M],(m||.01)*z,p)}});const u=s+1;for(let m=1;m<r.length;m++)for(let l=0;l<s;l++){const c=i+(m-1)*u+l,d=i+m*u+l;r[m-1][0]>0&&On(t,c,c+1,d),r[m][0]>0&&On(t,c+1,d+1,d)}}function b2(t,o,e,n,r,s){const h=[0,1,2,3].map(c=>{const d=c*Math.PI/6;return[.03-Math.cos(d)*.03,r-.03+Math.sin(d)*.03]}),i=[[0,n],...h,...h.map(([c,d])=>[e-c,d]).reverse(),[e,n]],p=o.slice(1).map((c,d)=>{const v=o[d],f=Math.hypot(c[0]-v[0],c[1]-v[1]);return[(c[0]-v[0])/f,(c[1]-v[1])/f]}),u=([c,d])=>[-d*s,c*s];let m=0;const l=[];p.forEach((c,d)=>{const v=Math.hypot(o[d+1][0]-o[d][0],o[d+1][1]-o[d][1]),f=[d,d+1].map((w,b)=>{const M=b?p[d+1]:p[d-1],S=u(c),k=M?u(M):S,z=M&&c[0]*M[0]+c[1]*M[1]>.8,g=[S[0]+k[0],S[1]+k[1]],x=2/Math.max(g[0]**2+g[1]**2,.8),P=[g[0]*x,g[1]*x],A=Math.hypot(...g),E=z?[g[0]/A,g[1]/A]:S;return i.map(([j,I],_)=>{const[G,T]=i[Math.max(0,_-1)],[R,q]=i[Math.min(i.length-1,_+1)],W=Math.hypot(R-G,q-T),C=-(q-T)/W,N=(R-G)/W,V=[o[w][0]+P[0]*j,I,o[w][1]+P[1]*j];return{at:V,id:t.vertex(V,[E[0]*C,N,E[1]*C],m+b*v,I)}})});d||l.push(f[0].map(w=>w.at)),d===p.length-1&&l.push(f[1].map(w=>w.at));for(let w=1;w<i.length;w++){const[b,M,S,k]=[f[0][w-1].id,f[1][w-1].id,f[1][w].id,f[0][w].id];On(t,b,M,S),On(t,b,S,k)}m+=v}),l.forEach((c,d)=>{const v=d?p[p.length-1]:[-p[0][0],-p[0][1]],f=c.map(w=>t.vertex(w,[v[0],0,v[1]],0,w[1]));for(let w=1;w<f.length-1;w++)On(t,f[0],f[w],f[w+1])})}function mu(t,o,e,n){const r=o.reduce((m,l)=>m+l[0],0)/o.length,s=o.reduce((m,l)=>m+l[1],0)/o.length,a=[[0,e,0],[0,n-.04,0],[.012,n-.012,.7],[.04,n,1]],h=t.vertexCount;for(const[m,l,c]of a)o.forEach(([d,v],f)=>{const[w,b]=o[(f+o.length-1)%o.length],[M,S]=o[(f+1)%o.length];let k=S-b,z=-(M-w);const g=Math.hypot(k,z);k*(d-r)+z*(v-s)<0&&(k=-k,z=-z);const x=Math.sqrt(1-c*c);t.vertex([d-k/g*m,l,v-z/g*m],[k/g*x,c,z/g*x],f*.03,l)});const i=o.length;for(let m=1;m<a.length;m++)for(let l=0;l<i;l++){const c=(l+1)%i,d=h+(m-1)*i,v=h+m*i;On(t,d+l,d+c,v+l),On(t,d+c,v+c,v+l)}const p=t.vertex([r,n,s],[0,1,0],0,0),u=h+(a.length-1)*i;for(let m=0;m<i;m++)On(t,p,u+m,u+(m+1)%i)}function ho(t,o,e,n,r,s,a,h){t.obox(...pt(o,(e+n)/2,(r+s)/2),o.ax,o.az,n-e,s-r,a,h)}function Ss(t,o,e,n,r,s=0){const a=e/2+s,h=o+n+s,i=(a*a+r*r)/(2*r),p=Math.asin(a/i);return[[t-a,o],...Array.from({length:15},(u,m)=>{const l=-p+2*p*m/14;return[t+Math.sin(l)*i,h-i+Math.cos(l)*i]}),[t+a,o]]}function gu(t,o,e,n,r){const s=e/2,a=(s*s+n*n)/(2*n),h=Math.asin(s/a),i=p=>Array.from({length:17},(u,m)=>{const l=-h+2*h*m/16;return[t+Math.sin(l)*p,o-a+Math.cos(l)*p]});return[...i(a),...i(a+r).reverse()]}function qr(t,o,e,n,r,s,a,h){const p=[[r,r+.1],...h?[[h-.045,h+.045]]:[],[s-.06,s]];for(const[m,l]of[[e,e+.055],[n-.055,n]])ho(t,o,m,l,a,a+.035,r,s);for(const[m,l]of p)ho(t,o,e+.055,n-.055,a+.003,a+.035,m,l);const u=(m,l,c)=>{const[d,v]=pt(o,m,l);return[d,c,v]};for(let m=1;m<p.length;m++){const l=p[m-1][1],c=p[m][0],d=Math.round((c-l)/.046),v=(c-l)/d;for(let f=0;f<d;f++){const w=l+f*v,b=e+.055,M=n-.055;t.quad(u(M,a+.006,w),u(b,a+.006,w),u(b,a+.03,w+v*1.05),u(M,a+.03,w+v*1.05)),t.quad(u(M,a+.016,w-.011),u(b,a+.016,w-.011),u(b,a+.006,w),u(M,a+.006,w))}}}function vu(t,o,e,n){const{frame:r,width:s,depth:a}=E5,h=yo+2.72,i=.27,p=k=>6.09+.56*k,u=(k,z,g,x)=>[[k,g],[z,g],[z,x],[k,x]],m=(k,z,g)=>{const[x,P]=pt(r,k,z);return[x,g,P]};function l(k,z,g,x,P,A){const I=Array.from({length:k},(G,T)=>s*(T+.5)/k),_=I.map(G=>Ss(G,P,.91,A,.14));so(t,r,z,z+.26,u(0,s,g,x),_);for(const G of I){so(o,r,z+.14,z+.19,Ss(G,P,.91,A,.14,.01));for(const[T,R]of[[G-.91/2,G-.005],[G+.005,G+.91/2]])qr(o,r,T,R,P+.01,P+A-.14,z+.1,P+A*.52)}}l(2,0,-.02,h-.18,yo,2.14),l(3,i,h-.02,p(i)-.035,h+.035,2.6),so(t,r,-.22,a+.12,u(-.025,s+.025,h-.21,h)),so(t,r,-.265,-.205,u(-.06,s+.06,h-.11,h-.035));const c=r0(pt(r,s,0),[r.cx,r.cz]);for(const k of[0,s-.105])so(t,c,k,k+.105,[[.02,h],[i+.02,h],[i+.02,p(i)],[.02,p(.02)]]);so(t,c,-.08,.06,u(i,1.05,h-.02,p(i)-.055));for(const k of[.11,s/2,s-.11])so(o,c,k-.035,k+.035,[[-.2,h-.21],[0,h-.77],[0,h-.21]]);const d=-.105;for(const k of[h+.09,h+1.01]){so(o,r,d-.038,d+.038,u(.055,s-.055,k,k+.055));for(const z of[.09,s-.09])ho(o,r,z-.032,z+.032,d,.06,k,k+.055)}for(let k=0;k<=24;k++){const z=.09+(s-.18)*k/24,g=k%8===0,x=g?.043:.022;ho(o,r,z-x,z+x,d-x,d+x,g?h:h+.13,g?p(d)-.12:h+1.02)}const v=-.34,f=(k,z,g,x,P,A)=>so(o,c,g,x,[[k,p(k)+A-P],[z,p(z)+A-P],[z,p(z)+A],[k,p(k)+A]]);f(v,i+.035,-.09,s+.09,.085,0),f(d-.065,d+.065,.015,s-.015,.12,-.08),so(t,r,v-.025,v+.02,u(-.1,s+.1,p(v)-.09,p(v)+.01));const w=e.seed;e.seed=n;const b=16,M=2,S=(i-v)/M;for(let k=0;k<b;k++){const z=(s+.18)*(k+.5)/b-.09;for(let g=0;g<M;g++){const x=(P,A,E)=>{const j=Math.PI*A/8,I=(P?.088:.111)-E,_=v+g*S+(P?S+.012:-.053);return m(z-I*Math.cos(j),_,p(_)+.003+I*Math.sin(j))};for(let P=0;P<8;P++)e.quad(x(!1,P,0),x(!0,P,0),x(!0,P+1,0),x(!1,P+1,0)),e.quad(x(!1,P,0),x(!1,P+1,0),x(!1,P+1,.016),x(!1,P,.016)),g===0&&e.quad(x(!1,P,.016),x(!1,P+1,.016),x(!0,P+1,.016),x(!0,P,.016))}}e.seed=w}const wu=0,li=1,xu=2,bu=3,hi=4,di=5,y2=6,Dr=[];function yu(t,o,e){return oh(t,o)?(Dr.push({p:t,q:o,height:e}),!0):!1}function fi(t,o,e,n){const r=a=>n*me(o,...a)[1]-e-.02,s=[];for(let a=0;a<t.length;a++){const h=t[a],i=t[(a+1)%t.length],p=r(h),u=r(i);if(p>=0&&s.push(h),p*u<0){const m=p/(p-u);s.push([h[0]+(i[0]-h[0])*m,h[1]+(i[1]-h[1])*m])}}return s}function Mu(t){const o=new Ao;o.name="NP1-gateway-patio";const e=new Ke,n=new Ke,r=new Ke,s=new Ke,a=new Ke,h=new Ke,i=new Ke;n.horizontal(J1,.012);for(const k of[O0,pn])n.horizontal(k.outline,.008);n.horizontal(Sd(O0),yo);const p=r.seed;r.seed=3172,r.horizontal(fi(pn.outline,To,cs.width/2,-1),pn.rise+.012),r.seed=p;for(const k of th(O0)){const z=S1(O0),g=O0.face.thickness,x=[...W1(k,z*(g-.02)),...W1(k,z*1.12).reverse()],P=fi(x,To,Is.across,1),A=Math.sign(me(jr,...k[0])[1]);r.horizontal(fi(P,jr,Fs.width/2,A),yo+.012)}const u=.055;e.seed=3171,m(To,cs.stair.risers,cs.stair.tread,cs.width,0),m(jr,Fs.risers,Fs.tread,Fs.width,.01),e.seed=3170;for(const k of[O0,pn])for(const z of pi(k))k===O0&&Math.hypot(z[0][0]-k.outline[1][0],z[0][1]-k.outline[1][1])<.001&&(z[0]=pt(To,.025,Is.across)),b2(e,z,k.face.thickness,-.03,Yc(k),S1(k));{const{r:k,across:z,front:g,back:x}=Is,P=g+k,A=Yc(O0),E=(_,G)=>pt(To,_,z+G),j=e.vertexCount,I=Array.from({length:17},(_,G)=>E(P-k*Math.sin(G*Math.PI/16),-k*Math.cos(G*Math.PI/16)));mu(e,[...I,E(x,k),E(x,-k)],-.03,A);for(let _=3*j;_<e.pos.length;_+=3){const G=me(To,e.pos[_],e.pos[_+2])[0];if(G>=P||e.pos[_+1]<0)continue;const T=Math.min(1,(P-G)/k),R=Math.sqrt(1-T*T);e.pos[_+1]-=k*(1-R);const q=new at(e.nor[_],e.nor[_+1],e.nor[_+2]),W=T/Math.max(R,.01);q.set(q.x-W*q.y*To.ax,q.y,q.z-W*q.y*To.az).normalize(),e.nor[_]=q.x,e.nor[_+1]=q.y,e.nor[_+2]=q.z}}{const k=$n,[z,g,x,P]=k.outline,A=k.face.thickness;b2(e,[z,g],A,-.03,Yc(k),S1(k));const E=W1([z,g],S1(k)*(A-.02)),j=k.rise+.012;r.horizontal([...E,x,P],j);for(const[I,_]of[[E[1],x],[x,P],[P,E[0]]])e.quad([I[0],-.03,I[1]],[_[0],-.03,_[1]],[_[0],j,_[1]],[I[0],j,I[1]])}O0.edges.forEach((k,z)=>{if(k.kind!=="end"||k.open||z===Fs.edge)return;const{a:g,b:x,n:P}=Xi(O0,z),A=O0.face.thickness;e.obox((g[0]+x[0])/2+P[0]*A/2,(g[1]+x[1])/2+P[1]*A/2,(x[0]-g[0])/Math.hypot(x[0]-g[0],x[1]-g[1]),(x[1]-g[1])/Math.hypot(x[0]-g[0],x[1]-g[1]),Math.hypot(x[0]-g[0],x[1]-g[1]),A,-.03,yo-.004)}),e.seed=0;for(const{p:k,q:z,height:g}of Dr)!eh(k,z)&&!Ei.some(x=>Wa(x,k)&&Wa(x,z))&&so(e,r0(k,[z[0]-k[0],z[1]-k[1]]),0,.2,aa(0,Math.hypot(z[0]-k[0],z[1]-k[1])+.15,-.02,g));Ei.forEach(l),vu(e,s,i,li);for(const k of Gi)d(k);function m(k,z,g,x,P){const A=x/2-P,E=yo/z,j=(z-1)*g;for(let I=0;I<z;I++){const _=I*g,G=E*(I+1),T=I===z-1,R=k===To&&I===0,q=T?j+.001:_+g+.02,W=Array.from({length:9},(N,V)=>[_-.022-.012*Math.sin(V*2.7+I*1.9)-(V%8?0:-.014),-A+2*A*V/8]);if(R){const N=[[q,-A],[.21,-A-.055],[.105,-A-.12]];for(let B=0;B<=6;B++){const F=Math.PI*B/12;N.push([.068-.085*Math.sin(F),-A-.065-.085*Math.cos(F)])}W.unshift(...N);const V=[...W,[q,A]].map(([B,F])=>pt(k,B+.012,F));for(let B=1;B<V.length;B++){const[F,H]=V[B-1],[K,dt]=V[B];e.quad([F,-.03,H],[K,-.03,dt],[K,G-u,dt],[F,G-u,H])}n.horizontal([[.22,-A],[-.11,-A],[-.11,-A-.28],[.22,-A-.28]].map(([B,F])=>pt(k,B,F)),.014)}else ho(e,k,_,T?j+.05:j,-A,A,I?E*I-.01:-.03,G-u);const C=[...W,[q,A],...R?[]:[[q,-A]]].map(([N,V])=>pt(k,N,V));n.horizontal(C,G),R&&n.horizontal(C,G-u,!1);for(let N=0;N<(R?W.length:W.length-1);N++){const[V,B]=[C[N],C[N+1]];n.quad([V[0],G-u,V[1]],[B[0],G-u,B[1]],[B[0],G,B[1]],[V[0],G,V[1]]),n.quad([B[0],G-u,B[1]],[V[0],G-u,V[1]],[V[0],G,V[1]],[B[0],G,B[1]])}}}function l(k,z){const{length:g,door:x}=k,{ax:P,az:A,cx:E,cz:j,ox:I,oz:_}=k.frame,G=r0([I-E*Qr,_-j*Qr],[P,A]),T=Dr.find(jt=>Wa(k,jt.p)&&Wa(k,jt.q)),R=Math.max(((T==null?void 0:T.height)??6)+1.45,7.4),q=.34,W=Math.min(0,...Dr.filter(jt=>Wa(k,jt.p)&&Wa(k,jt.q)).map(jt=>me(G,...jt.p)[0])),C=yo+3.88,N=k.windows.map(jt=>({...jt,height:1.36,rise:.17})),V=N.map(jt=>Ss(jt.at,C,jt.width,jt.height,jt.rise));let B=yo,F=0;x&&(F=me(G,...x.at)[0],B=yo+(x.step??0),V.push(Ss(F,B,x.width,x.height,x.rise))),so(e,G,0,q,aa(W,g,-.02,R),V),ho(e,G,W,g,-.03,q+.02,R,R+.05);for(const jt of N){const[Ht,fe,Et]=[jt.at-jt.width/2,jt.at+jt.width/2,C+jt.height-jt.rise];so(s,G,.11,.16,Ss(jt.at,C,jt.width,jt.height,jt.rise,.01));for(const[ae,ve]of[[Ht,jt.at-.004],[jt.at+.004,fe]])qr(s,G,ae,ve,C+.01,Et+.02,.07,C+.6);i.seed=li,ho(i,G,Ht-.06,fe+.06,-.03,.1,C-.025,C)}if(N.length===2){const jt=(N[0].at+N[1].at)/2,Ht=pt(G,jt,.015);Sr(e,Ht,C,[[.075,0],[.075,.05],[.058,.08],[.054,1],[.062,1.03],[.062,1.05]],14),ho(e,G,jt-.085,jt+.085,-.075,.03,C+1.05,C+1.11)}if(!x)return;const H=N.length===1,K=H?-.12:0,dt=x.lanterns.map(jt=>F-jt);if(H){const jt=Math.min(...dt)-.2,Ht=Math.max(...dt)+.2,fe=N[0];so(e,G,K,0,aa(jt,Ht,-.02,C-.1),[Ss(F,B,x.width,x.height,x.rise)]);for(const[ve,ee,Ut]of[[-.1,-.03,.1],[-.16,-.1,.06],[-.2,-.16,.03],[-.62,-.56,.07],[-.68,-.62,.035]])so(e,G,K-Ut,.004,aa(jt-Ut,Ht+Ut,C+ve,C+ee));const Et=fe.width/2,ae=C+fe.height;so(e,G,-.045,0,aa(fe.at-Et-.13,fe.at+Et+.13,C-.04,ae+.52),[Ss(fe.at,C,fe.width,fe.height,fe.rise)]);for(const[ve,ee,Ut]of[[.1,.15,.05],[.42,.47,.04],[.47,.52,.08],[.52,.57,.12]])so(e,G,-.045-Ut,.004,aa(fe.at-Et-.13-Ut,fe.at+Et+.13+Ut,ae+ve,ae+ee))}x.surround&&so(e,G,-.04,0,Ss(F,yo,x.width,x.height,x.rise,x.surround),[Ss(F,B,x.width,x.height,x.rise)]),x.hood&&[[.05,0],[.09,.05],[.13,.1]].forEach(([jt,Ht],fe)=>so(e,G,-.04-jt,0,gu(F,B+x.height+(x.surround??0)+.1+Ht,x.hood+fe*.05,x.rise,fe===2?.045:.052)));const vt=F-x.width/2,Dt=F+x.width/2,Tt=B+x.height-x.rise,Ct=.2;if(x.leaves==="louvred"){so(s,G,Ct,Ct+.05,Ss(F,B,x.width,x.height,x.rise,.01));for(let jt=0;jt<4;jt++)qr(s,G,vt+x.width*jt/4+.003,vt+x.width*(jt+1)/4-.003,B+.015,Tt+.02,Ct-.04,B+.96);ho(s,G,vt,Dt,Ct-.045,Ct,Tt+.02,Tt+.06)}else{so(h,G,Ct+.06,Ct+.1,Ss(F,B,x.width,x.height,x.rise,.01)),so(a,G,Ct,Ct+.055,Ss(F,B,x.width,x.height,x.rise,.01),[aa(vt+.08,Dt-.08,B+.005,Tt-.05)]);for(const[jt,Ht]of[[vt+.08,F-.004],[F+.004,Dt-.08]]){for(const[fe,Et]of[[jt,jt+.085],[Ht-.085,Ht]])ho(a,G,fe,Et,Ct+.012,Ct+.06,B+.02,Tt-.05);for(const[fe,Et]of[[B+.02,B+.3],[B+.95,B+1.01],[Tt-.14,Tt-.05]])ho(a,G,jt,Ht,Ct+.016,Ct+.06,fe,Et)}i.seed=di;for(const jt of[F-.05,F+.05])ho(i,G,jt-.012,jt+.012,Ct-.03,Ct+.012,B+.98,B+1.1);for(const jt of[-1,1]){const Ht=pt(G,jt<0?vt+.045:Dt-.045,Ct-.02),fe=pt(G,jt<0?vt+.19:Dt-.19,K-.16),Et=r0(jt<0?Ht:fe,jt<0?[fe[0]-Ht[0],fe[1]-Ht[1]]:[Ht[0]-fe[0],Ht[1]-fe[1]]),ae=Math.hypot(fe[0]-Ht[0],fe[1]-Ht[1]),ve=r0(pt(Et,ae,0),[-Et.ax,-Et.az]);for(const ee of[Et,ve])qr(a,ee,0,ae,B+.015,Tt-.04,-.04,B+.86);ho(a,Et,.01,ae-.01,-.005,.005,B+.015,Tt-.04)}}if(x.step){const jt=x.width/2+.08;ho(e,G,F-jt,F+jt,-.34,.02,yo-.01,B-.03),i.seed=wu,ho(i,G,F-jt-.01,F+jt+.01,-.36,Ct+.05,B-.03,B+.006)}for(const jt of dt)c(G,jt,H&&jt>Math.min(...dt)-.2?K:0,yo+1.62);z===0&&Sr(e,pt(G,g-.03,0),-.02,[[.045,0],[.045,4.3],[.03,4.36],[0,4.38]],10)}function c(k,z,g,x){const P=pt(k,z,g-.115);ho(e,k,z-.03,z+.03,g-.08,g,x+.06,x+.12),ho(e,k,z-.045,z+.045,g-.015,g,x-.12,x+.2),Sr(e,P,x,[[0,-.33],[.022,-.31],[.012,-.275],[.045,-.23],[.085,-.19],[.085,-.17],[.072,-.165],[.072,.15],[.09,.16],[.09,.18],[.06,.235],[.02,.265],[.018,.3],[0,.31]],16),i.seed=di;for(let A=0;A<8;A++){const E=(A+.5)*Math.PI/4;i.obox(P[0]+Math.cos(E)*.0705,P[1]+Math.sin(E)*.0705,-Math.sin(E),Math.cos(E),.024,.008,x-.12,x+.1)}}function d(k){const z=r0(k.at,nh(k.turn??0)),g=yo,x=(A,E,j)=>{const[I,_]=pt(z,A,E);return new at(I,g+j,_)},P=(A,E,j,I)=>{const[_,G,T,R]=[A,E,j,I].map(q=>[q.x,q.y,q.z]);i.quad(_,G,T,R),i.quad(R,T,G,_)};if(k.kind==="dining-set"){const A=Ya.length/2,E=Ya.width/2;for(let I=0;I<7;I++){const _=-E+Ya.width*I/7+.0025,G=-E+Ya.width*(I+1)/7-.0025;i.seed=bu+I*.05,ho(i,z,-A,A,_,G,g+.713,g+.74);const T=(R,q)=>x(R,q,.713).toArray();i.quad(T(-A,_),T(A,_),T(A,G),T(-A,G))}i.seed=hi;for(const I of[-E+.09,E-.09])ho(i,z,-A+.05,A-.05,I-.02,I+.02,g+.66,g+.714);for(const I of[-A+.08,A-.08]){ho(i,z,I-.02,I+.02,-E+.09,E-.09,g+.66,g+.714);for(const _ of[-E+.09,E-.09])ho(i,z,I-.025,I+.025,_-.025,_+.025,g,g+.714)}const j=(k.seats??6)/2;for(const I of[-1,1])for(let _=0;_<j;_++){const G=(_-(j-1)/2)*.6,T=W=>I*(E+.06+W),R=.24,q=[[0,.43],[.4,.4],[.47,.5],[.56,.95]];for(let W=1;W<q.length;W++){const[C,N]=q[W-1],[V,B]=q[W];i.seed=y2,P(x(G-R+.02,T(C),N),x(G+R-.02,T(C),N),x(G+R-.02,T(V),B),x(G-R+.02,T(V),B)),i.seed=hi;for(const F of[-R,R])Zt(i,x(G+F,T(C),N),x(G+F,T(V),B),.013)}i.seed=hi,Zt(i,x(G-R,T(.56),.95),x(G+R,T(.56),.95),.013);for(const W of[-R,R])Zt(i,x(G+W,T(.02),0),x(G+W,T(.03),.64),.014),Zt(i,x(G+W,T(.5),0),x(G+W,T(.4),.42),.014),Zt(i,x(G+W,T(0),.64),x(G+W,T(.5),.66),.018)}}else if(k.kind==="wrapped-parasol"){i.seed=xu,ho(i,z,-.25,.25,-.25,.25,g,g+.09),ho(i,z,-.21,.21,-.21,.21,g+.09,g+.14),i.seed=y2;const A=[[.14,.15],[.3,.155],[.8,.165],[1.3,.15],[1.7,.135],[2.05,.115],[2.2,.095],[2.28,.065],[2.31,.004]],E=18,j=([I,_],G)=>Array.from({length:E+1},(T,R)=>{const q=R*2*Math.PI/E,W=_*(1+.1*Math.sin(q*5+G*.5)+.05*Math.sin(q*3-G));return x(Math.cos(q)*W,Math.sin(q)*W,I)});for(let I=1;I<A.length;I++){const _=j(A[I-1],I-1),G=j(A[I],I);for(let T=0;T<E;T++)P(_[T+1],_[T],G[T],G[T+1])}}else if(k.kind==="chiminea"){const A=k.at;i.seed=li,Sr(i,A,g,[[.05,.2],[.15,.22],[.215,.32],[.235,.43],[.21,.55],[.14,.64],[.09,.69],[.08,.76],[.085,.88],[.12,.93],[.125,.96],[.1,.965],[.07,.93],[.06,.8]],20),i.seed=di;for(let G=0;G<3;G++){const T=G*2*Math.PI/3+.4;Zt(i,x(Math.cos(T)*.12,Math.sin(T)*.12,.25),x(Math.cos(T)*.24,Math.sin(T)*.24,0),.016)}const E=Gi.find(G=>G.kind==="dining-set").at,j=Math.hypot(E[0]-A[0],E[1]-A[1]),I=[(E[0]-A[0])/j,(E[1]-A[1])/j],_=r0([A[0]+I[0]*.205,A[1]+I[1]*.205],[-I[1],I[0]]);so(i,_,-.03,.03,Ss(0,g+.3,.2,.22,.09))}}function v(k){const z=k[0],g=k[k.length-1],x=k.map(A=>Yn(...A,...z,...g)),P=Math.max(...x);if(P>.015){const A=x.indexOf(P);return v(k.slice(0,A+1))+v(k.slice(A))}return`{
      vec2 a=vec2(${z.join(",")}), d=vec2(${g.join(",")})-a;
      vec2 q=wp.xz-a;
      toe=min(toe,length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.)));
    }
`}const f=yo/cs.stair.risers,w=Be({key:"gateway-lime",surface:`
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  float facePixel=max(length(dFdx(wp)),length(dFdy(wp)));
  // IMG_3170. Continuous world-space limewash across the short
  // facets of the curved planter, with ochre splash at the foot.
  bool riser=abs(vPSeed-3171.)<.01;
  if (abs(vPSeed-3170.)<.01 || riser) {
    float foot=riser ? mod(wp.y+.006,${f})-.006 : wp.y-.012;
    float wash=vnoise(wp*8.);
    float dash=vnoise(wp*42.)-.5;
    float grit=(vnoise(wp*137.)-.5)*(1.-smoothstep(.004,.015,facePixel));
    float under=riser ? 1.-smoothstep(0.,.032,${f-u}-foot) : 0.;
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
}`}),b=Be({key:"gateway-stone",surface:`${vc}
PS pilotSurface(vec3 wp,vec2 uv,vec3 wn){
  PS s=newPS();
  // The apron overlaps the path mid-slab. Use identical world space,
  // filtering and mineral pattern there, with warmer stone on the terrace.
  float pixel=max(length(dFdx(wp)),length(dFdy(wp)));
  float level=${f}*floor(wp.y/${f}+.5);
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
    float toe=length(vec2(flight.x-${cs.stair.tread}*level/${f},max(abs(flight.y)-${cs.width/2},0.)));
    float pier=length(vec2(min(0.,flight.x-${Is.front+Is.r}),flight.y-${Is.across}))-${Is.r};
    toe=min(toe,pier);
    if(flight.y<0.) {
      ${pi(pn).map(v).join("")}
    } else {
      ${pi(O0).map(v).join("")}
    }
    float grit=vnoise2(wp.xz*31.);
    float dust=(1.-smoothstep(.008,.04+.052*grit,toe))*(.43+.47*grit);
    s.albedo*=1.-dust*vec3(.38,.44,.52);
    s.rough=mix(s.rough,.98,dust);
    s.ao*=(.51+.49*smoothstep(.0,.064,toe))*(.76+.24*smoothstep(.0,.29,toe));
    // Continue the adjoining lawn's yucca and flower contact across the apron.
    vec2 g=mat2(${Te.ax},${Te.cx},${Te.az},${Te.cz})*(wp.xz-vec2(${Te.ox},${Te.oz}));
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
}`}),M=Be({key:"gateway-pieces",surface:`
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
}`}),S=(k,z,g,x=!0)=>{if(!z.idx.length)return;const P=new l0(z.build(),g);P.name="NP1-"+k,P.castShadow=x,P.receiveShadow=!0,o.add(P)};return S("paving",n,b,!1),S("soil",r,t.soilMound,!1),S("white",e,w),S("shutters",s,t.timberDark),S("doors",a,t.timberDark),S("glass",h,t.glass,!1),S("pieces",i,M),o}const aa=(t,o,e,n)=>[[t,e],[o,e],[o,n],[t,n]],Wa=(t,o)=>{const[e,n]=me(t.frame,...o);return Math.abs(n)<.05&&e>-.4&&e<t.length+.05};function pi(t){const o=[],e=t.edges.map((a,h)=>a.kind==="face"&&!t.openings.some(i=>i.edge===h)),n=e.length,r=e.findIndex((a,h)=>a&&!e[(h+n-1)%n]);let s=!1;for(let a=0;a<n;a++){const h=(r+a)%n;if(!e[h]){s=!1;continue}const{a:i,b:p}=Xi(t,h);s||o.push([i]),o[o.length-1].push(p),s=!0}return o}const Ri=.026,Ch=46,Vn=Ch*Ri/2;function ku(t,o){const e=document.createElement("canvas");e.width=1536,e.height=192;const n=e.getContext("2d");n.fillStyle="#151814",n.fillRect(0,0,1536,192),n.fillStyle="#fff4db",n.textAlign="center",n.font="156px serif";const r=new Z1(e);r.colorSpace=ol;const s=sc(r,new ue(.95,.94,.89),"W1-letters"),a=[],h=[],i=[];let p=13.21,u=0;for(const c of"CALLE DE MIGUEL"){if(c===" "){p-=.09;continue}n.fillText(c,(u+.5)*116,149,88),o("ironBlack",p-.04,p+.04,.97,.991,1.976,2.15);for(const[v,f]of[[0,1],[1,1],[0,0],[1,0]])a.push(...F0(h0(p+(.5-v)*.079,.968,2.063+(f-.5)*.167))),h.push((u+v)*116/1536,f);const d=u*4;i.push(d,d+2,d+1,d+2,d+3,d+1),p-=.085,u++}const m=new uo;m.setAttribute("position",new P0(a,3)),m.setAttribute("uv",new P0(h,2)),m.setAttribute("aSeed",new P0(new Array(a.length/3).fill(0),1)),m.setIndex(i),m.computeVertexNormals(),s.side=jo;const l=new l0(m,s);l.name="W1-sign",l.receiveShadow=!0,t.add(l)}function zu(t,o,e,n){const r=e("ironBlack"),s=e("ironGreen");function a(p,u,m,l){const c=l/2;o("lanternPane",p-c*.82,p+c*.82,u-c*.82,u+c*.82,m,m+l*1.32);for(const v of[-1,1])for(const f of[-1,1]){const w=h0(p+v*c*.78,u+f*c*.78,m),b=h0(p+v*c,u+f*c,m+l*1.35);Zt(r,w,b,.01),Zt(r,b,h0(p,u,m+l*1.87),.018)}o("ironBlack",p-c*.86,p+c*.86,u-c*.86,u+c*.86,m-.014,m+.014),o("ironBlack",p-c*1.15,p+c*1.15,u-c*1.15,u+c*1.15,m+l*1.31,m+l*1.36);const d=(v,f,w)=>F0(h0(p+(v===0||v===3?-f:f),u+(v<2?-f:f),m+l*w));for(let v=0;v<4;v++){const f=(v+1)%4;r.quad(d(f,c*1.15,1.36),d(v,c*1.15,1.36),d(v,.018,1.86),d(f,.018,1.86))}Zt(r,h0(p,u,m+l*1.72),h0(p,u,m+l*2.07),.035,.012)}function h(p,u,m,l,c){const d=p-m/2,v=p+m/2;o("painted",d-.055,v+.055,u-.19,u+.08,l-.19,l),o("terracotta",d-.05,v+.05,u-.205,u+.12,l,l+.032),o("painted",d-.07,v+.07,u-.18,u+.08,c,c+.085),o("painted",d-.105,v+.105,u-.21,u+.04,c+.085,c+.14);const f=Math.round(m/.109);for(let w=0;w<=f;w++){const b=d+w*m/f;o("ironGreen",b-.009,b+.009,u-.169,u-.15,l+.03,c)}for(const w of[l+.08,l+.48,l+.56,c-.55,c-.47,c-.04]){o("ironGreen",d-.012,v+.012,u-.178,u-.153,w,w+.021);for(const b of[d,v])o("ironGreen",b-.011,b+.011,u-.16,u+.06,w,w+.021)}}n.forEach(({s:p,face:u,width:m,sill:l,head:c},d)=>{if(d)for(const f of[-1,1]){const w=p+f*m*.25;o("timberBench",w-m*.245,w+m*.245,u+.077,u+.122,l,c);for(const b of[-1,1]){const M=w+b*(m*.25-.032);o("timberDark",M-.029,M+.029,u+.047,u+.079,l,c)}for(let b=l+.09;b<c-.05;b+=.055)o("timberDark",w-m*.25+.061,w+m*.25-.061,u+.064,u+.08,b,b+.043)}if(!d){o("timberBench",p-.405,p+.405,u+.092,u+.122,l,c),o("timber",p-.322,p+.322,u+.07,u+.092,l+.092,c-.1),o("timberBench",p-.295,p+.295,u+.062,u+.07,l+.123,c-.128);for(const w of[-1,1]){const b=p+w*.37;o("timberDark",b-.036,b+.036,u+.035,u+.1,l,c)}for(let w=0;w<48;w++){const b=p-.48+w*.02;o("painted",b,b+.02,u-.064,u+.014,l-.15-.045*Math.sin(Math.PI*(w%12)/12),l)}o("terracotta",p-.5,p+.5,u-.052,u+.119,l-.044,l+.011);for(const w of[-1,1]){const b=p+w*(m/2+.055);o("painted",b-.055,b+.055,u-.047,u+.02,l-.14,c+.043)}const f=[[p-Vn,c]];for(let w=0;w<Ch;w++){const b=w*Ri-Vn,M=p+((w+1)*Ri-Vn),S=2.59+.122*Math.cos(5.1*b);f.push([p+b,S],[M,S]),o("painted",p+b,M,.804,1.32,S-.006,S+.065),o("coping",p+b,M,.846,.99,S-.043,S-.005)}f.push([p+Vn,c]),so(e("stucco"),Ns,.985,1.26,f);return}o("stucco",p-m/2,p+m/2,u,u+.047,l,l+.49),o("stucco",p-m/2,p+m/2,u,u+.047,c-.23,c),o("terracotta",p-m/2,p+m/2,u-.02,u+.06,l+.49,l+.515),o("stucco",p-m/2-.035,p+m/2+.035,u-.148,u+.005,0,l-.19),o("painted",p-m/2-.05,p+m/2+.05,u-.175,u-.14,0,.756),h(p,u,m,l,c),o("timberDark",p-.48,p+.48,u-.011,u+.025,4.18,5.54),h(p,u,.96,4.18,5.54);const v=p+.99;o("ironBlack",v-.05,v+.05,u-.045,u+.02,2.42,2.86),Zt(r,h0(v,u,2.56),h0(v,u-.45,2.56),.017);for(let f=0;f<22;f++){const w=b=>h0(v,u-.22+.17*Math.cos(b),2.44+.12*Math.sin(b));Zt(r,w(f*.237),w((f+1)*.237),.008)}for(const f of[.093,.303]){const w=b=>h0(v,u-f+.072*Math.cos(b)*(1-b/10),2.485+.067*Math.sin(b)*(1-b/10));for(let b=0;b<20;b++)Zt(r,w(.3*b),w(.3*(b+1)),.006)}a(v,u-.44,2.565,.225)}),ku(t,o);for(const[p,u,m]of[[15.42,19.72,1.13],[19.72,25.65,.97]]){o("painted",p,u,m-.032,m,3.52,3.6),o("stucco",p,u,m-.12,1.93,6.23,6.36),o("coping",p,u,m-.19,m-.12,6.29,6.36);const l=Math.ceil((u-p)/.166);for(let c=0;c<l;c++){const d=p+(c+.5)*(u-p)/l;Zt(e("roof"),h0(d,m-.2,6.39),h0(d,1.95,6.54),.083,.071,10)}}Zt(e("painted"),h0(19.63,1.046,.59),h0(19.63,1.046,6.28),.044);for(const p of[.84,3.48,5.92])o("ironGreen",19.6,19.66,1.05,1.15,p,p+.029),Zt(s,h0(19.63,1.046,p),h0(19.63,1.046,p+.029),.05,.05,10);for(let p=0;p<30;p++){const u=-1.93+p*.031,m=2.02+.14*Math.sin(p*Math.PI/30);o("stucco",8.84,9.16,u,u+.031,1.97,m),o("painted",8.8,9.2,u,u+.031,m-.01,m+.042)}o("painted",9.15,9.39,-1.66,-1.3,1.27,1.73),o("ironGreen",9.16,9.395,-1.665,-1.295,1.73,1.86),o("ironBlack",9.395,9.4,-1.625,-1.335,1.738,1.811),o("ironGreen",9.16,9.44,-1.68,-1.28,1.856,1.89),Zt(s,h0(9.58,-1.88,1.05),h0(9.58,-1.88,3.58),.057,.034,10),Zt(s,h0(9.58,-1.88,1.05),h0(9.58,-1.88,1.37),.14,.07,10),a(9.58,-1.88,3.57,.29);for(let p=0;p<=30;p++){const u=-.905+p*.0314;o("steel",10.046,10.152,u,u+.006,.577,.581)}for(let p=0;p<3;p++)for(let u=0;u<2;u++)o("ironBlack",10.11+p*.06,10.14+p*.06,-1.26+.11*u,-1.17+.11*u,.578,.581);function i(p,u,m,l,c,d){const v=(b,M)=>F0(h0(b,M,Ba(b)+d)),f=[v(u,l),v(u,c),v(m,c),v(m,l)];e(p).quad(f[0],f[1],f[2],f[3]);const w=d<=.005?d+.001:d-.0049;for(let b=0;b<4;b++){const M=f[b],S=f[(b+1)%4];e(p).quad([M[0],M[1]-w,M[2]],[S[0],S[1]-w,S[2]],S,M)}}i("ironBlack",8.51,8.89,-.514,-.124,.003),i("pot",8.52,8.88,-.503,-.137,.005);for(let p=0;p<19;p++)i("terracotta",8.535+.018*p,8.539+.018*p,-.49,-.15,.006);i("ironBlack",8.69,8.71,-.33,-.31,.008);for(const[p,u,m,l]of[[13.35,.36,.41,.41],[28.24,.36,.308,.51],[28.6,.36,.308,.51],[29.14,.36,.19,.36]]){const c=u-l/2,d=u+l/2,v=p-m/2,f=p+m/2;if(i("ironBlack",v,f,c,d,.003),i(p<15?"coping":"ironGreen",v+.012,f-.012,c+.012,d-.012,.005),p>15){for(let w=c+.025;w<d-.018;w+=.016)i("ironBlack",v+.018,f-.018,w,w+.005,.0065);if(p<29)for(let w=v+.025;w<f-.018;w+=.022)i("ironBlack",w,w+.004,c+.018,d-.018,.0075);for(const w of[-.019,.019])i("ironBlack",p-.01,p+.01,u+w-.015,u+w+.015,.009)}else i("ironBlack",p-.013,p+.013,u-.011,u+.011,.007)}}const M2=[{s:14.25,face:.99,width:.84,sill:1.42,head:2.46},{s:17.48,face:1.13,width:1.33,sill:1.13,head:2.86},{s:22.83,face:.97,width:1.18,sill:1.13,head:2.86}];function Su(t,o){const e=new Ao;e.name="W1";const n=new Map;function r(d){return n.has(d)||n.set(d,new Ke),n.get(d)}const s=(d,v,f)=>{const[w,b]=d===wc?sl(v):k0(d,v);return[w,f,b]},a=(d,v,f,w,b,M,S)=>{if(d==="coping"){No(r(d),[s(v,w,S),s(v,b,S),s(f,b,S),s(f,w,S)],S-M);return}const[k,z]=k0((v+f)/2,(w+b)/2);M>0&&r(d).quad(s(v,w,M),s(f,w,M),s(f,b,M),s(v,b,M)),r(d).obox(k,z,Ns.ax,Ns.az,f-v,b-w,M,S)};function h(d,v,f,w=!0){const b=new l0(v.build(),f);b.name=d,b.receiveShadow=!0,b.castShadow=w,e.add(b)}const i=new Ke;for(let d=1;d<Ja.length;d++){const[v,f]=Ja[d-1],[w,b]=Ja[d],M=d===4?1.12:1.03;i.quad(s(v,-M,f),s(v,M,f),s(w,M,b),s(w,-M,b));for(const S of[-1,1]){if(S<0&&v===10.1)continue;const k=M*S,z=[s(v,k,0),s(w,k,0),s(w,k,b),s(v,k,f)];S<0&&z.reverse(),r("stucco").quad(z[0],z[1],z[2],z[3])}}const p=r("stucco");i.quad(s(10.1,-1.5,.57),s(10.1,-1.03,.57),s(11.5,-1.03,.57),s(11.5,-1.5,.57)),p.quad(s(11.5,-1.5,0),s(10.1,-1.5,0),s(10.1,-1.5,.57),s(11.5,-1.5,.57));function u(d,v,f,w){p.quad(s(d,v,0),s(d,f,0),s(d,f,w),s(d,v,w))}u(2,-1.03,1.03,.85),u(11.5,-1.12,-1.5,.57),u(11.5,1.03,1.12,.57),h("W1-paving",i,o,!1),a("stucco",6.4,10.09,1,1.1,0,.98),a("lawn",6.4,9.99,1.1,2.22,0,.938),a("painted",9.99,10.09,1.1,2.22,0,.98),a("stucco",6.4,9.12,-2.38,-1.01,0,1.05),a("stucco",9.12,10.1,-1.11,-1.01,0,1.055),a("stucco",10,10.1,-2.38,-1.11,0,1.055),a("lawn",9.12,10,-2.38,-1.11,0,1.018),a("coping",9.4,9.76,-2.06,-1.7,1.014,1.054),a("stucco",6.4,9.12,-2.38,-1.01,1.05,1.38),a("soil",6.46,9.04,-2.32,-1.09,1.38,1.391),a("stucco",8.84,9.16,-1.93,-1.01,1.38,1.98),a("stucco",9.12,9.16,-1.93,-1.11,1.017,1.38);for(const d of[-1,1]){const v=d<0?-1.08:.99,f=v+.09,w=r("painted"),b=Ba(2)+.023,M=Ba(6.4)+.023;w.quad(s(2,v,b),s(2,f,b),s(6.4,f,M),s(6.4,v,M));for(const[S,k,z]of[[2,6.4,f],[6.4,2,v]])w.quad(s(S,z,0),s(k,z,0),s(k,z,Ba(k)+.023),s(S,z,Ba(S)+.023));w.quad(s(2,v,0),s(2,f,0),s(2,f,b),s(2,v,b)),w.quad(s(6.4,f,0),s(6.4,v,0),s(6.4,v,M),s(6.4,f,M))}a("ironBlack",10.045,10.155,-.91,.045,.565,.578),a("terracotta",10.102,10.29,-1.28,-1.04,.53,.578),a("stucco",11.5,13.5,-2.11,-1.89,0,2.3),a("stucco",11.5,11.7,-3.12,-2.11,0,2.3);const m=(d,v,f,w)=>({left:k0(d,v),right:k0(d,f),base:0,top:w});Sa(r("painted"),[m(11.5,-.99,-.91,.707),m(24.95,-.99,-.91,.707),m(25.78,-.878,-.758,.8)]),Sa(r("soil"),[m(11.5,-1.9,-.94,.69),m(24.95,-1.9,-.94,.69),m(25.78,-1.9,-.82,.69),m(29.65,-1.9,-.82,.69)]),a("painted",11.49,11.6,-1.89,-.99,0,.707),a("coping",11.46,11.76,-3.15,-1.855,2.3,2.35),a("coping",11.76,13.5,-2.14,-1.855,2.3,2.35),a("coping",11.49,11.75,.96,3.31,2.49,2.535),a("coping",11.75,13.652,.96,1.29,2.49,2.535),a("coping",14.848,15.42,.96,1.29,2.49,2.535);function l(d,v,f,w){const{s:b,face:M,width:S,sill:k,head:z}=M2[d],g=b-S/2,x=b+S/2,P=d===0?1.26:1.91;d===0?so(r("stucco"),Ns,M,P,[[v,0],[f,0],[f,w],[b+Vn,w],[b+Vn,z],[x,z],[x,k],[g,k],[g,z],[b-Vn,z],[b-Vn,w],[v,w]]):so(r("stucco"),Ns,M,P,[[v,0],[f,0],[f,w],[v,w]],[[[g,k],[x,k],[x,z],[g,z]]]),a("timberDark",g,x,M+.12,M+.18,k,z),d&&a("painted",v,f,M-.05,M,0,.81)}l(0,11.52,15.42,2.49),l(1,15.42,19.72,6.26),l(2,19.72,25.65,6.26),a("stucco",11.52,11.72,1.26,3.28,0,2.49);const c=new l0(new Lo(.48,1.05,Fn.soil,20),t.soilMound);c.name="W1-Musa-bed",c.position.set(Fn.x,Fn.soil/2,Fn.z),c.receiveShadow=!0,e.add(c),zu(e,a,r,M2),e.userData.dispose=()=>{e.removeFromParent(),e.traverse(d=>{var v;d instanceof l0&&(d.geometry.dispose(),(d.name.startsWith("banana-")||d.name==="W1-sign")&&((v=d.material.map)==null||v.dispose(),d.material.dispose()))})};for(const[d,v]of n)h("W1-"+d,v,t[d]);return e}const la=.051;function Pu(t){const o=new Ao;o.name="Eva-steps",o.position.set(xs.ox,0,xs.oz),o.rotation.y=Math.atan2(-xs.az,xs.ax);const e=new Ke,n=new Ke,[r,s]=z0.across;z0.risers.forEach((i,p)=>{const u=z0.risers[p+1]??z0.end,m=.5*(p+1)/z0.risers.length,l=m-la;e.box(i,0,r,u,l,s),n.box(i,l,r,i+la,m,s),n.quad([i+la,l,r],[i+la,m,r],[u,m,r],[u,l,r]),n.quad([u,l,s],[u,m,s],[i+la,m,s],[i+la,l,s]),n.quad([u,l,r],[u,m,r],[u,m,s],[u,l,s])});function a(i,p,u){const m=(v,f)=>e.vertex([v,f,i],[0,0,u],v,f),l=m(0,0),c=m(p,0),d=m(p,.5*p/z0.end);e.tri(l,u>0?c:d,u>0?d:c)}a(-.64,z0.end,-1),a(r,z0.risers[0],1);for(const[i,p]of[[-1.05,-.64],[s,1.05]])e.quad([z0.end,0,i],[z0.end,0,p],[z0.end,.5,p],[z0.end,.5,i]);const h=Be({key:"eva-stone",surface:`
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
}`});for(const i of[new l0(e.build(),t.painted),new l0(n.build(),h)])i.name=i.material===h?"Eva-stone":"Eva-risers",i.castShadow=i.receiveShadow=!0,o.add(i);return o}const lc=ki.regions.filter(t=>t.kind==="lawn").map(t=>t.ring),Au="elena-south-lawn-west-wall",Gn=(t,o)=>r0(t,[o[0]-t[0],o[1]-t[1]]),Wr=(t,o)=>Math.hypot(o[0]-t[0],o[1]-t[1]);function En(t){return(o,e,n,r,s,a,h)=>{const[i,p]=pt(t,(e+n)/2,(r+s)/2);o.obox(i,p,t.ax,t.az,Math.abs(n-e),Math.abs(s-r),a,h)}}function ui(t,o,e,n){for(let r=1;r<o.length;r++){const s=o[r-1],a=o[r];En(Gn(s,a))(t,-.012,Wr(s,a)+.012,-e/2,e/2,0,n)}}function Pr(t,o,e,n,r=!1,s=!1,a,h){const i=e/2,p=Math.min(.02,i*.68),u=o.map(([d,v])=>new L0(d,v)),m=[],l=(d,v,f=0,w=0)=>{const b=kt(i,.06,w),M=kt(p,.001,w),S=[];a!==void 0&&(f=Math.max(f,a-n));const k=(z,g,x,P)=>S.push(t.vertex([d.x-v.y*z,g>0?g+f:0,d.y+v.x*z],[-v.y*x,P,v.x*x],z,g));k(-b,0,-1,0);for(const z of[-1,1])for(let g=0;g<=5;g++){const x=(z<0?g:5-g)*Math.PI/10;k(z*(b-M+M*Math.cos(x)),n-M+M*Math.sin(x),z*Math.cos(x),Math.sin(x))}k(b,0,1,0),m.push(S)},c=u.length;if(u.forEach((d,v)=>{const f=d.clone().sub(u[(v+c-1)%c]).normalize(),w=u[(v+1)%c].clone().sub(d).normalize();if(!r&&(v===0||v===c-1)){if(l(d,v===0?w:f,s&&v===0?b0:0),s&&v===0){const z=me(m0,d.x,d.y)[0],g=w.x*m0.ax+w.y*m0.az;l(d.clone().addScaledVector(w,(Fo-z)/g),w,b0)}return}const b=Math.atan2(f.cross(w),f.dot(w));if(Math.abs(b)<.001){l(d,w);return}const M=i+.006,S=d.clone().addScaledVector(f,-M*Math.tan(Math.abs(b)/2)),k=S.clone().addScaledVector(new L0(-f.y,f.x),Math.sign(b)*M);for(let z=0;z<=10;z++){const g=b*z/10,x=S.clone().rotateAround(k,g),P=s&&v===1?b0*me(m0,x.x,x.y)[0]/Fo:0;l(x,new L0(Math.cos(f.angle()+g),Math.sin(f.angle()+g)),P)}}),h){const d=new L0(...h),v=u[c-1],f=v.clone().sub(u[c-2]).normalize(),w=d.clone().sub(v).dot(f),b=d.clone().sub(v).addScaledVector(f,-w);for(let M=1;M<=12;M++){const S=M/12,k=Us(0,1,S);l(v.clone().addScaledVector(f,w*S).addScaledVector(b,k),f,(.2-n)*k,k)}}r&&m.push(m[0]);for(let d=1;d<m.length;d++){const v=m[d-1],f=m[d];for(let w=1;w<v.length;w++)t.tri(v[w-1],v[w],f[w]),t.tri(v[w-1],f[w],f[w-1])}if(!r){const d=[m[0].slice().reverse()];h||d.push(m[m.length-1]);for(const v of d){const f=v.map(M=>t.pos.slice(M*3,M*3+3)),w=new at().subVectors(new at(...f[1]),new at(...f[0])).cross(new at().subVectors(new at(...f[f.length-1]),new at(...f[0]))).normalize(),b=f.map(M=>t.vertex(M,[w.x,w.y,w.z],0,M[1]));for(let M=2;M<b.length;M++)t.tri(b[0],b[M-1],b[M])}}}function Iu(t){const{s:o,o:e}=Cn.lamp,n=(s,a)=>pt(vo,o+s,e+a),r=(s,a,h=16,i=[0,0])=>{const p=a.map(([m,l])=>Array.from({length:h},(c,d)=>{const v=.081+(m-2.802)*.045/.333,f=(d+.5)*2*Math.PI/h,w=h===4?Math.SQRT2:1,[b,M]=n(l*w*Math.cos(f)+i[0]*v,l*w*Math.sin(f)+i[1]*v);return[b,m,M]})),u=(m,l)=>s.horizontal(p[m].map(([c,,d])=>[c,d]),a[m][0],l);u(0,!1);for(let m=1;m<p.length;m++)for(let l=0;l<h;l++){const c=(l+1)%h;s.quad(p[m-1][l],p[m][l],p[m][c],p[m-1][c])}u(p.length-1,!0)};r(t.ironG,[[.09,.081],[.149,.081],[.158,.074],[.165,.069],[.234,.064],[.25,.072],[.267,.072],[.282,.054],[.421,.047],[.435,.053],[.457,.053],[.473,.037],[2.58,.033],[2.59,.039],[2.61,.039],[2.618,.032],[2.67,.034],[2.69,.055],[2.715,.058],[2.727,.047],[2.741,.05],[2.768,.086]]),r(t.ironB,[[2.765,.072],[2.777,.098],[2.796,.098],[2.803,.089]],4),r(t.glass,[[2.802,.081],[3.135,.126]],4);for(const s of[-1,1])for(const a of[-1,1])r(t.ironB,[[2.797,.008],[3.14,.009]],4,[s,a]);r(t.ironB,[[3.134,.144],[3.147,.15],[3.159,.15],[3.17,.136],[3.183,.117],[3.26,.035],[3.272,.027]],4),r(t.ironB,[[3.269,.025],[3.286,.025],[3.293,.013],[3.305,.021],[3.323,.016],[3.345,.003]],12)}function _u(t,o,e,n,r){const s=new Ke;for(const Et of lc)s.horizontal(Et,.098);const a=new l0(s.build(),o.lawn);a.name="elena-junction-lawns",a.receiveShadow=!0,e.add(a);const h=new Ke;for(const Et of ki.borders){const ae=Et.id==="cervantes-elena-lawn-1-curb",ve=ae?[lc[0][3],...Et.points]:Et.points;Pr(h,ve,.106,.145,!1,ae)}const i=ki.regions.find(Et=>Et.id==="cervantes-lawn-door-path");t.terra.horizontal(i.ring,.006);for(const Et of Ma.planters){if(Et.id!=="elena-south-east-bed-house"){Pr(h,Et.ring,Et.wall,Et.height,!0);continue}const ae=Gn(wa.pts[0],wa.pts[1]),ve=-(wa.hw+.06),ee=pt(ae,9.9,ve),Ut=[pt(ae,Et.s[1],ve),Et.ring[2],Et.ring[3],Et.ring[0],pt(ae,9.2,Et.o[0])];Pr(h,Ut,Et.wall,Et.height,!1,!1,void 0,ee)}const p=r0(U0.origin,U0.along),u=U0.steps[0],[m,l]=me(m0,...pt(p,u.width/2+.07,u.back)),c=.235,d=(U0.bed.height-c)*Fo/b0;Pr(h,[[5.02,.85],[d,.85],[m,.85],[m,l]].map(([Et,ae])=>pt(m0,Et,ae)),.14,c,!1,!0,U0.bed.height);const f=new l0(h.build(),o.lawnLime);f.name="elena-lawn-lime",f.receiveShadow=f.castShadow=!0,e.add(f);const w=(Et,ae,ve,ee,Ut)=>{const Pe=En(Et),ie=ae-ve/2,Kt=ae+ve/2,Ae=Math.sign(Ut);for(let je=0;je<10;je++){const Xe=ie+ve*je/10;Pe(t.timberDark,Xe,Xe+ve/10-.004,Ut,Ut+Ae*.033,.07,ee)}for(const je of[ie-.09,Kt])Pe(t.painted,je,je+.09,Ut,Ut+Ae*.085,0,ee+.12);Pe(t.painted,ie-.1,Kt+.1,Ut,Ut+Ae*.12,ee,ee+.12),Pe(t.terra,ie-.04,Kt+.04,Ut,Ut+Ae*.2,0,.1),Pe(t.ironB,Kt-.17,Kt-.08,Ut+Ae*.03,Ut+Ae*.094,1,1.046)};for(const Et of Vr.walls.filter(ae=>ae.id.startsWith("elena-south-")))for(let ae=1;ae<Et.points.length;ae++){const ve=Et.points[ae-1],ee=Et.points[ae],Ut=Gn(ve,ee),Pe=Wr(ve,ee),ie=Et.thickness/2,Kt=En(Ut),Ae=Et.id==="elena-south-mouth-patio-wall"&&ae===1,je=Ae?.765:0,Xe=Ae?.142:0;if(Ae&&Kt(t.painted,0,Pe,-ie,ie,0,Xe),Kt(t.painted,je,Pe,-ie,ie,Xe,Et.height),Kt(t.painted,je-.025,Pe+.025,-ie-.03,ie+.03,Et.height,Et.height+.065),Ae){const Qt=ie+.03;t.painted.horizontal([pt(Ut,je-.025,-Qt),pt(Ut,Pe+.025,-Qt),pt(Ut,Pe+.025,Qt),pt(Ut,je-.025,Qt)],Et.height,!1)}for(const Qt of Et.doors){const[Ot]=me(Ut,Qt.at[0],Qt.at[1]);Ot>0&&Ot<Pe&&w(Ut,Ot,Qt.width,Qt.height,-ie)}for(const Qt of Cn.climbers.filter(Ot=>Ot.wall===Et.id&&Ot.segment===ae-1)){const Ot=Qt.side==="west"?1:-1;r.push({p:pt(Ut,Qt.from,Ot*ie),q:pt(Ut,Qt.to,Ot*ie),n:[Ot*Ut.cx,Ot*Ut.cz],top:Qt.height+.24,base:Qt.height*.46})}if(Et.id===Au&&ae===1){const Qt=Cn.sign;[...Qt.plaques].reverse().forEach((Ot,et)=>{const[zt,ut]=pt(Ut,Qt.from+Qt.plaqueWidth/2+et*(Qt.plaqueWidth+Qt.gap),-ie);n.push({x:zt,z:ut,y:Qt.y,nx:-Ut.cx,nz:-Ut.cz,text:Ot,w:Qt.plaqueWidth,h:Qt.plaqueHeight,darkTiles:!0})})}}for(const Et of Cn.facade){const ae=En(Gn(Et.face[0],Et.face[1]));for(const ve of Et.boxes)ae(t.painted,ve.along[0],ve.along[1],-ve.out[1],-ve.out[0],ve.y[0],ve.y[1])}const b=Ma.planters.find(Et=>Et.id==="elena-south-east-bed-mouth");t.coir.horizontal(b.ring,.108),Iu(t);const{wall:M,pergola:S,steps:k}=Js,[z,g]=M.points,x=Gn(z,g);ui(t.painted,M.points,M.thickness,M.height),ui(t.painted,M.points,M.thickness+.05,.14),w(x,M.door.along,M.door.width,M.door.height,M.thickness/2);const[P,A]=S.points,E=Gn(P,A),j=Wr(P,A),I=En(E),_=S.depth/2,G=S.width/2;for(const Et of[0,j])I(t.ironG,Et-G/2,Et+G/2,-.05,.05,0,S.height),I(t.ironG,Et-G,Et+G,-.08,.08,0,.18),I(t.painted,Et-G,Et+G,-_,_,S.height-.1,S.height+.04);const T=new dn;T.moveTo(-.1,0),T.quadraticCurveTo(j/2,.36,j+.1,0),T.lineTo(j+.1,.13),T.quadraticCurveTo(j/2,.49,-.1,.13),T.closePath();const R=new jn(T,{depth:.094,bevelEnabled:!1,curveSegments:24});R.rotateY(-Math.atan2(E.az,E.ax));for(const Et of[-_,0,_-.094]){const ae=new l0(R,o.painted),[ve,ee]=pt(E,0,Et);ae.position.set(ve,S.height,ee),ae.castShadow=ae.receiveShadow=!0,e.add(ae)}for(let Et=0;Et<=12;Et++){const ae=Et/12,ve=S.height+.105+.18*(1-(2*ae-1)**2);I(t.timberDark,ae*j-.022,ae*j+.022,-_-.06,_+.06,ve,ve+.05)}const q=Va.planter,W=Ci;ui(t.painted,[...W,W[0]],q.wall,q.height),t.coir.horizontal(W,q.height-.025);const C=En(tr);C(t.painted,0,k.risers[0],-.41,.41,-.04,.005),k.risers.forEach((Et,ae)=>{const ve=k.risers[ae+1]??k.end,ee=hn*(ae+1)/k.count;C(t.painted,Et,ve,-.41,.41,0,ee),C(t.terra,Et+.065,ve,-.39,.39,ee,ee+.004)});const N=En(xs),V=nn.gatewayAlong,B=nn.opening/2,F=.51+nn.height;for(const Et of[-1,1]){N(t.painted,V-.15,V+.15,Et*B,Et*(B+nn.pierWidth),0,F);for(let ae=0;ae<=9;ae++){const ve=V-.95+ae*.09;N(t.ironG,ve-.01,ve+.01,Et*.816,Et*.842,.54,F-.08)}for(const ae of[.54,.73,1.52,F-.3,F-.1])N(t.ironG,V-.97,V-.12,Et*.807,Et*.85,ae,ae+.03)}N(t.painted,V-.15,V+.15,-B-nn.pierWidth,B+nn.pierWidth,F,F+nn.headHeight),N(t.painted,V-.2,V+.2,-B-.33,B+.33,F+nn.headHeight,F+nn.headHeight+.07);const H=Va.gateway,[K,dt]=H.points,vt=Gn(K,dt),Dt=En(vt),Tt=Gn(Va.lane.from,Va.lane.to),Ct=-me(Tt,...K)[1]/(vt.ax*Tt.cx+vt.az*Tt.cz),[jt,Ht]=H.opening.map(Et=>Ct+Et),fe=H.pier;Dt(t.painted,0,jt,-.125,.125,0,H.height),Dt(t.painted,Ht,Wr(K,dt),-.125,.125,0,H.height);for(const Et of[jt-fe.width,Ht])Dt(t.painted,Et,Et+fe.width,-.37/2,fe.depth/2,0,fe.height);Dt(t.painted,jt,Ht,-.125,.125,H.height,fe.height),Dt(t.painted,jt-.46,Ht+.46,-.23,.23,fe.height,fe.height+.1);for(let Et=0;Et<14;Et++)Dt(t.ironB,Ht-.042,Ht,.11+Et*.106,.126+Et*.106,.05,1.95);for(const Et of[.05,.88,1.92])Dt(t.ironB,Ht-.046,Ht,.11,1.51,Et,Et+.04)}const Ci=[...Va.planter.ring,...Js.cap.ring.slice(1,-1).reverse()];function Gu(t){const o=i0+.3,e=i0+H1+.12,n=za/2+.04;for(const{side:r,bays:s}of c1){const a=(h,i,p,u,m,l,c)=>{const[d,v]=pt(be,(i+p)/2,r*(u+m)/2);h.obox(d,v,be.ax,be.az,p-i,m-u,l,c),l>0&&h.horizontal(G0(be,i,p,r*u,r*m),l,!1)};for(const h of s)a(t.stucco,h-n-.005,h+n+.005,o-.005,e+.005,wn-.005,5.8),a(t.stucco,h-n-.005,h+n+.005,e-.06,e+.005,0,wn);a(t.stucco,.003,1.02,o-.005,i0+1.005,wn-.005,5.76),a(t.painted,-.32,.035,i0-.115,o+.018,0,.74),a(t.painted,-.33,.048,i0-.126,o+.028,.74,.776)}}const k2=["reference/photos/02-pool-from-upper-floor-2020-12.png"],mi=["IMG_2193.jpg","IMG_2194.jpg","IMG_2195.jpg"],Eu=[{id:"middle-pool-south-west-fronts",from:[-124.08,106.29],to:[-112.53,99.32],openings:[{u:2.55,width:1.8,y:.06,top:2.3,kind:"shutters"},{u:2.58,width:.9,y:3.95,top:5.35,kind:"shutters"},{u:6.88,width:1.88,y:.06,top:2.33,kind:"door",hood:!0},{u:6.95,width:.94,y:3.85,top:5.25,kind:"window"},{u:10.4,width:.92,y:.06,top:2.25,kind:"shutters"},{u:12.25,width:.92,y:.06,top:2.25,kind:"shutters"},{u:10.7,width:.95,y:3.02,top:5.2,kind:"shutters"},{u:12.05,width:.95,y:3.02,top:5.2,kind:"shutters"}],lamps:[[5.4,1.85],[8.35,1.85]],bay:{from:1.2,to:4.05,top:3.9},balcony:{from:8.85,to:13.4,floor:3,depth:1.38},confidence:"photographed",evidence:k2},{id:"middle-pool-south-east-front",from:[-112.53,99.32],to:[-105.42,95.06],openings:[{u:2.7,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:2.2,width:1,y:3.8,top:5.15,kind:"shutters"},{u:6.2,width:1.15,y:.06,top:2.3,kind:"shutters"},{u:6.2,width:1,y:3.8,top:5.15,kind:"shutters"}],lamps:[],confidence:"estimated",evidence:k2},{id:"middle-pool-east-front-gate-bay",from:[-113.25,84.44],to:[-112.56,85.77],openings:[{u:.72,width:.95,y:.06,top:2.2,kind:"door"}],lamps:[],confidence:"estimated",evidence:mi},{id:"middle-pool-east-front-first-bay",from:[-112.91,86],to:[-111.69,87.91],openings:[{u:1.13,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.13,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.14,1.85],[2.13,1.85]],confidence:"estimated",evidence:mi},{id:"middle-pool-east-front-second-bay",from:[-111.1,89.06],to:[-109.83,91.09],openings:[{u:1.2,width:1.6,y:.06,top:2.35,kind:"shutters"},{u:1.2,width:1,y:3.2,top:5.1,kind:"shutters",rail:!0}],lamps:[[.16,1.85],[2.24,1.85]],confidence:"inferred",evidence:mi}],Tu=[[-116.64,101.87],[-117.36,100.62],[-113.19,98.2],[-112.53,99.32]];function ju(t,o){const e=(n,[r,s])=>{const a=n.to[0]-n.from[0],h=n.to[1]-n.from[1],i=Math.hypot(a,h),p=((r-n.from[0])*a+(s-n.from[1])*h)/i;return p>-.05&&p<i+.05&&Math.abs((r-n.from[0])*h-(s-n.from[1])*a)/i<.12};return Eu.find(n=>e(n,t)&&e(n,o))}function qu(t,o,e,n){const r=Math.hypot(e.to[0]-e.from[0],e.to[1]-e.from[1]),s=[(e.to[0]-e.from[0])/r,(e.to[1]-e.from[1])/r],a=s[0]*o.d[0]+s[1]*o.d[1]>0,h=(e.from[0]-o.p[0])*o.d[0]+(e.from[1]-o.p[1])*o.d[1],i=f=>h+(a?f:-f),p=(f,w,b)=>[o.p[0]+o.d[0]*f+o.n[0]*w,b,o.p[1]+o.d[1]*f+o.n[1]*w],u=(f,w,b,M,S,k,z)=>{const[g,,x]=p((w+b)/2,(M+S)/2,0);f.obox(g,x,o.d[0],o.d[1],Math.abs(b-w),Math.abs(S-M),k,z)},m=(f,w,b,M=[])=>{const S=f.vertexCount,k=[w,...M].flat(),z=[o.n[0],0,o.n[1]];for(const[x,P]of k)f.vertex(p(x,b,P),z,x,P);const g=x=>x.map(([P,A])=>new L0(P,A));for(const[x,P,A]of Kn.triangulateShape(g(w),M.map(g))){const[E,j,I]=[k[x],k[P],k[A]];(j[0]-E[0])*(I[1]-E[1])-(j[1]-E[1])*(I[0]-E[0])>0?f.tri(S+x,S+A,S+P):f.tri(S+x,S+P,S+A)}},l=f=>Math.min(.24,f*.16),c=(f,w=0)=>{const b=i(f.u),M=f.width/2+w,S=l(f.width),k=[[b-M,f.y],[b+M,f.y]];for(let z=0;z<=14;z++){const g=1-z/7;k.push([b+g*M,f.top+w-S*g*g])}return k},d=f=>i(f)>=0&&i(f)<o.len,v=e.openings.filter(f=>i(f.u)-f.width/2>0&&i(f.u)+f.width/2<o.len);m(t.stucco,[[0,-.02],[o.len,-.02],[o.len,o.H],[0,o.H]],0,v.map(f=>c(f)));for(const f of v){const w=c(f),b=i(f.u),M=f.width/2,S=l(f.width);w.forEach(([g,x],P)=>{const[A,E]=w[(P+1)%w.length],j=[p(g,0,x),p(A,0,E),p(A,-.17,E),p(g,-.17,x)];t.painted.quad(j[0],j[1],j[2],j[3]),t.painted.quad(j[3],j[2],j[1],j[0])}),m(f.kind==="window"?t.glass:t.timberDark,w,-.17+.01);const k=g=>f.top-S*((g-b)/M)**2,z=-.17+.02;if(f.kind==="window"){u(t.timberDark,b-.03,b+.03,z,z+.03,f.y,f.top-.01);for(const g of[.28,.54,.8])u(t.timberDark,b-M,b+M,z,z+.025,f.y+(f.top-f.y)*g,f.y+(f.top-f.y)*g+.03);for(const g of[-1,1])u(t.timberDark,b+g*(M+.02)-.02,b+g*(M+.02)+.02,0,.42,f.y+.02,f.top-S),u(t.timberDark,b+g*(M-.03)-.03,b+g*(M-.03)+.03,z,z+.04,f.y,f.top-S);u(t.timberDark,b-M-.05,b+M+.05,0,.09,f.y-.06,f.y)}else{const g=f.width>1.4?4:2,x=f.width/g;for(let P=0;P<g;P++){const A=b-M+P*x+.012,E=A+x-.024,j=Math.min(k(A),k(E))-.03;for(const[I,_]of[[A,A+.055],[E-.055,E]])u(t.timber,I,_,z,z+.04,f.y+.02,j);for(const I of[f.y+.02,f.y+(j-f.y)*.46,j-.08])u(t.timber,A,E,z,z+.038,I,I+.08);if(f.kind==="door")for(const[I,_]of[[.12,.44],[.55,.94]])u(t.timber,A+.1,E-.1,z,z+.03,f.y+(j-f.y)*I,f.y+(j-f.y)*_);else for(let I=f.y+.13;I<j-.09;I+=.058)u(t.timber,A+.05,E-.05,z+.004,z+.03,I,I+.036)}f.y<.3&&u(t.timberDark,b+.03,b+.06,z+.04,z+.08,1.02,1.12),f.y<.3?u(t.terra,b-M,b+M,-.17,.02,0,f.y+.005):u(t.painted,b-M-.08,b+M+.08,0,.09,f.y-.07,f.y)}if(f.hood){const x=M+.3,P=Array.from({length:17},(A,E)=>{const j=2*E/16-1;return[b+j*x,f.top+.36-S*1.1*j*j]});for(let A=0;A<16;A++)for(const[E,j,I]of[[.06,-.12,-.02],[.11,-.02,.05]]){const[_,G]=P[A],[T,R]=P[A+1],q=W=>{t.painted.quad(W[0],W[1],W[2],W[3]),t.painted.quad(W[3],W[2],W[1],W[0])};q([p(_,E,G+j),p(T,E,R+j),p(T,E,R+I),p(_,E,G+I)]),q([p(_,0,G+I),p(T,0,R+I),p(T,E,R+I),p(_,E,G+I)]),q([p(_,0,G+j),p(T,0,R+j),p(T,E,R+j),p(_,E,G+j)])}}if(f.rail){const g=f.y,x=M+.12;u(t.painted,b-x,b+x,0,.24,g-.09,g),u(t.ironB,b-x,b+x,.2,.23,g+.93,g+.96);for(let P=b-x;P<=b+x+.01;P+=.115)u(t.ironB,P-.007,P+.007,.208,.222,g,g+.93);for(const P of[-1,1])u(t.ironB,b+P*x-.01,b+P*x+.01,0,.23,g+.93,g+.96)}}if(e.bay&&d((e.bay.from+e.bay.to)/2)){const{from:f,to:w,top:b}=e.bay,[M,S]=[i(f),i(w)].sort((x,P)=>x-P),k=e.openings.find(x=>x.y<.3&&x.u>f&&x.u<w),z=[[M,0],[M,b],[S,b],[S,0]],g=c(k,.02).slice(2);m(t.stucco,[...z,[i(k.u)+k.width/2+.02,0],...g,[i(k.u)-k.width/2-.02,0]],.09);for(const x of[M,S])for(const P of[!1,!0]){const A=[p(x,0,0),p(x,.09,0),p(x,.09,b),p(x,0,b)];P&&A.reverse(),t.stucco.quad(A[0],A[1],A[2],A[3])}for(const[x,P,A]of[[.13,-.62,-.56],[.16,-.3,-.2],[.22,-.09,0]])u(t.painted,M-x+.09,S+x-.09,0,x,b+P,b+A)}if(e.balcony&&d((e.balcony.from+e.balcony.to)/2)){const{from:f,to:w,floor:b,depth:M}=e.balcony,[S,k]=[i(f),i(w)].sort((G,T)=>G-T);u(t.timberDark,S,k,0,M,b-.1,b),u(t.painted,S-.04,k+.04,0,M+.05,b-.2,b-.1);const z=o.H-.42;for(const G of[S+.07,k-.07]){u(t.timberDark,G-.055,G+.055,M-.13,M-.02,b,z),Zt(t.timberDark,new at(...p(G,.01,b-.95)),new at(...p(G,M*.62,b-.2)),.05),u(t.timberDark,G-.03,G+.03,0,M-.1,b+.88,b+.94);for(let T=.1;T<M-.15;T+=.125)u(t.timberDark,G-.016,G+.016,T,T+.032,b,b+.88)}u(t.timberDark,S,k,M-.11,M-.04,b+.88,b+.94);for(let G=S+.17;G<k-.12;G+=.125)u(t.timberDark,G-.016,G+.016,M-.09,M-.058,b,b+.88);u(t.timberDark,S,k,M-.14,M,z,z+.14);const g=M+.3,x=z+.16,P=o.H+.02,A=Math.hypot(g,P-x),E=k-S+.3,j=[p(S-.15,g,x),p(k+.15,g,x)],I=[p(k+.15,0,P),p(S-.15,0,P)];t.roof.quadUV(j[1],j[0],I[1],I[0],[E,0],[0,0],[0,A],[E,A]),t.roof.quadUV(j[0],j[1],I[0],I[1],[0,0],[E,0],[E,A],[0,A]);const _=G=>[G[0],G[1]-.05,G[2]];t.soffit.quad(_(j[0]),_(j[1]),_(I[0]),_(I[1])),t.soffit.quad(_(I[1]),_(I[0]),_(j[1]),_(j[0])),u(t.eaveClay,S-.15,k+.15,g-.05,g+.03,x-.07,x+.05)}for(const[f,w]of e.lamps){if(!d(f))continue;const b=i(f);u(t.painted,b-.07,b+.07,0,.03,w-.02,w+.34),u(t.lantern,b-.055,b+.055,.04,.15,w+.03,w+.27);for(const k of[-1,1])for(const z of[.035,.145])u(t.painted,b+k*.06-.01,b+k*.06+.01,z,z+.018,w,w+.3);u(t.painted,b-.085,b+.085,.02,.18,w+.29,w+.33),u(t.painted,b-.075,b+.075,.025,.17,w-.02,w+.02);const[M,,S]=p(b,.1,0);n.push({x:M,y:w+.15,z:S,hanging:!1})}}function Du(t,o,e,n){const r=Math.min(1,o),s=new H0,a=new at,h=new Br,i=new Gs,p=new at,u=new ue;function m(q,W,C,N,V,B){const F=B();for(let H=0;H<5;H++){const K=H%2?-1:1,dt=C+(H<2?.38:H<4?.02:-.46),vt=W+K*(H<2?1.25:H<4?.59:.13);h.set(dt,vt,K*y(B,.12,.56),"YXZ");const Dt=N*y(B,.82,1.12)*(H===4?.78:1);s.compose(q,i.setFromEuler(h),a.set(1.16*Dt,Dt,Dt)),u.setRGB(.044+F*.048,.116+F*.056,.027+F*.01),t.add(s,u.multiplyScalar(V*(.74+.13*H)*y(B,.84,1.14)))}}const l=Xt(2459);for(const q of e.slice(-6,-4)){const W=q.getAttribute("position");for(let C=0;C<240*r;C++){p.fromBufferAttribute(W,Math.floor(l()*W.count));const[N,V]=me(be,p.x,p.z),B=p.y-Oe;if(N>8.43||B<.62||Math.abs(V)<.57||Math.abs(V)>1.48)continue;const F=Ce.smoothstep(B,.73,1.26),H=Math.atan2(p.x-be.ox-be.ax*8.25-be.cx*Math.sign(V),p.z-be.oz-be.az*8.25-be.cz*Math.sign(V));m(p,H,1.45-.77*F,y(l,.058,.093),.46+.84*F,l)}}const{from:c,to:d}=lo.lane,v=r0(c,[d[0]-c[0],d[1]-c[1]]),f=Xt(2974),w=Math.atan2(-v.cx,-v.cz);for(let q=0;q<13;q++){const W=18.65+.1*q,C=Math.max(1.04,1.32-.341*(W-18.55)),[N,V]=pt(v,W,C);for(let B=0;B<9*r;B++){const F=.29+.345*((B*.618+f()*.23)%1),H=y(f,.105,.177)*(F>.56?.67:1),[K,dt]=pt(v,W+y(f,-.065,.065),C-H);n(N,Math.min(.32,F-.024),V,K,F,dt,.004,.0015);const vt=w+y(f,-.54,.54);m(p.set(K,F,dt),vt,1.88-1.78*F,y(f,.061,.087),.22+1.52*F,f),m(p.lerp(new at(N,Math.min(.32,F-.024),V),.25),vt+.68,1.34,.074,.23+.88*F,f)}}const b=Xt(297419),[M,S]=pt(v,19.85,1.04),k=Math.atan2(v.ax,v.az),z=new at(M,.265,S);for(let q=0;q<Math.ceil(32*Math.sqrt(r));q++){const W=(q*.618+b()*.14)%1,C=.255+.338*W,N=y(b,.89,1.005),V=y(b,19.936,19.98)-.045*W*W,[B,F]=pt(v,V,N);n(M,z.y,S,B,C,F,.005,.0017),m(p.set(B,C,F),k,1.46-.81*W,y(b,.071,.087),.67+.67*W,b),m(p.lerp(z,.32),w,1.26,.079,.53+.41*W,b)}const g=lo.walls.find(q=>q.id==="elena-north-patio-east"),x=g.doors[0],P=r0([Te.ox,Te.oz],[v.ax,v.az]),A=me(P,x.at[0],x.at[1])[0],E=(q,W,C)=>{const[N,V]=pt(P,A+q,-W);return new at(N,g.height+C,V)},j=(q,W,C)=>n(q.x,q.y,q.z,W.x,W.y,W.z,C,.65*C),I=Xt(297418),_=Xt(297436),G=[E(-.68,1.18,.43),E(-.21,1.13,.5),E(.27,1.17,.433),E(.65,1.15,.435),E(1.14,1.13,.245),E(1.58,1.14,.35),E(1.97,1.15,.23),E(2.41,1.13,.37)];j(E(1.27,1.17,-.19),G[4],.034);for(let q=1;q<G.length;q++){j(G[q-1],G[q],.022);for(let W=0;W<7;W++){const C=G[q-1].clone().lerp(G[q],(W+I())/7),N=q<=4,V=C.clone().addScaledVector(new at(v.ax,0,v.az),y(I,-.12,.12));V.y+=y(I,.035,.18);const B=V.clone().addScaledVector(new at(v.cx,0,v.cz),y(I,.08,.245));B.y=Math.max(g.height+(N?.435:.19),V.y+y(I,-.27,.18)),j(C,V,.009),j(V,B,.006);for(let F=0;F<Math.ceil(7*Math.sqrt(r));F++){p.copy(V).lerp(B,_());const H=Ce.smoothstep(p.y-g.height,.24,.69);m(p,w+Math.PI+y(_,-1.54,1.54),y(_,.78,1.99),y(_,.085,.118),.72+.9*H,_)}}}const T=Xt(297419),R=[E(-1.7,1.04,.391),E(-1.13,1.01,.46),E(-.73,1.04,.405),E(-.22,1.06,.42),E(.29,1.015,.401),E(.796,1.02,.39),E(.87,.98,.16),E(1.18,.96,.111),E(1.51,1.035,.189),E(1.94,.955,.12),E(2.22,.96,.192),E(2.53,1.028,.117)];j(G[4],R[7],.029);for(let q=1;q<R.length;q++){const W=R[q-1],C=R[q];j(W,C,.015);for(let N=0;N<7;N++){const V=W.clone().lerp(C,(N+.5)/7),[B]=me(P,V.x,V.z),F=B<A+.795,H=F?.38:.123,K=E(B-A+y(T,-.039,.039),y(T,.912,1.22),H+y(T,0,F?.125:.207));j(V,K,.007);for(let dt=0;dt<Math.ceil(5*Math.sqrt(r));dt++){p.copy(V).lerp(K,(dt+1)/5);const vt=Math.min(.093,(p.y-g.height-(F?.3:.055))*.8);m(p,w+Math.PI+y(T,-1.25,1.25),y(T,.61,2.21),vt,y(T,.75,1.4),T)}}}}function Wu(t){const o=t.place,{trunk:e}=t,n=Math.sqrt(t.density),[r,s,a]=t.deckRow,h=[[r,a-.29],[r,a+.29],[s,a+.29],[s,a-.29]];i(Cu(h,2),.09,.82,Xt(31671),0,!0);function i(p,u,m,l,c,d=!1){const v=Fu(p,.17),f=v.length,w=9,b=.13,M=F=>{if(F>w-4){const K=(F-w+4)*Math.PI/6;return[m-b+Math.sin(K)*b,(1-Math.cos(K))*b]}const H=F/(w-3);return[u+(m-b-u)*H,.13*(1-Ce.smoothstep(H,0,.45))]},S=(F,H)=>{const[K,dt]=M(F),[vt,Dt]=v[H%f],[Tt,Ct]=Rr(v,H%f),jt=.024*Math.sin(vt*4.1+K*3.4)+.02*Math.sin(Dt*6.3-K*5)+.012*Math.sin((vt+Dt)*13+K*9);return new at(vt-Tt*(dt+jt),K+(F?jt*.8:0),Dt-Ct*(dt+jt))},k=[],z=(F,H,K)=>k.push(...F.toArray(),...H.toArray(),...K.toArray()),g=Lr(v)>0;for(let F=0;F<w-1;F++)for(let H=0;H<f;H++){const[K,dt,vt,Dt]=[S(F,H),S(F,H+1),S(F+1,H+1),S(F+1,H)];g?(z(K,vt,dt),z(K,Dt,vt)):(z(K,dt,vt),z(K,vt,Dt))}const x=v.map((F,H)=>S(w-1,H));for(const[F,H,K]of Kn.triangulateShape(x.map(dt=>new L0(dt.x,dt.z)),[]))(x[H].z-x[F].z)*(x[K].x-x[F].x)-(x[H].x-x[F].x)*(x[K].z-x[F].z)>0?z(x[F],x[H],x[K]):z(x[F],x[K],x[H]);const P=new uo;P.setAttribute("position",new P0(k,3)),P.computeVertexNormals();const A=P.clone(),E=A.getAttribute("position"),j=A.getAttribute("normal");for(let F=0;F<E.count;F++)E.setXYZ(F,E.getX(F)-j.getX(F)*.03,E.getY(F)-j.getY(F)*.03,E.getZ(F)-j.getZ(F)*.03);t.cores.push(A);const I=new ks,_=new at,G=new at,T=new at,R=new at,q=new at,W=new at,C=new H0,N=new ue;for(let F=0;F<k.length;F+=9){I.a.fromArray(k,F),I.b.fromArray(k,F+3),I.c.fromArray(k,F+6),I.getNormal(_);const H=Math.floor(I.getArea()*(d?180:720)*n+l());for(let K=0;K<H;K++){G.lerpVectors(I.a,I.b,l()).lerp(I.c,1-Math.sqrt(l())),T.set(0,1,0),Math.abs(_.y)>.9&&T.set(1,0,0),T.cross(_).normalize().applyAxisAngle(_,l()*Math.PI);const dt=Ce.smoothstep(G.y,u+.15,m),vt=l()<.1+.3*dt*(.4+_.y);N.setRGB(y(l,.045,.085),y(l,.13,.215),y(l,.03,.055)).multiplyScalar((.42+.42*dt+.12*c)*(.75+.5*Lu(G))),vt&&N.multiply(new ue(1.75,1.4,.95));for(const Dt of[-1,1]){R.copy(T).multiplyScalar(Dt).addScaledVector(_,y(l,.18,.75)),R.y+=y(l,-.45,.2)*(1-Math.abs(_.y)),R.normalize(),q.crossVectors(R,_).normalize().applyAxisAngle(R,y(l,-.6,.6)),C.makeBasis(q,R,W.crossVectors(q,R));const Tt=y(l,.045,.074)+y(l,.008,.032)*c;C.scale(W.set(Tt*1.15,Tt,Tt)).setPosition(G),t.hedge.add(C,N.clone().multiplyScalar(y(l,.8,1.2)))}}}for(let F=0;F<Math.abs(Lr(v))*26*n;F++){const H=Math.floor(l()*f),K=S(w-1,H),[dt,vt]=Rr(v,H),Dt=y(l,-.05,.5),Tt=y(l,.03,.11);for(let Ct=0;Ct<5;Ct++)o(t.hedge,K.x-dt*Dt,K.y+Tt*Ct/5,K.z-vt*Dt,y(l,-.9,.9),Ct*2.4+F,y(l,-.7,.7),y(l,.035,.06),new ue(.1,.2,.05).multiplyScalar(y(l,.6,1.1)))}const V=Ru(v,-.22);for(let F=0;F<f;F+=2){const[H,K]=V[F],[dt,vt]=v[(F+1)%f];e(H+y(l,-.04,.04),u-.12,K+y(l,-.04,.04),(H+dt)/2,u+y(l,.1,.24),(K+vt)/2,y(l,.008,.017),.005)}if(d)return;const B=Math.round(Lr(v)*(g?1:-1)*1.6);for(let F=0;F<B;F++){const H=Math.floor(l()*f),K=l()<.6,dt=S(K?w-1:w-4,H),[vt,Dt]=Rr(v,H),Tt=K?y(l,0,.35):-.03;for(let Ct=0;Ct<2;Ct++)o(t.flower,dt.x-vt*Tt,dt.y+(K?.035:0),dt.z-Dt*Tt,y(l,-.5,.5)+(K?-1.2:0),Math.atan2(vt,Dt),l()*6,y(l,.045,.062),new ue(.68,.018,.022))}}}const Lu=({x:t,y:o,z:e})=>.5+.25*Math.sin(t*6.1+o*5.3)+.25*Math.sin(e*7.7-o*6.9+t*2),Lr=t=>t.reduce((o,[e,n],r)=>{const[s,a]=t[(r+1)%t.length];return o+e*a-s*n},0)/2;function Rr(t,o){const[e,n]=t[(o+t.length-1)%t.length],[r,s]=t[(o+1)%t.length],a=Math.hypot(r-e,s-n)||1,h=Lr(t)>0?1:-1;return[(s-n)/a*h,-(r-e)/a*h]}const Ru=(t,o)=>t.map(([e,n],r)=>{const[s,a]=Rr(t,r);return[e+s*o,n+a*o]});function Cu(t,o){for(let e=0;e<o;e++)t=t.flatMap(([n,r],s)=>{const[a,h]=t[(s+1)%t.length],i=Math.min(.25,.14/Math.hypot(a-n,h-r));return[[n+(a-n)*i,r+(h-r)*i],[a+(n-a)*i,h+(r-h)*i]]});return t}function Fu(t,o){const e=t.map(([i,p],u)=>{const[m,l]=t[(u+1)%t.length];return Math.hypot(m-i,l-p)}),n=e.reduce((i,p)=>i+p,0),r=Math.round(n/o),s=[];let a=0,h=0;for(let i=0;i<r;i++){const p=i*n/r;for(;h+e[a]<p;)h+=e[a++];const u=(p-h)/e[a],[m,l]=t[a],[c,d]=t[(a+1)%t.length];s.push([m+(c-m)*u,l+(d-l)*u])}return s}const Nu=[[[-5.32,2.98],[-5.53,3.49],[-5.69,4.12],[-5.82,4.94],[-5.79,5.88],[-5.54,9.48]],[[-5.46,10.8],[-5.34,12.17],[-5.15,14.3]]].map(t=>t.map(([o,e])=>pt(Te,o,e))),Fh=JSON.parse(`[{"id":"o1","kind":"pool_steps","x":-179.26,"z":17.59,"evidence":"photo:reference/03-07 (north pool, sent in chat)"},{"id":"o2","kind":"pool_ladder","x":-177.88,"z":22.53,"evidence":"photo:IMG_2205.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring (data/pool_ring_corrections.json): its rails' deck anchors cast through the solved IMG_2205 camera to (-178.11, 23.3) and (-177.61, 23.28), and it descends over the south-west tongue's north edge into the west lobe; it stood on the old rounded nose."},{"id":"o3","kind":"pool_ladder","x":-172.62,"z":16.88,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","note":"Moved 2026-11-15 with the corrected water ring: the east ladder descends into the ladder pocket north of the deck tongue (deck anchors cast through the solved IMG_2205 camera to (-172.45, 17.46) and (-172.0, 17.43)); no ladder stands at the tongue's tip, where it was."},{"id":"o4","kind":"pump_box","x":-171.28,"z":19.6,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","turn":40.1,"note":"Moved 2026-11-15 and refitted after review: the box (model size 1.1 by 0.9 by 0.57 m) fitted jointly to its visible corners in the solved IMG_2205 (base left and front, top left, front and right) and IMG_2204 (top left, front and right) cameras: centre (-171.28, 19.60), turned 40 degrees; corners within 1-10 px, about 0.08 m rms, worst 0.15 m. It stood about 1.4 m west, crowding the corrected deck tongue's coping."},{"id":"o5","kind":"life_ring","x":-181.36,"z":16,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Refitted 2026-12-03 through solved IMG_2204 and IMG_2205 cameras onto the north deck edge left of the steps."},{"id":"o6","kind":"life_ring","x":-170.94,"z":16.86,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-12-03: casts through solved IMG_2204 and IMG_2205 cameras (0.37 m agreement) to the north-east deck edge north of the pump box; it previously stood ~4.8 m too far south."},{"id":"np-life-ring-west","kind":"life_ring","x":-178.35,"z":24.68,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Added 2026-12-03: third life ring on the south-west pool deck beside the Strelitzia clump (0.56 m agreement between IMG_2204 and IMG_2206)."},{"id":"o7","kind":"bird_of_paradise","x":-178.87,"z":26.5,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: tall left Strelitzia stem casts through solved IMG_2204 and IMG_2206 cameras (0.57 m agreement) to the lawn right against the south-west deck coping; it previously stood ~7.5 m too far north-west."},{"id":"o8","kind":"bird_of_paradise","x":-178.15,"z":26.19,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","note":"Moved 2026-12-03: right Strelitzia clump casts through solved IMG_2204 and IMG_2206 cameras (0.49 m agreement) right beside o7 against the south-west deck coping."},{"id":"o9","kind":"feathery_tree","x":-168.46,"z":11.7,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15 with the north side re-trace: its trunk foot casts through the solved IMG_2205 camera to (-168.46, 11.7), on the lawn just south of the north paving. Its canopy overhangs the Calle Isabel route as photographed (canopyOverhangs, Dave 2026-11-16).","canopyOverhangs":true},{"id":"o10","kind":"feathery_tree","x":-163.66,"z":17.09,"evidence":"photo:reference/03-07 (north pool, sent in chat)","canopyOverhangs":true},{"id":"o12","kind":"gnarled_pollard","x":-175.35,"z":7,"turn":25,"evidence":"photo:IMG_2205.jpg, IMG_2204.jpg (solved station camera)","onTerrace":true,"note":"Moved 2026-11-15: both station cameras put the trunk at x -175.35 (IMG_2205 x 507, IMG_2204 x 1185), standing in the north patio in front of the grey awning; depth from the wall follows the photo (the single station fixes depth near the house fronts only to 1-2 m). Switched 2026-12-03 to gnarled_pollard (public/models/trees/gnarled-pollard.glb) to match the bare forked pollarded trunk photographed in IMG_2204 and IMG_2205."},{"id":"np-nw-terrace-tree","kind":"feathery_tree","x":-193.2,"z":20.6,"evidence":"photo:IMG_2204.jpg, IMG_2206.jpg (solved station camera)","onTerrace":true,"canopyOverhangs":true,"note":"Added 2026-12-03: large spreading feathery tree overhanging the north-west raised terrace dining table (IMG_2204 far left, IMG_2206 centre); trunk base cast onto the 1.93 m terrace floor."},{"id":"o13","kind":"yucca","x":-164.2,"z":22.45,"evidence":"photo:IMG_2204.jpg, IMG_2205.jpg (solved station camera)","note":"Moved 2026-11-15: the yucca's trunk base casts through the solved IMG_2205 camera to (-164.2, 22.5), on the lawn at Calle Isabel's edge just behind the white post; it was 6 m away.","canopyOverhangs":true},{"id":"o26","kind":"pool_steps","x":-125.57,"z":89.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","steps":{"form":"curved","length":3.4,"wallAt":[-123.45,87.74]},"note":"IMG_2195 (camera not solved): three treads curving round the inside of the lobe end, with the double handrail o27 on the deck at their west end. Drawn curved along the wall from beside o27 into the north-east lobe end (steps.wallAt, read by eye from IMG_2195); the marker itself is unchanged."},{"id":"o27","kind":"pool_ladder","x":-125.17,"z":87.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)","fitting":"step-rail","note":"IMG_2195: a double handrail sloping down into the water at the west end of the curved steps (o26), not a ladder; drawn as the step handrail."},{"id":"o28","kind":"pool_ladder","x":-134.17,"z":92.55,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o29","kind":"life_ring","x":-121.37,"z":89.15,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o30","kind":"life_ring","x":-135.77,"z":95.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o31","kind":"bird_of_paradise","x":-136.77,"z":90.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o32","kind":"bird_of_paradise","x":-137.57,"z":92.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o33","kind":"bird_of_paradise","x":-136.37,"z":93.35,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o34","kind":"palm","x":-122.57,"z":81.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o35","kind":"pollarded_tree","x":-138.07,"z":82.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o36","kind":"feathery_tree","x":-142.07,"z":86.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o37","kind":"feathery_tree","x":-139.07,"z":98.45,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o38","kind":"feathery_tree","x":-126.07,"z":103.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o39","kind":"oleander","x":-141.57,"z":94.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o40","kind":"oleander","x":-140.77,"z":95.4,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o41","kind":"oleander","x":-139.97,"z":95.85,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o42","kind":"oleander","x":-139.17,"z":96.3,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o43","kind":"oleander","x":-138.37,"z":96.75,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o46","kind":"parasol","x":-135.07,"z":80.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"o47","kind":"parasol","x":-118.07,"z":85.95,"evidence":"photo:reference/08-12 (middle pool, sent in chat)"},{"id":"calle-elena-1","kind":"passage","x":-158.8,"z":41.2,"evidence":"photo:IMG_2255.jpg","note":"Covered walkway 'Calle Elena' through the terrace; it is the narrow 3 m x 9 m strip outline running WSW-ENE (axis about 240/060 deg). Round arch at each end, house doors both sides, pendant lantern, pebble mosaic in floor."},{"id":"calle-elena-2","kind":"sign","x":-157,"z":38.4,"evidence":"photo:IMG_2254.jpg","note":"Tile street sign 'CALLE ELENA 18 36' on the north wall of the passage, about 1.5 m in from the east arch, above the 'agua potable' hatch. ('CASA WILKES' house plaque is by the next door west.)"},{"id":"calle-elena-3","kind":"plant_pot","x":-162.58,"z":41.96,"evidence":"photo:IMG_2202.jpg","note":"Large terracotta pot with shrub, inside the passage against the north pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-4","kind":"plant_pot","x":-161.85,"z":43.55,"evidence":"photo:IMG_2202.jpg","note":"Matching terracotta pot with shrub against the south pillar of the west arch.","scale":0.8,"potOnly":true},{"id":"calle-elena-5","kind":"yucca","x":-163.21,"z":44.44,"evidence":"photo:IMG_2202.jpg","note":"Slim dracaena: one trunk, one crown of strap leaves, in the bed on the south (left) side of the small court just west of the passage arch. Drawn by src/elena-walkway.ts.","ownModel":true},{"id":"calle-elena-7","kind":"tree","x":-149.3,"z":37,"evidence":"photo:IMG_2203.jpg","note":"Mature magnolia (round dark crown) in the hedge-edged bed directly opposite the east arch of the passage, about 6 m beyond it, in front of the white patio wall. Also the far tree in IMG_2200."},{"id":"calle-elena-8","kind":"tree","x":-147.2,"z":42.8,"evidence":"photo:IMG_2200.jpg","note":"Second mature magnolia in the same bed, roughly 6 m SSE of the first, same distance from the lane; position along the bed is +/- 3 m."},{"id":"calle-elena-12","kind":"lamp_post","x":-152.5,"z":59.3,"evidence":"photo:IMG_2252.jpg","note":"Tall dark-green lamp post with lantern on the south edge of the E-W lane, at the east side of the mouth of the path that runs SSE, just NW of the corner of the house at the bottom of the patch. Also in IMG_2196 (right foreground) and IMG_2220."},{"id":"calle-elena-14","kind":"bougainvillea","x":-154.6,"z":56.4,"evidence":"photo:IMG_2196.jpg","note":"Magenta bougainvillea over the patio wall on the north side of the E-W lane, left (west) of the brown patio door with two steps; seen from above in IMG_2220."},{"id":"main-pool-1","kind":"palm","x":-29.29,"z":113.31,"evidence":"photo:web-main-pool-2026-10-12","note":"Tall palms beside pool and across seaward lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-6","kind":"bird_of_paradise","x":-4.43,"z":86.72,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-7","kind":"bird_of_paradise","x":-3.58,"z":90.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-8","kind":"bird_of_paradise","x":4.07,"z":85.91,"evidence":"photo:web-main-pool-2026-10-12","note":"Large banana-like leaves by toddler pool and terrace; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-12","kind":"life_ring","x":-30.06,"z":100.33,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-13","kind":"life_ring","x":-17.34,"z":102.75,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed. 2026-11-19 (Dave: wrong place): it stood on the pink path at (-20.74, 108.03). IMG_2765 shows this ring just beyond the palm, on the pool-edge fence; moved to the deck 0.9 m from the water there."},{"id":"main-pool-14","kind":"life_ring","x":1.73,"z":97.07,"evidence":"photo:web-main-pool-2026-10-12","note":"Life rings on pool deck; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-15","kind":"pool_ladder","x":-27.78,"z":95.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-16","kind":"pool_ladder","x":-6.78,"z":97.88,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-17","kind":"pool_ladder","x":-26.77,"z":84.26,"evidence":"photo:web-main-pool-2026-10-12","note":"Steel access rails at main-pool edge; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-18","kind":"blue_sun_lounger","x":-20.4,"z":120.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-26.73, 125.41), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-19","kind":"blue_sun_lounger","x":-16.8,"z":118.4,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-24.98, 129.0), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-20","kind":"blue_sun_lounger","x":-18.65,"z":123.7,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-23.13, 123.66), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-21","kind":"blue_sun_lounger","x":-15.05,"z":121.95,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-21.38, 127.25), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-22","kind":"blue_sun_lounger","x":-19.54,"z":121.9,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-23","kind":"blue_sun_lounger","x":-17.79,"z":125.5,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-24","kind":"blue_sun_lounger","x":-15.94,"z":120.15,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-25","kind":"blue_sun_lounger","x":-14.19,"z":123.74,"evidence":"photo:web-main-pool-2026-10-12","note":"Blue loungers grouped on the lawn; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-34","kind":"parasol","x":-20.9,"z":121.8,"evidence":"photo:web-main-pool-2026-10-12","note":"Cream parasols among lawn loungers; approximate placement from supplied web views, not surveyed 2026-12-03: moved from (-20.46, 124.58), which is on Calle Guillermo or in the walled gardens west of it, into the lawn strip between the lane and the pink path, where the Esri aerial (public/map/ground.jpg) shows the summer loungers as pale blue marks with two round parasols, about x -21 to -14, z 118 to 127. Position good to about 1 m on the aerial; the loungers are seasonal (the November photos IMG_2764, IMG_2765 show the strip empty)."},{"id":"main-pool-37","kind":"bougainvillea","x":-37.18,"z":97.13,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"main-pool-38","kind":"bougainvillea","x":-3.42,"z":75.1,"evidence":"photo:web-main-pool-2026-10-12","note":"Flowering climbers beside white terrace walls; approximate placement from supplied web views, not surveyed"},{"id":"south-pool-1","kind":"pool_steps","x":-87.2,"z":185.5,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Steps with two long sloping steel handrails going down into the water from the north-east corner of the deck. Placed in the short straight-sided stub on the north-east of the surveyed pool outline, which is the only part of the outline that matches (the aerial shows a dark curved mark in the same stub). Also the rail at the near-left edge of south-pool-02 and the left-hand pair of rails in IMG_2188."},{"id":"south-pool-2","kind":"pool_ladder","x":-92.5,"z":187.7,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Two-hoop steel ladder on the deck tongue that pushes into the pool from the west (the notch in the west side of the surveyed outline), on its south edge about 0.5 m back from the tip. Rays from IMG_2188 (compass 171 deg) and from south-pool-02 both land within 0.5 m of this point; also the far-centre ladder in south-pool-01."},{"id":"south-pool-3","kind":"pool_ladder","x":-88,"z":192.6,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Steel ladder at the south end of the straight edge on the east side of the pointed deck tongue that enters the pool from the south (the V notch in the surveyed outline), i.e. the south-west corner of the south-east lobe. Seen far-left in south-pool-02, near-left in south-pool-01 and left of the pump box in IMG_2188; the three rays agree to about 1 m."},{"id":"south-pool-4","kind":"pump_box","x":-89.9,"z":193.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"White louvred box about 1.5 m long with a blue notice on it, standing on the deck at the base of the pointed south tongue, just behind (south of) the V of the pool edge. Position from rays in south-pool-02, south-pool-01 and IMG_2188, which agree to under 1 m; it is on deck, about 1 m outside the water outline."},{"id":"south-pool-5","kind":"life_ring","x":-86.3,"z":183.5,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the north-east edge of the deck, beside the frosted screen by the steps. Ray from IMG_2188 (left of the frosted panels) crossed with the deck edge read from the aerial; the ray from south-pool-01 (ring at far right) lands about 1 m east of this."},{"id":"south-pool-6","kind":"life_ring","x":-86.1,"z":195.1,"evidence":"photo:IMG_2188.jpg","note":"Orange life ring on a post at the south-south-east edge of the deck, left of the ladder as seen from the north. Rays from IMG_2188 and south-pool-02 cross the aerial deck edge within 0.5 m of each other here. One of the two tall curved shower posts stands just behind it."},{"id":"south-pool-7","kind":"life_ring","x":-95,"z":188.5,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Orange life ring on a post at the west edge of the deck, next to frosted glass panels and just beyond the base of the west ladder tongue. Rays from south-pool-02, south-pool-01 and IMG_2188 spread over about 1.5 m; placed on the deck edge read from the aerial."},{"id":"south-pool-9","kind":"palm","x":-109.4,"z":173.3,"evidence":"photo:south-pool-01-looking-north-palm.jpg","note":"Very large palm with a thick trunk and heavy crown (Canary type), standing beyond the north end of the terrace west of the pool, by the cross path. In south-pool-01 it is about 6 deg right of the far end of that terrace; the two ways of fixing the bearing (pool fittings, and the terrace end) give rays that pass either side of the one big dark crown on the aerial, about 5 m across and centred here after adding 1 m to x. The palm-frond shadow across the foreground lawn of south-pool-03 fits a big palm at this spot."},{"id":"south-pool-10","kind":"hedge","x":-92.2,"z":202.6,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 1 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-11","kind":"hedge","x":-92.7,"z":201.7,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 2 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-12","kind":"hedge","x":-93.3,"z":200.8,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 3 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-13","kind":"hedge","x":-93.8,"z":199.9,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 4 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-14","kind":"hedge","x":-94.4,"z":199,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 5 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-15","kind":"hedge","x":-94.9,"z":198.1,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 6 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-16","kind":"hedge","x":-95.5,"z":197.2,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 7 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-17","kind":"hedge","x":-96,"z":196.3,"evidence":"photo:IMG_2188.jpg","note":"Clipped green hedge about 1.5 m high along the front of the patios of the terrace west of the pool; this run starts just north of the end pavilion and passes in front of the barred window and the big arched gate (metre 8 of 8, south to north). Along-run position from rays in IMG_2188 and south-pool-02, which agree to about 1 m; the line is set about 3 m out from the surveyed house face, behind the low white wall, since the photos show wall, a strip of lawn, then hedge."},{"id":"south-pool-18","kind":"hedge","x":-97.3,"z":194,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 1 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-19","kind":"hedge","x":-97.8,"z":193.2,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 2 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-20","kind":"hedge","x":-98.3,"z":192.3,"evidence":"photo:south-pool-02-looking-south-east-sea.jpg","note":"Next block of the same clipped patio hedge, north of a gap for a patio entrance, in front of the three-arch shuttered arcade (metre 3 of 3, south to north). From south-pool-02 only; the gap either side could be 1 to 2 m out along the line."},{"id":"south-pool-22","kind":"oleander","x":-89.6,"z":173.2,"evidence":"photo:IMG_2188.jpg","note":"Oleander hedge (narrow leaves, one pink flower) filling the foreground of IMG_2188, along the lawn edge of the patio the photo was taken from. Placed 1.5 m in front of the camera, whose position I fixed at about (-90, 171.5) from the pool fittings and then nudged to the patio edge seen on the aerial; good to about 2.5 m."},{"id":"enrique-steps-1","kind":"yucca","x":-29.42,"z":103.24,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump in the planting bed beside the steps; position approximate"},{"id":"enrique-steps-2","kind":"bird_of_paradise","x":-30.02,"z":101.32,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Broad-leaved clump in the same bed; position approximate"},{"id":"enrique-steps-3","kind":"yucca","x":-31.31,"z":100.05,"evidence":"photo:web photos of the steps to Enrique's, sent by Dave 2026-10-13 (not bundled)","note":"Spiky clump at the top of the bed; position approximate"},{"id":"dali-strelitzia-1","kind":"bird_of_paradise","x":-180.66,"z":89.76,"evidence":"photo:IMG_3083.jpg, IMG_3082.jpg, IMG_3084.jpg","note":"Flowering Strelitzia nicolai clump in the lawn strip about 1 m west of the path kerb, beside the camera of IMG_3082-3084 (IMG_3083 close-up). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-2","kind":"bird_of_paradise","x":-183.71,"z":82.68,"evidence":"photo:IMG_3084.jpg","note":"Two-stem Strelitzia nicolai clump about 8 m north-west along the path, 0.5 m into the lawn from the kerb (IMG_3084). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-3","kind":"bird_of_paradise","x":-175.39,"z":102.21,"evidence":"photo:IMG_3082.jpg","note":"The tall Strelitzia nicolai clump about 13 m south along the path, mid-lawn (IMG_3082; distance from its height, ±3 m). Stands on the lawn strip continued south in data/dali_strip_levels.json. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-strelitzia-4","kind":"bird_of_paradise","x":-171.48,"z":108.08,"evidence":"photo:IMG_3082.jpg","note":"Further Strelitzia nicolai clump about 20 m south, near the kerb (IMG_3082; ±4 m). Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-jacaranda-1","kind":"feathery_tree","x":-177.93,"z":99.12,"evidence":"photo:IMG_3082.jpg","note":"Gnarled, leaning jacaranda with fern-like leaves at the west edge of the lawn strip by the parked cars, about 9 m south along the path (IMG_3082); its canopy hangs over the path and the bays. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"dali-loquat-1","kind":"tree","x":-179.02,"z":84.49,"evidence":"photo:IMG_3085.jpg, IMG_3084.jpg","note":"Loquat in the front garden east of the path, overhanging the path above the garden wall (IMG_3085, top right of IMG_3084). Trunk hidden behind the wall: position ±2 m. Placed from IMG_3082-3085 (19 Nov 2026) in the footpath's own frame: the camera station is the GPS pin projected onto the modelled house-side path centreline (data/dali_cervantes_threshold.json), distances read from ground rows under a 1.5 m camera height and the path's vanishing point. Station ±3.5 m along the path (GPS), ±0.7 m across.","canopyOverhangs":true},{"id":"cervantes-apron-fan-palms","kind":"fan_palm","x":-188.4,"z":75.6,"evidence":"photo:IMG_3088.jpg, IMG_3087.jpg","note":"Clump of multi-trunked Mediterranean fan palms in the raised white planter on the north side of the Cervantes apron, at the south tip of the lawn strip (IMG_3087, IMG_3088). They stand in the raised lawn bed, whose apron end is the planter (data/dali_strip_levels.json); src/dali-strip-levels.ts lifts them onto its surface. ±1.5 m.","canopyOverhangs":true},{"id":"dali-north-fan-palms","kind":"fan_palm","x":-197.62,"z":59.46,"evidence":"photo:IMG_3089.jpg, IMG_3086.jpg","note":"Fan palm clump in the parking-side planted bed immediately north of the sloped white wing wall and west of the Dalí footpath (IMG_2477, IMG_2267, IMG_3089, IMG_3086).","canopyOverhangs":true},{"id":"dali-cycad-1","kind":"cycad","x":-185.2,"z":73,"evidence":"photo:IMG_3086.jpg","note":"Sago cycad in the front garden east of the footpath just north of the apron (IMG_3086, right). ±1.5 m."},{"id":"miguel-banana-1","kind":"banana","x":-170.47,"z":63.99,"evidence":"photo:IMG_3092.jpg, IMG_3090.jpg","note":"Banana plant with a fruit bunch and purple bud in a garden north of Calle de Miguel, behind the lane's north garden wall (IMG_3092, IMG_3090). Placed from the lane, not the phone compass: in each photo the lane's vanishing point gives the true heading (the compasses read 3-8 degrees low), and the plant stands 14 degrees left of the lane in IMG_3092 and 9.7 degrees left in IMG_3090. Those two angles put it 20 m along the lane from its Dalí end and 3.3 m north of the lane centre, good to about ±1 m across and ±3 m along. The first estimate (-175.3, 65.6) stood on the lane side of the garden wall in game. turn -45 faces the photographed side of the model (glTF +z) towards the lane to the south-west.","canopyOverhangs":true,"turn":-45}]`);function Vu(t,o,e=!1){const r=Math.max(96,Math.round(512/o*.22)),s=document.createElement("canvas");s.width=512,s.height=r;const a=s.getContext("2d");a.fillStyle="#e9e6dc",a.fillRect(0,0,512,r);const h=Math.max(1,Math.round(o/.15));a.strokeStyle="rgba(120,120,110,0.55)",a.lineWidth=2;for(let p=1;p<h;p++)a.beginPath(),a.moveTo(p/h*512,0),a.lineTo(p/h*512,r),a.stroke();if(a.strokeStyle="#1d3f8f",a.lineWidth=r*.06,a.strokeRect(r*.07,r*.07,512-r*.14,r-r*.14),a.fillStyle="#1d3f8f",a.font="600 "+Math.round(r*.5)+"px Georgia, 'Times New Roman', serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,512/2,r*.54,512*.86),t==="CALLE ELENA 18 36"){a.clearRect(0,0,512,r);let p=0;for(const u of t.split(" ")){const m=u.length*34;a.fillStyle="#14181e",a.fillRect(p,15,m,66),a.fillStyle="#faf9ed",a.font="bold 44px Georgia, serif",a.fillText(u,p+m/2,50,m-6),p+=m+12}}if(e||t==="CALLE DE ELENA"||t==="CALLE MIGUEL 1 19"){const p=512/t.length;a.clearRect(0,0,512,r),a.font="bold "+Math.round(r*.81)+"px Georgia, serif",[...t].forEach((u,m)=>{u!==" "&&(a.fillStyle="#181923",a.fillRect(m*p+1,0,p-2,r),a.fillStyle="#fffced",a.fillText(u,(m+.5)*p,r*.54,p-5))})}const i=new Z1(s);return i.colorSpace=ol,i.anisotropy=4,i}function un(t,o=18){return new mc(t.map(([e,n])=>new L0(e,n)),o)}const hc=[-.57,-.834];function Bu(t,o,e){const n=(l,c,d,v,...f)=>{const w=new Ao;w.name=l,w.position.set(c,fl(c,d),d);for(const b of f)b.castShadow=b.receiveShadow=!0,w.add(b);o.add(w),e.push({x:c,z:d,r:v})},r=mo.bollards.find(l=>l.id==="np-bollard-east"),s=un([[.12,-.015],[.12,.025],[.115,.033],[.1,.033],[.096,.052],[.09,.06],[.09,.288],[.093,.292],[.093,.31],[.088,.315],[0,.315]],24),a=un([[.08,.312],[.08,.465],[.077,.49],[.066,.512],[.048,.528],[.026,.537],[0,.54]],24);n(r.id,r.at[0]+.191,r.at[1],.12,new l0(s,t.ironGreen),new l0(a,t.ceramicWhite));const i=Fh.find(l=>l.id==="o13"),p=new Ke;for(let l=0;l<27;l++){const c=l*2*Math.PI/27,d=Math.sin(c),v=-Math.cos(c);p.seed=l/27,p.obox(.22*d,.22*v,-v,d,.039,.028,l%9===0?-.015:.16,.747)}const u=un([[0,.17],[.2,.17],[.207,.18],[.207,.758],[.194,.758],[.194,.198],[0,.198]],36),m=un([[.203,.745],[.231,.745],[.236,.751],[.236,.773],[.229,.78],[.193,.78],[.188,.775],[.188,.746],[.196,.746]],36);n("o13-bin",i.x+hc[0],i.z+hc[1],.24,new l0(p.build(),t.timberBench),new l0(u,t.ironBlack),new l0(m,t.steel))}function $u(){const t=[[428,-8,180],[430,-6,90],[430,8,90],[425,13,0],[329,13,0],[325,10,-50],[323,4,0],[318,4,0],[315,8,35],[312,9,0],[106,9,0],[102,13,0],[96,13,0],[92,9,0],[69,9,0],[65,13,0],[60,13,0],[56,9,0]],o=new Ke,e=64,n=o.vertex([0,-.008,0],[0,-1,0],0,0),r=o.vertex([0,.009,0],[0,1,0],0,0);let s=[];for(const[i,p,u]of t){const m=u*Math.PI/180,l=Array.from({length:e},(c,d)=>{const v=2*Math.PI*d/e,f=Math.cos(v),w=Math.sin(v),b=f*i/1e3,M=w*i/1e3;return o.vertex([b,p/1e3,M],[f*Math.sin(m),Math.cos(m),w*Math.sin(m)],b,M)});for(let c=0;c<e;c++){const d=(c+1)%e;s.length?(o.tri(s[c],l[c],l[d]),o.tri(s[c],l[d],s[d])):o.tri(n,l[c],l[d])}s=l}for(let i=0;i<e;i++)o.tri(r,s[(i+1)%e],s[i]);const a=Be({key:"elena-lawn-cover",surface:`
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
}`}),h=new l0(o.build(),a);return h.name="elena-lawn-cover",h.position.set(-154.68,.098,61.42),h.receiveShadow=!0,h}function Uu(t,o){const e=(u,m,l=t.painted)=>{const c=mo.furniture.find(v=>v.id===u),d=new l0(m.build(),l);d.name=u+(l===t.painted?"":"-canopy"),d.rotation.y=(c.turn??0)*Math.PI/180,d.position.set(c.at[0],Zn,c.at[1]),d.castShadow=d.receiveShadow=!0,o.add(d)};function n(u,m,l,c,d=!1){const v=l+c*.21;for(const f of[m-.21,m+.21]){for(const w of[v,l-c*.21])u.box(f-.015,0,w-.015,f+.015,w===v?.85:d?.62:.42,w+.015);d&&u.box(f-.02,.62,l-.23,f+.02,.66,l+.23)}u.box(m-.23,.42,l-.23,m+.23,.46,l+.23);for(let f=0;f<4;f++){const w=.515+.097*f;u.box(m-.225,w,v-.016,m+.225,w+.072,v+.016)}}const r=new Ke,s=new Ke;r.box(-.9,.725,-.45,.9,.755,.45);for(const u of[-1,1]){for(const m of[-.84,.84])r.box(m-.02,0,u*.39-.02,m+.02,.725,u*.39+.02);for(const m of[-.55,0,.55])n(r,m,u*.75,u)}n(s,0,0,1,!0),e("np-patio-dining-a",r),e("np-patio-armchair",s);const a=new Ke,h=new Ke;a.box(-.21,0,-.21,.21,.08,.21),a.box(-.023,.08,-.023,.023,2.76,.023),a.box(-.045,2.76,-.045,.045,2.81,.045);const i=.79;for(let u=0;u<4;u++){const m=u*Math.PI/2,l=Math.cos(m),c=Math.sin(m),d=(v,f,w)=>[v*l-w*c,f,v*c+w*l];h.quad(d(-i,2.33,i),d(i,2.33,i),d(.03,2.77,.03),d(-.03,2.77,.03)),h.quad(d(-i,2.24,i),d(i,2.24,i),d(i,2.33,i),d(-i,2.33,i))}e("np-patio-parasol",a);const p=Be({key:"np-patio-canvas",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  s.albedo = vec3(.337,.366,.397)*(.93+.14*fbm2(uv*6.));
  s.rough = .91;
  return s;
}`});e("np-patio-parasol",h,p)}function Ou(t,o){const e=new Ao;e.name="props";const n=[],r=[];for(const M of o.signs){const S=M.h??(M.text.length<=3?.18:.22),k=new $r(M.w,S),z=sc(Vu(M.text,M.w,M.darkTiles),new ue(.8,.8,.76),"sign-"+M.text.replace(/\s/g,"")),g=new l0(k,z);g.position.set(M.x+M.nx*.012,M.y,M.z+M.nz*.012),g.lookAt(M.x+M.nx,M.y,M.z+M.nz),e.add(g)}const s=un([[0,0],[.17,0],[.2,.05],[.25,.42],[.28,.46],[.29,.5],[.255,.5],[.23,.46],[0,.44]]),a=un([[0,0],[.11,0],[.13,.04],[.16,.28],[.18,.31],[.15,.31],[0,.29]]),h=un([[0,0],[.12,0],[.2,.12],[.24,.3],[.2,.48],[.16,.52],[.18,.55],[.14,.55],[0,.5]]),i=un([[0,0],[.22,0],[.27,.035],[.255,.04],[.2,.012],[0,.012]],24),p=[[0,0],[.17,0],[.18,.023],[.185,.07],[.245,.41],[.265,.417],[.272,.476],[.268,.486],[.249,.486],[.232,.436],[0,.436]],u=un(p,32),m=u.getIndex().array,l=(p.length-1)*6,c=[],d=[];for(let M=0;M<m.length;M+=l){const S=M+l;c.push(...m.subarray(M,S-6)),d.push(...m.subarray(S-6,S))}u.setIndex(c.concat(d)),u.clearGroups(),u.addGroup(0,c.length,0),u.addGroup(c.length,d.length,1);const v=Be({key:"elena-arch-clay",surface:`PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
      PS s = newPS();
      float height = wp.y - ${Oe.toFixed(4)};
      float south = 1.0 - step(0.0, dot(wp.xz - vec2(${be.ox},${be.oz}), vec2(${be.cx},${be.cz})));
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
    }`}),f=(M,S,k,z,g="none",x=!1,P=0)=>{const A=P?new l0(u,[v,t.soil]):new l0(x?h:z?s:a,x?t.ceramicBlue:t.pot);P&&!z&&A.scale.set(.66,.64,.66),A.position.set(M,S+(P?.012*(z?1:.7):.03),k);const E=new l0(i,P?v:t.pot);E.position.set(M,S,k),E.scale.setScalar(z?1:.7),E.receiveShadow=!0,e.add(E),A.rotation.y=M*3.1,A.castShadow=!0,A.receiveShadow=!0,e.add(A);const j=z?.5:x?.55:.31;n.push({x:M,y:S+j+(P&&z?.47-P*.055:z?.45:.26),z:k,r:P&&z?.46:z?.48:.28,n:z?520:180,flower:g,hall:!!P}),r.push({x:M,z:k,r:z?.38:.25})};for(const M of[-1,1]){const[S,k]=pt(be,8.25,M);f(S,Oe,k,!0,"none",!1,M)}const w=new Ke,b=new Ke;for(const[M,S]of[[9.55,-.91],[10.08,.92],[11.15,-.93],[11.55,.94]]){const[k,z]=pt(be,M,S),g=(x,P,A,E,j,I,_)=>{const[G,T]=pt(be,M+P,S+A);x.obox(G,T,be.ax,be.az,E,j,Oe+I,Oe+_)};g(w,0,0,.677,.395,0,.255),g(b,0,0,.636,.357,.255,.292);for(const x of[-1,1])g(w,x*.33,0,.04,.42,.255,.314),g(w,0,x*.19,.62,.04,.255,.314);r.push({x:k,z,r:.25}),n.push({x:k,y:Oe+.57,z,r:.28,n:180,flower:"none",hall:!0});for(let x=0;x<3;x++){const[P,A]=pt(be,M+.24*x,S);n.push({x:P,y:Oe+.81+x*.23+(S>0?.12:0),z:A,r:.34+.03*x,n:235,hall:!0})}}for(const M of[new l0(w.build(),t.painted),new l0(b.build(),t.soil)])M.castShadow=M.receiveShadow=!0,M.name="elena-hedge-bed",e.add(M);for(const[M,S,k]of[[1.78,-N0+.35,!0],[1.68,N0-.35,!0],[5.6,-N0+.3,!1]]){const[z,g]=pt(po,M,S);f(z,b0,g,k,"none",!k)}for(const M of[-1,1]){const[S,k]=pt(to,is-1.72,M*.86);f(S,b0,k,!1,"red")}f(-150.6,0,46.7,!1,"red"),n.push({x:-158.6,y:.57,z:26.6,n:180,r:.28,flower:"red",retired:!0}),f(-146,0,47.6,!1,"red");{const M=new Ke,[S,k]=pt(po,5.75,N0-.28),z=po.ax,g=po.az;for(let P=-2;P<=2;P++)M.obox(S+po.cx*P*.082,k+po.cz*P*.082,z,g,1.5,.074,.42,.46);for(const P of[.55,.67,.79])M.obox(S+po.cx*.17,k+po.cz*.17,z,g,1.5,.045,P,P+.105);for(const P of[-.65,.65])M.obox(S+z*P,k+g*P,z,g,.06,.4,0,.42),M.obox(S+z*P+po.cx*.17,k+g*P+po.cz*.17,z,g,.05,.05,.42,.9);const x=new l0(M.build().translate(0,b0,0),t.timberBench);x.castShadow=!0,x.receiveShadow=!0,e.add(x),r.push({x:S+z*.5,z:k+g*.5,r:.35},{x:S-z*.5,z:k-g*.5,r:.35})}return Uu(t,e),e.add($u()),Bu(t,e,r),{group:e,balls:n,obstacles:r}}const Fi=.45;function Hu(t){const o=t.lane==="cervantes"&&t.s>34.5&&t.s<46;if(!o&&t.width>=2*Fi)return;const e=new H0().makeBasis(new at(t.nz,0,-t.nx),new at(0,1,0),new at(t.nx,0,t.nz)).setPosition(t.x,0,t.z),n=e.clone().invert();if(o){const i=t.nx>0&&t.s>39;i&&e.setPosition(t.x-.12*t.nx,0,t.z-.12*t.nz);const p=u=>e.clone().scale(new at(1,1,(i?.38:.455)/u)).multiply(n);return{cover:p(.8),fan:p(1.1)}}const r=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-27.37)<.05?.16:0,s=t.lane==="elena-south"&&t.nx>0&&Math.abs(t.s-10.05)<.05,a=s?.14:0;e.setPosition(t.x-t.nx*r/2-t.nz*a,0,t.z-t.nz*r/2+t.nx*a);const h=i=>e.clone().scale(new at(s?.62:1,1,(t.width-r)/(2*i))).multiply(n);return{cover:h(Fi),fan:h(1.02)}}function Yu(t,o,e,n){const r=n?-.005:.08,s=new fa(1,12,6,0,Math.PI*2,0,Math.PI/2);return s.scale(Math.min(.6,t.width*.6),e,Fi),s.rotateY(Math.atan2(t.nx,t.nz)),s.translate(t.x,o+r,t.z),n?s.applyMatrix4(n.cover):s}class oo{constructor(o,e,n=!0){Se(this,"mats",[]);Se(this,"cols",[]);this.geo=o,this.mat=e,this.cast=n}add(o,e){this.mats.push(o.clone()),this.cols.push(e.clone())}build(o){if(!this.mats.length)return null;const e=new el(this.geo,this.mat,this.mats.length);for(let n=0;n<this.mats.length;n++)e.setMatrixAt(n,this.mats[n]),e.setColorAt(n,this.cols[n]);return e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=this.cast,e.receiveShadow=!0,e.name=o,e.computeBoundingSphere(),e}leafBatches(o,e,n){const r=[];if(e){const s=new Map;for(let a=0;a<this.mats.length;a++){const h=this.mats[a].elements,i=Math.floor(h[12]/e)+","+Math.floor(h[14]/e);let p=s.get(i);p||s.set(i,p=[]),p.push(a)}for(const a of s.values()){const h=this.geo.clone();h.setAttribute("aSeed",new N2(Float32Array.from(a,u=>u+1),1));const i=new oo(h,this.mat,this.cast);for(const u of a)i.mats.push(this.mats[u]),i.cols.push(this.cols[u]);h.computeBoundingSphere(),h.boundingSphere.radius+=.06*Math.hypot(1,.6,1);const p=i.build(o);n&&Xu(p,n),r.push(p)}}else{const s=this.build(o);s&&r.push(s)}return r}}const l1=new H0,Hn=new Ud;function Xu(t,o){const e=t.geometry,n=e.index.count;e.setIndex([...e.index.array,...o]);const r=()=>e.setDrawRange(0,n);r(),t.onBeforeShadow=r,e.computeBoundingBox(),e.boundingBox.expandByScalar(.06),t.computeBoundingBox();const s=t.boundingBox.expandByScalar(.001),a=t.count;t.onAfterRender=()=>{t.count=a};const h=new at;t.onBeforeRender=(i,p,u)=>{if(l1.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),Hn.setFromProjectionMatrix(l1),!Hn.intersectsBox(s)){t.count=0;return}const m=t.boundingSphere;h.setFromMatrixPosition(u.matrixWorld),h.distanceToSquared(m.center)>(m.radius+4.5)**2?e.setDrawRange(n,o.length):r()}}function Zu(t){const o=new Map,e=new El,n=new at;for(const s of t){e.setFromBufferAttribute(s.getAttribute("position")),e.getCenter(n);const a=Math.floor(n.x/4),h=Math.floor(n.z/4),p=4*(Math.floor(a/2)*1024+Math.floor(h/2))+2*(a&1)+(h&1);let u=o.get(p);u||(u={box:new El,pieces:[]},o.set(p,u)),u.box.union(e),u.pieces.push(s)}t.length=0;let r=0;return[...o.keys()].sort((s,a)=>s-a).map(s=>{const{box:a,pieces:h}=o.get(s),i=r;for(const p of h)t.push(p),r+=(p.index??p.getAttribute("position")).count;return{start:i,end:r,box:a.expandByScalar(.001)}})}function Ku(t,o){const e=t.geometry,n=()=>e.setDrawRange(0,e.index.count);n(),t.onBeforeShadow=n,t.onAfterRender=n,t.onBeforeRender=(r,s,a)=>{l1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).multiply(t.matrixWorld),Hn.setFromProjectionMatrix(l1);let h=0,i=o.length-1;for(;h<=i&&!Hn.intersectsBox(o[h].box);)h++;if(h>i){e.setDrawRange(0,0);return}for(;i>h&&!Hn.intersectsBox(o[i].box);)i--;const p=o[h].start;e.setDrawRange(p,o[i].end-p)}}function Ju(t,o,e){const n=t.geometry,r=n.index.count,s=n.getAttribute("position").array,a=(u,m)=>{const l=new uo;return l.setAttribute("position",new Ur(s.subarray(u,m),3)),l.computeBoundingSphere(),l.boundingSphere},h=a(0,o*3),i=a(o*3,s.length),p=()=>n.setDrawRange(0,r);p(),t.onBeforeShadow=p,t.onAfterRender=p,t.onBeforeRender=(u,m,l)=>{l1.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(t.matrixWorld),Hn.setFromProjectionMatrix(l1);const c=Hn.intersectsSphere(h)?0:e,d=Hn.intersectsSphere(i)?r:e;n.setDrawRange(c,d-c)}}function Ar(t=.42){const o=[[0,0],[t*.45,.25],[t*.5,.5],[t*.32,.78],[0,1],[-t*.32,.78],[-t*.5,.5],[-t*.45,.25]],e=[],n=[],r=[];for(const[h,i]of o)e.push(h,i,-Math.abs(h)*.35),n.push(h/t+.5,i),r.push(0,0,1);const s=[];for(let h=1;h<o.length-1;h++)s.push(0,h,h+1);const a=new uo;return a.setAttribute("position",new P0(e,3)),a.setAttribute("normal",new P0(r,3)),a.setAttribute("uv",new P0(n,2)),a.setIndex(s),a.computeVertexNormals(),a}function gi(t=.16,o=.5){const e=[[0,0],[t*.5,.12],[t*.48,.45],[t*.28,.78],[0,1],[-t*.28,.78],[-t*.48,.45],[-t*.5,.12]],n=[],r=[];for(const[h,i]of e)n.push(h,i,-Math.abs(h)*o-i*i*.12),r.push(h/t+.5,i);const s=[];for(let h=1;h<e.length-1;h++)s.push(0,h,h+1);const a=new uo;return a.setAttribute("position",new P0(n,3)),a.setAttribute("uv",new P0(r,2)),a.setIndex(s),a.computeVertexNormals(),a}function Qu(){const t=[],o=[],e=[],n=[[.052,.69,.016],[.252,.79,.155],[.55,.84,.248],[.837,.71,.292],[1,.48,.257]];for(const[s,[a,h,i]]of n.entries())for(let p=0;p<=6;p++){const u=p/3-1,m=h*u+a*.19,l=a*(1-.15*u*u*a+.019*Math.sin(8*u)*a),c=i+a*(.066*u+.085*u*u+.033*Math.cos(9*u)*a);if(t.push(Math.cos(m)*l,c,Math.sin(m)*l),o.push(p/6,a),s&&p){const d=s*7+p;e.push(d-8,d-7,d,d-8,d,d-1)}}const r=new uo;return r.setAttribute("position",new P0(t,3)),r.setAttribute("uv",new P0(o,2)),r.setIndex(e),r.computeVertexNormals(),r}function vi(t=3){const o=[],e=[],n=[];for(let s=0;s<t;s++){const a=s/t*Math.PI*2,h=o.length/3,i=[[0,0,0]];for(let p=0;p<=6;p++){const u=(p/6-.5)*1.6,m=1-Math.abs(u)*.3,l=a+u*.55;i.push([Math.cos(l)*m,Math.sin(l)*m,.25+Math.abs(u)*.1])}for(const p of i)o.push(p[0],p[2],p[1]),e.push(.5+p[0]*.5,.5+p[1]*.5);for(let p=1;p<i.length-1;p++)n.push(h,h+p,h+p+1)}const r=new uo;return r.setAttribute("position",new P0(o,3)),r.setAttribute("uv",new P0(e,2)),r.setIndex(n),r.computeVertexNormals(),r}function t4(t=22,o=.75){const e=[],n=[],r=[],a=e.length/3;e.push(-.012,0,0,.012,0,0,.008,.55,0,-.008,.55,0),n.push(.45,0,.55,0,.55,.3,.45,.3),r.push(a,a+1,a+2,a,a+2,a+3);for(let i=0;i<t;i++){const p=(i/(t-1)-.5)*Math.PI*1.25,u=Math.sin(p),m=Math.cos(p),l=o*(.94+.06*Math.cos(8.4*i)),c=e.length/3,d=f=>-f*f*(.14+.04*Math.sin(4*i))*(.6+Math.abs(p)),v=4;for(let f=0;f<=v;f++){const w=f/v,b=w*l,M=[.003,.021,.018,.014,.004][f],S=u*b,k=.55+m*b,z=d(w)+Math.abs(u)*.05*w;e.push(S-m*M,k+u*M,z,S,k,z+M*.52,S+m*M,k-u*M,z-M*.15),n.push(0,w,.5,w,1,w)}for(let f=0;f<v;f++)for(let w=0;w<2;w++){const b=c+f*3+w;r.push(b,b+1,b+4,b,b+4,b+3)}}const h=new uo;return h.setAttribute("position",new P0(e,3)),h.setAttribute("uv",new P0(n,2)),h.setIndex(r),h.computeVertexNormals(),h}function e4(t=2.6,o=34){const e=[],n=[],r=[],s=p=>new at(0,t*(.42*Math.sin(p*Math.PI*.62)-.3*p*p),-p*t),a=p=>s(Math.min(1,p+.01)).sub(s(Math.max(0,p-.01))).normalize();{const u=e.length/3;for(let m=0;m<=14;m++){const l=m/14,c=s(l),d=.035*(1-l*.8);e.push(c.x-d,c.y+.01,c.z,c.x+d,c.y+.01,c.z),n.push(.45,l,.55,l)}for(let m=0;m<14;m++){const l=u+m*2;r.push(l,l+1,l+3,l,l+3,l+2)}}const h=new at(0,1,0);for(let p=0;p<o;p++){const u=.1+p/o*.88,m=s(u),l=a(u);for(const c of[-1,1]){const d=(.7*Math.sin(Math.min(1,u*1.05+.08)*Math.PI)+.14)*(.9+.2*((p*7+(c>0?3:0))%5)/5),v=new at(c*.78,.3-u*.35,0).addScaledVector(l,.5).normalize(),f=e.length/3,w=3;for(let b=0;b<=w;b++){const M=b/w,S=m.clone().addScaledVector(v,d*M).addScaledVector(h,-.22*d*M*M),k=.042*(1-M*.75);e.push(S.x-l.x*k,S.y-l.y*k,S.z-l.z*k,S.x+l.x*k,S.y+l.y*k+.004,S.z+l.z*k),n.push(0,M,1,M)}for(let b=0;b<w;b++){const M=f+b*2;r.push(M,M+1,M+3,M,M+3,M+2)}}}const i=new uo;return i.setAttribute("position",new P0(e,3)),i.setAttribute("uv",new P0(n,2)),i.setIndex(r),i.computeVertexNormals(),i}function o4(){const t=[],o=[],e=[],n=a=>new at(.03*Math.sin(a*5),.1*a-.3*a*a,-.5*a),r=new at(0,1,0);for(let a=0;a<6;a++){const h=a===5?.12:a%2?1:-1,i=n(.12+a*.176),p=new at(h*.85,.12,a===5?-1:-.55).normalize(),u=.3-.012*a,m=new at().crossVectors(p,r).normalize();for(let l=0;l<6;l++){const c=(l+1)/6,d=i.clone().addScaledVector(p,u*c).addScaledVector(r,-.17*c*c),v=.098*(1-.45*Math.abs(c-.45));for(const f of[-1,1]){const w=m.clone().multiplyScalar(f).addScaledVector(p,.35).addScaledVector(r,-.22).normalize(),b=p.clone().multiplyScalar(v*.24),M=t.length/3,S=d.clone().addScaledVector(w,v*.5),k=d.clone().addScaledVector(w,v);for(const z of[d,S.clone().add(b),k,S.clone().sub(b)])t.push(z.x,z.y,z.z);o.push(.5,0,1,.5,.5,1,0,.5),e.push(M,M+1,M+2,M,M+2,M+3)}}}const s=new uo;return s.setAttribute("position",new P0(t,3)),s.setAttribute("uv",new P0(o,2)),s.setIndex(e),s.computeVertexNormals(),s}const K0=new H0,Qo=new Gs,Uo=new Br,Eo=new at,J0=new at;function xe(t,o,e,n,r,s,a,h,i){Uo.set(r,s,a,"YXZ"),Qo.setFromEuler(Uo),Eo.set(o,e,n),J0.set(h,h,h),K0.compose(Eo,Qo,J0),t.add(K0,i)}function Qe(t,o=0){return o===1?new ue(y(t,.04,.075),y(t,.12,.2),y(t,.03,.055)):o===2?new ue(y(t,.09,.15),y(t,.18,.27),y(t,.045,.08)):new ue(y(t,.05,.11),y(t,.15,.27),y(t,.03,.065))}function Wo(t){return new ue(y(t,.55,.78),y(t,.015,.05),y(t,.2,.36))}function s4(t,o,e,n,r=[]){var Pl;const s=new Ao;s.name="foliage";const a=Xt(20261212),h=new oo(Ar(),t.leaves),i=new oo(Ar(.55),t.leaves),p=new oo(Ar(.7),t.leaves),u=new oo(vi(3),t.bracts),m=new oo(vi(5),t.bracts,!1),l=new oo(t4(),t.fronds),c=new oo(e4(),t.fronds),d=new oo(gi(.16),t.fronds),v=new oo(o4(),t.leaves),f=new oo(gi(.05,.2),t.leaves,!1),w=[],b=[],M=new oo(vi(3),t.bracts,!1),S=new oo(Ar(.5),t.bark,!1),k=new oo(gi(.035,.15),t.leaves,!0),z=Xt(4242),g=new Ke,x=[],P=[],A=[],E=[],j=[],I=[],_=Math.max(.3,e),G=_===.5;if(G)for(const D of[t.fronds,t.bark])D.defines={...D.defines,GATE_PLANT_AO:1};const T=(D,L,Z,J,Y,st,$,U,Q=x)=>{const X=Math.hypot(J-D,Y-L,st-Z),lt=new Lo(U,$,X,7,1,!0);lt.translate(0,X/2,0);const ht=new at(J-D,Y-L,st-Z).normalize();lt.applyQuaternion(new Gs().setFromUnitVectors(new at(0,1,0),ht)),lt.translate(D,L,Z),Q.push(lt)},R=(D,L)=>.055*Math.sin(18*D.x+13*D.y+22*D.z+L),q=(D,L,Z,J,Y)=>{const st=new zs(J,J>.3?2:1),$=st.getAttribute("position");for(let U=0;U<$.count;U++){const Q=new at().fromBufferAttribute($,U),X=1+R(Q,D);$.setXYZ(U,Q.x*X,Q.y*X*Y,Q.z*X)}st.translate(D,L,Z),w.push(st)},W=(D,L,Z,J,Y,st,$=h,U=.09,Q,X=a)=>{q(D,L,Z,J*.94,.85);const lt=Math.round(Y*_);for(let ht=0;ht<lt;ht++){const nt=X()*2-1,ot=X()*Math.PI*2,O=J*(.79+.14*Math.cbrt(X())),tt=Math.sqrt(1-nt*nt)*Math.cos(ot),it=Math.sqrt(1-nt*nt)*Math.sin(ot),rt=D+tt*O,ct=L+nt*O*.85,ft=Z+it*O;if(!(ct<.02))if(Q&&X()<Q.frac)xe(Q.sc,rt,ct,ft,X()*6,X()*6,X()*6,Q.size*y(X,.7,1.3),Q.col());else{const gt=Math.atan2(tt,it);xe($,rt,ct,ft,Math.acos(Math.max(-1,Math.min(1,nt)))+y(X,-.5,.5),gt+y(X,-.6,.6),y(X,-.6,.6),U*y(X,.75,1.25),Qe(X,st))}}};for(const D of r){const L=D.hall||D.retired?os([h.mats,h.cols,m.mats,m.cols,w]):void 0;W(D.x,D.y,D.z,D.r,Math.round(D.n*1.6),1,h,.092,D.flower==="red"?{col:()=>new ue(.72,y(a,.01,.05),.03),frac:.14,sc:m,size:.032}:void 0),L==null||L()}const C=Xt(2520),N=(D,L,Z,J,Y,st,$,U)=>{const Q=Oe+(J+Z)/2,[X,lt]=pt(be,D,L),ht=Oe+Z+.04;T(X,Oe+(D===8.25?.43:.28),lt,X,ht,lt,.029,.019);for(const rt of[-1,1]){const[ct,ft]=pt(be,D+Y*rt*.45,L+st*rt*.4);T(X,ht,lt,ct,Q,ft,.017,.007)}const nt=new zs(1,4),ot=nt.getAttribute("position"),O=rt=>Math.sign(rt)*Math.pow(Math.abs(rt),D===8.25?.72:.51);for(let rt=0;rt<ot.count;rt++){const ct=ot.getX(rt),ft=ot.getY(rt),gt=ot.getZ(rt),bt=Math.sin(ct*7+ft*6+gt*5+D*L),yt=D===8.25?1+.095*bt+.075*Math.cos(10*gt-5*ct+L)+.08*ft:1+.047*bt,[Gt,Mt]=pt(be,D+O(ct)*Y*yt,L+$*ft+O(gt)*st*yt*(.94+.1*ft));ot.setXYZ(rt,Gt,Q+(O(ft)*yt+$*gt*2)*(J-Z)/2,Mt)}nt.computeVertexNormals(),w.push(nt);const tt=new at,it=new at;for(let rt=0;rt<U*_;rt++){const ct=Math.floor(C()*ot.count/3)*3;tt.fromBufferAttribute(ot,ct).lerp(it.fromBufferAttribute(ot,ct+1),C()),tt.lerp(it.fromBufferAttribute(ot,ct+2),C()**2);const ft=Math.atan2(tt.x-X,tt.z-lt)+y(C,-.85,.85),gt=Math.PI/2-(tt.y-Q)*1.8+y(C,-.7,.7),bt=Ce.smoothstep((tt.y-Q)/(J-Z),.11,.46),yt=Qe(C,1).multiplyScalar(y(C,.55,1.22)+(tt.y-Q)*.45);D===8.25&&yt.multiplyScalar(.57+.23*bt),yt.multiply(new ue(.71+1.85*bt,.77+1.21*bt,.78+.24*bt)),xe(h,tt.x,tt.y,tt.z,gt,ft,C()*6.28,y(C,.055,rt%9===0?.19:.12),yt)}};N(8.25,-1,.49,1.36,.41,.42,-.065,1450),N(8.25,1,.47,1.16,.42,.47,.087,1450),N(9.55,-.91,.34,1.22,.72,.31,-.02,1300),N(10.08,.92,.35,1.37,.73,.37,.02,1550),N(11.15,-.93,.35,1.36,.73,.3,.015,1300),N(11.55,.94,.35,1.48,.68,.36,-.03,1500),Du(i,_,w,T);const V=Xt(2202),[B,F]=pt(be,9.66,-.94),H=Oe+1.99,[K,dt]=pt(be,9.636,-.93);T(K,Oe+.28,dt,B,H,F,.055,.034);const vt=new $r(1,1,1,9),Dt=vt.getAttribute("position");for(let D=0;D<Dt.count;D++){const L=Math.floor(D/2)/9;Dt.setXYZ(D,Dt.getX(D)*.043*(1-L**3),.26*L-1.06*L*L,.45*(1-(1-L)**2))}vt.computeVertexNormals();const Tt=new oo(vt,t.fronds),Ct=Xt(2519);for(let D=0;D<86;D++){const L=D%5===0,Z=L?y(Ct,-1.65,-1.16):y(Ct,-.41,.18),J=D*2.4,Y=y(Ct,-.42,.42),st=L?y(Ct,.39,.69):y(Ct,.7,1.14),U=-(be.cx*Math.sin(J)+be.cz*Math.cos(J))*(.45*Math.cos(Z)-.8*Math.sin(Z)),Q=(eo.hw-.97)/Math.max(.01,U);xe(Tt,B,H,F,Z,J,Y,Math.min(st,Q),Qe(Ct,2).multiplyScalar(y(Ct,.32,1.02)))}for(let D=0;D<290;D++)V();for(const D of[-1,1]){const[L,Z]=pt(be,D<0?11.15:11.55,D*.94),J=Oe+2.44;T(L,Oe+.25,Z,L,J,Z,.046,.025);for(let Y=0;Y<8;Y++){const st=Y===0,$=y(V,10,12.8),U=D*y(V,.23,1),Q=y(V,3.24,3.61),[X,lt]=st?pt(be,D<0?10.48:11.06,D<0?-.17:.09):pt(be,$,U),ht=st?D<0?3.5:3.38:Q;T(L,J,Z,X,ht,lt,.021,.006),W(X,ht,lt,y(V,.24,.43),240,2,h,.12,{col:()=>Wo(V),frac:.027,sc:u,size:.054},V)}}const jt=Xt(2521);for(const D of[-1,1]){const[L,Z]=pt(be,D<0?11.15:11.55,D*.94),[J,Y]=pt(be,D<0?10.35:10.83,D*.17),st=Oe+2.75;T(L,Oe+2.44,Z,J,st,Y,.018,.009);for(let $=0;$<7;$++){const U=.22+.13*$,Q=[L+(J-L)*U,st-.31*(1-U),Z+(Y-Z)*U],X=D<0?10.5:11,[lt,ht]=pt(be,X+y(jt,-.32,.32),D*(.64-.79*U+y(jt,-.14,.14))),nt=y(jt,2.82,3.13);T(...Q,lt,nt,ht,.008,.002);for(let ot=0;ot<56*_;ot++){const O=y(jt,.18,1);xe(h,Q[0]+O*(lt-Q[0]),Q[1]+O*(nt-Q[1]),Q[2]+O*(ht-Q[2]),y(jt,.3,2.95),ot*2.4,jt()*6.28,y(jt,.068,.145),Qe(jt,2).multiplyScalar(y(jt,.7,1.65)))}}}for(const D of[-1,1]){const L=zo.a0+(D<0?1.7:1.1),[Z,J]=pt(be,L,D*(zo.path+.14)),Y=Oe+.49;T(Z,Oe,J,Z,Y,J,.032,.019);for(let st=0;st<5;st++){const[$,U]=pt(be,L+y(V,-.35,.35),D*y(V,.5,1.02)),Q=Y+y(V,.08,D<0?.86:.49);T(Z,Y,J,$,Q,U,.014,.005),W($,Q,U,y(V,.18,.32),118,2,h,.115,void 0,V)}}const Ht=Xt(3164),{from:fe,to:Et}=lo.lane,ae=r0(Et,[Et[0]-fe[0],Et[1]-fe[1]]),ve=r0(fe,[Et[0]-fe[0],Et[1]-fe[1]]),ee=[[1.98,1.53,.57,.45],[2.43,1.56,1.33,.53],[2.85,1.48,.6,.48],[3.47,1.57,1.26,.57],[4.05,1.47,.49,.47],[4.63,1.58,.71,.54],[5.21,1.49,.54,.49]],Ut=[];for(const[D,[L,Z,J,Y]]of ee.entries()){const[st,$]=pt(ae,-L,Z),U=J+y(Ht,-.04,.04);T(st,0,$,st,U,$,.078,.055);const Q=D===1||D===3;if(Q){Ut.push(new at(st,U,$));const X=new _l(.055,7,-Math.PI/2);x.push(X.rotateX(-Math.PI/2).translate(st,U,$))}for(let X=0;X<19;X++){const lt=(X<6?.15:.66)+Ht()*.61,ht=Y*y(Ht,.64,1.04),nt=Qe(Ht,2);Q&&nt.multiplyScalar(X<6?.71:.52),xe(l,st,U,$,-lt,2.4*X+D,.19*Math.sin(3*D+X),ht,nt)}}const Pe=Xt(28002967);for(const{x:D,y:L,z:Z}of Ut){const J=Pe()*Math.PI*2;for(let Y=0;Y<24;Y++){const st=Y/23,$=1.07+1.43*st+y(Pe,-.18,.18),U=J+2.4*Y+y(Pe,-.24,.24),Q=y(Pe,-.5,.5),X=y(Pe,.33,.435),lt=Qe(Pe,2).multiplyScalar(y(Pe,.37,.65));lt.r*=1+.37*st,xe(l,D,L,Z,-$,U,Q,X,lt)}}const ie=2*nc.length*3*32;for(let D=0;D<ie*5;D++)Ht();const Kt=new Float32Array(d.geo.getAttribute("position").count);d.geo.setAttribute("aSeed",new Ur(Kt.fill(384),1));const Ae=Tl.trees[0],[je,Xe]=Ae.point,Qt=os([h.mats,h.cols,w]);W(je,1.65,Xe,.65,820,1,h,.08),Qt(),j.push({x:je,z:Xe,r:.14});const Ot=(D=!1)=>os([...[h,i,p,u,m,l,c,d,f,M,S,k].flatMap(L=>[L.mats,L.cols]),...D?[]:[j,I],w,b,x,A,E,g.idx]),et=r0(U0.origin,U0.along),zt=o.beds;let ut=!1,It=!1;for(let D=0;D<zt.length;D++){const L=zt[D];if(L.width<.3)continue;const[Z,J]=me(vo,L.x,L.z),Y=Z>.7&&Z<2.2&&J<0&&J>-1.55,[st,$]=me(be,L.x,L.z),U=L.lane==="elena-north"&&(Math.abs(st+2.86)<.12&&Math.abs($)<2.42||L.nx<0&&Math.abs(L.s-23.85)<.1),[Q,X]=me(et,L.x,L.z),lt=L.lane==="cervantes"&&Math.abs(Q-.72)<.1&&Math.abs(X+.6)<.1,ht=L.lane==="cervantes"&&Math.abs(Q+1.08)<.1&&Math.abs(X+.6)<.1,nt=Math.abs(J+1.643)<.04,ot=L.lane==="cervantes"&&Math.abs(Z-1.44)<.04&&(nt||Math.abs(J+2.243)<.04),[O,tt]=me(m0,L.x,L.z),it=L.lane==="cervantes"&&O>-6.71&&O<-4.59&&Math.abs(tt-1.397)<.01;it&&(ut=!0);const rt=L.lane==="cervantes"&&O>-7.31&&O<-3.98&&Math.abs(tt+1.403)<.01;rt&&(It=!0);const ct=it||rt?os([w,h.mats,h.cols,p.mats,p.cols,m.mats,m.cols,d.mats,d.cols]):ot?os([w,h.mats,h.cols,m.mats,m.cols]):lt||ht?os([w,b,h.mats,h.cols,m.mats,m.cols]):U?Ot(!0):L.lane==="cervantes"&&(Y||Si(L.x,L.z))?Ot():void 0,gt=L.lane==="cervantes"&&Math.abs(X+.6)<.1&&Q>-1.8&&Q<-1.4?os([w,b,h.mats,h.cols,m.mats,m.cols]):void 0,bt=L.lane==="elena-north"&&L.nx<0&&L.s>=19.6&&L.s<30,yt=Hu(L),Gt=bt||yt?{cores:w.length,soil:b.length,batches:[h,i,p,d,m,k].map(mt=>({batch:mt,first:mt.mats.length}))}:void 0,Mt=zt[D-1];Mt&&Mt.lane===L.lane&&Math.hypot(Mt.x-L.x,Mt.z-L.z)<.9;const xt=Math.floor(L.s/6.5)+(L.nx>0?100:0),qt=Xt(xt*7919+L.lane.length*31)(),Wt=L.width;{const mt=Math.min(.42,Wt*.55),Pt=[new ue(.85,.8,.72),new ue(.75,.22,.42),new ue(.45,.3,.75),new ue(.9,.55,.08)][Math.floor(Xt(xt*31+7)()*4)];Wt>.8&&D%3===1&&W(L.x,.45,L.z,Math.min(.5,Wt*.4),180,0,h,.08),W(L.x,.18,L.z,mt,150,0,h,.07,{col:()=>Pt.clone().multiplyScalar(y(a,.8,1.1)),frac:.16,sc:m,size:.026})}{const mt=L.lane==="garden"?Oe:0,Pt=-L.nz,St=L.nx;if(D%2===0&&Wt>.35){b.push(Yu(L,mt,.2+.06*z(),yt));const Rt=Xt(D*977+xt)();if(Rt<.5){const Yt=Math.min(.62,Wt*.5)*y(z,.85,1.15);if(W(L.x,mt+.14+Yt*.75,L.z,Yt,560,0,h,.095,z()<.35?{col:()=>new ue(.9,.86,.8),frac:.06,sc:m,size:.02}:void 0,z),L.lane==="elena-north"&&L.nx<0&&Math.abs(L.s-29.25)<.1){const le=Xt(2461),ce=new at(0,1,0);for(let Ee=0;Ee<Math.round(560*Math.sqrt(_));Ee++){const Re=y(le,-.63,1),Ze=le()*Math.PI*2,ke=Math.sqrt(1-Re*Re),Ve=new at(ke*Math.cos(Ze),Re,ke*Math.sin(Ze)),s0=Ve.clone().multiplyScalar(.94*Yt);s0.multiplyScalar(.94+R(s0,L.x));const d0=new at(L.x+s0.x,mt+.14+Yt*.75+.85*s0.y,L.z+s0.z);for(let c0=0;c0<4;c0++){const f0=Ze+2.4*c0,v0=Ve.clone().add(new at(.71*Math.cos(f0),y(le,-.28,.68),.71*Math.sin(f0))).normalize();Qo.setFromUnitVectors(ce,v0).multiply(new Gs().setFromAxisAngle(ce,le()*Math.PI)),J0.setScalar(y(le,.082,.132)),i.add(K0.compose(d0,Qo,J0),Qe(le,1).multiplyScalar(y(le,.72,1.62)))}}}}else if(Rt<.72){const Yt=Rt>.56,le=Math.round(120*_);for(let ce=0;ce<le;ce++){const Ee=z()*Math.PI*2,Re=Math.sqrt(z())*Math.min(.32,Wt*.4);let Ze=L.x+Math.cos(Ee)*Re,ke=L.z+Math.sin(Ee)*Re;if(L.lane==="elena-north"&&Math.abs(st)<.3&&$>1.95&&$<2.6){const d0=Math.max(0,2.18-me(be,Ze,ke)[1]);Ze+=d0*be.cx,ke+=d0*be.cz}const Ve=y(z,.5,.9)*(1-Re*.8),s0=new ue(y(z,.12,.2),y(z,.2,.28),y(z,.12,.18));xe(k,Ze,mt+.1,ke,y(z,-.35,.35)+(Re>.2?.2:0),z()*6.3,y(z,-.3,.3),Ve,s0),Yt&&z()<.45&&xe(m,Ze+y(z,-.03,.03),mt+.1+Ve*.95,ke+y(z,-.03,.03),z()*6,z()*6,z()*6,.022,new ue(y(z,.32,.42),y(z,.2,.26),y(z,.62,.78)))}}else{const Yt=L.lane==="miguel-inner"&&L.s<9.5,le=16;for(let ce=0;ce<le;ce++){const Ee=ce/le*Math.PI*2+z()*.3,Re=ce<5?y(z,.15,.4):y(z,.6,1.15),Ze=new ue(y(z,.17,.22),y(z,.26,.32),y(z,.22,.27));xe(d,L.x,mt+.16,L.z,Yt?-Re*.44:-Re,Ee,0,y(z,.75,1),Ze)}j.push({x:L.x,z:L.z,r:.3})}}const $t=Math.round(y(z,2,6)*_);for(let Rt=0;Rt<$t;Rt++){const Yt=Wt/2+.16+Math.pow(z(),2)*.4,le=y(z,-.35,.35),ce=L.x-L.nx*Yt+Pt*le,Ee=L.z-L.nz*Yt+St*le;z()<.7?xe(M,ce,mt+.004,Ee,-Math.PI/2+y(z,-.2,.2),z()*6.3,0,y(z,.025,.04),Wo(z)):xe(S,ce,mt+.006,Ee,-Math.PI/2+y(z,-.25,.25),z()*6.3,0,y(z,.05,.08),new ue(y(z,.45,.6),y(z,.3,.4),y(z,.12,.18)))}}if(qt<.2){const mt=.75+.35*Xt(xt*13)(),Pt=new ts(.62,mt,Math.min(Wt,.95)*.9);Pt.lookAt(new at(L.nx,0,L.nz)),Pt.translate(L.x,mt/2,L.z),w.push(Pt);const St=340;for(let $t=0;$t<St*_;$t++){const Rt=a(),Yt=y(a,-.3,.3),le=Math.min(Wt,.95)*.45,ce=Rt<.35?y(a,-le,le):(Rt<.7?-1:1)*(le-.002),Ee=L.x-L.nz*Yt+L.nx*ce,Re=L.z+L.nx*Yt+L.nz*ce,Ze=Rt<.35?mt-.002:y(a,.05,mt);xe(i,Ee,Ze,Re,y(a,-1.5,1.5),a()*6.3,y(a,-1,1),.065*y(a,.8,1.2),Qe(a,1))}}else if(qt<.62){if(D%2===0){const mt=Math.min(.55,Wt*.55),Pt=qt<.52;W(L.x,mt*.95,L.z,mt,160,0,h,.07,Pt?{col:()=>new ue(y(a,.3,.4),y(a,.45,.55),y(a,.75,.9)),frac:.22,sc:m,size:.018}:{col:()=>new ue(.75,y(a,.02,.06),.04),frac:.08,sc:m,size:.025})}}else if(qt<.8){if(D%2===0){const mt=Math.round(16*_);for(let Pt=0;Pt<mt;Pt++){const St=a()*Math.PI*2,$t=y(a,.3,1.1);xe(p,L.x+y(a,-.2,.2),y(a,.05,.3),L.z+y(a,-.2,.2),-$t,St,0,y(a,.22,.38),Qe(a,0))}}}else if(qt<.88&&D%6===0&&Wt>.6){for(let mt=0;mt<3;mt++){const Pt=mt/3*Math.PI*2+a(),St=y(a,.38,.5);W(L.x+Math.cos(Pt)*.22,St*.95+y(a,0,.25),L.z+Math.sin(Pt)*.22,St,200,0,h,.075,{col:()=>new ue(.9,.86,.78),frac:.05,sc:m,size:.02})}j.push({x:L.x,z:L.z,r:.35})}else W(L.x,.18,L.z,.3,90,0,h,.07);if(Gt){const{cover:mt,fan:Pt}=yt??(()=>{const St=new H0().makeBasis(new at(ve.ax,0,ve.az),new at(0,1,0),new at(ve.cx,0,ve.cz)),$t=St.clone().setPosition(L.x,0,L.z).invert(),Rt=L.s<25,Yt=L.s<20?-1:L.s<24?1:0,[le,ce]=pt(ve,L.s+Yt*.41,Rt?1.13:1.2),Ee=Re=>St.clone().setPosition(le,0,ce).scale(new at(Yt?.52:Rt?.82:1,1,Re)).multiply($t);return{cover:Ee(Rt?.3:.4),fan:Ee(Rt?.21:.28)}})();for(const{batch:St,first:$t}of Gt.batches)for(let Rt=$t;Rt<St.mats.length;Rt++)St.mats[Rt].premultiply(St===d?Pt:mt);for(let St=Gt.cores;St<w.length;St++)w[St].applyMatrix4(mt);if(bt)for(let St=Gt.soil;St<b.length;St++)b[St].applyMatrix4(mt)}if(gt){gt();const mt=Xt(25392463),Pt=Xt(24632539),St=(Ze,ke,Ve)=>{const[s0,d0]=pt(et,Ze,ke);return new at(s0,Ve,d0)},$t=new ts(2,2,2,12,9,6).toNonIndexed(),Rt=$t.getAttribute("position"),Yt=new at,le=new at;for(let Ze=0;Ze<Rt.count;Ze++){Yt.fromBufferAttribute(Rt,Ze),le.copy(Yt).clampScalar(-.73,.73),Yt.sub(le).setLength(.27).add(le);const{x:ke,y:Ve,z:s0}=Yt,c0=.356+(1.125-.071*ke+.029*Math.sin(6*ke+2*s0)+.015*Math.sin(13*ke-4*s0)-.356)*(.5+.5*Ve),f0=Ce.smoothstep(c0,.51,.67),v0=-.872+.153*s0+f0*(.061*s0-.055+.013*Math.sin(8*ke+5*Ve)),D0=St(-2.074+.49*ke+.008*Math.sin(5*Ve+3*s0),v0,c0);Rt.setXYZ(Ze,D0.x,D0.y,D0.z)}$t.computeVertexNormals(),w.push($t);const ce=new ks,Ee=new at,Re=new at;for(let Ze=0;Ze<Rt.count;Ze+=3){ce.setFromAttributeAndIndices(Rt,Ze,Ze+1,Ze+2).getNormal(Ee);const Ve=-(Ee.x*et.cx+Ee.z*et.cz)<-.65?530:2450,s0=Math.floor(ce.getArea()*Ve*Math.sqrt(_)+mt());for(let d0=0;d0<s0;d0++){if(Re.lerpVectors(ce.a,ce.b,mt()).lerp(ce.c,1-Math.sqrt(mt())),Re.y<.54)continue;const c0=Qe(mt,1).multiplyScalar(y(mt,.78,1.52)+.43*Ee.y);c0.r*=1.45,c0.b*=.78;const f0=y(mt,.038,.067)*Ce.smoothstep(Re.y,.53,.613);xe(i,Re.x,Re.y,Re.z,y(mt,.25,2.7),mt()*6.28,mt()*6.28,f0,c0)}}for(const Ze of[-1.76,-1.974,-2.21,-2.406]){const ke=St(Ze,-.473,.369),Ve=St(Ze-.03,-.527,.908);T(ke.x,ke.y,ke.z,Ve.x,Ve.y,Ve.z,.014,.008);for(let s0=0;s0<5;s0++){const d0=St(Ze+y(Pt,-.114,.106),y(Pt,-.639,-.412),y(Pt,1.102,1.316));T(Ve.x,Ve.y,Ve.z,d0.x,d0.y,d0.z,.006,.002);for(let c0=0;c0<40*_;c0++)Re.lerpVectors(Ve,d0,Math.sqrt(Pt())),xe(h,Re.x,Re.y,Re.z,y(Pt,.18,2.4),c0*2.4,Pt()*6.28,y(Pt,.045,.083),Qe(Pt,2).multiplyScalar(y(Pt,.73,1.37)));if(s0%2===0)for(let c0=0;c0<5;c0++)Re.lerpVectors(Ve,d0,y(Pt,.91,1)),xe(m,Re.x,Re.y,Re.z,Pt()*3,c0*2.4,Pt()*6.28,y(Pt,.016,.026),new ue(.39,.51,.92))}}}if(ct==null||ct(),ot){const mt=Xt(nt?22652539:25392265),Pt=new zs(1,3),St=Pt.getAttribute("position"),$t=ke=>Math.sign(ke)*Math.pow(Math.abs(ke),.69);for(let ke=0;ke<St.count;ke++){const Ve=$t(St.getX(ke)),s0=$t(St.getY(ke)),d0=$t(St.getZ(ke)),c0=.013*Math.sin(10*d0+4*Ve)+.009*Math.cos(9*Ve-3*d0),f0=(nt?.248-.094*d0:.435-.047*d0)+c0,v0=nt?-.122+d0*.198:d0*.368,D0=nt?-.012:.096,[X0,co]=pt(vo,Z+Ve*((nt?.327:.389)+c0),J+v0);St.setXYZ(ke,X0,D0+(.5+.5*s0)*(f0-D0),co)}Pt.computeVertexNormals(),w.push(Pt);const Rt=new ks,Yt=new at,le=new at,ce=new at,Ee=new at,Re=new at,Ze=new H0;for(let ke=0;ke<St.count;ke+=3){Rt.setFromAttributeAndIndices(St,ke,ke+1,ke+2).getNormal(Yt);const Ve=-Yt.x*vo.ax-Yt.z*vo.az,s0=Math.floor(2350*Math.sqrt(_)*Rt.getArea()*Math.max(.12,Ve,.88*Yt.y)+mt());for(let d0=0;d0<s0;d0++){if(le.lerpVectors(Rt.a,Rt.b,mt()).lerp(Rt.c,1-Math.sqrt(mt())),le.y<(nt?.124:.185))continue;ce.set(0,1,0),Math.abs(Yt.y)>.94&&ce.set(1,0,0),ce.cross(Yt).normalize().applyAxisAngle(Yt,mt()*6.28).addScaledVector(Yt,y(mt,.31,1.03)).normalize(),Ee.crossVectors(ce,Yt).normalize().applyAxisAngle(ce,y(mt,-.68,.68)),Ze.makeBasis(Ee,ce,Re.crossVectors(Ee,ce));const c0=Qe(mt,2).multiplyScalar(y(mt,1.05,1.93)+.55*Math.max(0,Yt.y));c0.r*=1.38,c0.b*=.71;const[,f0]=me(vo,le.x,le.z),v0=Math.min(y(mt,.048,.076),.82*(-1.53-f0));i.add(Ze.scale(Re.set(1.18*v0,v0,v0)).setPosition(le),c0)}}}}if(ut){const D=Xt(24632539),L=new ts(2,2,2,22,8,6).toNonIndexed(),Z=L.getAttribute("position"),J=new at,Y=new at;for(let X=0;X<Z.count;X++){J.fromBufferAttribute(Z,X),Y.copy(J).clampScalar(-.73,.73),J.sub(Y).setLength(.27).add(Y);const{x:lt,y:ht,z:nt}=J,O=.36+(1.22-.032*lt+.047*Math.sin(6*lt+1.8*nt)+.026*Math.sin(14*lt-3*nt)-.36)*(.5+.5*ht),tt=Ce.smoothstep(O,.515,.695),it=1.172+.202*nt+tt*(.043*nt-.036+.018*Math.sin(9*lt+4*ht)),[rt,ct]=pt(m0,-5.55+1.285*lt,it);Z.setXYZ(X,rt,O,ct)}L.computeVertexNormals(),w.push(L);const st=new ks,$=new at;for(let X=0;X<Z.count;X+=3){st.setFromAttributeAndIndices(Z,X,X+1,X+2).getNormal($);const ht=-$.x*m0.cx-$.z*m0.cz<-.6?320:1900,nt=Math.floor(ht*st.getArea()*Math.sqrt(_)+D());for(let ot=0;ot<nt;ot++){if(J.lerpVectors(st.a,st.b,D()).lerp(st.c,1-Math.sqrt(D())),J.y<.528)continue;const O=Qe(D,2).multiplyScalar(y(D,.63,1.31)+.26*$.y);O.b*=.76;const tt=y(D,.042,.074)*Ce.smoothstep(J.y,.52,.61);xe(i,J.x,J.y,J.z,y(D,.24,2.58),D()*6.28,D()*6.28,tt,O)}}const U=Xt(28002463),Q=Xt(24552463);for(const X of[-6.57,-6.11,-5.82,-5.39,-4.92,-4.54]){const[lt,ht]=pt(m0,X,1.56),[nt,ot]=pt(m0,X+.026,1.48);T(lt,.364,ht,nt,1.018,ot,.016,.009);for(let O=0;O<5;O++){const[tt,it]=pt(m0,X+y(U,-.145,.114),y(U,1.34,1.56)),rt=y(U,1.23,1.446);T(nt,1.018,ot,tt,rt,it,.006,.002);for(let ct=0;ct<Math.round(31*_);ct++){const ft=Math.sqrt(Q());xe(h,nt+ft*(tt-nt),1.018+ft*(rt-1.018),ot+ft*(it-ot),y(Q,.2,2.41),ct*2.4,Q()*6,y(Q,.041,.079),Qe(Q,2))}if(O===1||O===4)for(let ct=0;ct<4;ct++)xe(m,tt,rt,it,U()*6,ct*2.4,U()*6,y(U,.014,.024),new ue(.37,.49,.85))}}}if(It){const D=Xt(24642265),L=Xt(25392464),Z=new ts(2,2,2,30,7,6).toNonIndexed(),J=Z.getAttribute("position"),Y=new at,st=new at,$=O=>.438+.43*Math.exp(-(((O+6.07)/.684)**2))+.391*Math.exp(-(((O+4.61)/.505)**2))+.078*Math.sin(5*O-1.58);for(let O=0;O<J.count;O++){Y.fromBufferAttribute(J,O),st.copy(Y).clampScalar(-.62,.62),Y.sub(st).setLength(.38).add(st);const{x:tt,y:it,z:rt}=Y,ct=-5.635+1.96*tt,ft=$(ct)+.041*Math.sin(8*ct+3*rt)+.019*Math.cos(13*ct-7*rt),gt=-.013+(.5+.5*it)*(ft+.013),bt=-1.363+.294*rt+.048*Math.sin(4*ct+it)+.023*Math.sin(10*ct+4*it)-.04*it*it,[yt,Gt]=pt(m0,ct,bt);J.setXYZ(O,yt,gt,Gt)}Z.computeVertexNormals(),w.push(Z);const U=new ks,Q=new at,X=new at,lt=new at,ht=new at,nt=new H0;for(let O=0;O<J.count;O+=3){U.setFromAttributeAndIndices(J,O,O+1,O+2).getNormal(Q);const tt=Q.x*m0.cx+Q.z*m0.cz,it=1730*Math.max(.125,tt,.86*Q.y),rt=Math.floor(U.getArea()*it*Math.sqrt(_)+L());for(let ct=0;ct<rt;ct++){if(Y.lerpVectors(U.a,U.b,L()).lerp(U.c,1-Math.sqrt(L())),Y.y<.128)continue;X.set(0,1,0),Math.abs(Q.y)>.94&&X.set(1,0,0),X.cross(Q).normalize().applyAxisAngle(Q,L()*6.28).addScaledVector(Q,y(L,.29,1.19)).normalize(),lt.crossVectors(X,Q).normalize().applyAxisAngle(X,y(L,-.68,.68)),nt.makeBasis(lt,X,ht.crossVectors(lt,X));const ft=y(L,.056,.092),gt=Qe(L,2).multiplyScalar(y(L,.85,1.57)+.43*Q.y);gt.b*=.81,i.add(nt.scale(ht.set(1.18*ft,ft,ft)).setPosition(Y),gt)}}const ot=Xt(22652464);for(const O of[-7.29,-6.14,-5.94,-5.32,-5.11,-4.15,-3.982]){const[tt,it]=pt(m0,O,-1.402),[rt,ct]=pt(m0,O+.023,-1.264),ft=.67*$(O);T(tt,-.012,it,rt,ft,ct,.014,.008);for(let gt=0;gt<5;gt++){const bt=O+y(D,-.17,.16),[yt,Gt]=pt(m0,bt,y(D,-1.325,-1.018)),Mt=$(bt)+y(D,.02,.168);T(rt,ft,ct,yt,Mt,Gt,.006,.002);for(let xt=0;xt<Math.round(24*_);xt++){const qt=Math.sqrt(ot());xe(h,rt+qt*(yt-rt),ft+qt*(Mt-ft),ct+qt*(Gt-ct),y(ot,.18,2.24),xt*2.4,ot()*6,y(ot,.046,.085),Qe(ot,2).multiplyScalar(y(ot,.91,1.57)))}if(gt===1||gt===4)for(let xt=0;xt<5;xt++)xe(m,yt,Mt,Gt,D()*6,xt*2.4,D()*6,y(D,.014,.025),new ue(.75,y(D,.059,.153),.034))}}}const Ft=(D,L=P,Z=!1)=>{const J=new tn(D.map(([ht,nt,ot])=>{const[O,tt]=pt(be,ht,nt);return new at(O,ot,tt)})),Y=J.getLength(),st=D.length*(Z?6:3),$=Z?32:10,U=new kn(J,st,1,$),Q=U.getAttribute("position"),X=U.getAttribute("normal"),lt=new at;for(let ht=0;ht<=st;ht++){const nt=ht/st;J.getPointAt(nt,lt);const ot=J.getUtoTmapping(nt,nt*Y)*(D.length-1),O=Math.min(D.length-2,Math.floor(ot)),tt=Ce.lerp(D[O][3],D[O+1][3],ot-O);for(let it=0;it<=$;it++){const rt=ht*($+1)+it,ct=2*Math.PI*it/$,ft=Z?.04*Math.sin(7*ct+4*nt+.32*Math.sin(18*nt))+.022*Math.cos(13*ct-5*nt)+.013*Math.sin(8*ct+61*nt):0,gt=tt*(1+.075*Math.sin(6*Math.PI*it/$+3*nt)+ft);Q.setXYZ(rt,lt.x+gt*X.getX(rt),lt.y+gt*X.getY(rt),lt.z+gt*X.getZ(rt))}}if(Z){U.computeVertexNormals();for(let ht=0;ht<=st;ht++){const nt=ht*($+1);lt.fromBufferAttribute(X,nt).add(new at().fromBufferAttribute(X,nt+$)).normalize();for(const ot of[nt,nt+$])X.setXYZ(ot,lt.x,lt.y,lt.z)}}return L.push(U),J},Lt=[],Vt=D=>Ft(D.map(([L,Z,J,Y])=>{const[st,$]=me(be,je+L,Xe+Z);return[st,$,J,Y]}),Lt);Vt([[0,0,.04,.106],[0,0,.16,.073],[-.014,.013,.39,.057],[.018,.016,.67,.061],[.006,-.005,.75,.069],[.022,-.009,.88,.053],[.012,.018,1.07,.066],[-.017,.038,1.45,.022],[.013,.014,1.83,.009]]);const ne=[],Jt=(D,L,Z,J)=>{const Y=new zs(1,1),st=Y.getAttribute("position");for(let $=0;$<st.count;$++){const U=st.getX($),Q=st.getZ($),X=st.getY($),lt=J*(1+.08*Math.sin(5*U+3*Q+12*D)+.06*Math.cos(6*Q-4*X));st.setXYZ($,je+D+U*lt,Z+X*lt*1.25,Xe+L+Q*lt)}ne.push(Y),w.push(Y)};Jt(.013,.014,1.83,.175);const re=Xt(23422540);for(let D=0;D<7;D++){const L=D*2.4,Z=Math.sin(L),J=Math.cos(L);D<3&&Vt([[0,.006,.228,.028],[Z*.075,J*.075,.119,.026],[Z*.125,J*.125,.067,.009]]);const Y=y(re,1.42,1.68);Vt([[.014,.01,1.01+D*.018,.033],[Z*.148,J*.148,1.18+D*.024,.021],[Z*.32,J*.32,Y,.008]]),Jt(Z*.302,J*.302,Y+.106,.127+.01*Math.cos(3*L))}const oe=new zs(1,5).getAttribute("position");for(let D=0;D<oe.count;D++){const L=oe.getX(D),Z=oe.getY(D),J=oe.getZ(D),Y=.475+.024*Math.sin(10*L+4*J)+.017*Math.cos(13*J-7*Z)+.03*Z;oe.setXYZ(D,je+L*Y,1.71+Z*Y*.91,Xe+J*Y)}const de=new ks,he=new at,$e=new at,ye=Math.min(1,Math.sqrt(.5/_)),te=new at,qe=new at;for(let D=0;D<Math.round(650*_);D++){const L=3*Math.floor(re()*oe.count/3);te.fromBufferAttribute(oe,L).lerp(qe.fromBufferAttribute(oe,L+1),re()),te.lerp(qe.fromBufferAttribute(oe,L+2),1-Math.sqrt(re()));const Z=Math.atan2(te.x-je,te.z-Xe),J=Math.acos(Ce.clamp((te.y-1.71)/.48,-1,1)),Y=te.clone().add(new at(te.x-je,te.y-1.71,te.z-Xe).normalize().multiplyScalar(y(re,.044,.103)));let st=1/0;for(const $ of ne){const U=$.getAttribute("position");for(let Q=0;Q<U.count;Q+=3){de.setFromAttributeAndIndices(U,Q,Q+1,Q+2).closestPointToPoint(Y,he);const X=he.distanceToSquared(Y);X<st&&(st=X,$e.copy(he))}}Y.sub($e).clampLength(0,.142).add($e),T($e.x,$e.y,$e.z,Y.x,Y.y,Y.z,.0035,.0016,Lt);for(let $=0;$<4;$++){qe.lerpVectors($e,Y,($+1)/4);const U=Qe(re,2).multiplyScalar(y(re,.61,1.44));U.r*=1.38,xe(h,qe.x,qe.y,qe.z,J*.4+y(re,-1.02,1.02),Z+y(re,-1.1,1.1),re()*6.28,y(re,.056,.091)*ye,U)}}const e0=Xt(268623);for(const[D,L,Z,J]of[[24.11,1.095,.33,.155],[24.26,1.16,.4,.186],[24.42,1.105,.36,.165],[24.58,1.15,.43,.195],[24.81,1.11,.39,.161]]){const[Y,st]=pt(ve,D,L);T(Y,0,st,Y,Z,st,.018,.008,P),W(Y,Z,st,J,155,1,i,.071,void 0,e0)}const Je=Xt(268625);for(let D=0;D<12;D++){const[L,Z]=pt(ve,24.83+.2*D,y(Je,-1.24,-1.19));for(let J=0;J<24;J++){const Y=2.4*J+D,st=y(Je,-2.39,-1.68),$=Math.sin(Y)*ve.cx+Math.cos(Y)*ve.cz,U=y(Je,.39,.53)*(1-.29*Math.max(0,$)),Q=new ue(.24,.31,.088).multiplyScalar(y(Je,.65,1.36));xe(Tt,L,.01,Z,st,Y,y(Je,-.2,.2),U,Q)}}{const D=Xt(2538),L=Xt(2456),Z=Xt(24581),J=Xt(24582),Y=(Q,X,lt)=>{const ht=Q+y(Z,-.026,.026),nt=X?-2.522+y(L,-.01,.01):(Math.abs(ht)<.62?-3.207:-3.155)+y(Z,-.009,.011),[ot,O]=pt(be,nt+.009*ht,ht),tt=X?y(D,.158,.177):y(D,.135,.235),it=X?tt*lt:.053+.086*lt;T(ot,0,O,ot,it,O,.012,.006,P);const rt=X?i:h,ct=rt.mats.length,ft=X?.58:.4,gt=X?.89:.84;W(ot,tt,O,X?y(L,.146,.162):.17,X?91:48,1,rt,.048,void 0,D);const bt=Math.atan2(be.az,be.ax);w[w.length-1].translate(-ot,-tt,-O).rotateY(bt).scale(ft,X?lt*.87:.34,gt).rotateY(-bt).translate(ot,it,O);const yt=[];for(const Mt of[-1,1]){const xt=new at(ot,it*y(Z,.54,.81),O),qt=Math.min(y(Z,.131,.178),2.48-Mt*ht),Wt=(St,$t,Rt)=>new at(ot+St*be.ax+Mt*$t*be.cx,Rt,O+St*be.az+Mt*$t*be.cz),mt=Wt(X?.058+Mt*.015:Mt*.023,qt*.53,it*y(Z,1.02,1.35)),Pt=Wt(X?.046:Mt*.017,qt,it*y(Z,1.14,1.52));for(const St of[new Gl(xt,mt),new Gl(mt,Pt)]){const{start:$t,end:Rt}=St;T($t.x,$t.y,$t.z,Rt.x,Rt.y,Rt.z,$t===xt?.005:.003,$t===xt?.003:.0013,P),yt.push(St)}}const Gt=new at;for(let Mt=ct;Mt<rt.mats.length;Mt++){const xt=rt.mats[Mt],qt=Mt-ct;qt%9===8?Gt.set(ot,it*y(J,.76,1),O):yt[qt%4].at(y(J,.08,1),Gt),xt.setPosition(Gt);const Wt=Math.min(X?1.03:1.2,Gt.y/.066);xt.scale(Gt.setScalar(Wt));const mt=Ce.smoothstep(xt.elements[13],it*.65,it*1.28);rt.cols[Mt].multiplyScalar(.57+.82*mt),rt.cols[Mt].r*=1.21+.55*mt}};for(let Q=0;Q<22;Q++){const X=2.39-Q*.226+y(L,-.016,.016),lt=Ce.smoothstep(Math.abs(X),.54,1.64);Y(X,!0,y(L,.15,.34)+.42*lt),Y(X,!1,y(L,.28,.62))}const st=Xt(22032),$=Xt(25381),U=new at;for(const[Q,X,lt]of[[-2.85,.086,.63],[-2.9,.31,.94],[-2.81,.48,.74],[-2.96,.71,.68]]){const[ht,nt]=pt(be,y(st,-2.955,-2.84),.36+(X-.36)*.36),[ot,O]=pt(be,Q,X);T(ht,0,nt,ot,lt,O,.014,.003,P);for(let tt=0;tt<6;tt++){const it=.38+tt*.101,rt=new at(ht+(ot-ht)*it,lt*it,nt+(O-nt)*it),ct=y(st,-.115,.095),ft=(tt%2?-1:1)*y(st,.085,.19),gt=rt.clone().add(new at(ct*be.ax+ft*be.cx,y(st,.075,.185),ct*be.az+ft*be.cz));T(rt.x,rt.y,rt.z,gt.x,gt.y,gt.z,.004,.0015,P);for(let bt=0;bt<Math.round(52*_);bt++){U.lerpVectors(rt,gt,y($,.17,1));const yt=Qe($,2).multiplyScalar(y($,.53,1.14));yt.b*=1.29,xe(h,U.x,U.y,U.z,y($,.35,2.18),bt*2.4+tt,y($,-.65,.65),y($,.046,.093),yt)}}}}{((J,Y,st,$,U)=>{for(let Q=0;Q<U*_;Q++){const X=z()*Y,ht=(z()<.5?-1:1)*(st-.03-Math.pow(z(),3)*.4),nt=J.ox+J.ax*X+J.cx*ht,ot=J.oz+J.az*X+J.cz*ht;z()<.62?xe(M,nt,$+.006,ot,-Math.PI/2+y(z,-.45,.45),z()*6.3,y(z,-.3,.3),y(z,.04,.065),Wo(z).multiplyScalar(y(z,.85,1.25))):xe(S,nt,$+.012,ot,-Math.PI/2+y(z,-.6,.6),z()*6.3,y(z,-.6,.6),y(z,.07,.11),new ue(y(z,.42,.58),y(z,.28,.38),y(z,.1,.16)))}})(po,ls,N0,b0,64);const L=Xt(60613);((J,Y,st,$,U,Q)=>{for(let X=0;X<Q;X++){const lt=y(L,Y,st),nt=(X%2===0?-1:1)*($-y(L,.28,.8)),ot=Math.round(y(L,7,15));for(let O=0;O<ot;O++){const tt=Math.pow(L(),.7)*y(L,.16,.32),it=L()*Math.PI*2,rt=lt+Math.cos(it)*tt*1.6,ct=Math.max(-$+.22,Math.min($-.22,nt+Math.sin(it)*tt)),ft=J.ox+J.ax*rt+J.cx*ct,gt=J.oz+J.az*rt+J.cz*ct;if(L()<.72)xe(M,ft,U+.006+O*4e-4,gt,-Math.PI/2+y(L,-.3,.3),L()*6.3,y(L,-.25,.25),y(L,.075,.11),Wo(L).multiplyScalar(y(L,1,1.3)));else{const yt=L()<.5?new ue(y(L,.5,.62),y(L,.33,.42),y(L,.1,.15)):new ue(y(L,.32,.42),y(L,.2,.26),y(L,.08,.12));xe(S,ft,U+.02,gt,-Math.PI/2+y(L,-.7,.7),L()*6.3,y(L,-.9,.9),y(L,.11,.16),yt)}}}})(po,1,ls-.3,N0,b0,3)}const w0=[],se=()=>{if(!w0.length)return;const D=Xt(31702974),L=new at,Z=Math.atan2(-Te.ax,-Te.az);for(let J=0;J<Math.round(1888*_);J++){const[Y,st]=w0[J%w0.length];L.lerpVectors(Y,st,y(D,.06,1));const[$,U]=me(Te,L.x,L.z),Q=Math.min(.79+$,-.18-$,-U-.97),X=Math.min(y(D,.122,.202),.83*Q),lt=(D()<.21?new ue(.117,.17,.072):new ue(.057,.094,.053)).multiplyScalar(y(D,.72,1.56)),ht=Z+y(D,-1.3,1.3);Uo.set(y(D,.92,2.97),ht,y(D,-1.06,1.06),"YXZ"),J0.set(X*y(D,1.46,1.87),X,X),h.add(K0.compose(L,Qo.setFromEuler(Uo),J0),lt)}},we=(D,L,Z)=>{const J=D<0,Y=Xt(J?2363:2974),st=Xt(J?29742363:23632974),$=(lt,ht,nt)=>{const[ot,O]=pt(Te,lt,D*ht);return new at(ot,nt,O)},U=[],Q=(lt,ht,nt,ot=0)=>{T(lt.x,lt.y,lt.z,ht.x,ht.y,ht.z,nt,nt*.72);for(let O=0;O<ot;O++){const tt=lt.clone().lerp(ht,(O+y(Y,.27,.99))/ot),[it,rt]=me(Te,tt.x,tt.z),ct=it>.301,ft=rt*D<1.048,gt=rt*D+y(Y,ft?-.185:-.121,.132),bt=!J&&tt.y<2.64&&!ft?Math.max(1.159,gt):gt,yt=it+y(Y,-.087,.104),Gt=ct?tt.y-y(Y,.05,.151):ft?Math.max(lo.gateway.top+.155-.145*(bt/.98)**2,tt.y+y(Y,.036,.104)+.065*Math.sin(8*rt)**4):tt.y+y(Y,-.108,.143),Mt=$(ct?y(Y,.32,.383):!J&&bt>1.19?Math.min(yt,-.03):yt,bt,Gt);T(tt.x,tt.y,tt.z,Mt.x,Mt.y,Mt.z,.0034,.0014),U.push([tt,Mt,Y()<.4&&Mt.y>2.25])}return ht};if(J){const lt=Q($(-.198,1.74,0),$(-.202,1.81,.52),.043),ht=Q(lt,$(-.216,1.762,.937),.031),nt=Q(ht,$(-.213,1.32,1.32),.021),ot=Q(nt,$(-.223,1.22,1.87),.013),O=Q(ot,$(-.152,1.31,2.285),.011),tt=Q(ht,$(-.224,1.914,1.56),.022),it=Q(tt,$(-.205,1.745,2.285),.013),rt=Xt(31702363),ct=(xt,qt,Wt)=>{const mt=Q(xt,$(y(rt,-.509,-.431),qt,Wt),.011);for(let Pt=0;Pt<8;Pt++){const St=Pt*2.4+rt(),$t=$(y(rt,-.611,-.376),Math.max(1.089,qt+y(rt,.184,.342)*Math.cos(St)),Wt+y(rt,.174,.331)*Math.sin(St)),Rt=xt.clone().lerp(mt,y(rt,.71,1));w0.push([Rt,Q(Rt,$t,.005)])}};ct(nt,1.41,1.597),ct(ot,1.306,1.911),ct(O,1.772,2.134),ct(it,2.254,2.112),ct(tt,1.858,1.711),ct(tt,2.276,1.473),ct(tt,2.649,1.884),ct(ht,2.115,1.034);const ft=Q(lt,$(-.291,2.11,.753),.023),gt=Q(ft,$(-.32,2.387,1.052),.015),bt=Q(gt,$(-.244,2.566,1.665),.011);ct(gt,2.37,1.085),ct(bt,2.535,1.637),ct(it,2.034,1.927),ct(nt,1.706,1.551),Q(it,$(.05,1.376,2.37),.009,8),Q(it,$(.13,2.153,2.28),.008,7);const yt=Q(O,$(.064,1.128,2.62),.01,6),Gt=Q(yt,$(.241,1.462,2.435),.008,6);Q(Gt,$(.277,1.124,2.205),.006,7),Q(yt,$(-.021,1.345,2.712),.007,5);let Mt=yt;for(const xt of[.932,.745,.556,.367,.178,-.011,-.2]){const qt=lo.gateway.top+.08-.145*(xt/.98)**2;Mt=Q(Mt,$(.187+.012*Math.sin(xt*6),xt,qt+.009),.009,3),xt===.745&&Q(Mt,$(.383,.619,2.629),.004,3)}}else{const lt=Q($(-.191,1.43,0),$(-.192,1.356,.72),.023),ht=Q(lt,$(-.193,1.536,1.53),.018),nt=Q(ht,$(-.22,1.295,2.231),.013),ot=Q(nt,$(.005,1.16,2.555),.011,8);Q(ot,$(.091,1.167,2.353),.008,5),Q(ot,$(.015,1.576,2.68),.009,6);const O=Q(ot,$(.176,.924,2.516),.007,2),tt=Q(O,$(.197,.705,2.567),.006,3);Q(tt,$(.337,.34,2.65),.005,2),Q(nt,$(-.122,1.77,2.448),.008,6),Q(nt,$(.025,1.181,2.289),.007,6)}const X=new at;for(let lt=0;lt<L;lt++){const[ht,nt]=U[lt%U.length];X.lerpVectors(ht,nt,y(st,.195,1));const ot=Qe(st,lt%5?1:2).multiplyScalar(y(st,.62,1.28)),[O,tt]=me(Te,X.x,X.z),it=Math.abs(tt)<1.106&&O<.329,rt=it?y(st,.66,1.257):y(st,.45,2.67);xe(h,X.x,X.y,X.z,rt,lt*2.4,y(st,-.39,.39),y(st,.059,it?.105:.128),ot)}for(let lt=0;lt<Z;lt++){const[ht,nt,ot]=U[lt%U.length],O=ot&&st()<(J?.67:.48);X.lerpVectors(ht,nt,y(st,O?.78:.68,1));const tt=O?new ue(y(st,.26,.55),y(st,.012,.04),y(st,.17,.38)):Qe(st,1).multiplyScalar(y(st,.44,1));xe(u,X.x,X.y,X.z,st()*6,st()*6,st()*6,y(st,.021,O?.043:.05),tt)}},_e=[];for(const D of o.climbers){const L=D.q[0]-D.p[0],Z=D.q[1]-D.p[1],J=Math.hypot(L,Z);if(J<1)continue;const Y=L/J,st=Z/J,[$,U]=fs(...D.p),Q=$>29&&$<29.6&&U<-1.7&&U>-2.1,X=D.p[0]===-184.28&&D.p[1]===9.32&&D.q[0]===-187.71&&D.q[1]===11.38;if(D.shadeHost){const ct=mo.climbers.find(Pt=>Pt.id==="np-bougainvillea-3"),[ft,gt]=ct.at,bt=(Pt,St,$t)=>new at(ft+Y*Pt+D.n[0]*$t,St,gt+st*Pt+D.n[1]*$t),yt=(Pt,St,$t)=>T(Pt.x,Pt.y,Pt.z,St.x,St.y,St.z,$t,.8*$t),Gt=Xt(42205),Mt=Xt(42204);let xt=bt(0,Zn-.05,.08);const qt=bt(-.04,1.04,.41);yt(xt,qt,.039),xt=qt;const Wt=ct.from,mt=19;for(let Pt=0;Pt<=mt;Pt++){const St=Pt/mt,$t=Wt+St*(ct.height-Wt-.19),Rt=bt(.102*Math.sin(9*St),$t,.425+.028*Math.sin(19*St));yt(xt,Rt,.037-.027*St),xt=Rt;for(const Yt of[-1,1]){const le=Ce.smoothstep($t,3.69,4.15),ce=Yt<0?.52:.58,Ee=Ce.lerp(ce,ct.spread*.5-.11,le),Re=y(Gt,-.12,.18),Ze=bt(Yt*y(Gt,.04,Ee*.57),$t+Re,.49);yt(Rt,Ze,.012);const ke=$t>3.7?.63:.23;for(let Ve=0;Ve<7;Ve++){const s0=Math.min(.14+le*.15,ct.height-$t-.03),d0=bt(Yt*y(Gt,.02,Ee),$t+y(Gt,-.21,s0),y(Gt,.49,.8));yt(Ze,d0,.005);const c0=Gt()<ke;for(let f0=0;f0<Math.ceil(14*_);f0++){const v0=f0%4===0?Rt.clone().lerp(Ze,Mt()):Ze.clone().lerp(d0,Mt());xe(h,v0.x,v0.y,v0.z,Mt()*6,f0*2.4,Mt()*6,y(Mt,.082,.152),Qe(Mt,1)),c0&&f0%2===0&&(v0.lerp(d0,y(Mt,.72,.97)),xe(u,v0.x,v0.y,v0.z,Mt()*6,f0*2.4,Mt()*6,y(Mt,.041,.069),Wo(Mt)))}}}}}const lt=D.shadeHost||X||$>8&&$<26.1&&Math.abs(U)<2.3||Q||D.hidden||oh(D.p,D.q)||Rh(D.p,D.q)==="traced"?Ot():void 0,[ht,nt]=me(be,...D.p),ot=Math.hypot(ht+3.384,nt-2.459)<.05&&Math.abs(J-17.1)<.05&&Math.abs(D.top-1.95)<.01,[O,tt]=me(vo,...D.p),it=Math.abs(O-1.205)<.02&&Math.abs(tt+1.261)<.02,rt=Math.max(1,Math.floor(J/3.2));for(let ct=0;ct<rt;ct++){if(a()>.8&&D.base===void 0)continue;const ft=(ct+.5)*(J/rt)+(D.base===void 0?y(a,-.6,.6):0),gt=D.base===void 0?y(a,1.4,2.6):J,bt=D.p[0]+Y*(D.stemAt??ft)+D.n[0]*.12,yt=D.p[1]+st*(D.stemAt??ft)+D.n[1]*.12;if(n(bt,yt,.05))continue;const Gt=ot&&ct===0?Ot():void 0,Mt=D.top===2.42&&D.base===1.65&&Math.abs(me(Te,...D.p)[0]-.16)<.001,xt=h.mats.length,qt=u.mats.length,Wt=Mt?os([x,h.mats,h.cols,u.mats,u.cols]):void 0,mt=0;T(bt-D.n[0]*.06,mt,yt-D.n[1]*.06,bt-D.n[0]*.04,D.top*.7,yt-D.n[1]*.04,.045,.028);for(let St=0;St<2;St++){const $t=y(a,-.5,.5);a(),T(bt-D.n[0]*.04,D.top*.45,yt-D.n[1]*.04,bt+Y*$t-D.n[0]*.03,D.top-y(a,.3,.6),yt+st*$t-D.n[1]*.03,.018,.01)}const Pt=Math.round(gt*62*_);for(let St=0;St<Pt;St++){const $t=y(a,-.5,.5)*gt,Rt=Math.pow(a(),.7),Yt=D.top+.2-Rt*(D.base===void 0?Math.min(2.4,D.top*.85):D.top-D.base)*(.55+.45*Math.cos($t*1.4));if(Yt<.25)continue;const le=.08+y(a,0,.3)*(1-Rt*.6)+(Yt>D.top-.25?y(a,-.35,.05):0),ce=y(a,.14,.26),Ee=a(),Re=Math.round(y(a,14,26)),Ze=Wo(a);Ee<.25&&Ze.setRGB(y(a,.42,.55),y(a,.01,.03),y(a,.08,.14));for(let ke=0;ke<Re+14;ke++){const Ve=y(a,-1,1)*ce,s0=y(a,-1,.6)*ce,d0=y(a,-.4,1)*ce;let c0=D.p[0]+Y*(ft+$t+Ve)+D.n[0]*(le+d0);const f0=Yt+s0;let v0=D.p[1]+st*(ft+$t+Ve)+D.n[1]*(le+d0);if(f0<.15||n(c0,v0,-.05)&&f0<2)continue;if(D.copingTop!==void 0&&f0<D.copingTop+.13){const X0=le+d0-.15,co=(Math.hypot(X0,.05)-X0)/2;c0+=D.n[0]*co,v0+=D.n[1]*co}const D0=it&&me(vo,c0,v0)[0]<1.99?os([h.mats,h.cols,u.mats,u.cols]):void 0;if(ke<Re){const X0=Ze.clone().multiplyScalar(y(a,.8,1.15));xe(u,c0,f0,v0,a()*6,a()*6,a()*6,y(a,.045,.07),X0)}else xe(h,c0,f0,v0,a()*6,a()*6,a()*6,y(a,.08,.12),Qe(a,1));D0==null||D0()}}if(Wt){const St=h.mats.length-xt,$t=u.mats.length-qt;Wt(),we(Math.sign(me(Te,...D.p)[1]),St,$t)}for(const St of[1.2,2,2.8]){if(D.base!==void 0||St>D.top-.15||St<mt+.3)continue;const $t=D.p[0]+Y*ft+D.n[0]*.035,Rt=D.p[1]+st*ft+D.n[1]*.035,[Yt,le]=me(ve,$t,Rt),ce=Math.abs(Y*ve.ax+st*ve.az)*(gt/2+.2);le>1.5&&le<2.6&&Yt+ce>26.8&&Yt-ce<31.1||g.obox($t,Rt,Y,st,gt+.4,.008,St-.004,St+.004)}Gt==null||Gt(),I.push({x:bt,z:yt,kind:"cicada"})}if(ot){const ct=Xt(2203),ft=Xt(22033),gt=Math.atan2(D.n[0],D.n[1]),bt=(yt,Gt,Mt,xt=!1)=>{const qt=Ft(yt.map(([mt,Pt],St)=>{const[$t,Rt]=me(be,D.p[0]+Y*mt+D.n[0]*.094,D.p[1]+st*mt+D.n[1]*.094);return[$t,Rt,Pt,Gt*.79**St]})),Wt=yt[0][0]>2.5;for(let mt=Mt;mt<yt.length;mt++)for(let Pt=0;Pt<4;Pt++){const St=qt.getPoint((mt-1+(Pt+.85)/4)/(yt.length-1)),$t=(Pt%2?-1:1)*y(ft,.041,.133),Rt=y(ft,.014,.06),Yt=St.clone().add(new at(Y*$t+D.n[0]*Rt,y(ft,-.17,.08),st*$t+D.n[1]*Rt));T(St.x,St.y,St.z,Yt.x,Yt.y,Yt.z,.005,.0018,P);for(let le=0;le<Math.round(17*_);le++){const{x:ce,y:Ee,z:Re}=St.clone().lerp(Yt,ct());xt&&le%5===0&&xe(u,ce,Ee,Re,ct()*6,ct()*6,ct()*6,.051,Wo(ct));const Ze=le%3?2.68:.42;xe(h,ce,Ee,Re,Ze+y(ct,-.24,.24),gt+y(ct,-.42,.42),y(ct,-1.18,1.18),y(ct,.094,Wt?.188:.158),Qe(ct,1).multiplyScalar(y(ct,.21,Wt?.57:.76)))}}};bt([[1.04,-.025],[1.13,.45],[1.27,.9],[1.5,1.12],[1.79,1.16],[2,1.46],[1.96,1.94]],.056,5),bt([[1.27,.9],[1.12,1.32],[.86,1.69],[.53,1.92]],.035,3),bt([[1.13,.45],[.86,.69],[.84,1.12],[.89,1.56],[.68,1.91]],.027,4),bt([[.53,1.92],[.43,2.02],[.31,1.95],[.25,1.72]],.018,1,!0),bt([[1.79,1.16],[1.58,1.32],[1.46,1.57],[1.32,2.06]],.019,2),bt([[1.96,1.94],[2.18,2.02],[2.21,1.7],[2.13,1.46]],.015,1),bt([[3.23,-.025],[3.36,.33],[3.64,.48],[3.71,.84],[3.69,1.37],[3.71,1.78],[3.71,2.05]],.044,3),bt([[3.64,.48],[3.51,.69],[3.25,.76],[3.18,1.17],[3.2,1.58],[3.14,1.87]],.024,3),bt([[3.25,.76],[3.49,1.03],[3.67,1.37],[3.71,1.78]],.019,2),bt([[3.71,1.78],[3.47,1.88],[3.24,1.96],[3.03,1.84]],.022,1),bt([[3.69,1.37],[3.55,1.58],[3.37,1.4],[3.45,1.12]],.016,1),bt([[3.71,1.78],[3.6,1.94],[3.71,1.97],[3.69,1.82]],.016,1)}if(lt==null||lt(),X)for(const ct of[1,-1]){const ft=ct<0,gt=ft?"np-bougainvillea-1":"np-bougainvillea-2",bt=mo.climbers.find(St=>St.id===gt),[yt,Gt]=bt.at,Mt=Xt(fn(gt)),xt=Xt(fn(gt+"-leaves")),qt=(St,$t,Rt)=>new at(yt+Y*ct*St+D.n[0]*Rt,$t,Gt+st*ct*St+D.n[1]*Rt),Wt=(St,$t,Rt)=>T(St.x,St.y,St.z,$t.x,$t.y,$t.z,Rt,.78*Rt);let mt=qt(0,So-.04,.108);const Pt=22;for(let St=0;St<Pt;St++){const $t=.58+(bt.height-.72)*St/(Pt-1);if($t<So+.32)continue;const Rt=$t>2.67&&$t<3.98,Yt=Rt?(ft?.024:-.114)+.018*Math.sin(St*1.44):.095+.05*Math.sin(St*.81),le=qt(Yt,$t,.12+.02*Math.cos(St));if(Wt(mt,le,.038-.025*St/Pt),mt=le,Rt){_e.push({joint:le,side:ct,node:qt});continue}const ce=$t>3.98,Ee=ce?ft?.98:.85:.52,Re=qt(y(Mt,.08,Ee*.67),$t+.05,ce?.35:.28);Wt(le,Re,.011);const Ze=$t>(ft?3.9:3.1)||$t>1.7&&Mt()<.19;for(let ke=0;ke<(ce?28:14);ke++){const Ve=qt(y(Mt,.03,Ee),$t+y(Mt,-.17,ce?.23:.14),ce?y(Mt,.46,.82):y(Mt,.32,.67));Wt(Re,Ve,.004);for(let s0=0;s0<Math.ceil(10*_);s0++){const d0=Re.clone().lerp(Ve,xt());if(xe(h,d0.x,d0.y,d0.z,xt()*6,xt()*6,xt()*6,y(xt,.075,.124),Qe(xt,1)),Ze&&s0%2===0){const c0=Re.clone().lerp(Ve,y(xt,.72,1));xe(u,c0.x,c0.y,c0.z,xt()*6,xt()*6,xt()*6,y(xt,.044,.061),Wo(xt))}}}}}}const Me=(D,L,Z,J,Y)=>{const st=D===-168.46&&L===11.7&&!tc(D,L);if(!st&&n(D,L,.3))return;const $=Xt(Math.round(D*1009+L*1709)),U=Xt(Math.round(L*1777+D*379)),Q=new at(D+y($,-.14,.14),Z*.49,L+y($,-.14,.14)),X=D===-193.2&&L===20.6?So-.04:st?-.02:0;T(D,X,L,Q.x,Q.y,Q.z,.16,.11);const lt=Y?6:5;for(let ht=0;ht<=lt;ht++){const nt=ht*2*Math.PI/lt+y($,-.25,.25),ot=ht===lt?0:J*y($,.36,.52),O=new at(D+Math.cos(nt)*ot,Z*(ht===lt?.87:y($,.65,.78)),L+Math.sin(nt)*ot);st&&(O.y=4.56+.42*(O.y-4.56)),T(Q.x,Q.y,Q.z,O.x,O.y,O.z,.084,.043);for(let tt=0;tt<6;tt++){const it=nt+tt*2.4,rt=J*y($,.11,.27),ct=O.clone().add(new at(rt*Math.cos(it),J*y($,-.025,.21),rt*Math.sin(it)));T(O.x,O.y,O.z,ct.x,ct.y,ct.z,.034,.012);const ft=J*y($,.14,.21);q(ct.x,ct.y,ct.z,ft*(st?.68:.82),st?.71:.84);for(let gt=0;gt<18;gt++){const bt=gt*2.4+it,yt=(gt+.5)/9-1,Gt=Math.sqrt(1-yt*yt),Mt=new at(Math.cos(bt)*Gt,yt*.84,Math.sin(bt)*Gt).multiplyScalar(ft),xt=ct.clone().addScaledVector(Mt,.53),qt=ct.clone().add(Mt);st&&(qt.y-=.19*Gt*Gt),T(ct.x,ct.y,ct.z,qt.x,qt.y,qt.z,.011,.004);for(let Wt=0;Wt<Math.ceil(6+6*_);Wt++){const mt=qt.clone().lerp(xt,U()*.42);xe(h,mt.x,mt.y,mt.z,y(U,.55,2.25),Math.PI/2-bt+y(U,-1.35,1.35),y(U,-.75,.75),y(U,.1,.18),st?Qe(U,2).multiplyScalar(1.28):Qe(U,tt%3===0?2:0))}}}}j.push({x:D,z:L,r:.3}),I.push({x:D,z:L,kind:"cicada"})},De=(D,L,Z,J,Y)=>{const st=Xt(Math.round(D*1009+L*1709)),$=Xt(Math.round(L*1777+D*379)),U=(ot,O,tt,it)=>T(ot.x,ot.y,ot.z,O.x,O.y,O.z,tt,it,P),Q=new at(D,0,L),X=new at(D+Y[0],Z*.4,L+Y[1]),lt=Q.clone().lerp(X,.5).add(new at(-Y[0]*.12,0,-Y[1]*.12));U(Q,lt,.17,.145),U(lt,X,.145,.125);const ht=(ot,O,tt,it,rt)=>{const ct=Qe($,rt?0:2).multiplyScalar(1.4);xe(v,ot.x,ot.y,ot.z,tt,O,y($,-.45,.45),it*y($,.85,1.25),ct)},nt=7;for(let ot=0;ot<nt;ot++){const O=ot===nt-1,tt=ot*2*Math.PI/(nt-1)+y(st,-.25,.25),it=(ft,gt,bt=tt)=>new at(X.x+Math.cos(bt)*ft*J,gt*Z,X.z+Math.sin(bt)*ft*J),rt=it(O?.05:.2,y(st,.56,.61)),ct=it(O?.1:y(st,.42,.5),y(st,.72,.8));U(X,rt,.082,.056),U(rt,ct,.056,.032);for(let ft=0;ft<7;ft++){const gt=tt+(O?ft*.9:(ft-3)*.23)+y(st,-.1,.1),bt=O?y(st,.12,.4):ft%2?y(st,.52,.72):y(st,.74,.93),yt=it(bt,.97-.4*bt*bt+y(st,-.07,.06),gt),Gt=rt.clone().lerp(ct,y(st,.45,1)),Mt=Gt.clone().lerp(yt,.55).add(new at(0,.05*Z,0));U(Gt,Mt,.024,.015),U(Mt,yt,.015,.006);const xt=Math.ceil(10+8*_);for(let qt=0;qt<xt;qt++){const Wt=Math.sqrt((qt+.5)/xt),mt=Wt<.5?Gt.clone().lerp(Mt,Wt*2):Mt.clone().lerp(yt,Wt*2-1);ht(mt,-Math.PI/2-gt+y($,-1.5,1.5)*(1.25-.6*Wt),y($,-.55,.3)-.4*Wt,1.55,qt%3===0)}}}j.push({x:D,z:L,r:.3}),I.push({x:D,z:L,kind:"cicada"})},Ie=(D,L,Z)=>{const J=D+y(a,-.4,.4),Y=L+y(a,-.4,.4);T(D,0,L,J,Z,Y,.26,.2,A),T(J,Z-.6,Y,J,Z+.15,Y,.3,.34,A);const st=26;for(let $=0;$<st;$++){const U=$%3===0,Q=U?y(a,.35,.75):y(a,-.45,.1),X=$*2.399+a()*.25;xe(c,J,Z+(U?.12:0),Y,Q,X,y(a,-.15,.15),(U?.75:1)*y(a,.9,1.15),Qe(a,2))}j.push({x:D,z:L,r:.35})},Ge=(D,L,Z)=>{T(D,0,L,D,Z*.3,L,.12,.1);const J=new Lo(.06,.5,Z-.7,10,6),Y=J.getAttribute("position");for(let $=0;$<Y.count;$++){const U=Y.getY($)/(Z-.7)+.5,Q=Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*.5+.04,X=Math.atan2(Y.getZ($),Y.getX($)),lt=Q*(.9+.15*Math.sin(X*5+U*9));Y.setXYZ($,Math.cos(X)*lt,Y.getY($),Math.sin(X)*lt)}J.computeVertexNormals(),J.translate(D,.7+(Z-.7)/2,L),w.push(J);const st=Math.round(1700*_);for(let $=0;$<st;$++){const U=a(),Q=.6+U*(Z-.6),X=.55*Math.sin(Math.min(1,(1-U)*1.25)*Math.PI*.5)*(.85+.25*a())+.05,lt=a()*Math.PI*2;xe(i,D+Math.cos(lt)*X,Q,L+Math.sin(lt)*X,y(a,-1.2,0),lt+Math.PI/2,y(a,-.5,.5),y(a,.13,.18),Qe(a,1))}},[We,Ue]=pt(be,-2.93,-.24);if(!n(We,Ue,.3)){const D=Xt(22031),L=X=>{const lt=Ft(X),ht=P[P.length-1],{radialSegments:nt,tubularSegments:ot}=ht.parameters,O=ht.getAttribute("position"),tt=O.count-nt-1,it=new uo,rt=[];for(let ct=1;ct<nt-1;ct++)rt.push(0,ct+1,ct);return it.setFromPoints(Array.from({length:nt},(ct,ft)=>new at().fromBufferAttribute(O,tt+ft))),it.setIndex(rt),it.computeVertexNormals(),P.push(it),{limb:lt,steps:ot,tube:ht}},{tube:Z}=L([[-2.93,-.24,0,.154],[-2.92,-.24,.32,.096],[-2.96,-.18,1.14,.107],[-2.91,-.14,1.98,.117],[-2.94,-.07,2.25,.099],[-2.86,.36,2.56,.051],[-2.84,.58,2.95,.018]]),J=Z.getAttribute("position"),Y=Z.getAttribute("normal"),st=Z.getAttribute("uv");for(let X=0;X<J.count;X++){const lt=J.getY(X),ht=Y.getX(X),nt=Y.getZ(X),ot=ht*be.cx+nt*be.cz,O=ht*be.ax+nt*be.az;if(st.setXY(X,-2+.112*O,.112*ot),lt<=.01||lt>=1.95)continue;const tt=(ct,ft)=>1-Ce.smoothstep(Math.abs(lt-ct),0,ft),it=.025*tt(.68,.66)-.017*tt(1.42,.49),rt=.021*tt(.11,.21)+.009*tt(.79,.17)+(.009+.021*Math.max(0,O+.35*ot))*tt(1.26,.24)+.012*tt(1.8,.15);J.setXYZ(X,J.getX(X)+ht*rt+be.cx*it,lt,J.getZ(X)+nt*rt+be.cz*it)}L([[-2.91,-.14,1.98,.101],[-2.88,-.49,2.21,.09],[-2.86,-.88,2.33,.084],[-2.81,-1.04,2.31,.067]]),L([[-2.86,-.88,2.33,.058],[-2.77,-.86,2.41,.055],[-2.69,-.94,2.42,.044]]),L([[-2.94,-.07,2.25,.086],[-2.92,-.14,2.58,.07],[-2.98,-.11,2.95,.046]]),L([[-2.86,.36,2.56,.063],[-2.86,.65,2.66,.059],[-2.88,.91,2.86,.043]]);const $=Xt(22034),U=new at,Q=(X,lt,ht)=>{const{limb:nt,steps:ot}=L([X,lt,ht]),O=[];for(let it=0;it<11;it++){const rt=nt.getPointAt(1-Math.floor((10-it)/2)/ot),ct=it*2.4+D(),ft=y(D,.083,.235),gt=rt.clone().add(new at(ft*Math.sin(ct),y(D,-.08,.2),ft*Math.cos(ct)));T(rt.x,rt.y,rt.z,gt.x,gt.y,gt.z,.009,.003,P),O.push([rt,gt])}const tt=Math.round(162*_)+Math.round(59*_);for(let it=0;it<tt;it++){const[rt,ct]=O[it%O.length];U.lerpVectors(rt,ct,y($,.56,1));const ft=Math.atan2(ct.x-rt.x,ct.z-rt.z)+2.4*Math.floor(it/O.length),gt=Ce.smoothstep(U.y,2.58,3.32),bt=Qe($,1).multiplyScalar(y($,.24,.55)+.19*gt);bt.r*=1.1,bt.b*=1.94,xe(h,U.x,U.y,U.z,y($,.9,2.67),ft,y($,-.72,.72),y($,.13,.222),bt)}};Q([-2.88,-.49,2.21,.053],[-2.91,-.77,2.77,.039],[-2.85,-1.42,2.95,.014]),Q([-2.92,-.14,2.58,.062],[-2.89,-.55,2.95,.05],[-2.94,-.92,3.35,.023]),Q([-2.89,-.55,2.95,.032],[-2.73,-.93,2.87,.024],[-2.52,-1.1,3.17,.012]),Q([-2.92,-.14,2.58,.041],[-2.72,-.41,3.1,.031],[-2.53,-.54,3.28,.009]),Q([-2.98,-.11,2.95,.038],[-3.02,.09,3.17,.022],[-2.87,-.16,3.48,.01]),Q([-2.94,-.07,2.25,.044],[-2.66,.11,2.97,.034],[-2.63,.29,3.25,.011]),Q([-2.86,.36,2.56,.042],[-2.76,.53,3.06,.026],[-2.65,.68,3.35,.01]),Q([-2.86,.65,2.66,.033],[-2.93,.85,3.02,.02],[-2.84,1.08,3.19,.007]),Q([-2.88,.91,2.86,.036],[-2.83,1.18,2.79,.023],[-2.8,1.61,2.78,.009]),Q([-2.88,.91,2.86,.034],[-2.62,1.19,3.12,.019],[-2.45,1.4,3.35,.009])}Me(-149.3,37,4.6,2.6,!0),Me(-147.2,42.8,4.2,2.4,!0),Me(-168.46,11.7,6,3.4,!1),Me(-163,15.9,5.2,3,!1);{const Z=25*Math.PI/180,J=($,U,Q)=>new at(-175.35+$*Math.cos(Z)+Q*Math.sin(Z),Zn+U,7-$*Math.sin(Z)+Q*Math.cos(Z)),Y=($,U=!1)=>{const Q=$.map(([bt,yt,Gt])=>J(bt,yt,Gt)),X=Q.length-1,lt=24,ht=[],nt=[],ot=new at,O=new at(0,1,0),tt=(bt,yt,Gt,Mt,xt=!1)=>{const qt=new at(1,0,0).cross(yt).normalize(),Wt=yt.clone().cross(qt),mt=ht.length;for(let Pt=0;Pt<lt;Pt++){const St=2*Math.PI*Pt/lt,$t=St+.24*Mt+.09*Math.sin(3*Mt);ot.copy(Wt).multiplyScalar(Math.cos(St)).addScaledVector(qt,Math.sin(St));const Rt=Math.pow(.5+.5*Math.cos(7*$t+Math.sin(3*St)),4),Yt=Math.hypot(2.65*Math.sin(.5*(St-1.25-.42*Math.sin(Mt))),4.3*(Mt-X*.62)),le=.16*(1-Ce.smoothstep(Yt,.05,.59)),ce=.037*Math.sin(3*$t)+.023*Math.sin(5*$t+.8),Ee=U?(1-Ce.smoothstep(Mt,.12,.97))*(.14+.105*Math.cos(5*$t)):0,Re=U?0:Ce.smoothstep(Mt,X-.95,X-.1)*(1-Ce.smoothstep(Mt,X+.22,X+.75))*(.36+.115*Math.sin(4*St+Q[X].x)+.08*Math.cos(7*$t))*Math.max(0,1+Math.min(0,ot.z)*3),Ze=Gt*((xt?1:.935+ce-.128*Rt-le)+Ee+Re);if(ht.push(bt.clone().addScaledVector(ot,Ze)),!mt)continue;const ke=mt+Pt,Ve=mt+(Pt+1)%lt;nt.push(ke-lt,ke,Ve,ke-lt,Ve,Ve-lt)}};for(let bt=0;bt<=X*6;bt++){const yt=bt/6,Gt=Math.min(X-1,Math.floor(yt)),Mt=Q[Gt].clone().lerp(Q[Gt+1],yt-Gt),xt=Q[Gt+1].clone().sub(Q[Gt]).normalize();bt===X*6?xt.copy(O):Gt>0&&bt%6===0&&xt.add(Q[Gt].clone().sub(Q[Gt-1]).normalize()).normalize();const qt=Ce.lerp($[Gt][3],$[Gt+1][3],yt-Gt);tt(Mt,xt,qt,yt)}const it=Q[X],rt=$[X][3],ct=(bt,yt)=>tt(it.clone().addScaledVector(O,bt*rt),O,yt*rt,X+bt,!0);U?(ct(.45,.835),ct(.86,.49)):(ct(.38,.9),ct(.7,.71),ct(.77,.59),ct(.69,.49));const ft=new uo().setFromPoints(ht);ft.setIndex(nt),ft.computeVertexNormals(),x.push(ft);const gt=(bt,yt)=>{const Gt=new uo().setFromPoints(bt),Mt=[];for(let xt=1;xt<lt-1;xt++)Mt.push(0,yt?xt:xt+1,yt?xt+1:xt);return Gt.setIndex(Mt),Gt.computeVertexNormals(),Gt};if(x.push(gt(ht.slice(0,lt),!0)),(U?x:Lt).push(gt(ht.slice(-lt),!1)),!U&&rt>.12){const bt=it.x<-175.35,yt=new at(bt?-.62:.37,bt?.04:.21,1).normalize(),Gt=it.clone().lerp(Q[X-1],bt?.28:.13),Mt=Gt.clone().addScaledVector(yt,1.59*rt),xt=Mt.clone().addScaledVector(yt,.13*rt);T(Gt.x,Gt.y,Gt.z,Mt.x,Mt.y,Mt.z,.86*rt,.61*rt),T(Mt.x,Mt.y,Mt.z,xt.x,xt.y,xt.z,.61*rt,.44*rt);const qt=new _l(.53*rt,14);qt.applyQuaternion(new Gs().setFromUnitVectors(new at(0,0,1),yt));const Wt=Mt.clone().addScaledVector(yt,.09*rt);Lt.push(qt.translate(Wt.x,Wt.y,Wt.z))}};Y([[0,-.06,0,.24],[.03,.35,.02,.18],[.06,.8,.04,.16],[.04,1.25,.02,.15],[.02,1.65,0,.17]],!0),Y([[.02,1.55,0,.14],[-.16,1.95,.04,.125],[-.36,2.4,.08,.11],[-.54,2.85,.1,.12],[-.62,3.05,.11,.135]]),Y([[-.3,2.25,.06,.085],[-.48,2.48,-.1,.075],[-.62,2.68,-.18,.09]]),Y([[.02,1.55,0,.145],[.18,2,-.02,.13],[.32,2.5,-.05,.115],[.45,2.98,-.04,.125],[.54,3.28,-.02,.14]]),Y([[.28,2.38,-.04,.09],[.18,2.75,.14,.08],[.14,3.02,.22,.095]]);const st=Xt(122205);for(const[$,U,Q,X]of[[-.62,3.05,.11,.135],[.54,3.28,-.02,.14],[.14,3.02,.22,.095]]){const lt=J($,U,Q);for(let ht=0;ht<16;ht++){const nt=ht*2.4;xe(h,lt.x+X*.68*Math.cos(nt),lt.y+X*.68,lt.z+X*.68*Math.sin(nt),y(st,.2,1.4),nt,0,y(st,.07,.14),Qe(st,2))}}j.push({x:-175.35,z:7,r:.3}),I.push({x:-175.35,z:7,kind:"cicada"})}Me(-158.37,62.56,4,2.2,!0),Me(-139,47,5,3,!1),Me(-166.5,79.7,4.2,2.4,!0);const wt=Ot();Ie(-188.4,75.6,9),wt();for(const[D,L,Z]of[[-197.6,59.5,12],[-186,31,11.5],[-136,30,12.5],[-171.4,92.24,10.5],[-152,90,12]])Ie(D,L,Z);const Nt=Ot();Ie(-190,12,10),Ge(-187.5,22,9),Ge(-187,18,8.5),Nt(),Me(-193.2,20.6,5.7,3.6,!1);for(const[D,L,Z]of[[-133.5,56,8],[-178,86,9.5],[-160.5,70.5,8]])Ge(D,L,Z);const ge=(D,L,Z)=>{for(let Y=0;Y<34;Y++){const st=Y/34,$=.15+st*1.15,U=new ue(y(a,.1,.14),y(a,.2,.25),y(a,.15,.19));xe(d,D,.04,L,-$,Y*2.399+a()*.2,0,Z*(1.05-st*.45)*y(a,.9,1.1),U)}j.push({x:D,z:L,r:.35*Z+.2})},Fe=new uo;{const D=[],L=[],Z=[],J=[0,.09,.17,.29,.38,.48,.61,.69,.78,.86,.93,.975,1],Y=[.018,.07,.129,.163,.174,.183,.18,.177,.17,.152,.127,.084,.009];for(const st of[-1,1]){let $=-1;for(let U=0;U<J.length;U++){const Q=J[U],X=st<0?U===4||U===8:U===6||U===9;for(const lt of X?[-1,1]:[0]){const ht=D.length/3;for(const nt of[0,.48,1]){const ot=st*nt,O=ot*Y[U],tt=Q*(1-Q),it=Q+tt*nt*.18+lt*nt*nt*.014,rt=.39*Q*Q*Q+tt*(.23*nt*nt+.07*ot*Math.sin(19*Q))+.014*lt*nt*nt+.007*(1-nt)*Q;D.push(O,it,rt),L.push(2.5+.5*ot,Q)}if($>=0&&lt!==1)for(let nt=0;nt<2;nt++){const ot=$+nt,O=ht+nt;st>0?Z.push(ot,ot+1,O,O,ot+1,O+1):Z.push(ot,O,ot+1,O,O+1,ot+1)}$=ht}}}Fe.setAttribute("position",new P0(D,3)),Fe.setAttribute("uv",new P0(L,2)),Fe.setIndex(Z),Fe.computeVertexNormals(),Fe.computeBoundingSphere(),Fe.boundingSphere.radius+=.06*Math.hypot(1,.6,1)}const Ne=new oo(Fe,t.leaves),Le=[],He=(D,L,Z=1,J=!1)=>{J&&Le.push([D,L]);for(let Y=0;Y<12;Y++){const st=a()*6.3,$=y(a,.1,.6);if(J){const U=y(a,-.3,.3),Q=y(a,.5,.75)*Z,X=Qe(a,0),lt=Y/11,ht=.29*$+.42*lt,nt=(.73-.45*lt+.19*U)*Z*(D===-178.87?1:.77),ot=Math.sin(ht)*nt,O=D+Math.sin(st)*ot,tt=Math.cos(ht)*nt,it=L+Math.cos(st)*ot;if(T(D,0,L,O,tt,it,.012*Z,.005*Z),xe(d,D,.01,L,ht+.11,st,0,nt*.75,X.clone().lerp(new ue(.18,.13,.045),lt).multiplyScalar(.68)),Y===7||Y===10)continue;Uo.set(ht+.65*lt*lt,st+1.5*U,U,"YXZ"),J0.set(.49+.16*lt,.69-.33*lt,.19+.58*lt).multiplyScalar(Q);const rt=new ue(.37,.43,.23).lerp(new ue(.51,.45,.16),lt);Ne.add(K0.compose(Eo.set(O,tt,it),Qo.setFromEuler(Uo),J0),X.lerp(rt,.81).multiplyScalar(.87+U));continue}T(D,0,L,D+Math.sin(st)*Math.sin($)*.5*Z,Math.cos($)*.5*Z,L+Math.cos(st)*Math.sin($)*.5*Z,.012*Z,.01*Z),xe(d,D+Math.sin(st)*Math.sin($)*.5*Z,Math.cos($)*.5*Z,L+Math.cos(st)*Math.sin($)*.5*Z,-$-.2,st,y(a,-.3,.3),y(a,.5,.75)*Z,Qe(a,0))}for(let Y=0;Y<4;Y++){const st=D+y(a,-.25,.25),$=y(a,.85,1.1)*Z,U=L+y(a,-.25,.25);T(D,0,L,st,$,U,.009*Z,.005*Z),xe(m,st,$,U,0,a()*6,1.4,.06,new ue(.8,.28,.03))}j.push({x:D,z:L,r:.4})},ze=Ot();Ie(-169.9,11.6,5.4),ze();const t0=Ot();Ie(-169.7,28.4,4.3),t0(),He(-178.87,26.5,2.4,!0),He(-178.15,26.19,2.1,!0);const u0=Ot();He(-172.2,28.4),u0(),ge(-178,28.1,.75);const g0=Ot();ge(-183.1,12.5,.9),g0(),ge(-169.4,12.2,.7);const j0=(D,L)=>.75*Math.max(0,Math.abs(D)-.27)+.625*Math.max(0,L-1.28),n0=(D,L,Z,J,Y,st,$=0,U=0,Q=!1)=>{const X=Math.hypot(Z-D,J-L),lt=(Z-D)/X,ht=(J-L)/X,nt=new ts(X-$,Y-.08,st-.1,1,Q?2:1,Q?3:1);if(Q){const O=nt.getAttribute("position");for(let tt=0;tt<O.count;tt++){const it=Math.abs(O.getZ(tt));O.getY(tt)===0&&O.setY(tt,.6),it<.3&&O.setZ(tt,Math.sign(O.getZ(tt))*.27),O.getX(tt)<0&&O.setX(tt,-X/2+j0(O.getZ(tt),O.getY(tt)+(Y-.08)/2))}nt.computeVertexNormals()}if(U>0){const O=nt.getAttribute("position");for(let tt=0;tt<O.count;tt++)O.getX(tt)<0&&O.setX(tt,O.getX(tt)+U)}nt.rotateY(-Math.atan2(ht,lt)),nt.translate((D+Z-$*lt)/2,(Y-.08)/2,(L+J-$*ht)/2),w.push(nt);const ot=Math.round(X*st*260*_);for(let O=0;O<ot;O++){const tt=y(a,0,X-$),it=a();let rt=y(a,-.5,.5)*st,ct=y(a,.05,Y);it<.4?ct=Y+y(a,-.04,.02):rt=(it<.7?-.5:.5)*st+y(a,-.03,.03);let ft=tt;Q&&tt<.45&&(ft=.115+tt*(.45-.115)/.45,ct=Math.min(ct,Y-.083),rt=Ce.clamp(rt,-.347,.347));const gt=tt<U?os([i.mats,i.cols]):void 0;xe(i,D+lt*ft-ht*rt,ct,L+ht*ft+lt*rt,y(a,-1.5,1.5),a()*6.3,y(a,-1,1),.07*y(a,.8,1.2),Qe(a,1)),gt==null||gt()}for(let O=.3;O<X-$;O+=.6)j.push({x:D+lt*O,z:L+ht*O,r:st*.5+.05})};for(const[D,L,Z]of[[-.69,.2,.96],[.2,3.1,1.27],[3.1,12,1.54],[12,19,1.42]]){const J=D<=.2?Ot(!0):void 0,Y=D===3.1?4.75-D:0;n0(...pt(m0,D,1.23),...pt(m0,L,1.23),Z,.59,0,Y);for(let st=D+.28;st<L;st+=.47){const[$,U]=pt(m0,st,1.11),Q=st<D+Y?Ot(!0):void 0;W($,Z-.1,U,.24,95,0,h,.072,{col:()=>new ue(.36,.45,.84),frac:.24,sc:m,size:.043}),Q==null||Q()}J==null||J()}{const D=Xt(22862540),L=new ts(2,2,2,27,9,6).toNonIndexed(),Z=L.getAttribute("position");for(let gt=0;gt<Z.count;gt++){const bt=Z.getX(gt),yt=Z.getY(gt),Gt=Z.getZ(gt),Mt=Ce.smoothstep(yt,.35,1),xt=1-Ce.smoothstep(bt,-1,-.74),qt=1.63+1.49*bt+xt*(.093*Gt*Gt+.06*Mt),Wt=Ce.smoothstep(qt,2.02,3.1),mt=1.29-.15*xt+.044*Math.sin(qt*5+Gt)+.024*Math.cos(13*qt-Gt)-.047*Gt*Gt,Pt=Ce.lerp(mt,1.46,Wt),St=yt===-1?-.01:.24+(Pt-.24)*(.5+.5*yt),$t=Ce.clamp(.235+.2*qt,.425,.835),Rt=1-Ce.smoothstep(St-$t,.03,.35),Yt=1.284+Gt*(.235-.042*Mt-.046*xt)+.013*Math.sin(9*qt+yt),le=Ce.lerp(Yt,1.23+.245*Gt,Wt),ce=Ce.lerp(le,.984+.009*Math.sin(13*qt),Rt*Math.max(0,-Gt)),[Ee,Re]=pt(m0,qt,ce);Z.setXYZ(gt,Ee,St,Re)}L.computeVertexNormals(),w.push(L);const J=new at,Y=new at,st=new at,$=new at,U=new at,Q=new at,X=new at,lt=new H0,ht=new at,nt=new at,ot=Xt(25402286),O=Xt(22862541),tt=new ks(J,Y,st);for(let gt=0;gt<Z.count;gt+=3){J.fromBufferAttribute(Z,gt),Y.fromBufferAttribute(Z,gt+1),st.fromBufferAttribute(Z,gt+2),tt.getNormal($);const bt=-$.x*m0.cx-$.z*m0.cz,yt=-$.x*m0.ax-$.z*m0.az,Gt=Math.max(.08,bt,yt*1.52,$.y*.55),Mt=Math.floor(685*Math.sqrt(_)*tt.getArea()*Gt+D());for(let xt=0;xt<Mt;xt++){X.lerpVectors(J,Y,D()).lerp(st,1-Math.sqrt(D()));const[qt,Wt]=me(m0,X.x,X.z);if(X.y<Math.min(.87,Math.max(.45,.26+.2*qt)))continue;Q.set(0,1,0),Math.abs($.y)>.94&&Q.set(1,0,0),Q.cross($).normalize().applyAxisAngle($,ot()*Math.PI);const mt=Ce.smoothstep(X.y,.58,1.37),Pt=Ce.smoothstep(qt,2.16,3.1),St=Ce.smoothstep(qt,.31,2.95)*(.36+.64*mt),$t=Qe(ot,ot()<.26+.55*St?2:1).multiplyScalar((y(ot,.86,1.51)+.28*mt)*(1+.19*St));$t.r*=1+.28*mt+.21*St,$t.b*=1-.14*mt-.17*St;for(const Rt of[-1,1]){U.copy(Q).multiplyScalar(Rt).addScaledVector($,y(ot,.27,.83)),U.y+=y(ot,-.21,.16)+.25*mt,U.normalize(),ht.crossVectors(U,$).normalize().applyAxisAngle(U,y(ot,-.62,.62)),lt.makeBasis(ht,U,nt.crossVectors(ht,U));const Yt=.89*(Wt-.921);lt.scale(nt.setScalar(Math.min(Yt,y(ot,.049-.01*Pt,.09-.025*Pt)))).setPosition(X),i.add(lt,$t.clone().multiplyScalar(y(ot,.79,1.18)))}if(X.y>1.01&&Wt<1.26&&O()<.031){const Rt=new ue(.35,.48,.91).multiplyScalar(y(O,.81,1.13));for(let Yt=0;Yt<4;Yt++)xe(m,X.x,X.y,X.z,O()*6,Yt*2.4,O()*6,y(O,.024,.043),Rt)}}}const it=new ts(2,2,2,20,9,5).toNonIndexed(),rt=it.getAttribute("position");for(let gt=0;gt<rt.count;gt++){const bt=rt.getX(gt),yt=rt.getY(gt),Gt=rt.getZ(gt),Mt=4.033+.941*bt,xt=Ce.smoothstep(Mt,3.1,3.44),qt=Ce.smoothstep(Mt,3.77,4.38),Wt=qt*Math.sin(Math.PI*Ce.clamp((Mt-3.77)/1.31,0,1)),mt=Gt*Gt*Ce.smoothstep(yt,.48,1),St=.588+(1.46+xt*(.029+.019*Math.sin(Mt*9+Gt)-.043*mt)+Wt*(.21-.109*mt+.016*Math.cos(21*Mt))-.588)*(.5+.5*yt),$t=Ce.smoothstep(St,.845,1.22),Yt=1.23+(.245+xt*(.009*Math.sin(Mt*11+yt)-.046*mt)+Wt*(.02-.08*yt*yt))*Gt+xt*(.042-.018*qt)*(1-$t),[le,ce]=pt(m0,Mt,Yt);rt.setXYZ(gt,le,St,ce)}it.computeVertexNormals(),w.push(it);const ct=Xt(22862544),ft=Xt(22862555);for(let gt=0;gt<rt.count;gt+=3){tt.setFromAttributeAndIndices(rt,gt,gt+1,gt+2),tt.getNormal($);const bt=-$.x*m0.cx-$.z*m0.cz,yt=Math.max(0,bt,$.y*.36),Gt=Math.floor(1990*Math.sqrt(_)*tt.getArea()*yt+ct());for(let Mt=0;Mt<Gt;Mt++){X.lerpVectors(J,Y,ct()).lerp(st,1-Math.sqrt(ct()));const[xt,qt]=me(m0,X.x,X.z);if(X.y<.865)continue;const Wt=Ce.smoothstep(xt,3.82,4.49),mt=y(ct,.042,.067)+Wt*y(ct,.009,.032),Pt=Math.min(mt,.88*(5.02-xt),.88*(qt-.922));if(Pt<.029)continue;Q.set(0,1,0),Math.abs($.y)>.94&&Q.set(1,0,0),Q.cross($).normalize().applyAxisAngle($,ct()*6.28),U.copy(Q).addScaledVector($,y(ct,.36,1.12)),U.y+=y(ct,-.17,.56),U.normalize(),ht.crossVectors(U,$).normalize().applyAxisAngle(U,y(ct,-.58,.58)),lt.makeBasis(ht,U,nt.crossVectors(ht,U)),lt.scale(nt.setScalar(Pt)).setPosition(X);const St=Ce.smoothstep(X.y,.86,1.45),$t=Ce.smoothstep(xt+.055*Math.sin(18*X.y),4.13,4.97),Rt=Qe(ct,ct()<.81-.19*Wt?2:0);Rt.r*=1.31+.19*St-.09*Wt,Rt.b*=.78-.09*St+.12*Wt,Rt.multiplyScalar((y(ct,.94,1.82)+St*.42)*(.8+.2*St)*(1-.35*$t)),i.add(lt,Rt),bt>.55&&ft()<Wt*(.13+.32*$t)*St&&(U.applyAxisAngle($,y(ft,1.45,3.17)),ht.crossVectors(U,$).normalize(),lt.makeBasis(ht,U,nt.crossVectors(ht,U)),lt.scale(nt.setScalar(Pt*y(ft,.72,.98))).setPosition(X),i.add(lt,Rt.multiplyScalar(y(ft,1.15,1.45))))}}}const R0=D=>.091+.51*Ce.smoothstep(D,2.02,4.04),_0=Xt(31702363),V0=[],A0=new oo(new uo,t.leaves),I0=new oo(A0.geo,t.leaves),Bo=(D,L,Z,J,Y)=>{const st=Math.sin(17*D.x+11*D.y-6*D.z)*Math.cos(9*D.z+13*D.y),$=Ce.smoothstep(.54*Z-.46*st,.31,.91),U=J?new ue(.083,.117,.068):new ue(.068,.093,.045);if(L?U.lerp(J?new ue(.222,.272,.108):new ue(.184,.213,.076),.49+.34*Z+.15*st):(U.lerp(J?new ue(.135,.147,.071):new ue(.099,.102,.048),$),Z<.17&&U.multiplyScalar(.66)),Y!==void 0){const Q=Ce.smoothstep(Y,.012,.059),X=(L?.79:.51)+(L?.38:.71)*Q;U.r*=X*(.88+.12*Q),U.g*=X,U.b*=X*(1.17-.17*Q)}return U.multiplyScalar(.61+.74*Z+.15*st)},Io=D=>Ce.smoothstep(Math.sin(13*D.x-8*D.z+9*D.y)*Math.cos(12*D.y+7*D.z)+.41*Math.cos(24*D.z-15*D.x-17*D.y)+.24*Math.sin(38*D.y+27*D.x),.24,1.06),T0=Xt(317016),y0=Xt(316716),q0=Xt(317018),Ts=new oo(A0.geo,t.leaves),$o=(D,L,Z,J,Y=1)=>{const st=(ht,nt,ot,O)=>{T(ht.x,ht.y,ht.z,nt.x,nt.y,nt.z,ot,O,P);const tt=P[P.length-1].getAttribute("uv");for(let it=0;it<tt.count;it++)tt.setX(it,tt.getX(it)+2)},$=new at(0,1,0).projectOnPlane(L).normalize().applyAxisAngle(L,y(J,-1.42,1.42)),U=D.clone().addScaledVector($,Y*y(J,.023,.057)).addScaledVector(L,Y*y(J,.026,.043)),Q=Y*y(T0,.48,1.06),X=D.clone().lerp(U,y(T0,.29,.73)).addScaledVector(L,Y*y(T0,-.007,.012));st(D,X,.0048*Q,.0037*Q),st(X,U,.0037*Q,.0029*Q);const lt=J()<.5?-1:1;for(const ht of[lt,-lt]){const nt=$.clone().applyAxisAngle(L,ht*y(J,.25,1.2)),ot=U.clone().addScaledVector(nt,Y*y(J,.022,.052)).addScaledVector(L,Y*y(J,.001,.014)),O=ht===lt?U:X.clone().lerp(U,y(T0,0,1));st(O,ot,.00275*Q,.0011*Q);const tt=nt.applyAxisAngle(L,ht*y(J,-.68,.92)).addScaledVector(L,y(J,.18,.66)).normalize(),it=new at().crossVectors(tt,L).normalize().applyAxisAngle(tt,y(J,-.61,.61)),rt=Y*y(J,.032,.064);if(K0.makeBasis(it,tt,it.clone().cross(tt)).scale(J0.set(rt*y(J,.78,1.19),rt,rt)).setPosition(ot),I0.add(K0,Bo(ot,J()<.31,J(),Z)),T0()<.74){const ct=O.clone().lerp(ot,y(T0,.14,.74)),ft=tt.clone().applyAxisAngle(L,ht*y(T0,.92,2.46)),gt=ct.clone().addScaledVector(ft,Y*y(T0,.004,.016));st(ct,gt,.00155*Q,84e-5*Q),it.crossVectors(ft,L).normalize().applyAxisAngle(ft,y(T0,-1,1));const bt=Y*y(T0,.026,.056);K0.makeBasis(it,ft,it.clone().cross(ft)).scale(J0.set(bt*y(T0,.79,1.35),bt,bt)).setPosition(gt),I0.add(K0,Bo(gt,T0()<.23,T0(),Z).multiplyScalar(.83))}}};{const D=A0.geo,L=[0,0,0],Z=[-.008,.361,.061],J=[.009,.696,.013],Y=[.023,1,-.174],st=[L,[-.112,.073,-.011],[-.191,.146,-.02],[-.241,.241,-.031],[-.263,.363,-.039],[-.247,.47,-.048],[-.252,.527,-.055],[-.203,.673,-.078],[-.118,.819,-.111],[-.048,.901,-.132],Y],$=[L,[.103,.056,-.015],[.192,.13,-.028],[.246,.252,-.038],[.259,.392,-.029],[.238,.51,-.014],[.246,.558,.001],[.202,.704,-.018],[.147,.785,-.042],[.075,.881,-.098],Y],U=[],Q=[],X=[];for(const Mt of[st,$]){const xt=U.length/3;for(const mt of[...Mt,Z,J]){const Pt=mt===L||mt===Z||mt===J||mt===Y;U.push(...mt),Q.push(Pt?2.5:Mt===st?2:3,mt[1])}const qt=xt+Mt.length;for(const[mt,Pt,St]of[[qt,xt,xt+3],[qt,xt+3,xt+7],[qt,xt+7,qt+1],[qt+1,xt+7,xt+10]])Mt===st?V0.push(mt,St,Pt):V0.push(mt,Pt,St);const Wt=(mt,Pt,St)=>{Mt===st?X.push(mt,St,Pt):X.push(mt,Pt,St)};for(let mt=xt;mt<qt-1;mt++){const Pt=Mt[mt-xt][1]<.5;Wt(Pt?qt:qt+1,mt,mt+1),Pt&&Mt[mt-xt+1][1]>=.5&&Wt(qt,mt+1,qt+1)}}D.setAttribute("position",new P0(U,3)),D.setAttribute("uv",new P0(Q,2)),D.setIndex(X),D.computeVertexNormals();const lt=Ot();n0(...pt(Te,-.3,-1.6),...pt(Te,-3.7,-1.6),.74,.68),lt();const[ht,nt]=pt(Te,-.44,-1.79);j.push({x:ht,z:nt,r:.31});const ot=i.mats.length;n0(...pt(Te,-.3,1.6),...pt(Te,-3.7,1.6),1.1,.68),(Pl=w.pop())==null||Pl.dispose();const O=new ts(2,2,2,32,7,8).toNonIndexed(),tt=O.getAttribute("position");for(let Mt=0;Mt<tt.count;Mt++){const xt=tt.getX(Mt),qt=tt.getY(Mt),Wt=tt.getZ(Mt),mt=.5+.5*qt,Pt=Ce.smoothstep(xt,.76,1),$t=(.292+.08*Ce.smoothstep(mt,.03,.21)+.021*Math.sin(31*xt+7*Wt-6*qt)*Math.cos(15*qt+9*Wt))*(1-.19*mt**7),Rt=(.375-.156*Ce.smoothstep(mt,.07,.27))*(1-xt)/2+1.8*(1+xt)+Pt*$t*Math.sqrt(Math.max(0,1-Wt*Wt)),Yt=1.84-.047*Rt-.074*Wt*Wt+.042*Math.sin(5*Rt+Wt)-.038*Pt,le=.572+.043*Math.cos(6*Rt+2*Wt)+.066*Pt+.02*Math.sin(17*Rt+3*Wt),ce=Ce.lerp(le,Yt,mt),[Ee,Re]=pt(Te,-Rt,1.775+R0(Rt)-Wt*$t+.008*Math.sin(11*Rt+qt));tt.setXYZ(Mt,Ee,ce,Re)}O.computeVertexNormals(),w.push(O);const it=new ks,rt=new at,ct=new at,ft=new at,gt=new at,bt=new at(0,1,0),yt=Xt(3170024);let Gt=ot;for(let Mt=0;Mt<tt.count;Mt+=3){if(it.a.fromBufferAttribute(tt,Mt),it.b.fromBufferAttribute(tt,Mt+1),it.c.fromBufferAttribute(tt,Mt+2),it.getNormal(rt),rt.y<-.6)continue;const xt=-(rt.x*Te.cx+rt.z*Te.cz),qt=-(rt.x*Te.ax+rt.z*Te.az),Wt=Math.max(.28,xt,qt,rt.y*.73),mt=Math.floor(1080*Math.sqrt(_)*Wt*it.getArea()+_0());for(let Pt=0;Pt<mt;Pt++){if(ct.lerpVectors(it.a,it.b,_0()).lerp(it.c,1-Math.sqrt(_0())),ct.y<.542)continue;const[St,$t]=me(Te,ct.x,ct.z),Rt=$t-R0(-St);if(St>-.32)continue;const Yt=Math.sin(12*St+7*Rt-9*ct.y)*Math.cos(14*ct.y+7*St)+.46*Math.sin(25*St+18*Rt+13*ct.y),le=_0()<.145+.095*Yt;gt.copy(Math.abs(rt.y)>.95?new at(1,0,0):bt).cross(rt).normalize().applyAxisAngle(rt,Yt*2.1+y(_0,-1.46,1.46)),ft.copy(gt).addScaledVector(rt,y(_0,.45,1.35)),ft.y+=le?.68:y(_0,-.89,.07),ft.normalize(),gt.crossVectors(ft,rt).normalize().applyAxisAngle(ft,y(_0,-.58,.58));const ce=Math.min(.14,Rt-1.26,2.32-Rt),Ee=Io(ct),Re=Math.min((le?y(_0,.023,.061):y(_0,.038,.1))*(1-.48*Ee),Math.max(0,ce)/1.1,(ct.y-.508)/1.1),Ze=new H0().makeBasis(gt,ft,gt.clone().cross(ft)).scale(new at(Re*y(_0,.71,1.32),Re,Re*y(_0,.59,1.36))).setPosition(ct),ke=Bo(ct,le,_0(),!1,Re*ft.dot(rt)),Ve=Ce.smoothstep(Rt,1.66,2.04)*(1-Math.max(0,rt.y));if(ke.multiplyScalar((.86+.27*Yt+.19*(ct.y-1))*(1-.33*Ve)*(1-.42*Ee)),xt>.52&&ct.y>.65&&ct.y<1.58&&q0()<.48+.38*Ee){const s0=ft.clone().projectOnPlane(rt).normalize(),d0=Math.min(.068,ce*.85);for(let c0=0;c0<2;c0++){s0.applyAxisAngle(rt,y(q0,1.76,3.52));const f0=s0.clone().addScaledVector(rt,y(q0,.14,.42)).normalize(),v0=f0.clone().cross(rt).normalize().applyAxisAngle(f0,y(q0,-.66,.66)),D0=d0*y(q0,.54,1);K0.makeBasis(v0,f0,v0.clone().cross(f0)).scale(J0.set(D0*y(q0,.56,.97),D0,D0*.65)).setPosition(ct),Ts.add(K0,Bo(ct,!1,q0(),!1).multiplyScalar(y(q0,.31,.73)))}}Gt<i.mats.length?(I0.add(Ze,ke),i.mats[Gt]=Ze.scale(J0.set(.54,.46,.54)).setPosition(ct.clone().addScaledVector(rt,-.013)),i.cols[Gt++]=ke.multiplyScalar(.36)):A0.add(Ze,ke),(xt>.66||qt>.66)&&ct.y>.71&&ct.y<1.48&&St<-.54&&Rt>1.34&&Rt<2.15&&yt()<.027+.16*Ee&&$o(ct,rt,!1,yt,Math.min(1,(Rt-1.26)/.2,(2.32-Rt)/.2))}}}const Sn=Ot(!0);n0(x0.x0+.6,x0.z1-.55,x0.x1-2.2,x0.z1-.55,.85,.7,x0.x1-2.2-Zl),Sn();const h1=Ot();n0(x0.x0+.5,x0.z0+.8,x0.x0+.5,x0.z1-2.6,.95,.7),h1();const Qh=Ot();n0(x0.x0+1.2,x0.z0+.5,x0.x1-3,x0.z0+.5,.8,.6),Qh();const td=(D,L,Z)=>{const{point:J,rise:Y,dx:st,dz:$}=Os[D],{inset:U,depth:Q=.7,height:X=.9}=br,lt=Z-L,ht=2.31*D,nt=ft=>{const gt=ft+ht;return X+.047*Math.sin(4.1*gt)+.039*Math.sin(7.6*gt+ht)+.024*Math.sin(15.1*gt)+(D>=4?.047:0)},ot=(ft,gt)=>Q*.41+Math.sin(Math.PI*gt)*(.072+.044*Math.sin(5.1*ft+ht)+.021*Math.cos(12*ft+3*gt))-.072*gt**6,O=new ts(lt,1,1,Math.ceil(lt/.14),5,4),tt=O.getAttribute("position");for(let ft=0;ft<tt.count;ft++){const gt=tt.getX(ft)+lt/2+L,bt=tt.getY(ft)+.5,yt=tt.getZ(ft)*2,Gt=yt>0?ot(gt,bt):Q*.41-.039*bt**5;tt.setY(ft,bt*(nt(gt)-.044-.072*yt**4)),tt.setZ(ft,yt*Gt)}O.computeVertexNormals(),O.rotateY(-Math.atan2($,st));const[it,rt]=J((L+Z)/2,U);w.push(O.translate(it,Y,rt));const ct=Xt(2206e3+D);for(let ft=0;ft<lt*650*_;ft++){const gt=y(ct,L,Z),bt=ct(),yt=bt<.32,Gt=yt?1:y(ct,.14,.98),Mt=yt?y(ct,-1,1):bt<.86?1:-1,xt=Mt*(Mt>0?ot(gt,Gt):Q*.41-.039*Gt**5),[qt,Wt]=J(gt,U-xt-y(ct,-.012,.049)),mt=Gt*(nt(gt)-.072*Mt**4)+y(ct,-.032,.021),Pt=.5+.3*Math.sin(3.8*gt+ht)+.2*Math.sin(10.9*gt+ht),St=Qe(ct,ct()<.13+.52*Pt?2:1);St.r*=1.23+.32*Pt,St.g*=.68+.21*Pt,St.multiplyScalar((.54+.68*Gt)*(.68+.69*Pt)),xe(i,qt,Y+mt,Wt,ct()*6,ft*2.4,ct()*6,y(ct,.064,.11),St)}};for(const[D,L]of[[qf,zh],[br,Os]]){const Z=L===Os,J=Xt(Z?22062204:22052204),{inset:Y,depth:st=.7,height:$=.9}=D;for(const U of D.edges){const{solid:Q,len:X,dx:lt,dz:ht,rise:nt,point:ot}=L[U];for(const[O,tt]of Q){const it=O+(Z&&U===4?.48:O>0?.12:U===0?.15:-.08),rt=tt-(Z?U===2?.48:U===8?.84:-.08:tt<X||U===1?.12:U===6?.15:-.08);if(Z){td(U,it,rt);continue}const[ct,ft]=ot((it+rt)/2,Y),gt=new ts(rt-it,$-.075,st-.12);gt.rotateY(-Math.atan2(ht,lt)),w.push(gt.translate(ct,nt+($-.075)/2,ft));for(let bt=0;bt<(rt-it)*650*_;bt++){const yt=y(J,it,rt),Gt=J(),Mt=$+.025*Math.sin(yt*6)+.013*Math.sin(yt*11),xt=Gt<.38?Mt+y(J,-.036,.02):y(J,.09,Mt),qt=Gt<.38?y(J,-.5,.5):Gt<.82?-.46:.46,[Wt,mt]=ot(yt,Y+st*qt+y(J,-.025,.025)),Pt=Qe(J,J()<.22?2:1).multiplyScalar(.64+.52*xt);xe(i,Wt,nt+xt,mt,J()*6,bt*2.4,J()*6,y(J,.052,.092),Pt)}}}}{const D=(xt,qt,Wt)=>{const[mt,Pt]=pt(Te,xt,qt);return new at(mt,Wt,Pt)},L=(xt,qt,Wt)=>{const mt=new tn(xt),Pt=Math.max(48,3*Wt),St=[{p:xt[0],radius:qt[0]}];for(let ke=1;ke<xt.length;ke++){const Ve=Math.max(1,Math.ceil(xt[ke].distanceTo(xt[ke-1])/.076));for(let s0=1;s0<=Ve;s0++)St.push({p:mt.getPoint((ke-1+s0/Ve)/(xt.length-1)),radius:Ce.lerp(qt[ke-1],qt[ke],s0/Ve)})}const $t=St.length-1,Rt=[],Yt=[],le=[],ce=(qt[0]+qt[qt.length-1])*.5;for(let ke=0;ke<=$t;ke++){const{p:Ve,radius:s0}=St[ke],d0=ke===0||ke===$t?0:Math.max(0,Math.min(.008,.22*(Ve.y-St[ke-1].p.y),.22*(St[ke+1].p.y-Ve.y)));for(let c0=0;c0<Pt;c0++){const f0=c0*2*Math.PI/Pt,v0=Ve.y+d0*Math.sin(3*f0+ke*.5),D0=.047*Math.sin(5*f0+v0*1.1)+.034*Math.cos(9*f0-v0*1.2),X0=Math.max(0,Math.sin(16*v0+2*f0))**3,co=12*f0+1.24*Math.sin(4*f0+v0*1.61)+.63*Math.cos(7*f0-v0*2.4),Jo=Ce.smoothstep(Math.cos(co),-.22,.95),sa=Math.sin(6*f0+31*v0+1.25*Math.sin(9*f0-v0*4.3)),rr=Math.min(.011,.082*s0)*Jo*(.8+.2*Math.sin(5*f0+3*v0)),cr=s0*(1+D0+.064*X0-.018)-rr-.0035*Math.max(0,sa)**4;if(le.push(-2+ce*Math.cos(f0),ce*Math.sin(f0)),Rt.push(Ve.x+cr*Math.cos(f0),v0,Ve.z+cr*Math.sin(f0)),ke===$t)continue;const na=ke*Pt+c0,sn=ke*Pt+(c0+1)%Pt;Yt.push(na,na+Pt,sn,sn,na+Pt,sn+Pt)}}const Ee=$t*Pt,Re=Ee+Pt;Rt.push(...xt[0].toArray(),...xt[xt.length-1].toArray());for(let ke=0;ke<Pt;ke++){const Ve=(ke+1)%Pt;Yt.push(Re,ke,Ve,Re+1,Ee+Ve,Ee+ke)}const Ze=new uo;Ze.setAttribute("position",new P0(Rt,3)),le.push(-2,0,-2,0),Ze.setAttribute("uv",new P0(le,2)),Ze.setIndex(Yt),Ze.computeVertexNormals(),x.push(Ze)},Z=D(-6.022,1.554,2.236),J=D(-5.93,1.078,2.84),Y=D(-5.75,.55,3.5),st=D(-5.88,.046,4.39),$=D(-5.49,1.26,3.946);L([D(-7.567,1.724,-.051),D(-7.28,1.66,.6),D(-6.78,1.619,1.25),D(-6.36,1.58,1.75),Z,J,Y],[.202,.177,.161,.146,.142,.123,.109],20),L([J,D(-5.993,.71,3.491),st],[.086,.072,.054],12),L([Z,D(-5.711,1.624,2.903),D(-5.638,1.463,3.268),$],[.107,.092,.074,.056],12);const U=D(-7.55,1.96,1.67),Q=D(-7.37,2.73,3.28),X=D(-7.95,2.06,4.07),lt=D(-7.97,1.13,3.37),ht=D(-7.82,1.97,1.56),nt=D(-7.88,2.49,2.997);L([D(-7.57,1.84,-.046),D(-7.52,1.89,.71),U,D(-7.53,2.35,2.49),Q],[.156,.126,.109,.093,.074],16),L([U,D(-7.72,2.02,2.72),X],[.088,.074,.053],12),L([D(-7.64,1.72,-.03),D(-7.79,1.61,1.03),D(-7.86,1.53,2.13),lt],[.131,.102,.081,.067],14),L([D(-7.59,1.75,.17),D(-7.77,1.84,.73),ht,D(-7.84,1.994,1.6)],[.18,.127,.096,.093],12),L([D(-7.56,1.83,.36),D(-7.46,1.74,.92),D(-7.42,1.77,1.49)],[.132,.102,.087],10),L([D(-7.13,1.65,.791),D(-6.995,1.74,1.018),D(-6.956,1.799,1.294)],[.125,.097,.082],10),L([U,D(-7.749,2.224,2.215),nt],[.097,.085,.057],12);const ot=[],O=[],tt=[],it=[.016,.031,.038,.03,.014,5e-4],rt=it.length-1,ct=(rt+1)*3;for(let xt=0;xt<=rt;xt++){const qt=xt/rt,Wt=qt*1.06,mt=it[xt],Pt=Math.sin(Wt)/1.06,St=(1-Math.cos(Wt))/1.06,$t=.56*Math.sin(5.65*qt-.84)-.11*Math.sin(11.8*qt);for(const ce of[-1,0,1]){const Ee=mt*((.84-.61*qt)*Math.abs(ce)+ce*$t),Re=mt*(1-.22*Math.max(0,ce*$t)+.085*ce*Math.sin(9.5*qt));ot.push(ce*Re,Pt+Ee*Math.sin(Wt),St-Ee*Math.cos(Wt)),O.push(2.5+ce*.5,qt)}if(xt===rt)continue;const Rt=xt*3,Yt=Rt+2,le=ct+xt;tt.push(Rt,Rt+1,Rt+4,Rt,Rt+4,Rt+3,le,Yt,Yt+3,le,Yt+3,le+1)}for(let xt=0;xt<=rt;xt++){const qt=xt*9+3;ot.push(ot[qt],ot[qt+1],ot[qt+2]),O.push(2.5,xt/rt)}const ft=new uo;ft.setAttribute("position",new P0(ot,3)),ft.setAttribute("uv",new P0(O,2)),ft.setIndex(tt),ft.computeVertexNormals();const gt=new oo(ft,t.fronds),bt=Xt(31702974),yt=Xt(31690317),Gt=Math.max(.8,_),Mt=(xt,qt,Wt,mt)=>{const Pt=bt()*6.28;Wt=Math.ceil(Wt*(1.22+.26*Gt));for(let St=0;St<Wt;St++){const $t=St/(Wt-1),Rt=Ce.smoothstep($t,.45,.83),Yt=Pt+St*2.39996+y(bt,-.095,.095),le=y(bt,-.19,.19)+.079+1.96*$t+.63*Rt,ce=.18+.82*Ce.smoothstep($t,.06,.54)-.43*Rt,Ee=Math.min(1,mt*1.18)*y(bt,.74,1.16),Re=Ce.smoothstep($t+y(yt,-.119,.119),.3,.96),ke=$t>.94&&bt()<.17?new ue(.092,.061,.034):new ue(.14,.205,.053).lerp(new ue(.03,.045,.026),Re);ke.multiplyScalar(y(bt,.57,1.55)*(1-.28*$t));const Ve=.022*Ee;Eo.lerpVectors(xt,qt,.18*$t*$t*Ee/xt.distanceTo(qt)),Eo.x+=Math.sin(Yt)*Ve,Eo.z+=Math.cos(Yt)*Ve;let s0=mt*y(bt,.83,1.12)*(1-.25*(1-$t)**5+.28*Rt);if(Uo.set(le,Yt,y(bt,-.28,.28),"YXZ"),Qo.setFromEuler(Uo),xt!==ht&&Eo.y-s0<2.09&&Rt>.35){const d0=new at;for(let c0=0;c0<=rt;c0++){d0.fromArray(ot,c0*9+3).multiply(J0.set(Ee,s0,s0*ce)).applyQuaternion(Qo).add(Eo);const[f0,v0]=me(Te,d0.x,d0.z);if(f0>-6.64-.75*Math.max(0,v0-2.4)||f0<-8.58||v0<2.05||v0>3.23){s0=Eo.y-2.09;break}}}K0.compose(Eo,Qo,J0.set(Ee,s0,s0*ce)),gt.add(K0,ke)}};Mt(Y,J,159,1.16),Mt(st,D(-5.993,.71,3.491),154,1.19),Mt($,D(-5.638,1.463,3.268),131,1.06),Mt(Q,D(-7.53,2.35,2.49),165,1.17),Mt(X,D(-7.72,2.02,2.72),148,1.19),Mt(lt,D(-7.86,1.53,2.13),146,1.079),Mt(nt,D(-7.749,2.224,2.215),104,.846),Mt(ht,D(-7.77,1.84,.73),30,.46),s.add(gt.build("north-garden-yucca"))}const or=[];let Gc=0;{const D=20*Math.PI/180,L=Math.cos(D),Z=Math.sin(D),J=vs.find(st=>st.id==="pool-link"),Y=Math.round(9e3*_);for(let st=0;st<Y;st++){const $=y(a,x0.x0+.9,x0.x1-.3),U=y(a,x0.z0+.9,x0.z1-1);if(tc($,U))continue;const Q=new ue(y(a,.05,.1),y(a,.12,.2),y(a,.025,.045)),X=y(a,-.35,.35),lt=a()*6.3,ht=y(a,-.3,.3),nt=y(a,.06,.11);if(j5($,U))continue;const ot=$+169.65,O=U-18.1;if(Math.abs(L*ot-Z*O)<.59+.06&&Math.abs(Z*ot+L*O)<.42+.06)continue;const tt=Ce.smoothstep(Math.hypot($+169,U-20),1.6,3.4),[it,rt]=me(Te,$,U),ct=Ce.smoothstep(Math.max(it+6.4,-it-10.7,rt-15.9,1.7-rt),0,1.7),ft=nt*Math.min(.36+.64*tt,.13+.87*ct);Gc++,!(Mn(J,$,U).d<J.hw+.36+.7*ft)&&(or.push(Gc),xe(f,$,0,U,X,lt,ht,ft,Q))}}for(const D of Tl.trees.slice(1)){const[L,Z]=D.point;T(L,0,Z,L,D.trunk+.54,Z,.065,.04),W(L,D.trunk+D.crownHeight/2,Z,D.crown/2,960,1,h,.076),j.push({x:L,z:Z,r:.15})}for(const D of Cn.cypresses)Ge(D.at[0],D.at[1],D.height);for(const D of Ma.planters){const L=D.id===Cn.lamp.bed?Ot(!0):void 0,Z=(D.o[0]+D.o[1])/2;n0(...pt(vo,D.s[0],Z),...pt(vo,D.s[1],Z),D.planting.height,.34);for(let J=D.s[0]+.2;J<D.s[1];J+=.37){const[Y,st]=pt(vo,J,Z),$=D.id==="elena-south-east-bed-mouth"&&J<1.8,U=y(Ht,1.14,1.38);W(Y,$?U-.075:U,st,$?.159:.245,126,0,h,.068,{col:()=>new ue(.85,.15,.025),frac:.12,sc:m,size:.044})}L==null||L()}{const D=Xt(23302358),L=Xt(23302367),Z=new ts(2,2,2,32,10,4).toNonIndexed(),J=Z.getAttribute("position");for(let Mt=0;Mt<J.count;Mt++){const xt=J.getX(Mt),qt=J.getY(Mt),Wt=J.getZ(Mt),mt=1-Ce.smoothstep(xt,-1,-.72),Pt=Ce.smoothstep(qt,.38,1),St=3.51+1.64*xt+mt*.07*Wt*Wt-.035*(1-mt)*Pt,Rt=.097+(1.28-.94*mt+.042*Math.cos(6*St+Wt)+.026*Math.sin(15*St)-.042*Wt*Wt-.097)*(.5+.5*qt),Yt=Ce.smoothstep(Rt,.16,.39),le=.012*Math.sin(11*St+5*qt),ce=-1.125+.072*Wt+Yt*(.041-.014*Pt+le+Wt*(.047-.021*Pt-.021*mt)),[Ee,Re]=pt(vo,St,ce);J.setXYZ(Mt,Ee,Rt,Re)}Z.computeVertexNormals(),w.push(Z);const Y=new ks,st=new at,$=new at;for(let Mt=0;Mt<J.count;Mt+=3){Y.setFromAttributeAndIndices(J,Mt,Mt+1,Mt+2),Y.getNormal(st);const xt=st.x*vo.cx+st.z*vo.cz,qt=Math.max(xt,Math.abs(st.x*vo.ax+st.z*vo.az),st.y,0),Wt=Math.floor(Y.getArea()*qt*2130*Math.sqrt(_)+D());for(let mt=0;mt<Wt;mt++){$.lerpVectors(Y.a,Y.b,D()).lerp(Y.c,1-Math.sqrt(D()));const[,Pt]=me(vo,$.x,$.z),St=Math.min(y(D,.052,.085),.87*(Pt+1.222),.87*($.y-.153));if(St<.036)continue;const $t=Qe(D,D()<.24?2:0).multiplyScalar(y(D,.86,1.53)+.32*$.y);if(xe(i,$.x,$.y,$.z,y(D,.34,2.57),D()*6.28,D()*6.28,St,$t),$.y>1.13&&xt>.2&&L()<.012)for(let Rt=0;Rt<4;Rt++)xe(m,$.x,$.y,$.z,L()*6,Rt*2.4,L()*6,.036,new ue(.87,.081,.018))}}const U=Xt(23302196),Q=Cn.lamp,X=d.geo.getAttribute("position");for(const[Mt,xt,qt]of[[1.076,-1.134,.18],[1.19,-1.108,.27],[1.29,-1.148,.14],[1.71,-1.124,.22],[1.832,-1.123,.32],[1.97,-1.095,.21]])for(let Wt=0;Wt<46;Wt++){const[mt,Pt]=pt(vo,Mt+y(U,-.036,.036),xt+y(U,-.018,.018)),St=y(U,.54,1.18)*qt;Uo.set(-y(U,.16,1.08),2.4*Wt,y(U,-.3,.3),"YXZ"),K0.compose(Eo.set(mt,.104,Pt),Qo.setFromEuler(Uo),J0.setScalar(St));let $t=!0;for(let Rt=0;Rt<X.count;Rt++){$.fromBufferAttribute(X,Rt).applyMatrix4(K0);const[Yt,le]=me(vo,$.x,$.z),ce=.094*St*Math.abs(X.getY(Rt));if(le-ce<-1.239||le+ce>-.856||Math.hypot(Yt-Q.s,le-Q.o)<.096+ce||$.y-ce<.168&&(Yt-ce<.982||le-ce<-1.218||le+ce>-1.032)){$t=!1;break}}$t&&d.add(K0,Qe(U,2).multiplyScalar(y(U,.71,1.85)))}const lt=Xt(2265067);for(let Mt=0;Mt<24;Mt++){const[xt,qt]=pt(vo,1.143+y(lt,-.012,.012),-1.541+y(lt,-.012,.012)),Wt=y(lt,.19,1.03);xe(d,xt,-.001,qt,-Wt,.55+y(lt,-.23,.305),y(lt,-.09,.09),y(lt,.073,.114)+.033*Wt,Qe(lt,2).multiplyScalar(y(lt,.82,1.68)))}const ht=(Mt,xt,qt)=>{const[Wt,mt]=pt(vo,Mt,xt);return new at(Wt,qt,mt)},nt=Xt(22872330),ot=new at,O=(Mt,xt,qt,Wt)=>T(Mt.x,Mt.y,Mt.z,xt.x,xt.y,xt.z,qt,Wt),tt=[1.848,-1.073,1.288];let it=ht(1.88,-1.146,.096);for(const[Mt,xt,qt,Wt]of[[1.831,-1.114,.39,.12],[1.879,-1.096,.75,.25],[1.809,-1.112,1.013,.19],[...tt,.41],[1.761,-1.031,1.552,.17],[1.923,-1.079,1.758,.26]]){const mt=ht(Mt,xt,qt);O(it,mt,.015,.011),it=mt;for(let Pt=0;Pt<4;Pt++){const St=Mt-Wt*(1-.45*Pt),$t=Pt===0?-.963:y(nt,-1.09,-.976),Rt=ht(St,$t,qt+y(nt,-.075,.156));O(mt,Rt,.007,.003);for(let Yt=0;Yt<Math.round(48*_);Yt++)ot.lerpVectors(mt,Rt,nt()),xe(h,ot.x,ot.y,ot.z,nt()*3,2.4*Yt,nt()*6,y(nt,.038,.081),Qe(nt).multiplyScalar(y(nt,.92,1.64)));if(Pt===0&&(qt<.4||qt>1.2))for(let Yt=0;Yt<9;Yt++)ot.lerpVectors(mt,Rt,y(nt,.7,1)),xe(m,ot.x,ot.y,ot.z,2.4*Yt,nt()*6,nt()*6,y(nt,.023,.043),new ue(.92,y(nt,.035,.14),.012))}}const rt=Xt(22872358),ct=(Mt,xt,qt,Wt=1)=>{const mt=new at,Pt=new at,St=new at,$t=new at,Rt=new at,Yt=new H0;let le=rt()*Math.PI;for(const[ce,Ee,Re]of xt){const Ze=ht(ce,Ee,Re);O(Mt,Ze,qt,.76*qt),qt*=.76,mt.subVectors(Ze,Mt).normalize();const ke=.011/(_*Mt.distanceTo(Ze));for(let Ve=ke*rt();Ve<1;Ve+=ke*y(rt,.49,1.69)){ot.lerpVectors(Mt,Ze,Ve),le+=y(rt,.88,2.18),Pt.set(0,1,0),Math.abs(mt.y)>.93&&Pt.set(1,0,0),Pt.cross(mt).normalize().applyAxisAngle(mt,le);const s0=Wt*y(rt,.039,.067)*(.83+Math.min(.25,55*qt));for(const d0 of[-1,1]){St.copy(Pt).multiplyScalar(d0).applyAxisAngle(mt,y(rt,-.35,.35)),St.addScaledVector(mt,y(rt,.16,.85)),St.y+=y(rt,-.24,.42),St.normalize(),$t.crossVectors(St,mt).normalize().applyAxisAngle(St,y(rt,-.89,.89)),Yt.makeBasis($t,St,Rt.crossVectors($t,St)),Yt.scale(Rt.setScalar(s0*y(rt,.72,1.07))).setPosition(ot);const c0=Qe(rt,rt()<.3?2:0).multiplyScalar(y(rt,.79,1.53));h.add(Yt,c0)}}Mt=Ze}return Mt},ft=ct(ht(...tt),[[1.807,-1.274,1.372],[1.752,-1.483,1.318],[1.672,-1.627,1.263]],.008),gt=ct(ft,[[1.559,-1.551,1.168],[1.561,-1.464,1.029]],.005),bt=ct(ft,[[1.713,-1.636,1.093],[1.672,-1.616,.925]],.003);ct(gt,[[1.511,-1.397,.958],[1.423,-1.367,.892]],.003),ct(gt,[[1.559,-1.566,.907],[1.574,-1.533,.734]],.003);const yt=ct(ht(1.831,-1.114,.39),[[1.697,-1.119,.305],[1.618,-1.235,.352],[1.575,-1.316,.344],[1.479,-1.335,.314]],.006,.68),Gt=ct(yt,[[1.323,-1.29,.289],[1.217,-1.283,.34]],.004);ct(yt,[[1.409,-1.422,.364],[1.295,-1.478,.298]],.003),ct(yt,[[1.606,-1.394,.396],[1.571,-1.411,.471]],.003),ct(Gt,[[1.113,-1.236,.287],[1.067,-1.141,.277]],.003),ct(Gt,[[1.177,-1.403,.337],[1.119,-1.488,.279]],.003),ct(Gt,[[1.265,-1.169,.366],[1.319,-1.109,.313]],.003),ct(bt,[[1.686,-1.629,.821],[1.727,-1.606,.666]],.002),ct(bt,[[1.554,-1.54,.793],[1.531,-1.454,.692]],.002)}for(const D of lc){const[L,Z,J,Y]=D;for(let st=0;st<3800*_;st++){const $=a(),U=a(),Q=tt=>(1-U)*(L[tt]+(Z[tt]-L[tt])*$)+U*(Y[tt]+(J[tt]-Y[tt])*$),X=Q(0),lt=Q(1),ht=y(a,-.38,.38),nt=a()*6.28,ot=y(a,.035,.076),O=Qe(a,2);Math.hypot(X+154.68,lt-61.42)<.445||xe(f,X,.098,lt,ht,nt,0,ot,O)}}{const D=Xt(23422539);for(let L=0;L<3;L++){const Z=L*2.4;for(let J=0;J<5;J++){const Y=Z+y(D,-.35,.39),st=.094+.016*J+y(D,-.007,.007),$=new zs(1,0);$.scale(y(D,.013,.027),y(D,.007,.014),y(D,.021,.043)),$.rotateY(Y+y(D,-.82,.82)),$.translate(je+st*Math.sin(Y),.095,Xe+st*Math.cos(Y)),b.push($)}}for(let L=0;L<37;L++){const Z=D()*Math.PI*2,J=y(D,.137,.257),Y=je+J*Math.sin(Z),st=Xe+J*Math.cos(Z),$=D()<.39,U=Math.floor(y(D,3,8));for(let Q=0;Q<U;Q++){const X=$?new ue(.29,.19,.058):Qe(D,2),lt=y(D,.022,.047);Uo.set(y(D,.43,1.26),Z+Q*2.4,y(D,-.21,.21),"YXZ"),Eo.set(Y+y(D,-.009,.009),.097,st+y(D,-.009,.009)),J0.set(lt*y(D,1.55,2.65),lt,lt),f.add(K0.compose(Eo,Qo.setFromEuler(Uo),J0),X.multiplyScalar(y(D,.61,1.32)))}}}for(const D of[-1,1]){const[L,Z]=pt(to,-1.55,D*1.34);for(let st=0;st<24;st++)xe(p,L,b0+.08,Z,-y(Ht,.14,.83),st*2.4,0,y(Ht,.65,1.42),Qe(Ht,0));const[J,Y]=pt(to,is-1.65,D*.83);g.obox(J,Y,1,0,.013,.013,2.82,3.46),W(J,2.78,Y,.36,325,1,h,.075);for(let st=0;st<6;st++){const $=st*2.39;for(let U=0;U<11;U++)xe(h,J+Math.cos($)*.22,2.73-U*.05,Y+Math.sin($)*.22,2.1,$+U,0,.135,Qe(Ht,0))}}Ie(-122.57,81.95,7.1),Me(-138.07,82.45,4.3,2.2,!0),Me(-142.07,86.45,5.7,3.4,!1),Me(-139.07,98.45,5.5,2.6,!1);for(const[D,L]of[[-138.05,90.98],[-138,92.04],[-137.45,93.42]])He(D,L,2.6);n0(-137.88,92.2,-134.84,98.71,1.44,.8);for(let D=0;D<32;D++){const L=D/32,Z=-138.39+L*3.68,J=90.36+L*8.22;W(Z,y(Ht,1.27,1.48),J,y(Ht,.21,.32),90,1,h,.085,{col:()=>new ue(.71,.024,.04),frac:.085,sc:m,size:.057})}n0(-134.96,98.59,-136.61,99.59,1.42,.66);for(let D=0;D<9;D++)W(-134.95-D*.2,1.37,98.66+D*.12,.235,80,1,h,.08,{col:()=>new ue(.71,.024,.04),frac:.09,sc:m,size:.055});const ed=Ot();n0(-135.95,83.3,-125,82.1,1.15,.65),n0(-124.9,82.1,-118.3,83.5,1.14,.69),ed(),n0(-118.2,86.22,-117.1,93.57,1.04,.85);const od=Ot();n0(-118.6,94.7,-127.7,100.67,.87,.62,.74),od();for(const[D,L]of[[-123.85,81.3],[-121.22,81.9],[-118.35,87.51],[-118.17,88.23]])He(D,L,2.38);const sd=Ot();Me(-112.4,84.9,5.7,3.3,!1),Ie(-111.8,89.3,8.7),Ge(-115.2,86.8,5.4),sd();const ys=Xt(23612202);for(const D of[-1,1]){const L=($,U,Q)=>{const[X,lt]=pt(be,zo.a0+$,D*U);return[X,Oe+Q,lt]},Z=L(.58,1.18,0),J=L(.26,1.09,1.19),Y=L(.205,.99,2.28);T(...Z,...J,.031,.019),T(...J,...Y,.019,.013);const st=D>0?6:3;for(let $=0;$<st;$++){const U=.24+.77*$/(st-1),Q=D>0&&($===2||$===4||$===5),X=L(.095,U+.08,2.47+ys()*.055),lt=L(-.21,U,Q?2.74+ys()*.26:2.45+ys()*.12);T(...Y,...X,.01,.007),T(...X,...lt,.007,.004);const ht=L(-.25,U-.08,lt[1]-Oe-.16);T(...lt,...ht,.004,.002);for(const[nt,ot]of[[X,lt],[lt,ht]])for(let O=0;O<29*_;O++){const tt=ys(),it=nt[0]+tt*(ot[0]-nt[0]),rt=nt[1]+tt*(ot[1]-nt[1]),ct=nt[2]+tt*(ot[2]-nt[2]);xe(h,it,rt,ct,ys()*3,O*2.4,ys()*6,y(ys,.064,.125),Qe(ys,1).multiplyScalar(y(ys,.78,1.68))),Q&&O%4===0&&xe(u,it,rt,ct,ys()*6,ys()*6,ys()*6,.078,Wo(ys))}}}const Jn=Xt(2361),d1=(D,L,Z=.065)=>{const[J,Y]=pt(be,zo.a1-Z,D);return[J,Oe+L,Y]},vl=d1(-.74,.65),wl=d1(-.49,1.06);T(...d1(-1.09,0,.2),...vl,.026,.018),T(...vl,...wl,.018,.012);for(const D of[-.96,-.69,-.38,-.16,.31,.72,.94]){const L=d1(D*.78-.13,y(Jn,1.43,1.89)),Z=d1(D,y(Jn,1.94,2.24),.1);T(...wl,...L,.008,.005),T(...L,...Z,.005,.002);for(let J=0;J<42*_;J++){const Y=Jn(),st=L[0]+Y*(Z[0]-L[0]),$=L[1]+Y*(Z[1]-L[1]),U=L[2]+Y*(Z[2]-L[2]);xe(h,st,$,U,Jn()*3,J*2.4,Jn()*6,y(Jn,.055,.098),Qe(Jn,1))}}const Pa=(D,L,Z,J,Y,st,$)=>{const U=L<0||D<0,Q=U?.138:.385,X=Xt($),lt=new zs(1,3),ht=lt.getAttribute("position"),nt=it=>Math.sign(it)*Math.pow(Math.abs(it),U?.47:.86),ot=Q+Y*.42;for(let it=0;it<ht.count;it++){const rt=ht.getX(it),ct=ht.getY(it),ft=ht.getZ(it),gt=Math.sin(8*rt+4*ct+12*ft+$),bt=L+J*nt(ft),[yt,Gt]=pt(ae,-D+Z*nt(rt)+.0101*bt,bt);ht.setXYZ(it,yt,ot+Y*nt(ct)*(.58+.045*gt),Gt)}lt.computeVertexNormals(),w.push(lt);const O=new at,tt=new at;for(let it=0;it<st*_;it++){const rt=3*Math.floor(X()*ht.count/3);if(O.fromBufferAttribute(ht,rt).lerp(tt.fromBufferAttribute(ht,rt+1),X()),O.lerp(tt.fromBufferAttribute(ht,rt+2),1-Math.sqrt(X())),O.y<(U?.198:Q+.004))continue;const ct=Ce.smoothstep(O.y,ot,Q+Y),ft=Qe(X,1).multiplyScalar(y(X,.65,1.28)+.46*ct);U||ft.multiplyScalar(.68),ft.r*=1.18+.3*ct,xe(i,O.x,O.y,O.z,y(X,.25,1.82),it*2.4,X()*6.28,y(X,.036,U?.063:.074),ft)}};Pa(1.128,-1.347,.162,.382,.235,2950,28001),Pa(1.38,-1.128,.205,.161,.224,1820,28002),Pa(1.17,1.27,.16,.22,.13,400,29671),Pa(1.46,1.55,.21,.18,.16,460,29672),Pa(1.23,1.91,.19,.22,.19,510,29673);for(const[D,[L,Z,J,Y]]of[[-1.33,.28,.121,.214],[-.94,.225,.133,.228],[-.55,.3,.141,.239],[-.09,.29,.117,.217],[.32,.23,.129,.215],[.77,.32,.134,.225],[1.27,.32,.12,.205]].entries())Pa(-1.15,L,J,Z,Y,610,21970+D);const on=Xt(2197),Qn=Xt(2799),ta=[],ea=(D,L,Z)=>{const[J,Y]=pt(ae,D+.0101*L,L);return new at(J,Z,Y)},sr=(D,L,Z)=>{T(D.x,D.y,D.z,L.x,L.y,L.z,Z?.005:.009,.002,Z?x:ta);const J=new at,Y=Math.round((Z?16:24)*_);for(let st=0;st<Y;st++){J.lerpVectors(D,L,.09+.91*(st+1)/Y);const $=Z?y(Qn,.22,1.44):y(Qn,1.32,2.68),U=Z?y(Qn,.031,.068):y(Qn,.075,.148),Q=Qe(Qn,1).multiplyScalar(y(Qn,.54,1.26));Z?Q.multiply(new ue(1.74,1.11,1.44)):Q.multiply(new ue(1.48,1.23,1.06)),xe(Z?i:h,J.x,J.y,J.z,$,2.4*st,Qn()*6.28,U,Q)}};for(let D=0;D<28;D++){const L=-1.53+D*.112,Z=ea(1.15,L,.115),J=ea(y(on,1.1,1.19),L,y(on,.19,.28));T(Z.x,Z.y,Z.z,J.x,J.y,J.z,.014,.009);for(let Y=0;Y<6;Y++){const st=ea(y(on,1.01,1.3),L+y(on,-.096,.096),y(on,.34,.43)+.027*Math.cos(D*.45));sr(J,st,!0)}}const Aa=D=>Ft(D.map(([L,Z,J,Y])=>{const st=ea(L,Z,J),[$,U]=me(be,st.x,st.z);return[$,U,J,Y]}),ta),nd=[Aa([[1.612,-.787,.085,.092],[1.607,-.796,.138,.085],[1.586,-.814,.235,.062],[1.594,-.846,.36,.057],[1.57,-.87,.62,.05],[1.55,-.76,1.07,.056],[1.61,-.89,1.38,.036],[1.64,-1.23,1.57,.021],[1.59,-1.55,1.66,.009]]),Aa([[1.628,-.965,.09,.063],[1.632,-.974,.138,.058],[1.65,-.976,.217,.044],[1.643,-1.002,.33,.041],[1.65,-1.01,.48,.039],[1.62,-.84,.91,.042],[1.59,-.62,1.24,.037],[1.64,-.21,1.42,.028],[1.62,.36,1.29,.019],[1.66,.85,1.59,.014],[1.61,1.29,1.51,.007]])];Aa([[1.58,-.82,.27,.018],[1.529,-.78,.163,.029],[1.45,-.74,.113,.008]]),Aa([[1.59,-.82,.238,.016],[1.627,-.727,.149,.022],[1.66,-.66,.108,.006]]),Aa([[1.65,-.986,.231,.012],[1.594,-1.033,.154,.022],[1.519,-1.062,.108,.007]]),Aa([[1.65,-.977,.207,.014],[1.701,-.948,.15,.019],[1.744,-.92,.106,.006]]);const f1=Xt(21972799);for(const[D,L]of nd.entries()){const Z=D===0?11:31;for(let J=0;J<Z;J++){const Y=L.getPointAt((D===0?.59:.38)+(D===0?.41:.62)*J/(Z-1)),[st,$]=me(ae,Y.x,Y.z),U=ea(y(on,1.38,1.66),$+y(on,-.13,.13),Y.y+y(on,-.33,.26));sr(Y,U,!1);const Q=Y.clone().lerp(U,.64);sr(Q,ea(st-.0101*$-.12,$+y(on,-.16,.16),U.y+.14),!1);const X=2+Math.floor(4*f1());for(let lt=0;lt<X;lt++){const ht=Y.clone().lerp(U,y(f1,.22,.98)),nt=ea(y(f1,1.26,1.62),$+y(f1,-.12,.12),ht.y+y(f1,-.23,.09));sr(ht,nt,!1)}}}{const D=Vr.walls.find(ot=>ot.id===Cn.sign.wall),[L,Z]=D.points,J=r0(L,[Z[0]-L[0],Z[1]-L[1]]),Y=(ot,O,tt)=>{const[it,rt]=pt(J,ot,-D.thickness/2-tt);return new at(it,O,rt)},st=Xt(23422286),$=Xt(22862342),U=(ot,O,tt,it,rt)=>{T(ot.x,ot.y,ot.z,O.x,O.y,O.z,tt,it);const ct=new at;for(let ft=0;ft<Math.round(rt*_);ft++){ct.lerpVectors(ot,O,st());const gt=Qe(st,1).multiplyScalar(y(st,.85,1.72));xe(h,ct.x,ct.y,ct.z,y(st,.44,2.62),ft*2.4,y(st,-.8,.8),y(st,.041,.083),gt)}},Q=Y(1.76,.064,.29),X=Y(1.65,.52,.139),lt=Y(1.71,.93,.115),ht=Y(1.44,1.34,.136);U(Q,X,.026,.019,8),U(X,lt,.019,.014,16),U(lt,ht,.014,.009,25);const nt=[[ht,[[1.18,1.42],[.92,1.38],[.66,1.49],[.46,1.51],[.26,1.43]]],[ht,[[1.23,1.24],[.95,1.3],[.62,1.25],[.41,1.18],[.22,1.08]]],[lt,[[1.35,.84],[1.12,.87],[.92,.76],[.58,.69]]],[X,[[1.42,.62],[1.15,.6],[.94,.52]]]];for(const[ot,O]of nt){let tt=ot;for(const[it,[rt,ct]]of O.entries()){const ft=Y(rt,ct,y(st,.11,.195));U(tt,ft,.009-.0014*it,.006-.001*it,it===0?19:10);const gt=Y(rt+.04,ct+y(st,-.07,.054),y(st,.2,.26));U(ft,gt,.003,.001,12);const bt=ct>1?5:3;for(let yt=0;yt<bt;yt++){const Gt=tt.clone().lerp(ft,(yt+.5)/bt),[Mt]=me(J,Gt.x,Gt.z),xt=Y(Mt+y($,-.035,.075),Math.min(1.51,Gt.y+y($,-.108,.072)),y($,.206,.312));U(Gt,xt,.003,.001,29)}tt=ft}}for(let ot=0;ot<52;ot++){const O=Y(y(st,1.42,1.95),.07,y(st,.255,.36)),tt=Y(y(st,1.16,2.17),y(st,.24,.56),y(st,.15,.56));U(O,tt,.007,.002,23)}}{const D=Xt(228719),L=Xt(228759),Z=new zs(1,2),J=Z.getAttribute("position"),Y=ot=>Math.sign(ot)*Math.pow(Math.abs(ot),.65);for(let ot=0;ot<J.count;ot++){const O=Y(J.getX(ot)),tt=Y(J.getY(ot)),it=Y(J.getZ(ot)),[rt,ct]=pt(et,-1.014+.29*O,-.952+.052*it),ft=.348-.045*O+.014*Math.sin(7*O+3*it);J.setXYZ(ot,rt,.052+(.5+.5*tt)*(ft-.052),ct)}Z.computeVertexNormals(),w.push(Z);for(const[ot,O]of[[-.756,.304],[-.851,.337],[-1.024,.356],[-1.149,.378],[-1.26,.37]])for(let tt=0;tt<9;tt++){const[it,rt]=pt(et,ot+y(D,-.021,.021),y(D,-.974,-.935)),ct=tt%3-1,[ft,gt]=pt(et,ot+y(D,-.038,.043),-.948+ct*.047+y(D,-.013,.013)),bt=O+y(D,-.032,.023)-.022*Math.abs(ct);T(it,0,rt,ft,bt,gt,.003,.001);for(let yt=0;yt<3;yt++)xe(h,ft,bt,gt,y(D,.46,1.37),tt*1.84+yt*2.14,y(D,-.49,.49),y(D,.029,.048),Qe(D,2))}const st=new ks,$=new at,U=new at,Q=new at,X=new at,lt=new at,ht=new H0,nt=Xt(228764);for(let ot=0;ot<J.count;ot+=3){st.setFromAttributeAndIndices(J,ot,ot+1,ot+2).getNormal(U);const O=-U.x*et.cx-U.z*et.cz,tt=U.x*et.ax+U.z*et.az,it=Math.max(.09,O,-tt,.87*U.y),rt=Math.floor(5400*Math.sqrt(_)*st.getArea()*it+L());for(let ct=0;ct<rt;ct++){$.lerpVectors(st.a,st.b,L()).lerp(st.c,1-Math.sqrt(L()));const ft=$.y<.177;if(ft&&($.y<.074||O<.15))continue;const gt=ft?nt:L;Q.set(0,1,0),Math.abs(U.y)>.95&&Q.set(1,0,0),Q.cross(U).normalize().applyAxisAngle(U,gt()*6.28).addScaledVector(U,y(gt,.29,.96)).normalize(),X.crossVectors(Q,U).normalize().applyAxisAngle(Q,y(gt,-.64,.64)),ht.makeBasis(X,Q,lt.crossVectors(X,Q));const[bt,yt]=me(et,$.x,$.z),Gt=Math.min(y(gt,.037,.059),.88*(bt+1.356),.88*(-.818-yt)),Mt=Qe(gt,2).multiplyScalar(y(gt,.65,1.31)+.48*Ce.smoothstep($.y,.21,.39));Mt.r*=1.23,Mt.b*=.63,h.add(ht.scale(lt.setScalar(Gt)).setPosition($),Mt)}}}{const D=Xt(23582367),L=Xt(21962245),Z=(O,tt,it)=>{const[rt,ct]=pt(et,O,tt);return new at(rt,it,ct)},J=O=>{Ft(O.map(([ct,ft,gt,bt])=>{const[yt,Gt]=me(be,...pt(et,ct,ft));return[yt,Gt,gt,bt]}),ta);const[tt,it,rt]=O[O.length-1];return Z(tt,it,rt)},Y=(O,tt,it,rt)=>T(O.x,O.y,O.z,tt.x,tt.y,tt.z,it,rt,ta);J([[-1.35,.53,-.035,.072],[-1.354,.54,.18,.052],[-1.39,.49,.85,.043],[-1.36,.56,1.45,.038],[-1.45,.55,2.12,.045]]);const st=J([[-1.45,.55,2.12,.036],[-1.33,.56,2.36,.029],[-1.05,.47,2.66,.021]]),$=J([[-1.45,.55,2.12,.038],[-1.59,.63,2.43,.03],[-1.82,.65,2.85,.021]]),U=J([[-1.45,.55,2.12,.029],[-1.41,.67,2.53,.023],[-1.53,.87,3.08,.016]]),Q=[[st,-.862,.51,2.72],[st,-.96,.73,2.98],[st,-1.18,.64,3.18],[st,-1.29,.91,2.92],[st,-1.33,.37,3.14],[U,-1.13,1.09,3.22],[U,-1.39,.82,3.435],[U,-1.63,.51,3.43],[U,-1.71,1.1,3.16],[U,-1.89,.81,3.448],[$,-1.66,.56,2.81],[$,-1.93,.42,3.15],[$,-2.18,.59,3.01],[$,-2.12,.88,3.31],[$,-2.02,1.09,2.94],[$,-1.99,.56,2.76],[st,-1.21,.65,2.635],[U,-1.66,.69,3.2],[$,-1.99,.59,3.3]],X=new at;for(const[O,tt,it,rt]of Q){const ct=Z(tt,it,rt);Y(O,ct,y(D,.009,.015),.006);for(let ft=0;ft<12;ft++){const gt=ft*2.4+y(D,-.44,.44),bt=y(D,.072,.213),yt=O.clone().lerp(ct,y(D,.26,.98)),Gt=rt+y(D,-.12,.186),Mt=Math.max(Math.min(Gt,yt.y)<2.98?.444:.22,it+bt*Math.cos(gt)),xt=Z(tt+bt*Math.sin(gt),Mt,Gt);Y(yt,xt,.004,.002);const qt=Ce.smoothstep(Gt,2.68,3.49),Wt=Math.round(42*_);for(let mt=0;mt<Wt;mt++){const Pt=Math.sqrt((mt+L())/Wt);X.lerpVectors(yt,xt,Pt);const St=qt*Pt,$t=Qe(L,L()<.39+.61*St?2:1).multiplyScalar(y(L,.73,1.48)+St*1.17);$t.r*=1.05+.51*St,xe(h,X.x,X.y,X.z,y(L,.38,2.65)-.29*St,gt+2.4*mt,L()*6.28,y(L,.05,.091),$t)}}}const lt=Z(-1.64,.36,3.124),ht=Z(-1.48,-.05,3.018),nt=Z(-1.454,-.247,2.862);Y(U,lt,.014,.011),Y(lt,ht,.011,.009),Y(ht,nt,.009,.008);const ot=Xt(21962248);for(const[O,tt,it,rt]of[[-1.21,-.246,2.775,.159],[-1.336,-.291,2.563,.142],[-1.634,-.258,2.649,.148],[-1.716,-.274,2.761,.142],[-1.153,-.264,2.647,.114],[-1.544,-.234,2.777,.166]]){const ct=Z(O,tt,it);Y(nt,ct,.007,.004);for(let ft=0;ft<7;ft++){const gt=2.4*ft,bt=nt.clone().lerp(ct,y(ot,.31,.98)),yt=Z(O+rt*Math.cos(gt),tt+.038*Math.sin(gt),it+y(ot,-.107,.073));Y(bt,yt,.003,.0015);const Gt=Math.round(34*_);for(let Mt=0;Mt<Gt;Mt++){X.lerpVectors(bt,yt,Math.sqrt((Mt+ot())/Gt));const xt=Qe(ot,ot()<.39?2:1).multiplyScalar(y(ot,.73,1.48));xe(h,X.x,X.y,X.z,y(ot,.87,2.73),gt+Mt*2.4,ot()*6.28,y(ot,.043,.079),xt)}}}}{const D=Xt(21962287),L=Xt(22872197),Z=(nt,ot,O)=>{const[tt,it]=pt(et,nt,-O);return new at(tt,ot,it)},J=(nt,ot,O,tt)=>T(nt.x,nt.y,nt.z,ot.x,ot.y,ot.z,O,tt),Y=Z(1.13,.31,.34),st=Z(1.19,1.39,.27),$=Z(1.04,1.67,.236),U=Z(.82,2.08,.268);J(Y,st,.032,.022),J(st,$,.022,.016),J($,U,.016,.011);const Q=[[U,[[.73,2.39],[.54,2.61],[.31,2.68],[.09,2.63],[-.12,2.73],[-.39,2.67]]],[U,[[.93,2.33],[1.19,2.46],[1.43,2.52],[1.77,2.41]]],[$,[[.81,1.92],[.69,1.86],[.65,1.61]]],[st,[[1.41,1.63],[1.55,1.84],[1.84,1.98]]],[U,[[.66,2.21],[.565,2.06],[.57,1.9],[.61,1.76]]],[U,[[.76,2.33],[.62,2.51],[.37,2.58],[.06,2.58],[-.28,2.6],[-.63,2.49]]],[$,[[1.32,1.84],[1.55,2.04],[1.71,2.16],[1.96,2.07]]]];for(const[nt,ot]of Q){let O=nt;for(const[tt,[it,rt]]of ot.entries()){const ct=Z(it,rt,y(D,.295,.359));J(O,ct,.011-.0015*tt,.009-.0014*tt);const ft=rt>2.3?10:4;for(let gt=0;gt<ft;gt++){const bt=O.clone().lerp(ct,(gt+.5)/ft),yt=Z(it+y(D,-.018,.098),rt+y(D,Math.abs(it)<.46?-.01:-.075,.132),y(D,.326,.459));J(bt,yt,.004,.0018);const Gt=new at;for(let xt=0;xt<Math.round(9*_);xt++)Gt.lerpVectors(bt,yt,L()),xe(h,Gt.x,Gt.y,Gt.z,y(L,.42,2.41),xt*2.4,L()*6.28,y(L,.048,.103),Qe(L,1));if(gt%4===0)continue;const Mt=Wo(L);for(let xt=0;xt<Math.round(13*_);xt++)Gt.lerpVectors(bt,yt,y(L,.42,1)),xe(u,Gt.x,Gt.y,Gt.z,L()*6,L()*6,L()*6,y(L,.027,.059),Mt.clone().multiplyScalar(y(L,.65,1.34)))}O=ct}}const X=Xt(228741),lt=Xt(219641),ht=[[U,[[.71,2.27],[.53,2.48],[.29,2.58],[.03,2.63],[-.24,2.57],[-.48,2.55],[-.67,2.61],[-.86,2.49],[-1.03,2.34]]],[U,[[1.02,2.24],[1.29,2.27],[1.53,2.41],[1.84,2.31]]],[$,[[1.22,1.88],[1.44,2.11],[1.78,2.18]]],[$,[[.87,1.78],[1.03,2.02],[1.26,2.16],[1.53,2.12]]],[U,[[.96,2.31],[.88,2.56],[.69,2.62],[.47,2.65],[.24,2.68],[.014,2.59],[-.18,2.67],[-.42,2.65],[-.65,2.54]]],[U,[[.61,2.34],[.49,2.52],[.23,2.56],[.04,2.57],[-.21,2.55],[-.43,2.56]]],[U,[[.71,2.27],[.68,2.44],[.88,2.51],[1.07,2.44]]]];for(const[nt,ot]of ht){let O=nt;for(const[tt,it]of ot){const rt=Z(tt,it,y(X,.355,.452));J(O,rt,O===nt?.016:.01,.007);for(let ct=0;ct<8;ct++){const ft=O.clone().lerp(rt,(ct+.5)/8),[gt]=me(et,ft.x,ft.z),bt=y(X,-.132,.205),yt=Z(gt+y(X,-.094,.094),Math.max(Math.abs(gt)<.6?2.56:0,ft.y+bt),y(X,.367,.592));J(ft,yt,.004,.0015);const Gt=new at;for(let Mt=0;Mt<Math.round(24*_);Mt++)Gt.lerpVectors(ft,yt,lt()),xe(h,Gt.x,Gt.y,Gt.z,y(lt,.32,2.7),Mt*2.4,lt()*6,y(lt,.046,.091),Qe(lt).multiplyScalar(y(lt,.86,1.72)));if(X()<.17)for(let Mt=0;Mt<6;Mt++)Gt.lerpVectors(ft,yt,y(lt,.7,1)),xe(u,Gt.x,Gt.y,Gt.z,lt()*6,lt()*6,lt()*6,y(lt,.026,.051),Wo(lt))}O=rt}}}{const D=Xt(22872196),L=new zs(1,7),Z=L.getAttribute("position"),J=O=>Math.sign(O)*Math.pow(Math.abs(O),.58);for(let O=0;O<Z.count;O++){const tt=Z.getX(O),it=Z.getY(O),rt=Z.getZ(O),ct=.014*Math.sin(13*tt+9*rt+8*it),ft=J(it),gt=.068*Math.sin(5*tt+1.7*rt)+.044*Math.cos(8*rt-3*tt),bt=.86+.545*ft+(.5+.5*ft)*gt,yt=Ce.smoothstep(ft,-.96,-.08),Gt=Ce.smoothstep(bt,.427,.62),Mt=Gt*Ce.smoothstep(tt,-.14,.75),xt=1.145+.125*yt+J(tt)*(.47+.111*yt+ct-.055*ft*ft)+Mt*(.269-.062*ft+.026*Math.cos(8*rt+4*it)),qt=-.56-.04*yt+J(rt)*(.291+.024*yt+ct-.052*ft*ft)-Gt*(.042+.029*Math.max(0,-rt))-.026*Mt,[Wt,mt]=pt(et,xt,qt);Z.setXYZ(O,Wt,bt,mt)}L.computeVertexNormals(),w.push(L);const Y=new at,st=new at,$=O=>{const tt=3*Math.floor(O()*Z.count/3);Y.fromBufferAttribute(Z,tt).lerp(st.fromBufferAttribute(Z,tt+1),O()),Y.lerp(st.fromBufferAttribute(Z,tt+2),1-Math.sqrt(O()))};for(let O=0;O<Math.round(4900*_);O++){if($(D),Y.y<.522)continue;const tt=Ce.smoothstep(Y.y,.34,1.4),it=Qe(D,2).multiplyScalar(y(D,.75,1.46)+tt*.69);xe(h,Y.x,Y.y,Y.z,y(D,.12,2.36),O*2.4,D()*6.28,y(D,.052,.082),it)}const U=Xt(22872143);for(let O=0;O<38;O++){const tt=.783+.835*(O+U())/38,it=.303*Ce.smoothstep(tt,1.4,1.61),[rt,ct]=pt(et,tt,y(U,-.909,-.849)),[ft,gt]=pt(et,tt+it+y(U,-.07,.117),y(U,-.995,-.944)),bt=y(U,.524,.736),yt=.471;T(rt,.349,ct,rt,yt,ct,.006,.004),T(rt,yt,ct,ft,bt,gt,.004,.002);for(let Gt=0;Gt<Math.round(37*_);Gt++){const Mt=U(),xt=Qe(U,U()<.44?2:0).multiplyScalar(y(U,.82,1.51));xe(i,rt+Mt*(ft-rt),yt+Mt*(bt-yt),ct+Mt*(gt-ct),y(U,.31,2.24),Gt*2.4,U()*6,Math.min(.82*(yt+Mt*(bt-yt)-.425),y(U,.043,.079)),xt)}}const Q=Xt(25402196),X=Xt(21962286);for(let O=0;O<340;O++){$(X);const[tt,it]=me(et,Y.x,Y.z);if(Y.y<.76||tt>.89||it>-.51)continue;const[rt,ct]=pt(et,Math.max(.592,tt-y(X,.08,.175)),it-.066),ft=Y.y+y(X,-.018,.131);T(Y.x,Y.y,Y.z,rt,ft,ct,.005,.002);for(let gt=0;gt<Math.round(15*_);gt++){const bt=X();xe(i,Y.x+(rt-Y.x)*bt,Y.y+(ft-Y.y)*bt,Y.z+(ct-Y.z)*bt,y(X,.27,2.1),gt*2.4,X()*6,y(X,.045,.073),Qe(X,2))}if(O%2)for(let gt=0;gt<5;gt++)xe(i,rt,ft,ct,X()*6,gt*2.4,X()*6,y(X,.023,.045),Qe(Q,2))}const lt=Xt(21962327);for(let O=0;O<192;O++){$(lt);const[tt,it]=me(et,Y.x,Y.z);if(Y.y<.55||it>-.77&&Y.y<1.25)continue;const[rt,ct]=pt(et,tt+y(lt,-.024,.024),Math.max(-1.023,it-(it<-.77?.044:.016))),ft=Y.y+y(lt,.012,.061);T(Y.x,Y.y,Y.z,rt,ft,ct,.004,.002);const gt=3+Math.floor(lt()*4),bt=it<-.83&&tt>.89&&ft>.77&&ft<1.24&&(tt>1.58||O%2===0),yt=Math.abs(tt-.85)<.035&&ft>1.3&&ft<1.4&&it>-.86&&it<-.68||Math.abs(tt-1.71)<.08&&ft>1.37&&it>-.8&&it<-.71;for(let Gt=0;Gt<gt;Gt++){const Mt=y(lt,.68,1.25),xt=bt?new ue(.49*Mt,.63*Mt,.99*Mt):Qe(Q,2).multiplyScalar(Mt);yt&&xt.setRGB(.42*Mt,.56*Mt,.95*Mt),xe(bt?m:i,rt,ft,ct,y(lt,.15,2.45),Gt*2.4+O,lt()*6.28,y(lt,.021,.044),xt)}}const ht=Xt(22872146),nt=new Od,ot=new ks;nt.direction.set(et.cx,0,et.cz);for(const[O,tt]of[[1.84,.6],[1.79,.7],[1.57,.89],[1.41,1.06],[1.32,1.19],[1.24,.994],[1.15,.814],[1.04,1.117],[.96,1.02],[.891,1.093],[.803,.986],[.776,.575]]){const[it,rt]=pt(et,O+y(ht,-.036,.051),-1.12);nt.origin.set(it,tt-.052,rt);let ct=1/0;for(let yt=0;yt<Z.count;yt+=3)ot.setFromAttributeAndIndices(Z,yt,yt+1,yt+2),nt.intersectTriangle(ot.a,ot.b,ot.c,!1,st)&&(ct=Math.min(ct,st.distanceTo(nt.origin)));if(!Number.isFinite(ct))continue;nt.at(ct,Y);const[ft,gt]=pt(et,O,y(ht,-1.026,-1.011));T(Y.x,Y.y,Y.z,ft,tt,gt,.0038,.002);for(let yt=0;yt<8;yt++){const Gt=(yt+ht())*.096,Mt=Qe(ht,2).multiplyScalar(y(ht,.83,1.38));xe(i,Y.x+Gt*(ft-Y.x),Y.y+Gt*(tt-Y.y),Y.z+Gt*(gt-Y.z),y(ht,.33,2.18),yt*2.4,ht()*6,y(ht,.029,.046),Mt)}const bt=4+Math.floor(4*ht());for(let yt=0;yt<bt;yt++){const Gt=2.4*yt,Mt=.025*Math.sqrt(yt/bt),[xt,qt]=pt(et,O+Mt*Math.cos(Gt),-1.036),Wt=tt+Mt*Math.sin(Gt);T(ft,tt,gt,xt,Wt,qt,.0016,.001);const mt=y(ht,.89,1.38);xe(m,xt,Wt,qt,y(ht,.69,1.84),y(ht,-.43,1.44),Gt,y(ht,.016,.027),new ue(.46*mt,.61*mt,1.04*mt))}}}{const D=et,L=Xt(21962287),Z=Xt(2287591),J=new zs(1,4),Y=J.getAttribute("position"),st=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),.66);for(let tt=0;tt<Y.count;tt++){const it=Y.getX(tt),rt=Y.getY(tt),ct=Y.getZ(tt),ft=.018*Math.sin(7*it+9*ct+5*rt),gt=1-.24*Ce.smoothstep(rt,-.36,.91),[bt,yt]=pt(D,-1-.035*rt+st(it)*(.251+ft)*gt,-.43+st(ct)*(.134+ft)*gt);Y.setXYZ(tt,bt,.815+st(rt)*(.462+ft)-.044*it+.028*ct,yt)}J.computeVertexNormals(),w.push(J);const $=J.getAttribute("normal"),U=new at,Q=new at,X=new at,lt=new at,ht=new at,nt=new at,ot=new H0,O=new ks;for(let tt=0;tt<Y.count;tt+=3){O.setFromAttributeAndIndices(Y,tt,tt+1,tt+2),X.fromBufferAttribute($,tt);const it=-X.x*D.cx-X.z*D.cz,rt=.18+.82*Ce.smoothstep(it,-.45,.68),ct=Math.floor(O.getArea()*rt*2950*Math.sqrt(_)+L());for(let ft=0;ft<ct;ft++){if(U.lerpVectors(O.a,O.b,L()).lerp(O.c,1-Math.sqrt(L())),U.y<.458)continue;lt.set(0,1,0),Math.abs(X.y)>.94&&lt.set(1,0,0),lt.cross(X).normalize().applyAxisAngle(X,L()*Math.PI);const gt=Ce.smoothstep(U.y+y(L,-.108,.108),.68,1.32),bt=Ce.smoothstep(.55*X.y+.36*it+y(Z,-.42,.42),-.25,.93),yt=Qe(L,2).multiplyScalar(y(L,.58,1.12)+.72*bt+.19*gt);yt.r*=1.08+.34*bt,yt.b*=.61,U.y>1.17&&L()<.1&&yt.setRGB(.37,.13,.036);for(const Gt of[-1,1]){ht.copy(lt).multiplyScalar(Gt).applyAxisAngle(X,y(Z,-.51,.51)).addScaledVector(X,y(L,.26,1.08)),ht.y+=y(L,-.27,.31)+.54*gt,ht.normalize(),nt.crossVectors(ht,X).normalize().applyAxisAngle(ht,y(L,-.78,.78)),ot.makeBasis(nt,ht,Q.crossVectors(nt,ht));const Mt=y(L,.03,.051+.007*gt)*(.93+.18*bt)*Ce.smoothstep(U.y,.39,.49);ot.scale(Q.set(Mt*y(Z,.68,1.05),Mt,Mt)).setPosition(U),i.add(ot,yt.clone().multiplyScalar(y(L,.64,1.26)))}}}}const p1=[-138.08,90.62],Ec=[-137.92,92.25];n0(...p1,...Ec,1.44,.8,0,0,!0);for(const D of Zp)n0(...D.from,...D.to,D.height,D.depth);for(const{at:[D,L],radius:Z,height:J}of Jp){const Y=Math.max(2,Math.round((J-Z)/(Z*.4)));for(let st=0;st<Y;st++)W(D,Z*.8+(J-Z*1.65)*st/(Y-1),L,Z*(.88+.12*Math.sin(Math.PI*(st+.6)/Y)),230,0,h,.085);j.push({x:D,z:L,r:Z*.8})}for(const D of Kp)D.pollard?Me(...D.at,D.height,D.crown,!0):De(...D.at,D.height,D.crown,D.lean);const Ko=Xt(2680);for(const D of fu){const L=new tn(D.path.map(Y=>new at(...Y)));for(let Y=0;Y<12;Y++){const st=L.getPoint(Y/12),$=L.getPoint((Y+1)/12);T(st.x,st.y,st.z,$.x,$.y,$.z,.03-Y*.0018,.0282-Y*.0018)}const[Z,J]=D.out;for(let Y=0;Y<D.leaves*_;Y++){const st=Math.pow(Ko(),.75),$=L.getPoint(st),U=Ko()*Math.PI*2,Q=D.spread*Math.sqrt(Ko())*(.65+.35*Math.sin(st*23)),X=Math.cos(U)*Q,lt=Ko()*Math.min(.42,D.spread*.7),ht=$.x-J*X+Z*lt,nt=$.y+Math.sin(U)*Q,ot=$.z+Z*X+J*lt;nt<.55||(Ko()<D.pink?xe(u,ht,nt,ot,Ko()*6,Ko()*6,Ko()*6,y(Ko,.05,.08),Wo(Ko)):xe(h,ht,nt,ot,Ko()*6,Ko()*6,Ko()*6,y(Ko,.1,.16),Qe(Ko)))}}{const D=Xt(220654),L=Xt(220454),Z=(U,Q,X)=>(T(U.x,U.y,U.z,Q.x,Q.y,Q.z,X,X*.5),Q),J=new at,Y=(U,Q,X=!1,lt=1)=>{Z(U,Q,.004);const ht=L()*Math.PI*2,nt=Math.ceil(5*Math.sqrt(_));for(let ot=0;ot<nt;ot++){J.lerpVectors(U,Q,(ot+.55)/nt);for(let O=0;O<3;O++){const tt=Qe(L,2).multiplyScalar(lt*y(L,.86,1.48));tt.r*=1.18,xe(h,J.x,J.y,J.z,y(L,.51,1.83),ht+2.094*O+1.04*ot,y(L,-.54,.54),y(L,.075,.138),tt)}}if(X){const ot=new ue(.85,.046,.068);for(let O=0;O<4;O++)J.lerpVectors(U,Q,1-.053*O),xe(m,J.x,J.y,J.z,y(L,.4,1.6),ht+2.4*O,.18,y(L,.023,.035),ot.clone().multiplyScalar(y(L,.81,1.25)))}},{inset:st,height:$=.9}=br;for(const U of br.edges){const{len:Q,point:X}=Os[U],lt=Q-(U===2?.7:U===8?1.06:.18);for(let ht=U===4?.7:.25;ht<lt;ht+=y(D,.12,.28)){const[nt,ot]=X(ht,st+y(D,-.16,.16)),O=new at(nt,So+$-.17,ot),tt=U===6?Q-ht:U===7?ht:2,it=.27+.73*Ce.smoothstep(tt,.17,.98),rt=(U===2&&ht>.52?.26:.15)*D(),ct=Z(O,O.clone().add(new at(.03,(.16+rt)*it,.01)),.009);for(let ft=0;ft<6;ft++){const gt=ft*2.4+ht,bt=ft%2===0,yt=bt?O.clone().lerp(ct,.26+.1*ft):ct,Gt=yt.clone().add(new at(.13*Math.cos(gt),(y(D,.04,.19)+(bt?.06:0))*it,.13*Math.sin(gt)));Y(yt,Gt,!1,bt?.66:.93)}}}for(const U of mo.shrubs){if(U.kind!=="oleander")continue;const[Q,X]=U.at,lt=U.scale,ht=new at(Q,So-.02,X);for(let nt=0;nt<11;nt++){const ot=nt*2.4,O=lt*y(D,.06,.36),tt=Z(ht,new at(Q+O*Math.cos(ot),So+lt*y(D,.89,1.33),X+O*Math.sin(ot)),.017);q(tt.x,tt.y,tt.z,.16*lt,1.15);for(let it=0;it<12;it++){const rt=ot+it*2.4,ct=lt*y(D,.09,.27),ft=tt.clone().add(new at(ct*Math.cos(rt),lt*y(D,.05,.3),ct*Math.sin(rt)));Y(tt,ft,D()<.14)}}}for(const U of[2,4]){const{point:Q,len:X}=Os[U],lt=Xt(220600+U),ht=(nt,ot,O)=>{const[tt,it]=Q(U===2?X-nt:nt,st+ot);return new at(tt,So+O,it)};for(let nt=0;nt<15;nt++){const ot=nt*2.4,O=.2+.046*nt,tt=Z(ht(.62,0,O-.09),ht(.5,.14*Math.sin(ot),O+.052),.008);for(let it=0;it<6;it++){const rt=O+y(lt,.08,.23);Y(tt,ht(y(lt,.43,.55),y(lt,-.21,.21),rt))}}}}{const D=Xt(22060409),L=Xt(22060410),Z=(xt,qt,Wt,mt)=>{const[Pt,St]=Os[xt].point(qt,Wt);return new at(Pt,So+mt,St)},J=(xt,qt,Wt)=>(T(xt.x,xt.y,xt.z,qt.x,qt.y,qt.z,Wt,Wt*.65),qt),Y=new ue(.75,.031,.038),st=new ue(.51,.57,.96),$=(xt,qt,Wt,mt,Pt)=>{J(xt,qt,.0045);const St=Math.ceil(5*Math.sqrt(_)),$t=new at,Rt=Qe(L,L()<.55?2:1).multiplyScalar(y(L,.79,1.46));Rt.r*=1.31,Rt.g*=.77;for(let Yt=0;Yt<St;Yt++){$t.lerpVectors(xt,qt,(Yt+.7)/St);for(const le of[-1,1])xe(i,$t.x,$t.y,$t.z,mt+y(L,-.46,.46),Wt+le*y(L,.31,1.22),y(L,-.55,.55),y(L,.068,.099),Rt.clone().multiplyScalar(y(L,.83,1.32)));Pt&&Yt>=St-3&&xe(m,$t.x,$t.y,$t.z,y(L,.64,1.66),Wt+y(L,-1.3,1.3),Yt*1.4,y(L,.025,.046),Pt)}};for(const[xt,qt,Wt]of[[0,.49,.07],[0,.65,.04],[1,1.52,.1],[2,.44,.012],[2,.66,.07],[4,.95,.083],[5,.18,.05],[5,.41,.094],[6,.89,.047],[6,1.05,-.019],[6,1.23,.055],[7,1.73,.1],[7,1.96,.041],[8,.38,.135]]){const{dx:mt,dz:Pt}=Os[xt],St=Math.atan2(-Pt,mt),$t=Z(xt,qt,.43,y(D,.27,.51)),Rt=J($t,Z(xt,qt,.075,y(D,.213,.285)),.011),Yt=y(D,-.074,.074),le=J(Rt,Z(xt,qt+Yt,-.104,.182),.008);for(const ce of[-1,0,1]){const Ee=qt+Yt+ce*y(D,.062,.126),Re=.06+Wt+(ce===0?0:y(D,.015,.074));$(le,Z(xt,Ee,-.15,Re),St+ce*.75,y(D,1.43,2.46)+(.075-Wt)*4)}}const U=mo.shrubs.find(xt=>xt.id==="np-terrace-oleander-1"),[Q,X]=U.at,lt=Xt(22061125),ht=new at(Q,So-.02,X);for(let xt=0;xt<11;xt++){const qt=xt*2.4,Wt=y(lt,.1,.355),mt=y(lt,1.31,1.87),Pt=(Yt,le)=>new at(Q+Yt*Math.cos(qt),So+le,X+Yt*Math.sin(qt)),St=J(ht,Pt(Wt*.45,.79),.023),$t=J(St,Pt(Wt,mt-.3),.015),Rt=J($t,Pt(Wt*.91,mt),.009);for(let Yt=0;Yt<12;Yt++){const le=$t.clone().lerp(Rt,Yt/11),ce=qt+Yt*2.4,Ee=y(lt,.1,.207),Re=le.clone().add(new at(Ee*Math.cos(ce),y(lt,.033,.208),Ee*Math.sin(ce)));$(le,Re,Math.PI/2-ce,y(lt,.46,1.53),Yt>5&&lt()<.26?Y:void 0)}}const nt=Os[16],ot=Math.atan2(nt.dz,-nt.dx),O=(xt,qt,Wt=.32)=>Z(16,nt.len+xt,Wt,qt);let tt=O(.37,-.02);const it=Xt(22060438);for(let xt=1;xt<=11;xt++){const qt=1.91*(xt+y(it,-.23,.16))/11,Wt=tt;tt=J(Wt,O(.37+.063*Math.sin(xt*1.6),qt),.026-.0014*xt);for(let mt=0;mt<5;mt++){const Pt=(xt*5+mt)*2.4,St=y(it,.68,1),$t=Wt.clone().lerp(tt,y(it,.08,.97)),Rt=.37+.215*St*Math.cos(Pt),Yt=.39+.133*St*Math.sin(Pt),le=Math.min(1.95,$t.y-So+y(it,.06,.26)),ce=O(Rt,le,Yt);$($t,ce,ot+Pt,.81);for(const Ee of[-1,1]){const Re=O(Rt+Ee*y(it,.036,.084),Math.min(2.04,le+y(it,-.075,.174)),Yt+y(it,-.035,.047));$(ce,Re,ot+Pt+Ee*.83,y(it,.48,1.88),xt>3&&it()<.44?st:void 0)}}}for(let xt=1;xt<=9;xt++){const qt=.37-.16*xt;tt=J(tt,O(qt,2.025+.024*Math.sin(xt)),.011);for(let Wt=0;Wt<5;Wt++){const mt=O(qt+y(D,-.11,.08),y(D,1.78,2.04),y(D,.285,.47));$(tt,mt,ot+y(D,-1.51,1.51),2.16,D()<.24?st:void 0)}}const rt=Xt(22060960),ct=Xt(22060961),ft=O(.54,-.025,.59),gt=new ue(.93,.92,.92);for(const[xt,qt,Wt,mt]of[[.31,.21,.67,.174],[.73,.31,.71,.22],[.95,.47,.56,.16],[.44,.52,.71,.215],[.88,.72,.58,.18],[.69,.91,.66,.199],[.35,.87,.67,.199],[.19,1.13,.63,.169],[.45,1.23,.64,.196],[.66,1.49,.66,.187],[.78,1.71,.59,.141],[.31,1.75,.61,.167]]){const Pt=J(ft,O(xt,qt,Wt),.012+.018*mt);q(Pt.x,Pt.y,Pt.z,mt*.72,1.23);const St=y(rt,-.087,.085);for(let $t=0;$t<17;$t++){const Rt=$t*2.4+qt*7,Yt=y(rt,-.6,1),le=mt*Math.sqrt(1-Yt*Yt)*y(rt,1.04,1.38),ce=O(xt+le*Math.cos(Rt)+St*Yt,qt+mt*Yt*1.38,Wt+le*Math.sin(Rt)),Ee=qt>.36&&rt()<(qt>1?.64:.29);if($(Pt,ce,ot+Rt,y(rt,.48,1.54),Ee?rt()<.35?gt:st:void 0),Ee&&Yt>-.35){const Re=ce.clone().sub(Pt).normalize(),Ze=ct()<.42?4:2;for(let ke=0;ke<Ze;ke++){const Ve=Rt+ke*2.4,s0=ce.clone().addScaledVector(Re,y(ct,.024,.041));s0.x+=.021*Math.cos(Ve),s0.z+=.021*Math.sin(Ve),s0.y+=y(ct,-.012,.012),J(ce,s0,.0018),xe(m,s0.x,s0.y,s0.z,y(ct,.62,1.63),Ve,y(ct,-.55,.55),y(ct,.028,.042),ct()<.49?gt:st)}}}}const bt=Xt(22040670);for(const{joint:xt,side:qt,node:Wt}of _e){const mt=xt.y>3.81,Pt=xt.y<2.87,St=qt<0?.024:-.114,$t=J(xt,Wt(St,xt.y+.063,.28),.013);if(mt||Pt){const Rt=J($t,Wt(.16,xt.y+.034,.47),.009),Yt=mt?.134:.107;q(Rt.x,Rt.y,Rt.z,Yt,.92);for(let le=0;le<19;le++){const ce=le*2.4,Ee=Wt(.21+.162*Math.cos(ce),xt.y+y(bt,-.034,.144),.52+.172*Math.sin(ce));$(Rt,Ee,ce,y(bt,.5,1.79))}}for(let Rt=0;Rt<12;Rt++){const Yt=y(bt,-.052,.207),le=mt||Pt?y(bt,.064,.42):St+y(bt,-.032,.022),ce=Wt(le,xt.y+Yt,y(bt,.35,.62));J($t,ce,.005);const Ee=Math.ceil(8*Math.sqrt(_)),Re=(mt||xt.y>3.46||Pt)&&bt()<(mt?.72:.28),Ze=Rt*2.4;for(let ke=0;ke<Ee;ke++){const Ve=$t.clone().lerp(ce,(ke+.72)/Ee);xe(i,Ve.x,Ve.y,Ve.z,y(L,.48,1.91),Ze+2.4*ke,y(L,-.63,.63),y(L,.058,.088),Qe(L,1)),ke%2===0&&xe(i,Ve.x,Ve.y,Ve.z,y(L,.9,2.19),Ze+2.4*ke+Math.PI,y(L,-.55,.55),y(L,.059,.087),Qe(L,2)),Re&&ke>=Ee-3&&xe(u,Ve.x,Ve.y,Ve.z,L()*6,Ze+2.4*ke,L()*6,y(L,.04,.059),Wo(L))}}}const yt=Xt(22060755),Gt=Z(0,.47,.48,-.025),Mt=J(Gt,Z(0,.38,.44,.31),.024);for(const[xt,qt,Wt,mt]of[[-.14,.47,.56,.43],[-.17,.17,.23,.68],[-.11,-.1,-.19,.32],[.06,.12,.86,.57],[.19,-.13,.13,.72],[.37,-.125,-.29,.21],[.58,.13,.53,.63],[.84,-.105,.11,.34],[1.04,-.1,-.05,.14]]){const Pt=J(Mt,Z(0,Math.max(.09,xt*.82),.22,Math.max(.3,Wt*.83)),.014),St=J(Pt,Z(0,xt,qt,.27+Math.max(0,Wt*.66)),.009),$t=J(St,Z(0,xt,qt,Wt),.007);for(let Rt=0;Rt<12;Rt++){const Yt=Rt<4?Pt.clone().lerp(St,(Rt+1)/4):St.clone().lerp($t,(Rt-3)/8),le=Rt*2.4+xt*3,ce=y(yt,.086,.164),Ee=Yt.clone().add(new at(ce*Math.cos(le),y(yt,-.095,.17),ce*Math.sin(le)));if(Ee.y<So+.17&&(qt<0?Ee.x=Math.max(Ee.x,Z(0,xt,-.085,0).x):Ee.z=Math.max(Ee.z,Z(0,-.09,qt,0).z)),$(Yt,Ee,le,y(yt,.46,2.43)),yt()<mt){const Re=Wo(yt);for(let Ze=0;Ze<5;Ze++){const ke=Yt.clone().lerp(Ee,.6+.1*Ze);xe(u,ke.x,ke.y,ke.z,yt()*6,Ze*2.4,yt()*6,y(yt,.038,.064),Re)}}}}}const Tc=new $r(1,1,2,6),jc=Tc.getAttribute("position");for(let D=0;D<jc.count;D++){const L=Math.floor(D/3)/6,Z=jc.getX(D)*(.54+.65*Math.sin(Math.PI*L))*(1-.98*L**5);jc.setXYZ(D,Z,L,-.19*L*L+.018*Math.abs(Z))}Tc.computeVertexNormals();{const D=Xt(29742363),L=Xt(22012972),Z=(it,rt,ct)=>{const[ft,gt]=pt(Te,it,rt);return new at(ft,ct,gt)},J=(it,rt)=>it+rt>2.45&&it-rt<4.27||it+rt>6.31&&it-rt<8.11,Y=new at,st=Math.round(6+7*_);for(const it of nc){const rt=it>6?.713:it<3?.69:.644;for(const ct of[-.3,0,.3]){const ft=it+ct,gt=J(ft,.32)?.968:1.015,bt=Z(ft,gt,.316),yt=Z(ft,gt,y(D,.363,.384)),Gt=Z(ft+y(D,-.033,.033),gt,y(D,.495,.527));T(bt.x,bt.y,bt.z,yt.x,yt.y,yt.z,.015,.012),T(yt.x,yt.y,yt.z,Gt.x,Gt.y,Gt.z,.012,.007);const Mt=y(D,.83,1.27),xt=rt+y(D,-.018,.023)+(ft>7.59?.084:0);for(const[qt,Wt,mt]of[[.342,.906,0],[.384,1.198,0],[.45,.93,1],[.508,.958,1],[.581,.929,1],[xt,.975,2]]){const Pt=qt<.48?yt:Gt;for(const St of[-.154,-.052,.052,.154]){const $t=ft+St+y(D,-.022,.022),Rt=Z($t,Wt+y(D,-.014,.014),qt+y(D,-1,1)*(mt?.031:.008));T(Pt.x,Pt.y,Pt.z,Rt.x,Rt.y,Rt.z,.0045,.0017);const Yt=L()*Math.PI*2;for(let le=0;le<st;le++){Y.lerpVectors(Pt,Rt,y(L,.59,1));const[ce,Ee]=me(Te,Y.x,Y.z),Ze=J(ce,.17)?Wt>1.1?.498-Y.y:1.111-Ee:1.34-Ee,ke=.89*Math.min(Ee-.797,Ze),Ve=y(L,.095,.133)*Math.pow(.5/_,.27),s0=Qe(L,2).multiplyScalar(Mt*(.77+.21*mt)*y(L,.78,1.33));s0.r*=1.27;const d0=mt?y(L,.61,1.98)-.14*mt:y(L,.62,1.69);xe(i,Y.x,Y.y,Y.z,d0,Yt+le*2.4,y(L,-.44,.44),Math.min(Ve,ke,(Y.y-.322)*(mt?2.35:4.45)),s0)}}}}}const $=(it,rt,ct,ft,gt)=>{const bt=Z(rt,ct,ft);return T(it.x,it.y,it.z,bt.x,bt.y,bt.z,gt,gt*.72),bt},U=Xt(31722974),Q=Xt(31712363),X=(it,rt,ct,ft,gt)=>{const bt=$(it,rt,ct,ft,.014);for(let yt=0;yt<10;yt++){const Gt=it.clone().lerp(bt,y(U,.44,1)),[Mt,xt]=me(Te,Gt.x,Gt.z),qt=yt*2.4+y(U,-.4,.4),Wt=$(Gt,Mt+Math.cos(qt)*gt,Ce.clamp(xt+Math.sin(qt)*.096,.948,J(Mt,.32)?.961:1.159),Gt.y+y(U,-.09,.155),.004),mt=Wt.y>1.41&&Q()<.33,Pt=y(Q,.109,.151)*(mt?.82:1),St=y(Q,.69,1.22),$t=7+Math.round(2*_);for(let Rt=0;Rt<$t;Rt++){const Yt=qt+(Rt+y(Q,-.17,.17))*Math.PI*2/$t,le=mt?Qe(Q,2).multiplyScalar(1.63):new ue(.039,.095,.058);le.multiplyScalar(St*y(Q,.78,1.25));const ce=y(Q,1.05,2.07)-(mt?.54:0);xe(p,Wt.x,Wt.y,Wt.z,ce,Yt,y(Q,-.19,.19),Pt*y(Q,.81,1),le)}}},lt=$(Z(5.773,1.144,.316),5.773,1.144,.64,.047),ht=$(lt,6.045,.942,.918,.037),nt=$(ht,5.893,1.104,1.18,.028),ot=$(nt,5.985,1.077,1.57,.022),O=$(ht,6.264,.96,1.21,.025),tt=$(O,6.372,.951,1.568,.019);X(lt,5.59,1.079,.844,.134),X(ht,5.648,1.04,.939,.121),X(nt,5.664,1.096,1.369,.134),X(ot,5.728,1.109,1.765,.134),X(ot,6.111,1.026,1.685,.143),X(tt,6.243,.954,1.831,.132),X(tt,6.521,.958,1.725,.135),X(O,6.495,.948,1.324,.127),X(O,6.124,1.022,1.323,.141)}se();const nr=Fh.find(D=>D.id==="o13");j.push({x:nr.x,z:nr.z,r:.3});const[ad,rd]=me(Te,nr.x+hc[0],nr.z+hc[1]),xl=(D,L)=>Math.hypot(D+ad,L-rd)-.28,qc=(D,L)=>D-6.46-.75*Math.max(0,L-2.4);(()=>{const D=Xt(3170755),L=Xt(3170756),Z=(Q,X,lt)=>{const[ht,nt]=pt(Te,-Q,X);return new at(ht,lt,nt)},J=(Q,X,lt)=>(T(Q.x,Q.y,Q.z,X.x,X.y,X.z,lt,lt*.43),X),Y=[[6.68,1.57,.389],[6.69,1.78,.486],[6.7,1.99,.52],[6.89,1.556,.452],[6.89,1.78,.534],[6.9,1.973,.576],[6.72,2.196,.386],[6.96,2.208,.525],[7.13,2.394,.413],[7.35,2.354,.513],[7.55,2.524,.468],[7.77,2.413,.555],[7.93,2.282,.53],[8.09,2.222,.488],[8.293,2.306,.44],[7.17,2.629,.315],[7.413,2.732,.405],[7.72,2.753,.362],[8.031,2.655,.294],[7.12,2.85,.42],[7.33,3.04,.54],[7.57,3.11,.489],[7.78,3.13,.577],[7.98,3.04,.442],[8.19,3.077,.52],[8.34,2.87,.566],[8.47,2.67,.392],[8.5,2.23,.437],[8.56,2.44,.481],[7.88,2.85,.63],[7.45,2.95,.59]],st=Xt(3170180),$=Xt(3169075),U=new at;for(const[Q,X,lt]of Y){const ht=X>2.2,nt=J(Z(Q,X,-.009),Z(Q,X,lt*.21),.008),ot=D()*Math.PI*2,O=D()>.45,tt=(it,rt)=>Math.min(rt-1.185-.038*it,qc(it,rt)*.8,xl(it,rt),3.36-rt,8.78-it,ht?rt-2.09:Math.hypot(7.28-it,Math.max(0,1.66-rt))-.255);for(let it=0;it<12;it++){const rt=ot+it*2.4,ct=y($,.145,.224),ft=Q+Math.cos(rt)*ct,gt=X+Math.sin(rt)*ct;if(tt(ft,gt)<.044)continue;const bt=J(nt,Z(.38*Q+.62*ft,.38*X+.62*gt,lt*y($,.28,.56)),.005),yt=J(bt,Z(ft,gt,y($,.016,.082)),.003),Gt=Math.ceil(12*Math.sqrt(_));for(let Mt=0;Mt<Gt;Mt++){U.lerpVectors(bt,yt,(Mt+$())/Gt);const[xt,qt]=me(Te,U.x,U.z),Wt=Math.min(.85*tt(-xt,qt),U.y+.024,y($,.072,.127));if(Wt<.023)continue;const mt=Qe($,2).multiplyScalar(y($,.36,.73));mt.g*=.79,xe(p,U.x,U.y,U.z,y($,.75,2.61),rt+Mt*2.4,$()-.5,Wt,mt)}}for(let it=0;it<10;it++){const rt=ot+it*2.4,ct=Q<7&&X<1.68&&it%3===1,ft=y(D,.128,.215)+(ct?.058:0),gt=Q+ft*Math.cos(rt),bt=Math.max(6.53,ht?gt:Math.min(ct?7.012:6.964,gt)),yt=Math.max(ht?2.17:1.221+.038*bt,X+ft*Math.sin(rt));if(xl(bt,yt)<.087||qc(bt,yt)<.095)continue;const Gt=it%3!==0,Mt=lt*y(D,Gt?.84:.34,Gt?1.09:.71)+(Gt?.031:0),xt=J(nt,Z(bt,yt,Mt),.0036);for(let qt=0;qt<13;qt++){U.lerpVectors(nt,xt,y(L,.19,Gt?.93:.99));const[Wt,mt]=me(Te,U.x,U.z),Pt=Math.min(tt(-Wt,mt),U.y);if(Pt<=.018)continue;const St=Qe(L,1).multiplyScalar(y(L,.81,1.54));St.r*=1.61,St.g*=.81,St.b*=1.22,xe(p,U.x,U.y,U.z,y(L,.51,2.13),rt+qt*2.4,y(L,-.65,.65),Math.min(.86*Pt,y(L,.082,.143)),St)}if(L()<(Gt?O?.97:.82:.45)){const qt=(O?new ue(1.35,.238,1.34):new ue(.89,.104,.91)).multiplyScalar(y(L,.78,1.04)),Wt=y(L,.024,.037);xe(m,xt.x,xt.y,xt.z,y(L,.12,.66),rt,y(L,-.46,.46),Wt,qt.clone().multiplyScalar(.31));for(let mt=0;mt<4;mt++){const Pt=rt+1.57*mt,St=Wt*.44,$t=Ce.smoothstep(Math.cos(Pt+3*bt-2*yt),.12,.92),Rt=qt.clone().lerp(new ue(1.92,.94,1.72),.86*$t);xe(m,xt.x+St*Math.sin(Pt),xt.y+.011,xt.z+St*Math.cos(Pt),y(st,.41,1.19),Pt,.25,Wt*.66,Rt.multiplyScalar(y(st,.76,1.35)))}(ct||it%4===1)&&st()>.29&&(U.lerpVectors(nt,xt,y(st,.68,.83)),xe(m,U.x,U.y,U.z,y(st,.21,.73),rt,.35,y(st,.022,.034),qt.clone().multiplyScalar(.68)))}}}})();{const D=Xt(31692207);for(const[L,Z,J]of[[8.18,2.546,.735],[7.163,2.47,.599],[7.644,2.759,.49]]){const[Y,st]=pt(Te,-L,Z);T(Y,-.018,st,Y,.11,st,.083,.062);for(let $=0;$<33;$++){const U=$/32,Q=U*1.42+y(D,.12,.24),X=$*2.4,lt=Te.cx*Math.sin(X)+Te.cz*Math.cos(X),ht=-Te.ax*Math.sin(X)-Te.az*Math.cos(X),nt=Math.min(lt<0?(Z-2.13)/-lt:1,ht<.75*Math.max(lt,0)?qc(L,Z)/(.75*Math.max(lt,0)-ht):1),ot=Math.min(J*y(D,.81,1.06),nt*.81);Uo.set(Q,X,y(D,-.24,.24),"YXZ"),K0.compose(Eo.set(Y,.104-.06*U,st),Qo.setFromEuler(Uo),J0.set(ot*1.94,ot,ot));const O=new ue(.126,.227,.181).lerp(new ue(.095,.12,.048),U**3);d.add(K0,O.multiplyScalar(y(D,.68,1.34)))}}}const bl=new oo(A0.geo,t.leaves),yl=new oo(A0.geo,t.leaves),Ml=new oo(Qu(),t.bracts,!1),ar=new oo(new zs(1),t.bracts,!1),cd=(D,L,Z,J)=>{const Y=new Gs().setFromEuler(new Br(L,Z,0,"YXZ")),st=D.x*11+D.z*7,$=(U,Q,X,lt,ht,nt,ot,O,tt)=>{Eo.set(Q,X,lt).multiplyScalar(J).applyQuaternion(Y).add(D),Qo.setFromAxisAngle(J0.set(0,1,0),ht).premultiply(Y),U.add(K0.compose(Eo,Qo,J0.set(nt,ot,O).multiplyScalar(J)),tt)};$(m,0,.11,0,st,.29,.2,.29,new ue(.187,.004,.018));for(let U=0;U<5;U++){const Q=st+U*Math.PI*2/5,X=Math.sin(3*Q);$(Ml,0,0,0,Q,.953+.047*X,.95+.21*Math.cos(Q),.98+.063*X,new ue(.8,.017,.032).multiplyScalar(.93+.21*X))}$(ar,0,.016,0,0,.143,.097,.143,new ue(.18,.003,.012)),$(ar,0,.397,0,0,.046,.47,.046,new ue(.97,.12,.043));for(let U=0;U<12;U++){const Q=st+U*2.4;$(ar,.053*Math.sin(Q),.52+U*.021,.053*Math.cos(Q),Q,.042,.049,.055,U>9?new ue(1.26,.13,.034):new ue(1.42,.77,.088))}};for(const[D,L]of Nu.entries()){const Z=G?.8:_,J=Xt(31692017+D),Y=Pt=>.29+.71*Ce.smoothstep(Pt,.55,1.13),st=Xt(31692207+D),$=Xt(22073169+D),U=Xt(31691701+D),Q=Xt(3169123+D),X=new at,lt=new at,ht=new at,nt=L.map(([Pt,St])=>new L0(Pt,St)),ot=nt.slice(1).map((Pt,St)=>Pt.clone().sub(nt[St]).normalize()),O=nt.map((Pt,St)=>{const $t=ot[Math.max(St-1,0)],Rt=ot[Math.min(St,ot.length-1)],Yt=1/(1+$t.dot(Rt));return new L0(-$t.y-Rt.y,$t.x+Rt.x).multiplyScalar(Yt)}),tt=[{p:nt[0],offset:O[0],s:0}];let it=0;for(let Pt=0;Pt<ot.length;Pt++){const St=nt[Pt].distanceTo(nt[Pt+1]),$t=Math.ceil(St/.094);for(let Rt=1;Rt<=$t;Rt++)tt.push({p:nt[Pt].clone().lerp(nt[Pt+1],Rt/$t),offset:O[Pt].clone().lerp(O[Pt+1],Rt/$t),s:it+St*Rt/$t});it+=St}const rt=Xt(31690344+D),ct=Array.from({length:Math.ceil(it/.54)+2},()=>rt()),ft=tt.map(({s:Pt})=>{const St=Pt/.54,$t=Math.floor(St),Rt=Ce.lerp(ct[$t],ct[$t+1],Ce.smoothstep(St-$t,0,1));return{open:Rt,height:.491+Rt**3*(D?.104:.152)+y(rt,-.014,.024),lean:y(rt,-.025,.025)}}),gt=Xt(31690917+D),bt=Xt(31690918+D),yt=(Pt,St,$t,Rt)=>T(Pt.x,Pt.y,Pt.z,St.x,St.y,St.z,$t,Rt,P);for(let Pt=1;Pt<tt.length;Pt+=2+Math.floor(3*gt())){const{p:St,offset:$t,s:Rt}=tt[Pt],Yt=$t.clone().normalize(),le=(Ve,s0,d0)=>{const c0=Ce.clamp(Ve,-Rt-.038,it-Rt+.038);return new at(St.x+c0*Yt.y+s0*Yt.x,d0,St.y-c0*Yt.x+s0*Yt.y)},ce=le(0,y(gt,-.072,.072),.442),Ee=le(y(gt,-.057,.057),y(gt,-.082,.082),y(gt,.5,.6)),Re=y(gt,.025,.041);yt(ce,Ee,Re,Re*.84);const{open:Ze,height:ke}=ft[Pt];for(let Ve=0;Ve<5;Ve++){const s0=Ve*2.4+Rt+y(gt,-.52,.52),d0=Math.sin(s0),c0=Math.cos(s0),f0=le(d0*.146,c0*.138,y(gt,.558,.711)),v0=le(d0*.251,c0*.164,y(gt,.946,1.075));yt(Ee,f0,Re*.53,.011),yt(f0,v0,.011,.006);const D0=le(d0*.32-c0*.091,c0*.22+d0*.063,Math.max(.539,ke+y(bt,-.04,.226)));yt(f0,D0,.009,.004);for(let X0=0;X0<2;X0++){const co=f0.clone().lerp(D0,y(bt,.48,1)),Jo=y(bt,.155,.262)*(X0===0||c0>0?1:-1),sa=d0*.287+y(bt,-.19,.18),rr=le(sa,Jo,Math.max(.515,D0.y+y(bt,-.166,.123)));if(yt(co,rr,.005,.002),bt()<Ze*.37)continue;const cr=Math.ceil((16-5*Ze)*Math.sqrt(Z));for(let na=0;na<cr;na++){const sn=co.clone().lerp(rr,y(bt,.29,1)),hd=Math.min(sn.y-.468,y(bt,.061,.103)),dd=y(bt,.48,2.79),fd=bt()-.5,Al=Qe(bt,2).multiplyScalar(y(bt,.18,.47)).lerp(new ue(.036,.039,.027),.41);if(G){const pd=-(Yt.x*Te.ax+Yt.y*Te.az)*Jo;if(J()>(pd>.02?1:.61))continue;Al.multiplyScalar(Y(sn.y))}xe(i,sn.x,sn.y,sn.z,dd,s0+na*2.4,fd,hd,Al)}}}}const Gt=new ts(2,2,2,tt.length-1,8,8).toNonIndexed(),Mt=Gt.getAttribute("position"),xt=new Float32Array(Mt.count);for(let Pt=0;Pt<Mt.count;Pt++){const St=Math.round((Mt.getX(Pt)+1)*.5*(tt.length-1)),{p:$t,offset:Rt,s:Yt}=tt[St],le=.5*(Mt.getY(Pt)+1),ce=Mt.getZ(Pt),Ee=Math.min(Yt,it-Yt);xt[Pt]=Ee;const Re=1-Ce.smoothstep(Ee,0,.32),Ze=Ce.smoothstep(le,0,.28),{height:ke,lean:Ve,open:s0}=ft[St],d0=ke+.042*ce*ce+ce*(Ve+.034*s0),c0=.134+Ve*(1-le)+Ze*(.109+.015*Math.sin(8*Yt+2*ce)+.012*Math.sin(25*Yt+9*le)-.029*le**7),f0=c0*Math.sqrt(Math.max(0,1-ce*ce))*Re,v0=(D===0&&Yt<it*.5?.098:.153)*(1-Ce.smoothstep(Ee,0,.68)),D0=Yt<it*.5?v0-f0:f0-v0,X0=Yt<it*.5?ot[0]:ot[ot.length-1],co=1.382+.031*Math.sin(3.42*Yt+D)+.022*Math.cos(10*Yt+ce)-.054*ce**6-.046*Re;Mt.setXYZ(Pt,$t.x+X0.x*D0+Rt.x*ce*c0,d0+(co-d0)*le,$t.y+X0.y*D0+Rt.y*ce*c0)}Gt.computeVertexNormals(),w.push(Gt);const qt=new ks,Wt=new at,mt=new at;for(let Pt=0;Pt<Mt.count;Pt+=3){qt.setFromAttributeAndIndices(Mt,Pt,Pt+1,Pt+2),qt.getNormal(Wt);const St=-(Wt.x*Te.ax+Wt.z*Te.az),$t=St>.63&&Math.abs(Wt.y)<.69&&Math.min(xt[Pt],xt[Pt+1],xt[Pt+2])>.28,Rt=Math.floor(qt.getArea()*(Wt.y<-.6||St<-.33?154:694)*Z+st());for(let Yt=0;Yt<Rt;Yt++){mt.lerpVectors(qt.a,qt.b,st()).lerp(qt.c,1-Math.sqrt(st()));const le=.5+.3*Math.sin(4*mt.x+6*mt.z)+.2*Math.cos(10*mt.z+7*mt.x),ce=Math.sin(14*mt.x+7*mt.z-13*mt.y),Ee=st()<.067+.12*le+.163*Math.max(0,Wt.y),Re=Bo(mt,Ee,st(),!0),Ze=$t?Io(mt):0;Re.multiplyScalar((.27+.47*mt.y)*(.52+.86*le)*(.92+.15*ce)*(1-.44*Ze));const ke=$t?Math.cos(8*mt.x-10*mt.z+5*mt.y)*Math.sin(14*mt.y+6*mt.z):0,Ve=(Ee?.84:1.79)+.44*ce+y(st,-.61,.61)+ke*.45,s0=Math.atan2(Wt.x,Wt.z)+.78*ce+y(st,-.89,.89),d0=Math.min(mt.y-.47,(Ee?y(st,.028,.066):y(st,.039,.087))*(1-.39*Ze)),c0=y(st,-.93,.93);if(G&&Re.multiplyScalar(Y(mt.y)),(!G||Ee||St>.43||Wt.y>.46||J()<.36)&&xe(St>.43||Ee?A0:i,mt.x,mt.y,mt.z,Ve,s0,c0,d0,Re),$t&&mt.y>.604&&mt.y<1.34){mt.y>.68&&mt.y<1.23&&Q()<.048+.19*Ze&&$o(mt,Wt,!0,Q);const f0=U()<.5?-1:1,v0=U()<.41?2:1;for(let D0=0;D0<v0;D0++){const X0=f0*(D0?-1:1)*y(U,1.08,2.77);X.set(0,1,0).projectOnPlane(Wt).normalize().applyAxisAngle(Wt,X0).addScaledVector(Wt,y(U,.44,.91)).normalize(),lt.crossVectors(X,Wt).normalize().applyAxisAngle(X,y(U,-.52,.52)),ht.crossVectors(lt,X);const co=y(U,.044,.093)*(1-.47*Ze)*(1+.21*ke);K0.makeBasis(lt,X,ht).scale(J0.set(co*y(U,.76,1.34),co,co*(1+.38*ce))).setPosition(mt);const Jo=Bo(mt,U()<.11,U(),!0);if(G){if(D0&&co<.079)continue;Jo.multiplyScalar(Y(mt.y))}bl.add(K0,Jo.multiplyScalar((.38+.4*mt.y)*(.61+.67*le)*(1-.37*Ze)))}}if($t&&mt.y>.68&&mt.y<.87&&y0()<.12+.23*ke){const f0=new at(Wt.x*.47,-1,Wt.z*.47).addScaledVector(new at(Wt.z,0,-Wt.x),y(y0,-.69,.69)).normalize(),v0=mt.clone().addScaledVector(f0,y(y0,.068,.139));yt(mt,v0,.0033,.0012);for(let D0=0;D0<6;D0++){const X0=mt.clone().lerp(v0,(D0+1)/6),co=f0.clone().applyAxisAngle(Wt,(D0%2?1:-1)*y(y0,.24,1.36)),Jo=co.clone().cross(Wt).normalize().applyAxisAngle(co,y(y0,-.67,.67)),sa=Math.min(y(y0,.042,.086),(X0.y-.478)*.88);K0.makeBasis(Jo,co,Jo.clone().cross(co)).scale(J0.set(sa*y(y0,.84,1.18),sa,sa)).setPosition(X0),Ts.add(K0,Bo(X0,!1,y0(),!0).multiplyScalar(G?.78*Y(X0.y):.78))}}if(!D&&mt.y>1.09&&Wt.y>.26&&$()<.008){const f0=mt.clone().addScaledVector(Wt,.065),v0=Math.atan2(Wt.x,Wt.z),D0=new at(Math.cos(v0),0,-Math.sin(v0)),X0=mt.clone().lerp(f0,.48).addScaledVector(D0,.009);yt(mt,X0,.005,.004),yt(X0,f0,.004,.003);for(const co of[-1,1]){const Jo=X0.clone().addScaledVector(D0,.023*co).addScaledVector(Wt,.011);yt(X0,Jo,.0027,.0014),xe(yl,Jo.x,Jo.y,Jo.z,1.29,v0+co*1.24,.18*co,.043,new ue(.092,.137,.046))}cd(f0,y($,.48,1.37),v0,y($,.044,.062))}}}}{const D=r0([-165.46,31.77],[3.83,-2.46]),L=(lt,ht,nt,ot)=>[...me(be,...pt(D,lt,-nt)),ht,ot],Z=Ft([L(3.49,yo-.01,.289,.052),L(3.63,.91,.291,.045),L(3.71,1.31,.248,.039),L(3.96,1.77,.24,.046),L(3.86,2.11,.225,.037),L(3.73,2.48,.254,.043),L(3.38,2.68,.29,.031),L(3.11,2.77,.291,.027),L(2.86,2.79,.281,.023),L(2.72,2.96,.274,.019),L(2.23,3.04,.28,.015),L(1.9,3.18,.31,.009),L(1.47,2.95,.27,.004)]),J=Xt(31673169),Y=Xt(31673170),st=(lt,ht,nt)=>T(lt.x,lt.y,lt.z,ht.x,ht.y,ht.z,nt,nt*.48,P),$=Z.getPoint(.25),U=Ft([[...me(be,$.x,$.z),$.y,.034],L(4.11,1.98,.182,.029),L(4.16,2.26,.192,.026),L(4.01,2.53,.243,.022),L(3.86,2.81,.269,.019),L(3.49,3.01,.291,.016),L(3.16,3.24,.312,.012),L(2.64,3.14,.29,.008),L(2.01,3.28,.32,.005)]),Q=Xt(31672207),X=Xt(3167391);for(const[lt,ht]of[[Z.getPoint(.33),[[3.69,2.23,.36],[3.57,2.59,.41],[3.22,2.72,.39],[2.82,3.1,.33],[2.54,3.25,.36]]],[Z.getPoint(.39),[[3.68,2.45,.41],[3.92,2.86,.48],[3.72,3.17,.51],[3.44,3.28,.41],[3.25,3.65,.47]]],[U.getPoint(.38),[[4.02,2.94,.36],[3.69,3.06,.41],[3.18,3.02,.51],[2.78,2.95,.54],[2.41,3.26,.36]]],[Z.getPoint(.63),[[2.71,2.76,.39],[2.43,2.94,.46],[2.11,2.88,.54],[1.77,3.01,.39],[1.42,2.77,.48]]]]){const nt=Ft([[...me(be,lt.x,lt.z),lt.y,.019],...ht.map(([ot,O,tt],it)=>L(ot,O,tt,.016-.003*it))]);for(let ot=0;ot<13;ot++){const O=nt.getPoint((ot+.6)/13),[tt,it]=me(D,O.x,O.z),[rt,ct]=pt(D,Math.max(1.31,tt+y(X,-.225,.17)),it-y(X,.01,.178)),ft=new at(rt,O.y+y(X,-.1,.236),ct);if(st(O,ft,.005),!(ot<3||X()<.23))for(let gt=0;gt<Math.ceil(23*_);gt++){const bt=O.clone().lerp(ft,y(X,.23,1));xe(p,bt.x,bt.y,bt.z,y(X,.55,2.6),gt*2.4+ot,X()-.5,y(X,.056,.108),Qe(X,1).multiplyScalar(y(X,.58,1.16)))}}}Ft([L(3.57,yo-.01,.329,.029),L(3.81,.91,.297,.023),L(3.92,1.24,.318,.02),L(3.9,1.58,.295,.026),[...me(be,$.x,$.z),$.y,.027]]);for(const[lt,ht]of[[$,[[3.82,1.92],[3.67,2.02],[3.61,2.29]]],[$,[[4.18,1.83],[4.24,2.04],[4.42,2.08]]],[Z.getPoint(5/12),[[3.8,2.69],[3.59,3.04],[3.66,3.42],[3.48,3.67],[3.13,3.91]]],[U.getPoint(.375),[[4.19,2.88],[4.11,3.24],[4.18,3.58],[3.91,3.82]]],[Z.getPoint(.5),[[3.14,2.97],[3.02,3.39],[2.76,3.56],[2.49,3.91]]],[Z.getPoint(.75),[[2.52,3.26],[2.09,3.42],[1.73,3.66]]],[Z.getPoint(1),[[1.39,2.89],[1.38,2.72]]]]){const nt=lt.y>2.4,ot=Ft([[...me(be,lt.x,lt.z),lt.y,nt?.019:.008],...ht.map(([O,tt],it)=>L(O,tt,tt>3.3?.448:.312,.004+(nt?.014:.004)*(1-(it+1)/ht.length)))]);for(let O=0;O<ht.length*2;O++){const tt=ot.getPoint((O+1)/(2*ht.length)),[it,rt]=me(D,tt.x,tt.z),[ct,ft]=pt(D,Math.min(4.47,Math.max(nt?1.27:3.58,it+(O%2?1:-1)*y(Q,.095,.273))),rt-y(Q,.043,.109)),gt=new at(ct,Math.min(4.02,tt.y+y(Q,-.084,.23)),ft);if(st(tt,gt,nt?.006:.003),!nt)continue;const bt=Math.ceil(14*_);for(let yt=0;yt<bt;yt++){const Gt=tt.clone().lerp(gt,(yt+.5)/bt);xe(i,Gt.x,Gt.y,Gt.z,y(Q,.43,2.5),O+yt*2.4,Q()*6,y(Q,.054,.104),Qe(Q,1).multiplyScalar(.73)),it<1.72&&yt>=bt-4&&xe(u,Gt.x,Gt.y,Gt.z,Q()*6,yt*2.4,Q()*6,y(Q,.039,.064),Wo(Q).multiplyScalar(.68))}}}for(const[lt,ht,nt]of[[.52,.18,.19],[.67,-.18,.16],[.88,-.21,-.11],[.96,-.23,-.27],[1,-.37,-.12]]){const ot=U.getPoint(lt),[O,tt]=me(D,ot.x,ot.z),it=(ct,ft,gt)=>{const[bt,yt]=pt(D,O+ct,tt-gt);return new at(bt,Math.min(3.34,ot.y+ft),yt)},rt=it(.66*ht,.45*nt,.044);st(ot,rt,.005);for(let ct=0;ct<6;ct++){const ft=it(ht+y(Q,-.11,.11),nt+y(Q,-.13,.09),y(Q,.05,.17));st(rt,ft,.003);for(let gt=0;gt<Math.ceil(9*_);gt++){const bt=rt.clone().lerp(ft,Q());xe(h,bt.x,bt.y,bt.z,y(Q,.78,2.4),gt*2.4+ct,Q()*6.28,y(Q,.067,.106),Qe(Q,1))}if(lt>.84)for(let gt=0;gt<5;gt++){const bt=ft.clone().lerp(rt,y(Q,0,.29));xe(u,bt.x,bt.y,bt.z,Q()*6,2.4*gt,Q()*6,y(Q,.041,.063),new ue(.58,.038,.171).multiplyScalar(y(Q,.74,1.29)))}}}for(let lt=0;lt<22;lt++){const ht=Z.getPoint(.46+.54*lt/22),[nt,ot]=me(D,ht.x,ht.z),O=(ft,gt,bt)=>{const[yt,Gt]=pt(D,Math.min(4.24,nt+ft),ot-bt);return new at(yt,Math.min(3.36,ht.y+gt),Gt)},tt=lt%3===0?1:-1,it=nt>3.72?.21:.45,rt=O(tt*y(J,.04,.18),y(J,.055,.27),y(J,.025,.075));st(ht,rt,.006);const ct=lt>7&&J()<.35;for(let ft=0;ft<4;ft++){const gt=O(tt*y(J,.13,it),y(J,nt>3?.15:-.14,.52),y(J,.045,.171));st(rt,gt,.003);const bt=Math.ceil(10*_);for(let yt=0;yt<bt;yt++){const Gt=rt.clone().lerp(gt,(yt+.72)/bt);xe(h,Gt.x,Gt.y,Gt.z,y(Y,.45,2.57),yt*2.4+lt,Y()*6.28,y(Y,.064,.105),Qe(Y,1)),ct&&yt>=bt-2&&xe(u,Gt.x,Gt.y,Gt.z,Y()*6,yt*2.4,Y()*6,y(Y,.033,.054),Wo(Y))}}}}{const D=Xt(317029740),L=(nt,ot,O)=>{const[tt,it]=pt(Te,nt,ot);return new at(tt,O,it)},Z=(nt,ot,O)=>(T(nt.x,nt.y,nt.z,ot.x,ot.y,ot.z,O,O*.57),ot),J=(nt,ot,O)=>{const tt=D()*Math.PI*2;for(let it=0;it<5;it++){const rt=O?new ue(.145,.196,.057):new ue(.04,.086,.041);xe(p,nt.x,nt.y,nt.z,y(D,.68,2.19),tt+it*2.4,y(D,-.68,.68),ot*y(D,.67,1.19),rt.multiplyScalar(y(D,.68,1.43)))}},Y=(nt,ot,O)=>{const tt=nt.clone().lerp(ot,.58);tt.y+=.082,Z(nt,tt,.009),Z(tt,ot,.006);for(let it=0;it<9;it++){const rt=it<4?nt.clone().lerp(tt,.19+.2*it):tt.clone().lerp(ot,(it-4)*.25),ct=it*2.4+D(),ft=rt.clone().add(new at(O*Math.cos(ct),y(D,-.105,.146),O*Math.sin(ct)));if(Z(rt,ft,.003),J(ft,.125,it>6),J(ft.clone().lerp(rt,.52),.103,!1),it<3||D()<.2)continue;const gt=new ue(y(D,.42,.78),.021,y(D,.3,.62));for(let bt=0;bt<Math.ceil(6*Math.sqrt(_));bt++){const yt=ft.clone().lerp(rt,y(D,0,.46));yt.x+=y(D,-.033,.033),yt.z+=y(D,-.032,.032),xe(u,yt.x,yt.y,yt.z,y(D,.33,2.66),bt*2.4,D()*6,y(D,.029,.055),gt.clone().multiplyScalar(y(D,.66,1.34)))}}},st=L(-.152,-1.31,2.285),$=L(.064,-1.128,2.62),U=L(-.205,-1.745,2.285);for(const[nt,ot,O]of[[-.38,-2.86,2.24],[-.24,-2.45,2.45],[-.49,-2.11,2.29],[-.28,-1.86,2.74],[-.45,-1.32,2.36],[.28,-1.49,2.59],[.45,-1.02,2.22]])Y(ot<-1.69?U:st,L(nt,ot,O),.139);for(const[nt,ot,O]of[[-.15,-.74,2.78],[.23,-.58,2.83],[-.14,-.21,2.72],[.39,-.87,2.55]])Y($,L(nt,ot,O),.115);Y(L(.005,1.16,2.555),L(-.15,1.49,2.83),.15);for(let nt=0;nt<17;nt++){const ot=2.4*nt,O=L(-.38,-1.79,.013),tt=Z(O,L(-.44-.173*Math.cos(ot),-1.79+.27*Math.sin(ot),y(D,.119,.314)),.007);J(tt,.112,!0),J(tt.clone().lerp(O,.36),.1,!1)}const Q=(nt,ot,O,tt,it)=>{const rt=L(nt,ot,O),ct=Z(rt,L(nt+.019,ot-.035,O+.36*it),.023);for(let ft=0;ft<23;ft++){const gt=ft*2.4,bt=tt*y(D,.36,1),yt=L(nt+bt*Math.sin(gt),ot+bt*Math.cos(gt),O+it*y(D,.45,1));Z(ct,yt,.006);for(let Gt=0;Gt<4;Gt++)J(yt.clone().lerp(ct,.19*Gt),.105,ft%4===0)}};Q(-.49,-3.975,0,.276,.397),Q(-.55,-4.53,0,.33,.534),Q(-.43,-1.78,.015,.213,.295),Q(1.255,1.077,.318,.138,.805),Q(1.835,1.073,.318,.127,1.08),Q(2.186,1.081,.318,.13,.916),Y(U,L(-.345,-2.351,2.139),.123),Y(U,L(-.426,-1.958,2.43),.154),Y($,L(.224,-.465,2.736),.099);const X=(nt,ot,O)=>L(nt,ot+R0(-nt),O),lt=Xt(3170175),ht=(nt,ot,O)=>{const tt=nt.clone().lerp(ot,.61);tt.y+=y(lt,.024,.079),Z(nt,tt,.009),Z(tt,ot,.005);const it=Math.ceil(19*Math.sqrt(_));for(let rt=0;rt<it;rt++){const ct=tt.clone().lerp(ot,lt()),ft=Math.min(ct.y-.51,y(lt,.043,.082)),gt=new ue(.058,.078,.043).multiplyScalar(y(lt,.27,.94));xe(A0,ct.x,ct.y,ct.z,y(lt,1.37,2.66),O+y(lt,-1.25,1.25),lt()-.5,ft,gt)}};for(let nt=0;nt<9;nt++){const ot=-.52-.371*nt,O=1.77+y(D,-.045,.045),tt=Z(X(ot,O,.455),X(ot+.05,O-.026,.637),y(D,.021,.038));for(let it=0;it<(nt===5?1:4);it++){const rt=X(ot+y(lt,-.16,.1),y(lt,1.368,1.465),y(lt,.558,.686));ht(tt,rt,Math.atan2(-Te.cx,-Te.cz))}for(let it=0;it<5;it++){const rt=X(ot+y(D,-.2,.2),O+y(D,-.22,.24),y(D,.73,.88));Z(tt,rt,.014),it%2===0&&J(rt,.078,!1)}}for(let nt=0;nt<5;nt++){const ot=1.57+nt*.099,O=X(-3.55-.107*Math.sin(nt*.79),ot,.45),tt=Z(O,X(-3.671,ot+y(D,-.074,.074),y(D,.53,.608)),.028);for(let it=0;it<4;it++){const rt=Z(tt,X(y(D,-3.88,-3.61),ot+y(D,-.122,.122),y(D,.69,.79)),.016);it%2&&J(rt,.084,!1);const ct=(nt+D())*Math.PI/5,ft=X(-3.6-.318*Math.sin(ct),1.775-.315*Math.cos(ct),y(D,.55,.68));Z(tt,ft,.007),nt!==2&&it%2&&ht(tt,ft,Math.atan2(-Te.ax,-Te.az));const gt=Math.ceil((nt===2?5:16)*Math.sqrt(_));for(let bt=0;bt<gt;bt++){const yt=ft.clone().lerp(tt,y(D,0,.56));xe(A0,yt.x,yt.y,yt.z,y(D,.32,2.46),bt*2.4,D()-.5,Math.min(y(D,.056,.09),yt.y-.51),Qe(D,1).multiplyScalar(y(D,.37,.83)))}}}}for(const D of[bl,yl,I0,Ts])for(let L=0;L<D.mats.length;L++)A0.mats.push(D.mats[L]),A0.cols.push(D.cols[L]);Wu({deckRow:[x0.x0+.6,Zl,x0.z1-.55],hedge:i,flower:m,cores:w,density:_,place:xe,trunk:T});const kl=new oo(Tc,t.fronds);{const D=Xt(22040816),L=(Y,st,$,U,Q)=>{const X=Os[10],lt=Ft([0,.43,1].map(ht=>{const[nt,ot]=X.point(Y+Q*ht*ht,st+.065*ht),[O,tt]=me(be,nt,ot);return[O,tt,So-.04+($+.04)*ht,.049-.022*ht]}),x);for(let ht=0;ht<102;ht++){const nt=ht/102,ot=U*y(D,.74,1.05)*(.77+.23*Math.sin(nt*Math.PI)),O=new H0().makeRotationFromEuler(new Br(-nt*2.68+y(D,-.13,.09),2.4*ht+D()*.19,y(D,-.18,.18),"YXZ"));O.scale(new at(ot*.082,ot,ot)),O.setPosition(lt.getPointAt(1-.18*nt/$));const tt=new ue(.27,.32,.085).multiplyScalar(y(D,.71,1.26)*(1-.48*nt));kl.add(O,tt)}};L(3.48,1.66,1.86,.46,.08),L(3.48,1.96,1.27,.51,-.05),L(-.11,1.81,2.2,.51,-.1);const Z=Xt(22060625),J=Xt(22040813);for(const Y of[-1,1]){const st=_e.filter(O=>O.side===Y).pop();if(!st)continue;const{joint:$,node:U}=st,Q=Y<0,X=(O,tt,it)=>(T(O.x,O.y,O.z,tt.x,tt.y,tt.z,it,it*.66),tt),lt=X($,U(-.08,4.03,.54),.021),ht=new at,nt=(O,tt,it)=>{let rt=O;for(const[ct,ft,gt]of tt){const bt=X(rt,U(ct,ft,gt),it);it*=.76;const yt=8+Math.floor(Z()*5);for(let Gt=0;Gt<yt;Gt++){const Mt=rt.clone().lerp(bt,(Gt+Z())/yt),xt=(Gt%2?1:-1)*y(Z,.11,.26),qt=Z()<.35,Wt=ft+y(Z,-.17,.17),mt=y(Z,.61,.96),Pt=X(Mt,U(ct+xt*.42,Math.max(3.92,Wt),mt),.005),St=X(Pt,U(Ce.clamp(ct+xt,Q?-1.1:-.74,.65),Math.max(3.85,Wt+(qt?-.2:.13)),mt+y(Z,-.13,.14)),.003),$t=Z()<(Q?.73:.49),Rt=Math.ceil(9*Math.sqrt(_));for(let Yt=0;Yt<Rt;Yt++){const le=(Yt+.83)/Rt;le<.5?ht.lerpVectors(Mt,Pt,le*2):ht.lerpVectors(Pt,St,le*2-1);const ce=2.4*Yt+Gt;for(const Ee of[ce,ce+Math.PI])xe(h,ht.x,ht.y,ht.z,y(J,.72,2.36),Ee,y(J,-.61,.61),y(J,.082,.138),Qe(J,Yt<Rt/2?1:0));$t&&Yt>=Rt-3&&xe(u,ht.x,ht.y,ht.z,J()*6,ce,J()*6,y(J,.054,.083),Wo(J))}}rt=bt}return rt},ot=nt(lt,[[-.14,4.17,.66],[-.21,4.29,.74]],.016);if(Q){const O=nt(ot,[[-.45,4.32,.72],[-.71,4.23,.82]],.012);nt(O,[[-.92,4.12,.91],[-.97,3.98,.98]],.007),nt(O,[[-.83,4.41,.76],[-.93,4.49,.85]],.006),nt(ot,[[-.31,4.52,.73],[-.43,4.61,.85]],.01),nt(lt,[[.16,4.08,.75],[.34,4.16,.88],[.53,4.04,.98]],.011)}else nt(ot,[[-.39,4.49,.68],[-.49,4.71,.78]],.011),nt(ot,[[-.42,4.22,.82],[-.57,4.04,.92]],.009),nt(ot,[[-.08,4.54,.77],[.03,4.79,.68]],.009),nt(lt,[[.13,4.03,.67],[.28,4.16,.84],[.41,4.31,.94]],.011)}}const zl=[0,2,3,0,3,4,0,4,5,0,5,6],Sl=D=>{const L=[];for(let Z=0;Z<8*D;Z+=8)L.push(Z,Z+1,Z+3,Z,Z+3,Z+5,Z,Z+5,Z+7);return L};s.add(Ne.build("pool-strelitzia")),s.add(...A0.leafBatches("elena-gate-hedge",G?2:0,V0));const id=b.reduce((D,L)=>D+L.getAttribute("position").count,0),Dc=b.reduce((D,L)=>D+(L.index??L.getAttribute("position")).count,0);{const D=Xt(22042206);for(const[L,Z]of Le){const J=L===-178.87?1:-1,Y=new fa(1,12,3,0,Math.PI*2,0,Math.PI/2),st=Y.getAttribute("position");for(let $=0;$<st.count;$++){const U=st.getX($),Q=st.getZ($),X=st.getY($),lt=.1*Math.sin(9*U+5*Q+L)+.06*Math.cos(11*Q-4*U),ht=(U*J>0?.335:.224)*U*(1+lt),nt=(Q<0?.157:.216)*Q*(1-lt),ot=.023*X*X-.005+.035*lt*(1-X);st.setXYZ($,.919*ht+.395*nt,ot,-.395*ht+.919*nt)}Y.computeVertexNormals(),Y.translate(L,0,Z),b.push(Y),T(L,-.012,Z,L+.018,.24,Z+.013,.119,.058);for(let $=0;$<18;$++){const U=2.4*$+y(D,-.18,.18),Q=$/17,X=.045+.061*Q,lt=new ue(.16,.21,.071).lerp(new ue(.58,.36,.18),Q);Eo.set(L+X*Math.sin(U),.005,Z+X*Math.cos(U));const ht=.06+Q*Q*(.93+.37*Math.sin(3*U));Uo.set(ht,U,y(D,-.42,.42),"YXZ"),J0.set(y(D,.32,.6),(.49-.35*Q)*y(D,.79,1.18),.24),J<0&&J0.multiplyScalar(1+.39*Math.min(0,Math.cos(U))),d.add(K0.compose(Eo,Qo.setFromEuler(Uo),J0),lt.multiplyScalar(y(D,.62,1.23)))}}}{const D=Xt(22452679),L=new at(Ec[0]-p1[0],0,Ec[1]-p1[1]).normalize(),Z=new at(-L.z,0,L.x),J=new at,Y=new at,st=new at,$=Math.round(17*Math.sqrt(_));for(let U=0;U<$;U++)for(let Q=0;Q<$;Q++){const X=.656*((Q+y(D,.08,.92))/$-.5),lt=.67+.67*(U+y(D,.08,.92))/$,ht=.003+j0(X,lt);J.set(p1[0],lt,p1[1]).addScaledVector(Z,X).addScaledVector(L,ht);const nt=D()*Math.PI*2,ot=Qe(D,1).multiplyScalar(.75+.58*(lt-.67));for(let O=0;O<3;O++){const tt=nt+O*2.094;Y.copy(Z).multiplyScalar(Math.cos(tt)).addScaledVector(L,-y(D,.34,.97)),Y.y=Math.sin(tt)+.22,lt<.74&&(Y.y=Math.abs(Y.y)),Y.normalize(),st.crossVectors(L,Y).normalize().applyAxisAngle(Y,y(D,-.54,.54));const it=y(D,.068,.107);K0.makeBasis(st,Y,J0.crossVectors(st,Y)).scale(J0.setScalar(it)).setPosition(J),i.add(K0,ot.clone().multiplyScalar(y(D,.72,1.46)))}}}for(;or.length<f.mats.length;)or.push(++Gc);f.geo.setAttribute("aSeed",new N2(Uint16Array.from(or),1));const ld=[Ml.build("patio-hibiscus-petals"),ar.build("patio-hibiscus-stamens"),...h.leafBatches("leaves",G?20:0,zl),...i.leafBatches("hedge-leaves",G?16:0,zl),p.build("big-leaves"),...u.leafBatches("bougainvillea",G?20:0,Sl(3)),...m.leafBatches("flowers",G?24:0,Sl(5)),l.build("fan-palms"),c.build("feather-palms"),v.build("feathery-trees"),d.build("blades"),f.build("lawn-tufts"),M.build("fallen-petals"),S.build("dry-leaves"),k.build("herbs"),Tt.build("elena-straps"),kl.build("north-terrace-yuccas")];if(g.vertexCount){const D=new l0(g.build(),t.ironBlack);D.castShadow=!0,D.receiveShadow=!0,s.add(D)}for(const D of ld)D&&s.add(D);const oa=(D,L,Z)=>{if(!D.length)return;const Y=G&&(D===x||D===w||D===P||D===ta)?Zu(D):void 0,st=Ks(D),$=new l0(st,L);return Y&&Ku($,Y),$.castShadow=!0,$.receiveShadow=!0,$.name=Z,s.add($),$};oa(x,t.bark,"trunks"),P.length&&oa(P,oc(new ue(.064,.055,.046),"elena-east-bark"),"elena-east-wood"),ta.push(...Lt),oa(ta,oc(new ue(.31,.245,.18),"cervantes-trained-bark"),"cervantes-trained-wood"),oa(A,t.palmBark,"palm-trunks"),oa(E,t.foliageCore,"hedge-cores"),oa(w,t.foliageCore,"foliage-cores");const Wc=oa(b,t.soilMound,"soil-mounds");return Wc&&Dc&&Dc<Wc.geometry.index.count&&Ju(Wc,id,Dc),{group:s,obstacles:j,emitters:I}}function Ks(t){const o=[],e=[],n=[],r=[];for(const a of t){const h=(a.index,a),i=o.length/3,p=h.getAttribute("position"),u=h.getAttribute("normal"),m=h.getAttribute("uv");for(let l=0;l<p.count;l++)o.push(p.getX(l),p.getY(l),p.getZ(l)),u?e.push(u.getX(l),u.getY(l),u.getZ(l)):e.push(0,1,0),m?n.push(m.getX(l),m.getY(l)):n.push(0,0);if(h.index)for(let l=0;l<h.index.count;l++)r.push(h.index.getX(l)+i);else for(let l=0;l<p.count;l++)r.push(i+l);a.dispose()}const s=new uo;return s.setAttribute("position",new P0(o,3)),s.setAttribute("normal",new P0(e,3)),s.setAttribute("uv",new P0(n,2)),s.setIndex(o.length/3>65535?new C2(r,1):new F2(r,1)),s.computeBoundingSphere(),s}let Q0=[],Na=[];function _s(t,o,e,n,r=28){const s=new mc(t.map(([a,h])=>new L0(a,h)),r);return s.translate(o,e,n),s}function Ni(t,o,e=0){for(const n of vs)if(Mn(n,t,o).d<=n.hw+e)return!0;for(const n of Ho)if(ns(n,t,o,e))return!0;return t>x0.x0-e&&t<x0.x1+e&&o>x0.z0-e&&o<x0.z1+e}function n4(){const t=[];for(const e of vs)for(const n of K5(e,e.front))t.push([Oo(n)]);t.push([Oo(G0(be,-2.6,us+.01,-i0-.3,i0+.3))]);for(const{side:e,bays:n}of c1)for(const r of n)t.push([Oo(G0(be,r-za/2-.04,r+za/2+.04,e*(i0+.25),e*(i0+H1+.12)))]);t.push([Oo(G0(be,eo.a0,eo.a1,-eo.hw,eo.hw))]),t.push([Oo(G0(be,zo.a0-.01,zo.a1+.3,-1.7-.32,zo.hw+.32))]),t.push([Oo(G0(po,-1,ls+1.05,-N0-.3,N0+.3))]),t.push([Oo([[x0.x0,x0.z0],[x0.x1,x0.z0],[x0.x1,x0.z1],[x0.x0,x0.z1]])]);for(const e of lc)t.push([Oo(e)]);t.push([Oo(hl)]),t.push([Oo(G0(tr,-.4,4.55,-.6,.6))]),t.push([Oo(G0(to,-1.2,is+1.3,-1.65,1.65))]);const o=[];for(let e=0;e<20;e++)o.push([-145.08+Math.cos(e/20*Math.PI*2)*3.2,52.69+Math.sin(e/20*Math.PI*2)*3.2]);return t.push([Oo(o)]),t}function Oo(t){const o=t.map(r=>[r[0],r[1]]),e=o[0],n=o[o.length-1];return(e[0]!==n[0]||e[1]!==n[1])&&o.push([e[0],e[1]]),o}function z2(t,o,e){for(const n of t){if(!B0(o,e,n[0]))continue;let r=!1;for(let s=1;s<n.length;s++)B0(o,e,n[s])&&(r=!0);if(!r)return!0}return!1}function qo(t){return(o,e,n,r,s,a,h)=>{const i=(e+n)/2,p=(r+s)/2,u=t.p[0]+t.d[0]*i+t.n[0]*p,m=t.p[1]+t.d[1]*i+t.n[1]*p;o.obox(u,m,t.d[0],t.d[1],Math.abs(n-e),Math.abs(s-r),a,h)}}function a4(t){const o=mo.roofFixtures.find(l=>l.id==="np-nw-roof-water-tanks"),[e,n]=o.at,r=o.turn*Math.PI/180,s=Math.cos(r),a=Math.sin(r),h=o.height+.963-.82;t.painted.obox(e,n,s,-a,1.98,.96,6.19,h+.14);const i=[[.41,.14],[.43,.16],[.43,.432],[.442,.432],[.442,.468],[.43,.468],[.43,.832],[.442,.832],[.442,.868],[.43,.868],[.43,1.12],[.36,1.19],[.18,1.24],[.16,1.24],[.15,1.29]],p=(l,c)=>new at(e+s*l+a*c,h+.3,n-a*l+s*c),u=18;for(const l of[-.48,.48]){const c=p(l,0),d=_s(i,c.x,h,c.z,u),{position:v,normal:f,uv:w}=d.attributes,b=t.painted.vertexCount;for(let S=0;S<v.count;S++)t.painted.vertex([v.getX(S),v.getY(S),v.getZ(S)],[f.getX(S),f.getY(S),f.getZ(S)],w.getX(S),w.getY(S));const M=d.index;for(let S=0;S<M.count;S+=3)t.painted.tri(b+M.getX(S),b+M.getX(S+1),b+M.getX(S+2));d.dispose();for(const[S,k,z]of[[.41,.14,!1],[.15,1.29,!0]]){const g=Array.from({length:u},(x,P)=>{const A=2*Math.PI*P/u;return[c.x+S*Math.sin(A),c.z+S*Math.cos(A)]});t.painted.horizontal(g,h+k,z)}}const m=[p(-.48,.41),p(-.48,.5),p(.48,.5),p(.48,.41)];for(const l of m.slice(1,3))Q0.push(new fa(.025,8,6).translate(l.x,l.y,l.z));for(let l=1;l<m.length;l++)Q0.push(new kn(new V2(m[l-1],m[l]),1,.022,8,!1))}function r4(t,o,e,n,r,s){const a=(c,d)=>[o.p[0]+o.d[0]*c+o.n[0]*d,o.p[1]+o.d[1]*c+o.n[1]*d],h=a(e,.02),i=a(n,.02),p=a(n,s),u=a(e,s),m=r-s*.38;t.awning.quad([h[0],r,h[1]],[u[0],m,u[1]],[p[0],m,p[1]],[i[0],r,i[1]]),t.awning.quad([u[0],m,u[1]],[u[0],m-.2,u[1]],[p[0],m-.2,p[1]],[p[0],m,p[1]]);const l=qo(o);for(const c of[e+.05,n-.05])l(t.ironB,c-.01,c+.01,0,s,m-.02,m)}function c4(t,o,e,n,r){const s=qo(o),a=r/2;ms(t,s,e,.85,n+.1,n+2.15),s(t.timberDark,e-a,e+a,0,.95,n-.12,n);for(const d of[e-a+.1,e,e+a-.1])s(t.timberDark,d-.05,d+.05,0,.85,n-.3,n-.12);s(t.timber,e-a,e+a,.88,.95,n+.95,n+1);for(let d=e-a+.04;d<=e+a-.03;d+=.12)s(t.ironB,d-.009,d+.009,.9,.92,n,n+.95);for(const d of[-1,1]){s(t.timber,e+d*a-.035,e+d*a+.035,0,.95,n+.95,n+1);for(let v=.08;v<.9;v+=.12)s(t.ironB,e+d*a-.009,e+d*a+.009,v-.009,v+.009,n,n+.95)}if(_c(o))return;const h=(d,v)=>[o.p[0]+o.d[0]*d+o.n[0]*v,o.p[1]+o.d[1]*d+o.n[1]*v],i=n+2.55,p=h(e-a-.15,0),u=h(e+a+.15,0),m=h(e+a+.15,1.15),l=h(e-a-.15,1.15),c=Math.hypot(1.15,.42);t.roof.quadUV([l[0],i-.42,l[1]],[m[0],i-.42,m[1]],[u[0],i,u[1]],[p[0],i,p[1]],[0,0],[r+.3,0],[r+.3,c],[0,c]),t.soffit.quad([p[0],i-.05,p[1]],[u[0],i-.05,u[1]],[m[0],i-.46,m[1]],[l[0],i-.46,l[1]]),s(t.terra,e-a-.15,e+a+.15,1.08,1.15,i-.5,i-.42);for(const d of[-1,1])s(t.timberDark,e+d*(a+.05)-.05,e+d*(a+.05)+.05,0,1.05,i-.5,i-.42),s(t.timberDark,e+d*(a+.05)-.04,e+d*(a+.05)+.04,0,.08,i-1.1,i-.42)}function i4(){const t=document.createElement("canvas");t.width=t.height=128;const o=t.getContext("2d");o.fillStyle="#eee0c3",o.fillRect(0,0,128,128),o.fillStyle=o.strokeStyle="#142354",o.lineJoin=o.lineCap="round",o.fill(new Path2D("M37 91 Q30 78 43 69 L53 63 Q46 48 58 42 L55 31 L67 33 L74 26 L83 31 L96 31 L95 40 L83 44 L84 54 L74 56 Q65 66 67 76 L57 89 L51 99 L59 100 L61 106 L39 106 L44 88 Z")),o.lineWidth=7,o.stroke(new Path2D("M40 78 C4 67 52 47 30 31 C16 22 11 46 25 43 M68 51 Q81 61 92 53 L104 48 M64 57 Q73 77 87 70 L100 65 M58 79 L72 91 L86 89")),o.lineWidth=4,o.stroke(new Path2D("M98 51 L102 43 M98 66 L103 70 M81 89 L86 84 M23 39 L28 48")),o.fillStyle="#ecdfbd",o.fillRect(77,34,4,3),o.translate(64,64);for(let n=0;n<4;n++)o.rotate(Math.PI/2),o.stroke(new Path2D("M-54 -42 Q-57 -56 -42 -54 M-47 -47 L-44 -44"));const e=new Z1(t);return e.colorSpace=ol,e.anisotropy=4,Be({key:"elena-lion",physical:!0,params:{map:e},surface:`PS pilotSurface(vec3 wp,vec2 uv,vec3 wn) {
      PS s=newPS(); s.rough=.38; s.clear=.46; s.ccRough=.19;
      s.height=.00025*vnoise(wp*130.); return s;
    }`})}function wi(t,o,e,n,r=t.pane){const s=n-.51,[a,h]=pt(o,e,0);for(const i of[-.077,.077])for(const p of[-.077,.077])a0(t.ironB,o,e+i-.006,e+i+.006,p-.006,p+.006,s,s+.245);if(o===be){Q0.push(_s([[0,0],[.017,0],[.019,.007],[.017,.012],[.021,.032],[.021,.043]],a,s+.202,h));for(const[m,l]of[[.252,.132],[.28,.084],[.345,.019]])Q0.push(new mn(l,.004,6,24).rotateX(Math.PI/2).translate(a,s+m,h));const i=G0(o,e-.074,e+.074,-.074,.074);for(let m=0;m<i.length;m++){const[l,c]=i[m],[d,v]=i[(m+1)%i.length];r.quad([l,s,c],[d,s,v],[d,s+.244,v],[l,s+.244,c])}t.ironB.horizontal(G0(o,e-.083,e+.083,-.083,.083),s+.244,!1);let p=G0(o,e-.09,e+.09,-.09,.09),u=s-.012;for(const[m,l]of[[.082,.018],[.074,.018],[.069,.026],[.032,.041],[.023,.041]]){const c=G0(o,e-m,e+m,-m,m);for(let d=0;d<4;++d){const v=(d+1)%4;t.ironB.quad([p[d][0],u,p[d][1]],[p[v][0],u,p[v][1]],[c[v][0],s-l,c[v][1]],[c[d][0],s-l,c[d][1]])}p=c,u=s-l}t.ironB.horizontal(p,u,!1)}else a0(t.pane,o,e-.074,e+.074,-.074,.074,s,s+.245);a0(t.ironB,o,e-.09,e+.09,-.09,.09,s-.012,s+.01),Q0.push(_s([[0,0],[.134,0],[.13,.014],[.07,.041],[.02,.095],[.011,.106],[.011,.23],[.054,.245],[.06,.265]],a,s+.245,h)),o===be?Q0.push(_s([[0,0],[.009,.004],[.013,.011],[.009,.019],[.022,.026],[.022,.031]],a,s-.07,h)):Q0.push(_s([[0,0],[.015,.012],[.013,.032],[.083,.06],[.09,.068]],a,s-.07,h))}function S2(t,o,e,n,r,s,a,h){const i=[o.d[0]*Math.cos(a)*h+o.n[0]*Math.sin(a),o.d[1]*Math.cos(a)*h+o.n[1]*Math.sin(a)],p=o.p[0]+o.d[0]*e+o.n[0]*.03,u=o.p[1]+o.d[1]*e+o.n[1]*.03,m=p+i[0]*(n/2),l=u+i[1]*(n/2),c=[i[0]*h,i[1]*h];t.timber.obox(m,l,c[0],c[1],n,.035,r,r+.06),t.timber.obox(m,l,c[0],c[1],n,.035,s-.06,s);for(const d of[-1,1])t.timber.obox(m+i[0]*d*(n/2-.025),l+i[1]*d*(n/2-.025),c[0],c[1],.05,.035,r,s);for(let d=r+.08;d<s-.08;d+=.055)t.timber.obox(m,l,c[0],c[1],n-.08,.026,d,d+.035)}function Po(t,o,e,n,r,s,a,h=t.timber){o(h,e,e+.05,a,a+.035,r,s),o(h,n-.05,n,a,a+.035,r,s),o(h,e,n,a,a+.035,r,r+.06),o(h,e,n,a,a+.035,s-.06,s);for(let p=r+.08;p<s-.08;p+=.055)o(h,e+.04,n-.04,a+.005,a+.035-.004,p,p+.035)}function dc(t,o,e,n,r,s,a,h=!1){const i=n/2+.06,p=.016,u=h?-.005:.01;for(let m=e-i+.05;m<=e+i-.04;m+=.105)o(t.ironG,m-p/2,m+p/2,a-p,a,r-.02,s+.02);for(const m of[r+.05,(r+s)/2,s-.05])o(t.ironG,e-i,e+i,a-p*1.4,a+.004,m-.012,m+.012),o(t.ironG,e-i-.01,e-i+.01,u,a,m-.01,m+.01),o(t.ironG,e+i-.01,e+i+.01,u,a,m-.01,m+.01);if(h)for(const m of[e-i,e+i])o(t.ironG,m-.008,m+.008,a-p,a,r-.02,s+.02);else for(let m=r+.2;m<s-.1;m+=.3)o(t.ironG,e-i-.008,e-i+.008,.02,a,m-.008,m+.008),o(t.ironG,e+i-.008,e+i+.008,.02,a,m-.008,m+.008);o(t.painted,e-i-.08,e+i+.08,0,a+.07,s+.03,s+.1),o(t.painted,e-i-.04,e+i+.04,0,a+.04,s+.1,s+.15),o(t.terra,e-i-.05,e+i+.05,0,a+.05,r-.1,r-.03)}function ms(t,o,e,n,r,s){const a=n/2,h=.17;o(t.glass,e-a,e+a,-.02,.006,r,s),o(t.painted,e-a-.12,e-a,0,h,r-.02,s+.12),o(t.painted,e+a,e+a+.12,0,h,r-.02,s+.12),o(t.painted,e-a-.12,e+a+.12,0,h,s,s+.12),o(t.painted,e-a-.17,e+a+.17,0,h-.03,s+.12,s+.17),o(t.timberDark,e-.02,e+.02,0,.02,r,s),o(t.timberDark,e-a,e+a,0,.02,r+(s-r)*.62,r+(s-r)*.62+.04),o(t.terra,e-a-.14,e+a+.14,0,h+.07,r-.06,r),o(t.painted,e-a-.1,e+a+.1,0,h-.02,r-.11,r-.06)}function l4(t,o,e,n,r){const s=n/2,a=2.12,h=r()<.7?t.timber:t.timberDark;o(h,e-s,e+s,-.04,0,0,a);const i=n>1.15?2:1,p=n/i;for(let u=0;u<i;u++){const m=e-s+u*p;for(let l=0;l<3;l++){const c=.18+l*.64;o(h,m+.09,m+p-.09,0,.022,c,c+.52)}o(t.ironB,m+p*(u===0?.85:.15)-.015,m+p*(u===0?.85:.15)+.015,0,.06,1,1.06)}o(t.timberDark,e-s-.09,e-s,-.04,.1,0,a+.09),o(t.timberDark,e+s,e+s+.09,-.04,.1,0,a+.09),o(t.timberDark,e-s-.09,e+s+.09,-.04,.1,a,a+.09),o(t.painted,e-s-.24,e-s-.09,0,.2,0,a+.24),o(t.painted,e+s+.09,e+s+.24,0,.2,0,a+.24),o(t.painted,e-s-.24,e+s+.24,0,.2,a+.09,a+.24),o(t.terra,e-s-.05,e+s+.05,0,.34,0,.11),o(t.ceramic,e+s+.32,e+s+.54,0,.015,1.55,1.72),o(t.coir,e-s+.08,e+s-.08,.36,.86,0,.018),o(t.timberDark,e-s+.06,e+s-.06,.34,.36,0,.02),o(t.painted,e-s-.4,e-s-.32,0,.025,1.18,1.28),o(t.painted,e-s-.385,e-s-.335,0,.012,1.28,2.2),r()<.55&&(o(t.ironG,e+s+.3,e+s+.58,0,.1,1,1.32),o(t.ironB,e+s+.34,e+s+.54,.1,.106,1.24,1.26))}function Nh(t,o,e,n){o(t.painted,e-.13,e+.13,0,.03,n-.08,n+.08);for(let r=-2;r<=2;r++)o(t.ironB,e-.1,e+.1,0,.035,n+r*.028-.006,n+r*.028+.006)}function Vi(t,o,e,n){o(t.painted,e-.045,e+.045,.04,.13,.12,n-.15);for(let r=.6;r<n-.3;r+=1.2)o(t.ironB,e-.06,e+.06,0,.05,r,r+.03);o(t.painted,e-.05,e+.12,.04,.16,0,.14),o(t.painted,e-.11,e+.11,0,.2,n-.22,n-.12),o(t.painted,e+.16,e+.42,0,.09,.55,.88)}function Vh(t,o){if(Math.hypot(t[0]+158.36,t[1]-52.25)<.001&&Math.hypot(o[0]+161.82,o[1]-54.33)<.001)return"loggia";if(Math.hypot(t[0]+154.24,t[1]-50.96)<.001&&Math.hypot(o[0]+157.84,o[1]-53.13)<.001)return"casements"}function h4(t,o,e){const n=qo(o),r=(c,d,v=0)=>[o.p[0]+c*o.d[0]+v*o.n[0],d,o.p[1]+c*o.d[1]+v*o.n[1]],s=e?3.01:3.45,a=e?5.035:4.62,h=.1,i=-.17,p=e?.84:.76,u=e?.11:.98,m=u+p+(e?.3:.18),l=(c,d,v,f=v,w=o.H)=>{t.stucco.quadUV(r(d,f),r(c,v),r(c,w),r(d,w),[o.len-d,f],[o.len-c,v],[o.len-c,w],[o.len-d,w])};l(0,o.len,-.02,-.02,s),l(0,u,s),l(u+p,m,s),l(m+p,o.len,s);for(const c of[u,m]){const d=c+p;t.stucco.quad(r(c,s,i),r(c,s),r(c,a),r(c,a,i)),t.stucco.quad(r(d,s),r(d,s,i),r(d,a,i),r(d,a)),n(t.painted,c,d,i,.018,s-.036,s),t.painted.quad(r(c,s-.036),r(c,s-.036,.018),r(d,s-.036,.018),r(d,s-.036));const v=M=>a+4*h*M*(1-M);for(let M=0;M<12;M++){const S=c+p*M/12,k=c+p*(M+1)/12,z=v(M/12),g=v((M+1)/12);l(S,k,z,g),t.stucco.quad(r(S,z,i),r(S,z),r(k,g),r(k,g,i)),t.timberDark.quad(r(k,a-.04,i),r(S,a-.04,i),r(S,z,i),r(k,g,i))}t.glass.quad(r(d,s,i),r(c,s,i),r(c,a-.04,i),r(d,a-.04,i)),n(t.timberDark,c,d,i,-.08,a-.055,a-.024),t.timberDark.quad(r(c,a-.055,i),r(c,a-.055,-.08),r(d,a-.055,-.08),r(d,a-.055,i));for(const M of[c,d-.032])n(t.timberDark,M,M+.032,i,-.08,s,a-.055);const f=e?.385:.345,w=s+.014,b=a-.059;for(const M of[!1,!0]){const S=!e&&M&&c===u?80*Math.PI/180:0,k=Math.cos(S),z=Math.sin(S),g=M?d-.033-f*k:c+.033,x=-.073+f*z,P=(q,W,C)=>r(g+q*k+C*z,W,x-q*z+C*k),[A,,E]=P(0,0,0),j=qo({p:[A,E],d:[o.d[0]*k-o.n[0]*z,o.d[1]*k-o.n[1]*z],n:[o.n[0]*k+o.d[0]*z,o.n[1]*k+o.d[1]*z]}),I=M?d-.033:c+.033;for(const q of[w+.12,b-.17])n(t.ironB,I-.011,I+.011,-.092,-.052,q,q+.05);const _=.036,G=(q,W,C,N)=>{j(t.timber,q,W,-.019,.019,C,N),t.timber.quad(P(q,C,-.019),P(q,C,.019),P(W,C,.019),P(W,C,-.019))};G(0,_,w,b),G(f-_,f,w,b);const T=(w+b)/2,R=e?21:11;for(const[q,W]of[[w,w+.05],[T-.03,T+.03],[b-.05,b]])G(_,f-_,q,W);for(const q of[w+.05,T+.03])for(let W=0;W<R;W++){const C=q+.003+W*(e?.0425:.041),N=_,V=f-_;t.timber.quad(P(V,C,.015),P(N,C,.015),P(N,C+.032,-.014),P(V,C+.032,-.014)),t.timberDark.quad(P(N,C,.015),P(V,C,.015),P(V,C+.026,-.014),P(N,C+.026,-.014)),t.timberDark.quad(P(N,C+.026,-.014),P(V,C+.026,-.014),P(V,C+.032,-.014),P(N,C+.032,-.014))}}}}function d4(t,o){const e=qo(o),n=(b,M,S)=>[o.p[0]+b*o.d[0]+S*o.n[0],M,o.p[1]+b*o.d[1]+S*o.n[1]],r=(b,M,S,k,z,g,x)=>{e(b,M,S,k,z,g,x),b.quad(n(M,g,k),n(M,g,z),n(S,g,z),n(S,g,k))},s=2.96,a=5.16,h=o.len-.095,i=b=>o.len-.126*b,p=(b,M,S)=>{const k=_=>[n(0,_,0),n(o.len,_,0),n(i(.945),_,.945),n(0,_,.945)],[z,g,x,P]=k(M),[A,E,j,I]=k(S);b.quad(z,P,x,g),b.quad(A,E,j,I),b.quad(x,P,I,j),b.quad(P,z,A,I),b.quad(g,x,j,E)};p(t.painted,s-.17,s-.025),p(t.terra,s-.025,s),r(t.timberDark,0,h,.77,.895,a,a+.105),r(t.painted,0,h,.79,.946,a+.105,a+.21),r(t.painted,0,h,.93,.967,a+.116,a+.139);const u=[.19,1.31,2.52,h-.19];for(const b of u){r(t.timber,b-.05,b+.05,.78,.88,s,a-.068);for(const[M,S]of[[-.068,.079],[-.043,.114],[-.018,.15]])r(t.timberDark,b-S,b+S,.763,.895,a+M,a+Math.min(0,M+.025))}const m=(b,M)=>{r(t.timber,b,M,.803,.863,s+.845,s+.89),r(t.timber,b,M,.807,.859,s+.055,s+.09);const S=Math.ceil((M-b)/.115);for(let k=1;k<S;k++){const z=b+(M-b)*k/S;e(t.timberDark,z-.012,z+.012,.818,.848,s+.09,s+.845)}};let l=0;for(const b of u)m(l,b-.05),l=b+.05;m(l,h);const c=.99,d=o.H-.09,v=a+.21,f=b=>n(b*o.len/i(c),d-.085,0),w=b=>n(b,v-.085,c);t.soffit.quad(f(0),w(0),w(i(c)),f(i(c)));for(let b=0;b<17;b++){const M=i(c)/17,S=k=>.038*(1-Math.cos(k*Math.PI/3));for(let k=0;k<6;k++){const z=(b+k/6)*M,g=(b+(k+1)/6)*M,x=S(k),P=S(k+1),A=n(z*o.len/i(c),d+x,0),E=n(g*o.len/i(c),d+P,0),j=n(g,v+P,c),I=n(z,v+x,c);t.eaveClay.quad(A,E,j,I);const _=n(z,v+x-.032,c),G=n(g,v+P-.032,c);t.eaveClay.quad(G,_,I,j),t.painted.quad(w(g),w(z),_,G),!b&&!k&&t.painted.quad(w(z),f(z),A,I),b===16&&k===5&&t.painted.quad(f(g),w(g),j,E)}}}function f4(t,o,e){const n=qo(o),r=o.len;if(r<2.4)return;const s=Math.max(1,Math.floor((r-.6)/2.7)),a=r/s,h=K2.some(({facade:p})=>[o.p,o.q].every(([u,m])=>p.some(([l,c])=>Math.hypot(u-l,m-c)<.001))),i=o.H>4.5;for(let p=0;p<s;p++){const u=a*(p+.5),m=e(),l=m<.62&&e()<.55;if(!h&&m<.62?(ms(t,n,u,.8,1,2),l?(Po(t,n,u-.41,u-.01,1.01,1.99,.03,t.shutterG),Po(t,n,u+.01,u+.41,1.01,1.99,.03,t.shutterG)):(Po(t,n,u-.98,u-.56,1.01,1.99,0,t.shutterG),Po(t,n,u+.56,u+.98,1.01,1.99,0,t.shutterG))):!h&&m<.8&&(ms(t,n,u,.5,1.45,1.95),dc(t,n,u,.5,1.45,1.95,.1)),i&&e()<.85){const c=e()<.5;Vh(o.p,o.q)||(ms(t,n,u,.8,3.55,4.75),c?(Po(t,n,u-.98,u-.56,3.56,4.74,0,t.shutterG),Po(t,n,u+.56,u+.98,3.56,4.74,0,t.shutterG)):(Po(t,n,u-.41,u-.01,3.56,4.74,.03,t.timber),Po(t,n,u+.01,u+.41,3.56,4.74,.03,t.timber)))}e()<.3&&Nh(t,n,u+.9,.3)}r>3&&e()<.6&&Vi(t,n,r-.25,o.H)}function p4(t,o,e,n,r){t.stucco.obox(o,e,1,0,.6,.48,n,n+r),t.painted.obox(o,e,1,0,.7,.58,n+r,n+r+.06);for(const s of[-1,1])t.painted.obox(o+s*.24,e,1,0,.1,.4,n+r+.06,n+r+.3);t.terra.obox(o,e,1,0,.8,.66,n+r+.3,n+r+.36),t.roof.obox(o,e,1,0,.74,.6,n+r+.36,n+r+.44)}function u4(t,o,e,n){ms(t,o,e,.85,n+.1,n+2.15),o(t.painted,e-.85,e+.85,0,.55,n-.1,n),o(t.ironB,e-.85,e+.85,.5,.54,n+.92,n+.96);for(let r=e-.82;r<=e+.83;r+=.11)o(t.ironB,r-.007,r+.007,.515,.53,n,n+.93);o(t.ironB,e-.86,e-.84,0,.54,n+.92,n+.96),o(t.ironB,e+.84,e+.86,0,.54,n+.92,n+.96)}function m4(t,o,e,n,r,s){o(t.ironB,e-.015,e+.015,0,.26,n+.33,n+.36),o(t.ironB,e-.04,e+.04,0,.02,n+.2,n+.42),o(t.lantern,e-.07,e+.07,.17,.31,n,n+.28),o(t.ironB,e-.095,e+.095,.145,.335,n+.28,n+.33),o(t.ironB,e-.05,e+.05,.19,.29,n+.33,n+.38),o(t.ironB,e-.08,e+.08,.16,.32,n-.04,n);const a=s.p[0]+s.d[0]*e+s.n[0]*.24,h=s.p[1]+s.d[1]*e+s.n[1]*.24;r.push({x:a,y:n+.14,z:h,hanging:!1})}function g4(t,o,e,n,r,s){const{at:a,y:h}=Tr.lamp,i=h-.12,p=h+.27,u=qo(o),m=(g,x,P)=>[o.p[0]+o.d[0]*(a+g)+o.n[0]*x,P,o.p[1]+o.d[1]*(a+g)+o.n[1]*x],[l,,c]=m(0,s,i);u(t.ironB,a-.05,a+.05,0,.025,i-.32,i-.035),u(t.ironB,a-.014,a+.014,.022,s+.012,i-.109,i-.085);const d=[[.018,-.29],[s-.16,-.2],[s-.04,-.13],[s,-.16],[s-.025,-.22],[s-.076,-.2],[s-.056,-.17]].map(([g,x])=>new at(...m(0,g,i+x)));Q0.push(new kn(new tn(d),24,.011,6,!1)),Q0.push(_s([[.016,0],[.025,.015],[.025,.057],[.044,.079]],l,i-.104,c));const v=new Ke,f=(g,x)=>[m(-g,s-g,x),m(g,s-g,x),m(g,s+g,x),m(-g,s+g,x)],w=f(.079,i),b=f(.142,p),M=f(.167,p+.03),S=f(.063,p+.164);for(let g=0;g<4;g++){const x=(g+1)%4;v.quad(w[g],w[x],b[x],b[g]),t.ironB.quad(M[g],M[x],S[x],S[g]);const P=new V2(new at(...w[g]),new at(...b[g]));Q0.push(new kn(P,1,.012,6,!1))}for(const[g,x,P]of[[.092,i-.026,i],[.17,p,p+.03],[.066,p+.164,p+.195]])u(t.ironB,a-g,a+g,s-g,s+g,x,P);Q0.push(_s([[.035,0],[.034,.01],[.013,.026],[0,.04]],l,p+.195,c));const k=new l0(v.build(),Be({key:"elena-corner-frost",transparent:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  float haze = fbm3(wp*29.);
  s.albedo = vec3(.61,.65,.63)*(.73+.42*haze);
  s.alpha = .50+.19*haze;
  s.rough = .31;
  return s;
}`}));k.name="elena-corner-frost",k.receiveShadow=!0;const z=new l0(_s([[.021,0],[.021,.055],[.044,.101],[.042,.133],[0,.161]],l,i,c,12),n.ceramicWhite);z.name="elena-corner-unlit-globe",e.add(k,z),r.push({x:l,y:i+.11,z:c,hanging:!1})}const v4=e3.fronts.filter(t=>t.noPorches&&["north-pool-north-row-recess","north-pool-north-row-return","north-pool-parasol-house"].includes(t.id));function Bi({p:t,q:o}){return t[0]===-174.06&&t[1]===3.53&&o[0]===-181.78&&o[1]===8.14}function w4(t){return t.p[0]===-184.28&&t.p[1]===9.32&&t.q[0]===-187.71&&t.q[1]===11.38}function Bh(t,o,e,n){const r=(s,a)=>new at(t.p[0]+t.d[0]*(o+s)+t.n[0]*n,e+a,t.p[1]+t.d[1]*(o+s)+t.n[1]*n);for(const s of[-1,1]){const a=r(.049*s,0),h=new tn([r(0,-.094),a,r(0,.094)]);Q0.push(new kn(h,2,.008,6,!1))}}function x4(t){return t.p[0]===-191.19&&t.p[1]===14.76&&t.q[0]===-193.54&&t.q[1]===16.05}function b4(t,o,e){const n=So,r=n+2.035,s=.6,a=.495,h=.58,i=(m,l,c)=>[o.p[0]+m*o.d[0]+l*o.n[0],c,o.p[1]+m*o.d[1]+l*o.n[1]],p=(m,l,c,d,v)=>t.painted.quad(i(m,c,v),i(m,d,v),i(l,d,v),i(l,c,v)),u=t.timberDark.seed;for(const m of[.4,2.3]){const l=Math.min(Math.max(m,s),o.len-s);t.timberDark.seed=11,e(t.timberDark,l-a,l+a,-.006,.028,n,r),t.timberDark.seed=10;for(const d of[-1,1]){const v=l+d*a*.5;Po(t,e,v-a*.5+.004,v+a*.5-.004,n+.024,r-.018,.026,t.timberDark),e(t.timberDark,v-.242,v+.242,.058,.069,n+.87,n+.928);const f=l+d*(a+h)*.5;e(t.painted,f-.0425,f+.0425,-.006,.11,n,r+.075)}e(t.painted,l-h,l+h,-.006,.132,n,n+.025);const c=d=>r-.105*((d-l)/a)**2;for(let d=0;d<16;d++){const v=l-a+d*a/8,f=v+a/8,w=c(v),b=c(f);t.painted.quad(i(f,.11,b),i(v,.11,w),i(v,.11,r+.075),i(f,.11,r+.075)),t.painted.quad(i(f,.11,b),i(f,0,b),i(v,0,w),i(v,.11,w))}e(t.painted,l-h,l+h,-.006,.145,r+.075,r+.115),p(l-h,l+h,.11,.145,r+.075)}t.timberDark.seed=u}const $i=bn.find(t=>t.id==="6165501UF1366N_part5").ring,Cr=$i.slice(38,42),ga=bn.find(t=>t.id==="6165501UF1366N_part1").ring.slice(3),fc=(t,o)=>t[0]===o[0]&&t[1]===o[1];function y4(t){for(let o=32;o<=36;o++)if(fc(t.p,$i[o])&&fc(t.q,$i[o+1]))return!0;return!1}const $h=3.26;function M4(t,o){const e=$h,n=e+.14,r=(f,w)=>{const b=Math.hypot(w[0]-f[0],w[1]-f[1]),M=[(w[0]-f[0])/b,(w[1]-f[1])/b],S=[M[1],-M[0]];return{p:f,q:w,d:M,n:S,len:b,H:o,kind:"pool"}},[s,a,h,i]=Cr;for(const f of[r(s,a),r(a,h),r(h,i)])t.stucco.quad([f.q[0],e,f.q[1]],[f.p[0],e,f.p[1]],[f.p[0],o,f.p[1]],[f.q[0],o,f.q[1]]),Ui(t,f);const p=r(a,h),u=qo(p),m=(f,w)=>[a[0]+f*p.d[0]+w*p.n[0],a[1]+f*p.d[1]+w*p.n[1]],l=(f,w,b)=>{const[M,S]=m(f,w);return[M,b,S]},c=(f,w,b,M,S,k)=>f.quad(l(w,M,k),l(w,S,k),l(b,S,k),l(b,M,k)),d=[s,a,h,i,m(4.18,1.94),m(.045,1.94)];t.painted.horizontal(d,e,!1),t.terra.horizontal(d,n);for(let f=3;f<d.length;f++){const[w,b]=d[f],[M,S]=d[(f+1)%d.length];t.painted.quad([w,e,b],[M,e,S],[M,n,S],[w,n,b])}const v=(f,w,b,M,S)=>{const k=(A,E,j,I)=>[[A-.036,j],[A+.036,j],[A+.036,I],[A-.036,I]].map(([_,G])=>[f.p[0]+_*f.d[0]+G*f.n[0],E,f.p[1]+_*f.d[1]+G*f.n[1]]),z=k(w,e-.72,M+.021,M+.067),g=k(b,e,S-.021,S),x=t.timberDark,P=k(w,e-.774,M,M+.067);qo(f)(x,w-.036,w+.036,M,M+.067,e-.774,e-.72),x.quad(P[0],P[3],P[2],P[1]),x.quad(z[0],z[3],z[2],z[1]),x.quad(g[0],g[1],g[2],g[3]);for(let A=0;A<4;A++){const E=(A+1)%4;x.quad(z[A],z[E],g[E],g[A])}};v(r(ga[1],ga[2]),.0625,.306,.11,.173),v(r(ga[2],ga[3]),1.24,1.046,0,.203),u(t.eaveClay,.045,4.18,1.936,1.965,n-.024,n+.021),c(t.eaveClay,.045,4.18,1.936,1.965,n-.024);for(const f of[1,2.8]){const w=n+2.04;u(t.timberDark,f-.47,f+.47,-.003,.027,n,w);for(const b of[-1,1]){const M=f+.235*b;Po(t,u,M-.231,M+.231,n+.015,w-.012,.026,t.timberDark),u(t.timberDark,M-.23,M+.23,.059,.072,n+.86,n+.919);const S=f+b*.5;u(t.painted,S-.03,S+.03,0,.081,n,w+.06)}u(t.painted,f-.47,f+.47,0,.081,w,w+.06),c(t.painted,f-.47,f+.47,.027,.081,w)}Uh(t,p,n,1.82,.18,[.3,2,3.81])}function Uh(t,o,e,n,r,s){const a=qo(o),h=(S,k,z)=>[o.p[0]+S*o.d[0]+k*o.n[0],z,o.p[1]+S*o.d[1]+k*o.n[1]],i=(S,k,z,g,x,P)=>S.quad(h(k,g,P),h(k,x,P),h(z,x,P),h(z,g,P)),p=e+2.08,u=e+2.7,m=e+2.22,l=n+.24,c=S=>u+(m-u)*S/l,d=e+.055,v=e+.83;for(const S of s)a(t.timberDark,S-.053,S+.053,n-.053,n+.053,e,p);const f=(S,k,z,g)=>{for(const x of[d,v])a(t.timberDark,S,k,z,g,x,x+.053),i(t.timberDark,S,k,z,g,x);for(let x=1;x<=9;x++){const P=g-z>k-S?(S+k)/2:S+(k-S)*x/10,A=g-z>k-S?z+(g-z)*x/10:(z+g)/2;a(t.timberDark,P-.019,P+.019,A-.019,A+.019,d+.053,v)}};for(let S=1;S<s.length;S++)f(s[S-1]+.053,s[S]-.053,n-.032,n+.032);for(const S of[s[0],s[2]])f(S-.032,S+.032,0,n-.053);const w=r+18*.21,b=S=>c(S)-.08,M=(S,k,z,g,x,P,A)=>{const E=[[k,g],[z,g],[z,x],[k,x]],j=E.map(([G,T])=>h(G,T,P(T))),I=E.map(([G,T])=>h(G,T,A(T)));S===t.roof&&t.roof.quad(j[0],j[1],j[2],j[3]);const _=S===t.roof?t.painted:S;_.quad(I[0],I[3],I[2],I[1]);for(let G=0;G<4;G++){const T=(G+1)%4;_.quad(I[G],I[T],j[T],j[G])}};M(t.roof,r,w,0,l,c,b),M(t.timberDark,r,w,n-.07,n+.07,b,()=>p);for(let S=0;S<7;S++){const k=s[0]+(s[2]-s[0])*S/6,z=g=>b(g)-.082;M(t.timber,k-.043,k+.043,0,n-.07,b,z),M(t.timber,k-.043,k+.043,n+.07,l-.018,b,z)}for(let S=0;S<18;S++){const k=r+(S+.5)*.21,z=l+.096+.008*Math.sin(4.1*S),g=(x,P,A=0)=>{const E=Math.PI*x/8;return h(k-(.098-A)*Math.cos(E),P,c(P)-.012+(.089-A)*Math.sin(E))};for(let x=0;x<8;x++){const P=g(x,z),A=g(x+1,z),E=g(x,z,.021),j=g(x+1,z,.021),I=l-.25;t.eaveClay.quad(g(x,I),g(x+1,I),A,P),t.eaveClay.quad(E,j,g(x+1,I,.021),g(x,I,.021)),t.eaveClay.quad(P,A,j,E),t.eaveClay.quad(g(x,I,.021),g(x+1,I,.021),g(x+1,I),g(x,I))}for(const x of[0,8]){const P=g(x,z),A=g(x,z,.021),E=g(x,l),j=g(x,l,.021);x===0?t.eaveClay.quad(E,P,A,j):t.eaveClay.quad(j,A,P,E)}}}function xi(t){const[,o]=mo.awnings.find(e=>e.id==="np-awning-white").wall;return t.p[0]===o[0]&&t.p[1]===o[1]&&t.kind==="pool"&&t.n[1]>.8}function k4(t,o){const e=qo(o),n=3.35,r=1.18,s=(o.len-18*.21)/2,a=o.len-s;e(t.painted,s,a,-.01,r,n-.15,n);const h=(i,p)=>[o.p[0]+i*o.d[0]+p*o.n[0],n-.15,o.p[1]+i*o.d[1]+p*o.n[1]];t.painted.quad(h(s,0),h(s,r),h(a,r),h(a,0)),e(t.eaveClay,s,a,r-.01,r+.022,n-.025,n+.018);for(const i of[o.len/2-1.16,o.len/2,o.len/2+1.16]){ms(t,e,i,.79,n,n+2.05);for(const p of[-1,1]){const u=i+p*.39;e(t.timberDark,u-.032,u+.032,0,.089,n,n+2.06)}e(t.timberDark,i-.02,i+.02,.025,.083,n,n+2.03),e(t.timberDark,i-.38,i+.38,.025,.083,n+.94,n+.98)}Uh(t,o,n,r-.1,s,[s+.12,o.len/2,a-.12])}function _c(t){return t.p[0]===-189.03&&t.p[1]===12.63&&t.q[0]===-191.57&&t.q[1]===14.07}function z4(t,o,e,n){const r=So,s=2.91,a=.715,h=.935,i=(l,c,d)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*c,d,o.p[1]+o.d[1]*(n+l)+o.n[1]*c],p=t.timberDark.seed;t.timberDark.seed=11,e(t.timberDark,n-a,n+a,-.006,.028,r,s),t.timberDark.seed=10;for(let l=0;l<4;l++){const c=n-a+l*a/2;Po(t,e,c+.004,c+a/2-.004,r+.018,s-.004,.026,t.timberDark),e(t.timberDark,c+.004,c+a/2-.004,.059,.069,r+.86,r+.917)}t.timberDark.seed=p;for(const l of[-1,1]){const c=n+l*a,d=n+l*h;e(t.painted,Math.min(c,d),Math.max(c,d),-.006,.345,r,3)}const u=l=>s-.1*(l/a)**2;for(let l=0;l<16;l++){const c=a*(l/8-1),d=a*((l+1)/8-1),v=u(c),f=u(d);t.painted.quad(i(d,.345,f),i(c,.345,v),i(c,.345,3),i(d,.345,3)),t.painted.quad(i(d,.345,f),i(d,0,f),i(c,0,v),i(c,.345,v))}const m=(l,c,d,v)=>{e(t.painted,n-l,n+l,0,c,d,v),t.painted.quad(i(-l,0,d),i(-l,c,d),i(l,c,d),i(l,0,d))};m(1.04,.915,3,3.105),m(1.165,1.018,3.105,3.18)}function S4(t,o,e,n){if(!_c(o))return;const r=3.4,s=5.45;e(t.timberDark,n-.424,n+.424,.016,.039,r,s);for(const l of[-1,1]){const c=n+l*.212;Po(t,e,c-.206,c+.206,r+.008,s-.006,.038,t.timberDark),e(t.timberDark,c-.204,c+.204,.071,.081,r+1.29,r+1.35)}const a=(l,c,d)=>[o.p[0]+o.d[0]*(n+l)+o.n[0]*d,c,o.p[1]+o.d[1]*(n+l)+o.n[1]*d],h=l=>s-.092*(l/.425)**2;for(let l=0;l<13;l++){const c=.85*(l/13-.5),d=.85*((l+1)/13-.5),v=h(c),f=h(d);t.painted.quad(a(d,f,.17),a(c,v,.17),a(c,s,.17),a(d,s,.17)),t.painted.quad(a(d,f,.17),a(d,f,0),a(c,v,0),a(c,v,.17))}const i=(l,c,d,v)=>{e(t.painted,n-l,n+l,0,c,d,v),t.painted.quad(a(-l,d,0),a(-l,d,c),a(l,d,c),a(l,d,0))};i(.61,.25,s+.17,s+.228),i(.533,.182,s+.228,s+.352),i(.688,.32,s+.352,s+.422);const p=(l,c,d)=>[a(-l,d,0),a(l,d,0),a(l,d,c),a(-l,d,c)],u=p(.56,.226,s+.422),m=p(.406,.136,s+.623);for(let l=1;l<4;l++){const c=(l+1)%4;t.painted.quad(u[l],u[c],m[c],m[l])}t.painted.quad(m[0],m[1],m[2],m[3]),e(t.painted,n-.95,n+.95,.938,.982,3.18,3.276);for(let l=1;l<=13;l+=2)Bh(o,n-.91+l*.12,3.755,.91)}function P4(t,o){const e=mo.awnings.find(l=>l.id==="np-awning-blue-stripes"),n=qo(o),r=o.len/2,s=o.len*75/328,a=(l,c,d)=>[o.p[0]+o.d[0]*l+o.n[0]*c,d,o.p[1]+o.d[1]*l+o.n[1]*c],h=So,i=h+e.height+e.drop,p=i+.17,u=Math.min(o.H-.35,5.54);for(const[l,c]of[[h,i-.44],[p,u]]){n(t.timberDark,r-s,r+s,-.01,.024,l,c+.105);for(let b=0;b<4;b++){const M=r-s+b*s/2;Po(t,n,M+.005,M+s/2-.005,l,c,.022)}for(const b of[-1,1]){const M=r+b*(s+.105);n(t.painted,M-.105,M+.105,-.01,.155,l,c+.12)}const d=s+.21,v=b=>c+.095*(1-((b-r)/d)**2),f=l===p?.32:.21,w=l===p?.224:.2;for(let b=0;b<16;b++){const M=r-d+b*d/8,S=M+d/8,k=v(M),z=v(S),g=t.painted;g.quad(a(S,.16,z),a(M,.16,k),a(M,.16,k+.15),a(S,.16,z+.15)),g.quad(a(S,.16,z),a(S,0,z),a(M,0,k),a(M,.16,k)),g.quad(a(S,f,z+.15),a(M,f,k+.15),a(M,f,k+w),a(S,f,z+w)),g.quad(a(S,f,z+w),a(M,f,k+w),a(M,0,k+w),a(S,0,z+w)),g.quad(a(S,f,z+.15),a(S,.16,z+.15),a(M,.16,k+.15),a(M,f,k+.15))}for(const b of[-1,1]){const M=r+b*d;if(l===p){const S=(k,z,g)=>{const[x,P]=b>0?[0,k]:[k,0];t.painted.quad(a(M,x,z),a(M,P,z),a(M,P,g),a(M,x,g))};S(.16,c,c+.15),S(f,c+.15,c+w)}else n(t.painted,M-.006,M+.006,0,.21,c,c+.2)}}const m=(l,c,d,v,f,w,b)=>{n(l,c-d,c+d,v,f,w,b),l.quad(a(c-d,v,w),a(c-d,f,w),a(c+d,f,w),a(c+d,v,w))};for(const l of[-1,1]){const c=r+l*(s+.105),d=h+1.69;m(t.painted,c,.045,.15,.182,d-.02,d+.22),m(t.painted,c,.017,.18,.3,d+.18,d+.21),m(t.painted,c,.018,.271,.303,d+.14,d+.19),m(t.painted,c,.087,.202,.372,d+.112,d+.15),m(t.pane,c,.062,.225,.349,d-.107,d+.112);for(const v of[-1,1])for(const f of[-1,1]){const w=.287+f*.063;m(t.painted,c+v*.063,.009,w-.009,w+.009,d-.107,d+.112)}m(t.painted,c,.078,.21,.364,d-.14,d-.107),m(t.painted,c,.024,.263,.311,d-.19,d-.14)}m(t.painted,r,s+.26,-.01,.275,p-.1,p);for(const l of[p+.06,p+.76]){n(t.ironB,r-s-.08,r+s+.08,.215,.242,l,l+.026);for(const c of[-1,1]){const d=r+c*(s+.07);n(t.ironB,d-.012,d+.012,.14,.24,l,l+.026)}}for(let l=-8;l<=8;l++){const c=r+l*s/8;n(t.ironB,c-.009,c+.009,.219,.237,p,p+.78),l%2===0&&Math.abs(l)<8&&Bh(o,c,p+.39,.228)}}function A4(t){const o=mo.arches.find(S=>S.id==="np-alley-arch"),[e,n]=o.from,[r,s]=o.to,a=Math.hypot(r-e,s-n),h=a/2,i=o.depth/2,p=(r-e)/a,u=(s-n)/a,m=(h*h+o.rise*o.rise)/(2*o.rise),l=S=>o.height+o.rise-m+Math.sqrt(m*m-S*S),c=(p*(-184.11-r)+u*(4.2-s))/(-u*(-184.11-r)+p*(4.2-s)),d=S=>Math.max(-i,(S-h+.002)/c),v=(S,k,z)=>[e+p*(S+h)-u*k,z,n+u*(S+h)+p*k],f=t.painted,w=S=>[v(S,d(S),l(S)),v(S,i,l(S)),v(S,i,l(S)-.04),v(S,d(S),l(S)-.04)],b=Array.from({length:33},(S,k)=>a*k/32-h);b.push(h-.002-i*c),b.sort((S,k)=>S-k);let M=w(-h);f.quad(M[3],M[2],M[1],M[0]);for(const S of b.slice(1)){const k=w(S);for(let z=0;z<4;z++){const g=(z+1)%4;f.quad(M[z],M[g],k[g],k[z])}M=k}f.quad(M[0],M[1],M[2],M[3]);for(const S of[-1,1]){const k=S*(h-.05),z=.037,g=[[-z,-z],[-z,z],[z,z],[z,-z]],x=g.map(([A,E])=>v(k+A,E,-.03)),P=g.map(([A,E])=>v(k+A,E,l(k+A)-.035));for(let A=0;A<4;A++){const E=(A+1)%4;f.quad(x[A],x[E],P[E],P[A])}f.quad(P[0],P[1],P[2],P[3])}}function bi(t,o=!1,e=!1){const n=e?"np-awning-white":o?"np-awning-blue-stripes":"np-awning-grey",r=mo.awnings.find(b=>b.id===n),[s,a]=r.wall,h=Math.hypot(a[0]-s[0],a[1]-s[1]),i=[(a[0]-s[0])/h,(a[1]-s[1])/h],p=r.out,u=qo({p:s,d:i,n:p}),m=o||e?r.depth:Math.min(1.85,r.depth),l=(o?So:1.22-.82)+r.height+r.drop,c=l-r.drop*m/r.depth,d=new Ke,v=(b,M,S)=>[s[0]+i[0]*b+p[0]*M,S,s[1]+i[1]*b+p[1]*M],f=v(0,m,c),w=v(h,m,c);if(d.quad(f,w,v(h,0,l),v(0,0,l)),o){const M=S=>.205-.015*Math.cos(S*Math.PI/4);for(let S=0;S<120;S++){const k=h*S/120,z=h*(S+1)/120;d.quadUV(v(k,m,c-M(S)),v(z,m,c-M(S+1)),v(z,m,c),v(k,m,c),[k,-M(S)],[z,-M(S+1)],[z,0],[k,0])}}else d.quad(v(0,m,c-.22),v(h,m,c-.22),w,f);u(t.painted,0,h,-.018,.065,l-.055,l+.028),u(t.painted,0,h,m-.072,m+.008,c-.04,c+.02);for(const b of[.06,h-.06])u(t.ironB,b-.014,b+.014,-.01,.046,c-.04,l),u(t.ironB,b-.014,b+.014,.045,m-.06,c-.035,c-.008);return d}function Oh(t,o,e,n,r,s,a,h){for(const d of[e,n-.05])o(h,d,d+.05,a,a+.035,r,s);for(const d of[r,s-.06])o(h,e+.05,n-.05,a,a+.035,d,d+.06);const i=t.d[0]*t.n[1]-t.d[1]*t.n[0]>0,p=e+.046,u=n-.046,m=(d,v,f)=>[t.p[0]+d*t.d[0]+(a+v)*t.n[0],f,t.p[1]+d*t.d[1]+(a+v)*t.n[1]],l=Math.round((s-r-.12)/.055),c=(s-r-.12)/l;for(let d=0;d<l;d++){const v=r+.06+d*c,f=[[.033,v],[.011,v+c],[.002,v+c],[.024,v]];for(let w=0;w<4;w++){const[b,M]=f[w],[S,k]=f[(w+1)%4],z=i?p:u,g=i?u:p;h.quad(m(z,b,M),m(g,b,M),m(g,S,k),m(z,S,k))}}}function I4(t,o,e){const[n,r]=mo.awnings.find(p=>p.id==="np-awning-grey").wall,s=((n[0]+r[0])*.5-o.p[0])*o.d[0]+((n[1]+r[1])*.5-o.p[1])*o.d[1],a=Math.hypot(n[0]-r[0],n[1]-r[1])*.3,h=Zn,i=h+2.21;e(t.glass,s-a,s+a,-.01,.012,h,i),e(t.timberDark,s-.028,s+.028,.008,.052,h,i),e(t.timberDark,s-a,s+a,.008,.05,h,h+.095),e(t.timberDark,s-a,s+a,.008,.05,i-.074,i),e(t.painted,s-a-.08,s+a+.08,-.008,.135,h,h+.031),e(t.painted,s-a-.08,s+a+.08,-.008,.118,i,i+.093);for(const p of[-1,1]){const u=s+p*a;e(t.timberDark,u-.04,u+.04,-.008,.077,h+.03,i);const m=u-p*.05;e(t.timber,m-.012,m+.012,.01,.038,h+.095,i-.074),e(t.timberDark,m-.009,m+.009,.037,.048,h+.095,i-.074);const l=u+p*.23;e(t.timberDark,l-.184,l+.184,-.008,.023,h+.05,i-.02),Oh(o,e,l-.184,l+.184,h+.05,i-.02,.022,t.timber);for(const c of[h+.26,i-.26])e(t.ironB,u-.054,u+.054,.036,.086,c,c+.047)}}function _4(t,o,e,n,r){const s=a=>{const h=a.map(([c,d,v])=>{const f=(w,b)=>[o.p[0]+o.d[0]*(e+w)+o.n[0]*b,c,o.p[1]+o.d[1]*(e+w)+o.n[1]*b];return[f(d,v),f(-d,v),f(-d,-.008),f(d,-.008)]}),i=t.painted,[p,u,m,l]=h[0];i.quad(l,m,u,p);for(let c=1;c<h.length;c++){const d=h[c-1],v=h[c];for(let f=0;f<3;f++)i.quad(d[f],d[f+1],v[f+1],v[f])}i.quad(...h[h.length-1])};s([[n-.45,1.18,.29],[n-.405,1.18,.29],[n-.37,1.105,.18],[n-.27,1.105,.18],[n-.24,1.18,.295],[n-.19,1.18,.295],[n-.16,1.105,.18],[n-.095,1.105,.18],[n-.035,1.21,.335],[n+.009,1.21,.335]]),s([[r+.17,.59,.108],[r+.29,.59,.108],[r+.34,.71,.285],[r+.39,.71,.285],[r+.42,.6,.165],[r+.6,.43,.085]])}function G4(t,o,e,n){const r=qo(o),s=o.len;if(s<1.4)return;const a=(o.p[0]+o.q[0])/2,h=(o.p[1]+o.q[1])/2,i=v4.some(({box:[l,c,d,v],facing:f})=>a>=l&&a<=d&&h>=c&&h<=v&&f[0]*o.n[0]+f[1]*o.n[1]>.5),p=Math.max(1,Math.floor((s-.6)/2.5)),u=s/p,m=o.H>4.5;for(let l=0;l<p;l++){const c=u*(l+.5),d=Bi(o),v=l===0&&d?3.62:3.4,f=x4(o),w=o.kind==="pool"&&_c(o),b=d&&l===0||f||w?os([...Object.values(t).map(k=>k.idx),Q0]):void 0,M=e();if(M<.42?(ms(t,r,c,.95,.85,1.95),e()<.6&&(Po(t,r,c-.46,c-.01,.86,1.94,.008),Po(t,r,c+.01,c+.46,.86,1.94,.008)),dc(t,r,c,.95,.85,1.95,.26),e()<.5&&Nh(t,r,c+.85,.32)):M<.62?l4(t,r,c,e()<.5?1:1.4,e):M<.78&&(ms(t,r,c,.6,1.25,1.85),dc(t,r,c,.6,1.25,1.85,.12)),o.kind==="pool"&&M<.78&&e()<.6&&!i&&!f){const k=Math.min(1,u*.42);r4(t,o,c-k,c+k,2.45,1.15)}b&&(b(),w?z4(t,o,r,c):f?b4(t,o,r):I4(t,o,r));const S=d||f?os([...Object.values(t).map(k=>k.idx),Q0]):void 0;if(m&&o.kind==="pool"&&e()<.5)i?ms(t,r,c,.85,v,5.45):c4(t,o,c,3.3,Math.min(1.9,u*.8));else if(m){const k=e();if(k<.55){ms(t,r,c,.9,3.55,4.85);const z=P2(e)*1.3+.15,g=P2(e)*1.3+.15;S2(t,o,c-.58,.46,3.55,4.85,Math.PI-z,1),S2(t,o,c+.58,.46,3.55,4.85,g,1)}else k<.75?i?ms(t,r,c,.85,v,5.45):u4(t,r,c,3.3):k<.85&&(ms(t,r,c,.9,3.55,4.85),Po(t,r,c-.46,c-.01,3.56,4.84,.06),Po(t,r,c+.01,c+.46,3.56,4.84,.06))}if(S==null||S(),m&&d&&l!==1){const k=l===0?s*39/355:.75,z=v+1.24;ms(t,r,c,k*2,v,z);for(const g of[-1,1])if(l===0){for(const P of[0,1]){const A=c+g*(P*k/2+.006),E=c+g*((P+1)*k/2-.006);Oh(o,r,Math.min(A,E),Math.max(A,E),v+.012,z-.005,.026,t.timberDark)}const x=c+g*k;r(t.timberDark,Math.min(c,x),Math.max(c,x),.056,.071,v+.58,v+.64)}else{const x=c+g*(k+.12),P=x+g*.32;r(t.timberDark,Math.min(x,P),Math.max(x,P),-.005,.012,v,z),Po(t,r,Math.min(x,P),Math.max(x,P),v,z,.012,t.timberDark)}l===2&&_4(t,o,c,v,z)}m&&o.kind==="pool"&&S4(t,o,r,c),l%3===1&&e()<.7&&m4(t,r,Math.min(s-.3,c+u*.5),2.25,n,o)}s>3&&e()<.75&&Vi(t,r,.25,o.H),s>7&&e()<.5&&Vi(t,r,s-.25,o.H)}function P2(t){return t()}function Ui(t,o){const e=qo(o);e(t.stucco,-.02,o.len+.02,-.22,0,o.H,o.H+.55),e(t.painted,-.04,o.len+.04,-.25,.04,o.H+.55,o.H+.62)}function g1(t,o,e=1){const r=Math.max(.7,Math.min(2.2,e)),s=(.55+r)*.4,a=o.H-.06,h=(d,v)=>[o.p[0]+o.d[0]*d+o.n[0]*v,o.p[1]+o.d[1]*d+o.n[1]*v],i=h(-.05,.55),p=h(o.len+.05,.55),u=h(o.len+.05,-r),m=h(-.05,-r),l=Math.hypot(.55+r,s);t.roof.quadUV([i[0],a,i[1]],[p[0],a,p[1]],[u[0],a+s,u[1]],[m[0],a+s,m[1]],[0,0],[o.len+.1,0],[o.len+.1,l],[0,l]),t.soffit.quad([p[0],a-.05,p[1]],[i[0],a-.05,i[1]],[m[0],a+s-.05,m[1]],[u[0],a+s-.05,u[1]]),t.soffit.quad([i[0],a-.05,i[1]],[p[0],a-.05,p[1]],[u[0],a+s-.05,u[1]],[m[0],a+s-.05,m[1]]);const c=qo(o);for(let d=.18;d<o.len-.1;d+=.5)c(t.timberDark,d-.04,d+.04,0,.55-.12,a-.13,a-.05);c(t.timberDark,-.05,o.len+.05,.55-.08,.55-.02,a-.12,a-.02),c(t.eaveClay,-.05,o.len+.05,.55-.05,.55+.035,a-.025,a+.06);{const[d,v]=[o.p[0]+o.n[0]*.5800000000000001,o.p[1]+o.n[1]*.5800000000000001];for(let f=.1;f<0;f+=.21){const w=new Lo(.036,.04,.05,12,1,!1);w.rotateX(Math.PI/2),w.rotateY(Math.atan2(o.n[0],o.n[1])),w.translate(d+o.d[0]*f-o.n[0]*.028,a+.018,v+o.d[1]*f-o.n[1]*.028),Na.push(w)}}c(t.stucco,-.05,o.len+.05,-r-.14,-r+.02,o.H-.1,a+s),c(t.terra,-.06,o.len+.06,-r-.12,-r+.1,a+s-.02,a+s+.07),c(t.terra,-.06,o.len+.06,-r-.08,-r+.06,a+s+.07,a+s+.12);for(const d of[-.05,o.len+.05]){const v=h(d,.55),f=h(d,-r);t.stucco.quad([v[0],a-.05,v[1]],[f[0],a-.05,f[1]],[f[0],a+s-.03,f[1]],[v[0],a-.03,v[1]]),t.stucco.quad([v[0],a-.03,v[1]],[f[0],a+s-.03,f[1]],[f[0],a-.05,f[1]],[v[0],a-.05,v[1]])}}function ra(t,o,e,n,r,s,a,h){const i=new dn;i.moveTo(-e,n),i.lineTo(-s,n),i.lineTo(-s,a),i.absarc(0,a,s,Math.PI,0,!0),i.lineTo(s,n),i.lineTo(e,n),i.lineTo(e,r),i.lineTo(-e,r),i.lineTo(-e,n);const p=new jn(i,{depth:h,bevelEnabled:!1,curveSegments:28}),[u,m]=pt(t,o,0),l=new H0().makeBasis(new at(t.az,0,-t.ax),new at(0,1,0),new at(t.ax,0,t.az));return l.setPosition(u,0,m),p.applyMatrix4(l),p}function a0(t,o,e,n,r,s,a,h){const[i,p]=pt(o,(e+n)/2,(r+s)/2);t.obox(i,p,o.ax,o.az,n-e,s-r,a,h)}function E4(t){const e=new Ke,n=new Ao;n.name="architecture";const r=new Ke,s={stucco:new Ke,painted:new Ke,glass:new Ke,timber:new Ke,timberDark:new Ke,ironG:new Ke,ironB:new Ke,terra:new Ke,eaveClay:new Ke,roof:new Ke,lantern:new Ke,ceramic:new Ke,rubber:new Ke,soffit:new Ke,pane:new Ke,awning:new Ke,shutterG:new Ke,coir:new Ke,hose:new Ke},a=[],h=[],i=[],p=[],u=r0(U0.origin,U0.along),m=[];Q0=[],Na=[];const l=n4();for(const et of q3)l.push([Oo(et)]);l.push([Oo(Tu)]);const c=bn.filter(et=>!et.passage||et.passage==="Calle Elena covered walkway").map(et=>[Oo(et.ring),...et.holes.map(Oo)]);let d=[];try{d=Mi.difference(Mi.union(c[0],...c.slice(1)),...l)}catch(et){console.warn("pilot: clipping failed",et),d=c.map(zt=>zt)}const v=(et,zt)=>{for(const ut of bn)if(B0(et,zt,ut.ring)){const It=fn(ut.id)/4294967296;return ut.floors>=2?5.75+It*.5:ut.floors===1?3.15+It*.3:2.6}return 5.9};for(const et of d){const zt=et[0];if(Math.abs(Vo(zt))<1.5)continue;let ut=0,It=0;for(const oe of zt)ut+=oe[0],It+=oe[1];ut/=zt.length,It/=zt.length;let Ft=v(ut,It);if(!B0(ut,It,zt)){const oe=zt[0],de=zt[1];Ft=v((oe[0]+de[0])/2+.01,(oe[1]+de[1])/2+.01)}s.stucco.seed=fn(String(ut.toFixed(1)))%997/997;const Lt=Xt(fn(ut.toFixed(1)+"/"+It.toFixed(1)))()<.62,Vt=et.map((oe,de)=>{const he=oe.slice(0,-1),$e=Vo(he);return(de===0?$e>0:$e<0)?he:he.slice().reverse()}),ne=Vt[0],Jt=ne.findIndex(oe=>fc(oe,Cr[0])),re=Jt>=0&&[...ga,Cr[3]].every((oe,de)=>fc(oe,ne[(Jt+de)%ne.length]));re&&M4(s,Ft);for(const oe of Vt)for(let de=0;de<oe.length;de++){const he=re&&oe===ne&&(de-Jt+oe.length)%oe.length<ga.length,$e=he?$h:Ft,ye=oe[de],te=oe[(de+1)%oe.length],qe=te[0]-ye[0],e0=te[1]-ye[1],Je=Math.hypot(qe,e0);if(Je<.05)continue;const w0=[qe/Je,e0/Je],se=[w0[1],-w0[0]],[we,_e]=me(bo,(ye[0]+te[0])/2,(ye[1]+te[1])/2),Me=we>-2&&we<32&&Math.abs(_e)<12?r:s.stucco,De=Vh(ye,te),Ie=yu(ye,te,Ft),Ge=Rh(ye,te),We=ju(ye,te);We?qu(s,{p:ye,d:w0,n:se,len:Je,H:Ft},We,h):De?h4(s,{p:ye,d:w0,n:se,len:Je,H:Ft},De==="loggia"):!Ie&&Ge!=="traced"&&Me.quad([te[0],-.02,te[1]],[ye[0],-.02,ye[1]],[ye[0],$e,ye[1]],[te[0],$e,te[1]],0,-.02);const Ue=(ye[0]+te[0])/2+se[0]*.5,wt=(ye[1]+te[1])/2+se[1]*.5;if(D3(Ue,wt))continue;let Nt="back";for(const ze of vs)Mn(ze,Ue,wt).d<ze.front+.6&&(Nt="lane");Ue>x0.x0&&Ue<x0.x1&&wt>x0.z0&&wt<x0.z1&&(Nt="pool");{const ze=wt>68?Di:qi,t0=ze[0]-Ue,u0=ze[1]-wt,g0=Math.hypot(t0,u0);Nt==="back"&&g0<30&&(t0*se[0]+u0*se[1])/g0>.55&&Je>2.5&&(Nt="pool")}const ge=ns(Ho[0],Ue,wt,.6)||ns(Ho[1],Ue,wt,.8)||ns(Ho[3],Ue,wt,.8);ge&&(Nt="back");const Ne=p3(Ue,wt)||Ie||Ge==="traced"?os([...Object.values(s).map(ze=>ze.idx),Q0,Na,h]):void 0,Le={p:ye,q:te,d:w0,n:se,len:Je,H:Ft,kind:Nt};let He=.2;{const ze=(ye[0]+te[0])/2,t0=(ye[1]+te[1])/2;for(;He<8&&B0(ze-se[0]*He,t0-se[1]*He,zt);)He+=.2}if(Nt==="back"&&!ge&&oe===Vt[0]&&Je>2.4){const ze=(ye[0]+te[0])/2+se[0]*1.6,t0=(ye[1]+te[1])/2+se[1]*1.6;let g0=ze>z1.x0-12&&ze<z1.x1+12&&t0>z1.z0-12&&t0<z1.z1+12&&!z2(d,ze,t0);for(const j0 of Ho)ns(j0,ze,t0,.6)&&(g0=!1);g0&&f4(s,Le,Xt(fn("b"+ye[0].toFixed(2)+","+ye[1].toFixed(2))))}if(w4(Le))P4(s,Le),i.push({p:ye,q:te,n:se,top:Math.min(Ft,3.2)});else if(Nt==="lane"||Nt==="pool"){const ze=Xt(fn(ye[0].toFixed(2)+","+ye[1].toFixed(2))),t0=We||xi(Le)?os([...Object.values(s).map(u0=>u0.idx),Q0,h]):void 0;G4(s,Le,ze,h),t0==null||t0(),xi(Le)&&(ms(s,qo(Le),Le.len/2,1.7,Zn,Zn+2.19),k4(s,Le)),ze()<.35&&Je>2&&i.push({p:ye,q:te,n:se,top:Math.min(Ft,3.2),hidden:!!We,shadeHost:Bi(Le)})}he||oe!==Vt[0]||(Ge||xi(Le)||Bi(Le)||y4(Le)||_c(Le)?Ui(s,Le):Lt||Nt==="lane"||Nt==="pool"?Je>.8&&g1(s,Le,He/2-.05):De==="loggia"?d4(s,Le):Je>.3&&Ui(s,Le)),Ne==null||Ne()}if(Lt&&Math.abs(Vo(zt))>28&&B0(ut,It,zt)){const oe=Xt(fn("ch"+ut.toFixed(1))),de=ut+(oe()-.5)*1.5,he=It+(oe()-.5)*1.5;B0(de,he,zt)&&p4(s,de,he,Ft-.1,1.7+oe()*.5)}try{const oe=re?Cr.slice(0,3).concat([...ne.slice(Jt),...ne.slice(0,Jt)].slice(ga.length)):ne;s.painted.horizontal(oe,Ft,!0,void 0,Vt.slice(1))}catch{}}const f=be,w=6.15,b=us;s.painted.horizontal(G0(f,0,b,-i0-.26,i0+.26),wn,!1),a0(s.stucco,f,0,b,-i0-.3,i0+.3,wn,w);const{risers:M,rampLength:S,rampAcross:k}=ro.level,z=(et,zt,ut,It)=>{const Ft=G0(f,et,zt,ut,It);for(let Lt=0;Lt<4;Lt++){const[Vt,ne]=Ft[Lt],[Jt,re]=Ft[(Lt+1)%4];s.terra.quad([Vt,0,ne],[Vt,Oe,ne],[Jt,Oe,re],[Jt,0,re])}s.terra.horizontal(Ft,0,!1)};z(M[2]+.04,b,-i0,k[0]),z(ro.level.rampLength,b,k[0],i0),z(eo.a0,eo.a1,-eo.hw,eo.hw);const g=Oe/M.length;for(let et=0;et<2;et++){const zt=M[et];a0(s.painted,f,zt,M[et+1],-i0,k[0],0,(et+1)*g-.03),a0(s.terra,f,zt+.04,M[et+1],-i0,k[0],(et+1)*g-.03,(et+1)*g),a0(s.painted,f,zt,zt+.04,-i0,k[0],(et+1)*g-.03,(et+1)*g+.004)}a0(s.painted,f,M[2],M[2]+.04,-i0,k[0],0,Oe+.004);{const et=k[0],zt=i0,ut=pt(f,0,et),It=pt(f,0,zt),Ft=pt(f,S,et),Lt=pt(f,S,zt);s.rubber.quad([ut[0],.005,ut[1]],[It[0],.005,It[1]],[Lt[0],Oe,Lt[1]],[Ft[0],Oe,Ft[1]]),s.painted.quad([ut[0],0,ut[1]],[Ft[0],0,Ft[1]],[Ft[0],Oe,Ft[1]],[ut[0],.005,ut[1]])}const x=new Set,P=[];P.push(ra(f,-.3,i0+.3,0,w,i0-.05,1.72,.3)),P.push(ra(f,b-.3,i0+.3,Oe-.01,w,1.15,Oe+1.42,.32));for(const[et,zt]of[[b-.36,b-.3],[b+.02,b+.08]])for(const ut of[-1,1]){const It=ut<0?-i0:1.15,Ft=ut<0?-1.15:i0;a0(s.painted,f,et,zt,It,Ft,Oe+1.37,Oe+1.45),s.painted.horizontal(G0(f,et,zt,It,Ft),Oe+1.37,!1)}for(const et of[-1,1])a0(s.painted,f,b-.36,b+.08,et*1.15-.04,et*1.15+.04,Oe+1.37,Oe+1.45);for(const et of[-1,1])a0(s.painted,f,-.36,-.28,et*(i0-.05),et*(i0+.3),1.67,1.75);const A=eo;a0(s.stucco,f,A.a0,A.a1+.3,-A.hw-.3,-A.hw,0,3.4);const E=(et,zt,ut,It,Ft,Lt,Vt)=>{const ne=Ft>0?Math.min(ut,A.a1-.205):ut;a0(et,f,zt,ne,A.hw-Ft,A.hw-It,Lt,Vt),Lt>0&&et.horizontal(G0(f,zt,ne,A.hw-Ft,A.hw-It),Lt,!1)},j=.165;E(s.stucco,A.a0,A.a1+.3,-.3,-j,0,3.4);let I=A.a0;for(const[et,zt,ut,It]of[[10.55,.38,2.48,.18],[11.78,.3,2.33,.13]]){const Ft=et-zt,Lt=et+zt;E(s.stucco,I,Ft,-j,0,0,3.4),E(s.terra,Ft,Lt,-j,0,0,Oe+.04);const Vt=new dn;Vt.moveTo(-zt,ut),Vt.quadraticCurveTo(0,ut+2*It,zt,ut),Vt.lineTo(zt,3.4),Vt.lineTo(-zt,3.4),Vt.closePath();const ne=new jn(Vt,{depth:j,bevelEnabled:!1,curveSegments:16}),[Jt,re]=pt(f,et,A.hw);ne.applyMatrix4(new H0().makeBasis(new at(f.ax,0,f.az),new at(0,1,0),new at(f.cx,0,f.cz)).setPosition(Jt,0,re)),P.push(ne);for(let oe=0;oe<8;oe++){const de=1.38+.084*oe;E(s.ceramic,et-.04,et+.04,-j,-j+.012,de,de+.081)}I=Lt}E(s.painted,11.4,12.16,0,.07,2.52,2.63),E(s.painted,11.36,12.17,0,.1,2.63,2.68),E(s.stucco,I,12.33,-j,0,0,3.4),E(s.stucco,12.71,A.a1+.3,-j,0,0,3.4),E(s.stucco,12.33,12.71,-j,0,0,.82),E(s.stucco,12.33,12.71,-j,0,2.46,3.4),E(s.timberDark,12.33,12.71,-j,-.12,.82,2.46),dc(s,E,12.52,.38,.85,2.43,.095,!0);const _=x1.opening/2+x1.pierWidth/2,G=.075,T=_-x1.pierWidth/2,R=(T+G)/2,q=Oe+2,W=q-Oe-.06,C=W/2,N=A.a1;for(const et of[-_,0,_]){const zt=et===0?G:x1.pierWidth/2;a0(s.painted,f,N-.13,N+.13,et-zt,et+zt,Oe,q),a0(s.painted,f,N-.17,N+.17,et-zt-.04,et+zt+.04,q-.055,q)}const V=(et,zt,ut,It,Ft,Lt,Vt=f)=>{const ne=Jt=>{const re=Math.abs(Jt),oe=re<It?re/It:1+(re-It)/(ut-It);return Ft+Lt*(.74-.26*Math.cos(oe*Math.PI))};for(const Jt of[!1,!0]){const re=new dn,oe=Jt?.36:.28;re.moveTo(-ut,Jt?ne(-ut)-.044:Ft);for(let ye=1;ye<=24;ye++){const te=ut*(ye/12-1);re.lineTo(te,Jt?ne(te)-.044:Ft)}for(let ye=24;ye>=0;ye--){const te=ut*(ye/12-1);re.lineTo(te,ne(te)-(Jt?0:.044))}re.closePath();const de=new jn(re,{depth:oe,bevelEnabled:!1}),[he,$e]=pt(Vt,et-oe/2,zt);de.applyMatrix4(new H0().makeBasis(new at(-Vt.cx,0,-Vt.cz),new at(0,1,0),new at(Vt.ax,0,Vt.az)).setPosition(he,0,$e)),P.push(de)}};V(N,0,A.hw,R,q,.16);for(const et of[-1,1]){const zt=et*R,ut=(T-G)/2,It=zt-.0425,Ft=zt+.0425,Lt=q+.014;a0(s.ironB,f,N-.151,N-.138,It,Ft,Lt,Lt+.08),s.ironB.horizontal(G0(f,N-.151,N-.138,It,Ft),Lt,!1);const Vt=(re,oe,de,he)=>a0(s.ironB,f,N-oe,N+oe,zt+re-oe,zt+re+oe,Oe+de,Oe+he);for(const re of[-1,1]){Vt(re*(ut-.02),.019,.05,W);const oe=re*(ut-.02)*.63;Vt(oe,.011,.05,C-.042),Vt(oe,.011,C+.042,W);const[de,he]=pt(f,N,zt+oe),$e=new mn(.045,.01,6,16);$e.rotateY(Math.atan2(-f.cz,f.cx)).translate(de,Oe+C,he),Q0.push($e),Vt(re*(ut-.02)*.31,.009,.05,W);for(const ye of[-1,1]){const te=[[0,0],[.074,.042],[.107,.121],[.081,.153],[.055,.13],[.07,.106],[.089,.12]].map(([qe,e0])=>{const[Je,w0]=pt(f,N,zt+re*qe);return new at(Je,Oe+C+ye*e0,w0)});Q0.push(new kn(new tn(te),14,.007,5,!1))}}Vt(0,.01,.05,W);const ne=zt+et*(ut-.02),Jt=zt-et*(ut-.055);a0(s.ironB,f,N-.041,N+.029,Jt-.05,Jt+.05,Oe+C-.15,Oe+C+.025);for(const re of[.17,W-.405]){a0(s.ironB,f,N-.031,N+.031,ne-.049,ne+.049,Oe+re,Oe+re+.045);const[oe,de]=pt(f,N-.028,ne);Q0.push(_s([[0,0],[.014,0],[.014,.081],[.017,.085],[0,.095]],oe,Oe+re-.02,de,10))}for(const re of[.05,W-.045])a0(s.ironB,f,N-.034,N+.034,zt-ut,zt+ut,Oe+re,Oe+re+.045)}const B=zo,F=Oe+2.25;for(const et of[-1,1]){const zt=(Ft,Lt,Vt,ne,Jt,re,oe)=>a0(Ft,f,Lt,Vt,et>0?ne:-Jt,et>0?Jt:-ne,re,oe);zt(s.stucco,B.a0,B.a1+.3,B.hw,B.hw+.3,0,F),zt(s.painted,B.a0,B.a1+.3,B.hw-.04,B.hw+.34,F,F+.07),zt(s.painted,B.a0+.3,B.a1-.3,B.path,B.path+.1,Oe,Oe+.16);const ut=pt(f,et>0?B.a0+.4:B.a1-.4,et*B.hw),It=pt(f,et>0?B.a1-.4:B.a0+.4,et*B.hw);i.push({p:ut,q:It,n:[-f.cx*et,-f.cz*et],top:F+.05});for(let Ft=B.a0+.6;Ft<B.a1-.4;Ft+=.6){const[Lt,Vt]=pt(f,Ft,et*(B.path+B.hw)/2+et*.05);p.push({x:Lt,z:Vt,nx:f.cx*et,nz:f.cz*et,width:B.hw-B.path-.12,lane:"garden",s:Ft})}}for(const et of[-1,1]){const zt=(Ft,Lt,Vt,ne,Jt,re,oe)=>a0(Ft,f,Lt,Vt,et>0?ne:-Jt,et>0?Jt:-ne,re,oe);zt(s.stucco,A.a0,A.a1+.3,A.hw,A.hw+.3,3.4,6.14),zt(s.painted,A.a0,A.a1+.32,A.hw-.025,A.hw+.32,6.14,6.22),zt(s.stucco,A.a1+.1,A.a1+.3,A.hw+.3,B.hw,0,6.14),zt(s.painted,A.a1+.08,A.a1+.32,A.hw+.32,B.hw,6.14,6.22),zt(s.stucco,B.a0,B.a1+.3,B.hw,B.hw+.3,F+.07,6.14),zt(s.painted,B.a0,B.a1+.3,B.hw-.025,B.hw+.32,6.14,6.22);const ut=A.a1-(et>0?.98:1.38),It=et>0?3.63:3.82;zt(s.timberDark,ut-.44,ut+.44,A.hw-.055,A.hw,It,5.25);for(let Ft=0;Ft<2;Ft++){const Lt=ut-.395+.405*Ft;zt(s.shutterG,Lt,Lt+.385,A.hw-.071,A.hw-.055,It+.04,5.21)}zt(s.terra,ut-.5,ut+.5,A.hw-.2,A.hw,It-.065,It),s.painted.horizontal(G0(f,ut-.5,ut+.5,et*A.hw,et*(A.hw-.2)),It-.065,!1);for(let Ft=-4;Ft<=4;Ft++)zt(s.ironB,ut+Ft*.11-.009,ut+Ft*.11+.009,A.hw-.168,A.hw-.15,It,It+.88);zt(s.ironB,ut-.46,ut+.46,A.hw-.18,A.hw-.14,It+.88,It+.915);for(const Ft of[ut-.46,ut+.44])zt(s.ironB,Ft,Ft+.02,A.hw-.14,A.hw,It+.88,It+.915)}{const ut=(It,Ft,Lt,Vt,ne,Jt)=>a0(It,f,27.85-Vt,27.85+Vt,-.52+Ft,-.52+Lt,ne,Jt);for(const It of[-1,1]){const Ft=It*.575;ut(s.painted,Math.min(.99*It,1.54*It),Math.max(.99*It,1.54*It),.14,0,2.56);for(let Lt=-3;Lt<=3;Lt++){const Vt=Ft+Lt*.135;ut(s.ironB,Vt-.013,Vt+.013,.017,.04,2.3)}for(const Lt of[.04,2.26])ut(s.ironB,Ft-.415,Ft+.415,.021,Lt,Lt+.04);if(It<0)for(let Lt=0;Lt<6;Lt++){const Vt=Ft-.405+Lt*.135;a0(s.timber,f,27.85+.028,27.85+.075,-.52+Vt,-.52+Vt+.133,0,2.3)}}ut(s.painted,-.16,.16,.14,0,2.3),ut(s.painted,-.99,.99,.14,2.3,2.56),V(27.85,-.52,1.27,.575,2.56,.16),a0(s.painted,f,27.85-1.56,27.85-1.43,-.52+.14,-.52+1.01,0,1.34),a0(s.stucco,f,27.85-1.56,27.85-.14,-.52+1.01,-.52+1.14,0,1.34)}const H=bn.find(et=>et.id==="6265201UF1366N_part2");if(H){const[et,zt]=[...H.ring].sort((ye,te)=>me(f,...ye)[0]-me(f,...te)[0]).slice(0,2).sort((ye,te)=>me(f,...ye)[1]-me(f,...te)[1]),ut=zt[0]-et[0],It=zt[1]-et[1],Ft=Math.hypot(ut,It),Lt=Ft/2,Vt=r0([(et[0]+zt[0])/2,(et[1]+zt[1])/2],[It,-ut]),ne=(ye,te,qe,e0,Je,w0,se)=>a0(ye,Vt,te,qe,e0,Je,w0,se),Jt=2.17,re=1.08,oe=4.22,de=5.7,he=6.06,$e=2.2;P.push(ra(Vt,0,Lt,0,oe,re,Jt,.32)),ne(s.stucco,.32,$e,-Lt,Lt,Jt+re,he),s.soffit.horizontal(G0(Vt,.32,$e,-re,re),Jt+re,!1),ne(s.painted,0,.32,-Lt,Lt,de,he),ne(s.painted,-.035,.32,-.083,.083,oe,de),ne(s.painted,-.055,0,-Lt,Lt,de,de+.07),ne(s.painted,-.052,0,-Lt,Lt,oe-.1,oe),ne(s.ironB,-.065,0,-.054,.054,3.55,3.92),ne(s.ironB,-.265,-.065,-.02,.02,3.83,3.87),ne(s.pane,-.342,-.158,-.092,.092,3.51,3.83),ne(s.ironB,-.38,-.12,-.13,.13,3.83,3.89),ne(s.ironB,-.35,-.15,-.1,.1,3.46,3.51);for(const ye of[-.092,.092])ne(s.ironB,-.353,-.329,ye-.012,ye+.012,3.51,3.83);for(const ye of[-1,1]){const te=(qe,e0,Je,w0,se,we,_e)=>ne(qe,e0,Je,ye>0?w0:-se,ye>0?se:-w0,we,_e);te(s.stucco,.32,$e,re,Lt,0,Jt+re),te(s.painted,0,.32,Lt-.16,Lt,oe,de),te(s.timberDark,.12,.32,.083,Lt-.16,oe,de);for(let qe=0;qe<3;qe++){const e0=(Lt-.3)/3,Je=.12+qe*e0;if(qe===2){te(s.timberDark,.065,.12,Je,Je+e0-.035,oe+.06,de-.065);for(let w0=0;w0<18;w0++){const se=oe+.092+.074*w0;te(s.timber,.043,.065,Je+.023,Je+e0-.058,se,se+.042)}}else te(s.glass,.1,.12,Je,Je+e0-.035,oe+.06,de-.065);qe<2&&te(s.timberDark,.085,.1,Je,Je+e0-.035,oe+.67,oe+.703)}}for(const ye of[-1,1]){const te=ye<0?-Lt+.16:.083,qe=ye<0?-.083:Lt-.16;ne(s.painted,-.075,.12,te,qe,oe,oe+.045),s.painted.horizontal(G0(Vt,-.075,0,te,qe),oe,!1)}for(let ye=0;ye<16;ye++){const[te,qe]=pt(Vt,-.589,(ye-7.5)*Ft/16),e0=new mn(.074,.012,5,9,Math.PI);e0.rotateY(Math.atan2(-Vt.cz,Vt.cx)).translate(te,he-.081,qe),Na.push(e0)}g1(s,{p:zt,d:[-Vt.cx,-Vt.cz],n:[-Vt.ax,-Vt.az],len:Ft,H:he},1.7)}a0(s.painted,f,B.a1-.032,B.a1+.232,-1.7,B.hw,F,F+.055),z(B.a0,B.a1+.3,-1.7,B.hw),a0(s.painted,f,B.a1,B.a1+.2,-1.7,B.hw,Oe,F),i.push({p:pt(f,A.a0+.2,A.hw),q:pt(f,A.a1-.2,A.hw),n:[-f.cx,-f.cz],top:3.4}),i.push({p:pt(f,A.a1-.2,-A.hw),q:pt(f,A.a0+.2,-A.hw),n:[f.cx,f.cz],top:3.4});const K=[],dt=[],vt=new Ke,Dt=new Ke,Tt=(et,zt,ut,It)=>{const[Ft,Lt]=pt(f,et,zt),Vt=new at(-Math.sign(zt)*f.cx,0,-Math.sign(zt)*f.cz),ne=new Gs().setFromUnitVectors(new at(0,1,0),Vt),Jt=_s([[.032,0],[.032,.004],[.026,.007],[.012,.01],[.011,.03]],0,0,0,16);K.push(Jt.applyQuaternion(ne).translate(Ft,Oe+ut,Lt)),K.push(new fa(It,14,10).translate(Ft+.045*Vt.x,Oe+ut,Lt+.045*Vt.z))};for(const{side:et,along:zt,width:ut,height:It,bays:Ft}of c1){const Lt=(he,$e,ye,te,qe,e0,Je)=>a0(he,f,$e,ye,et*i0-Math.max(et*te,et*qe),et*i0-Math.min(et*te,et*qe),Oe+e0,Oe+Je),Vt=zt-ut/2,ne=zt+ut/2,Jt=6.55,re=za/2,oe=Ft[0]-re,de=Ft[1]+re;for(const[he,$e]of[[0,oe],[Ft[0]+re,Vt-.1],[ne+.1,Ft[1]-re],[de,Jt-.44],[Jt+.44,b]])Lt(s.painted,he,$e,-H1-.06,0,-Oe,2.65);Lt(vt,oe,de,-.025,.016,-.04,As),Lt(s.painted,Vt-.1,ne+.1,-.3,0,It+.08,2.65),s.painted.horizontal(G0(f,Vt-.1,ne+.1,et*i0,et*(i0+.27)),Oe+It+.08,!1),Lt(s.terra,Vt-.1,ne+.1,-.26,-.025,0,As);for(const he of Ft){const $e=he-re,ye=he+re,te=H1,qe=As;Lt(s.terra,$e,ye,-te-.04,-.025,0,qe);const e0=new dn;e0.moveTo(-re,2.1),e0.quadraticCurveTo(0,2.32,re,2.1),e0.lineTo(re,2.65),e0.lineTo(-re,2.65),e0.closePath();const Je=new jn(e0,{depth:te+.05,bevelEnabled:!1,curveSegments:18}),[w0,se]=pt(f,he,et*i0+Math.min(et,0)*(te+.05));Je.applyMatrix4(new H0().makeBasis(new at(f.ax,0,f.az),new at(0,1,0),new at(f.cx,0,f.cz)).setPosition(w0,Oe,se));const we=new l0(Je,t.painted);we.castShadow=we.receiveShadow=!0,n.add(we);const _e=et>0&&he===Ft[1],Me=_e?s.timberDark:s.timber,De=(Ie,Ge,We,Ue,wt,Nt,ge)=>Lt(Ie,he+Ge,he+We,Ue-te,wt-te,qe+Nt,qe+ge);De(s.timberDark,-re,re,-.07,-.015,0,2.14),De(s.timberDark,-.415,.415,-.016,.008,.015,1.99);for(const Ie of[-1,1])De(s.timberDark,Ie*.438-.023,Ie*.438+.023,-.016,.036,0,2.045),De(Me,Ie*.373-.036,Ie*.373+.036,.007,.026,.02,1.98);for(const Ie of[.02,.82,1.9])De(Me,-.34,.34,.007,.026,Ie,Ie+.08);for(let Ie=0;Ie<6;Ie++){const Ge=-.33+Ie*.11,We=Me.seed;for(const[Ue,wt]of[[.1,.82],[.9,1.9]])_e&&(Me.seed=-(wt-Ue)),De(Me,Ge,Ge+.106,.008,.017,Ue,wt);Me.seed=We}De(s.glass,-.117,.117,.017,.02,1.23,1.49);for(const Ie of[-.11,0,.11]){const[Ge,We]=pt(f,he+Ie,et*(i0+te-.034));dt.push(new Lo(.011,.011,.36,10).translate(Ge,Oe+qe+1.36,We));for(const ge of[1.19,1.53]){const[Fe,Ne]=pt(f,he+Ie,et*(i0+te-.023));Q0.push(new fa(.017,10,6).translate(Fe,Oe+qe+ge,Ne))}const[Ue,wt]=pt(f,he,et*(i0+te-.051)),Nt=new Gs().setFromUnitVectors(new at(0,1,0),new at(f.ax,0,f.az));dt.push(new Lo(.01,.01,.36,10).applyQuaternion(Nt).translate(Ue,Oe+qe+1.36+Ie,wt))}if(Tt(he-.32,et*(i0+te-.025),qe+.86,.03),_e)Lt(s.terra,he-.307,he+.307,-.82,-.203,qe,qe+.004);else{Lt(s.painted,he-.37,he+.37,-.82,-.14,qe,qe+.004);const Ie=(Ge,We)=>{const Ue=et*(i0+We);Dt.horizontal(G0(f,Ge-.035,Ge+.035,Ue-.035,Ue+.035),Oe+qe+.006,!0,(wt,Nt)=>{const[ge,Fe]=me(f,wt,Nt);return[.5-et*(ge-Ge)/.07,.5+et*(Fe-Ue)/.07]})};for(let Ge=0;Ge<10;Ge++)Ie(he+(Ge-4.5)*.073,.18);for(const Ge of[-1,1])for(let We=1;We<=8;We++)Ie(he+Ge*.3285,.18+We*.073)}Lt(s.coir,he-.29,he+.29,-.81,-.22,qe+.004,qe+.019),Lt(s.painted,$e,$e+.022,-.46,-.38,1.16,1.25)}Lt(s.timberDark,Vt-.1,ne+.1,-.25,-.19,As,It+.08);for(const he of[Vt-.1,ne])Lt(s.timberDark,he,he+.1,-.19,-.135,As,It),Lt(s.timber,he+.016,he+.084,-.135,-.128,As,It);Lt(s.timberDark,Vt-.1,ne+.1,-.19,-.135,It,It+.08),Lt(s.timber,Vt-.084,ne+.084,-.135,-.128,It,It+.064);for(const he of[Vt,zt]){const $e=he+ut/2;Lt(s.timberDark,he+.004,$e-.004,-.19,-.16,As+.004,It);for(const[ye,te]of[[.12,.79],[.9,It-.1]]){const qe=(Je,w0)=>{const se=he+.06+Je,we=$e-.06-Je,_e=ye+Je,Me=te-Je,De=(Ge,We)=>{const[Ue,wt]=pt(f,Ge,et*(i0+w0));return[Ue,Oe+We,wt]},Ie=[De(se,_e),De(we,_e),De(we,Me),De(se,Me)];return et===1?Ie.reverse():Ie};let e0=qe(0,.16);for(const[Je,w0]of[[.011,.137],[.019,.137],[.028,.125],[.037,.125],[.052,.153]]){const se=qe(Je,w0);for(let we=0;we<4;++we){const _e=(we+1)%4;(Je===.028||Je===.037?s.timber:s.timberDark).quad(e0[we],e0[_e],se[_e],se[we])}e0=se}s.timber.quad(e0[0],e0[1],e0[2],e0[3],he,ye)}}for(const he of[-.042,.042])for(const $e of[.24,.85,1.81]){const[ye,te]=pt(f,zt+he,et*(i0+.154));K.push(_s([[0,0],[.011,.004],[.009,.01],[.009,.049],[.011,.055],[0,.059]],ye,Oe+$e-.03,te,10))}Tt(zt+et*(ut/2-.042),et*(i0+.16),.85,.021),Lt(s.painted,Jt-.44,Jt+.44,-.3,0,0,.97),Lt(s.painted,Jt-.44,Jt+.44,-.3,0,2.08,2.65),s.painted.horizontal(G0(f,Jt-.44,Jt+.44,et*i0,et*(i0+.17)),Oe+2.08,!1),Lt(s.terra,Jt-.46,Jt+.46,-.25,.065,.96,1),s.terra.horizontal(G0(f,Jt-.46,Jt+.46,et*i0,et*(i0-.065)),Oe+.96,!1),Lt(s.timberDark,Jt-.44,Jt+.44,-.25,-.17,1,2.08),Po(s,Lt,Jt-.44,Jt,1,2.08,-.16,s.timberDark),Po(s,Lt,Jt,Jt+.44,1,2.08,-.16,s.timberDark),Lt(s.ironB,5.6,5.88,.001,.004,.196,.426);for(const he of[5.575,5.876])Lt(s.painted,he,he+.029,0,.019,.17,.45);for(const he of[.17,.422])Lt(s.painted,5.604,5.876,0,.019,he,he+.028);for(let he=0;he<10;he++){const $e=.198+.0224*he;Lt(s.painted,5.604,5.876,.004,.014,$e,$e+.019)}}const Ct=new l0(Ks(dt),t.ironGreen);Ct.name="elena-door-grilles",Ct.castShadow=Ct.receiveShadow=!0,n.add(Ct);const jt=new l0(Ks(K),t.brass);jt.name="elena-brass-knobs",n.add(jt);const Ht=ro.signs[0],[fe,Et]=pt(f,Math.min(Ht.along,S-Ht.width/2-.05),i0);m.push({x:fe,z:Et,y:Oe+Ht.up,nx:-f.cx,nz:-f.cz,text:Ht.text.join(" "),w:Ht.width});const ae=ro.hatch;a0(s.painted,f,ae.along-ae.width/2,ae.along+ae.width/2,i0-.025,i0,ae.up-ae.height/2,ae.up+ae.height/2);const ve=new Ke;wi(s,f,ro.lantern.along,wn,ve);const[ee,Ut]=pt(f,ro.lantern.along,0),Pe=new l0(_s([[0,0],[.018,.006],[.03,.021],[.031,.038],[.016,.067],[.014,.082]],ee,wn-.386,Ut,16),t.ceramicWhite);Pe.name="elena-unlit-globe",n.add(Pe);{const et=pt(f,-.3,i0+.3),zt=pt(f,-.3,-i0-.3),ut=zt[0]-et[0],It=zt[1]-et[1],Ft=Math.hypot(ut,It),Lt=[ut/Ft,It/Ft];g1(s,{p:et,d:Lt,n:[Lt[1],-Lt[0]],len:Ft,H:w})}{const et=lo.gateway,zt=et.opening[1],ut=et.thickness/2,It=new dn;It.moveTo(-zt-.16,0),It.lineTo(-zt,0);const Ft=et.archCrown+.033;It.lineTo(-zt,Ft),It.lineTo(zt,Ft),It.lineTo(zt,0),It.lineTo(zt+.16,0),It.lineTo(zt+.16,et.top-.13),It.quadraticCurveTo(0,et.top+.13,-zt-.16,et.top-.13);const Lt=new jn(It,{depth:et.thickness,bevelEnabled:!1,curveSegments:24});Lt.rotateY(Math.atan2(Te.ax,Te.az));const[Vt,ne]=pt(Te,-ut,0);Lt.translate(Vt,0,ne),x.add(Lt),P.push(Lt);const Jt=(se,we,_e,Me)=>{const De=new dn,Ie=.145*(se/.98)**2,Ge=et.top-.005-Ie-_e;De.moveTo(-se,Ge),De.quadraticCurveTo(0,Ge+2*Ie,se,Ge),De.lineTo(se,Ge+Me),De.quadraticCurveTo(0,Ge+Me+2*Ie,-se,Ge+Me);const We=new jn(De,{depth:2*we,bevelEnabled:!1,curveSegments:24}),[Ue,wt]=pt(Te,-we,0);return We.rotateY(Math.atan2(Te.ax,Te.az)).translate(Ue,0,wt)},re=Ks([Jt(.98,.21,0,.085),Jt(.94,.178,.059,.063)]);x.add(re),P.push(re),a0(s.ironB,Te,-.141,.01,-zt,zt,et.archCrown,Ft+.002),s.ironB.horizontal(G0(Te,-.141,.01,-zt,zt),et.archCrown,!1);const oe=s.ironB.seed;for(const[se,we,_e,Me]of[[-3.2,-.73,.018,.68],[-6.68,-.86,.043,.62]]){const De=Me/2,Ie=De-_e;a0(s.ironB,Te,se-De,se+De,we-De,we+De,-.004,.002),s.ironB.seed=-3170,a0(s.ironB,Te,se-Ie,se+Ie,we-Ie,we+Ie,.002,.004),s.ironB.seed=oe;for(const Ge of[-1,1]){const We=se+Ge*(Ie-.045);a0(s.ironB,Te,We-.018,We+.018,we-.006,we+.006,.004,.005)}}a0(s.ironB,Te,-3.45,-3.19,-.39,-.15,-.004,.002),s.ironB.seed=-3171;for(const se of[-.39,-.164])a0(s.ironB,Te,-3.45,-3.19,se,se+.014,.002,.005);for(let se=0;se<9;se++){const we=-3.45+.03*se;a0(s.ironB,Te,we,we+.02,-.376,-.164,.002,.005)}s.ironB.seed=oe;{const se=zt+.146,we=ut+.005;a0(s.ceramic,Te,ut-.001,we,se-.11,se+.11,1.575,1.935);const _e=(Me,De,Ie)=>{const[Ge,We]=pt(Te,we+.002,se+.081),[Ue,wt]=pt(Te,we+.002,se+.081-De);s.glass.quad([Ge,Me,We],[Ue,Me,wt],[Ue,Me+Ie,wt],[Ge,Me+Ie,We])};_e(1.892,.157,.014);for(const[Me,De]of[[1.848,.164],[1.791,.151],[1.724,.166],[1.673,.154]])_e(Me,De,.009),_e(Me-.019,De*.81,.008);_e(1.611,.169,.009)}for(const se of et.points){const we=me(Te,se[0],se[1])[1],_e=Math.sign(we),Me=(He,ze,t0,u0,g0,j0,n0)=>a0(He,Te,ze,t0,Math.min(u0*_e,g0*_e),Math.max(u0*_e,g0*_e),j0,n0);Me(s.painted,-ut,ut,zt+.16,Math.abs(we),0,et.height),Me(s.painted,-ut-.025,ut+.025,zt+.14,Math.abs(we),1.99,2.06);for(const He of[-ut-.025,ut])s.painted.horizontal(G0(Te,He,He+.025,_e*(zt+.14),we),1.99,!1);const De=Eh(_e),Ie=pt(Te,De.a,De.c),Ge=r0(Ie,[De.da*Te.ax+De.dc*Te.cx,De.da*Te.az+De.dc*Te.cz]),We=(He,ze,t0,u0,g0)=>{a0(s.ironB,Ge,He,ze,-t0,t0,u0,g0),s.ironB.horizontal(G0(Ge,He,ze,-t0,t0),u0,!1)},Ue=.72/6,wt=1.085;We(0,.75,.014,.045,.076),We(0,.75,.014,2.094,2.125);for(const He of[.015,.735])We(He-.014,He+.014,.015,.073,2.097);for(const He of[wt-.335,wt+.335])We(.026,.724,.009,He-.006,He+.006);for(let He=1;He<=5;He++){const ze=.015+Ue*He;if(He===1||He===5){We(ze-.007,ze+.007,.0055,.074,wt-.041),We(ze-.007,ze+.007,.0055,wt+.041,2.096);const[t0,u0]=pt(Ge,ze,0);Q0.push(new mn(.041,.007,6,16).rotateY(-Math.atan2(Ge.az,Ge.ax)).translate(t0,wt,u0))}else We(ze-.006,ze+.006,.005,.074,2.096)}for(const He of[-1,1])for(const ze of[-1,1]){const t0=u0=>{const g0=u0.map(([j0,n0])=>{const[R0,_0]=pt(Ge,.375+He*j0,0);return new at(R0,wt+ze*n0,_0)});Q0.push(new kn(new tn(g0),20,.0045,5,!1))};t0([[0,.247],[.062,.155],[.114,.071],[.103,.024],[.055,.004],[.012,.034],[.03,.073],[.06,.063],[.05,.045]]),t0([[.032,.253],[.04,.242],[.025,.233],[.008,.249],[.016,.274],[.043,.301],[.03,.325],[.012,.314],[.021,.302]])}for(const He of[-1,1])We(.363,.387,.009,wt+He*.244-.017,wt+He*.244+.017);Me(s.ironB,-.14,-.101,zt-.026,zt+.002,0,et.archCrown+.003);for(const He of[.23,1.54])Me(s.ironB,-.22,-.112,zt-.037,zt+.04,He,He+.07),s.ironB.horizontal(G0(Te,-.22,-.112,_e*(zt-.037),_e*(zt+.04)),He,!1);const[Nt,ge]=pt(Te,.16,_e*1.01),[Fe,Ne]=pt(Te,.16,_e*2.38);if(i.push({p:[Nt,ge],q:[Fe,Ne],n:[-Te.ax,-Te.az],top:2.42,base:1.65}),_e<0){const He=lo.walls.find(T0=>T0.id==="elena-north-patio-east"),ze=He.doors[0],{from:t0,to:u0}=lo.lane,g0=r0([Te.ox,Te.oz],[u0[0]-t0[0],u0[1]-t0[1]]),j0=me(g0,ze.at[0],ze.at[1])[0],n0=.87,R0=n0+He.thickness,_0=8.75,V0=ze.width+.18,A0=j0-V0/2,I0=(T0,y0,q0,Ts,$o,Sn,h1)=>a0(T0,g0,y0,q0,-$o,-Ts,Sn,h1);I0(s.stucco,.12,_0,n0,R0,-.012,He.height),I0(s.painted,.12,_0,n0-.012,R0+.014,He.height,He.height+.045),s.painted.horizontal(G0(g0,.12,_0,-n0,.012-n0),He.height,!1),I0(e,.14,_0,.748,n0+.01,-.005,.003);for(const T0 of[j0-V0,j0]){const y0=T0-ze.width/2,q0=T0+ze.width/2;I0(s.timberDark,y0,q0,n0-.014,n0+.012,0,ze.height);for(let $o=0;$o<9;$o++){const Sn=y0+$o*ze.width/9;I0(s.timberDark,Sn+.002,Sn+ze.width/9-.002,n0-.023,n0-.014,.018,ze.height)}for(const $o of[y0,q0-.055])I0(s.timberDark,$o,$o+.055,n0-.036,n0-.023,.008,ze.height);for(const $o of[.015,.74,ze.height-.065])I0(s.timberDark,y0+.055,q0-.055,n0-.036,n0-.023,$o,$o+.058);const Ts=T0<A0?y0+.08:q0-.08;I0(s.ironB,Ts-.015,Ts+.015,n0-.068,n0-.022,.916,.95),I0(s.ironB,Ts-.028,Ts+.028,n0-.095,n0-.066,.905,.961)}for(const T0 of[A0-V0,A0,A0+V0])I0(s.painted,T0-.09,T0+.09,n0-.082,n0+.02,0,He.height+.065);I0(s.painted,A0-V0-.09,A0+V0+.09,n0-.079,n0+.03,ze.height,He.height+.065),s.painted.horizontal(G0(g0,A0-V0-.09,A0+V0+.09,-n0,.079-n0),ze.height,!1);const Bo=r0(pt(g0,A0,-.915),[g0.cx,g0.cz]);V(0,0,V0+.14,V0/2,He.height+.045,.25,Bo);const Io=A0+V0+.27;for(const[T0,y0,q0]of[[1.64,.105,.16],[1.38,.22,.113]])I0(s.ironB,Io-y0/2,Io+y0/2,n0-.014,n0+.003,T0-q0/2,T0+q0/2),I0(s.painted,Io-y0/2+.012,Io+y0/2-.012,n0-.018,n0-.014,T0-q0/2+.012,T0+q0/2-.012);I0(s.painted,Io-.034,Io+.034,n0-.025,n0+.002,1.035,1.145),I0(s.ironB,Io-.014,Io+.014,n0-.034,n0-.025,1.076,1.104);continue}const Le=1.36;Me(s.painted,.13,8.75,Le,Le+.18,0,2.78),Me(s.painted,.13,8.75,Le-.025,Le+.205,1.87,1.94);for(const He of[Le-.025,Le+.18])s.painted.horizontal(G0(Te,.13,8.75,He,He+.025),1.87,!1);{const g0=(y0,q0,Ts,$o,Sn,h1)=>y0.horizontal(G0(Te,q0,Ts,$o,Sn),h1,!1);Me(s.timberDark,2.55,4.17,Le-.03,Le,.62,2.02);const j0=Math.round((2.02-.65)/.049),n0=(2.02-.65)/j0;for(let y0=0;y0<j0;y0++){const q0=.635+y0*n0;Me(s.timber,2.55,4.17,Le-.045,Le-.03,q0,q0+n0-.009),g0(s.timber,2.55,4.17,Le-.045,Le-.03,q0)}const R0=2.55-.065,_0=4.17+.065;Me(s.painted,R0,_0,Le-.22,Le,.51,.6),Me(s.terra,2.55-.08,4.17+.08,Le-.24,Le,.6,.635),g0(s.painted,R0,_0,Le-.22,Le,.51),g0(s.terra,R0,_0,Le-.24,Le-.22,.6);for(const[y0,q0]of[[2.55-.08,R0],[_0,4.17+.08]])g0(s.terra,y0,q0,Le-.24,Le,.6);const V0=12,A0=.011,I0=s.ironG,Bo=2.02+.05;for(let y0=0;y0<=V0;y0++){const q0=2.55+1.62*y0/V0;Me(I0,q0-A0,q0+A0,Le-.212,Le-.19,.63,Bo)}const Io=[.7,1.46,2.04],T0=.028;for(const y0 of Io){Me(I0,2.55,4.17,Le-.22,Le-.185,y0,y0+T0),g0(I0,2.55,4.17,Le-.22,Le-.185,y0);for(const q0 of[2.55,4.17])Me(I0,q0-.01,q0+.01,Le-.185,Le,y0,y0+T0),g0(I0,q0-.01,q0+.01,Le-.185,Le,y0)}}for(const He of nc)Me(s.painted,He-.4,He+.4,.79,Le,0,.31),Me(s.coir,He-.36,He+.36,.84,Le-.05,.31,.32)}{const we=(Ie,Ge,We,Ue,wt,Nt,ge)=>a0(Ie,Te,-wt,-Ue,-3.182+Ge,-3.182+We,Nt,ge);we(s.painted,-.503,.503,.146,.204,0,2.035),we(s.ironB,-.405,.405,.201,.21,.025,1.967);const _e=s.timberDark.seed;s.timberDark.seed=15,we(s.timberDark,-.381,.381,.208,.231,.05,1.928);for(const Ie of[-1,1]){const Ge=Ie*.346;we(s.timberDark,Ge-.034,Ge+.034,.227,.249,.05,1.93);const We=Ie*.447;we(s.painted,We-.043,We+.043,.202,.276,0,2.012)}for(const[Ie,Ge]of[[.05,.149],[.699,.788],[1.826,1.93]])we(s.timberDark,-.313,.313,.228,.249,Ie,Ge);s.timberDark.seed=_e,we(s.terra,-.429,.429,.188,.359,.004,.041),we(s.ironB,-.344,-.309,.244,.257,.883,1.014);const[Me,De]=pt(Te,-.278,-3.182-.327);Q0.push(new fa(.031,10,8).translate(Me,.969,De));for(const[Ie,Ge,We,Ue]of[[.523,.309,2.006,.076],[.556,.342,2.081,.047]]){const wt=new dn;wt.moveTo(-Ie,We),wt.quadraticCurveTo(0,We+.154,Ie,We),wt.lineTo(Ie,We+Ue),wt.quadraticCurveTo(0,We+Ue+.154,-Ie,We+Ue),wt.closePath();const Nt=new jn(wt,{depth:Ge+.164,bevelEnabled:!1,curveSegments:18}),[ge,Fe]=pt(Te,-Ge,-3.182);Nt.rotateY(Math.atan2(Te.ax,Te.az)).translate(ge,0,Fe),x.add(Nt),P.push(Nt)}we(s.painted,-.452,.452,.152,.24,1.97,2.084)}const de=Vr.walls.find(se=>se.id==="elena-north-corner-patio-wall");for(let se=0;se<2;se++){const we=de.points[se],_e=de.points[se+1],Me=Math.hypot(_e[0]-we[0],_e[1]-we[1]),De=[(_e[0]-we[0])/Me,(_e[1]-we[1])/Me],Ie=[De[1],-De[0]],Ge={p:we,d:De,n:Ie,H:de.height},We=qo(Ge);We(s.stucco,se===1?.012:-.12,Me,-de.thickness,0,0,de.height),We(s.painted,-.14,Me+.14,-de.thickness-.03,.04,de.height,de.height+.065);const Ue=(wt,Nt=0)=>[we[0]+wt*De[0]+Nt*Ie[0],we[1]+wt*De[1]+Nt*Ie[1]];if(se)g4(s,Ge,n,t,h,Tr.lamp.out+de.thickness/2);else{const{centre:wt,y:Nt,tileW:ge,words:Fe,gap:Ne}=Tr.sign,[Le,He]=Ue(wt-.04);m.push({x:Le,z:He,y:Nt,nx:Ie[0],nz:Ie[1],text:Fe.join(" "),w:Fe.join("").length*ge+2*Ne});const ze=de.doors[0],t0=Math.hypot(ze.at[0]-we[0],ze.at[1]-we[1]);for(let u0=0;u0<10;u0++){const g0=t0+ze.width*(u0/10-.5);We(s.timberDark,g0,g0+ze.width/10-.003,0,.046,0,ze.height)}We(s.ironB,t0-.07,t0-.035,.04,.1,1.07,1.14)}for(const wt of Tr.climbers.filter(Nt=>Nt.segment===se))i.push({p:Ue(wt.from),q:Ue(wt.to),n:Ie,top:wt.base+wt.height-.17,base:wt.base,stemAt:se===0?.36:void 0})}const he=U0.doorWidth/2;a0(s.painted,u,-2.5/2,U0.wallWidth/2,-.09,.09,0,U0.wallHeight+U0.rise);const $e=s.painted.seed,ye=s.terra.seed;s.painted.seed=s.terra.seed=-1;for(const se of U0.steps){a0(s.painted,u,-se.width/2,se.width/2,se.front,se.back,0,se.top-.02),a0(s.painted,u,-se.width/2+.001,se.width/2-.001,se.front+.002,se.back-.001,se.top-.02,se.top-.003);for(let we=0;we<6;we++){const _e=se.width*(we/6-.5);a0(s.terra,u,_e,_e+se.width/6-.004,se.front,se.back-.004,se.top-.02,se.top)}}s.painted.seed=$e,s.terra.seed=ye;{const{height:se,ring:we}=U0.bed,[_e,Me]=U0.steps,[De,Ie]=me(u,we[0][0],we[0][1]),[Ge,We]=me(u,...pt(m0,0,.92)),Ue=Me.width/2,wt=_e.width/2+.14,Nt=-.18/2,ge=(ze,t0)=>pt(u,ze,t0),Fe=[ge(Ue,Nt),ge(Ue,Me.back),ge(Ue,_e.back),ge(wt-.003,_e.back),ge(wt-.003,We-.003),ge(Ge,We-.003),ge(Ge,Nt)],Ne=(ze,t0,u0)=>s.painted.quad([t0[0],u0,t0[1]],[ze[0],u0,ze[1]],[ze[0],se,ze[1]],[t0[0],se,t0[1]]);Ne(Fe[1],Fe[2],Me.top-.02);for(let ze=2;ze<Fe.length-1;ze++)Ne(Fe[ze],Fe[ze+1],ze===2?_e.top-.02:-.012);const Le=se-.06,He=[ge(wt+.035,Ie+.105),ge(wt+.035,_e.back+.035),ge(De+.014,_e.back+.035),ge(De+.014,Nt-.11),ge(Ge-.06,Nt-.11),ge(Ge-.06,Ie+.105)];s.painted.horizontal(Fe,se,!0,void 0,[He]);for(let ze=0;ze<He.length;ze++)Ne(He[ze],He[(ze+1)%He.length],Le);s.coir.horizontal(He,Le)}{const{ring:se,height:we}=U0.eastPlanter,[,,[_e],[,Me],[De]]=se.map(([ze,t0])=>me(u,ze,t0)),[Ie,Ge,We]=U0.steps,Ue=-Ge.width/2,wt=-.18/2,Nt=(ze,t0)=>pt(u,ze,t0),ge=De+.12,Fe=[Nt(Ue,wt),Nt(Ue,We.front),Nt(Ue,Ge.back-.004),Nt(Ue,Ie.back),Nt(-Ie.width/2,Ie.back),Nt(_e,Ie.back),Nt(_e,Me+.03),Nt(_e-.009,Me+.009),Nt(_e-.03,Me),Nt(ge,Me),Nt(ge,-1.119),Nt(De-.018,-1.119),Nt(De-.018,wt),Nt(-2.5/2,wt)],Ne=(ze,t0,u0)=>{for(let g0=0;g0<u0;g0++){const[j0,n0]=ze[g0],[R0,_0]=ze[(g0+1)%ze.length],V0=t0[g0]??-.012;V0>=we||s.painted.quad([j0,V0,n0],[R0,V0,_0],[R0,we,_0],[j0,we,n0])}};Ne(Fe,[We.top,Ge.top-.02,Ge.top,Ie.top-.02],Fe.length-1);const Le=[Nt(De+.1,Me+.12),Nt(_e,Me+.12),Nt(_e,wt-.09),Nt(De+.1,wt-.09)];s.painted.horizontal(Fe,we,!0,void 0,[Le]);const He=we-.065;Ne(Le,Le.map(()=>He),Le.length),s.coir.horizontal(Le,He)}{const se=U0.rise,we=se+U0.doorHeight,_e=he-.054,Me=_e-.077,De=s.timberDark,Ie=De.seed,Ge=(ze,t0,u0)=>{const[g0,j0]=pt(u,ze,t0);return[g0,u0,j0]},We=[[se+.009,se+.124],[se+.67,se+.819],[we-.168,we-.079]];a0(De,u,-he,he,-.098,-.086,se,we);for(const[ze,t0]of[[We[0][1],We[1][0]],[We[1][1],We[2][0]]]){const u0=t0-ze,g0=Oe+As+.1;De.seed=-u0;for(let j0=0;j0<4;j0++){const n0=Me*(j0*.5-1),R0=n0+Me*.5,_0=(A0,I0)=>[j0%2?.106-A0:A0,g0+(j0<2?I0:u0-I0)],V0=(A0,I0,Bo,Io,T0,y0)=>De.quadUV(Ge(A0,I0,ze),Ge(A0,I0,t0),Ge(Io,T0,t0),Ge(Io,T0,ze),_0(Bo,0),_0(Bo,u0),_0(y0,u0),_0(y0,0));V0(n0,-.098,0,n0+.005,-.108,.003),V0(n0+.005,-.108,.003,R0-.005,-.108,.103),V0(R0-.005,-.108,.103,R0,-.098,.106)}}De.seed=Ie;for(const ze of[-1,1]){const t0=(u0,g0,j0,n0)=>a0(De,u,ze>0?u0:-g0,ze>0?g0:-u0,j0,-.097,se,n0);t0(Me,_e,-.13,we-.079),t0(_e+.009,he,-.125,we-.046),t0(_e+.017,_e+.032,-.142,we-.061)}a0(De,u,-he,he,-.125,-.097,we-.046,we),a0(De,u,-_e-.032,_e+.032,-.142,-.097,we-.061,we-.046),De.horizontal(G0(u,-_e-.032,_e+.032,-.142,-.098),we-.061,!1);for(const[ze,t0]of We){const u0=(g0,j0,n0,R0)=>De.quadUV(Ge(-Me,j0,g0),Ge(-Me,R0,n0),Ge(Me,R0,n0),Ge(Me,j0,g0),[g0,0],[n0,0],[n0,2*Me],[g0,2*Me]);u0(ze,-.098,ze,-.124),u0(ze,-.124,ze+.007,-.13),u0(ze+.007,-.13,t0-.007,-.13),u0(t0-.007,-.13,t0,-.124),u0(t0,-.124,t0,-.098)}const Ue=-_e+.041,wt=se+.81;a0(s.ironB,u,Ue-.017,Ue+.017,-.141,-.128,wt-.126,wt+.058),a0(s.ironB,u,Ue-.009,Ue+.009,-.18,-.139,wt-.009,wt+.009),a0(s.ironB,u,Ue-.012,Ue+.079,-.184,-.17,wt-.009,wt+.009);const[Nt,ge]=pt(u,Ue+.049,-.129),Fe=new at(-u.cx,0,-u.cz),Ne=new Gs().setFromUnitVectors(new at(0,1,0),Fe),Le=_s([[.03,0],[.03,.007],[.014,.014],[.013,.03],[.027,.036],[.032,.053],[.025,.071],[0,.079]],0,0,0,16);Q0.push(Le.applyQuaternion(Ne).translate(Nt,wt-.091,ge));for(const ze of[-he-U0.frame.width,he])a0(s.painted,u,ze,ze+U0.frame.width,-.15,.1,0,2.36);a0(s.painted,u,-he,he,-.15,.1,we,2.36),s.painted.horizontal(G0(u,-he,he,-.15,-.125),we,!1);const He=(ze,t0,u0,g0,j0)=>{const n0=_0=>{const V0=ze*(_0/8-1),A0=.0275*(1+Math.cos(Math.PI*V0/ze)),I0=(Bo,Io)=>{const[T0,y0]=pt(u,V0,Bo);return[T0,Io+A0,y0]};return[I0(t0-.06,g0),I0(-t0,g0),I0(-t0,u0),I0(t0-.06,u0)]};let R0=n0(0);s.painted.quad(R0[0],R0[1],R0[2],R0[3]);for(let _0=1;_0<=16;_0++){const V0=n0(_0);for(let A0=j0?0:1;A0<4;A0++){const I0=(A0+1)%4;s.painted.quad(R0[A0],V0[A0],V0[I0],R0[I0])}R0=V0}s.painted.quad(R0[3],R0[2],R0[1],R0[0])};He(U0.frame.copingHalfWidth-.027,.177,2.3,2.346,!1),He(U0.frame.copingHalfWidth,.205,2.34,2.395,!0)}const te=Vr.walls.find(se=>se.id==="cervantes-north-garden-wall-west"),[qe,e0]=te.points,Je=r0(e0,[qe[0]-e0[0],qe[1]-e0[1]]),w0=Math.hypot(qe[0]-e0[0],qe[1]-e0[1]);a0(s.painted,Je,0,w0,-.11,.11,0,te.height+b0),a0(s.painted,Je,0,w0,-.14,.14,te.height+b0,te.height+b0+.065);for(const se of[.15,2.6,6.2,9.5,13.8,18.3,21.6,25.2,28.7])i.push({p:pt(Je,se,-.13),q:pt(Je,se+2.12,-.13),n:[-Je.cx,-Je.cz],top:2.75,base:1.25,copingTop:te.height+b0+.065});for(const se of[-.535,-.175])a0(s.ironB,m0,-1.015,-.665,se-.175,se+.175,0,.004),a0(e,m0,-1.004,-.676,se-.164,se+.164,.004,.006);Yo.forEach((se,we)=>{const _e=b0*(we+1)/Yo.length,[Me,De,Ie,Ge]=G0(m0,se,Yo[we+1]??Fo,.02,.78),We=(Ue,wt,Nt=0)=>s.painted.quad([Ue[0],Nt,Ue[1]],[wt[0],Nt,wt[1]],[wt[0],_e,wt[1]],[Ue[0],_e,Ue[1]],0,Nt);We(De,Me),We(Ge,Ie),We(Me,Ge,b0*we/Yo.length),we===Yo.length-1&&We(Ie,De),a0(e,m0,se-.016,se+.095,.01,.78,_e-.043,_e+.004)})}_u(s,t,n,m,i);const ie=po,Kt=6.05;a0(s.stucco,ie,Ps,ls,-N0-.3,-N0,0,Kt),a0(s.stucco,ie,Ps,ls,N0,N0+.3,0,Kt),a0(s.painted,ie,Ps,ls,-N0,N0,qs,qs+.25),a0(s.stucco,ie,Ps,ls,-N0-.3,N0+.3,Kt-.2,Kt),s.soffit.horizontal(G0(ie,Ps,ls,-N0,N0),qs,!1),P.push(ra(ie,Ps-.3,N0+.3,0,Kt,N0-.1,b0+1.48,.3)),P.push(ra(ie,ls-.3,N0+.3,0,Kt,1.1,b0+1.73,.3));{const[et,zt]=pt(ie,3.4,0);wi(s,ie,3.4,qs),a.push({x:et,y:qs-.39,z:zt}),h.push({x:et,y:qs-.39,z:zt,hanging:!0});const ut=pt(ie,Ps-.3,-N0-.3),It=pt(ie,Ps-.3,N0+.3),Ft=It[0]-ut[0],Lt=It[1]-ut[1],Vt=Math.hypot(Ft,Lt),ne=[Ft/Vt,Lt/Vt];g1(s,{p:ut,d:ne,n:[-ie.ax,-ie.az],len:Vt,H:Kt});const Jt=pt(ie,1.68,N0-.01);m.push({x:Jt[0],y:b0+1.74,z:Jt[1],nx:-ie.cx,nz:-ie.cz,text:"CALLE MIGUEL 1 19",w:1.04});for(const re of[-1,1]){const oe=(de,he,$e,ye,te,qe,e0)=>a0(de,ie,he,$e,re*N0-Math.max(re*ye,re*te),re*N0-Math.min(re*ye,re*te),b0+qe,b0+e0);oe(s.painted,Ps,7.1,0,.045,0,.14),oe(s.timberDark,2.24,3.96,0,.084,0,2.3),oe(s.painted,2.18,4.02,0,.26,0,.095),oe(s.terra,2.23,3.97,.08,.24,.095,.11);for(const de of[2.33,3.11]){oe(s.timber,de,de+.76,.084,.11,.11,2.22);for(const[he,$e]of[[.2,.86],[.97,2.13]])oe(s.timberDark,de+.08,de+.68,.11,.132,he,$e),oe(s.timber,de+.11,de+.65,.132,.145,he+.035,$e-.035)}for(const de of[3.02,3.16])oe(s.ironB,de,de+.034,.11,.19,.92,.98);oe(s.timberDark,5.13,5.91,0,.035,1,2.08);for(let de=0;de<18;de++)oe(s.timber,5.16,5.88,.035,.056,1.04+.055*de,1.08+.055*de);oe(s.terra,5.08,5.96,0,.13,.96,1)}}{const et=vs.find(de=>de.id==="miguel-inner"),zt=et.pts[et.pts.length-2],ut=et.pts[et.pts.length-1],It=r0(zt,[ut[0]-zt[0],ut[1]-zt[1]]),Ft=Math.hypot(ut[0]-zt[0],ut[1]-zt[1]);P.push(ra(It,Ft-.6,2.6,0,3.6,.85,b0+2,.35));for(const de of[-1,1]){const he=(te,qe,e0,Je,w0,se,we)=>a0(te,to,qe,e0,de>0?Je:-w0,de>0?w0:-Je,b0+se,b0+we);he(s.painted,-.36,is-.94,1.27,1.55,0,3.4),he(s.timberDark,1.08,2.58,1.2,1.275,0,2.25);for(const te of[1.14,1.85]){for(const[qe,e0]of[[.12,.84],[.95,2.15]])he(s.timber,te,te+.65,1.18,1.2,qe,e0);he(s.ironB,te+.53,te+.58,1.13,1.19,.89,.95)}he(s.painted,1.03,2.63,1.03,1.265,0,.08);const $e=pt(to,is-1,de*.54),ye=pt(to,is-1,de*1.7);i.push({p:$e,q:ye,n:[-to.ax,-to.az],top:3.28,base:2.48})}s.soffit.horizontal(G0(to,-.35,is,-1.27,1.27),qs,!1),a0(s.painted,to,-.35,is,-1.4,1.4,qs,qs+.24);for(const de of[2.55,7.35])wi(s,to,de,qs);for(const de of[-1,1]){const he=1.27*de,$e=Math.min(he,he-de*.05),ye=Math.max(he,he-de*.05);a0(s.timberDark,to,6.35,7.26,$e,ye,b0,b0+2.14);for(let te=0;te<3;te++)a0(s.timber,to,6.43,7.18,$e-.02,ye+.02,b0+.16+te*.63,b0+.71+te*.63)}P.push(ra(to,is-1.18,1.55,0,4,1.05,b0+1.68,.24));const Lt=pt(It,Ft-.6,2.6),Vt=pt(It,Ft-.6,-2.6),ne=Vt[0]-Lt[0],Jt=Vt[1]-Lt[1],re=Math.hypot(ne,Jt),oe=[ne/re,Jt/re];g1(s,{p:Lt,d:oe,n:[oe[1],-oe[0]],len:re,H:3.6})}const Ae=(et,zt)=>{const[ut,It]=me(m0,et,zt);return ut>-.95&&ut<4.3&&It<0},je=(et,zt)=>z2(d,et,zt),Xe=(et,zt)=>ns(Ho[1],et,zt,.35)||ns(Ho[2],et,zt,.35)||ns(Ho[3],et,zt,.35)||ns(Ho[0],et,zt,.1);for(const et of vs){let zt=0;for(let ut=0;ut+1<et.pts.length;ut++){const It=et.pts[ut],Ft=et.pts[ut+1],Lt=Math.hypot(Ft[0]-It[0],Ft[1]-It[1]),Vt=[(Ft[0]-It[0])/Lt,(Ft[1]-It[1])/Lt];for(const ne of[-1,1]){const Jt=[-Vt[1]*ne,Vt[0]*ne],re=.3;let oe=null,de=null;const he=ye=>{if(oe===null)return;const te=oe,qe=ye,e0=It[0]+Vt[0]*((te+qe)/2)+Jt[0]*(et.hw+.06),Je=It[1]+Vt[1]*((te+qe)/2)+Jt[1]*(et.hw+.06),w0=fl(e0,Je);if(et.id==="cervantes"&&ne>0&&(ut===2||ut===1&&te>Lt-1.3)){oe=null;return}if(et.id==="cervantes"&&ut===1&&ne<0&&Math.abs(qe-12.6)<.01&&te<11.28){const se=(Nt,ge,Fe)=>[It[0]+Vt[0]*Nt+Jt[0]*ge,Fe,It[1]+Vt[1]*Nt+Jt[1]*ge],we=[[te,.75,.87,w0+.2],[11.28,.75,.87,w0+.2],[12.01,.785,.92,.014],[12.29,.86,.95,.014],[12.34,.911,.946,.014]].map(([Nt,ge,Fe,Ne])=>[se(Nt,ge,0),se(Nt,Fe,0),se(Nt,ge,Ne),se(Nt,Fe,Ne)]),[_e,Me,De,Ie]=we[0];s.painted.quad(Me,_e,De,Ie);for(let Nt=1;Nt<we.length;Nt++){const[ge,Fe,Ne,Le]=we[Nt-1],[He,ze,t0,u0]=we[Nt];s.painted.quad(ge,He,t0,Ne),s.painted.quad(ze,Fe,Le,u0),s.painted.quad(Le,Ne,t0,u0)}const[Ge,We,Ue,wt]=we[we.length-1];s.painted.quad(Ge,We,wt,Ue),oe=null;return}if(et.id==="cervantes"&&ut===2){const se=(_e,Me,De)=>[It[0]+Vt[0]*_e+Jt[0]*Me,De,It[1]+Vt[1]*_e+Jt[1]*Me],we=[te,...te<Fo&&qe>Fo?[Fo]:[],qe];for(let _e=1;_e<we.length;_e++){const Me=we[_e-1],De=we[_e],Ie=.18+b0*Math.min(1,Me/Fo),Ge=.18+b0*Math.min(1,De/Fo),We=ne>0?.75:.87,Ue=1.62-We;s.painted.quad(se(Me,We,Ie),se(Me,Ue,Ie),se(De,Ue,Ge),se(De,We,Ge)),s.painted.quad(se(Me,We,0),se(Me,We,Ie),se(De,We,Ge),se(De,We,0)),s.painted.quad(se(De,Ue,0),se(De,Ue,Ge),se(Me,Ue,Ie),se(Me,Ue,0))}oe=null;return}s.painted.obox(e0,Je,Vt[0],Vt[1],qe-te,.12,0,w0+.2),oe=null},$e=ye=>{if(de===null)return;const te=de,qe=ye;if(qe-te>.5){const e0=et.front+.13,Je=It[0]+Vt[0]*((te+qe)/2)+Jt[0]*e0,w0=It[1]+Vt[1]*((te+qe)/2)+Jt[1]*e0,se=ut===2&&ne<0&&Math.abs(te-4.2)<.01&&qe===Lt,we=et.id==="cervantes"&&(se||Si(Je,w0))?os([s.stucco.idx,s.painted.idx]):void 0,_e=1.85;s.stucco.obox(Je,w0,Vt[0],Vt[1],qe-te,.26,-.02,_e),s.painted.obox(Je,w0,Vt[0],Vt[1],qe-te+.02,.32,_e,_e+.06),s.painted.obox(Je,w0,Vt[0],Vt[1],qe-te,.2,_e+.06,_e+.12),we==null||we();const Me=[It[0]+Vt[0]*te+Jt[0]*et.front,It[1]+Vt[1]*te+Jt[1]*et.front],De=[It[0]+Vt[0]*qe+Jt[0]*et.front,It[1]+Vt[1]*qe+Jt[1]*et.front];i.push({p:Me,q:De,n:[-Jt[0],-Jt[1]],top:_e+.1})}de=null};for(let ye=0;ye<Lt;ye+=re){const te=ye+re/2,qe=It[0]+Vt[0]*te+Jt[0]*(et.hw+.06),e0=It[1]+Vt[1]*te+Jt[1]*(et.hw+.06);let Je=!je(qe,e0)&&!Xe(qe,e0);for(const Ne of vs)Ne!==et&&Mn(Ne,qe,e0).d<Ne.hw+.1&&(Je=!1);for(const Ne of Ho)ns(Ne,qe,e0,.05)&&(Je=!1);qe>x0.x0&&qe<x0.x1&&e0>x0.z0&&e0<x0.z1&&(Je=!1);const w0=et.id==="pool-link"||et.id==="elena-north"&&te<lh+8.8,se=et.id==="cervantes"&&ne>0&&Math.abs(me(u,qe,e0)[0])<.72,we=et===dh||et===wa&&(zt+te>27.4||zt+te<(ne>0?18.6:10)),_e=et.id==="cervantes"&&ne<0&&Ae(qe,e0);(se||w0||we||_e)&&(Je=!1);const Me=et.id==="cervantes"&&Si(qe,e0);Je&&!Me&&oe===null&&(oe=ye),(!Je||Me)&&he(ye);const De=It[0]+Vt[0]*te+Jt[0]*(et.front+.15),Ie=It[1]+Vt[1]*te+Jt[1]*(et.front+.15);let Ge=!je(De,Ie)&&!Xe(De,Ie)&&!Ni(De,Ie,.3);for(const Ne of vs)Ne!==et&&Mn(Ne,De,Ie).d<Ne.front+.05&&(Ge=!1);Math.hypot(De+145.08,Ie-52.69)<3.3&&(Ge=!1),(we||_e||w0||et.id==="elena-north"&&ne>0&&te>33||et.id==="cervantes"&&ne>0&&zt+te>12.5)&&(Ge=!1),Ge&&de===null&&(de=ye),Ge||$e(ye);const We=(et.hw+.15+et.front)/2,Ue=It[0]+Vt[0]*te+Jt[0]*We,wt=It[1]+Vt[1]*te+Jt[1]*We,[Nt,ge]=me(m0,Ue,wt);!(Nt>-.8&&Nt<4.2&&ge<-.7&&ge>-3)&&Je&&!je(Ue,wt)&&!Ni(Ue,wt,.1)&&Math.round(te/re)%2===0&&p.push({x:Ue,z:wt,nx:Jt[0],nz:Jt[1],width:et.front-et.hw-.2,lane:et.id,s:zt+te})}he(Lt),$e(Lt)}zt+=Lt}}{const[et,zt]=$n.outline,ut=Vt=>et[0]+(Vt-et[1])*(zt[0]-et[0])/(zt[1]-et[1]),It=x0.z1,Ft=It+.2,Lt=[[x0.x0,It],[x0.x0,Ft],[ut(Ft),Ft],[ut(It),It]];s.painted.horizontal(Lt,.5),Lt.forEach(([Vt,ne],Jt)=>{const[re,oe]=Lt[(Jt+1)%Lt.length];s.painted.quad([Vt,0,ne],[re,0,oe],[re,.5,oe],[Vt,.5,ne])})}Gu(s),Of(s),Xf(n,t);const Qt=(et,zt,ut=!0,It="")=>{if(!et.vertexCount)return;const Ft=new l0(et.build(),zt);Ft.castShadow=ut,Ft.receiveShadow=!0,Ft.name=It,n.add(Ft)};Qt(vt,Be({key:"elena-sill",surface:`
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
}`}),!0,"elena-whitewash"),Qt(ve,Be({key:"elena-pendant-glass",transparent:!0,physical:!0,params:{transparent:!0,depthWrite:!1,side:jo},surface:`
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
}`}),!1,"elena-pendant-glass"),Qt(r,xh(),!0,"eva-whitewash"),a4(s),A4(s);const Ot=Wf(s);Ot.seed=3170;for(const[et,zt,ut]of[[.62,.46,.34],[1.1,.42,.32],[1.59,.45,.33],[2.11,.4,.31]]){const It=[[-.46,-.34],[-.21,-.5],[.39,-.46],[.5,.17],[.28,.47],[-.33,.5],[-.5,.17]];Ot.horizontal(It.map(([Ft,Lt])=>pt(Te,-et-Lt*ut,-3.182+Ft*zt)),.005)}Qt(Ot,Lf(),!0,"north-pool-north-patios"),Qt(bi(s,!0),Be({key:"np-awning-blue-stripes",params:{side:jo},surface:`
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
}`}),!0,"np-awning-blue-stripes"),Qt(bi(s),Be({key:"np-awning-grey",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #8e8e8a fabric.
  s.albedo = vec3(.270,.270,.254)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-grey"),Qt(bi(s,!1,!0),Be({key:"np-awning-white",params:{side:jo},surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn) {
  PS s = newPS();
  // Linear reflectance of the model's #efece2 fabric.
  s.albedo = vec3(.863,.839,.761)*(.92+.16*fbm2(uv*4.));
  s.rough = .85;
  return s;
}`}),!0,"np-awning-white"),Qt(s.stucco,t.stucco,!0,"stucco"),Qt(s.painted,t.painted,!0,"painted"),Qt(s.glass,t.glass,!1,"glass"),Qt(s.timber,t.timber,!0,"timber"),Qt(s.timberDark,t.timberDark,!0,"timberDark"),Qt(s.ironG,t.ironGreen,!0,"ironG"),Qt(s.ironB,t.ironBlack,!0,"ironB"),Qt(s.terra,t.terracotta,!0,"terra"),Qt(s.eaveClay,t.pot,!0,"eave-course"),Qt(s.roof,t.roof,!0,"roof"),Qt(s.soffit,t.painted,!1,"soffit"),Qt(s.lantern,t.lanternPane,!1,"lantern"),Qt(s.pane,t.lanternPane,!1,"lantern-panes");{const et=new fa(.032,12,8);for(const zt of a){const ut=new l0(et,t.bulb);ut.position.set(zt.x,zt.y,zt.z),ut.scale.set(1,1.35,1),n.add(ut)}}if(Q0.length){const et=new l0(Ks(Q0),t.ironBlack);et.castShadow=!0,et.receiveShadow=!0,et.name="lantern-iron",n.add(et)}if(Na.length){const et=new l0(Ks(Na),t.terracotta);et.castShadow=!0,et.receiveShadow=!0,et.name="tile-mouths",n.add(et)}Qt(e,t.junctionStone,!0,"elena-inserts"),Qt(Dt,i4(),!1,"elena-lion-border"),Qt(s.ceramic,t.ceramicBlue,!1,"ceramic"),Qt(s.awning,t.awning,!0,"awnings"),Qt(s.shutterG,t.timberGreen,!0,"shutters-green"),Qt(s.coir,t.coir,!1,"doormats"),Qt(s.hose,t.hose,!0,"hose"),Qt(s.rubber,t.rubber,!1,"rubber");for(const[et,zt]of P.entries()){const ut=new l0(zt,et<2||x.has(zt)?t.painted:t.stucco);ut.castShadow=!0,ut.receiveShadow=!0,n.add(ut)}return{group:n,masses:d,lanterns:h,climbers:i,beds:p,signs:m,bulbs:a}}function T4(){return{stucco:e2(),stuccoWarm:e2(new ue(1,.97,.92),"stuccoWarm"),painted:rf(),glass:ff(),timber:vr(new ue(.3,.15,.07),"timber"),timberDark:vr(new ue(.16,.085,.045),"timberDark"),timberBench:vr(new ue(.11,.07,.045),"timberBench"),ironGreen:Wi(new ue(.035,.085,.055),"ironGreen"),ironBlack:Wi(new ue(.018,.018,.02),"ironBlack"),terracotta:lf(),rubber:hf(),roof:df(),leaves:ei("leaves",.72),bracts:ei("bracts",.6),fronds:ei("fronds",.5),bark:oc(),palmBark:oc(new ue(.24,.19,.13),"palmbark"),pot:uf(),ceramicBlue:sc(null,new ue(.55,.62,.78),"ceramicBlue"),ceramicWhite:sc(null,new ue(.8,.8,.76),"ceramicWhite"),coping:mf(),steel:wf(),poolTile:bf(),awning:pf(),lantern:o2(7),lanternPane:yf(),bulb:o2(55),foliageCore:vf(),brass:gf(),lawnLime:Be({key:"elena-rim",surface:`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  float grain = vnoise(wp*185.);
  float mottling = fbm2(wp.xz*13.+wp.y*5.);
  s.albedo = vec3(.89,.87,.83)*(.95+.05*mottling+.03*grain);
  s.rough=.91;
  s.height=.00075*grain+.0011*mottling;
  return s;
}`}),junctionStone:Be({key:"elena-aggregate",surface:gh+`
PS pilotSurface(vec3 wp, vec2 uv, vec3 wn){
  PS s = newPS();
  // IMG_2286/2355/2540. Only the three H3 nosings have this worn
  // edge. The two flush lids and E1 aggregate are separate below.
  float footprint = max(length(dFdx(wp)),length(dFdy(wp)));
  vec2 offset = wp.xz - vec2(${m0.ox},${m0.oz});
  vec2 axis = vec2(${m0.ax},${m0.az});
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
}`}),lawn:Be({key:"elena-turf",uniforms:{uPoolPlan:{value:ih()}},surface:`
${ch}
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
}`}),cushion:Ea(new ue(.72,.68,.6),"cushion"),lounger:Ea(new ue(.75,.74,.72),"loungerframe"),lifeRing:Ea(new ue(.75,.12,.06),"lifering"),lifeRingWhite:Ea(new ue(.8,.8,.78),"liferingw"),soil:Ea(new ue(.12,.08,.05),"soil"),timberGreen:vr(new ue(.035,.11,.06),"timberGreen"),coir:Mf(),hose:Ea(new ue(.03,.22,.06),"hose"),soilMound:kf()}}const Oi=.104,F1=.287,Hh=.066;function j4(){return Be({key:"north-pool-coping",surface:`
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
}`})}function q4(t,o,e){const{water:n,id:r}=o,s=new Ke,a=new Ke,h=new Ke;h.horizontal(n,Y5);const i=n.map(([u,m],l)=>{const[c,d]=n[(l+n.length-1)%n.length],[v,f]=n[(l+1)%n.length],w=Math.hypot(f-d,v-c);return(b,M)=>[u+(f-d)*b/w,M,m-(v-c)*b/w]});let p=0;for(let u=0;u<n.length;u++){const m=(u+1)%n.length,l=i[u],c=i[m],d=p+Math.hypot(n[u][0]-n[m][0],n[u][1]-n[m][1]);a.quadUV(l(0,-.4),c(0,-.4),c(0,0),l(0,0),[p,-.4],[d,-.4],[d,0],[p,0]);const v=[[0,-.018],[-.032,-.012],[-.042,.006],[-.034,.023],[-.02,.03],[.06,.002],[.063,0]];for(let f=1;f<v.length;f++){const w=v[f-1],b=v[f];s.quadUV(l(...w),c(...w),c(...b),l(...b),[p,0],[d,0],[d,.03],[p,.03])}p=d}for(const[u,m,l]of[[a,e.poolTile,"mosaic"],[s,r==="north"?j4():e.coping,"coping"],[h,xf(o),"water"]]){const c=new l0(u.build(),m);c.name=r+"-"+l,c.receiveShadow=!0,c.castShadow=l==="coping",t.add(c)}}function D4(){const t=Be({key:"north-pool-steel",uniforms:{uCourtSkyGain:p0.uSkyGain,uCourtSun:p0.uSunIntensity},surface:`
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
#include <lights_fragment_end>`)},t}function W4(t,o,e=t.steel){const n=new Ao;n.name="pool-gardens";const r=[];for(const v of o)q4(n,v,t);const s=[],a=[],h=v=>v.id==="north"?a:s,i=(v,f,w=.022)=>{const b=new tn(f.map(S=>new at(...S))),M=new kn(b,f.length*7,w,10,!1);return v.push(M),M},p=(v,f,w)=>{if(v===a){const b=[[.07,0],[.07,.003],[.068,.006],[.066,.007],[.063,.013],[.056,.024],[.05,.027],[.032,.027],[.028,.028],[.018,.028]];v.push(new mc(b.map(([M,S])=>new L0(M,S)),24).translate(f,0,w));return}v.push(new Lo(.055,.07,.028,16).translate(f,.014,w))};function u(v,f,w,b){const[M,S]=b,k=w[0]-f[0],z=w[1]-f[1],g=Math.hypot(k,z);let x=[];for(const A of[-1,1]){const[E,j]=A<0?f:w,I=M+k*A/2,_=S+z*A/2;p(v,E,j);const G=i(v,[[E,0,j],[E,.59,j],[(E+I)/2,.79,(j+_)/2],[I,.56,_],[I,-.96,_]]);v===a&&A<0&&(x=G.parameters.path.getSpacedPoints(G.parameters.tubularSegments)),r.push({x:E,z:j,r:.09})}const P=v===a?[-.22,-.48,-.74]:[-.12,-.44,-.76];for(const A of P){let E=M,j=S;if(v===a){const I=x.findIndex(R=>R.y<=A),_=x[I-1],G=x[I],T=_.clone().lerp(G,(A-_.y)/(G.y-_.y));E=T.x+k/2,j=T.z+z/2}v.push(new ts(g,.028,.1).rotateY(-Math.atan2(z,k)).translate(E,A,j))}}for(const v of o)for(const f of v.ladders??[])u(h(v),...f);for(const v of o){const{steps:f}=v;if(!f)continue;const{start:[w,b],forward:[M,S]}=f;for(const k of[-.35,.35]){const z=(x,P)=>[w+x*M-k*S,P,b+x*S+k*M],g=z(-.35,0);p(h(v),g[0],g[2]),i(h(v),[g,z(-.35,.68),z(-.21,.86),z(.12,.8),z(.95,.39),z(1.11,.21),z(1.11,-.74)]),r.push({x:g[0],z:g[2],r:.08})}}for(const[v,f]of o.flatMap(w=>w.showers??[]))p(s,v,f),i(s,[[v,0,f],[v,1.8,f],[v-.03,1.99,f],[v-.19,2.13,f],[v-.33,2.13,f],[v-.36,2.09,f]],.024),s.push(new Lo(.031,.068,.046,20).translate(v-.36,2.07,f)),s.push(new Lo(.027,.03,.07,16).rotateZ(Math.PI/2).translate(v-.041,1.04,f)),r.push({x:v,z:f,r:.07});const m=[],l=[];for(const[v,f]of o.flatMap(w=>w.covers??[]))m.push(new Lo(.14,.14,.008,48).translate(v,.004,f)),l.push(new Lo(.012,.012,.003,12).translate(v+.08,.009,f));for(const[v,f]of o.flatMap(w=>w.drains??[])){const w=new Ke;w.box(v-.19,0,f-.19,v+.19,.006,f+.19),m.push(w.build()),l.push(new Lo(.15,.15,.006,48).translate(v,.009,f));for(const b of[.054,.079,.104,.129])s.push(new mn(b,.004,6,48).rotateX(Math.PI/2).translate(v,.013,f));for(let b=0;b<4;b++)s.push(new ts(.27,.005,.008).rotateY(b*Math.PI/4).translate(v,.014,f));s.push(new Lo(.042,.042,.01,24).translate(v,.015,f))}for(const[v,f]of[[m,t.coping],[l,t.ironBlack]]){if(!v.length)continue;const w=new l0(Ks(v),f);w.receiveShadow=!0,n.add(w)}const c=[],d=[];for(const v of o)for(const[f,w]of v.rings??[]){const{centre:b}=v,M=h(v),S=Math.atan2(b[0]-f,b[1]-w);p(M,f,w),M.push(new Lo(.025,.031,1.23,12).translate(f,.615,w));const k=z=>z.translate(0,0,Oi).rotateY(S).translate(f,.92,w);M.push(new ts(.042,.04,.21).rotateY(S).translate(f+.08*Math.sin(S),1.135,w+.08*Math.cos(S))),c.push(k(new mn(F1,.064,14,56)));for(let z=0;z<4;z++)d.push(k(new mn(F1,Hh,14,6,.32).rotateZ(z*Math.PI/2-.16))),d.push(k(new mn(.351,.006,6,16,Math.PI/2).rotateZ(z*Math.PI/2)));r.push({x:f,z:w,r:.13})}for(const[v,f]of[[s,t.steel],[a,e],[c,t.lifeRing],[d,t.lifeRingWhite]]){if(!v.length)continue;const w=new l0(Ks(v),f);w.castShadow=w.receiveShadow=!0,n.add(w)}return{group:n,obstacles:r}}const L4=(yn.rings??[]).map(([t,o])=>{const e=Math.atan2(yn.centre[0]-t,yn.centre[1]-o),n=Math.sin(e),r=Math.cos(e);return{x:t+Oi*n,z:o+Oi*r,ax:r,az:-n}});function A2(t,o){const e=Hh+.2;for(const n of L4){const r=t-n.x,s=o-n.z;if(Math.max(Math.abs(r),Math.abs(s))>=F1+e)continue;const a=xo(r*n.ax+s*n.az,-F1,F1),h=r-a*n.ax,i=s-a*n.az,p=Math.hypot(h,i);if(p>=e)continue;if(p===0)return[t,o];const u=(e+1e-6)/p-1;return[t+h*u,o+i*u]}}function R4(t){const o=D4(),{group:e,obstacles:n}=W4(t,[yn,Mc],o);C4({group:e,obstacles:n},t,o);const r=new Ke;r.box(-.535,0,-.435,.535,.046,.435),r.box(-.55,.046,-.45,.55,.51,.402),r.box(-.55,.046,.402,.55,.14,.45),r.box(-.55,.482,.402,.55,.51,.45);for(const u of[-.55,.48])r.box(u,.14,.402,u+.07,.482,.45);r.box(-.575,.51,-.475,.575,.555,.475),r.box(-.56,.555,-.46,.56,.57,.46);const s=Math.cos(.42),a=Math.sin(.42);for(let u=0;u<9;u++){const m=.159+.038*u,l=v=>[[-.007,-.021],[-.007,.021],[.007,.021],[.007,-.021]].map(([f,w])=>[v,m+s*f-a*w,.4275+a*f+s*w]),c=l(-.481),d=l(.481);for(let v=0;v<4;v++){const f=(v+1)%4;r.quad(c[v],d[v],d[f],c[f])}}const h=Be({key:"north-pump",uniforms:{uApronSun:p0.uSunIntensity},surface:`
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
    #include <lights_fragment_end>`)};const p=new l0(r.build(),h);return p.position.set(-171.28,0,19.6),p.rotation.y=Ce.degToRad(40.1),p.castShadow=p.receiveShadow=!0,e.add(p),n.push({x:-171.28,z:19.6,r:.72}),{group:e,obstacles:n}}function C4(t,o,e){const n=[],r=(d,v,f,w=0)=>new Lo(d,d,f-v,16).translate(0,(v+f)/2,w);n.push(new Lo(.075,.085,.018,16).translate(0,.009,0),r(.032,1.04,1.12),new Lo(.022,.016,.065,16).rotateX(Math.PI/2).translate(0,1.08,.0525),new kn(new tn([new at(0,.36,.02),new at(0,.36,.1),new at(0,.35,.118),new at(0,.31,.13)]),10,.012,10,!1));const s=new mn(.19,.024,16,28,Math.PI).rotateY(Math.PI/2).translate(0,2.02,.19),a=new mc([new L0(.05,1.9),new L0(.058,1.9),new L0(.048,1.94),new L0(.026,1.98),new L0(.024,1.98)],20).translate(0,0,.38),h=Ks([r(.024,.015,2.02),s,r(.024,1.97,2.02,.38),a]),i=r(.052,1.895,1.901,.38);for(const d of mo.showers.filter(v=>v.id.startsWith("np-shower-north-"))){const[v,f]=d.at,w=new Ao,b=Ce.degToRad(d.id==="np-shower-north-w"?-27:27),M=new l0(Ks([...n,h.clone().rotateY(b)]),e),S=new l0(i.clone().rotateY(b),o.ironBlack);for(const k of[M,S])k.castShadow=k.receiveShadow=!0,w.add(k);w.name=d.id,w.position.set(v,0,f),w.rotation.y=Ce.degToRad(d.turn),t.group.add(w),t.obstacles.push({x:v,z:f,r:.085})}const p=mo.hatches.find(d=>d.id==="np-east-deck-hatch"),[u,m]=p.size,l=Be({key:"north-hatch",params:{polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},surface:`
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
}`}),c=new l0(new $r(u,m).rotateX(-Math.PI/2),l);c.name=p.id,c.rotation.y=Ce.degToRad(p.turn),c.position.set(p.at[0],0,p.at[1]),c.receiveShadow=!0,t.group.add(c)}const F4=`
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
}`,N4=`
layout(location = 1) out highp vec4 gNormal;
uniform vec3 uSunColor; uniform float uGain;
varying float vLit; varying float vFade;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.1, length(c));
  if (vLit < 0.5 || a < 0.01) discard;
  gl_FragColor = vec4(uSunColor * uGain * a * vFade, 1.0);
  gNormal = vec4(0.0);
}`;function V4(t){const o=new Ao;o.name="motes";const e=[];for(const r of t){const s=new Float32Array(r.n*3),a=new Float32Array(r.n*4);for(let d=0;d<r.n;d++)a[d*4]=Math.random(),a[d*4+1]=Math.random(),a[d*4+2]=Math.random(),a[d*4+3]=Math.random();const h=new uo;h.setAttribute("position",new Ur(s,3)),h.setAttribute("aSeed",new Ur(a,4));const i=r.a1-r.a0,p=r.c1-r.c0,u=new tl({vertexShader:F4,fragmentShader:N4,uniforms:{uTime:p0.uTime,uSunColor:p0.uSunColor,tShadow:{value:null},uShadowMat:{value:new H0},uBoxMin:{value:new at(0,r.y0,0)},uBoxSize:{value:new at(i,r.y1-r.y0,p)},uPx:{value:800},uBias:{value:.001},uGain:{value:1.6}},blending:Hd,depthWrite:!1,transparent:!0}),m=new Yd(h,u);m.frustumCulled=!1;const[l,c]=pt(r.f,r.a0,r.c0);m.matrixAutoUpdate=!1,m.matrix.makeBasis(new at(r.f.ax,0,r.f.az),new at(0,1,0),new at(r.f.cx,0,r.f.cz)),m.matrix.setPosition(l,0,c),m.renderOrder=20,o.add(m),e.push(u)}return{group:o,bind:(r,s)=>{const a=r.shadow.map;for(const h of e)h.uniforms.tShadow.value=a?a.texture:null,h.uniforms.uShadowMat.value.copy(r.shadow.matrix),h.uniforms.uPx.value=s,h.uniforms.uBias.value=Math.abs(r.shadow.bias)*1.5+3e-4,h.visible=!!a}}}async function B4(t,o,e){const n=new Ao;n.name="world";const r=T4(),s=()=>new Promise(q=>setTimeout(q,0));o(.05,"Laying the terracotta");const a=cf(Af(_f)),h=new l0(Wp(Mh),a);h.receiveShadow=!0,h.name="ground",n.add(h);{const q=new uo,W=[[1,us,-i0,.12],[ro.level.rampLength,us,.12,i0],[us,eo.a1,-eo.hw,eo.hw],[zo.a0,zo.a1+.3,-1.7,zo.hw]],C=[],N=[];for(const[F,H,K,dt]of W){const vt=C.length/3;for(const[Dt,Tt]of[[F,K],[H,K],[H,dt],[F,dt]]){const[Ct,jt]=pt(be,Dt,Tt);C.push(Ct,Oe,jt)}N.push(vt,vt+2,vt+1,vt,vt+3,vt+2)}if(q.setAttribute("position",new P0(C,3)),q.setAttribute("normal",new P0(C.map((F,H)=>H%3===1?1:0),3)),q.setAttribute("uv",new P0(new Array(C.length/3*2).fill(0),2)),q.setIndex(N),q.computeVertexNormals(),q.getAttribute("normal").getY(0)<0){for(let F=0;F<N.length;F+=3)[N[F+1],N[F+2]]=[N[F+2],N[F+1]];q.setIndex(N),q.computeVertexNormals()}const B=new l0(q,a);B.receiveShadow=!0,n.add(B)}await s();const i=new Ke,p=(q,W,C,N,V,B,F=B)=>{const H=(K,dt,vt)=>{const[Dt,Tt]=pt(q,K,dt);return[Dt,vt,Tt]};i.quad(H(W,N,B),H(W,V,B),H(C,V,F),H(C,N,F))},u=-1.075;p(m0,0,Fo,u,.02,0,b0);const[m,l]=pt(m0,0,u),[c,d]=pt(m0,Fo,u),v=[-m0.cx,0,-m0.cz];i.tri(i.vertex([m,0,l],v,0,0),i.vertex([c,b0,d],v,Fo,b0),i.vertex([c,0,d],v,Fo,0)),Yo.forEach((q,W)=>p(m0,q,Yo[W+1]??Fo,.02,.78,b0*(W+1)/Yo.length)),n.add(Su(r,a)),n.add(Lp(r)),n.add(Dp(r,a)),n.add(Fp(r,e.foliageDensity)),n.add(Qp(r)),n.add(uu(r)),p(m0,Fo,$2,-1.12,1.12,b0);const f=(q,W=!1)=>{const C=F=>me(m0,...pt(po,F,q))[1],N=W?ls:(-1.12-C(0))/(C(1)-C(0)),[V,B]=pt(po,N,q);return[V,b0+(W?.001:0),B]};i.quad(f(-N0),f(N0),f(N0,!0),f(-N0,!0)),p(xs,0,z0.end,-.64,z0.across[0],0,.5),z0.risers.forEach((q,W)=>p(xs,q+la,z0.risers[W+1]??z0.end,z0.across[0],z0.across[1],.5*(W+1)/z0.risers.length)),n.add(Pu(r));const w=vs.find(q=>q.id==="miguel-inner");for(let q=1;q<w.pts.length;q++){const[W,C]=w.pts[q-1],[N,V]=w.pts[q],B=r0([W,C],[N-W,V-C]);p(B,-.07,Math.hypot(N-W,V-C)+.07,-1.15,1.15,b0+5e-4*q)}const b=(q,W)=>{const[C,N]=pt(to,-.35,q);if(W)return[C,b0+.002,N];const B=(-1.5-me(bo,C,N)[1])/(to.ax*bo.cx+to.az*bo.cz);return[C+to.ax*B,b0,N+to.az*B]};i.quad(b(-1.27,!0),b(1.27,!0),b(1.27,!1),b(-1.27,!1)),hh.draw(i);const M=new l0(i.build(),a);M.receiveShadow=!0,M.name="cervantes-upper-lane",n.add(M),o(.2,"Raising the walls");const S=E4(r);S.signs.push(...L3),n.add(S.group),n.add(Mu(r)),n.add(Sf(r,e.foliageDensity,!1)),await s(),o(.45,"Filling the pools");const k=R4(r);n.add(k.group);const z=Ou(r,S);n.add(z.group),await s();const g=[...k.obstacles,...z.obstacles],x=(q,W)=>{if(Vf(q,W))return!1;const C=R5(q,W);if(C!==void 0)return C;const[N,V]=me(be,q,W);if(N>=eo.a1-.34&&N<=zo.a1&&Math.abs(V)<zo.hw)return!1;const B=N>us-.55?1.15:i0;let F=N>=-1.38&&N<eo.a1-.34&&Math.abs(V)<B-.22;if(ji(N,V,.22)&&(F=!0),N>=0&&N<eo.a1&&Math.abs(V)<i0&&!F)return!1;for(const Et of vs){const ae=Mn(Et,q,W);ae.d<=Et.hw-.05&&ae.s>=Et.walk[0]&&ae.s<=Et.walk[1]&&(F=!0)}if(!F)for(const Et of Ho)ns(Et,q,W,-.22)&&(F=!0);!F&&q>x0.x0+.25&&q<x0.x1&&W>x0.z0+.25&&W<x0.z1-.25&&(F=!0),!F&&q>-137.65&&q<-119.7&&W>85.8&&W<99.3&&(F=tc(q,W)||q>-137.58+Math.max(0,W-89.43)*.45&&q<-121&&W>86.3&&W<98),Up(q,W)&&(F=!0);const[H,K]=me(tr,q,W);H>=-.56&&H<ca-.22&&Math.abs(K)<.31&&(F=!0);const[dt,vt]=me(xs,q,W);if(dt>=0&&dt<z0.end&&(vt<-.6||vt>z0.across[1])&&Math.abs(vt)<1.4||dt>2.4&&dt<3.7&&Math.abs(vt)>.61&&Math.abs(vt)<1.4||(F=I3(q,W)||A5(q,W)||Bl(q,W)||(j3(q,W)??F),u3(q,W)||!F&&!f3(q,W))||q<-181&&W>9&&W<25.3&&(B0(q,W,a2)||ws(q,W,a2)<.25)||W>89&&W<101&&q<-134&&q>-140&&(B0(q,W,Ci)||ws(q,W,Ci)<.22))return!1;const[Dt,Tt]=me(to,q,W);if(Dt>is-1.39&&Dt<is-.78&&Math.abs(Tt)>.8&&Math.abs(Tt)<1.8||Dt>-.78&&Dt<.1&&Math.abs(Tt)>.63&&Math.abs(Tt)<1.9)return!1;const[Ct,jt]=me(Te,q,W);if(Ff(Ct,jt)||Ct>-1&&Ct<.4&&Math.abs(jt)>.51&&Math.abs(jt)<3.9)return!1;const[Ht,fe]=me(po,q,W);if(Math.abs(Ht-ls+.15)<.36&&Math.abs(fe)>.9&&Math.abs(fe)<N0+.3||Ht>Ps-.48&&Ht<Ps+.15&&Math.abs(fe)>1.14&&Math.abs(fe)<1.94||U5(q,W,.38)||$5(q,W,.38)||A2(q,W))return!1;for(const Et of g)if(Math.hypot(q-Et.x,W-Et.z)<Et.r+.2)return!1;return!0};o(.6,"Training the bougainvillea");const P=s4(r,S,e.foliageDensity,(q,W,C)=>Ni(q,W,C),z.balls);n.add(P.group);const A=Gf(P.group,r,e.foliageDensity);for(const q of P.obstacles)g.push(q);await s();const E=[];for(const q of S.lanterns.filter(W=>W.hanging)){const W=new Xd(16761993,1.3,6.5,2);W.position.set(q.x,q.y-.9,q.z),W.castShadow=!1,n.add(W),E.push(W)}const j=[];{const[q,W]=pt(be,us/2,0);j.push([q,W,be.ax,be.az,us/2,i0,wn,2.4]);const[C,N]=pt(po,(ls+Ps)/2,0),[V,B]=pt(to,is/2,0);j.push([V,B,to.ax,to.az,is/2,1.27,qs,1.5]),j.push([C,N,po.ax,po.az,(ls-Ps)/2,N0,qs,2.2])}s1("covered passages",j.length,p0.uCoverA.value.length),j.forEach((q,W)=>{p0.uCoverA.value[W].set(q[0],q[1],q[2],q[3]),p0.uCoverB.value[W].set(q[4],q[5],q[6],q[7])});const I=j.map(q=>({cx:q[0],cz:q[1],ax:q[2],az:q[3],halfLen:q[4]+1.2,halfWidth:q[5]+.2,height:q[6]+.2,density:.2}));{const q=eo.a0,W=zo.a1,[C,N]=pt(be,(q+W)/2,0);I.push({cx:C,cz:N,ax:be.ax,az:be.az,halfLen:(W-q)/2,halfWidth:eo.hw+.2,height:3.6,density:.18})}s1("shaft air boxes",I.length,ao.air);const _=(q,W)=>{for(const C of j){const N=q-C[0],V=W-C[1],B=N*C[2]+V*C[3],F=-N*C[3]+V*C[2];if(Math.abs(B)<C[4]&&Math.abs(F)<C[5]+.1)return Math.min(1,(C[4]-Math.abs(B))/2)}return 0},G=(q,W)=>{for(const V of bh.mats){const B=q-V.x,F=W-V.z,H=Math.cos(V.angle),K=Math.sin(V.angle);if(Math.abs(H*B+K*F)<V.along&&Math.abs(-K*B+H*F)<V.across)return"pebble"}const[C,N]=me(be,q,W);if(ji(C,N)&&Math.abs(N)>i0)return"tile";if(C>0&&C<1.65&&N>.12&&N<i0)return"rubber";for(const V of Ho)if(ns(V,q,W)&&V.kind===2)return"glaze";if(Bl(q,W)&&Z2(q,W)[0]>=.15)return"tile";if(tc(q,W)||W>85&&q>-139)return"deck";for(const V of vs)if(Mn(V,q,W).d<V.hw&&V.kind===2)return"glaze";return"tile"},T=V4([{f:be,a0:.2,a1:us,c0:-i0+.05,c1:i0-.05,y0:Oe+.1,y1:wn-.1,n:1400},{f:be,a0:us,a1:zo.a1,c0:-1.7,c1:zo.hw,y0:Oe+.1,y1:3.3,n:1600}]);n.add(T.group),t.add(n),o(1,"Ready");const R=[...P.emitters,{x:Di[0],z:Di[1],kind:"pool"},{x:qi[0],z:qi[1],kind:"pool"}];return{group:n,sections:A,mats:r,arch:S,walkable:x,slide:A2,groundY:fl,surfaceAt:G,coverAt:_,airs:I,lights:E,emitters:R,motes:T}}const $4=2.1,I2=3.8,U4=.75;class O4{constructor(o){Se(this,"x",0);Se(this,"z",0);Se(this,"yaw",0);Se(this,"pitch",0);Se(this,"eye",1.62);Se(this,"y",0);Se(this,"vx",0);Se(this,"vz",0);Se(this,"phase",0);Se(this,"crouchT",0);Se(this,"yawVel",0);Se(this,"dip",0);Se(this,"lastGround",0);Se(this,"onStep",null);Se(this,"speed",0);this.env=o}teleport(o,e,n,r,s){this.x=o,this.z=e,this.yaw=n*Math.PI/180,this.pitch=r*Math.PI/180,this.vx=this.vz=0,this.lastGround=this.env.groundY(o,e),this.y=s!==void 0?s-this.eye:this.lastGround}update(o,e,n){var z,g,x;this.yaw+=e.lookDX,this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch-e.lookDY)),this.yawVel=this.yawVel*.85+e.lookDX/Math.max(o,.001)*.15;const r=e.crouch?1:0;this.crouchT+=(r-this.crouchT)*Math.min(1,o*8);const s=e.crouch?U4:e.run?I2:$4,a=Math.sin(this.yaw),h=-Math.cos(this.yaw),i=Math.cos(this.yaw),p=Math.sin(this.yaw);let u=a*e.move.y+i*e.move.x,m=h*e.move.y+p*e.move.x;const l=Math.hypot(u,m);l>1&&(u/=l,m/=l);const c=u*s,d=m*s,v=l>.01?7:9;this.vx+=(c-this.vx)*Math.min(1,o*v),this.vz+=(d-this.vz)*Math.min(1,o*v);const f=this.x,w=this.z,b=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*o/.08));for(let P=0;P<b;P++){const A=this.vx*o/b,E=this.vz*o/b,j=this.x+A,I=this.z+E;if(this.env.walkable(j,I)){this.x=j,this.z=I;continue}const _=(g=(z=this.env).slide)==null?void 0:g.call(z,j,I);_&&this.env.walkable(..._)?[this.x,this.z]=_:this.env.walkable(j,this.z)?(this.x=j,this.vz*=.5):this.env.walkable(this.x,I)?(this.z=I,this.vx*=.5):(this.vx*=.2,this.vz*=.2)}const M=Math.hypot(this.x-f,this.z-w);this.speed=o>0?M/o:0;const S=this.env.groundY(this.x,this.z);Math.abs(S-this.lastGround)>.05&&(this.dip=Math.min(.05,this.dip+.025)),this.lastGround=S,this.y+=(S-this.y)*Math.min(1,o*10),this.dip*=Math.exp(-o*7);const k=this.phase;this.phase+=M*(e.run?2.15:2.6),Math.floor(k/Math.PI)!==Math.floor(this.phase/Math.PI)&&this.speed>.3&&((x=this.onStep)==null||x.call(this,this.speed))}apply(o,e,n){const r=this.eye-(this.eye-1.05)*this.crouchT,s=e,a=Math.min(1,this.speed/I2),h=Math.abs(Math.sin(this.phase))*(.022+.03*a)*s*Math.min(1,this.speed/.6),i=Math.sin(this.phase)*.012*s*Math.min(1,this.speed/.6),p=Math.sin(n*1.6)*.004*s,u=Math.cos(this.yaw),m=Math.sin(this.yaw);o.position.set(this.x+u*i,this.y+r+h+p-this.dip*s,this.z+m*i),o.rotation.order="YXZ";const l=Ce.clamp(-this.yawVel*.012,-.05,.05)*s+Math.sin(this.phase*.5)*.004*s*a;o.rotation.set(this.pitch+Math.sin(n*.9)*.002*s,-this.yaw,l)}}function _2(t,o,e=!1){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);let h=0,i=0,p=0;for(let u=0;u<n;u++){const m=Math.random()*2-1;e?(h=.99765*h+m*.099,i=.963*i+m*.2965,p=.57*p+m*1.0526,a[u]=(h+i+p+m*.1848)*.18):a[u]=m}}return r}function H4(t,o,e){const n=t.sampleRate,r=t.createBuffer(1,Math.ceil(n*.19),n),s=r.getChannelData(0),a=o.getChannelData(0),h=Math.floor(e*n*.25),i=.96+.08*Math.random(),p=.038+.023*Math.random();function u(b,M,S){const k=Math.floor(b*n),z=[[S?125:175,.019,.085],[335,.011,.054],[820,.009,.046],[1540,.006,.034],[2780,.004,.022]];for(const[g,x,P]of z){const A=Math.random()*Math.PI*2,E=2*Math.PI*g*i/n,j=Math.exp(-1/(n*x)),I=2*j*Math.cos(E);let _=M*P*Math.sin(A-E)/j,G=M*P*Math.sin(A);const T=Math.min(s.length,k+8*x*n);for(let R=k;R<T;R++){s[R]+=G*Math.min(1,(R-k)/(.001*n));const q=I*G-j*j*_;_=G,G=q}}}u(0,1,!0),u(p,.48+.15*Math.random(),!1);let m=0;const l=1-Math.exp(-2*Math.PI*2300/n),c=Math.exp(-1/(n*.009)),d=Math.exp(-1/(n*.018)),v=Math.round((p-.012)*n);let f=.16,w=.092;for(let b=0;b<s.length;b++)m+=l*(a[h+b]-m),s[b]+=m*f*Math.min(1,b/(.0015*n)),f*=c,b>=v&&(s[b]+=m*w*(b-v)/(.018*n),w*=d);return r}function G2(t,o,e){const n=Math.floor(t.sampleRate*o),r=t.createBuffer(2,n,t.sampleRate);for(let s=0;s<2;s++){const a=r.getChannelData(s);for(let h=0;h<n;h++){const i=h/t.sampleRate;a[h]=(Math.random()*2-1)*Math.pow(1-i/o,3)*.5}for(const h of e){const i=Math.floor((h+s*.0031)*t.sampleRate);i<n&&(a[i]+=.6*(1-h/o))}}return r}class Y4{constructor(o){Se(this,"ctx",null);Se(this,"master");Se(this,"dry");Se(this,"wetIn");Se(this,"wetOut");Se(this,"passageSend");Se(this,"courtSend");Se(this,"noise");Se(this,"pink");Se(this,"tiles",[]);Se(this,"lastTile",0);Se(this,"cicadas",[]);Se(this,"pools");Se(this,"poolGain");Se(this,"poolPanner");Se(this,"outside");Se(this,"nextSong",0);Se(this,"nextVoice",0);Se(this,"birds");Se(this,"whistle");Se(this,"enabled",!0);this.pools=o.filter(e=>e.kind==="pool"),this.birds=o.filter(e=>e.kind==="cicada")}start(){if(!this.enabled)return;if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const e=new o;this.ctx=e,e.resume(),this.noise=_2(e,3),this.pink=_2(e,6,!0),this.tiles=Array.from({length:6},(h,i)=>H4(e,this.noise,i));const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=36;const r=e.createDynamicsCompressor();r.threshold.value=-18,r.ratio.value=3,this.master=e.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(.9,e.currentTime,.18),this.master.connect(n).connect(r).connect(e.destination),this.dry=e.createGain(),this.dry.connect(this.master),this.outside=e.createGain(),this.outside.connect(this.dry),this.wetIn=e.createGain(),this.wetOut=e.createGain(),this.wetOut.gain.value=.5,this.wetOut.connect(this.master);const s=e.createConvolver();s.buffer=G2(e,.75,[.009,.018,.027,.041,.055]);const a=e.createConvolver();a.buffer=G2(e,1.3,[.03,.07]),this.passageSend=e.createGain(),this.courtSend=e.createGain(),this.passageSend.gain.value=0,this.courtSend.gain.value=.25,this.wetIn.connect(this.passageSend).connect(s).connect(this.wetOut),this.wetIn.connect(this.courtSend).connect(a).connect(this.wetOut),e.listener.positionY.value=1.6,this.beds()}setEnabled(o){o&&!this.enabled&&this.ctx&&(this.nextSong=this.ctx.currentTime+.6),this.enabled=o,this.ctx&&this.master.gain.setTargetAtTime(o?.9:0,this.ctx.currentTime,.1)}loop(o,e=1){const n=this.ctx.createBufferSource();return n.buffer=o,n.loop=!0,n.playbackRate.value=e,n.loopStart=Math.random()*.5,n.start(0,Math.random()*o.duration),n}panner(o,e,n,r=3,s=1.2){const a=this.ctx.createPanner();return a.panningModel="HRTF",a.distanceModel="inverse",a.refDistance=r,a.rolloffFactor=s,a.positionX.value=o,a.positionY.value=e,a.positionZ.value=n,a}beds(){const o=this.ctx;{const e=this.loop(this.pink,1),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=1400,n.Q.value=.4;const r=o.createGain();r.gain.value=.016;const s=o.createOscillator();s.frequency.value=.07;const a=o.createGain();a.gain.value=.009,s.connect(a).connect(r.gain),s.start(),e.connect(n).connect(r).connect(this.outside)}for(const[e,n,r]of[[-214,8.3,.67],[-75,11.8,.84]]){const s=o.createBiquadFilter();s.type="lowpass",s.frequency.value=750,s.Q.value=-3;const a=o.createGain();a.gain.value=.037;const h=o.createOscillator();h.frequency.value=1/n;const i=o.createGain();i.gain.value=.022,h.connect(i).connect(a.gain);const p=o.createGain();p.gain.value=420,h.connect(p).connect(s.frequency),h.start(),this.loop(this.pink,r).connect(s).connect(a).connect(this.panner(e,0,250,85,.35)).connect(this.outside)}this.trees(this.birds);{const e=this.loop(this.noise,.5),n=o.createBiquadFilter();n.type="bandpass",n.frequency.value=600,n.Q.value=3,this.poolGain=o.createGain(),this.poolGain.gain.value=0;const r=o.createOscillator();r.frequency.value=.6;const s=o.createGain();s.gain.value=300,r.connect(s).connect(n.frequency),r.start(),this.poolPanner=this.panner(0,0,0,4.5,1.1),e.connect(n).connect(this.poolGain).connect(this.poolPanner).connect(this.dry)}this.whistle=o.createPeriodicWave([0,0,0,0],[0,1,.085,.025]),this.nextSong=o.currentTime+.65}trees(o){const e=this.ctx,n=[];for(const r of o)n.every(s=>Math.hypot(s.x-r.x,s.z-r.z)>12)&&n.push(r);for(const r of n.slice(0,7)){const s=this.loop(this.noise,1),a=e.createBiquadFilter();a.type="bandpass",a.frequency.value=4200+Math.random()*2500,a.Q.value=6;const h=e.createGain();h.gain.value=0;const i=e.createOscillator();i.type="square",i.frequency.value=55+Math.random()*60;const p=e.createGain();p.gain.value=.5,i.connect(p).connect(h.gain),i.start();const u=e.createGain();u.gain.value=0;const m=this.panner(r.x,3.5,r.z,2.5,1.4);s.connect(a).connect(h).connect(u).connect(m),m.connect(this.dry),m.connect(this.wetIn),this.cicadas.push({g:u,p:m,x:r.x,z:r.z})}}add(o){const e=o.filter(n=>n.kind==="cicada");this.birds.push(...e),this.pools.push(...o.filter(n=>n.kind==="pool")),this.ctx&&this.trees(e)}song(o,e){const n=this.ctx,r=this.nextVoice;this.nextVoice=1-r;const s=this.birds.filter(m=>{const l=Math.hypot(o-m.x,e-m.z);return l>5&&l<17}),a=s[Math.floor(Math.random()*s.length)]??this.birds[0];if(!a){this.nextSong=1/0;return}const h=this.panner(a.x,4.4,a.z,8,.65);h.connect(this.outside);const i=.91+Math.random()*.18;let p=n.currentTime+.04;const u=(m,l,c,d,v)=>{const f=n.createOscillator();f.setPeriodicWave(this.whistle);const w=m*(.9+Math.random()*.2);f.frequency.setValueAtTime(l*i,p),f.frequency.exponentialRampToValueAtTime(c*i,p+w*.32),f.frequency.exponentialRampToValueAtTime(d*i,p+w*.86),f.frequency.exponentialRampToValueAtTime(d*i*.92,p+w);const b=n.createGain();b.gain.setValueAtTime(0,p);const M=v*(2+Math.random()*.5);b.gain.linearRampToValueAtTime(M,p+.012),b.gain.exponentialRampToValueAtTime(M*.65,p+w*.62),b.gain.linearRampToValueAtTime(0,p+w),f.connect(b).connect(h),f.start(p),f.stop(p+w),p+=w+.008+Math.random()*.014};if(!r)u(.19,1740,2310,2100,.021),u(.1,2040,1790,1590,.016),p+=.08+Math.random()*.12,u(.13,1470,1690,2590,.019),Math.random()<.7&&u(.15,2610,2490,1780,.014);else{u(.095,2980,3550,2460,.012),p+=.1;const m=3+Math.floor(Math.random()*4);for(let l=0;l<m;l++){const c=3420-l*95;u(.062,c,c*1.15,c*.75,.012-l*.001)}}this.nextSong=p+2.2+Math.random()*4.8}step(o,e,n){if(!this.ctx||!this.enabled)return;const r=this.ctx,s=r.currentTime,a=r.createBufferSource(),h=r.createGain(),i=(n?.4:1)*(.5+Math.min(.5,e/5))*(.94+Math.random()*.12);if(o==="tile"){const l=1+Math.floor(Math.random()*(this.tiles.length-1));this.lastTile=(this.lastTile+l)%this.tiles.length,a.buffer=this.tiles[this.lastTile],a.playbackRate.value=.97+Math.random()*.06,h.gain.value=.54*i,a.connect(h).connect(this.dry),h.connect(this.wetIn),a.start(s);return}a.buffer=this.noise;const p=r.createBiquadFilter(),u=r.createBiquadFilter();let m=.06;switch(o){case"glaze":p.type="bandpass",p.frequency.value=3200,p.Q.value=1.5,m=.09;break;case"pebble":p.type="bandpass",p.frequency.value=2200,p.Q.value=.6,m=.12;break;case"rubber":p.type="lowpass",p.frequency.value=320,p.Q.value=.7,m=.08;break;case"deck":p.type="bandpass",p.frequency.value=1500,p.Q.value=1,m=.05;break;default:p.type="bandpass",p.frequency.value=2400,p.Q.value=1.1,m=.06}if(u.type="peaking",u.frequency.value=350,u.gain.value=8,h.gain.setValueAtTime(0,s),h.gain.linearRampToValueAtTime(.32*i,s+.004),h.gain.exponentialRampToValueAtTime(.001,s+m),a.playbackRate.value=.94+Math.random()*.12,a.connect(p).connect(u).connect(h),h.connect(this.dry),h.connect(this.wetIn),a.start(s,Math.random()*2,m+.02),o==="pebble")for(let l=1;l<3;l++){const c=r.createBufferSource();c.buffer=this.noise;const d=r.createGain();d.gain.setValueAtTime(0,s+l*.025),d.gain.linearRampToValueAtTime(.12*i,s+l*.025+.003),d.gain.exponentialRampToValueAtTime(.001,s+l*.025+.04),c.connect(p),c.connect(d).connect(this.dry),c.start(s+l*.025,Math.random()*2,.05)}}update(o,e,n,r,s,a){if(!this.ctx)return;const h=this.ctx,i=h.listener,p=h.currentTime;i.positionX&&(i.positionX.setTargetAtTime(o,p,.05),i.positionY.setTargetAtTime(e,p,.05),i.positionZ.setTargetAtTime(n,p,.05),i.forwardX.setTargetAtTime(Math.sin(r),p,.05),i.forwardY.value=0,i.forwardZ.setTargetAtTime(-Math.cos(r),p,.05),i.upX.value=0,i.upY.value=1,i.upZ.value=0),this.passageSend.gain.setTargetAtTime(.9*s,p,.3),this.courtSend.gain.setTargetAtTime(.25*(1-s),p,.3),this.cicadas.forEach((l,c)=>{const d=Math.max(0,Math.sin(a*(.09+c*.013)+c*2.1));l.g.gain.setTargetAtTime(.019*d*d*(1-.6*s),p,.5)});let u=1/0,m;for(const l of this.pools){const c=Math.hypot(o-l.x,n-l.z);c<u&&(u=c,m=l)}m&&(this.poolPanner.positionX.value=m.x,this.poolPanner.positionZ.value=m.z),this.poolGain.gain.setTargetAtTime(.08*Math.max(0,1-u/14),p,.4),this.outside.gain.setTargetAtTime(1-s*.59,p,.32),this.enabled&&p>=this.nextSong&&this.song(o,n)}}const Yh=r0([-100.46,74.56],[45.08,-26.42]),Tn=(t,o)=>pt(Yh,t,o),b6=(t,o)=>me(Yh,t,o),X4={x0:-125,x1:-46,z0:38,z1:154};function La(t,o,e,n,r,s,a){const[h,i]=Tn(n,r);return{id:t,label:o,photo:"IMG_"+e,x:h,z:i,yaw:s,pitch:a,fov:62,note:"Provisional · separate from pool, Jorge and Picasso"}}const Xh=[La("E2","Eva · east lawn",2336,-11.96,0,59.6,-11),La("E2A","Eva · pool gate",2504,.045,0,239.6,-12),La("E2B","Eva · bench",2727,38.4,0,235,-20),La("E2C","Teodoro · inland",2493,0,40,329.6,-15),La("E2D","Eva · paving",2732,18.8,0,218,-45),La("E2E","Teodoro · gardens",2235,0,78,329.6,-12)],[Ir,E2]=q2.find(t=>t.id==="jorge").points,Z4=r0([Ir[0],Ir[1]],[E2[0]-Ir[0],E2[1]-Ir[1]]),_1=(t,o)=>pt(Z4,t,o),K4={x0:-140,x1:-15,z0:100,z1:198};function Ra(t,o,e,n,r,s,a,h){const[i,p]=_1(n,r);return{id:t,label:o,photo:"IMG_"+e,x:i,z:p,yaw:s,pitch:a,fov:62,note:h}}const Zh=[Ra("J2","Jorge · bench",2182,117,0,240,-12,"Private thresholds opposite the bench"),Ra("J2A","Jorge · west",2697,1,0,60,-8,"Flagstones and gateway"),Ra("J2B","Teodoro · turn",2234,97,0,254,-19,"Drain and octagon branch"),Ra("J2C","Guillermo · inland",2773,136.16,1.6,330,-14,"Squares into octagons"),Ra("J2D","Guillermo · seaward",2823,136.16,-6,150,-16,"Return to the junction, truncated south of Jorge"),Ra("J2E","Jorge · planter",2230,111,0,39,-32,"Reverse diagnostic of the first brick sill")],J4=[{id:"L3",label:"South pool · Dalí ramp",photo:"IMG_2294",x:-120.92,z:216.71,yaw:58,pitch:-5},{id:"L3C",label:"Open court",photo:"IMG_2980",x:-107.1,z:208,yaw:58,pitch:-9},{id:"L3R",label:"Return to Dalí",photo:"IMG_2978",x:-94.2,z:200,yaw:238,pitch:-7},{id:"L3D",label:"Clover deck",photo:"IMG_3033",x:-91,z:197,yaw:17,pitch:-9},{id:"L3P",label:"Palm and sea",photo:"IMG_2188",x:-91,z:173,yaw:175,pitch:-6},{id:"L3S",label:"Lawn from Paseo",photo:"IMG_2349",x:-75.69,z:202.94,yaw:316,pitch:-3},{id:"L3W",label:"West row from the lawn",photo:"IMG_2645",x:-77.05,z:200.78,yaw:270.4,pitch:-6.6,y:1.68},{id:"L3E",label:"East row and turret",photo:"IMG_3034",x:-77.9,z:205.43,yaw:10.9,pitch:-3,y:1.68},{id:"L3H",label:"West row from the paseo",photo:"IMG_3033",x:-77.9,z:205.43,yaw:299.5,pitch:-5,y:1.68},{id:"L3G",label:"East row from the arcade gate",photo:"IMG_2642",x:-96.4,z:201.3,yaw:63.8,pitch:-16.5,y:1.95},{id:"L3N",label:"North row",photo:"IMG_2349",x:-80.33,z:205.72,yaw:329.8,pitch:-4.3,y:1}].map(t=>({...t,fov:62,ev:.7,time:"midday",note:"Provisional south garden sightline"})),Q4=[{id:"B3",label:"Barraka · approach",photo:"IMG_2616",x:30.45,z:99.8,yaw:132,pitch:-13,fov:62,ev:.85,note:"Estimated paving join to the green aisle"},{id:"B3A",label:"Barraka · planter",photo:"IMG_2346",x:32.3,z:102.56,yaw:92,pitch:-14,fov:62,ev:.85,note:"Two planted tiers with the cooking boat beyond"},{id:"B3B",label:"Beach · return",photo:"IMG_2615",x:45,z:117.25,yaw:315,pitch:-9,fov:62,ev:.85,note:"Reverse diagnostic from the sand beside the restaurant"},{id:"B3C",label:"Beach · sea",photo:"IMG_2347",x:41.7,z:113.51,yaw:139,pitch:-20,fov:62,ev:.85,note:"Estimated timber end and sea sightline"},{id:"B3D",label:"Barraka · frontage",photo:"IMG_2604",x:11,z:117.39,yaw:59,pitch:-5,fov:62,ev:.85,note:"Paseo, verge and awnings"}],t6={x0:-130,x1:49,z0:90,z1:245},Kh=[{id:"P2",label:"Dalí · inside",photo:"IMG_2297",x:-120.7,z:230,yaw:229,pitch:-6,fov:62,note:"Closed pedestrian gate and mesh return"},{id:"P2A",label:"Dalí · apron",photo:"IMG_2297",x:-125.6,z:234.7,yaw:42,pitch:-10,fov:65,note:"Reverse of the parking view, outside the gate"},{id:"P2B",label:"Paseo · east",photo:"IMG_2350",x:-110.38,z:231.98,yaw:48,pitch:-7,fov:60,note:"Sandstone wall and timber edge toward Guillermo"},{id:"P2C",label:"Paseo · west",photo:"IMG_2352",x:-84.83,z:213.65,yaw:231,pitch:-8,fov:62,note:"Return to the Dalí apron"},{id:"P2D",label:"Guillermo · paseo",photo:"IMG_2766",x:-1.6,z:132.5,yaw:255,pitch:-8,fov:68,note:"Private gate and flush crossing"},{id:"P2E",label:"Guillermo · lawn",photo:"IMG_2602",x:-7.3,z:131.3,yaw:133,pitch:-4,fov:62,note:"Reverse view from inside the closed gate"},{id:"P2F",label:"Picasso · mouth",photo:"IMG_2613",x:28.7,z:97.4,yaw:314,pitch:-27,fov:62,note:"Grate at the lane handoff"},...Q4,...J4],pc=[{id:"X3A",label:"Cervantes → Car Park",photo:"IMG_2444",x:-88.5,z:19,yaw:59,pitch:-8,fov:62,time:"midday",note:"Approach from E1 s123 east along Cervantes across Calle de Picasso into the main car park"},{id:"X3B",label:"Cervantes east reverse",photo:"IMG_3202",x:-75.2,z:11,yaw:239,pitch:-10,fov:62,time:"midday",note:"Reverse from the car-park opening looking WSW back into Calle Cervantes"},{id:"X3C",label:"Car park north entrance",photo:"IMG_3131",x:-107.8,z:-61.9,yaw:258,pitch:-12,fov:62,time:"midday",note:"North entry barrier, bollard, asphalt apron, brick path and white plinth"},{id:"X3D",label:"Main car park island",photo:"IMG_3100",x:-42.5,z:22,yaw:312,pitch:-8,fov:62,time:"midday",note:"Looking NW from the bin store across the hedged palm & euphorbia island"},{id:"X3E",label:"South bays & garden",photo:"IMG_3098",x:-56,z:21.5,yaw:168,pitch:-12,fov:62,time:"midday",note:"Accessible bays, blue-white azulejo risers onto the terracotta plaza and formal garden"},{id:"X3F",label:"Bin store & hotel",photo:"IMG_3099",x:-48.5,z:20.8,yaw:94,pitch:-6,fov:62,time:"midday",note:"Car-park face of the bin store with overhanging bougainvillea and 4-storey hotel behind"},{id:"X3G",label:"Picasso long wall",photo:"IMG_3125",x:-36.2,z:15.3,yaw:326,pitch:-5,fov:62,time:"midday",note:"Calle Pintor Picasso looking NW along the long white wall and cypress hedge"},{id:"X3H",label:"Bin door & substation",photo:"IMG_3124",x:-25,z:32.5,yaw:308,pitch:-8,fov:62,time:"midday",note:"Service road looking NW past the kerbed footway, substation, recess wall and bin door"},{id:"X3I",label:"Service road to sea",photo:"IMG_3105",x:-31.5,z:26.5,yaw:145,pitch:-6,fov:62,time:"midday",note:"Looking SE down Calle Pintor Picasso past the hotel wing and utility row toward the tower"},{id:"X3J",label:"Picasso forecourt & tower",photo:"IMG_3118",x:4.5,z:70.5,yaw:315,pitch:-5,fov:62,time:"midday",note:"Forecourt looking NW at the white 3-slit tower, 90 MILES block and hotel wing"},{id:"X3K",label:"Beach lane mouth",photo:"IMG_2613",x:27.6,z:98.1,yaw:321,pitch:-11,fov:62,time:"midday",note:"Paseo handoff looking NNW across the drain grate, blue bollard (right), west footway and east eaves"},{id:"X3L",label:"E1–X3 paving seam",photo:"IMG_2444",x:-89.8,z:19.7,y:At(-89.8,19.7)+.38,yaw:59,pitch:-24,fov:62,time:"midday",note:"Low oblique construction seam check across the E1 s123 paving and level handoff"}];function e6(t){if(!t)return null;const o=t.toUpperCase();return o==="X3"?pc[0]:pc.find(e=>e.id===o)??null}function v1(t,o,e,n,r,s,a=s+.3){const h=r0(o,[n[0]-o[0],n[1]-o[1]]);return{a:t,b:e,frame:h,strip:s,mouth:a,length:me(h,...n)[0],cross:me(h,...r)[0]}}const Jh=[v1("elena",Tn(-24.5,0),"eva",Tn(-13,0),Tn(-16.9,0),.5),v1("elena",Tn(56,0),"eva",Tn(47,0),Tn(51.4,0),.36),v1("eva",Tn(0,76),"jorge",_1(93.415,-2),[-60.1,142.8],.34),v1("jorge",_1(39,0),"coast",_1(39,6),_1(39,2.4),4),v1("elena",[23.7,90.4],"coast",[31.5,99.8],[28.5,96.2],1,3)],T2=.7,o6=.4;function s6(t,o,e){return Jh.some(n=>{if(t!==n.a&&t!==n.b)return!1;const[r,s]=me(n.frame,o,e);return Math.abs(s)>n.strip?!1:t===n.a?r>=0&&r<=n.cross+T2:r>=n.cross-T2&&r<=n.length})}function n6(t,o,e){for(const n of Jh){if(t!==n.a&&t!==n.b)continue;const[r,s]=me(n.frame,o,e);if(r<0||r>n.length||Math.abs(s)>n.mouth)continue;const a=t===n.a?1:-1;if((r-n.cross)*a<o6)continue;const h=Math.max(-n.strip+.05,Math.min(n.strip-.05,s));return{to:a>0?n.b:n.a,spot:pt(n.frame,r,h),back:pt(n.frame,n.cross-a*.8,h)}}return null}const[_r,Gr]=Pd.points,Er=r0([(_r[0]+Gr[0])/2,(_r[1]+Gr[1])/2],[Gr[1]-_r[1],_r[0]-Gr[0]]);function a6(t,o,e,n){if(t!=="coast")return null;const[r,s]=me(Er,o,e),a=Math.sin(n)*Er.ax-Math.cos(n)*Er.az;return Math.abs(r)>.75||Math.abs(s)>.6||a*-Math.sign(r)<.6?null:pt(Er,-Math.sign(r)*1.1,0)}const C0=t=>document.getElementById(t);function w1(t,o){C0("loader-bar").style.width=Math.round(t*100)+"%",C0("loader-text").textContent=o}function Hi(t){const o=C0("fatal");o.hidden=!1,o.innerHTML="<div><h2>The pilot cannot start</h2><p>"+t+"</p></div>",C0("loader").hidden=!0}const r6=()=>new Promise(t=>requestAnimationFrame(()=>t()));function c6(t,o){if(ns(Ho[1],t,o)||ns(Ho[2],t,o))return"Calle Elena · covered walkway";if(ns(Ho[3],t,o))return"Calle Miguel · covered passage";if(t>-139&&t<-118&&o>85.2)return"Middle pool";if(t>x0.x0&&t<x0.x1&&o>x0.z0&&o<x0.z1)return"North pool";if(t>2&&o>68)return"Picasso beach lane · provisional";if(B0(t,o,Qa)||B0(t,o,t1))return"Main car park · provisional";if(t>-92&&V1(t,o)[1]>.2)return"Calle Pintor Picasso · provisional";if(t>-88&&o>-65&&o<52)return"Calle de Picasso · provisional";let e="",n=9;for(const r of vs){const s=Mn(r,t,o).d;s<n&&(n=s,e=r.name)}return e}const js={elena:{views:[...nl,...pc],name:"Calle Elena",restart:"Back at the walkway steps"},eva:{views:Xh,bounds:X4,name:"Eva and Teodoro",place:"Eva · Teodoro · provisional",restart:"Back at the Eva lawn"},jorge:{views:Zh,bounds:K4,name:"Calle Jorge",place:"Jorge · provisional",restart:"Back at the Jorge bench"},coast:{views:Kh,bounds:t6,name:"the Paseo",place:"Paseo · provisional",restart:"Back at the Dalí gate"}};async function i6(){var Ue;n3(),a3();const t=O3(),o=(Ue=t.cam)==null?void 0:Ue.toUpperCase();let e=["eva","jorge","coast"].find(wt=>js[wt].views.some(Nt=>Nt.id===o))??"elena";const n=()=>js[e].views[0];Ef();{const wt=new URLSearchParams(location.search);wt.get("el")&&(Ha.el=Number(wt.get("el"))),wt.get("az")&&(Ha.az=Number(wt.get("az")))}u1&&document.body.classList.add("touch"),t.hud||document.body.classList.add("nohud");const r=C0("view"),s=new n2(t.time?{time:t.time}:{});t.quality?s.value.quality=t.quality:u1&&!localStorage.getItem("villacana-pilot-settings-v2")&&(s.value.quality=n2.defaultQuality(!0)),(t.cam||!t.hud)&&(s.value.flashlight=!1);let a;try{a=new p5(r,()=>s.value)}catch(wt){Hi("WebGL 2 is required. "+wt.message);return}if(!a.caps.webgl2||!a.caps.halfFloat){Hi("This browser lacks WebGL 2 with half-float render targets.");return}a.debug=t.debug;const h=a.renderer,i=new Qi,p=new Zd(62,16/9,.05,400);i.add(p),w1(.05,"Lighting the sky");const u=new b5(h);i.add(u.dome);const m=new Kd(16777215,1);m.castShadow=!0,i.add(m,m.target),a.sun=m;const l=new Jd(16773596,0,22,.42,.55,1.6);l.position.set(.12,-.18,0),l.target.position.set(0,-.3,-4),p.add(l,l.target);let c=n().shafts??1,d=n().warm??0;const v={x0:-203,x1:-137,z0:-4,z1:47};let f=!1,w=0;a.viewEV=n().ev??0;let b=Ul(s.value.time);const M=()=>js[e].bounds??(f?v:[void 0,m3,g3][w]),S=()=>{Tf(m,b.dir,Rn[s.value.quality].shadowSize,M()),h.shadowMap.needsUpdate=!0},k=()=>w>0&&s.value.time==="golden"?.85:d,z=()=>{p0.uSkyWarm.value=k(),b=Ul(s.value.time),m.color.copy(b.colour),m.intensity=p0.uSunIntensity.value,a.sunColor.copy(b.colour).multiplyScalar(p0.uSunIntensity.value/7),a.shaftGain=(s.value.time==="golden"?3.45:1)*c,a.flare=s.value.time==="midday"?.5:1,S(),u.refreshEnvironment(i);const wt=Math.max(.1,Math.sin(b.sun.elevation*Math.PI/180)),Nt=p0.uSunIntensity.value*Math.pow(wt,.6)*.42*(1+.9*p0.uSkyWarm.value);p0.uGroundBounce.value.setRGB(b.colour.r*.4*Nt,b.colour.g*.26*Nt,b.colour.b*.17*Nt)},g=Rn[s.value.quality];a.setQuality(g);const x=()=>Math.min(window.devicePixelRatio||1,2),P=()=>t.w&&t.h?[t.w,t.h]:[window.innerWidth,window.innerHeight],A=()=>{const[wt,Nt]=P();a.fit(wt,Nt,t.w?1:x()),p.aspect=wt/Nt,p.fov=wt<Nt?78:62,p.updateProjectionMatrix()};A(),z(),w1(.15,"Building "+js[e].name),await r6();const j={elena:async()=>{var Fe;const wt=jf().catch(Ne=>(console.warn("Miguel banana unavailable",Ne),null)),Nt=await B4(i,(Ne,Le)=>w1(.15+.7*Ne,Le),Rn[s.value.quality]),ge=await wt;return ge&&((Fe=Nt.group.getObjectByName("W1"))==null||Fe.add(ge)),Nt},eva:async()=>(await Rc(async()=>{const{buildEva:wt}=await import("./index-D3PtjNlP.js");return{buildEva:wt}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)).buildEva(i),jorge:async()=>(await Rc(async()=>{const{buildJorge:wt}=await import("./index-CQl-D_fr.js");return{buildJorge:wt}},__vite__mapDeps([17,1,2,4,5,8,9,6,7,10,11,12,13,14,15,16]),import.meta.url)).buildJorge(i),coast:async()=>(await Rc(async()=>{const{buildCoast:wt}=await import("./index-DXYPb9jT.js");return{buildCoast:wt}},__vite__mapDeps([18,1,2,8,4,5,9,6,7,10,11,12,13,14,19,20,15,16]),import.meta.url)).buildCoast(i)},I={},_=async wt=>{const Nt=I[wt];if(Nt)return Nt;const ge=await j[wt](),Fe=ge.walkable;return ge.walkable=(Ne,Le)=>Fe(Ne,Le)||s6(wt,Ne,Le),I[wt]=ge};let G=await _(e);a.setAirBoxes(G.airs),h.shadowMap.needsUpdate=!0;const T=new O4({walkable:(wt,Nt)=>G.walkable(wt,Nt),groundY:(wt,Nt)=>G.groundY(wt,Nt),slide:(wt,Nt)=>{var ge;return(ge=G.slide)==null?void 0:ge.call(G,wt,Nt)}});function R(wt=!1){var He;const Nt=e==="elena"&&(w>0?T.x>-103||T.z<-15:T.x>-95||T.z<-25),ge=w===2?T.z>22&&T.x>-48:T.z>28&&T.x>-42,Fe=Nt?ge?2:1:0,Ne=f?3:0,Le=e==="elena"&&!Nt&&T.x>-195-Ne&&T.x<-143+Ne&&T.z>1-Ne&&T.z<37+Ne;(Fe!==w||Le!==f)&&(f=Le,w=Fe,p0.uSkyWarm.value!==k()?z():S()),(He=G.sections)!=null&&He.update(T.x,T.z,wt)&&(h.shadowMap.needsUpdate=!0)}const q=new Y4(G.emitters);q.setEnabled(s.value.sound);let W=js[e].bounds?js[e].views.find(wt=>wt.id===o):U3(t.cam)??e6(t.cam)??null;const C=(wt,Nt=!0)=>{T.teleport(wt.x,wt.z,wt.yaw,wt.pitch,wt.y),R(!0);const ge=wt.time??"golden";Nt&&(a.viewEV=wt.ev??0);const Fe=wt.sunEl??NaN,Ne=wt.sunAz??NaN;Nt&&(d=wt.warm??0);const Le=Nt?k():p0.uSkyWarm.value,He=!(Object.is(Nn.el,Fe)&&Object.is(Nn.az,Ne))||Le!==p0.uSkyWarm.value;if(p0.uSkyWarm.value=Le,Nt&&(c=wt.shafts??1,a.shaftGain=(s.value.time==="golden"?3.45:1)*c,Nn.el=Fe,Nn.az=Ne),Nt&&(!t.time&&s.value.time!==ge||He)){t.time||(s.value.time=ge),z();const t0=document.getElementById("s-time");t0&&(t0.value=ge)}if(a.glareWorld=null,a.glareAmt=0,Nt&&wt.glare){T.apply(p,0,0),p.updateMatrixWorld();const u0=new at(wt.glare[0]*2-1,wt.glare[1]*2-1,.5).unproject(p).sub(p.position).normalize();a.glareWorld=p.position.clone().addScaledVector(u0,11),a.glareAmt=wt.glare[2]}const ze=C0("compare");ze.src="photos-ref/"+wt.photo+".jpg"},N=W??n();C(N,!!W);const V=r3(location.search),B=!!V&&G.walkable(V[0],V[1]);B&&(T.teleport(...V),a.glareWorld=null,a.glareAmt=0,R(!0));for(const wt of document.querySelectorAll(".to-base")){const Nt=()=>{wt.href=jl(T,(W==null?void 0:W.id)??null)};for(const ge of["pointerdown","contextmenu","focus","click"])wt.addEventListener(ge,Nt)}T.apply(p,0,0),w1(.92,"Compiling shaders"),await h.compileAsync(i,p),w1(1,"Ready"),C0("loader").hidden=!0;let F=t.autostart||!t.hud?"play":"title",K=!!W&&(!t.hud||t.autostart)&&!t.hud;const dt=new Set,vt={move:new L0,run:!1,crouch:!1,lookDX:0,lookDY:0};let Dt=!1,Tt=!1;const Ct={id:-1,x:0,y:0,cx:0,cy:0},jt={id:-1,x:0,y:0};let Ht=!1,fe=0,Et=0;const ae=.0022,ve=C0("hud"),ee=C0("panel"),Ut=C0("title"),Pe=wt=>{const Nt=C0("toast");Nt.textContent=wt,Nt.classList.add("show"),clearTimeout(Pe.h),Pe.h=window.setTimeout(()=>Nt.classList.remove("show"),1800)};let ie;const Kt=wt=>{F=wt,ie==null||ie.setEnabled(wt==="play"&&t.hud),Ut.hidden=wt!=="title",ve.hidden=wt==="title"||!t.hud,ee.hidden=wt!=="pause",wt!=="play"&&document.pointerLockElement&&document.exitPointerLock()};Kt(F);const Ae=new URLSearchParams(location.search);if(t.hud&&Ae.get("coverageView")==="1"){const wt=Ae.has("pose")?"pose":o||N.id,Nt=B?V:[N.x,N.z],Fe=Math.hypot(T.x-Nt[0],T.z-Nt[1])>.05||(Ae.has("pose")?!B:!!o&&!W),Ne=document.createElement("button");Ne.id="coverage-replay",Ne.textContent=`${Fe?"Fallback":"Replay"} · ${wt.slice(0,24)} → ${B?"pose":N.id} (${T.x.toFixed(2)}, ${T.z.toFixed(2)}) · Dismiss`,Ne.onclick=()=>Ne.remove(),ve.append(Ne)}V&&!B&&Pe("You can't stand at that spot in Afterlight yet");const je=()=>{F==="play"&&s.value.sound&&q.start()};window.addEventListener("click",je),window.addEventListener("pointerdown",je),window.addEventListener("touchend",je,{passive:!0});const Xe=()=>{if(!(u1||!t.hud))try{const wt=r.requestPointerLock();wt&&typeof wt.catch=="function"&&wt.catch(()=>{})}catch{}};C0("explore").addEventListener("click",()=>{K=!1,Kt("play"),Xe()});const Qt=()=>Kt("pause");C0("title-gear").addEventListener("click",Qt),C0("btn-pause").addEventListener("click",Qt),C0("panel-close").addEventListener("click",()=>Kt(Ut.hidden||F!=="title"?"play":"title")),C0("btn-resume").addEventListener("click",()=>{Kt("play"),Xe()}),C0("btn-restart").addEventListener("click",()=>{C(n()),Kt("play"),Xe(),Pe(js[e].restart)}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&F==="play"&&!u1&&!(ie!=null&&ie.isBusy())&&Kt("pause")}),r.addEventListener("click",()=>{F==="play"&&!document.pointerLockElement&&Xe()}),window.addEventListener("keydown",wt=>{var Nt,ge;ie!=null&&ie.isBusy()||(wt.repeat||je(),dt.add(wt.code),wt.code==="Escape"&&(F==="pause"?(Kt("play"),Xe()):F==="play"&&Kt("pause")),F==="play"&&(wt.code==="KeyF"&&!wt.shiftKey&&(s.set("flashlight",!s.value.flashlight),Pe(s.value.flashlight?"Torch on":"Torch off")),wt.code==="KeyF"&&wt.shiftKey&&((ge=(Nt=document.documentElement).requestFullscreen)==null||ge.call(Nt)),wt.code==="KeyG"&&(s.set("bounce",!s.value.bounce),Pe(s.value.bounce?"Bounced light on":"Bounced light off")),wt.code==="KeyC"&&(Dt=!Dt),wt.code==="KeyP"&&oe()))}),window.addEventListener("keyup",wt=>dt.delete(wt.code)),window.addEventListener("blur",()=>dt.clear()),document.addEventListener("mousemove",wt=>{F==="play"&&(document.pointerLockElement===r?(vt.lookDX+=wt.movementX*ae,vt.lookDY+=wt.movementY*ae):Ht&&(vt.lookDX+=(wt.clientX-fe)*ae*1.4,vt.lookDY+=(wt.clientY-Et)*ae*1.4,fe=wt.clientX,Et=wt.clientY))}),r.addEventListener("mousedown",wt=>{Ht=!0,fe=wt.clientX,Et=wt.clientY}),window.addEventListener("mouseup",()=>Ht=!1);const Ot=C0("stick"),et=Ot.querySelector("i");Ot.addEventListener("touchstart",wt=>{const Nt=wt.changedTouches[0],ge=Ot.getBoundingClientRect();Ct.id=Nt.identifier,Ct.cx=ge.left+ge.width/2,Ct.cy=ge.top+ge.height/2,Ct.x=(Nt.clientX-Ct.cx)/(ge.width/2),Ct.y=(Nt.clientY-Ct.cy)/(ge.height/2),wt.preventDefault()},{passive:!1});const zt=wt=>{for(const Nt of Array.from(wt.changedTouches))if(Nt.identifier===Ct.id){const ge=Ot.getBoundingClientRect();let Fe=(Nt.clientX-Ct.cx)/(ge.width/2),Ne=(Nt.clientY-Ct.cy)/(ge.height/2);const Le=Math.hypot(Fe,Ne);Le>1&&(Fe/=Le,Ne/=Le),Ct.x=Fe,Ct.y=Ne,et.style.transform="translate("+Fe*34+"px,"+Ne*34+"px)"}else Nt.identifier===jt.id&&(vt.lookDX+=(Nt.clientX-jt.x)*.0048,vt.lookDY+=(Nt.clientY-jt.y)*.0048,jt.x=Nt.clientX,jt.y=Nt.clientY);wt.preventDefault()},ut=wt=>{for(const Nt of Array.from(wt.changedTouches))Nt.identifier===Ct.id&&(Ct.id=-1,Ct.x=Ct.y=0,et.style.transform=""),Nt.identifier===jt.id&&(jt.id=-1)};r.addEventListener("touchstart",wt=>{if(F!=="play")return;const Nt=wt.changedTouches[0];jt.id<0&&(jt.id=Nt.identifier,jt.x=Nt.clientX,jt.y=Nt.clientY),wt.preventDefault()},{passive:!1}),window.addEventListener("touchmove",zt,{passive:!1}),window.addEventListener("touchend",ut),window.addEventListener("touchcancel",ut),C0("btn-crouch").addEventListener("click",()=>Dt=!Dt),C0("btn-run").addEventListener("click",()=>{Tt=!Tt,C0("btn-run").classList.toggle("on",Tt)}),C0("btn-torch").addEventListener("click",()=>s.set("flashlight",!s.value.flashlight));const It=[["exposure",wt=>(wt>=0?"+":"")+wt.toFixed(1)+" EV"],["bodycam",wt=>Math.round(wt*100)+"%"],["motion",wt=>Math.round(wt*100)+"%"],["sharpness",wt=>Math.round(wt*100)+"%"]];for(const[wt,Nt]of It){const ge=C0("s-"+wt),Fe=C0("o-"+wt);ge.value=String(s.value[wt]),Fe.textContent=Nt(Number(ge.value)),ge.addEventListener("input",()=>{s.set(wt,Number(ge.value)),Fe.textContent=Nt(Number(ge.value))})}const Ft=C0("s-quality"),Lt=()=>Ft.querySelectorAll("button").forEach(wt=>wt.classList.toggle("on",wt.dataset.q===s.value.quality));Lt(),Ft.querySelectorAll("button").forEach(wt=>wt.addEventListener("click",()=>{const Nt=wt.dataset.q;s.set("quality",Nt),a.setQuality(Rn[Nt]),A(),z(),Lt(),Pe(Rn[Nt].label)}));const Vt=C0("s-time");Vt.value=s.value.time,Vt.addEventListener("change",()=>{s.set("time",Vt.value),z()});const ne=[["t-bounce","bounce"],["t-shafts","shafts"],["t-reflections","reflections"],["t-flashlight","flashlight"],["t-sound","sound"],["t-grain","grain"]];for(const[wt,Nt]of ne){const ge=C0(wt);ge.checked=!!s.value[Nt],ge.addEventListener("change",()=>s.set(Nt,ge.checked))}s.on((wt,Nt)=>{for(const[ge,Fe]of ne)Fe===Nt&&(C0(ge).checked=!!wt[Fe]);Nt==="sound"&&(q.setEnabled(wt.sound),wt.sound&&q.start())});const Jt=C0("photo-views");for(const wt of[...nl,...pc,...Kh,...Zh,...Xh]){const Nt=document.createElement("button");Nt.innerHTML="<b>"+wt.id+"</b>"+wt.label,Nt.title=wt.note+" ("+wt.photo+")",Nt.addEventListener("click",()=>{Kt("play"),Xe();const ge=Object.keys(js).find(Fe=>js[Fe].views.includes(wt));ge===e?C(wt):qe(ge,()=>C(wt))}),Jt.appendChild(Nt)}const re=C0("t-compare");re.addEventListener("change",()=>C0("compare").hidden=!re.checked);const oe=()=>{a.render(i,p,{time:performance.now()/1e3,dt:1/60});const wt=r.toDataURL("image/jpeg",.92),Nt=document.createElement("a"),ge=new Date,Fe=Ne=>String(Ne).padStart(2,"0");Nt.download="villacana-"+ge.getFullYear()+"-"+Fe(ge.getMonth()+1)+"-"+Fe(ge.getDate())+"T"+Fe(ge.getHours())+"-"+Fe(ge.getMinutes())+"-"+Fe(ge.getSeconds())+".jpg",Nt.href=wt,Nt.click(),Pe("Still saved")};C0("btn-save").addEventListener("click",oe),t.hud&&(ie=o3({source:"afterlight",scene:i,camera:p,canvas:r,ignoreObject:u.dome,standing:()=>({position:[T.x,T.y,T.z],view:"first"}),links:()=>({openUrl:new URL(c3(T,(W==null?void 0:W.id)??null),location.href).href,inspectUrl:new URL(jl(T,(W==null?void 0:W.id)??null),location.href).href}),resetInput:()=>{dt.clear(),Ht=!1,Ct.id=jt.id=-1,Ct.x=Ct.y=0},draw:()=>a.render(i,p,{time:performance.now()/1e3,dt:1/60}),onBusyChange:wt=>{wt&&document.pointerLockElement&&document.exitPointerLock()}}),ie.setEnabled(F==="play")),window.addEventListener("resize",A);const de=C0("veil");let he=!1,$e=0;const ye=wt=>new Promise(Nt=>setTimeout(Nt,wt)),te=async(wt,Nt)=>{if(!he){he=!0,$e=performance.now(),de.textContent=wt,de.classList.add("on");try{await ye(200),await Nt()}finally{he=!1,de.classList.remove("on")}}},qe=(wt,Nt,ge)=>te(I[wt]?"":"Opening "+js[wt].name,async()=>{let Fe;try{const Ne=!I[wt];Fe=await _(wt),Ne&&q.add(Fe.emitters)}catch(Ne){console.warn("Could not open "+wt,Ne),ge==null||ge(),Pe("Could not open "+js[wt].name+". Check your connection");return}i.remove(G.group),i.add(Fe.group),G=Fe,e=wt,W=n(),f=!1,w=0,a.glareWorld=null,a.glareAmt=0,a.setAirBoxes(G.airs),z(),Nt(),R(!0),T.apply(p,0,0),await h.compileAsync(i,p),h.shadowMap.needsUpdate=!0}),e0=(wt,Nt)=>T.teleport(wt,Nt,T.yaw*180/Math.PI,T.pitch*180/Math.PI),Je=()=>{if(he)return;const wt=n6(e,T.x,T.z);if(wt){qe(wt.to,()=>e0(...wt.spot),()=>e0(...wt.back));return}const Nt=a6(e,T.x,T.z,T.yaw);Nt&&te("",()=>e0(...Nt))};let w0=performance.now(),se=0,we=0,_e=0,Me=0,De="",Ie=0;const Ge={camera:p,pipeline:a,scene:i,store:s,player:T,frames:0,fps:0,openPanel:Qt,goHero:C,updateSections:R,get world(){return G},get region(){return e},get moving(){return he},builds:()=>I};window.__pilot=Ge;const We=wt=>{const Nt=Math.min(.1,(wt-w0)/1e3);if(w0=wt,he&&de.classList.contains("on")&&wt-$e>200){requestAnimationFrame(We);return}const ge=wt/1e3;p0.uTime.value=ge;const Fe=s.value;if(p0.uBounce.value+=((Fe.bounce?1:0)-p0.uBounce.value)*Math.min(1,Nt*6),l.intensity=Fe.flashlight?14:0,he)T.speed=0;else if(F==="play"&&!K){const Ne=Le=>dt.has(Le)?1:0;vt.move.set(Ne("KeyD")-Ne("KeyA")+Ct.x,Ne("KeyW")+Ne("ArrowUp")-Ne("KeyS")-Ne("ArrowDown")-Ct.y),vt.lookDX+=(Ne("ArrowRight")-Ne("ArrowLeft"))*Nt*1.8,vt.run=dt.has("ShiftLeft")||dt.has("ShiftRight")||Tt||Math.hypot(Ct.x,Ct.y)>.95,vt.crouch=Dt,T.update(Nt,vt,Fe.motion),Je()}else F==="title"&&(vt.lookDX=Math.sin(ge*.15)*6e-4,vt.lookDY=0,vt.move.set(0,0),T.update(Nt,vt,Fe.motion));if(vt.lookDX=0,vt.lookDY=0,T.apply(p,K?0:Fe.motion,ge),R(),u.follow(p),q.update(p.position.x,p.position.y,p.position.z,T.yaw,G.coverAt(T.x,T.z),ge),F==="play"&&t.hud){const Ne=js[e].place??c6(T.x,T.z);Ne!==De&&(De=Ne,Ie=ge,C0("place").textContent=Ne),C0("place").style.opacity=ge-Ie<3.5?"1":"0"}G.motes.group.visible=Fe.shafts,G.motes.bind(m,a.height/(2*Math.tan(p.fov*Math.PI/360))),a.render(i,p,{time:ge,dt:Nt}),se++,Me++,_e+=Nt,_e>1&&(we=Me/_e,Me=0,_e=0),Ge.frames=se,Ge.fps=Math.round(we),requestAnimationFrame(We)};T.onStep=wt=>q.step(G.surfaceAt(T.x,T.z),wt,vt.crouch),requestAnimationFrame(We)}i6().catch(t=>Hi(String(t&&t.message?t.message:t)));export{Ke as M,Yh as a,V4 as b,Z4 as c,_1 as d,ah as e,W4 as f,T4 as g,b6 as l,Xt as m,yc as p,Zt as r,F0 as x};
